Z(45,5,KE,'Dùng lâu, não tự chỉnh; ngừng thì cân lệch','Ví dụ với rượu. Bên đỏ là kích thích, bên xanh là ức chế.','Nguồn: [S1]. Cái cân là so sánh của bộ slide, không phải số đo');
[['Bình thường','hai bên cân nhau',0,90,90,0],['Uống rượu','GABA mạnh hơn, glutamate yếu đi: an thần',1,70,90,1],['Uống lâu ngày','não bù: NMDA nhạy hơn, thụ thể GABA kém nhạy',0,120,60,1],['Ngừng rượu','phần bù còn đó: não bị kích thích, đặc trưng của cai',-1,120,60,0]].forEach(([a,b,t,g,h,r],i)=>{const x=96+i*442,w=402,d=t*36,y=560;R(x,230,w,700,i>2?'#FFF1CB':W,{sh:8});T(x+10,244,w-20,60,(i+1)+'. '+a,36,I,{b:1,c:1});
GG(x+161,y+6,80,110,I,{s:0});L(x+44,y-d,x+358,y+d,I,12);
R(x+100-g/2,y-8-d*.7-g,g,g,CC[0],{r:10});R(x+302-h/2,y-8+d*.7-h,h,h,CC[1],{r:10});if(r)B(x+247,y-70+d*.7-h,110,54,'#FFE08A','rượu',28);
T(x+20,700,w-40,210,b,33,I,{b:1,c:1});if(i<3)GG(x+w-2,535,46,60,I,{a:90,s:0})});
