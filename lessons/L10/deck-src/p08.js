S('PAGE',8,D,CH[0],c1,'Bốn con dấu: tin được đến mức nào?','Mức bằng chứng cho biết một ý dựa trên cái gì. Từ đây, mỗi ý quan trọng mang một con dấu.','Thang nhãn do người viết bài đặt',{k:1});
const k=[['S','Giáo khoa','Nguồn đồng thuận'],['N','Người','Có bằng chứng ở người'],['D','Động vật','Chủ yếu từ động vật. Ở người: chưa biết đủ, không phải là sai'],['T','Tranh luận','Các nguồn chưa thống nhất, ghi rõ ai tranh luận']];
R(96,236,1130,694,Y,{s:W,r:24});
k.forEach(([e,a,b],i)=>{const x=130+(i%2)*540,y=270+(i/2|0)*330;R(x+70,y+30,450,240,W);ev(x,y+50,e,200);T(x+214,y+46,296,56,a,38,I,{b:1});T(x+214,y+102,296,160,b,28,I,{t:1})});
ev(1290,250,'?',150);T(1460,246,364,60,'Chưa rõ',38,W,{b:1});T(1460,306,364,100,'Ô mà nguồn không nói',30,'#D6E8E5',{t:1});
L(1290,460,1824,460,'#5E8A8C',5,{d:1});
T(1290,490,534,60,'Còn một loại nhãn khác',36,Y,{b:1});
B(1290,570,534,80,D2,'Ví dụ của người viết',32,W,{s:W,d:1});B(1290,674,534,80,D2,'Suy luận của người viết',32,W,{s:W,d:1});
T(1290,776,534,140,'Nhãn này nói về người nói. Câu đó không phải của nguồn, nên không gắn [Sn].',30,'#D6E8E5',{t:1});
