// Massacote Tube • capa V3 do Short de Bob Esponja
// Rode com Node 24 e @napi-rs/canvas 1.2.1 numa pasta de trabalho.
// node capa.cjs cria a arte, o JPG, o PNG e as provas de leitura.
// node capa.cjs --letreiro exporta apenas o adesivo em PNG transparente.
// Os glifos e efeitos de label() foram desenhados para esta frase.
// Para outra chamada, ajuste o alfabeto e as métricas em createType().

const {createCanvas,Path2D}=require('@napi-rs/canvas'),fs=require('node:fs');
const W=1080,H=1920,K=2,canvas=createCanvas(W*K,H*K),c=canvas.getContext('2d');
c.scale(K,K); c.lineJoin='round';c.lineCap='round';
let seed=8492;function r(){seed=seed*16807%2147483647;return seed/2147483647} const rn=(n=1)=>(r()*2-1)*n,range=(a,b)=>a+r()*(b-a),rad=x=>x*Math.PI/180;
const ink='#21102a',black='#180a1b',white='#fffcf4',berry='#670a39';
function png(f,w){let t=createCanvas(w,Math.round(w*16/9)),d=t.getContext('2d');d.imageSmoothingQuality='high';d.drawImage(canvas,0,0,t.width,t.height);fs.writeFileSync(f+'.png',t.toBuffer('image/png'))}
function g(x,y,z,w,...colors){let grad=c.createLinearGradient(x,y,z,w);colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v));return grad}
function oval(x,y,w,h,deg=0){let p=new Path2D();p.ellipse(x,y,w,h,rad(deg),0,Math.PI*2);p.closePath();return p}
function curve(p){return typeof p==='string'?new Path2D(p):p}
function clip(p,fn){c.save();c.clip(curve(p),'evenodd');fn();c.restore()}
function move(x,y,deg,fn){c.save();c.translate(x,y);c.rotate(rad(deg));fn();c.restore()}
function texture(off,ang,step){
 let s=createCanvas(740,740),d=s.getContext('2d');d.scale(2,2);d.translate(185,185);d.rotate(rad(ang));d.lineCap='round'
 for(let i=-290;i<290;i+=step*range(.35,1.65)){
   for(let j=-350;j<300;){
    let l=range(11,103),x=j+rn(5),y=i+rn(4); d.strokeStyle=r()<.633?'#fffefa':'#64022e68'; d.globalAlpha=range(.09,.38);d.lineWidth=range(.59,2.45);
    d.beginPath();d.moveTo(x,y);d.lineTo(x+l*.3,y+rn(2));d.lineTo(x+l,y+rn(8));d.stroke();j+=l*range(.46,1.14)
   }
 }
 let pat=c.createPattern(s,'repeat');pat.setTransform({a:.5,b:0,c:0,d:.5,e:off,f:0});return pat
}
const pat=[texture(0,-43,2.48),texture(0,25,3.7),texture(0,-51,2.1),texture(30,-22,1.9)];
function fill(path,color,tex=.82,style=0){
 let p=curve(path); c.fillStyle=color;c.fill(p,'evenodd');
 if(tex){if(['#fffefb','#ffffff','white'].includes(color)) tex*=.32;c.save();c.globalAlpha*=tex;c.fillStyle=pat[style];c.fill(p,'evenodd');c.globalAlpha*=.49;c.fillStyle=pat[1];c.fill(p,'evenodd');c.restore()}return p;
}
function line(p,color=ink,w=4,s=1){
 p=curve(p);c.save();c.strokeStyle=color;c.lineWidth=w;c.stroke(p);
 if(s){
  c.globalAlpha*=.81
  for(let i=0;i<3;i++){c.save();c.translate(rn(w*.91+2)*s,rn(w*.91+2)*s);c.lineWidth=range(1,2.5);c.stroke(p);c.restore()}
 }
 c.restore();return p;
}
function a(path,col,w=5,outline=ink,tex=.82,style=0){
 let p=fill(path,col,tex,style);if(w)line(p,outline,w);return p
}
function e(x,y,rx,ry,col,w=4,angle=0,outline=ink,tex=.85){return a(oval(x,y,rx,ry,angle),col,w,outline,tex)}
function sh(p,col,tex=.82,mode=0){return fill(p,col,tex,mode)}
function scratch(path,ang,dens,clr,width=1.7){
 let p=curve(path),[x,y,X,Y]=p.getBounds(),L=Math.hypot(Y-y,X-x);
 clip(p,()=>move((X+x)/2,(Y+y)/2,ang,()=>{
  c.strokeStyle=clr;
  for(let h=-L*.53;h<L*.53;h+=range(.38,1.5)*dens){
    let len=L*range(.19,.59);let xx=rn(L*.5)-len*.5;
    c.globalAlpha=range(.26,.95);c.lineWidth=range(.48,width);c.beginPath();c.moveTo(xx,h);c.quadraticCurveTo(xx+len*.45,h+rn(5),xx+len,h+rn(9));c.stroke()
  }
 }))
}
function spark(x,y,size){
 move(x,y,8,()=>{c.scale(size/20,size/20);sh('M0 -26 Q1 -3 18 0 Q2 1 0 26 Q-2 1 -18 0 Q-2 -2 0 -26 Z','#ffffff',0)})
}

