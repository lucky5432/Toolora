import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
let changed = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === '.github') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith('.html')) {
      let html = fs.readFileSync(full, 'utf8');
      const before = html;

      // Remove legacy HilltopAds scripts and loader references only.
      html = html.replace(/<script\b(?=[^>]*src=["'](?:https?:)?\/\/imperturbablemodel\.com\/)[^>]*>[\s\S]*?<\/script>\s*/gi, '');
      html = html.replace(/<script\b(?=[^>]*src=["'][^"']*hilltopads[^"']*["'])[^>]*>[\s\S]*?<\/script>\s*/gi, '');
      html = html.replace(/<script\b[^>]*>\s*\(function\(smmchf\)[\s\S]*?imperturbablemodel\.com[\s\S]*?<\/script>\s*/gi, '');
      html = html.replace(/<script\s+src=["'][^"']*\/(?:hilltopads-loader|tool-page-ad)\.js[^"']*["'][^>]*>\s*<\/script>\s*/gi, '');
      html = html.replace(/<div\b[^>]*id=["'](?:toolora-ad-section|tool-page-ad)["'][^>]*>[\s\S]*?<\/div>\s*/gi, '');

      if (html !== before) {
        fs.writeFileSync(full, html);
        changed++;
      }
    }
  }
}

walk(root);
console.log('Removed legacy HilltopAds placements from HTML pages:', changed);
