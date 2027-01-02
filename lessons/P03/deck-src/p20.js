Q(20,3,1,'Màng chặn cái đẩy đều, truyền cái rung','Nhớ trang 7: đầy thì dừng, đẩy kéo thì chạy mãi. Lần này tụ chắn ngang đường đi.','[S1]');V4(3);
[['Đẩy đều một chiều','màng đã căng hết:\nhai bên đều đứng yên','điện một chiều: bị chặn',DO],['Đẩy rồi kéo liên tục','màng rung,\nbên kia rung theo','tín hiệu thay đổi: đi qua',U]].forEach(([t,a,b,c],i)=>{const x=96+i*880,m=430;R(x,222,848,560,W,{s:W});HS(x,222,848,t,c,W);
PU(x+100,m,140);ON([x+200,m,x+770,m],110);MG(x+470,m,116,76,18);if(i)MG(x+470,m,116,-76,18);
i?[x+260,x+620].forEach(k=>L(k,m,k+80,m,W,14,{a:1,b:1,z:38})):[x+235,x+570].forEach(k=>D(k,m-36,200,72,'đứng yên',40));
D(x+10,520,828,120,a,46);R(x+60,660,728,96,i?LX:LD);D(x+60,660,728,96,b,46,i?U:DS)});
BR('Không giọt nào chui qua. Chỉ cái rung được truyền sang.',48,F4[3]);
