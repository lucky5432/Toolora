import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const langs = ["en", "de", "fr", "es", "it", "pt", "nl", "tr"];
const base = "https://toolora.c87pm7jgww.workers.dev/";
const nl = String.fromCharCode(10);
const aliases = {
  "base64-encoder": { de: "base64-konverter" },
  "case-converter": { de: "gross-kleinschreibung" },
  "json-formatter": { de: "json-formatierer" },
  "word-counter": { de: "textzaehler" },
  "yaml-to-json": { de: "yaml-zu-json", es: "yaml-a-json", fr: "yaml-vers-json", it: "yaml-in-json", pt: "yaml-para-json", nl: "yaml-naar-json", tr: "yaml-json-donusturucu" },
  "heic-to-jpg": { de: "heic-zu-jpg", es: "heic-a-jpg", fr: "heic-vers-jpg", it: "heic-in-jpg", pt: "heic-para-jpg", nl: "heic-naar-jpg", tr: "heic-jpg-donusturucu" }
};
const slugs = fs.readdirSync(path.join(root, "en"), { withFileTypes: true })
  .filter(entry => entry.isDirectory() && fs.existsSync(path.join(root, "en", entry.name, "index.html")))
  .map(entry => entry.name);
let changed = 0;
const missing = [];
for (const englishSlug of slugs) {
  const paths = {};
  for (const lang of langs) {
    const slug = aliases[englishSlug]?.[lang] ?? englishSlug;
    const file = path.join(root, lang, slug, "index.html");
    if (fs.existsSync(file)) paths[lang] = { slug, file };
  }
  for (const lang of langs) {
    const target = paths[lang];
    if (!target) { missing.push(lang + "/" + englishSlug); continue; }
    let html = fs.readFileSync(target.file, "utf8");
    const alternates = langs.filter(code => paths[code]).map(code =>
      `<link rel="alternate" hreflang="${code}" href="${base}${code}/${paths[code].slug}/">`
    );
    if (paths.en) alternates.push(`<link rel="alternate" hreflang="x-default" href="${base}en/${paths.en.slug}/">`);
    html = html.replace(/<link[^>]*hreflang=["'][^"']+["'][^>]*>/gi, "");
    const canonical = /(<link[^>]*rel=["']canonical["'][^>]*>)/i;
    if (!canonical.test(html)) { console.error("Missing canonical; skipped:", target.file); continue; }
    html = html.replace(canonical, "$1" + nl + "    " + alternates.join(nl + "    "));
    fs.writeFileSync(target.file, html);
    changed++;
  }
}
console.log(JSON.stringify({ toolSlugs: slugs.length, pagesChanged: changed, missingTranslations: missing }, null, 2));
