'use strict';

// The venue closes to visitors, but the player is on the maintenance crew.
const WINTER_STORM = (() => {
  const duration = 120, scheduledAt = 270;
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
    const veil = ctx.createLinearGradient(0,0,width,height);
    veil.addColorStop(0,'#cfe3f0ac');veil.addColorStop(.52,'#8dafc362');veil.addColorStop(1,'#c7e5f39e');
    ctx.fillStyle=veil;ctx.fillRect(0,0,width,height);
    ctx.fillStyle='#edf8ffb3';
    for(let i=0;i<(reducedMotion?42:180);i++){
      const x=(i*277.51+t*(170+i%9*13))%width;
      const y=(i*117.37+t*(43+i%7*5))%height;
      ctx.fillRect(Math.floor(x),Math.floor(y),i%6===0?7:3,i%4===0?2:1);
    }
    ctx.restore();
  }
  return Object.freeze({duration,scheduledAt,create,draw});
})();
