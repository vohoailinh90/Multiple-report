Z(27,2,0,'Đường chậm: thông điệp xuống ba bậc thang','Trục HPA (dưới đồi – tuyến yên – thượng thận): tuyến này báo tuyến kia qua máu.','[S16] chuỗi tín hiệu; [S6] cortisol là hormone steroid');
[[96,250,'1. Vùng dưới đồi',W,I],[500,410,'2. Tuyến yên',W,I],[904,570,'3. Vỏ thượng thận',W,I],[1308,730,'4. CORTISOL',D,W]].forEach(([x,y,t,f,c],i)=>{R(x,y,i>2?516:370,i>2?190:140,f,{sh:8});T(x+10,y+(i>2?14:0),i>2?496:350,i>2?66:140,t,i>2?44:38,c,{b:1,c:1});if(i<3){L(x+200,y+156,x+200,y+230,D,16);L(x+192,y+230,x+(i>1?390:390),y+230,D,16,{a:1,z:40})}});
T(1330,808,472,100,'tác động lên nhiều mô;\nhormone steroid',33,W,{c:1});
[['CRF',316,420],['ACTH',720,580]].forEach(([t,x,y])=>{B(x-160,y-8,140,60,V,t,30,I,{r:10,w:4})});
L(1700,722,1700,290,I,12,{d:1});L(1700,290,496,290,I,12,{d:1});L(486,254,486,326,I,18);
B(900,230,640,120,GR,'ỨC CHẾ NGƯỢC: cortisol hãm lại trục\nở vùng dưới đồi và hải mã',32,I);
R(96,690,740,236,VL,{w:4});T(120,700,700,216,'CRF: tín hiệu gọi tuyến yên tiết ACTH\nACTH: hormone hướng vỏ thượng thận\nCortisol: thuộc nhóm glucocorticoid (hormone vỏ thượng thận); ở loài gặm nhấm là corticosterone',31,I);
