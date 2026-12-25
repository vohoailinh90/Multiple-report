S('PAGE',19,KEM,C2,X2,'Giấc mơ: tấm mặt nạ hay lá thư?','Freud thấy mơ đang giấu điều gì. Jung thấy mơ đang nói, bằng ngôn ngữ khó đọc.','Nguồn: [S2][S14][S18][S34][S48]');
R(96,232,800,712,F,{sh:0});R(1024,232,800,712,J,{sh:0});
mat(0,200,330,150);T(300,250,330,160,'FREUD\ngiải mã',44,W,{b:1});
E(660,250,190,160,W,{w:7});E(700,300,34,26,F);E(776,300,34,26,F);AA(755,345,34,20,160,I,7);
mat(1,1720,330,150);T(1290,250,330,160,'JUNG\nđối thoại',44,W,{b:1,r:1});
R(1064,260,210,140,W,{r:6,w:7});PP([1068,264,1169,344,1270,264],I,7);
const r=[['Giấc mơ','Ham muốn bị nén, đã cải trang','Thông điệp bù cho thái độ ban ngày'],['Biểu tượng','Lớp ngụy trang','Ngôn ngữ của tâm hồn'],['Tôn giáo','Ảo tưởng: niềm tin sinh từ ước muốn, chưa hẳn sai','Biểu hiện tự nhiên. Không bàn Thượng đế có thật không'],['Cách đọc','Liên tưởng để lộ lớp ẩn','Liên tưởng, rồi so với thần thoại']];
r.forEach(([a,b,c],i)=>{const v=434+i*126;R(126,v,630,108,W,{r:12});T(146,v+4,590,100,b,31,I);R(1164,v,630,108,W,{r:12});T(1184,v+4,590,100,c,31,I);R(780,v+12,360,84,I,{r:42});T(780,v+12,360,84,a,36,W,{b:1,c:1})});
