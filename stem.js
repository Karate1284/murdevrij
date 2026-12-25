/* De verteller: speelt de fragmenten uit stemmen/stemteksten.md af (mp3's staan los in deze map).
   Blokkeert de browser geluid bij het openen, dan begint het fragment bij de eerste klik, tik of toets. */
window.STEM={
 a:new Audio(),
 // namen met een eigen fragment; de rest krijgt goed-algemeen of fout-algemeen
 namen:new Set(['dionne','judith','karen','kelly','lennard','marijn','michiel','niek','patty','rintje','rob','sam','theo','thomas','ting-ting','tymen']),
 speel(f){this.stop();this.a.src=f+'.mp3';return this.a.play()},
 stop(){clearTimeout(this.t);this.wacht?.abort();this.a.pause();this.a.muted=false},
 // bij het openen van een pagina
 open(f,klaar){
  this.speel(f).then(klaar,e=>{
   if(e.name!='NotAllowedError')return;
   this.wacht=new AbortController();
   for(const s of ['click','keydown'])addEventListener(s,()=>this.speel(f).then(klaar,()=>{}),{signal:this.wacht.signal});
  })},
 naam(s,n){const k=n.toLowerCase().replace(/ /g,'-');return s+'-'+(this.namen.has(k)?k:'algemeen')},
 // na het gejuich; het fragment start meteen gedempt, want later starten mag niet op elke telefoon
 goed(n,na=0){
  const p=this.speel(this.naam('goed',n));p.catch(()=>{});if(!na)return;
  this.a.muted=true;this.t=setTimeout(()=>{this.a.currentTime=0;this.a.muted=false;this.a.play().catch(()=>{})},na)},
 fout(n){this.speel(n?this.naam('fout',n):'fout-plek').catch(()=>{})}
};
