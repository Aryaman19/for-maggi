const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const C=CONTENT,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* torn paper edges */
$$('.page').forEach(p=>{const a=[];const n=34;for(let i=0;i<=n;i++)a.push(`${i/n*100}% ${rnd()*7}px`);for(let i=n;i>=0;i--)a.push(`${i/n*100}% calc(100% - ${rnd()*11}px)`);p.style.setProperty('--torn',`polygon(${a.join()})`)});

/* night sky */
const fit=c=>{const d=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;c.width=w*d;c.height=h*d;const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return[x,w,h]};
let sx,sw,sh,stars=[];
function sky(){[sx,sw,sh]=fit($('#stars'));stars=Array.from({length:Math.min(110,sw*sh/9000)},()=>({x:Math.random()*sw,y:Math.random()*sh*.72,r:Math.random()**3*2+.6,p:Math.random()*6.3,s:.6+Math.random()*1.4}))}
/* her name in stars */
let nx,nw,nh,dots=[],openT=0,nameAt=[0,0];
function nameStars(){
  [nx,nw,nh]=fit($('#name'));
  const o=document.createElement('canvas');o.width=nw;o.height=nh;const g=o.getContext('2d',{willReadFrequently:true});
  const wide=nw>nh;let fs=wide?Math.min(nw*.2,nh*.3):Math.min(nw*.34,230);g.font=`${fs}px Brush`;const mw=g.measureText(C.name).width;if(mw>nw*.88)fs*=nw*.88/mw;
  g.font=`${fs}px Brush`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';
  const cy=wide?nh*.06+fs*.5:nh*.12+Math.min(nw*.25,235)*.42;g.fillText(C.name,nw/2,cy);nameAt=[fs,cy];
  const d=g.getImageData(0,0,nw,nh).data,step=Math.max(2.4,fs/36),pts=[];
  for(let y=0;y<nh*.6;y+=step)for(let x=0;x<nw;x+=step)if(d[((y|0)*nw+(x|0))*4+3]>120)pts.push([x+(Math.random()-.5)*step*.5,y+(Math.random()-.5)*step*.5]);
  dots=pts.map(([x,y])=>({x,y,ox:Math.random()*nw,oy:Math.random()*nh*.8,d:Math.random()*1.1,r:step*(.27+Math.random()**2*.26),p:Math.random()*6.3,big:Math.random()<.045}));
}
const spark=(c,x,y,r)=>{c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.28:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()};
/* falling petals */
let px,pw,ph,pet=[];const PI=['petal1','petal2'].map(n=>{const i=new Image();i.src=`art/${n}.webp`;return i});
function shower(n,burst){for(let i=0;i<n;i++)pet.push({x:burst?burst[0]:Math.random()*pw,y:burst?burst[1]:-20-Math.random()*ph*.9,vx:burst?(Math.random()-.5)*11:(Math.random()-.5)*1.4,vy:burst?-Math.random()*11-2:1.4+Math.random()*1.8,a:Math.random()*6,va:(Math.random()-.5)*.12,s:7+Math.random()*8,c:Math.random()*2|0,g:!!burst})}
let shoot=null,last=0;
function frame(t){
  const dt=Math.min((t-last)/16.7,3)||1;last=t;const s=t/1000;
  if(!document.body.classList.contains('day')){
    sx.clearRect(0,0,sw,sh);sx.fillStyle='#fff';
    for(const q of stars){sx.globalAlpha=still?.7:.35+.6*Math.abs(Math.sin(s*q.s*.5+q.p));sx.beginPath();sx.arc(q.x,q.y,q.r,0,7);sx.fill()}
    if(!still&&!shoot&&Math.random()<.003)shoot={x:Math.random()*sw*.7,y:Math.random()*sh*.3,l:0};
    if(shoot){shoot.l+=.02*dt;const X=shoot.x+shoot.l*320,Y=shoot.y+shoot.l*130;sx.globalAlpha=Math.max(0,1-shoot.l);const g=sx.createLinearGradient(X-90,Y-37,X,Y);g.addColorStop(0,'#fff0');g.addColorStop(1,'#fff');sx.strokeStyle=g;sx.lineWidth=2.5;sx.beginPath();sx.moveTo(X-90,Y-37);sx.lineTo(X,Y);sx.stroke();if(shoot.l>=1)shoot=null}
  }
  if(openT&&scrollY<nh){
    nx.clearRect(0,0,nw,nh);const day=document.body.classList.contains('day');const e=(t-openT)/1000;nx.globalAlpha=Math.min(.5,Math.max(0,(e-1.4)*.3));nx.fillStyle=day?'#2b2350':'#a9b4ff';if(day)nx.globalAlpha=1;nx.font=`${nameAt[0]}px Brush`;nx.textAlign='center';nx.textBaseline='middle';nx.fillText(C.name,nw/2,nameAt[1]);
    for(const q of dots){let k=still?1:Math.min(1,Math.max(0,(e-q.d)/1.5));k=1-(1-k)**4;const x=q.ox+(q.x-q.ox)*k,y=q.oy+(q.y-q.oy)*k;
      nx.globalAlpha=(.72+.28*Math.sin(s*2+q.p))*Math.min(1,k+.2);nx.fillStyle=day?(q.p>3?'#ffc629':'#ff9fb6'):q.p>4?'#ffe08a':'#fff';if(day&&!q.big)nx.globalAlpha*=q.p>5?.95:.28;
      if(q.big)spark(nx,x,y,q.r*4.2*(.75+.25*Math.sin(s*3+q.p)));else{nx.beginPath();nx.arc(x,y,q.r,0,7);nx.fill()}}
  }
  if(pet.length){px.clearRect(0,0,pw,ph);pet=pet.filter(q=>q.y<ph+30);
    for(const q of pet){if(q.g){q.vy=Math.min(q.vy+.28*dt,3);q.vx*=.98}q.x+=(q.vx+Math.sin(s*2+q.a)*.6)*dt;q.y+=q.vy*dt;q.a+=q.va*dt;px.save();px.translate(q.x,q.y);px.rotate(q.a);px.scale(1,.55+.45*Math.sin(q.a*2));const im=PI[q.c];if(im.complete&&im.width){const h=q.s*2.5,w=h*im.width/im.height;px.drawImage(im,-w/2,-h/2,w,h)}px.restore()}}
  requestAnimationFrame(frame);
}
function size(){sky();nameStars();[px,pw,ph]=fit($('#petals'))}
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!=lw){lw=innerWidth;size()}});
const fontReady=document.fonts.load('80px Brush',C.name).catch(()=>{});
size();fontReady.then(()=>nameStars());requestAnimationFrame(frame);

