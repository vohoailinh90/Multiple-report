Q(16,4,0,'Khoảng 15 trong 100 người “nhớ” chuyện không có','[S8]');
R(96,190,900,570,W,{r:28});for(let i=0;i<100;i++)E(136+i%20*41,240+Math.floor(i/20)*76,32,32,i%20<3?DO:'#D9D3E0',{w:3});D(96,630,900,120,'mỗi chấm là một người, tính gộp\nnhiều thí nghiệm',36);
R(1030,190,794,570,W,{r:28});R(1030,190,794,90,XA,{r:28});D(1030,190,794,90,'Cách thử',50);[['1','Kể một việc hồi nhỏ,\nthật ra chưa từng có'],['2','Để họ thử nhớ lại'],['3','Có người thấy như thật:\nký ức sai']].forEach(([n,t],i)=>{const y=306+i*150;E(1060,y+12,90,90,MO);D(1060,y+12,90,90,n,48);Z(1180,y,630,120,t,42)});
TB('Rõ mồn một vẫn có thể sai. Nhưng phần lớn không mắc,\nnên đừng vội nói ai nhớ muộn cũng là tưởng tượng [S8].',MO,44);
