Q(5,1,0,'Quấn dây lại thì thành nam châm mạnh','Nam châm ấy cất sức. Dòng điện yếu đi thì nó trả lại.','[S1]');
['Dây thẳng','Quấn nhiều vòng','Thêm lõi'].forEach((t,i)=>{const x=96+i*584,c=x+280,y=505;PN(x,222,560,560);HS(x,222,560,t,BG[1],I,44);
if(!i)L(x+60,y,x+500,y,DG,20);else{if(i>1)R(x+70,y-46,420,92,XA,{r:10});L(x+20,y+80,x+120,y+80,DG,16);L(x+440,y+80,x+540,y+80,DG,16);for(let k=0;k<6;k++)E(x+112+k*56,y-90,56,180,i>1?'#00000000':W,{s:DG,w:16})}
const n=[1,2,3][i];for(let k=0;k<n;k++){const r=i?96+k*24:44;if(!i)E(c-36,y-80,72,160,'#00000000',{s:BL,w:5,d:1});else A(c,y+34-k*6,r+40,215,325,BL,6)}
D(x+10,655,540,110,['nam châm\nrất yếu','các vòng góp sức,\nmạnh lên','sắt hoặc gốm từ:\nmạnh gấp nhiều lần'][i],42,BL)});
BR('Cuộn cảm: dây bọc cách điện, quấn nhiều vòng, thường có lõi.',48);
