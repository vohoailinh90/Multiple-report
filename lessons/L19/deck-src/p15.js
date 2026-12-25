S('PAGE',15,'#E9EDF0','CHƯƠNG 4 · SO SÁNH',Z,'Bốn ký hiệu, một quy tắc: N đẩy lên, P kéo xuống','Đọc theo cột: loại N bật khi chân điều khiển lên cao, loại P bật khi chân điều khiển xuống thấp.','Nguồn: [S3][S5]. Chiều dòng là chiều quy ước, từ cực dương sang cực âm');
[[236,'N: đẩy LÊN để bật',1],[1038,'P: kéo XUỐNG để bật',0]].forEach(([x,t,u])=>{B(x,222,786,76,O,t,38,I,{r:38});const c=x+80;u?L(c,288,c,232,I,10,{a:1,z:28}):L(c,232,c,288,I,10,{a:1,z:28})});
B(96,318,120,298,Q,'BJT',40,W,{r:16});B(96,636,120,298,F,'MOS\nFET',36,W,{r:16});
[['bn','NPN','Mũi tên: ra khỏi Emitter','Collector → Emitter','Base cao hơn E ~0,6 V',236,318],['bp','PNP','Mũi tên: vào trong','Emitter → Collector','Base thấp hơn E ~0,6 V',1038,318],['mn','Kênh N','Mũi tên: vào kênh','Drain → Source','VGS > Vth, dương',236,636],['mp','Kênh P','Mũi tên: ra khỏi kênh','Source → Drain','VGS < −|Vth|, âm',1038,636]].forEach(([k,n,a,d,b,x,y])=>{R(x,y,786,298,W,{sh:6});SY(k,x+170,y+149,96,20);
T(x+320,y+14,440,60,n,46,k[0]=='b'?Q:F,{f:1});T(x+320,y+78,450,46,a,30);
R(x+318,y+134,446,62,D,{r:12});T(x+330,y+138,422,54,'Dòng: '+d,30,W,{b:1,c:1});
T(x+320,y+212,456,64,'Bật: '+b,29,I,{b:1})});
