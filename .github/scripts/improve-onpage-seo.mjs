import fs from "node:fs";
import path from "node:path";
const root=process.cwd(), langs=["en","de","fr","es","it","pt","nl","tr"], base="https://toolora.c87pm7jgww.workers.dev/";
const aliases={"base64-encoder":{de:"base64-konverter"},"case-converter":{de:"gross-kleinschreibung"},"json-formatter":{de:"json-formatierer"},"word-counter":{de:"textzaehler"}};
const labels={en:"Related tools",de:"Passende Tools",fr:"Outils associés",es:"Herramientas relacionadas",it:"Strumenti correlati",pt:"Ferramentas relacionadas",nl:"Gerelateerde tools",tr:"İlgili araçlar"};
const groups=[["json-formatter","xml-formatter","html-formatter","javascript-formatter","css-minifier","base64-encoder","url-encoder","uuid-generator","yaml-to-json"],["image-compress","image-resize","image-cropper","grayscale-image","webp-converter","pdf-to-jpg","heic-to-jpg"],["jpg-to-pdf","pdf-merge","pdf-split","pdf-optimizer","pdf-rotator","sign-pdf","pdf-to-jpg"],["word-counter","case-converter","text-compare","sort-lines","remove-extra-spaces"],["percentage-calculator","unit-converter","password-generator","qr-code-generator"]];
const strip=v=>v.replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim();
const tools=fs.readdirSync(path.join(root,"en"),{withFileTypes:true}).filter(x=>x.isDirectory()&&fs.existsSync(path.join(root,"en",x.name,"index.html"))).map(x=>x.name);
const map={};
for(const lang of langs){map[lang]={};for(const enSlug of tools){const slug=aliases[enSlug]?.[lang]??enSlug,file=path.join(root,lang,slug,"index.html");if(fs.existsSync(file)){const html=fs.readFileSync(file,"utf8"),match=html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i),h1=strip(match?match[1]:enSlug.replace(/-/g," "));map[lang][enSlug]={slug,file,h1};}}}
let updated=0,relatedAdded=0,schemaAdded=0,faqSchemas=0,missingDescriptions=[];
const faqNames={en:"Frequently asked questions",de:"Häufig gestellte Fragen",fr:"Questions fréquentes",es:"Preguntas frecuentes",it:"Domande frequenti",pt:"Perguntas frequentes",nl:"Veelgestelde vragen",tr:"Sıkça sorulan sorular"};
for(const lang of langs){for(const enSlug of tools){const page=map[lang][enSlug];if(!page)continue;let html=fs.readFileSync(page.file,"utf8");
const canonicalMatch=html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i),canonical=canonicalMatch?canonicalMatch[1]:base+lang+"/"+page.slug+"/";
const titleMatch=html.match(/<title[^>]*>([\s\S]*?)<\/title>/i),title=strip(titleMatch?titleMatch[1]:page.h1);
const descMatch=html.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']+)["'][^>]*>/i);
let desc=descMatch?descMatch[1]:"";
if(lang==="en"&&enSlug==="json-formatter"&&desc.length<60){const improved="Format, validate and make JSON data easier to read with this free online JSON formatter.";html=html.split(desc).join(improved);desc=improved;}
html=html.replaceAll(',"priceCurrency":"USD"',"");
if(!desc||desc.length<60)missingDescriptions.push(lang+"/"+page.slug);
let related=[];for(const group of groups){if(group.includes(enSlug)){related=group.filter(x=>x!==enSlug&&map[lang][x]).slice(0,3);break;}}
if(related.length&&!html.includes('class="toolora-related"')){const items=related.map(key=>{const p=map[lang][key];return '<li><a href="/'+lang+'/'+p.slug+'/">'+p.h1+'</a></li>';}).join("");const section='<section class="toolora-related" aria-labelledby="toolora-related-title"><h2 id="toolora-related-title">'+labels[lang]+'</h2><ul>'+items+'</ul></section>';if(html.includes("</main>")){html=html.replace("</main>",section+"</main>");relatedAdded++;}}
let faq=[];const idx=html.toLowerCase().indexOf(faqNames[lang].toLowerCase());if(idx>=0){const part=html.slice(idx).split("</section>")[0],qa=[...part.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/gi)];faq=qa.map(m=>({"@type":"Question",name:strip(m[1]),acceptedAnswer:{"@type":"Answer",text:strip(m[2])}})).filter(x=>x.name&&x.acceptedAnswer.text);}
const app={"@type":"WebApplication",name:title,url:canonical,description:desc||"Free browser-based online tool.",applicationCategory:"UtilitiesApplication",operatingSystem:"Any",browserRequirements:"Requires a modern web browser",offers:{"@type":"Offer",price:"0",priceCurrency:"USD"},inLanguage:lang,isAccessibleForFree:true};
const crumbs={"@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Toolora",item:base+lang+"/"},{"@type":"ListItem",position:2,name:page.h1,item:canonical}]};
const graph=[app,crumbs];if(faq.length){graph.push({"@type":"FAQPage",mainEntity:faq});faqSchemas++;}
if(!html.includes('id="toolora-seo-schema"')){const block='<script type="application/ld+json" id="toolora-seo-schema">'+JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")+'</script>';html=html.replace("</head>",block+"</head>");schemaAdded++;}
fs.writeFileSync(page.file,html);updated++;}}
console.log(JSON.stringify({tools:tools.length,pagesUpdated:updated,relatedSectionsAdded:relatedAdded,schemaBlocksAdded:schemaAdded,faqSchemasAdded:faqSchemas,pagesWithMissingOrShortDescriptions:missingDescriptions},null,2));
