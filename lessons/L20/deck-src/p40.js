S('PAGE',40,DK,CH[4],CO[4],'Nhiệt: tầng dưới bị tầng trên đè kín','Nhiều die sát nhau, mật độ công suất rất cao: phải làm mát tiên tiến.','Nguồn: [S2][S14]. Hình minh họa; bài không có số đo nhiệt độ thực tế',{k:1});
const o=(x,t)=>{T(x,214,800,60,t,38,W,{b:1,c:1});R(x,286,800,64,GR,{s:W,r:6});T(x,286,800,64,'tản nhiệt',30,I,{b:1,c:1});R(x,650,800,130,F('c'),{s:W,r:6});T(x,650,800,130,'die dưới: đang nóng',38,W,{b:1,c:1})};
o(96,'Vấn đề: nhiệt bị chặn');R(96,450,800,130,F('m'),{s:W,r:6});T(96,450,800,130,'die trên che kín',38,W,{b:1,c:1});[190,360,630,800].forEach(x=>{L(x,646,x,610,'#FF9C5B',14,{a:1,z:34})});
o(1024,'Cách của AMD (5800X3D)');R(1264,450,320,160,F('m'),{s:W,r:6});T(1264,450,320,160,'mảnh nhớ',38,W,{b:1,c:1});[1024,1604].forEach(x=>{R(x,450,220,160,'#9BAAA8',{s:W,r:6});T(x+66,450,150,160,'silicon\ncấu trúc',29,I,{b:1,c:1});L(x+36,646,x+36,376,'#FF9C5B',14,{a:1,z:34})});
T(1264,366,320,70,'nhiệt đi vòng hai bên',28,W,{c:1});T(96,360,800,84,'đường thoát dài hơn',30,W,{c:1});
R(96,816,1728,122,W,{r:18});T(126,820,1668,114,'Đừng hiểu nhầm: không phải chiplet nào cũng nóng hơn chip nguyên khối. Bài không có nguồn so nhiệt độ giữa các cách ghép.',33,I,{b:1});
