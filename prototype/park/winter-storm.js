'use strict';

// The venue closes to visitors, but the player is on the maintenance crew.
const WINTER_STORM = (() => {
  const duration = 60, scheduledAt = 270;
  function create(){
    let remaining = 0, scheduled = true;
    function start(){if(remaining>0)return false;remaining=duration;scheduled=false;return true;}
    return {
      get remaining(){ return remaining; },
      get active(){ return remaining > 0; },
      start,
      maybeStart(elapsed){ return scheduled && elapsed >= scheduledAt && start(); },
      reset(){ remaining = 0; scheduled = true; },
      update(dt){
        if (!Number.isFinite(dt) || dt <= 0 || remaining <= 0) return false;
        remaining = Math.max(0, remaining - dt);
        if (remaining < 1e-8) remaining = 0;
        return remaining === 0;
      }
    };
  }
  function draw(ctx,width,height,time,reducedMotion){
    const t = reducedMotion ? 0 : time;
    ctx.save();
    // Contrasting wind streaks remain legible on a small, snowy screen.
    // Reduced motion keeps the same storm lighting and a fixed gust silhouette.
    const veil=ctx.createLinearGradient(0,0,width*.5,height);
    veil.addColorStop(0,'#203e66aa');veil.addColorStop(.53,'#577c9f70');veil.addColorStop(1,'#6d94b088');
    ctx.fillStyle=veil;ctx.fillRect(0,0,width,height);
    const cloud=ctx.createLinearGradient(0,0,0,height*.24);
    cloud.addColorStop(0,'#21385499');cloud.addColorStop(1,'#21385400');
    ctx.fillStyle=cloud;ctx.fillRect(0,0,width,height*.24);
    const base=Math.max(1,Math.min(width,height)/330);
    for(let layer=0;layer<2;layer++){
      ctx.beginPath();
      for(let i=0;i<(reducedMotion?52:85);i++){
        const x=(i*277.51+layer*124.71+t*(135+layer*80+i%9*11))%width;
        const y=(i*117.37+layer*76.35+t*(65+layer*28+i%7*5))%height;
        const span=base*(layer?10+i%13:5+i%8);
        ctx.moveTo(x,y);ctx.lineTo(x+span,y+span*.34);
      }
      ctx.strokeStyle=layer?'#f4fbffdf':'#c3e3f4b5';
      ctx.lineWidth=base*(layer?1.9:.9);ctx.stroke();
    }
    ctx.restore();
  }
  return Object.freeze({duration,scheduledAt,create,draw});
})();
