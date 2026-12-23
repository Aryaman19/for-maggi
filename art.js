/* Every picture is an image from the art folder, painted in ComfyUI.
   This file only places them. */
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(24122);
const pic=(n,c='',x='')=>`<img class="${c}" src="art/${n}.webp" alt="" draggable="false" ${x}>`;
// five painted stages, from closed bud to full bloom
const flower=(stage=0)=>`<span class="fl">${[0,1,2,3,4].map(i=>pic('g'+i,i==stage?'on':'')).join('')}</span>`;
const setStage=(f,k)=>f.querySelectorAll('img').forEach((m,i)=>m.classList.toggle('on',i==k));
const openUp=(f,step=420)=>{[1,2,3,4].forEach((k,i)=>setTimeout(()=>setStage(f,k),i*step))};

function bouquet(){
  const P=[[50,6,'s'],[25,12,'r'],[76,11,'r'],[11,27,'s'],[89,26,'s'],[36,27,'r'],[65,27,'r'],[50,38,'s']];
  return pic('wrap','wrap')+P.map(([x,y,k],i)=>`<button class="bud ${k}" data-k="${k}" data-i="${i}" style="left:${x}%;top:${y}%" aria-label="${k=='s'?'Sunflower':'Rose'} bud ${i+1}">${pic(k=='s'?'cbsun':'cbrose','closed')}${pic(k=='s'?'bsun':'brose','bloom')}</button>`).join('');
}
const cassette=t=>`<div class="cas">${pic('cassette')}<b>${t}</b></div>`;
const deckSticker=()=>pic('k_cool','kaw dj');
const cake=()=>pic('cake','base')+[[32,5],[41,6.5],[50,7],[59,6.5],[68,5]].map(([x,b],i)=>`<button class="candle" style="left:${x}%;bottom:${100-b}%" aria-label="Candle ${i+1}">${pic('candle','lit')}${pic('candleout','smoke')}</button>`).join('');
