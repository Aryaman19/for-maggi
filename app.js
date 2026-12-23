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
    nx.clearRect(0,0,nw,nh);const e=(t-openT)/1000;nx.globalAlpha=Math.min(.5,Math.max(0,(e-1.4)*.3));nx.fillStyle='#a9b4ff';nx.font=`${nameAt[0]}px Brush`;nx.textAlign='center';nx.textBaseline='middle';nx.fillText(C.name,nw/2,nameAt[1]);
    for(const q of dots){let k=still?1:Math.min(1,Math.max(0,(e-q.d)/1.5));k=1-(1-k)**4;const x=q.ox+(q.x-q.ox)*k,y=q.oy+(q.y-q.oy)*k;
      nx.globalAlpha=(.72+.28*Math.sin(s*2+q.p))*Math.min(1,k+.2);nx.fillStyle=q.p>4?'#ffe08a':'#fff';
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
function music(on){
  if(on==playing)return;playing=on;clearTimeout(timer);
  if(on){ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();master=ac.createGain();master.gain.value=.8;master.connect(ac.destination);tune()}
  else if(master){master.gain.linearRampToValueAtTime(0,ac.currentTime+.4);const m=master;setTimeout(()=>m.disconnect(),500)}
  $('#sound').setAttribute('aria-label','Music box');$('#sound').setAttribute('aria-pressed',on);
}
$('#sound').onclick=()=>music(!playing);
document.addEventListener('visibilitychange',()=>{if(document.hidden)music(false)});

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
  openT=performance.now();setTimeout(()=>shower(50,at(wake)),1500);$('#sound').hidden=false;music(true);
};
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
      total.textContent=eaten==keys.length?`Total: nothing. ${C.from} is paying.`:'Anything else?';
      setTimeout(()=>{$('#eater').classList.remove('chomp')},900)}};
  $('#tray').append(b)});

/* mixtape */
$('#deck').innerHTML=deckSticker().replace('dj','dj low')+cassette(`${esc(C.nickname)}'s birthday mix`);
[['Side A, for the feelings','hindi'],['Side B, for screaming along','harry']].forEach(([t,k])=>{
  $('#tracks').insertAdjacentHTML('beforeend',`<h3>${t}</h3>`);
  C.songs[k].forEach(([n,a,id])=>{const b=document.createElement('button');b.innerHTML=`<b>${esc(n)}</b><small>${esc(a)}</small>`;
    b.onclick=()=>{music(false);$$('#tracks button').forEach(x=>x.classList.toggle('now',x==b));
      $('#deck').innerHTML=deckSticker()+`<div class="frame"><iframe title="${esc(n)}" src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">Open in YouTube</a>`;
      if(innerWidth<800)$('#deck').scrollIntoView({behavior:still?'auto':'smooth',block:'center'})};
    $('#tracks').append(b)})});

/* letter */
const env=$('#env'),let_=$('.lined');env.innerHTML=pic('envelope')+'<span>Open your letter</span>';
let_.innerHTML=`<p class="big">Dear ${esc(C.nickname)},</p>${C.letter.map(p=>`<p>${esc(p)}</p>`).join('')}<p class="big">Happy birthday, ${esc(C.name)}.</p><p class="big">${esc(C.from)}</p>`;
env.onclick=()=>{env.hidden=true;env.style.display='none';let_.hidden=false;let_.tabIndex=-1;let_.focus({preventScroll:true})};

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
    $('.fin-text').innerHTML=`<h2>Good morning, birthday girl</h2><p>Sunflowers always turn to face the brightest thing around. Look who they picked.</p>`;
    $$('#field .fl').forEach((f,i)=>setTimeout(()=>openUp(f,520),700+rnd()*1800));
    shower(80);setTimeout(()=>shower(60),4000);if(!$('#deck iframe'))music(true)},900);
}
const mic=$('#mic');if(!navigator.mediaDevices?.getUserMedia)mic.style.display='none';
mic.onclick=async()=>{
  const was=playing;music(false);
  try{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
    ac=ac||new(window.AudioContext||webkitAudioContext)();await ac.resume();
    const an=ac.createAnalyser();an.fftSize=1024;ac.createMediaStreamSource(st).connect(an);const d=new Uint8Array(1024);mic.textContent='Listening. Blow!';mic.disabled=true;
    let run=0;const iv=setInterval(()=>{an.getByteTimeDomainData(d);let s=0;for(const v of d)s+=(v-128)**2;const r=Math.sqrt(s/1024)/128;run=r>.13?run+1:0;if(run>=3){run=0;const c=candles.find(x=>!x.classList.contains('out'));c&&out(c)}},70);
    micOff=()=>{clearInterval(iv);st.getTracks().forEach(t=>t.stop())};
  }catch(e){mic.textContent='No microphone. Tap the candles instead.';if(was)music(true)}
};
