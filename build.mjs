import { cp, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const output = path.join(root, 'dist');
const resources = [
  'index.html', 'style.css', 'script.js', 'favicon.svg', 'resume.pdf', 'assets'
];
await mkdir(output, { recursive: true });
for (const resource of resources) {
  await cp(path.join(root, resource), path.join(output, resource), { recursive: true, force: true });
}
console.log('Portfolio built successfully in dist/. HTML, CSS, JavaScript, photo and resume included.');
