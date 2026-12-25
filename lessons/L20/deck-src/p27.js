S('PAGE',27,BG[3],CH[3],CO[3],'Xếp thêm viên gạch là ra sản phẩm mới','Mỗi khối là một chiplet 8 lõi. Xếp cao để dễ đếm; trong gói, các mảnh nằm cạnh nhau.','Nguồn: [S3][S4]. Số viên của 3950X do người viết tính: 16 chia 8');
[[1,'1 chiplet','lõi Zen 2','8 lõi'],[2,'Ryzen 9 3950X','máy để bàn','16 lõi'],[8,'EPYC Rome','máy chủ, tối đa','64 lõi'],[12,'EPYC Genoa','máy chủ, Zen 4, tối đa','96 lõi']].forEach((q,i)=>{const x=150+i*440,n=q[0];for(let j=0;j<n;j++){R(x,776-j*43,240,43,i==3?'#3DB8C6':F('c'),{r:4,w:4});for(let e=0;e<2;e++)R(x+36+e*92,789-j*43,76,16,W,{s:0,r:2})}
T(x-30,776-n*43+(-26),300,64,q[3],50,CO[3],{f:1,c:1});T(x-60,850,360,46,q[1],34,I,{b:1,c:1});T(x-60,894,360,44,q[2],29,I,{c:1});if(i<3)L(x+262,800,x+400,800,I,9,{a:1,z:28})});
R(96,822,1728,16,Y,{r:4,w:4});
R(96,226,800,150,W,{sh:8});T(120,232,760,138,'Điều cần rút ra: cách xây từ các mảnh. Đừng so lõi với lõi, vì Zen 4 mới hơn Zen 2.',32);
