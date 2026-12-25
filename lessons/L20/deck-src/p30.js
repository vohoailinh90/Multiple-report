S('PAGE',30,DK,CH[3],CO[3],'Đường càng nhiều làn, dữ liệu chạy càng nhiều','Mỗi làn vẽ ở đây là 1024 bit. GB/s: lượng dữ liệu chuyển trong một giây.','Nguồn: [S10][S9]. Tám làn: người viết tính 8192 chia 1024',{k:1});
const g=(y,n,h)=>{for(let i=0;i<n;i++){R(540,y+i*h,640,h-6,Y,{s:0,r:4});L(566,y+i*h+h/2-3,1140,y+i*h+h/2-3,I,4,{a:1,z:16,d:1})}};
const r=(y,h,a,b,c,d)=>{T(96,y,420,h,a,34,W,{b:1});T(1220,y,260,h,b,46,Y,{f:1});T(1490,y,334,h,c,31,W);L(96,y+h+16,1824,y+h+16,'#3E666B',3)};
g(248,1,50);r(230,86,'Một chồng HBM','1024 bit','độ rộng giao diện');
g(350,2,50);r(346,96,'Một chồng HBM4','2048 bit','gấp đôi');
g(532,1,50);r(478,160,'Một chồng HBM3','khoảng\n819 GB/s','ở tốc độ 6,4 Gb/s\nmỗi chân');
g(690,8,28);r(680,230,'AMD Instinct MI300X','5300 GB/s','192 GB HBM3,\nđường 8192 bit');
