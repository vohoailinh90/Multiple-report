P='PAGE';update(P,{background:I});
T(96,44,900,42,'Bài L17 · kỹ thuật',28,YE,{b:1});
T(96,92,1200,190,'Urea trong AdBlue khi nóng lên:\ntừ biuret đến cặn',72,W,{f:1,t:1});
T(96,276,1200,84,'Từ 133 đến 450°C, urea biến thành những chất nào?\nỞ nhiệt độ nào chất rắn dễ bám lại thành cặn?',32,YE,{b:1});
[['U','Urea'],['B','Biuret'],['C','Cyanuric acid'],['A','Ammelide']].forEach((m,i)=>{mol(m[0],1420,84+i*76,50,0,W);T(1480,60+i*76,344,48,m[1],34,W,{b:1})});
const d=[[133,[100]],[190,[46,28,.5,2.5]],[225,[4.5,14,3.5,22]],[275,[0,0,5.5,24]],[350,[0,0,5.5,2]],[450,[0]]];
d.forEach((c,i)=>{const x=150+i*294;T(x-40,388,230,48,c[0]+'°C',36,W,{b:1,c:1});cup(x,462,150,370,c[1],{k:1});lua(x+75,938,56+i*8)});
[0,1,2,3,4].forEach(i=>L(334+i*294,650,398+i*294,650,YE,9,{a:1,z:26}));
T(96,962,1500,60,'Chiều cao cốc = 100% khối lượng urea ban đầu. Phần trống = đã thành khí. Số đọc từ hình, ±2%.',28,'#B9D3D1');
