# Murdevrij op Render zetten

Dit is een kale statische site: alleen bestanden, geen build en geen server.

1. Zet alle bestanden uit deze map los (niet in een submap) in een GitHub-repository, bijvoorbeeld "murdevrij". Die mag privé zijn.
2. Ga naar https://dashboard.render.com, log in met GitHub en kies New > Static Site.
3. Kies de repository. Staat hij er niet bij, geef Render dan op GitHub toegang tot deze repository.
4. Build Command: leeg laten (wil Render toch iets, vul dan `echo klaar` in). Publish Directory: `.` (een punt).
5. Kies de naam, want die komt in het adres: https://<naam>.onrender.com. Klik op Deploy Static Site.

Zodra Render klaar is, kan iedereen met het adres de site openen. Elke wijziging op GitHub komt daarna vanzelf online.
