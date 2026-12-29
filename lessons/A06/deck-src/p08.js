Q(8,2,0,850,'Mắt kém, về sau cậu bé lại rành chuyện nhìn ngắm','Nguồn: [S1]. Chuyện do Adler kể',[1,2]);
[[96,640,440,HU,'khó nhìn'],[560,560,560,'#D6EFC2','nên để ý kỹ\nmàu sắc, hình dáng'],[1144,480,680,BU,'rành nhìn ngắm hơn\nngười mắt tốt [S1]']].forEach(([x,y,w,f,t])=>{R(x,y,w,850-y,f,{r:0});D(x,y+30,w,120,t,46)});
const b=mk('#E9A23B',{q:1,h:'#3A2A20'});b(230,640,.68,{m:3});b(740,560,.68,{g:10,m:0,r:[86,-190]});b(1330,480,.68,{m:2,g:8,r:[120,-200]});
const fl=(x,y,s)=>{L(x,y,x,y+s*1.7,XL,8);[0,72,144,216,288].forEach(a=>{const t=a*Math.PI/180;E(x+s*.55*Math.cos(t)-s*.38,y+s*.55*Math.sin(t)-s*.38,s*.76,s*.76,'#F27BA5',{w:4})});E(x-s*.3,y-s*.3,s*.6,s*.6,'#FFD84D',{w:4})};
fl(420,602,22);fl(930,452,62);
R(1460,236,320,240,W,{r:4,w:9,s:'#8E5A2C'});fl(1545,330,44);fl(1690,350,38);
B(96,184,500,176,W,'Thấy hụt thì thêm vào\ncho cân: đó là bù đắp\n(compensation).',38,I,{r:28,sh:8});
