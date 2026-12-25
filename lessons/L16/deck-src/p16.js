Q(16,2,0,'Connector: ổ cắm nối Bot vào công cụ của bạn','Cắm càng nhiều, Bot cầm càng nhiều quyền. Hãy cắm đúng thứ cần.','Nguồn: [S2][S13][S14]. Ổ cắm là cách so sánh; lời nhắc về quyền: người viết');
cl(88,330,330,270);bt(120,336,250);T(96,600,290,60,'Grok Bot',40,W,{b:1,c:1});
PL([344,440,470,440,470,410,560,410],Y,14);
R(560,250,1264,360,CR,{s:C2,w:10,r:40});
[['Microsoft Teams','Tìm, đọc, gửi tin nhắn',C2],['Salesforce','Có sẵn',C2],['SharePoint','Có sẵn',C2],['Bên thứ ba','Danh mục và chợ connector',C2]].forEach(([a,b,c],i)=>{const x=600+i*302;
E(x+61,276,160,160,W,{s:c,w:12});for(const u of [104,158])R(x+u,326,20,56,I,{s:0,r:6});T(x-8,446,298,50,a,33,I,{b:1,c:1});T(x-4,496,290,100,b,29,I,{c:1,t:1})});
R(96,700,1728,230,DK,{s:LT,d:1});T(130,716,500,196,'Cách gọi khác:\nthư tới là Bot chạy',36,Y,{b:1});
R(660,750,190,130,W);PL([660,750,755,830,850,750],I,5);T(640,884,230,40,'Có thư mới',28,W,{b:1,c:1});ar(860,815,976,815,W);
B(990,750,320,130,C2,'Email alias (địa chỉ riêng)',32,I,{s:W});ar(1314,815,1426,815,W);B(1440,750,350,130,W,'Routine tự chạy',36);
