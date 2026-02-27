import { realpathSync } from 'fs';
import { resolve } from 'path';

// Check if node_modules or project root is symlinked
const projectRoot = '/vercel/share/v0-project';
const nodeModules = resolve(projectRoot, 'node_modules');

try {
  console.log('Project root real path:', realpathSync(projectRoot));
} catch (e) {
  console.log('Project root error:', e.message);
}

try {
  console.log('node_modules real path:', realpathSync(nodeModules));
} catch (e) {
  console.log('node_modules error:', e.message);
}

try {
  const nextBin = resolve(nodeModules, '.bin/next');
  console.log('next bin real path:', realpathSync(nextBin));
} catch (e) {
  console.log('next bin error:', e.message);
}

// Check process.cwd equivalent
console.log('Script dirname:', import.meta.url);
