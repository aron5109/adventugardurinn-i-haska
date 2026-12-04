// © 2026 Aron Þór Guðmundsson. Ljósa-, neista- og eldmyndir fyrir jólatréð.
// All overlays are registered to the original 127×160 tree atlas cell.
const NIGHT_TREE = (() => {
  'use strict';
  // Each bulb sits over a painted bulb of the original sprite. Alternate small
  // groups rather than flashing the whole crown or switching its silhouette.
  const bulbs = [
    [60,15],[61,21],[64,25],[65,34],[56,39],[70,39],[55,47],[63,47],
    [45,50],[50,50],[55,55],[69,62],[80,58],[48,65],[51,69],[79,69],
    [87,72],[58,73],[51,78],[72,83],[39,82],[30,86],[66,87],[74,92],
    [56,95],[48,99],[71,99],[91,102],[103,107],[94,106],[88,105],
    [34,104],[40,112],[61,110],[73,118],[93,115],[23,124],[30,125],
    [50,123],[57,122],[44,131],[72,133],[90,138],[105,140],[98,141],
    [79,142],[54,140],[49,143],[17,143]
  ];
  const LIGHT_COLORS = [
    ['#ffbe5860','#f7cc8b','#fff1c5'],
    ['#ffc06460','#f8d8a2','#fffadc'],
    ['#ffb54158','#f2be75','#fff4d0'],
    ['#f5bc7968','#f8d79c','#fffae0']
  ];
  const FIRE = [
    ['...r...........', '..rr......r....', '..rro....rr....', '.rrro....rro...', '.rroo.r..rrro..', '.rooorr.rrroo..', '.rooory.rryoor.', 'rryoyyyrryyoor.', 'rryyowyyryyyorr', '.rryywwyyyyyorr', '.rrroooyoyoorrr', '..rrrrrrrrrrr..'],
    ['......r........', '.....rr....r...', '.r...rro..rr...', 'rr..rrro.rrr...', 'rro.rroorrro.r.', 'rrrooooyrroorr.', '.roooyyyrooyor.', '.rryoyyyoyyyorr', '.rryywwyyywyorr', '..rrooywwyoyorr', '..rrroooyoorr..', '...rrrrrrrrr...'],
    ['..........r....', '...r.....rr....', '..rr....rro....', '..rro...rroo...', '.rrroo..rroor..', '.rroor.rryoor..', '.rroyrrryyyoor.', 'rryyyyrryyyoor.', 'rryyywyrwyyyorr', '.rryywwyywyorr.', '.rrroooyyyorr..', '..rrrrrrrrrr...'],
    ['....r..........', '....rr....r....', '.r..rro...rr...', 'rr.rrro..rro...', 'rro.rroo.rrroo.', 'rrrooooo.ryoor.', '.roooyyrryyoorr', '.rryyyyrryyyor.', '.rryywwyywyyor.', '..rrroywwyoorr.', '..rrroooooorr..', '...rrrrrrrrr...']
  ];
  const FIRE_PALETTE = {r:'#a4372f',o:'#e35e30',y:'#ffaf4d',w:'#ffe398'};
  const SPARKS = [
    [[0,-8],[1,-7],[2,-6],[1,-4],[0,-3],[4,-7],[5,-8],[-4,-4],[-6,-2],[3,-1]],
    [[1,-7],[0,-5],[1,-4],[3,-3],[4,-2],[-1,-8],[-4,-9],[4,-6],[6,-6],[-3,-1]],
    [[-1,-7],[0,-6],[2,-5],[1,-3],[1,-2],[4,-9],[6,-11],[-3,-5],[-5,-3],[5,-4]],
    [[0,-8],[1,-6],[2,-5],[3,-4],[2,-2],[4,-5],[6,-6],[-3,-6],[-6,-5],[-5,-2]]
  ];
  const SMOKE = [
    [[1,0,13,6],[0,-4,15,6],[-4,-8,14,6],[-2,-12,17,6],[1,-16,15,5]],
    [[0,0,14,6],[-3,-5,15,5],[-2,-8,16,6],[1,-12,16,6],[5,-16,14,5]],
    [[0,0,14,6],[-1,-4,15,6],[1,-8,16,5],[4,-12,15,6],[7,-16,14,4]],
    [[2,0,13,6],[1,-4,14,6],[2,-8,16,6],[3,-12,17,5],[4,-16,14,5]]
  ];
  const phase = (seconds, interval) => Math.floor((Number.isFinite(seconds) ? Math.max(0,seconds) : 0)/interval)%4;
  function frameFor(state,time,reducedMotion=false) {
    const mode = ['normal','sparks','fire','fixed'].includes(state) ? state : 'normal';
    // 1.7–2.1 local updates/sec, with a stable representative frame in reduced-motion.
    const index = mode==='fixed' ? 0 : reducedMotion ? 1 : phase(time, mode==='sparks' ? .55 : mode==='fire' ? .48 : .64);
    return {mode,index};
  }
  function draw(ctx,{x,y,width,height,time=0,state='normal',reducedMotion=false}) {
    if(!(width>0&&height>0))return;
    const {mode,index}=frameFor(state,time,reducedMotion);
    // Match drawSprite's rounded destination so bulb positions don't creep
    // when the player moves or scales the camera.
    const left=Math.round(x-width/2),top=Math.round(y-height);
    const sx=Math.max(1,Math.round(width))/127,sy=Math.max(1,Math.round(height))/160;
    const rect=(color,u,v,w,h)=>{
      ctx.fillStyle=color;
      const l=Math.round(left+u*sx), t=Math.round(top+v*sy);
      ctx.fillRect(l,t,Math.max(1,Math.round(left+(u+w)*sx)-l),Math.max(1,Math.round(top+(v+h)*sy)-t));
    };
    const fire = mode==='fire', fault = mode==='sparks', isolated = mode==='fixed';
    for (let i=0;i<bulbs.length;i++) {
      const [u,v]=bulbs[i], group=(Math.floor(u/7)+Math.floor(v/12)+i)%4;
      if(isolated) {
        // A repaired incident leaves the faulty circuit isolated. Quench each
        // painted bulb with a branch-colored center, preserving snow and silhouette.
        rect('#24334992',u-2,v-2,4,4);
        rect('#29364bec',u-1.2,v-1.2,2.4,2.4);
        continue;
      }
      if(fire||fault) {
        // The string is mostly dark while it's shorting. Preserve weak lamps
        // in the upper branches so the original shape never disappears.
        if(group!==index||fire||v>96){
          rect(fire?'#222a3990':'#2632448a',u-1.8,v-1.8,3.6,3.6);
          continue;
        }
      } else if((group+index)%4>1) {
        // Slight dim frame, not on/off for all bulbs at once.
        rect('#15243a35',u-1,v-1,2,2);
        continue;
      }
      const [glow,mid,core]=LIGHT_COLORS[(i+group)%4];
      const size=group===index?2:1.35;
      rect(glow,u-2.7,v-.9,5.4,1.8);rect(glow,u-.9,v-2.7,1.8,5.4);
      rect(mid,u-1.3,v-1.3,2.6,2.6);rect(core,u-size/2,v-size/2,size,size);
    }
    if(fault) {
      // Electric accent is ice blue/white and confined to one damaged branch;
      // visually distinct from the warm flames.
      for(const [u,v] of SPARKS[index]) {
        const px=101+u*1.85,py=119+v*1.85;
        rect('#4e87bd90',px-2,py-2,4,4);
        rect(u===1?'#fffdec':'#a3edff',px-.9,py-.9,1.8,1.8);
      }
      rect('#79d6ff',99,117,5,1.8);rect('#fffdec',100.6,115,1.8,5);
    }
    if(fire) {
      for(const [u,v,w,h] of SMOKE[index]) {
        rect('#4c394e55',42+u,77+v,w,h);
        rect('#77596542',44+u,78+v,w-4,h-1);
      }
      const pixel=2.7;
      const flame=(frame,u,v)=>{
        FIRE[frame].forEach((row,t)=>{
          for(let k=0;k<row.length;){
            const ch=row[k],start=k++;
            while(row[k]===ch)k++;
            if(ch!=='.')rect(FIRE_PALETTE[ch],u+start*pixel,v+t*pixel,(k-start)*pixel,pixel);
          }
        });
      };
      flame((index+1)%4,33,77);flame((index+2)%4,62,102);flame(index,29,108);
      for(const [u,v] of [[45,73],[67,80],[79,90],[36,100],[58,96]]) {
        rect('#ffd68c',u+((v+index)%4)-1,v-2*index,1.4,1.8);
      }
    }
  }
  return Object.freeze({draw,frameFor});
})();
