Q(21,3,T3,'Tổ ong sáu ô: Bot mạnh ở đâu?','Điểm khác biệt nhất là ô số 1: việc vẫn chạy khi máy bạn đã tắt.','Nguồn: [S2][S3][S5][S8][S14][S16][S18]');
[[400,1,'Làm việc nền','không cần laptop bật',Y],[980,2,'Công cụ thật','trình duyệt, file, terminal','#F3B3C8'],[110,6,'Kết nối rộng','Teams, Salesforce, SharePoint, MCP','#F3B3C8'],[690,0],[1270,3,'Làm song song','nhóm 2 đến 6 Bot',C3],[400,5,'Cách ly người dùng','mỗi người một máy ảo riêng',C3],[980,4,'Có cổng duyệt','phải tự cấu hình, không phải bảo đảm','#F3B3C8']].forEach(([x,k,a,b,c],i)=>{
const yy=i<2?214:i<5?434:654;
G(x,yy,560,282,6,k?c:W,{w:k?5:9});
if(!k){bt(x+190,yy+44,180);return}
const q=c==C3?W:I;nm(x+252,yy+14,54,k,W,I);T(x+50,yy+74,460,60,a,38,q,{b:1,c:1});T(x+75,yy+132,410,84,b,31,q,{c:1})});
