P2(18,2,'Phiếu kiểm: urea nằm trong khe rất hẹp, tạp chất có trần','Đặc tả năm 2024 của một nhà cung cấp (OCI), theo ISO 22241-2:2019.','Nguồn: [S7]',1);nac('B',1);
T(96,232,640,50,'Urea: 31,8 đến 33,2% khối lượng',34,W,{b:1});
const X=p=>120+(p-30)*120;R(96,330,620,130,'#1D454B',{s:W});R(X(31.8),330,168,130,U,{r:0,s:W});mol('U',X(32.5),395,84,1,W);
[30,31,32,33,34,35].forEach(p=>{if(p<35){L(X(p),460,X(p),482,W,5);T(X(p)-50,486,100,44,p+'%',28,W,{c:1})}});T(96,286,270,40,'loãng quá',28,'#B9D3D1');T(520,286,196,40,'đặc quá',28,'#B9D3D1',{r:1});
R(96,580,620,360,'#FFE57A',{s:W});T(124,596,564,60,'Đừng tin mốc 100°C',38,I,{f:1});T(124,660,564,270,'Đặc tả ghi “nhiệt độ phân hủy 100°C” nhưng không nói đo cách nào. Các phép đo khác trong bài cao hơn nhiều. Bài coi là chưa xác nhận.',32,I,{t:1});
T(800,232,1024,50,'Tạp chất: không được vượt trần',34,W,{b:1});
[['Biuret','0,3%',BI,'sản phẩm phụ của urea nóng'],['Độ kiềm tính theo NH3','0,2%',GS,''],['Aldehyde','5 mg/kg','#0B6E77',''],['Chất không tan','20 mg/kg','#7C4E24','']].forEach((q,i)=>{const y=306+i*162;R(800,y,1024,136,'#1D454B',{s:0});R(800,y,44,136,q[2],{r:0,s:W});T(870,y+(q[3]?20:0),480,q[3]?56:136,q[0],34,W,{b:1});if(q[3])T(870,y+76,500,44,q[3],28,'#B9D3D1');L(1400,y+22,1400,y+114,'#FFB59A',10);T(1424,y+14,380,40,'tối đa',28,'#FFB59A');T(1424,y+52,380,70,q[1],50,W,{f:1})});
