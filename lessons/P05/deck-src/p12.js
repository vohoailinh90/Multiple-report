Q(12,2,0,'Bốn cánh cửa: nửa nào cũng dùng được','Lần nào cũng có hai cửa mở, hai cửa sập. Điện ra luôn cùng một phía.','[S6]');V5(1);
['Nửa “tới”','Nửa “lui”'].forEach((t,k)=>{const x=96+k*880,a=x+110,b=x+450,m=520,p=x+680;PN(x,222,848,560);HS(x,222,848,t,k?F5[1]:KL,I,52);
PL([a,620,a,370,p,370,p,440],I,9);PL([b,370,b,710],I,9);PL([a,620,a,710,p,710,p,596],I,9);
L(a,m,b,m,I,9);E(x+230,m-50,100,100,W,{w:8});D(x+230,m-50,100,100,k?'←':'→',60,BL);
DI(a,442,56,k?U:XA);DI(b,442,56,k?XA:U);DI(a,618,56,k?XA:U);DI(b,618,56,k?U:XA);D(x+190,575,180,50,'biến áp',34);for(const q of[a,b])ND(q,m);
MA(p-90,440,180,1);AR(k?a+30:b+30,340,p-20,340,BL,13);AR(p+110,440,p+110,640,BL,14);D(p-50,370,70,66,'+',52,DO)});
BR('Nửa “lui” được lật lên thành “tới”. Qua hai cửa nên hụt khoảng 1,4 V.',46,F5[1]);
