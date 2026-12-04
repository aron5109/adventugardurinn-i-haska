// © 2026 Aron Þór Guðmundsson. Hreyfanlegar persónur Aðventugarðsins.
const NIGHT_CHARACTERS = (() => {
  'use strict';
  const TAU = Math.PI * 2;
  const rect = (c, color, x, y, w, h) => { c.fillStyle = color; c.fillRect(x, y, w, h); };
  function poly(c, color, points) {
    c.fillStyle = color; c.beginPath();
    points.forEach(([x,y],i) => i ? c.lineTo(x,y) : c.moveTo(x,y));
    c.closePath(); c.fill();
  }
  function stroke(c, color, width, points) {
    c.strokeStyle = color; c.lineWidth = width; c.beginPath();
    points.forEach(([x,y],i) => i ? c.lineTo(x,y) : c.moveTo(x,y)); c.stroke();
  }
  const imageCache = new Map();
  function drawFrame(ctx, key, w, h, render, x, y, dw, dh) {
    let frame = imageCache.get(key);
    if (!frame) {
      frame = document.createElement('canvas'); frame.width = w; frame.height = h;
      const c = frame.getContext('2d'); c.imageSmoothingEnabled = false; render(c);
      imageCache.set(key, frame);
    }
    ctx.drawImage(frame, Math.round(x), Math.round(y), Math.max(1, Math.round(dw)), Math.max(1, Math.round(dh)));
  }
  const hutJobs = {
    2: {coat:'#9a3930', light:'#c45840', hat:'#ae3439', band:'#7d6b40', face:'#ffc889', hair:'#733d29', job:'cookie'},
    3: {coat:'#2b405e', light:'#466785', hat:'#304665', band:'#c5a47d', face:'#e7ab76', hair:'#ead0aa', job:'cocoa'},
    4: {coat:'#43504a', light:'#6b7760', hat:'#9b8c79', band:'#e4c3a1', face:'#ffc895', hair:'#ddd0bb', job:'knit'},
    5: {coat:'#7f4053', light:'#a95d73', hat:'#593330', band:'#c98c45', face:'#d68c60', hair:'#5b3027', job:'bauble'}
  };
  function jar(c,x,y,w,h,color) {
    rect(c,'#36231e',x,y,w,h); rect(c,color,x+1,y+2,w-2,h-3);
    rect(c,'#b78762',x+1,y+1,w-2,1); rect(c,'#f4d292',x+1,y+3,1,h-5);
  }
  function hutWindow(c,id,frame) {
    const j = hutJobs[id], f = frame % 8;
    // Keep the original chalet's frame, garland, pendant lights and sill.
    poly(c,'#4d2b20',[[24,38],[87,38],[89,78],[15,78]]);
    poly(c,'#76502d',[[25,40],[85,40],[87,76],[19,76]]);
    poly(c,'#ab6b33',[[26,42],[83,42],[85,72],[21,72]]);
    for (let x=29;x<85;x+=7) rect(c, x%3 ? '#a16433' : '#bc7940',x,43,1,29);
    rect(c,'#c98745',25,44,58,2); rect(c,'#6c3a23',23,58,61,3);
    rect(c,'#e0a355',23,58,61,1);
    for (let k=0;k<4;k++) {
      if(id===2) {
        rect(c,'#da9a55',27+k*3,52+(k%2),4,3);
        jar(c,22+k*4,66,4,10,['#d4a962','#e6bd81','#b67841','#cb854a'][k]);
      } else if (id===3) {
        jar(c,28+k*3,47-k%2,3,10,['#efd2a3','#bc5c36','#dd9546','#ead1a4'][k]);
        rect(c,'#e19d63',22+k*3,70-k%2,3,6);
      } else if (id===4) {
        rect(c,['#bd6745','#644956','#545e4a','#dcad70'][k],27,48+k*2,12-k%2,3);
        jar(c,21+k*4,66,4,11,['#a63d34','#5a78a1','#e0bc81','#ae8060'][k]);
      } else {
        rect(c,'#eac56e',27+k*3,49+k%2,2,6);
        rect(c,['#b34538','#d4a145','#557357','#be4643'][k],23+k*3,68-k%2,3,3);
      }
    }
    jar(c,77,65,8,12,id===3?'#d9b79b':'#d38952');
    rect(c,'#a16b39',19,76,66,2);
    const x=54+(f===3||f===4?1:0), y=53+(f===7?1:0), reach=[0,2,4,6,6,4,2,0][f];
    poly(c,'#302324',[[x-8,y+8],[x+8,y+8],[x+13,y+23],[x-12,y+23]]);
    poly(c,j.coat,[[x-7,y+10],[x+7,y+10],[x+11,y+23],[x-10,y+23]]);
    rect(c,j.light,x-4,y+14,9,2); rect(c,j.band,x-4,y+17,8,1);
    if (id!==5) for(let k=-3;k<=3;k+=3) rect(c,'#dbc3a0',x+k,y+14,1,3);
    poly(c,j.hair,[[x-7,y-7],[x+6,y-8],[x+8,y-1],[x+7,y+8],[x-6,y+8],[x-8,y+3]]);
    rect(c,j.face,x-5,y-4,11,12); rect(c,'#d48a61',x+4,y-3,2,9);
    if(id===3) { poly(c,j.hair,[[x-6,y+1],[x-2,y+5],[x+3,y+4],[x+7,y+1],[x+6,y+8],[x-4,y+9]]); }
    if(id===4) rect(c,j.hair,x-7,y-5,3,9);
    rect(c,'#372124',x-2,y,2,f===6?1:2); rect(c,'#372124',x+3,y,2,f===6?1:2);
    rect(c,'#a04c38',x+1,y+5,3,1); rect(c,'#e48865',x-4,y+3,2,1);
    if(id!==5) {
      poly(c,'#3d2925',[[x-8,y-5],[x-7,y-10],[x-1,y-13],[x+5,y-12],[x+8,y-7],[x+8,y-4]]);
      poly(c,j.hat,[[x-7,y-6],[x-5,y-10],[x,y-12],[x+5,y-10],[x+7,y-6]]);
      rect(c,j.band,x-7,y-6,14,2);
    } else {
      for(const [ox,oy] of [[-7,-7],[-4,-10],[1,-10],[5,-8],[6,-4],[-7,1]]) rect(c,j.hat,x+ox,y+oy,4,4);
      rect(c,j.band,x-1,y+9,9,2);
    }
    const tx = x-14+Math.round(reach*.45), ty=y+16-reach;
    stroke(c,'#342522',5,[[x-7,y+13],[tx+1,ty+2]]);
    stroke(c,j.coat,3,[[x-7,y+13],[tx+1,ty+2]]);
    rect(c,j.face,tx-1,ty-1,4,3); rect(c,j.face,x+4,y+21,5,2);
    if(j.job==='cookie') {
      rect(c,'#744524',tx-4,ty-6,5,5);
      rect(c,'#e6a954',tx-3,ty-7,4,7); rect(c,'#f2bc65',tx-5,ty-4,7,2);
      rect(c,'#6f3d2d',tx-2,ty-6,1,1); rect(c,'#6f3d2d',tx-1,ty-2,1,1);
    } else if(j.job==='cocoa') {
      poly(c,'#ffe0b0',[[tx-4,ty-3],[tx,ty-3],[tx-1,ty+3],[tx-3,ty+3]]);
      if(f>=2 && f<=5) rect(c,'#ce945f',tx-3,ty+2,1,5);
      rect(c,'#702b2c',tx-7,73,6,4); rect(c,'#f49a73',tx-7,72,6,1);
    } else if(j.job==='knit') {
      rect(c,'#dbab8b',tx-4,ty+3,8,5); rect(c,'#b86551',tx-3,ty+3,6,2);
      stroke(c,'#fae7b9',1,[[tx-5,ty-5],[tx+1,ty+5]]);
      stroke(c,'#f8e5ac',1,[[tx+4,ty-2],[tx-2,ty+4]]);
    } else {
      rect(c,'#c3a45b',tx-2,ty-6,2,2); rect(c,'#bc323a',tx-4,ty-4,6,5);
      rect(c,'#e5684f',tx-4,ty-4,3,2); rect(c,'#ffb17b',tx-3,ty-4,1,1);
    }
    if(f%4===2) rect(c,'#fff4af',31,39,1,2);
    if(f%4===3) rect(c,'#fff4af',81,41,1,2);
    if(id===2||id===3) { // Steam over warm stall counters.
      for(let n=0;n<2;n++) {
        const ySteam=70-(f+n*3)%8; const xSteam=30+n*42+(f%4===0?1:0);
        rect(c,'rgba(254,226,195,.55)',xSteam,ySteam,2,1);
        rect(c,'rgba(254,226,195,.4)',xSteam+1,ySteam-1,1,1);
      }
    }
  }

  // Traditional order, with different shapes, clothing, and a prop or gesture for each.
  const lads = Object.freeze([
    ['Stekkjastaur','#9b3946','#d56a5c','#a3c5bd','staff',20],
    ['Giljagaur','#555779','#7887b4','#d2d9d8','milk',18],
    ['Stúfur','#666d47','#8e995a','#e4d293','pan',14],
    ['Þvörusleikir','#823945','#c46a60','#dfbd84','spoon',22],
    ['Pottaskefill','#635675','#9c79a9','#e2b189','pot',18],
    ['Askasleikir','#35556b','#6097a1','#cae1eb','bowl',17],
    ['Hurðaskellir','#893d35','#c5654c','#e1c493','knock',20],
    ['Skyrgámur','#4e6855','#78a66e','#e1ddc0','skyr',19],
    ['Bjúgnakrækir','#7d474f','#b96c73','#e9ad87','sausage',19],
    ['Gluggagægir','#4f5869','#8296b9','#bbd4e7','peek',18],
    ['Gáttaþefur','#6f466c','#a56e9a','#e0b584','nose',19],
    ['Ketkrókur','#746445','#aaa061','#d7c89c','hook',20],
    ['Kertasníkir','#854441','#cd7972','#f6d68f','candle',17]
  ].map(([name,coat,trim,scarf,prop,height])=>Object.freeze({name,coat,trim,scarf,prop,height})));
  function prop(c,p,x,y) {
    switch(p) {
      case 'staff': rect(c,'#c69567',x,y-6,1,12); break;
      case 'milk': rect(c,'#d5e3de',x-1,y-3,4,5); rect(c,'#81aebb',x-1,y+1,4,1); break;
      case 'pan': rect(c,'#b8ae9d',x-3,y-1,6,1); rect(c,'#534d55',x-3,y,5,3); break;
      case 'spoon': rect(c,'#d0a577',x,y-5,1,8); rect(c,'#e0b687',x-1,y-6,3,3); break;
      case 'pot': rect(c,'#8099a5',x-3,y-2,6,4); rect(c,'#d4ded7',x-3,y-3,6,1); break;
      case 'bowl': rect(c,'#e1b374',x-3,y-1,6,1); rect(c,'#8f593d',x-2,y,4,3); break;
      case 'knock': rect(c,'#c58c6c',x-1,y-2,3,2); break;
      case 'skyr': rect(c,'#eee3d0',x-2,y-3,4,5); rect(c,'#7f9bb6',x-2,y-3,4,1); break;
      case 'sausage': poly(c,'#d1806a',[[x-3,y-2],[x-1,y+2],[x+1,y+2],[x+3,y-3],[x+1,y-3],[x,y],[x-1,y-2]]); break;
      case 'hook': stroke(c,'#c9bfac',1,[[x,y+5],[x,y-4],[x+2,y-5],[x+4,y-4],[x+4,y-2]]); break;
      case 'candle': rect(c,'#ffd27f',x,y-4,2,6); rect(c,'#ffefae',x,y-7,1,2); break;
    }
  }
  function lad(c,l,x,y,phase) {
    const swing=[-1,0,1,1,0,-1,-1,0][phase%8], step=phase%4<2?1:-1;
    const beat=phase%8===2||phase%8===3,singing=phase%4!==0;
    x+=swing; y-=Number(beat)*2;
    rect(c,'rgba(29,19,32,.5)',x-4,y,9,2);
    rect(c,'#322731',x-3+step,y-4,3,4); rect(c,'#322731',x+1-step,y-4,3,4);
    rect(c,'#725043',x-4+step,y-1,3,2); rect(c,'#725043',x+2-step,y-1,3,2);
    const head=y-l.height+6;
    poly(c,'#42282c',[[x-4,head+3],[x+4,head+3],[x+5,y-4],[x-5,y-4]]);
    rect(c,l.coat,x-4,head+4,8,y-head-8); rect(c,l.trim,x-3,head+6,2,Math.max(2,y-head-11));
    rect(c,'#e5cfb7',x-4,y-5,8,1); rect(c,l.scarf,x-3,head+5,6,2);
    const armY=head+6+swing;
    stroke(c,'#382630',3,[[x+3,head+6],[x+6,armY]]);
    stroke(c,l.trim,2,[[x+3,head+6],[x+6,armY]]);
    rect(c,'#f1c791',x+6,armY-1,2,2); prop(c,l.prop,x+8,armY);
    stroke(c,l.coat,2,[[x-4,head+6],[x-6,head+8-swing]]);
    rect(c,l.scarf,x-7,head+7-swing,2,2);
    rect(c,'#eeb685',x-3,head-2,7,6);
    if(l.prop==='nose') rect(c,'#eeb685',x+3,head,2,2);
    rect(c,'#412831',x+(l.prop==='peek'?-2:-1),head,1,1);
    if (l.prop==='peek') rect(c,'#412831',x+2,head,1,1);
    poly(c,'#ebdcbe',[[x-3,head+2],[x+3,head+2],[x+3,head+4],[x,head+6],[x-3,head+4]]);
    if(singing) rect(c,'#643843',x,head+3,2,1+(phase%3===0?1:0));
    poly(c,l.trim,[[x-4,head-2],[x-3,head-5],[x-1,head-6],[x+2,head-5],[x+4,head-2]]);
    rect(c,l.scarf,x-4,head-2,8,1); rect(c,'#f3e2c5',x-1+(l.height%3),head-6,2,1);
  }
  // Retain the original band arrangement: two singers and a guitarist in front.
  const stageLeads=Object.freeze([
    {x:56,w:11,h:34,coat:'#a82f37',light:'#df5c50',scarf:true},
    {x:87,w:9,h:38,coat:'#922d38',light:'#ce514b'},
    {x:118,w:11,h:36,coat:'#aa372f',light:'#e46b49',guitar:true}
  ]);
  function lead(c,p,i,frame) {
    const f=(frame+i*2)%8,sway=[0,1,2,1,0,-1,-2,-1][f];
    const x=p.x+sway,y=130,h=y-p.h+4-Number(f===2||f===3)*2,w=p.w;
    const dark='#33232c',fur='#f5dcad';
    rect(c,'#3e2b31',p.x-11,y-2,23,3);
    for(const side of [-1,1]){
      const foot=p.x+side*(4+(f%3));
      stroke(c,dark,6,[[x+side*4,y-13],[foot,y-4]]);
      stroke(c,'#70383d',3,[[x+side*4,y-13],[foot,y-5]]);
      rect(c,'#24212a',foot-3,y-5,6,5);rect(c,'#76534a',foot-3,y-1,6,1);
    }
    poly(c,dark,[[x-w+3,h+6],[x+w-3,h+6],[x+w,y-9],[x-w,y-9]]);
    poly(c,p.coat,[[x-w+4,h+7],[x+w-4,h+7],[x+w-1,y-10],[x-w+1,y-10]]);
    stroke(c,p.light,2,[[x-w+5,h+10],[x-w+3,y-12]]);
    rect(c,'#a17767',x-w+1,y-12,2*w-2,3);rect(c,fur,x-w+2,y-12,2*w-4,1);
    rect(c,'#482b32',x-w+2,y-17,2*w-4,3);rect(c,'#d6a861',x-2,y-17,4,3);
    rect(c,dark,x-1,y-16,2,1);
    const side=i===0?-1:1, hx=x+side*11, hy=h+15+sway;
    stroke(c,dark,6,[[x+side*6,h+10],[hx,hy]]);
    stroke(c,p.light,3,[[x+side*6,h+10],[hx,hy]]);
    rect(c,fur,hx-2,hy-1,4,2);rect(c,'#ecb18b',hx-1,hy+1,3,2);
    poly(c,dark,[[x-7,h-2],[x-5,h-8],[x+4,h-9],[x+8,h-2],[x+7,h+6],[x+3,h+11],[x-5,h+10],[x-7,h+5]]);
    poly(c,p.light,[[x-6,h-3],[x-3,h-8],[x+3,h-8],[x+7,h-3]]);
    rect(c,fur,x-6,h-3,13,2);rect(c,'#fff1d7',x-4,h-8,4,1);
    rect(c,'#eab183',x-5,h-1,10,6);rect(c,'#ffc49b',x+2,h+1,5,3);
    rect(c,'#49323a',x+1,h,1,2);rect(c,'#c27a6e',x-4,h+2,2,2);
    poly(c,'#b49984',[[x-6,h+2],[x+6,h+3],[x+6,h+7],[x+2,h+12],[x-3,h+10],[x-6,h+7]]);
    poly(c,fur,[[x-5,h+3],[x+5,h+4],[x+3,h+9],[x-2,h+9],[x-5,h+6]]);
    if(f>1)rect(c,'#642f3e',x+2,h+5,2,2);
    if(p.scarf)stroke(c,'#e2c897',2,[[x-5,h+10],[x-3,h+14],[x-4,h+19]]);
    if(p.guitar){
      const gy=h+18,strum=frame%4-1;
      stroke(c,'#45303b',4,[[x-3,gy+1],[x+15,gy-7]]);
      stroke(c,'#c69c62',2,[[x-3,gy+1],[x+15,gy-7]]);
      poly(c,'#583232',[[x-10,gy-3],[x-4,gy-6],[x+3,gy-5],[x+6,gy-1],[x+3,gy+4],[x-4,gy+6],[x-10,gy+3]]);
      poly(c,'#d59043',[[x-9,gy-2],[x-3,gy-5],[x+3,gy-4],[x+5,gy-1],[x+2,gy+3],[x-4,gy+5],[x-9,gy+2]]);
      rect(c,'#7b4735',x-2,gy-2,4,4);stroke(c,'#ffcb75',.7,[[x-5,gy+2],[x+14,gy-7]]);
      rect(c,'#f6bf90',x-4,gy+strum,3,2);rect(c,'#f6bf90',x+9,gy-6,3,2);
    }else{
      const mx=p.x+9,my=h+5;
      stroke(c,'#42313d',2,[[mx,my+3],[mx,128],[mx-4,131]]);
      stroke(c,'#a38884',1,[[mx,my+3],[mx,128]]);
      stroke(c,'#332634',3,[[x+5,my],[mx+1,my+2]]);
      rect(c,'#ae9994',mx-2,my+1,2,1);
    }
  }
  function stage(c,frame) {
    // Replace the old baked-in figures while retaining roof, pillars and speakers.
    poly(c,'#412a34',[[37,53],[144,53],[143,133],[37,138]]);
    poly(c,'#59373d',[[39,55],[139,55],[139,118],[39,123]]);
    for(let x=41;x<143;x+=7){
      rect(c,'#352632',x,55,1,65);rect(c,'#644044',x+1,55,1,65);
    }
    poly(c,'rgba(206,123,71,.16)',[[46,55],[69,55],[83,130],[39,135]]);
    poly(c,'rgba(220,146,77,.15)',[[98,55],[121,55],[139,128],[87,132]]);
    poly(c,'#785047',[[38,117],[143,112],[143,133],[37,138]]);
    for(let y=118;y<=130;y+=4)stroke(c,'#a8795c',1,[[38,y+4],[143,y]]);
    stroke(c,'#ddb081',1,[[38,137],[142,132]]);
    for(const [top,bottom] of [[75,83],[91,100]]){
      poly(c,'#7d5750',[[40,top],[140,top-1],[140,bottom],[40,bottom+1]]);
      stroke(c,'#bb8a69',1,[[40,top],[140,top-1]]);
      stroke(c,'#45313d',1,[[40,bottom],[140,bottom-1]]);
    }
    for(let i=0;i<10;i++){
      const row=Math.floor(i/5),n=i%5;
      lad(c,lads[i],(row?47:53)+n*18,(row?92:76)-Math.floor(n/2),frame+i*3);
    }
    stageLeads.forEach((p,i)=>lead(c,p,i,frame));
    for(const [i,x] of [49,75,103,127].entries()){
      const y=62-((frame+i*3)%9);
      const color=['#ffd77c','#f8af9e','#bce7e0','#ffebaf'][i];
      rect(c,color,x,y,2,2);rect(c,color,x+2,y-3,1,4);rect(c,color,x+3,y-3,2,1);
    }
  }
  function drawBuilding(ctx, place, {x,y,width,height,time=0,reducedMotion=false}) {
    const isStage=place.id===8;
    if(!isStage && !hutJobs[place.id]) return false;
    const frame=reducedMotion?0:Math.floor(Math.max(0,time)*(isStage?8:5))%(isStage?24:8);
    const [w,h]=isStage?[190,150]:[120,103];
    drawFrame(ctx, 'building'+place.id+':'+frame, w,h,
      c=>isStage?stage(c,frame):hutWindow(c,place.id,frame), x-width/2,y-height,width,height);
    return true;
  }

  const bounds = Object.freeze({minX:1066,maxX:1198,minY:881,maxY:992});
  const profiles=Object.freeze([
    Object.freeze({cx:1102,cy:913,rx:23,ry:15,period:14,phase:.7,coat:'#765448',gloss:'#9a735b',mane:'#c4a188',antlers:2,size:0.94}),
    Object.freeze({cx:1163,cy:914,rx:23,ry:18,period:17,phase:3.6,coat:'#8c6553',gloss:'#ae8669',mane:'#dbbb9b',antlers:3,size:1.08}),
    Object.freeze({cx:1133,cy:961,rx:36,ry:17,period:19,phase:1.4,coat:'#684c49',gloss:'#87635a',mane:'#b9917d',antlers:1,size:.86})
  ]);
  function reindeer(time=0,reducedMotion=false) {
    return profiles.map((p,i)=>{
      const t=p.phase+(reducedMotion?0:time/p.period)*TAU;
      return {kind:'night-reindeer',i,x:p.cx+p.rx*Math.cos(t),y:p.cy+p.ry*Math.sin(t),
        dx:-Math.sin(t)*p.rx/18,dy:Math.cos(t)*p.ry/18,frame:reducedMotion?0:Math.floor(time*6+i*2)%8};
    });
  }
  function deerArt(c,p,frame) {
    const k=[0,1,2,1,0,-1,-2,-1][frame], lift=Number(frame===2||frame===6);
    // Rear legs and shaded hooves.
    [[15,34,17-k,42,19-k,48],[31,31,32+k,40,29+k,48]].forEach(([x,y,mx,my,xx,yy])=>{
      stroke(c,'#49353a',3,[[x,y],[mx,my],[xx,yy]]);
      rect(c,'#382a31',xx-1,yy-1,3,2);
    });
    poly(c,'#3d3137',[[4,23],[8,21],[11,22],[17,19],[28,21],[32,20],[35,14],[38,10],[45,11],[47,15],[51,16],[52,20],[48,23],[41,21],[37,30],[34,35],[28,37],[20,36],[14,34],[10,31],[6,30]]);
    poly(c,p.coat,[[6,24],[14,24],[18,21],[27,22],[34,22],[38,17],[41,13],[45,13],[46,17],[50,17],[50,20],[47,22],[41,19],[36,29],[33,34],[28,35],[19,34],[14,33],[11,29],[8,28]]);
    poly(c,p.gloss,[[9,25],[16,24],[21,22],[28,23],[35,23],[34,26],[24,25],[20,27],[13,28],[10,27]]);
    poly(c,p.mane,[[38,18],[41,19],[38,26],[36,31],[32,34],[29,33],[32,29],[35,24]]);
    rect(c,'#eee2cc',43,16,2,2); rect(c,'#211d26',44,16,1,1); rect(c,'#3c2934',49,18,2,2);
    poly(c,p.gloss,[[40,14],[37,11],[34,11],[36,14],[40,16]]);
    poly(c,'#ddc2a0',[[9,26],[11,28],[14,30],[12,32],[9,30]]);
    for(let n=0;n<p.antlers;n++) {
      const x=39+n*2,y=12-Math.floor(n/2);
      stroke(c,'#634944',2,[[x,y],[x-1,8],[x-3,6],[x-3,2+n]]);
      stroke(c,'#ab8969',1,[[x-1,8],[x+2,5],[x+2,3]]);
      rect(c,'#ac947a',x-4,4+n,2,1);
    }
    // Opposing leg phases and a darker hoof position keep the walk readable.
    [[14,32,13+k,40,10+k,48-lift],[30,32,29-k,40,33-k,48-Number(frame===4)]].forEach(([x,y,mx,my,xx,yy])=>{
      stroke(c,p.gloss,3,[[x,y],[mx,my],[xx,yy]]);
      stroke(c,p.mane,1,[[x-1,y+3],[mx-1,my],[xx-1,yy]]);
      rect(c,'#3c2b33',xx-1,yy-1,4,2);
    });
    rect(c,'#83636b',45,23,1,3);
    if(p.antlers===3) {rect(c,'#97474a',37,22,2,2);rect(c,'#c49957',40,23,2,2);}
  }
  function drawReindeer(ctx, deer, {x,y,scale=1,flip=false}) {
    const p=profiles[deer.i]; if(!p) return false;
    const w=26*scale*p.size, h=23*scale*p.size;
    ctx.save(); ctx.translate(Math.round(x),Math.round(y));
    ctx.fillStyle='rgba(43,56,80,.23)';ctx.beginPath();ctx.ellipse(0,0,w*.43,h*.09,0,0,TAU);ctx.fill();
    if(flip) ctx.scale(-1,1);
    drawFrame(ctx,'deer'+deer.i+':'+deer.frame,56,51,c=>deerArt(c,p,deer.frame),-w*.50,-h*.95,w,h);
    ctx.restore();
    return true;
  }

  // The fence is segmented for depth sorting; near-facing rails hide the deer/player naturally.
  const penPosts = [];
  const penCorners=[[1066,881],[1198,881],[1198,992],[1066,992],[1066,881]];
  for(let s=0;s<4;s++) {
    const a=penCorners[s],b=penCorners[s+1],n=s%2===0?7:6;
    for(let j=0;j<n;j++) {
      const t=j/n,u=(j+1)/n;
      const ax=a[0]+t*(b[0]-a[0]),ay=a[1]+t*(b[1]-a[1]);
      const bx=a[0]+u*(b[0]-a[0]),by=a[1]+u*(b[1]-a[1]);
      penPosts.push(Object.freeze({kind:'night-pen',x:(ax+bx)/2,y:(ay+by)/2,ax,ay,bx,by,gate:s===1&&j===3}));
    }
  }
  function drawPenPart(ctx,part,project,scale=1) {
    if(!part.gate) {
      for(const z of [4,9]) {
        const a=project(part.ax,part.ay,z),b=project(part.bx,part.by,z);
        stroke(ctx,'#694c49',1.6*scale,[a,b]);
        stroke(ctx,'#a5846c',.65*scale,[[a[0],a[1]-scale*.55],[b[0],b[1]-scale*.55]]);
      }
    }
    const bottom=project(part.ax,part.ay),top=project(part.ax,part.ay,13);
    stroke(ctx,'#503c41',2.4*scale,[bottom,top]);
    stroke(ctx,'#9b7c68',.8*scale,[[bottom[0]+scale*.4,bottom[1]],[top[0]+scale*.4,top[1]]]);
    rect(ctx,'#dfe9f1',top[0]-scale,top[1],2*scale,Math.max(1,scale*.9));
  }
  // Optional: add to canWalk() if the fence should keep foot traffic at the gate.
  function blocksPen(x,y) {
    if (!Number.isFinite(x)||!Number.isFinite(y)) return false;
    const radius=2.6;
    return penPosts.some(p=>{
      if(p.gate) return Math.hypot(x-p.ax,y-p.ay)<radius;
      const dx=p.bx-p.ax,dy=p.by-p.ay;
      const t=Math.min(1,Math.max(0,((x-p.ax)*dx+(y-p.ay)*dy)/(dx*dx+dy*dy)));
      return Math.hypot(x-p.ax-t*dx,y-p.ay-t*dy)<radius;
    });
  }

  // Original mini-carol, intentionally quiet beside the park soundtrack.
  // Browser permission is obtained only via the caller's existing Start/input gesture.
  function createStageChoir() {
    const tune=[62,65,67,69,67,65,62,null,65,67,69,72,70,67,65,null];
    let audio=null, master=null, step=-1, previousLevel=-1;
    function unlock() {
      const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;
      if(!Audio) return;
      try {
        if(!audio){
          audio=new Audio();master=audio.createGain();master.gain.value=0;master.connect(audio.destination);
        }
        if(audio.state==='suspended') audio.resume().catch(()=>{});
      } catch { /* The scene remains visual if Web Audio is unavailable. */ }
    }
    function note(pitch,at,gain,minor=false) {
      const tone=audio.createOscillator(), envelope=audio.createGain();
      tone.type=minor?'sine':'triangle';
      tone.frequency.value=440*Math.pow(2,(pitch-69)/12);
      envelope.gain.setValueAtTime(0,at);
      envelope.gain.linearRampToValueAtTime(gain,at+.055);
      envelope.gain.exponentialRampToValueAtTime(.001,at+.31);
      tone.connect(envelope);envelope.connect(master);tone.start(at);tone.stop(at+.33);
    }
    function update({time=0,distance=Infinity,enabled=false,paused=false}={}) {
      const d=Math.max(0,Math.min(1,(128-distance)/110));
      const level=enabled&&!paused?.32*d*d:0;
      if(!audio||audio.state!=='running'||!master) return 0;
      if(Math.abs(previousLevel-level)>.005||(!level&&previousLevel>0)) {
        master.gain.setTargetAtTime(level,audio.currentTime,.045);
        previousLevel=level;
      }
      if(level<=.005) { step=-1;return 0; }
      const current=Math.floor(time*2);
      if(current===step) return level;
      step=current;
      const pitch=tune[current%tune.length];
      if(pitch!=null){
        const now=audio.currentTime+.012;
        note(pitch,now,.21);note(pitch-12,now+.013,.13,true);
        if(current%2===0) note(pitch-5,now+.025,.08,true);
      }
      return level;
    }
    return Object.freeze({unlock,update});
  }
  // Maintainer export: same native pixel art that the live scenery renders.
  const spriteArt = Object.freeze({
    lad: Object.freeze({width:30,height:28,frames:24,count:lads.length,
      draw(ctx,index,frame){lad(ctx,lads[index],14,25,frame+index*3);}}),
    deer: Object.freeze({width:56,height:51,frames:8,count:profiles.length,
      draw(ctx,index,frame){deerArt(ctx,profiles[index],frame);}})
  });
  return Object.freeze({drawBuilding,reindeer,drawReindeer,penParts:Object.freeze(penPosts),drawPenPart,blocksPen,bounds,lads,createStageChoir,spriteArt});
})();
