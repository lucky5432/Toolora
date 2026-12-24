import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const langs = ["en", "de", "fr", "es", "it", "pt", "nl", "tr"];
const base = "https://toolora.c87pm7jgww.workers.dev/";
const aliases = {
  "base64-encoder": { de: "base64-konverter" },
  "case-converter": { de: "gross-kleinschreibung" },
  "json-formatter": { de: "json-formatierer" },
  "word-counter": { de: "textzaehler" }
};
const labels = {
  en: "Related tools", de: "Passende Tools", fr: "Outils associés", es: "Herramientas relacionadas",
  it: "Strumenti correlati", pt: "Ferramentas relacionadas", nl: "Gerelateerde tools", tr: "İlgili araçlar"
};
const groups = [
 ["json-formatter","xml-formatter","html-formatter","javascript-formatter","css-minifier","base64-encoder","url-encoder","uuid-generator"],
 ["image-compress","image-resize","image-cropper","grayscale-image","webp-converter","pdf-to-jpg"],
 ["jpg-to-pdf","pdf-merge","pdf-split","pdf-optimizer","pdf-rotator","sign-pdf","pdf-to-jpg"],
 ["word-counter","case-converter","text-compare","sort-lines","remove-extra-spaces"],
 ["percentage-calculator","unit-converter","password-generator","qr-code-generator"]
];
const descriptions = {
 en: "Free browser-based tools for everyday tasks.",
 de: "Kostenlose browserbasierte Werkzeuge für alltägliche Aufgaben.",
 fr: "Des outils gratuits dans le navigateur pour les tâches du quotidien.",
 es: "Herramientas gratuitas en el navegador para tareas cotidianas.",
 it: "Strumenti gratuiti nel browser per le attività quotidiane.",
 pt: "Ferramentas gratuitas no navegador para tarefas do dia a dia.",
 nl: "Gratis tools in de browser voor dagelijkse taken.",
 tr: "Günlük işler için tarayıcıda çalışan ücretsiz araçlar."
};
const strip = value => value.replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\\s+/g, " ").trim();
const toolSlugs = fs.readdirSync(path.join(root, "en"), { withFileTypes: true })
 .filter(x => x.isDirectory() && fs.existsSync(path.join(root, "en", x.name, "index.html")))
 .map(x => x.name);
const pageMap = {};
for (const lang of langs) {
 pageMap[lang] = {};
 for (const enSlug of toolSlugs) {
  const slug = aliases[enSlug]?.[lang] ?? enSlug;
  const file = path.join(root, lang, slug, "index.html");
  if (fs.existsSync(file)) {
   const html = fs.readFileSync(file, "utf8");
   const h1 = strip(html.match(/<h1[^>]*>([\\s\\S]*?)<\\/h1>/i)?.[1] || enSlug.replace(/-/g," "));
   pageMap[lang][enSlug] = { slug, file, h1 };
  }
 }
}
let updated = 0, relatedAdded = 0, schemaAdded = 0, faqSchemas = 0, metadataMissing = [];
for (const lang of langs) {
 for (const enSlug of toolSlugs) {
  const page = pageMap[lang][enSlug];
  if (!page) continue;
  let html = fs.readFileSync(page.file, "utf8");
  const canonical = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i)?.[1] || base + lang + "/" + page.slug + "/";
  const title = strip(html.match(/<title[^>]*>([\\s\\S]*?)<\\/title>/i)?.[1] || page.h1);
  const desc = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["'][^>]*>/i)?.[1];
  if (!desc || desc.length < 60) metadataMissing.push(lang + "/" + page.slug);
  let related = [];
  for (const group of groups) {
   if (group.includes(enSlug)) { related = group.filter(x => x !== enSlug && pageMap[lang][x]).slice(0,3); break; }
  }
  if (related.length && !html.includes('class="toolora-related"')) {
   const items = related.map(key => {
    const p = pageMap[lang][key];
    return `<li><a href="/${lang}/${p.slug}/">${p.h1}</a></li>`;
   }).join("");
   const section = `<section class="toolora-related" aria-labelledby="toolora-related-title"><h2 id="toolora-related-title">${labels[lang]}</h2><ul>${items}</ul></section>`;
   if (/<\\/main>/i.test(html)) {
    html = html.replace(/<\\/main>/i, section + "</main>");
    relatedAdded++;
   }
  }
  const faqHeading = /<h2[^>]*>[^<]*(?:Frequently asked questions|Häufig gestellte Fragen|Questions fréquentes|Preguntas frecuentes|Domande frequenti|Perguntas frequentes|Veelgestelde vragen|Sıkça sorulan sorular)[^<]*<\\/h2>/i;
  let faqEntities = [];
  const faqIndex = html.search(faqHeading);
  if (faqIndex >= 0) {
   const faqHtml = html.slice(faqIndex).split(/<\\/section>/i)[0];
   const qa = [...faqHtml.matchAll(/<h3[^>]*>([\\s\\S]*?)<\\/h3>\\s*<p[^>]*>([\\s\\S]*?)<\\/p>/gi)];
   faqEntities = qa.map(m => ({ "@type":"Question", name:strip(m[1]), acceptedAnswer:{"@type":"Answer",text:strip(m[2])} })).filter(x => x.name && x.acceptedAnswer.text);
  }
  const app = {
   "@context":"https://schema.org", "@type":"WebApplication", name:title,
   url:canonical, description:desc || descriptions[lang], applicationCategory:"UtilitiesApplication",
   operatingSystem:"Any", browserRequirements:"Requires a modern web browser",
   offers:{"@type":"Offer",price:"0",priceCurrency:"USD"},
   inLanguage:lang, isAccessibleForFree:true
  };
  const crumbs = {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
   {"@type":"ListItem","position":1,"name":"Toolora","item":base+lang+"/"},
   {"@type":"ListItem","position":2,"name":page.h1,"item":canonical}
  ]};
  const graph=[app,crumbs];
  if (faqEntities.length) { graph.push({"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqEntities}); faqSchemas++; }
  if (!html.includes('id="toolora-seo-schema"')) {
   const block = `<script type="application/ld+json" id="toolora-seo-schema">${JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\\\u003c")}</script>`;
   html = html.replace(/<\\/head>/i, block + "</head>");
   schemaAdded++;
  }
  fs.writeFileSync(page.file, html);
  updated++;
 }
}
console.log(JSON.stringify({tools:toolSlugs.length,pagesUpdated:updated,relatedSectionsAdded:relatedAdded,schemaBlocksAdded:schemaAdded,faqSchemasAdded:faqSchemas,pagesWithMissingOrShortDescriptions:metadataMissing},null,2));
