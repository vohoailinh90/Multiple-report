Z(19,'#D9EFFB',2,'Sợi dây buộc những người cùng leo','Có dây, người vấp được đỡ; người đỡ cũng có lúc cần được đỡ.','Nguồn: [S1][S4]. Sợi dây là hình so sánh của bài',0,[0,860,1920,480,'#B9DCC4','#6FB58A']);
const w=[[300,LEO,'#C75C5C'],[760,VAP,'#E8B23A'],[1180,LEO,AD],[1560,LEO,'#4B6FA8']],h=x=>Y(x)-118;
w.forEach(([x,p,c],i)=>ng(x,Y(x),1.2,p,c,{b:i==1?1:0}));
day([310,h(300),420,h(420)+66,600,h(600)+84,690,h(690)+66,748,h(760)+12,900,h(760)+22,1040,h(1040)+36,1180,h(1180),1360,h(1360)+64,1570,h(1560)],{w:14,m:3,n:1});
co(1850,Y(1850),130,60);
B(96,226,620,64,DAY,'CẢM THỨC CỘNG ĐỒNG',34);T(96,294,700,120,'Gemeinschaftsgefühl: thấy mình là một phần của cộng đồng con người [S4]',30,I,{t:1});
B(820,226,470,64,W,'QUAN TÂM XÃ HỘI',34,I,{s:'#1E78B4',w:7});T(820,294,350,130,'Social interest: cảm\ngiác ấy khi đã thành\nhành động [S4]',30,I,{t:1});L(980,424,980,572,'#1E78B4',8,{a:1});
T(560,836,400,90,'Ba lĩnh vực ai cũng\nphải trả lời [S4]',30,I,{b:1,r:1});
['Xã hội','Công việc','Tình yêu'].forEach((t,i)=>{const x=1000+i*230;B(x,830,200,96,DAY,t,32,I,{r:48});if(i)L(x-30,878,x,878,I,9)});
