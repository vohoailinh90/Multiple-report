const ID='L10',N=45,D='#0C2B30',c1='#0B7A6F',c2='#C2255C',c3='#4B3FC4',c4='#B8500A',b1='#DDF3EC',b2='#FCE4EB',b3='#E4E7FC',b4='#FFECD6',b0='#F6F2E8',Y='#FFD54A',GR='#D5DEDC',OX='#FF9DB5',VA='#F9D3E0',TE='#7A1238',OP='#E3A5F5',SE='#9DB8FF',NO='#2B2470',D2='#1B454C';
const tri=(x,y,w,h,f,o={})=>{const t=(o.a||0)*Math.PI/180,X=w/.866,Y=h/.75;G(x+w/2-h/6*Math.sin(t)-X/2,y+h/2+h/6*Math.cos(t)-Y/2,X,Y,3,f,o)};// Moda vẽ tam giác nội tiếp khung: bù kích thước
const CH=['HAI HỆ TRUYỀN TIN VÀ BẢNG GHÉP','CORTISOL, OXYTOCIN, TESTOSTERONE','DOPAMINE, OPIOID, SEROTONIN, NORADRENALINE','KHÔNG CÓ "HORMONE HẠNH PHÚC"'].map((t,i)=>`CHƯƠNG ${i+1} · ${t}`);
// phong bì: lá thư hoá học
const env=(x,y,w,f,t,z,c=I,o={})=>{const h=w*.62,s=o.s||I,k=w>150?5:4;R(x,y,w,h,f,Object.assign({r:w*.05,w:k},o));const q=c==W?s:I;L(x+5,y+5,x+w/2,y+h*.42,q,k);L(x+w-5,y+5,x+w/2,y+h*.42,q,k);if(t)T(x+6,y+h*.42,w-12,h*.56,t,z,c,{b:1,c:1})};
const tok=(x,y)=>env(x-30,y-20,62,Y);
const man=(x,y,s,f,o={})=>{R(x+s*.08,y+s*.46,s*.6,s*.54,f,Object.assign({r:s*.25,w:4},o));E(x+s*.17,y,s*.42,s*.42,f,Object.assign({w:4},o))};
const mouse=(x,y,s,f,o={})=>{o=Object.assign({w:4},o);PL([x+s*.1,y+s*.42,x-s*.06,y+s*.36,x-s*.12,y+s*.18],o.s||I,5);E(x+s*.62,y,s*.2,s*.2,f,o);E(x,y+s*.14,s*.8,s*.42,f,o);E(x+s*.56,y+s*.1,s*.44,s*.34,f,o);E(x+s*.8,y+s*.2,s*.05,s*.05,o.s||I,{s:0})};
// con dấu bằng chứng: S giáo khoa, N người, D động vật, T tranh luận, ? chưa rõ
const ev=(x,y,k,s=90)=>{const u=s/100;E(x,y,s,s,W,{w:s>120?7:5,d:k=='?'});if(k=='S'){R(x+20*u,y+30*u,29*u,42*u,Y,{r:4,w:4});R(x+50*u,y+30*u,29*u,42*u,Y,{r:4,w:4})}if(k=='N')man(x+31*u,y+20*u,56*u,I,{s:0});if(k=='D')mouse(x+24*u,y+30*u,60*u,I,{s:0});if(k=='T'){R(x+16*u,y+24*u,44*u,30*u,I,{s:0,r:9*u});R(x+40*u,y+46*u,44*u,30*u,Y,{r:9*u,w:4})}if(k=='?')T(x,y,s,s,'?',50*u,I,{b:1,c:1})};
const tag=(x,y,w,k,t,z=28,h=72)=>{R(x+h/2,y,w-h/2,h,W,{r:h/2,w:4});ev(x,y-5,k,h+10);T(x+h+20,y,w-h-36,h,t,z,I,{b:1})};
const xx=(x,y,s,c=I,w=14)=>{L(x,y,x+s,y+s,c,w);L(x+s,y,x,y+s,c,w)};
const face=(x,y,s,f,m)=>{E(x,y,s,s,f,{w:s>99?5:4});E(x+s*.28,y+s*.32,s*.1,s*.13,I,{s:0});E(x+s*.62,y+s*.32,s*.1,s*.13,I,{s:0});m?A(x+s/2,y+s*(m>0?.5:.92),s*.26,m>0?25:205,m>0?155:335,I,s*.06):L(x+s*.32,y+s*.7,x+s*.68,y+s*.7,I,s*.06)};
// mũi tên khối lên (u=1) hay xuống (u=0)
const ar=(x,y,w,h,u,f,o={})=>{R(x+w*.28,u?y+h*.42:y,w*.44,h*.58,f,Object.assign({r:4,s:0},o));tri(x,u?y:y+h*.5,w,h*.5,f,{s:0,a:u?0:180})};
const drop=(x,y,s,f)=>{tri(x+s*.13,y,s*.74,s*.7,f,{s:0});E(x,y+s*.42,s,s,f,{s:0})};
