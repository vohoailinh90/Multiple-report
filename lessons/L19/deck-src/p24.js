Q(24,5,0,'Đọc thêm: tên tiếng Anh của ba chân','Datasheet dùng các tên này. Không cần học thuộc; khi tra thì xem lại.','[S3], [S4]');
R(96,220,900,712,W,{sh:8});R(96,220,900,104,X[5]);D(96,220,290,104,'Việc',46,W);D(386,220,305,104,'NPN',50,W);D(691,220,305,104,'MOSFET',50,W);
[['Điều khiển','Base','Gate',O,I],['Vào','Collector','Drain',BL,W],['Ra','Emitter','Source',U,W]].forEach(([a,b,c,f,k],i)=>{const y=344+i*196;R(116,y,250,170,f);D(116,y,250,170,a,38,k);D(386,y,305,170,b,50);D(691,y,305,170,c,50);if(i)L(386,y-12,976,y-12,GY,4)});
[0,1].forEach(m=>{const y=220+m*364,x=1370,s=112,c=y+174,g=(a,b,d,e,l,w=9,o)=>L(x+a*s,c+b*s,x+d*s,c+e*s,l,w,o),h={a:1,z:38},v=m?.42:.72;R(1024,y,800,348,W,{sh:8});T(1048,y+10,260,70,m?'MOSFET':'NPN',46,X[5],{f:1});
g(.65,-v,.65,-1.2,BL);g(.65,v,.65,1.2,U);
if(m){g(0,-.42,.65,-.42,BL);g(0,.42,.65,.42,U);g(-1.15,0,-.24,0,O);g(-.24,-.5,-.24,.5,O,12);for(const i of[-.42,0,.42])g(0,i-.13,0,i+.13,I,13);g(.65,0,.65,.42,U);g(.65,0,.3,0,U,9,h)}
else{g(0,-.5,0,.5,I,14);g(-1.15,0,0,0,O);g(0,-.22,.65,-.72,BL);g(0,.22,.4,.53,U,9,h);g(.4,.53,.65,.72,U)}
T(1048,c-34,176,68,m?'Gate':'Base',44,'#A84300',{b:1,r:1});Z(1464,y+36,340,68,m?'Drain':'Collector',44,BL);Z(1464,y+254,340,68,m?'Source':'Emitter',44,U);
Z(1500,c-60,310,120,m?'mũi tên\nchỉ vào trong':'mũi tên\nchỉ ra ngoài',38)});
