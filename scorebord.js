/* Spelersnaam en punten voor alle puzzels. spel.js laadt dit bestand op elke puzzelpagina.
   Elke opgeloste puzzel telt één keer per naam. Punten: makkelijk 1, gemiddeld 2, moeilijk 3, expert 4.
   GEDEELD is het adres van de Firebase Realtime Database. Leeg = scores blijven op dit apparaat.
   De regels voor de database staan in scorebord-regels.json. */
window.SCORE={
 GEDEELD:'',
 lees(k,leeg){try{return JSON.parse(localStorage.getItem(k))??leeg}catch(e){return leeg}},
 zet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
 get naam(){return this.lees('murdevrij-speler','')},
 // scores: {sleutel van de naam: {puzzel-id: {n: naam, t: tijdstip}}}
 get scores(){return this.lees('murdevrij-scores',{})},
 schoon:n=>String(n).replace(/[.#$\[\]\/\u0000-\u001f\u007f]/g,'').replace(/\s+/g,' ').trim().slice(0,20).trim(),
 sleutel:n=>n.toLowerCase(),
 esc:s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),

 // punten per puzzel-id; onbekende ids tellen niet mee
 punten(id){
  const m=/^murdle(\d+)$/.exec(id);if(m)return +m[1]<=3?1:+m[1]<=6?2:+m[1]<=9?3:+m[1]==10?4:0;
  const M=window.MURDEVRIJ||{};return [...(M.zaken||[]),...(M.kerst||[])].find(z=>z.id==id)?.niveau||0},
 // welke puzzel staat er op deze pagina?
 hier(){
  const b=location.pathname.split('/').pop().replace(/\.html$/,'');
  if(b=='murdle-puzzel'){const L=window.MURDLES||[];return L[Math.min(L.length,Math.max(1,parseInt(new URLSearchParams(location.search).get('nr'))||1))-1]?.id}
  const M=window.MURDEVRIJ||{};return [...(M.zaken||[]),...(M.kerst||[])].find(z=>z.bestand==b+'.html')?.id},

 bij(id){
  const n=this.naam,p=this.punten(id);if(!n||!p)return;
  const s=this.scores,k=this.sleutel(n),mijn=s[k]??={};
  if(mijn[id]){this.meld(`${n}, deze puzzel telde al mee.`);return}
  mijn[id]={n,t:Date.now()};this.zet('murdevrij-scores',s);
  this.sync().then(alle=>{const eerder=alle[k]?.[id];
   this.meld(eerder&&eerder.t<mijn[id].t?`${n}, deze puzzel telde al mee.`:`+${p} ${p==1?'punt':'punten'} voor ${n}!`)})},
 gewonnen(){const id=this.hier();if(!id)return;if(this.naam)this.bij(id);else this.vraag(()=>this.bij(id))},

 // samenvoegen: per naam en puzzel telt de eerste keer
 voeg(a,b){const u=structuredClone(a);for(const k in b)for(const id in b[k]){const x=b[k][id];if(typeof x?.t!='number')continue;const o=(u[k]??={})[id];if(!o||x.t<o.t)u[k][id]=x}return u},
 fout:false,
 // haalt de gedeelde scores op en stuurt wat daar nog niet staat
 async sync(){
  const hier=this.scores;if(!this.GEDEELD)return hier;
  const u=this.GEDEELD.replace(/\/+$/,'')+'/scores',tijd=()=>AbortSignal.timeout(8000);
  try{
   const r=await fetch(u+'.json',{signal:tijd()});if(!r.ok)throw r.status;
   const daar=await r.json()||{};this.fout=false;
   await Promise.all(Object.entries(hier).flatMap(([k,p])=>Object.entries(p).filter(([id])=>!daar[k]?.[id]).map(async([id,x])=>{
    const w=await fetch(`${u}/${encodeURIComponent(k)}/${id}.json`,{method:'PUT',body:JSON.stringify(x),signal:tijd()});if(!w.ok)this.fout=true})));
   // wat gedeeld is, gaat voor
   const uit=this.voeg({},hier);for(const k in daar)uit[k]={...uit[k],...daar[k]};return this.voeg({},uit);
  }catch(e){this.fout=true;return hier}},

 stijl(){
  if(document.getElementById('score-stijl'))return;
  document.head.insertAdjacentHTML('beforeend',`<style id="score-stijl">
.sc-d{border:0;border-radius:14px;padding:24px;width:min(400px,calc(100vw - 32px));background:#fbf6ec;color:#2b2023;font:17px/1.4 Nunito,system-ui,sans-serif;box-shadow:0 18px 50px rgba(40,20,20,.45)}
.sc-d::backdrop{background:rgba(43,32,35,.6)}
.sc-d h2{font:900 26px/1.1 Nunito,system-ui,sans-serif;color:#5e1630;margin:0 0 6px}.sc-d p{margin:0 0 14px}
.sc-d label{font-weight:800;display:block}
.sc-d input{display:block;width:100%;min-height:50px;margin:4px 0 14px;padding:0 12px;font:18px Nunito,system-ui,sans-serif;color:inherit;border:2px solid #b9aea2;border-radius:10px;background:#fff}
.sc-d button{font:800 16px Nunito,system-ui,sans-serif;min-height:48px;padding:0 18px;border:0;border-radius:10px;cursor:pointer;background:#e0a526;color:#3b2300}
.sc-d button.z{background:transparent;color:#2b2023;box-shadow:inset 0 0 0 2px #b9aea2}
.sc-r{display:flex;flex-wrap:wrap;gap:8px}.sc-n:not(:empty){margin:0 0 14px}
.sc-d :focus-visible{outline:3px solid #e0a526;outline-offset:2px}
.sc-m{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;max-width:calc(100vw - 32px);background:#2d7a3e;color:#fff;font:800 19px/1.3 Nunito,system-ui,sans-serif;padding:14px 22px;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.3)}
.sc-m a{color:#fff}</style>`)},
 meld(t){
  this.stijl();document.querySelector('.sc-m')?.remove();const d=document.createElement('div');d.className='sc-m';d.setAttribute('role','status');
  d.innerHTML=this.esc(t)+' <a href="scorebord.html">Scorebord</a>';document.body.append(d);setTimeout(()=>d.remove(),8000)},
 // vraagt wie er speelt; klaar wordt aangeroepen als er een naam is
 vraag(klaar){
  this.stijl();const d=document.createElement('dialog'),namen=Object.values(this.scores).map(p=>Object.values(p)[0]?.n).filter(Boolean);d.className='sc-d';
  d.innerHTML=`<form><h2>Wie speelt er?</h2><p>Je punten komen onder deze naam op het scorebord. Gebruik steeds dezelfde naam.</p>
<div class="sc-r sc-n">${namen.map(n=>`<button type="button" class="z" data-n="${this.esc(n)}">${this.esc(n)}</button>`).join('')}</div>
<label>Je naam<input name="n" maxlength="20" autocomplete="nickname" value="${this.esc(this.naam)}" required></label>
<div class="sc-r"><button>Opslaan</button><button type="button" class="z" data-weg>Zonder punten spelen</button></div></form>`;
  const kies=n=>{n=this.schoon(n);if(!n)return;
   this.zet('murdevrij-speler',Object.values(this.scores[this.sleutel(n)]||{})[0]?.n||n);d.close();klaar?.();document.dispatchEvent(new Event('speler'))};
  d.querySelector('form').addEventListener('submit',e=>{e.preventDefault();kies(d.querySelector('input').value)});
  d.addEventListener('click',e=>{const b=e.target.closest('button');if(b?.dataset.n)kies(b.dataset.n);if(b&&'weg'in b.dataset)d.close()});
  d.addEventListener('close',()=>{try{sessionStorage.setItem('murdevrij-gevraagd','1')}catch(e){}d.remove()});
  document.body.append(d);d.showModal()},
 // regel met de huidige speler, op de homepagina, het Murdle-overzicht en het scorebord
 toonSpeler(el){
  const t=()=>{el.innerHTML=this.naam?`Je speelt als <b>${this.esc(this.naam)}</b>. <button type="button">Andere speler</button>`:'<button type="button">Vul je naam in voor het scorebord</button>'};
  t();document.addEventListener('speler',t);el.addEventListener('click',e=>{if(e.target.closest('button'))this.vraag()})},
 start(){
  const el=document.getElementById('speler');if(el)this.toonSpeler(el);
  let al=false;try{al=sessionStorage.getItem('murdevrij-gevraagd')}catch(e){}
  if(this.hier()&&!this.naam&&!al)this.vraag()}
};
document.readyState=='loading'?document.addEventListener('DOMContentLoaded',()=>SCORE.start()):SCORE.start();
