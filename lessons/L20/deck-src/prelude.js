const ID='L20',N=48,DK='#0C2B30',CO=[0,'#1D5FC4','#2E7D32','#B0297E','#8D4B1F','#55676F'],BG=[0,'#E4EEFC','#E3F3E5','#FBE7F3','#F8EBDD','#F2F0E8'],GR='#D5DEDD',Y='#FFD54A';
const CH=[0,'TÓM TẮT VÀ NỀN TẢNG','CHIPLET VÀ CÁCH GHÉP','CÔNG DỤNG VÀ ỨNG DỤNG','THÁCH THỨC VÀ TƯƠNG LAI','HẠN CHẾ, GHI NHỚ VÀ THUẬT NGỮ'].map((t,i)=>`CHƯƠNG ${i} · ${t}`);
// 5 loại mảnh: c tính toán (xưởng), v vào ra (nhà ga), g đồ họa (rạp), m nhớ (kho), y tấm nối (đường)
const X={c:['#0B7F8C',W],v:['#F79433',I],g:['#7C4DDB',W],m:['#D6304A',W],y:[Y,I],x:[GR,I]},F=k=>X[k][0];
const tok=(x,y,k)=>{const n=Math.round((x-116)/380*(N-1))+1,c=n<11?1:n<25?2:n<39?3:n<45?4:5;for(let i=0;i<c;i++){const h=[20,28,16,34,24][i];R(x-c*6.5+i*13,y+15-h,12,h,CO[i+1],{s:k?W:I,w:2,r:2})}R(x-c*6.5-5,y+14,c*13+9,8,Y,{s:0,r:2})};
const ic=(k,x,y,z)=>{const c=X[k][1],u=z/4;if(k=='c')for(let i=0;i<8;i++)R(x-z/2+(i%4)*u*1.1,y-u+(i>3?u*1.1:0),u*.8,u*.8,c,{s:0,r:2});if(k=='v')L(x-z/3,y,x+z/3,y,c,z/9,{a:1,b:1,z:z/3});if(k=='g')G(x-z/2,y-z*.42,z,z*.8,3,c,{s:0});if(k=='m')for(let i=0;i<3;i++)R(x-z/2,y-z/2+i*z*.37,z,z*.24,c,{s:0,r:3})};
// bl: khối có biểu tượng và chữ; nh: thêm mái nhà
const bl=(k,x,y,w,h,t,z=30,o={})=>{R(x,y,w,h,F(k),Object.assign({r:10,sh:8},o));const q=t?Math.min(w*.45,h*.36):Math.min(w,h)*.55;ic(k,x+w/2,t?y+h*.3:y+h/2,o.i||q);if(t)T(x+6,y+h*.52,w-12,h*.44,t,z,X[k][1],{b:1,c:1})};
const nh=(k,x,y,w,h,t,z,o={})=>{const r=w*.15,f=F(k);if(k=='c')for(let i=0;i<3;i++)G(x+i*w/3,y-r,w/3,r+4,3,f);if(k=='v')R(x-12,y-r*.7,w+24,r*.8,f,{r:6});if(k=='g')G(x,y-r*1.5,w,r*1.5+4,3,f);if(k=='m')R(x+w*.3,y-r*.8,w*.4,r,f,{r:4});bl(k,x,y,w,h,t,z,o)};
const sl=(x,y,w,h,t,z=30)=>{R(x,y,w,h,Y,{r:8,sh:8});if(t)T(x+10,y,w-20,h,t,z,I,{b:1,c:1});else L(x+24,y+h/2,x+w-24,y+h/2,I,5,{d:1})};
const nu=(x,y,n,f,c=W,z=56)=>{E(x,y,z,z,f,{w:4});T(x,y,z,z,''+n,z*.55,c,{b:1,c:1})};
const no=(x,y,z,c=I,w=9)=>{L(x,y,x+z,y+z,c,w);L(x+z,y,x,y+z,c,w)},ok=(x,y,z,c=I,w=9)=>PL([x,y+z*.55,x+z*.38,y+z*.9,x+z,y+z*.1],c,w);
