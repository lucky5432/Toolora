import fs from 'node:fs';
import path from 'node:path';

// Trigger the one-time site-wide ad loader normalization.
const root = process.cwd();
const excluded = /(^|\/)(privacy|datenschutz|impressum|imprint|mentions-legales|aviso-legal|note-legali)(\/|\.|$)/i;
const tag = '<script src="/hilltopads-loader.js?v=1" defer></script>';
let changed = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '.github') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) {
      const rel = path.relative(root, full).replaceAll(path.sep, '/');
      if (excluded.test(rel)) continue;
      let html = fs.readFileSync(full, 'utf8');
      const before = html;
      html = html.replace(/<script\b(?=[^>]*src=["'](?:https?:)?\/\/imperturbablemodel\.com\/b\/X-Vds\/)[^>]*>[\s\S]*?<\/script>\s*/gi, '');
      if (!html.includes('/hilltopads-loader.js')) {
        if (html.includes('</body>')) html = html.replace('</body>', tag + '\n</body>');
        else if (html.includes('</html>')) html = html.replace('</html>', tag + '\n</html>');
      }
      if (html !== before) {
        fs.writeFileSync(full, html);
        changed++;
      }
    }
  }
}
walk(root);
console.log('Updated HTML pages:', changed);