/* music box: Happy Birthday, synthesised here */
let ac,master,timer,playing=false;
const N={G4:392,A4:440,B4:493.9,C5:523.3,D5:587.3,E5:659.3,F5:698.5,G5:784,C3:130.8,G3:196,E4:329.6,B3:246.9,D4:293.7,F4:349.2,A3:220,F3:174.6,C4:261.6};
const TUNE='G4 .75 G4 .25 A4 1 G4 1 C5 1 B4 2 G4 .75 G4 .25 A4 1 G4 1 D5 1 C5 2 G4 .75 G4 .25 G5 1 E5 1 C5 1 B4 1 A4 1 F5 .75 F5 .25 E5 1 C5 1 D5 1 C5 3'.split(' ');
const CH=[[1,'C3 G3 E4'],[4,'G3 B3 D4'],[7,'G3 B3 F4'],[10,'C3 G3 E4'],[13,'C3 G3 E4'],[16,'F3 A3 C4'],[19,'C3 G3 E4'],[21,'G3 B3 F4'],[22,'C3 G3 E4']];
function ping(f,t,v,l){[[1,v],[2,v*.35],[4.02,v*.12]].forEach(([m,g])=>{const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=f*m;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.006);a.gain.exponentialRampToValueAtTime(.0004,t+l/m**.5);o.connect(a).connect(master);o.start(t);o.stop(t+l)})}
function tune(){const b=.56,t0=ac.currentTime+.15;let t=0;for(let i=0;i<TUNE.length;i+=2){ping(N[TUNE[i]]*2,t0+t*b,.16,1.9);t+=+TUNE[i+1]}CH.forEach(([q,c])=>c.split(' ').forEach((n,i)=>ping(N[n]*2,t0+(q+i)*b,.06,1.6)));timer=setTimeout(tune,(t+3)*b*1000)}
function unlock(){ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}
function music(on){
  if(on==playing)return;playing=on;clearTimeout(timer);
  if(on){ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();master=ac.createGain();master.gain.value=.8;master.connect(ac.destination);tune()}
  else if(master){master.gain.linearRampToValueAtTime(0,ac.currentTime+.4);const m=master;setTimeout(()=>m.disconnect(),500)}
  mark();
}
const mark=()=>{const on=playing||player.classList.contains('on');$('#sound').setAttribute('aria-pressed',on);$('#sound').setAttribute('aria-label',on?'Pause the music':'Play the music')};
const tapeOn=()=>player.classList.contains('on');
function tapePlay(){muted=false;if(cur<0){load(firstSong());return}want=true;music(false);ytReady?yt.playVideo():loadYT()}
function tapePause(){want=false;clearTimeout(check);ytReady&&yt.pauseVideo?.();music(false)}
let muted=false,resume=false;
$('#sound').onclick=()=>{if(tapeOn()||playing){muted=true;tapePause()}else tapePlay();setTimeout(mark,300)};
document.addEventListener('visibilitychange',()=>{if(document.hidden){resume=tapeOn();if(resume||playing)tapePause()}else if(resume){resume=false;tapePlay()}});
// a phone that refused the first start gets another chance on any tap
document.addEventListener('click',e=>{if(want&&ytReady&&!tapeOn()&&cur>=0&&!e.target.closest('.player,#tracks,#sound'))yt.playVideo()});

