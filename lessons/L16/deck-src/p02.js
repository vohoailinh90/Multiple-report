S('PAGE',2,CR,'MỤC LỤC',I,'Mục lục','Năm bậc, năm hình. Nhìn hình là nhớ chương.','');
[['MÂY','Là gì, máy đám mây, các Bot'],['PHIẾU','Chat, nhóm, routine, connector; gói và giá'],['KHÓA','Điểm mạnh, điểm yếu, rủi ro bảo mật'],['LỊCH','Ai làm gì; việc nào hợp với Bot'],['CÂN','So với tự dựng, nên dùng không, điều cần nhớ']].forEach(([a,b],i)=>{
const x=96+i*346,y=590-i*62,h=930-y,k=i==1?I:W;R(x,y,346,h,CC[i+1],{r:0});
nm(x+20,y+20,56,i+1,W,I);T(x+90,y+18,240,60,a,40,k,{b:1});
T(x+20,y+88,310,80,CH[i+1],28,k,{b:1,t:1});T(x+20,y+186,310,110,b,28,k,{t:1});
ic(i+1,x+118,y-122,110)});
cl(110,250,420,190);bt(180,290,120);T(310,320,200,80,'Lên mây\nthôi!',32,I,{b:1});