function patrick(){
 const arm='#ff84ac',deep='#7d1747';
 let underside=a('M639 759 Q759 690 942 711 Q843 807 639 759Z',g(692,748,900,748,'#481466','#1b082b','#651b89'),6);
 let fig=a('M711 689 C719 809 679 848 638 948 Q610 1025 640 1099 Q585 1140 479 1104 L448 1207 Q562 1256 613 1210 Q582 1269 569 1417 L968 1422 Q969 1344 946 1268 Q963 1261 993 1219 Q1037 1150 951 1094 L894 1054 Q869 866 865 668Z',g(624,832,964,980,'#ff73a3','#ffa8bd','#ff839e','#ff7097','#df3b7d'),7,ink,.96,2)
 clip(fig,()=>{
 sh('M695 683 L941 638 L1008 768 Q757 704 673 830Z','#d5326e')
 sh('M878 688 L887 1011 L912 1075 Q976 1121 1008 1177 L1036 1026 L981 716Z','#ffcade')
 sh('M574 1069 Q744 1135 913 1071 Q838 1220 669 1184 L604 1379 L549 1303 L494 1288Z','#ce206a',.94)
 sh('M669 1174 Q816 1213 911 1145 L959 1259 L1020 1433 L540 1402 L628 1206Z',g(743,1160,738,1397,'#f2578c','#ff7298','#ffa7af','#f96789'))
 sh('M862 1118 Q832 1165 880 1216 Q893 1285 871 1387 L972 1301 L943 1213 L907 1104Z','#c0225d99')
 sh('M633 976 Q662 836 760 790 Q701 856 726 895 L895 920 L912 1080 Q776 1130 652 1114Z','#ffa6ad')
 scratch(fig,-56,2.7,'#fff9ec59',1.7)
 scratch(fig,24,3.7,'#97113b45')
 })
 line('M645 1094 Q679 1093 710 1115 M617 1202 Q632 1183 627 1164 M707 1272 Q767 1288 846 1272',deep,4)
 line('M717 1281 Q778 1296 833 1282','#ffe2dc',3)
 let skirt=a('M559 1341 Q765 1364 969 1297 L1004 1585 L543 1599 Z',g(586,1336,953,1531,'#b1de08','#d7ff21','#a1ef13','#68bd17'),7,ink,.93)
 clip(skirt,()=>{
 a('M555 1382 Q633 1357 649 1393 Q670 1433 632 1447 Q581 1454 621 1498 Q664 1539 679 1564 L509 1575Z',g(607,1384,631,1508,'#e894ff','#c151ec','#8427da'),5,'#4b1458')
 a('M838 1327 C812 1381 863 1398 896 1392 Q957 1378 937 1422 C897 1491 983 1488 1013 1448 L963 1250Z',g(864,1341,965,1466,'#9e35cb','#da78ff','#ac49ef'),5,'#541964')
 sh('M978 1286 Q958 1422 981 1584 L1088 1409Z','#49077181')
 line('M570 1354 Q772 1377 977 1305','#faffad',3)
 scratch(skirt,-40,2.4,'#f8fcf4a8',2.4)
 })
 // hand on hip
 let fin=a('M892 1052 Q1009 1097 1013 1164 Q1014 1212 955 1277 Q971 1296 957 1318 Q925 1340 882 1337 Q851 1333 855 1318 Q827 1300 849 1273 L909 1165 L854 1117',g(990,1180,894,1244,'#ff779a','#ffb8c7','#ff8aa3','#ef4280'),5.7,ink,.89)
 clip(fin,()=>{
 sh('M887 1162 Q942 1172 915 1199 L850 1318 Q831 1283 887 1162Z','#b4265e')
 sh('M891 1050 Q991 1111 1007 1179 L1026 1111Z','#ffdbd9')
 line('M985 1213 Q962 1251 943 1262 M909 1271 Q922 1277 947 1274 M856 1318 L867 1305 M884 1324 L892 1304','#85213f',3)
 })
 // broad pale chin and muzzle, facing left
 let chin=a('M672 899 C717 859 830 900 862 1003 Q888 1075 843 1110 Q773 1134 665 1104 C612 1082 599 1018 620 965 Q637 925 672 899Z',g(720,900,792,1122,'#ffc4b7','#ffe3c6','#ffcfbf','#ffb298'),5,'#5b1027',.68,3)
 clip(chin,()=>{
 sh('M627 953 Q602 1064 730 1108 Q833 1127 869 1051 L877 1141 L584 1156 L558 940Z','#ed647f')
 scratch(chin,-21,3.2,'#ffbc9760')
 })
 line('M613 991 Q604 1057 667 1104',ink,5)
 let smile=a('M651 947 Q760 983 830 931 C804 982 806 1026 696 1041 Q720 1014 703 980 L651 947Z',g(742,946,780,1044,'#180825','#48112e','#a01a43'),5,ink,.5)
 clip(smile,()=>{
 a('M679 951 Q739 967 818 934 Q795 966 774 967 L698 970Z','#fffff8',3,ink,.27)
 a('M704 1042 Q728 994 753 1007 Q782 977 799 1011 L793 1045Z','#ff5477',4,ink)
 line('M746 1018 L753 1006','#881d40',3)
 })
 sh('M672 902 Q732 879 804 936 Q737 969 642 942 Z','#ffdfbf',.61)
 line('M663 935 L641 945 Q759 976 829 931 M819 928 Q831 925 837 939',ink,5)
 line('M697 1042 L706 1049 M685 1055 Q705 1069 731 1053','#ad4c49',3)
 line('M644 926 Q665 899 700 898','#fff5e3',5)
 function eye(xx,yy,ang){
 move(xx,yy,ang,()=>{
 let path=oval(0,0,34,53)
 a(path,g(-5,-30,3,50,'#fff7eb','#fffefb','#ffd6da'),4,ink,.27)
 clip(path,()=>{
 e(-11,9,19,33,black,1,4,ink,.32)
 e(-16,1,5,7,'white',0,0,white,0)
 a('M-49 -69 L62 -63 L56 -23 Q17 -16 -48 -3Z',g(0,-51,10,-1,'#ee5786','#ffb3af'),5,ink,.75)
 })
 line('M-21 57 Q-3 68 13 58','#bf5257',2)
 })
 }
 eye(710,839,10);eye(794,827,5)
 sh('M681 785 Q694 744 736 769 Q700 762 681 785Z',ink,.65)
 sh('M758 753 C793 702 839 749 839 777 Q810 732 758 753Z',ink,.68)
 line('M779 742 Q808 732 827 750',ink,3)
 // little lavender bucket hat with a creased crown
 let hat=a('M636 764 Q661 731 688 701 L692 631 Q788 611 850 613 L889 659 L946 706 Q759 698 636 764Z',g(829,601,861,754,'#f7a0ff','#df63ec','#af37d9','#f39aff'),7,ink,.98)
 clip(hat,()=>{
 sh('M830 584 L861 667 L916 711 L958 681 L869 569Z','#842296')
 sh('M685 709 L692 616 L717 608 L705 688Z','#ffcbff')
 sh('M635 761 Q769 670 924 687 Q784 698 639 766Z','#ffc5ff')
 sh('M683 712 Q743 666 875 666 Q849 652 799 658 Q725 672 683 712Z','#aa2bcd')
 line('M699 643 Q746 623 836 622 M712 649 L716 632','#fff5ff',3)
 scratch(hat,-33,1.95,'#77127ba6',2.3)
 scratch(hat,-56,2.8,'#ffdfffad',2)
 })
 line('M681 713 Q747 668 862 663','#481636',4)
 // distinct white pearls, broad enough to read in a small preview
 const arr=[[623,1095,28],[662,1115,33],[715,1127,34],[775,1127,35],[835,1116,34],[892,1094,33],[931,1070,26]]
 for(let k of [0,6,1,5,2,4,3]){
  let [x,y,size]=arr[k];let grad=c.createRadialGradient(x-9,y-13,2,x+1,y-2,size*1.2)
  ;['#ffffff','#fffef0','#e4dfff','#66508d'].forEach((col,i)=>grad.addColorStop([0,.49,.79,1][i],col))
  e(x,y+12,size*1.046,size*.98,'#a326546e',0)
  e(x,y,size*1.043,size*.93,grad,5,rn(8),ink,.49)
  e(x-10,y-12,8,5,'white',0,-26,ink,0)
  line('M'+(x-19)+' '+(y+9)+' q12 19 33 6','#ffdfea',2)
 }
 spark(816,1096,19);spark(679,1103,12)
}