/* hero and midnight lock */
const wake=$('#wake'),peek=/[?&]peek/.test(location.search),opens=+new Date(C.opensAt);
wake.innerHTML=flower(0);const bloom=$('.fl',wake);wake.setAttribute('aria-label','Wake the sunflower');
$('.hero-text h1').textContent=`Happy birthday, ${C.nickname}`;
const ready=()=>peek||Date.now()>=opens;
let hush=0;
function gate(){
  if(document.body.classList.contains('open'))return;
  if(ready()){$('#gateTitle').textContent=`Psst, ${C.nickname}`;$('#gateSub').textContent='This sunflower has been waiting for you. Tap to wake it.';return}
  if(Date.now()>hush){let s=Math.ceil((opens-Date.now())/1000);const h=s/3600|0,m=(s%3600)/60|0;s%=60;
    $('#gateTitle').textContent='Shh. Not until midnight.';$('#gateSub').textContent=`Something is blooming for you in ${h?h+'h ':''}${m}m ${s}s`}
  setTimeout(gate,500);
}
gate();
wake.onclick=()=>{
  if(document.body.classList.contains('open')){shower(26,at(wake));return}
  if(!ready()){hush=Date.now()+2500;setStage(bloom,1);wake.classList.add('nudge');$('#gateTitle').textContent='Nice try.';$('#gateSub').textContent='Come back at 12. I need my beauty sleep.';setTimeout(()=>{setStage(bloom,0);wake.classList.remove('nudge')},2400);return}
  openUp(bloom,480);wake.setAttribute('aria-label','Sunflower');document.body.classList.add('open');document.body.classList.remove('locked');
  openT=performance.now();setTimeout(()=>shower(50,at(wake)),1500);$('#sound').hidden=false;unlock();load(firstSong());
};
// a tap anywhere on the opening screen counts
$('#hero').addEventListener('click',e=>{if(!document.body.classList.contains('open')&&!wake.contains(e.target))wake.click()});
const at=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*.3]};

