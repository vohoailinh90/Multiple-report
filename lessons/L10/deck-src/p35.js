S('PAGE',35,b3,CH[2],c3,'Serotonin và noradrenaline: vặn nhiều núm cùng lúc','Hồ sơ. Cả hai là chất dẫn truyền. Noradrenaline còn gọi là norepinephrine.','Nguồn: [S1] [S4]; thuyết thiếu serotonin [S16] [S17]. Vị trí núm: minh hoạ');
env(96,240,330,SE,'Serotonin',44,I,{sh:8});env(96,474,330,NO,'Noradrenaline',38,W,{sh:8});
L(434,340,512,340,I,9,{a:1});L(434,576,512,576,I,9,{a:1});
R(540,230,1284,450,W,{sh:8});T(564,244,1236,56,'Hai chất điều hoà những chức năng hay bị xáo trộn trong rối loạn khí sắc (tâm trạng)',28,c3,{b:1,c:1});
['ăn uống','ham muốn\ntình dục','giấc ngủ','mức tỉnh','tâm trạng'].forEach((t,i)=>{const x=660+i*250,h=[90,150,60,190,120][i];R(x-9,310,18,250,GR,{r:9,w:4});R(x-46,310+h,92,44,W,{r:10});T(x-115,576,230,90,t,30,I,{b:1,c:1})});
R(96,716,840,216,W,{sh:8});T(120,726,792,46,'Nhóm thuốc tác động lên chúng (cơ chế: bài L03)',29,c3,{b:1});
T(120,774,792,150,'SSRI: ức chế tái hấp thu serotonin chọn lọc\nThuốc ba vòng\nMAOI: ức chế enzyme monoamine oxidase',29);
R(960,716,864,120,I,{s:0});T(984,716,816,120,'Thuốc tác động lên một chất không chứng minh bệnh do thiếu chất đó.',33,W,{b:1});
tag(960,856,690,'T','Thuyết "thiếu serotonin": đang tranh luận',28,70);
