S('PAGE',13,BG[2],CH[2],CO[2],'Từ một cái tên năm 2006 đến chip AI năm 2024','Khoảng cách trên đường vẽ đúng tỷ lệ năm: phần lớn mốc dồn về sau 2015.','Nguồn: [S2][S10][S6][S3][S15][S7][S5][S9][S8]');
R(96,556,1728,60,Y,{sh:8,r:10});L(120,586,1800,586,I,5,{d:1});
const b=(y,x,w,up,t)=>{const p=140+(y-2006)*82,Yy=up?256:700;L(p,up?460:616,p,up?556:700,I,8);R(x,Yy,w,210,W,{sh:8,r:14});R(x,Yy,w,72,CO[2],{r:14});T(x,Yy,w,72,''+y,42,W,{b:1,c:1});T(x+14,Yy+76,w-28,130,t,30,I,{b:1,c:1});E(p-20,566,40,40,W)};
b(2006,96,330,1,'Từ “chiplet” ra đời');b(2015,700,360,1,'AMD Fiji: GPU đầu tiên dùng HBM');b(2022,1100,370,1,'Chuẩn UCIe\nApple M1 Ultra');b(2024,1510,314,1,'NVIDIA Blackwell');
b(2019,880,440,0,'Foveros sản xuất hàng loạt\nRyzen 3000, EPYC Rome');b(2023,1360,400,0,'Intel Meteor Lake\nAMD MI300A');
T(96,740,700,130,'HBM: bộ nhớ xếp tầng (trang 28).\nUCIe: chuẩn nối chung (trang 22).\nFoveros: cách xếp tầng của Intel (trang 21).',29);
