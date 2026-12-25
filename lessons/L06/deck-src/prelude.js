const ID='L06',N=42,CH=['Cơ chế mạng xã hội chạm vào','Nội dung và thiết kế','Bằng chứng và tự bảo vệ'];
// xanh dương: chương 1, chú ý; hồng: lượt thích, thưởng; cam: chương 2, đạo đức-cảm xúc; tím: chương 3, sức khỏe; đỏ: không được kết luận
const X='#2C66C9',XN='#A9D0FF',HG='#FF93AB',CM='#F6953F',TM='#6F4BB8',D='#D0383B',KE='#EDF3F7',DA='#14283F',NC='#2E7FA0',GR='#D5DEE4';
// ván cầu: 0 đá (cơ chế nền), 1 xanh lá (thí nghiệm), 2 vàng (quan sát), 3 trắng nét đứt (suy luận)
const VC=['#B4BFC7','#55C595','#FFD056',W],[DK,TN,QS]=VC;
let dk=1;const Z=(n,k,d,t,s,f)=>{dk=d;S('PAGE',n,d?DA:KE,`CHƯƠNG ${k} · ${CH[k-1]}`,[X,CM,TM][k-1],t,s,f&&'Nguồn: '+f,{k:d,cx:k==2?I:W})};
const V=(k,x,y,w,h,t,z=32)=>{const q=k>2&&dk;R(x,y,w,h,q?DA:VC[k],{d:k>2,r:8,s:q?W:I});if(t)T(x+14,y+6,w-28,h-12,t,z,q?W:I,{b:1,c:1})};
const N1=(x,y,t,f=I,c=W,d=60)=>{E(x-d/2,y-d/2,d,d,f,{s:c,w:4});T(x-d/2,y-d/2,d,d,''+t,d*.55,c,{b:1,c:1})};
// mũi tên: đầu nhọn chạm đúng (c,d)
const Y=(a,b,c,d,k=I,w=10,o={})=>{const z=o.z||30,q=z/2/Math.hypot(c-a,d-b);L(a,b,c-(c-a)*q,d-(d-b)*q,k,w,{a:1,z,d:o.d})};
// điện thoại, trái tim (tâm x,y), người (x giữa, y đỉnh đầu)
const F=(x,y,w,h,f=W)=>{R(x,y,w,h,I,{s:W,w:3,r:w*.13});R(x+w*.07,y+w*.13,w*.86,h-w*.26,f,{s:0,r:w*.05})};
const TI=(x,y,s,c=HG)=>{const a=s*.58,b=a*.354;R(x-a/2,y-a*.36,a,a,c,{s:0,r:0,a:45});for(const i of [-b,b])E(x+i-a/2,y+a*.14-b-a/2,a,a,c,{s:0})};
const NG=(x,y,s,c=W)=>{const w=s>60?5:3;R(x-.3*s,y+.4*s,.6*s,.6*s,c,{r:.26*s,w});E(x-.2*s,y,.4*s,.4*s,c,{w})};
// não nhìn nghiêng rộng w, mặt quay phải; trả hàm đổi toạ độ phần trăm
const nao=(x,y,w,f='#F6D6CC')=>{const u=w/100;E(x+4*u,y+45*u,36*u,28*u,f);R(x+39*u,y+48*u,12*u,34*u,f,{r:4*u});E(x,y,w,64*u,f);return(a,b)=>[x+a*u,y+b*u]};
const tok=(x,y)=>{[1,2,3].forEach((k,i)=>R(x-42+i*29,y+4,27,13,VC[k],{w:3,r:3,d:0}));NG(x,y-28,30,HG)};
