Q(26,4,0,'Lắp ngược, tụ hóa có thể nổ','Lớp ngăn của nó rất mỏng, chỉ bền khi điện đẩy đúng chiều.','[S5], [S8]');V3(2);
['Vạch trừ nối\nvào 5 V: ngược','Lớp ngăn\nhỏng dần','Điện lọt qua,\nnóng, sinh hơi','Phồng, xì hơi,\nthậm chí nổ'].forEach((t,i)=>{const x=96+i*446,c=x+194,y=470;PN(x,222,388,560,['#FFFFFF','#FFF0EC','#FFDCD5','#FFB9AE'][i]);SO(x+46,268,i+1,DO);if(i<3)L(x+400,500,x+420,500,I,12,{a:1,z:26});
if(i==0){LN(c,y-40,.95);VT(c-60,y+130,'5 V',34);VT(c+62,y+160,'0 V',34)}
if(i==1){V(c-96,y-110,60,240,GY);V(c+36,y-110,60,240,GY);V(c-36,y-110,72,240,KL);for(const q of[-70,0,70])PL([c-30,y+q-14,c-6,y+q+10,c+8,y+q-8,c+32,y+q+16],DO,8)}
if(i==2){LN(c,y,.85);NV(c,y-110,90);AR(c-130,y,c+130,y,BL,12)}
if(i==3){LN(c,y+10,.95);E(c-67,y-124,134,60,'#8FA3E8',{w:7});for(let k=0;k<5;k++){const a=(-150+k*30)/57.3;L(c+110*Math.cos(a),y-60+110*Math.sin(a),c+160*Math.cos(a),y-60+150*Math.sin(a),DO,11)}}
D(x+4,670,380,106,t,42,i?DS:I)});
BR('Đỉnh lon có khía để xì hơi: đừng cúi mặt trên tụ vừa cấp điện.',44);