function bob(){
 const gold='#ed9422',bg=g(106,984,339,1394,'#ffa613','#ffdc29','#fff395','#ffda4d','#ffbc29')
 // white collar and short retro sleeves
 a('M160 1335 L548 1295 L610 1562 L212 1625 L153 1488 Z',g(166,1431,484,1569,'#be3731','#ef7233','#983535'),6)
 a('M133 1320 L550 1281 L576 1423 L270 1502 L132 1431Z',g(375,1349,389,1486,'#a997d2','#fffaff','#f2e6f9'),5)
 a('M171 1340 Q121 1373 88 1441 Q153 1442 198 1492 L246 1380Z',g(137,1392,214,1452,'#fff8fc','#dfdcff','#a5a7c4'),5)
 a('M123 1439 Q74 1492 87 1563 L154 1580 Q140 1514 183 1476 L165 1435Z',bg,4)
 a('M431 1358 L543 1295 Q582 1319 597 1386 L549 1416 L522 1379Z','#fffafc',5)
 // pointed red bow tie peeking below his face
 a('M311 1373 L385 1390 L463 1332 L479 1443 L400 1413 L334 1477Z',g(372,1354,401,1463,'#940428','#ff1931','#e4141d','#ad002b'),5)
 line('M349 1414 L382 1399 L355 1437 M434 1378 L416 1395 L445 1401','#860920',3)
 a('M370 1377 L413 1366 L424 1416 L384 1420Z','#e21525',5)
 line('M268 1459 L289 1554',ink,4)
 // cap from the original redraw
 const cap=a('M158 969 Q114 829 220 797 Q283 777 338 843 C334 761 379 695 446 718 Q520 740 473 829 Q428 896 339 942Z',g(244,783,330,951,'#f64419','#ff5e1e','#ee2811','#881024'),7,ink,.93)
 clip(cap,()=>{
 sh('M306 795 Q345 823 343 888 Q371 870 433 868 L392 944 L231 958Z','#950822')
 sh('M169 931 C139 856 189 802 259 798 Q211 811 193 851Z','#ffb366')
 sh('M346 843 C347 794 382 702 444 719 Q498 751 452 822 Q418 867 351 893Z','#fc6232')
 line('M353 803 Q377 712 449 731 M183 851 Q205 805 263 806','#ffeab3',4)
 scratch(cap,-38,2.2,'#fff2d191',2.2)
 })
 line('M338 836 Q342 885 369 900',ink,5)
 let side=a('M71 1014 L145 916 L302 1391 L178 1454 L91 1395Z',g(76,1177,231,1150,'#ffa90e','#ffda5e','#ffb42b','#e2731d'),6,ink,1,2)
 clip(side,()=>{
  for(let [x,y,rx,ry] of [[124,1045,19,54],[80,1188,34,56],[142,1355,25,39]]){
  e(x,y,rx,ry,g(x-4,y-ry,x+11,y+ry,'#7c2c14','#c86d1e','#ffd758'),4,-9,'#71210d')
  }
  line('M74 1016 L115 976 L148 981','#ffe78b',3)
  scratch(side,-44,1.52,'#812e0f6e')
 })
 // the tapered corners of the 1960s gouache cel
 const face=a('M138 918 Q313 904 514 842 Q498 1055 565 1356 Q376 1375 177 1455 Q182 1187 138 918Z',bg,7,ink,.94)
 clip(face,()=>{
  sh('M138 909 Q234 935 535 831 L523 877 Q364 923 159 954 Q195 1148 185 1215Z','#fff8b6')
  sh('M159 941 Q217 1185 206 1412 Q344 1373 591 1312 L579 1389 L140 1499Z','#ffb11e')
  sh('M173 1414 Q312 1379 569 1317 L578 1383 L174 1468Z','#ffdb62')
  line('M179 1403 L175 1256 M171 938 Q358 906 508 859','#fffbe0',4)
  scratch(face,-32,2.56,'#fff7be87',2.4)
  for(let [x,y,rx,ry] of [[200,970,27,23],[188,1021,11,14],[496,1284,18,28],[465,1318,7,7],[267,1342,13,15]]){
   e(x,y+4,rx+4,ry+4,'#fff3aa',0,-9)
   e(x,y,rx,ry,g(x,y-ry,x+2,y+ry,'#b0620c','#e8901c','#ffce54'),3,-17,'#8d410e')
   line('M'+(x-rx*.87)+' '+(y+3)+' q-5 -'+ry*.73+' '+rx*.86+' -'+ry*.98,'#7b3c1c',2)
  }
 })
 // expressive suspicious glance
 function eye(x,y,rx,ry,angle,flip){
 move(x,y,angle,()=>{
  let shape=oval(0,0,rx,ry);
  a(shape,g(-30,-ry,3,ry,'#efdffd','#fffbf1','#fffefa','#ffdfcb'),5,ink,.35)
  clip(shape,()=>{
   e(flip?24:26,0,30,44,black,2,-3,black,.46)
   e(flip?15:18,-12,9,10,'white',0,-12,ink,0);e(39,9,3,3,'#ebe5ff',0)
   let lid=flip?'M-81 -109 L91 -100 L80 -63 Q18 -55 -70 -7Z':'M-107 -119 L102 -99 L86 -1 Q-40 -31 -109 -81 Z'
   a(lid,g(1,-73,1,-11,'#ffb623','#ffcd36','#f79616'),5,ink,.87)
  })
 })
 }
 eye(306,1101,72,86,-9,false);eye(447,1067,63,81,-6,true)
 sh('M234 1001 Q263 972 322 1010 Q343 1026 371 1032 C360 1053 320 1028 295 1014 Q268 996 234 1001Z',ink,.56)
 sh('M384 1007 Q413 939 477 967 Q412 957 395 1012Z',ink,.53)
 line('M356 986 L377 1022 M364 988 L364 998 M272 1183 Q314 1212 342 1184 M429 1154 Q453 1162 477 1141','#a94d15',3)
 // mouth, widely spaced front teeth
 let mouth=a('M290 1284 Q308 1209 364 1210 Q418 1218 472 1238 C435 1236 442 1326 374 1308 Q318 1280 290 1284Z',g(383,1213,379,1326,'#200914','#4d0920','#bb2942'),5,ink,.3)
 clip(mouth,()=>{
 a('M304 1298 Q319 1252 350 1280 Q395 1260 405 1330Z','#fb5b75',3)
 a('M343 1199 L389 1197 L381 1264 L337 1260Z',g(364,1217,361,1264,'#ead2f0','#fffefc','#fff8ee'),4)
 })
 a('M421 1229 Q446 1237 469 1236 L463 1281 L423 1279Z',g(441,1230,447,1262,'#baafcf','#fffdf5'),4)
 line('M281 1275 Q293 1274 296 1299 M439 1208 Q457 1216 474 1238 L456 1237',ink,4)
 // nose extended toward pearl necklace
 sh('M388 1141 L494 1087 Q501 1097 505 1128 L405 1171Z','#de761a99')
 const nose='M383 1142 Q442 1104 530 1080 C601 1061 622 1128 546 1134 Q465 1143 386 1162'
 sh(nose,g(468,1100,484,1150,'#ffeb96','#fff3b1','#ffd976','#efa122'),.85)
 line(nose,ink,5.7);line('M450 1118 Q554 1068 570 1096','#fffbe1',4)
 // blue sweat bead to the outside
 let drop=a('M197 1110 C187 1151 142 1175 155 1209 C166 1244 221 1236 222 1202 Q225 1172 197 1110 Z',g(162,1171,218,1207,'#aafaff','#48c9ff','#3260fe','#1533b1'),5,ink,.6)
 line('M199 1144 C194 1160 161 1197 178 1207','#ffffff',7)
 // alert marks
 ;[[114,889,64,856],[132,852,95,793],[154,817,155,773]].forEach(([x,y,ex,ey])=>{
  let dx=x-ex,dy=y-ey,q=6/Math.hypot(dx,dy)
  a('M'+x+' '+y+' L'+(ex-dy*q)+' '+(ey+dx*q)+' L'+(ex+dy*q)+' '+(ey-dx*q)+'Z',black,3,ink)
 })
}
function arrow(){
 const p='M617 640 C526 742 563 870 589 931 L620 889 L623 1052 L487 965 L536 954 C472 842 470 720 617 640Z'
 line(p,'#fffeff',23,.15)
 a(p,g(521,991,632,940,'#9c021e','#e00414','#ff1407','#ff3926'),7,black,.77)
 clip(p,()=>{
  sh('M496 971 L573 979 L622 1046 L601 1058Z','#b40815')
  sh('M571 982 L620 906 L624 1055Z','#ff4930')
  sh('M574 985 Q443 751 606 649 Q457 775 574 985Z','#bb001b')
  line('M547 861 Q516 757 590 673 M601 932 L613 912 L614 961 M556 1006 L577 1000','#fffaf1',3)
  scratch(p,-39,2.3,'#fff4d24f')
 })
}

