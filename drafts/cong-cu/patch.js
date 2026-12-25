// node patch.js <oldDir> <newDir> <kit> <outDir> : canvas_edit programs that turn the old pages into the new ones (nodes matched by creation order in the page)
const fs=require('fs');const [o,n,kit,out]=process.argv.slice(2);const K=fs.readFileSync(kit,'utf8');
const run=(d,f)=>{const a=[];let bg;new Function('create','update',K+'\n'+fs.readFileSync(d+'/prelude.js','utf8')+'\n{'+fs.readFileSync(d+'/'+f,'utf8')+'\n}')((t,x)=>{x={...x};x.pageId&&delete x.pageId;
 if(t==='polygon'&&(x.sides===3||x.sides===6)&&!x.rotation){const w=x.width,h=x.height,W=w/.8660254;x.x-=(W-w)/2;x.width=W;if(x.sides===3)x.height=h/.75}a.push([t,x]);return 1},(p,x)=>{bg=x.background});return[bg,a]};
const pid=n=>'p_'+(n>26?String.fromCharCode(96+Math.floor((n-1)/26)):'')+String.fromCharCode(97+(n-1)%26);
const r=v=>typeof v==='number'?Math.round(v*100)/100:v;const ch={},add={};let total=0;
for(const f of fs.readdirSync(n).filter(f=>/^p\d+\.js$/.test(f)).sort()){const [b0,a]=run(o,f),[b1,b]=run(n,f),p=pid(parseInt(f.slice(1)));if(b0!==b1)throw f+' bg';
 for(let i=0;i<a.length;i++){if(!b[i]||a[i][0]!==b[i][0])throw new Error(f+' node '+i+' type changed '+a[i][0]+' '+(b[i]||[])[0]);const c={};for(const k of new Set([...Object.keys(a[i][1]),...Object.keys(b[i][1])]))if(JSON.stringify(a[i][1][k])!==JSON.stringify(b[i][1][k])){const v=b[i][1][k];c[k]=v===undefined?null:Array.isArray(v)?v.map(r):r(v)}if('text'in c&&!('fontSize'in c))c.fontSize=b[i][1].fontSize;if(Object.keys(c).length){(ch[p]=ch[p]||[]).push([i,a[i][0],a[i][1].text?a[i][1].text.slice(0,14):0,c]);total++}}
 for(const x of b.slice(a.length))(add[p]=add[p]||[]).push([x[0],Object.fromEntries(Object.entries(x[1]).map(([k,v])=>[k,Array.isArray(v)?v.map(r):r(v)]))])}
const head='const by={};nodes.forEach(n=>(by[n.pageId]=by[n.pageId]||[]).push(n));for(const k in by)by[k].sort((a,b)=>a.index-b.index);let bad=[];';
const code=head+'\nconst Q='+JSON.stringify(ch)+';\nconst A='+JSON.stringify(add)+';\nfor(const p in Q)for(const [i,t,s,c] of Q[p]){const n=by[p][i];const T={rectangle:["rectangle"],richtext:["richtext"]}[t];if(!n||(T&&n.type!==t)){bad.push([p,i,t,n&&n.type]);continue}update(n.id,c)}\nfor(const p in A)for(const [t,x] of A[p])create(t,{pageId:p,...x});print(bad)';
fs.writeFileSync(out,code);console.log(total,'updates',Object.values(add).flat().length,'adds',code.length,'chars');
