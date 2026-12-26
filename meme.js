// The meme maker. Everything is drawn on this device; nothing is uploaded anywhere.
const memeMaker=({say,copyText,noise,calm,SONGS,L,go,sound})=>{
const LINES=BANK.map(b=>b[0]),CH=PICS,deck={};
// deals the whole deck before anything comes up twice
const deal=(k,n)=>{let d=deck[k];if(!d?.length){d=deck[k]=[...Array(n).keys()];for(let i=n;i--;){const j=Math.random()*(i+1)|0;[d[i],d[j]]=[d[j],d[i]]}}return d.pop()};
const fit=i=>LINES[CH[i].l[deal('l'+i,CH[i].l.length)]];
const IDEAS=['working the drive thru on the moon','stuck in an elevator with a polar bear','teaching a class of owls','getting a parking ticket on a flying carpet','doing laundry inside a volcano','waiting at the dmv with a knight','grilling on top of a skyscraper in the rain','losing at chess to a goat','on hold with the bank in a crystal cave','sleeping on a night train through the stars'];
const WIZ=[['hero','sitting'],['camp','up close'],['phones','headphones'],['gold3','the crew'],['car','driving'],['saucer','from behind']],SAU=['ufo-gold','saucer'];
const LOOK=[['reel','reel'],['tv','on tv'],['big','big text']],SIZE={tall:[1080,1920],square:[1080,1080],wide:[1920,1080]};
const pick=a=>a[Math.random()*a.length|0],cl=(v,a,b)=>Math.max(a,Math.min(b,v)),q=s=>document.querySelector('#mm '+s);
const FUN=['s69','s22','s68','s08','s12','s30','s41','s58','s61','s56','s63','s66','closet','roof'],first=Math.max(0,CH.findIndex(c=>c.k.endsWith('/'+pick(FUN))));let S={ci:first,look:'reel',size:'tall',cap:fit(first),px:.5,py:.3,ty:.76,st:[]},user=null,vid=null,pic=null,raf=0,cv,cx,busy=false,dl=null,logo,own=false,urls={};
// own files come in as blobs, so the finished picture can always be read back out
const url=u=>urls[u]||(urls[u]=fetch(u).then(r=>r.ok?r.blob():Promise.reject()).then(b=>URL.createObjectURL(b)).catch(()=>u));
const image=async u=>{const i=new Image();i.src=await url(u);await i.decode().catch(()=>{});return i};
const cut={};const cutout=k=>cut[k]||(cut[k]=image(k==='ufo-gold'?'i/ufo-gold.webp':'k/'+k+'.webp').then(i=>cut[k].img=i));

/* drawing */
const wrap=(c,t,w)=>{const out=[];for(const para of t.split('\n')){let l='';for(let word of para.split(/\s+/)){while(c.measureText(word).width>w&&word.length>1){let n=word.length;while(n>1&&c.measureText(word.slice(0,n)).width>w)n--;if(l){out.push(l);l=''}out.push(word.slice(0,n));word=word.slice(n)}const x=l?l+' '+word:word;if(l&&c.measureText(x).width>w){out.push(l);l=word}else l=x}out.push(l)}return out};
// biggest size that fits, then even line lengths
function lay(c,t,font,w,h,max,min,lead){let s=max,ls;for(;;s-=2){c.font=font(s);ls=wrap(c,t,w);if(ls.length*s*lead<=h||s<=min)break}
 let a=w*.35,b=w;while(b-a>4){const m=(a+b)/2;wrap(c,t,m).length<=ls.length&&!t.split(/\s+/).some(x=>c.measureText(x).width>m)?b=m:a=m}return{s,ls:wrap(c,t,b)}}
const src=()=>S.ci<0?user:(vid&&vid.readyState>1?vid:pic),dim=o=>o?[o.videoWidth||o.naturalWidth||o.width,o.videoHeight||o.naturalHeight||o.height]:[16,9];
function cover(c,o,x,y,w,h){c.fillStyle='#000';c.fillRect(x,y,w,h);if(!o)return;const[a,b]=dim(o);if(!a)return;const s=Math.max(w/a,h/b),sw=w/s,sh=h/s;c.drawImage(o,(a-sw)*S.px,(b-sh)*S.py,sw,sh,x,y,w,h)}
const TT=s=>`600 ${s}px "TikTok Sans",Arial,sans-serif`,SA=s=>`700 ${s}px Sai,"Arial Narrow",sans-serif`,VT=s=>`400 ${s}px VT,monospace`;
let box=null,tbox=null,clean=false,area=[1,1];
function draw(c,W,H){
 const u=Math.min(W,H)/1080,o=src(),t=S.cap.trim();c.textAlign='center';c.textBaseline='alphabetic';c.shadowBlur=0;c.fillStyle='#000';c.fillRect(0,0,W,H);tbox=null;
 const mark=(x,y,w,al=1)=>{if(!logo?.width)return;c.globalAlpha=al;c.drawImage(logo,x,y,w,w*logo.height/logo.width);c.globalAlpha=1};
 if(S.look==='reel'){
  // the way the reels sit: black, picture dead centre, the line right above it
  const[a,b]=dim(o),r=cl(S.ci<0?a/b:16/9,.8,16/9);let w=W,h=w/r;const mh=H*(W>H?.68:H>W?.62:.6);if(h>mh){h=mh;w=Math.min(W,h*r)}
  const x=(W-w)/2,y=(H-h)/2;cover(c,o,x,y,w,h);area=[w,h];box=[x,y,w,h];stick(c);
  if(t){const top=H>W?H*.13:H*.03,gap=(H>W?46:30)*u,L=lay(c,t,TT,W*.88,y-gap-top,60*u,26*u,1.2);c.font=TT(L.s);c.fillStyle='#fff';L.ls.forEach((l,i)=>c.fillText(l,W/2,y-gap-(L.ls.length-1-i)*L.s*1.2-L.s*.12))}
  const lw=130*u;mark(x+w-lw-22*u,y+h-lw*(logo?logo.height/logo.width:1)-18*u,lw,.8);
 }else if(S.look==='tv'){
  // a wide clip on a tall post keeps the whole scene: a tv in the middle, never a zoomed in slice
  const[a,b]=dim(o),f=H>W&&a/b>1.2,RH=f?W*.84:H,Y0=(H-RH)/2;cover(c,o,0,Y0,W,RH);area=[W,RH];
  const base=f?Y0+RH:H>W?H*.8:H,z=W>H?1.3:1,tk=54*u*z,fs=(W>H?100:78)*u,lb=150*u*z,L=t?lay(c,t,SA,W-lb-54*u,fs*2.2,fs,34*u,1.02):{s:fs,ls:['']},bh=Math.max(112*u,L.ls.length*L.s*1.02+34*u),y=base-tk-bh;box=[0,Y0,W,y-Y0];stick(c);
  const g=c.createLinearGradient(0,y,0,y+bh);g.addColorStop(0,'#f7e08a');g.addColorStop(1,'#c99a2c');c.fillStyle=g;c.fillRect(0,y,W,bh);c.fillStyle='#b3121b';c.fillRect(0,y,lb,bh);
  c.fillStyle='#fff';c.font=SA(56*u*z);c.fillText('live',lb/2,y+bh/2+17*u*z);c.fillStyle='#170c02';c.textAlign='left';c.font=SA(L.s);L.ls.forEach((l,i)=>c.fillText(l,lb+26*u,y+bh/2+(i-(L.ls.length-1)/2)*L.s*1.02+L.s*.31));
  c.fillStyle='#050914';c.fillRect(0,base-tk,W,tk);c.font=SA(34*u*z);c.fillStyle='#f0b543';c.fillText('$WIZARD',26*u,base-16*u*z);c.fillStyle='#fff';c.fillText('smokingwizard.xyz',26*u+c.measureText('$WIZARD ').width+8*u,base-16*u*z);
  const n=S.ci<0?'00':String(CH[S.ci].n).padStart(2,'0'),ty=f?Y0+104*u:(H>W?190:104)*u;c.font=VT(112*u);c.fillStyle='#000';c.fillText('CH '+n,39*u,ty+5*u);c.fillStyle='#5bff7a';c.fillText('CH '+n,34*u,ty);
  const lw=(W>H?250:210)*u;mark(W-lw-30*u,ty-84*u,lw);
 }else{
  cover(c,o,0,0,W,H);area=[W,H];box=[0,0,W,H];stick(c);
  if(t){const L=lay(c,t,TT,W*.86,H*.5,(W>H?88:78)*u,34*u,1.18),h=L.ls.length*L.s*1.18,y=cl(H*S.ty-h/2,H*.03,H*.97-h);c.font=TT(L.s);c.lineJoin='round';tbox=[W*.05,y,W*.9,h];
   L.ls.forEach((l,i)=>{const yy=y+(i+.8)*L.s*1.18;c.shadowColor='#000';c.shadowBlur=26*u;c.strokeStyle='#000';c.lineWidth=L.s*.13;c.strokeText(l,W/2,yy);c.shadowBlur=0;c.fillStyle='#fff';c.fillText(l,W/2,yy)})}
  const lw=150*u;mark(W-lw-26*u,S.ty>.5?(H>W?110:26)*u:(H>W?H*.8:H-26*u)-lw*(logo?logo.height/logo.width:1),lw,.9);
 }
}
// wizards you drop in: x and y are the middle, as a share of the picture area
const rect=s=>{const i=cut[s.k]?.img;if(!i||!box)return null;const w=box[2]*s.s*(box[2]>box[3]*1.3?.62:1),h=w*i.height/i.width;return[box[0]+box[2]*s.x-w/2,box[1]+box[3]*s.y-h/2,w,h]};
function stick(c){c.save();c.beginPath();c.rect(...box);c.clip();for(const s of S.st){if(s.foot){const r=rect(s);if(r)s.y=1-r[3]/2/box[3]+.004}const r=rect(s);if(!r)continue;c.save();c.shadowColor='#0009';c.shadowBlur=box[2]*.02;c.shadowOffsetY=box[2]*.006;c.drawImage(cut[s.k].img,...r);c.restore();if(s===hot&&!clean){c.strokeStyle='#ffd83a';c.lineWidth=box[2]*.004;c.setLineDash([14,10]);c.strokeRect(...r);c.setLineDash([])}}c.restore()}
let hot=null;
function loop(){cancelAnimationFrame(raf);const f=()=>{if(!cv?.isConnected)return;if(!busy)draw(cx,cv.width,cv.height);if(!calm&&S.ci>=0||busy)raf=requestAnimationFrame(f)};f()}
const paint=()=>{if(!busy&&cv)draw(cx,cv.width,cv.height)};

/* state to screen */
function sync(){const[w,h]=SIZE[S.size],k=.6,f=q('#mfit');if(f.dataset.i!==String(S.ci)){f.dataset.i=S.ci;f.hidden=S.ci<0;f.innerHTML=S.ci<0?'':CH[S.ci].l.map(chip).join('');f.scrollLeft=0}if(cv.width!==w*k){cv.width=w*k;cv.height=h*k}else if(cv.height!==h*k)cv.height=h*k;q('.ms').dataset.z=S.size;
 document.querySelectorAll('#mm [data-m]').forEach(b=>{const[t,v]=b.dataset.m.split(':');b.setAttribute('aria-pressed',t==='look'?S.look===v:t==='size'?S.size===v:t==='pic'?S.ci===+v:t==='own'?S.ci<0:t==='line'?S.cap===LINES[+v]:t==='wiz'?S.st.some(s=>s.k===v):t==='song'?own:false)});
 const n=S.st.length;q('#msz').hidden=!n;if(n){const s=hot||S.st[n-1];q('#mr').value=s.s*100}q('#mvid').hidden=!canRec()||S.ci<0||!CH[S.ci].m;q('#msong').hidden=q('#mvid').hidden;q('#mhint').textContent=n?'drag the wizard to move him.':S.look==='big'?'drag the words up or down.':'drag the picture to line it up.';loop()}
async function setPic(i){S.ci=i;S.px=CH[i].x/100;S.py=.3;const k=CH[i].k,id=setPic.id=(setPic.id||0)+1;pic=await image(k+'.jpg');if(id!==setPic.id)return;if(vid){vid.pause();vid=null}paint();
 if(calm||!CH[i].m)return;const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('playsinline','');v.src=await url(k+'.mp4');if(id!==setPic.id)return;v.play().catch(()=>{});v.onplaying=()=>{if(id===setPic.id)vid=v}}
function add(k){const i=S.st.findIndex(s=>s.k===k);if(i>=0){S.st.splice(i,1);hot=null;return sync()}
 const foot=['gold3','phones','camp'].includes(k);hot={k,x:k==='ufo-gold'?.4:.5,y:k==='ufo-gold'?.2:.66,s:{'ufo-gold':.34,gold3:.96,hero:.62,car:.74,saucer:.42,phones:.66,camp:.5}[k],foot};S.st.push(hot);cutout(k).then(paint);sync()}
const typed=v=>{S.cap=v;const m=q('#mc');if(m.value!==v)m.value=v};
function lucky(){let i=deal('p',CH.length);if(i===S.ci)i=deal('p',CH.length);S.st=[];hot=null;S.look=pick(['reel','reel','tv','big']);S.size={reel:'tall',tv:'wide',big:'square'}[S.look];S.ty=.76;setPic(i);typed(fit(i));noise(.12,2600,.14);sync()}

/* saving */
const types=['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4;codecs=avc1.4d0028,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'],mime=()=>types.find(t=>window.MediaRecorder?.isTypeSupported?.(t));
const canRec=()=>!!(HTMLCanvasElement.prototype.captureStream&&mime());
function show(b,note){const u=URL.createObjectURL(b),v=/^video/.test(b.type),d=q('#mout');d.innerHTML=`<p class="ye">${note}</p>${v?`<video src="${u}" controls loop playsinline autoplay muted></video>`:`<img src="${u}" alt="your meme">`}`;d.hidden=false;d.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})}
async function give(b,name){q('#mpost').hidden=false;const f=new File([b],name,{type:b.type});
 if(dl){try{await dl.save({filename:name,data:b});say('saved')}catch(e){show(b,'hold it, or right click, to save it.')}return}
 if(window.claude?.use)return show(b,'hold it, or right click, to save it.');
 if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch(e){if(e.name!=='AbortError')show(b,'hold it to save it.')}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;a.click();say('saved')}
