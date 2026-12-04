# Starttoets oefenen — één echte vraag per toetsmodule

Kleine web-app waarop aspirant-studenten hun start- of ijkingstoets kiezen, daarna een module van
die toets (wiskunde, chemie, taal, …), en een echte meerkeuzevraag uit de meest recente toets oplossen. Ze krijgen meteen feedback: juist of fout.
De vragen komen uit de oude toetsen die gepubliceerd zijn onder het tabblad *Voorbereiding* op
[starttoets-ijkingstoets.be](https://www.starttoets-ijkingstoets.be/).

Gewone HTML, CSS en JavaScript, zonder bouwstap en zonder externe bibliotheken:
open `index.html` via een webserver en het werkt.

## Structuur

```
index.html   startscherm (toets kiezen), modulescherm en vraagscherm
vragen.js    DE lijst van alle toetsen, hun modules en de demovragen; de app leest alleen dit
app.js       logica: startscherm, zoeken op opleiding, modulekeuze, vraag, juist/fout-feedback
schema.html  tweede pagina: interactief schema "Wat betekent de start- of ijkingstoets voor jou?"
schema.js    regels van het schema (compatibele toetsen, cesuren, uitzonderingen, data 2027)
style.css    opmaak (voor beide pagina's)
img/         figuren bij vragen, uitgesneden uit de oorspronkelijke pdf's
.nojekyll    zorgt dat GitHub Pages de bestanden ongewijzigd publiceert
```

Elke toets en module heeft een eigen link, bv. `…/#/toets/wb` (modulekeuze van de wetenschappentoets)
of `…/#/toets/wb/chemie` (meteen de chemievraag). Die kan je rechtstreeks delen of op een
opleidingspagina zetten. Heeft een toets maar één module, dan gaat de student meteen naar de vraag.

## Modules

De modules volgen het tabblad *Inhoud* van elke toets op de website. Sommige modules (contextvragen,
academisch redeneren, basisvaardigheden) worden nooit vrijgegeven, omdat ze als interne controle voor
de toets dienen. Die modules staan wel in de lijst, zodat de student de opbouw van de toets ziet,
maar zijn niet aanklikbaar en dragen het label *Geen vragen vrijgegeven*.

## Overzicht van de vragen

Bron is telkens de meest recente toets onder *Voorbereiding* (tenzij anders vermeld).
"—" = module waarvan geen vragen vrijgegeven worden.

| Toets | Module | Bron | Antw. |
|---|---|---|---|
| ir · Burgerlijk ingenieur | Wiskunde | Starttoets 1 juli 2026, oef. 20 (bad met blokken) | D |
| ia · Burgerlijk ingenieur-architect | Wiskunde | Starttoets 23 aug. 2025, oef. 11 (douche, debiet) | A |
| | Ruimtelijk inzicht | idem, oef. 26 (kubus en ontplooiingen) | B |
| ww · Wiskunde en fysica | Wiskunde | Starttoets 1 juli 2026, oef. 27 (dobbelspel) | B |
| wf · Informatica, CW en AI | Computationeel denken en programmeren | Voorbeeldvragen juli 2024, oef. 1 (kaarten omdraaien)¹ | A |
| | Wiskunde | Toets 1 juli 2026, deel wiskunde, vr. 2 (combinatoriek) | A |
| wb · Biologie, chemie, geo… | Basiskennis wiskunde | Starttoets 22 aug. 2026, oef. 4 (logaritme) | C |
| | Standaardvragen wiskunde | idem, oef. 14 (e<sup>x</sup> − e<sup>−x</sup> = 5) | B |
| | Chemie | idem, oef. 24 (suiker in cola) | B |
| | Contextvragen | — | |
| bi · Bio-ingenieur | Wiskunde | Starttoets 22 aug. 2026, vr. 6 (inverse functie) | A |
| | Wiskunde in bio-ingenieurscontext | idem, vr. 25 (irrigatie wijngaard) | D |
| ib · Ind. ing. biowetenschappen | Basisvragen | Starttoets 22 aug. 2026, oef. 8 (tangens in rechthoek) | B |
| | Standaardvragen | idem, oef. 18 (vector met lengte 10) | A |
| | Chemie | idem, oef. 30 (AlCl₃, limiterend reagens) | A |
| in · Ind. ing. industriële wetenschappen | Basiswiskunde | Starttoets 1 juli 2026 reeks 1, oef. 9 (raaklijn) | B |
| | Standaardwiskunde | idem, oef. 16 (rekenkundige rij) | B |
| | Contextvragen standaardwiskunde | — | |
| et · Engineering Technology (English) | Elementary mathematics | Example questions, exercise 4 (PCR test)² | A |
| | Standard mathematics | Example questions, exercise 11 (tower)² | A |
| | Context questions | — | |
| bw · Biomedische wetenschappen | Basiskennis wiskunde | Starttoets juli 2026, oef. 9 (perceel en diagonaal) | D |
| | Standaardvragen wiskunde | idem, oef. 11 (normale verdeling) | D |
| | Chemie | idem, oef. 30 (zuurtegraad) | A |
| | Contextvragen | — | |
| fa · Farmaceutische wetenschappen | Basiskennis wiskunde | Starttoets juli 2026, oef. 4 (tekenverloop parabool) | C |
| | Standaardvragen wiskunde | idem, oef. 14 (stelsel) | D |
| | Chemie | idem, oef. 24 (verdunning K₃PO₄) | B |
| | Contextvragen | — | |
| bs · Biomedical Sciences (English) | Chemistry | Starttoets BW/FA juli 2026, oef. 23, vertaald³ | D |
| rw · Revalidatiewet. en kinesitherapie | Wiskunde | Starttoets 1 juli 2025, oef. 8 (stelsel uit de fysica) | B |
| | Chemie | idem, oef. 29 (ionenproduct water) | B |
| | Basisvaardigheden | — | |
| la · Logopedie en audiologie | Basiskennis wiskunde | IJkingstoets juli 2025, oef. 3 (rechthoekige driehoek) | C |
| | Standaardvragen wiskunde | idem, oef. 13 (beleggen tegen interest) | D |
| | Taal | idem, oef. 23 (superlatief en comparatief) | C |
| | Contextvragen | — | |
| ew · (T/S) Economische wetenschappen | Academisch redeneren | — | |
| | Wiskunde | IJkingstoets 2026, vr. 17 (aandeel) | C |
| hi · Handelsingenieur | Academisch redeneren | — | |
| | Wiskunde | IJkingstoets 2026, vr. 31 (verzekering juwelen) | D |
| hw · Handelswetenschappen | Academisch redeneren | — | |
| | Wiskunde | IJkingstoets 2026, vr. 24 (taxitarieven) | D |

¹ Van computationeel denken worden enkel losse voorbeeldvragen gepubliceerd; dit is de recentste.
² Voor Engineering Technology staan enkel voorbeeldvragen online, geen volledige toets.
³ Voor Biomedical Sciences (English) staan nog geen oude toetsen of inhoud online; de vraag komt uit de
recentste Nederlandstalige toets biomedische wetenschappen en is vertaald. Dat staat ook bij de vraag.

Waar mogelijk is een vraag gekozen die past bij de opleiding (indrukvaliditeit): een context uit
de bio-ingenieurswetenschappen voor bio-ingenieur, ruimtelijk inzicht voor ingenieur-architect,
een taalvraag voor logopedie, een economische context voor de economische toetsen, enzovoort.

## Interactief schema: wat betekent de toets voor jou?

`schema.html` is bedoeld voor studenten die de toets nog moeten afleggen. Zoals het
[UGent-schema op Genially](https://view.genially.com/6477394b3e83c00011353abc) verkennen ze hun situatie
stap voor stap, maar met de regels die voor alle Vlaamse universiteiten gelden. De student kiest een opleiding
en daarna aan welke toets hij wil deelnemen: de toets van de opleiding, een andere toets (bv. omdat hij nog twijfelt)
of geen toets. Vervolgens kiest hij *Wat als je slaagt?*, *Wat als je niet slaagt?* of *Wanneer en hoe neem je deel?*
Wie geen toets wil afleggen, ziet of een alternatieve voorwaarde geldt. Elk pad eindigt in een van vier uitkomsten:

- **groen**: je kan inschrijven zonder remediëring;
- **oranje**: je kan inschrijven, maar volgt verplichte remediëring (wiskunde, chemie of beide);
- **blauw**: je kan inschrijven, met advies (ijkingstoets, praktische info, nieuwe toets zonder compatibiliteitslijst, …);
- **rood**: zonder toets kan je niet inschrijven.

Elke stap heeft een eigen link, bv. `schema.html#/biomedische-wetenschappen/ander/bi/slaagt`.

Alle regels staan bovenaan in `schema.js` en komen van starttoets-ijkingstoets.be (december 2026):

| Gegeven | Bron |
|---|---|
| Data en deadlines 2027 | startpagina en /verplicht |
| Welke opleidingen een starttoets hebben | /verplicht (nieuw in 2027: informatica/AI, revalidatie en kinesitherapie, Biomedical Sciences) |
| Slaagdrempel per toets | tabblad *Resultaat & verder* van elke toets |
| Compatibele en gedeeltelijk compatibele toetsen | /compatibele-toetsen |
| Alternatieve voorwaarden | /alternatieve-voorwaarden en reglement art. 20 |
| Remediëringsmodules, deelcesuren, vrijstelling van remediëring | reglement 2026-2027, art. 22, 23 en 26 |

Bijwerken voor een nieuw jaar: pas `SESSIES` aan (data en deadlines), controleer `COMPAT` tegen
/compatibele-toetsen en `CESUUR` tegen de tabbladen *Resultaat & verder*. Voor informatica/AI en
revalidatie en kinesitherapie stond in december 2026 nog geen lijst met compatibele toetsen online
(`COMPAT.wf` en `COMPAT.rw` zijn `null`). Het schema raadt studenten dan aan om het na te vragen bij de universiteit.

## Een vraag vervangen of toevoegen

1. Zoek de nieuwe toets onder *Voorbereiding* op de website en kies een vraag.
2. Pas in `vragen.js` bij de juiste toets en module het blok `vraag` aan: `bron`, `pdf`, `tekst`,
   `opties` (precies vier) en `juist` (0 = A, 1 = B, 2 = C, 3 = D). Optioneel: `figuur`, `procent`, `opmerking`.
   Worden er voor een module (opnieuw) vragen vrijgegeven, vervang dan `vraag: null` door zo'n blok.
3. Een figuur nodig? Zet een uitsnede als png in `img/` en verwijs ernaar met `figuur: { src, alt }`.
4. Commit en push. GitHub Pages zet de nieuwe versie binnen enkele minuten online.

## Lokaal bekijken

Open de map met een eenvoudige webserver, bijvoorbeeld de extensie *Live Server* in VS Code,
of `python -m http.server` in deze map en surf naar http://localhost:8000.

## Publiceren via GitHub Pages

Eenmalig instellen in de repository op GitHub:
**Settings → Pages → Build and deployment → Source: *Deploy from a branch* → Branch: `main`, map `/ (root)` → Save.**

Na een paar minuten staat de site op `https://tdelaet.github.io/StarttoetsOefen/`.
Elke push naar `main` publiceert daarna automatisch de nieuwe versie.
