Q(15,2,T2,'Ba lớp chặn, và vẫn có khe hở','Phê duyệt là thứ bạn cấu hình. Nó giảm rủi ro chứ không phải bảo đảm.','Nguồn: [S1][S3][S16][S18]');
B(96,390,220,160,W,'Bot muốn hành động',32);
[['Luật Ask first','Luôn dừng\nhành động khớp\nluật của bạn',C2],['Auto Review','Một mô hình AI khác kiểm tra: cho chạy, đòi duyệt hoặc chặn','#FFB37A'],['Bạn quyết','Allow once: lần này\nDeny: từ chối\nAlways allow:\nluôn cho','#FFE3CB']].forEach(([a,b,c],i)=>{const x=390+i*410;ar(i?x-68:320,470,x-14,470);
R(x,230,340,470,c,{sh:8,r:16});T(x+20,246,300,70,a,37,I,{b:1,c:1});R(x+20,326,300,230,W,{s:0,r:12});T(x+34,334,272,214,b,31,I,{c:1});
i==0?so(x+115,570,110):i==1?[0,1,2].forEach(j=>E(x+62+j*76,592,64,64,[C4,Y,C3][j],{s:W})):pe(x+115,570,112)});
ar(1554,470,1636,470);PL([970,228,970,214,1737,214,1737,380],C4,7,{a:1});T(1556,226,176,90,'cho chạy\nluôn',29,C4,{b:1,c:1});R(1650,390,174,160,C4);T(1650,390,174,160,'Chạy, nếu\nđược phép',29,W,{b:1,c:1});
PL([206,556,206,760,1737,760,1737,558],C3,9,{a:1,z:28});
R(300,784,1330,146,W,{s:C3,w:7,r:24});so(326,806,102,'!',56);T(456,790,1150,134,'Khe hở: Auto Review không xem mọi tác dụng phụ, như ghi bộ nhớ và phần lớn thay đổi cài đặt. Nội dung độc hại vẫn là rủi ro',32,I,{b:1});
