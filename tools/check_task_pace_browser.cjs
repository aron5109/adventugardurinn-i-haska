'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const target=process.argv[2]||'demo/gonguprofun.html';
(async()=>{
 const b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}:undefined);
 try{
  const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(/^https?:/.test(target)?target:pathToFileURL(path.resolve(target)).href);
  await p.locator('#begin').tap();await p.locator('#confirm').tap();
  await p.locator('#open-settings').tap();
  const paused=await p.evaluate(()=>clock);
  await p.waitForTimeout(350);
  assert.equal(await p.evaluate(()=>clock),paused,'settings pause active game time');
  await p.locator('#settings .close').tap();
  const report=await p.evaluate(()=>{
   cancelAnimationFrame(animationId);
   resetPosition();
   const start=clock,origin={x:player.x,y:player.y};
   const at={toilet:0};let brief=null,sparks=null,snowballEffect=false;
   for(let i=1;i<=800;i++){
    clock=start+i/4;
    if(i===20)Object.assign(player,{x:deerGate.x+16,y:deerGate.y});
    if(i===22)Object.assign(player,origin);
    updateTaskStarts(.25);renderTasks();
    for(const id of introducedTasks)if(!(id in at))at[id]=i/4;
    if(nightEvents.tree==='sparks')sparks??=i/4;
    if(flagBriefed())brief??=i/4;
    if(snowballQuest.phase!=='waiting')snowballEffect=true;
   }
   return {at,brief,sparks,snowballEffect};
  });
  assert.deepEqual(report.at,{toilet:0,deer:35,tree:70,snowballs:105,flag:140,bear:179.5});
  assert.equal(report.brief,144.5);assert.equal(report.sparks,70);assert.equal(report.snowballEffect,true);
  await p.locator('#open-settings').tap();
  await p.locator('#restart').tap();
  assert.deepEqual(await p.evaluate(()=>[...introducedTasks]),['toilet']);
  assert.equal(await p.evaluate(()=>taskQueue.size),0);
  await p.locator('#open-settings').tap();await p.locator('#test-storm').tap();
  assert.ok(await p.evaluate(()=>winterStorm.active&&introducedTasks.has('deer')));
  assert.deepEqual(errors,[]);
  console.log('PASS: 35 active seconds across all six quests, early reindeer approach queued, fresh tree fuse, flag briefing reserved, restart and manual testing preserved.');
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
