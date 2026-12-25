S('PAGE',10,I,C3,X3,'Bốn gợi ý: chia nhỏ, khởi động nhẹ, hỏi lại, tạm ngừng','Mỗi gợi ý dựa trên một cơ chế ở các trang trước.','Nguồn: [S1][S2][S3][S4]',{k:1});
const p=(i,f,c,a,b)=>{const x=96+(i%2)*874,y=224+(i>>1)*324;R(x,y,854,306,KEM,{s:0});R(x,y,330,306,f,{s:0});E(x+350,y+22,58,58,I,{s:0});T(x+350,y+22,58,58,''+(i+1),32,W,{b:1,c:1});T(x+424,y+16,416,96,a,34,I,{b:1});T(x+352,y+126,484,166,b,32,I,{t:1});return[x,y]};
let [x,y]=p(0,V1,I,'Chia mục tiêu lớn thành mốc nhỏ','Mỗi mốc hoàn thành có thể tốt hơn dự đoán, thay vì chờ phần thưởng ở rất xa [S1]');
for(let i=0;i<4;i++){R(x+25+i*70,y+240-i*42,72,42+i*42,W,{r:0,w:4});co(x+52+i*70,y+240-i*42,66)}
[x,y]=p(1,V3,W,'Giảm chi phí khởi động','Chuẩn bị sẵn dụng cụ, làm bước đầu tiên thật nhỏ [S3]');
R(x+130,y+242,90,40,V1,{r:0,w:4});R(x+220,y+80,90,202,W,{r:0,w:4});ng(x+66,y+282,150,W);L(x+110,y+206,x+160,y+226,W,9,{a:1});co(x+262,y+80,56);
[x,y]=p(2,V2,W,'Hỏi trước khi\nmở mạng xã hội','Mình muốn nó, hay sẽ thích nó? [S2] Thông báo, lượt thích khó đoán làm kim phản ứng [S1]');
R(x+105,y+24,120,186,I,{r:18,s:W});R(x+117,y+42,96,140,W,{s:0,r:6});T(x+105,y+42,120,140,'?',90,I,{f:1,c:1});B(x+20,y+226,138,60,W,'Muốn',30);B(x+172,y+226,138,60,TH,'Thích',30);
[x,y]=p(3,LO,W,'Tạm ngừng một hành vi\nkhoảng 30 ngày','Đề xuất của bác sĩ tâm thần Anna Lembke cho hành vi gây nghiện nhẹ [S4]');
R(x+30,y+28,270,250,W);for(let i=0;i<30;i++)R(x+47+(i%6)*40,y+48+(i/6|0)*43,32,34,MI,{s:0,r:6});E(x+100,y+88,130,130,I,{s:W});R(x+140,y+122,16,62,W,{s:0,r:3});R(x+174,y+122,16,62,W,{s:0,r:3});
T(96,876,1728,66,'Gợi ý suy ra từ cơ chế, không phải phác đồ đã được kiểm chứng.',36,V1,{b:1,c:1});
