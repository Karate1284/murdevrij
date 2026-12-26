/* Gedeeld door alle puzzelpagina's: stoelen, tafels van bovenaf en het gejuich. */
window.SPEL={
 // alle stoelen zien er hetzelfde uit: de rode stoel uit puzzel 1
 stoelen:new Set(['stoel','tuinstoel','barkruk','kruk']),
 // tafels, van bovenaf gezien. Geeft '' terug als t geen tafel van een vakje is.
 tafel(t,cx,cy){
  const o='stroke="#3b2d30" stroke-width="2"',blad=(w,h,r)=>`<rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" rx="${r}" fill="#b07a4b"/><rect x="${cx-w/2+5}" y="${cy-h/2+5}" width="${w-10}" height="${h-10}" rx="${r-3}" fill="#c98f5c" stroke="none"/><path d="M${cx-w/2+9} ${cy-h/6}h${w-18}M${cx-w/2+9} ${cy+h/6}h${w-18}" stroke="#b07a4b" stroke-width="1.5"/>`,
   bord=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="#fff"/><circle cx="${x}" cy="${y}" r="5" fill="#f2e6d2" stroke-width="1"/>`;
  if(t=='eettafel')return`<g ${o}>${blad(66,60,8)}${bord(cx-18,cy-14)}${bord(cx+18,cy-14)}${bord(cx-18,cy+14)}${bord(cx+18,cy+14)}</g>`;
  if(t=='salontafel')return`<g ${o}>${blad(60,38,14)}<rect x="${cx-18}" y="${cy-8}" width="15" height="19" rx="1" fill="#7aa3d4" transform="rotate(-12 ${cx-10} ${cy})"/><circle cx="${cx+14}" cy="${cy}" r="7" fill="#fff"/><circle cx="${cx+14}" cy="${cy}" r="4.5" fill="#7a4a2b" stroke="none"/></g>`;
  if(t=='bureau')return`<g ${o}>${blad(66,48,5)}<rect x="${cx-15}" y="${cy-17}" width="30" height="13" rx="2" fill="#3a3f4f"/><rect x="${cx-15}" y="${cy-3}" width="30" height="15" rx="2" fill="#dfe3e6"/><path d="M${cx-11} ${cy+1}h22M${cx-11} ${cy+5}h22" stroke="#8d8189" stroke-width="1.5"/><circle cx="${cx+24}" cy="${cy-11}" r="6" fill="#f7d35c"/></g>`;
  return''},
 // juichend publiek met applaus en een vrolijk deuntje, zonder geluidsbestand
 juich(ctx){
  if(!ctx)window.SCORE?.gewonnen();
  try{
   ctx=ctx||(this.ctx??=new (window.AudioContext||window.webkitAudioContext)());ctx.resume?.();
   const t0=ctx.currentTime+.03,uit=ctx.createGain(),lim=ctx.createDynamicsCompressor();uit.gain.value=.55;uit.connect(lim);lim.connect(ctx.destination);
   const ruis=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),d=ruis.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   const env=(g,p)=>{g.gain.setValueAtTime(.0001,t0);for(const [t,v] of p)g.gain.linearRampToValueAtTime(v,t0+t)};
   const band=(f,q)=>{const b=ctx.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=q;return b};
   for(const [f,v] of [[900,.5],[2100,.22]]){const s=ctx.createBufferSource(),b=band(f,.8),g=ctx.createGain();s.buffer=ruis;env(g,[[.25,v],[1.6,v*.8],[3.6,.0001]]);s.connect(b).connect(g).connect(uit);s.start(t0);s.stop(t0+3.7)}
   for(let i=0;i<16;i++){const s=ctx.createOscillator(),b=band(750+Math.random()*500,2.5),g=ctx.createGain(),w=Math.random()*.5,f=190+Math.random()*260;s.type='sawtooth';
    s.frequency.setValueAtTime(f,t0+w);s.frequency.linearRampToValueAtTime(f*1.55,t0+w+.5);s.frequency.linearRampToValueAtTime(f*1.25,t0+w+2);
    g.gain.setValueAtTime(.0001,t0+w);g.gain.linearRampToValueAtTime(.1,t0+w+.25);g.gain.linearRampToValueAtTime(.0001,t0+w+1.5+Math.random());s.connect(b).connect(g).connect(uit);s.start(t0+w);s.stop(t0+w+2.7)}
   for(let i=0;i<110;i++){const s=ctx.createBufferSource(),b=band(1100+Math.random()*1500,1.5),g=ctx.createGain(),w=.2+Math.random()*3;s.buffer=ruis;
    g.gain.setValueAtTime(.5*(1-w/4),t0+w);g.gain.exponentialRampToValueAtTime(.001,t0+w+.07);s.connect(b).connect(g).connect(uit);s.start(t0+w,Math.random()*3,.08)}
   [[523,0],[659,.13],[784,.26],[1047,.39],[784,.6],[1047,.73]].forEach(([f,w],i)=>{const s=ctx.createOscillator(),g=ctx.createGain(),l=i==5?.9:.16;s.type='triangle';s.frequency.value=f;
    g.gain.setValueAtTime(.0001,t0+w);g.gain.linearRampToValueAtTime(.35,t0+w+.015);g.gain.exponentialRampToValueAtTime(.001,t0+w+l);s.connect(g).connect(uit);s.start(t0+w);s.stop(t0+w+l)});
  }catch(e){}}
};
// naam en punten voor het scorebord, op elke pagina die spel.js laadt
document.head.append(Object.assign(document.createElement('script'),{src:'scorebord.js'}));
