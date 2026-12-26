S('PAGE',8,'#F1E9F7',CG(3),X[3],'Ca Anna O. đến tay ta sau nhiều lần kể','Mỗi lần kể, câu chuyện được chọn và sắp xếp lại. Sợi chỉ mảnh dần là hình so sánh.','Nguồn: [S1][S2]. Bài không chẩn đoán lại Pappenheim');
const y=[496,576,656,728],c=[X[3],BR,FR,I],z=[W,I,W,W],a=['Bertha Pappenheim','Josef Breuer','Sigmund Freud','Bạn đọc'],b=['Người bệnh trong ca\nmang tên Anna O.','Bác sĩ trực tiếp,\n1880–1882','Không điều trị ca này,\nkể lại trong bài giảng','Chỉ gặp câu chuyện\nđã qua nhiều người kể'];
y.forEach((v,i)=>{const x=96+i*432;R(x,v,432,900-v,c[i],{r:0});T(x+24,v+14,390,54,a[i],34,z[i],{b:1});T(x+24,v+66,396,76,b[i],28,z[i],{t:1});if(i<3)T(x+24,822,390,64,['TRẢI QUA','ĐIỀU TRỊ','KỂ LẠI'][i],46,z[i],{f:1})});
const p=(i,m)=>M(146+i*432,y[i]-222,190,220,FI[m],{r:8});
chi([336,380,420,320,500,410,578,450],{w:15});chi([768,450,850,400,930,510,1010,540],{w:9});chi([1200,540,1290,500,1370,615,1478,612],{w:4});
p(0,'pappenheim');p(1,'breuer');p(2,'freud');
R(1450,634,180,92,'#5FA39E',{r:40});E(1482,530,116,120,DA);E(1512,578,12,14,I,{s:0});E(1556,578,12,14,I,{s:0});L(1522,618,1558,618,I,5);
// kính lúp đối chiếu
R(1000,222,824,150,KC,{r:16,sh:8});T(1190,230,620,50,'ĐỐI CHIẾU: Library of Congress',32,I,{b:1});T(1190,280,620,84,'Breuer và Freud kể việc điều trị thành công hơn thực tế.',30,I,{t:1});
L(1108,316,1146,354,I,16);E(1036,236,96,96,W,{w:9});L(1050,284,1114,284,TH,9);
T(96,906,1570,40,'Ảnh: Pappenheim in năm 1909, sau điều trị; Breuer 1897; Freud khoảng 1921. Wikimedia Commons, phạm vi công cộng',22,'#4A3A58');
