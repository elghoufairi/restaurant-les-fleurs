import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API_BASE_URL = 'https://api.meshy.ai/openapi/v1/image-to-3d';
const CREDIT_CONFIRMATION = '30';
const MAX_IMAGE_BYTES = 20 * 1024 * 1024;
const MAX_POLL_ATTEMPTS = 180;
const POLL_INTERVAL_MS = 10_000;

function parseArguments(args) {
  const options = new Map();
  for (let index = 0; index < args.length; index += 2) {
    const option = args[index];
    const value = args[index + 1];
    if (!option?.startsWith('--') || !value || value.startsWith('--')) {
      throw new Error(
        'Usage: node scripts/generate-dish-3d.mjs --dish <menu-id> --image <public/images/file> --confirm-cost 30'
      );
    }
    if (options.has(option)) throw new Error(`Duplicate option: ${option}`);
    options.set(option, value);
  }

  const dishId = options.get('--dish');
  const imageArgument = options.get('--image');
  const costConfirmation = options.get('--confirm-cost');
  if (!dishId || !imageArgument || costConfirmation !== CREDIT_CONFIRMATION) {
    throw new Error(
      'Provide --dish, --image, and --confirm-cost 30. One Meshy image-to-3D request costs 30 credits.'
    );
  }
  if (!/^[a-z0-9-]+$/.test(dishId)) {
    throw new Error('Dish ID must contain lowercase letters, numbers, and hyphens only.');
  }

  return { dishId, imageArgument };
}

async function getApiKey() {
  if (process.env.MESHY_API_KEY?.trim()) return process.env.MESHY_API_KEY.trim();

  let contents;
  try {
    contents = await readFile(path.join(ROOT, '.env.local'), 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }

  const match = contents.match(/^\s*(?:export\s+)?MESHY_API_KEY\s*=\s*(.*?)\s*$/m);
  if (!match) return null;
  return match[1].replace(/^(["'])(.*)\1$/, '$2').trim() || null;
}

function resolveMenuImage(imageArgument) {
  const imagesRoot = path.resolve(ROOT, 'public', 'images');
  const imagePath = path.resolve(ROOT, imageArgument);
  const relativePath = path.relative(imagesRoot, imagePath);
  if (relativePath.startsWith('..') || path.isAbsolute(relativePath)) {
    throw new Error('Only images inside public/images can be sent for generation.');
  }

  const mimeTypeByExtension = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
  };
  const mimeType = mimeTypeByExtension[path.extname(imagePath).toLowerCase()];
  if (!mimeType) throw new Error('Input must be a JPG, PNG, or WebP menu image.');
  return { imagePath, mimeType };
}

async function requestJson(url, apiKey, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      ...(options.headers ?? {}),
    },
  });
  if (!response.ok) {
    const responseText = await response.text();
    throw new Error(`Meshy API returned ${response.status}: ${responseText}`);
  }
  return response.json();
}

async function saveModel(url, destination, expectedFormat) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Could not download the generated ${expectedFormat}: HTTP ${response.status}.`);
  }

  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length === 0) throw new Error(`The generated ${expectedFormat} file is empty.`);
  if (expectedFormat === 'glb' && bytes.toString('ascii', 0, 4) !== 'glTF') {
    throw new Error('The downloaded GLB does not have a valid GLB file signature.');
  }
  await writeFile(destination, bytes);
}

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function main() {
  const { dishId, imageArgument } = parseArguments(process.argv.slice(2));
  const { imagePath, mimeType } = resolveMenuImage(imageArgument);
  const apiKey = await getApiKey();
  if (!apiKey) {
    throw new Error(
      'MESHY_API_KEY is missing. Add it to the ignored .env.local file, then run this command again. Do not commit or share the key.'
    );
  }

  const image = await readFile(imagePath);
  if (image.length > MAX_IMAGE_BYTES) {
    throw new Error('The menu image exceeds Meshy’s 20 MB input limit.');
  }
  const imageDataUri = `data:${mimeType};base64,${image.toString('base64')}`;

  console.log(`Submitting ${dishId} for image-to-3D generation (30 credits).`);
  const createdTask = await requestJson(API_BASE_URL, apiKey, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      image_url: imageDataUri,
      ai_model: 'meshy-7.5',
      image_enhancement: false,
      should_remesh: true,
      target_polycount: 30_000,
      should_texture: true,
      enable_pbr: true,
      texture_resolution: '2k',
      target_formats: ['glb', 'usdz'],
      auto_size: true,
      origin_at: 'bottom',
    }),
  });
  if (typeof createdTask.result !== 'string') {
    throw new Error('Meshy did not return a generation task ID.');
  }

  const taskId = createdTask.result;
  console.log(`Task ${taskId} created. Waiting for the generated model…`);

  let task;
  for (let attempt = 0; attempt < MAX_POLL_ATTEMPTS; attempt += 1) {
    task = await requestJson(`${API_BASE_URL}/${taskId}`, apiKey);
    if (task.status === 'SUCCEEDED') break;
    if (task.status === 'FAILED' || task.status === 'CANCELED') {
      throw new Error(
        `Meshy task ${taskId} ${task.status.toLowerCase()}: ${
          task.task_error?.message ?? 'No error details were returned.'
        }`
      );
    }
    console.log(`Task ${taskId}: ${task.status} (${task.progress ?? 0}%).`);
    await wait(POLL_INTERVAL_MS);
  }

  if (task?.status !== 'SUCCEEDED') {
    throw new Error(
      `Generation is still running. Task ID: ${taskId}. Check its status before starting another paid request.`
    );
  }
  if (typeof task.model_urls?.glb !== 'string') {
    throw new Error(`Meshy task ${taskId} succeeded but did not return a GLB URL.`);
  }

  const draftDirectory = path.join(ROOT, '.model-drafts', dishId, taskId);
  await mkdir(draftDirectory, { recursive: true });
  await saveModel(task.model_urls.glb, path.join(draftDirectory, `${dishId}.glb`), 'glb');
  if (typeof task.model_urls.usdz === 'string') {
    await saveModel(
      task.model_urls.usdz,
      path.join(draftDirectory, `${dishId}.usdz`),
      'usdz'
    );
  }
  if (typeof task.thumbnail_url === 'string') {
    await saveModel(
      task.thumbnail_url,
      path.join(draftDirectory, 'preview.png'),
      'preview'
    );
  }

  await writeFile(
    path.join(draftDirectory, 'generation.json'),
    `${JSON.stringify(
      {
        dishId,
        image: path.relative(ROOT, imagePath),
        taskId,
        status: task.status,
        consumedCredits: task.consumed_credits ?? null,
        generatedAt: new Date().toISOString(),
      },
      null,
      2
    )}\n`
  );
  console.log(`Review the generated model draft in ${path.relative(ROOT, draftDirectory)}.`);
  console.log('The model was not published or enabled in the restaurant menu.');
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : '3D model generation failed.');
  process.exitCode = 1;
});
