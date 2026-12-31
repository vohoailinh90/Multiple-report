Q(14,3,0,'1 phần ra hiệu, khoảng 100 phần chạy qua','Diện tích ô vẽ đúng tỷ lệ: 1 ô cam, 100 ô xanh.','[S4]');
const x=1200,y=226,s=54;for(let i=0;i<10;i++)for(let j=0;j<10;j++)R(x+i*s,y+j*s,s-4,s-4,BL,{s:0,r:6});
D(x-30,800,600,90,'100 mA chạy qua van',50,BL);
R(395,250,s-4,s-4,O,{r:6,w:4});Z(464,236,440,80,'1 mA ra hiệu',50,'#A84300');AR(420,312,420,366,O,14);
V(420,560,90,{n:2.4,m:3.4});AR(830,560,1100,560,BL,34);
B(96,776,900,156,W,'Con số này thay đổi\ntheo từng con transistor.',44,I,{sh:8});

