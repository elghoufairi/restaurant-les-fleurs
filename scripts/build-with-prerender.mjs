import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, createServer } from 'vite';

const projectRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const indexPath = path.join(projectRoot, 'index.html');
const configFile = path.join(projectRoot, 'vite.config.ts');
const outputDir = process.env.SEO_BUILD_OUT_DIR
  ? path.resolve(process.env.SEO_BUILD_OUT_DIR)
  : undefined;
const finalOutputDir = outputDir ?? path.join(projectRoot, 'dist');

if (outputDir) {
  try {
    await access(outputDir);
    throw new Error(`SEO_BUILD_OUT_DIR must be a new directory: ${outputDir}`);
  } catch (error) {
    if (error instanceof Error && !('code' in error && error.code === 'ENOENT')) {
      throw error;
    }
  }
}
const originalIndex = await readFile(indexPath, 'utf8');
const rootPlaceholder = '<div id="root"></div>';
const languages = ['fr', 'en', 'es', 'de', 'it', 'ar'];

function escapeAttribute(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
}

function setMetaContent(html, attribute, value) {
  return html.replace(/<meta\b[^>]*>/g, (tag) => {
    if (!tag.includes(`${attribute}="`)) return tag;
    return tag.replace(/content="[^"]*"/, `content="${escapeAttribute(value)}"`);
  });
}

function localizeHtml(html, language, metadata) {
  const direction = language === 'ar' ? 'rtl' : 'ltr';
  const canonicalUrl = `https://restaurantdesfleurs.com${language === 'fr' ? '/' : `/${language}/`}`;
  let localized = html
    .replace(/<html\b[^>]*>/, `<html lang="${language}" dir="${direction}" class="scroll-smooth">`)
    .replace(/<body\b[^>]*>/, (tag) => {
      const classes = tag.match(/class="([^"]*)"/)?.[1] ?? '';
      return `<body dir="${direction}" class="${classes}">`;
    })
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${metadata.title}</title>`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
    .replace(/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${metadata.locale}" />`);

  localized = setMetaContent(localized, 'name="description"', metadata.description);
  localized = setMetaContent(localized, 'property="og:title"', metadata.title);
  localized = setMetaContent(localized, 'property="og:description"', metadata.description);
  localized = setMetaContent(localized, 'name="twitter:title"', metadata.title);
  localized = setMetaContent(localized, 'name="twitter:description"', metadata.description);
  return localized;
}

function replaceRootContent(html, markup) {
  const rootStart = html.indexOf('<div id="root">');
  if (rootStart === -1) throw new Error('Expected the #root element in the built HTML.');
  const contentStart = rootStart + '<div id="root">'.length;
  const divTags = /<\/?div\b[^>]*>/gi;
  divTags.lastIndex = contentStart;
  let depth = 1;
  let match;

  while ((match = divTags.exec(html))) {
    if (/^<\//.test(match[0])) depth -= 1;
    else if (!/\/>$/.test(match[0])) depth += 1;
    if (depth === 0) {
      return `${html.slice(0, contentStart)}${markup}${html.slice(match.index)}`;
    }
  }
  throw new Error('Could not find the closing #root element in the built HTML.');
}

if (!originalIndex.includes(rootPlaceholder)) {
  throw new Error('Expected an empty #root element in index.html before prerendering.');
}

const ssrServer = await createServer({
  configFile,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true },
});

let renderedIndex;
let localizedMarkups;
let seoMetadata;
try {
  const [{ renderPrerenderedApp }, { SEO_METADATA }] = await Promise.all([
    ssrServer.ssrLoadModule('/src/seo/RenderApp.tsx'),
    ssrServer.ssrLoadModule('/src/data/seoMetadata.ts'),
  ]);
  seoMetadata = SEO_METADATA;
  localizedMarkups = new Map(
    languages.map((language) => [language, renderPrerenderedApp(language)])
  );
  renderedIndex = originalIndex.replace(
    rootPlaceholder,
    `<div id="root">${localizedMarkups.get('fr')}</div>`
  );
} finally {
  await ssrServer.close();
}

try {
  await writeFile(indexPath, renderedIndex, 'utf8');
  await build({
    configFile,
    ...(outputDir ? { build: { outDir: outputDir, emptyOutDir: true } } : {}),
  });
  const builtIndex = await readFile(path.join(finalOutputDir, 'index.html'), 'utf8');
  for (const language of languages) {
    if (language === 'fr') continue;
    const languageDir = path.join(finalOutputDir, language);
    await mkdir(languageDir, { recursive: true });
    const localizedIndex = localizeHtml(
      replaceRootContent(builtIndex, localizedMarkups.get(language)),
      language,
      seoMetadata[language],
    );
    await writeFile(path.join(languageDir, 'index.html'), localizedIndex, 'utf8');
  }
} finally {
  await writeFile(indexPath, originalIndex, 'utf8');
}
