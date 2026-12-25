S('PAGE',2,b1,'MỤC LỤC',I,'Mục lục','Đi theo một tín hiệu: từ tế bào, chạy trên đường điện, qua sông, tới lối mòn.','');
R(96,700,1010,240,DA,{r:0});R(1106,760,330,180,NU,{r:0});R(1436,700,388,240,DA,{r:0});
const t=(x,y,w,h,c,n,a,b)=>{R(x,y,w,h,W,{sh:8});so(x+20,y+20,n,c,W,68);T(x+104,y+12,w-120,n>3?118:82,a,32,c,{b:1});T(x+24,y+(n>3?136:104),w-48,h-(n>3?146:114),b,28,I,{t:1});L(x+w/2,y+h+8,x+w/2,690,c,8)};
t(96,300,400,220,c1,1,'Tế bào của não','Tóm tắt, cấu tạo nơron, tế bào đệm');
t(528,236,400,220,c2,2,'Xung điện trong nơron','Điện thế nghỉ, điện thế hoạt động');
t(960,300,450,256,c3,3,'Synapse và thụ thể','Hóa chất qua khe, phép cộng, cách tắt, thuốc');
t(1442,236,382,270,c4,4,'Thay đổi theo kinh nghiệm và ghi nhớ','Tính dẻo, điều cần nhớ, lưu ý');
// nơron, đường, sông, lối mòn
for(const [a,b] of [[180,740],[160,820],[190,900],[270,720],[280,920]])L(270,820,a,b,I,12);E(210,760,120,120,W);E(248,798,44,44,c1);
L(330,820,1100,820,I,14);for(const x of [480,640,800])R(x,792,120,56,W,{r:20});tia(960,790,120);
dz(1270,800,190);R(1440,800,384,60,W,{r:0});for(let i=0;i<5;i++)E(1470+i*70,i%2?832:808,36,20,c4,{s:0});
