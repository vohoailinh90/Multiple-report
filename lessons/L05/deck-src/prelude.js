const ID='L05',N=44,CH=['Hệ thưởng','Chú ý và căng thẳng','Các hệ gặp nhau'];
// buồm vàng: hệ thưởng; đèn xanh: chú ý; chuông đỏ: căng thẳng; lá: trán; cam: hạnh nhân; tím: hải mã; hồng: "thích"
const V='#F7B924',X='#2467C9',D='#C8372D',TR='#0B7F62',HN='#F58B3C',HM='#7B4FC0',HG='#FF9EC4',VL='#FFF0C2',XL='#D6E6FC',DL='#FBDDD7',KE='#F5F1E6',DA='#0F3440',BI='#1F5866',GR='#D5DCD9';
const Z=(n,k,d,t,s,f)=>S('PAGE',n,d?DA:KE,`CHƯƠNG ${k} · ${CH[k-1]}`,d?W:I,t,s,'Nguồn: '+f,{k:d,cx:d?I:W});
const GG=(x,y,w,h,f,o={})=>{const U=h/.75,V=w/.866,s=(U-h)/2,a=(o.a||0)*Math.PI/180;G(x+w/2-s*Math.sin(a)-V/2,y+h/2+s*Math.cos(a)-U/2,V,U,3,f,o)};
const AA=(x,y,r,a,b,c,w,o={})=>{const n=Math.ceil(Math.abs(b-a)/15),s=(b-a)/n*Math.PI/180,e=w*.07*Math.sign(s),q=(v,k)=>[x+r*Math.cos(v)-k*Math.sin(v),y+r*Math.sin(v)+k*Math.cos(v)];for(let i=0;i<n;i++){const t=a*Math.PI/180+i*s,l=o.a&&i==n-1;L(...q(t,-e),...q(t+s,l?0:e),c,w,{a:l,z:o.z})}};
// chuông, đèn pha (l dài, w rộng chùm sáng, a góc), tàu (y mặt nước, s dài thân)
const chu=(x,y,s,f=D)=>{const w=s>70?5:3;E(x-.13*s,y+.24*s,.26*s,.26*s,V,{w});R(x-.32*s,y-.45*s,.64*s,.74*s,f,{r:.32*s,w});R(x-.46*s,y+.2*s,.92*s,.16*s,f,{r:.06*s,w})};
const den=(x,y,s,l,w,a=0,f='#FFF6CF')=>{const t=a*Math.PI/180;if(l)GG(x+Math.cos(t)*l/2-w/2,y+Math.sin(t)*l/2-l/2,w,l,f,{s:0,a:a-90});E(x-s/2,y-s/2,s,s,X);E(x-s/4,y-s/4,s/2,s/2,W,{w:3})};
const than=(x,y,s,c)=>{R(x-.3*s,y-.2*s,.6*s,.2*s,c,{s:0,r:0});for(const d of [-.3,.3])GG(x+d*s-.2*s,y-.2*s,.4*s,.2*s,c,{s:0,a:180})};
const buom=(x,y,s,c=I)=>{L(x,y,x,y-s,c,Math.max(4,s*.035));GG(x-.42*s,y-.98*s,.84*s,.84*s,V,{w:s>90?5:3,s:c})};
const tok=(x,y,k)=>{buom(x,y+10,32,k?W:I);than(x,y+20,50,k?W:I)};
const Q=(x,y,w,h,a,b,f=W,c=I,z=30,o={})=>{R(x,y,w,h,f,Object.assign({r:16,w:4},o));T(x+20,y+12,w-36,z+14,a,z+2,c,{b:1});T(x+20,y+z+32,w-36,h-z-40,b,z,c,{t:1})};
// não nhìn nghiêng rộng w, mặt quay trái (m: quay phải); trả hàm đổi toạ độ phần trăm; no: điểm có số
const nao=(x,y,w,f,s=I,m)=>{const u=w/100,o={s,w:5},g=(a,b)=>x+(m?100-a-b:a)*u;E(g(60,36),y+45*u,36*u,28*u,f,o);R(g(49,12),y+48*u,12*u,38*u,f,{s,w:5,r:4*u});E(x,y,100*u,64*u,f,o);return(a,b)=>[x+a*u,y+b*u]};
const no=(q,a,b,d,f,t,c=I)=>{const [x,y]=q(a,b);E(x-d/2,y-d/2,d,d,f);if(t)T(x-d/2,y-d/2,d,d,''+t,d*.5,c,{b:1,c:1})};
const mt=(a,b,c,d)=>{L(a,b,c,d,W,18);L(a,b,c,d,I,8,{a:1,z:30})};
