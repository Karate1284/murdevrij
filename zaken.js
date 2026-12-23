/* ===================== MURDEVRIJ: LIJST VAN ALLE ZAKEN =====================
   De homepagina en de vorige/volgende-knoppen in elke zaak lezen deze lijst.
   Nieuwe zaak klaar? Zoek de plek (huis + niveau) en vul nr, titel, sub,
   slachtoffer, bestand en id in. Een plek zonder bestand staat op de
   homepagina als "in de maak". Het id is hetzelfde als ZAAK.id in de zaak zelf. */
window.MURDEVRIJ={
 huizen:[
  {id:'spiegel',naam:'Spiegelstraat',bewoners:'Marijn',kleur:'#f7cdb8'},
  {id:'troffel',naam:'De Troffel',bewoners:'Thomas, Ting Ting, Tymen en Theo',kleur:'#f8e7a5'},
  {id:'gombert',naam:'Gombertstraat',plaats:'Zwolle',bewoners:'Lennart en Kelly',kleur:'#dccbee'},
  {id:'amstel',naam:'De Amstel',bewoners:'Peter en Rintje',kleur:'#c3e7df'},
  {id:'oker',naam:'De Oker',bewoners:'Rob en Judith',kleur:'#f4c7cf'},
  {id:'brink',naam:'Brinkstraat',bewoners:'Michiel en Sam',kleur:'#cfe0f3'},
  {id:'barentsz',naam:'Barentszstraat',bewoners:'Dionne',kleur:'#f9dcb4'},
  {id:'niekpatty',naam:'Bij Niek en Patty',bewoners:'Niek en Patty',kleur:'#d9e8bf'}
 ],
 zaken:[
  {huis:'spiegel',niveau:1,nr:1,id:'md1',bestand:'zaak1.html',titel:'Het verjaardagsfeestje',
   sub:'De taart was nog niet eens aangesneden.',slachtoffer:'Rintje'},
  {huis:'spiegel',niveau:2,nr:2,id:'md2',bestand:'zaak2.html',titel:'De gourmetavond',
   sub:'Het gourmetstel stond nog te sissen, maar niemand had nog honger.',slachtoffer:'Tymen'},
  {huis:'spiegel',niveau:3,nr:3,id:'md3',bestand:'zaak3.html',titel:'De klusdag',
   sub:'De verf was nog nat en de hamer lag niet meer op zijn plek.',slachtoffer:'Ting Ting'},
  {huis:'spiegel',niveau:4,nr:4,id:'md4',bestand:'zaak4.html',titel:'Oudejaarsavond',
   sub:'Om middernacht knalde het vuurwerk, en niemand hoorde de andere knal.',slachtoffer:'Rob'},
  {huis:'troffel',niveau:1},{huis:'troffel',niveau:2},{huis:'troffel',niveau:3},{huis:'troffel',niveau:4},
  {huis:'gombert',niveau:1,nr:9,id:'gb1',bestand:'gombert1.html',titel:'De housewarming',sub:'Iedereen had netjes de schoenen uitgedaan, maar de nieuwe vloer kreeg toch een smet.',slachtoffer:'Theo'},
  {huis:'gombert',niveau:2,nr:10,id:'gb2',bestand:'gombert2.html',titel:'De pizza-avond',sub:'Er ontbrak één pizzapunt, en later ook één gast.',slachtoffer:'Judith'},
  {huis:'gombert',niveau:3,nr:11,id:'gb3',bestand:'gombert3.html',titel:'Een weekendje Zwolle',sub:'Een gezellig logeerweekend, tot Kelly niet meer naar beneden kwam.',slachtoffer:'Kelly'},
  {huis:'gombert',niveau:4,nr:12,id:'gb4',bestand:'gombert4.html',titel:'Het kerstspel',sub:'De kerstboom stond te stralen, het spel kon beginnen, maar Lennart speelde niet meer mee.',slachtoffer:'Lennart'},
  {huis:'amstel',niveau:1},{huis:'amstel',niveau:2},{huis:'amstel',niveau:3},{huis:'amstel',niveau:4},
  {huis:'oker',niveau:1},{huis:'oker',niveau:2},{huis:'oker',niveau:3},{huis:'oker',niveau:4},
  {huis:'brink',niveau:1},{huis:'brink',niveau:2},{huis:'brink',niveau:3},{huis:'brink',niveau:4},
  {huis:'barentsz',niveau:1},{huis:'barentsz',niveau:2},{huis:'barentsz',niveau:3},{huis:'barentsz',niveau:4},
  {huis:'niekpatty',niveau:1},{huis:'niekpatty',niveau:2},{huis:'niekpatty',niveau:3},{huis:'niekpatty',niveau:4}
 ],
 niveaus:['','Makkelijk','Gemiddeld','Moeilijk','Expert'],
 // opgeloste zaken worden in de browser bewaard onder deze sleutel
 opgelostSleutel:'murdevrij-opgelost'
};
