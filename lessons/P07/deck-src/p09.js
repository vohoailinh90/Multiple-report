Q(9,2,0,'Mua con 7805 xịn hơn có đỡ không?','Không. Vẫn phải bỏ đi 7 V.','');V2(0);
[['Để trần','rất nóng','vẫn phí 1,4 W'],['Gắn tấm nhôm','mát hơn','vẫn phí 1,4 W']].forEach(([t,a,b],i)=>{const x=96+i*880;PN(x,222,848,560);HS(x,222,848,t,i?GY:F2[0],I,52);
if(i){R(x+130,330,300,40,'#B9C4C9',{r:4});for(let k=0;k<6;k++)R(x+130+k*52,366,40,280,'#B9C4C9',{r:4,w:4})}C3(x+280,500,1.15);if(!i){NV(x+410,460,110);NV(x+120,460,110)}
Z(x+510,370,330,110,a,56,i?U:DS);Z(x+510,530,330,150,b.replace(' 1',' \n1'),52,OT)});
BR('Tấm nhôm chỉ đưa nhiệt đi. Muốn hết phí thì phải đổi cách.',48,F2[1]);
