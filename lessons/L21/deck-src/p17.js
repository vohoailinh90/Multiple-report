S('PAGE',17,I,H2,BL,'SLC sống lâu gấp nhiều lần TLC','Chu kỳ ghi xóa (P/E cycles): số lần một ô chịu được ghi rồi xóa. Vẽ đúng tỷ lệ, riêng thanh QLC chỉ gợi ý.','Nguồn: chu kỳ [S7]; bit và xu hướng [S5]; xếp hạng nhanh, rẻ: người viết suy luận',{k:1});
[['SLC','1 bit','nhanh, bền, đắt nhất'],['MLC','2 bit','ở giữa'],['TLC','3 bit','cân bằng, phổ biến\ncho ổ phổ thông'],['QLC','4 bit','rẻ, chậm, ít bền nhất trong bốn loại đầu'],['PLC','5 bit','32 mức điện tích, bài không có số chu kỳ']].forEach((q,i)=>{const y=236+i*140;R(96,y,1728,124,i%2?'#17393F':'#1E464D',{s:0,r:14});B(112,y+16,150,92,BL,q[0],38,W);T(284,y,130,124,q[1],32,W,{b:1});T(1500-60,y,370,124,q[2],28,'#D9E8E6')});
R(420,262,480,72,Y,{r:6});R(900,262,480,72,Y,{r:6,d:1});T(440,262,920,72,'khoảng 50.000–100.000',36,I,{b:1});
R(420,402,96,72,Y,{r:6});T(540,402,600,72,'khoảng 10.000',36,W,{b:1});
R(420,542,29,72,Y,{r:4});T(540,542,600,72,'khoảng 3.000',36,W,{b:1});
R(420,682,12,72,PK,{r:3,w:3});T(540,672,860,92,'khoảng một nghìn hoặc thấp hơn;\ncác nguồn lệch nhau',30,PK,{b:1});
T(420,822,100,72,'?',56,PK,{f:1});T(540,822,600,72,'chưa có số',36,PK,{b:1});
