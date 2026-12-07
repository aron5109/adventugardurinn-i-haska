'use strict';

// Original game-resolution pixel plates. At runtime they are blitted as
// integer colour runs, not anti-aliased vectors; no matte or baked backdrop.
(function () {
  const P = {
    ink: '#101322', low: '#181d30', dark: '#21283c', fur: '#2c354d',
    mid: '#39455d', rim: '#4e5d73', silk: '#69788a', eye: '#efb645',
    eyeLight: '#ffe18b', eyeShade: '#a95e33', nose: '#946778', ear: '#654c65',
    fang: '#e4cc9c'
  };
  const minX = -29, maxX = 28, minY = -41, maxY = 1;
  const motions = [-3, -2, 0, 2, 3, 1, -1, -3];
  const lifts = [0, 0, 0, 0, 1, 3, 4, 2];
  const sway = [0, 1, 2, 1, 0, -1, -2, -1];

  function plate() {
    const grid = Array.from({length: maxY-minY+1}, () => Array(maxX-minX+1).fill(null));
    const pixel = (x,y,color) => {
      if (x>=minX && x<=maxX && y>=minY && y<=maxY) grid[y-minY][x-minX]=color;
    };
    function poly(color, vertices) {
      let low=Math.max(minY,Math.floor(Math.min(...vertices.map(v=>v[1]))));
      let high=Math.min(maxY,Math.ceil(Math.max(...vertices.map(v=>v[1]))));
      for (let y=low; y<=high; y++) {
        const edges=[];
        for (let i=0,j=vertices.length-1; i<vertices.length; j=i++) {
          const [a,b]=vertices[j], [c,d]=vertices[i];
          if ((b>y+.5)!==(d>y+.5)) edges.push(a+(y+.5-b)*(c-a)/(d-b));
        }
        edges.sort((a,b)=>a-b);
        for (let i=0;i+1<edges.length;i+=2)
          for(let x=Math.ceil(edges[i]-.5);x<edges[i+1]-.5;x++) pixel(x,y,color);
      }
    }
    function line(color, points, radius=0) {
      for(let i=1;i<points.length;i++){
        let [x,y]=points[i-1]; const [a,b]=points[i];
        const dx=Math.abs(a-x),dy=-Math.abs(b-y),sx=a>x?1:-1,sy=b>y?1:-1;
        for(let err=dx+dy;;){
          for(let u=-radius;u<=radius;u++)for(let v=-radius;v<=radius;v++)
            if(Math.abs(u)+Math.abs(v)<=radius+1)pixel(x+u,y+v,color);
          if(x===a&&y===b)break;
          const e=2*err;
          if(e>=dy){err+=dy;x+=sx;}
          if(e<=dx){err+=dx;y+=sy;}
        }
      }
    }
    function seal(){
      const runs=[];
      for(let row=0;row<grid.length;row++)for(let x=0;x<grid[row].length;){
        const color=grid[row][x];let end=x+1;
        while(end<grid[row].length&&grid[row][end]===color)end++;
        if(color)runs.push([x+minX,row+minY,end-x,P[color]]);
        x=end;
      }
      return runs;
    }
    return {pixel,poly,line,seal};
  }

  function side(frame) {
    const art=plate(),{pixel,poly,line}=art;
    const beat=frame<0?0:frame;
    const bob=frame<0?0:[0,0,1,1,0,0,1,1][beat];
    const p=(c,coords,x=0,y=0)=>poly(c,coords.map(([a,b])=>[a+x,b+y+bob]));
    // The raised tail is rooted behind the hips. Its ink layer is thicker
    // around the crook; sparse highlights preserve the shaggy silhouette.
    const wag=frame<0?0:sway[beat];
    const t=[[-14,-20],[-19,-21],[-23,-26],[-25,-32],[-25-wag,-36],[-23-wag,-38],[-21-wag,-37],[-20-wag,-35]];
    line('ink',t,2);
    line('dark',t.slice(1),1);
    line('rim',t.slice(2,6).map(([x,y])=>[x-1,y]),0);
    for(const [x,y] of [[-24,-32],[-22,-26],[-20,-23]]) pixel(x-1,y-1,'mid');

    function leg(x,y,order,front,near){
      const k=(beat+order)%8;
      const g=frame<0?0:motions[k], lift=frame<0?0:lifts[k];
      const foot=[x+g,-lift-(near?0:2)], ankle=[x+Math.round(g*.7)-(front?0:1),foot[1]-4];
      const elbow=[x+(front?-2:3)+Math.round(g*.5),-9+bob];
      const top=[x,y+bob];
      poly('ink',[[top[0]-4,top[1]], [top[0]+4,top[1]-1],[elbow[0]+3,elbow[1]],
        [ankle[0]+2,ankle[1]],[foot[0]+4,foot[1]-2],[foot[0]+4,foot[1]+1],
        [foot[0]-3,foot[1]+1],[ankle[0]-2,ankle[1]+1],[elbow[0]-3,elbow[1]]]);
      line(near?'fur':'dark',[top,elbow,ankle],1);
      line(near?'mid':'low',[[foot[0]-1,foot[1]-1],[foot[0]+2,foot[1]-1]]);
      if(near) line('rim',[[elbow[0],elbow[1]],[ankle[0],ankle[1]+1]]);
    }
    leg(-10,-19,4,false,false);leg(8,-18,0,true,false);
    // Overlapping colour clusters describe the haunch, uphill back, belly
    // and shoulder; tuft points break the contour rather than noise dots.
    p('ink',[[-18,-22],[-15,-26],[-12,-27],[-10,-29],[-8,-28],[-5,-31],[-2,-30],[0,-32],[3,-31],[7,-28],[10,-28],[14,-24],[15,-17],[11,-13],[6,-14],[3,-12],[-1,-14],[-4,-12],[-8,-13],[-12,-10],[-16,-14],[-19,-17]]);
    p('dark',[[-17,-21],[-14,-25],[-9,-27],[-5,-29],[1,-30],[5,-28],[10,-26],[13,-21],[12,-16],[8,-15],[5,-16],[1,-14],[-3,-15],[-8,-15],[-12,-12],[-16,-15]]);
    p('fur',[[-16,-21],[-13,-25],[-9,-26],[-6,-28],[0,-29],[5,-27],[10,-24],[8,-23],[8,-20],[5,-21],[2,-19],[-3,-20],[-5,-18],[-9,-19],[-11,-16],[-14,-16]]);
    p('mid',[[-15,-21],[-13,-24],[-10,-25],[-7,-27],[-4,-27],[0,-29],[4,-27],[6,-26],[1,-27],[-3,-25],[-7,-25],[-10,-22],[-13,-22],[-14,-20]]);
    for(const [x,y] of [[-14,-23],[-10,-25],[-7,-26],[-3,-27],[0,-28],[2,-27],[6,-26]])
      pixel(x,y+bob,'rim');
    p('mid',[[8,-24],[12,-22],[13,-19],[11,-17],[12,-19],[10,-19],[8,-17],[9,-20],[6,-20]]);
    p('low',[[-9,-17],[-4,-19],[1,-18],[5,-19],[4,-16],[0,-15],[-4,-15],[-7,-14]]);
    leg(-13,-17,0,false,true);leg(11,-17,4,true,true);
    p('mid',[[-16,-19],[-13,-21],[-10,-19],[-10,-16],[-13,-14],[-15,-15],[-14,-17],[-16,-16]]);
    p('rim',[[-15,-19],[-13,-20],[-11,-19],[-13,-18]]);

    const headBob=frame<0?0:([0,0,1,1,0,0,1,1][(beat+2)%8]);
    const h=(c,coords)=>poly(c,coords.map(([a,b])=>[a,b+headBob]));
    h('ink',[[10,-27],[11,-33],[12,-35],[16,-30],[19,-29],[22,-33],[24,-34],[24,-27],[26,-24],[26,-22],[28,-20],[27,-17],[24,-15],[21,-14],[18,-12],[14,-14],[12,-13],[12,-17],[8,-17],[10,-20],[8,-21]]);
    h('dark',[[11,-25],[13,-29],[12,-33],[16,-29],[19,-28],[23,-32],[23,-26],[25,-24],[24,-22],[27,-20],[25,-17],[22,-16],[19,-14],[16,-15],[13,-16],[11,-18],[13,-20],[10,-20]]);
    h('ear',[[13,-31],[16,-28],[14,-28]]);
    h('mid',[[20,-27],[23,-31],[22,-27],[22,-25]]);
    h('fur',[[11,-25],[15,-28],[19,-27],[22,-26],[24,-24],[21,-24],[19,-22],[16,-22],[13,-20],[11,-20],[13,-22]]);
    h('rim',[[14,-26],[16,-27],[19,-26],[21,-25],[18,-25],[16,-24],[14,-24]]);
    h('low',[[16,-23],[20,-25],[24,-24],[24,-22],[22,-20],[19,-20],[16,-21]]);
    h('eyeShade',[[17,-23],[20,-24],[24,-23],[22,-21],[19,-21]]);
    h('eye',[[18,-23],[23,-23],[22,-21],[19,-21]]);
    pixel(20,-23+headBob,'eyeLight');pixel(21,-23+headBob,'ink');pixel(21,-22+headBob,'ink');
    h('mid',[[19,-20],[22,-21],[26,-21],[26,-19],[24,-18],[22,-17],[19,-18],[17,-18]]);
    pixel(26,-20+headBob,'nose');
    line('ink',[[21,-17+headBob],[24,-17+headBob],[26,-18+headBob]]);
    pixel(24,-17+headBob,'fang');pixel(17,-19+headBob,'rim');pixel(18,-18+headBob,'silk');
    return art.seal();
  }

  function endView(frame, back) {
    const {pixel,poly,line,seal}=plate();
    const f=frame<0?0:frame;
    const bob=frame<0?0:[0,1,1,0,0,1,1,0][f];
    const w=frame<0?0:sway[f];
    const p=(c,a)=>poly(c,a.map(([x,y])=>[x,y+bob]));
    const tail=[[2,-22],[6,-26],[7,-31],[6+w,-36],[5+w,-39],[3+w,-40],[1+w,-38]];
    if(!back){line('ink',tail,2);line('dark',tail.slice(1),1);line('rim',tail.slice(3).map(([x,y])=>[x+1,y]));}
    function paw(x,phase,far){
      const k=(f+phase)%8;
      const lift=frame<0?0:lifts[k], du=frame<0?0:Math.floor(motions[k]/2);
      const y=-lift-(far?3:0);
      poly('ink',[[x-3,-17+bob],[x+3,-17+bob],[x+du+2,y-5],[x+du+4,y-2],[x+du+3,y+1],[x+du-3,y+1],[x+du-4,y-2]]);
      line(far?'dark':'fur',[[x,-13+bob],[x+du,y-2]],1);
      line('mid',[[x+du-1,y-1],[x+du+1,y-1]]);
      if(!far)pixel(x+du,y-2,'rim');
    }
    paw(-5,4,true);paw(5,0,true);
    p('ink',[[-2,-32],[4,-32],[8,-29],[11,-24],[11,-19],[13,-13],[10,-14],[9,-10],[6,-9],[4,-11],[0,-11],[-4,-10],[-7,-9],[-10,-12],[-12,-13],[-10,-17],[-12,-19],[-10,-25],[-8,-29]]);
    p('dark',[[-3,-31],[3,-31],[7,-28],[10,-24],[9,-20],[11,-15],[8,-15],[7,-11],[3,-12],[-1,-12],[-4,-11],[-8,-12],[-9,-17],[-10,-21],[-8,-27]]);
    p('fur',[[-3,-30],[2,-30],[6,-27],[8,-24],[6,-23],[10,-19],[8,-19],[7,-15],[4,-17],[2,-13],[-1,-16],[-4,-14],[-6,-16],[-8,-15],[-7,-19],[-9,-19],[-8,-24],[-6,-27]]);
    p('mid',[[-6,-26],[-4,-29],[1,-30],[5,-27],[3,-28],[1,-27],[-2,-28],[-4,-26]]);
    paw(-7,0,false);paw(7,4,false);
    // Front eyes peer beneath a heavy brow. The back plate has different
    // ear interiors, a broad shoulder shadow and a foreground tail.
    p('ink',[[-12,-28],[-13,-34],[-11,-34],[-6,-30],[-4,-30],[-2,-31],[2,-31],[4,-30],[6,-30],[11,-34],[13,-34],[12,-28],[12,-23],[14,-19],[11,-19],[12,-17],[9,-17],[10,-15],[6,-15],[4,-12],[-4,-12],[-6,-15],[-10,-15],[-9,-17],[-12,-17],[-11,-19],[-14,-19],[-12,-23]]);
    p('dark',[[-11,-27],[-12,-33],[-7,-29],[-3,-29],[0,-30],[3,-29],[7,-29],[12,-33],[11,-27],[11,-23],[12,-20],[9,-20],[10,-18],[7,-18],[7,-16],[3,-13],[-3,-13],[-7,-16],[-7,-18],[-10,-18],[-9,-20],[-12,-20],[-11,-23]]);
    if(back) {
      p('fur',[[-10,-28],[-7,-27],[-3,-29],[3,-29],[7,-27],[10,-28],[9,-25],[11,-21],[8,-22],[7,-20],[4,-23],[1,-21],[-2,-23],[-4,-22],[-8,-20],[-7,-23],[-10,-22]]);
      p('mid',[[-7,-27],[-2,-29],[2,-29],[6,-27],[3,-27],[1,-26],[-2,-27],[-4,-26]]);
      const reverse=[[0,-12],[4,-17],[7,-23],[8,-29],[7+w,-34],[5+w,-37],[2+w,-37]];
      line('ink',reverse,2);line('dark',reverse,1);line('rim',reverse.map(([x,y])=>[x+1,y]));
    } else {
      for(const sign of [-1,1]){
        const q=(c,a)=>p(c,a.map(([x,y])=>[x*sign,y]));
        q('ear',[[8,-29],[11,-32],[10,-28]]);
        q('fur',[[1,-29],[4,-29],[8,-27],[10,-24],[9,-22],[10,-21],[7,-22],[6,-24],[4,-24],[1,-26]]);
        q('rim',[[1,-29],[5,-28],[8,-26],[5,-27],[2,-27]]);
        q('low',[[2,-25],[6,-25],[10,-23],[8,-20],[4,-20],[2,-22]]);
        q('eyeShade',[[3,-24],[6,-24],[9,-23],[7,-21],[4,-21]]);
        q('eye',[[3,-24],[6,-24],[8,-23],[7,-21],[4,-21]]);
        pixel(5*sign,-23+bob,'ink');pixel(5*sign,-22+bob,'ink');
        pixel(4*sign,-24+bob,'eyeLight');
        q('mid',[[1,-20],[4,-21],[7,-19],[10,-20],[8,-18],[5,-17],[3,-17],[1,-16]]);
        pixel(8*sign,-19+bob,'rim');pixel(10*sign,-18+bob,'silk');
        line('ink',[[sign,-16+bob],[4*sign,-16+bob],[7*sign,-18+bob]]);
        pixel(4*sign,-16+bob,'fang');
      }
      p('nose',[[-2,-20],[2,-20],[2,-19],[0,-17],[-2,-19]]);
      pixel(0,-20+bob,'silk');
    }
    return seal();
  }

  const cells={right:new Map(),up:new Map(),down:new Map()};
  for(const dir of Object.keys(cells))for(let i=-1;i<8;i++){
    cells[dir].set(i,dir==='right'?side(i):endView(i,dir==='up'));
  }
  const draw=(ctx,x,y,dir,frame)=>{
    const phase=Number.isFinite(frame)&&frame>=0?Math.floor(frame)%8:-1;
    const flip=dir==='left';
    const type=flip?'right':Object.hasOwn(cells,dir)?dir:'down';
    for(const [u,v,n,color] of cells[type].get(phase)){
      ctx.fillStyle=color;
      ctx.fillRect(x+(flip?-u-n:u),y+v,n,1);
    }
  };
  window.WinterCatArt=Object.freeze({draw});
})();
