P2(17,2,'Mỗi ô là một tháng: bình càng nóng, ô càng ít','Hạn dùng tối thiểu theo nhiệt độ trung bình của sản phẩm.','Nguồn: tự vẽ từ [S6] (Cefic 2011); [S7] (OCI) chỉ có ba cột đầu');nac('B');
const c=[[36,'≤10°C',IC],[18,'≤25°C','#86D3C4'],[12,'≤30°C','#FFC83D'],[6,'≤35°C','#F5873B']];
c.forEach((q,k)=>{const x=96+k*436;for(let i=0;i<q[0];i++)R(x+i%6*64,700-Math.floor(i/6)*58,54,48,q[2],{r:8,w:4});const t=700-(q[0]/6-1)*58;T(x,t-92,380,80,q[0]+' tháng',52,I,{f:1,c:1});R(x-6,762,392,60,I,{r:12});T(x-6,762,392,60,q[1],36,W,{b:1,c:1})});
drop(1590,440,120,WA,1);sun(1720,350,110);
R(96,848,840,92,W,{sh:8});T(120,848,790,92,'Hết hạn: thử nghiệm lô hàng trước khi dùng tiếp',30,I,{b:1});
R(968,848,680,92,W,{sh:8});T(992,848,630,92,'Nóng tạm thời: chất lượng không giảm',30,I,{b:1});
