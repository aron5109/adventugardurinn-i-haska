'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const input=process.argv[2]||'demo/gonguprofun.html';
(async()=>{
 const browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}:undefined);
 try {
  for(const viewport of [{width:390,height:844},{width:690,height:320}]){
   const p=await browser.newPage({viewport,isMobile:true,hasTouch:true,reducedMotion:'reduce'});
   await p.goto(/^https?:/.test(input)?input:pathToFileURL(path.resolve(input)).href);
   await p.locator('#begin').tap();await p.locator('#confirm').tap();
   await p.evaluate(()=>{updateNightEvents(33);updateNightEvents(flagCallDuration);renderTasks();});
   const track=async id=>{
    await p.locator('#tasks-toggle').tap();
    await p.locator('[data-task="'+id+'"] [data-task-map]').tap();
    await p.locator('#map-dialog .close').tap();
    await p.waitForFunction(()=>!document.querySelector('#map-dialog').open);
    return p.evaluate(()=>taskGuide());
   };
   const tree=await track('tree'), flag=await track('flag');
   assert.equal(tree.id,'tree');assert.equal(flag.id,'flag');
   assert.ok(tree.edge&&flag.edge,'both objectives are outside the starting view');
   assert.ok(Math.abs(tree.angle-flag.angle)>.2,'choosing a different task redirects the arrow');
   assert.match(await p.locator('#task-guide-status').textContent(),/Fáninn/);
   const golden=await p.evaluate(()=>{
    const {x,y}=taskGuide(),d=ctx.getImageData(Math.round(x)-6,Math.round(y)-6,12,12).data;
    return Array.from({length:d.length/4},(_,i)=>i*4).filter(i=>d[i]===255&&d[i+1]===223&&d[i+2]===141).length;
   });
   assert.ok(golden>=20,'guide appears on the actual play canvas');
   await p.evaluate(()=>{
    const target=PLACES.find(o=>o.id===14);
    Object.assign(player,{x:target.x,y:target.y});camera.x=player.x;camera.y=player.y;
    renderNightActions();
   });
   assert.equal(await p.evaluate(()=>taskGuide().edge),false,'marker moves above the destination when visible');
   await p.getByRole('button',{name:'Hífa fánann · F'}).tap();
   await p.waitForFunction(()=>nightEvents.flag==='restored'&&taskGuide()===null);
   assert.match(await p.locator('#task-guide-status').textContent(),/lokið/);
   await p.close();
   console.log('PASS '+viewport.width+'px: selects, redirects, marks destination and clears guidance');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
