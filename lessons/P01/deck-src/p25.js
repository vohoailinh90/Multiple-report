Q(25,5,0,'Vẽ trước, đoán trước, rồi mới đo','','');
LO(230,290,1420,560,1.6,BG[5]);
[[400,196,560,188,'Điện đi một vòng','đứt: hở mạch, đèn tắt\nnối tắt: ngắn mạch, nguy hiểm',X[1],W],[1010,196,560,188,'Điện áp','độ chênh giữa hai điểm\nGND là mốc 0 V',VO,W],[1384,470,440,200,'Chỗ đứt','ngay sau điểm cuối\ncùng còn 9 V',DO,W],[1010,744,560,188,'Dòng điện, điện trở','dòng điện: lượng chảy\nđiện trở: mức cản',BL,W],[400,744,560,188,'Phép chia','dòng điện =\nđiện áp : điện trở',OM,I]].forEach(([x,y,w,h,a,b,f,k])=>{R(x,y,w,h,W,{sh:8});R(x,y,w,72,f);D(x,y,w,72,a,42,k);D(x+6,y+76,w-12,h-80,b,36)});
AR(230,440,230,380,BL,14);AR(1650,398,1650,456,BL,14);
['VẼ','ĐOÁN','ĐO'].forEach((t,i)=>{B(420+i*310,480,260,130,F3[i],t,64,I,{sh:8});if(i<2)AR(692+i*310,545,724+i*310,545,I,8)});
D(400,630,940,70,'Chỉ cần nhớ một câu này.',44,X[5]);
