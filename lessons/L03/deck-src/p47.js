Z(47,6,KE,'Năm lý do bỏ công thức "một chất, một cảm xúc"','Cả năm đều đã gặp trong các thẻ hồ sơ.','Nguồn: 1, 2 [S10]; 3 [S6], không một-một [S5]; 4 [S15]; 5 [S17]');
const r=(i,a,b)=>{const y=226+i*142;R(96,y,1728,128,W,{w:4});E(114,y+30,68,68,I);T(114,y+30,68,68,''+(i+1),38,W,{b:1,c:1});T(206,y+6,560,116,a,36,I,{b:1});T(1130,y+6,680,116,b,31)},c=(x,i,f,s=46)=>E(x,226+i*142+64-s/2,s,s,f,{w:4}),l=(a,b,i,d)=>L(a,290+i*142,b,290+i*142+d,I,6,{a:1,z:22});
r(0,'Một chất, nhiều thụ thể ngược nhau','D1 kích, D2 hãm; 5-HT2 kích, 5-HT1 hãm');c(800,0,CC[2]);l(852,910,0,-28);l(852,910,0,28);GG(930,240,46,40,I,{s:0});GG(930,298,46,40,I,{a:180,s:0});
r(1,'Một chất, nhiều đường dẫn','Dopamine: vận động, phần thưởng, prolactin');c(800,1,CC[2]);[-36,0,36].forEach(d=>{l(852,960,1,d);E(980,416+d,32,32,W,{w:4})});
r(2,'Một cảm xúc, nhiều chất','Mạch sợ: glutamate, CRF, ACTH, neuropeptide');[CC[0],GR,W].forEach((f,j)=>{E(800,530+j*34,32,32,f,{w:4});L(838,546+j*34,916,564+j*14,I,6,{a:1,z:20})});mat(940,528,92,0,'#FFF3CF');
r(3,'Muốn khác thích','Dopamine tăng "muốn"; opioid ở điểm nóng tăng "thích" (đang tranh luận)');fa(850,668,90,CC[2],.8,I,.8);T(885,672,40,80,'≠',44,I,{b:1,c:1});fa(960,668,90,CC[6],.35,I,.8);
r(4,'Chất khuếch đại, bối cảnh cho ý nghĩa','Oxytocin không "xã hội" tự thân');c(800,4,CC[7]);[30,46,62].forEach((s,j)=>AA(850,858,s,-40,40,I,7));T(960,826,140,64,'👥',44,I,{c:1});
