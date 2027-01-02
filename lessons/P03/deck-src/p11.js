Q(11,2,0,'Máy bơm quay, kéo bo mạch hụt điện theo','Bo mạch: tấm mạch điều khiển máy. Giả sử nguồn hụt trong 5 phần nghìn giây.','[S7]');V4(0);
PN(96,222,1728,560);
BM(290,450,120);for(const i of[0,1])A(290,450,148+i*20,120,210,BL,9);
const c=(x,t,l)=>{R(x,300,130,300,W,{r:0});V(x+3,300+l,124,297-l,VO);AR(x+65,306,x+65,290+l,DO,14);VT(x-64,300,t,36)};c(700,'12 V',130);c(1120,'5 V',150);
L(1120,330,1250,330,DO,7,{d:1});Z(1262,276,130,50,'4,5 V',36,DO);
MA(1530,350,230,0);for(const x of[490,910,1350])AR(x,450,x+100,450,I,16);
['Máy bơm cần\nrất nhiều điện','Nguồn 12 V\ntụt xuống','Phần 5 V hụt theo,\nxuống dưới 4,5 V','Bo mạch\ntắt'].forEach((t,i)=>D([110,575,980,1445][i],636,[360,380,410,370][i],120,t,40,i>2?DS:I));
BR('Chip cần ít nhất 4,5 V. Hụt: có thể chạy sai, rồi khởi động lại.',44);
