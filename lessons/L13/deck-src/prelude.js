const ID='L13',N=45;
const tri=(x,y,w,h,f,o={})=>{const t=(o.a||0)*Math.PI/180,X=w/.866,Y=h/.75;G(x+w/2-h/6*Math.sin(t)-X/2,y+h/2+h/6*Math.cos(t)-Y/2,X,Y,3,f,o)};// Moda vẽ tam giác nội tiếp khung: bù kích thước
const q=['#C8324B','#8A5A2B','#2F7D3B','#6B46C1'],TK='#7FD6C8',YL='#FFD24A',BL='#8CC4F0',OR='#F5A25D',TE='#0B7A75',GY='#D5DEDC',DK='#17454C';
let Q=I;
const key=(x,y,z,i,r,f)=>{const c=f||q[i]||W,o={s:Q,w:z<60?3:5,r:z*.04},n=[8,6,5,4][i];
const b=(a,d,l,t)=>r?R(x+a,y+d,l,t,c,o):R(x+d,y+a,t,l,c,o);
b(z*1.02,z*.05,z*.15,z*.3);b(z*1.3,z*.05,z*.15,z*.3);b(z*.35,-z*.12,z*1.12,z*.24);
n>4||n==4?n==8?E(x-z/2,y-z/2,z,z,c,o):G(x-z/2,y-z/2,z,z,n,c,o):E(x-z/2,y-z/2,z,z,c,o);
E(x-z*.15,y-z*.15,z*.3,z*.3,c==W?I:Q,{s:0})};
const tok=(x,y,d)=>{const p=Q;Q=d?W:I;key(x-14,y,38,-1,1,TK);Q=p};
const lock=(x,y,w,h,f,t,z=28,c=I,n)=>{R(x-w/2,y,w,h,f,{s:Q,r:16});if(!n)R(x-w*.09,y,w*.18,h*.3,I,{s:0,r:3});if(t)T(x-w/2+6,y+h*(n?0:.3),w-12,h*(n?1:.7),t,z,c,{b:1,c:1})};
const cell=(x,y,d,f,t,z=28,c=I)=>{for(let i=0;i<7;i++){const a=i*.9+.35,u=Math.cos(a),v=Math.sin(a);L(x+u*d*.45,y+v*d*.45,x+u*d*.66,y+v*d*.66,Q,9)}E(x-d/2,y-d/2,d,d,f,{s:Q});T(x-d*.45,y-d*.35,d*.9,d*.7,t,z,c,{b:1,c:1})};
const ball=(x,y,d,f,t,z=24)=>{E(x-d/2,y-d/2,d,d,f,{s:Q,w:d<40?3:4});if(t)T(x-d/2,y-d/2,d,d,t,z,I,{b:1,c:1})};
const tag=(x,y,w,t,f=W,c=I,o={})=>{R(x,y,w,o.h||48,f,{s:Q,w:4,r:24,d:o.d});T(x+8,y,w-16,o.h||48,t,o.z||26,c,{b:1,c:1})};
const pro=(rows)=>rows.forEach((r,i)=>{const y=222+i*120;R(690,y,1134,108,DK,{s:'#4E7F86',w:3,r:16});R(690,y,250,108,r[2]||GY,{s:0,r:16});T(702,y,226,108,r[0],26,I,{b:1,c:1});T(962,y+4,844,100,r[1],27,W)});
const arr=(x,y,e,w,c)=>{const z=w*1.9,d=e>y,b=d?e-z*.9:e+z*.9;R(x-w/2,Math.min(y,b),w,Math.abs(b-y),c,{s:0,r:0});tri(x-z/2,d?b:e,z,z*.9,c,{s:0,a:d?180:0})};
