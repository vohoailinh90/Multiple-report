Q(4,1,2,'Vạch nào cũng ghi ngày, không vạch nào ghi “kém”','Ngày trên vạch là do bài đặt ra',"123");
tr(110,190,670,[[700,'12/5, lên ba'],[610,'12/5, lên bốn'],[525,'12/5, lên năm'],[440,'12/5, lên sáu']],{w:84,z:40,t:290});
Z(230,196,330,120,'Khung cửa\nnhà Bình',44,X[1]);D(560,466,260,60,'Con gái Bình',38);
be(690,860,1.45,HO,{b:1,l:[-56,-64],r:[56,-64]});
R(850,200,974,180,'#FFD9B8',{r:26,sh:8});bi(976,368,.43,{m:3,g:6});Z(1100,210,700,160,'Sáng nay ở kho, Bình\ncũng vừa bị đo một lần.',48);
[['Mình đang đứng cạnh ai,\nđo bằng thước nào?'],['Mình hiểu cái vạch ấy\nra sao?'],['Rồi mình làm gì tiếp?']].forEach(([t],i)=>{const y=424+i*140;R(850,y,974,122,W,{r:24});R(850,y,230,122,BC[i][1],{r:24});D(850,y,230,122,BC[i][0],52);Z(1116,y+4,690,114,t,42)});
