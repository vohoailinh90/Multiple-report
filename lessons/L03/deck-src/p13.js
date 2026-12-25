Z(13,1,KE,'Mỗi chất là một thẻ hồ sơ có chín núm','Ý nào nguồn không nói thì bài ghi "chưa rõ" hoặc bỏ.','Cách bài tổ chức. Bản đồ nguồn và đích phần lớn vẽ trên não chuột [S10]');
R(96,230,1200,700,W,{sh:8});
[['NÓ LÀ GÌ,\nỞ ĐÂU?',['Tên, loại hóa học','Nơi tạo ra','Đường đi']],['NÓ LÀM GÌ?',['Thụ thể','Vai trò theo vùng','Cảm xúc, mức bằng chứng']],['COI CHỪNG',['Thuốc, chất tác động','Rối loạn liên quan','Hay hiểu nhầm']]].forEach(([h,q],r)=>{const y=244+r*228;if(r)L(120,y-6,1272,y-6,'#C9BFA6',4);T(120,y,230,210,h,32,I,{b:1});q.forEach((t,i)=>{const x=390+i*300,a=-2.3+(r*3+i)*.5;E(x+80,y+12,104,104,I);E(x+92,y+24,80,80,W,{s:0});T(x+92,y+24,80,80,''+(r*3+i+1),42,I,{b:1,c:1});E(x+122+66*Math.cos(a),y+54+66*Math.sin(a),20,20,I,{w:3});T(x-10,y+128,284,80,t,29,I,{b:1,c:1})})});
T(1336,230,488,54,'Ba nhãn mức chắc chắn',34,I,{b:1});
R(1336,300,488,176,W,{w:9});T(1360,310,440,156,'GIÁO KHOA\nĐồng thuận trong sách',30,I,{b:1});
R(1336,506,488,206,W,{d:1,w:7});T(1360,516,440,186,'GIẢ THUYẾT hoặc ĐANG TRANH LUẬN\nCó nguồn, còn bàn cãi',30,I,{b:1});
R(1336,742,488,188,GR);T(1360,752,440,168,'SUY LUẬN CỦA NGƯỜI VIẾT\nKhông gắn nguồn',30,I,{b:1});
