S('PAGE',31,BG[3],CH[3],CO[3],'AMD: thêm mảnh lõi, từ máy bàn lên máy chủ','Ryzen 3000 ra mắt 7/7/2019, EPYC Rome 7/8/2019.','Nguồn: [S3][S4][S13][S2]. S13 chỉ đọc tóm tắt. Vị trí mảnh: minh họa');
R(96,226,560,470,'#3F7F63',{sh:8,r:20});T(116,236,520,56,'Ryzen 3000 (bản một mảnh lõi)',31,W,{b:1});
bl('v',150,380,220,220,'IOD\n12 nm',34,{sh:0});bl('c',420,404,172,172,'CCD\n7 nm',29,{sh:0});
R(760,226,1064,470,'#3F7F63',{sh:8,r:20});T(780,236,700,56,'EPYC Rome: tối đa 8 mảnh lõi',36,W,{b:1});
for(let i=0;i<8;i++)bl('c',790+(i%4)*260-(i%4>1?0:0),302+(i/4|0)*250,220,130,'',0,{sh:0,i:70});
R(1010,446,564,92,F('v'),{r:8});T(1010,446,564,92,'IOD 14 nm',34,I,{b:1,c:1});
R(96,730,560,208,W,{sh:8});T(120,738,512,192,'Một CCD: 8 lõi, 74-80 mm²,\nkhoảng 3,8 tỷ transistor.\nIOD của Ryzen: khoảng 125 mm².',32);
R(760,730,340,208,CO[3],{sh:8});T(770,736,320,120,'64 lõi',70,W,{f:1,c:1});T(770,850,320,70,'Genoa: 96 lõi',32,W,{b:1,c:1});
R(1140,730,684,208,W,{sh:8});T(1166,738,632,192,'Vì sao AMD chia mảnh? Công nghệ\ntiến chậm lại, chi phí tăng\n(bài ISCA 2021 của AMD).',32);
