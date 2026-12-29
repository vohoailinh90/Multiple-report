Q(8,2,0,'Khác hẳn trò chuyện thường ngày','[S1]');
TH2(96,190,840,570,XA,'Thường ngày: có chọn lọc');TH2(984,190,840,570,HG,'Ở đây: nói hết');
[['chuyện vụn','bỏ'],['chuyện ngượng','giấu'],['lạc đề','kéo về']].forEach(([a,b],i)=>{const y=310+i*146;B(130,y,380,116,NE,a,42,I,{r:24});AR(524,y+58,590,y+58,GO,14);B(606,y,290,116,XA,b,42,I,{r:24})});
tung(1180,740,1.1,{m:1,g:8,r:[100,-230]});
['“Chẳng liên quan”','“Vớ vẩn”'].forEach((t,i)=>{B(1370,320+i*200,410,110,NE,t,42,I,{r:50});L(1390,375+i*200,1760,375+i*200,DO,9)});D(1370,450,410,60,'đừng nghe theo',38,X[2]);D(1370,650,410,80,'cứ nói ra',50,X[2]);
TB('Lời dặn duy nhất: đừng bỏ gì,\nnhất là điều bạn không muốn nói [S1].',HG);
