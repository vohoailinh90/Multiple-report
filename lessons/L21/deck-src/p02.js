S('PAGE',2,B4,'MỤC LỤC',I,'Mục lục','Bốn chặng của tập hồ sơ vàng, tức dữ liệu của bạn. Văn phòng là phép so sánh.','');
const a=[[96,250,OR,'Bức tranh chung\nvà ổ đĩa cơ','Bộ nhớ, lưu trữ; HDD'],[990,250,BL,'SSD','Cấu tạo, ô nhớ,\ntốc độ, độ bền'],[96,610,PU,'Lưu trữ khác, RAM,\nHBM và CXL','USB, băng từ, module RAM,\nbộ nhớ cho GPU'],[990,610,SL,'So sánh và ghi nhớ','Hướng dẫn chọn,\nhiểu lầm hay gặp']];
L(860,395,990,395,I,9,{a:1});PL([1400,540,1400,575,450,575,450,606],I,9,{a:1});L(860,755,990,755,I,9,{a:1});
a.forEach((q,i)=>{const [x,y,c]=q;R(x,y,i%2?834:764,290,W,{sh:8});R(x,y,110,290,c);T(x,y,110,290,''+(i+1),80,i?W:I,{f:1,c:1});T(x+140,y+24,430,112,q[3],36,I,{b:1});T(x+140,y+150,430,110,q[4],28,'#3E565A',{t:1})});
wh(640,300,180,190);fol(690,410,80);
cab(1600,290,160,210,3);
tow(690,650,110,210,5);
desk(1530,790,250,80,SL);R(1560,690,80,98,W);R(1666,690,80,98,W);L(1578,740,1594,756,TE,8);L(1594,756,1624,716,TE,8);X(1706,738,18);
