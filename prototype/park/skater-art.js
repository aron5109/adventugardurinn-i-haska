// © 2026 Aron Þór Guðmundsson. Original hand-plotted 16-bit ice skaters.
const drawSkaterArt=(()=>{
  const X=27,Y=47,W=56,H=52,INK='#292a40',frames=new Map(),TAU=2*Math.PI;
  const designs=[
    {h:37, shoulder:7, hips:6, hat:['#202e48','#344b6c','#557794'],coat:['#263449','#344b67','#4d688b','#829bb3'],pants:['#292c43','#455674','#6b8499'],skin:['#8c4f4b','#c88069','#edb48d','#ffd4a0'], scarf:'#db7b62',mitt:'#55657e'},
    {h:27, shoulder:5, hips:5, hat:['#423154','#754b87','#ac75b4'],coat:['#703a64','#a95387','#cf75a8','#f4acc1'],pants:['#48324e','#635176','#90768c'],skin:['#90615e','#c98c78','#efaf9d','#ffceb0'],scarf:'#edc288',mitt:'#a575ac'},
    {h:34, shoulder:6, hips:6, hat:['#514155','#947048','#d2af63'],coat:['#254c60','#377e82','#55aa9e','#9bc9ad'],pants:['#262e48','#465b76','#668da0'],skin:['#804e54','#a96757','#ce9676','#f5bd93'],scarf:'#e6b96b',mitt:'#be9973'}
  ];
  const gait=[
    [1,0,0],[3,2,1],[5,3,2],[7,3,2],[6,2,2],[4,1,1],
    [-1,0,0],[-3,2,1],[-5,3,2],[-7,3,2],[-6,2,2],[-4,1,1],
  ];
  const mod=(v,n)=>((v%n)+n)%n;
  function make(id,dir,frame){
    const cvs=document.createElement('canvas');cvs.width=W;cvs.height=H;
    const c=cvs.getContext('2d'),s=designs[id];
    const left=dir>2&&dir<6,mirror=left?-1:1;
    const nearSide=dir===0||dir===4,back=dir>=5&&dir<=7;
    const viewedFront=dir===2||dir===6, faceWidth=nearSide?10:12;
    const [raw,up,bob]=gait[frame], push=raw>0?1:-1, reach=Math.abs(raw);
    const lean=nearSide?4:viewedFront?Math.round(raw/4):3;
    const head=-s.h+bob, neck=head+(id===1?10:12);
    const hip=Math.round(-s.h*.33)+bob;
    const xFlip=(x,w=1)=>X+(mirror>0?x:-x-w+1);
    const r=(color,x,y,w=1,h=1)=>{c.fillStyle=color;c.fillRect(xFlip(x,w),Y+y,w,h)};
    function p(color,...v){
      const ys=v.filter((_,i)=>i%2);
      for(let y=Math.min(...ys);y<Math.max(...ys);y++){
        const xs=[];for(let i=0;i<v.length;i+=2){
          const j=(i+2)%v.length,a=v[i+1],b=v[j+1];
          if((a>y+.5)!==(b>y+.5))xs.push(v[i]+(y+.5-a)*(v[j]-v[i])/(b-a));
        }
        xs.sort((a,b)=>a-b);
        for(let i=0;i<xs.length;i+=2){const a=Math.ceil(xs[i]-.5),b=Math.ceil(xs[i+1]-.5);if(b>a)r(color,a,y,b-a);}
      }
    }
    function line(color,x,y,X1,Y1,w=1){
      const n=Math.max(Math.abs(X1-x),Math.abs(Y1-y),1);
      for(let i=0;i<=n;i++)r(color,Math.round(x+(X1-x)*i/n),Math.round(y+(Y1-y)*i/n),w,w);
    }
    function leg(side){
      const far=side<0, skating=side===push;
      const lift=skating?up:0;
      const base=side*(nearSide?3:4);
      const knee=base+(nearSide?3:1)+(skating?Math.round(reach*.38):0);
      const foot=viewedFront?base+(skating?side*reach:0):base+(skating?-reach:2);
      const ky=Math.min(-6,hip+5);
      const last=-4-lift;
      p(INK,base-3,hip-3,base+3,hip-3,knee+3,ky-1,foot+3,last+1,foot+6,last+2,foot+6,last+4,foot-4,last+4,foot-4,last-1,knee-3,ky+2);
      p(far?s.pants[0]:s.pants[1],base-2,hip-2,base+2,hip-2,knee+2,ky,foot+2,last+1,foot-3,last+1,foot-2,last-1,knee-2,ky+1);
      line(far?s.pants[1]:s.pants[2],base+1,hip-1,knee+1,ky);line(far?s.pants[1]:s.pants[2],knee+1,ky,foot+1,last);
      p(far?'#afbaca':'#d8e2ea',foot-3,last-1,foot+2,last-1,foot+2,last+1,foot+5,last+1,foot+5,last+3,foot-3,last+3);
      r('#6b7791',foot-3,last+3,9);r('#788eab',foot-2,last+4,1);r('#768ba7',foot+3,last+4,1);
      r('#34475e',foot-3,last+5,10);r('#daeaf4',foot-2,last+5,8);r('#f2fbff',foot+2,last+5,4);
      if(!skating&&frame%3!==0){r('#dcebf6',foot-6,last+5,2);r('#9bd5f0',foot-8,last+6,2);}
    }
    function sleeve(far){
      const sign=far?-1:1,q=s.shoulder*sign;
      const extent=(id===0?5:id===1?7:8)+Math.round(reach*.5);
      const elbow=q+sign*extent*.55, hand=q+sign*extent;
      const sy=neck+3, ey=sy+(far?4:3)+(far?Math.round(raw/3):-Math.round(raw/4));
      const hy=ey+(id===0&&far?4:id===1?-3:far?1:-2);
      const a=Math.round(elbow), m=Math.round(hand);
      p(INK,q-3,sy-1,q+3,sy-1,a+3,ey-1,m+3,hy-2,m+4,hy,m+2,hy+3,a-2,ey+4,q-3,sy+6);
      p(far?s.coat[0]:s.coat[1],q-2,sy,q+2,sy,a+2,ey,m+2,hy-1,m+2,hy+2,a-1,ey+3,q-2,sy+5);
      line(far?s.coat[1]:s.coat[2],q+sign,sy+1,a,ey+1);line(s.coat[2],a,ey+1,m,hy);
      p(s.mitt,m-2,hy-1,m+2,hy-1,m+3,hy+1,m+1,hy+3,m-2,hy+2);
      r(far?s.coat[2]:s.coat[3],m-1,hy-1,3,1);
    }
    // Legs are staggered below the crouch. The far arm passes behind the coat.
    leg(-1);leg(1);sleeve(true);
    const a=s.shoulder,b=s.hips,l=lean;
    p(INK,l-a-1,neck+1,l-a+3,neck-2,l+a-2,neck-2,l+a+2,neck+2,b+2,hip+2,b-1,hip+4,-b-2,hip+3,-b-2,hip-1);
    p(s.coat[0],l-a,neck+2,l-a+3,neck-1,l+a-2,neck-1,l+a+1,neck+2,b+1,hip+2,b-1,hip+3,-b-1,hip+2,-b-1,hip);
    p(s.coat[1],l-a+3,neck+1,l+a-2,neck,l+a,neck+3,b,hip+1,-b+1,hip+1,-b+1,hip-2);
    p(s.coat[2],l-a+3,neck+1,l-1,neck,l+a-2,neck+1,l+a-2,neck+3,l+1,neck+3,l-1,neck+5,l-a+2,neck+6);
    line(s.coat[3],l-a+3,neck+2,l-1,neck+1);
    if(!back){line(s.coat[3],l+1,neck+5,1,hip);r(s.coat[3],l+2,neck+5,1,2);}
    else {line(s.coat[2],l-a+1,neck+5,l+a-1,neck+5);line(s.coat[3],l-a+1,neck+4,l+a-1,neck+4);}
    if(id===1){
      for(const [ox,oy] of [[-4,4],[2,6],[-2,9],[4,10],[-5,11],[1,13]]) {
        const x=l+ox,y=neck+oy;if(y>=hip)continue;
        r('#f5abc1',x,y,2);r('#e9c3d9',x+1,y-1,1,3);
      }
    } else if(id===0){r('#dce0df',l+3,neck+5,2,2);line('#708aa5',l-4,neck+7,-4,hip-1);}
    else {p('#326475',l-4,neck+5,l+4,neck+5,l+4,neck+7,l-4,neck+7);line('#a2c5a9',l-4,neck+8,3,hip-2);}
    r(s.coat[3],-b+2,hip+1,b*2-2);sleeve(false);
    // Head orientation, hair, reflective helmet channels/hat knit and chin straps.
    const nx=lean+1, hw=Math.floor(faceWidth/2), ny=head-1;
    p(INK,nx-hw-1,ny+4,nx-hw+1,ny+1,nx-1,ny,nx+hw-1,ny+1,nx+hw+1,ny+4,nx+hw+1,ny+9,nx+hw-1,ny+12,nx-hw+1,ny+12,nx-hw-1,ny+8);
    p(s.skin[1],nx-hw,ny+5,nx-3,ny+3,nx+3,ny+4,nx+hw,ny+6,nx+hw,ny+9,nx+hw-1,ny+11,nx-hw+2,ny+11,nx-hw,ny+8);
    if(back){p('#493841',nx-hw+1,ny+5,nx+hw,ny+5,nx+hw,ny+10,nx+2,ny+11,nx-hw+2,ny+10);}
    else {
      p(s.skin[2],nx-3,ny+5,nx+hw-1,ny+5,nx+hw+1,ny+8,nx+hw-2,ny+10,nx-2,ny+10);
      r(s.skin[3],nx+1,ny+6,3);r('#493343',nx+2,ny+7,2);
      if(!nearSide)r('#493343',nx-3,ny+7,2);
      r(s.skin[1],nx+1,ny+9,3);r('#915759',nx+2,ny+10,2);
    }
    p(s.hat[0],nx-hw-1,ny+5,nx-hw,ny+1,nx-hw+2,ny-1,nx+2,ny-2,nx+hw-1,ny,nx+hw+2,ny+3,nx+hw+2,ny+5,nx+2,ny+5,nx-1,ny+7,nx-hw-1,ny+6);
    p(s.hat[1],nx-hw,ny+4,nx-hw+1,ny+1,nx-2,ny-1,nx+2,ny-1,nx+hw,ny+2,nx+hw+1,ny+4,nx+1,ny+4,nx-2,ny+6,nx-hw,ny+5);
    p(s.hat[2],nx-hw+1,ny+2,nx-2,ny,nx+2,ny,nx+hw-1,ny+2,nx+2,ny+2,nx-2,ny+3);
    if(id===1){
      line('#deb2ce',nx-2,ny+1,nx+2,ny+1);r('#483458',nx-3,ny+4,5);r('#674358',nx-hw+1,ny+6,1,4);
      line('#493149',nx-hw+2,ny+8,nx+1,ny+11);
    }else if(id===2){
      r('#ddb977',nx-hw,ny+4,hw*2+1);r('#6c5649',nx-1,ny+2,2);r('#edcb8a',nx-1,ny-3,3,2);
    }else{line('#6f859f',nx-hw+1,ny+4,nx+hw,ny+3);r('#91a4b3',nx+2,ny+1,2);}
    p(s.scarf,nx-hw+1,neck,nx+hw-1,neck-1,nx+hw,neck+1,nx+2,neck+3,nx-4,neck+3);
    if(id===2){p('#a68056',nx-3,neck+2,nx-7,neck+6,nx-5,neck+10,nx-2,neck+8,nx,neck+3);r('#e1b972',nx-5,neck+7,2,3);}
    return cvs;
  }
  return (ctx,x,y,scale,id,heading=0,glidePhase=0)=>{
    const person=(id===0||id==='adult'||id==='instructor')?0:(id===1||id==='child'||id==='pink')?1:2;
    const dir=mod(Math.round(heading/TAU*8),8),frame=mod(Math.floor(glidePhase/TAU*12),12);
    const key=person+':'+dir+':'+frame;
    if(!frames.has(key))frames.set(key,make(person,dir,frame));
    ctx.save();ctx.imageSmoothingEnabled=false;
    ctx.drawImage(frames.get(key),Math.round(x-X*scale),Math.round(y-Y*scale),Math.max(1,Math.round(W*scale)),Math.max(1,Math.round(H*scale)));
    ctx.restore();
  };
})();
