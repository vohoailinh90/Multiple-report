Q(17,4,1,860,'Long đang đứng trong vòng nào?','Long là do bài đặt ra. Thử đoán rồi hãy sang trang',[1,2,3,4]);
vp(434,896,660,{k:1,h:.15});long(420,890,1.45);
bb(120,190,560,150,W,'“Toán chán.\nCon không thèm làm.”',44,{p:[560,500]});
R(740,190,220,150,W,{r:8,a:6});D(740,200,220,130,'2 điểm',52,DO);D(690,350,320,110,'bị đọc tên trước\nlớp, hồi lớp 8',36,W);
[['Toán','#F2D7B0'],['Lý','#8DBDEB'],['Hóa','#D9E8C8']].forEach(([t,c],i)=>{const y=796-i*68;R(800,y,200,64,c,{r:6});D(800,y,200,64,t,38)});
['Long có thể\ntin gì?','Đang tránh\ncách nào?','Chỗ đứng hẹp\nra sao?','Bước đầu nên\nnhỏ cỡ nào?'].forEach((t,i)=>{const y=190+i*166;R(1080,y,744,150,W,{r:24});R(1080,y,240,150,BC[i][1],{r:24});D(1080,y,240,150,BC[i][0],i>2?42:46);Z(1350,y,464,150,t,48)});
