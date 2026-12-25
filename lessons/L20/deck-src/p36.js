S('PAGE',36,DK,CH[3],CO[3],'AMD MI300: đổi vài mảnh, ra hai con chip AI','Bản A trộn CPU với đồ họa. Bản X dồn hết cho đồ họa và bộ nhớ.','Nguồn: [S9], bảng thông số trên Wikipedia. Vị trí các mảnh: minh họa',{k:1});
[[96,'MI300A','cccgggggg','6 mảnh đồ họa XCD + 3 mảnh CPU','128 GB',128,'khoảng 146 tỷ transistor'],[992,'MI300X','gggggggg','8 mảnh đồ họa XCD','192 GB',192,'khoảng 153 tỷ transistor']].forEach(q=>{const x=q[0],n=q[2].length;T(x,212,380,70,q[1],56,W,{f:1});T(x+330,220,502,60,q[6],32,W,{r:1});
R(x,296,832,370,Y,{s:W,r:16});[...q[2]].forEach((k,i)=>{const c=n==9?3:4,w=n==9?252:186;bl(k,x+26+(i%c)*(w+12),n==9?314+(i/3|0)*114:322+(i/4|0)*166,w,n==9?104:150,'',0,{sh:0,i:n==9?72:90})});
T(x,672,832,56,q[3],34,W,{b:1});
R(x,740,q[5]*4.33,84,F('m'),{s:W,r:8});T(x+20,740,530,84,'Dung lượng HBM3: '+q[4],36,W,{b:1})});
T(96,840,832,96,'MI300A ra mắt 6/12/2023.\nNền vàng: interposer, ghép bằng CoWoS và InFO.',30,W);
T(992,840,660,96,'Bộ nhớ X: 5300 GB/s,\nđường rộng 8192 bit.',30,W);
