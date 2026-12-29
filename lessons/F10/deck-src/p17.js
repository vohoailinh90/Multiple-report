Q(17,5,1,'Người ta có nói hết không? Không','[S4]');
R(96,190,1000,570,W,{r:28});R(96,190,1000,90,XA,{r:28});D(96,190,1000,90,'Cứ 100 người từng đi trị liệu',46);
for(let i=0;i<100;i++){const x=180+(i%20)*42,y=310+Math.floor(i/20)*62;E(x,y,34,34,i<93?'#8F87A8':'#EFECF5',{w:3})}
D(96,635,1000,110,'93 người nhận: có lúc nói dối\nnhà trị liệu',44,X[5]);
[['muốn lịch sự',190],['sợ người ta buồn',384],['chuyện ấy khó nói',578]].forEach(([t,y])=>{R(1130,y,694,182,W,{r:28});Z(1330,y,480,182,t,46)});
ai(1230,366,.44,{m:2});ha(1230,560,.44,{m:3});ai(1230,754,.44,{m:0,l:[-62,-305]});
TB('Khảo sát 547 người [S4].\n“Nói hết” là một cái đích, hiếm ai tới được.',XA);
