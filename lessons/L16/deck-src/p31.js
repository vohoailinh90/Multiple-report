Q(31,5,T5,'Thuê phòng có người lo, hay tự xây nhà?','Grok Bot giống phòng thuê, OpenClaw giống nhà tự xây (cách so sánh của người viết).','Nguồn: [S5][S12]. Không thấy bài so với agent chạy trên Claude nên bài không so');
G(110,220,680,150,3,C5);G(1130,220,680,150,3,Y);
R(130,366,640,570,W,{r:0});R(1150,366,640,570,W,{r:0});
T(250,290,400,70,'Grok Bot',42,W,{b:1,c:1});T(1270,290,400,70,'OpenClaw',42,I,{b:1,c:1});
[['Ai lo máy?','Nhà cung cấp','Bạn tự lo\n(phần mềm mã nguồn mở)'],['Trả tiền gì?','Gói đăng ký','Máy chủ và mô hình AI'],['Bộ nhớ?','Chưa có tài liệu cách xem hay sửa','File văn bản, sửa được'],['Rủi ro?','Các Bot dùng\nchung một máy','Chợ kỹ năng từng có chiến dịch mã độc']].forEach(([q,a,b],i)=>{const y=384+i*137;
L(752,y+62,1168,y+62,C5,8);B(800,y+14,320,96,C5,q,36,W,{r:48});
for(const [x,t,f] of [[150,a,T5],[1170,b,'#FFF3C4']]){R(x,y,600,124,i==3?'#FBD5E1':f,{r:12,w:4});T(x+136,y+6,450,112,t,34,I,{b:1});
const u=x+24,l=x<900;i==0?(l?cl(u-4,y+24,96,68,W,4,4):pe(u,y+14,94)):i==1?(l?ic(2,u-6,y+8,104):nm(u+6,y+20,82,'$',Y,I)):i==2?(dc(u+10,y+12,74,98,l?W:C5),l&&T(u+4,y+12,86,98,'?',64,C3,{b:1,c:1})):(l?ky(u-4,y+38,100):so(u+4,y+18,86,'!',48))}});
