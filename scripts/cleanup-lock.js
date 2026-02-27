const { rmSync, existsSync } = require('fs');
const { join } = require('path');

const lockPaths = [
  '/vercel/share/v0-next-shadcn/.next/dev/lock',
  '/vercel/share/v0-next-shadcn/.next',
  '/vercel/share/v0-project/.next/dev/lock',
];

for (const lockPath of lockPaths) {
  if (existsSync(lockPath)) {
    try {
      rmSync(lockPath, { force: true, recursive: true });
      console.log(`Removed: ${lockPath}`);
    } catch (e) {
      console.log(`Could not remove ${lockPath}: ${e.message}`);
    }
  } else {
    console.log(`No file found at: ${lockPath}`);
  }
}

console.log('Lock cleanup complete.');
