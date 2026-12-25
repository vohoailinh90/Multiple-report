S('PAGE',25,KEM,C2,X2,'Gage: mô tả rõ về tâm lý đến sau tai nạn gần 20 năm','Trục vẽ đúng tỷ lệ thời gian. Theo Macmillan.','Nguồn: [S3]. "Gần 20 năm": tính từ các mốc 1848 và 1868');
const X=a=>150+(a-1848)*78,q=(x,y,w,h,f,a,b,tx,up)=>{L(tx,up?y+h:y,tx,580,I,5);R(x,y,w,h,f,{sh:8});T(x+16,y+8,w-32,50,a,32,I,{b:1});T(x+16,y+58,w-32,h-64,b,29,I,{t:1});E(tx-17,563,34,34,f)};
R(96,570,1728,20,'#8A938C',{r:0,w:4});for(let y=1850;y<1870;y+=5)T(X(y)-50,594,100,40,''+y,26,'#3E565A',{b:1,c:1});
q(96,240,400,220,NO,'13/9/1848','Tai nạn: thanh sắt xuyên qua đầu, ông sống sót',X(1848.7),1);
R(520,240,420,220,W,{sh:8});T(536,248,388,50,'1851',32,I,{b:1});T(536,298,388,156,'Tạp chí cốt tướng học (phrenology: đoán tính cách qua hình sọ) nêu chi tiết đầu tiên',29,I,{t:1});L(560,468,X(1851),560,I,5);E(X(1851)-17,563,34,34,W);
q(960,240,360,220,W,'21/5/1860','Mất sau các cơn co giật',X(1860.4),1);
q(1344,240,480,220,'#EDC4D2','1868','Báo cáo của Harlow, dưới 200 chữ: mô tả rõ thay đổi tâm lý',X(1868.7),1);
q(96,680,760,220,W,'1848 đến 1850','Harlow (1848) và Bigelow (1850) không nêu thay đổi tâm lý cụ thể. Jackson (1849) ghi một số suy giảm trí nhớ.',X(1849.3),0);
q(1190,680,520,160,W,'Cuối 1867 đến đầu 1868','Khai quật; chiếc sọ đến tay Harlow',X(1867.95),0);
