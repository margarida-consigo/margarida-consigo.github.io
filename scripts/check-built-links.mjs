/**
 * Validate generated local navigation with Node's standard library.
 * No external network calls, packages or site mutations.
 */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';

const dist = resolve('dist');
const origin = 'https://margarida-consigo.github.io';
const pages = [];
function visit(directory) {
  for (const entry of readdirSync(directory)) {
    const file = join(directory, entry);
    if (statSync(file).isDirectory()) visit(file);
    else if (file.endsWith('.html')) pages.push(file);
  }
}
if (!existsSync(dist)) throw new Error('dist/ não existe: execute npm run build primeiro.');
visit(dist);

const htmlByPath = new Map(
  pages.map(file => [file, readFileSync(file, 'utf8')])
);
const idsByFile = new Map();
const errors = [];
for (const [file, html] of htmlByPath) {
  const ids = [...html.matchAll(/\s+id\s*=\s*(["'])(.*?)\1/g)].map(m => m[2]);
  const duplicateIds = ids.filter((id, i) => ids.indexOf(id) !== i);
  for (const id of new Set(duplicateIds)) {
    errors.push(`${relative(dist, file)}: ID duplicado "${id}"`);
  }
  idsByFile.set(file, new Set(ids));
}

let linksChecked = 0;
for (const [file, html] of htmlByPath) {
  const route = '/' + relative(dist, file).replaceAll('\\', '/').replace(/index\.html$/, '');
  for (const match of html.matchAll(/<a\b[^>]*\s+href\s*=\s*(["'])(.*?)\1/gi)) {
    const href = match[2].replaceAll('&amp;', '&');
    if (!href || href === '#') continue;
    let url;
    try {
      url = new URL(href, origin + route);
    } catch {
      errors.push(`${relative(dist, file)}: URL inválido "${href}"`);
      continue;
    }
    if (url.origin !== origin || url.protocol !== 'https:') continue;
    const destination = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
    const target = resolve(dist, '.' + destination);
    if (!target.startsWith(dist + '/') || !htmlByPath.has(target)) {
      errors.push(`${relative(dist, file)}: destino local ausente "${href}"`);
      continue;
    }
    if (url.hash) {
      let id;
      try { id = decodeURIComponent(url.hash.slice(1)); }
      catch { id = url.hash.slice(1); }
      if (!idsByFile.get(target).has(id)) {
        errors.push(`${relative(dist, file)}: âncora "${href}" sem ID de destino`);
      }
    }
    linksChecked++;
  }
}
if (errors.length) {
  for (const error of errors) console.error('FAIL:', error);
  process.exitCode = 1;
} else {
  console.log(`PASS: ${pages.length} páginas, ${linksChecked} ligações internas válidas, IDs sem duplicação.`);
}
