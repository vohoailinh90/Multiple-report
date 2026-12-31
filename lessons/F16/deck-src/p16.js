Q(16,5,0,'Thử với Minh: kiểm khoá bảy lần','','Minh 17 tuổi, cũng do bài đặt ra. Trả lời rồi sang trang');
R(96,212,1728,508,'#2B3E5C',{r:28});E(1690,240,90,90,DI);E(1662,228,86,86,'#2B3E5C',{s:0});
R(150,270,280,446,'#8A6238',{r:8});ok(340,440,.8);minh(540,710,1,{m:3,g:-10,l:[-130,-240]});
D(650,240,1000,70,'Tối nào cũng kiểm khoá, tới gần 1 giờ sáng:',40,W);[0,1,2,3,4,5,6].forEach(i=>ok(760+i*120,380,.72));
D(690,570,1110,130,'Bắt đầu sau khi bố mẹ cãi nhau to.\nĐêm ấy bố bỏ đi, sáng mới về.',44,W);
bb(690,456,520,90,W,'“Em có lo gì đâu.”',44,{p:[598,446]});
[['CHUÔNG','kêu lúc nào?\nbáo chuyện gì?',O2],['NÉ','làm gì để\nchuông im?',HG],['GIÁ','trả giá gì?',GB],['?','có cách nào\nđơn giản hơn?',XA]].forEach(([a,b,f],i)=>{const x=96+i*438;R(x,744,414,190,W,{r:24});R(x,744,414,66,f,{r:24});D(x,744,414,66,a,40);D(x+4,814,406,116,b,40)});
