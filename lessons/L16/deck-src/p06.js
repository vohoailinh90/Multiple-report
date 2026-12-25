Q(6,1,0,'Grok Bot: người làm việc ở máy tính trên mây','Agent AI của xAI: nhận việc, tự thao tác, rồi báo lại. Không phải chatbot trả lời một câu.','Nguồn: [S8][S9][S15]');
cl(560,226,800,560);R(700,440,520,250,I,{r:20});R(716,456,488,218,'#CFE8FF',{s:0,r:12});
bt(860,270,200);
[['Trình\nduyệt',C1],['File',C1],['Terminal\n(gõ lệnh)',C1]].forEach(([t,c],i)=>{const x=732+i*154;R(x,490,146,150,W,{w:4,r:12});R(x,490,146,34,c,{w:4,r:12});T(x-4,540,154,80,t,27,I,{b:1,c:1})});
T(700,700,520,60,'Máy tính đám mây',36,I,{b:1,c:1});
lp(110,330,300,0,'Đã tắt');T(96,530,340,120,'Bạn tắt laptop,\nBot vẫn chạy',34,W,{b:1,c:1});L(420,420,545,470,Y,7,{d:1});
R(1440,250,384,230,Y,{sh:0});T(1460,262,344,60,'11/08/2026',42,I,{b:1,c:1});T(1460,326,344,140,'ra mắt dạng early beta (thử nghiệm sớm)',30,I,{c:1});
R(1440,510,384,250,DK,{s:LT});T(1460,520,344,230,'Mô hình AI do dịch vụ tự chọn cho từng việc: của xAI hoặc bên thứ ba. Bạn không chọn được.',30,W,{c:1});
R(96,830,1728,104,C1,{s:W,r:52});T(150,834,1620,96,'Hợp với việc đứng chờ theo lịch, không hợp với câu hỏi một lần (quy tắc của Alarcon, người dùng thử)',32,W,{b:1,c:1});
