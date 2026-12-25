S('PAGE',20,D,CH[1],c2,'Oxytocin và vasopressin: hai lá thư sinh đôi','Hồ sơ. Hormone peptide có cấu trúc gần nhau; cũng là hormone thần kinh tạo trong não.','Nguồn: [S1] [S2]; đau chia ly, giận [S3]; dopamine [S11]; lòng tin [S8] [S9]',{k:1});
T(480,220,560,50,'Trong cơ thể',34,Y,{b:1,c:1});T(1080,220,744,50,'Trong cảm xúc',34,Y,{b:1,c:1});
const q=[['Oxytocin',OX,'Tiết sữa,\nco tử cung khi sinh','Gắn đôi, chăm con,\nlàm dịu nỗi đau chia ly'],['Vasopressin',VA,'Thận tái hấp thu nước nhiều hơn','Gắn đôi. Có thể liên quan đến giận']];
q.forEach(([a,f,b,c],i)=>{const y=280+i*220;L(400,y+100,1100,y+100,f,14);env(96,y,320,f,a,40,I,{s:W});ev(500,y+50,'S',100);B(620,y+20,420,160,W,b,32,I);B(1080,y+20,744,160,f,c,36,I,{s:W})});
L(256,480,256,498,W,8);
R(96,728,1100,208,W);T(120,736,1050,46,'Con dấu cho gắn bó và lòng tin',30,c2,{b:1});
[['D','Động vật: có can thiệp',120,350],['N','Người: chủ yếu tương quan',480,330],['T','Lòng tin: đang tranh luận',840,346]].forEach(([k,t,x,w])=>{ev(x,800,k,100);T(x+112,796,w-120,110,t,28,I,{b:1})});
T(1230,728,594,208,'Không phải "hormone tình yêu" duy nhất: chăm con cần cả prolactin, estradiol; gắn đôi cần cả dopamine.',32,W,{b:1});
