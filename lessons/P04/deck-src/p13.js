Q(13,2,0,'Vì sao là 100 µH?','Ví dụ tự tính, cùng mạch. Nhẹ quá thì giật, nặng quá thì cồng kềnh.','[S4]');V4(0);
[['10 µH: nhẹ quá',LD,DS,'giật tới gần 0,9 A,\ncó lúc hết dòng'],['100 µH: vừa đủ',LX,U,'từ 0,1 tới 0,3 A'],['1.000 µH: nặng quá',KL,OT,'rất êm, nhưng\nto và đắt']].forEach(([t,f,c,s],i)=>{const x=96+i*584,g=x+40,w=300,h=330,y=330,q=v=>y+h-h*v;PN(x,222,560,560);HS(x,222,560,t,f,c);
HE(g,y,w,h);L(g,q(.2),g+w,q(.2),U,6,{d:1});const e=[[[0,0],[.19,.88],[.45,0],[1,0]],[[0,.1],[.417,.3],[1,.1]],[[0,.19],[.417,.21],[1,.19]]][i],p=[];for(let k=0;k<2;k++)for(const [a,b] of e)p.push(g+(k+a)*w/2,q(b));PL(p,BL,13);
CO(x+455,[590,560,520][i],[.38,.55,.7][i]);D(x+10,672,540,96,s,38,c);if(i<2)Z(g+w-50,q(.2)-60,130,50,'0,2 A',32,U)});
BR('Vừa đủ nặng để dòng chảy liền mạch lúc máy bận.',50,Y);
