// Preview of block-diagram pages before they go to Moda.
// usage: node preview.js <lesson-id> <dir> [pages e.g. 1-5,9]
// <dir>/prelude.js  : const ID='L20',N=48; tok(x,y,dark) and deck colours/helpers
// <dir>/pNN.js      : one page each, starts with S('PAGE',NN,...); 'PAGE' becomes the Moda page id when the batch is sent
// Writes <dir>/img/pNN.png and <dir>/img/sheet-*.png and prints problems: text that overflows its box, off-page boxes, logo corner.
const fs=require('fs'),path=require('path'),vm=require('vm'),{chromium}=require('playwright'),{execFileSync}=require('child_process');
const [id,dir,range]=process.argv.slice(2),root=path.resolve(__dirname,'../../..');
const kit=fs.readFileSync(path.join(__dirname,'kit.js'),'utf8'),pre=fs.readFileSync(path.join(dir,'prelude.js'),'utf8');
const ids=JSON.parse(fs.readFileSync(path.join(__dirname,'../file_ids.json'),'utf8')),files={};
for(const [k,v] of Object.entries(ids)){files[v]=files[v]&&!k.startsWith(id)?files[v]:k}
let want=null;if(range){want=new Set();for(const r of range.split(',')){const [a,b]=r.split('-').map(Number);for(let i=a;i<=(b||a);i++)want.add(i)}}
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>');
function page(code){
  const el=[];let bg='#fff';
  const create=(t,o)=>{el.push([t,o]);return 'n'+el.length},update=(p,o)=>{if(o.background)bg=o.background};
  vm.runInNewContext(`(()=>{${kit}\n${pre}\n${code}\n})()`,{create,update,print(){},Math},{timeout:2000});
  let html='',defs='';
  el.forEach(([t,o],i)=>{
    const box=`left:${o.x}px;top:${o.y}px;width:${o.width}px;height:${o.height}px;`,sw=o.strokeWidth||0;
    const svg=inner=>`<svg style="position:absolute;overflow:visible;${box}${o.rotation?`transform:rotate(${o.rotation}deg);`:''}${o.opacity?`opacity:${o.opacity};`:''}">${inner}</svg>`;
    const at=f=>`fill="${f}" stroke="${o.stroke||'none'}" stroke-width="${sw}" ${o.strokeDasharray?`stroke-dasharray="${o.strokeDasharray}"`:''}`;
    const sh=o.shadow&&o.shadow.split(',');
    if(t==='line'){
      const [a,b,c,d]=o.points,m=(o.pointerLength||0),an=Math.atan2(d-b,c-a),hd=(x,y,q)=>`<polygon points="0,0 ${-m},${-m/2} ${-m},${m/2}" fill="${o.stroke}" transform="translate(${x} ${y}) rotate(${q*180/Math.PI})"/>`;
      html+=`<svg style="position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible"><line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${o.stroke}" stroke-width="${sw}" stroke-linecap="round" ${o.strokeDasharray?`stroke-dasharray="${o.strokeDasharray}"`:''}/>${o.endArrowShape?hd(c+m/2*Math.cos(an),d+m/2*Math.sin(an),an):''}${o.startArrowShape?hd(a-m/2*Math.cos(an),b-m/2*Math.sin(an),an+Math.PI):''}</svg>`;
    }else if(t==='richtext'){
      const va=o.verticalAlign==='middle'?'center':'flex-start';
      html+=`<div class="t" data-i="${i}" style="${box}justify-content:${va};${o.text!==undefined?`font-size:${o.fontSize}px;color:${o.color};font-weight:${o.fontWeight>=600?700:400};text-align:${o.textAlign}`:''}"><div>${o.text!==undefined?esc(o.text):o.htmlContent}</div></div>`;
    }else if(o.src){
      const f=files[o.src];if(!f)console.log('  unknown image id',o.src);
      const u='data:image;base64,'+(f?fs.readFileSync(path.join(root,'lessons',f)).toString('base64'):'');
      html+=`<div style="position:absolute;box-sizing:border-box;${box}border:${sw}px solid ${o.stroke};border-radius:${o.cornerRadius}px;background:url(${u}) center/${o.fit} no-repeat"></div>`;
    }else if(t==='rectangle'){
      const g=(x,y,a)=>`<rect x="${x}" y="${y}" width="${o.width}" height="${o.height}" rx="${Math.min(o.cornerRadius||0,o.width/2,o.height/2)}" ${a}/>`;
      html+=svg((sh?g(+sh[0],+sh[1],`fill="${sh[3]}" stroke="${sh[3]}" stroke-width="${sw}"`):'')+g(0,0,at(o.fill)));
    }else if(t==='ellipse'){
      const g=(d,a)=>`<ellipse cx="${o.width/2+d}" cy="${o.height/2+d}" rx="${o.width/2}" ry="${o.height/2}" ${a}/>`;
      html+=svg((sh?g(+sh[0],`fill="${sh[3]}"`):'')+g(0,at(o.fill)));
    }else if(t==='polygon'){
      const n=o.sides,q=[];for(let j=0;j<n;j++){const r=-Math.PI/2+2*Math.PI*j/n;q.push([Math.cos(r),Math.sin(r)])}
      const x0=-1,y0=-1,wx=2,wy=2; // Moda inscribes the shape in the box's ellipse: a triangle fills 75% of the height, 86.6% of the width
      html+=svg(`<polygon points="${q.map(p=>[(p[0]-x0)/wx*o.width,(p[1]-y0)/wy*o.height].join(',')).join(' ')}" ${at(o.fill)} stroke-linejoin="round"/>`);
    }
  });
  const css='body{margin:0;width:1920px;height:1080px;position:relative;overflow:hidden;font-family:"Liberation Sans",Arial;line-height:1.24}.t{position:absolute;display:flex;flex-direction:column}.t p{margin:0}.t>div{width:100%}#logo{position:absolute;left:1684px;top:958px;width:170px;height:62px;background:#0002;border-radius:14px}';
  return {el,html:`<meta charset="utf8"><style>${css}</style><body style="background:${bg}">${html}<div id="logo"></div>`};
}
(async()=>{
  const out=path.join(dir,'img');fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch(),pg=await b.newPage({viewport:{width:1920,height:1080}});let bad=0;
  const names=fs.readdirSync(dir).filter(f=>/^p\d+\.js$/.test(f)).sort((a,b)=>parseInt(a.slice(1))-parseInt(b.slice(1)));
  for(const f of names){
    const n=parseInt(f.slice(1));if(want&&!want.has(n))continue;
    const code=fs.readFileSync(path.join(dir,f),'utf8'),say=m=>{bad++;console.log(`p${n}: ${m}`)};let r;
    try{r=page(code)}catch(e){say('ERROR '+e.message);continue}
    if(code.length+kit.length+pre.length>15500)say(`too long for one Moda call: ${code.length+kit.length+pre.length} chars`);
    await pg.setContent(r.html);
    const over=await pg.$$eval('.t',d=>d.map(e=>({i:+e.dataset.i,h:e.firstChild.getBoundingClientRect().height,H:e.clientHeight,w:e.scrollWidth,W:e.clientWidth})).filter(q=>q.h>q.H+2||q.w>q.W+2));
    for(const q of over){const o=r.el[q.i][1];say(`text overflows (needs ${Math.round(q.w)}x${Math.round(q.h)}, box ${q.W}x${q.H}): ${(o.text||o.htmlContent).slice(0,60).replace(/\n/g,' / ')}`)}
    for(const [t,o] of r.el){if(t==='line')continue;
      if(o.x<-1||o.y<-1||o.x+o.width>1921||o.y+o.height>1081)say(`off page: ${t} ${o.x},${o.y} ${(o.text||'').slice(0,30)}`);
      if(o.x+o.width>1684&&o.y+o.height>958&&o.x<1854&&o.y<1020&&o.width<1800)say(`in the logo corner: ${t} ${o.x},${o.y} ${(o.text||'').slice(0,30)}`);
      if(t==='richtext'&&o.fontSize&&o.fontSize<22)say(`font ${o.fontSize} < 22: ${o.text.slice(0,30)}`)}
    await pg.screenshot({path:path.join(out,`p${String(n).padStart(2,'0')}.png`)});
  }
  await b.close();
  const imgs=fs.readdirSync(out).filter(f=>/^p\d+\.png$/.test(f)).sort();
  for(const f of fs.readdirSync(out))if(f.startsWith('sheet-'))fs.unlinkSync(path.join(out,f));
  for(let i=0;i<imgs.length;i+=8)execFileSync('montage',[...imgs.slice(i,i+8).map(f=>path.join(out,f)),'-tile','2x','-geometry','960x+6+6',path.join(out,`sheet-${String(i/8+1).padStart(2,'0')}.png`)]);
  console.log(`${imgs.length} pages, ${bad} problems, images in ${out}`);
})();
