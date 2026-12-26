Z(11,1,0,'Phần lớn đường chỉ khâu ngay trong một mảnh','Kết nối trong vỏ não đi tới đâu?','[S2]. Số của một giáo trình, để hình dung quy mô');
T(96,212,620,290,'80%',230,NH,{f:1});
TL(96,490,600,130,'khoảng 80% kết nối tới nơron ở cùng một vùng',42);
R(96,664,600,220,'#8CC9F2');TL(126,674,240,200,'5%',110,I);TL(360,674,320,200,'chỉ khoảng 5% là đường dài: tới vùng xa hoặc sang bán cầu bên kia',30,I);
for(let i=0;i<20;i++){const k=i<16?VO:i<19?W:'#8CC9F2';R(800+i%5*146,236+(i/5|0)*146,140,140,k,{r:14,d:i>15&&i<19})}
[[1,0],[3,1],[1,2]].forEach(([a,b])=>{const x=836+a*146,y=272+b*146;E(x,y,68,68,VO,{s:NH,w:8});G(x+50,y+14,36,36,3,NH,{s:0,a:180})});
Y(1530,744,1810,744,NH,12);
TL(1560,240,264,150,'Mỗi ô là 5% số kết nối',34);T(1560,400,264,190,'Ô trắng: phần còn lại, bài không nêu',30,I);
TB(800,838,730,90,'Đường dài thì ít, nhưng nối\ncác vùng ở xa nhau',34);
