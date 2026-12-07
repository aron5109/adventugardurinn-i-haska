// © 2026 Aron Þór Guðmundsson — hand-set pixel sprites for the snowball children.
// Small native grid, anchored at the soles; enlarged with nearest-neighbour sampling.
window.WinterChildrenArt = (() => {
  'use strict';
  const W = 43, H = 44, OX = 21, OY = 43;
  const INK = '#202238', EYE = '#292033', BOOT = '#283249';
  const profiles = [
    {coat:['#60334e','#943f59','#c35c6c','#ec8c91'], knit:['#473255','#674370','#9e6296','#ca89b0'],
      scarf:['#8d5c34','#c89542','#efbe66'], pants:'#506586', hair:'#553444',
      face:['#b46b61','#df937a','#f5bb96','#ffd6ae'], sole:'#768093'},
    {coat:['#23434f','#2e646d','#478995','#75bbc0'], knit:['#602f42','#963a47','#bf5861','#ee8180'],
      scarf:['#87494d','#c8755c','#f8ad80'], pants:'#4c5976', hair:'#443043',
      face:['#834f4b','#ae6b56','#d88e69','#ecad83'], sole:'#708493'},
    {coat:['#684833','#976235','#c08646','#e7ad63'], knit:['#313453','#4a5477','#687ba0','#a2a8c3'],
      scarf:['#8b725c','#c1a48b','#e6d4aa'], pants:'#63556c', hair:'#57383a',
      face:['#a55e55','#c98069','#eeb68e','#ffd5a5'], sole:'#797b89'},
    {coat:['#44375e','#564a81','#7465a5','#a191cc'], knit:['#24474d','#326171','#509084','#8ac0aa'],
      scarf:['#436b73','#83b8ad','#c6e6d5'], pants:'#496881', hair:'#3b2839',
      face:['#6f463f','#986054','#bb8066','#d89a77'], sole:'#6c8b99'}
  ];
  const cache = new Map();

  function makeSprite(which, view, frame, pose) {
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const p = profiles[which], [cs,cm,cl,ch] = p.coat, [hs,hm,hl,hh] = p.knit,
      [ss,sm,sl] = p.scarf, [fs,fm,fl,fh] = p.face;
    const side = view === 'side', back = view === 'back';
    const active = pose === 'walk', wind = pose === 'aim', cast = pose === 'throw', recoil = pose === 'hit';
    const stance = [0,1,0,-1][frame] * Number(active);
    const bob = (stance ? -1 : 0) + Number(recoil);
    const short = which === 1 || which === 3 ? 1 : 0;
    const waist = [-6,-7,-7,-5][which], torso = -19 + short + bob;
    const cx = side ? 2 : 0, crown = -33 + short + bob;
    const rect = (color, x, y, w = 1, h = 1) => {
      ctx.fillStyle = color;
      ctx.fillRect(OX + x, OY + y, w, h);
    };
    // Pixel-centre scan conversion keeps every contour a single deliberately stepped edge.
    const poly = (color, points, dx = 0, dy = 0) => {
      const lo = Math.min(...points.map(a=>a[1])), hi = Math.max(...points.map(a=>a[1]));
      for (let y=lo; y<hi; y++) {
        const row = y+.5, intersections = [];
        for (let i=0,j=points.length-1; i<points.length; j=i++) {
          const a=points[j], b=points[i];
          if ((a[1]>row)!==(b[1]>row)) intersections.push(a[0]+(row-a[1])*(b[0]-a[0])/(b[1]-a[1]));
        }
        intersections.sort((a,b)=>a-b);
        for (let i=0;i+1<intersections.length;i+=2) {
          const l=Math.ceil(intersections[i]-.5), r=Math.ceil(intersections[i+1]-.5);
          if (r>l) rect(color,l+dx,y+dy,r-l);
        }
      }
    };

    function leg(x, reach, raised, far) {
      const top=waist-2+bob, tip=x+reach, foot=-raised;
      poly(INK,[[x-3,top],[x+3,top],[tip+3,foot-3],[tip+(side?6:4),foot-2],
        [tip+(side?6:4),foot],[tip-3,foot],[tip-4,foot-2]]);
      poly(far?'#3a405e':p.pants,[[x-2,top],[x+2,top],[tip+2,foot-4],[tip-2,foot-4]]);
      poly(BOOT,[[tip-3,foot-4],[tip+2,foot-4],[tip+3,foot-2],[tip+(side?5:3),foot-2],
        [tip+(side?5:3),foot-1],[tip-3,foot-1]]);
      rect(p.sole,tip-2,foot-1,side?6:4);
      if (!far) { rect('#a3aeb7',tip-1,foot-3,2); rect('#5d6982',tip-2,foot-5,2); }
    }
    const pass = Number(active && frame===2);
    leg(side ? -1 : -4,side ? -3*stance-pass : -stance,stance>0?2:pass,true);
    leg(side ? 1 : 3,side ? 3*stance+pass : stance,stance<0?2:0,false);

    function glove(x, y, snow=false) {
      poly(INK,[[-2,-2],[2,-2],[4,0],[3,3],[-1,3],[-3,1]],x,y);
      poly(ss,[[-1,-1],[2,-1],[3,1],[2,2],[-1,2],[-2,1]],x,y);
      rect(sl,x,y-1,2); rect(sm,x-1,y,3);
      if (snow) {
        poly('#8eaec6',[[-2,-2],[-1,-4],[2,-5],[4,-3],[4,0],[1,1],[-2,0]],x+2,y-2);
        poly('#d5eef5',[[-1,-2],[0,-4],[2,-4],[3,-3],[3,0],[0,0]],x+2,y-2);
        rect('#f7ffff',x+3,y-5,2);
      }
    }
    function sleeve(x, y, ex, ey, hx, hy, far, snow=false) {
      poly(INK,[[x-2,y],[x+2,y-1],[ex+3,ey-2],[hx+2,hy-2],[hx+2,hy+2],
        [ex-2,ey+3],[ex-3,ey+2],[x-3,y+3]]);
      poly(far?cs:cm,[[x-1,y],[x+2,y],[ex+2,ey-1],[hx+1,hy-1],[hx+1,hy+1],[ex-1,ey+2],[ex-2,ey+1],[x-2,y+2]]);
      if (!far) poly(cl,[[x-1,y],[x+1,y],[ex+1,ey-1],[hx+1,hy],[ex,ey+1],[ex-1,ey]]);
      glove(hx,hy,snow);
    }
    const farEnd = side ? -5-2*stance : -9-stance;
    sleeve(-5,torso+2,farEnd,torso+5,farEnd+(recoil?-3:0),torso+8,true);
    // Far/right throw is behind the body when passing away from camera.
    const throwX = cast ? (side?14:10) : wind ? (side?-10:10) : 7 + stance + Number(recoil)*3;
    const throwY = cast ? torso-2 : wind ? torso-12 : torso+9 - Number(recoil)*6;
    const throwArm = () => {
      if (wind) sleeve(5,torso+1,side?-4:10,torso-1,throwX,throwY,false,true);
      else if(cast) sleeve(5,torso+1,side?10:9,torso-1,throwX,throwY,false);
      else sleeve(5,torso+2,7+stance,torso+5,throwX,throwY,false);
    };
    if (back) throwArm();

    // Tailored coats: parka with flared hem, boxy ski anorak, toggle duffle, long quilted coat.
    const hemWidth = [8,7,7,8][which], topWidth = side ? 5 : 7;
    const front = side ? hemWidth-1 : hemWidth;
    poly(INK,[[0,torso-2],[topWidth-1,torso-1],[topWidth+1,torso+2],[front,waist+bob-2],
      [front-1,waist+bob],[-hemWidth+1,waist+bob],[-hemWidth,waist+bob-2],[-topWidth-1,torso+2],[-topWidth+1,torso-1]]);
    poly(cs,[[0,torso-1],[topWidth-1,torso],[topWidth,torso+2],[front-1,waist+bob-2],
      [front-2,waist+bob-1],[-hemWidth+2,waist+bob-1],[-hemWidth+1,waist+bob-3],[-topWidth,torso+2],[-topWidth+2,torso]]);
    poly(cm,[[-topWidth+2,torso], [topWidth-2,torso],[topWidth-1,torso+2],[front-2,waist+bob-3],
      [-hemWidth+2,waist+bob-3],[-topWidth+1,torso+1]]);
    poly(cl,[[-topWidth+1,torso+2],[-1,torso+1],[1,torso+3],[-1,torso+7],[-hemWidth+2,waist+bob-4],[-hemWidth+2,waist+bob-6]]);
    rect(ch,-topWidth+2,torso+2,3); rect(ch,-topWidth+1,torso+3,2);
    if (which===0) {
      rect(cs,-5,torso+7,4,2); rect(ch,-5,torso+7,3);
      if (!back) { rect(cs,1,torso+1,1,waist+bob-torso-2); rect('#e7bc91',1,torso+5); rect('#a45b64',3,torso+8,3); }
    } else if (which===1) {
      rect(cs,-6,torso+4,12,2); rect(ch,-5,torso+4,10);
      if (!back) { rect('#e6b791',0,torso+2,2,3); rect(cs,-4,torso+8,8); }
    } else if (which===2) {
      rect('#705348',-5,torso+3,1,6); rect('#a47148',-3,torso+7,7,2);
      if (!back) for(let i=0;i<3;i++) {rect('#583d3c',0,torso+3+i*3,4);rect('#eec985',1,torso+3+i*3,2);}
    } else {
      for(let row=torso+4;row<waist+bob-1;row+=3) { rect(cs,-6,row,12); rect(cl,-5,row+1,9); }
      if(!back) { rect('#312b53',0,torso+2,1,waist+bob-torso-3); rect('#c4b5e4',0,torso+5); }
    }
    if (!back) throwArm();

    // Neck scarf, wrap, and in a couple of silhouettes a loose tail or braid below.
    rect(INK,-6,torso-4,12,4);
    rect(ss,-5,torso-3,10,3); rect(sm,-5,torso-3,9,2); rect(sl,-4,torso-3,7);
    const tail = back ? -3 : side ? -5 : 4;
    if(which===0||which===3){
      poly(ss,[[0,-1],[3,-1],[3,3],[2,6],[-1,6],[-1,4]],tail,torso);
      poly(sm,[[0,0],[2,0],[2,3],[1,5],[0,5]],tail,torso);
      rect(sl,tail,torso+3,2); rect(sm,tail-1,torso+6,1);rect(sm,tail+1,torso+6,1);
    } else if(which===1) {
      rect(sl,-4,torso-2,2); rect(sl,0,torso-2,2);rect(sl,4,torso-2);
    }

    const head = crown+5;
    poly(INK,[[-6,-1],[-4,-4],[4,-4],[7,0],[8,3],[6,7],[3,9],[-3,9],[-6,7],[-7,3]],cx,head);
    if (back) {
      poly(p.hair,[[-5,-2],[5,-2],[6,0],[6,6],[3,8],[-4,8],[-6,5],[-6,1]],cx,head);
      poly(hm,[[-4,-2],[4,-2],[5,0],[4,4],[-3,5],[-5,3]],cx,head);
      rect(fs,cx-2,head+7,4);
    } else {
      poly(fm,[[-5,-2],[4,-2],[6,0],[6,5],[4,7],[1,8],[-3,8],[-5,6],[-6,2]],cx,head);
      poly(fl,[[-4,0],[4,-1],[5,1],[5,5],[2,7],[-2,7],[-4,5],[-5,2]],cx,head);
      rect(p.hair,cx-5,head,2,3); rect(fs,cx-5,head+4,1,2);
      rect(fh,cx-2,head+1,4,2); rect(fl,cx+3,head+3,2);
      if (side) {
        rect(EYE,cx+3,head+3); rect(fh,cx+6,head+4,2); rect(fs,cx+4,head+6,2);
      } else {
        rect(EYE,cx-3,head+3); rect(EYE,cx+3,head+3);
        rect(fm,cx-4,head+5,2);rect(fm,cx+3,head+5,2);
        rect(fh,cx,head+4,2);rect(fs,cx-1,head+6,3);
      }
    }
    // Four separate silhouettes, with single-pixel cloth grain instead of flat fills.
    if (which===0) {
      poly(INK,[[-7,4],[-7,2],[-5,0],[-3,-1],[3,-1],[6,1],[7,4],[7,7],[-7,7]],cx,crown);
      poly(hm,[[-6,4],[-6,2],[-3,0],[3,0],[5,1],[6,4],[6,6],[-6,6]],cx,crown);
      rect(hs,cx-6,crown+5,12,2);rect(hl,cx-5,crown+2,3);rect(hh,cx-3,crown+1,3);rect(hl,cx,crown+3,4);
      poly(hs,[[-2,-3],[-1,-5],[2,-5],[4,-3],[3,-1],[-1,0]],cx,crown);
      rect(hh,cx-1,crown-4,3);rect(hl,cx-1,crown-3,4,2);
      for(const x of [cx-6,cx+5]) {rect(p.hair,x,crown+7,2,8);rect('#a76963',x,crown+10);rect(sm,x,crown+14,2);}
    } else if (which===1) {
      poly(INK,[[-7,2],[-5,0],[5,0],[7,2],[8,7],[6,12],[3,12],[3,6],[-3,6],[-4,12],[-7,11]],cx,crown);
      poly(hm,[[-6,2],[-4,1],[4,1],[6,3],[6,6],[-6,6]],cx,crown);
      rect(hl,cx-4,crown+2,8,2);rect(hh,cx-4,crown+2,3);
      rect(hs,cx-6,crown+5,12,2);rect(hl,cx-5,crown+5,10);
      rect(hs,cx-6,crown+7,2,4);rect(hs,cx+5,crown+7,2,4);
      rect(sm,cx-5,crown+9);rect(sm,cx+6,crown+9);
    } else if (which===2) {
      // Structured shearling hood with dark knitted cap tucked inside.
      poly(INK,[[-8,4],[-6,0],[-2,-2],[3,-2],[7,0],[8,3],[8,10],[6,13],[-6,13],[-8,10]],cx,crown);
      poly(cs,[[-7,4],[-5,0],[-1,-1],[3,-1],[6,0],[7,3],[7,10],[5,12],[-5,12],[-7,9]],cx,crown);
      poly(sm,[[-7,4],[-6,2],[-4,1],[4,1],[6,2],[7,4],[7,9],[5,11],[4,10],[5,8],[5,4],[3,2],[-3,2],[-5,4],[-5,9],[-4,10],[-5,12],[-7,10]],cx,crown);
      rect(sl,cx-6,crown+4,2,3);rect(sl,cx+5,crown+4,1,3);rect(ch,cx-4,crown,4);
      if (!back) {
        poly(fl,[[-4,0],[3,-1],[5,1],[5,5],[2,7],[-2,7],[-4,5]],cx,head);
        rect(EYE,cx+3,head+3);if(!side)rect(EYE,cx-3,head+3);
        rect(fh,cx+1,head+4);rect(fs,cx,head+6,2);
      } else rect(cm,cx-3,crown+9,7,3);
      poly(hm,[[-5,4],[-4,2],[-1,1],[3,1],[5,3],[5,6],[-5,6]],cx,crown);
      rect(hl,cx-4,crown+3,6);rect(hh,cx-3,crown+2,3);rect(hs,cx-5,crown+5,10);
    } else {
      poly(INK,[[-7,4],[-5,0],[-3,-2],[2,-2],[4,-1],[5,1],[7,3],[7,7],[-7,7]],cx,crown);
      poly(hm,[[-6,4],[-4,0],[-2,-1],[2,-1],[4,1],[6,4],[6,6],[-6,6]],cx,crown);
      rect(hl,cx-4,crown+1,3,3);rect(hh,cx-3,crown,2);
      rect(hs,cx-6,crown+5,12,2);rect(hl,cx-5,crown+5,10);
      for(const x of [-4,-1,2,5])rect(hh,cx+x,crown+5);
      rect(p.hair,cx-5,crown+7,2,2);
    }
    return canvas;
  }
  function draw(ctx,x,y,kid,frame=0,windup=false,release=false,scale=1,facing=null,flinch=false) {
    if (!(scale>0) || !Number.isFinite(x+y+scale)) return;
    const which = Math.max(0,Math.min(3,(Number(kid.id?.slice(-1)) || 1) - 1));
    const dir = facing || (Math.abs(kid.dx) >= Math.abs(kid.dy) ? kid.dx<0?'W':'E' : kid.dy<0?'N':'S');
    const view = dir==='N'?'back':dir==='S'?'front':'side';
    const pose = windup?'aim':release?'throw':flinch?'hit':'walk';
    const f = (Math.floor(frame)||0)&3, key = [which,view,pose,f].join(':');
    if(!cache.has(key))cache.set(key,makeSprite(which,view,f,pose));
    const image=cache.get(key), unit=scale*.76;
    const w=Math.max(1,Math.round(W*unit)),h=Math.max(1,Math.round(H*unit));
    ctx.save();
    ctx.imageSmoothingEnabled=false;
    ctx.translate(Math.round(x),Math.round(y));
    if(dir==='W')ctx.scale(-1,1);
    ctx.drawImage(image,-Math.round(OX*unit),-Math.round(OY*unit),w,h);
    ctx.restore();
  }
  return {draw};
})();
