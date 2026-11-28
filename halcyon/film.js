import {mooring, album, swing, windowRain, paperBoat} from './inserts.js';
import {hex,ellipse,sketchShape,penStroke,drawPen,drawPrims,figure,bike,spline,wash,handwrite,rng} from './engine.js';
import {LOOK,cycle,run,sit,wave} from './poses.js';
const ctx=document.querySelector('canvas').getContext('2d'),paper='#f5eede',ink='#344c4c',sea='#71a9ac',red='#c66e51',gold='#dfb76e';
let g=ctx;
const S=Math.sin,C=Math.cos,clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
function path(p,color,seed=2,w=1){sketchShape(g,p,hex(color),{seed,ink:w,wash:.78,smooth:false,offset:1.4})}
function line(p,w=1,n=1){drawPen(g,penStroke(p,{w,gap:.3,wob:.4,over:1.3,seed:12}),clamp(n))}
function oval(x,y,rx,ry,col){path(ellipse(x,y,rx,ry,40),col,9)}
function brush(p,c,a=.55){wash(g,p,hex(c),{a,j:4,seed:9,layers:3,edge:.26})}
function curve(p,w=1,n=1){line(spline(p,7,false),w,n)}
function layer(draw){const c=document.createElement('canvas');c.width=1080;c.height=1280;g=c.getContext('2d');g.scale(2,2);draw();g=ctx;return c}
const harbour=layer(()=>{
 const r=rng(43);
 brush(ellipse(267,323,262,178,76),'#aecacf',.55);oval(380,218,30,30,'#e9bf73');
 for(let k=0;k<2;k++){const y=316+k*29,p=Array.from({length:25},(_,i)=>[i*22,y-24-31*S(i*.55+k)-r()*11]);brush([...p,[527,368],[8,366]],k?'#88a89c':'#a2b3be');line(p,.62)}
 for(let i=0;i<13;i++){const x=7+i*40+r()*7,y=309+r()*22,h=24+r()*28,w=22+r()*13;
 path([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],i%3?'#dabf97':'#e9cead',i,.8);
 path([[x-3,y],[x+8,y-13],[x+w-5,y-15],[x+w+4,y]],i%2?'#b98673':'#9a8c79',i,.9);
 for(let j=0;j<2;j++)for(let k=0;k<2;k++){let a=x+4+j*12,b=y+6+k*12;path([[a,b],[a+4,b],[a+4,b+7],[a,b+7]],'#64818a',i,.55)}}
 brush([[10,370],[526,355],[530,446],[492,478],[415,500],[247,515],[91,484],[16,451]],sea,.72);
 for(let i=0;i<130;i++){let x=16+r()*508,y=370+r()*113;if(y>451&&Math.abs(x-270)>170)continue;line([[x,y],[x+3+r()*13,y-1]],.5)}
});
function birds(t){for(let i=0;i<4;i++){let x=(41*t+i*41)%620-42,y=213+i*8+S(t+i)*5;curve([[x-9,y-4*C(t*5+i)],[x,y+1],[x+10,y-5*C(t*5+i)]],1)}}
function skiff(t,x,y,s=1){g.save();g.translate(x,y+3*S(t*1.7));g.scale(s,s);g.rotate(.035*S(t*2));path([[-47,0],[45,-3],[31,10],[-33,11]],red);line([[0,0],[1,-72]],1.4);path([[-3,-69],[-7,-5],[-39,-5]],'#f5dc9b');path([[5,-61],[33,-8],[5,-6]],'#b5c7bb');g.restore()}
function shore(t){g.drawImage(harbour,0,0,540,640);birds(t);skiff(t,165+35*S(t*.3),412,1.13);skiff(t,400+15*S(t*.4),373,.44);
 for(let j=0;j<7;j++){let x=75+j*57+6*S(t+j);curve([[x,435+j%3*12],[x+10,436+j%3*12],[x+25,434+j%3*12]],.8)}}
function photo(t,zoom=0){
 g.save();g.translate(270,355);const s=.67+.40*zoom;g.scale(s,s);g.rotate(-.12*(1-zoom));g.translate(-270,-342);
 path([[-8,112],[547,116],[550,565],[-9,559]],'#fff4d6',62,2);shore(t);g.restore();
}
function kite(t){shore(t*.35);const x=304+45*S(t*.9),y=211+17*C(t*1.4);
 let person=figure(LOOK.walkB,run(t*4,.55),{x:142+20*S(t),y:512,S:165,yaw:1.15},{seed:2,boil:Math.floor(t*12)%3});drawPrims(g,person);
 const h=person.hand.R;curve([[h[0],h[1]],[202,383],[237,305],[x,y]],1);
 g.save();g.translate(x,y);g.rotate(.13*S(t*2));path([[0,-40],[32,-7],[0,46],[-31,-6]],gold);path([[0,-40],[32,-7],[0,46]],red);curve([[0,45],[9,59],[0,74],[-14,88]],1.2);
 for(let i=0;i<3;i++){let z=52+i*12;path([[-6,z],[7,z+4],[7,z-4],[-6,z+4]],sea,8,.7)}g.restore()}
