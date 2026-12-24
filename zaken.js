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
  {id:'niekpatty',naam:'Bij Niek en Patty',bewoners:'Niek en Patty',kleur:'#d9e8bf'},
  {id:'barentsz',naam:'Barentszstraat',bewoners:'Dionne',kleur:'#f9dcb4'}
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
  {huis:'troffel',niveau:1,nr:5,id:'md5',bestand:'zaak5.html',titel:"Het huiswerkuurtje",sub:"De som was bijna af, maar er klopte iets heel anders niet.",slachtoffer:"Theo"},
  {huis:'troffel',niveau:2,nr:6,id:'md6',bestand:'zaak6.html',titel:"Pannenkoekenzondag",sub:"De stroop liep over tafel, en toen bleef het bakken ineens stil.",slachtoffer:"Thomas"},
  {huis:'troffel',niveau:3,nr:7,id:'md7',bestand:'zaak7.html',titel:"Het kerstdiner",sub:"De kalkoen was perfect gaar, maar één gast haalde het toetje niet.",slachtoffer:"Marijn"},
  {huis:'troffel',niveau:4,nr:8,id:'md8',bestand:'zaak8.html',titel:"Het logeerweekend",sub:"Alle bedden waren bezet, maar niet iedereen werd wakker.",slachtoffer:"Rintje"},
  {huis:'gombert',niveau:1,nr:9,id:'gb1',bestand:'gombert1.html',titel:'De housewarming',sub:'Iedereen had netjes de schoenen uitgedaan, maar de nieuwe vloer kreeg toch een smet.',slachtoffer:'Theo'},
  {huis:'gombert',niveau:2,nr:10,id:'gb2',bestand:'gombert2.html',titel:'De pizza-avond',sub:'Er ontbrak één pizzapunt, en later ook één gast.',slachtoffer:'Judith'},
  {huis:'gombert',niveau:3,nr:11,id:'gb3',bestand:'gombert3.html',titel:'Een weekendje Zwolle',sub:'Een gezellig logeerweekend, tot Kelly niet meer naar beneden kwam.',slachtoffer:'Kelly'},
  {huis:'gombert',niveau:4,nr:12,id:'gb4',bestand:'gombert4.html',titel:'Het kerstspel',sub:'De kerstboom stond te stralen, het spel kon beginnen, maar Lennart speelde niet meer mee.',slachtoffer:'Lennart'},
  {huis:'amstel',niveau:1,nr:13,id:'md13',bestand:'zaak13.html',titel:"Koffie met gebak",sub:"Er was gebak voor vier, en ineens bleef er een punt over.",slachtoffer:"Marijn"},
  {huis:'amstel',niveau:2,nr:14,id:'md14',bestand:'zaak14.html',titel:"Verjaardag in de kring",sub:"De kring was rond, tot er één stoel leeg bleef.",slachtoffer:"Judith"},
  {huis:'amstel',niveau:3,nr:15,id:'md15',bestand:'zaak15.html',titel:"Bootjes kijken aan de Amstel",sub:"Iedereen keek naar het water, en dus zag niemand wat er binnen gebeurde.",slachtoffer:"Rob"},
  {huis:'amstel',niveau:4,nr:16,id:'md16',bestand:'zaak16.html',titel:"De familiereünie",sub:"Op de groepsfoto stond iedereen nog lachend naast elkaar.",slachtoffer:"Thomas"},
  {huis:'oker',niveau:1,nr:17,id:'md17',bestand:'zaak17.html',titel:"De zondagse brunch",sub:"De eitjes waren zacht gekookt, de sfeer was dat niet.",slachtoffer:"Rintje"},
  {huis:'oker',niveau:2,nr:18,id:'md18',bestand:'zaak18.html',titel:"De barbecue",sub:"De worstjes waren zwart, maar dat was niet het ergste.",slachtoffer:"Ting Ting"},
  {huis:'oker',niveau:3,nr:19,id:'md19',bestand:'zaak19.html',titel:"Sinterklaasavond",sub:"Er werd hard op de deur gebonsd, en in de zak zat geen cadeau.",slachtoffer:"Sam"},
  {huis:'oker',niveau:4,nr:20,id:'md20',bestand:'zaak20.html',titel:"De paasbrunch",sub:"Alle eieren waren gevonden, en toen vonden ze nog iets.",slachtoffer:"Tymen"},
  {huis:'brink',niveau:1,nr:21,id:'md21',bestand:'zaak21.html',titel:"Het buurtfeest",sub:"De hele straat was uitgenodigd, dus ook de moordenaar.",slachtoffer:"Kelly"},
  {huis:'brink',niveau:2,nr:22,id:'md22',bestand:'zaak22.html',titel:"De spelletjesavond",sub:"Iemand kon wel heel slecht tegen zijn verlies.",slachtoffer:"Niek"},
  {huis:'brink',niveau:3,nr:23,id:'md23',bestand:'zaak23.html',titel:"De verhuizing",sub:"Alles paste in de bus, behalve het geheim van de laatste doos.",slachtoffer:"Sam"},
  {huis:'brink',niveau:4,nr:24,id:'md24',bestand:'zaak24.html',titel:"Het tuinfeest",sub:"De lampjes gingen aan, en één gast ging uit.",slachtoffer:"Michiel"},
  {huis:'niekpatty',niveau:1,nr:25,id:'md25',bestand:'zaak25.html',titel:"De koffieochtend",sub:"De koffie was sterk, maar het alibi was slap.",slachtoffer:"Lennart"},
  {huis:'niekpatty',niveau:2,nr:26,id:'md26',bestand:'zaak26.html',titel:"De kaartavond",sub:"Iemand speelde vals, en iemand anders kwam daarachter.",slachtoffer:"Rob"},
  {huis:'niekpatty',niveau:3,nr:27,id:'md27',bestand:'zaak27.html',titel:"De nieuwjaarsborrel",sub:"De goede voornemens hielden nog geen uur stand.",slachtoffer:"Patty"},
  {huis:'niekpatty',niveau:4,nr:28,id:'md28',bestand:'zaak28.html',titel:"De receptie",sub:"Er werden veel handen geschud, en één daarvan was niet schoon.",slachtoffer:"Niek"},
  {huis:'barentsz',niveau:1,nr:29,id:'md29',bestand:'zaak29.html',titel:"De koffiemiddag",sub:"Het koekje bij de koffie bleef onaangeroerd liggen.",slachtoffer:"Kelly"},
  {huis:'barentsz',niveau:2,nr:30,id:'md30',bestand:'zaak30.html',titel:"Het kinderfeestje",sub:"De ballonnen knapten één voor één, en niemand schrok nog van een knal.",slachtoffer:"Peter"},
  {huis:'barentsz',niveau:3,nr:31,id:'md31',bestand:'zaak31.html',titel:"De buurtbarbecue",sub:"De hele buurt rook het vlees, maar niemand rook onraad.",slachtoffer:"Michiel"},
  {huis:'barentsz',niveau:4,nr:32,id:'md32',bestand:'zaak32.html',titel:"De lange tafel",sub:"Er was voor iedereen gedekt, maar één bord bleef leeg.",slachtoffer:"Dionne"}
 ],
 niveaus:['','Makkelijk','Gemiddeld','Moeilijk','Expert'],
 // opgeloste zaken worden in de browser bewaard onder deze sleutel
 opgelostSleutel:'murdevrij-opgelost'
};
// volgorde in het boek en van de vorige/volgende-knoppen: van makkelijk naar moeilijk, per niveau in huisvolgorde
window.MURDEVRIJ.zaken.sort((a,b)=>a.niveau-b.niveau);
// het nummer dat spelers zien: puzzel 1 t/m 32 in deze volgorde (nr blijft het zaaknummer uit de prompts)
window.MURDEVRIJ.zaken.forEach((z,i)=>z.puzzel=i+1);