/* polaroids */
C.photos.forEach((p,i)=>{
  const b=document.createElement('button');b.className='pol';b.setAttribute('aria-label',`${p.front}. Turn over`);
  b.innerHTML=`<span><span class="side">${pic('polaroid','frame')}<span class="pic">${pic('p'+(i%6+1))}</span><span class="cap">${esc(p.front)}</span></span><span class="side b">${pic('polaroid','frame')}<span class="pic"><span>${esc(p.back)}</span></span></span></span>`;
  b.onclick=()=>{const f=b.classList.toggle('flip');b.setAttribute('aria-label',f?p.back:`${p.front}. Turn over`)};
  $('#wall').append(b);
  const ext=['jpg','jpeg','png','webp'];(function go(k){if(k>=ext.length)return;const im=new Image();im.alt='';im.onload=()=>$('.pic',b).replaceChildren(im);im.onerror=()=>go(k+1);im.src=`photos/${i+1}.${ext[k]}`})(0);
});

/* bouquet */
$('#vase').innerHTML=bouquet();let bloomed=0;
$$('.bud').forEach(b=>b.onclick=()=>{
  const n=$('#reason'),i=+b.dataset.i;
  if(!b.classList.contains('on')){b.classList.add('on');b.setAttribute('aria-label',b.dataset.k=='s'?'Sunflower':'Rose');bloomed++;
    if(bloomed==8){const r=$('#vase').getBoundingClientRect();shower(50,[r.left+r.width/2,r.top+r.height*.3])}}
  n.classList.remove('in');void n.offsetWidth;n.classList.add('in');
  n.innerHTML=`<p>${esc(C.reasons[i%C.reasons.length])}</p>`;
});

