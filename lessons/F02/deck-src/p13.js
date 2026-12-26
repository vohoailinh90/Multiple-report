Q(13,2,1,'Sáu lý do đằng sau một câu "tôi không biết"','Nhìn từ bên ngoài, cả sáu có thể trông y hệt nhau.','Danh sách do bài lập ra để luyện suy nghĩ');
[['Chưa chú ý tới'],['Chưa có gợi ý đúng để nhớ ra'],['Đã quên thật, hoặc chưa bao giờ ghi nhớ'],['Làm được nhưng khó nói thành lời'],['Biết, nhưng không muốn nói','Đó là quyền riêng, không phải triệu chứng.'],['Bị ngăn khỏi ý thức','Chỉ khả năng này là vô thức động lực, theo giả định của mô hình.']].forEach(([a,b],i)=>{const x=96+(i%2)*876,y=226+(i/2|0)*240,c=i==5?VT:i==4?'#D3DAE6':GI;
R(x,y,852,216,c,{r:14,s:W});R(x+16,y+16,184,184,'#123F42',{r:6});ng(x+108,y+198,.92,KL);
SO(x+248,y+(b?56:108),i+1,DE,34,W);T(x+300,y+(b?16:30),i==5?440:530,b?80:156,a,i==5?38:36,I,{b:1});if(b)T(x+218,y+100,i==5?500:610,106,b,31,I);
if(i==5)khoa(x+782,y+116,1.5,VT)});
