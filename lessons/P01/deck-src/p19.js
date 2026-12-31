Q(19,4,0,'Mạch đèn báo: ba điểm phải đo','Que đen giữ ở cực âm, làm mốc 0 V. Đây là các con số khi mạch tốt.','[S8]');
R(96,222,1728,560,W,{sh:8});DN(400,410,980,260,1.35,1);
[['A','9 V',400,DO],['B','9 V',723,DO],['C','khoảng 2 V',1380,VO]].forEach(([a,v,x,c])=>{SO(x-(v.length>5?142:62),322,a,c);VT(x+(v.length>5?30:32),322,v,40,c)});
D(450,430,230,56,'dây đỏ',40,DO);D(1100,540,200,56,'đèn báo',40);
Z(1550,366,262,150,'C đứng giữa\nđiện trở\nvà đèn',38,VO);Z(1550,520,262,240,'Đèn chỉ sáng\nkhi lắp\nđúng chiều',38);
R(96,812,1558,120,KL,{sh:8});D(110,816,1530,112,'A ngay cực dương. B cuối dây đỏ: vẫn 9 V, vì dây gần như không cản.',42);
