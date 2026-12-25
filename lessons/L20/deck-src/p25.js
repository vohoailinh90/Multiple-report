S('PAGE',25,BG[3],CH[3],CO[3],'Tách thành mảnh thì được gì? Sáu cái lợi','Sáu tiệm bên con đường chung, mỗi tiệm một cái lợi.','Nguồn: [S12][S11][S2][S5][S7][S14]. Ý 5: lời Apple, chưa kiểm chứng');
sl(96,560,1728,50);
[['Vượt trần kích thước','cộng nhiều die, vượt khoảng 858 mm²'],['Ít hỏng hơn','die nhỏ, thử trước khi ráp'],['Mỗi mảnh một công nghệ','Meteor Lake dùng bốn loại'],['Dùng lại thiết kế','một mảnh, nhiều sản phẩm'],['Nối gần','nhanh hơn, ít điện hơn qua bo mạch'],['Phần mềm giữ nguyên','máy thấy 96 MB nhớ đệm như một khối']].forEach((q,i)=>{const x=96+(i%3)*588,y=i<3?222:638,c=x+276;R(x,y,552,304,W,{sh:8});L(c,i<3?532:616,c,i<3?556:634,I,12);nu(x+16,y+16,i+1,CO[3]);T(x+84,y+14,460,60,q[0],35,I,{b:1});T(x+20,y+234,512,60,q[1],29,I,{c:1});
const m=(k,a,b,w,h)=>bl(k,x+a,y+b,w,h,'',0,{sh:0});
if(i==0){R(x+142,y+82,136,146,W,{d:1,r:4});m('g',150,90,120,130);m('g',290,90,120,130)}
if(i==1){m('c',190,100,110,110);ok(x+320,y+120,70,CO[3],14)}
if(i==2)['c','g','v','y'].forEach((k,j)=>{m(k,66+j*108,110,96,96)});
if(i==3){m('c',70,110,90,90);L(x+176,y+155,x+226,y+155,I,8,{a:1});[0,1,2].forEach(j=>R(x+256+j*80,y+120,70,70,F('c'),{r:10}))}
if(i==4){m('c',130,96,110,120);R(x+240,y+130,70,50,Y,{r:0});m('m',310,96,110,120)}
if(i==5){m('m',90,96,80,60);m('c',90,160,80,60);L(x+186,y+158,x+246,y+158,I,8,{a:1});R(x+276,y+90,190,120,CO[3]);T(x+276,y+90,190,120,'1 khối',34,W,{b:1,c:1});R(x+346,y+212,50,14,I,{s:0,r:0})}});
