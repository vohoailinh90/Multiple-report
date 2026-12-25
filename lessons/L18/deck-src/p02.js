S('PAGE',2,PA,'MỤC LỤC',DK,'Mục lục','Sáu bậc thang của bài. Nhãn và màu của từng bậc theo bạn đến hết deck.','');
const t=['Tóm tắt, chín vùng nhiệt, các chất','Vùng A–C, dưới 70°C: đóng băng, bảo quản, nóng nhẹ','Vùng D–F, từ\n70 đến 250°C:\nnước bay, urea\nchảy, phân hủy','Vùng G–I, trên 250°C: cặn bền, phân hủy chậm','Leidenfrost, so sánh nguồn, ứng dụng DNOx','Hạn chế, điều cần nhớ, thuật ngữ'];
for(let k=1;k<7;k++){const h=290+k*62,x=96+(k-1)*288,c=k==3||k==4?I:W;R(x,946-h,288,h,CH[k],{r:0});T(x+22,946-h+16,80,92,''+k,72,c,{f:1});T(x+22,946-h+102,250,44,NM[k],33,c,{b:1});T(x+22,946-h+150,250,180,t[k-1],28,c,{t:1})}
R(196,508,86,82,IC,{r:14});eye(239,549,80);drop(528,466,110,WA,1);mol('U',780,410,80,1);mol('B',882,416,72,1);mol('C',1104,340,100,1);drop(1392,280,104,CH[5],1);
