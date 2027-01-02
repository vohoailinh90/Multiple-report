Q(31,6,0,'Tra cứu: bốn loại lõi, bốn cái tên','','[S1], [S2], [S4], [S8]');
PN(96,190,1000,592);HS(96,190,1000,'Lõi làm bằng gì, dùng ở đâu',BG[6],X[6],44);
[['Không khí','không bao giờ quá sức'],['Ferit (gốm từ)','nguồn đóng cắt, chống nhiễu'],['Bột sắt ép','nguồn đóng cắt'],['Lá thép ghép','biến áp 50 nhịp mỗi giây']].forEach(([a,b],i)=>{const y=280+i*124;if(i)L(120,y,1070,y,GY,4);
i?i<3?R(126,y+40,110,46,i>1?XA:DE,{r:8}):[0,1,2,3,4].forEach(k=>R(126,y+26+k*16,110,14,'#A9B4B8',{r:0,w:3})):0;for(let k=0;k<4;k++)E(134+k*24,y+22,24,80,'#00000000',{s:DG,w:7});Z(260,y+6,310,112,a,38,DN);Z(570,y+6,510,112,b,36)});
PN(1128,190,696,592);HS(1128,190,696,'Tên kỹ thuật',BG[6],X[6],44);
[['Độ tự cảm','độ “nặng”, đo bằng henry'],['No từ','lõi quá sức'],['Sơ cấp, thứ cấp','cuộn vào, cuộn ra'],['Cách ly','không có dây dẫn nối hai bên']].forEach(([a,b],i)=>{const y=280+i*124;if(i)L(1150,y,1800,y,GY,4);Z(1156,y+8,650,56,a,42,X[6]);Z(1156,y+62,650,52,b,36)});
BR('Lá thép mỏng ghép lại thì đỡ nóng hơn khối đặc.',46);
