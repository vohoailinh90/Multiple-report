Q(11,3,1,'Bốn kiểu khựng hay gặp','[S2]');
[['“Đầu tôi\ntrống rỗng.”',0],['“Nhiều chuyện quá,\nkhông biết kể gì.”',1],['“Chuyện nhỏ lắm,\nkhông đáng nói.”',2],['“Dính tới người khác,\ntôi không kể được.”',3]].forEach(([t,k])=>{const x=96+(k%2)*876,y=190+(k>1?290:0);R(x,y,852,270,W,{r:28});R(x,y,250,270,O2,{r:28});Z(x+280,y,560,270,t,46);
[()=>{ai(x+125,y+262,.66,{m:0,l:[-60,-120]});},()=>{ai(x+125,y+262,.66,{m:1,l:[-62,-305],r:[62,-305]})},()=>{ai(x+100,y+262,.66,{m:0,r:[80,-190]});E(x+172,y+100,24,24,DO)},()=>{ai(x+80,y+262,.6,{m:0});hoa(x+175,y+262,.6,{m:0})}][k]()});
TB('Nói tới chỗ khó thì ai cũng có lúc như vậy.\nFreud coi đây là phần việc quan trọng nhất [S2].',O2);
