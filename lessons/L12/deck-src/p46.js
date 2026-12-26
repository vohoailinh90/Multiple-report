S('PAGE',46,DEM,'NGUỒN THAM KHẢO',X1,'Nguồn tham khảo','Bấm vào tên màu xanh để mở. Có bài báo chỉ được đọc phần tóm tắt.','Tên rút gọn; tên đầy đủ ở bài viết',{k:1});
const D='https://doi.org/',O='https://rotel.pressbooks.pub/biologicalpsychology/chapter/',a=`Hove & Martinez, mục 12.1|${O}biopsychology-of-psychological-disorders-overview/|Biological Psychology, 2024
Hove & Martinez, mục 12.3|${O}mood-disorders-depression-and-bipolar-disorder/|Biological Psychology, 2024
Hove & Martinez, mục 12.4|${O}anxiety/|Biological Psychology, 2024
Hove & Martinez, mục 12.6|${O}post-traumatic-stress-disorder/|Biological Psychology, 2024
Moncrieff và cộng sự|${D}10.1038/s41380-022-01661-0|Molecular Psychiatry, 2022
Jauhar, Cowen, Browning|${D}10.1177/02698811231161813|Journal of Psychopharmacology, 2023
Harmer, Duman, Cowen|${D}10.1016/S2215-0366%2817%2930015-9|The Lancet Psychiatry, 2017
Duman, Aghajanian|${D}10.1126/science.1222939|Science, 2012
Price, Drevets|${D}10.1038/npp.2009.104|Neuropsychopharmacology, 2010
Phillips, Swartz|${D}10.1176/appi.ajp.2014.13081008|Am. J. Psychiatry, 2014
Etkin, Wager|${D}10.1176/appi.ajp.2007.07030504|Am. J. Psychiatry, 2007
Shin, Liberzon|${D}10.1038/npp.2009.83|Neuropsychopharmacology, 2010
Gauthier, Nuss|${D}10.2147/NDT.S58841|Neuropsychiatric Dis. Treat., 2015
Shin, Rauch, Pitman|${D}10.1196/annals.1364.007|Annals of the NY Acad. Sci., 2006
Rauch, Shin, Phelps|${D}10.1016/j.biopsych.2006.06.004|Biological Psychiatry, 2006
Kessler và cộng sự|${D}10.1001/archpsyc.62.6.593|Arch. Gen. Psychiatry, 2005
WHO: Trầm cảm|https://www.who.int/news-room/fact-sheets/detail/depression|Trang thông tin
NIMH: PTSD|https://www.nimh.nih.gov/health/topics/post-traumatic-stress-disorder-ptsd|Trang thông tin`.split('\n');
a.forEach((s,i)=>{const [t,u,b]=s.split('|'),x=96+(i/6|0)*584,y=218+i%6*121;R(x,y,560,110,W,{r:10,s:0});T(x+12,y+10,78,90,'S'+(i+1),32,I,{b:1,c:1});H(x+100,y+8,448,48,`<a href="${u}" style="color:#1D4FB8;text-decoration:underline">${t}</a>`,30,'#1D4FB8');T(x+100,y+56,448,44,b,25)});
