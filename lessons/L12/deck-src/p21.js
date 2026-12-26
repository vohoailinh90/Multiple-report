S('PAGE',21,NEN,C2,X2,'Vì sao fMRI ở lưỡng cực chưa cho kết quả nhất quán?','fMRI (chụp cộng hưởng từ chức năng): đo hoạt động não qua lưu lượng máu.','Nguồn: [S2]. Kim đo là minh họa');
R(96,226,560,716,SAN);T(120,242,512,130,'Xử lý cảm xúc: có khác\nnhóm khỏe mạnh, nhưng\nkết quả chưa khớp nhau',33,W,{b:1,c:1});
[[376,500,-60],[236,740,30],[516,740,-150]].forEach(([x,y,a])=>{E(x-100,y-100,200,200,W,{w:7});const t=a*Math.PI/180;L(x-30*Math.cos(t),y-30*Math.sin(t),x+56*Math.cos(t),y+56*Math.sin(t),ST,12,{a:1,z:32});E(x-12,y-12,24,24,I,{s:0})});
T(120,866,512,60,'“không nhất quán”',38,NG,{b:1,c:1});
const k=(i,a,b)=>{const y=226+i*244;R(700,y,1124,228,W,{sh:8});so(720,y+18,i+1,X2);T(1160,y+20,640,60,a,36,I,{b:1});T(1160,y+84,640,130,b,31,I,{t:1})};
k(0,'Đo ở giai đoạn khác nhau','Hưng cảm, trầm cảm, hoặc giữa các giai đoạn');k(1,'Mẫu nhỏ','Ít người tham gia trong mỗi nghiên cứu');k(2,'Kích thích có thể chưa đủ mạnh','Trong phòng thí nghiệm, có thể không gây được đáp ứng não rõ');
PP([800,340,860,280,920,280,980,340,1040,400,1100,400],X2,9);[[890,280],[980,340],[1070,400]].forEach(([x,y])=>E(x-17,y-17,34,34,NG,{w:4}));
nhom(850,540,120,3,'#A9B2E0',90);
chg(890,740,110,0);L(960,800,1010,800,'#8FA8AC',8);L(1030,800,1050,800,'#B9C9CE',7);
