const ID='L15',N=40;
// Freud, Jung, Adler: màu cố định [đậm, nhạt, nền tối, chữ trên màu đậm]
// Moda vẽ đa giác nội tiếp trong khung: nới khung tam giác, lục giác để hình đầy đúng khung ghi trong mã
const GG=(x,y,w,h,n,f,o={})=>{if(n==3||n==6){const V=w/.8660254,U=n==3?h/.75:h,s=(U-h)/2,a=(o.a||0)*Math.PI/180;x+=w/2-s*Math.sin(a)-V/2;y+=h/2+s*Math.cos(a)-U/2;w=V;h=U}G(x,y,w,h,n,f,o)};
// PPTX vẽ đầu nét phẳng: kéo dài hai đoạn ở mỗi khúc gãy để không hở góc
const PP=(p,c,w,o={})=>{const n=p.length/2-1,q=i=>[p[2*i],p[2*i+1]],a=i=>Math.atan2(p[2*i+3]-p[2*i+1],p[2*i+2]-p[2*i]),x=i=>{if(o.d||i<1||i>=n)return 0;const t=Math.abs(a(i)-a(i-1))%(2*Math.PI);return w/2*Math.tan(Math.min(t,2*Math.PI-t,2)/2)};for(let i=0;i<n;i++){const [u,v]=q(i),[r,s]=q(i+1),d=a(i),e=x(i),f=x(i+1);L(u-e*Math.cos(d),v-e*Math.sin(d),r+f*Math.cos(d),s+f*Math.sin(d),c,w,{a:o.a&&i==n-1,d:o.d,z:o.z})}};
const AA=(x,y,r,a,b,c,w,o={})=>{const n=Math.max(2,Math.ceil(Math.abs(b-a)/12)),p=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;p.push(x+r*Math.cos(t),y+r*Math.sin(t))}PP(p,c,w,o)};
const F='#C2412A',J='#2A5BC2',D='#F7B733',CO=[F,J,D],TI=['#FCE4DC','#DFE9FC','#FFF1CB'],DK=['#3A1510','#10214D','#3B2B08'],TC=[W,W,I],TEN=['FREUD','JUNG','ADLER'];
const X1='#0B7672',X2='#4A5560',X3='#7A3F9E',X4='#3E7A2C',X5='#AE2A73',C2='CHƯƠNG 2 · Freud, Jung và Adler',C3='CHƯƠNG 3 · Ba triết học và quan hệ giữa ba người',C5='CHƯƠNG 5 · Phê bình, ảnh hưởng và kết luận',KEM='#F7F4EC',DAT='#1B4A50';
// ngôi nhà: x giữa, y mặt đất, rộng w
const nha=(x,y,w,f=W,m=I)=>{R(x-w*.36,y-w*.55,w*.72,w*.55,f,{r:0,w:w>90?5:3});GG(x-w*.5,y-w*.95,w,w*.42,3,m,{w:w>90?5:3});R(x-w*.09,y-w*.3,w*.18,w*.3,m,{r:0,s:0})};
const tok=(x,y,k)=>nha(x,y+20,42,W,k?'#5FA39E':I);
// chân dung khối: p 0 Freud, 1 Jung, 2 Adler; tâm x,y; đường kính s
const mat=(p,x,y,s)=>{const u=s/100,e=(a,b,w,h,f,o=0)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:Math.max(2,3*u),s:o?'':I}),h=['#E4E0D8','#F2EEE4','#3B2A22'][p];e(-50,-50,100,100,CO[p]);
if(p<1)e(-31,-24,62,28,h);e(-25,-34,50,64,'#F6D3B3');
if(p<1){e(-23,4,46,36,h);e(-9,11,18,6,'#8A4B3C',1)}else{e(-26,-39,52,p>1?24:18,h);e(p>1?-15:-10,8,p>1?30:20,p>1?10:7,h)}
if(p<2){e(-21,-14,19,17,W);e(2,-14,19,17,W)}e(-14,-8,5,6,I,1);e(9,-8,5,6,I,1)};
// dụng cụ: xẻng, đèn, còi
const cu=(p,x,y,s,c=I)=>{const u=s/100;if(p<1){L(x,y-44*u,x,y+10*u,c,10*u);L(x-14*u,y-46*u,x+14*u,y-46*u,c,10*u);R(x-19*u,y+4*u,38*u,46*u,F,{r:16*u,w:4,s:c})}
else if(p<2){AA(x,y-30*u,14*u,180,360,c,6*u);R(x-24*u,y-30*u,48*u,14*u,J,{r:4,w:4,s:c});R(x-19*u,y-16*u,38*u,48*u,'#FFF7D6',{r:4,w:4,s:c});E(x-7*u,y-4*u,14*u,26*u,J,{s:0});R(x-26*u,y+32*u,52*u,13*u,J,{r:4,w:4,s:c})}
else{R(x-46*u,y-24*u,60*u,24*u,D,{r:3,w:4,s:c});E(x-16*u,y-26*u,58*u,58*u,D,{w:4,s:c});E(x+2*u,y-8*u,22*u,22*u,W,{w:4,s:c})}};
// thẻ: đầu đậm a, thân b
const Q=(x,y,w,h,f,a,b,c=I,z=28,o={})=>{R(x,y,w,h,f,Object.assign({sh:8},o));T(x+22,y+14,w-44,z+16,a,z+4,c,{b:1,c:o.c});T(x+22,y+z+32,w-44,h-z-44,b,z,c,{t:1,c:o.c})};
