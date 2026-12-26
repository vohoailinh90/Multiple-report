Z(29,2,0,'Hai dòng thị giác, mỗi dòng có hai cách gọi tên','Cùng một cấu trúc, nhìn từ hai hướng.','[S1] [S7]. Sơ đồ minh hoạ; mắt nhìn sang trái');
NA(96,300,900,'123',['Trán','Đỉnh','Chẩm','Thái dương'],42);
Y(900,410,690,380,NH,20,{z:50});Y(900,640,740,770,NH,20,{z:50});
TB(96,850,900,80,'Hai đường cùng xuất phát từ thùy chẩm',36);
[[236,DI,'DÒNG LƯNG (dorsal): đi lên','“ở đâu”: lập bản đồ vị trí, cho cử động mắt và tay','“hành động”: biến cảm giác thành vận động nhằm vào vật'],[596,TD,'DÒNG BỤNG (ventral): đi xuống','“cái gì”: nhận ra vật','“nhận biết”: giữ vai trò chính khi nhận diện vật']].forEach(([y,c,t,a,b])=>{R(1050,y,774,336,c);TB(1070,y+10,734,60,t,38,I);[[a,'Giáo trình [S1]'],[b,'Goodale, Milner 1992 [S7]']].forEach(([s,h],i)=>{const x=1074+i*368;R(x,y+80,358,232,W);T(x+14,y+88,330,60,h,24,NH,{b:1,c:1});T(x+14,y+146,330,158,s,33,I,{b:1,c:1})})});