function bicycle(t){shore(t);const x=66+((t*39)%404);const place={x,y:497,S:160,yaw:1.42};drawPrims(g,[...bike(place,t*5,hex(red)),...figure(LOOK.cyclA,cycle(t*5),place,{seed:9,boil:Math.floor(t*12)%4})])}
function record(t){
 brush(ellipse(263,363,233,157,78),'#dbb68f');
 path([[79,293],[438,271],[460,455],[98,477]],'#ad7359',7,2);
 path([[91,300],[427,283],[444,440],[104,459]],'#c09a75');
 g.save();g.translate(240,373);g.scale(1,.65);oval(0,0,105,105,'#484e54');
 for(let r=38;r<102;r+=8)line(ellipse(0,0,r,r,65),.65);
 oval(0,0,32,32,gold);g.rotate(t*2);line([[7,2],[22,3]],2);g.restore();
 oval(401,309,12,10,'#8f9b98');line([[401,308],[380,370],[324,381]],4);path([[313,378],[328,373],[338,383],[320,391]],sea);
 for(let i=0;i<3;i++){let q=(t*.48+i*.34)%1,x=290+i*30+11*S(t+i),y=291-q*107;g.save();g.globalAlpha=S(q*Math.PI);oval(x,y,5,3,ink);line([[x+4,y],[x+4,y-18],[x+11,y-14]],1.5);g.restore()}}
function ripple(t){brush(ellipse(270,370,246,146,88),sea,.63);
 for(let i=0;i<5;i++){let q=(t*.36+i*.2)%1;g.save();g.globalAlpha=S(q*Math.PI);line(ellipse(270,387,12+180*q,4+46*q,70),1.4);g.restore()}
 let u=(t*.7)%1;oval(270,233+145*u*u,4,5+4*u,'#78a6ac');
 for(let i=0;i<9;i++){let x=55+i*6,y=450+i%3*9;curve([[x,y],[x-4,y-33],[x+5*S(t+i),y-72-i%4*9]],1.2)}}
function book(t){brush(ellipse(266,353,235,145,72),'#c7d5be');path([[56,264],[243,249],[269,264],[292,250],[478,261],[465,432],[293,420],[265,435],[237,419],[62,436]],'#eedaae',14,1.6);
 curve([[268,265],[264,341],[265,431]],1.4);g.fillStyle=ink;g.textAlign='center';g.font='600 40px Caveat';g.fillText('Halcyon',159,336);g.fillText('days',366,336);
 g.font='bold 19px "Noto Sans Arabic"';g.fillText('صفت',159,377);g.fillText('روزها',366,377);curve([[107,346],[155,349],[213,345]],1.8,clamp(t*1.2));}
