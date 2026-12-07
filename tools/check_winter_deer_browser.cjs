'use strict';
const {chromium}=require('playwright'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url'),path=require('node:path');
const input=process.argv[2]||'demo/gonguprofun.html';
const url=/^(file|https?):/.test(input)?input:pathToFileURL(path.resolve(input)).href;
(async()=>{
  const browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']}:undefined);
  try{
    for(const reducedMotion of ['no-preference','reduce']){
      const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion});
      const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.goto(url);await page.locator('#begin').tap();await page.locator('#confirm').tap();
      await page.locator('#open-settings').tap();await page.locator('#test-storm').tap();
      assert.equal(await page.locator('#storm-remaining').textContent(),'1:00');
      assert.match(await page.locator('#deer-task').textContent(),/lagaðu hliðið/);
      const layout=await page.evaluate(()=>{
        const rect=i=>document.querySelector(i).getBoundingClientRect();
        return {below:rect('#deer-task').y>=rect('#storm-banner').bottom-1,usable:!document.querySelector('#deer-task').hidden};
      });
      assert.deepEqual(layout,{below:true,usable:true});
      const computed=await page.evaluate(()=>{
        const outside={x:deerGate.x+16,y:deerGate.y};const blocked=[];
        const test=WINTER_DEER.create({animals:NIGHT_CHARACTERS.reindeer,gate:deerGate,canWalk});
        test.start(20,!motionOK);
        let crossed=0;
        for(let i=0;i<320;i++){test.update(.02);crossed=Math.max(crossed,test.deer.filter(d=>d.x>deerGate.x).length);}
        const escape=test.deer.map(d=>({x:d.x,y:d.y}));
        for(const p of escape)for(let i=0;i<=100;i++){
          const t=i/100,x=p.x+(outside.x-p.x)*t,y=p.y+(outside.y-p.y)*t;if(!canWalk(x,y))blocked.push([x,y]);
        }
        return {crossed,escape,blocked:blocked.slice(0,8),early:!!test.choice(escape[0]),flash:winterDeer.flash};
      });
      assert.equal(computed.crossed,3);assert.equal(computed.early,false);assert.deepEqual(computed.blocked,[]);
      const to=async p=>page.evaluate(p=>{player.x=p.x;player.y=p.y;renderNightActions();},p);
      const outside=await page.evaluate(()=>({x:deerGate.x+16,y:deerGate.y}));
      await to(outside);
      await page.getByRole('button',{name:'Gera við hliðið · F'}).tap();
      await page.waitForFunction(()=>winterDeer.phase==='herd');
      for(let i=0;i<3;i++){
        await page.waitForFunction(i=>winterDeer.deer[i]?.state==='loose',i);
        const d=await page.evaluate(i=>({x:winterDeer.deer[i].x,y:winterDeer.deer[i].y}),i);
        await to(d);
        await page.getByRole('button',{name:'Leiða hreindýr að hliðinu · F'}).tap();
        assert.equal(await page.evaluate(i=>winterDeer.deer[i].state,i),'follow');
        await page.evaluate(async ({s,p})=>{
          for(let j=1;j<=18;j++){const u=j/18;player.x=s.x+(p.x-s.x)*u;player.y=s.y+(p.y-s.y)*u;await new Promise(r=>setTimeout(r,35));}
        },{s:d,p:outside});
        await page.waitForFunction(i=>winterDeer.count===i+1,i);
        assert.equal(await page.evaluate(i=>winterDeer.deer[i].x<deerGate.x,i),true);
      }
      assert.equal(await page.evaluate(()=>winterDeer.phase),'done');
      assert.equal(await page.locator('#deer-task').isHidden(),true);
      assert.equal(await page.evaluate(()=>winterDeer.start(clock,false)),false);
      assert.deepEqual(errors,[]);
      console.log('PASS '+reducedMotion+': storm test, one-minute timer, 3 escape, repair before leading, 3 return in sequence, no duplicate');
      await page.close();
    }
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