/* food */
$('#eater').innerHTML=pic('basket');
$('#bill h3').textContent=`${C.nickname}'s table`;const total=$('#bill .total');total.textContent='The kitchen is open.';
let eaten=0;const keys=Object.keys(C.food);
keys.forEach(k=>{const b=document.createElement('button');b.innerHTML=pic(k);b.setAttribute('aria-label','Add to basket: '+C.food[k][0]);
  b.onclick=()=>{if(b.classList.contains('gone'))return;
    const r=b.getBoundingClientRect(),e=$('#eater').getBoundingClientRect(),f=document.createElement('div');f.className='fly';f.innerHTML=b.innerHTML;f.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px`;document.body.append(f);b.classList.add('gone');b.disabled=true;
    const dx=e.left+e.width*.43-r.left-r.width/2,dy=e.top+e.height*.66-r.top-r.height/2;
    f.animate([{transform:'none'},{transform:`translate(${dx*.5}px,${dy-60}px) rotate(-20deg) scale(.9)`,offset:.6},{transform:`translate(${dx}px,${dy}px) scale(.12)`}],{duration:still?1:620,easing:'ease-in'}).onfinish=()=>{
      f.remove();$('#eater').classList.add('chomp');const li=document.createElement('li');li.innerHTML=`<b>${esc(C.food[k][0])}</b>${esc(C.food[k][1])}`;$('#bill ul').append(li);eaten++;
      total.textContent=eaten==keys.length?'Total: nothing. Birthday girls never pay.':'Anything else?';
      setTimeout(()=>{$('#eater').classList.remove('chomp')},900)}};
  $('#tray').append(b)});

/* small sounds: tape clunk and paper rustle */
function noise(dur,f,v,shape){if(!ac)return;const n=ac.sampleRate*dur|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*shape(i/n);const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;q.type='bandpass';q.frequency.value=f;q.Q.value=.7;g.gain.value=v;s.connect(q).connect(g).connect(ac.destination);s.start()}
const clunk=()=>{noise(.07,900,.7,t=>(1-t)**3);setTimeout(()=>noise(.05,1900,.35,t=>(1-t)**4),70)};
const rustle=(d=.55)=>{let k=0;noise(d,4200,.28,t=>{if(Math.random()<.004)k=.3+Math.random()*.7;k*=.9993;return k*Math.sin(Math.PI*t)})};

/* mixtape: a real tape player. YouTube supplies the sound from inside it. */
$('#deck').innerHTML=deck();
const songs=[...C.songs.hindi,...C.songs.harry],player=$('.player'),slot=$('.slot'),now=$('#now');
const firstSong=()=>Math.max(0,songs.findIndex(q=>q[0]==C.startWith));
let cur=-1,yt=null,ytReady=false,want=false,check=0;
$('.cas b').textContent=`${C.nickname}'s birthday mix`;now.textContent='Pick a song and press play.';
[['Side A, for the feelings','hindi'],['Side B, for screaming along','harry']].forEach(([t,k])=>{
  $('#tracks').insertAdjacentHTML('beforeend',`<h3>${t}</h3>`);
  C.songs[k].forEach(q=>{const i=songs.indexOf(q),b=document.createElement('button');b.innerHTML=`<b>${esc(q[0])}</b><small>${esc(q[1])}</small>`;
    b.onclick=()=>{load(i);if(innerWidth<800)player.scrollIntoView({behavior:still?'auto':'smooth',block:'center'})};$('#tracks').append(b)})});
function loadYT(){if(window.YT||loadYT.on)return;loadYT.on=1;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.append(s)}
window.onYouTubeIframeAPIReady=()=>{yt=new YT.Player('yt',{width:'100%',height:'100%',host:'https://www.youtube-nocookie.com',playerVars:{playsinline:1,rel:0,controls:1,disablekb:1,origin:location.origin},events:{
  onReady:()=>{ytReady=true;$('.yt iframe').tabIndex=-1;if(want)start()},
  onStateChange:e=>{if(e.data==1){clearTimeout(check);player.classList.add('on');player.classList.remove('help');music(false);say();mark()}else if(e.data==2){player.classList.remove('on');mark()}else if(e.data==0){player.classList.remove('on');load((cur+1)%songs.length)}},
  onError:()=>{clearTimeout(check);player.classList.remove('on','help');say(true);if(want&&!muted)music(true);mark()}}})};
function say(bad){const q=songs[cur];if(!q)return;now.innerHTML=(bad?`This tape is stuck. `:`Now playing: <b>${esc(q[0])}</b>, ${esc(q[1])} `)+(bad?`<a href="https://www.youtube.com/watch?v=${q[2]}" target="_blank" rel="noopener">Listen to ${esc(q[0])} on YouTube</a>`:'')}
function start(){want=true;if(!ytReady){loadYT();return}yt.loadVideoById(songs[cur][2]);clearTimeout(check);
  // some phones insist on a tap inside the player itself: show it only then
  check=setTimeout(()=>{if(!player.classList.contains('on')){player.classList.add('help');if(scrollY<innerHeight&&!muted)music(true);now.textContent='Your phone wants one more tap: press play on the little screen.'}},6000)}
function load(i){
  music(false);cur=i;$$('#tracks button').forEach((x,k)=>x.classList.toggle('now',k==i));
  player.classList.remove('on');slot.classList.add('out');clunk();now.textContent='Changing the tape...';start();
  setTimeout(()=>{$('.cas b').textContent=songs[i][0];slot.classList.remove('out');setTimeout(clunk,380)},still?0:520);
}
$$('.key').forEach(k=>k.onclick=()=>{const a=k.dataset.a;clunk();k.classList.add('down');setTimeout(()=>k.classList.remove('down'),180);
  if(a=='play'){if(cur<0)load(firstSong());else tapePlay()}
  if(a=='pause')tapePause();
  if(a=='next')load((cur+1)%songs.length);if(a=='prev')load((cur-1+songs.length)%songs.length);
  if(a=='stop'){want=false;setTimeout(mark,100);clearTimeout(check);ytReady&&yt.stopVideo?.();player.classList.remove('on','help');slot.classList.add('out');cur=-1;$$('#tracks button').forEach(x=>x.classList.remove('now'));setTimeout(()=>{$('.cas b').textContent=`${C.nickname}'s birthday mix`;slot.classList.remove('out')},700);now.textContent='Pick a song and press play.'}});
loadYT(); // get the tape ready while she looks at the bud

/* letter: envelope opens, page slides out and unfolds, and all of it in reverse */
const env=$('#env'),sheet=$('#sheet'),page=$('.lined'),wait=ms=>new Promise(r=>setTimeout(r,still?0:ms));
env.innerHTML=envelope()+'<span>Open your letter</span>';const E=$('.env',env);let busy=false;
page.innerHTML=`<p class="big">Dear ${esc(C.nickname)},</p>${C.letter.map(p=>`<p>${esc(p)}</p>`).join('')}<p class="big">Happy birthday, ${esc(C.name)}.</p><p class="big">${esc(C.from)}</p>`;
async function fold(open){
  if(still)return;
  const H=page.offsetHeight,h=Math.ceil(H/3),w=document.createElement('div');w.className='fold';w.setAttribute('aria-hidden','true');
  const face=n=>{const f=document.createElement('div');f.className='front';f.style.height=h+'px';const c=page.cloneNode(true);c.style.cssText=`position:absolute;left:0;right:0;top:${-n*h}px;height:${H}px`;f.append(c);return f};
  const leaf=n=>{const l=document.createElement('div');l.className='leaf';l.style.cssText=`height:${h}px;top:${n?h:0}px`;l.append(face(n));if(n){const b=document.createElement('div');b.className='rear';l.append(b)}return l};
  const a=leaf(0),b=leaf(1),c=leaf(2);b.append(c);a.append(b);w.append(a);w.style.height=(open?h:H)+'px';
  page.style.display='none';sheet.classList.add('folding');sheet.insertBefore(w,page);
  const o={duration:750,fill:'both',easing:'cubic-bezier(.45,.05,.3,1)'},B=['rotateX(179deg)','rotateX(0)'],D=['rotateX(-178deg)','rotateX(0)'];
  const go=(el,k,delay)=>el.animate((open?k:[...k].reverse()).map(t=>({transform:t})),{...o,delay});
  const g=(k,delay)=>w.animate((open?k:[...k].reverse()).map(x=>({height:x+'px'})),{duration:750,easing:o.easing,delay,fill:'forwards'});
  c.style.transform=open?D[0]:D[1];b.style.transform=open?B[0]:B[1];
  if(open){rustle();go(b,B,0);g([h,2*h],0);go(c,D,650);setTimeout(rustle,650);g([2*h,H],650)}
  else{rustle();go(c,D,0);g([2*h,H],0);go(b,B,650);setTimeout(rustle,650);g([h,2*h],650)}
  await wait(1450);w.remove();page.style.display='';sheet.classList.remove('folding');
}
async function openLetter(){
  if(busy)return;busy=true;env.setAttribute('aria-expanded','true');
  rustle(.4);E.classList.add('lift');await wait(750);
  rustle(.6);E.classList.add('rise');await wait(900);
  E.classList.add('gone');await wait(350);
  env.style.display='none';sheet.hidden=false;
  if(!still)sheet.scrollIntoView({behavior:'smooth',block:'start'});
  await fold(true);sheet.classList.add('ready');page.tabIndex=-1;page.focus({preventScroll:true});busy=false;
}
async function closeLetter(){
  if(busy)return;busy=true;sheet.classList.remove('ready');
  sheet.scrollIntoView({behavior:still?'auto':'smooth',block:'start'});await wait(500);
  await fold(false);sheet.hidden=true;env.style.display='';env.scrollIntoView({behavior:'auto',block:'center'});
  await wait(60);E.classList.remove('gone');await wait(350);
  rustle(.6);E.classList.remove('rise');await wait(900);
  rustle(.4);E.classList.remove('lift');await wait(700);
  env.setAttribute('aria-expanded','false');$('span',env).textContent='Read it again';env.focus({preventScroll:true});busy=false;
}
env.onclick=openLetter;$('.x').onclick=closeLetter;$('.shutit').onclick=closeLetter;

/* the gift: passcode, a kitten with a question, a parcel, three boxes */
const G=C.gift,stage=$('#stage'),opened=new Set();let code='',miss=0,noes=0;
const show=(html,cls)=>{stage.className=cls;stage.innerHTML=html;stage.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:still?1:380,easing:'ease-out'})};
const burstAt=(el,n=36)=>{const r=el.getBoundingClientRect();shower(n,[r.left+r.width/2,r.top+r.height*.4])};
function lockStage(){
  show(`<h2>One more thing</h2><p class="lead">There is a gift in here, but it's locked.</p>
  <div class="cols"><div class="keepsake">${pic('polaroid','frame')}<span class="pic"><img src="photos/4.jpg" alt=""></span>${pic('lock','padlock')}</div>
  <div class="pad"><p class="hint">${esc(G.hint)}</p><p class="hint2">${esc(G.hint2)}</p><div class="dots" aria-hidden="true">${'<i></i>'.repeat(4)}</div>
  <div class="keys">${[1,2,3,4,5,6,7,8,9,'<',0].map(k=>`<button data-k="${k}" aria-label="${k=='<'?'Delete':k}">${pic('key')}<b>${k=='<'?'\u232B\uFE0E':k}</b></button>`).join('')}</div></div></div>`,'s-lock');
  $('.keepsake .pic img').onerror=e=>{e.target.src='art/p1.webp'};
  $$('.keys button',stage).forEach(b=>b.onclick=()=>press(b.dataset.k));code='';
}
function press(k){
  if(!stage.classList.contains('s-lock')||code.length>3&&k!='<')return;noise(.05,1500,.3,t=>(1-t)**4);
  code=k=='<'?code.slice(0,-1):code+k;const d=$$('.dots i',stage);d.forEach((x,i)=>x.textContent=code[i]||'');
  if(code.length<4)return;
  if(code==G.passcode){$('.pad',stage).classList.add('ok');burstAt($('.padlock',stage),40);setTimeout(askStage,900)}
  else{$('.hint',stage).textContent=G.wrong[Math.min(miss++,G.wrong.length-1)];$('.dots',stage).classList.add('no');setTimeout(()=>{$('.dots',stage).classList.remove('no');code='';d.forEach(x=>x.textContent='')},650)}
}
document.addEventListener('keydown',e=>{if(!stage.classList.contains('s-lock')||!/^(\d|Backspace)$/.test(e.key))return;const r=stage.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)press(e.key=='Backspace'?'<':e.key)});
function askStage(){show(`<h2>Please accept this gift</h2>${pic('cat','kitty')}<div class="yn"><button class="yes">Yes</button><button class="nope" style="scale:${Math.max(.35,1-noes*.22)}">No</button></div>`,'s-ask');
  $('.yes',stage).onclick=()=>{$('.kitty',stage).src='art/catyes.webp';$('h2',stage).textContent='Best decision today';$('.yn',stage).style.visibility='hidden';burstAt($('.kitty',stage));setTimeout(parcelStage,1500)};
  $('.nope',stage).onclick=()=>{noes++;show(`<h2>${['How dare you.','Again? Really?','I have all night, Maggi.'][Math.min(noes-1,2)]}</h2>${pic('catno','kitty huff')}<div class="yn"><button class="yes">Try again</button></div>`,'s-ask');$('.yes',stage).onclick=askStage}}
