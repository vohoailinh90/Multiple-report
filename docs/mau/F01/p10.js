S('PAGE',10,'#14301A',CG(4),X[4],'Bốn loại khẳng định, bốn cây thước khác nhau','Thước đo được câu này không đo thay được câu kia.','Nguồn: [S8][S9] để đọc tiếp. Bảng là hướng dẫn suy luận của bài',{k:1});
T(96,222,470,44,'CÂU KHẲNG ĐỊNH',28,GT,{b:1});T(650,222,640,44,'CÂY THƯỚC PHÙ HỢP',28,KC,{b:1});T(1410,222,414,44,'CHƯA TRẢ LỜI ĐƯỢC',28,'#FFB9A8',{b:1});
[['Freud đã viết ý này','Văn bản gốc, đúng ấn bản\nvà đúng đoạn','Ý ấy có đúng không?'],['Có người thay đổi\nsau khi trò chuyện','Báo cáo ca, theo dõi đáng tin','Có phải nhờ\ntrò chuyện không?'],['Cách trị liệu này giúp\nmột nhóm người','Nghiên cứu so sánh, tổng hợp\ncó đánh giá chất lượng','Cả lý thuyết nền\nđã đúng chưa?'],['Cơ chế này\ngây ra thay đổi','Người ngoài đo lại, xem cái gì\ncó trước, thử giả thuyết khác','Có đúng với mọi\nngười bệnh không?']].forEach(([a,b,c],i)=>{const y=276+i*168;
L(560,y+70,1330,y+70,TH,12);B(96,y,470,140,GT,a,32,I,{r:16,s:W});
R(650,y,620,140,KC,{r:6,s:W});for(let j=1;j<20;j++)L(650+j*31,y+4,650+j*31,y+(j%5?20:36),I,3);T(674,y+40,572,94,b,30,I,{b:1,c:1});
L(1322,y+44,1350,y+96,W,8);L(1350,y+44,1322,y+96,W,8);T(1410,y,414,140,c,32,W)});
