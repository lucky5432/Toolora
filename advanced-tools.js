(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const workspace = $('.workspace');
  if (!workspace) return;
  const panel = document.createElement('div');
  panel.id = 'advanced-tool-panel';
  panel.hidden = true;
  $('.workspace-head').insertAdjacentElement('afterend', panel);
  const base = ['#input-label','#input','#stats','.actions','.privacy','#message','#tool-mode-controls'];
  const setBaseVisible = visible => { base.forEach(sel => { const el=$(sel); if(el){el.hidden=!visible;el.style.setProperty('display',visible?'':'none','important');} }); const head=$('.workspace-head'); if(head){const title=$('#tool-title'); if(title)title.textContent=visible?(window.TooloraI18n?.t('counter')||'Text counter'):(title.textContent);} };
  const loadScript = (src, test) => new Promise((resolve,reject) => {
    if(test()) return resolve();
    const s=document.createElement('script');s.src=src;s.async=true;
    s.onload=()=>test()?resolve():reject(new Error('Library unavailable'));
    s.onerror=()=>reject(new Error('Could not load required library'));document.head.appendChild(s);
  });
  const shell = (title, description, fields, button='Run tool') => {
    panel.innerHTML='<div class="advanced-intro"><h3>'+title+'</h3><p>'+description+'</p></div><div class="advanced-fields">'+fields+'</div><div class="advanced-actions"><button type="button" class="primary" id="advanced-run">'+button+'</button><a id="advanced-download" class="secondary" hidden>Download result</a></div><p id="advanced-status" role="status" aria-live="polite"></p><div id="advanced-preview"></div>';
  };
  const status = msg => { const el=$('#advanced-status',panel); if(el) el.textContent=msg; };
  const download = (blob,name) => {const a=$('#advanced-download',panel);a.href=URL.createObjectURL(blob);a.download=name;a.hidden=false;a.textContent='Download '+name;};
  const fileField = (id,label,multiple=false,accept='') => '<label>'+label+'<input id="'+id+'" type="file" '+(multiple?'multiple':'')+' '+(accept?'accept="'+accept+'"':'')+'></label>';
  let active='';
  function open(id){
    active=id;window.TooloraUI?.activate('advanced-tool-panel');setBaseVisible(false);panel.hidden=false;
    document.querySelectorAll('.tool').forEach(b=>b.classList.toggle('active',b.dataset.advanced===id));
    const titles={'pdf-merge':'PDF merge','pdf-split':'PDF split','image-compress':'Image compressor','image-resize':'Image resizer','qr':'QR code generator','password':'Password generator'};
    const titleKeys={'pdf-merge':'pdfMerge','pdf-split':'pdfSplit','image-compress':'compress','image-resize':'resize','qr':'qr','password':'password'};$('#tool-title').textContent=window.TooloraI18n?.t(titleKeys[id])||titles[id];
    if(id==='pdf-merge')shell('Merge PDF files','Select two or more PDFs, then change their order before merging. Files stay on your device.',fileField('files','PDF files',true,'.pdf')+'<div id="merge-file-list" class="merge-file-list" aria-live="polite"></div>');
    if(id==='pdf-split')shell('Split PDF','Extract one or more page ranges. Examples: 1-3, 5, 8-10. Page numbers start at 1.',fileField('file','PDF file',false,'.pdf')+'<label>Pages or ranges<input id="page-ranges" type="text" inputmode="text" value="1" placeholder="1-3, 5, 8-10"></label><p class="advanced-hint">Separate pages and ranges with commas.</p><p id="split-page-info" class="advanced-hint" role="status" aria-live="polite">Choose a PDF to check its page count and selected pages.</p>');
    if(id==='image-compress')shell('Compress an image','Choose an image and output quality. Processing stays on your device.',fileField('file','Image file',false,'image/*')+'<div id="compress-preview" class="image-compress-preview" aria-live="polite">Choose an image to preview it here.</div><label>Quality <output id="quality-value">75%</output><input id="quality" type="range" min="10" max="95" value="75"></label><label>Output format<select id="format"><option value="image/webp">WebP (small file)</option><option value="image/jpeg">JPEG</option><option value="image/png">PNG (lossless)</option></select></label>');
    if(id==='image-resize')shell('Resize an image','Preview the image, choose a common size or enter custom pixel dimensions. The aspect ratio can be preserved.',fileField('file','Image file',false,'image/*')+'<div id="resize-preview" class="image-compress-preview">Choose an image to preview it here.</div><label>Preset<select id="resize-preset"><option value="custom">Custom dimensions</option><option value="social-square">Social square · 1080 × 1080</option><option value="instagram-portrait">Portrait · 1080 × 1350</option><option value="hd">HD · 1920 × 1080</option><option value="web">Web image · 1200 × 800</option><option value="thumbnail">Thumbnail · 640 × 360</option></select></label><label>Width (px)<input id="width" type="number" min="1" max="12000" value="800"></label><label>Height (px)<input id="height" type="number" min="1" max="12000" value="600"></label><label><input id="keep" type="checkbox" checked> Keep aspect ratio</label><p id="resize-estimate" class="advanced-hint">Select an image to see its original dimensions.</p>');
    if(id==='qr')shell('Create a QR code','Generate a QR code from a URL or any short text. Customize its size, colors and error correction. Save it as a PNG.','<label>Text or URL<textarea id="qr-text" rows="3" placeholder="https://example.com"></textarea></label><label>Size<select id="qr-size"><option value="192">192 × 192</option><option value="256" selected>256 × 256</option><option value="512">512 × 512</option></select></label><div class="qr-color-options"><label>Foreground color<input id="qr-dark" type="color" value="#000000"></label><label>Background color<input id="qr-light" type="color" value="#ffffff"></label></div><label>Error correction<select id="qr-correction"><option value="L">Low · smallest code</option><option value="M" selected>Medium · recommended</option><option value="Q">Quartile · more resilient</option><option value="H">High · most resilient</option></select></label><small>For reliable scanning, keep strong contrast between foreground and background.</small>');
    if(id==='password')shell('Strong password generator','Choose your options and generate a password. It is created locally on your device.','<label>Length<input id="length" type="number" min="8" max="128" value="20"></label><div class="password-options"><label><input id="upper" type="checkbox" checked> Uppercase letters</label><label><input id="lower" type="checkbox" checked> Lowercase letters</label><label><input id="numbers" type="checkbox" checked> Numbers</label><label><input id="symbols" type="checkbox" checked> Symbols</label></div><label>Generated password<input id="password-result" type="text" readonly autocomplete="off" spellcheck="false" placeholder="Your password will appear here"></label>','Generate password');
    if(id==='pdf-split'){
      const input=$('#file',panel),ranges=$('#page-ranges',panel),info=$('#split-page-info',panel);
      let pageCount=null,checkToken=0;
      const parseRanges=()=>{
        const raw=ranges.value.trim();
        if(!raw)return {error:'Enter at least one page or page range.'};
        const selected=new Set();
        for(const part of raw.split(',')){
          const match=part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
          if(!match)return {error:'Use a format such as 1-3, 5, 8-10.'};
          const first=Number(match[1]),last=Number(match[2]||match[1]);
          if(!Number.isSafeInteger(first)||!Number.isSafeInteger(last)||first<1||last<first)return {error:'Check the page numbers and ranges.'};
          if(pageCount!==null&&last>pageCount)return {error:'This PDF has '+pageCount+' pages. Adjust the selected range.'};
          for(let page=first;page<=last;page++){
            if(selected.has(page))return {error:'Page '+page+' is listed more than once.'};
            selected.add(page);
            if(selected.size>10000)return {error:'Select no more than 10,000 pages at once.'};
          }
        }
        return {count:selected.size};
      };
      const updateInfo=()=>{
        const parsed=parseRanges();
        if(parsed.error){info.textContent=parsed.error;info.style.color='#b45309';return;}
        info.style.color='';
        info.textContent=pageCount===null?'Selected pages: '+parsed.count+'. Choose a PDF to validate the page range.':'PDF pages: '+pageCount+' · Pages selected: '+parsed.count+'.';
      };
      ranges.addEventListener('input',updateInfo);
      input.addEventListener('change',async()=>{
        const token=++checkToken;pageCount=null;
        const file=input.files?.[0];
        if(!file){info.textContent='Choose a PDF to check its page count and selected pages.';updateInfo();return;}
        if(!file.size||file.size>100*1024*1024){info.textContent='Choose a non-empty PDF up to 100 MB.';return;}
        info.textContent='Checking PDF page count…';
        try{
          await loadScript('https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js',()=>!!window.PDFLib);
          const bytes=await file.arrayBuffer();
          if(new TextDecoder().decode(bytes.slice(0,5))!=='%PDF-')throw Error('This file does not appear to be a valid PDF.');
          const doc=await window.PDFLib.PDFDocument.load(bytes,{updateMetadata:false});
          if(token!==checkToken)return;
          pageCount=doc.getPageCount();
          if(!pageCount)throw Error('The PDF contains no pages.');
          updateInfo();
        }catch(err){if(token===checkToken){info.textContent=err.message||'Could not read the PDF page count.';info.style.color='#b45309';}}
      });
      updateInfo();
    }
    if(id==='image-resize'){
      const input=$('#file',panel),preview=$('#resize-preview',panel),preset=$('#resize-preset',panel),width=$('#width',panel),height=$('#height',panel),keep=$('#keep',panel),estimate=$('#resize-estimate',panel);
      let sourceWidth=0,sourceHeight=0,previewUrl=null;
      const updateEstimate=()=>{const w=Number(width.value),h=Number(height.value);estimate.textContent=sourceWidth?'Original: '+sourceWidth+' × '+sourceHeight+' px · Output: '+(Number.isFinite(w)&&Number.isFinite(h)?w+' × '+h+' px':'Enter valid dimensions.'):'Select an image to see its original dimensions.';};
      input.addEventListener('change',()=>{
        if(previewUrl)URL.revokeObjectURL(previewUrl);
        previewUrl=null;preview.innerHTML='';sourceWidth=sourceHeight=0;
        const file=input.files?.[0];if(!file){preview.textContent='Choose an image to preview it here.';updateEstimate();return;}
        if(!file.type.startsWith('image/')||file.size>40*1024*1024){preview.textContent='Choose a supported image up to 40 MB.';return;}
        previewUrl=URL.createObjectURL(file);const img=document.createElement('img');img.alt='Image resize preview';img.src=previewUrl;img.style.cssText='display:block;max-width:100%;max-height:240px;object-fit:contain;border-radius:8px;margin:auto';
        img.onload=()=>{sourceWidth=img.naturalWidth;sourceHeight=img.naturalHeight;width.value=sourceWidth;height.value=sourceHeight;updateEstimate();};
        const meta=document.createElement('p');meta.textContent=file.name+' · '+(file.size/1024).toFixed(1)+' KB';preview.append(img,meta);
      });
      preset.addEventListener('change',()=>{
        const sizes={'social-square':[1080,1080],'instagram-portrait':[1080,1350],'hd':[1920,1080],'web':[1200,800],'thumbnail':[640,360]};
        const size=sizes[preset.value];if(!size)return;
        [width.value,height.value]=size;keep.checked=false;updateEstimate();
      });
      width.addEventListener('input',()=>{if(keep.checked&&sourceWidth)height.value=Math.max(1,Math.round(Number(width.value)*sourceHeight/sourceWidth));preset.value='custom';updateEstimate();});
      height.addEventListener('input',()=>{if(!keep.checked)preset.value='custom';updateEstimate();});
      keep.addEventListener('change',()=>{if(keep.checked&&sourceWidth)height.value=Math.max(1,Math.round(Number(width.value)*sourceHeight/sourceWidth));updateEstimate();});
    }
    if(id==='image-compress'){
      const input=$('#file',panel),preview=$('#compress-preview',panel),quality=$('#quality',panel);
      let previewUrl=null;
      quality.addEventListener('input',()=>$('#quality-value',panel).textContent=quality.value+'%');
      input.addEventListener('change',()=>{
        if(previewUrl)URL.revokeObjectURL(previewUrl);
        previewUrl=null;preview.innerHTML='';
        const file=input.files?.[0];if(!file){preview.textContent='Choose an image to preview it here.';return;}
        if(!file.type.startsWith('image/')||file.size>40*1024*1024){preview.textContent='Choose a supported image up to 40 MB.';return;}
        previewUrl=URL.createObjectURL(file);
        const img=document.createElement('img');img.alt='Original image preview';img.src=previewUrl;img.style.cssText='display:block;max-width:100%;max-height:260px;object-fit:contain;border-radius:8px;margin:auto';
        const meta=document.createElement('p');meta.textContent='Original: '+(file.size/1024).toFixed(1)+' KB';
        preview.append(img,meta);
      });
    }
    const tr=window.TooloraI18n?.t;
    if(tr){
      const map={
        'pdf-merge':['mergeTitle','mergeDesc',['pdfFiles']],
        'pdf-split':['splitTitle','splitDesc',['pdfFiles','first','last']],
        'image-compress':['compressTitle','compressText',['imageFile','quality','format']],
        'image-resize':['resizeTitle','resizeText',['imageFile',null,'width','height','keep']],
        'qr':['qrTitle','qrText',['textUrl','size']],
        'password':['passwordTitle','passwordText',['length','upper','lower','numbers','symbols','generated']]
      }[id];
      if(map){
        $('#tool-title').textContent=tr(({ 'pdf-merge':'pdfMerge','pdf-split':'pdfSplit','image-compress':'compress','image-resize':'resize','qr':'qr','password':'password' })[id]);
        $('.advanced-intro h3',panel).textContent=tr(map[0]);
        $('.advanced-intro p',panel).textContent=tr(map[1]);
        const labels=Array.from(panel.querySelectorAll('.advanced-fields label'));
        labels.forEach((label,i)=>{
          const key=map[2][i];if(!key)return;
          const input=label.querySelector('input,textarea,select');
          if(input){
            const textNode=Array.from(label.childNodes).find(n=>n.nodeType===3);
            if(textNode)textNode.textContent=tr(key)+' ';
            else if(label.firstChild&&label.firstChild.nodeType===3)label.firstChild.textContent=tr(key)+' ';
          }else label.firstChild.textContent=tr(key);
        });
        const run=$('#advanced-run',panel);if(run)run.textContent=tr(id==='password'?'generate':'run');
        if(id==='password'){
          const buttons=Array.from(panel.querySelectorAll('.advanced-actions button'));
          if(buttons[1])buttons[1].textContent=tr('copy');
          if(buttons[2])buttons[2].textContent=tr('clear');
          const out=$('#password-result',panel);if(out)out.placeholder=tr('placeholder');
        }
      }
    }
    if(id==='pdf-merge'){
      const input=$('#files',panel),list=$('#merge-file-list',panel);let selected=[];
      const render=()=>{list.innerHTML='';selected.forEach((file,index)=>{const row=document.createElement('div');row.className='merge-file-row';const name=document.createElement('span');name.textContent=(index+1)+'. '+file.name;name.title=file.name;const controls=document.createElement('span');controls.className='merge-file-controls';[['↑','Move up',-1],['↓','Move down',1],['×','Remove',0]].forEach(([label,title,move])=>{const b=document.createElement('button');b.type='button';b.className='secondary';b.textContent=label;b.title=title;b.setAttribute('aria-label',title+' '+file.name);b.disabled=(move===-1&&index===0)||(move===1&&index===selected.length-1);b.addEventListener('click',()=>{if(move===0)selected.splice(index,1);else{const target=index+move;[selected[index],selected[target]]=[selected[target],selected[index]];}render();});controls.appendChild(b);});row.append(name,controls);list.appendChild(row);});};
      input.addEventListener('change',()=>{selected=Array.from(input.files||[]);render();});window.TooloraMergeGetFiles=()=>selected.slice();
    }
    if(id==='image-compress')$('#quality',panel).addEventListener('input',e=>$('#quality-value',panel).textContent=e.target.value+'%');
    $('#advanced-run',panel).addEventListener('click',run);
    if(id==='password'){
      const copy=document.createElement('button');copy.type='button';copy.className='secondary';copy.textContent='Copy password';
      copy.addEventListener('click',async()=>{const value=$('#password-result',panel).value;if(!value){status('Generate a password first.');return;}try{await navigator.clipboard.writeText(value);status('Password copied to clipboard.');}catch(e){status('Copy is unavailable in this browser.');}});
      copy.textContent=window.TooloraI18n?.t('copy')||'Copy password';
      const clear=document.createElement('button');clear.type='button';clear.className='secondary';clear.textContent=window.TooloraI18n?.t('clear')||'Clear';
      clear.addEventListener('click',()=>{$('#password-result',panel).value='';status('Password cleared.');});
      $('.advanced-actions',panel).append(copy,clear);
      $('#advanced-download',panel).hidden=true;
    }else $('#advanced-download',panel).hidden=true;
    $('#advanced-preview',panel).innerHTML='';
    setTimeout(()=>panel.scrollIntoView({behavior:'smooth',block:'start'}),80);
  }
  async function run(){
    const btn=$('#advanced-run',panel);btn.disabled=true;status('Processing…');
    try{
      if(active==='pdf-merge'||active==='pdf-split'){
        await loadScript('https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js',()=>!!window.PDFLib);
        const PDFDocument=window.PDFLib.PDFDocument;
        const readPdf=async f=>{
          if(!f||!f.size)throw Error('Choose a non-empty PDF file.');
          if(f.size>100*1024*1024)throw Error('Each PDF file must be 100 MB or smaller.');
          const data=await f.arrayBuffer();
          if(new TextDecoder().decode(data.slice(0,5))!=='%PDF-')throw Error(f.name+' does not appear to be a valid PDF.');
          const doc=await PDFDocument.load(data);
          if(!doc.getPageCount())throw Error(f.name+' does not contain any pages.');
          return doc;
        };
        if(active==='pdf-merge'){
          const files=window.TooloraMergeGetFiles?window.TooloraMergeGetFiles():[...$('#files',panel).files];if(files.length<2)throw Error('Select at least two PDF files.');
          if(files.reduce((sum,f)=>sum+f.size,0)>200*1024*1024)throw Error('The combined PDF input size must not exceed 200 MB.');
          const merged=await PDFDocument.create();
          for(const f of files){const src=await readPdf(f);const pages=await merged.copyPages(src,src.getPageIndices());pages.forEach(p=>merged.addPage(p));}
          const bytes=await merged.save();if(!bytes.length)throw Error('The merged PDF could not be created.');
          download(new Blob([bytes],{type:'application/pdf'}),'toolora-merged.pdf');
        }else{
          const f=$('#file',panel).files[0];if(!f)throw Error('Choose a PDF file.');
          const src=await readPdf(f),count=src.getPageCount(),raw=$('#page-ranges',panel).value.trim();
          if(!raw)throw Error('Enter at least one page or page range.');
          const indices=[];for(const part of raw.split(',')){const m=part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);if(!m)throw Error('Use a format such as 1-3, 5, 8-10.');const first=Number(m[1]),last=Number(m[2]||m[1]);if(!Number.isInteger(first)||!Number.isInteger(last)||first<1||last<first||last>count)throw Error('Page range '+part.trim()+' is invalid. This PDF has '+count+' pages.');for(let n=first;n<=last;n++){if(indices.includes(n-1))throw Error('Page '+n+' appears more than once.');indices.push(n-1);}}
          if(indices.length>count)throw Error('Too many pages selected.');
          const out=await PDFDocument.create();const pages=await out.copyPages(src,indices);pages.forEach(p=>out.addPage(p));
          const bytes=await out.save();if(!bytes.length)throw Error('The split PDF could not be created.');
          download(new Blob([bytes],{type:'application/pdf'}),'toolora-pages-selected.pdf');
        }
      }
      if(active==='image-compress'||active==='image-resize'){
        const f=$('#file',panel).files[0];if(!f)throw Error('Choose an image first.');
        if(!f.size)throw Error('The selected image is empty.');
        if(f.size>40*1024*1024)throw Error('Maximum image size is 40 MB.');
        if(!/^image\/(jpeg|png|webp|gif|bmp|avif)$/i.test(f.type||''))throw Error('Choose a supported image file (JPEG, PNG, WebP, GIF, BMP or AVIF).');
        const img=new Image(),url=URL.createObjectURL(f),canvas=document.createElement('canvas');
        try{
          await new Promise((res,rej)=>{img.onload=res;img.onerror=()=>rej(new Error('Could not read this image file.'));img.src=url;});
          let w=img.naturalWidth,h=img.naturalHeight;
          if(!w||!h)throw Error('The image has invalid dimensions.');
          if(active==='image-resize'){
            w=Number($('#width',panel).value);h=Number($('#height',panel).value);
            if(!Number.isInteger(w)||!Number.isInteger(h)||w<1||h<1||w>12000||h>12000)throw Error('Enter whole-number dimensions between 1 and 12,000 pixels.');
            if($('#keep',panel).checked){h=Math.max(1,Math.round(w*img.naturalHeight/img.naturalWidth));if(h>12000){h=12000;w=Math.max(1,Math.round(h*img.naturalWidth/img.naturalHeight));}}
          }
          if(w*h>40000000)throw Error('The output image would be too large to process safely (maximum 40 megapixels).');
          canvas.width=w;canvas.height=h;
          const ctx=canvas.getContext('2d');if(!ctx)throw Error('Could not create an image canvas.');
          ctx.drawImage(img,0,0,w,h);
          const type=active==='image-compress'?$('#format',panel).value:'image/png',quality=active==='image-compress'?Number($('#quality',panel).value)/100:0.92;
          const blob=await new Promise(res=>canvas.toBlob(res,type,quality));
          if(!blob)throw Error('Could not create the image. Try JPEG or WebP.');
          if(blob.type!==type)throw Error('This browser does not support the selected output format. Choose another format.');
          const ext=type==='image/jpeg'?'jpg':type==='image/webp'?'webp':'png';download(blob,'toolora-image.'+ext);
          status('Done. Original: '+(f.size/1024).toFixed(1)+' KB · New: '+(blob.size/1024).toFixed(1)+' KB · '+(blob.size<f.size?((100-(blob.size/f.size*100)).toFixed(1)+'% smaller'):(blob.size>f.size?((blob.size/f.size*100-100).toFixed(1)+'% larger'):'same size') )+(type==='image/png'?' · PNG is lossless; quality setting does not apply.':''));
        }finally{canvas.width=0;canvas.height=0;img.src='';URL.revokeObjectURL(url);}
        return;
      }
      if(active==='qr'){
        const text=$('#qr-text',panel).value.trim();if(!text)throw Error('Enter text or a URL.');
        if(new TextEncoder().encode(text).length>1500)throw Error('QR code content must be 1,500 bytes or fewer.');
        const size=Number($('#qr-size',panel).value);if(![192,256,512].includes(size))throw Error('Choose a supported QR code size.');
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',()=>!!window.QRCode&&!!window.QRCode.CorrectLevel);
        const box=$('#advanced-preview',panel);box.innerHTML='';
        const level={L:window.QRCode.CorrectLevel.L,M:window.QRCode.CorrectLevel.M,Q:window.QRCode.CorrectLevel.Q,H:window.QRCode.CorrectLevel.H}[$('#qr-correction',panel).value];if(!level)throw Error('Choose a valid error correction level.');const dark=$('#qr-dark',panel).value,light=$('#qr-light',panel).value;if(dark.toLowerCase()===light.toLowerCase())throw Error('Choose different foreground and background colors.');try{new window.QRCode(box,{text,width:size,height:size,colorDark:dark,colorLight:light,correctLevel:level});}
        catch(_){throw Error('The QR code could not be generated. Try shorter text.');}
        const canvas=$('canvas',box);if(!canvas)throw Error('QR code could not be generated in this browser.');
        if(typeof canvas.toBlob!=='function')throw Error('PNG export is not supported by this browser.');
        const qrBlob=await new Promise(r=>canvas.toBlob(r,'image/png'));if(!qrBlob)throw Error('The QR code image could not be exported.');
        download(qrBlob,'toolora-qr-code.png');
      }
      if(active==='password'){
        const len=Number($('#length',panel).value);if(!Number.isInteger(len)||len<8||len>128)throw Error('Choose a length from 8 to 128.');
        const sets=[];if($('#upper',panel).checked)sets.push('ABCDEFGHJKLMNPQRSTUVWXYZ');if($('#lower',panel).checked)sets.push('abcdefghijkmnopqrstuvwxyz');if($('#numbers',panel).checked)sets.push('23456789');if($('#symbols',panel).checked)sets.push('!@#$%^&*()-_=+[]{}?');
        if(!sets.length)throw Error('Select at least one character type.');
        if(!window.crypto||typeof window.crypto.getRandomValues!=='function')throw Error('Secure password generation is not available in this browser context. Open Toolora over HTTPS and try again.');
        const all=sets.join(''),randomIndex=max=>{const limit=Math.floor(0x100000000/max)*max;const a=new Uint32Array(1);do{window.crypto.getRandomValues(a);}while(a[0]>=limit);return a[0]%max;},chars=Array.from({length:len},()=>all[randomIndex(all.length)]);
        sets.forEach((s,i)=>chars[i]=s[randomIndex(s.length)]);
        for(let i=chars.length-1;i>0;i--){const j=randomIndex(i+1);[chars[i],chars[j]]=[chars[j],chars[i]];}
        $('#password-result',panel).value=chars.join('');$('#advanced-download',panel).hidden=true;status('Password generated locally.');return;
      }
      status('Done. Your file is ready to download.');
      if(active==='pdf-merge'||active==='pdf-split') window.TooloraShowShare?.();
    }catch(e){status(e.message||'Something went wrong.');}
    finally{btn.disabled=false;}
  }
  document.addEventListener('click',e=>{const b=e.target.closest('[data-advanced]');if(b){e.preventDefault();e.stopImmediatePropagation();open(b.dataset.advanced);return;}const normal=e.target.closest('.tool[data-tool]');if(normal){panel.hidden=true;setBaseVisible(true);document.querySelectorAll('.tool').forEach(x=>x.classList.toggle('active',x===normal));}},true);
  const style=document.createElement('style');
  style.textContent='.merge-file-list{display:grid;gap:8px;margin-top:12px}.merge-file-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border:1px solid var(--line);border-radius:9px;background:var(--surface,transparent);min-width:0}.merge-file-row>span:first-child{overflow-wrap:anywhere;font-size:13px}.merge-file-controls{display:flex;gap:5px;flex-shrink:0}.merge-file-controls button{min-width:34px;padding:6px 9px}.advanced-hint{font-size:12px;color:var(--muted);margin:0}[hidden]{display:none!important}#advanced-tool-panel{padding-top:18px}#advanced-tool-panel[hidden]{display:none}.advanced-intro h3{font:700 22px Manrope,sans-serif;margin:0 0 5px}.advanced-intro p{color:var(--muted);font-size:13px;margin:0 0 18px}.advanced-fields{display:grid;gap:14px}.advanced-fields label{display:grid;gap:7px}.advanced-fields input:not([type=checkbox]):not([type=range]),.advanced-fields select,.advanced-fields textarea{width:100%;padding:11px;border:1px solid var(--line);border-radius:9px;font:inherit}.advanced-fields input[type=file]{font-size:13px}.advanced-fields input[type=checkbox]{width:auto;margin-right:8px}.password-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.password-options label{display:flex;align-items:center;gap:5px}.advanced-fields input[type=range]{width:100%}.advanced-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:18px}.advanced-actions a{display:inline-block;text-decoration:none}.advanced-actions button:disabled{opacity:.6}#advanced-status{min-height:22px;color:#21845b;font-size:13px;margin:12px 0}#advanced-preview canvas{max-width:100%;height:auto;margin:12px 0}#password-result{font-family:ui-monospace,monospace;font-size:16px;min-height:48px!important}';
  document.head.appendChild(style);
})();