function parcelStage(){show(`<h2>A parcel for ${esc(C.nickname)}</h2><button class="parcel" aria-label="Unwrap the parcel">${pic('parcel')}</button><p class="lead">Tap to unwrap it.</p>`,'s-parcel');
  $('.parcel',stage).onclick=e=>{const b=e.currentTarget;b.disabled=true;rustle(.7);b.classList.add('rip');burstAt(b,50);setTimeout(boxStage,850)}}
function boxStage(){show(`<h2>Three gifts, all yours</h2><p class="lead">Open any one. Then open the others too.</p><div class="boxes">${[1,2,3].map(i=>`<button data-b="${i}" aria-label="Gift ${i}">${pic('box'+i,'shutbox')}${pic('boxopen','openbox')}</button>`).join('')}</div><div class="inside"></div>`,'s-boxes');
  $$('.boxes button',stage).forEach(b=>b.onclick=()=>{const i=+b.dataset.b;if(!opened.has(i)){opened.add(i);b.classList.add('open');rustle(.4);burstAt(b,14)}
    $$('.boxes button',stage).forEach(x=>x.classList.toggle('pick',x==b));reveal(i)})}
function reveal(i){
  const o=$('.inside',stage);
  o.innerHTML=(i==1?`<div class="g-star">${pic('star')}<div><h3>A star with your name on it</h3><p>${esc(G.star)}</p></div></div>`
  :i==2?`<h3>Your official ID</h3><div class="idc">${pic('idcard')}<strong>The Birthday Girl</strong><span class="ph"><img src="photos/id.jpg" alt=""></span><dl>${G.id.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl><em>Certified one of a kind</em></div>`
  :`<h3>A coupon book for ${esc(C.nickname)}</h3><p class="lead">Tap one whenever you feel like it. No permission needed.</p><div class="cps">${G.coupons.map(c=>`<button class="cp">${pic('ticket')}<b>${esc(c[0])}<small>${esc(c[1])}</small></b><u>Tap to use</u><i>Redeemed</i></button>`).join('')}</div>`)
  +(opened.size==3?`<p class="all">That's all three. None of them expire.</p>`:'');
  const im=$('.ph img',o);if(im)im.onerror=()=>{im.src='art/bsun.webp'};
  $$('.cp',o).forEach((c,k)=>{if(used.has(k))c.classList.add('used');c.onclick=()=>{if(used.has(k)){used.delete(k);c.classList.remove('used')}else{used.add(k);c.classList.add('used');clunk()}}});
  if(i==1&&!$('.named')){const n=document.createElement('div');n.className='named';n.innerHTML=`<i></i><span>${esc(C.nickname)}</span>`;$('#sky').append(n)}
  o.animate([{opacity:0,transform:'translateY(-30px) scale(.85)'},{opacity:1,transform:'none'}],{duration:still?1:520,easing:'cubic-bezier(.3,1.5,.5,1)'});
  setTimeout(()=>o.scrollIntoView({behavior:still?'auto':'smooth',block:'nearest'}),120);
}
const used=new Set();lockStage();

