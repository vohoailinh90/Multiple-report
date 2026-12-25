Z(40,5,DA,'Đọc bản đồ: ít mà rộng, chồng nhau, cùng chỉnh','Ba điều rút ra từ bản đồ nguồn và đích.','Nguồn: [S10]; acetylcholine [S9]. "Ít" là số tế bào đếm ở chuột');
const h=(x,n,t)=>{E(x,232,72,72,W);T(x,232,72,72,n,40,I,{b:1,c:1});T(x+88,228,470,80,t,36,W,{b:1})};
h(96,'1','Ít tế bào, phủ rộng');for(let i=0;i<9;i++){const a=(195+i*18.75)*Math.PI/180;L(360,760,360+240*Math.cos(a),700+330*Math.sin(a),'#C9A2FF',10,{a:1,z:30})}E(326,726,68,68,CC[4],{s:W});T(96,810,540,110,'locus coeruleus: dưới 2.000 tế bào mỗi bên (chuột)',32,W,{b:1,c:1});
h(680,'2','Đích chồng lên nhau');[[2,740,340],[4,890,340],[3,740,490],[5,890,490]].forEach(([c,x,y])=>E(x,y,250,250,CC[c],{op:.75,s:W}));B(846,500,190,80,W,'hệ viền',34);T(680,770,520,150,'cùng nhận dopamine, noradrenaline, serotonin, acetylcholine',32,W,{b:1,c:1});
h(1264,'3','Cùng chỉnh mức tỉnh');[['histamine',GR,.6],['ACh',CC[5],.8],['noradrenaline',CC[4],.45]].forEach(([t,f,v],i)=>{const x=1350+i*190;fa(x,340,300,f,v,'#0A1E24',1.3);T(x-95,652,190,50,t,27,W,{b:1,c:1})});
T(1264,730,560,200,'Thuốc kháng histamine thường gây buồn ngủ: gợi ý histamine cũng có thụ thể trong não.',32,W,{c:1});