// Letras vetoriais da chamada. Cada traço é definido em uma malha de 100 unidades de altura.
const alfabet={
 O:[107,'M54 -2 C88 -2 108 16 108 50 C108 84 87 102 54 102 C18 102 0 83 0 50 C0 17 19 -2 54 -2 Z M54 28 C43 28 42 35 42 50 C42 65 44 72 54 72 C64 72 65 64 65 50 C65 36 64 28 54 28 Z'],
 S:[98,'M94 12 L78 36 Q64 27 47 27 Q41 27 41 31 Q41 34 59 37 C91 41 98 53 98 68 Q98 102 47 102 Q19 102 0 88 L17 63 Q30 73 50 73 Q58 73 58 69 Q58 66 40 63 Q2 58 2 32 Q2 -2 50 -2 Q77 -2 94 12Z'],
 I:[44,'M1 0 L43 0 L43 100 L1 100Z'],
 F:[87,'M1 0 L86 0 L86 31 L43 31 L43 41 L80 41 L80 70 L43 70 L43 100 L1 100Z'],
 P:[100,'M1 0 L57 0 Q99 0 99 37 Q99 75 57 75 L44 75 L44 100 L1 100 Z M44 25 L44 50 L48 50 Q60 50 60 37 Q60 25 48 25Z'],
 A:[115,'M0 100 L33 0 L81 0 L115 100 L70 100 L67 87 L46 87 L43 100Z M50 62 L63 62 L56 34 Z'],
 C:[100,'M101 17 L75 42 Q69 31 58 31 Q41 31 41 50 Q41 70 58 70 Q69 70 76 58 L101 82 Q84 102 55 102 Q0 102 0 50 Q0 -2 55 -2 Q85 -2 101 17Z'],
 R:[102,'M1 100 L1 0 L57 0 Q98 0 98 35 Q98 56 81 65 L103 100 L57 100 L43 73 L43 100Z M43 26 L43 49 L47 49 Q59 49 59 36 Q59 26 47 26Z'],
 M:[125,'M1 100 L1 0 L44 0 L63 36 L82 0 L124 0 L124 100 L84 100 L84 53 L63 88 L41 53 L41 100Z'],
 T:[96,'M0 0 L96 0 L96 30 L69 30 L69 100 L27 100 L27 30 L0 30Z'],
 L:[84,'M1 0 L44 0 L44 69 L83 69 L83 100 L1 100 Z']
}
const til=' M23 -13 Q25 -44 54 -35 Q71 -27 75 -39 L94 -35 Q90 -3 62 -13 Q44 -21 41 -10 Z';
function createType(str,mid,y,w,h,depth,red){
 const spec=[];let total=0;
 for (let ch of str) {
  if(ch==' '){total+=51;continue}
  let [wid,d]=alfabet[ch=='Ã'?'A':ch];
  spec.push({wid,d:ch=='Ã'?d+til:d,pos:total});total+=wid+(red?1.5:3.9)
 }
 let sx=w/(total-1.7),sy=h/100;
 return spec.map(({wid,d,pos},i)=>{
  function at(dz){
   let fac=(1-dz*(red?.06:.033))
   function coords(x,y0){
    const X=(pos+x-total*.5)*sx,Y=sy*y0;
    const t=1-(red?.138:.074)*(1-y0/100)
    return [mid+X*t*fac+(100-y0)*(red?.015:.01),y+Y+dz*depth+X*(-.0051)]
   }
   const str=d.replace(/(-?\d+) (-?\d+)/g,(_,x,Y)=>coords(+x,+Y).join(' '))
   return new Path2D(str)
  }
  return {at,red,y,h,depth,front:at(0),bottom:at(1)}
 })
}
function facets(path,clrs,size){
 let [x,y,x1,y1]=path.getBounds()
 c.save();c.clip(path,'evenodd')
 const grid=[];
 for(let j=0;j<=2+(y1-y)/size;j++){
  let row=[]
  for(let i=0;i<=2+(x1-x)/size;i++)row.push([x+(i-1+rn(.32))*size,y+(j-1+rn(.36))*size])
  grid.push(row)
 }
 function poly(a,b,d){
   let col=clrs[(r()*clrs.length)|0];c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineTo(...d);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle=col;c.lineWidth=.38;c.stroke()
 }
 for(let j=1;j<grid.length;j++){
  for(let i=1;i<grid[j].length;i++){
   let a=grid[j-1][i-1],b=grid[j-1][i],d=grid[j][i],f=grid[j][i-1]
   if(r()>.5){poly(a,b,d);poly(a,d,f)}else{poly(f,a,b);poly(b,d,f)}
  }
 }
 c.restore()
}
function letterFace(item){
 let {red,y,h,front}=item;
 const palette=red?['#ff0406','#fe0904','#ff0700','#ff1103','#f70507','#ff0003','#f70000','#fc0003','#e10000','#ff1a10']:['#fffbfb','#ffeef2','#fff6f9','#fffcfd','#ffe3ed','#fff6f8','#fffeff','#ffebef']
 fill(front,palette[0],0)
 facets(front,palette,h*(red?.2:.214))
 clip(front,()=>{
  const high=red?'#ff53392e':'#ffffffa0',low=red?'#95000022':'#c484a439'
  c.fillStyle=g(0,y,0,y+h,high,red?'#ff100a05':'#fffaff06',low)
  c.fillRect(0,y-h,W,h*2.4)
  line(front,red?'#ab010230':'#e6b8cc68',2,0)
 })
}
function label(top='OS FÃS FICARAM'){
 const t=createType(top,540,1225,781,74,22,false),b=createType('PISTOLA',540,1318,773,128,35,true)
 const all=t.concat(b)
 c.save();c.lineJoin='round'
 for (const [colour,thick] of [['#5d314531',48],['#fffdfd',44],['#09050a',17]]){
   for (const l of all) for(let k=0;k<=4;k++){
    let p=l.at(k/4);line(p,colour,thick,0);fill(p,colour,0)
   }
 }
 fill('M215 1272H856L887 1324L849 1382L779 1426H218L194 1352 Z','#120914',0);for(const row of [t,b]){
  for(let l of row){
    let {depth,red,y,h}=l;
    const sides=g(0,y+h-7,0,y+h+depth,red?'#500000':'#2d0b26',red?'#410000':'#180818','#0d0004');
    fill(l.bottom,sides,0);
    for(let j=depth;j>0;j-=1.5)fill(l.at(j/depth),sides,0)
    const [x,by,x1,yy]=l.bottom.getBounds()
    clip(l.bottom,()=>{
     let col=red?'#35000688':'#24081caa'
     sh('M'+x+' '+yy+' L'+x1+' '+(yy-depth)+' L'+x1+' '+yy+'Z',col,0)
     sh('M'+x+' '+(yy-depth)+' L'+x+' '+yy+' L'+(x+(x1-x)*.26)+' '+yy+'Z','#15000992',0)
    })
  }
  for(let l of row)letterFace(l)
 }
 c.restore()
}

