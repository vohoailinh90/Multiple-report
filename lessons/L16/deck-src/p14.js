Q(14,2,0,'Stop now là phanh, không phải nút tua lại','Bạn điều khiển được giữa chừng, nhưng việc đã xong thì vẫn còn đó.','Nguồn: [S2][S14]');
const n=[['Đã đọc thư',1],['Đã tạo file',1],['Đã gửi tin',1],['Bước 4',0],['Bước 5',0]];
T(96,230,1000,50,'Ví dụ giả định: bạn bấm Stop now sau bước 3',32,LT);
n.forEach(([t,k],i)=>{const x=96+i*280+(k?0:328);R(x,300,250,150,k?C4:DK,{s:k?W:LT,d:!k});T(x,k?376:300,250,k?60:150,t,34,k?W:LT,{b:1,c:1});if(k)ck(x+94,314,60,1)});
so(980,284,182,'Stop\nnow',38);
T(96,466,810,60,'Giữ nguyên, không hoàn tác',34,W,{b:1,c:1});T(1264,466,530,60,'Không chạy nữa',34,LT,{b:1,c:1});L(110,466,890,466,C4,8);
R(96,560,1190,370,W,{s:C2,w:8,r:30});R(96,560,1190,64,C2,{s:0,r:28});T(130,562,900,60,'Trong khung chat',34,I,{b:1});
[['@','nhắc Bot, nhóm, routine, connector'],['/','gọi kỹ năng đã lưu'],['Gửi thêm','đổi chỉ dẫn khi Bot đang làm'],['Xem lại','bản ghi: công cụ, thao tác, file, yêu cầu duyệt']].forEach(([a,b],i)=>{const y=640+i*71;R(130,y,190,60,T2,{w:3});T(130,y,190,60,a,34,I,{b:1,c:1});T(344,y-4,920,68,b,33,I)});
R(1420,550,300,390,I,{s:W,w:8,r:40});R(1444,590,252,310,'#CFE8FF',{r:12});T(1454,600,232,130,'Vắng bàn? Duyệt trên iOS',31,I,{b:1,c:1});ck(1476,760,84,1);ck(1584,760,84,0);
