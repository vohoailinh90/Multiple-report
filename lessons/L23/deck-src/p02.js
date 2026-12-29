S('PAGE',2,CR,'MỤC LỤC',I,'Mục lục','','');
const m=[['nêm chung thì hỏng','M'],['cài đủ, dựng trang gốc','M'],['mỗi agent một bếp'],['cùng một đề'],['xem từng bản, chọn một'],['đưa vào trang chính'],['gỡ kẹt, ghi nhớ, tự hỏi']];
m.forEach(([b],i)=>{const big=i>1&&i<6,x=big?96+(i-2)*438:i<2?96+i*876:96,y=i<2?190:big?440:772,w=big?414:i<2?852:1728,h=big?300:i<2?200:150;
R(x,y,w,h,big?V[i+1]:W,{r:26,sh:8});E(x+26,y+(big?24:h/2-50),100,100,big?W:V[i+1]);D(x+26,y+(big?24:h/2-50),100,100,''+(i+1),56);
if(big){Z(x+146,y+24,260,100,TC[i+1].toUpperCase(),60);Z(x+28,y+150,w-44,120,b,40)}else{Z(x+156,y+h/2-(i<2?66:58),w-170,64,TC[i+1],48,X[i+1]);Z(x+156,y+h/2+(i<2?6:2),w-170,54,b,38)}});
NO(1650,900,130);
