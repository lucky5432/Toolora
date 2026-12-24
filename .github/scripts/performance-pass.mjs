import fs from "node:fs";
import path from "node:path";
const root=process.cwd();
const cssPath=path.join(root,"styles.css");
let css=fs.readFileSync(cssPath,"utf8");
css=css.replace(/^@import\s+url\(['"]https:\/\/fonts\.googleapis\.com\/[^;]+;\s*/m,"");
css=css.replace(/'DM Sans'/g,"system-ui").replace(/Manrope/g,"system-ui");
css=css.replace(/font-family:'DM Sans',Arial,sans-serif/g,"font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif");
fs.writeFileSync(cssPath,css);
const langs=["en","de","fr","es","it","pt","nl","tr"];
const htmlFiles=[];
for(const lang of langs){
 const dir=path.join(root,lang);
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  if(entry.isDirectory()){
   const f=path.join(dir,entry.name,"index.html");
   if(fs.existsSync(f))htmlFiles.push(f);
  }
 }
 const hub=path.join(dir,"index.html");
 if(fs.existsSync(hub))htmlFiles.push(hub);
}
for(const name of ["index.html","about.html","privacy.html"])if(fs.existsSync(path.join(root,name)))htmlFiles.push(path.join(root,name));
let htmlChanged=0;
for(const file of htmlFiles){
 let html=fs.readFileSync(file,"utf8");
 const next=html.replace(/href=(["'])\/styles\.css(?:\?v=\d+)?\1/g,'href="/styles.css?v=8"');
 if(next!==html){fs.writeFileSync(file,next);htmlChanged++;}
}
console.log(JSON.stringify({externalFontImportRemoved:true,systemFontFallbacksApplied:true,htmlFilesScanned:htmlFiles.length,htmlFilesCacheBusted:htmlChanged},null,2));
