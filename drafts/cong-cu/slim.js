// usage: node slim.js <send-dir> <headLines>  -> writes slim-N.js; drops helper functions not used by that batch; verifies identical output
const fs=require('fs'),path=require('path');const [d]=process.argv.slice(2);
const MODA_G="const G=(x,y,w,h,n,f,o={})=>{if(n==3||n==6){const V=w/.8660254,U=n==3?h/.75:h,s=(U-h)/2,a=(o.a||0)*Math.PI/180;x+=w/2-s*Math.sin(a)-V/2;y+=h/2+s*Math.cos(a)-U/2;w=V;h=U}return C('polygon',x,y,w,h,Object.assign(K(f,o),{sides:n}))};";
const run=c=>{const o=[];new Function('create','update',c)((t,x)=>{o.push([t,x]);return 'x'},(p,x)=>o.push([p,x]));return JSON.stringify(o)};
for(const f of fs.readdirSync(d).filter(f=>/^send-\d+\.js$/.test(f))){
  const s=fs.readFileSync(path.join(d,f),'utf8').replace(/^const G=.*$/m,MODA_G),i=s.search(/^\{(?!\s*$)/m);const head=s.slice(0,i).trim().split('\n').filter(l=>!l.startsWith('//')),body=s.slice(i);
  const defs=head.map(l=>({l,n:(l.match(/^const (\w+)=/)||[])[1],simple:/^const \w+=(\(|\w+=>)/.test(l)}));
  const used=new Set();const scan=t=>{for(const x of defs)if(x.simple&&!used.has(x)&&new RegExp('(?<![\\w.])'+x.n+'(?!\\w)').test(t)){used.add(x);scan(x.l.replace(/^const \w+=/,''))}};
  scan(body);for(const x of defs)if(!x.simple)scan(x.l);
  const out=defs.filter(x=>!x.simple||used.has(x)).map(x=>x.l).join('\n')+'\n'+body;
  if(run(out)!==run(s))throw new Error(f+' differs');
  fs.writeFileSync(path.join(d,f.replace('send','slim')),out);console.log(f,s.length,'->',out.length);
}
