S('PAGE',23,BG[2],CH[2],CO[2],'Mỗi bản UCIe xây thêm một tầng','Tầng cũ vẫn dùng được: bản 3.0 tương thích ngược với mọi bản trước.','Nguồn: [S1]. GT/s: số tỷ lần truyền mỗi giây trên mỗi đường');
const t=[['1.0','nền tảng; cho phép\nchip lớn hơn cỡ reticle'],['1.1','độ tin cậy, giám sát lúc chạy; sơ đồ chân cho đóng gói rẻ hơn'],['2.0','quản lý, kiểm thử, gỡ lỗi; xếp tầng UCIe-3D'],['3.0','48 và 64 GT/s; kênh phụ tới 100 mm']];
t.forEach((q,i)=>{const x=96+i*440;for(let j=0;j<=i;j++){const n=j==i,y=n?730-i*92:790-j*92;R(x,y,408,n?146:86,n?Y:W,{r:8});if(!n)T(x,y,408,86,'tầng '+t[j][0],30,'#3E565A',{b:1,c:1});else T(x+12,y+4,384,138,q[1],i==1?27:30,I,{b:1,c:1})}T(x,880,408,64,'UCIe '+q[0],44,CO[2],{f:1,c:1})});
R(96,226,830,250,W,{sh:8});T(120,236,780,50,'Tốc độ tối đa (GT/s)',32,I,{b:1});
[['2.0',32],['3.0',64]].forEach((q,i)=>{T(120,300+i*82,90,60,q[0],34,I,{b:1});R(210,300+i*82,q[1]*8.6,60,i?Y:GR,{r:6});T(220+q[1]*8.6+10,300+i*82,110,60,''+q[1],40,I,{b:1})});
