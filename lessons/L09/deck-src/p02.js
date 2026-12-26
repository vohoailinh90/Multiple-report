F=I;S('PAGE',2,KE,'MỤC LỤC',RE,'Mục lục','Năm màn diễn. Mỗi màu đèn là một cảm xúc, giữ nguyên trong cả bài.','');
R(96,244,1728,12,I,{s:0,r:0});
[[[VA],'Nghiên cứu\nvà hai\ncách nhìn','đo cảm xúc bằng gì; cơ bản hay kiến tạo'],[[HM,TH],'Ham muốn\nvà thích','đi tìm, khác với thưởng thức'],[[SO,GI],'Sợ và giận','hai mạch gần nhau, tách riêng'],[[YE,BU],'Yêu thương\nvà đau buồn','gắn bó, và khi gắn bó bị cắt'],[CX,'Một cấu trúc,\nnhiều chức\nnăng','kinh nghiệm đổi não; điều cần nhớ; lưu ý']].forEach(([l,t,s],i)=>{const x=96+i*350,m=l.length;
m>2||l.forEach((c,j)=>BM(x+164+(j-(m-1)/2)*120,300,x+164,556,300,c,.6));
m>2&&BM(x+164,322,x+164,556,300,VA,.6);l.forEach((c,j)=>LP(x+164+(j-(m-1)/2)*(m>2?54:120),296,c,m>2?48:64));
R(x,556,328,384,W,{sh:8});N1(x+164,556,i+1,RE,W,84);TB(x+10,606,308,130,t,34);T(x+20,742,288,186,s,30,I,{c:1})});
