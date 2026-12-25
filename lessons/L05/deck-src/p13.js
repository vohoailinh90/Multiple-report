Z(13,1,1,'Tín hiệu dopamine: hai nhịp, và hiện rõ ở nơi nhận','Hai chi tiết dễ bỏ sót của sai số dự đoán.','[S9] hai thành phần, giải thích fMRI; [S12] nghiên cứu fMRI ở người. Sơ đồ minh hoạ');
R(96,226,900,704,W);T(120,238,850,54,'MỘT ĐÁP ỨNG, HAI NHỊP',36,I,{b:1});L(140,650,960,650,I,7,{a:1,z:28});
[90,190,250,170,70].forEach((h,i)=>R(170+i*52,646-h,46,h,X,{r:4,w:3}));[60,130,210,270,260,190,100].forEach((h,i)=>R(520+i*52,646-h,46,h,V,{r:4,w:3}));
T(120,664,400,240,'Nhịp 1: mọi kích thích nổi bật, kể cả trung tính hay khó chịu. Mang tính chất của chú ý. Tắt sau vài chục đến vài trăm mili giây.',31,I,{t:1});T(540,664,430,240,'Nhịp 2: chỉ mang thông tin về phần thưởng.',36,I,{b:1,t:1});
R(1020,226,804,704,W);T(1044,238,760,54,'Ở NGƯỜI, ẢNH fMRI',36,I,{b:1});
const q=nao(1080,310,520,'#EDE7DA');E(...q(10,14),110,130,V);E(...q(32,34),110,90,V);E(...q(50,51),60,60,GR);
[['vỏ thùy trán: thấy',330,33,24],['thể vân: thấy',440,54,43],['não giữa: không rõ',590,61,57]].forEach(([t,y,a,b])=>{const [u,v]=q(a,b);T(1610,y,200,90,t,29,I,{b:1});L(1602,y+45,u,v,I,5,{a:1,z:20})});
T(1044,760,756,160,'Có lẽ vì fMRI phản ánh tổng điện thế ở nơron nhận dopamine, không phải ở thân tế bào phát (giải thích của Schultz).',31,I);
