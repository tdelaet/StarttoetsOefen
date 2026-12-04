# Starttoets oefenen — één echte vraag per toets

Kleine web-app waarop aspirant-studenten hun start- of ijkingstoets kiezen en één echte
meerkeuzevraag uit de meest recente toets oplossen. Ze krijgen meteen feedback: juist of fout.
De vragen komen uit de oude toetsen die gepubliceerd zijn onder het tabblad *Voorbereiding* op
[starttoets-ijkingstoets.be](https://www.starttoets-ijkingstoets.be/).

Gewone HTML, CSS en JavaScript, zonder bouwstap en zonder externe bibliotheken:
open `index.html` via een webserver en het werkt.

## Structuur

```
index.html   startscherm (toets kiezen) en vraagscherm
vragen.js    DE lijst van alle toetsen en hun demovraag; de app leest alleen dit
app.js       logica: startscherm, zoeken op opleiding, vraag tonen, juist/fout-feedback
style.css    opmaak
img/         figuren bij vragen, uitgesneden uit de oorspronkelijke pdf's
.nojekyll    zorgt dat GitHub Pages de bestanden ongewijzigd publiceert
```

Elke toets heeft een eigen link, bv. `…/#/toets/ir` voor burgerlijk ingenieur.
Die kan je rechtstreeks delen of op een opleidingspagina zetten.

## Overzicht van de vragen

| Code | Toets | Bron (meest recente toets op de website) | Antw. |
|---|---|---|---|
| ir | Burgerlijk ingenieur | Starttoets 1 juli 2026, oef. 20 (bad met blokken) | D |
| ia | Burgerlijk ingenieur-architect | Starttoets 23 aug. 2025, oef. 26 (ruimtelijk inzicht: kubus) | B |
| ww | Wiskunde en fysica | Starttoets 1 juli 2026, oef. 27 (dobbelspel) | B |
| wf | Informatica, computerwetenschappen en AI | Toets 1 juli 2026, deel wiskunde, vr. 2 (combinatoriek) | A |
| wb | Biologie, chemie, biochemie, geo… | Starttoets 22 aug. 2026, oef. 24 (suiker in cola) | B |
| bi | Bio-ingenieur | Starttoets 22 aug. 2026, vr. 25 (irrigatie wijngaard) | D |
| ib | Industrieel ingenieur biowetenschappen | Starttoets 22 aug. 2026, oef. 30 (AlCl₃, limiterend reagens) | A |
| in | Industrieel ingenieur industriële wetenschappen | Starttoets 1 juli 2026 reeks 1, oef. 9 (raaklijn) | B |
| et | Engineering Technology (English) | Example questions, exercise 11 (tower) | A |
| bw | Biomedische wetenschappen | Starttoets juli 2026, oef. 30 (zuurtegraad) | A |
| fa | Farmaceutische wetenschappen | Starttoets juli 2026, oef. 24 (verdunning K₃PO₄) | B |
| bs | Biomedical Sciences (English) | Starttoets BW/FA juli 2026, oef. 23, vertaald* | D |
| rw | Revalidatiewetenschappen en kinesitherapie | Starttoets 1 juli 2025, oef. 8 (stelsel uit de fysica) | B |
| la | Logopedische en audiologische wetenschappen | IJkingstoets juli 2025, oef. 23 (taalvraag) | C |
| ew | (Toegepaste/Sociaal-) Economische wetenschappen | IJkingstoets 2026, vr. 17 (aandeel) | C |
| hi | Handelsingenieur | IJkingstoets 2026, vr. 31 (verzekering juwelen) | D |
| hw | Handelswetenschappen | IJkingstoets 2026, vr. 24 (taxitarieven) | D |

\* Voor Biomedical Sciences (English) staan nog geen oude toetsen online; de vraag komt uit de
recentste Nederlandstalige toets biomedische wetenschappen en is vertaald. Dat staat ook bij de vraag.

Waar mogelijk is een vraag gekozen die past bij de opleiding (indrukvaliditeit): een context uit
de bio-ingenieurswetenschappen voor bio-ingenieur, ruimtelijk inzicht voor ingenieur-architect,
een taalvraag voor logopedie, een economische context voor de economische toetsen, enzovoort.

## Een vraag vervangen of toevoegen

1. Zoek de nieuwe toets onder *Voorbereiding* op de website en kies een vraag.
2. Pas in `vragen.js` het blok `vraag` van die toets aan: `bron`, `pdf`, `tekst`, `opties`
   (precies vier) en `juist` (0 = A, 1 = B, 2 = C, 3 = D). Optioneel: `figuur`, `procent`, `opmerking`.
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
