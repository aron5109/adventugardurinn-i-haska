'use strict';
// Original craft corner sprites. Integer pixel contours; transparent backgrounds.
const CRAFT_ART=(()=>{
 const cache=new Map(), INK='#293445';
 function image(key,w,h,paint){
   if(cache.has(key))return cache.get(key);
   const a=document.createElement('canvas');a.width=w;a.height=h;
   const c=a.getContext('2d');
   const r=(col,x,y,w=1,h=1)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};
   const p=(col,...v)=>{
     for(let y=0;y<h;y++){
       const z=[];
       for(let i=0;i<v.length;i+=2){const j=(i+2)%v.length,H=v[i+1],K=v[j+1];if((H>y+.5)!==(K>y+.5))z.push(v[i]+(y+.5-H)*(v[j]-v[i])/(K-H));}
       z.sort((a,b)=>a-b);
       for(let i=0;i+1<z.length;i+=2){const l=Math.ceil(z[i]-.5),R=Math.ceil(z[i+1]-.5);if(R>l)r(col,l,y,R-l);}
     }
   };
   paint(r,p);cache.set(key,a);return a;
 }
 const shadow=(p,w,y)=>{p('#829ab0',3,y-2,w*.39,y-4,w*.7,y-4,w-4,y-1,w-5,y,w*.46,y+1,5,y);p('#acc3d6',5,y-1,w*.41,y-3,w*.69,y-3,w-7,y-1,w*.62,y,w*.3,y);};
 function child(frame){return image('c'+frame,29,41,(r,p)=>{
   shadow(p,29,39);
   p(INK,8,27,21,27,21,34,23,37,21,39,16,39,14,35,12,37,12,39,5,39,4,37,7,34);
   p('#53617b',9,29,20,29,20,34,18,36,15,34,11,36,8,35);r('#85727b',5,37,6);r('#85727b',17,37,5);
   p(INK,8,17,17,16,21,18,23,25,22,31,17,33,7,32,5,28,5,22);
   p('#465a83',8,19,16,18,20,20,21,26,20,30,16,31,8,30,7,27,7,21);
   p('#759ab5',8,20,13,19,13,23,10,27,8,27);r('#34456c',17,24,2,5);r('#c89757',16,25,1,2);r('#c89757',16,29);
   const arm=[0,0,1,1][frame];
   p(INK,17,20,21,20,25,22-arm,27,22-arm,27,26-arm,23,26-arm,20,25,18,26);
   p('#87a9be',18,21,21,21,24,23-arm,24,24-arm,21,24,19,25);
   r('#b57b56',24,22-arm,3,3);r('#eeb78b',24,22-arm,2,1);
   p(INK,8,7,13,5,19,6,22,10,23,13,25,14,24,17,22,17,20,21,15,22,9,20,6,16,6,10);
   p('#6a4b46',8,9,13,7,18,7,21,10,22,15,20,20,15,20,10,19,8,16);
   p('#d19373',11,10,18,8,20,11,21,13,24,15,22,16,20,19,16,21,12,18,11,16);
   p('#f1bd89',12,10,18,9,20,12,21,14,23,15,21,16,18,18,14,18,12,16);
   r('#422e38',19,12,1,2);r('#a95f5f',18,16,2);r('#6f4542',19,18,2);
   p('#603240',6,8,7,5,11,2,17,2,21,5,22,9,20,11,10,11,7,14,5,12);
   p('#a65059',7,8,8,5,12,3,17,3,20,6,21,8,17,9,11,10,8,11);
   r('#df8e83',11,5,6);r('#efac9b',11,1,4,3);r('#f6c6aa',12,1,2);
   p('#57384a',7,10,12,9,20,8,22,9,21,10,11,11,7,13);
   p('#633f34',9,18,14,19,20,18,21,20,20,22,14,23,11,25,8,25,8,22);
   p('#d09a59',9,19,14,20,20,19,20,21,14,22,10,24,9,23);r('#f7c889',12,20,4);
 });}
 function tree(){return image('pine',48,52,(r,p)=>{
   shadow(p,48,50);
   p('#45383d',20,43,29,43,30,49,25,51,20,49);r('#906d51',22,46,3,3);
   function tier(y,l,a,b){
    p('#243e46',24,y,l+3,y+8,l,y+12,l+5,y+14,16,y+13,20,y+15,29,y+15,a-2,y+13,a,y+11,b-6,y+6);
    p('#315653',24,y+2,l+3,y+11,l+6,y+12,16,y+12,20,y+14,28,y+14,a-2,y+12,b-7,y+8);
    p('#497368',24,y+2,18,y+8,l+5,y+11,16,y+11,21,y+12,28,y+11,24,y+7);
    p('#819d9f',24,y+1,20,y+4,17,y+8,l+4,y+10,l+7,y+11,17,y+10,21,y+8,25,y+8,27,y+9,25,y+4);
    p('#d3e3e9',24,y+1,20,y+5,17,y+8,l+5,y+10,15,y+10,21,y+7,26,y+8);
   }
   tier(32,1,46,42);tier(22,5,43,38);tier(13,8,39,35);tier(5,13,35,32);
   p('#24434b',24,1,27,7,32,13,28,16,19,15,16,12,21,6);
   p('#48766f',24,2,24,6,26,11,22,14,18,12,21,8);r('#edf3ed',23,2,2,4);r('#bed4dd',21,5,2,3);
   p('#5d405c',17,22,20,20,22,22,20,25);r('#d99cac',19,21,2);
   p('#2d4056',28,25,31,23,34,25,33,28,30,30,29,28);r('#8eb7cf',30,25,3,2);r('#d4edf0',30,25);
   p('#5d3e35',10,37,13,34,16,36,16,40,12,42,10,40);r('#c48051',11,37,4,2);r('#f2cb83',12,36,2,2);
   p('#3c425f',33,37,36,34,39,37,38,40,34,40);r('#a8a6c8',35,36,2,2);
   r('#f6dfa1',21,35,2);r('#eac279',17,43,2);r('#f6dfa1',29,41,2);
 });}
 function ornament(){return image('star',15,15,(r,p)=>{
   p('#692e3c',7,0,9,5,14,5,11,8,12,13,7,11,3,14,4,9,0,6,5,5);
   p('#ce4f59',7,2,8,6,12,6,10,8,11,11,7,10,4,12,5,8,2,7,6,6);
   p('#ffc788',7,3,8,6,11,7,8,7,7,9,6,8,4,7,6,7);r('#ffe5b0',7,6);
 });}
 function draw(ctx,art,x,y,w,h){ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(art,Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)));ctx.restore();}
 return Object.freeze({child,tree,ornament,draw});
})();
function drawCraftChild(ctx,x,y,scale=1,clock=0,reducedMotion=false){
 const f=reducedMotion?0:Math.floor(Math.max(0,clock)*3)%4;
 const h=30*scale,w=h*29/41;CRAFT_ART.draw(ctx,CRAFT_ART.child(f),x-w/2,y-h,w,h);
}
function drawCraftTree(ctx,x,y,scale=1,hasOrnament=true){
 const h=45*scale,w=h*48/52;CRAFT_ART.draw(ctx,CRAFT_ART.tree(),x-w/2,y-h,w,h);
 if(hasOrnament)drawCraftOrnament(ctx,x+2*scale,y-24*scale,.85*scale);
}
function drawCraftOrnament(ctx,x,y,scale=1){
 const s=12*scale;CRAFT_ART.draw(ctx,CRAFT_ART.ornament(),x-s/2,y-s/2,s,s);
}
