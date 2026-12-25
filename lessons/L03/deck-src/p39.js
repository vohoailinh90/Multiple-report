Z(39,5,KE,'Tỏa như sương, không như một mũi tên','Dẫn truyền thể tích: phần lớn đầu tận cùng của nơron amin không có synapse cổ điển.','Nguồn: [S10]; neuropeptide [S12]. Sương và mũi tên: so sánh của bộ slide');
R(96,230,1200,700,W,{sh:8});
E(140,300,680,560,CC[3],{op:.28,s:0});E(570,300,680,560,CC[4],{op:.28,s:0});
for(let r=0;r<4;r++)for(let i=0;i<8;i++){const x=196+i*132+(r%2)*40,y=370+r*120;if(x<1200&&Math.hypot(x-448,y-548)>95&&Math.hypot(x-898,y-548)>95)E(x,y,54,54,W,{w:4})}
E(420,520,110,110,CC[3]);E(870,520,110,110,CC[4]);T(300,440,350,60,'serotonin',36,CC[3],{b:1,c:1});T(745,440,360,60,'noradrenaline',36,CC[4],{b:1,c:1});
T(560,236,280,54,'chồng lên nhau',32,I,{b:1,c:1});L(700,292,700,372,I,8,{a:1,z:28});T(120,866,1150,56,'mỗi vòng tròn trắng là một tế bào',30,I,{c:1});
Q(1340,230,484,210,'Nhiều tế bào cùng lúc','Chất lan ra, tác động lên các tế bào lân cận.',W,I,32);
Q(1340,460,484,230,'Không ai sở hữu một vùng','Ở não trước, sợi serotonin và noradrenaline có thể bổ sung nhau.',W,I,31);
Q(1340,710,484,220,'Neuropeptide cũng vậy','Nó ảnh hưởng cả một vùng quanh điểm thả ra.',I,W,32);
