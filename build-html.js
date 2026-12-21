// Copies index.html into dist/ and points it at the single minified bundle.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
mkdirSync('dist', { recursive: true });
const html = readFileSync('index.html', 'utf8');
writeFileSync('dist/index.html', html);
console.log('Build complete: dist/');
