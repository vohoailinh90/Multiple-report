S('PAGE',24,DK,CH[2],CO[2],'Có ổ cắm chung, nhưng các chip trong bài vẫn dùng đồ nhà mình','Chuẩn chung chỉ phát huy khi nhiều hãng chịu ráp mảnh của nhau (người viết suy luận).','Nguồn: [S2][S3][S5][S7][S1]',{k:1});
T(96,216,1080,50,'Đã thấy: mỗi hãng một khu, có hàng rào',36,W,{b:1});
[['AMD','Ryzen, EPYC','cvc'],['Intel','Meteor Lake','cgv'],['Apple','M1 Ultra','cc']].forEach((q,i)=>{const y=282+i*220;R(96,y,1080,200,'#24484D',{s:W,r:20,w:8});T(126,y+20,320,80,q[0],52,W,{f:1});T(126,y+104,340,60,q[1],32,W);[...q[2]].forEach((k,j)=>nh(k,520+j*210,y+48,150,110,'',0,{sh:0,s:W}));R(490,y+158,640,24,Y,{s:0,r:4})});
L(1196,590,1266,590,W,10,{a:1,z:32});
R(1300,282,524,420,'#24484D',{s:Y,d:1,r:20});T(1316,292,492,110,'Khu phố nhiều hãng?',42,Y,{b:1,c:1});
['A','B','C'].forEach((t,i)=>{R(1336+i*156,430,130,150,'#24484D',{s:Y,d:1,r:8});T(1336+i*156,430,130,150,'hãng\n'+t,30,W,{b:1,c:1})});R(1326,600,472,24,Y,{s:0,r:4});T(1316,632,492,56,'chung một chuẩn',30,W,{c:1});
T(1300,722,524,200,'Nối tin cậy giữa các hãng vẫn chưa giải xong. Bài không có nguồn về tỷ lệ sản phẩm dùng UCIe.',31,W);
