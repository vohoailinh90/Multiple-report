const ID='F04',N=27;
const TH='#FF8A66',VO='#6DB6F2',VU='#86D06F',NE='#EAF3F7',DE='#1C2A4A',DK='#2E4270',DO='#B8243A',DA='#F3CDA9',TO='#2B1B22',CA='#FFC94D',RG='#5C6675',LA='#C9E6B8';
const X=['','#A63C17','#1B5E94','#2F6B2C','#7A4A00','#4A5568','#6A3FA0'],TC=['','Đường thẳng','Đường vòng','Khu vườn','Nhìn đường cho kỹ','Đứng vững tới đâu','Nhìn lại'];
const D=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1,c:1}),Z=(x,y,w,h,t,z=36,c=I)=>T(x,y,w,h,t,z,c,{b:1});
const AR=(a,b,c,d,k=I,w=14)=>L(a,b,c,d,k,w,{a:1,z:w*2.8});
const X2=(x,y,s,w=14)=>{L(x-s,y-s,x+s,y+s,DO,w);L(x+s,y-s,x-s,y+s,DO,w)};
const Q=(n,c,k,t,f,s)=>S('PAGE',n,k?DE:NE,'CHƯƠNG '+c+' · '+TC[c],X[c],t,s||'',f?'Nguồn: '+f:'',{k});
// đường: p các điểm; w rộng
const RD=(p,w=70,k=W)=>{for(const [c,q] of [[I,w+12],[RG,w]]){PL(p,c,q);for(let i=0;i<p.length;i+=2)E(p[i]-q/2,p[i+1]-q/2,q,q,c,{s:0})}for(let i=0;i+3<p.length;i+=2)L(p[i],p[i+1],p[i+2],p[i+3],k,k==W?5:9,{d:1})};
const HO=(x,y,w)=>{E(x-w/2,y-w*.22,w,w*.44,'#8D6B4F');E(x-w*.36,y-w*.13,w*.72,w*.3,'#241A16',{s:0})};
const CY=(x,y,s,f='#4E9A3B')=>{R(x-s*.1,y-s*.5,s*.2,s*.5,'#8E5A2C',{r:4,w:4});E(x-s*.45,y-s*1.25,s*.9,s*.9,f,{w:4})};
const FL=(x,y,s,f='#F27BA5')=>{L(x,y,x,y-s,'#2F6B2C',6);E(x-s*.36,y-s*1.35,s*.72,s*.72,f,{w:4});E(x-s*.14,y-s*1.13,s*.28,s*.28,CA,{s:0})};
const U=(x,y,u)=>[(a,b,w,h,f,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,f,{r:q*u,w:5*u,s:z?0:I}),(a,b,w,h,f,z)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:5*u,s:z?0:I})];
const tay=(x,y,u,f,s,o)=>{const p=s*40,g=s<0?o.l:o.r,q=g||[s*72,-124],c=x+q[0]*u,e=y+q[1]*u;L(x+p*u,y-222*u,c,e,I,34*u);L(x+p*u,y-222*u,c,e,f,24*u);E(c-17*u,e-17*u,34*u,34*u,DA,{w:5*u})};
// người cao 370u: k tóc (1 dài,3 búi,4 hói), m (0 ngang,1 há,2 cười,3 buồn), g hướng nhìn, l r tay, h màu tóc
const ng=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0;[-38,4].forEach(p=>{r(p,-120,34,112,'#4A4358',8);r(p-6,-22,42,22,I,8,1)});
if(o.k==1)r(-60,-354,120,168,h,48);r(-54,-252,108,148,f,34);[-1,1].forEach(s=>tay(x,y,u,f,s,o));
if(o.k==3)e(-27,-400,54,54,h);e(-52,-366,104,106,h);e(-46,o.k==4?-362:-350,92,o.k==4?110:98,DA);if(o.k!=4)e(-42,-360,84,42,h,1);if(o.V){r(-50,-372,100,44,CA,18);r(-62+g,-336,124,16,CA,8)}
e(-22+g,-312,11,14,I,1);e(11+g,-312,11,14,I,1);if(o.m==1)e(-10+g,-284,22,20,'#7A2B2B',1);else if(o.m>1)A(x+g*u,y+(o.m==2?-288:-264)*u,15*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u);else r(-10+g,-274,20,6,'#7A2B2B',3,1)};
const mk=(f,d)=>(x,y,u,o={})=>ng(x,y,u,f,Object.assign({},d,o));
const kho=mk('#F2A93B',{V:1}),nga=mk('#C98BD9',{k:1,h:'#4A2C20'}),ban=mk('#5B8DEF',{}),chu=mk('#8A94A6',{k:4,h:'#7A6A62'});
// bong bóng: p điểm đuôi, i nghĩ
const bb=(x,y,w,h,f,t,z=40,o={})=>{let go=()=>{};if(o.p){const [a,b]=o.p,m=Math.max(x+70,Math.min(x+w-70,a)),n=b>y?y+h-14:y+14;if(o.i)[.3,.6,.88].forEach((s,i)=>{const r=17-4*i;E(m+(a-m)*s-r,n+(b-n)*s-r,2*r,2*r,f,{w:4})});else{go=(c,g)=>[-16,-5,5,16].forEach(j=>L(m+j,n,a,b-(c==I?0:12),c,g));go(I,20)}}
R(x,y,w,h,f,{r:Math.min(h/2,50)});go(f,11);if(t)D(x+20,y+8,w-40,h-16,t,z)};
// điện thoại: n nứt, t chữ
const dt=(x,y,u,n,t,s)=>{const [r]=U(x,y,u);r(-36,-64,72,128,I,14);r(-29,-54,58,100,n?'#A9B7BF':'#BDF0FF',6,1);if(n)PL([x-24*u,y-40*u,x+4*u,y-8*u,x-10*u,y+12*u,x+24*u,y+40*u],I,5*u);else if(s){L(x-60*u,y-70*u,x-76*u,y-86*u,CA,8*u);L(x+60*u,y-70*u,x+76*u,y-86*u,CA,8*u)}if(t)D(x-29*u,y-54*u,58*u,100*u,t,30*u)};
const NH=(x,y,s,f='#F3D9B1')=>{R(x-s*.45,y-s*.6,s*.9,s*.6,f,{r:4});G(x-s*.75,y-s*1.25,s*1.5,s*.9,3,TH);R(x-s*.12,y-s*.34,s*.24,s*.34,'#8E5A2C',{r:4,w:4})};
const tok=(x,y,k)=>{const n=Math.round((x-116)/380*(N-1))+1,c=n<8?TH:n<13?VO:n<15?VU:n<19?CA:n<22?'#C9D2DE':'#D9C6F2';E(x-20,y-20,40,40,c,{w:4});L(x-9,y,x+5,y,I,5,{a:1,z:13})};
// viên kẹo gói giấy, s rộng thân
const KE=(x,y,s)=>{[-1,1].forEach(k=>{L(x,y,x+k*s*.95,y-s*.3,I,s*.24);L(x,y,x+k*s*.95,y+s*.3,I,s*.24);L(x,y,x+k*s*.88,y-s*.27,'#FFD3E2',s*.13);L(x,y,x+k*s*.88,y+s*.27,'#FFD3E2',s*.13)});E(x-s*.5,y-s*.42,s,s*.84,'#F2709C',{w:4});L(x-s*.15,y-s*.25,x+s*.1,y+s*.25,W,s*.12)};
