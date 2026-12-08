// © 2026 Aron Þór Guðmundsson. Individually hand-plotted winter visitors.
const drawVisitorArt=(()=>{
  const CX=26,CY=44,W=55,H=48,TAU=2*Math.PI,INK='#272a3b',cache=new Map();
  // Three children, two adults, a teen and an older guest. Shapes, proportions,
  // hairstyles, construction details and stride lengths vary independently.
  const people=[
    {h:27,shoulder:6,waist:6,hem:8,hat:'rabbit',clothes:'duffle',skin:['#995d59','#df9579','#ffc5a0'],hair:'#924e44',cap:['#72324d','#ad5578','#ec9cb6'],fabric:['#592844','#933f61','#d56685','#f29ca9'],pants:['#35334c','#64607a'],trim:'#f2bc79',boots:'#75485d'},
    {h:25,shoulder:6,waist:7,hem:7,hat:'hood',clothes:'puffer',skin:['#81564c','#bf8163','#e9ab7e'],hair:'#514050',cap:['#1c4757','#386d74','#79b3a8'],fabric:['#1f4355','#326778','#69a1a3','#abcebc'],pants:['#36384a','#57647b'],trim:'#dc945c',boots:'#435065'},
    {h:29,shoulder:5,waist:5,hem:6,hat:'bobble',clothes:'vest',skin:['#8c5550','#ca8364','#f5b88b'],hair:'#5b3c42',cap:['#795249','#ac7a4d','#ecc987'],fabric:['#493d64','#705485','#a480af','#d0acce'],pants:['#3a324e','#625778'],trim:'#e3c78c',boots:'#63455e'},
    {h:37,shoulder:8,waist:6,hem:10,hat:'braid',clothes:'beltcoat',skin:['#915758','#d68d7c','#f7bc9d'],hair:'#794454',cap:['#552638','#87384b','#cb7180'],fabric:['#502a47','#823a53','#ab596b','#d18587'],pants:['#292c46','#52546e'],trim:'#dfb183',boots:'#483949'},
    {h:40,shoulder:10,waist:9,hem:9,hat:'beanie',clothes:'parka',skin:['#794c49','#b47662','#dfaa83'],hair:'#4e3a43',cap:['#384a53','#5f766f','#9fb49b'],fabric:['#2b4246','#3f5e50','#68856d','#a3b290'],pants:['#30333e','#505b65'],trim:'#ebad72',boots:'#554849'},
    {h:35,shoulder:6,waist:5,hem:6,hat:'headphones',clothes:'backpack',skin:['#986269','#cd8a7b','#f7b99a'],hair:'#3d334b',cap:['#354157','#596689','#9e9cc7'],fabric:['#2b3458','#444975','#7774a5','#b1a9d0'],pants:['#303047','#50546c'],trim:'#e4a09a',boots:'#443453'},
    {h:33,shoulder:7,waist:8,hem:9,hat:'beret',clothes:'walkingstick',skin:['#98625f','#cb927c','#f1bf99'],hair:'#c1adb0',cap:['#4e4055','#786283','#ad90ae'],fabric:['#4a4055','#655972','#93819a','#bda8b9'],pants:['#38323f','#605565'],trim:'#a9b78e',boots:'#524659'}
  ];
  const legOffsets=[0,2,4,3,1,-1,-3,-4,-2,0];
  const mod=(v,n)=>((v%n)+n)%n;
  function make(id,dir,f){
    const cv=document.createElement('canvas');cv.width=W;cv.height=H;
    const ctx=cv.getContext('2d'),d=people[id],flip=dir>=3&&dir<=5,profile=dir===0||dir===4,rear=dir>=5&&dir<=7;
    const swing=legOffsets[f],step=Math.sign(swing),bob=([1,2,6,7,9].includes(f)?1:0);
    const y0=-d.h+bob, neck=y0+(id<3?10:11),hips=-(id===3?8:id<3?8:11);
    const r=(color,x,y,w=1,h=1)=>{ctx.fillStyle=color;ctx.fillRect(CX+(flip?-x-w+1:x),CY+y,w,h);};
    function p(color,...v){
      const ys=v.filter((_,i)=>i%2);
      for(let y=Math.min(...ys);y<Math.max(...ys);y++){
        const a=[];for(let i=0;i<v.length;i+=2){const j=(i+2)%v.length,b=v[i+1],c=v[j+1];if((b>y+.5)!==(c>y+.5))a.push(v[i]+(y+.5-b)*(v[j]-v[i])/(c-b));}
        a.sort((x,z)=>x-z);for(let i=0;i<a.length;i+=2){const x=Math.ceil(a[i]-.5),z=Math.ceil(a[i+1]-.5);if(z>x)r(color,x,y,z-x);}
      }
    }
    function l(color,x,y,a,b,w=1){const d=Math.max(Math.abs(a-x),Math.abs(b-y),1);for(let i=0;i<=d;i++)r(color,Math.round(x+(a-x)*i/d),Math.round(y+(b-y)*i/d),w,w);}
    function boot(side){
      const leg=side*(profile?2:4),stride=Math.round(swing*(id===6?.65:id===1?1.05:1));
      const ox=leg+(profile?side*stride:Math.round(side*stride/3)),lift=(side===step&&Math.abs(swing)>2)?1:0;
      const toe=profile?3:1,www=(id===0||id===4)?4:3;
      p(INK,leg-www,hips-3,leg+www,hips-3,ox+www,-4-lift,ox+toe+www,-2-lift,ox+toe+www,1-lift,ox-www-1,1-lift,ox-www-1,-4-lift);
      p(side<0?d.pants[0]:d.pants[1],leg-www+1,hips-3,leg+www-1,hips-3,ox+www-1,-4-lift,ox-www,-4-lift);
      p(d.boots,ox-www,-4-lift,ox+www-1,-4-lift,ox+toe+www-1,-2-lift,ox+toe+www-1,-1-lift,ox-www,-1-lift);
      r(side<0?'#7f7483':'#af929d',ox-www,-1-lift,toe+www*2);
      r(side<0?'#786e82':d.trim,ox-1,-3-lift,2);
    }
    function arm(side,far){
      const s=d.shoulder*side,dif=Math.round(swing*(far?.45:-.35));
      const shoulder=neck+3,mid=Math.round((shoulder+hips)/2),ay=hips+(id===6?-4:id===1?1:0)+dif;
      const ax=s+side*(id===1?4:id===6?1:2)+(profile?dif:0), elbow=s+2*side;
      p(INK,s-3,shoulder-1,s+3,shoulder-1,elbow+3,mid,ax+3,ay-2,ax+3,ay+3,ax-3,ay+3,elbow-3,mid+2,s-3,shoulder+4);
      p(far?d.fabric[0]:d.fabric[1],s-2,shoulder,s+2,shoulder,elbow+2,mid,ax+2,ay-1,ax+2,ay+2,ax-2,ay+2,elbow-2,mid+1,s-2,shoulder+3);
      l(far?d.fabric[1]:d.fabric[2],s+side,shoulder+1,elbow+side,mid);
      r(id===6?'#8c7f87':d.trim,ax-2,ay,4,2);r(far?d.fabric[2]:d.fabric[3],ax-1,ay,2);
      return [ax,ay];
    }
    boot(-1);boot(1);arm(-1,true);
    const a=d.shoulder,b=d.waist,h=d.hem,fab=d.fabric;
    p(INK,-a-1,neck+2,-a+3,neck-1,a-3,neck-1,a+1,neck+2,b+1,hips-3,h+1,hips+2,2,hips+3,-h-1,hips+2,-b-1,hips-3);
    p(fab[0],-a,neck+3,-a+3,neck,a-3,neck,a,neck+2,b,hips-3,h,hips+1,2,hips+2,-h,hips+1,-b,hips-3);
    p(fab[1],-a+2,neck+3,-a+4,neck+1,a-2,neck+1,a-1,neck+3,b-1,hips-3,h-1,hips,2,hips+1,-h+2,hips,-b+1,hips-3);
    p(fab[2],-a+3,neck+3,-a+5,neck+1,a-3,neck+1,a-1,neck+3,a-4,neck+5,-a+4,neck+5);
    if(d.clothes==='duffle'){
      l('#66344e',0,neck+5,0,hips+1);for(let y=neck+6;y<hips;y+=3){r(d.trim,-2,y,5);r('#5d3c4b',1,y,1);}
      r(fab[2],-5,hips-3,3);
    }else if(d.clothes==='puffer'){
      for(let y=neck+6;y<hips;y+=3){r(fab[0],-b+1,y,2*b-1);r(fab[2],-b+2,y+1,2*b-3);}
      r(fab[3],1,neck+5,1,Math.max(1,hips-neck-6));
    }else if(d.clothes==='vest'){
      l(fab[3],-4,neck+4,-4,hips-1);l(fab[3],4,neck+4,4,hips-1);
      r(d.trim,-3,hips-3,4,2);r('#6a4f74',1,neck+6,1,Math.max(2,hips-neck-7));
    }else if(d.clothes==='beltcoat'){
      l(fab[3],-2,neck+5,0,hips);r('#562d48',-b,hips-4,b*2,2);r('#f0bc90',-1,hips-4,3,2);
      l('#b77579',-b+2,hips-2,-h+3,hips);
    }else if(d.clothes==='parka'){
      l(fab[3],0,neck+4,0,hips);r('#29434a',-6,hips-5,5,2);r('#29434a',3,hips-5,4,2);
      r(fab[3],-5,hips-5,3);r(fab[3],4,hips-5,2);
    }else if(d.clothes==='backpack'){
      if(rear||profile){
        p('#54435e',-8,neck+5,-4,neck+3,3,neck+5,4,hips-1,-2,hips+1,-8,hips-1);
        p('#9b787c',-7,neck+6,-3,neck+4,1,neck+6,2,hips-2,-7,hips-2);r('#e7aa8c',-6,hips-4,5);
      } else {l('#de9d8e',-4,neck+3,-4,hips);l('#de9d8e',4,neck+3,4,hips);r(fab[3],-1,neck+7,3);}
    }else{
      l(fab[3],-2,neck+4,-2,hips);for(let y=neck+6;y<hips;y+=4)r(d.trim,1,y,1);
      r('#c3a4aa',-6,hips-3,4);
    }
    const [ax,ay]=arm(1,false);
    if(d.clothes==='walkingstick'){
      const tip=ax+3+(swing>2?-1:1);l('#534348',ax,ay,tip,0,2);l('#b5876d',ax+1,ay,tip+1,0);r('#746278',tip,0,3);
    }
    const cx=profile?2:0,hw=id<3?5:(id===4?7:6),crown=d.cap;
    p(INK,cx-hw-1,y0+2,cx-hw+2,y0-1,cx+2,y0-2,cx+hw,y0+1,cx+hw+1,y0+6,cx+hw-1,y0+10,cx-hw+1,y0+10,cx-hw-1,y0+7);
    p(rear?d.hair:d.skin[0],cx-hw,y0+3,cx-hw+2,y0,cx+2,y0,cx+hw-1,y0+3,cx+hw,y0+6,cx+hw-2,y0+9,cx-hw+2,y0+9,cx-hw,y0+7);
    if(!rear){
      p(d.skin[1],cx-hw+2,y0+4,cx+3,y0+3,cx+hw-1,y0+4,cx+hw+(profile?2:0),y0+7,cx+hw-2,y0+8,cx-hw+2,y0+8);
      r(d.skin[2],cx+1,y0+5,3);r('#483545',cx+2,y0+6,2);if(!profile)r('#483545',cx-3,y0+6,2);
      r(d.skin[0],cx+1,y0+8,2);r(d.hair,cx-hw,y0+5,2,3);
    }
    p(crown[0],cx-hw-1,y0+4,cx-hw,y0,cx-hw+3,y0-3,cx+hw-1,y0-3,cx+hw+1,y0,cx+hw+2,y0+4,cx+1,y0+4,cx-2,y0+5,cx-hw-1,y0+5);
    p(crown[1],cx-hw,y0+3,cx-hw+1,y0,cx-hw+3,y0-2,cx+hw-1,y0-2,cx+hw,y0+1,cx+hw+1,y0+3,cx+1,y0+3,cx-2,y0+4,cx-hw,y0+4);
    l(crown[2],cx-hw+2,y0+1,cx+hw-1,y0);
    if(d.hat==='rabbit'){
      p(crown[0],cx-4,y0-2,cx-5,y0-7,cx-4,y0-9,cx-2,y0-8,cx-1,y0-2);
      p(crown[0],cx+1,y0-2,cx+1,y0-8,cx+3,y0-9,cx+4,y0-6,cx+3,y0-2);
      r(crown[2],cx-4,y0-7,1,4);r(crown[2],cx+2,y0-7,1,4);
    }else if(d.hat==='hood'){
      p(crown[0],cx-hw-2,y0+2,cx-hw+1,y0,cx-hw+1,y0+7,cx-hw+4,y0+10,cx-hw+1,y0+13,cx-hw-2,y0+10);l(crown[2],cx-hw,y0+2,cx-hw,y0+9);
    }else if(d.hat==='bobble'){
      p(crown[1],cx-3,y0-3,cx-4,y0-5,cx-2,y0-7,cx+1,y0-7,cx+2,y0-5,cx+1,y0-3);r(crown[2],cx-2,y0-6,3,2);
    }else if(d.hat==='braid'){
      p(d.hair,cx-hw,y0+4,cx-hw+2,y0+3,cx-hw+1,y0+8,cx-hw-1,y0+13,cx-hw-3,y0+13,cx-hw-2,y0+9);r(d.trim,cx-hw-2,y0+12,2);
    }else if(d.hat==='beanie'){
      r(crown[2],cx-hw,y0+2,hw*2,2);r('#52604e',cx+hw-4,y0+2,3,2);
    }else if(d.hat==='headphones'){
      l('#b89ca6',cx-hw+1,y0-2,cx+hw-2,y0-3);r('#342a44',cx-hw-1,y0+3,4,6);r('#d3a7be',cx-hw,y0+4,2,4);
    }else{
      p(crown[1],cx-hw-2,y0+1,cx-hw,y0-2,cx,y0-4,cx+hw-2,y0-4,cx+hw+2,y0-1,cx+hw+3,y0+1);
      r(crown[2],cx-2,y0-3,5);r(d.hair,cx-hw+1,y0+5,2,3);
    }
    p(d.trim,-hw+1,neck-1,hw,neck-1,hw+1,neck+1,0,neck+3,-hw,neck+2);
    if(id===0||id===3||id===6){p(d.trim,-2,neck+2,-4,neck+7,-2,neck+9,1,neck+8,2,neck+1);r(fab[3],-3,neck+7,2);}
    return cv;
  }
  return function(ctx,x,y,scale,id,heading=0,phase=0){
    if(!Number.isInteger(id)||id<0||id>=people.length)return false;
    const dir=mod(Math.round(heading/TAU*8),8),f=mod(Math.floor(phase/TAU*legOffsets.length),legOffsets.length),key=id+':'+dir+':'+f;
    if(!cache.has(key))cache.set(key,make(id,dir,f));
    ctx.save();ctx.imageSmoothingEnabled=false;
    ctx.drawImage(cache.get(key),Math.round(x-CX*scale),Math.round(y-CY*scale),Math.max(1,Math.round(W*scale)),Math.max(1,Math.round(H*scale)));
    ctx.restore();
    return true;
  };
})();
