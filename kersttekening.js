/* Kerstversiering voor de kerstpuzzels: gedekte kersttafels, kerstboom, cadeaus, sneeuw en lichtjes.
   De gewone meubels, stoelen en het gejuich komen uit de puzzelpagina zelf en uit spel.js. */
window.KERST=(()=>{
 const o='stroke="#3b2d30" stroke-width="2"',LAMP=['#d9483b','#f7d35c','#3d8a4f','#5b88bf','#f08a3c'];
 const kaars=(x,y,k='#fff8e6')=>`<circle cx="${x}" cy="${y}" r="5.5" fill="${k}" stroke-width="1.5"/><path d="M${x} ${y+2.5}q-4-3 0-7.500q4 4.5 0 7.500z" fill="#f08a3c" stroke="none"/>`;
 const bal=(x,y,k,r=4.5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${k}" stroke-width="1.3"/><circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.28}" fill="#fff" stroke="none"/>`;
 const rondom=(n,r,f)=>Array.from({length:n},(_,i)=>f(r*Math.cos(i*2*Math.PI/n),r*Math.sin(i*2*Math.PI/n),i)).join('');
 // middenstukken voor op tafel, van bovenaf gezien
 const MIDDEN=[
  // krans met een kaars in het midden
  (x,y)=>`<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="#3b2d30" stroke-width="8"/><circle cx="${x}" cy="${y}" r="10" fill="none" stroke="#3d8a4f" stroke-width="5.5"/>${rondom(6,10,(a,b,i)=>`<circle cx="${x+a}" cy="${y+b}" r="2" fill="${i%2?'#f7d35c':'#d9483b'}" stroke="none"/>`)}${kaars(x,y)}`,
  // kerststukje met hulst en twee kaarsen
  (x,y)=>`<path d="M${x-14} ${y}q5-9 14-7q9-2 14 7q-5 9-14 7q-9 2-14-7z" fill="#3d8a4f" stroke-width="1.5"/>${kaars(x-6,y,'#e8655a')}${kaars(x+6,y,'#e8655a')}<circle cx="${x-1.5}" cy="${y+5}" r="2.2" fill="#f7d35c" stroke="none"/><circle cx="${x+2}" cy="${y-5}" r="2.2" fill="#f7d35c" stroke="none"/>`,
  // schaal met kerstballen
  (x,y)=>`<circle cx="${x}" cy="${y}" r="12" fill="#f6efe2" stroke-width="1.5"/>${bal(x-4.5,y-3,'#d9483b')}${bal(x+4.5,y-3,'#f0b93a')}${bal(x,y+4.5,'#3d8a4f')}`,
  // klein kerstboompje van bovenaf, met ster
  (x,y)=>`<path d="${Array.from({length:16},(_,i)=>{const r=i%2?8:13,a=i*Math.PI/8;return(i?'L':'M')+(x+r*Math.cos(a)).toFixed(1)+' '+(y+r*Math.sin(a)).toFixed(1)}).join('')}Z" fill="#3d8a4f" stroke-width="1.5"/>${rondom(5,8,(a,b,i)=>`<circle cx="${x+a}" cy="${y+b}" r="1.8" fill="${LAMP[i]}" stroke="none"/>`)}<circle cx="${x}" cy="${y}" r="3" fill="#f7d35c" stroke-width="1"/>`];
 const bord=(x,y,k)=>`<circle cx="${x}" cy="${y}" r="8.5" fill="#fff"/><circle cx="${x}" cy="${y}" r="5.5" fill="none" stroke="${k}" stroke-width="1.5"/><path d="M${x-3} ${y-3}l6 6M${x+3} ${y-3}l-6 6" stroke="${k}" stroke-width="2.5"/>`;
 const LOPER=[['#c0392b','#f0d9a0'],['#2f7a45','#f0d9a0'],['#f6efe2','#c0392b']];
 function eettafel(x,y,w,h,v){
  const S=84,lang=h>w,n=Math.round(Math.max(w,h)/S),cx=x+w/2,cy=y+h/2,[lk,rk]=LOPER[v%3],bk=lk=='#f6efe2'?'#c0392b':lk;let s='';
  s+=`<rect x="${x+9}" y="${y+12}" width="${w-18}" height="${h-24}" rx="8" fill="#b07a4b"/><rect x="${x+14}" y="${y+17}" width="${w-28}" height="${h-34}" rx="5" fill="#c98f5c" stroke="none"/>`;
  s+=lang?`<rect x="${cx-9}" y="${y+12}" width="18" height="${h-24}" fill="${lk}" stroke="${rk}" stroke-width="1.5"/>`:`<rect x="${x+9}" y="${cy-9}" width="${w-18}" height="18" fill="${lk}" stroke="${rk}" stroke-width="1.5"/>`;
  for(let i=0;i<n;i++){const mx=lang?cx:x+S*i+S/2,my=lang?y+S*i+S/2:cy;
   for(const a of [-1,1])for(const b of [-1,1])s+=bord(mx+a*21,my+b*(lang?21:17),bk);
   s+=MIDDEN[(v+i)%4](mx,my)}
  return`<g ${o}>${s}</g>`}
 const salon=(cx,cy,v)=>`<g ${o}><rect x="${cx-32}" y="${cy-21}" width="64" height="42" rx="14" fill="#b07a4b"/><rect x="${cx-27}" y="${cy-16}" width="54" height="32" rx="10" fill="#c98f5c" stroke="none"/>${MIDDEN[v%4](cx-9,cy)}<circle cx="${cx+16}" cy="${cy-4}" r="7" fill="#d9483b"/><circle cx="${cx+16}" cy="${cy-4}" r="4.5" fill="#6b3d22" stroke="none"/><circle cx="${cx+15}" cy="${cy-5}" r="2" fill="#fff" stroke="none"/><path d="M${cx+13} ${cy+9}h8" stroke="#e8655a" stroke-width="4"/></g>`;
 const pak=(x,y,w,h,k,l)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${k}"/><path d="M${x+w/2} ${y+1}v${h-2}M${x+1} ${y+h/2}h${w-2}" stroke="${l}" stroke-width="4"/><path d="M${x+w/2} ${y}q-9-9-9-2q0 3 9 2q9 1 9-2q0-7-9 2z" fill="${l}" stroke-width="1.5"/>`;
 function icon(t,x,y,w,h,v){
  const cx=x+w/2,cy=y+h/2;
  switch(t){
  case'eettafel':return eettafel(x,y,w,h,v);
  case'salontafel':return salon(cx,cy,v);
  case'bureau':return SPEL.tafel('bureau',cx,cy)+`<g ${o}>${kaars(cx-25,cy+13,'#e8655a')}${bal(cx+25,cy+13,'#3d8a4f')}</g>`;
  case'kerstboom':return`<g ${o}><rect x="${cx-5}" y="${cy+20}" width="10" height="9" fill="#8a5a33"/><path d="M${cx-11} ${cy+28}h22l-3 9h-16z" fill="#c0392b"/><path d="M${cx} ${cy-31}l13 18h-6l12 17h-7l15 19h-54l15-19h-7l12-17h-6z" fill="#3d8a4f" stroke-linejoin="round"/><path d="M${cx-9} ${cy-9}q10 6 17-2M${cx-14} ${cy+9}q15 7 27-3" fill="none" stroke="#f7d35c" stroke-width="2"/>${bal(cx-3,cy-14,'#d9483b',3.5)}${bal(cx-7,cy+2,'#f0b93a',3.5)}${bal(cx+8,cy+3,'#d9483b',3.5)}${bal(cx-16,cy+17,'#5b88bf',3.5)}${bal(cx,cy+16,'#d9483b',3.5)}${bal(cx+16,cy+17,'#f0b93a',3.5)}<path d="M${cx} ${cy-39}l2.6 5.4 6 .8-4.4 4.100 1.100 5.900-5.300-2.900-5.300 2.900 1.100-5.900-4.4-4.100 6-.8z" fill="#f7d35c" stroke-width="1.5"/></g>`;
  case'stapelcadeaus':return`<g ${o}>${pak(cx-31,cy-2,32,30,'#c0392b','#f7d35c')}${pak(cx+3,cy+4,27,24,'#3d8a4f','#fff')}${pak(cx-17,cy-26,28,22,'#5b88bf','#f6efe2')}</g>`;
  case'sneeuwpop':return`<g ${o}><path d="M${cx-17} ${cy+4}l-13-11M${cx+17} ${cy+4}l13-11" stroke="#6e4627" stroke-width="3" stroke-linecap="round"/><circle cx="${cx}" cy="${cy+15}" r="19" fill="#fff"/><circle cx="${cx}" cy="${cy-12}" r="13" fill="#fff"/><path d="M${cx-12} ${cy-3}q12 8 24 0l1 6q-13 7-26 0z" fill="#d9483b"/><path d="M${cx+5} ${cy+2}l3 14h7l-3-15z" fill="#d9483b"/><rect x="${cx-10}" y="${cy-37}" width="20" height="14" rx="1" fill="#2f2b2e"/><path d="M${cx-16} ${cy-23}h32" stroke-width="4" stroke-linecap="round"/><path d="M${cx-10} ${cy-27}h20" stroke="#d9483b" stroke-width="3"/><g fill="#2b2023" stroke="none"><circle cx="${cx-5}" cy="${cy-14}" r="1.8"/><circle cx="${cx+5}" cy="${cy-14}" r="1.8"/><circle cx="${cx-3}" cy="${cy+12}" r="2"/><circle cx="${cx-3}" cy="${cy+21}" r="2"/></g><path d="M${cx} ${cy-11}l11 3-11 1z" fill="#f08a3c" stroke-width="1"/></g>`;
  case'vuurkorf':return`<g ${o}><path d="M${cx-14} ${cy+22}l-5 9M${cx+14} ${cy+22}l5 9" stroke-width="4"/><path d="M${cx} ${cy-32}q17 15 14 30q-3 12-14 12q-11 0-14-12q0-8 6-13q1 6 4 7q-3-13 4-24z" fill="#f08a3c"/><path d="M${cx} ${cy-10}q8 8 5 15q-5 5-10 0q-2-7 5-15z" fill="#f7d35c" stroke="none"/><path d="M${cx-23} ${cy+2}h46l-6 21h-34z" fill="#4a4448" fill-opacity=".9"/><path d="M${cx-11} ${cy+3}l3 19M${cx} ${cy+3}v19M${cx+11} ${cy+3}l-3 19" stroke="#f08a3c"/></g>`;
  case'rendier':return`<g ${o}><path d="M${cx-9} ${cy-14}q-15-2-14-17M${cx-18} ${cy-18}l-9-3M${cx+9} ${cy-14}q15-2 14-17M${cx+18} ${cy-18}l9-3" fill="none" stroke="#6e4627" stroke-width="4" stroke-linecap="round"/><ellipse cx="${cx-19}" cy="${cy-5}" rx="8" ry="4.5" fill="#a5713f"/><ellipse cx="${cx+19}" cy="${cy-5}" rx="8" ry="4.5" fill="#a5713f"/><path d="M${cx-14} ${cy-8}q14-15 28 0q1 15-4 26q-10 12-20 0q-5-11-4-26z" fill="#b9814b"/><ellipse cx="${cx}" cy="${cy+17}" rx="11" ry="9" fill="#e3c49a"/><circle cx="${cx}" cy="${cy+12}" r="5.5" fill="#d9483b"/><g fill="#2b2023" stroke="none"><circle cx="${cx-6}" cy="${cy-2}" r="2.4"/><circle cx="${cx+6}" cy="${cy-2}" r="2.4"/></g><path d="M${cx-4} ${cy+21}q4 3 8 0" fill="none" stroke-width="1.5"/></g>`;
  case'slee':return`<g ${o}><path d="M${cx-30} ${cy+20}h50q13 0 11-13" fill="none" stroke-width="6" stroke-linecap="round"/><path d="M${cx-30} ${cy+20}h50q13 0 11-13" fill="none" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/><path d="M${cx-18} ${cy+4}v14M${cx+12} ${cy+4}v14" stroke-width="4"/><rect x="${cx-31}" y="${cy-6}" width="54" height="10" rx="3" fill="#c98f5c"/><path d="M${cx-31} ${cy-1}h54" stroke="#8a5a33" stroke-width="1.5"/><path d="M${cx+23} ${cy-1}q12-6 9-22" fill="none" stroke="#8a5a33" stroke-width="2.5"/></g>`}
  return''}
 // lampjessnoer: hangt in bogen, met een gekleurd lampje onder elke boog
 const snoer=(x,y,b,n,d)=>{let p=`M${x} ${y}`,l='';for(let i=0;i<n;i++){p+=`q${b/2} ${d*2} ${b} 0`;const lx=x+b*i+b/2,ly=y+d+4,k=LAMP[i%5];l+=`<circle cx="${lx}" cy="${ly}" r="7" fill="${k}" opacity=".25"/><circle cx="${lx}" cy="${ly}" r="3.6" fill="${k}" stroke="#3b2d30" stroke-width="1"/>`}return`<path d="${p}" fill="none" stroke="#2f5a3a" stroke-width="2"/>${l}`};
 return{icon,
  // lichtjes langs de bovenmuren van het huis
  lichtjes(Z,S,X,Y,binnen){let s='';for(let r=0;r<Z.N;r++)for(let c=0;c<Z.N;c++)if(binnen(r,c)&&!binnen(r-1,c))s+=snoer(X+c*S,Y+r*S+4,S/3,3,4);return`<g pointer-events="none">${s}</g>`},
  // sneeuw op het gras
  sneeuw(Z,S,X,Y,room){let s='';for(let r=0;r<Z.N;r++)for(let c=0;c<Z.N;c++)if(Z.kamers[room(r,c)]?.buiten==1){const x=X+c*S,y=Y+r*S;s+=`<path d="M${x+6} ${y+34}q10-12 22-5q12-5 18 5zM${x+42} ${y+76}q8-11 19-5q12-3 16 5z" fill="#fff" opacity=".9"/><g fill="#fff"><circle cx="${x+66}" cy="${y+38}" r="3"/><circle cx="${x+14}" cy="${y+58}" r="3"/><circle cx="${x+48}" cy="${y+12}" r="2.5"/></g>`}return s},
  slinger:()=>`<svg viewBox="0 0 520 36" preserveAspectRatio="xMidYMin slice">${snoer(0,6,52,10,9)}</svg>`}
})();
