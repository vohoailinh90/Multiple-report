Z(5,1,0,'Hệ thưởng là một mạch, không phải một điểm','Nhiều vùng não đáp ứng với phần thưởng; trái tim là mạch vỏ não – hạch nền.','[S12]. Giải phẫu chủ yếu từ khỉ. Sơ đồ minh hoạ, không đúng tỷ lệ');
R(96,240,430,550,GR);E(166,330,290,240,'#9BA7A5');E(186,300,250,210,V);L(130,280,492,600,D,22);L(492,280,130,600,D,22);T(116,620,390,150,'"Nút khoái cảm"\nduy nhất?\nKhông có.',36,I,{b:1,c:1});
const q=nao(620,240,660,'#F3D9CF'),p=[[15,46],[30,20],[32,45],[44,41],[55,27],[56,57]];
p.forEach((a,i)=>{const b=p[[2,2,3,4,1,2][i]];L(...q(...a),...q(...b),I,7)});p.forEach((a,i)=>no(q,...a,62,V,i+1));
['Vỏ trán ổ mắt','Vỏ vòng đai trước','Thể vân bụng, accumbens','Cầu nhạt bụng','Đồi thị (khép vòng)','Não giữa: vùng mái bụng (VTA) và liềm đen, nguồn dopamine'].forEach((t,i)=>{const y=236+i*78;E(1330,y+4,52,52,V,{w:4});T(1330,y+4,52,52,''+(i+1),28,I,{b:1,c:1});T(1400,y,430,i>4?110:60,t,30,I,{b:i<5,t:i>4})});
R(96,828,1728,108,VL,{sh:8});T(122,836,1680,92,'Vì sao có chuyện "một điểm"? Thí nghiệm tự kích thích điện ở chuột (Olds và Milner) từng khiến VTA và accumbens được coi là trung tâm. Về sau: vùng liên quan rộng hơn.',30,I);
