{
const $=i=>document.getElementById(i), app=$('app'), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'), pad=n=>String(n).padStart(2,'0');
let cur=CH.findIndex(c=>c[0]===21), on=false, muted=false, N={...SNAP}, live=false, page=null, A=$('va'), B=$('vb'), tuneId=0;

/* sound: songs are his, the static and clicks are made here */
let ac; const songs={};
const noise=(d,f,g,q=.7)=>{if(!ac||muted)return;const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);
 const s=ac.createBufferSource(),k=ac.createBiquadFilter(),v=ac.createGain();s.buffer=b;k.type='bandpass';k.frequency.value=f;k.Q.value=q;v.gain.value=g;s.connect(k).connect(v).connect(ac.destination);s.start()};
const beep=(f,d)=>{if(!ac||muted)return;f.forEach((h,i)=>{const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+i*d;o.type='triangle';o.frequency.value=h;v.gain.setValueAtTime(.16,t);v.gain.exponentialRampToValueAtTime(.001,t+d*1.8);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d*2)})};
const beam=()=>{if(!ac||muted)return;const o=ac.createOscillator(),l=ac.createOscillator(),m=ac.createGain(),v=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(1300,t+1);l.frequency.value=9;m.gain.value=26;l.connect(m).connect(o.frequency);v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(.2,t+.2);v.gain.exponentialRampToValueAtTime(.001,t+1.15);o.connect(v).connect(ac.destination);o.start();l.start();o.stop(t+1.2);l.stop(t+1.2)};
const thump=()=>{if(!ac||muted)return;const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime;o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(38,t+.35);v.gain.setValueAtTime(.7,t);v.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(v).connect(ac.destination);o.start();o.stop(t+.55)};
function song(){const k=G?.on?'witch':CH[cur][4];for(const n in songs)if(n!==k||muted||!on)songs[n].pause();if(!on||muted||document.hidden)return;
 const s=songs[k]||(songs[k]=Object.assign(new Audio(SONGS[k]),{loop:true}));s.volume=.5;s.play().catch(()=>{})}
function mute(v){muted=v;document.querySelectorAll('.mute').forEach(b=>{b.textContent=v?'sound off':(b.classList.contains('k')?'mute':'sound on');b.setAttribute('aria-pressed',v)});song()}
document.addEventListener('visibilitychange',song);

/* static between channels */
const cx=$('st').getContext('2d'), im=cx.createImageData(150,100); let raf=0;
function grain(t){if(!grain.t||t-grain.t>38){grain.t=t;const d=im.data,r=Math.random()*100|0;for(let i=0;i<15000;i++){const y=i/150|0,v=Math.abs(y-r)<7?215:Math.random()*190;d[i*4]=v;d[i*4+1]=v;d[i*4+2]=v+18;d[i*4+3]=255}cx.putImageData(im,0,0)}raf=requestAnimationFrame(grain)}
const snow=v=>{cancelAnimationFrame(raf);$('st').style.visibility=v&&!calm?'visible':'hidden';if(v&&!calm)raf=requestAnimationFrame(grain)};

const at=i=>(i+CH.length)%CH.length, load=(v,c)=>{const u='v/'+c[1]+'.mp4';if(v.dataset.u!==u){v.dataset.u=u;v.poster='v/'+c[1]+'.jpg';v.preload='auto';v.src=u;v.load()}v.style.objectPosition=c[3]+'% 30%'};
const ready=v=>v.readyState>2?Promise.resolve():new Promise(r=>v.addEventListener('canplay',r,{once:true})), wait=t=>new Promise(r=>setTimeout(r,t));
async function tune(i,dir=1){
 G?.leave();const id=++tuneId;cur=at(i);const c=CH[cur],[p,s]=[B,A];
 $('osd').innerHTML=`CH ${pad(c[0])}<small></small>`;document.querySelectorAll('.now').forEach(e=>e.textContent=pad(c[0]));
 $('hl').textContent=c[2];$('hl').classList.remove('in');void $('hl').offsetWidth;$('hl').classList.add('in');fit();strip();song();
 snow(true);noise(.3,2600,.16);load(p,c);$('scr').style.backgroundImage=`url(v/${c[1]}.jpg)`;$('scr').style.backgroundPosition=c[3]+'% 30%';
 await Promise.all([wait(260),Promise.race([ready(p),wait(1600)])]);if(id!==tuneId)return;
 if(!calm){p.currentTime=0;p.play().catch(()=>{})}
 p.classList.add('on');s.classList.remove('on');s.pause();A=p;B=s;snow(false);load(B,CH[at(cur+dir)]);
}
function nosignal(n){G.leave();tuneId++;snow(true);noise(.8,2200,.16);$('osd').innerHTML=`CH ${pad(n)}<small>no wizard here</small>`;$('hl').textContent='no signal on this one, keep flipping';fit();const id=tuneId;setTimeout(()=>{if(id===tuneId)tune(cur)},1700)}
function fit(){const h=$('hl');h.style.fontSize='';const w=$('hd').clientWidth-h.offsetLeft-12-(getComputedStyle($('strip')).display==='flex'?$('strip').offsetWidth+44:0);if(h.scrollWidth>w)h.style.fontSize=parseFloat(getComputedStyle(h).fontSize)*w/h.scrollWidth+'px'}
function strip(){$('strip').innerHTML=[0,1,2,3].map(k=>{const i=at(cur+k),c=CH[i];return `<button data-i="${i}" class="${k?'':'on'}" aria-label="Channel ${c[0]}: ${c[2]}"><i>${pad(c[0])}</i><img src="v/${c[1]}.jpg" alt="" style="object-position:${c[3]}% 30%"></button>`}).join('')}

