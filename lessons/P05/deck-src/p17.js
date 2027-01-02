Q(17,3,0,'Lắp ngược đi-ốt này là chập điện','Vạch phải quay về phía dương. Kiểm lại trước khi cấp điện.','[S7]');V5(2);
['Đúng: vạch về dương','Ngược: chập điện'].forEach((t,k)=>{const x=96+k*880,a=x+230,b=x+500;PN(x,222,848,560,k?'#FFF3F0':W);HS(x,222,848,t,k?LD:LX,k?DS:U,50);
L(a,380,b,380,I,11);L(a,680,b,680,I,11);L(a,380,a,680,I,11);L(b,380,b,680,k?DO:I,k?18:11);L((a+b)/2,350,(a+b)/2,380,I,10);VT((a+b)/2,346,'+12 V',34);GN((a+b)/2,680,.7);BM(a,530,66);
R(b-42,464,84,132,DE,{r:10});V(b-39,k?556:484,78,20,'#E9EEF0');
if(k){AR(b+90,390,b+90,670,DO,18);NV(b-74,452,44);Z(b+120,440,220,180,'điện đi tắt,\nkhông qua\nbơm',40,DS);X2(a,530,40)}else{AR(a-100,400,a-100,660,BL,14);Z(b+70,450,260,160,'cửa sập,\nbơm chạy',46,U)}});
BR('Đi-ốt cháy, có khi cháy cả công tắc.',54,LD,DS);
