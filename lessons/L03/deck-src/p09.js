Z(9,1,KE,'Bốn cách dọn chất dẫn truyền khỏi khe','Nhiều thuốc tác động đúng ở bước dọn này.','Nguồn: [S9] ACh; [S10] amin; [S11] GABA, glutamate; [S12] neuropeptide');
R(760,240,400,210,W,{r:50,sh:8});T(760,270,400,90,'nơron trước',32,I,{b:1,c:1});R(760,720,400,200,W,{r:50,sh:8});T(760,800,400,90,'nơron sau',32,I,{b:1,c:1});
T(780,556,360,60,'KHE SYNAPSE',36,I,{b:1,c:1});for(let i=0;i<6;i++)R(800+i*57,700,34,36,I,{r:6,s:0});
[[800,480,5],[880,506,3],[960,474,0],[1040,500,2],[1090,640,1],[830,640,6],[930,634,4],[1010,650,7]].forEach(([x,y,c])=>E(x,y,38,38,CC[c],{w:4}));
const q=(x,y,n,a,b)=>{R(x,y,560,310,W,{sh:8});T(x+24,y+14,420,56,n,36,I,{b:1});T(x+24,y+76,510,80,a,32,I,{b:1,t:1});T(x+24,y+130,510,170,b,31,I,{t:1})};
q(96,240,'Cắt','Acetylcholine','Enzyme acetylcholinesterase (AChE) phân hủy rất nhanh');q(1264,240,'Hút về','Các amin','Thu hồi (reuptake) nhờ chất vận chuyển ở màng đầu tận cùng');
q(96,610,'Trôi đi','Neuropeptide','Khuếch tán, rồi enzyme protease phân hủy; không có thu hồi');q(1264,610,'Hút vào hai nơi','GABA, glutamate','Nơron và tế bào thần kinh đệm (glia) thu hồi');
T(540,250,100,66,'✂️',46,I,{c:1});[[1130,496,84,9],[1205,346,9,159]].forEach(([x,y,w,h])=>R(x,y,w,h,I,{r:0,s:0}));L(1210,350,1174,350,I,9,{a:1,z:28});L(790,520,682,480,I,9,{a:1,z:28});L(790,660,682,700,I,9,{a:1,d:1,z:28});L(1136,650,1244,700,I,9,{a:1,z:28});
