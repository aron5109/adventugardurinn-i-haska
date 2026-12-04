// © 2026 Aron Þór Guðmundsson. Render the same tree art that appears in the game.
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require('playwright');
const root=path.join(__dirname,'..');

(async()=>{
  const atlas=await fs.readFile(path.join(root,'assets/park/walk/sprites.webp'));
  const output=path.resolve(process.argv[2]??path.join(root,'docs/qa/tree-2026-12-04'));
  const browser=await chromium.launch({
    headless:true,args:['--no-sandbox'],...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})
  });
  try {
    const page=await browser.newPage({reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.setContent('<main></main>');
    for(const f of ['atlas.js','night-tree.js']) {
      await page.addScriptTag({path:path.join(root,'prototype/park',f)});
    }
    const assets=await page.evaluate(async source=>{
      const image=new Image();image.src=source;await image.decode();
      const canvas=document.createElement('canvas');canvas.width=127;canvas.height=160;
      const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
      const frames={};
      const snap=(state,time,reducedMotion)=>{
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(image,...SPRITES.tree,0,0,127,160);
        NIGHT_TREE.draw(ctx,{x:63.5,y:160,width:127,height:160,time,state,reducedMotion});
        return canvas.toDataURL('image/png').slice(22);
      };
      const strip=document.createElement('canvas');strip.width=4*127;strip.height=3*160;
      const dst=strip.getContext('2d');dst.imageSmoothingEnabled=false;
      [['lights','normal',.64],['sparks','sparks',.55],['fire','fire',.48]].forEach(([name,state,interval],row)=>{
        frames[name]=[];
        for(let i=0;i<4;i++){
          frames[name].push(snap(state,(i+.1)*interval,false));
          dst.drawImage(canvas,127*i,160*row);
        }
      });
      const stable=['normal','sparks','fire','fixed'].every(state=>snap(state,.1,true)===snap(state,54,true));
      const mobile=document.createElement('canvas');mobile.width=200;mobile.height=200;
      const mctx=mobile.getContext('2d');
      mctx.imageSmoothingEnabled=false;
      const dims={x:100,y:115,width:41,height:47};
      mctx.drawImage(image,...SPRITES.tree,Math.round(dims.x-dims.width/2),dims.y-dims.height,dims.width,dims.height);
      const original=mctx.getImageData(0,0,200,200).data;
      NIGHT_TREE.draw(mctx,{...dims,state:'fire',reducedMotion:true});
      const final=mctx.getImageData(0,0,200,200).data;
      let changes=0;for(let i=0;i<final.length;i++) if(final[i]!==original[i])changes++;
      const isolated=snap('fixed',1,false);
      return {frames,stable,changes,isolated,strip:strip.toDataURL('image/png').slice(22)};
    },'data:image/webp;base64,'+atlas.toString('base64'));
    assert.deepEqual(errors,[]);
    assert.equal(new Set(Object.values(assets.frames).flat()).size,12,'all 12 active frames draw different pixels');
    assert.ok(assets.stable,'reduced motion renders a fixed image in every state');
    assert.ok(assets.changes>100,'fire remains visible at a small viewport sprite size');
    await fs.mkdir(output,{recursive:true});
    for(const [name,frames] of Object.entries(assets.frames)){
      // Keep two real samples for the bulbs and one per incident, plus the complete atlas.
      const chosen=name==='lights'?[[1,frames[0]],[2,frames[1]]]:[[1,frames[1]]];
      for(const [index,png] of chosen) await fs.writeFile(path.join(output,`${name}-${index}.png`),Buffer.from(png,'base64'));
    }
    await fs.writeFile(path.join(output,'fixed-1.png'),Buffer.from(assets.isolated,'base64'));
    await fs.writeFile(path.join(output,'sprites.png'),Buffer.from(assets.strip,'base64'));
    console.log(JSON.stringify({passed:3,distinctFrames:12,smallSpriteChannelChanges:assets.changes,output}));
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