/* numbers */
const usd=n=>n>=1e6?'$'+(n/1e6).toFixed(2)+'M':n>=1e3?'$'+(n/1e3).toFixed(1).replace('.0','')+'K':'$'+n.toFixed(0), px=n=>'$'+(n<.01?n.toFixed(7).replace(/0+$/,''):n.toFixed(4)), pc=n=>(n>0?'+':'')+n.toFixed(1)+'%', cl=n=>n<0?'dn':'up';
const stamp=()=>live?'live from dexscreener':'dexscreener, '+SNAP.at;
function tick(){const t=`<span><em>$WIZARD</em>${px(N.price)} <b class="${cl(N.ch)}">${pc(N.ch)}</b></span><span><em>market cap</em>${usd(N.cap)}</span><span><em>liquidity</em>${usd(N.liq)}</span><span><em>24h volume</em>${usd(N.vol)}</span><span><em>numbers</em>${stamp()}</span><span><em>the only contract</em>${CA}</span><span><em>not financial advice</em></span>`;$('tk').innerHTML=`<div>${t}<span class="dup" aria-hidden="true">${t}</span></div>`}
async function pull(){try{const r=await fetch('https://api.dexscreener.com/latest/dex/tokens/'+CA),j=await r.json(),p=(j.pairs||[]).filter(x=>x.baseToken?.address===CA).sort((a,b)=>(b.liquidity?.usd||0)-(a.liquidity?.usd||0))[0];
 const n={price:+p.priceUsd,ch:+(p.priceChange?.h24??0),cap:+(p.marketCap??p.fdv),liq:+p.liquidity.usd,vol:+p.volume.h24};if(Object.values(n).every(Number.isFinite)){const was=live;N=n;live=true;tick();if(page==='chart'){if(was)$('nums').innerHTML=nums();else open('chart',true)}}}catch(e){}}
const nums=()=>[['price',px(N.price)],['24h',`<span class="${cl(N.ch)}">${pc(N.ch)}</span>`],['market cap',usd(N.cap)],['liquidity',usd(N.liq)],['24h volume',usd(N.vol)]].map(([a,b])=>`<div><span class="dim">${a}</span><strong>${b}</strong></div>`).join('');

