Q(23,4,0,'Đường 5 V, vì sao lấy loại tụ 16 V?','Số vôn in trên thân là mức tối đa con tụ chịu được. Các thanh vẽ đúng tỷ lệ.','[S1]');V3(1);
PN(96,222,1728,560);const x=480,k=72;
[['Chỉ chịu 5 V',5,LD,DS,'không còn chỗ dư:\nnguồn vọt lên, tụ thường hỏng'],['Chịu 16 V',16,LX,U,'còn dư nhiều cho lúc vọt']].forEach(([t,v,f,c,s],i)=>{const y=330+i*240;Z(130,y,330,130,t,48,c);R(x,y,v*k,130,f,{r:0,w:6,s:c});V(x+4,y+40,5*k-8,50,VO);D(x,y+40,5*k,50,'nguồn 5 V',34,W);
G(x+5*k-6,y+33,64,64,3,DO,{a:90,w:4});if(i)OK(x+1060,y+65,36,16);else X2(x+5*k+110,y+65,34,16);Z(x+(i?490:560),y,i?520:640,130,s,i?40:42,c)});
Z(780,262,500,56,'nguồn có lúc vọt lên',38,DO);L(870,320,864,350,DO,7,{a:1});
for(const v of[0,5,16]){L(x+v*k,708,x+v*k,728,I,6);D(x+v*k-60,726,120,48,v+' V',34)}L(x,718,x+16*k,718,I,6);
BR('Phần dư rẻ hơn một bo mạch cháy.',54,F3[1]);
