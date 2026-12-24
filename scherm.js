/* Computerscherm: maakt de letters zo groot als past, zodat de hele puzzel in beeld blijft. Hoort bij scherm.css. */
{
 const mq=matchMedia('(min-width:981px) and (min-height:500px)'),$=s=>document.querySelector(s);
 const book=$('.book'),cast=$('#cast'),regels=$('.spel')||$('.regelblok'),nav=$('.znav:not(#nav-boven)'),plek=document.createComment('nav');
 nav.before(plek);
 // zoekt van groot naar klein de eerste lettergrootte die past
 const zet=(v,max,min,past)=>{for(let k=max;k>=min;k-=.04){book.style.setProperty(v,k.toFixed(2));if(past())return true}return false};
 const links=()=>{const n=cast.children.length,rij=(cast.clientHeight-8*(n-1))/n;book.style.setProperty('--rij',rij+'px');
  zet('--kl',1.28,.72,()=>cast.scrollHeight<=cast.clientHeight)};
 const past=()=>regels.scrollHeight<=regels.clientHeight&&book.scrollHeight<=book.clientHeight;
 const rechts=()=>zet('--kr',1.25,.72,past);
 const pas=()=>{
  if(mq.matches){if(nav.parentNode!=book)book.append(nav);links();rechts()}
  else if(nav.parentNode==book)plek.after(nav);
 };
 pas();addEventListener('resize',pas);document.fonts?.ready.then(pas);
 // de uitslag, de open oplossing en de stappen van de oefenpuzzel veranderen de hoogte rechts
 const kijk=new MutationObserver(()=>{if(mq.matches)rechts()});
 for(const s of ['#ver','#stap'])if($(s))kijk.observe($(s),{childList:true,attributes:true});
 $('#spoil')?.addEventListener('toggle',()=>{if(mq.matches)rechts()});
}
