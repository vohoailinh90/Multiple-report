Z(32,4,DK[6],'Endorphin chỉ là một phần của hệ opioid','Opioid nội sinh: chất giống thuốc phiện do chính cơ thể tạo ra và dùng làm chất dẫn truyền.','Nguồn: [S12] cách tạo; [S1] thụ thể và vai trò');
R(96,230,1010,400,'#6B2348',{s:W});T(124,240,950,56,'Cắt ra từ một chuỗi protein dài hơn',36,W,{b:1});
for(let i=0;i<25;i++){const f=i>3&&i<11?W:i>14&&i<23?CC[6]:'#A86A88';E(124+i*37+(i>3?14:0)+(i>10?14:0)+(i>14?14:0)+(i>22?0:0),350+i%2*16,42,42,f,{w:3})}
L(284,430,560,430,W,7);T(250,440,350,170,'ACTH: một hormone của phản ứng căng thẳng',30,W,{b:1,c:1,t:1});L(722,430,1000,430,CC[6],7);T(690,440,350,110,'beta-endorphin',36,CC[6],{b:1,c:1,t:1});
R(96,660,1010,270,W);T(124,670,960,56,'Các họ peptide opioid trong nguồn',34,I,{b:1});['opiocortin','enkephalin','dynorphin'].forEach((t,i)=>B(124+i*322,738,300,80,CC[6],t,34,I,{r:40}));T(124,830,960,84,'Như mọi neuropeptide: không có thu hồi, bị enzyme phân hủy.',30,I);
T(1150,230,674,56,'Thụ thể gần như khắp não',36,W,{b:1});['mu','delta','kappa'].forEach((t,i)=>{E(1150+i*228,300,210,120,CC[6],{s:W});T(1150+i*228,300,210,120,t,38,I,{b:1,c:1})});
T(1150,450,674,56,'Tham gia điều chỉnh',36,W,{b:1});[['🩹','phản ứng với đau'],['🍗','đói và khát'],['🙂','khí sắc'],['🛡️','miễn dịch']].forEach(([e,t],i)=>{const y=520+i*104;R(1150,y,674,90,W);T(1170,y,90,90,e,46,I,{c:1});T(1280,y,530,90,t,36,I,{b:1})});
