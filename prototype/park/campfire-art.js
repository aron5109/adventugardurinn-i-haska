// © 2026 Aron Þór Guðmundsson — Eldstæðið. Original indexed-pixel artwork.
const CAMPFIRE_ART=(()=>{
  const W=124,H=92,INK='#282736',cache=new Map();
  const outfits=[
    {dark:'#443144',coat:'#9c3d42',seam:'#692f40',light:'#d47356',hat:'#58334e',trim:'#c17069',scarf:'#e7b961',boot:'#47354b',skin:'#efac80',hair:'#643a36'},
    {dark:'#253744',coat:'#3c6577',seam:'#2d4a61',light:'#679e9b',hat:'#354c67',trim:'#779db2',scarf:'#db8757',boot:'#443e50',skin:'#c88f6b',hair:'#493544'}
  ];
  function make(frame){
    const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
    const c=canvas.getContext('2d');
    const r=(color,x,y,w=1,h=1)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
    const p=(color,...v)=>{for(let y=Math.min(...v.filter((_,i)=>i%2));y<Math.max(...v.filter((_,i)=>i%2));y++){
      const xs=[];for(let i=0;i<v.length;i+=2){const j=(i+2)%v.length,a=v[i+1],b=v[j+1];if((a>y+.5)!==(b>y+.5))xs.push(v[i]+(y+.5-a)*(v[j]-v[i])/(b-a));}
      xs.sort((x,z)=>x-z);for(let i=0;i<xs.length;i+=2){const x=Math.ceil(xs[i]-.5),u=Math.ceil(xs[i+1]-.5);if(u>x)r(color,x,y,u-x);}
    }};
    const line=(color,x,y,X,Y,w=1)=>{const d=Math.max(Math.abs(X-x),Math.abs(Y-y),1);for(let i=0;i<=d;i++)r(color,Math.round(x+(X-x)*i/d),Math.round(y+(Y-y)*i/d),w,w)};
    p('#728ba4',0,84,25,79,88,79,123,84,115,89,86,91,37,91,7,90);
    p('#aac3d6',4,84,31,81,90,81,117,84,107,88,89,87,52,90,15,88);
    p('#68555a',40,82,48,76,60,74,77,76,85,81,80,87,48,87);
    for(const [x,y] of [[43,80],[49,77],[57,76],[72,76],[79,78],[79,83],[72,85],[63,86],[54,85],[46,83]]){p('#5a5965',x,y+1,x+3,y-1,x+7,y,x+8,y+3,x+4,y+5,x,y+4);r('#a49994',x+2,y,4,1);r('#77707b',x+3,y+3,3,1);}
    line('#402b29',51,81,73,77,3);line('#4c342e',55,77,71,83,3);line('#925637',56,80,69,78);r('#db6937',59,81,9,1);
    const tips=[[60,48,67,64,73,62],[63,43,65,63,75,62],[58,51,68,57,73,66],[62,47,70,58,75,63],[56,53,65,63,75,60],[60,45,67,61,73,65]];
    const [tx,ty,mx,my,sx,sy]=tips[frame];
    p('#923b39',50,77,49,71,52,62,55,63,tx,ty,tx+3,ty+8,mx,my,sx,sy,sx+3,71,76,77,69,82,57,82);
    p('#ed7130',52,77,52,71,55,66,57,68,tx+1,ty+5,tx+5,ty+15,mx+1,my+4,sx,sy+5,73,74,68,80,57,80);
    p('#ffad46',55,76,57,70,61,67,tx+3,ty+13,tx+7,ty+21,65,73,70,70,70,76,67,79,59,79);
    p('#fff0a1',59,77,62,72,64,74,65,70,67,76,65,79,61,79);
    for(let j=0;j<3;j++){const step=(frame+j*2)%6;r(j===0?'#ffd769':'#d9824a',56+j*7+step,56-j*5-step*3,1+(j===0),2);}
    function child(i,x,y){
      const k=outfits[i],d=i?-1:1,b=[0,0,1,2,1,0][(frame+i*2)%6],reach=[0,1,2,2,1,0][(frame+i*2)%6];
      const P=(color,...vs)=>p(color,...vs.map((v,j)=>j%2?y+v:x+d*v));
      const R=(color,a,b,w=1,h=1)=>r(color,x+(i?-a-w+1:a),y+b,w,h);
      P(INK,-12,-22,-6,-27,7,-25,11,-19,11,-12,8,-9,9,-3,12,-1,11,1,2,1,-2,-5,-6,-1,-13,-1,-14,-3,-9,-11,-13,-13);
      P(k.boot,-10,-5,-6,-7,-3,-4,-7,-2,-12,-2);P(k.boot,3,-6,7,-6,10,-3,10,0,4,0);
      R('#82747a',-12,-2,6);R('#82747a',4,0,6);
      P(k.dark,-9,-26,5,-28,9,-22,11,-15,7,-10,-11,-11,-12,-18);
      P(k.coat,-8,-25,4,-27,8,-21,9,-15,5,-12,-9,-13,-10,-18);
      P(k.light,-7,-24,-2,-24,-4,-21,-6,-17,-8,-17);R(k.seam,4,-19,2,6);R(k.light,-5,-17,5);
      P(INK,-9,-38,-6,-44,3,-46,9,-40,10,-34,13,-31,11,-27,5,-24,-5,-25,-10,-30);
      P(k.hair,-8,-37,-4,-41,6,-42,9,-37,9,-30,6,-27,-5,-27,-8,-30);
      P(k.skin,-5,-36,3,-39,8,-37,8,-34,11,-32,8,-30,8,-28,2,-27,-4,-29,-5,-31);
      R('#fff0c9',5,-35,2);R('#282431',7,-35,1,2);R('#b4715f',6,-30,3);
      if(i===0){P(k.hat,-10,-37,-9,-43,-4,-47,3,-47,8,-44,10,-39,8,-36,-4,-36);R(k.trim,-8,-39,16,2);R('#e4a38d',-6,-43,6,2);P(k.trim,-4,-47,-6,-50,-2,-52,1,-50,0,-47);}
      else{P(k.hat,-11,-35,-10,-44,-4,-48,5,-47,10,-42,11,-37,7,-35,7,-41,2,-43,-5,-41,-7,-33);P(k.trim,-10,-36,-7,-42,-2,-45,5,-44,8,-41,7,-39,2,-42,-4,-41,-6,-36);}
      P(k.scarf,-7,-28,3,-27,8,-26,7,-23,-2,-23,-5,-19,-8,-19,-7,-26);
      P(INK,3,-24,8,-22,13,-22-b,17+reach,-24-b,19+reach,-21-b,16+reach,-17-b,12,-17-b,7,-17,4,-19);
      P(k.light,5,-23,9,-21,13,-21-b,16+reach,-22-b,17+reach,-20-b,13,-18-b,9,-18,6,-19);
      R(k.scarf,16+reach,-23-b,4,4);
      const hx=x+d*(18+reach),hy=y-21-b,ex=i?75:49,ey=y-28-b*2;
      line('#50312b',hx,hy,ex,ey);line('#bd8d59',hx,hy-1,ex,ey-1);
      p('#754438',ex-2,ey-2,ex+2,ey-4,ex+5,ey-2,ex+4,ey+2,ex,ey+3,ex-3,ey+1);
      r('#fff0d3',ex-1,ey-2,4,3);r('#e4a576',ex,ey+1,3,1);
    }
    child(0,24,86);child(1,94,88);
    return canvas;
  }
  function frameAt(time,reducedMotion){return Math.floor(Math.max(0,time||0)*(reducedMotion?3:8))%6;}
  function draw(ctx,{x,y,width,height,time=0,reducedMotion=false}){
    const frame=frameAt(time,reducedMotion);
    if(!cache.has(frame))cache.set(frame,make(frame));
    ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(cache.get(frame),Math.round(x-width/2),Math.round(y-height),Math.round(width),Math.round(height));ctx.restore();
  }
  return Object.freeze({draw,frameAt});
})();
