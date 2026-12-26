S('PAGE',8,DEM,C1,X1,'Năm con số, mỗi con số nói về một quần thể','Mỗi số ghi rõ đo ở đâu. Rối loạn khí sắc: nhóm gồm rối loạn trầm cảm và lưỡng cực.','Nguồn: Hoa Kỳ [S16] (Kessler và cộng sự); toàn cầu [S17] (WHO)',{k:1});
R(96,226,1130,540,W);T(124,238,1070,54,'HOA KỲ: từng mắc trong đời (ước tính)',33,I,{b:1});
[['Lo âu',28.8,X3,'28,8%'],['Khí sắc',20.8,X2,'20,8%']].forEach(([a,v,c,t],i)=>{const y=304+i*92;T(124,y,160,74,a,33,c,{b:1});R(290,y,700,74,'#DDE8ED',{r:8,s:0});R(290,y,7*v,74,c,{r:8,s:0});T(1004,y,200,74,t,50,c,{b:1})});
L(124,494,1198,494,MAY,5);T(124,502,1070,54,'HOA KỲ: tuổi khởi phát trung vị',33,I,{b:1});
L(290,674,990,674,I,10);[[11,X3,'11 tuổi','Lo âu'],[30,X2,'30 tuổi','Khí sắc']].forEach(([v,c,t,a])=>{const x=290+v*20;E(x-24,650,48,48,c);T(x-120,582,240,60,t,40,c,{b:1,c:1});T(x-120,704,240,48,a,30,I,{b:1,c:1})});T(200,650,70,48,'0',30,I,{r:1});
R(1256,226,568,540,W);T(1280,238,520,54,'TOÀN CẦU, năm 2023',33,I,{b:1,c:1});E(1400,300,280,280,MAY,{w:7});E(1440,340,110,90,DAT,{s:0});E(1550,430,90,110,DAT,{s:0});E(1450,470,60,50,DAT,{s:0});
T(1280,586,520,78,'5,2%',64,X2,{b:1,c:1});T(1280,664,520,90,'người trưởng thành bị trầm cảm (ước tính của WHO)',30,I,{b:1,c:1});
B(96,796,1728,146,NG,'Ước tính cho một quần thể, không phải xác suất của một người.',42);
