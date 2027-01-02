Q(25,6,1,'Ba tai nạn, ba người ra tay','Cùng một đường vào, mỗi lần một người gác làm việc.','');
['Cắm ngược','Chập','Vọt áp'].forEach((t,k)=>{const y=210+k*244,m=y+112;R(96,y,1728,226,W,{s:W});R(96,y,260,226,F3[k],{s:W});D(96,y,260,226,t.replace(' ','\n'),46);L(380,m,1250,m,k==1?XA:I,10);
[470,665,860,1055].forEach((x,i)=>{const on=i==[2,1,3][k];R(x-88,y+18,176,190,on?F4[i]:'#E6EBEC',{w:on?8:4,s:on?I:XA,r:16});G4(i,x,i==2?m+4:i==3?m:m,.52,k==0&&i==2||k==1&&i==1||k==2&&i==3)});
MA(1200,y+44,140,k==2);if(k==1){NV(1168,m+66,50);X2(1168,m,16,10)}Z(1380,y+14,430,96,['cửa đóng','cầu chì đứt','van xả mở'][k],48,[X[2],X[3],VO][k]);Z(1380,y+110,430,100,['không ai hy sinh:\nđổi đúng cục nguồn','sửa chỗ chập,\nthay cầu chì','không ai hy sinh:\nchạy tiếp'][k],36)});
