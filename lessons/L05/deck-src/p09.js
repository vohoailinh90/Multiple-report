Z(9,1,1,'Sai số dự đoán: phần thưởng trừ dự đoán','Ví dụ của chính Schultz: một nút trên máy bán nước ở Nhật.','[S9]. Chiều cao cột chỉ minh hoạ');
R(96,226,1728,84,V);T(110,230,1700,76,'SAI SỐ DỰ ĐOÁN = nhận được − đã dự đoán (reward prediction error)',38,I,{b:1,c:1});
[['Bấm đại, ra đúng lon mình thích','+','DƯƠNG: lần sau bấm lại',50,170],['Bấm mãi, vẫn ra lon ấy','0','BẰNG KHÔNG: hết điều để học',170,170],['Vài tuần sau, ra lon khác','−','ÂM: tránh, đổi hành vi',170,50]].forEach(([a,s,b,p,n],i)=>{const x=96+i*592;R(x,340,544,560,W);T(x+16,350,512,56,a,32,I,{b:1,c:1});
R(x+30,424,170,300,BI,{r:14});for(let j=0;j<3;j++)E(x+46+j*48,444,38,38,j?GR:V,{w:4});R(x+50,620,130,80,I,{r:8,s:0});R(x+92,632,46,60,i<2?V:'#9BA7A5',{r:8,s:W,w:4});
R(x+230,690-p,84,p,GR,{r:6});R(x+326,690-n,84,n,V,{r:6});T(x+215,694,114,40,'dự đoán',26,I,{c:1});T(x+320,694,100,40,'nhận',26,I,{c:1});
E(x+424,500,104,104,I);T(x+424,496,104,104,s,76,W,{b:1,c:1});R(x+20,756,504,2,I,{s:0});T(x+12,772,520,110,b,32,I,{b:1,c:1})});
L(646,620,682,620,V,12,{a:1,z:30});L(1238,620,1274,620,V,12,{a:1,z:30});
