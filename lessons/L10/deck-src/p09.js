S('PAGE',9,b1,CH[0],c1,'Bảng ghép 1: muốn, thích, sợ','Không cần nhớ hết tên. Hồ sơ từng chất: bài L03; tên vùng não: bài L07.','Nguồn: [S3], "muốn khác thích" và "thích" [S13]');
[['Cảm xúc',96],['Mạch chính',390],['Chất dẫn truyền',800],['Hormone',1110],['Con dấu bằng chứng',1380]].forEach(([t,x])=>T(x,216,440,44,t,28,c1,{b:1}));
const k=[['Muốn',c3,W,0,'vùng dưới đồi bên, hạnh nhân, nhân accumbens, vỏ não trán','Dopamine',c3,W,'chưa rõ',[['D','Chủ yếu động vật (kích thích điện)'],['N','"Muốn" khác "thích": có bằng chứng ở người']]],
['Thích',OP,I,1,'vùng nhỏ trong nhân accumbens, nửa sau pallidum bụng, vỏ ổ mắt trán','Opioid,\nendocan-\nnabinoid',OP,I,'chưa rõ',[['D','Chủ yếu động vật']]],
['Sợ',Y,I,-1,'hạnh nhân trung tâm đến chất xám quanh cống não','Glutamate,\nneuropeptide',Y,I,'CRF, ACTH: hai mắt xích đầu của trục căng thẳng',[['S','Hạnh nhân: giáo khoa'],['D','Mạch đến chất xám: chủ yếu động vật']]]];
k.forEach(([a,f,c,m,b,q,qf,qc,h,e],i)=>{const y=268+i*226;R(96,y,1728,206,W,{sh:8});R(96,y,264,206,f);face(178,y+16,100,W,m);T(96,y+124,264,70,a,40,c,{b:1,c:1});
T(390,y+10,380,186,b,28);env(796,y+14,276,qf,q,q.length>20?24:30,qc);T(1110,y+10,244,186,h,28);
e.forEach(([z,t],j)=>{const s=y+(e.length>1?12+j*92:58);ev(1376,s,z,88);T(1476,s,336,88,t,28,I,{b:1})})});