/* is it real? */
function check(raw){
 const s=raw.trim();if(!s)return['#ffd83a','paste something first.','a contract, or a link someone sent you.'];
 const url=s.match(/^(?:https?:\/\/)?(?:www\.)?([a-z0-9-]+(?:\.[a-z0-9-]+)+)(?=[\/?#:]|$)(\/[^?#\s]*)?/i), adr=s.match(/[1-9A-HJ-NP-Za-km-z]{32,44}/g)||[], bad=adr.filter(a=>![CA,SOL,POOL].includes(a));
 if(url){
  const host=url[1].toLowerCase(), path=(url[2]||'').replace(/\/$/,'').toLowerCase();
  const own=OFFICIAL.concat([['',L.memes],['','https://smokingwizard.xyz']]).some(([,u])=>{const o=new URL(u),op=o.pathname.replace(/\/$/,'').toLowerCase();return o.host.replace(/^www\./,'')===host&&(op===''?true:path===op)});
  if(own&&!/@[^/]*\./.test(s.split(/[?#]/)[0].replace(/^https?:\/\//i,'').split('/')[0]))return['#5bff7a',"that's really us.",'you can open it.'];
  const mk=['jup.ag','raydium.io','pump.fun','dexscreener.com','solscan.io'].includes(host);
  if(bad.length)return['#ff5a62',"not us. don't swap, don't sign.",'that link has a different contract in it.'];
  if(mk&&(adr.includes(CA)||adr.includes(POOL)))return['#5bff7a','right coin, right place.','it points at the real contract.'];
  return['#ffd83a',"we don't know that one.",'stick to the links on this page. never connect a wallet to a page someone sent you.'];
 }
 if(/:\/\/|\S@\S/.test(s))return['#ffd83a',"we don't know that one.",'stick to the links on this page. never connect a wallet to a page someone sent you.'];
 if(s===CA)return['#5bff7a',"that's the one.",'every letter matches.'];
 if(s===POOL)return['#ffd83a',"that's our trading pool.",'to swap, use the contract below.'];
 const h=s.toLowerCase().replace(/^@/,'');if(['swizardcore','swcomz','mimofrl'].includes(h))return['#5bff7a',"that's really us.",'on x, spelled exactly like that.'];
 if(bad.length||/^0x/i.test(s))return['#ff5a62',"not us. don't swap, don't sign.",'the real one is right below.'];
 return['#ffd83a',"that's not a full contract.",'paste the whole thing, all '+CA.length+' letters.'];
}
window.wizcheck=check;

/* wiztext pages */
const ca=`<button class="ca copy">${CA}<u>tap to copy the contract</u></button>`, go=(u,t,c='')=>`<a class="btn ${c}" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
const PG={
 buy:[100,'buy $wizard','#ffd83a',()=>`<div class="cols"><div><ol class="steps"><li>get a wallet. <a class="cy" href="${L.phantom}" target="_blank" rel="noopener"><u>phantom</u></a> works. write your seed phrase on paper and never share it.</li><li>put some sol in it.</li><li>swap sol for $wizard. check that the contract matches this one.</li></ol>${ca}</div><div>${go(L.jup,'swap on jupiter')}<div class="row">${go(L.ray,'raydium','b2')}${go(L.pump,'pump.fun','b2')}</div><p class="dim">$WIZARD is a meme coin. it can go to zero. nothing here is a promise of value, and none of it is financial advice.</p></div></div>`],
 chart:[200,'the chart','#5fe9ff',()=>`<div class="cols"><div><div class="num" id="nums">${nums()}</div><p class="${live?'gr':'dim'}">${stamp()}</p>${go(L.dex,'open on dexscreener')}${go(L.scan,'see it on solscan','b2')}</div><div>${live?`<iframe title="$WIZARD chart" src="${L.dex}?embed=1&theme=dark&trades=0&info=0"></iframe>`:`<img class="cht" src="i/chart.png" alt="$WIZARD chart on Dexscreener, ${SNAP.at}"><p class="dim">a picture of the chart from ${SNAP.at}. on the real site this one moves.</p>`}</div></div>`],
 real:[300,'is it real?','#5bff7a',()=>`<div class="cols"><div><p>someone sent you a $wizard contract or link? paste it here.</p><form id="cf"><input id="ci" aria-label="Contract or link" placeholder="contract or link" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn">check it</button></form><div id="cr" role="status" hidden></div><p class="ye">the only real contract:</p>${ca}</div><div><p class="ye">the only real links:</p><div class="lk">${OFFICIAL.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('')}</div></div></div>`],
 memes:[400,'make a meme','#ff8df2',()=>MM.html()],
 tees:[500,'tees','#ffb35c',()=>`<p>every tee sold buys and burns $5 of $wizard. from $39.99.</p><div class="pics tees">${TEES.map(([f,n,h])=>`<a href="${P+h}" target="_blank" rel="noopener"><img src="i/a-${f}.webp" alt="${esc(n)} tee"><span>${n}</span></a>`).join('')}</div>${go(L.shop,'open the shop')}`],
 story:[600,'the story','#ff8a7d',()=>`<div class="cols"><div class="tl"><div><b>2022</b><span>mimofr starts dropping wizardcore: his own music with a wizard who smokes and does not stress. it goes on to billions of views on tiktok, instagram and youtube.</span></div><div><b>mar 2026</b><span>the community launches $wizard on pump.fun, on solana, and brings mimofr on board.</span></div><div><b>oct 2026</b><span>the first smoking wizard tees go up in his shop.</span></div><div><b>now</b><span>the community runs it. the wizard keeps smoking.</span></div></div><div>${go('https://mimofr.com','hear the music at mimofr.com')}${go(L.comm,'join the x community','b2')}${go('https://t.me/thesmokingwizards','join the telegram','b2')}</div></div>`],
 guide:[700,'tv guide','#c9b8ff',()=>`<div class="pics">${CH.map((c,i)=>`<button data-i="${i}" class="${i===cur?'on':''}"><img src="v/${c[1]}.jpg" alt="" loading="lazy"><i>${pad(c[0])}</i><span>${c[2]}</span></button>`).join('')}${found()?`<button data-s><img src="v/camp.jpg" alt=""><i>420</i><span>smoke break, do not disturb</span></button>`:`<button data-s class="q"><b></b><i>??</i><span>no listing. look up.</span></button>`}</div>`]};
const MM=memeMaker({say:t=>say(t),copyText:(...a)=>copyText(...a),noise,calm,CH,SONGS,L,go,sound:{ctx:()=>ac||(ac=new(window.AudioContext||window.webkitAudioContext)()),at:k=>songs[k]?.currentTime||0}});
/* channel 420: beam up from a saucer, or type the number */
let G=null;const UFO={gold3:[95,20,620,190],saucer:[330,40,1180,250]};
const spot=e=>{const b=UFO[CH[cur][1]];if(!b||page||G.on)return false;const r=$('scr').getBoundingClientRect(),s=Math.max(r.width/1280,r.height/720),x=(e.clientX-r.left-(r.width-1280*s)*CH[cur][3]/100)/s,y=(e.clientY-r.top-(r.height-720*s)*.3)/s;return x>b[0]&&x<b[2]&&y>b[1]&&y<b[3]};
async function secret(fly){const id=++tuneId;if(fly){beam();$('scr').classList.add('beam');await wait(calm?200:950);$('scr').classList.remove('beam');if(id!==tuneId)return}
 A.pause();snow(true);noise(.3,2600,.16);$('osd').innerHTML='CH 420<small></small>';$('hl').textContent='smoke break, do not disturb';fit();await wait(300);if(id!==tuneId)return;snow(false);G.enter();fit();song()}
const found=()=>{try{return localStorage.getItem('wiz420')}catch(e){return null}};
let back;const tag=k=>{try{history.replaceState(null,'','#'+k)}catch(e){}};
function open(k,keep){const p=PG[k];if(!p)return close();if(G?.on){G.leave();tune(cur)}if(!page)back=document.activeElement;page=k;const y=keep?$('pb').scrollTop:0;
 $('pan').style.setProperty('--c',p[2]);$('pn').textContent='P'+p[0];$('pt').textContent=p[1];$('pb').innerHTML=p[3]();$('pan').hidden=false;$('pb').scrollTop=y;app.classList.add('pan');if(k==='memes'){MM.mount();MM.resume();A.pause()}else MM.stop();
 if(!keep){noise(.05,1800,.2);$('pt').focus({preventScroll:true})}
 document.querySelectorAll('#sub button').forEach(b=>b.classList.toggle('on',b.dataset.p===k));if(location.hash!=='#'+k)tag(k)}
function close(){if(!page)return;if(page==='memes'){MM.stop();if(!calm)A.play().catch(()=>{})}page=null;$('pan').hidden=true;app.classList.remove('pan');document.querySelectorAll('#sub button').forEach(b=>b.classList.remove('on'));tag('tv');fit();back?.focus?.({preventScroll:true})}
const say=t=>{$('toast').textContent=t;$('toast').style.top=G?.on?$('hl').getBoundingClientRect().top-2+'px':'';$('toast').hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>$('toast').hidden=true,1800)};
const copyText=(t,ok,bad='could not copy it here')=>{const no=()=>say(bad);try{navigator.clipboard.writeText(t).then(()=>say(ok),no)}catch(e){no()}};
const copy=()=>copyText(CA,'contract copied','hold the contract to copy it');

const MENU=[['buy','buy $wizard'],['chart','chart'],['real','is it real?'],['memes','make a meme'],['tees','tees'],['story','the story'],['guide','guide']];
$('sub').innerHTML=MENU.map(([k,t])=>`<button data-p="${k}">${t}</button>`).join('');
$('keys').innerHTML=`<button class="k big" data-p="buy">buy $wizard</button>`+MENU.slice(1,6).map(([k,t])=>`<button class="k" data-p="${k}">${k==='story'?'story':k==='memes'?'memes':t}</button>`).join('')+`<button class="k mute"></button><button class="k" data-d="-1" aria-label="Channel down">CH -</button><button class="k n now" data-p="guide" aria-label="TV guide"></button><button class="k" data-d="1" aria-label="Channel up">CH +</button>`;
$('pf').innerHTML=[['','tv','#ff5a62'],['buy','buy','#5bff7a'],['real','real?','#ffd83a'],['tees','tees','#5fe9ff']].map(([k,t,c])=>`<button style="background:${c}" ${k?`data-p="${k}"`:'data-x'}>${t}</button>`).join('');
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.id==='pow')return;const d=b.dataset;if(d.m)return MM.act(d.m);
 if('s' in d){if(found()){close();secret()}else say('no signal. look up.')}else if(d.d){noise(.03,900,.3);tune(cur+ +d.d,+d.d)}else if(d.i){close();tune(+d.i)}else if(d.p){page===d.p?close():open(d.p)}else if('x' in d||b.id==='x')G.on?tune(cur):close();else if(b.classList.contains('mute'))mute(!muted);else if(b.id==='lcd'||b.classList.contains('copy'))copy()});
document.addEventListener('submit',e=>{if(e.target.id!=='cf')return;e.preventDefault();const[c,a,b]=check($('ci').value),r=$('cr');r.style.setProperty('--rc',c);r.innerHTML=`${esc(a)}<small>${esc(b)}</small>`;r.hidden=false;noise(.12,c==='#5bff7a'?2400:300,.3,4)});
let dig='',dt;addEventListener('keydown',e=>{if(!on&&(e.key==='Enter'||e.key===' ')){e.preventDefault();return $('pow').click()}if(!on||e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA/.test(e.target.tagName)&&e.key!=='Escape')return;
 if(e.key==='Escape')return G.on?tune(cur):close();if(G.on&&(e.key===' '||e.key==='Enter')){if(e.target.closest?.('button:not(.puff)'))return;e.preventDefault();if(!e.repeat)G.puff();return}if(e.key==='m')return mute(!muted);if(page)return;
 if(e.key==='ArrowUp'||e.key==='ArrowRight'){e.preventDefault();tune(cur+1,1)}else if(e.key==='ArrowDown'||e.key==='ArrowLeft'){e.preventDefault();tune(cur-1,-1)}
 else if(/^\d$/.test(e.key)){dig=(dig+e.key).slice(-3);$('osd').innerHTML=`CH ${dig}_<small></small>`;clearTimeout(dt);dt=setTimeout(()=>{const n=+dig,i=CH.findIndex(c=>c[0]===n);dig='';n===420?secret():i<0?nosignal(n):tune(i)},900)}});
let sx,sy;$('tv').addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
$('tv').addEventListener('touchend',e=>{if(G.on)return;const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.4)tune(cur+(x<0?1:-1),x<0?1:-1)},{passive:true});
addEventListener('resize',fit);addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(on)PG[h]?open(h):close()});
const clock=()=>{const d=new Date();$('clk').textContent=d.toLocaleDateString('en-US',{weekday:'short'}).toLowerCase()+' '+d.getDate()+' '+d.toLocaleDateString('en-US',{month:'short'}).toLowerCase()+' '+pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds())};clock();setInterval(clock,1000);

G=smokeBreak({app,calm,noise,beep,copyText});$('scr').addEventListener('click',e=>spot(e)&&secret(true));$('scr').addEventListener('mousemove',e=>$('scr').style.cursor=spot(e)?'pointer':'');
mute(false);tick();strip();load(B,CH[cur]);$('hl').textContent=CH[cur][2];document.fonts?.ready.then(fit);pull();setInterval(()=>{if(!document.hidden)pull()},30000);
document.querySelectorAll('.now').forEach(e=>e.textContent=CH[cur][0]);app.inert=true;
$('pow').onclick=()=>{try{ac=new(window.AudioContext||window.webkitAudioContext)();ac.resume?.()}catch(e){}
 on=true;app.inert=false;$('gate').hidden=true;app.classList.add('boot');setTimeout(()=>app.classList.remove('boot'),1100);thump();noise(.5,5200,.12);tune(cur);const h=location.hash.slice(1);if(PG[h])setTimeout(()=>open(h),900)};
}
