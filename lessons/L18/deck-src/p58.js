P2(58,6,'Sáu từ của hệ thống, gặp theo đường đi của giọt','Tiếng Nhật là bảng tra của người viết, chưa được người bản ngữ kiểm tra.','Nguồn: bảng thuật ngữ của bài; [S17]',1);
L(200,300,200,900,ST,30);
[['dung dịch urea','urea water solution (UWS), DEF','尿素水'],['hiệu ứng Leidenfrost','Leidenfrost effect','ライデンフロスト効果'],['cặn','deposit','堆積物'],['axit isocyanic','isocyanic acid (HNCO)','イソシアン酸'],['amoniac','ammonia (NH3)','アンモニア'],['khử xúc tác chọn lọc','selective catalytic reduction (SCR)','選択的触媒還元']].forEach((q,i)=>{const y=228+i*120,m=y+53;R(310,y,1514,106,i%2?'#12363C':'#1D454B',{s:0,r:16});E(150,m-50,100,100,DK,{s:W});
if(i==0)drop(200,m-5,70,WA,1,W);if(i==1){drop(200,m-14,50,WA,0,W);L(172,m+30,228,m+30,'#F06A3A',8)}if(i==2)mol('C',200,m,66,1,W);if(i==3)mol('N',200,m,78,'HNCO',W);if(i==4)mol('N',200,m,78,'NH3',W);if(i==5)T(150,m-50,100,100,'SCR',30,'#FFC83D',{f:1,c:1});
T(340,y,440,106,q[0],36,W,{f:1});T(800,y,600,106,q[1],32,W);T(1420,y,390,106,q[2],32,'#FFE57A',{b:1})});
