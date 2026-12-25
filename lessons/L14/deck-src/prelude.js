const ID='L14',N=44;
const tri=(x,y,w,h,f,o={})=>{const t=(o.a||0)*Math.PI/180,X=w/.866,Y=h/.75;G(x+w/2-h/6*Math.sin(t)-X/2,y+h/2+h/6*Math.cos(t)-Y/2,X,Y,3,f,o)};// Moda vẽ tam giác nội tiếp khung: bù kích thước
const GR='#1B7F4B',OR='#C2410C',BL='#1D5FBF',PU='#7A3FB0',gl='#BFE5C8',ol='#FFD0AE',bl='#BBD5FA',ul='#DCC6F2',Y='#FFD24A',GY='#D5DEDB',BR='#A56A3C',D='#0C2B30',DP='#17444B',LG='#E6F4E6',LO='#FDEEE1',LB='#E4EEFB',LP='#F2EAFB',HL='#B3246B',hl='#F9C9DC',YL='#FFF0B8',TL='#2B6B70',tl='#CFE6E6',CR='#F7F3E8';
const C1='CHƯƠNG 1 · DỰNG NÃO, CẮT TỈA VÀ TÍNH DẺO',C2='CHƯƠNG 2 · GIAI ĐOẠN NHẠY CẢM VÀ VỊ THÀNH NIÊN',C3='CHƯƠNG 3 · MÔI TRƯỜNG VÀ TUỔI TRƯỞNG THÀNH',C4='CHƯƠNG 4 · HIỂU LẦM VÀ ĐIỀU CẦN NHỚ';
// crown = brain-shaped tree top centred at x,y, width w
const crown=(x,y,w,c,o={})=>{const q=[[-.28,.08,.44],[-.13,-.13,.48],[.16,-.13,.46],[.3,.07,.42],[.02,.13,.5]],z={w:o.w||Math.max(3,w/70),s:o.s,d:o.d};for(const [a,b,k] of q)E(x+(a-k/2)*w,y+(b-k*.42)*w,k*w,k*.84*w,c,z);if(!o.d){E(x-.36*w,y-.24*w,.72*w,.5*w,c,{s:0});if(w>150)for(const [a,b,r,f,t] of [[-.2,.02,.13,180,330],[.03,-.1,.12,150,300],[.2,.06,.12,200,350],[-.02,.17,.12,190,330]]){const p=[];for(let i=0;i<7;i++){const h=(f+(t-f)*i/6)*Math.PI/180;p.push(x+a*w+r*w*Math.cos(h),y+b*w+r*w*Math.sin(h))}PL(p,o.g||I,z.w)}}};
const tree=(x,y,h,c=GR,o={})=>{const t=h*.055;R(x-t,y-h*.42,2*t,h*.42,BR,{r:4,w:o.w||Math.max(3,h/70),s:o.s});crown(x,y-h*.68,h*.8,c,o)};
const tok=(x,y,k)=>{const f=(x-116)/380,r=14+16*f;R(x-3,990,6,22,BR,{s:0,r:2});if(f>.25){E(x-r*.95,984-r*.6,r,r,k?'#6CC98C':GR,{s:0});E(x-r*.05,984-r*.6,r,r,k?'#6CC98C':GR,{s:0})}E(x-r/2,976-r*.35,r,r,k?'#6CC98C':GR,{s:0})};
const tag=(t,k=0,x=1824,y=26)=>{const w=t.length*16+44;R(x-w,y,w,42,[W,Y,GY,Y][k],{w:4,r:21,d:k==1});T(x-w,y,w,42,t,22,I,{b:1,c:1})};
const nr=(x,y,r,c=Y,o={})=>{for(let i=0;i<6;i++){const a=i*Math.PI/3+.3;L(x+r*.8*Math.cos(a),y+r*.8*Math.sin(a),x+r*1.6*Math.cos(a),y+r*1.6*Math.sin(a),o.l||I,Math.max(3,r/6))}E(x-r,y-r,2*r,2*r,c,{w:4,d:o.d,s:o.s});E(x-r*.3,y-r*.3,r*.6,r*.6,o.s||I,{s:0})};
const per=(x,y,h,c,o={})=>{R(x-h*.22,y-h*.62,h*.44,h*.62,c,{r:h*.16,w:o.w||4,d:o.d,s:o.s});E(x-h*.17,y-h,h*.34,h*.34,c,{w:o.w||4,d:o.d,s:o.s})};
const cv=(f,a,b,c,w,o={},n=26)=>{const p=[];for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;p.push(x,f(x))}PL(p,c,w,o)};
const mg=(x,y,r,c=W,o={})=>{L(x+r*.7,y+r*.7,x+r*1.6,y+r*1.6,o.s||I,r*.28);E(x-r,y-r,2*r,2*r,c,{w:r*.16,s:o.s})};
const win=(x,y,w,h,k,c=OR)=>{R(x,y,w,h,'#CDEBFA',{r:8,w:6});const q=(1-k)*w/2;if(q>4){R(x,y,q,h,c,{r:4,w:5});R(x+w-q,y,q,h,c,{r:4,w:5})}R(x-14,y+h-4,w+28,20,BR,{r:4,w:5})};