function sheet(){
 c.fillStyle='#fffafa';c.fillRect(0,0,W,H)
 function stroke(x,y,x1,y1,amt=1){
  let ax=x1-x,ay=y1-y,L=Math.hypot(ax,ay)
  move(x,y,Math.atan2(ay,ax)*180/Math.PI,()=>{
   for(let j=0;j<21;j++){
    c.beginPath();let u=rn(5),h=range(8,30)
    c.moveTo(rn(9),u)
    c.bezierCurveTo(L*.18,-h*.54+u,L*.95,-h*.9+rn(6),L+rn(5),rn(4))
    c.bezierCurveTo(L*1.09,16+u,L*.39,34+rn(11),4+rn(18),31+rn(12))
    c.strokeStyle='rgba(62,42,64,'+range(.017,.106)*amt+')'
    c.lineWidth=range(.75,1.95)
    c.stroke()
   }
  })
 }
 for(let i=0;i<10;i++)stroke(-55,84+i*40,365-i*37+rn(46),-83+i*41,1)
 for(let i=0;i<9;i++)stroke(543+i*53+rn(19),156+i*29+rn(22),942+i*28+rn(19),-71+i*35,1.09)
 for(let i=0;i<4;i++)stroke(240+i*63+rn(29),49+rn(44),428+i*57+rn(64),-86+rn(37),.93)
 for(let i=0;i<12;i++)stroke(-181+i*53+rn(39),1670+i*32+rn(40),44+i*48+rn(69),1509+i*30+rn(30),1.08)
 for(let i=0;i<10;i++)stroke(574+i*45+rn(24),2014-i*34+rn(44),919+i*39+rn(39),1812-i*41+rn(30),1.05)
 for(let i=0;i<3;i++)stroke(389+i*117,1967,579+i*115,1855+rn(26),1.15)
}
function brush(){
 let p=new Path2D();p.moveTo(0,0);p.lineTo(W,0);p.lineTo(1021,1207);
 p.bezierCurveTo(974,1246,960,1269,911,1270);p.lineTo(882,1251);p.lineTo(779,1321);p.lineTo(219,1345);p.lineTo(187,1306)
 p.bezierCurveTo(126,1301,86,1247,60,1196);p.closePath();return p
}
function pointer(){
 // Um único contorno une o arco e a ponta. A profundidade acompanha a mesma curva.
 const p=curve('M903 546 C981 555 1027 643 987 718 L1019 728 L931 811 L911 693 L942 704 C968 639 943 577 903 546Z')
 c.save()
 c.lineJoin='round'
 const offset=(px,py,fn)=>{c.save();c.translate(px,py);fn();c.restore()}
 for(const [width,color] of [[17,'#fffdfd'],[8,'#180419']]){
  for(let i=0;i<=9;i+=3)offset(-i*.25,i,()=>line(p,color,width,0))
 }
 for(let i=9;i>0;i--)offset(-i*.25,i,()=>fill(p,'#850018',0))
 fill(p,'#fa0000',0)
 facets(p,['#df0011','#ff0800','#ff2410','#f40105','#e60202','#ff0800'],36)
 line(p,'#650016',1.5,0)
 c.restore()
 // Mantém as facetas do texto e o grão do papel idênticos ao render da V2.
 seed=1861983463
}
function art(){
 sheet()
 clip(brush(),()=>{
  c.save();c.translate(24,-229);c.scale(.981,1.016);patrick();c.restore()
  c.save();c.translate(15,-248);c.scale(.986,1.004);bob();c.restore()
 })
 pointer();label()
}

