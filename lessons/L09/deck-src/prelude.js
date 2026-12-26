const ID='L09',N=49,CH=['Nghiên cứu và hai cách nhìn','Ham muốn và thích','Sợ và giận','Yêu thương và đau buồn','Một cấu trúc, nhiều chức năng'];
// màu đèn chỉ dùng cho cảm xúc
const CX=['#F9A03F','#FF97BC','#B197F5','#F4786A','#62CC90','#76B7F5'],[HM,TH,SO,GI,YE,BU]=CX,TE=['Ham muốn','Thích','Sợ','Giận','Yêu thương','Đau buồn'];
const RE='#9B2743',SN='#7A5240',KE='#F7F2EA',DA='#151D35',X='#D3D6DE',VA='#FFE27A';
let F=I,dk=0;const Z=(n,k,d,t,s,f)=>{dk=d;F=d?W:I;S('PAGE',n,d?DA:KE,`CHƯƠNG ${k} · ${CH[k-1]}`,RE,t,s,f&&'Nguồn: '+f,{k:d})};
const TB=(x,y,w,h,t,z=32,c=F)=>T(x,y,w,h,t,z,c,{b:1,c:1});
const GG=(x,y,w,h,f,o={})=>{const U=h/.75,V=w/.866,s=(U-h)/2,a=(o.a||0)*Math.PI/180;G(x+w/2-s*Math.sin(a)-V/2,y+h/2+s*Math.cos(a)-U/2,V,U,3,f,o)};
// chùm sáng từ (x,y) tới đáy (u,v); đèn
const BM=(x,y,u,v,w,c,op=.5)=>{const h=Math.hypot(u-x,v-y);GG((x+u-w)/2,(y+v-h)/2,w,h,c,{s:0,op,a:Math.atan2(x-u,v-y)*180/Math.PI})};
const LP=(x,y,c,d=56,k)=>{if(k)R(x-d*.36,y-d*.75,d*.72,d*.6,I,{s:F,w:3,r:6});E(x-d/2,y-d/2,d,d,c,{s:F,w:4})};
const DN=(x,y,u,v,w,c,o)=>{BM(x,y,u,v,w,c,o);LP(x,y,c)};
// người, chuột (y chân), số, mũi tên
const NG=(x,y,s,c=W)=>{const w=s>60?5:3;R(x-.3*s,y+.4*s,.6*s,.6*s,c,{r:.26*s,w});E(x-.2*s,y,.4*s,.4*s,c,{w})};
const CU=(x,y,s,f=W,m=1)=>{const e=(a,b,w,h,c=f,o={w:4})=>E(x+(m>0?a:-a-w)*s,y+b*s,w*s,h*s,c,o);L(x-.45*m*s,y-.2*s,x-.85*m*s,y-.4*s,F,6);e(-.5,-.5,1.05,.5);e(.08,-.62,.25,.25);e(.36,-.33,.07,.07,I,{s:0})};
const V=(x,y,r,a,b,c,w)=>{const p=[];for(let i=0;i<5;i++){const t=(a+(b-a)*i/4)*Math.PI/180;p.push(x+r*Math.cos(t),y+r*Math.sin(t))}PL(p,c,w)};
const N1=(x,y,t,f=RE,c=W,d=60)=>{E(x-d/2,y-d/2,d,d,f,{s:F,w:4});TB(x-d/2,y-d/2,d,d,''+t,d*.55,c)};
const Y=(a,b,c,d,k=F,w=10,o={})=>{const z=o.z||30,q=z/2/Math.hypot(c-a,d-b);L(a,b,c-(c-a)*q,d-(d-b)*q,k,w,{a:1,z,d:o.d})};
// não; khối đề + chữ
const NA=(x,y,w,f=X)=>{const u=w/100;E(x+4*u,y+45*u,36*u,28*u,f);R(x+39*u,y+48*u,12*u,34*u,f,{r:4*u});E(x,y,w,64*u,f);return(a,b)=>[x+a*u,y+b*u]};
const Q=(x,y,w,h,a,b,f=W,z=30,o={})=>{R(x,y,w,h,f,o);T(x+22,y+10,w-40,z+14,a,z+2,I,{b:1});T(x+22,y+z+28,w-40,h-z-38,b,z,I,{t:1})};
// hồ sơ
const HS=(n,k,d,t,s,f,c,a)=>{Z(n,k,d,t,s,f);DN(960,270,960,874,560,c,.6);['Mạch chính','Chất liên quan','Vai trò thích nghi','Khi mất cân bằng','Khác cảm giác','Đừng hiểu nhầm'].forEach((l,i)=>{const x=i<3?96:1264,y=226+i%3*238;R(x,y,560,222,W,{s:c,w:10});H(x+24,y+12,514,198,`<b>${l}.</b> `+a[i],31)})};
const tok=(x,y)=>GG(x-27,y-24,54,46,VA,{w:3});
