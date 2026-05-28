import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const ignoredDirectories = new Set(['.git', 'dist', 'node_modules', '.npm-cache']);
const textExtensions = new Set([
  '.css',
  '.html',
  '.js',
  '.json',
  '.md',
  '.mjs',
  '.ts',
  '.tsx',
  '.txt',
]);

const forbiddenNames = (process.env.CLIENT_AGNOSTIC_FORBIDDEN_NAMES ?? '')
  .split(',')
  .map((name) => name.trim())
  .filter(Boolean);
const caseInsensitive = process.env.CLIENT_AGNOSTIC_CASE_INSENSITIVE === 'true';

function containsForbiddenName(value, name) {
  return caseInsensitive
    ? value.toLowerCase().includes(name.toLowerCase())
    : value.includes(name);
}

if (forbiddenNames.length === 0) {
  console.log('No forbidden client names configured. Set CLIENT_AGNOSTIC_FORBIDDEN_NAMES to scan a comma-separated list.');
  process.exit(0);
}

const matches = [];

async function scanDirectory(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(directory, entry.name);
      const relativePath = path.relative(root, fullPath);

      if (entry.isDirectory()) {
        if (!ignoredDirectories.has(entry.name)) await scanDirectory(fullPath);
        return;
      }

      forbiddenNames.forEach((name) => {
        if (containsForbiddenName(relativePath, name)) {
          matches.push(`${relativePath}: filename contains a forbidden name`);
        }
      });

      if (!textExtensions.has(path.extname(entry.name).toLowerCase())) return;

      const text = await readFile(fullPath, 'utf8');
      const lines = text.split(/\r?\n/);
      lines.forEach((line, index) => {
        forbiddenNames.forEach((name) => {
          if (containsForbiddenName(line, name)) {
            matches.push(`${relativePath}:${index + 1}: content contains a forbidden name`);
          }
        });
      });
    }),
  );
}

await scanDirectory(root);

if (matches.length > 0) {
  console.error(`Client-agnostic validation failed with ${matches.length} match(es):`);
  matches.forEach((match) => console.error(`- ${match}`));
  process.exit(1);
}

console.log('Client-agnostic validation passed.');
