Q(19,5,1,'Gật đầu thì lời đoán có đúng không?','[S6]');
[['1. Trả lời','160 người ghi\ný kiến của mình'],['2. Bị đổi lén','vài câu thành\ný ngược lại'],['3. Cứ thế bênh','7 trên 10 người\nđể lọt ít nhất một chỗ']].forEach(([a,b],i)=>{const x=96+i*592;TH2(x,190,544,570,XA,a,46);D(x+8,620,528,130,b,42)});
const to=(x,y,a,b)=>{R(x,y,210,250,NE,{r:10});B(x+20,y+30,170,80,a?'#C9EFD6':'#FFE0D6',a?'nên':'không',34,I,{r:12});B(x+20,y+140,170,80,b?'#C9EFD6':'#FFE0D6',b?'nên':'không',34,I,{r:12})};
ai(220,610,.8,{m:0,g:8,r:[96,-190]});to(370,320,1,0);
to(720,320,1,0);to(990,320,0,1);AR(938,445,982,445,DO,12);
ai(1400,610,.8,{m:1,g:8,r:[96,-210]});to(1570,320,0,1);
[0,1].forEach(i=>AR(648+i*592,440,666+i*592,440,GO,10));
TB('Nhiều người còn bênh cái ý vốn không phải của mình [S6].\nVậy gật hay lắc đều chưa đủ để biết lời đoán đúng.',XA,44);
