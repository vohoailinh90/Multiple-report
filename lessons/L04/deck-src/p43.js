S('PAGE',43,CO,C3,X3,'Nghiêng là chuyện của từng nút, không của cả bộ não','Cục bộ: các kết nối nghiêng mạnh chỉ đi cùng nhau khi chung một nút.','Nguồn: [S10]. Hình nút là tượng trưng');
R(96,226,1080,560,W,{sh:8});T(120,236,1030,56,'Dữ liệu cho thấy',36,'#23682A',{b:1});
const h=(x,y,f,a)=>{for(let i=0;i<6;i++){const t=(i*60+a)*Math.PI/180,u=x+120*Math.cos(t),v=y+120*Math.sin(t);L(x,y,u,v,f,10);E(u-20,v-20,40,40,W,{w:5})}E(x-46,y-46,92,92,f,{w:6})};
h(300,470,LE,0);h(640,470,RI,30);h(970,470,LE,15);
T(120,640,1030,130,'Một nút nghiêng mạnh không kéo các nút khác theo',35,I,{b:1,c:1});
R(1224,226,600,560,W,{d:1,w:6});T(1248,236,552,56,'Dữ liệu không phù hợp với',36,IN,{b:1});
R(1380,320,144,240,LE,{r:66,w:6});R(1536,320,144,240,LN,{r:66,w:6});xx(1420,330,220,IN,18);
T(1248,600,552,170,'Một kiểu toàn não "nghiêng trái nhiều hơn" hay "nghiêng phải nhiều hơn"',34,I,{b:1,c:1});
const b=(x,w,t)=>B(x,820,w,122,NO,t,31);b(96,560,'Mức nghiêng tăng nhẹ theo tuổi');b(680,560,'Không thấy khác biệt theo giới');b(1264,560,'Tuổi 7 đến 29; tuổi khác cần nghiên cứu khác');