// A close photograph swings on its corner; the shutter holds the ink image
// until the spoken word sends the first patch of pigment across the print.
const sepiaSource=layer(()=>photo(.1,0));
const sepiaPrint=layer(()=>{
 g.filter='sepia(.8) saturate(.35)';
 g.drawImage(sepiaSource,0,0,540,640);
});
function opening(t){
 const settle=ease(t/.85),push=ease((t-1.95)/1.85),pivotX=270,pivotY=339;
 g.save();g.translate(pivotX+(1-settle)*96,pivotY-(1-settle)*58);
 g.rotate((1-settle)*.27);const scale=1.27-.27*settle;g.scale(scale,scale);g.translate(-pivotX,-pivotY);
 g.save();g.translate(270,355);
 const enlargement=(.67+.40*(.26+.69*push))/.67;
 g.scale(enlargement,enlargement);g.rotate(.12*(.26+.69*push));
 g.drawImage(sepiaPrint,-270,-355,540,640);g.restore();
 const bloom=ease((t-2.64)/.95);
 if(bloom>0){g.save();g.beginPath();const radius=580*bloom;
 for(let i=0;i<=80;i++){let a=i*Math.PI/40,r=radius*(1+.018*S(13*a));let x=235+r*C(a),y=399+r*S(a);if(i)g.lineTo(x,y);else g.moveTo(x,y)}g.closePath();g.clip();photo(t-2.64,.26+.69*push);g.restore()}
 g.restore();
}
const scenes=[
 [0,opening],[4,shore],[6.45,t=>mooring(g,t)],[9.1,t=>bicycle(t)],[12.15,t=>album(g,t)],[15.95,t=>kite(t)],[21,t=>photo(t,.5+.22*S(t*.45))],[23.62,t=>swing(g,t)],[26.4,t=>ripple(t)],[30.65,t=>book(t)],[34.48,t=>windowRain(g,t)],[37.22,t=>photo(t,.25)],[40.95,t=>shore(t)],[44,t=>kite(t)],[46.97,t=>record(t)],[50.2,t=>ripple(t)],[53.5,t=>bicycle(t)],[55.35,t=>paperBoat(g,t)],[57.55,t=>photo(t,1-ease(t/3.57))]
];
function drawScene(i,t,offset){g.save();g.translate(offset,0);g.beginPath();g.rect(0,0,540,960);g.clip();g.fillStyle=paper;g.fillRect(0,0,540,960);scenes[i][1](Math.max(0,t-scenes[i][0]));g.restore()}
// reveal direction and silhouette follow the object in the incoming shot.
const transitions=new Map([[6.45,'water'],[12.15,'print'],[23.62,'swing'],[34.48,'window']]);
function reveal(kind,p){
 g.beginPath();
 if(kind==='water'){
   const y=1090-1220*p;
   g.moveTo(-3,960);g.lineTo(-3,y);
   for(let x=0;x<=550;x+=5)g.lineTo(x,y+25*S(x/67+p*7)*sinFade(p));
   g.lineTo(550,960);g.closePath();
 }else if(kind==='print'){
   const x=263,y=327,w=730*p,h=1410*p;
   g.translate(x,y);g.rotate(-.15*(1-p));g.rect(-w/2,-h/2,w,h);
   g.rotate(.15*(1-p));g.translate(-x,-y);
 }else if(kind==='swing'){
   g.moveTo(268,-290);g.arc(268,-290,1450,-Math.PI/2, -Math.PI/2+2*Math.PI*p);g.closePath();
 }else{
   const width=560*p;
   g.rect(270-width/2-8,0,width+16,960);
 }
 g.clip();
}
const sinFade=p=>S(Math.PI*p);
function renderPicture(t){
 const blend=.66;
 const incoming=scenes.findIndex(([start],i)=>i>0&&Math.abs(t-start)<blend/2);
 if(incoming<0){
   const index=scenes.findLastIndex(([start])=>t>=start);
   drawScene(index,t,0);
   return;
 }
 const [start]=scenes[incoming];
 const p=ease((t-start+blend/2)/blend),kind=transitions.get(start);
 if(kind){
   drawScene(incoming-1,t,0);g.save();reveal(kind,p);drawScene(incoming,t,0);g.restore();
 }else{
   drawScene(incoming-1,t,-540*p);drawScene(incoming,t,540*(1-p));
 }
}
const words=[[2.68,8.94,'Halcyon'],[9.15,15.5,'halcyon days'],[30.94,36.87,'adjective'],[42.92,44,'Peaceful'],[45.80,46.97,'Carefree'],[49,50.2,'Nostalgic'],[52.04,53.46,'Tranquility'],[57.65,60.95,'Halcyon']];
const subs=await(await fetch('cues.json')).json();
const grain=document.createElement('canvas');grain.width=grain.height=128;const gc=grain.getContext('2d'),im=gc.createImageData(128,128),random=rng(83);
for(let i=0;i<im.data.length;i+=4){im.data[i]=59;im.data[i+1]=44;im.data[i+2]=32;im.data[i+3]=random()*18}gc.putImageData(im,0,0);const tooth=g.createPattern(grain,'repeat');
window.DUR=61.231;window.render=t=>{
 g.setTransform(2,0,0,2,0,0);renderPicture(t);
 if(t<2.69){g.save();g.textAlign='center';g.direction='rtl';g.fillStyle=ink;g.font='bold 33px "Noto Sans Arabic"';g.globalAlpha=1-ease((t-2.37)/.31);g.fillText('به کدوم روز برمی‌گردی؟',256,591,441);g.restore()}
 for(const [a,b,w] of words)if(t>=a&&t<b)handwrite(g,w,256,589,54,ease((t-a)/.24),{font:'Caveat',weight:600,align:'center',col:hex('#365e60')});
 for(const [a,b,...lines] of subs)if(t>=a&&t<b&&lines[0]!=='Halcyon'){
 g.save();g.font='bold 25px "Noto Sans Arabic"';g.textAlign='center';g.direction='rtl';g.textBaseline='middle';
 const width=Math.min(452,42+Math.max(...lines.map(s=>g.measureText(s).width))),h=12+37*lines.length,x=250-width/2,y=706-h/2;
 g.fillStyle='#304d50';g.beginPath();g.moveTo(x,y+2);g.lineTo(x+width,y);g.lineTo(x+width+2,y+h-2);g.lineTo(x-2,y+h);g.fill();g.fillStyle='#fff8ea';
 lines.forEach((s,i)=>g.fillText(s,250,706+(i-(lines.length-1)/2)*37,width-24));g.restore()}
 g.fillStyle=tooth;g.fillRect(0,0,540,960);
};
await document.fonts.load('600 40px Caveat');window.render(0);window.READY=true;
