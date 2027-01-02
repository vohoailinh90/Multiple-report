Q(5,1,0,'Đẩy xuôi thì mở, đẩy ngược thì sập','Điện là nước, dây là ống, nguồn là cái bơm. Cánh cửa lò xo là so sánh.','[S2]');
[['Đẩy xuôi: cửa mở, nước qua',1],['Đẩy ngược: cửa sập, nước dừng',0]].forEach(([t,o],i)=>{const y=222+i*290,m=y+176;PN(96,y,1728,268);Z(440,y+10,1000,76,t,52,o?U:DS);ON([300,m,1620,m],130);
if(o){PU(230,m,150);AR(420,m+10,700,m+10,W,20);AR(1180,m+10,1460,m+10,W,20);DR(930,m,128,62)}else{PU(1690,m,150);AR(1480,m,1180,m,W,20);DR(930,m,128,0);D(400,m-45,440,90,'không có nước qua',44)}});
BR('Đi-ốt: hai lớp silicon ép sát. Chỗ giáp nhau làm việc như cánh cửa.',44);
