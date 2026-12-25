Q(30,4,0,'Chấm thử ba việc: việc nào giao cho Bot?','Chấm theo ba phép thử của Alarcon. Đây là suy luận của người viết, chưa chạy thật.','Nguồn: [S5][S8][S9]');
['Lặp lại\ntheo lịch','Không cần\nfile laptop','Đọc kết quả\nsau'].forEach((t,i)=>T(700+i*200,222,200,90,t,31,Y,{b:1,c:1}));T(1330,222,494,90,'Kết luận',38,Y,{b:1,c:1});
[['Mỗi sáng','Tóm tắt thay đổi trang giá và changelog (nhật ký thay đổi) của ba đối thủ',[1,1,1],'Giao cho Bot','Đạt cả ba phép thử'],['Mỗi tuần','Quét kho mã tìm dependency (thư viện dùng kèm) lỗi thời và issue cũ',[1,1,1],'Giao, có điều kiện','Chỉ cấp quyền đọc'],['Một lần','Hỏi một câu pháp lý, cần trả lời ngay',[0,2,0],'Không giao','Dùng chatbot thường']].forEach(([w,b,m,k,d],i)=>{const y=326+i*206;
R(96,y,1728,188,DK,{s:LT});R(96,y,190,188,'#4FC79A',{s:LT});T(100,y+8,182,172,w,34,I,{b:1,c:1});T(310,y+8,390,172,b,31,W);
m.forEach((v,j)=>v==2?(E(755+j*200,y+49,90,90,DK,{s:LT,d:1}),T(745+j*200,y+49,110,90,'–',44,LT,{c:1})):ck(755+j*200,y+49,90,v));
R(1330,y+20,474,148,i==2?GR:i==1?Y:'#4FC79A',{s:0,r:14});i<2?bt(1346,y+34,116):R(1356,y+56,96,70,W,{r:20});if(i==2)T(1356,y+56,96,70,'?',44,I,{b:1,c:1});
T(1474,y+28,324,66,k,33,I,{b:1});T(1474,y+94,324,64,d,30,I)});