/* finale */
$('#cake').innerHTML=cake();
const W=innerWidth,field=[];
const row=(n,w,b,z)=>{for(let i=0;i<n;i++)field.push({x:(i+.5)/n*100+(rnd()-.5)*3,w:w*(.88+rnd()*.24),b:b+rnd()*14,z})};
row(W<700?4:8,W<700?128:170,W<700?-16:-30,2);
$('#field').innerHTML=field.map(f=>`<div class="s" style="left:calc(${f.x}% - ${f.w/2}px);width:${f.w}px;bottom:${f.b}px;z-index:${f.z};animation-delay:-${(rnd()*4).toFixed(1)}s">${flower(0)}</div>`).join('');
const candles=$$('.candle');let micOff=()=>{};
function out(c){if(c.classList.contains('out'))return;c.classList.add('out');c.setAttribute('aria-label','Candle, out');if(candles.every(x=>x.classList.contains('out')))sunrise()}
candles.forEach(c=>c.onclick=()=>out(c));
function sunrise(){
  micOff();$('#mic').style.visibility='hidden';
  setTimeout(()=>{document.body.classList.add('day');
    $('.fin-text').innerHTML=`<h2>${esc(C.ending.title)}</h2><p>${esc(C.ending.text)}</p>`;
    $$('#field .fl').forEach((f,i)=>setTimeout(()=>openUp(f,520),700+rnd()*1800));
    shower(80);setTimeout(()=>shower(60),4000);if(!tapeOn()&&!muted)tapePlay()},900);
}
const mic=$('#mic');if(!navigator.mediaDevices?.getUserMedia)mic.style.display='none';
mic.onclick=async()=>{
  const was=tapeOn()||playing;tapePause();
  try{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
    ac=ac||new(window.AudioContext||webkitAudioContext)();await ac.resume();
    const an=ac.createAnalyser();an.fftSize=1024;ac.createMediaStreamSource(st).connect(an);const d=new Uint8Array(1024);mic.textContent='Listening. Blow!';mic.disabled=true;
    let run=0;const iv=setInterval(()=>{an.getByteTimeDomainData(d);let s=0;for(const v of d)s+=(v-128)**2;const r=Math.sqrt(s/1024)/128;run=r>.13?run+1:0;if(run>=3){run=0;const c=candles.find(x=>!x.classList.contains('out'));c&&out(c)}},70);
    micOff=()=>{clearInterval(iv);st.getTracks().forEach(t=>t.stop())};
  }catch(e){mic.textContent='No microphone. Tap the candles instead.';if(was)tapePlay()}
};
