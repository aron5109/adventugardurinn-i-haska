'use strict';
const assert=require('node:assert/strict');
const { chromium }=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const input=process.argv[2]||'demo/gonguprofun.html';
const target=/^https?:/.test(input)?input:pathToFileURL(path.resolve(input)).href;
(async()=>{
 const b=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}:undefined);
 try{
  for(const [character,touch] of [['gully',false],['raven',true]]){
   const p=await b.newPage(touch?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'}:{viewport:{width:1280,height:800}});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   const click=async l=>touch?l.tap():l.click();
   p.setDefaultTimeout(4500);await p.goto(target);
   await click(p.locator('#begin'));
   if(character==='raven')await click(p.locator('label[for=Raven]'));
   await click(p.locator('#confirm'));
   const prepare=seconds=>p.evaluate(seconds=>{
     const tree=PLACES.find(o=>o.id===1);
     Object.assign(player,{x:tree.x+20,y:tree.y,step:0,moving:false});
     Object.assign(camera,{x:player.x,y:player.y});
     nightEvents.reset();nightEvents.tick(seconds);renderNightActions();renderTasks();
     return player.character;
   },seconds);
   assert.equal(await prepare(20),character);
   await click(p.getByRole('button',{name:'Slökkva á jólaljósunum · F',exact:true}));
   assert.deepEqual(await p.evaluate(()=>[nightEvents.tree,treeSprayElapsed]),['fixed',null]);
   await prepare(65);
   assert.equal(await p.evaluate(()=>canWalk(extinguisherStand.x,extinguisherStand.y)),true);
   assert.equal(await p.evaluate(()=>mapObjectives().find(e=>e.id==='tree').point===extinguisherStand),true);
   const both=await p.evaluate(()=>{
     snowballQuest.report();
     const objectives=mapObjectives();
     drawMap();
     const legend=document.querySelector('#map-task').textContent;
     return {marks:objectives.filter(e=>['tree','snowballs'].includes(e.id)).map(e=>[e.id,e.mark]),legend};
   });
   assert.deepEqual(both.marks,[['tree','T'],['snowballs','S']]);
   assert.match(both.legend,/T · Slökkvitæki/);
   assert.match(both.legend,/S · Snjóboltaforinginn/);
   assert.equal(await p.evaluate(()=>beginTreeSpray()),false);
   await p.evaluate(()=>{
     Object.assign(player,{x:extinguisherStand.x,y:extinguisherStand.y});
     Object.assign(camera,{x:player.x,y:player.y});renderNightActions();
   });
   await click(p.getByRole('button',{name:'Taka slökkvitæki · F',exact:true}));
   assert.equal(await p.evaluate(()=>hasExtinguisher),true);
   assert.equal(await p.evaluate(()=>mapObjectives().find(e=>e.id==='tree').point.id),1);
   await prepare(65);
   const fire=p.getByRole('button',{name:'Nota slökkvitæki · F',exact:true});
   if(touch)await fire.tap();else await p.keyboard.press('f');
   assert.deepEqual(await p.evaluate(()=>[nightEvents.tree,treeSprayElapsed!==null,player.moving]),['fire',true,false]);
   await p.waitForFunction(()=>nightEvents.tree==='fixed');
   assert.equal(await p.evaluate(()=>treeSprayElapsed),null);
   assert.equal(await p.locator('#night-alert').textContent(),'Eldurinn er slökktur.');
   await p.evaluate(()=>{
     const gry=winterRoamers.entities().find(e=>e.id==='gryla');
     Object.assign(player,{x:gry.x+18,y:gry.y});Object.assign(camera,{x:player.x,y:player.y});renderNightActions();
   });
   await click(p.getByRole('button',{name:'Nota slökkvitæki á Grýlu · F',exact:true}));
   await p.waitForFunction(()=>winterRoamers.entities().find(e=>e.id==='gryla').frozen);
   const frozen=await p.evaluate(()=>{
     const gry=winterRoamers.entities().find(e=>e.id==='gryla'),x=gry.x,y=gry.y;
     for(let i=0;i<20;i++)winterRoamers.update(.05,{player});
     return {still:gry.x===x&&gry.y===y,panic:winterRoamers.panicOffset(x+8,y,'test')};
   });
   assert.deepEqual(frozen,{still:true,panic:[0,0]});
   await p.evaluate(()=>resetPosition());
   assert.deepEqual(await p.evaluate(()=>[hasExtinguisher,!!winterRoamers.entities().find(e=>e.id==='gryla').frozen]),[false,false]);
   assert.deepEqual(errors,[]);
   console.log('PASS',character,touch?'mobile touch (reduced motion)':'desktop F');
   await p.close();
  }
 }finally{await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
