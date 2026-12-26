Z(30,3,1,'Sợ lùi lại, giận tiến tới','Hai cảm xúc khó chịu, hai hướng ngược nhau.','[S2]. Giận không phải mặt trái của sợ: hai mạch gần nhau nhưng tách riêng');
B(850,240,220,390,X,'điều đe dọa hoặc cản trở',36);
DN(560,250,560,630,340,SO,.6);DN(1360,250,1360,630,340,GI,.6);NG(560,400,230);NG(1360,400,230);
Y(430,510,130,510,SO,44,{z:110});Y(1285,510,1078,510,GI,44,{z:100});
for(const s of [-1,1])L(1360+s*36,432,1360+s*10,446,I,8);E(546,450,28,28,I,{s:0});
TB(96,390,320,64,'NÉ TRÁNH',42,SO);TB(1076,390,214,64,'TIẾN TỚI',38,GI);TB(96,566,320,60,'Sợ',46);TB(1500,566,324,60,'Giận',46);
[[96,SO,'nhân trung tâm của hạnh nhân','thuốc benzodiazepine'],[972,GI,'hạnh nhân giữa → vùng dưới đồi','opioid, liều cao thuốc chống loạn thần']].forEach(([x,c,a,b])=>{R(x,660,852,276,c);T(x+30,674,800,120,'Đường: '+a+' → chất xám quanh cống não',36,I,{b:1});L(x+30,800,x+822,800,I,4);T(x+30,810,800,110,'Bị ức chế bởi: '+b,36,I)});
