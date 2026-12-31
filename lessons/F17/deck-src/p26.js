Q(26,6,0,'Lưu ý: nghe trẻ, rồi gọi 111','[S10]','Để học, không phải lời khuyên y tế hay pháp lý. Đừng dùng bài để đoán bệnh cho người khác');
R(96,212,1040,500,W,{r:28});D(110,222,1012,74,'Nếu trẻ kể bị người lớn đụng chạm',46,X[6]);
chi(210,700,.92,{m:0,g:10});ban(400,700,.6,{m:0,g:-8});
['Bình tĩnh nghe','Đừng tra hỏi dồn dập','Nói: “Em không có lỗi”'].forEach((t,i)=>{const y=314+i*130;R(510,y,600,114,TI,{r:22});E(526,y+22,70,70,W);D(526,y+22,70,70,''+(i+1),40);Z(616,y,488,114,t,42)});
AR(1142,460,1190,460,I,14);
R(1196,212,628,500,DI,{r:28});D(1206,224,608,66,'Rồi gọi',44);D(1206,284,608,240,'111',190);D(1206,520,608,180,'tổng đài quốc gia bảo vệ trẻ em,\nmiễn phí, trực suốt ngày đêm',36);
R(96,734,1040,200,TR,{r:28});Z(126,744,990,180,'Nếu đó là bạn: bạn cũng không có lỗi.\nKể với một người lớn mà bạn tin.\nNgười đầu không tin, kể với người thứ hai.',40);
R(1196,734,628,200,'#FFC9BC',{r:28});D(1210,744,260,180,'113',110);D(1476,744,336,180,'khi nguy hiểm\nđang xảy ra',40);
