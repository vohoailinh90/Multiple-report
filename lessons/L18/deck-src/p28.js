P2(28,3,'Vùng F: bột nhào biuret đông thành vữa','“Bột nhào” và “vữa” là ví dụ của người viết. Biuret không nóng chảy thật, nó tạo eutectic với urea.','Nguồn: [S3] bốn mốc; [S4] biuret, triuret; [S8] biuret + HNCO',1);nac('F',1);
const X=[96,540,984,1428],h=[250,290,330,370];
[['192,5°C','Chảy ra: biuret lỏng trộn với urea (eutectic)','#8FD08A'],['225°C','Mẫu đặc lại, thành chất rắn dính','#5E9A6A'],['~230°C','Triuret phân hủy hoàn toàn','#6A6AA8'],['250°C','Cyanuric acid là chính, kèm ít ammelide',CA]].forEach((q,i)=>{const x=X[i],y=520;
R(x,940-h[i],396,h[i],ZC.F,{r:0,s:W});T(x+20,940-h[i]+14,356,64,q[0],44,I,{f:1});T(x+20,940-h[i]+82,356,150,q[1],32,I,{b:1,t:1});
const b=940-h[i];R(x+48,b-150,300,140,q[2],{r:[70,46,30,6][i],s:W});if(i==0){mol('B',x+160,b-80,84,1,W);mol('U',x+290,b-78,60,1,W)}if(i==1)mol('B',x+198,b-80,92,1,W);if(i==2){[0,1,2].forEach(k=>E(x+116+k*50,b-112,64,64,'#5F7F3A',{s:W}));no(x+198,b-80,52,'#FFB59A')}if(i==3)[104,198,292].forEach((k,j)=>mol(j<2?'C':'A',x+k,b-76,76,1,W));
if(i<3)L(x+366,b-90,x+424,b-100,'#FFC83D',11,{a:1,z:30})});
T(96,232,1000,130,'HNCO dính thêm vào biuret thì ra cyanuric acid.\nBiuret và triuret phân hủy cũng cho cyanuric acid và ammelide.',32,W,{b:1});
