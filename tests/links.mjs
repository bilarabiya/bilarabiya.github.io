import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const files = readdirSync('dist', { recursive: true });
const pages = files.filter((f) => f.endsWith('.html'));
const ids = new Map(files.filter((f) => /\.(html|svg)$/.test(f)).map((p) => [p, new Set([...readFileSync(join('dist', p), 'utf8').matchAll(/ id="([^"]+)"/g)].map((m) => m[1]))]));
let broken = 0;
for (const page of pages) {
  const html = readFileSync(join('dist', page), 'utf8');
  for (const [, link] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
    const [address, hash] = decodeURI(link).split('#');
    const path = address.split('?')[0];
    let file = path ? path.slice(1) : page;
    if (path.endsWith('/')) file = join(path.slice(1), 'index.html');
    if (!existsSync(join('dist', file)) || (hash && !ids.get(file)?.has(hash))) {
      console.log(`${page}: ${link}`);
      broken++;
    }
  }
}
console.log(broken ? `${broken} broken links` : `${pages.length} pages, every link works`);
process.exit(broken || !pages.length ? 1 : 0);
