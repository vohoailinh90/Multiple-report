const ID='F03',N=29;
const CA='#F9A24D',TI='#CBB8FA',OL='#BCC95C',DT='#8FD5F0',VG='#FFE38A',DE='#2C3B69',SA='#1D2950',KE='#FFF6E4',DA='#F6D3B3',TO='#4A2C20',DO='#D8344A',XA='#5F7488';
const X=['','#0F6B5C','#8A2C6B','#A1243B','#44546A','#7A4A12'],TC=['','Chuyện ở tủ lạnh','Ba tiếng nói','Khi giằng co','Đứng vững tới đâu','Nhìn lại'];
const AR=(a,b,c,d,k=I,w=13)=>{const z=w*2.9,l=Math.hypot(c-a,d-b);L(a,b,c+(c-a)/l*z/2,d+(d-b)/l*z/2,k,w,{a:1,z})};
const SO=(x,y,n,f=VG,r=36,c=I)=>{E(x-r,y-r,2*r,2*r,f);T(x-r,y-r,2*r,2*r,''+n,Math.round(r*1.06),c,{b:1,c:1})};
const X2=(x,y,s,c=DO,w=12)=>{L(x-s,y-s,x+s,y+s,c,w);L(x+s,y-s,x-s,y+s,c,w)};
const san=(y=860,c=SA)=>{R(0,y,1920,1080-y,c,{s:0,r:0});L(0,y,1920,y,I,6)};
const Q=(n,c,b,t,f,s,z)=>{P='PAGE';if(b==1&&!z)san();S('PAGE',n,b==1?DE:b||KE,'CHƯƠNG '+c+' · '+TC[c],X[c],t,s,f,{k:b==1})};
const cua=(x,y)=>{R(x,y,170,200,'#141C3B',{r:8});E(x+98,y+22,56,56,VG,{s:0});L(x+85,y,x+85,y+200,I,5);L(x,y+100,x+170,y+100,I,5)};
// đơn vị vẽ: x giữa, y chân, u tỷ lệ
const U=(x,y,u,s=I)=>[(a,b,w,h,f,q=10,z)=>R(x+a*u,y+b*u,w*u,h*u,f,{r:q*u,w:5*u,s:z?0:s}),(a,b,w,h,f,z)=>E(x+a*u,y+b*u,w*u,h*u,f,{w:5*u,s:z?0:s})];
// người cao 370u; h tóc, k kiểu tóc (1 dài, 2 hai búi, 3 búi cao), g mắt liếc, m miệng (1 há, 2 cười, 3 mếu), l r bàn tay, n nửa người
const ng=(x,y,u,f,o={})=>{const [r,e]=U(x,y,u),h=o.h||TO,g=o.g||0,v=o.v||0;
if(!o.n){r(-38,-120,34,112,'#33455E',8);r(4,-120,34,112,'#33455E',8);r(-48,-24,46,24,I,10,1);r(2,-24,46,24,I,10,1)}
[[-40,o.l||[-72,-124]],[40,o.r||[72,-124]]].forEach(([a,[b,c]])=>{L(x+a*u,y-222*u,x+b*u,y+c*u,I,34*u);L(x+a*u,y-222*u,x+b*u,y+c*u,f,24*u);e(b-17,c-17,34,34,DA)});
if(o.k==1)r(-58,-352,116,164,h,46);r(-54,-252,108,o.n?252:148,f,34);
if(o.k==2){e(-82,-338,48,54,h);e(34,-338,48,54,h)}if(o.k==3)e(-27,-398,54,54,h);
e(-52,-366,104,106,h);e(-46,-350,92,98,DA);e(-42,-360,84,42,h,1);
e(-22+g,-312,11,14,I,1);e(11+g,-312,11,14,I,1);
if(o.m==1)e(-10+g,-286,22,22,'#7A2B2B',1);else if(o.m>1)A(x+g*u,y+(o.m==2?-288:-266)*u,15*u,o.m==2?20:200,o.m==2?160:340,'#7A2B2B',5*u);else r(-10+g,-278,20,6,'#7A2B2B',3,1)};
const bk=(x,y,u,z)=>{const [r,e]=U(x,y,u);e(-86,-18,172,32,W);if(z){e(-24,-8,14,8,'#F2C48D',1);e(12,-6,18,8,'#F2C48D',1);return}r(-60,-82,120,72,'#F2C48D',8);r(-58,-54,116,16,'#FF9FB0',0,1);r(-68,-104,136,36,'#FFF3F0',16);e(-20,-138,40,42,DO)};
const mi=(x,y,u)=>{const [r]=U(x,y,u);r(-48,-128,96,128,'#E9622B',6);r(-34,-94,68,56,VG,6);T(x-48*u,y-94*u,96*u,56*u,'MÌ',36*u,I,{b:1,c:1})};
const to=(x,y,u)=>{const [r,e]=U(x,y,u);e(-66,-104,132,60,VG);e(-6,-98,48,34,W);e(8,-90,20,18,CA,1);r(-76,-76,152,70,W,34);r(-34,-12,68,14,W,4)};
// tủ lạnh 250u x 560u, x mép trái, y sàn; f=1 cửa mở sang trái; k: 1 bánh, 2 đĩa không
const tl=(x,y,u,o={})=>{const [r,e]=U(x,y,u);if(o.q)E(x-190*u,y-690*u,640*u,700*u,'#FFC04D',{s:0,op:.18});r(0,-560,250,560,'#DCE6EE',18);r(20,-540,210,400,VG,8);r(20,-120,210,92,'#B9C8D6',8);r(70,-86,110,14,I,7,1);r(20,-404,210,10,W,0);r(20,-256,210,10,W,0);const d=o.f?-74:250;r(d,-552,74,424,'#F4F8FB',12);r(o.f?-66:308,-410,10,130,I,5,1);[50,92,134].forEach(a=>e(a,-444,30,40,W));if(o.k)bk(x+125*u,y-262*u,u*.95,o.k==2)};
// tiếng nói: bong bóng nghĩ, p điểm đầu người, n tên
const bb=(x,y,w,h,f,t,z=36,o={})=>{if(o.p){const [a,b]=o.p,q=Math.max(x+20,Math.min(x+w-20,a)),v=Math.max(y+20,Math.min(y+h-20,b));const d=[x+w-20<a||x+20>a?(a>x?20:-20):0,b>y+h-20?20:b<y+20?-20:0];for(let i=0;i<3;i++){const k=(i+.75)/3.2,r=19-5*i;E(q+d[0]+(a-q-d[0])*k-r,v+d[1]+(b-v-d[1])*k-r,2*r,2*r,f,{w:4})}}
R(x,y,w,h,f,{r:Math.min(h/2,54),sh:o.sh,d:o.d});if(t)T(x+24,y+(o.n?26:10),w-48,h-(o.n?34:20),t,z,o.c||I,{b:1,c:1});if(o.n){const k=o.n.length*24+56;R(x+w/2-k/2,y-30,k,60,W,{r:30});T(x+w/2-k/2,y-30,k,60,o.n,34,I,{b:1,c:1})}};
const tok=(x,y,k)=>{R(x-17,y-20,34,40,'#DCE6EE',{r:5,w:3});R(x-10,y-14,20,18,VG,{r:2,w:2});R(x-10,y+9,20,4,I,{s:0,r:2})};
// ngựa u, chân ở y; người cưỡi áo f
const ngua=(x,y,u,f,o)=>{const [r,e]=U(x,y,u),l=(a,b,c,d,w,k)=>L(x+a*u,y+b*u,x+c*u,y+d*u,k,w*u),B1='#B9794A',B2='#6B3A22';
l(-160,-215,-225,-110,40,I);l(-160,-215,-225,-110,30,B2);e(-243,-128,36,60,B2);
[-140,-92,72,118].forEach(a=>{r(a,-150,32,150,B1,6);r(a-3,-24,40,24,I,5,1)});
G(x+148*u,y-436*u,44*u,74*u,3,B1);l(66,-250,142,-385,60,I);l(66,-250,142,-385,50,B2);l(95,-210,180,-345,96,I);e(-175,-272,335,160,B1);l(95,-200,180,-345,86,B1);l(178,-345,262,-298,78,I);e(138,-388,82,82,B1);l(178,-345,262,-298,68,B1);e(226,-336,70,76,B1);e(186,-358,13,15,I,1);e(268,-314,10,10,I,1);
ng(x-15*u,y-235*u,.8*u,f,Object.assign({n:1,l:[60,-90],r:[118,-110],g:8},o));l(-15,-255,20,-120,50,I);l(-15,-255,20,-120,40,'#33455E');r(2,-128,60,28,I,10,1);l(78,-322,246,-292,7,I)};
