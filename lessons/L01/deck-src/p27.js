S('PAGE',27,KEM,C3,X3,'Bốn tuyến hóa chất tỏa từ thân não lên não trước','Chất dẫn truyền: hóa chất nơron dùng để nhắn cho nhau. Hồ sơ từng chất ở L03.','Nguồn: [S4][S13][S15]');
R(96,222,1728,140,'#DDE8FB',{s:CG[5],r:50});
const d=[['Nhân raphe','Cầu não và phần trên thân não','Serotonin','Lan rộng lên não trước',4],['Locus coeruleus','Vùng cầu não','Noradrenaline','Nhiều đích ở não trước',4],['Chất đen và VTA','Não giữa','Dopamine','Thể vân, nhân accumbens',2],['Nhân cholinergic','Chỗ nối cầu não và não giữa','Acetylcholine','Nơron đồi thị chiếu lên vỏ',1]];
d.forEach(([a,b,c,e,n],i)=>{const x=300+i*440;
for(let j=0;j<n;j++){const u=x+(j-(n-1)/2)*(n>2?96:150);tu([x,690,x,620,u,500,u,410],HC[i],12);L(u,408,u,392,I,12,{a:1,z:40})}
T(x-200,232,400,120,e,33,I,{b:1,c:1});E(x-62,558,124,124,HC[i],{w:7});T(x-62,558,124,124,'SNDA'[i],60,I,{b:1,c:1});
R(x-204,720,408,220,W,{sh:8});R(x-204,720,408,60,HC[i]);T(x-196,722,392,56,c,32,I,{b:1,c:1});T(x-190,788,380,54,a,34,I,{b:1,c:1});T(x-190,846,380,86,b,30,I,{c:1,t:1})});
