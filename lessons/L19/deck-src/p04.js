S('PAGE',4,I,'CHƯƠNG 1 · LÀM QUEN',Y,'Hai họ lớn: một họ mở bằng dòng, một họ bằng áp','BJT: transistor lưỡng cực. FET: transistor hiệu ứng trường. VGS: điện áp giữa Gate và Source.','Nguồn: [S1][S2][S3][S4]. MOSFET ở đây là loại tăng cường, mặc định tắt',{k:1,cx:I});
const g='#B9D3D1',l=(...p)=>PL(p,g,10);
l(808,300,808,334);l(364,370,364,334,1252,334,1252,370);l(364,460,364,614);l(1252,460,1252,494);l(948,520,948,494,1556,494,1556,520);
[[226,502,614],[810,1086,628],[1418,1694,628]].forEach(([a,b,y])=>l(a,650,a,y,b,y,b,650));l(948,600,948,628);l(1556,600,1556,628);
B(638,222,340,80,Y,'Transistor',42);
B(96,366,536,108,Q,'BJT: mở bằng DÒNG Base',36,W,{s:W});B(680,366,1144,108,F,'FET: mở bằng ĐIỆN ÁP Gate',36,W,{s:W});
B(680,516,536,88,W,'MOSFET: cổng cách điện bằng oxit',29);B(1288,516,536,88,W,'JFET: thường dẫn khi VGS = 0',29);
[['bn','NPN',96],['bp','PNP',372],['mn','Kênh N',680],['mp','Kênh P',956],['jn','Kênh N',1288],['jp','Kênh P',1564]].forEach(([k,t,x],i)=>{R(x,650,260,290,W,{s:i<2?Q:F,w:8});SY(k,x+138,764,72);T(x,872,260,56,t,34,I,{b:1,c:1})});
