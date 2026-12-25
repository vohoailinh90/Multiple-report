S('PAGE',41,LP,C4,PU,'Bốn câu hay nghe, bốn chỗ cần sửa','Bên trái là câu hay nghe. Bên phải là điều các nguồn cho phép nói.','Nguồn: [S3] [S4] [S8] [S9] [S10] [S11] [S13] [S14] [S15]');
const ic=[(x,y)=>{G(x-26,y+14,26,32,3,Y,{a:180,w:4});R(x-36,y-30,72,50,Y,{r:16,w:4})},(x,y)=>{per(x-16,y+34,70,Y);per(x+20,y+34,56,'#6CC98C')},(x,y)=>nr(x,y,24),(x,y)=>{G(x-16,y,32,32,3,BR,{w:4});L(x-40,y+8,x+40,y-10,I,9);E(x-46,y-28,28,28,Y,{w:4});R(x+20,y-42,26,26,GR,{w:4,r:4})}];
[['Sau 7 tuổi không học\nđược ngôn ngữ','Học được suốt đời, chỉ chậm hơn. Điểm ngữ pháp liên quan với tuổi bắt đầu.'],['Thiếu niên liều\nvì não chưa phát triển','Đó là một phía của tranh luận,\nvà là xu hướng nhóm.'],['Người lớn không sinh nơron mới, hoặc chắc chắn có','Chưa thể khẳng định bên nào: hai bài năm 2018 kết luận ngược nhau.'],['Tính dẻo càng nhiều càng tốt','Có đánh đổi: càng dẻo thì càng kém ổn định và kém hiệu quả.']].forEach(([a,b],i)=>{const y=232+i*178;
R(96,y,680,156,GY,{d:1,r:34});T(136,y+10,600,136,'“'+a+'”',34,I,{b:1});
L(784,y+78,1066,y+78,PU,12,{a:1,z:30});E(866,y+22,112,112,W,{w:6,s:PU});ic[i](922,y+78);
R(1096,y,728,156,W,{sh:8});T(1126,y+10,674,136,b,33,I,{b:1})});
