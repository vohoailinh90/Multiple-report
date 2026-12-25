Z(48,6,DA,'Bản phối của nỗi sợ: nhiều cần cùng nhích','Không có "chất của nỗi sợ". Mức cần gạt chỉ là minh họa.','Nguồn: mạch sợ [S6]; lo âu [S7]; không có quan hệ một-một [S5]');
R(96,230,1728,430,'#24505C',{s:W});
[['glutamate',CC[0],.7],['CRF',GR,.5],['ACTH',GR,.65],['nhiều\nneuropeptide',GR,.35],['GABA',CC[1],.55],['serotonin',CC[3],.4],['endocan-\nnabinoid',GR,.6],['oxytocin',CC[7],.45]].forEach(([t,f,v],i)=>{const x=206+i*214+(i>3?14:-14);fa(x,300,230,f,v,'#0C2B30',1.3);T(x-106,546,212,96,t,30,W,{b:1,c:1})});
L(960,250,960,640,'#8FB3BA',5,{d:1});T(116,238,820,48,'mạch sợ nhạy với',30,'#FFE08A',{b:1,c:1});T(984,238,820,48,'cũng được nghiên cứu trong lo âu',30,'#FFE08A',{b:1,c:1});
B(96,700,330,130,W,'hạnh nhân\ntrung tâm',34);L(440,765,540,765,W,14,{a:1,z:40});B(570,700,400,130,W,'chất xám quanh\ncống não (não giữa)',34);L(984,765,1070,765,W,14,{a:1,z:40});mat(1110,690,150,0,'#FFF3CF');
T(96,850,1170,80,'Mạch sợ chạy từ hạnh nhân đến não giữa.',32,'#DCEAEA');
R(1310,690,514,240,W);T(1334,700,470,220,'Hỏi đúng: mạch nào đang chạy, và các chất đang chỉnh mạch đó ra sao?',35,I,{b:1});
