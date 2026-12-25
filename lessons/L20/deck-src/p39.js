S('PAGE',39,BG[4],CH[4],CO[4],'Con đường chiplet có bốn chướng ngại','Đi được, nhưng phải trả giá ở từng chỗ.','Nguồn: [S2][S1][S6]. Trạm phí: suy luận của người viết, không có số đo');
R(96,560,1728,110,Y,{sh:8,r:10});L(120,615,1800,615,I,6,{d:1});
bl('c',110,550,120,86,'',0,{sh:0});E(120,620,36,36,I);E(184,620,36,36,I);
const x=[290,680,1070,1460];
R(330,430,240,130,F('c'),{r:6});R(330,360,240,70,F('m'),{r:6});[360,430,500].forEach(a=>PL([a,340,a+20,310,a,280,a+20,244],CO[4],10,{a:1}));
R(720,430,120,120,F('g'),{r:6});R(840,456,34,66,GR,{r:0});R(920,430,120,120,F('v'),{r:6});E(906,466,40,46,W);no(850,360,60,I,11);
for(let i=0;i<4;i++)R(1100+i*22,512-i*64,300-i*44,50,[GR,Y,W,GR][i],{r:4});[1130,1170,1210,1250,1290,1330,1370].forEach(a=>E(a-8,556,16,16,I,{s:0}));
R(1500,330,30,230,I,{s:0,r:0});R(1530,356,260,30,W,{r:0,a:-14});R(1470,430,90,130,CO[4],{r:6});T(1560,430,240,110,'thu thêm\ndiện tích, điện',28,I,{b:1,c:1});
[['Nhiệt','nhiều die sát nhau, mật độ công suất rất cao'],['Khác hãng','nối tin cậy giữa các hãng: chưa giải xong, UCIe mới tới bản 3.0'],['Đóng gói rối','nhiều biến thể, chân nối cách nhau chỉ 25-130 µm hoặc nhỏ hơn'],['Trạm phí','phần nối tốn thêm diện tích và điện']].forEach((q,i)=>{nu(x[i],704,i+1,CO[4]);T(x[i]+68,700,300,64,q[0],40,I,{f:1});T(x[i],774,364,160,q[1],31,I,{t:1})});
