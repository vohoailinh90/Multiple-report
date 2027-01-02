Q(7,1,0,'Bánh xe nặng cỡ nào? Đo bằng henry','Càng nặng, dòng điện càng khó đổi.','[S1]');
PN(96,222,1060,560);PN(1188,222,636,560);
[[340,70,'nhẹ: dòng dễ đổi',180],[880,140,'nặng: dòng khó đổi',160]].forEach(([x,r,t,w])=>{ON([x-w,470,x+w,470],r*1.1);WH(x,470,r,15);D(x-250,650,500,80,t,46,DN)});
[['1 H','henry: lớn lắm',190,96],['1 mH','một phần nghìn henry',130,52],['1 µH','micrôhenry:\nmột phần triệu henry',90,40]].forEach(([a,b,w,z],i)=>{const y=[250,460,630][i],h=[180,130,110][i];R(1220,y,w+40,h,DG,{sh:6});D(1220,y,w+40,h,a,z,W);Z(1230+w+50,y,590-w-70,h,b,36)});
BR('Trên bo mạch hay gặp cỡ µH. Cuộn của máy tưới: 100 µH.',50);
