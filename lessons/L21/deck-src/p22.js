S('PAGE',22,B2,H2,BL,'Ổ nhà và ổ máy chủ: cùng flash, khác sức chịu','So theo hướng sử dụng thực tế; phần lớn là tóm tắt của người viết.','Nguồn: [S10][S13]. Độ bền, tải nặng, mất điện: kiến thức nền của người viết',{});
T(96,232,600,56,'Ổ người dùng (consumer)',38,I,{b:1,c:1});T(760,232,1064,56,'Ổ doanh nghiệp (enterprise)',38,I,{b:1,c:1});
R(176,310,440,280,I);R(198,332,396,236,LB,{r:8});R(96,590,600,44,SL,{r:14});R(280,420,232,60,BL,{r:6});for(let i=0;i<3;i++)R(296+i*70,432,50,36,I,{s:0,r:4});
R(760,310,1064,324,SL);for(let r=0;r<2;r++)for(let i=0;i<12;i++){const z=r==0&&i==5;R(790+i*84,330+r*146,68,130,z?Y:BL,{r:6,w:4});R(804+i*84,430+r*146,40,10,z?I:Y,{s:0})}
R(96,670,600,266,W,{sh:8});T(126,684,550,110,'Dạng M.2 hoặc SATA 2,5 inch',33,I,{b:1});T(126,812,550,110,'Độ bền thường ghi bằng TBW',33,I,{b:1});L(126,803,666,803,GR,5);
[['Cắm nóng','U.2, EDSFF'],['Bền hơn','DWPD thường cao hơn'],['Đều tay','ổn định khi tải nặng'],['Rất lớn','245,76 TB, Micron 6600 ION']].forEach((q,i)=>{const x=760+(i%2)*540,y=670+Math.floor(i/2)*140;R(x,y,524,122,W,{sh:8});T(x+24,y+8,480,54,q[0],36,BL,{b:1});T(x+24,y+60,480,50,q[1],30,I)});
