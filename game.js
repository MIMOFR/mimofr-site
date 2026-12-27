// The hidden channel. One button: the wizard blows a smoke ring, you time it so a saucer flies into it.
function smokeBreak(tv){
 const $=i=>document.getElementById(i), g=$('g'), cv=$('gc'), c=cv.getContext('2d'), vid=$('vg'), MY=722, calm=tv.calm;
 const pic=u=>Object.assign(new Image(),{src:u}); let ufo,gold,puffP;
 let wide=false,W=0,H=0,S=1,oy=0,ox=0,state='off',raf=0,last=0,time=0,score=0,chain=0,top=0,caught=0,cool=0,spawn=0,rings=[],saucers=[],words=[],smoke=[],flash=0;
 try{top=+localStorage.getItem('wiz420best')||0}catch(e){}
 const blob=()=>{const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(236,232,245,.62)');q.addColorStop(.5,'rgba(214,208,232,.26)');q.addColorStop(1,'rgba(200,195,225,0)');x.fillStyle=q;x.fillRect(0,0,64,64);return k};
 // a wide screen gets the wide campfire, a tall one the tall one; either way the scene fills it edge to edge
 function size(){const r=g.getBoundingClientRect();W=r.width;H=r.height;wide=W>H*1.05;const d=Math.min(devicePixelRatio||1,2),SW=wide?1536:720,SH=wide?864:1280,n=wide?'campw':'campm';
  for(const e of[cv,vid]){e.style.width=W+'px';e.style.height=H+'px';e.style.left=0}cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
  S=Math.max(W/SW,H/SH);const seen=H/S;oy=Math.max(0,Math.min(SH-seen,MY+110-seen));ox=(SW-W/S)/2;vid.style.objectPosition=`50% ${SH-seen>1?oy/(SH-seen)*100:0}%`;
  if(vid.dataset.n!==n){vid.dataset.n=n;vid.poster='v/'+n+'.jpg';vid.src='v/'+n+'.mp4';if(!calm&&state!=='off')vid.play().catch(()=>{})}}
 const mx=()=>((wide?908:500)-ox)*S, my=()=>(MY-oy)*S, sky=()=>Math.max(70,(430-oy)*S), u=()=>wide?Math.min(2.2,Math.max(.95,H/455)):Math.min(W,520)/390, band=()=>{const a=Math.max(52,H*.17),b=Math.max(a+H*.12,sky()*.86);return a+Math.random()*(b-a)}, lane=()=>wide?H*1.05:W;
 const hud=()=>{$('gs').textContent=score;$('gt').textContent='0:'+String(Math.max(0,Math.ceil(time))).padStart(2,'0');$('gs2').textContent=score;$('gt2').textContent='0:'+String(Math.max(0,Math.ceil(time))).padStart(2,'0');$('gx').textContent=$('gx2').textContent=chain>1?'x'+Math.min(chain,5):''};
 function card(h,p,b){$('gh').textContent=h;$('gp').innerHTML=p;$('gcard').hidden=false;tv.app.classList.remove('gp');document.querySelectorAll('.puff').forEach(x=>x.textContent=b)}
 function enter(){if(state!=='off')return;state='card';ufo=ufo||pic('i/ufo.webp');gold=gold||pic('i/ufo-gold.webp');puffP=puffP||blob();g.hidden=false;tv.app.classList.add('gm');size();if(!calm)vid.play().catch(()=>{});
  time=30;score=0;chain=0;saucers=[];rings=[];words=[];hud();$('gshare').hidden=true;card('you found channel 420','blow smoke rings around the saucers.<br>30 seconds. gold ones add time.','start');last=0;cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);try{localStorage.setItem('wiz420','1')}catch(e){}}
 function leave(){if(state==='off')return;state='off';cancelAnimationFrame(raf);vid.pause();g.hidden=true;tv.app.classList.remove('gm','gp')}
 function start(){state='play';time=30;score=chain=caught=0;cool=spawn=0;if(!wide)saucers=[];rings=[];words=[];$('gcard').hidden=true;tv.app.classList.add('gp');document.querySelectorAll('.puff').forEach(x=>x.textContent='puff');hud()}
 const RANK=[[0,'the saucers got away'],[10,'campfire rookie'],[200,'ring blower'],[600,'smoke ranger'],[1200,'grand smoking wizard']];
 function end(){state='over';state='card';cool=.7;const best=score>top;if(best){top=score;try{localStorage.setItem('wiz420best',top)}catch(e){}}const r=RANK.filter(x=>score>=x[0]).pop()[1];
  card(r,`<b>${score}</b> points, ${caught} saucer${caught===1?'':'s'}<br>${best&&score?'new best':'best: '+top}<small>${new Date().toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}).toLowerCase()}</small>`,'again');$('gshare').hidden=!score;tv.beep([392,523,659],.12)}
 function puff(){if(state==='card'){if(cool<=0)start();return}if(state!=='play'||cool>0)return;cool=.36;rings.push({x:mx(),y:my(),t:0,seed:Math.random()*9});tv.noise(.22,700,.22,.5)}
 function add(){const fast=30-time>8&&Math.random()<.3,isG=Math.random()<.13,dir=Math.random()<.5?1:-1,w=(fast?62:isG?74:88)*u();
  saucers.push({dir,w,h:w*.25,x:dir>0?-w:W+w,y0:wide?band():sky()*(.2+Math.random()*.62),v:lane()*((fast?.52:isG?.42:.27)+(30-Math.min(30,time))*.0045)*(.9+Math.random()*.25),a:Math.random()*6,pts:isG?30:fast?20:10,gold:isG,s:'fly',t:0})}
 function step(d){
  cool-=d;if(state==='play'){time-=d;spawn-=d;if(spawn<=0){add();spawn=.95-Math.min(.4,(30-Math.min(30,time))*.016)+Math.random()*.25}if(time<=0){end()}}else if(wide&&state==='card'&&!calm){spawn-=d;if(spawn<=0){add();spawn=1.5}}
  for(const r of rings){r.t+=d;const D=my()+40;r.y=my()-D*(1-Math.pow(1-Math.min(1,r.t/1.25),1.7));r.rx=(9+34*Math.min(1,r.t/.8))*u();
   if(!r.hit)for(const s of saucers)if(s.s==='fly'&&Math.abs(s.x-r.x)<r.rx*.75+s.w*.24&&Math.abs(s.y-r.y)<13*u()){r.hit=s;s.s='got';s.ring=r;chain++;caught++;const m=Math.min(chain,5),p=s.pts*m;if(state==='play'){score+=p;if(s.gold)time=Math.min(35,time+3)}words.push({x:s.x,y:s.y-14,t:0,s:'+'+p+(s.gold?'  +3s':''),g:s.gold});tv.beep(s.gold?[660,880,1175]:[330+chain*55,495+chain*55],.09);flash=s.gold?.35:.16;break}
   if(!r.hit&&r.t>1.25&&!r.gone){r.gone=1;if(state==='play')chain=0}}
  for(const s of saucers){s.t+=d;if(s.s==='fly'){s.x+=s.dir*s.v*d;s.y=s.y0+Math.sin(s.a+s.t*2.4)*7*u()}else{s.g=(s.g||0)+d;s.x+=s.dir*s.v*.25*d;s.y+=(-60+s.g*420)*d*u();s.rot=(s.rot||0)+s.dir*d*1.5;if(Math.random()<.5)smoke.push({x:s.x,y:s.y,t:0,r:10*u()})}}
  for(const w of words)w.t+=d;for(const m of smoke)m.t+=d;flash=Math.max(0,flash-d);
  rings=rings.filter(r=>r.hit?r.hit.g<1.6:r.t<1.7);saucers=saucers.filter(s=>s.x>-s.w*1.6&&s.x<W+s.w*1.6&&s.y<H+60);words=words.filter(w=>w.t<1);smoke=smoke.filter(m=>m.t<.9);hud()}
 function ring(x,y,rx,ry,al,seed,part,rot=0){c.save();c.translate(x,y);c.rotate(rot);const n=22;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,front=Math.sin(a)>0;if(part&&(part==='f')!==front)continue;const j=Math.sin(seed*3+i*2.7+performance.now()/260),z=(rx*.44+j*rx*.06)*(front?1.1:.9);c.globalAlpha=al*(front?1:.7);c.drawImage(puffP,Math.cos(a)*rx-z,Math.sin(a)*ry-z*.8+j,z*2,z*1.6)}c.restore()}
 function draw(){c.clearRect(0,0,W,H);
  for(const m of smoke){const z=m.r*(1+m.t*2);c.globalAlpha=.5*(1-m.t/.9);c.drawImage(puffP,m.x-z,m.y-z,z*2,z*2)}
  for(const s of saucers){const r=s.ring,im=s.gold?gold:ufo,k=r?Math.min(1,s.g/.12):0,rx=r?r.rx+(s.w*.56-r.rx)*k:0,al=r?Math.max(0,1-Math.max(0,s.g-.7)):0;
   if(r)ring(s.x,s.y+2,rx,rx*.3,al,r.seed,'b',s.rot);
   c.save();c.translate(s.x,s.y);c.rotate((s.rot||0)+Math.sin(s.a+s.t*2)*.05);c.globalAlpha=1;c.globalCompositeOperation='lighter';const q=c.createRadialGradient(0,0,0,0,0,s.w*.62);q.addColorStop(0,s.gold?'rgba(255,200,60,.38)':'rgba(120,170,255,.3)');q.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=q;c.fillRect(-s.w,-s.w,s.w*2,s.w*2);c.globalCompositeOperation='source-over';if(im.complete&&im.naturalWidth){if(s.dir<0)c.scale(-1,1);c.drawImage(im,-s.w/2,-s.h/2,s.w,s.h)}c.restore();
   if(r)ring(s.x,s.y+2,rx,rx*.3,al,r.seed,'f',s.rot)}
  for(const r of rings)if(!r.hit)ring(r.x,r.y,r.rx,r.rx*.36,Math.min(1,r.t*7)*Math.max(0,1-Math.max(0,r.t-1.2)/.5),r.seed);
  c.globalAlpha=1;c.textAlign='center';for(const w of words){c.globalAlpha=1-Math.max(0,w.t-.5)*2;c.font=`${Math.round(34*u())}px VT,monospace`;c.fillStyle='#000';const x=Math.max(50,Math.min(W-50,w.x));c.fillText(w.s,x+2,w.y-w.t*34+2);c.fillStyle=w.g?'#ffd83a':'#5bff7a';c.fillText(w.s,x,w.y-w.t*34)}
  if(flash>0&&!calm){c.globalAlpha=flash*.5;c.fillStyle='#fff';c.fillRect(0,0,W,H)}c.globalAlpha=1}
 function loop(t){raf=requestAnimationFrame(loop);let d=Math.min(.4,last?(t-last)/1000:0);last=t;if(document.hidden)return;while(d>0){const q=Math.min(.034,d);step(q);d-=q}draw()}
 cv.addEventListener('pointerdown',e=>{e.preventDefault();puff()});document.querySelectorAll('.puff').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('dn2');puff()});for(const k of['pointerup','pointercancel','pointerleave'])b.addEventListener(k,()=>b.classList.remove('dn2'));b.addEventListener('click',e=>{if(e.detail===0)puff()})});
 $('gshare').onclick=()=>tv.copyText(`i got ${score} on the secret channel at smokingwizard.xyz. find it.`,'score copied, paste it anywhere');
 addEventListener('resize',()=>state!=='off'&&size());
 return{enter,leave,puff,get on(){return state!=='off'}};
}
