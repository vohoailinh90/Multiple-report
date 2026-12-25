S('PAGE',9,BG[1],CH[1],CO[1],'Cùng 6 hạt bụi: cắt to mất nửa khay, cắt nhỏ mất ít','Trường hợp xấu nhất, mỗi hạt bụi làm hỏng một die. Như tro rơi vào khay bánh quy.','Nguồn: ý chính [S11]. Số 6, 12, 48 là giả định của người viết, không phải số đo');
const d=[[0,1],[3,0],[6,1],[2,3],[5,5],[7,3]].map(q=>[(q[0]+.5)/8,(q[1]+.5)/6]);
const g=(x,n,m)=>{R(x,226,800,470,W,{r:24,sh:8});const w=760/n,h=430/m,b=d.map(q=>(q[0]*n|0)+n*(q[1]*m|0));for(let i=0;i<n*m;i++)R(x+20+(i%n)*w+4,246+(i/n|0)*h+4,w-8,h-8,b.includes(i)?GR:CO[1],{r:6,w:3});d.forEach(q=>E(x+20+q[0]*760-11,246+q[1]*430-11,22,22,I,{s:0}))};
g(96,4,3);g(1024,8,6);
[[96,'12 die lớn','còn ít nhất 6/12','50%'],[1024,'48 die nhỏ','còn ít nhất 42/48','87,5%']].forEach(q=>{T(q[0],716,460,60,q[1],42,I,{b:1});T(q[0],778,460,50,q[2],34);T(q[0]+420,704,380,140,q[3],100,CO[1],{f:1,r:1})});
R(96,862,1728,76,I,{r:16});T(120,862,1680,76,'Chip ghép chỉ bỏ mảnh hỏng, không phải bỏ cả khối lớn.',34,W,{b:1,c:1});
