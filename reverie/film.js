import {plate} from './plates.js';
import {hex,ellipse,sketchShape,penStroke,drawPen,figure,bike,drawPrims,wash,dab,spline,rng,handwrite} from './engine.js';
import {LOOK,walk,stand,wave,cycle} from './poses.js';
const screen=document.querySelector('canvas').getContext('2d');
const paper='#f5eede', ink='#493f38', terracotta='#bc6c55', sea='#62979b';
const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
const rise=(t,a,b)=>smooth((t-a)/(b-a));
let g=screen;
function shape(points,color,seed=2,w=1){sketchShape(g,points,hex(color),{ink:w,wash:.72,seed,smooth:false,offset:1.5})}
function line(points,w=1,p=1,seed=3){drawPen(g,penStroke(points,{w,wob:w*.35,over:2,gap:.32,seed,smooth:false}),p)}
function oval(x,y,a,b,color,s=2){shape(ellipse(x,y,a,b),color,s)}
function buildPage(){
 const cv=document.createElement('canvas');cv.width=1080;cv.height=1400;g=cv.getContext('2d');g.scale(2,2);
 const rand=rng(674);
 for(let i=0;i<90;i++)dab(g,45+rand()*450,145+rand()*180,12+rand()*24,rand()*3,hex('#a5c0c5'),.11,i+2);
 const houses=[[7,78,250,365],[80,72,214,364],[149,88,230,370],[230,105,182,363],[327,70,232,364],[395,112,205,365]];
 for(const [x,w,y,b] of houses){
 const top=y+rand()*9;shape([[x,y],[x+w,top],[x+w,b],[x,b+5]],['#dbc5a6','#e2ac88','#d9c7b3'][Math.floor(rand()*3)],x,.9);
 shape([[x-4,y],[x+7,y-8],[x+w-2,top-9],[x+w+4,top],[x+w,top+5],[x,y+5]],'#ae927c',x);
 for(let yy=y+18;yy<b-17;yy+=30)for(let xx=x+8;xx<x+w-10;xx+=20){const h=15+rand()*3;shape([[xx,yy+4],[xx+3,yy],[xx+10,yy+1],[xx+10,yy+h],[xx,yy+h]],'#788b92',xx+yy,.65);line([[xx+4,yy],[xx+4,yy+h]],.55);line([[xx-2,yy+h+2],[xx+13,yy+h+1]],.8)}
 for(let i=0;i<16;i++){let xx=x+rand()*w,yy=y+rand()*(b-y);line([[xx,yy],[xx+3+rand()*7,yy-1]],.4)}
 shape([[x+1,b-15],[x+w-3,b-17],[x+w+2,b-5],[x-2,b-4]],terracotta,x,.9);
 }
 for(let i=0;i<75;i++){let y=375+rand()*131,x=18+rand()*490;line([[x,y],[x+rand()*27,y-1]],.55)}
 for(const x of [40,375,472]){let y=375;line([[x,y],[x+1,y-82],[x+8,y-90]],1.6);oval(x+9,y-90,5,4,'#e4b874')}
 g=screen;return cv;
}
const city=buildPage();
const gray=document.createElement('canvas');gray.width=1080;gray.height=1400;const gg=gray.getContext('2d');gg.filter='grayscale(1) contrast(.8) brightness(1.15)';gg.drawImage(city,0,0);
function cup(t){
 oval(269,502,111,17,'#bcb5a6',28);
 oval(271,494,103,15,'#e8ddd0',8);
 oval(332,453,23,21,'#c19a7f',33);oval(333,452,13,12,paper);
 shape(spline([[187,413],[197,464],[211,483],[268,493],[307,483],[323,458],[335,411],[278,429],[208,424]],5,true),'#dfaa77',18,1.8);
 oval(261,414,75,16,'#caa37a',9);oval(261,414,65,10,'#aa693f',11);
 g.save();g.translate(280,412);g.rotate(-.35+.21*Math.exp(-t*2)*Math.cos(t*15));shape([[0,0],[3,1],[42,-73],[44,-82],[39,-81]],'#959896',88,.9);g.restore();
 for(let i=0;i<3;i++)line([[205+i*9,435],[210+i*8,457],[216+i*7,469]],.65);
 const points=Array.from({length:62},(_,i)=>{let u=i/61;return [252+Math.sin(u*9-t*1.8)*(7+26*u)+u*u*48,403-150*u]});line(points,1.4,.88+.12*Math.sin(t*2));
 const [sx,sy]=points.at(-1);
 const trace=[[sx,sy],[sx+11,sy-5],[sx+13,sy-19],[sx+21,sy-19],[sx+21,sy-8],[sx+41,sy-10],[sx+57,sy-28],[sx+78,sy-12],[sx+94,sy-13]];
 line(trace,1.2,rise(t,.45,2.65)*(1-rise(t,4.1,5.3)));
}
function boat(t,x,y,s){g.save();g.translate(x,y);g.rotate(.06*Math.sin(t*2));g.scale(s,s);
 shape([[-48,0],[45,-3],[32,12],[-33,12]],terracotta,39,1.3);line([[0,0],[-2,-69]],1.4);shape([[-5,-66],[-7,-4],[-40,-5]],'#e6c68b',71);shape([[2,-51],[3,-4],[29,-5]],'#a9c0bb',72);g.restore()}
