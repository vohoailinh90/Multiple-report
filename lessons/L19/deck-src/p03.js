S('PAGE',3,'#FFF6D6','CHƯƠNG 1 · LÀM QUEN',Y,'Vặn nhẹ tay van, dòng điện lớn đổi theo','Transistor: linh kiện bán dẫn ba chân. Tín hiệu nhỏ ở một chân quyết định dòng lớn giữa hai chân kia.','Nguồn: [S1][S3][S4]. Van nước: phép so sánh. Hình vẽ loại N; loại P dòng đi ngược lại',{cx:I});
const x=960,y=500;
R(96,y-60,740,120,D,{r:0});R(1084,y-60,740,120,U,{r:0});for(const i of[830,1060])R(i,y-82,30,164,GY,{r:6});
L(x,y,x,330,I,30);E(x-100,y-100,200,200,W);L(x-60,y,x+34,y,D,26,{a:1,z:56});
R(x-210,262,420,84,O,{r:42,sh:8});T(x-200,266,400,76,'Base hoặc Gate',40,I,{b:1,c:1});
T(1200,262,500,84,'Điều khiển: lực nhỏ',34,I,{b:1});
T(130,y-54,640,108,'Vào: Collector hoặc Drain',40,W,{b:1});T(1140,y-54,650,108,'Ra: Emitter hoặc Source',40,W,{b:1});
for(const [i,t,s] of[[96,'Khuếch đại','Dòng lớn bám theo tín hiệu nhỏ'],[984,'Đóng / ngắt','Công tắc điện tử: chỉ bật hoặc tắt']]){R(i,640,840,292,W,{sh:8});T(i+36,656,360,56,t,40,I,{b:1});T(i+36,868,780,48,s,30);L(i+326,774,i+396,774,I,8,{a:1,z:30})}
const w=(x,y,a,c,q)=>{const p=[];for(let i=0;i<=20;i++)p.push(x+i*(a>30?17:12),y-a*Math.sin(i*Math.PI/5));PL(p,c,q)};
w(150,774,16,O,6);w(550,774,66,D,14);
PL([1040,796,1100,796,1100,752,1180,752,1180,796,1250,796,1250,752,1300,752],O,6);
PL([1440,840,1530,840,1530,712,1640,712,1640,840,1730,840,1730,712,1780,712],D,14);
