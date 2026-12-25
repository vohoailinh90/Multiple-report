Q(34,5,0,'Thử nhỏ, xem kỹ, rồi mới mở rộng','Năm bước gợi ý của người viết, dựa trên khuyến nghị trong các nguồn.','Nguồn: [S5][S9][S18]');
A(700,590,280,-90,250,'#B79BF2',18,{a:1,z:46});cl(600,508,200,150);bt(655,540,90);
[[700,310,4,520,382,360,'Chọn một việc','đạt cả ba phép thử'],[980,590,3,1064,536,370,'Cấp quyền tối thiểu','chỉ cấp thứ việc đó cần'],[700,870,0,500,692,400,'Đặt luật Ask first','cho gửi thư, mua hàng, xóa'],[420,590,9,96,536,240,'Xem bản ghi','sau vài lần chạy']].forEach(([x,y,k,lx,ly,w,a,b],i)=>{
E(x-66,y-66,132,132,W,{s:'#B79BF2',w:9});k==4?ca(x-36,y-38,72):k==3?ky(x-44,y-18,88):k==0?so(x-40,y-40,80,'DỪNG',22):dc(x-30,y-40,60,80,C5);
nm(x+(i==3?-90:i==2?52:36),y-(i==2?34:94),54,i+1,Y,I);const o=i%2?(i==3?{r:1}:{}):{c:1};
T(lx,ly,w,52,a,35,W,Object.assign({b:1},o));T(lx,ly+52,w,46,b,30,LT,o)});
R(1440,240,384,320,C5,{s:W});nm(1462,262,54,5,Y,I);T(1530,256,280,70,'Mở rộng dần',36,W,{b:1});[0,1,2].forEach(i=>bt(1460+i*100+(i==2?20:0),380+(2-i)*30,80+i*30));
R(1440,610,384,320,DK,{s:W,d:1});T(1460,622,344,60,'Khi ngừng dùng',36,Y,{b:1,c:1});ky(1552,704,160);T(1460,790,344,120,'Thu hồi quyền\nở phía nguồn',34,W,{b:1,c:1});
ar(925,440,1430,320,'#B79BF2');T(1090,300,150,56,'ổn thì',32,W,{b:1,c:1});T(826,864,440,92,'Đừng dựa riêng\nvào Auto Review',35,Y,{b:1});
