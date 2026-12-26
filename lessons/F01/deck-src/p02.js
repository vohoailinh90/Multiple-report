S('PAGE',2,KEM,'MỤC LỤC',I,'Mục lục','Năm ống chỉ, một sợi: kéo từ trái sang phải.','');
const y=[270,390,250,390,270],n=['Người bệnh\nvà bác sĩ','Ba người,\nmột phương pháp','Nút thắt\nvà ca Anna O.','Đời thường\nvà khoa học','Nhìn lại'],d=['Nỗi đau thật chưa ai giải thích được; đời Freud 1856–1939','Charcot, Breuer, Freud; từ thôi miên tới liên tưởng tự do','Mô hình năm bước; một ca qua bốn lần kể','Ba tình huống giả định; bốn cây thước\ncho bằng chứng','Hiểu lầm, điều cần nhớ, tự kiểm tra, lưu ý'];
chi([0,560,110,500,269,410,440,470,615,530,790,500,960,390,1130,490,1306,530,1480,480,1651,400,1800,330,1920,226],{m:4,w:13});
y.forEach((v,i)=>{const x=269+i*345.5;ong(x,v,210,280,X[i+1]);L(x-68,v+78,x+68,v+78,W,3);L(x-68,v+202,x+68,v+202,W,3);T(x-60,v+85,120,110,''+(i+1),84,W,{f:1,c:1});
T(x-168,702,336,92,n[i],34,X[i+1],{b:1,c:1,t:1});T(x-158,i>3?756:802,316,146,d[i],28,I,{t:1,c:1})});
