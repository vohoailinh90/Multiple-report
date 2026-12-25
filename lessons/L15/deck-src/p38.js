S('PAGE',38,I,C5,X5,'Tự kiểm tra: nhìn dụng cụ, nhớ ra ai?','Che phần chữ dưới mỗi cột, nói lại một câu, rồi mở ra so.','Muốn xem lại: Freud trang 12, Jung trang 20, Adler trang 26',{k:1});
GG(130,206,1660,140,3,X5,{s:W});T(500,276,920,62,'Ba góc nhìn để đặt câu hỏi, không để chẩn đoán',34,W,{b:1,c:1});
const a=[['bản năng và quá khứ chưa giải quyết đẩy ta.','Đối diện sự thật'],['đời người là hành trình trở nên trọn vẹn.','Trọn vẹn thay vì hoàn hảo'],['ta vươn tới mục tiêu, cùng người khác.','Can đảm và hợp tác']];
a.forEach(([b,c],i)=>{const x=150+i*560;R(x,350,500,466,CO[i],{r:0,s:W});E(x+40,368,190,190,KEM);cu(i,x+135,463,150);T(x+250,368,230,190,'?',150,TC[i],{f:1,c:1});R(x+20,574,460,226,W,{r:8});mat(i,x+76,634,90);T(x+130,580,348,108,TEN[i]+': '+b,28,I);T(x+34,700,432,90,c,34,I,{b:1,c:1})});
R(96,820,1728,60,W,{r:0});T(110,820,1700,60,'Điểm chung: điều ta không nhận ra vẫn tác động, và nói chuyện có thể chữa lành.',32,I,{b:1,c:1});
T(96,886,1570,56,'Ba cách nhìn không luôn khớp nhau, bằng chứng không ngang nhau. Bài không kết luận ai đúng.',30,'#DCEBE9',{c:1});
