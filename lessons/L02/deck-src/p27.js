S('PAGE',27,b3,CC[3],c3,'Glutamate đẩy lên, GABA kéo xuống','Hai ví dụ trong giáo trình. Hồ sơ từng chất nằm ở bài L03.','Nguồn: [S1]. Ga và phanh là phép so sánh của bản slide');
dut(96,585,1824,585,I,7,36);
const r=(y,f,a,b,i1,i2,s,u)=>{R(96,y,330,300,f,{sh:8});T(106,y+20,310,80,a,44,W,{b:1,c:1});T(116,y+110,290,170,b,30,W,{b:1,c:1});L(434,y+150,496,y+150,I,10,{a:1,z:28});
R(510,y,330,300,W,{sh:8});T(526,y+20,298,50,'gắn vào',28,I,{c:1});T(526,y+80,298,140,s,38,I,{b:1,c:1});L(848,y+150,910,y+150,I,10,{a:1,z:28});
R(924,y,400,300,W,{sh:8});T(940,y+20,368,50,'mở kênh',28,I,{c:1});io(1002,y+160,120,...i1);io(1246,y+160,120,...i2);T(1074,y+130,100,60,'hoặc',26,I,{b:1,c:1});
L(1332,y+150,1394,y+150,I,10,{a:1,z:28});L(1500,u?y+270:y+30,1500,u?y+80:y+220,f,60,{a:1,z:130})};
r(232,EX,'Glutamate','chất kích thích chính của não',[NA,'Na⁺'],[CA,'Ca²⁺'],'thụ thể\nNMDA',1);
r(640,IN,'GABA','chất ức chế chính của não',[CL,'Cl⁻'],[KA,'K⁺'],'thụ thể\nGABA',0);
T(1584,250,240,260,'Điện thế kích thích: gần ngưỡng hơn.\nNhư chân ga.',31,EX,{b:1});T(1584,660,240,260,'Điện thế ức chế: xa ngưỡng hơn.\nNhư chân phanh.',31,IN,{b:1});
