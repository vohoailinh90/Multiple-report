S('PAGE',49,I,'NGUỒN THAM KHẢO',X1,'Nguồn tham khảo','Bấm vào tên màu xanh để mở. S1–S4 đọc toàn văn; S5–S18 đọc phần tóm tắt.','Tên rút gọn; tên gốc đầy đủ ở bài viết',{k:1});
const D='https://doi.org/',O='https://rotel.pressbooks.pub/biologicalpsychology/chapter/8-',a=`Hove & Martinez, mục 8.2|${O}2-types-of-memory/|Biological Psychology, 2024
Hove & Martinez, mục 8.3|${O}3-brain-structures-in-memory/|Biological Psychology, 2024
Hove & Martinez, mục 8.5|${O}5-stages-of-memory/|Biological Psychology, 2024
Hove & Martinez, mục 8.6|${O}6-memory-reconsolidation-new-views-and-applications/|Biological Psychology, 2024
McGaugh, 2004|${D}10.1146/annurev.neuro.27.070203.144157|Annual Review of Neuroscience
Roozendaal và cs., 2009|${D}10.1038/nrn2651|Nature Reviews Neuroscience
Phelps, 2004|${D}10.1016/j.conb.2004.03.015|Current Opinion in Neurobiology
Frankland & Bontempi, 2005|${D}10.1038/nrn1607|Nature Reviews Neuroscience
Cahill và cs., 1994|${D}10.1038/371702a0|Nature: propranolol và truyện xúc động
Milad & Quirk, 2002|${D}10.1038/nature01138|Nature: dập tắt ở chuột
Phelps và cs., 2004|${D}10.1016/j.neuron.2004.08.042|Neuron: dập tắt ở người
Nader và cs., 2000|${D}10.1038/35021052|Nature: tái củng cố ở chuột
Schiller và cs., 2009|${D}10.1038/nature08637|Nature (thường dẫn 2010). |Phụ lục 2018|${D}10.1038/s41586-018-0405-7
Chalkia và cs., 2020|${D}10.1016/j.cortex.2020.03.031|Cortex: báo cáo kiểm chứng
Kindt và cs., 2009|${D}10.1038/nn.2271|Nature Neuroscience
Talarico & Rubin, 2003|${D}10.1111/1467-9280.02453|Psychological Science: vụ 11/9
Hirst và cs., 2015|${D}10.1037/xge0000055|J. Exp. Psychology: General
Pigeon và cs., 2022|${D}10.1503/jpn.210057|Và: |Muravieva & Alberini, 2010|${D}10.1101/lm.1794710`.split('\n');
const k=(u,t)=>`<a href="${u}" style="color:#1D4FB8;text-decoration:underline">${t}</a>`;
a.forEach((s,i)=>{const [t,u,b,t2,u2]=s.split('|'),x=96+(i/6|0)*584,y=218+i%6*121;R(x,y,560,110,W,{r:10,s:0});T(x+12,y+10,78,90,'S'+(i+1),32,I,{b:1,c:1});H(x+100,y+8,448,48,k(u,t),29,'#1D4FB8');H(x+100,y+56,448,44,b+(t2?k(u2,t2):''),23,I)});
