Z(16,2,1,'Mạch ham muốn: bốn vùng cùng dưới đèn cam','Bằng chứng chính: kích thích điện ở động vật.','[S2]. Sơ đồ minh hoạ, vị trí gần đúng');
const q=NA(560,250,800),p=[[54,42],[58,54],[68,42],[88,28]].map(a=>q(...a));
[[0,1],[0,2],[1,2],[2,3]].forEach(([a,b])=>L(...p[a],...p[b],HM,12));p.forEach(([x,y])=>E(x-32,y-32,64,64,HM));
Q(96,226,430,236,'Vùng dưới đồi bên','cấy điện cực ở đây, con vật nhấn cần để tự kích thích [S2]',W,34);Y(526,400,p[0][0]-34,p[0][1],W,8);
CU(250,760,230,W);R(400,650,16,110,VA,{s:0,r:0});R(380,640,90,22,VA,{r:8});R(96,760,430,14,SN,{s:0,r:0});TB(96,790,430,60,'nhấn cần',36);
Q(1424,226,400,240,'Vỏ não trán','trái mạnh hơn phải khi ham muốn, hứng thú [S2]',W,34);Y(1424,400,p[3][0]+34,p[3][1]+8,W,8);
B(1424,500,400,110,W,'nhân accumbens',38);Y(1424,560,p[2][0]+34,p[2][1]+10,W,8);
B(1424,644,400,110,W,'hạnh nhân',38);Y(1424,694,p[1][0]+32,p[1][1]+16,W,8);
B(560,846,1264,90,HM,'Phần trán trái là tương quan (đi cùng nhau), chưa phải nguyên nhân',35);
