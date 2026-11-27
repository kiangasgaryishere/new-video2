// Five illustrated moving plates. Coordinates describe a 540 x 960 portrait page.
import {hex,ellipse,spline,sketchShape,drawPen,penStroke,wash,figure,drawPrims} from './engine.js';
import {LOOK,stand} from './poses.js';
const paper='#f5eede', navy='#334f63', ochre='#db9a53', teal='#6dada6', rose='#d07464';
const clamp=x=>Math.max(0,Math.min(1,x));
function paint(g,pts,color,seed=1,w=1.15){sketchShape(g,pts,hex(color),{seed,ink:w,wash:.84,smooth:false,offset:1.4})}
function stroke(g,pts,w=1,p=1,seed=3){drawPen(g,penStroke(pts,{w,wob:.32*w,over:1.4,seed,gap:.2}),clamp(p))}
function curve(g,pts,w=1,p=1){stroke(g,spline(pts,7,false),w,p)}
function blob(g,pts,c,s){paint(g,spline(pts,8,true),c,s)}
function oval(g,x,y,a,b,c,s){paint(g,ellipse(x,y,a,b,44),c,s)}
function cloud(g,x,y,s){
 g.save();g.translate(x,y);g.scale(s,s);
 blob(g,[[-74,12],[-68,1],[-49,-2],[-40,-20],[-19,-23],[-4,-41],[16,-39],[33,-21],[54,-19],[60,-6],[76,0],[79,11],[42,15],[5,12],[-30,17]],'#d7e3de',63);
 curve(g,[[-52,9],[-33,3],[-19,7]],.7);g.restore();
}
function sky(g,color){
 const pts=Array.from({length:96},(_,i)=>{const a=i*Math.PI/48;const k=1+.024*Math.sin(a*15)+.015*Math.sin(a*29);return [260+247*Math.cos(a)*k,342+210*Math.sin(a)*k]});
 wash(g,pts,hex(color),{seed:45,a:.56,j:7,layers:3});
}
function balloon(g,x,y,s,t){
 g.save();g.translate(x,y);g.rotate(.075*Math.sin(t*2));g.scale(s,s);
 blob(g,[[-48,-25],[-40,-58],[-17,-77],[12,-78],[39,-63],[49,-37],[43,-8],[16,28],[8,38],[-7,38],[-32,8]],rose,21);
 for(let j=-1;j<=1;j++)curve(g,[[j*11,-75],[j*29,-43],[j*26,-14],[j*5,36]],1.2);
 stroke(g,[[-9,37],[-6,54],[7,54],[10,37]],1);
 paint(g,[[-11,51],[11,51],[8,66],[-8,65]],ochre);g.restore();
}
function eye(g,t){
 sky(g,'#e0b99c'); const cx=265,cy=346;
 const slit=.32+.68*clamp(t*3.2)+.06*Math.sin(t*3);
 const rim=spline([[-212,0],[-150,-49],[-57,-81],[24,-86],[116,-68],[211,-2],[145,47],[50,72],[-57,68],[-142,43]],9,true).map(([x,y])=>[cx+x,cy+y*slit]);
 paint(g,rim,'#f9f4df',5,2.6);
 g.save();g.beginPath();rim.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();
 const x=249+16*Math.sin(t*1.5);oval(g,x,cy,70,79,teal,9);
 for(let i=0;i<48;i++){let a=i*Math.PI/24;stroke(g,[[x+36*Math.cos(a),cy+36*Math.sin(a)],[x+(58+5*Math.cos(i))*Math.cos(a+.05),cy+67*Math.sin(a+.05)]],.75)}
 oval(g,x,cy,36,43,navy,19);balloon(g,x,cy+1-4*Math.sin(t*2),.45,t);oval(g,x-25,cy-31,7,9,paper,8);g.restore();
 curve(g,[[50,336],[147,257],[268,242],[389,267],[466,321]],1.5);
 for(let i=0;i<11;i++){let x=91+i*32,y=265+Math.pow((x-265)/176,2)*50;curve(g,[[x,y],[x-6,y-11],[x-8,y-20]],1)}
 curve(g,[[94,409],[182,444],[306,450],[395,430]],1);
}
function day(g,t){
 sky(g,'#abd0d4');cloud(g,110+t*6,245,.76);cloud(g,397-t*5,302,.64);
 const x=296+20*Math.sin(t),y=273-15*Math.sin(t*.9);
 curve(g,[[154,434],[181,386],[223,398],[x,y+60]],1.3);
 balloon(g,x,y,1.27,t);
 drawPrims(g,figure(LOOK.walkA,stand({headYaw:.35,nod:.27,handR:[.12,.81,.22]}),{x:137,y:526,S:170,yaw:.92},{seed:23,boil:Math.floor(t*12)%3}));
 for(let i=0;i<10;i++)stroke(g,[[49+i*17,528+(i%3)*2],[82+i*17,527+(i%4)*2]],.7)
}
function imagination(g,t){
 sky(g,'#ead2a5');const phase=clamp(t/.94),flap=Math.sin(t*5),lift=22*Math.sin(t*1.7);
 g.save();g.translate(275+24*Math.sin(t*1.4),360-lift);g.rotate(-.13+.06*Math.sin(t*2));
 const wing=28+phase*(80+flap*30);
 paint(g,[[-106,29],[-60,-wing*.82],[-2,3],[30,29]],'#84b8ae',34);
 paint(g,[[-111,33],[-28,2],[64,1],[21,43],[-31,55]],'#d69768',17);
 paint(g,[[-31,35],[26,-wing],[66,-wing-27],[34,9]],'#61a5a5',42);
 paint(g,[[19,34],[82,-37],[116,-40],[94,-25],[79,-22],[54,29]],'#e2aa73',44);
 stroke(g,[[-105,33],[-25,30],[23,43]],1.5);g.restore();
 g.save();g.translate(171+48*t,456+7*Math.sin(t*4));g.rotate(-.68);paint(g,[[0,0],[6,-18],[7,-109],[-2,-109],[-3,-18]],ochre);paint(g,[[0,0],[-3,-18],[6,-18]],'#ab8563');g.restore();
 curve(g,[[76,469],[135,444],[162,457],[175,475],[155,483],[150,468],[202,451],[254,464],[309,450]],1.4,clamp(t));
}
function thoughts(g,t){
 sky(g,'#bfc7c8');const dx=530-t*328;
 g.save();g.translate(dx,0);
 for(let i=0;i<3;i++){let x=i*231;blob(g,[[x,289],[x+18,273],[x+206,273],[x+225,287],[x+225,375],[x,376]],'#73a49f',i+21);
 for(let k=0;k<5;k++){let u=x+12+k*41;paint(g,[[u,293],[u+29,293],[u+29,328],[u,328]],'#c2d7d5',k)}
 for(let q of [37,187])oval(g,x+q,380,12,11,navy);
 stroke(g,[[x+4,349],[x+220,349]],3)}g.restore();
 stroke(g,[[13,395],[525,395]],2);stroke(g,[[22,401],[513,401]],1);
 drawPrims(g,figure(LOOK.walkB,stand({nod:-.2,handR:[.03,.87,.15],headYaw:.2}),{x:236,y:539,S:228,yaw:-1.25},{seed:8,boil:Math.floor(t*12)%4}));
 const coil=Array.from({length:86},(_,i)=>{let u=i/85,a=u*13+t*.5;return [269+u*54+Math.cos(a)*u*38,317-u*99+Math.sin(a)*u*20]});stroke(g,coil,1.3,clamp(.2+t*.8));
}
function dream(g,t){
 sky(g,'#8299b5');oval(g,366,246,46,47,'#e5b666',7);
 for(let i=0;i<19;i++){let x=63+(i*83)%404,y=207+(i*43)%217,a=2+1.8*Math.sin(t*2+i);stroke(g,[[x-a,y],[x+a,y]],.95);stroke(g,[[x,y-a],[x,y+a]],.95)}
 g.save();g.translate(248+20*Math.sin(t),367-12*Math.sin(t*1.8));g.rotate(-.08+.055*Math.sin(t*2));
 blob(g,[[-129,-5],[-102,-38],[-48,-47],[15,-38],[74,-12],[103,-13],[110,-35],[139,-50],[132,-21],[124,-10],[149,-7],[159,5],[128,6],[109,0],[77,17],[39,39],[-12,50],[-85,37],[-119,17]],'#68979e',92);
 blob(g,[[-47,18],[-12,25],[-32,52],[-62,63]],'#557d8a',71);
 oval(g,-89,-6,3,3,navy);curve(g,[[-124,4],[-110,14],[-91,17]],1.1);
 for(let k=0;k<5;k++)curve(g,[[-105+k*9,19],[-95+k*10,28],[-83+k*10,33]],.8);
 g.restore();cloud(g,99-t*8,449,.82);cloud(g,389+t*6,470,.89)
}
// The dictionary spread makes the grammatical role a physical place on the page.
function noun(g,t){
 sky(g,'#c4d5ca');
 g.save();g.translate(270,364);g.rotate(-.035);
 const left=[[-205,-91],[-141,-105],[-65,-101],[0,-78],[0,114],[-69,95],[-152,96],[-204,107]];
 const right=left.map(([x,y])=>[-x,y]);
 for(const side of [left,right]){
   paint(g,side.map(([x,y])=>[x,y+9]),'#77958f',71);
   paint(g,side,'#fff2ce',72);
 }
 curve(g,[[0,-78],[-3,12],[0,114]],1.4);
 g.textAlign='center';g.fillStyle=navy;g.font='600 42px Caveat';g.fillText('Reverie',-102,-23);
 g.font='bold 19px "Noto Sans Arabic"';g.fillText('خیال‌پردازی',-102,18);
 curve(g,[[-168,39],[-102,35],[-42,42]],1,clamp(t*2));
 const stamp=clamp((t-.50)/.39);
 g.save();g.translate(96,-5-25*(1-stamp));g.rotate(-.12);g.globalAlpha=stamp;
 stroke(g,[[-66,-33],[67,-32],[67,29],[-68,29],[-66,-33]],2.2);
 g.fillStyle='#94583d';g.font='bold 44px Caveat';g.fillText('noun',0,12);g.restore();
 g.font='bold 20px "Noto Sans Arabic"';g.fillStyle=navy;g.fillText('اسم',95,58);g.restore();
}
const spreads=[
 {at:14.12,end:20.62,draw:noun},{at:20.62,end:27.28,draw:day},
 {at:27.28,end:30.18,draw:imagination},{at:30.18,end:33.84,draw:thoughts},
 {at:33.84,end:39.5,draw:dream}
];
function smoothstep(x){const u=clamp(x);return u*u*(3-2*u)}
function page(g,spread,t,offset){
 g.save();g.translate(offset,0);g.beginPath();g.rect(0,0,540,960);g.clip();
 g.fillStyle=paper;g.fillRect(0,0,540,960);spread.draw(g,Math.max(0,t-spread.at));g.restore();
}
export function plate(g,t){
 if(t<3.65){
   const push=smoothstep((t-2.02)/1.63),scale=Math.exp(3.18*push);
   const cx=249+16*Math.sin(t*1.5),cy=346;
   const x=cx+(270-cx)*push,y=cy+(378-cy)*push;
   g.save();g.beginPath();g.rect(0,0,540,960);
   if(push>0){
     const radius=36*scale*smoothstep((t-2.36)/1.27);
     g.moveTo(x+radius,y);g.ellipse(x,y,radius,radius*1.15,0,0,2*Math.PI);
   }
   g.clip('evenodd');g.fillStyle=paper;g.fillRect(0,0,540,960);
   g.translate(x,y);g.scale(scale,scale);g.translate(-cx,-cy);eye(g,t);g.restore();return;
 }
 const duration=.72;
 for(let i=0;i<spreads.length;i++){
   const spread=spreads[i];
   if(t<spread.at-duration/2||t>spread.end+duration/2)continue;
   const entering=smoothstep((t-spread.at+duration/2)/duration);
   const leaving=smoothstep((t-spread.end+duration/2)/duration);
   page(g,spread,t,540*(1-entering-leaving));
 }
}
