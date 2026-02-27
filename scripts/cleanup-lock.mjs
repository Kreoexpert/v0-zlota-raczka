import { rm } from 'fs/promises';
import { existsSync } from 'fs';

const lockPaths = [
  '/vercel/share/v0-next-shadcn/.next/dev/lock',
  '/vercel/share/v0-project/.next/dev/lock',
];

for (const lockPath of lockPaths) {
  if (existsSync(lockPath)) {
    await rm(lockPath, { force: true });
    console.log(`Removed stale lock file: ${lockPath}`);
  } else {
    console.log(`No lock file found at: ${lockPath}`);
  }
}

console.log('Cleanup complete.');
