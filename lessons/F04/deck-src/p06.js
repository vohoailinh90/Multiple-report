Q(6,1,0,'“Khoái cảm” ở đây là nhẹ người','[S2]');
[['Muốn mà chưa được','Trong lòng căng lên',TH,1,3],['Được rồi','Chỗ căng dịu xuống','#FFD2C2',.45,2]].forEach(([a,b,f,s,m],i)=>{const x=96+i*980;R(x,190,748,560,W,{r:28});D(x,204,748,80,a,50);kho(x+190,730,1.1,{m,l:i?0:[-20,-190],r:i?0:[20,-190]});E(x+500-150*s,478-150*s,300*s,300*s,f,{w:8});if(!i)[0,45,90,135,180,225,270,315].forEach(d=>{const t=d*Math.PI/180;L(x+500+162*Math.cos(t),478+162*Math.sin(t),x+500+184*Math.cos(t),478+184*Math.sin(t),I,9)});D(x+300,668,430,70,b,38)});
AR(850,460,1066,460,I,18);
B(96,784,1728,150,CA,'Gãi đúng chỗ ngứa cũng là khoái cảm theo nghĩa này.',50,I,{r:28});
