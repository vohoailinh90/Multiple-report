const ID='L02',N=46;
const GG=(x,y,w,h,n,f,o={})=>{if(n==3||n==6){const V=w/.8660254,U=n==3?h/.75:h,s=(U-h)/2,a=(o.a||0)*Math.PI/180;x+=w/2-s*Math.sin(a)-V/2;y+=h/2+s*Math.cos(a)-U/2;w=V;h=U}G(x,y,w,h,n,f,o)};
// PPTX vẽ đầu nét phẳng: kéo dài hai đoạn ở mỗi khúc gãy để không hở góc
const PP=(p,c,w,o={})=>{const n=p.length/2-1,q=i=>[p[2*i],p[2*i+1]],a=i=>Math.atan2(p[2*i+3]-p[2*i+1],p[2*i+2]-p[2*i]),x=i=>{if(o.d||i<1||i>=n)return 0;const t=Math.abs(a(i)-a(i-1))%(2*Math.PI);return w/2*Math.tan(Math.min(t,2*Math.PI-t,2)/2)};for(let i=0;i<n;i++){const [u,v]=q(i),[r,s]=q(i+1),d=a(i),e=x(i),f=x(i+1);L(u-e*Math.cos(d),v-e*Math.sin(d),r+f*Math.cos(d),s+f*Math.sin(d),c,w,{a:o.a&&i==n-1,d:o.d,z:o.z})}};
const AA=(x,y,r,a,b,c,w,o={})=>{const n=Math.max(2,Math.ceil(Math.abs(b-a)/12)),p=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;p.push(x+r*Math.cos(t),y+r*Math.sin(t))}PP(p,c,w,o)};
// màu cố định: điện, hóa chất, natri, kali, clorua, canxi, kích thích, ức chế, nước (khe), đất (nơron), glia, gỗ
const Y='#FFC928',HC='#2BBBA8',NA='#B3A8FF',KA='#C9D1D4',CL='#8BE08F',CA='#FF9EC4',EX='#D8382A',IN='#1F4FBF',NU='#BFE3F2',ND='#2A7391',DA='#EBD3A8',GL='#F2A26B',GO='#8A5A33',D='#163E4D',XA='#4A5560';
const c1='#8A4B1F',c2='#7D6000',c3='#0A7280',c4='#7A1F5C',b1='#FBF1E4',b2='#FFF8DC',b3='#E6F4F7',b4='#F9EAF4';
const CC=['','CHƯƠNG 1 · Tế bào của não','CHƯƠNG 2 · Xung điện trong nơron','CHƯƠNG 3 · Synapse và thụ thể','CHƯƠNG 4 · Thay đổi theo kinh nghiệm và ghi nhớ'];
// tia điện: tâm x,y, cao s
const tia=(x,y,s)=>{const q=(c,g)=>{for(const k of [1,-1]){const w=.42*s+2.8*g,h=.64*s+4.7*g;GG(x+k*(.02*s+.7*g)-w/2,y-k*(.2*s+1.7*g)-h/2,w,h,3,c,{s:0,a:k>0?22:202})}};q(I,Math.max(3,s*.035));q(Y,0);if(s>69)for(const a of [-.15,.02]){E(x+a*s,y-.13*s,s*.15,s*.18,W,{w:3});E(x+a*s+s*.06,y-.07*s,s*.06,s*.08,I,{s:0})}};
const tok=(x,y)=>tia(x,y-2,46);
// khách hóa học: tâm x,y, đường kính d
const kh=(x,y,d,f=HC)=>{E(x-d/2,y-d/2,d,d,f,{w:d>40?4:3});if(d>29)for(const a of [-.2,.08])E(x+a*d,y-.12*d,d*.13,d*.17,I,{s:0})};
// con đò: giữa đáy x,y, rộng w, n khách
const dz=(x,y,w,n=2,f=HC)=>{const d=w*.27;for(let i=0;i<n;i++)kh(x+(i-(n-1)/2)*d*1.08,y-w*.17,d,f);const p=[x-w/2,y-w*.2,x-w*.3,y-w*.03,x+w*.3,y-w*.03,x+w/2,y-w*.2];PP(p,I,w*.13);PP(p,GO,w*.07)};
// ion: tâm x,y, đường kính d
const io=(x,y,d,f,t)=>{E(x-d/2,y-d/2,d,d,f,{w:4});T(x-d/2-6,y-d/2,d+12,d,t,d*.38,I,{b:1,c:1})};
const so=(x,y,n,f=I,c=W,d=56)=>{E(x,y,d,d,f,{w:4,s:c==W?W:I});T(x-8,y,d+16,d,''+n,d*.54,c,{b:1,c:1})};
// nét đứt vẽ bằng đoạn rời
const dut=(x1,y1,x2,y2,c=I,w=6,g=30)=>{const l=Math.hypot(x2-x1,y2-y1),n=Math.round(l/g),u=(x2-x1)/n,v=(y2-y1)/n;for(let i=0;i<n;i++)L(x1+u*i,y1+v*i,x1+u*(i+.55),y1+v*(i+.55),c,w)};
// thẻ: đầu đậm a, thân b
const Q=(x,y,w,h,f,a,b,c=I,z=28,o={})=>{R(x,y,w,h,f,Object.assign({sh:8},o));T(x+22,y+14,w-44,z+16,a,z+4,c,{b:1,c:o.c});T(x+22,y+z+32,w-44,h-z-44,b,z,c,{t:1,c:o.c})};
const X=(x,y,s,c,w=14)=>{L(x-s,y-s,x+s,y+s,c,w);L(x+s,y-s,x-s,y+s,c,w)};
