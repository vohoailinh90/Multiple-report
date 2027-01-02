Q(11,3,0,'Cầu chì cứu ai, không cứu ai?','','[S5]');V4(1);
[['Cứu được',LX,U,['dây dẫn khỏi nóng đỏ','nhà khỏi cháy']],['Không cứu được',LD,DS,['người bị điện giật','con chip khi vôn vọt']]].forEach(([t,f,c,a],k)=>{const x=96+k*880;PN(x,190,848,592,f);HS(x,190,848,t,c,W,54);a.forEach((s,i)=>{const y=400+i*240;R(x+30,y-95,788,200,W);Z(x+330,y-80,480,170,s,46,c);
if(!k&&!i){L(x+60,y+5,x+300,y+5,DO,22)}if(!k&&i){G(x+70,y-85,220,140,3,DO);R(x+100,y+10,160,80,KL,{r:0})}if(k&&!i){E(x+150,y-75,56,56,'#F3CDA9');R(x+140,y-15,76,100,'#F7A8A0');NV(x+270,y+50,100)}if(k&&i)IC(x+110,y-50,140,110,'CHIP',36)})});
BR('Dòng hại được người nhỏ hơn nhiều so với mức đứt cầu chì.',46,F4[1]);
