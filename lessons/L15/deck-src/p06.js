S('PAGE',6,I,'CHƯƠNG 1 · Bối cảnh chung',X1,'Hai người lớn lên ở Vienna, một người ở Thụy Sĩ','Cả ba đều học y, rồi rẽ sang chữa bệnh tâm lý.','Nguồn: [S1][S3]. Vị trí vẽ tượng trưng, không đúng tỷ lệ bản đồ',{k:1});
R(96,226,1728,440,DAT,{s:0,r:40});R(150,330,560,280,'#2C6469',{s:0,r:90});R(960,260,800,370,'#2C6469',{s:0,r:110});
T(200,545,460,50,'THỤY SĨ',30,'#CFE6E3',{b:1,c:1});T(990,575,740,46,'TRUNG ÂU',28,'#CFE6E3',{b:1,c:1});
const d=(x,y,c,t,w,dx=22)=>{E(x-15,y-15,30,30,c,{s:W,w:4});T(x+dx,y-24,w,48,t,30,W,{b:1})};
L(480,400,300,470,J,10,{a:1});d(490,396,J,'Kesswil',180);d(280,474,J,'',10);T(200,492,170,44,'Zurich',30,W,{b:1,c:1});
L(1500,350,1240,480,F,10,{a:1});d(1510,340,F,'Freiberg',180);T(1532,366,230,40,'nay ở CH Séc',28,'#CFE6E3');
E(1160,450,100,100,W,{w:6});T(1010,475,146,50,'Vienna',34,W,{b:1,r:1});d(1300,530,D,'Rudolfsheim, ngoại ô',330);L(1290,527,1266,516,D,8);
const q=[[0,96,'Freud, sinh 1856','Freiberg, lên bốn tới Vienna. Bác sĩ thần kinh'],[2,686,'Adler, sinh 1870','Cha buôn ngũ cốc. Bác sĩ mắt, rồi đa khoa'],[1,1276,'Jung, sinh 1875','Con mục sư. Bác sĩ tâm thần ở Burghölzli']];
q.forEach(([p,x,a,b])=>{R(x,704,548,230,CO[p]);mat(p,x+92,819,150);T(x+180,722,350,56,a,34,TC[p],{b:1});T(x+180,782,350,140,b,30,TC[p],{t:1})});
