import {hex, ellipse, penStroke, drawPen, sketchShape, spline, wash} from './engine.js';

const sea='#71a9ac', red='#c66e51', gold='#dfb76e', paper='#f5eede';
const sin=Math.sin, cos=Math.cos;
function shape(g, points, color, seed=13) {
  sketchShape(g,points,hex(color),{seed,ink:1.25,wash:.72,offset:1.5,smooth:false});
}
function oval(g,x,y,rx,ry,color) {
  shape(g,ellipse(x,y,rx,ry,36),color);
}
function ink(g,points,width=1) {
  drawPen(g,penStroke(points,{w:width,wob:.4,over:1.5,seed:17,gap:.25}),1);
}
function background(g,color) {
  wash(g,ellipse(270,347,234,174,76),hex(color),{a:.58,j:8,layers:3,seed:19});
}

export function mooring(g,t) {
  background(g,'#9bbbba');
  for(let i=0;i<18;i++){
    const x=58+(i*139)%410, y=292+(i*43)%197;
    ink(g,spline([[x,y],[x+12,y+2*sin(t*2+i)],[x+32,y-1]],5,false),.8);
  }
  const x=293+9*sin(t*1.8), y=356+7*cos(t*2);
  g.save();g.translate(x,y);g.rotate(.11*sin(t*2));
  shape(g,[[-93,19],[-74,-19],[35,-36],[100,-7],[51,32],[-59,42]],'#b78969');
  shape(g,[[-75,14],[-61,-11],[38,-24],[74,-6],[40,17],[-53,29]],'#e6c596');
  for(let i=0;i<3;i++)ink(g,[[-57+i*9,3+i*6],[57+i*4,-11+i*4]]);
  ink(g,[[-24,1],[96,-75]],4);oval(g,104,-80,18,5,red);
  g.restore();
  shape(g,[[63,287],[77,286],[82,456],[65,457]],'#927a60');
  ink(g,spline([[74,335],[99,354+11*sin(t*2)],[154,380],[x-84,y+21]],8,false),2);
  oval(g,73,335,11,5,gold);
}

export function album(g,t) {
  background(g,'#d9b785');
  shape(g,[[63,231],[255,216],[473,238],[469,483],[270,472],[60,487]],'#a67a63');
  shape(g,[[68,223],[254,209],[471,229],[462,469],[270,456],[67,475]],'#ead3a6');
  ink(g,[[262,212],[267,454]],2);
  for(let i=0;i<3;i++){
    g.save();g.translate(160+i*108,327+24*sin(i));g.rotate(-.27+i*.21);
    const offset=65*Math.max(0,1-t/.8);
    g.translate(0,offset);
    shape(g,[[-57,-45],[60,-45],[60,57],[-57,57]],paper);
    shape(g,[[-49,-36],[51,-36],[51,38],[-49,38]],i===1?sea:'#b6c0a1');
    oval(g,24,-20,10,10,gold);
    shape(g,[[-48,35],[-11,1],[7,18],[28,-2],[51,24],[51,37]],'#789888');
    g.restore();
  }
  const glow=(t*.8)%1;
  g.save();g.globalAlpha=.85*sin(Math.PI*glow);
  ink(g,[[393,251],[393,227]],1.7);ink(g,[[381,239],[405,239]],1.7);g.restore();
}

export function swing(g,t) {
  background(g,'#c5cda2');
  ink(g,spline([[59,260],[146,210],[248,207],[423,166]],8,false),12);
  for(let i=0;i<15;i++){
    const x=70+i*25,y=205+20*sin(i);
    g.save();g.translate(x,y);g.rotate(sin(t*2+i)*.35);
    oval(g,0,0,15,7,i%2?'#94ac75':'#b7b86d');g.restore();
  }
  g.save();g.translate(268,205);g.rotate(.32*sin(t*2.6));
  ink(g,[[-34,0],[-41,212]],2);ink(g,[[34,0],[41,212]],2);
  shape(g,[[-48,205],[46,205],[42,222],[-46,222]],red);
  oval(g,0,176,26,26,'#deb292');oval(g,0,134,13,15,'#bd8a63');
  ink(g,[[-9,161],[-33,181],[-40,181]],6);ink(g,[[12,165],[33,180],[41,181]],6);
  ink(g,[[-10,201],[-18,230],[-26,246]],8);ink(g,[[13,201],[25,226],[32,244]],8);
  g.restore();
}

export function windowRain(g,t) {
  background(g,'#a7bcc8');
  shape(g,[[123,198],[419,200],[417,478],[122,481]],'#8b7467');
  g.save();g.beginPath();g.rect(140,216,260,244);g.clip();
  oval(g,270,341,158,150,'#9fb8bb');oval(g,335,279,26,27,gold);
  for(let i=0;i<28;i++){
    const x=145+(i*71)%254,y=204+(i*49+t*(54+i%4*25))%271;
    ink(g,[[x,y],[x-8,y+17]],.8);
  }
  g.restore();
  ink(g,[[271,205],[270,473]],5);ink(g,[[129,351],[414,351]],5);
  g.save();g.translate(214,451);g.rotate(.06*sin(t*2));
  oval(g,49,13,19,17,red);oval(g,49,13,11,10,paper);
  shape(g,[[-45,-8],[43,-8],[36,47],[-31,48]],red);
  oval(g,-1,-8,43,9,'#7b5544');
  ink(g,spline([[1,-11],[9*sin(t*2),-27],[-5,-49],[8,-70]],7,false),1.15);
  g.restore();
}

export function paperBoat(g,t) {
  background(g,'#acc7bb');
  for(let i=0;i<18;i++){
    const x=47+(i*137)%428,y=328+(i*57)%157;
    ink(g,spline([[x,y],[x+9,y+3*sin(t*2+i)],[x+24,y-2]],5,false),.75);
  }
  g.save();g.translate(129+ Math.min(t,3)*102,369+6*sin(t*3));g.rotate(.09*sin(t*2.4));
  shape(g,[[-73,-9],[-37,30],[39,27],[74,-9]],'#d49367');
  shape(g,[[-71,-9],[-26,-23],[0,-72],[41,-23],[72,-9]],'#f4dfac');
  ink(g,[[-27,-23],[17,-10],[42,-24]],1.5);
  ink(g,spline([[-98,22],[-120,23],[-151,28],[-176,27]],7,false),1);
  g.restore();
}