const cues=[
[0,3.13,'میدونم زیاد غرق میشی','تو دنیای فکر و خیال'],[3.44,5.38,'بیا بهت یه کلمهٔ جدید یاد بدم!'],[7.01,9.75,'این کلمه حالتی از خیال‌پردازی'],[9.82,12.3,'و غرق شدن در افکار','و رؤیاهای خوشایند رو'],[12.3,14.03,'توصیف می‌کنه.'],[14.54,16.95,'Reverie یک noun یا اسم هست'],[16.95,20.08,'و امیدوارم از استفادهٔ اون','لذت ببرید!'],[20.62,23.75,'حالا چند کلمهٔ مرتبط با این حس','رو هم یاد بگیریم.'],[24.23,26.93,'خیال‌پردازی می‌شه'],[27.28,29.86,'تخیل می‌شه'],[30.18,33.6,'غرق در فکر شدن می‌شه'],[33.84,36.1,'و رؤیا می‌شه'],[36.51,39.9,'پس دفعهٔ بعد که غرق در افکار','و خیال‌های قشنگت شدی،'],[39.9,43.7,'می‌تونی از کلمهٔ زیبای Reverie','استفاده کنی!']];
const words=[[5.82,14.1,'Reverie'],[25.95,27.22,'Daydreaming'],[28.77,30.1,'Imagination'],[32.24,33.76,'Lost in thought'],[35.4,36.5,'Dream'],[40.7,43.25,'Reverie']];
const grain=document.createElement('canvas');grain.width=grain.height=160;let gc=grain.getContext('2d'),im=gc.createImageData(160,160),random=rng(88);for(let i=0;i<im.data.length;i+=4){im.data[i]=55;im.data[i+1]=40;im.data[i+2]=25;im.data[i+3]=random()*15}gc.putImageData(im,0,0);const tooth=screen.createPattern(grain,'repeat');
window.DUR=43.8857;
window.render=t=>{
 g=screen;g.setTransform(2,0,0,2,0,0);g.fillStyle=paper;g.fillRect(0,0,540,960);
 const loop=rise(t,39.5,43.7),open=rise(t,.3,4.5)*(1-loop),z=2.15-1.15*open;
 const shot=(a,b,c,d)=>rise(t,a,b)*(1-rise(t,c,d));
 const observer=shot(13.8,15.2,19.25,20.7)+shot(23.7,24.8,26.5,27.8);
 const vessel=shot(26.7,28.1,29.5,30.8)+shot(33.2,34.7,37.5,39.6);
 const passer=shot(30,31.1,32.9,34.2);
 const zoom=z+.62*observer+.62*vessel+.56*passer;
 g.save();g.translate(270,382);g.scale(zoom,zoom);g.translate(-270+110*observer-78*passer,-(447-65*open)+47*vessel);
 
 const pageY=32;
 g.drawImage(gray,0,pageY,540,700);
 g.save();g.beginPath();const r=rise(t,5.78,12)*760;for(let i=0;i<=90;i++){const a=i*Math.PI/45,rad=r*(1+.045*Math.sin(7*a)+.023*Math.sin(17*a));const x=260+rad*Math.cos(a),y=313+rad*Math.sin(a);if(!i)g.moveTo(x,y);else g.lineTo(x,y)}g.closePath();g.clip();g.drawImage(city,0,pageY,540,700);g.restore();
 let ph=Math.floor(t*12)/12;
 const cyclist={x:((t*39+135)%680)-75,y:424,S:80,yaw:1.32};
 drawPrims(g,[...bike(cyclist,ph*6,hex(sea)),...figure(LOOK.cyclB,cycle(ph*6),cyclist,{seed:12,boil:Math.floor(ph*12)%4})],{color:rise(t,6,9)});
 const person={x:94+Math.sin(t*.3)*14,y:478,S:185,yaw:1.03};drawPrims(g,figure(LOOK.walkA,stand({headYaw:.22*Math.sin(t*.8),nod:.14*Math.sin(t*.6),handR:[.11,.73+.03*Math.cos(t),.19]}),person,{seed:11,boil:Math.floor(ph*12)%4}));
 let walker={x:418+32*Math.sin(t*.37),y:422,S:124,yaw:-1.28};drawPrims(g,figure(LOOK.walkB,t>30&&t<34?wave(ph*5):walk(ph*3.5),walker,{seed:4}));
 for(let i=0;i<3;i++){let x=(t*27+i*24)%560,y=218-12*Math.sin(t*.8+i);line([[x-9,y-4*Math.cos(ph*7)],[x,y+2],[x+10,y-5*Math.cos(ph*7)]],1.4)}
 if(t>=27.2&&t<41){let p=rise(t,27.2,29);boat(t,280+49*Math.sin(t*.52),352-102*rise(t,33.8,36.4)+5*Math.cos(t),p*(1-rise(t,38,41)))}
 line([[40,489],[188,474],[420,490],[503,503]],1.2);cup(t);g.restore();
 plate(g,t);
 if(t<3.43){
   g.save();g.fillStyle='#294c50';g.textAlign='center';g.direction='rtl';g.font='bold 36px "Noto Sans Arabic"';
   g.globalAlpha=1-rise(t,2.03,2.65);g.fillText('بازم زیاد فکر و خیال کردی؟',262,558,446);g.restore();
 }
 for(const [a,b,w] of words)if(t>=a&&t<b){handwrite(g,w,258,590,w.length>12?47:61,rise(t,a,a+.3),{font:'Caveat',weight:600,align:'center',col:hex('#305b60')})}
 for(const [a,b,...lines] of cues)if(t>=a&&t<b){g.save();g.direction='rtl';g.textAlign='center';g.font='bold 25px "Noto Sans Arabic"';
 const width=Math.min(455,Math.max(...lines.map(s=>g.measureText(s).width))+40);
 const height=lines.length*37+12;
 const top=706-height/2;
 g.fillStyle='#304d50';g.beginPath();g.moveTo(250-width/2,top+2);
 g.lineTo(249+width/2,top);g.lineTo(254+width/2,top+height-3);
 g.lineTo(250-width/2-3,top+height);g.closePath();g.fill();
 g.fillStyle='#fffaed';g.textBaseline='middle';
 lines.forEach((s,i)=>g.fillText(s,250,top+height/2+(i-(lines.length-1)/2)*37,width-25));g.restore()}
 g.fillStyle=tooth;g.fillRect(0,0,540,960);
};
await document.fonts.load('600 40px Caveat');window.render(0);window.READY=true;
