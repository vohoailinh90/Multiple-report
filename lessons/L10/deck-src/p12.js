S('PAGE',12,D,CH[0],c1,'Một chất ghé nhiều bến cảm xúc','Đọc theo hàng ngang: mỗi chất là một tuyến thư chạy qua nhiều cảm xúc.','Nguồn: [S3]; vasopressin và gắn đôi [S2]; không một đối một [S2]',{k:1});
const e=[['Thích',1],['Chăm con',1],['Gắn đôi',1],['Giận',-1],['Đau buồn',-1]],X=i=>560+i*260;
e.forEach(([t,m],i)=>{face(X(i)-48,226,96,W,m);T(X(i)-125,326,250,50,t,34,W,{b:1,c:1});L(X(i),384,X(i),830,'#3F6A70',5,{d:1})});
const q=[['Opioid nội sinh',OP,I,460,[[0,'+'],[1,'+'],[3,'−'],[4,'−']]],['Vasopressin',VA,I,620,[[2,'+'],[3,'?']]],['Testosterone',TE,W,780,[[3,'?'],[4,'−']]]];
q.forEach(([t,f,c,y,s])=>{const p=s.map(z=>X(z[0]));const lc=f==TE?'#D9688A':f;L(330,y,Math.max(...p),y,lc,16);env(96,y-72,234,f,t,28,c,{s:f==TE?W:I});s.forEach(([i,k])=>{E(X(i)-38,y-38,76,76,k=='−'?Y:W,{s:lc,w:10});T(X(i)-38,y-40,76,76,k,46,I,{b:1,c:1})})});
[['+',W,'có tham gia'],['?',W,'có thể tham gia'],['−',Y,'ức chế hoặc làm giảm']].forEach(([k,f,t],i)=>{const x=560+[0,270,590][i];E(x,852,52,52,f);T(x,850,52,52,k,34,I,{b:1,c:1});T(x+64,850,400,54,t,28,'#D6E8E5')});
T(96,866,430,76,'Không có quan hệ một đối một giữa hormone và hành vi',28,Y,{b:1});
