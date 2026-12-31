Q(18,4,1,'Khi hỏng, van hay kẹt mở hoặc kẹt khóa','','[S10]');
[0,1].forEach(i=>{const x=96+i*880;R(x,190,848,742,W,{r:28,sh:0});R(x,190,848,96,i?X[5]:X[4],{r:28});T(x,192,848,92,i?'Kẹt khóa':'Kẹt mở',60,W,{f:1,c:1});
BO(x+36,320,230,i?'BẬT':'TẮT!',1);PL([x+266,400,x+338,400],O,12);V(x+400,520,58,{n:1.4,m:2.6,off:i});X2(x+400,408,30,12);MB(x+640,504,130,i?0:2);
if(!i)for(let j=0;j<5;j++)E(x+474+j*62,692+(j%2)*8,80,26,NU,{w:3});LU(x+470,712,340,i);
Z(x+40,620,410,120,i?'Bị đứt: điện\nkhông qua được':'Bị chập: điện\nchạy qua mãi',44);
B(x+40,800,768,104,i?GY:'#FFD5CE',i?'Máy bơm không chạy':'Máy bơm không chịu tắt',50)});