const still=()=>new Promise((ok,no)=>{const c=document.createElement('canvas');[c.width,c.height]=SIZE[S.size];clean=true;try{draw(c.getContext('2d'),c.width,c.height)}finally{clean=false;paint()}c.toBlob(b=>b?ok(b):no(),'image/png')});
const name=x=>'wizard-'+(S.cap.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').split('-').filter(Boolean).slice(0,4).join('-')||'meme')+'.'+x;
async function savePic(){try{await document.fonts.ready;await give(await still(),name('png'))}catch(e){say('could not make it here')}}
async function saveVid(){if(busy)return;const b=q('#mvid'),T=7,[W,H]=SIZE[S.size].map(v=>v*2/3),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');busy=true;clean=true;b.disabled=true;let a,node;
 try{const st=c.captureStream(30);
  if(own){try{a=sound.ctx();const buf=await a.decodeAudioData(await(await fetch(await url(SONGS[CH[S.ci].s]))).arrayBuffer()),d=a.createMediaStreamDestination(),v=a.createGain();node=a.createBufferSource();node.buffer=buf;node.connect(v).connect(d);const t=a.currentTime;v.gain.setValueAtTime(.9,t);v.gain.setValueAtTime(.9,t+T-.5);v.gain.linearRampToValueAtTime(.001,t+T+.1);node.start(t,sound.at(CH[S.ci].s)%60);d.stream.getAudioTracks().forEach(x=>st.addTrack(x))}catch(e){}}
  if(vid)vid.currentTime=0;const m=mime(),r=new MediaRecorder(st,{mimeType:m,videoBitsPerSecond:9e6,audioBitsPerSecond:192e3}),bits=[];r.ondataavailable=e=>e.data.size&&bits.push(e.data);const end=new Promise((ok,no)=>{r.onstop=ok;r.onerror=no});
  draw(g,W,H);r.start(500);const t0=performance.now();await new Promise(ok=>{const f=()=>{const t=(performance.now()-t0)/1000;draw(g,W,H);cx.drawImage(c,0,0,cv.width,cv.height);b.textContent=`recording ${Math.min(T,t|0)}/${T}`;if(t>=T||!cv.isConnected)ok();else requestAnimationFrame(f)};f()});r.stop();await end;
  if(cv.isConnected){const ty=m.split(';')[0];await give(new Blob(bits,{type:ty}),name(/mp4/.test(ty)?'mp4':'webm'))}
 }catch(e){say('could not record it here')}finally{try{node?.stop()}catch(e){}busy=false;clean=false;if(b.isConnected){b.disabled=false;b.textContent='save it moving';loop()}}}

/* midjourney: visitors run it on their own account */
const prompt=i=>`screen grab from a late 90s fantasy film, an old wizard with a long white beard, smoking, ${i.trim().replace(/[.\s]+$/,'')||IDEAS[0]}, calm face, gold and velvet robes, analog glow, surreal but grounded, cinematic wide shot --ar 16:9 --chaos 40 --stylize 600`;

const ORD=[...Array(CH.length).keys()].sort((a,b)=>(a*37%CH.length)-(b*37%CH.length));
const chip=i=>`<button data-m="line:${i}">${LINES[i]}${BANK[i][1]?`<i>${BANK[i][1]} views</i>`:''}</button>`;
const html=()=>`<div id="mm"><div class="ms" data-z="${S.size}"><canvas id="mcv" aria-label="your meme"></canvas><div class="ma"><button class="btn" data-m="lucky:">surprise me</button><button class="btn b3" data-m="save:">save the picture</button><button class="btn b2" id="mvid" data-m="vid:">save it moving</button><button class="mt" id="msong" data-m="song:">with the song</button><p class="dim" id="mhint"></p></div></div>
<div class="mk"><p class="ye">pick from ${CH.length} wizards, or use your own photo</p><div class="mr mp"><button data-m="own:" class="mu"><b>+</b><span>your photo</span></button>${ORD.map(i=>[CH[i],i]).map(([c,i])=>`<button data-m="pic:${i}" aria-label="wizard ${i+1}${c.m?', moves':''}"${c.m?' class="mv"':''}><img src="${c.k}.jpg" alt="" loading="lazy" style="object-position:${c.x}% 30%"></button>`).join('')}</div>
<p class="ye">say something</p><textarea id="mc" rows="2" maxlength="180" aria-label="your caption" placeholder="type your own"></textarea><div class="mr ml" id="mfit"></div><p class="ye">or steal one that already went viral</p><div class="mr ml" id="mbank">${LINES.map((_,i)=>chip(i)).join('')}</div>
<div class="mo"><div><p class="ye">look</p><div class="mg">${LOOK.map(([k,t])=>`<button class="mt" data-m="look:${k}">${t}</button>`).join('')}</div></div><div><p class="ye">size</p><div class="mg">${Object.keys(SIZE).map(k=>`<button class="mt" data-m="size:${k}">${k}</button>`).join('')}</div></div></div>
<p class="ye">put a wizard in it</p><div class="mr mw">${WIZ.concat([SAU]).map(([k,t])=>`<button data-m="wiz:${k}" aria-label="${t}"><img src="${k==='ufo-gold'?'i/ufo-gold.webp':'k/'+k+'.webp'}" alt="" loading="lazy"></button>`).join('')}</div><label id="msz" hidden><span>his size</span><input id="mr" type="range" min="12" max="150"></label>
<div id="mout" hidden></div><div id="mpost" hidden><p class="gr">now go post it.</p><div class="row">${go(L.comm,'x community','b2')}${go('https://t.me/thesmokingwizards','telegram','b2')}</div></div>
<div class="md"><p class="ye">want a wizard nobody has?</p><p>say what he's doing. you get a midjourney prompt to run on your own account, then bring the picture back up top.</p><textarea id="mi" rows="2" maxlength="140" aria-label="what is the wizard doing" placeholder="${IDEAS[0]}"></textarea><p id="mp" class="dim"></p><div class="row"><button class="btn b3" data-m="copy:">copy the prompt</button><button class="btn b2" data-m="idea:">give me an idea</button></div><a class="cy" href="https://www.midjourney.com/imagine" target="_blank" rel="noopener"><u>open midjourney</u></a></div>
<p class="dim">your photo never leaves your device.</p><a class="cy" href="${L.memes}" target="_blank" rel="noopener"><u>or grab finished ones at meme depot</u></a></div>
<input type="file" id="mf" accept="image/*" hidden></div>`;

function mount(){cv=q('#mcv');cx=cv.getContext('2d');typed(S.cap);if(!logo)image('i/logo.webp').then(i=>{logo=i;paint()});setPicOnce();q('#mp').textContent=prompt('');
 if(window.claude?.use&&!dl)window.claude.use('downloads').then(d=>dl=d).catch(()=>{});
 Promise.all([document.fonts.load(TT(40)),document.fonts.load(SA(40)),document.fonts.load(VT(40))]).then(paint).catch(()=>{});
 q('#mc').oninput=e=>{S.cap=e.target.value;sync()};q('#mi').oninput=e=>q('#mp').textContent=prompt(e.target.value);
 q('#mr').oninput=e=>{const s=hot||S.st[S.st.length-1];if(s){s.s=e.target.value/100;paint()}};
 q('#mf').onchange=e=>{take(e.target.files[0]);e.target.value=''};
 const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};let d=null;
 cv.onpointerdown=e=>{if(busy)return;const[x,y]=pt(e);cv.setPointerCapture(e.pointerId);const s=[...S.st].reverse().find(s=>{const r=rect(s);return r&&x>r[0]&&x<r[0]+r[2]&&y>r[1]&&y<r[1]+r[3]});hot=s||null;d={x,y,s,t:!s&&tbox&&y>tbox[1]-20&&y<tbox[1]+tbox[3]+20};if(s){const r=rect(s);d.dx=x-r[0]-r[2]/2;d.dy=y-r[1]-r[3]/2;q('#mr').value=s.s*100}paint()};
 cv.onpointermove=e=>{if(!d)return;const[x,y]=pt(e);if(d.s){d.s.foot=false;d.s.x=cl((x-d.dx-box[0])/box[2],-.1,1.1);d.s.y=cl((y-d.dy-box[1])/box[3],-.1,1.25)}else if(d.t){S.ty=cl(S.ty+(y-d.y)/cv.height,.05,.95)}else{const[a,b]=dim(src()),[bw,bh]=area,k=Math.max(bw/a,bh/b),ox=a*k-bw,oy=b*k-bh;if(ox>1)S.px=cl(S.px-(x-d.x)/ox,0,1);if(oy>1)S.py=cl(S.py-(y-d.y)/oy,0,1)}d.x=x;d.y=y;paint()};
 cv.onpointerup=cv.onpointercancel=()=>{d=null};
 q('.mk').addEventListener('dragover',e=>e.preventDefault());document.getElementById('mm').ondragover=e=>e.preventDefault();document.getElementById('mm').ondrop=e=>{e.preventDefault();take(e.dataTransfer.files[0])};sync()}
