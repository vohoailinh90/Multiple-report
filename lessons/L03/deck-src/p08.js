Z(8,1,DA,'Hai nhóm lớn: phân tử nhỏ và neuropeptide','Viên lẻ là phân tử nhỏ; chuỗi hạt là neuropeptide. Màu là màu của chất trong cả bộ.','Nguồn: [S9][S10][S11][S12]');
B(96,230,250,500,W,'PHÂN TỬ\nNHỎ\n\nthường\nnhanh',36,I);B(96,754,250,176,W,'NEURO-\nPEPTIDE\nthường chậm',30,I);
const r=(y,h,a)=>{R(370,y,1454,h,'#24505C',{s:'#8FB3BA',w:4});T(394,y,330,h,a,34,W,{b:1})},c=(x,y,w,t,i)=>B(x,y,w,72,i<0?GR:CC[i],t,28,i<0?I:TC[i],{r:36});
r(230,120,'Amino acid');c(740,254,260,'glutamate',0);c(1020,254,200,'GABA',1);c(1240,254,200,'glycine',-1);
r(370,220,'Amin sinh học\n(biogenic amine)');c(740,390,260,'dopamine',2);c(1020,390,290,'noradrenaline',4);c(1330,390,260,'adrenaline',-1);c(740,498,260,'serotonin',3);c(1020,498,290,'histamine',-1);
T(1330,498,480,72,'Hàng trên: ba catecholamine',30,W);
r(610,120,'Acetylcholine');c(740,634,290,'acetylcholine',5);T(1060,610,740,120,'đứng riêng một loại',30,W);
r(754,176,'Chuỗi\namino acid');[[740,6,14,'endorphin'],[1310,7,9,'oxytocin (9 hạt)']].forEach(([x,i,n,t])=>{for(let j=0;j<n;j++)E(x+j*35,784+(j%2)*16,42,42,CC[i],{w:3});T(x,852,500,60,t,30,W,{b:1})});
