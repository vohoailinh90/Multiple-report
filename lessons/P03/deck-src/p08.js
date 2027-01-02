Q(8,1,0,'Tấm rộng, nằm sát nhau: chứa được nhiều','Chứa được nhiều hay ít gọi là điện dung, đo bằng fara (F).','[S1]');
PN(96,222,848,560);PN(976,222,848,560);
L(120,478,920,478,GY,5);
const g=(y,h,d,n,t,c)=>{for(const s of[-1,1]){L(300+s*d,y,300+s*190,y,XA,12);R(300+s*d-15,y-h/2,30,h,GY,{r:0})}for(let i=0;i<n;i++){const t=y-h/2+14+i*(h-28)/(n-1);O(300-d,t,7,BL);E(294+d,t-6,12,12,W,{s:BL,w:3})}Z(520,y-60,410,120,t,42,c)};
g(350,90,60,3,'tấm hẹp, nằm xa:\nchứa ít',I);g(630,260,24,14,'tấm rộng, nằm sát:\nchứa nhiều',TT);
[['F','fara: lớn lắm',170,W,72],['µF','micrôfara:\nphần triệu fara',140,TU,58],['nF','nanôfara:\nphần tỉ fara',100,'#FAC6DE',44]].forEach(([a,b,s,f,z],i)=>{const y=[328,510,670][i];R(1110-s/2,y-s/2,s,s,f);D(1110-s/2,y-s/2,s,s,a,z);Z(1250,y-60,550,120,b,44)});
BR('1.000 nF = 1 µF',60);
