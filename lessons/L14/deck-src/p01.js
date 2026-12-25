P='PAGE';update(P,{background:D});
T(96,56,900,44,'Bài L14 · Não bộ',30,Y,{b:1});
T(96,112,1060,400,'Não thay đổi\ntheo tuổi và\nkinh nghiệm',104,W,{f:1,t:1});
T(96,540,960,110,'Nếu não đổi suốt đời, câu “não chưa chín đến 25 tuổi” có đúng không?',38,'#CFE3DF',{t:1});
R(0,742,1920,338,'#17503A',{s:0,r:0});
tree(1450,748,660,'#4FB477');
[[1290,250,GR],[1440,170,OR],[1590,260,BL],[1470,370,PU]].forEach(([x,y,c],i)=>{E(x-34,y-34,68,68,c,{s:W,w:5});T(x-34,y-34,68,68,''+(i+1),34,W,{b:1,c:1})});
[['DỰNG',GR],['CỬA SỔ',OR],['MÔI TRƯỜNG',BL],['HIỂU LẦM',PU]].forEach(([t,c],i)=>{const x=96+i*440;R(x,790,408,130,c,{sh:8,s:W});E(x+24,819,72,72,W,{s:0});T(x+24,819,72,72,''+(i+1),38,c,{b:1,c:1});T(x+112,800,284,110,t,36,W,{b:1})});
T(96,962,1540,70,'Cái cây là hình so sánh của bài, không phải hình giải phẫu.\nSố liệu là của nhóm người, không tiên đoán một người.',26,W);
