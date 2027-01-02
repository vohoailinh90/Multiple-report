Q(20,4,0,'Nam châm phải thay đổi thì mới có điện','Biến áp: hai cuộn dây chung một lõi, đổi vôn bằng nam châm chứ không bằng van.','[S9]');V4(2);
[['Đưa vào: có điện',KL,1],['Giữ yên: hết điện',GY,0],['Rút ra: có điện',KL,-1]].forEach(([t,f,d],i)=>{const x=96+i*584,y=430;PN(x,222,560,560);HS(x,222,560,t,f);
NM(x+(d?30:110),y-36,200,72);if(d)AR(x+(d>0?60:200),y-80,x+(d>0?200:60),y-80,BL,14);for(let k=0;k<5;k++)E(x+280+k*44,y-80,50,160,'#00000000',{s:DG,w:14});
L(x+305,y+80,x+305,y+190,I,9);L(x+481,y+80,x+481,y+190,I,9);L(x+305,y+190,x+481,y+190,I,9);E(x+343,y+140,100,100,d?Y:'#8B979B',{w:7});if(d)for(const a of[30,90,150])L(x+393+66*Math.cos(a/57.3),y+190+66*Math.sin(a/57.3),x+393+92*Math.cos(a/57.3),y+190+92*Math.sin(a/57.3),OT,9);Z(x+40,y+150,260,80,d?'đèn sáng':'đèn tắt',42,d?OT:'#3E565A')});
BR('Cắm pin vào biến áp: nam châm đứng yên, bên kia không có gì.',46,F4[2]);
