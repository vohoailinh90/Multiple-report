Q(26,4,0,'Bốn mảng ghép quanh Grok Bot','Sản phẩm nằm giữa xAI và Cursor, nên khi cần tài liệu hãy đọc cả hai.','Nguồn: [S1][S2][S4][S5][S7][S13][S14][S15][S17]');
const s=[[96,230,'xAI','Làm sản phẩm. Mô hình AI có thể của xAI hoặc bên thứ ba','#4FC79A','tạo ra'],[1264,230,'Cursor','Lưu trữ máy đám mây, \ncó tài liệu riêng','#4FC79A','cho chỗ ở'],[96,700,'Gói đăng ký','The X Subscription, SuperGrok: mua từ xAI','#4FC79A','mở cửa'],[1264,700,'Kết nối, ứng dụng','Teams, Salesforce, app iOS','#4FC79A','nối ra ngoài']];
s.forEach(([x,y,a,b,c,v],i)=>{const l=x<900,x1=l?x+560:x,y1=y+115,x2=l?800:1120,y2=i<2?560:660;L(x1,y1,x2,y2,c,12);
R(x,y,560,230,W,{s:c,w:10,r:26});T(x+30,y+16,500,64,a,42,I,{b:1});T(x+30,y+78,500,86,b,32,I,{t:1});R(x+30,y+168,230,48,Y,{r:24,w:3});T(x+30,y+168,230,48,v,29,I,{b:1,c:1})});
cl(690,400,540,350);bt(865,490,190);
