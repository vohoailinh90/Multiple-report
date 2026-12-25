S('PAGE',45,D,'NGUỒN THAM KHẢO',W,'18 nguồn: 6 mục giáo trình, 12 bài báo','Bấm vào tên để mở. Với phần lớn bài báo, bài học chỉ dựa vào phần tóm tắt.','',{k:1,cx:I});
const a='https://rotel.pressbooks.pub/biologicalpsychology/chapter/',d='https://doi.org/';
env(96,226,540,Y,'',0,I,{s:W});R(96,400,540,530,W,{s:W});R(684,226,1140,704,W,{s:W});
T(116,410,500,110,'Hove & Martinez, Biological Psychology, 2024',30,I,{b:1});T(708,238,1090,54,'Bài báo khoa học (DOI)',32,I,{b:1});
const l=(x,y,w,n,t,u)=>H(x,y,w,60,`<a href="${u}" style="color:#1D4ED8;text-decoration:underline">[S${n}] ${t}</a>`,26,'#1D4ED8');
[['Mục 6.1, hormone và hành vi','introduction-5/'],
['Mục 6.4, gây hấn, chăm con','parental-behaviors/'],
['Mục 10.2, cảm xúc cơ bản','basic-emotions/'],
['Mục 12.3, rối loạn khí sắc','mood-disorders-depression-and-bipolar-disorder/'],
['Mục 12.4, lo âu','anxiety/'],
['Mục 5.5, tác động của thuốc','how-drugs-affect-neurotransmitters/']].forEach(([t,u],i)=>l(116,526+i*66,510,i+1,t,a+u));
[['Kosfeld, Nature, 2005','10.1038/nature03701'],
['Nave, Persp. Psychol. Sci., 2015','10.1177/1745691615600138'],
['Declerck, Nat. Hum. Behav., 2020','10.1038/s41562-020-0878-x'],
['Heinrichs, Biol. Psychiatry, 2003','10.1016/s0006-3223(03)00465-7'],
['Young & Wang, Nat. Neurosci., 2004','10.1038/nn1327'],
['Geniole, Horm. Behav., 2020','10.1016/j.yhbeh.2019.104644'],
['Berridge & Kringelbach, 2015','10.1016/j.neuron.2015.02.018'],
['McEwen, Physiol. Rev., 2007','10.1152/physrev.00041.2006'],
['de Quervain, Nat. Rev. Neuro., 2017','10.1038/nrn.2016.155'],
['Moncrieff, Mol. Psychiatry, 2022','10.1038/s41380-022-01661-0'],
['Jauhar, Mol. Psychiatry, 2023','10.1038/s41380-023-02095-y'],
['Lindquist, Behav. Brain Sci., 2012','10.1017/s0140525x11000446']].forEach(([t,u],i)=>l(708+(i/6|0)*560,306+i%6*102,540,i+7,t,d+u));
