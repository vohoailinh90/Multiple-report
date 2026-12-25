S('PAGE',50,SAN,'NGUỒN THAM KHẢO',X1,'Nguồn tham khảo','Bấm vào tên để mở. [S4] đến [S9] chỉ được đọc phần tóm tắt.','Tên rút gọn; tên gốc đầy đủ ở bài viết',{k:1});
const D='https://doi.org/',H1='https://rotel.pressbooks.pub/biologicalpsychology/';
const a=(u,t)=>`<a href="${u}" style="color:#1D4FB8;text-decoration:underline">${t}</a>`;
const y='chỉ đọc tóm tắt',NR='Nature Reviews Neuroscience, ';
[[H1+'chapter/the-brain/','Hove, Martinez: Biological Psychology, mục 2.6',a(H1,'Mục lục sách')+' (ROTEL Pressbooks, 2024)'],
[H1+'chapter/historical-methods-studies-of-brain-damage-in-humans/','Hove, Martinez: Biological Psychology, mục 4.2','Studies of Brain Damage in Humans, 2024'],
['https://bps.org.uk/psychologist/phineas-gage-unravelling-myth','Macmillan: Phineas Gage, Unravelling the myth','The Psychologist, 2008'],
[D+'10.1146/annurev.neuro.24.1.167','Miller, Cohen: An integrative theory of…','Annual Review of Neuroscience, 2001, '+y],
[D+'10.1146/annurev-psych-113011-143750','Diamond: Executive functions','Annual Review of Psychology, 2013, '+y],
[D+'10.1006/cogp.1999.0734','Miyake và cộng sự: The unity and diversity of…','Cognitive Psychology, 2000, '+y],
[D+'10.1016/j.tics.2004.02.010','Aron, Robbins, Poldrack: Inhibition and the…','Trends in Cognitive Sciences, 2004, '+y],
[D+'10.1038/nrn2648','Arnsten: Stress signalling pathways that…',NR+'2009, '+y],
[D+'10.1038/nrn1723','Gazzaniga: Forty-five years of split-brain…',NR+'2005, '+y],
[D+'10.1371/journal.pone.0071275','Nielsen và cộng sự: Left-brain vs. right-brain…','PLOS ONE, 2013, đọc tóm tắt, mở đầu, thảo luận']].forEach((h,i)=>{const x=96+(i/5|0)*872,y=226+i%5*145;R(x,y,856,132,W,{r:14,s:0});R(x,y,104,132,CO,{r:14,s:0});T(x,y,104,132,'S'+(i+1),36,I,{b:1,c:1});H(x+122,y+14,724,52,a(h[0],h[1]),28,'#1D4FB8');H(x+122,y+68,724,48,h[2],25,I)});
