Z(42,3,1,'Nhìn hình, nhớ lại: sáu điều cần nhớ','Che phần chữ, nhìn hình và tự nói lại từng ý, rồi mới đọc.','[S2][S7][S9][S10][S11][S12][S13][S14][S15][S16][S17]');
[['Một mạch, không phải một điểm: vỏ não, thể vân bụng (accumbens), VTA [S12]'],['Dopamine báo sai số dự đoán, rồi dời về dấu hiệu báo trước [S7][S9]'],['"Muốn" khác "thích"; vai trò dopamine còn tranh luận [S10][S11]'],['Hệ lưng theo mục tiêu, hệ bụng là cầu dao; thưởng cũng kéo chú ý [S13][S14]'],['Giao cảm nhanh, HPA chậm. Ngắn hạn thích nghi (allostasis), kéo dài hao mòn (load) [S2] [S15] [S16]'],['Căng thẳng mãn tính, ở chuột: đuôi gai co ở vỏ trước trán (dần hồi phục), nở ở hạnh nhân [S17]']].forEach(([t],i)=>{const x=96+i%2*876,y=226+(i/2|0)*240;R(x,y,852,222,W);R(x,y,250,222,[VL,VL,VL,XL,DL,DL][i]);E(x-14,y-10,56,56,I,{s:W});T(x-14,y-10,56,56,''+(i+1),30,W,{b:1,c:1});T(x+270,y+10,570,202,t,33,I,{b:1})});
const o=[[180,290],[270,290],[285,380],[180,390]];o.forEach((p,i)=>L(...p,...o[(i+1)%4],I,8));o.forEach(([x,y])=>E(x-24,y-24,48,48,V));
L(990,420,1200,420,I,6);GG(1130,290,60,128,GR);GG(1000,290,60,128,V);L(1140,280,1070,280,I,8,{a:1,z:24});
L(140,650,300,520,V,18,{a:1,z:46});L(140,540,300,660,HG,18,{a:1,z:46});
L(990,590,1050,590,X,14);L(1056,586,1130,530,I,14);L(1140,590,1200,590,X,14);E(1040,576,28,28,W);E(1128,576,28,28,W);
chu(220,800,110);L(130,900,310,900,D,8,{a:1,z:26});
for(let i=0;i<3;i++)L(1040,860,1010+i*30,810,TR,9);E(1024,846,32,32,TR);for(let i=0;i<6;i++){const a=(-165+30*i)*Math.PI/180;L(1140,850,1140+66*Math.cos(a),850+90*Math.sin(a),HN,10)}E(1118,828,44,44,HN);