function exportFile(){let data=c.getImageData(0,0,W*K,H*K), buf=data.data
 // subtle tooth of uncoated sketch paper
 let old=new Uint8ClampedArray(buf)
 for(let y=0;y<H*K;y++)for(let x=0;x<W*K;x++){
  let idx=(y*W*K+x)*4,warp=rn(.91)+.49*Math.cos(x*.319+y*.18)+.64*Math.sin(y*.05+Math.sin(x*.067))
  let q=idx+(Math.round(warp)+W*K*Math.round(rn(.99)+.42*Math.sin(.043*y+.1*x)))*4;
  if(q<0||q>=buf.length)q=idx;
  let br=old[q]*.32+old[q+1]*.54+old[q+2]*.14
  let tooth=(rn(1)+rn(.94))*(br>247?5:14)+Math.sin(x*.33+y*.24)*1.46
  for(let channel=0;channel<3;channel++)buf[idx+channel]=old[q+channel]*.74+old[idx+channel]*.26+tooth;
 }
 c.putImageData(data,0,0);
 png("aprovacao",540);png("feed",225);png("Bob_Esponja_Anos_60_Thumb_V3_1080x1920",1080)
 let jpg=createCanvas(1080,1920),ctx=jpg.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(canvas,0,0,1080,1920)
 fs.writeFileSync('Bob_Esponja_Anos_60_Thumb_V3_1080x1920.jpg',jpg.toBuffer('image/jpeg',96))
}

if (process.argv.includes('--letreiro')) {
  label()
  png('Os_Fas_Ficaram_Pistola',1080)
} else {
  art()
  exportFile()
}
