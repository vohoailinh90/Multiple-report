Z(36,2,1,'Khi căng thẳng, tay lái chuyển từ suy nghĩ sang phản xạ','Arnsten: việc điều phối não chuyển từ vỏ não trước trán sang hạnh nhân.','[S17]; [S3] noradrenaline và ký ức, ở loài gặm nhấm. Bánh lái là so sánh');
R(96,226,1728,110,D,{s:W});T(116,232,1688,98,'CĂNG THẲNG: nồng độ cao của catecholamine (noradrenaline, dopamine) và glucocorticoid',36,W,{b:1,c:1});
for(const [x,l] of [[300,450],[960,390],[1540,440]])L(x,342,x,l,D,14,{a:1,z:38});
const la=(x,y,r,f)=>{E(x-r,y-r,2*r,2*r,f,{s:W,w:12});for(let i=0;i<4;i++){const a=i*Math.PI/4,c=Math.cos(a)*r*1.35,s=Math.sin(a)*r*1.35;L(x-c,y-s,x+c,y+s,W,9)}E(x-r*.3,y-r*.3,r*.6,r*.6,f,{s:W})};
la(300,560,70,TR);la(960,560,115,HN);L(420,560,780,560,V,30,{a:1,z:80});T(420,440,340,60,'chuyển tay lái',36,V,{b:1,c:1});
R(1370,460,340,210,V);for(let i=0;i<4;i++)L(1410+i*72,630,1410+i*72,500,I,10,{a:1,z:26});
[[96,410,'VỎ NÃO TRƯỚC TRÁN','yếu đi: kém suy nghĩ\nlinh hoạt'],[640,640,'HẠNH NHÂN','mạnh lên: học nỗi sợ,\ncủng cố ký ức cảm xúc'],[1310,514,'THỂ VÂN','khi căng thẳng cấp tính nặng: thói quen vận động mạnh thêm']].forEach(([x,w,a,b])=>{T(x,730,w,56,a,36,W,{b:1,c:1});T(x,790,w,140,b,34,W,{c:1,t:1})});
