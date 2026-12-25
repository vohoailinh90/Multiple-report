S('PAGE',34,D,CH[2],c3,'Dùng lặp lại: "muốn" có thể phình to, "thích" nhờn đi','Một khả năng trong nghiện, theo Berridge và Kringelbach.','Nguồn: [S3] [S13]. Đường cong: minh hoạ, không theo tỷ lệ',{k:1});
R(96,226,1130,700,W);L(170,840,1160,840,I,7,{a:1});L(170,840,170,270,I,7,{a:1});T(400,850,760,56,'dùng chất lặp lại nhiều lần',30,I,{b:1,r:1});
const u=[],d=[];for(let i=0;i<=16;i++){const x=190+i*50,t=i/16;u.push(x,560-230*Math.pow(t,1.4));d.push(x,560+220*(1-Math.pow(1-t,2)))}
for(let i=2;i<16;i+=2)L(u[i*2],u[i*2+1],d[i*2],d[i*2+1],GR,4,{d:1});
PL(u,c3,20);PL(d,'#C269DC',20);E(172,542,36,36,I,{s:0});
T(560,280,360,80,'"MUỐN"',56,c3,{f:1,r:1});T(220,740,300,80,'"THÍCH"',56,'#8A2FA8',{f:1});
face(1040,250,110,SE,-1);
env(1290,236,250,c3,'Dopamine',38,W,{s:W});T(1290,404,534,120,'Hệ này nhạy hơn, ở người dễ bị tổn thương',34,W,{b:1});
env(1290,560,250,OP,'Opioid',38,I,{s:W});T(1290,728,534,120,'Cơ chế khoái cảm nhờn đi',34,W,{b:1,t:1});
T(1290,800,534,130,'Khớp với việc người nghiện thường vẫn thèm dù biết hết khoái cảm.',34,Y,{b:1});
