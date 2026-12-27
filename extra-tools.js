(() => {
  const menu=document.querySelector('.tool-menu'), workspace=document.querySelector('.workspace');
  if(!menu||!workspace||document.getElementById('toolora-extra-tools')) return;
  const defs=[
    ['pdf-compress','PDF compressor','Reduce PDF file size with selectable image quality'],
    ['pdf-rotate','PDF rotator','Rotate all pages or selected page ranges'],
    ['pdf-sign','Sign PDF','Add a text signature to the first page'],
    ['pdf-to-jpg','PDF to JPG','Convert PDF pages to images'],
    ['jpg-to-pdf','JPG to PDF','Create a PDF from images'],
    ['webp-convert','WebP converter','Convert images to WebP'],
    ['image-crop','Image cropper','Select and crop an image visually'],
    ['image-gray','Black & white image','Convert image to grayscale'],
    ['word-count','Word counter','Count words and characters'],
    ['text-compare','Text comparer','Compare two text passages'],
    ['remove-spaces','Remove extra spaces','Clean up whitespace'],
    ['sort-lines','Sort lines','Sort text alphabetically'],
    ['html-format','HTML formatter','Format HTML code'],
    ['css-minify','CSS minifier','Minify CSS code'],
    ['js-format','JavaScript formatter','Basic JavaScript formatting'],
    ['xml-format','XML formatter','Format XML code'],
    ['percent-calc','Percentage calculator','Calculate percentages'],
    ['unit-convert','Unit converter','Convert common units'],
    ['url-to-mp3','URL to MP3','Convert a direct audio URL to an MP3 file'],
    ['yaml-to-json','YAML to JSON converter','Convert YAML data into valid JSON'],
    ['heic-to-jpg','HEIC to JPG converter','Convert HEIC and HEIF photos into JPG images']
  ];
  const translations={
    en:{count:'33 tools · Always free'},
    de:{count:'33 Tools · Immer kostenlos'},
    fr:{count:'33 outils · Toujours gratuits'},
    es:{count:'33 herramientas · Siempre gratis'},
    it:{count:'33 strumenti · Sempre gratuiti'},
    pt:{count:'33 ferramentas · Sempre grátis'},
    nl:{count:'33 tools · Altijd gratis'},
    tr:{count:'33 araç · Her zaman ücretsiz'}
  };
  const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const list=document.createElement('div');list.id='toolora-extra-tools';
  const translate=window.tooloraTranslate||((s)=>s);
  list.innerHTML=defs.map(([id,name,desc])=>'<button class="tool" type="button" data-extra="'+id+'"><span class="tool-icon">✦</span><span><b>'+esc(translate(name))+'</b><small>'+esc(translate(desc+'.'))+'</small></span></button>').join('');
  menu.appendChild(list);
  const count=document.querySelector('[data-i18n="toolsCount"]');
  function updateCount(){if(count)count.textContent=(translations[document.documentElement.lang]||translations.en).count;}
  updateCount();document.querySelector('#language')?.addEventListener('change',()=>setTimeout(updateCount,0));
  const panel=document.createElement('div');panel.id='extra-tool-panel';panel.hidden=true;
  workspace.appendChild(panel);
  const old=['#input-label','#input','#stats','.actions','.privacy','#message','#tool-mode-controls','#advanced-tool-panel'];
  const showBase=show=>old.forEach(s=>{const e=workspace.querySelector(s);if(e){e.hidden=!show;e.style.setProperty('display',show?'':'none','important');}});
  function open(id){
    const d=defs.find(x=>x[0]===id);if(!d)return;
    window.TooloraUI?.activate('extra-tool-panel');
    showBase(false);panel.hidden=false;
    document.querySelectorAll('.tool').forEach(b=>b.classList.toggle('active',b.dataset.extra===id));
    const translate=window.tooloraTranslate||((s)=>s);document.getElementById('tool-title').textContent=translate(d[1]);
    let fields='';
    if(id==='yaml-to-json')fields='<label>YAML input<textarea id="x-text" rows="10" placeholder="name: Toolora&#10;free: true"></textarea></label>';
    if(id==='heic-to-jpg')fields='<label>HEIC / HEIF photos<input id="x-file" type="file" accept=".heic,.heif,image/heic,image/heif" multiple></label><small>Select multiple photos. The converted JPG files will be packed into one ZIP archive.</small>';
    if(id==='url-to-mp3')fields='<label>Direct audio URL<input id="x-audio-url" type="url" inputmode="url" placeholder="https://example.com/audio.wav"></label><small>Direct links to audio files only. The source must allow browser access (CORS).</small>';
    if(['pdf-compress','pdf-rotate','pdf-sign','pdf-to-jpg'].includes(id)) fields='<label>PDF file<input id="x-file" type="file" accept="application/pdf"></label>';
    if(id==='pdf-to-jpg')fields+='<label>Image quality<select id="x-pdf-jpg-quality"><option value="1">Standard – smaller files</option><option value="1.5" selected>High – recommended</option><option value="2">Very high – larger files</option></select></label><small>Every page is exported as a JPG. All pages are bundled into one ZIP file.</small>';
    if(id==='pdf-compress')fields+='<label>Compression quality<select id="x-compress-quality"><option value="strong">Strong – smallest file</option><option value="balanced" selected>Balanced – recommended</option><option value="high">High – better clarity</option></select></label><p>Important: this method converts pages into images to reduce file size. Text will no longer be selectable or searchable.</p>';
    if(id==='pdf-rotate')fields+='<label>Rotation<select id="x-rotation"><option value="90">90° clockwise</option><option value="180">180°</option><option value="270">270° clockwise</option></select></label><label>Pages to rotate<input id="x-rotate-pages" type="text" value="all" placeholder="all or 1-3, 5"></label><small>Enter all or page numbers/ranges, for example 1-3, 5.</small>';
    if(id==='pdf-sign')fields='<p>Upload a signature image or draw with your finger or stylus. Then drag it onto the PDF.</p><label>PDF file<input id="x-file" type="file" accept="application/pdf"></label><label>Upload signature (PNG/JPG)<input id="x-sign-image" type="file" accept="image/png,image/jpeg"></label><div class="signature-pad-wrap"><strong>Or draw your signature</strong><canvas id="x-sign-pad" width="700" height="220" aria-label="Draw your signature"></canvas><button type="button" class="secondary" id="x-sign-clear">Clear signature</button></div><div class="signature-editor-controls"><label>PDF page<input id="x-sign-page" type="number" min="1" value="1"></label><button type="button" class="secondary" id="x-sign-preview">Load PDF preview</button></div><label>Signature size <input id="x-sign-size" type="range" min="8" max="55" value="24"></label><div id="x-sign-stage" class="signature-stage"><p>Choose a PDF and load its preview.</p></div>';
    if(id==='jpg-to-pdf')fields='<label>JPG or PNG images<input id="x-file" type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" multiple></label><div id="x-jpg-order" class="merge-file-list" aria-live="polite"></div><label>PDF page size<select id="x-jpg-page-size"><option value="original">Original image dimensions</option><option value="a4">A4 portrait</option><option value="a4-landscape">A4 landscape</option><option value="letter">US Letter</option></select></label><small>Change the image order before creating the PDF. Fixed page sizes fit each image without stretching.</small>';
    if(id==='webp-convert')fields='<label>Images<input id="x-file" type="file" accept="image/*" multiple></label><label>WebP quality <output id="x-webp-quality-value">85%</output><input id="x-webp-quality" type="range" min="30" max="100" value="85"></label><small>Multiple images are converted and downloaded together as a ZIP.</small>';
    if(['image-crop','image-gray'].includes(id))fields='<label>Image file<input id="x-file" type="file" accept="image/*"></label>';
    if(id==='image-crop')fields+='<p>Drag on the image to select the crop area. You can adjust it before downloading.</p><div id="x-crop-stage" class="crop-stage"><p>Choose an image to see the preview.</p></div><label>Crop shape<select id="x-crop-ratio"><option value="free">Free selection</option><option value="1:1">Square (1:1)</option><option value="4:3">4:3</option><option value="16:9">16:9</option><option value="3:2">3:2</option></select></label><button type="button" class="secondary" id="x-crop-reset">Reset selection</button>';
    if(['word-count','remove-spaces','sort-lines','html-format','css-minify','js-format','xml-format'].includes(id))fields='<label>Input<textarea id="x-text" rows="8" placeholder="Paste your text or code"></textarea></label>';
    if(id==='text-compare')fields='<label>Text A<textarea id="x-a" rows="5"></textarea></label><label>Text B<textarea id="x-b" rows="5"></textarea></label>';
    if(id==='percent-calc')fields='<label>What is (%) of<input id="x-a" type="number" value="20"></label><label>Number<input id="x-b" type="number" value="150"></label>';
    if(id==='unit-convert')fields='<label>Value<input id="x-a" type="number" value="1"></label><label>Convert<select id="x-unit"><option value="km-mi">Kilometres → Miles</option><option value="mi-km">Miles → Kilometres</option><option value="kg-lb">Kilograms → Pounds</option><option value="lb-kg">Pounds → Kilograms</option><option value="c-f">°C → °F</option><option value="f-c">°F → °C</option></select></label>';
    const desc=translate(d[2]+'.');panel.innerHTML='<div class="advanced-intro"><h3>'+d[1]+'</h3><p>'+esc(desc)+'</p></div><div class="advanced-fields">'+fields+'</div><div class="advanced-actions"><button class="primary" id="x-run">Run tool</button><a class="secondary" id="x-download" hidden>Download result</a></div><p id="x-status" role="status" aria-live="polite"></p><pre id="x-output" style="white-space:pre-wrap;overflow-wrap:anywhere"></pre>';
    if(id==='webp-convert')document.getElementById('x-webp-quality').addEventListener('input',e=>{document.getElementById('x-webp-quality-value').textContent=e.target.value+'%';});
    if(id==='jpg-to-pdf'){
      window.TooloraJpgPdfFiles=[];
      const input=document.getElementById('x-file'),list=document.getElementById('x-jpg-order');
      const renderOrder=()=>{
        list.innerHTML='';
        window.TooloraJpgPdfFiles.forEach((file,index)=>{
          const row=document.createElement('div');row.className='merge-file-row';
          const name=document.createElement('span');name.textContent=(index+1)+'. '+file.name;row.appendChild(name);
          ['↑','↓','Remove'].forEach((label,action)=>{
            const button=document.createElement('button');button.type='button';button.className='secondary';button.textContent=label;button.disabled=action===0?index===0:action===1?index===window.TooloraJpgPdfFiles.length-1:false;
            button.addEventListener('click',()=>{
              if(action===2)window.TooloraJpgPdfFiles.splice(index,1);
              else{const target=action===0?index-1:index+1;[window.TooloraJpgPdfFiles[index],window.TooloraJpgPdfFiles[target]]=[window.TooloraJpgPdfFiles[target],window.TooloraJpgPdfFiles[index]];}
              renderOrder();
            });row.appendChild(button);
          });list.appendChild(row);
        });
      };
      input.addEventListener('change',()=>{window.TooloraJpgPdfFiles=[...input.files];renderOrder();});
    }
    if(id==='pdf-sign'){
      const status=document.getElementById('x-status');
      window.TooloraSignature={dataUrl:null};
      const pad=document.getElementById('x-sign-pad'),ctx=pad.getContext('2d');let drawing=false,last=null;
      const point=e=>{const r=pad.getBoundingClientRect();return{x:(e.clientX-r.left)*pad.width/r.width,y:(e.clientY-r.top)*pad.height/r.height};};
      pad.addEventListener('pointerdown',e=>{drawing=true;last=point(e);pad.setPointerCapture(e.pointerId);});
      pad.addEventListener('pointermove',e=>{if(!drawing)return;const p=point(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);ctx.strokeStyle='#111827';ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();last=p;window.TooloraSignature.dataUrl=pad.toDataURL('image/png');const mark=document.getElementById('x-sign-mark');if(mark)mark.src=window.TooloraSignature.dataUrl;});
      const stop=()=>{drawing=false;last=null;};pad.addEventListener('pointerup',stop);pad.addEventListener('pointercancel',stop);
      document.getElementById('x-sign-clear').onclick=()=>{ctx.clearRect(0,0,pad.width,pad.height);window.TooloraSignature.dataUrl=null;};
      document.getElementById('x-sign-image').addEventListener('change',e=>{const file=e.target.files?.[0];if(!file)return;if(!['image/png','image/jpeg'].includes(file.type)||file.size>8*1024*1024){status.textContent='Choose a PNG or JPG signature image smaller than 8 MB.';return;}const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const c=document.createElement('canvas'),scale=Math.min(1,1400/img.width,500/img.height);c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);window.TooloraSignature.dataUrl=c.toDataURL('image/png');const mark=document.getElementById('x-sign-mark');if(mark)mark.src=window.TooloraSignature.dataUrl;URL.revokeObjectURL(url);};img.onerror=()=>{URL.revokeObjectURL(url);status.textContent='Could not read the signature image.';};img.src=url;});
      document.getElementById('x-sign-preview').onclick=async()=>{const file=document.getElementById('x-file').files?.[0];if(!file){status.textContent='Choose a PDF file first.';return;}try{status.textContent='Loading PDF preview…';await loadExternal('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',()=>!!window.pdfjsLib?.getDocument);window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';const doc=await window.pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise,pageNo=Number(document.getElementById('x-sign-page').value);if(!Number.isInteger(pageNo)||pageNo<1||pageNo>doc.numPages)throw Error('Choose a page between 1 and '+doc.numPages+'.');const page=await doc.getPage(pageNo),viewport=page.getViewport({scale:1.35}),canvas=document.createElement('canvas');canvas.dataset.pdfPage='true';canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);const stage=document.getElementById('x-sign-stage');stage.innerHTML='';stage.appendChild(canvas);await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;canvas.style.cssText='display:block;width:100%;height:auto;background:white;border:1px solid #d1d5db;border-radius:8px';stage.style.position='relative';const mark=document.createElement('img');mark.id='x-sign-mark';mark.alt='Signature placement';mark.draggable=false;mark.style.cssText='position:absolute;left:12%;top:72%;width:'+document.getElementById('x-sign-size').value+'%;height:auto;max-height:24%;object-fit:contain;cursor:move;touch-action:none;user-select:none';if(window.TooloraSignature.dataUrl)mark.src=window.TooloraSignature.dataUrl;stage.appendChild(mark);let drag=null;mark.addEventListener('pointerdown',e=>{const r=canvas.getBoundingClientRect();drag={x:(e.clientX-r.left)/r.width*100-parseFloat(mark.style.left),y:(e.clientY-r.top)/r.height*100-parseFloat(mark.style.top)};mark.setPointerCapture(e.pointerId);e.preventDefault();});mark.addEventListener('pointermove',e=>{if(!drag)return;const r=canvas.getBoundingClientRect(),w=mark.getBoundingClientRect().width/r.width*100,h=mark.getBoundingClientRect().height/r.height*100;mark.style.left=Math.max(0,Math.min(100-w,(e.clientX-r.left)/r.width*100-drag.x))+'%';mark.style.top=Math.max(0,Math.min(100-h,(e.clientY-r.top)/r.height*100-drag.y))+'%';});mark.addEventListener('pointerup',()=>drag=null);mark.addEventListener('pointercancel',()=>drag=null);document.getElementById('x-sign-size').oninput=e=>{mark.style.width=e.target.value+'%';};status.textContent='PDF preview loaded. Drag the signature into position.';}catch(err){status.textContent=err.message||'Could not load PDF preview.';}};
      document.getElementById('x-sign-page').addEventListener('change',()=>{document.getElementById('x-sign-stage').innerHTML='<p>Load the preview again for the selected page.</p>';});
    }
    if(id==='image-crop'){
      window.TooloraCropSelection=null;
      const input=document.getElementById('x-file'),stage=document.getElementById('x-crop-stage'),ratio=document.getElementById('x-crop-ratio');
      let img=null,canvas=null,ctx=null,drag=null,selection=null,previewUrl=null;
      const draw=()=>{
        if(!canvas||!img)return;
        ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
        if(selection&&selection.width>0&&selection.height>0){
          ctx.save();ctx.fillStyle='rgba(0,0,0,.42)';ctx.fillRect(0,0,canvas.width,canvas.height);
          const x=selection.x*canvas.width,y=selection.y*canvas.height,w=selection.width*canvas.width,h=selection.height*canvas.height;
          ctx.clearRect(x,y,w,h);ctx.strokeStyle='#2563eb';ctx.lineWidth=Math.max(2,canvas.width/350);ctx.strokeRect(x,y,w,h);ctx.restore();
        }
      };
      const update=()=>{window.TooloraCropSelection=selection;draw();};
      const point=e=>{
        const r=canvas.getBoundingClientRect();
        return {x:Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y:Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))};
      };
      input.addEventListener('change',()=>{
        const file=input.files?.[0];drag=null;selection=null;window.TooloraCropSelection=null;
        if(previewUrl)URL.revokeObjectURL(previewUrl);previewUrl=null;canvas=null;ctx=null;
        if(!file){stage.textContent='Choose an image to see the preview.';return;}
        if(!file.type.startsWith('image/')||file.size>40*1024*1024){stage.textContent='Choose a supported image up to 40 MB.';return;}
        previewUrl=URL.createObjectURL(file);img=new Image();
        img.onload=()=>{
          canvas=document.createElement('canvas');
          const scale=Math.min(1,1100/img.naturalWidth,800/img.naturalHeight);
          canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
          ctx=canvas.getContext('2d');if(!ctx){stage.textContent='Could not create the image preview.';return;}
          canvas.style.cssText='display:block;width:100%;height:auto;touch-action:none;cursor:crosshair;border-radius:8px';
          stage.innerHTML='';stage.appendChild(canvas);selection={x:.1,y:.1,width:.8,height:.8};update();
        };
        img.onerror=()=>{stage.textContent='Could not preview this image.';};
        img.src=previewUrl;
      });
      stage.addEventListener('pointerdown',e=>{
        if(!canvas||e.target!==canvas)return;
        drag=point(e);selection={x:drag.x,y:drag.y,width:0,height:0};
        try{canvas.setPointerCapture(e.pointerId);}catch(_){}
        update();e.preventDefault();
      });
      stage.addEventListener('pointermove',e=>{
        if(!drag||!canvas)return;
        const p=point(e),dx=p.x-drag.x,dy=p.y-drag.y,sx=dx<0?-1:1,sy=dy<0?-1:1;
        let w=Math.abs(dx),h=Math.abs(dy);
        if(ratio.value!=='free'){
          const parts=ratio.value.split(':').map(Number),target=(parts[0]/parts[1])*(canvas.height/canvas.width);
          if(!Number.isFinite(target)||target<=0)return;
          if(w===0&&h>0)w=h*target;else if(h===0&&w>0)h=w/target;
          if(w/h>target)h=w/target;else w=h*target;
          const maxW=sx>0?1-drag.x:drag.x,maxH=sy>0?1-drag.y:drag.y;
          const factor=Math.min(1,maxW/Math.max(w,1e-9),maxH/Math.max(h,1e-9));
          w*=factor;h*=factor;
        }
        const x=sx>0?drag.x:drag.x-w,y=sy>0?drag.y:drag.y-h;
        selection={x:Math.max(0,x),y:Math.max(0,y),width:Math.max(0,w),height:Math.max(0,h)};update();
      });
      const stop=()=>{drag=null;};
      stage.addEventListener('pointerup',stop);stage.addEventListener('pointercancel',stop);stage.addEventListener('lostpointercapture',stop);
      ratio.addEventListener('change',()=>{
        if(!canvas||!selection)return;
        if(ratio.value==='free'){update();return;}
        const parts=ratio.value.split(':').map(Number),target=(parts[0]/parts[1])*(canvas.height/canvas.width);
        if(!Number.isFinite(target)||target<=0)return;
        const maxW=Math.min(1,target),maxH=maxW/target;
        let w=Math.min(Math.max(selection.width,0.01),maxW),h=w/target;
        if(h>maxH){h=maxH;w=h*target;}
        const cx=selection.x+selection.width/2,cy=selection.y+selection.height/2;
        const x=Math.max(0,Math.min(1-w,cx-w/2)),y=Math.max(0,Math.min(1-h,cy-h/2));
        selection={x,y,width:w,height:h};update();
      });
      document.getElementById('x-crop-reset').onclick=()=>{
        if(!canvas)return;
        if(ratio.value==='free')selection={x:0,y:0,width:1,height:1};
        else{
          const parts=ratio.value.split(':').map(Number),target=(parts[0]/parts[1])*(canvas.height/canvas.width);
          const w=Math.min(1,target),h=w/target;selection={x:(1-w)/2,y:(1-h)/2,width:w,height:h};
        }
        update();
      };
    }
    document.getElementById('x-run').onclick=()=>run(id);
    setTimeout(()=>panel.scrollIntoView({behavior:'smooth',block:'start'}),80);
  }
  function save(blob,name){const a=document.getElementById('x-download');a.href=URL.createObjectURL(blob);a.download=name;a.textContent='Download '+name;a.hidden=false;}
  async function loadExternal(src,test){if(test())return;await new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=()=>test()?ok():no(new Error('A required formatting library did not load correctly.'));s.onerror=()=>no(new Error('Could not load a required library. Check your connection and try again.'));document.head.appendChild(s);});}
  async function lib(){await loadExternal('https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js',()=>!!window.PDFLib);return window.PDFLib;}
  function indentMarkup(element,depth=0){
    const children=Array.from(element.childNodes);
    children.filter(n=>n.nodeType===1).forEach(n=>indentMarkup(n,depth+1));
    const hasElements=children.some(n=>n.nodeType===1);
    const hasText=children.some(n=>n.nodeType===3&&n.nodeValue.trim());
    if(!hasElements||hasText)return;
    const meaningful=children.filter(n=>!(n.nodeType===3&&!n.nodeValue.trim()));
    while(element.firstChild)element.removeChild(element.firstChild);
    meaningful.forEach((node,index)=>{
      element.appendChild(element.ownerDocument.createTextNode('\n'+'  '.repeat(depth+1)));
      element.appendChild(node);
    });
    element.appendChild(element.ownerDocument.createTextNode('\n'+'  '.repeat(depth)));
  }
  function minifyCSS(source){
    let out='',quote='',escaped=false,inComment=false,pendingSpace=false;
    for(let i=0;i<source.length;i++){
      const ch=source[i],next=source[i+1];
      if(inComment){if(ch==='*'&&next==='/'){inComment=false;i++;pendingSpace=true;}continue;}
      if(quote){
        out+=ch;
        if(escaped)escaped=false;
        else if(ch==='\\')escaped=true;
        else if(ch===quote)quote='';
        continue;
      }
      if(ch==='/'&&next==='*'){inComment=true;i++;pendingSpace=true;continue;}
      if(ch==='"'||ch==="'"){
        if(pendingSpace&&out&&!/[{(:,;]$/.test(out))out+=' ';
        pendingSpace=false;quote=ch;out+=ch;continue;
      }
      if(/\s/.test(ch)){pendingSpace=true;continue;}
      if(pendingSpace&&out&&!/[{(:,;]$/.test(out)&&!/[{}:,;]/.test(ch))out+=' ';
      pendingSpace=false;out+=ch;
    }
    return out.trim();
  }
  async function formatJavaScript(source){await loadExternal('https://cdn.jsdelivr.net/npm/prettier@3.3.3/standalone.js',()=>!!window.prettier);await loadExternal('https://cdn.jsdelivr.net/npm/prettier@3.3.3/plugins/babel.js',()=>!!window.prettierPlugins?.babel);await loadExternal('https://cdn.jsdelivr.net/npm/prettier@3.3.3/plugins/estree.js',()=>!!window.prettierPlugins?.estree);return await window.prettier.format(source,{parser:'babel',plugins:[window.prettierPlugins.babel,window.prettierPlugins.estree],semi:true,singleQuote:true});}
  async function run(id){
    const status=document.getElementById('x-status'),out=document.getElementById('x-output'),v=document.getElementById('x-text')?.value||'';
    status.textContent='Processing…';out.textContent='';
    try{
      if(id==='yaml-to-json'){
        if(!v.trim())throw Error('Paste YAML data first.');
        if(v.length>1024*1024)throw Error('Maximum YAML input size is 1 MB.');
        if(!window.jsyaml)await loadExternal('https://cdn.jsdelivr.net/npm/js-yaml@4.1.0/dist/js-yaml.min.js',()=>!!window.jsyaml);
        const parsed=window.jsyaml.load(v,{schema:window.jsyaml.DEFAULT_SCHEMA});
        const json=JSON.stringify(parsed,null,2);
        if(typeof json!=='string')throw Error('The YAML document does not contain a JSON-compatible value.');
        out.textContent=json;
        save(new Blob([json],{type:'application/json;charset=utf-8'}),'toolora-converted.json');status.textContent='Valid YAML converted to JSON. Download is ready.';return;
      }
      if(id==='heic-to-jpg'){
        const files=[...document.getElementById('x-file').files];if(!files.length)throw Error('Choose one or more HEIC or HEIF photos.');
        if(files.length>30)throw Error('Choose no more than 30 photos at once.');
        if(files.some(f=>!(/\.(heic|heif)$/i.test(f.name)||['image/heic','image/heif','image/heic-sequence','image/heif-sequence'].includes((f.type||'').toLowerCase()))))throw Error('Every selected file must be HEIC or HEIF.');
        if(files.some(f=>!f.size||f.size>40*1024*1024))throw Error('Each photo must be non-empty and 40 MB or smaller.');
        if(files.reduce((n,f)=>n+f.size,0)>200*1024*1024)throw Error('The combined upload limit is 200 MB.');
        await loadExternal('https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js',()=>typeof window.heic2any==='function');
        if(!window.JSZip)await loadExternal('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',()=>!!window.JSZip);
        const zip=new JSZip();let convertedCount=0;
        for(let index=0;index<files.length;index++){
          const f=files[index];status.textContent='Converting photo '+(index+1)+' of '+files.length+'…';
          const converted=await window.heic2any({blob:f,toType:'image/jpeg',quality:0.92}),images=Array.isArray(converted)?converted:[converted];
          if(!images.length||images.some(blob=>!(blob instanceof Blob)||!blob.size))throw Error('Could not convert '+f.name+'.');
          const base=(f.name.replace(/\.(heic|heif)$/i,'')||('photo-'+(index+1)));
          images.forEach((blob,n)=>zip.file(base+(images.length>1?'-'+String(n+1).padStart(2,'0'):'')+'.jpg',blob));
          convertedCount+=images.length;
        }
        save(await zip.generateAsync({type:'blob'}),'toolora-heic-converted.zip');
        status.textContent=convertedCount+' JPG image(s) created from '+files.length+' HEIC/HEIF file(s). Download the ZIP.';return;
      }
      if(id==='url-to-mp3'){
        const raw=document.getElementById('x-audio-url').value.trim();
        if(!/^https?:\/\//i.test(raw))throw Error('Enter a valid direct http(s) audio URL.');
        const u=new URL(raw);if(u.username||u.password)throw Error('URLs containing login credentials are not supported.');
        status.textContent='Downloading audio…';
        const response=await fetch(u.href,{mode:'cors'});
        if(!response.ok)throw Error('The audio server returned HTTP '+response.status+'.');
        const type=(response.headers.get('content-type')||'').split(';')[0].trim().toLowerCase();
        const ext=/\.(mp3|wav|ogg|oga|m4a|aac|flac)(?:$|[?#])/i.test(u.href);
        if(type==='text/html'||type==='application/json'||type.startsWith('text/'))throw Error('The URL returned a webpage or text file, not audio.');
        if(!type.startsWith('audio/')&&!(type==='application/octet-stream'&&ext)&&!(!type&&ext))throw Error('The URL does not appear to point to an audio file.');
        const maxBytes=50*1024*1024,declared=Number(response.headers.get('content-length')||0);
        if(declared>maxBytes)throw Error('Maximum audio file size is 50 MB.');
        let source;
        if(response.body?.getReader){
          const reader=response.body.getReader(),chunks=[];let total=0;
          try{
            while(true){
              const part=await reader.read();if(part.done)break;
              total+=part.value.byteLength;
              if(total>maxBytes){await reader.cancel();throw Error('Maximum audio file size is 50 MB.');}
              chunks.push(part.value);
            }
          }catch(err){try{await reader.cancel();}catch(_){}throw err;}
          source=new Blob(chunks,{type:type||'application/octet-stream'});
        }else{
          source=await response.blob();
          if(source.size>maxBytes)throw Error('Maximum audio file size is 50 MB.');
        }
        if(!source.size)throw Error('The audio file is empty.');
        if(type==='audio/mpeg'||/\.mp3(?:$|[?#])/i.test(u.href)){
          save(new Blob([source],{type:'audio/mpeg'}),'toolora-audio.mp3');status.textContent='MP3 download is ready.';return;
        }
        status.textContent='Converting audio to MP3…';
        if(!window.lamejs)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js';s.onload=()=>window.lamejs?ok():no(new Error('MP3 encoder did not load correctly.'));s.onerror=()=>no(new Error('Could not load the MP3 encoder. Check your connection and try again.'));document.head.appendChild(s);});
        const AudioCtx=window.AudioContext||window.webkitAudioContext;if(!AudioCtx)throw Error('Audio conversion is not supported in this browser.');
        const ctx=new AudioCtx();let decoded;
        try{decoded=await ctx.decodeAudioData(await source.arrayBuffer());}finally{await ctx.close();}
        const rate=decoded.sampleRate;
        if(![44100,48000].includes(rate))throw Error('This audio sample rate is not supported. Try a 44.1 or 48 kHz audio file.');
        if(decoded.duration>900)throw Error('Maximum audio duration for conversion is 15 minutes.');
        const channels=Math.min(2,decoded.numberOfChannels),encoder=new lamejs.Mp3Encoder(channels,rate,128),chunks=[];
        const left=decoded.getChannelData(0),right=channels===2?decoded.getChannelData(1):null,block=1152;
        for(let pos=0;pos<decoded.length;pos+=block){
          const end=Math.min(pos+block,decoded.length),l=new Int16Array(end-pos),rr=channels===2?new Int16Array(end-pos):null;
          for(let i=pos;i<end;i++){l[i-pos]=Math.max(-32768,Math.min(32767,left[i]*32767));if(rr)rr[i-pos]=Math.max(-32768,Math.min(32767,right[i]*32767));}
          const buf=channels===2?encoder.encodeBuffer(l,rr):encoder.encodeBuffer(l);if(buf.length)chunks.push(new Uint8Array(buf));
        }
        const tail=encoder.flush();if(tail.length)chunks.push(new Uint8Array(tail));
        save(new Blob(chunks,{type:'audio/mpeg'}),'toolora-converted.mp3');status.textContent='Conversion complete. Download your MP3.';return;
      }
      if(['pdf-rotate','pdf-compress','pdf-sign'].includes(id)){
        const f=document.getElementById('x-file').files[0];if(!f)throw Error('Choose a PDF file.');
        if(!f.size)throw Error('The selected PDF is empty.');
        if(f.size>100*1024*1024)throw Error('Maximum PDF size is 100 MB.');
        const data=await f.arrayBuffer();
        if(new TextDecoder().decode(data.slice(0,5))!=='%PDF-')throw Error('The selected file does not appear to be a valid PDF.');
        const {PDFDocument,degrees}=await lib(),pdf=await PDFDocument.load(data,{updateMetadata:false});
        if(!pdf.getPageCount())throw Error('The PDF does not contain any pages.');
        if(id==='pdf-compress'){
          const quality=document.getElementById('x-compress-quality').value,settings={strong:{scale:.85,jpeg:.48,label:'Strong'},balanced:{scale:1,jpeg:.66,label:'Balanced'},high:{scale:1.35,jpeg:.84,label:'High quality'}}[quality];if(!settings)throw Error('Choose a compression quality.');
          status.textContent='Compressing pages… this may take a moment.';
          await loadExternal('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',()=>!!window.pdfjsLib?.getDocument);window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          const source=await window.pdfjsLib.getDocument({data}).promise,out=await PDFDocument.create();let totalPixels=0;
          for(let pageNo=1;pageNo<=source.numPages;pageNo++){
            const srcPage=await source.getPage(pageNo),viewport=srcPage.getViewport({scale:settings.scale}),canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
            const pixels=canvas.width*canvas.height;totalPixels+=pixels;if(pixels>24000000||totalPixels>120000000){canvas.width=0;canvas.height=0;srcPage.cleanup();throw Error('This PDF is too large to safely compress in your browser at this quality. Try Strong quality or split the PDF.');}
            try{const ctx=canvas.getContext('2d');if(!ctx)throw Error('Could not create a page canvas.');await srcPage.render({canvasContext:ctx,viewport}).promise;const blob=await new Promise(ok=>canvas.toBlob(ok,'image/jpeg',settings.jpeg));if(!blob)throw Error('Could not compress page '+pageNo+'.');const jpg=await out.embedJpg(await blob.arrayBuffer()),page=out.addPage([viewport.width/settings.scale,viewport.height/settings.scale]);page.drawImage(jpg,{x:0,y:0,width:page.getWidth(),height:page.getHeight()});}finally{canvas.width=0;canvas.height=0;srcPage.cleanup();}
          }
          const bytes=await out.save({useObjectStreams:true}),blob=new Blob([bytes],{type:'application/pdf'});save(blob,'toolora-compressed.pdf');const delta=f.size-blob.size,pct=f.size?delta/f.size*100:0;
          status.textContent=(delta>0?'Reduced by '+pct.toFixed(1)+'% ('+(delta/1024).toFixed(1)+' KB saved). ':'Result is '+Math.abs(pct).toFixed(1)+'% larger. ')+settings.label+' quality. Note: pages are converted to images; selectable text, links, forms and document layers are not preserved.';return;
        }
        if(id==='pdf-rotate'){
          const deg=Number(document.getElementById('x-rotation').value),raw=document.getElementById('x-rotate-pages').value.trim().toLowerCase(),count=pdf.getPageCount();
          if(![90,180,270].includes(deg))throw Error('Choose a rotation of 90°, 180° or 270°.');
          if(!raw)throw Error('Enter all or at least one page number/range.');
          let pages=[];
          if(raw==='all')pages=pdf.getPages();
          else{
            const indexes=new Set();
            for(const part of raw.split(',')){
              const m=part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
              if(!m)throw Error('Use all or page ranges such as 1-3, 5.');
              const first=Number(m[1]),last=Number(m[2]||m[1]);
              if(!Number.isSafeInteger(first)||!Number.isSafeInteger(last)||first<1||last<first||last>count)throw Error('Invalid page range: '+part.trim()+'. This PDF has '+count+' pages.');
              for(let n=first;n<=last;n++){
                if(indexes.has(n-1))throw Error('Page '+n+' is listed more than once.');
                indexes.add(n-1);
                if(indexes.size>10000)throw Error('Select no more than 10,000 pages at once.');
              }
            }
            pages=[...indexes].map(n=>pdf.getPages()[n]);
          }
          if(!pages.length)throw Error('No PDF pages were selected.');
          pages.forEach((p,index)=>{
            const angle=((p.getRotation().angle+deg)%360+360)%360;
            p.setRotation(degrees(angle));
            if(index===0||index===pages.length-1||index%25===0)status('Rotating page '+(index+1)+' of '+pages.length+'…');
          });
        }
        if(id==='pdf-sign'){
          const signature=window.TooloraSignature;if(!signature?.dataUrl)throw Error('Draw or upload a signature first.');
          const pageNo=Number(document.getElementById('x-sign-page').value);if(!Number.isInteger(pageNo)||pageNo<1||pageNo>pdf.getPageCount())throw Error('Choose a valid PDF page number.');
          const stage=document.getElementById('x-sign-stage'),pageCanvas=stage.querySelector('canvas[data-pdf-page]'),mark=stage.querySelector('#x-sign-mark');if(!pageCanvas||!mark)throw Error('Load the PDF preview and position your signature first.');
          const rect=pageCanvas.getBoundingClientRect(),mr=mark.getBoundingClientRect();if(!rect.width||!rect.height||!mr.width||!mr.height)throw Error('The signature preview is not ready.');
          const page=pdf.getPages()[pageNo-1],x=(mr.left-rect.left)*page.getWidth()/rect.width,w=mr.width*page.getWidth()/rect.width,h=mr.height*page.getHeight()/rect.height,y=page.getHeight()-(mr.top-rect.top)*page.getHeight()/rect.height-h;
          const bytes=await fetch(signature.dataUrl).then(r=>r.arrayBuffer()),png=await pdf.embedPng(bytes);page.drawImage(png,{x,y,width:w,height:h});
        }
        save(new Blob([await pdf.save({useObjectStreams:true})],{type:'application/pdf'}),'toolora-'+id+'.pdf');status.textContent='Done. Download your PDF.';return;
      }
      if(id==='pdf-to-jpg'){
        const f=document.getElementById('x-file').files[0];if(!f)throw Error('Choose a PDF file.');
        if(!f.size)throw Error('The selected PDF is empty.');
        if(f.size>100*1024*1024)throw Error('Maximum PDF size is 100 MB.');
        const data=await f.arrayBuffer();
        if(new TextDecoder().decode(data.slice(0,5))!=='%PDF-')throw Error('The selected file does not appear to be a valid PDF.');
        await loadExternal('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',()=>!!window.pdfjsLib?.getDocument);
        await loadExternal('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',()=>!!window.JSZip);
        window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        const pdf=await window.pdfjsLib.getDocument({data}).promise,zip=new window.JSZip(),scale=Number(document.getElementById('x-pdf-jpg-quality').value);
        if(![1,1.5,2].includes(scale))throw Error('Choose a supported image quality.');
        if(pdf.numPages>100)throw Error('This PDF has more than 100 pages. Split it into smaller files first.');
        let totalPixels=0;
        for(let pageNo=1;pageNo<=pdf.numPages;pageNo++){
          status.textContent='Converting page '+pageNo+' of '+pdf.numPages+'…';
          const page=await pdf.getPage(pageNo),viewport=page.getViewport({scale}),canvas=document.createElement('canvas');
          canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
          totalPixels+=canvas.width*canvas.height;if(canvas.width*canvas.height>24000000||totalPixels>120000000){canvas.width=0;canvas.height=0;page.cleanup();throw Error('This PDF is too large to convert safely at the selected quality. Choose Standard quality or split the PDF.');}
          try{
            const context=canvas.getContext('2d');if(!context)throw Error('Could not create an image canvas for page '+pageNo+'.');
            await page.render({canvasContext:context,viewport}).promise;
            const blob=await new Promise(ok=>canvas.toBlob(ok,'image/jpeg',.9));
            if(!blob)throw Error('Could not convert page '+pageNo+'.');
            zip.file('page-'+String(pageNo).padStart(3,'0')+'.jpg',blob);
          }finally{
            canvas.width=0;canvas.height=0;page.cleanup();
          }
        }
        const archive=await zip.generateAsync({type:'blob'});
        save(archive,'toolora-pdf-pages.zip');status.textContent=pdf.numPages+' page(s) converted. Download the ZIP archive.';return;
      }
      if(id==='jpg-to-pdf'){
        const files=[...(window.TooloraJpgPdfFiles||document.getElementById('x-file').files)];if(!files.length)throw Error('Choose one or more images.');
        if(files.some(f=>!f.size||f.size>40*1024*1024))throw Error('Each image must be non-empty and 40 MB or smaller.');
        if(files.reduce((sum,f)=>sum+f.size,0)>100*1024*1024)throw Error('The combined image size must not exceed 100 MB.');
        const {PDFDocument}=await lib(),pdf=await PDFDocument.create();
        for(const f of files){
          const bytes=await f.arrayBuffer(),view=new Uint8Array(bytes),isPng=view.length>=8&&view[0]===137&&view[1]===80&&view[2]===78&&view[3]===71&&view[4]===13&&view[5]===10&&view[6]===26&&view[7]===10,isJpg=view.length>=3&&view[0]===255&&view[1]===216&&view[2]===255;
          let img;if(isPng)img=await pdf.embedPng(bytes);else if(isJpg)img=await pdf.embedJpg(bytes);else throw Error(f.name+' is not a valid JPG or PNG image.');
          const size=document.getElementById('x-jpg-page-size').value;
          let pageWidth=img.width,pageHeight=img.height,drawWidth=img.width,drawHeight=img.height,x=0,y=0;
          if(size!=='original'){
            const dims=size==='a4'?[595.28,841.89]:size==='a4-landscape'?[841.89,595.28]:[612,792];
            [pageWidth,pageHeight]=dims;const scale=Math.min(pageWidth/img.width,pageHeight/img.height);
            drawWidth=img.width*scale;drawHeight=img.height*scale;x=(pageWidth-drawWidth)/2;y=(pageHeight-drawHeight)/2;
          }
          const page=pdf.addPage([pageWidth,pageHeight]);page.drawImage(img,{x,y,width:drawWidth,height:drawHeight});
        }
        const bytes=await pdf.save();if(!bytes.length)throw Error('The PDF could not be created.');
        save(new Blob([bytes],{type:'application/pdf'}),'toolora-images.pdf');status.textContent='Done. '+files.length+' image(s) added to the PDF.';return;
      }
      if(id==='webp-convert'){
        const files=[...document.getElementById('x-file').files];if(!files.length)throw Error('Choose one or more images.');
        if(files.length>30)throw Error('Choose no more than 30 images at once.');
        if(files.some(f=>!f.size||f.size>40*1024*1024))throw Error('Each image must be non-empty and 40 MB or smaller.');
        if(files.reduce((n,f)=>n+f.size,0)>200*1024*1024)throw Error('The combined upload limit is 200 MB.');
        if(files.some(f=>!/^image\/(jpeg|png|webp|gif|bmp|avif)$/i.test(f.type||'')))throw Error('Choose supported image files (JPEG, PNG, WebP, GIF, BMP or AVIF).');
        await loadExternal('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js',()=>!!window.JSZip);
        const quality=Number(document.getElementById('x-webp-quality').value)/100,zip=new JSZip();let done=0;
        for(let i=0;i<files.length;i++){
          const f=files[i],url=URL.createObjectURL(f),img=new Image(),canvas=document.createElement('canvas');
          try{
            status.textContent='Converting image '+(i+1)+' of '+files.length+'…';
            await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(new Error('Could not read '+f.name+'.'));img.src=url;});
            if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>40000000)throw Error(f.name+' has invalid or excessively large dimensions.');
            canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
            const ctx=canvas.getContext('2d');if(!ctx)throw Error('Could not create an image canvas.');
            ctx.drawImage(img,0,0);const blob=await new Promise(ok=>canvas.toBlob(ok,'image/webp',quality));
            if(!blob||blob.type!=='image/webp')throw Error('WebP export is not supported by this browser.');
            const name=f.name.replace(/\.[^.]+$/,'')||('image-'+(i+1));zip.file(name+'.webp',blob);done++;
          }finally{canvas.width=0;canvas.height=0;img.src='';URL.revokeObjectURL(url);}
        }
        const archive=await zip.generateAsync({type:'blob'});save(archive,'toolora-webp-images.zip');
        status.textContent=done+' image(s) converted to WebP. Download the ZIP archive.';return;
      }
      if(['image-gray','image-crop'].includes(id)){
        const f=document.getElementById('x-file').files[0];if(!f)throw Error('Choose an image.');
        if(!f.size)throw Error('The selected image is empty.');
        if(f.size>40*1024*1024)throw Error('Maximum image size is 40 MB.');
        if(!/^image\/(jpeg|png|webp|gif|bmp|avif)$/i.test(f.type||''))throw Error('Choose a supported image file (JPEG, PNG, WebP, GIF, BMP or AVIF).');
        const img=new Image(),url=URL.createObjectURL(f),c=document.createElement('canvas');
        try{
          await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(new Error('Could not read this image file.'));img.src=url;});
          if(!img.naturalWidth||!img.naturalHeight)throw Error('The image has invalid dimensions.');
          let sx=0,sy=0,sw=img.naturalWidth,sh=img.naturalHeight;
          if(id==='image-crop'){
            const selection=window.TooloraCropSelection;if(!selection||!selection.width||!selection.height)throw Error('Drag on the image preview to select a crop area.');
            sx=Math.max(0,Math.round(selection.x*img.naturalWidth));sy=Math.max(0,Math.round(selection.y*img.naturalHeight));sw=Math.min(img.naturalWidth-sx,Math.round(selection.width*img.naturalWidth));sh=Math.min(img.naturalHeight-sy,Math.round(selection.height*img.naturalHeight));
            if(sw<2||sh<2)throw Error('Select a larger crop area.');
          }
          const outW=Math.max(1,Math.round(sw)),outH=Math.max(1,Math.round(sh));
          if(outW*outH>40000000)throw Error('The output image would be too large to process safely (maximum 40 megapixels).');
          c.width=outW;c.height=outH;const ctx=c.getContext('2d');if(!ctx)throw Error('Could not create an image canvas.');
          ctx.drawImage(img,sx,sy,sw,sh,0,0,outW,outH);
          if(id==='image-gray'){const data=ctx.getImageData(0,0,c.width,c.height);for(let i=0;i<data.data.length;i+=4){const y=.299*data.data[i]+.587*data.data[i+1]+.114*data.data[i+2];data.data[i]=data.data[i+1]=data.data[i+2]=y;}ctx.putImageData(data,0,0);}
          const blob=await new Promise(ok=>c.toBlob(ok,'image/png'));
          if(!blob)throw Error('The browser could not create the output image.');
          save(blob,'toolora-image.png');status.textContent='Done. Download the PNG image.'; 
        }finally{c.width=0;c.height=0;img.src='';URL.revokeObjectURL(url);}
        return;
      }
      let result='';
      const textTools=['word-count','remove-spaces','sort-lines','html-format','css-minify','js-format','xml-format'];
      if(textTools.includes(id)){
        if(!v.trim())throw Error('Enter some text or code first.');
        if(v.length>1024*1024)throw Error('Maximum input size is 1 MB.');
      }
      if(id==='word-count'){const words=v.trim()?v.trim().split(/\s+/).length:0;result='Words: '+words+'\nCharacters: '+v.length+'\nCharacters without spaces: '+v.replace(/\s/g,'').length;}
      if(id==='remove-spaces')result=v.replace(/[ \t]+/g,' ').replace(/^\s+|\s+$/gm,'');
      if(id==='sort-lines')result=v.split(/\r?\n/).sort((a,b)=>a.localeCompare(b)).join('\n');
      if(id==='html-format'||id==='xml-format'){const doc=new DOMParser().parseFromString(v,id==='xml-format'?'application/xml':'text/html');if(id==='xml-format'&&doc.querySelector('parsererror'))throw Error('Invalid XML. Please check the document syntax.');indentMarkup(doc.documentElement);const serialized=new XMLSerializer().serializeToString(doc.documentElement);result=id==='html-format'?'<!doctype html>\n'+serialized:serialized;}
      if(id==='css-minify')result=minifyCSS(v);
      if(id==='js-format')result=await formatJavaScript(v);
      if(id==='text-compare'){
        const a=document.getElementById('x-a').value,b=document.getElementById('x-b').value;
        if(a.length>1024*1024||b.length>1024*1024)throw Error('Each text must be 1 MB or smaller.');
        if(a===b)result='The texts are identical. No changes found.';
        else{
          const aa=a.split(/\r?\n/),bb=b.split(/\r?\n/),cols=bb.length+1,cells=(aa.length+1)*cols;
          if(cells>2000000)throw Error('These texts contain too many lines for a detailed comparison. Try comparing smaller sections.');
          const dp=new Uint32Array(cells);
          for(let i=aa.length-1;i>=0;i--){
            for(let j=bb.length-1;j>=0;j--){
              dp[i*cols+j]=aa[i]===bb[j]?dp[(i+1)*cols+j+1]+1:Math.max(dp[(i+1)*cols+j],dp[i*cols+j+1]);
            }
          }
          const lines=[];let i=0,j=0,removed=0,added=0,unchanged=0;
          while(i<aa.length&&j<bb.length){
            if(aa[i]===bb[j]){lines.push('  '+aa[i]);i++;j++;unchanged++;}
            else if(dp[(i+1)*cols+j]>=dp[i*cols+j+1]){lines.push('- '+aa[i]);i++;removed++;}
            else{lines.push('+ '+bb[j]);j++;added++;}
          }
          while(i<aa.length){lines.push('- '+aa[i++]);removed++;}
          while(j<bb.length){lines.push('+ '+bb[j++]);added++;}
          result='Comparison summary: '+removed+' removed · '+added+' added · '+unchanged+' unchanged line(s)\n\nDifferences (- original, + new):\n'+lines.join('\n');
        }
      }
      if(id==='percent-calc'){
        const a=document.getElementById('x-a').value.trim(),b=document.getElementById('x-b').value.trim();
        if(!a||!b)throw Error('Enter both the percentage and the number.');
        const p=Number(a),n=Number(b);if(!Number.isFinite(p)||!Number.isFinite(n))throw Error('Enter valid numbers.');
        result=String(Number((p/100*n).toFixed(6)));
      }
      if(id==='unit-convert'){
        const raw=document.getElementById('x-a').value.trim();if(!raw)throw Error('Enter a value to convert.');
        const n=Number(raw);if(!Number.isFinite(n))throw Error('Enter a valid number.');
        const u=document.getElementById('x-unit').value,fn={'km-mi':x=>x*.621371,'mi-km':x=>x/0.621371,'kg-lb':x=>x*2.20462,'lb-kg':x=>x/2.20462,'c-f':x=>x*9/5+32,'f-c':x=>(x-32)*5/9}[u];
        if(!fn)throw Error('Unsupported conversion.');
        result=String(Number(fn(n).toFixed(6)));
      }
      out.textContent=result;status.textContent='Done.';
      if(['remove-spaces','sort-lines','html-format','css-minify','js-format','xml-format'].includes(id)){
        const ext={'html-format':'html','xml-format':'xml','css-minify':'css','js-format':'js'}[id]||'txt';
        const mime={'html-format':'text/html','xml-format':'application/xml','css-minify':'text/css','js-format':'text/javascript'}[id]||'text/plain';
        save(new Blob([result],{type:mime+';charset=utf-8'}),'toolora-result.'+ext);
      }
    }catch(e){status.textContent=e.message||'Something went wrong.';}
  }
  menu.addEventListener('click',e=>{const b=e.target.closest('[data-extra]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();open(b.dataset.extra);},true);
  document.addEventListener('click',e=>{if(e.target.closest('.tool[data-tool],.tool[data-advanced]')){panel.hidden=true;showBase(true);}},true);
  const style=document.createElement('style');style.textContent='#extra-tool-panel .crop-stage{max-width:760px;min-height:90px;padding:8px;border:1px solid var(--line);border-radius:10px;background:#f3f4f6;overflow:hidden}#extra-tool-panel .crop-stage canvas{max-width:100%}#extra-tool-panel .signature-pad-wrap{display:grid;gap:8px;margin:14px 0}#extra-tool-panel #x-sign-pad{display:block;width:100%;height:130px;border:1px dashed #9ca3af;border-radius:10px;background:#fff;touch-action:none}#extra-tool-panel .signature-editor-controls{display:flex;gap:10px;align-items:end;flex-wrap:wrap;margin:12px 0}#extra-tool-panel .signature-editor-controls label{max-width:120px}#extra-tool-panel .signature-stage{position:relative;max-width:720px;overflow:hidden;background:#f3f4f6;border:1px solid var(--line);border-radius:10px;padding:10px;min-height:100px}#extra-tool-panel #x-sign-mark{user-select:none;-webkit-user-drag:none}#toolora-extra-tools{display:contents}#extra-tool-panel{padding:20px 0}#extra-tool-panel[hidden]{display:none!important}#extra-tool-panel textarea{min-height:120px}#extra-tool-panel pre{font:13px/1.5 ui-monospace,monospace;background:#07132e;color:#f5f7ff;padding:12px;border:1px solid rgba(137,172,235,.3);border-radius:10px;margin-top:12px;white-space:pre-wrap;overflow-wrap:anywhere}#extra-tool-panel pre:empty{display:none!important}';document.head.appendChild(style);
})();