const setPicOnce=()=>{if(!pic&&S.ci>=0)setPic(S.ci)};
async function take(f){if(!f)return;if(!/^image\//.test(f.type))return say('that needs to be a picture');try{const b=await createImageBitmap(f,{imageOrientation:'from-image'}),k=Math.min(1,2000/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);user=c;setPic.id++;vid?.pause();vid=null;S.ci=-1;S.px=S.py=.5;S.ty=.2;if(!S.st.length)add('hero');sync()}catch(e){say('could not open that picture')}}
function act(m){const i=m.indexOf(':'),t=m.slice(0,i),v=m.slice(i+1);if(busy&&t!=='copy')return;
 if(t==='lucky')return lucky();if(t==='save')return savePic();if(t==='vid')return saveVid();if(t==='own')return user&&S.ci>=0?(setPic.id++,vid?.pause(),vid=null,S.ci=-1,S.px=S.py=.5,sync()):q('#mf').click();
 if(t==='pic'){const was=LINES.includes(S.cap)||!S.cap;setPic(+v);if(was)typed(fit(+v));noise(.05,2200,.12)}if(t==='line'){typed(LINES[v]);if(q('#mc').getBoundingClientRect().top<0)q('#mc').scrollIntoView({block:'nearest'})};if(t==='look')S.look=v;if(t==='size')S.size=v;if(t==='song')own=!own;if(t==='wiz')return add(v);
 if(t==='copy')return copyText(prompt(q('#mi').value),'prompt copied','hold the text to copy it');if(t==='idea'){q('#mi').value=pick(IDEAS);q('#mp').textContent=prompt(q('#mi').value);return}sync()}
own=true;
return{html,mount,act,stop(){cancelAnimationFrame(raf);vid?.pause()},resume(){vid?.play().catch(()=>{})},state:()=>S}};
