Q(16,6,0,'Thử với chuyện anh Phong đổi việc','','Anh Phong 41 tuổi, thợ điện, cũng do bài đặt ra. Trả lời rồi sang trang');
const t=['Tháng đầu:\nkhen sếp hết lời','Tháng thứ ba: bị góp ý,\nthấy như bị coi thường','Tháng thứ sáu:\ncãi rồi nghỉ'];
t.forEach((s,i)=>{const x=96+i*592;R(x,212,544,400,TR,{r:28});phong(x+170,490,.68,{m:[2,0,3][i],g:8,r:i==2?[100,-230]:0});sep(x+390,490,.68,{m:[2,1,3][i],g:-8});D(x+6,498,532,108,s,38);if(i<2)AR(x+552,350,x+574,350,I,12)});
B(96,636,1728,84,W,'Đây là lần thứ ba. Hồi nhỏ, bố hay chê anh trước mặt khách.',40,I,{r:24});
[['VÒNG','chuyện gì\nquay lại?',HG],['RÃNH','lối cũ có thể\ntừ đâu?',O2],['LÁI','lần sau thử\ngì khác?',GB],['?','có lý do nào\nkhông phải do anh?',XA]].forEach(([a,b,f],i)=>{const x=96+i*438;R(x,744,414,190,W,{r:24});R(x,744,414,66,f,{r:24});D(x,744,414,66,a,40);D(x+4,814,406,116,b,38)});
