S('PAGE',5,KEM,C1,X1,'Ba túi nhỏ của phôi thai nở thành cả bộ não','Khoảng 3–4 tuần sau thụ thai, ống thần kinh phình thành ba túi.','Nguồn: [S1]');
const r=[[300,5,'Não trước','forebrain','Đại não và gian não (đồi thị, vùng dưới đồi)'],[540,3,'Não giữa','midbrain','Não giữa, một phần thân não'],[780,2,'Não sau','hindbrain','Tiểu não (cerebellum), cầu não, hành não']];
L(236,290,236,935,I,96);L(236,290,236,935,'#F6D9C2',84);
r.forEach(([y,i,a,b,c])=>{const s=[230,170,200][[300,540,780].indexOf(y)];E(236-s/2,y+55-s/2,s,s,CG[i],{w:7});T(236-s/2,y+55-s/2,s,s,a+'\n'+b,28,TC[i],{b:1,c:1});R(420,y,400,110,W,{sh:8});T(440,y+6,360,98,c,30,I,{b:1});L(236+s/2,y+55,406,y+55,I,7,{a:1})});
R(880,226,944,602,W);M(900,240,904,574,'file_5BWJ18KGHN9E4VJWTE731XXE6W',{fit:'contain',s:W,w:1});
T(880,834,944,34,'Hình: Steven Martinez, CC BY-NC-SA; Hove & Martinez, Hình 9 (chương 2.6)',23,'#3E565A');
T(880,866,944,78,'cerebrum: đại não · diencephalon: gian não · spinal cord: tủy sống\nthalamus: đồi thị · hypothalamus: vùng dưới đồi',28,I,{b:1});
