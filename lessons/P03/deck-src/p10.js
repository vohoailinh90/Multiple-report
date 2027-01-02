Q(10,1,0,'Đầy nhanh lúc đầu, rồi chậm dần','Nguồn 5 V, vẫn cặp 10 kΩ và 100 nF của nút bấm. Mỗi nấc là một thời hằng: 1 phần nghìn giây.','[S4]');
PN(96,222,1140,560);PN(1268,222,556,560);
const x=230,y=280,w=930,h=390,f=t=>1-Math.exp(-5*t);HE(x,y,w,h);L(x,y,x+w,y,DO,5,{d:1});VT(160,y,'5 V',34);VT(160,y+h,'0 V',34);
[[1,'63%','3,2 V'],[2,'86%','4,3 V'],[3,'95%','4,8 V'],[5,'99%','5 V']].forEach(([i,p,v])=>{const a=x+w*i/5,b=y+h-h*f(i/5),c=a+(i<2?68:i>4?-24:0);L(a,b,a,y+h,GY,5,{d:1});V(c-42,b+88,84,50,W);VT(c,b+54,v,34,VO);D(c-60,b+84,120,54,p,40,TT);D(a-60,y+h+10,120,50,''+i,38)});
CU(x,y,w,h,f,TT,14,30);[1,2,3,5].forEach(i=>ND(x+w*i/5,y+h-h*f(i/5),Y,14));
D(x,y+h+54,w,48,'phần nghìn giây',32);
D(1280,236,532,60,'Lúc xả cũng vậy',44,X[1]);HE(1340,330,400,300);CU(1340,350,380,280,t=>Math.exp(-5*t),TT,14,24);D(1280,660,532,100,'nhanh trước,\nchậm dần về sau',40);
BR('Chờ năm lần thời hằng: coi như đầy, hoặc coi như cạn.',48);
