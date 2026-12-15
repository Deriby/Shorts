// Massacote Tube • Bob Esponja e Patrick • Capa V4
// Node.js 24 + @napi-rs/canvas 1.2.1. Execute em uma pasta de trabalho vazia.
// Os caminhos estão desenhados em coordenadas de 1080 por 1920.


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
function sheet(){
 c.fillStyle='#fffdfd';c.fillRect(0,0,W,H)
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
// Traço solto. Construção em papel branco, a lápis de cor e nanquim.
function hair(p,col,w=2,offset=0){
  line(p,col,w,offset);
}
function tap(p,col=black){return sh(p,col,.28)}
function fat(p,col,w=6,out=black,tex=.38){
 p=sh(p,col,tex)
 line(p,out,w,.46)
 c.save();c.globalAlpha=.42;c.translate(2.7,-3.2);line(p,out,1.5,1.33)
 c.restore();return p
}
// Hachuras. Cada área recebe um feixe orientado a partir da superfície.
function crayons(path,deg,color,intens=1,distance=1.88,arc=0){
 const shape=curve(path),[x,y,m,n]=shape.getBounds()
 const d=Math.hypot(m-x,n-y)*.55
 clip(shape,()=>move((m+x)*.5,(n+y)*.5,deg,()=>{
  c.strokeStyle=color
  for(let b=-d;b<d;b+=distance*range(.62,1.38)){
   let p=-d-r()*76
   for(;p<d;){
    const len=range(24,128)
    let v=b+rn(4),k=rn(3)+arc*(len/85)
    c.lineWidth=range(.55,2.2)
    c.globalAlpha=range(.08,.87)*intens
    c.beginPath(); c.moveTo(p,v);c.quadraticCurveTo(p+len*.51,v+k,p+len,v+rn(10));c.stroke()
    if(r()>.59){
     c.beginPath();c.moveTo(p+len+3,v+rn(4));c.quadraticCurveTo(p+len*.41,v+k+rn(4),p+rn(25),v+rn(6));c.lineWidth=range(.3,1.29);c.stroke()
    }
    p+=len*range(.51,.99)
   }
  }
 }))
}
function tint(s,col,dir,hue,lum='#fffcdb',dens=1.8){
 s=sh(s,col,.25)
 crayons(s,dir,hue,.78,dens,4)
 crayons(s,dir-7,lum,.48,dens*1.55,-5)
 return s
}
function streaks(path,dir,shadow,light='#fff2c8'){
 crayons(path,dir,shadow,.76,1.72,4)
 crayons(path,dir+8,light,.66,2.74,-4)
 crayons(path,dir-58,shadow,.41,4.1,-4)
}
function glow(x,y,r,col){
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
function blot(x,y,rx,ry,col,deg=0){sh(oval(x,y,rx,ry,deg),col,0)}
function mark(x,y,s){
 move(x,y,8,()=>{
  c.scale(s,s);glow(0,0,36,'#fffff7b6')
  tap('M0 -49 Q4 -4 36 0 Q4 4 0 49 Q-4 4 -36 0 Q-4 -4 0 -49Z','#ffffff')
  hair('M-16 -14 L17 14 M-13 15 L13 -15','#fff',1.7)
 })
}
function pupil(x,y,r0,r1,d){
 move(x,y,d,()=>{
  const p=fat(oval(0,0,r0,r1),g(0,-r1,0,r1,'#0d0819','#110919','#311836'),2.6,black,.07)
  crayons(p,-38,'#633854',.36)
  blot(r0*.33,-r1*.49,r0*.32,r1*.24,'#fff')
  blot(-r0*.36,r1*.44,r0*.14,r0*.12,'#ffe2f4')
 })
}
function pearl(x,y,rx,deg){
 move(x,y,deg,()=>{
  let z=rx/39;c.scale(z,z)
  const p=fat(oval(0,0,39,36),g(-10,-32,11,35,'#fffbf6','#fffefa','#fffdf5','#fee4f4','#b996df'),5.3,ink,.13)
  clip(p,()=>{
   tint('M-41 -7 Q-26 31 15 21 Q39 13 40 -8 L42 48 L-44 48Z','#bcaaf470',-36,'#8849b5a0')
   tap('M-31 16 C-9 40 22 32 31 17 Q4 36 -31 16','#fff8fc')
   crayons(p,-51,'#d897b076',.44,1.8,-3)
  })
  blot(-13,-15,15,8,'#fff',-34)
  blot(4,-21,4,3,'#fff')
 })
}
function patrick(){
 let pink=g(114,710,488,916,'#e82c74','#ff4f84','#ff7897','#ff9799','#f94878')
 let skin=fat('M143 1181 Q92 1110 127 1018 Q135 969 124 873 C125 798 173 675 191 533 L366 464 C383 596 419 650 450 735 Q486 825 455 905 C538 933 584 1008 617 1169 L511 1249 L176 1236Z',pink)
 clip(skin,()=>{
  glow(331,701,224,'#ffaba8af')
  tint('M101 884 Q143 931 261 973 L499 944 L524 1123 Q427 1012 367 1056 Q288 1081 230 1041 L152 1194 L72 1082Z','#d314619e',-26,'#a1076298')
  tint('M181 542 L366 492 L422 638 Q371 590 254 618 L171 668 L132 831 L105 862 L111 605Z','#c10a5e93',-46,'#8d0654af')
  tint('M137 784 C120 989 222 989 292 980 Q194 932 250 791Z','#bf075396',-46,'#ae0944a5')
  tint('M170 669 Q150 759 145 819 Q136 941 166 955 C101 859 153 720 170 669Z','#ffe5b8b0',-65,'#ffcdad')
  tint('M182 1113 Q287 1153 350 1120 C427 1084 470 1094 508 1131 L493 1240 H186Z','#ffaca5ad',-24,'#eb4d656a')
  streaks(skin,-54,'#df1b6782','#fff1c8b0')
 })
 line(skin,'#26081b',5,.46)
 // A outra ponta da estrela chega à cintura.
 let arm=fat('M159 925 C108 928 66 996 87 1085 Q97 1121 165 1148 L224 1143 Q185 1104 169 1056 Q179 1012 191 973',g(85,987,166,1104,'#ff91ac','#ff4e8a','#d71d66'),5)
 streaks(arm,-54,'#a117527a')
 let trunks=fat('M114 1114 Q264 1202 511 1105 L560 1310 L111 1350Z',g(329,1110,362,1261,'#83bf19','#caff26','#a9ef0c','#70a526'),6,ink,.75)
 clip(trunks,()=>{
  hair('M107 1134 Q263 1224 519 1123','#644321',4,.45)
  hair('M122 1127 Q266 1203 513 1116','#feffd7',4)
  fat('M216 1229 Q195 1170 261 1173 Q293 1163 318 1203 C345 1173 400 1202 380 1244 L237 1299Z','#b246f2',3)
  streaks(trunks,-38,'#89a71696')
 })
 // Sobrancelhas e o olhar de canto.
 tap('M183 653 Q198 604 258 604 Q218 617 183 653')
 tap('M309 609 Q342 555 390 602 Q350 588 309 609')
 hair('M187 649 Q199 615 253 606 M312 605 Q348 557 382 594','#59082e',1.8,.92)
 function eye(x,y,scale,ang,shift){
  move(x,y,ang,()=>{
   c.scale(scale,scale)
   const p=fat(oval(0,0,48,65),g(-21,-49,6,63,'#e5c4e4','#ffecdf','#fffdf9','#fffdf9'),4.6,ink,.2)
   clip(p,()=>{
    pupil(26,12+shift,25,40,-8)
    tint('M-58 -14 Q25 -7 56 -38 L68 -75 L-70 -89Z',g(0,-59,0,-18,'#ff95a1','#f2447e'),-38,'#c5235f82')
   })
   hair('M-49 -15 Q9 -9 52 -33',black,5.8,.42)
   tap('M-58 -15 Q-9 -8 53 -34 Q1 -5 -58 -10Z')
   tap('M-43 51 Q-25 68 1 74 Q-30 74 -43 51Z','#811132')
  })
 }
 eye(246,697,1.04,10,3);eye(358,678,.98,7,2)
 // Bochecha arredondada, sorriso torto.
 let cheek=fat('M183 899 C153 802 253 756 369 725 Q431 705 469 764 Q503 811 455 910 Q445 950 387 968 L223 963 Q192 941 183 899Z',g(260,760,371,937,'#ffdbaf','#ffe4c4','#ffd3bd','#ffad9d'),5.8,ink,.39)
 clip(cheek,()=>{
  tint('M186 823 Q205 912 298 928 Q438 959 508 828 L492 969 L153 993Z','#ef7881aa',-34,'#c016514d')
  tint('M184 828 Q227 790 326 794 L412 776 Q382 792 307 828 Q233 834 229 923 L148 866Z','#ffb6a081',-25,'#e1416d45')
  tint('M386 718 Q456 720 486 789 Q457 737 394 738 L301 748Z','#fffdddcc',-45,'#ffe9b4a3')
  streaks(cheek,-36,'#e577676e','#fffdd6c5')
 })
 // Canto do sorriso.
 tap('M217 833 Q217 788 263 784 Q230 798 217 833Z','#411021')
 tap('M229 799 Q333 839 452 759 Q384 822 286 824 Q249 821 229 799Z','#39101f')
 tap('M382 761 Q418 775 451 756 Q459 802 426 859 Q444 793 443 765 Q412 781 382 761Z','#411220')
 hair('M239 805 Q325 849 449 762',black,3,.25)
 tap('M243 847 Q261 867 296 862 Q263 877 243 847Z','#da4f57')
 // Chapéu de praia.
 c.save();c.translate(0,-47)
 let brim=fat('M114 606 Q163 648 322 604 L474 513 Q357 431 114 606Z','#500e65',5)
 let hat=fat('M101 609 L154 534 L153 442 Q249 399 361 404 L408 485 L476 515 Q324 512 101 609Z',g(174,424,248,568,'#ffbfe8','#e96dff','#b42eee','#833fd3'),6.2)
 clip(hat,()=>{
  tint('M115 587 Q203 469 480 481 L488 538 Q261 547 118 621Z','#b443fd',-36,'#5e1575cf')
  tint('M143 517 L163 448 L376 388 L377 414 Q231 426 179 460 L159 528Z','#ffd0fd',-43,'#ff8ce6')
  tint('M335 386 L316 475 L245 492 L387 416Z','#7d149a64',-46,'#62167da8')
  tint('M228 538 Q341 474 433 493 Q315 501 228 538Z','#ffc5fb',-22,'#f584f6')
  streaks(hat,-40,'#580082a0','#ffe6eeaa')
 })
 hair('M154 534 Q263 465 406 483','#500b5a',4,.54)
 hair('M178 453 Q235 427 350 420 M161 555 Q252 500 355 496','#fff0fa',4,.24)
 line(hat,black,4,.58)
 c.restore()
 // O volume das pérolas marca a direção dos dois olhares.
 const beads=[[137,913,29,22],[180,946,36,28],[220,980,38,20],[272,998,41,15],[335,1007,44,7],[405,992,44,-12],[459,956,39,-21],[480,914,34,-25]]
 for(const [x,y,sz,d] of beads)if(x>160&&x<432)blot(x-6,y+14,sz+3,sz*.98,'#78175288',d)
 for(const idx of [7,0,1,2,6,3,5,4])pearl(...beads[idx])
 mark(388,968,.76);mark(413,940,.29);mark(237,1006,.42)
}
function bob(){
 let banana=g(543,602,891,1093,'#ffd619','#ffe63a','#fff16b','#ffe000','#faaa0b')
 let amber=g(793,803,984,856,'#d76e16','#ffc21f','#dfa319','#ffdb33')
 // Sombra do corpo, camisa branca e gravata-borboleta.
 let arm=fat('M872 1130 C1003 1147 985 1252 945 1302 L844 1293Z',banana)
 streaks(arm,-44,'#d8881879')
 fat('M866 1091 Q973 1117 1001 1192 Q967 1183 920 1229 L867 1204Z',g(938,1118,900,1218,'#fdf4ff','#ede9ff','#c296b7'),5)
 let shirt=fat('M490 1022 L937 1113 L890 1341 L455 1261Z',g(747,1128,735,1212,'#bc99c6','#fffcf9','#fffbf3','#e7caef'),6)
 hair('M861 1184 L830 1290',ink,5,.52)
 let tie=fat('M565 1076 L694 1132 L820 1126 L779 1227 L680 1174 L573 1213Z',g(700,1111,672,1208,'#9d0028','#ed101b','#ff2d12','#bd0030'),6)
 crayons(tie,-24,'#720727cb',.85,2.21,2)
 hair('M616 1119 L672 1146 L622 1162 M766 1157 L706 1151 L735 1182','#8c0823',5,.3)
 fat('M662 1118 Q672 1107 720 1124 L708 1174 Q686 1184 645 1163Z','#e61c1b',6)
 // Lateral da esponja com furinhos em perspectiva.
 let side=fat('M893 645 L946 655 L1011 751 L946 1166 L876 1184 L783 984Z',amber,7)
 function dot(x,y,rx,ry,deg){
  move(x,y,deg,()=>{
   const hole=fat(oval(0,0,rx,ry),g(0,-ry,0,ry,'#ae4807','#e88410','#f4a61c','#ffd42f'),3,'#833912',.76)
   clip(hole,()=>{
    tint('M-40 25 C-23 9 -25 -28 12 -22 L57 -8 L44 -79 H-83Z','#7a25086c',-46,'#8e4811a3')
    crayons(hole,-49,'#f5b414a4',.7)
   })
   c.save();c.scale(rx/30,ry/33)
   tap('M-26 20 Q1 46 25 16 Q7 51 -26 20Z','#fff9a6')
   c.restore()
  })
 }
 clip(side,()=>{
  tint('M913 735 L1006 744 L956 701 L915 679Z','#ffed62',-37,'#ffeba9')
  tint('M913 744 L955 1169 L860 1212Z','#e46614',-66,'#ab500d')
  streaks(side,-65,'#b8570a9f')
  dot(965,808,16,44,9);dot(922,1028,12,24,8);dot(924,1141,24,38,1)
 })
 hair('M946 655 L1011 751 L946 1166 L878 1184',black,6,.35)
 const face=fat('M562 537 L947 655 L878 1185 L478 1085Z',banana,7)
 clip(face,()=>{
  tint('M541 528 L955 641 L934 717 Q727 622 557 568 L470 1069 L441 1081Z','#fffcb1',-59,'#fff7a3')
  tint('M921 684 C891 908 870 1075 765 1110 L461 1068 L902 1195 L966 650Z','#fda112ab',-43,'#e8720597')
  tint('M517 794 Q544 847 617 851 L695 881 Q805 903 864 811 L826 761 L544 745Z','#f4980db3',-39,'#d87d199b')
  streaks(face,-41,'#f086116a','#fffcb9d2')
  dot(585,608,18,28,37);dot(630,594,8.5,8,10)
  dot(897,720,15,26,14);dot(891,950,21,33,25)
  dot(850,1107,12,17,39)
  dot(518,1032,17,23,18);dot(524,971,9,8,32)
  // Rosado, como lápis esfregado nas bochechas.
  glow(841,879,82,'#ff6739e6');glow(535,831,58,'#ff57389e')
  for(let j=0;j<11;j++)hair('M'+(813+5*j)+' '+(898+rn(7))+' l17 -38','#e044284d',2.3,.3)
  blot(837,874,6,5,'#bc3518');blot(858,863,5,5,'#bc3518');blot(856,887,5,5,'#cd3313')
 })
 hair(face,black,6.7,.4)
 // Maxilar, dentes e língua.
 const mouth=fat('M553 984 C577 942 616 887 678 902 C742 917 780 946 796 969 C795 997 791 1022 772 1059 C749 1104 684 1090 648 1050 Q592 998 553 984Z',g(613,983,748,1021,'#1b081c','#20071d','#450b23','#200920'),7,black,.12)
 clip(mouth,()=>{
  let tongue=fat('M604 1061 Q611 985 686 1022 C750 1001 763 1053 724 1107 L628 1101Z',g(654,1019,666,1075,'#ff92a6','#ff5165','#f42046'),5,'#7f0c29')
  tap('M681 1018 Q697 1019 704 1042 Q698 1029 669 1017Z','#af0b31')
  tint('M603 955 L604 889 L750 892 L736 976Z','#1b0916',-44,'#34021f')
 })
 const tooth=g(681,909,672,978,'#dec2db','#fffafd','#fffefb')
 fat('M620 908 Q648 896 682 904 L664 963 L602 952Z',tooth,5,black,.19)
 fat('M707 911 Q733 922 760 938 L743 988 L686 971Z',tooth,5,black,.18)
 hair('M553 984 C577 942 616 887 678 902 C742 917 780 946 796 969',black,6,.26)
 tap('M771 946 Q801 955 808 990 Q799 972 771 946Z',black)
 tap('M542 996 Q543 967 575 960 Q559 969 542 996Z',black)
 tap('M642 1066 Q667 1096 711 1101 Q663 1107 642 1066Z','#a9580d')
 // Dois olhos em direções complementares para convergir no colar.
 function eye(x,y,rx,ry,ang,px,py){
  move(x,y,ang,()=>{
   const p=fat(oval(0,0,rx,ry),g(0,-ry,0,ry,'#fffcff','#ffffff','#fffffc','#fff7f8','#eed9f4'),5.6,black,.16)
   clip(p,()=>{
    c.save();c.scale(rx/74,ry/90)
    tint('M-86 -29 Q-50 102 69 48 L12 107 L-89 95Z','#d1b6e278',-30,'#ad81bc57')
    c.restore()
    crayons(p,-43,'#e2ccd55c',.45,2.9)
    pupil(px,py,19,27,2)
   })
   tap('M-'+(rx+2)+' -11 C-'+rx+' -'+(ry+31)+' '+(rx*.88)+' -'+(ry+23)+' '+rx+' -12 C'+(rx*.76)+' -'+(ry+8)+' -'+(rx*.86)+' -'+(ry+20)+' -'+(rx+2)+' -11Z',black)
  })
 }
 eye(607,736,71,88,14,-23,38)
 eye(764,776,89,101,18,-45,40)
 tap('M608 635 C631 608 671 589 696 648 Q659 608 608 641Z')
 tap('M732 654 C782 609 841 641 866 697 Q812 631 732 664Z')
 hair('M619 628 Q664 588 689 632 M756 636 Q820 619 857 675',black,2,.72)
 tap('M699 660 Q711 625 734 621 Q716 635 699 660Z','#944811')
 tap('M730 890 Q813 900 841 820 Q808 910 730 890Z','#71311b')
 tap('M525 778 Q540 807 567 811 Q542 814 525 778Z','#9d470e')
 // Nariz do Bob inclinado na direção da esquerda.
 let nose=fat('M654 845 C602 829 534 811 502 825 C483 837 482 858 499 871 C518 884 577 879 651 881',g(532,818,520,886,'#fff798','#ffeb47','#ffda20','#ffa916'),6.5,black,.62)
 streaks(nose,-36,'#ffa31681')
 tap('M508 831 Q530 826 580 839 Q538 833 502 845Z','#fffcc7')
 tap('M625 838 L682 854 L634 844Z')
 tap('M612 878 L671 882 L609 885Z')
 // A boina de duas abas voa com o susto.
 c.save();c.translate(730,468);c.rotate(rad(12));c.scale(1,1.13);c.translate(-718,-499)
 let hat=fat('M635 516 C569 495 584 419 630 411 Q690 399 727 451 C805 349 906 449 868 494 Q865 512 842 528 Q771 558 635 516Z',g(695,416,701,539,'#ff8d14','#ff5115','#e83009','#951120'),6.5)
 clip(hat,()=>{
  tint('M760 427 L699 492 L659 451 Q696 501 627 534 L771 565Z','#cc0e13ca',-42,'#9b112085')
  tint('M795 400 Q879 467 795 516 L882 505 L905 464Z','#e01a10',-32,'#8f052896')
  tap('M603 471 Q602 414 664 422 Q619 427 603 471Z','#ffdea3')
  tap('M742 448 Q779 398 827 422 Q781 410 742 448Z','#fff2b3')
  streaks(hat,-42,'#bf12139a')
 })
 tap('M724 440 Q741 463 738 478 Q734 466 720 445Z',black)
 fat('M661 522 C690 456 850 464 866 509 C868 538 771 548 661 522Z',g(744,464,754,542,'#ff4f11','#dd250b','#ad0922'),5)
 hair('M690 499 Q745 461 838 489','#ff9a50',3)
 c.restore()
 tap('M626 535 Q568 467 587 416 Q546 460 626 535Z')
 tap('M608 545 Q566 527 552 487 Q557 530 608 545Z')
 // Expressão marcada com três traços de caneta.
 for(const d of ['M901 573 L948 458 L968 473Z','M920 590 L995 512 L1004 535Z','M926 606 L1013 567 L1015 589Z'])fat(d,black,3)
}
function arrow(){
 c.save();c.translate(-18,68)
 const shape='M215 1287 C80 1246 43 1103 136 1038 L106 1010 L234 1010 L181 1111 L168 1080 C88 1148 162 1226 215 1287Z'
 line(shape,'#fffdfc',19,0)
 line(shape,'#190712',10,.08)
 sh(shape,'#8e000a',0)
 const face=curve('M215 1287 C80 1246 43 1103 136 1038 L106 1010 L234 1010 L182 1096 L166 1064 C80 1125 135 1224 215 1287Z')
 sh(face,'#ef0306',0)
 facets(face,['#e40000','#ec0102','#ff0001','#ff1302','#ff1800','#c00005'],32)
 clip(face,()=>tap('M108 1015 L228 1012 L137 1021Z','#ff806a'))
 c.restore()
}
function art(){
 sheet(); c.save(); c.translate(540,1200); c.scale(.946,.959); c.translate(-540,-1200)
 clip('M30 324 H1064 L1024 1170 Q1024 1254 903 1270 L813 1378 L275 1369 Q61 1296 66 1170Z',()=>{
  c.save();c.translate(-9,25);c.translate(0,1160);c.scale(1,.956);c.translate(0,-1160);patrick();c.restore();c.save();c.translate(14,0);bob();c.restore()
 })
 arrow(); c.restore();label()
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
 png("aprovacao",540);png("feed",225);png("Bob_Esponja_Anos_60_Thumb_V4_1080x1920",1080)
 let jpg=createCanvas(1080,1920),ctx=jpg.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(canvas,0,0,1080,1920)
 fs.writeFileSync('Bob_Esponja_Anos_60_Thumb_V4_1080x1920.jpg',jpg.toBuffer('image/jpeg',96))
}
art();exportFile()
