S('PAGE',38,D4,C4,X4,'Bốn điểm dừng giữa thân não và vỏ não','Chỉ để biết vị trí. Mỗi nơi có hồ sơ riêng ở bài L07.','Nguồn: [S1]. Sơ đồ gợi nhớ, không đúng vị trí giải phẫu',{k:1});
AA(960,560,300,-180,0,CG[5],46);T(760,290,400,50,'HỆ VIỀN',36,W,{b:1,c:1});
L(960,930,960,370,'#FFD84D',30);bi(820,880,280,60,3,'từ não giữa lên',28,{s:W});
E(840,400,240,190,CG[5],{s:W,w:7});T(850,420,220,150,'ĐỒI THỊ',38,W,{b:1,c:1});
E(860,620,200,150,CG[5],{s:W,w:7});T(864,630,192,130,'VÙNG DƯỚI ĐỒI',30,W,{b:1,c:1});
for(const x of [664,1106]){R(x,560,150,230,CG[5],{r:70,s:W,w:7});T(x+6,570,138,210,'HẠCH NỀN',30,W,{b:1,c:1})}
const q=(x,y,h,a,b)=>{R(x,y,470,h,W);T(x+22,y+10,426,46,a,34,CG[5],{b:1});T(x+22,y+60,426,h-68,b,31,I,{t:1})};
q(96,226,290,'Hệ viền (limbic system)','Hải mã, hạnh nhân, vỏ đai. Trí nhớ, cảm xúc, động lực, khứu giác. Danh sách này đã được định nghĩa lại nhiều lần');
q(96,600,230,'Hạch nền (basal ganglia)','Chọn và điều hòa cử động có chủ ý, làm việc cùng chất đen');
q(1354,226,250,'Đồi thị (thalamus)','Trạm trung chuyển: đưa tin của mọi giác quan lên vỏ, trừ khứu giác');
q(1354,600,230,'Vùng dưới đồi','(hypothalamus) Điều hòa hormone cùng tuyến yên');
L(572,400,690,410,W,7,{a:1});L(572,680,656,680,W,7,{a:1});L(1348,440,1086,490,W,7,{a:1});PP([1348,850,1180,850,1010,768],W,7,{a:1});
day(1,5);
