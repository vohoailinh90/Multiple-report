S('PAGE',43,KEM,C4,X4,'Đọc "vùng X làm Y" thế nào cho đúng?','Suy ngược (reverse inference): thấy vùng sáng lên rồi kết luận quá trình tâm lý.','Nguồn: [S3][S11][S18]');
R(96,226,700,460,'#FDEBE8',{s:CG[1],sh:8,sc:CG[1]});T(120,238,652,50,'✕ Dễ sai',40,CG[1],{b:1});
ga(250,430,190,6,'X');L(360,430,540,430,CG[1],18,{a:1,z:54});E(580,340,180,180,W,{w:7});T(580,340,180,180,'Y',76,I,{b:1,c:1});T(120,560,652,110,'Vùng X sáng lên, vậy đang có Y',40,I,{b:1,c:1});
R(836,226,988,460,'#E6F6EA',{s:CG[4],sh:8,sc:CG[4]});T(860,238,940,50,'✓ Đúng hơn',40,CG[4],{b:1});
const c=[[1000,350,5],[960,500,2],[1150,310,3],[1130,520,4],[1270,420,6]];c.forEach(([x,y],i)=>c.forEach(([u,v],j)=>{if(j>i)L(x,y,u,v,'#6E9A82',8)}));c.forEach(([x,y,i])=>ga(x,y,i==6?130:76,i,i==6?'X':''));
L(1345,420,1500,420,CG[4],18,{a:1,z:54});E(1540,330,180,180,W,{w:7});T(1540,330,180,180,'Y',76,I,{b:1,c:1});T(860,574,940,100,'Vùng X đóng vai trò quan trọng trong mạng lưới làm Y',38,I,{b:1,c:1});
R(96,726,1040,214,W,{sh:8});T(120,736,992,194,'Poldrack (2006): kiểu suy ngược không chặt chẽ về logic, càng yếu khi vùng đó sáng lên trong nhiều loại nhiệm vụ. Ông khuyên thận trọng, không bác bỏ hoàn toàn.',34,I,{b:1});
R(1176,726,648,214,I);T(1200,736,600,194,'NINDS ví não như một nhóm chuyên gia: cùng làm việc, mỗi phần có trách nhiệm riêng.',34,W,{b:1});
