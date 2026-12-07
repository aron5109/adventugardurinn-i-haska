'use strict';

// Original pixel figures; no photographs or borrowed pixel assets are embedded.
const WINTER_ROAMER_ROUTES = Object.freeze({
  gryla: [[914,1041],[948,968],[904,805],[825,683],[760,621],[689,602],[729,565],
    [764,501],[790,422],[823,296],[838,278],[849,315],[829,424],[861,482],
    [859,577],[901,717],[973,873],[1070,967],[1175,1002],[1340,1090],
    [1463,1086],[1550,1122],[1542,1160],[1469,1174],[1362,1202],[1308,1290],
    [1250,1410],[1401,1463],[1293,1495],[1161,1424],[1070,1300],[977,1170]],
  cat: [[791,697],[849,749],[902,838],[965,917],[980,992],[957,1101],
    [909,1136],[858,1068],[815,976],[765,888],[754,790]],
  mayor: [[1496,1126],[1505,1076],[1545,1072],[1562,1107],[1542,1138],[1517,1147]],
  raven: [[885,795],[903,784],[911,804],[892,818],[871,803]]
});

function createWinterRoamers({canWalk, project, drawRaven}) {
  const scareDistance=61, relaxDistance=83, scareDuration=3.2;
  const catPause=.45+1.2+2.4+.75+.45;
  function catPose(e,reduced){
    if(e.moving)return ['walk',Math.floor(e.step/2.15)%8];
    const t=clock-e.catRestStart;
    if(t<0||t>=catPause)return ['walk',-1];
    if(reduced)return ['sit',0];
    if(t<.45)return ['settle',Math.min(2,Math.floor(t/.15))];
    if(t<1.65||t>=4.05&&t<4.8)return ['sit',0];
    if(t<4.05)return ['groom',Math.floor((t-1.65)/.15)%8];
    return ['rise',Math.min(2,Math.floor((t-4.8)/.15))];
  }
  let actors={}, panics=new Map(), clock=0, showRaven=false;
  function clearLine(ax,ay,bx,by){
    const checks=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/2));
    for(let i=0;i<=checks;i++)
      if(!canWalk(ax+(bx-ax)*i/checks,ay+(by-ay)*i/checks))return false;
    return true;
  }
  // Resolve nearby obstacles only when an authored segment crosses one.
  function detour(start,goal){
    if(clearLine(start.x,start.y,goal.x,goal.y))return [goal];
    const step=12, margin=122, left=Math.floor((Math.min(start.x,goal.x)-margin)/step)*step;
    const top=Math.floor((Math.min(start.y,goal.y)-margin)/step)*step;
    const right=Math.max(start.x,goal.x)+margin,bottom=Math.max(start.y,goal.y)+margin;
    const key=(x,y)=>x+','+y, open=[], points=new Map();
    const dist=(x,y)=>Math.hypot(x-goal.x,y-goal.y);
    const add=(x,y,g,from)=>{
      const k=key(x,y),old=points.get(k);
      if(old&&old.g<=g)return;
      const n={x,y,g,f:g+dist(x,y),from};points.set(k,n);open.push(n);
    };
    for(let x=Math.floor((start.x-19)/step)*step;x<=start.x+19;x+=step)
      for(let y=Math.floor((start.y-19)/step)*step;y<=start.y+19;y+=step)
        if(clearLine(start.x,start.y,x,y))add(x,y,Math.hypot(x-start.x,y-start.y),null);
    let iterations=0;
    while(open.length&&iterations++<1800){
      open.sort((a,b)=>b.f-a.f);
      const n=open.pop();if(points.get(key(n.x,n.y))!==n)continue;
      if(dist(n.x,n.y)<=22&&clearLine(n.x,n.y,goal.x,goal.y)){
        const chain=[goal];
        for(let p=n;p;p=p.from)chain.unshift({x:p.x,y:p.y});
        const smooth=[];let from=start;
        for(let i=0;i<chain.length;){
          let j=chain.length-1;
          for(;j>i;j--)if(clearLine(from.x,from.y,chain[j].x,chain[j].y))break;
          from=chain[j];smooth.push(from);i=j+1;
        }
        return smooth;
      }
      for(let dx=-step;dx<=step;dx+=step)for(let dy=-step;dy<=step;dy+=step){
        if(!dx&&!dy)continue;
        const x=n.x+dx,y=n.y+dy;
        if(x<left||x>right||y<top||y>bottom||!clearLine(n.x,n.y,x,y))continue;
        add(x,y,n.g+Math.hypot(dx,dy),n);
      }
    }
    return [];
  }
  function ground([x,y]){
    if(canWalk(x,y))return {x,y};
    for(let r=3;r<=39;r+=3)for(let i=0;i<12;i++){
      const nx=x+Math.cos(i*Math.PI/6)*r,ny=y+Math.sin(i*Math.PI/6)*r;
      if(canWalk(nx,ny))return {x:nx,y:ny};
    }
    return null;
  }
  function actor(id,name,speed) {
    const stops=WINTER_ROAMER_ROUTES[id].map(ground).filter(Boolean);
    const home=stops[0]||{x:885,y:795};
    return {kind:'winter-roamer',id,name,character:id==='raven'?'raven':null,...home,groundX:home.x,groundY:home.y,
      stops,index:1,path:[],speed,dx:1,dy:0,facing:'down',moving:false,step:0,
      phone:false,scared:false,scareKey:id,catRestStart:-Infinity,nextCatRest:clock+7,restUntil:id==='raven'?clock+2.2:0};
  }
  function reset(){
    clock=0;showRaven=false;panics=new Map();
    actors={gryla:actor('gryla','Grýla',39),cat:actor('cat','Jólakötturinn',27),
      mayor:actor('mayor','Bæjarstjórinn',18),raven:actor('raven','Raven',22)};
  }
  function orient(e,dx,dy) {
    if(Math.hypot(dx,dy)<.0001)return;
    e.dx=dx;e.dy=dy;
    const [a,b]=project(e.x,e.y),[c,d]=project(e.x+dx,e.y+dy);
    const sx=c-a,sy=d-b;
    if(sx||sy)e.facing=Math.abs(sx)>Math.abs(sy)?(sx<0?'left':'right'):(sy<0?'up':'down');
  }
  function advance(e,budget){
    let direction=null;
    for(let guard=0;budget>0&&e.stops.length>1&&guard<e.stops.length+12;guard++){
      if(!e.path.length){
        const next=e.stops[e.index%e.stops.length];
        e.path=detour({x:e.groundX,y:e.groundY},next);
        e.index=(e.index+1)%e.stops.length;
        if(!e.path.length)continue;
      }
      const p=e.path[0],dx=p.x-e.groundX,dy=p.y-e.groundY,d=Math.hypot(dx,dy);
      if(d<.001){e.path.shift();continue;}
      const moved=Math.min(budget,d);
      e.groundX+=dx/d*moved;e.groundY+=dy/d*moved;
      budget-=moved;direction=[dx/d*6,dy/d*6];
      if(moved+1e-6>=d){
        e.path.shift();
        if(e.id==='cat'&&!e.path.length&&clock>=e.nextCatRest){
          // Pause only at an authored route stop, not during a detour.
          e.catRestStart=clock;e.restUntil=clock+catPause;e.nextCatRest=e.restUntil+13;
          break;
        }
        if(e.id==='raven'&&!e.path.length){
          e.restUntil=clock+1.05+(e.index%3)*.3;
          break;
        }
      }
    }
    if(direction)orient(e,...direction);
  }
  function offset(x,y,key) {
    const danger=actors.gryla,dx=x-danger.x,dy=y-danger.y,d=Math.hypot(dx,dy);
    let p=panics.get(key);
    if(p&&d>relaxDistance&&clock-p.start>=scareDuration){
      panics.delete(key);p=null;
    }
    if(!p&&d<scareDistance){
      const angle=Math.atan2(dy,dx),reach=29;
      let ox=0,oy=0;
      for(const a of [0,.48,-.48,.95,-.95,1.42,-1.42]){
        const u=Math.cos(angle+a)*reach,v=Math.sin(angle+a)*reach;
        if(clearLine(x,y,x+u,y+v)){ox=u;oy=v;break;}
      }
      p={start:clock,ox,oy};panics.set(key,p);
    }
    if(!p)return [0,0];
    const t=clock-p.start;
    const travel=t<.55?(t/.55)*(2-t/.55):
      t<1.6?1:Math.max(0,(scareDuration-t)/(scareDuration-1.6));
    return [p.ox*travel,p.oy*travel];
  }
  function paceFor(e,pace){
    if(typeof pace!=='function')return 1;
    const value=pace(e);
    return Number.isFinite(value)?Math.min(1,Math.max(.1,value)):1;
  }
  function update(dt,{player,inside=false,helperActive=false,pace}={}){
    if(!Number.isFinite(dt)||dt<0)return;
    clock+=dt;
    const visible=player?.character==='gully'&&!helperActive;
    if(visible&&!showRaven){
      // The active errand has its own Raven pose. Restart the off-duty loop at
      // the familiar rally point if he switches back from his work assignment.
      actors.raven=actor('raven','Raven',22);
      panics.delete('raven');
    }
    showRaven=visible;
    for(const e of Object.values(actors)){
      if(e.id==='raven'&&!showRaven)continue;
      const beforeX=e.x,beforeY=e.y;
      const [ox,oy]=e.id==='mayor'||(e.id==='raven'&&showRaven)?
        offset(e.groundX,e.groundY,e.scareKey):[0,0];
      e.scared=Math.abs(ox)+Math.abs(oy)>.05;
      const p=panics.get(e.scareKey),settling=p&&clock-p.start<scareDuration;
      if(e.id==='raven'&&settling)
        e.restUntil=Math.max(e.restUntil,p.start+scareDuration+.45);
      if(!settling&&e.speed&&clock>=e.restUntil)advance(e,dt*e.speed*paceFor(e,pace));
      e.x=e.groundX+ox;e.y=e.groundY+oy;
      const moved=Math.hypot(e.x-beforeX,e.y-beforeY);
      e.moving=moved>.001;e.step+=moved;
      if(e.scared||settling)orient(e,(e.x-beforeX)*20,(e.y-beforeY)*20);
      if(e.id==='raven'&&!e.moving&&!inside&&player&&Math.hypot(player.x-e.x,player.y-e.y)<50)
        orient(e,player.x-e.x,player.y-e.y);
      e.phone=e.id==='mayor'&&!e.scared&&(clock+3)%13<9;
    }
  }
  function entities(){
    return [actors.gryla,actors.cat,actors.mayor,...(showRaven?[actors.raven]:[])];
  }
  function panicOffset(x,y,key=String(Math.round(x))+','+String(Math.round(y))){
    return offset(x,y,key);
  }

  const P={o:'#201c2d',q:'#332636',s:'#563743',k:'#6c4644',a:'#895e52',b:'#a6725d',
    n:'#bd8b72',h:'#686774',j:'#87899b',t:'#b4b8c3',g:'#3b4d4b',f:'#526760',
    e:'#768677',p:'#9e825d',r:'#b69e74',m:'#604a3c',u:'#90704e',i:'#ffdca1',w:'#f5e4c7'};
  const gryBody=[
    '..........ooo','........oqjjjo','.......oqjttjjo..oo','.......ojjttjjooqqo',
    '......ohjtjjjhoqqqo','......ohjhhjjqoooqoo','......ohjoobnoiioqqo',
    '.....ohjjobbnoonooqoo','.....ohhjobbnnnbbqoouo','.....ohjohjoboobqoouuo',
    '....oqhjohjbwbbqooouruo','....oqohohjobbbqoouruuo','...oqooohjjooqqoouruuuo',
    '...oossohjhooqsoouruuuo','..oosbsssoohsssoouruuuo','..oskkksbskskssoouruuuoo',
    '.ooskssbbbbkkksoourruumoo','.oqsskkssbbkssoourruummo','oqksksskbbskssoouuummmo',
    'oqskskkssskksoouummmmo','...ooggfgffggouummmoo','...oggefggffgogooomo',
    '..oggffgggffgfggooo','..oggeefggfgffggo','..oggfffgpmggggego','.oggggfgprmgffgego',
    '.ogfggfgrrmgfgggfo','ogggggfgpmgffgffggo','ogfgfgfogggggfffggo',
    'ooogfgooogfgggfggoo','...oooo.ooogffoooo'];
  function rect(ctx,x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
  function bitmap(ctx,rows,palette,x,y) {
    for(let row=0;row<rows.length;row++){
      const line=rows[row];
      for(let col=0;col<line.length;){
        const ch=line[col];let end=col+1;
        while(end<line.length&&line[end]===ch)end++;
        if(palette[ch])rect(ctx,x+col,y+row,end-col,1,palette[ch]);
        col=end;
      }
    }
  }
  function stride(e,n=5){return e.moving?Math.floor(e.step/n)%4:0;}
  function gryArt(ctx,e,reduced){
    const phase=stride(e), left=[0,-2,0,1][phase],right=[0,1,0,-2][phase];
    const bob=phase%2;
    for(const [x,p] of [[-9,left],[1,right]]){
      rect(ctx,x,-8+p,6,6,P.o);rect(ctx,x+1,-7+p,4,4,P.m);
      rect(ctx,x-1,-4+p,8,4,P.o);rect(ctx,x,-3+p,6,2,P.q);rect(ctx,x,-2+p,3,1,P.u);
    }
    rect(ctx,9,-31+bob,2,31-bob,P.o);rect(ctx,9,-29+bob,1,26-bob,P.u);
    bitmap(ctx,gryBody,P,-13,-37+bob);
    bitmap(ctx,['.oo','opo','oro','omo'],P,8,-32+bob);
    if(!reduced&&Math.floor(e.step/8)%11===9)rect(ctx,-5,-30+bob,2,1,P.o);
  }
  function draw(ctx,e,{scale=1,elevation=1,reducedMotion=false,shadow,viewport}={}){
    const [x,y]=project(e.x,e.y);
    if(viewport&&(x<-54*scale||x>viewport.width+54*scale||y<-12*scale||y>viewport.height+54*scale))return;
    if(e.id==='raven'){if(drawRaven)drawRaven(e,{reducedMotion:false});}
    else {
      const k=scale*(.8+.2*elevation);
      if(shadow)shadow(x,y,(e.id==='mayor'?6:11)*k,Math.max(1,2.6*k),.26);
      ctx.save();ctx.translate(Math.round(x),Math.round(y));
      ctx.scale(e.id==='gryla'&&e.facing==='left'?-k:k,k);
      if(e.id==='gryla')gryArt(ctx,e,reducedMotion);
      else if(e.id==='cat'){
        const [pose,phase]=catPose(e,reducedMotion);
        globalThis.WinterCatArt.draw(ctx,0,0,e.facing,phase,pose);
      }else{
        globalThis.WinterMayorArt.draw(ctx,0,0,e.facing,stride(e,3.4),e.phone);
      }
      ctx.restore();
    }
    if(e.scared){
      const z=(e.id==='cat'?39:e.id==='raven'?30:31)*scale;
      ctx.save();
      rect(ctx,x-4*scale,y-z-7*scale,8*scale,8*scale,'#303043');
      rect(ctx,x-3*scale,y-z-6*scale,6*scale,6*scale,'#ffc979');
      rect(ctx,x,y-z-5*scale,scale,3*scale,'#2e2834');
      rect(ctx,x,y-z-scale,scale,scale,'#2e2834');
      ctx.restore();
    }
  }
  reset();
  return {reset,update,entities,panicOffset,draw};
}
