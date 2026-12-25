Z(10,1,0,'Nơron dopamine đáp ứng với điều bất ngờ về phần thưởng','Ghi điện ở khỉ, tổng hợp năm 1997. Mỗi vạch đen là một lần phát xung.','[S7][S9]. Đáp ứng cũng thấy ở người và loài gặm nhấm [S9]. Vạch là hình minh hoạ');
T(760,222,220,48,'dấu hiệu báo',30,I,{b:1,c:1});T(1100,222,260,48,'lúc có thưởng',30,I,{b:1,c:1});T(1470,222,354,48,'so với mức nền',30,I,{b:1,c:1});
[['1. Thưởng bất ngờ','Không ai báo trước',0,1,'PHÁT MẠNH','+',V,I],['2. Thưởng đã báo trước','Đến đúng như chờ',1,1,'GIỮ NGUYÊN','0',GR,I],['3. Đã báo mà không đến','Chờ rồi hụt',1,0,'TỤT XUỐNG','−',I,W]].forEach(([a,b,c,g,t,s,f,k],i)=>{const y=276+i*220;R(96,y,1728,204,W,{r:16});T(120,y+30,450,60,a,35,I,{b:1});T(120,y+92,450,60,b,32,I);
if(c)R(786,y+12,168,70,BI,{r:12}),T(786,y+12,168,70,'đèn, âm',30,W,{b:1,c:1});if(g)B(1146,y+12,168,70,V,'thưởng',30);else{R(1146,y+12,168,70,W,{d:1});T(1146,y+12,168,70,'trống',30,I,{b:1,c:1})}
L(600,y+184,1430,y+184,'#7C8C8E',4);const l=(x,h=52)=>L(x,y+180,x,y+180-h,I,7);for(let j=0;j<14;j++){const x=620+j*60;if(!(i!=1&&x>1130&&x<1330||c&&x>815&&x<925))l(x)}
if(c)for(let j=0;j<5;j++)l(834+j*18,82);if(!i)for(let j=0;j<9;j++)l(1160+j*18,82);
R(1470,y+20,330,164,f,{r:14});T(1476,y+24,318,92,s,72,k,{b:1,c:1});T(1476,y+120,318,56,t,34,k,{b:1,c:1})});
