import { access, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build, createServer } from 'vite';

const projectRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const indexPath = path.join(projectRoot, 'index.html');
const configFile = path.join(projectRoot, 'vite.config.ts');
const outputDir = process.env.SEO_BUILD_OUT_DIR
  ? path.resolve(process.env.SEO_BUILD_OUT_DIR)
  : undefined;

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
try {
  const { renderPrerenderedApp } = await ssrServer.ssrLoadModule('/src/seo/RenderApp.tsx');
  const markup = renderPrerenderedApp();
  renderedIndex = originalIndex.replace(rootPlaceholder, `<div id="root">${markup}</div>`);
} finally {
  await ssrServer.close();
}

try {
  await writeFile(indexPath, renderedIndex, 'utf8');
  await build({
    configFile,
    ...(outputDir ? { build: { outDir: outputDir, emptyOutDir: true } } : {}),
  });
} finally {
  await writeFile(indexPath, originalIndex, 'utf8');
}
