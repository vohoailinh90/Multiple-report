Z(10,'#FBEFD9',2,'Đúng tỷ lệ: tám năm từ thư đầu tới năm rời đi','Cầu dựng nhanh; chỗ mảnh có từ đầu, nhưng ba năm cuối mới vỡ ra.','Nguồn: [S1][S2][S3][S4][S5]. Mỗi lá thư là một năm; 1906 và 1914: nguồn chỉ ghi năm');
const X0=y=>105+(y-1906)*190;R(0,700,1920,246,'#BFDCEC',{s:0,r:0});
for(let i=0;i<9;i++){thu(105+i*190,520+(i>6?(i-6)*34:0),184,i>6?0:DO,i>7?'#D9D2C4':GI,110);T(105+i*190,640+(i>6?(i-6)*34:0),184,44,''+(1906+i),32,I,{b:1,c:1})}
const m=(y,h,w,t,s,c,dx=0)=>{const x=X0(y);L(x,h<520?h+104:h,x,h<520?(y>1914?584:516):730,c,7);E(x-11,h<520?(y>1914?580:512):722,22,22,c,{w:4});B(x+dx,h,w,104,c,t+'\n'+s,28,c==FR||c==JU||c==DO?W:I,{r:10})};
m(1906.5,300,270,'1906','cộng tác qua thư',TO,-95);m(1907.17,780,300,'3/1907','gặp mặt ở Vienna',TO,-90);
m(1912.37,240,350,'5/1912','“cử chỉ Kreuzlingen”',QH,-290);
m(1912.96,780,250,'18/12/1912','thư của Jung',JU,-255);m(1913.01,380,250,'3/1/1913','thư của Freud',FR,1);
m(1913.7,780,370,'9/1913','Jung vẫn được bầu lại',YT,-130);m(1914.5,240,230,'1914','rời phong trào',DO,-120);
vet(X0(1912.98),506,640,10,12);
T(560,790,640,130,'“Cử chỉ Kreuzlingen”: Freud tới gần Zurich\nmà không gặp Jung vì nhầm lẫn liên lạc;\nJung thấy bị coi thường [S4].',28,I,{c:1});
