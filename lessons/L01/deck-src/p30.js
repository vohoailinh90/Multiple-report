S('PAGE',30,D3,C3,X3,'Khi ngủ REM, chỉ một tuyến sáng đèn trở lại','Hai hệ nhân qua ba trạng thái. Chiều cao cột chỉ minh họa xu hướng, không phải số đo.','Nguồn: [S15]',{k:1});
const d=[['Thức','#FFF3C4',I,390,390,'hoạt động','hoạt động'],['Ngủ không REM','#223A55',W,130,130,'giảm','giảm'],['Ngủ REM','#3A2B57',W,360,55,'tăng lại, gần mức khi thức','giảm rõ']];
d.forEach(([t,f,q,a,n,p,r],i)=>{const x=96+i*586;R(x,226,556,630,f,{s:W});T(x+130,240,410,80,t,40,q,{b:1});
E(x+30,240,84,84,'#F6D3B3');for(const s of [48,80])i==1?AA(x+s+8,276,11,20,160,I,5):E(x+s,268,20,20,i?W:I,{s:I,w:3});if(i==2)for(const s of [50,82])E(x+s,274,9,9,I,{s:0});
L(x+30,740,x+526,740,q,7);R(x+70,740-a,170,a,HC[3],{r:0,s:q});[1,0].forEach((h,j)=>R(x+316+j*85,740-n,85,n,HC[h],{r:0,s:q}));
T(x+20,750,270,96,p,30,q,{b:1,c:1});T(x+286,750,250,96,r,30,q,{b:1,c:1})});
R(96,880,40,40,HC[3]);T(150,872,560,56,'Hệ cholinergic (acetylcholine)',32,W,{b:1});R(740,880,40,40,HC[1]);R(780,880,40,40,HC[0]);T(844,872,800,56,'Hệ noradrenaline và serotonin',32,W,{b:1});
