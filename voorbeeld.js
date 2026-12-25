/* Personages en meubels, ongewijzigd uitgeknipt uit Marijns afbeeldingen van Zaak 3 (De klusdag) en Zaak 4 (Oudejaarsavond).
 Lennard, Kelly, Patty en Niek komen van hun eigen kaartjes (map kaartjes).
   p-naam.png = portret, m-soort.png = meubel. Wat er niet in staat, houdt de oude tekening tot Marijn een afbeelding aanlevert. */
window.VB=(()=>{
 const P={Marijn:'marijn',Michiel:'michiel',Rob:'rob',Theo:'theo',Judith:'judith','Ting Ting':'ting',Thomas:'thomas',Tymen:'tymen',Rintje:'rintje',Lennard:'lennard',Kelly:'kelly',Patty:'patty',Niek:'niek'};
 const M={}; // meubels staan nog niet op de site
 // soort op de pagina -> uitgeknipt meubel; barkrukken krijgen dezelfde stoel, want "een stoel" in de aanwijzingen telt ze mee
 const ZELFDE={barkruk:'stoel'};
 const id=n=>'vb-'+n.replace(/ /g,'');
 // elke afbeelding staat een keer verborgen op de pagina, zodat het bord bij elke klik niet opnieuw laadt
 document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${
  Object.values(P).map(p=>`<symbol id="${id('p-'+p)}" viewBox="0 0 100 100"><image href="p-${p}.png" width="100" height="100"/></symbol>`).join('')}${
  Object.entries(M).map(([m,[w,h]])=>`<symbol id="${id('m-'+m)}" viewBox="0 0 ${w} ${h}"><image href="m-${m}.png" width="${w}" height="${h}"/></symbol>`).join('')}</svg>`);
 return{
  // Jan Peter heeft nog geen kaartje: een neutraal silhouet, tot p-janpeter.png er is en hierboven in P staat
  gezicht:n=>n=='Jan Peter'&&!P[n]?'<circle cx="50" cy="42" r="19" fill="#8f887c"/><path d="M14 100c0-24 15-35 36-35s36 11 36 35z" fill="#8f887c"/>':P[n]?`<use href="#${id('p-'+P[n])}" width="100" height="100"/>`:'',
  meubel(t,x,y,w,h,v){
   let m=ZELFDE[t]||t;
   if(t=='tafel')m=w>h?'feesttafel':'eettafel';                 // zaak 3 en 4
   if(t=='barbecue'&&window.VUURKORF)m='vuurkorf';               // in zaak 4 heet dit vakje de vuurkorf
   if(!M[m]||(t=='eettafel'&&w!=h))return'';                     // lange eettafels staan niet op de voorbeelden
   const [mw,mh]=M[m],s=Math.min(.45,(w-8)/mw,(h-6)/mh),bw=mw*s,bh=mh*s,bx=x+(w-bw)/2,by=y+(h-bh)/2;
   return`<use href="#${id('m-'+m)}" x="${bx}" y="${by}" width="${bw}" height="${bh}"/>`+(window.KERST?.versier?.(m,bx,by,bw,bh,v|0)||'')}
 }})();
