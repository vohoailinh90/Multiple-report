Z('PAGE',4,1,'Hai chất đi qua, hai chất ở lại làm cặn','Tốt hay xấu là kiến thức của bài, không đọc từ hình. Biuret như bột nhào chưa thành bánh (so sánh).','Nguồn: [S4][S5] cặn bền; [S8] cấu trúc, Wikimedia Commons, public domain, vẽ lại',1);
// phân tử: a nguyên tử [x,y,chữ], b cặp liên kết, số 2 là liên kết đôi
const nt=(x,y,u,a,b)=>{b.forEach(([i,j,d])=>{const p=a[i],q=a[j],g=Math.atan2(q[1]-p[1],q[0]-p[0]),l=Math.hypot(q[0]-p[0],q[1]-p[1])*u,c=Math.cos(g),s=Math.sin(g),e=t=>[0,21,32,42][t.length]*Math.abs(c)+21*(1-Math.abs(c)),m=e(p[2]),n=e(q[2]);(d?[-6,6]:[0]).forEach(k=>L(x+p[0]*u+m*c-k*s,y+p[1]*u+m*s+k*c,x+p[0]*u+(l-n)*c-k*s,y+p[1]*u+(l-n)*s+k*c,I,5))});a.forEach(p=>T(x+p[0]*u-50,y+p[1]*u-22,100,44,p[2],32,I,{b:1,c:1}))};
const vg=t=>{const a=[];for(let i=0;i<6;i++){const g=(i*60-90)*Math.PI/180;a.push([Math.cos(g),Math.sin(g),i%2?'N':'C'])}[[0,-1.95,t],[1.72,.98,'OH'],[-1.72,.98,'HO']].forEach(q=>a.push(q));return a},vb=[[0,1,1],[1,2],[2,3,1],[3,4],[4,5,1],[5,0],[0,6],[2,7],[4,8]];
const bx=(x,y,w,h,c,k,n,t)=>{R(x,y,w,h,W,{s:c,w:10});mol(k,x+66,y+74,64);T(x+124,y+20,w-140,50,n,38,c,{b:1});T(x+124,y+68,w-140,76,t,28,I,{t:1})};
bx(96,365,410,450,U,'U','Urea','Nguyên liệu, cho NH3');
nt(301,685,120,[[0,0,'C'],[0,-1,'O'],[-1,.6,'H2N'],[1,.6,'NH2']],[[0,1,1],[0,2],[0,3]]);
bx(660,365,450,450,BI,'B','Biuret','Trung gian, chưa bền');
nt(885,720,82,[[-2,0,'H2N'],[-1,-.7,'C'],[-1,-1.9,'O'],[0,0,'NH'],[1,-.7,'C'],[1,-1.9,'O'],[2,0,'NH2']],[[0,1],[1,2,1],[1,3],[3,4],[4,5,1],[4,6]]);
bx(1270,226,554,350,CA,'C','Cyanuric acid','Cặn chính,\nrắn, bền');nt(1650,462,76,vg('OH'),vb);
bx(1270,594,554,350,AM,'A','Ammelide','Cặn bền,\nlên chậm');nt(1650,830,76,vg('NH2'),vb);
L(520,590,630,590,W,9,{a:1});T(514,524,138,50,'+ HNCO',30,YE,{b:1,c:1});
L(1126,540,1240,430,W,9,{a:1});L(1126,640,1240,740,W,9,{a:1});T(1118,566,146,46,'phân hủy',28,YE,{b:1,c:1});
