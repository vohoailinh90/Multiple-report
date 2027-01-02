Q(15,3,0,'Bơm bị kẹt: việc này cầu chì không lo nổi','Dòng khoảng 5 A: vượt con số in, nhưng chưa đủ để đứt nhanh.','[S6]');V4(1);
PN(96,222,560,560,LD);HS(96,222,560,'Bơm kẹt',F3[1],I,50);BM(376,500,100);X2(376,500,70,20);D(106,640,540,110,'khoảng 5 A',64,DS);
PN(680,222,560,560);HS(680,222,560,'Cầu chì 3,15 A',F4[1],I,50);FU(960,480,1.5,0);D(690,600,540,160,'vài phút, có khi cả giờ\nmới đứt; bơm đã nóng cháy',40);
PN(1264,222,560,560,LX);HS(1264,222,560,'Con chip',U,W,50);IC(1444,400,200,160,'CHIP',46);D(1274,600,540,160,'đo dòng\nrồi tự ngắt bơm',46,U);
AR(640,480,690,480,I,14);AR(1224,480,1274,480,I,14);
BR('Mỗi người gác một việc. Chuyện con chip ở một bài sau.',48);
