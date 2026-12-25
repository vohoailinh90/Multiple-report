S('PAGE',50,SAN,'NGUỒN THAM KHẢO',X1,'Nguồn tham khảo','Bấm vào tên để mở. [S4] đến [S9] chỉ được đọc phần tóm tắt.','Tên rút gọn; tên gốc đầy đủ ở bài viết',{k:1});
const D='https://doi.org/',H1='https://rotel.pressbooks.pub/biologicalpsychology/';
const a=(u,t)=>`<a href="${u}" style="color:#1D4FB8;text-decoration:underline">${t}</a>`;
const r=[a(H1+'chapter/the-brain/','Hove & Martinez, Biological Psychology, mục 2.6 The Brain, 2024')+' · '+a(H1,'mục lục sách'),
a(H1+'chapter/historical-methods-studies-of-brain-damage-in-humans/','Hove & Martinez, Biological Psychology, mục 4.2 Studies of Brain Damage, 2024'),
a('https://bps.org.uk/psychologist/phineas-gage-unravelling-myth','Macmillan, Phineas Gage: Unravelling the myth, The Psychologist, 2008'),
a(D+'10.1146/annurev.neuro.24.1.167','Miller & Cohen, An integrative theory of prefrontal cortex function, 2001 (tóm tắt)'),
a(D+'10.1146/annurev-psych-113011-143750','Diamond, Executive functions, 2013 (tóm tắt)'),
a(D+'10.1006/cogp.1999.0734','Miyake và cộng sự, The unity and diversity of executive functions, 2000 (tóm tắt)'),
a(D+'10.1016/j.tics.2004.02.010','Aron, Robbins, Poldrack, Inhibition and the right inferior frontal cortex, 2004 (tóm tắt)'),
a(D+'10.1038/nrn2648','Arnsten, Stress signalling pathways that impair prefrontal cortex, 2009 (tóm tắt)'),
a(D+'10.1038/nrn1723','Gazzaniga, Forty-five years of split-brain research, 2005 (tóm tắt)'),
a(D+'10.1371/journal.pone.0071275','Nielsen và cộng sự, Left-brain vs. right-brain hypothesis, PLOS ONE, 2013 (tóm tắt, mở đầu, thảo luận)')];
r.forEach((h,i)=>{const x=96+(i/5|0)*872,y=226+i%5*145;R(x,y,856,132,W,{r:14,s:0});R(x,y,104,132,CO,{r:14,s:0});T(x,y,104,132,'S'+(i+1),36,I,{b:1,c:1});H(x+122,y+8,716,116,h,28,'#1D4FB8')});
