/* Starttoets oefenen — DE lijst van alle toetsen en hun demovraag.
   De app (app.js) leest alleen dit bestand.

   Per toets:
     code        de toetscode zoals op starttoets-ijkingstoets.be (ir, ia, ww, ...)
     soort       'Starttoets' of 'IJkingstoets'
     naam        korte naam van de toets op het startscherm
     opleidingen de opleidingen die deze toets gebruiken (slug = deel van de URL op de website)
     taal        'nl' of 'en' (Engelstalige toetsen krijgen Engelse knoppen)
     vraag       de demovraag:
       bron      uit welke toets de vraag komt (meest recente toets onder "Voorbereiding")
       pdf       link naar die toets
       tekst     de vraag (HTML toegelaten)
       figuur    optioneel: { src, alt } of een lijst daarvan
       opties    precies vier antwoorden (A–D), HTML toegelaten
       juist     index van het juiste antwoord: 0 = A, 1 = B, 2 = C, 3 = D
       procent   optioneel: % deelnemers dat de vraag juist beantwoordde (uit het feedbackrapport)
       opmerking optioneel: extra uitleg bij de herkomst van de vraag

   Een vraag vervangen of toevoegen: pas alleen dit bestand aan. */

const SITE = 'https://www.starttoets-ijkingstoets.be';
const PDF = pad => SITE + '/storage/opleidingen/' + pad;

window.TOETSEN = [
  {
    code: 'ir', soort: 'Starttoets', naam: 'Burgerlijk ingenieur',
    opleidingen: [{ naam: 'Ingenieurswetenschappen (burgerlijk ingenieur)', slug: 'ingenieurswetenschappen' }],
    vraag: {
      bron: 'Starttoets burgerlijk ingenieur, 1 juli 2026 – oefening 20',
      pdf: PDF('2026/31-ir-1.pdf'),
      tekst: `<p>We kunnen een bad modelleren zoals getoond op de figuur. Het horizontale grondvlak is een rechthoek van 40&nbsp;cm op 150&nbsp;cm. De identieke zijwanden aan de korte zijden van de rechthoek modelleren we als verticaal, loodrecht op het grondvlak. De twee andere zijwanden staan schuin, met een helling zodanig dat de bovenrand op 60&nbsp;cm hoogte een rechthoek vormt van 70&nbsp;cm op 150&nbsp;cm.</p>
<p>Het bad is oorspronkelijk gevuld met water tot een hoogte van 16&nbsp;cm. Nu gooien we kubusvormige blokken met een volume van 1&nbsp;dm<sup>3</sup> in het water op zo'n manier dat ze volledig ondergedompeld zijn. Hoeveel blokken moeten we minstens in het water gooien opdat de hoogte van het wateroppervlak zou stijgen tot meer dan 20&nbsp;cm?</p>`,
      figuur: { src: 'img/ir-bad.png', alt: 'Bad in de vorm van een prisma met trapeziumvormige doorsnede: onderaan 40 cm breed, bovenaan 70 cm breed, 60 cm hoog en 150 cm lang.' },
      opties: ['25', '26', '29', '30'],
      juist: 3, procent: 46
    }
  },
  {
    code: 'ia', soort: 'Starttoets', naam: 'Burgerlijk ingenieur-architect',
    opleidingen: [{ naam: 'Ingenieurswetenschappen: architectuur (burgerlijk ingenieur-architect)', slug: 'ingenieurswetenschappen-architectuur' }],
    vraag: {
      bron: 'Starttoets burgerlijk ingenieur-architect, 23 augustus 2025 – oefening 26 (ruimtelijk inzicht)',
      pdf: PDF('2025/30-ia-1.pdf'),
      tekst: `<p>De zijvlakken van onderstaande kubus zijn wit, zwart of een combinatie van zwart en wit gekleurd.</p>`,
      figuur: [
        { src: 'img/ia-kubus.png', alt: 'Kubus met zijvlakken die wit, grijs of half wit en half grijs gekleurd zijn.', klein: true },
        { src: 'img/ia-ontplooiingen.png', alt: 'Vier ontplooiingen van een kubus, gelabeld A, B, C en D.' }
      ],
      vraagzin: 'Welke van bovenstaande ontplooiingen is de enige die met de getoonde kubus kan corresponderen?',
      opties: ['Ontplooiing A', 'Ontplooiing B', 'Ontplooiing C', 'Ontplooiing D'],
      juist: 1, procent: 82
    }
  },
  {
    code: 'ww', soort: 'Starttoets', naam: 'Wiskunde en fysica',
    opleidingen: [
      { naam: 'Wiskunde (en data science)', slug: 'wiskunde' },
      { naam: 'Fysica (en sterrenkunde)', slug: 'fysica' }
    ],
    vraag: {
      bron: 'Starttoets wiskunde-fysica, 1 juli 2026 – oefening 27',
      pdf: PDF('2026/31_ww_onlinerapport.pdf'),
      tekst: `<p>Twee vrienden, Daan en Eli, spelen een dobbelspel. Daan neemt een onvervalste dobbelsteen en gooit <i>D</i> ogen (<i>D</i>&nbsp;∈&nbsp;{1,&nbsp;2,&nbsp;3,&nbsp;4,&nbsp;5,&nbsp;6}). Daarna gooit Eli met dezelfde dobbelsteen <i>E</i> ogen (<i>E</i>&nbsp;∈&nbsp;{1,&nbsp;2,&nbsp;3,&nbsp;4,&nbsp;5,&nbsp;6}).</p>
<p>Als <i>D</i>&nbsp;&gt;&nbsp;<i>E</i>, dan krijgt Daan 1000 euro van Eli. Zoniet, krijgt Eli <i>a</i> euro van Daan. Hierbij dient <i>a</i> een natuurlijk getal te zijn. Hoeveel moet <i>a</i> minstens zijn, opdat Eli gemiddeld winst zou maken bij veelvuldig spelen van dit dobbelspel?</p>`,
      opties: ['700', '715', '1000', '1401'],
      juist: 1, procent: 59
    }
  },
  {
    code: 'wf', soort: 'Starttoets', naam: 'Informatica, computerwetenschappen en AI',
    opleidingen: [
      { naam: 'Informatica', slug: 'informatica' },
      { naam: 'Computerwetenschappen', slug: 'computerwetenschappen' },
      { naam: 'Artificiële intelligentie', slug: 'artificiele-intelligentie' }
    ],
    vraag: {
      bron: 'IJkingstoets informatica, computerwetenschappen en artificiële intelligentie, 1 juli 2026 – deel wiskunde, vraag 2',
      pdf: PDF('2026/Ijkingstoets-informatica-juli2026-websitewiskunde.pdf'),
      tekst: `<p>Hoeveel verschillende getallen kan je vormen door precies alle zeven cijfers 1, 1, 2, 2, 2, 3, 3 te gebruiken en geen andere?</p>`,
      opties: ['210', '720', '840', '1680'],
      juist: 0
    }
  },
  {
    code: 'wb', soort: 'Starttoets', naam: 'Biologie, chemie, biochemie en geowetenschappen',
    opleidingen: [
      { naam: 'Biochemie en biotechnologie', slug: 'biochemie-en-biotechnologie' },
      { naam: 'Biologie', slug: 'biologie' },
      { naam: 'Chemie', slug: 'chemie' },
      { naam: 'Geografie (en geomatica)', slug: 'geografie-en-geomatica' },
      { naam: 'Geologie', slug: 'geologie' },
      { naam: 'Geowetenschappen', slug: 'geowetenschappen' }
    ],
    vraag: {
      bron: 'Starttoets biochemie en biotechnologie, biologie, chemie, geografie, geologie en geowetenschappen, 22 augustus 2026 – oefening 24 (deel chemie)',
      pdf: PDF('2026/Feedback2026wb32WEBSITE.pdf'),
      tekst: `<p>Een blikje cola (33&nbsp;cL) bevat 34,2&nbsp;g suiker of sucrose (C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>). Hoeveel bedraagt de molaire concentratie aan sucrose in cola?</p>
<p class="hulp">Atoommassa's: H = 1,0; C = 12,0; O = 16,0 (zoals in het periodiek systeem dat je bij de toets krijgt).</p>`,
      opties: ['0,10 mol/L', '0,30 mol/L', '1,0 mol/L', '3,3 mol/L'],
      juist: 1, procent: 42
    }
  },
  {
    code: 'bi', soort: 'Starttoets', naam: 'Bio-ingenieur',
    opleidingen: [{ naam: 'Bio-ingenieurswetenschappen (bio-ingenieur)', slug: 'bio-ingenieurswetenschappen' }],
    vraag: {
      bron: 'Starttoets bio-ingenieur, 22 augustus 2026 – vraag 25 (wiskunde in bio-ingenieurscontext)',
      pdf: PDF('2026/Starttoets_bi_aug_2026_antw.pdf'),
      tekst: `<p>Traditioneel wordt wijnteelt uitgevoerd zonder irrigatie. Door klimaatverandering is er echter steeds minder neerslag en is deze bovendien minder voorspelbaar. Een wijnteler in de Provence investeert daarom in een irrigatiesysteem.</p>
<p>Iedere druivenplant verbruikt jaarlijks 6400&nbsp;L water door evapotranspiratie (verdamping). Er valt jaarlijks 700&nbsp;L/m<sup>2</sup> neerslag op zijn wijngaard, maar omdat dit soms in hevige regenbuien valt stroomt 20&nbsp;% van dit regenwater weg voor het kan insijpelen in de bodem. Hij heeft 5000 druivenplanten in zijn wijngaard, die 1 hectare groot is. Hoeveel moet de teler jaarlijks irrigeren?</p>`,
      opties: ['17 600 m<sup>3</sup>', '21 500 m<sup>3</sup>', '23 200 m<sup>3</sup>', '26 400 m<sup>3</sup>'],
      juist: 3
    }
  },
  {
    code: 'ib', soort: 'Starttoets', naam: 'Industrieel ingenieur biowetenschappen',
    opleidingen: [{ naam: 'Biowetenschappen (industrieel ingenieur)', slug: 'biowetenschappen' }],
    vraag: {
      bron: 'Starttoets industrieel ingenieur biowetenschappen, 22 augustus 2026 – oefening 30 (chemievragen)',
      pdf: PDF('2026/Starttoets_ib_aug_2026_antw.pdf'),
      tekst: `<p>Hoeveel mol aluminiumchloride (AlCl<sub>3</sub>) kan er maximaal gevormd worden uit reactie van 1,50&nbsp;mol Al en 3,00&nbsp;mol Cl<sub>2</sub>?</p>
<p class="formule">2&nbsp;Al(v) + 3&nbsp;Cl<sub>2</sub>(g) → 2&nbsp;AlCl<sub>3</sub>(v)</p>`,
      opties: ['1,50 mol', '2,00 mol', '2,25 mol', '4,50 mol'],
      juist: 0
    }
  },
  {
    code: 'in', soort: 'Starttoets', naam: 'Industrieel ingenieur industriële wetenschappen',
    opleidingen: [{ naam: 'Industriële wetenschappen (industrieel ingenieur)', slug: 'industriele-wetenschappen' }],
    vraag: {
      bron: 'Starttoets industrieel ingenieur, 1 juli 2026 (reeks 1) – oefening 9',
      pdf: PDF('2026/JUL2026starttoets_Reeks1metoplossingen.pdf'),
      tekst: `<p>Beschouw de functie <i>f</i>&nbsp;:&nbsp;ℝ&nbsp;→&nbsp;ℝ met voorschrift <i>f</i>(<i>x</i>) = 2<i>x</i><sup>2</sup> + <i>x</i> + 1. Wat is de vergelijking van de raaklijn aan de grafiek van <i>f</i> in het punt met <i>x</i>-coördinaat −1?</p>`,
      opties: ['<i>y</i> = −3<i>x</i> − 5', '<i>y</i> = −3<i>x</i> − 1', '<i>y</i> = 4<i>x</i> + 1', '<i>y</i> = 4<i>x</i> + 6'],
      juist: 1
    }
  },
  {
    code: 'et', soort: 'Starting test', naam: 'Engineering Technology (English)', taal: 'en',
    opleidingen: [{ naam: 'Engineering Technology (industrieel ingenieur – English)', slug: 'engineering-technology' }],
    vraag: {
      bron: 'Example questions, positioning test Bachelor of Engineering Technology – exercise 11',
      pdf: PDF('SampleQuestions.pdf'),
      opmerking: 'For this test only a set of sample questions from previous editions is published (no complete test).',
      tekst: `<p>A tower is standing next to a building of height 30&nbsp;m. From the ground floor of the building, the top of the tower is seen at an angle of 60° and from the roof it is seen at an angle of 45° with the horizontal. Below is a drawing that is not to scale. How tall is the tower?</p>
<p class="hulp">Hint: sin&nbsp;60° = √3&thinsp;/&thinsp;2 and cos&nbsp;60° = 1&thinsp;/&thinsp;2.</p>`,
      figuur: { src: 'img/et-toren.png', alt: 'A tall tower of height h on the left and a building of 30 m on the right; from the foot of the building the top of the tower is seen at 60°, from the roof at 45°.' },
      opties: [
        '<i>h</i> = <span class="breuk"><span>30√3</span><span>√3 − 1</span></span> m',
        '<i>h</i> = 30 + √3 m',
        '<i>h</i> = 30√3 m',
        '<i>h</i> = <span class="breuk"><span>30√3</span><span>√3 − 2</span></span> m'
      ],
      juist: 0
    }
  },
  {
    code: 'bw', soort: 'Starttoets', naam: 'Biomedische wetenschappen',
    opleidingen: [{ naam: 'Biomedische wetenschappen', slug: 'biomedische-wetenschappen' }],
    vraag: {
      bron: 'Starttoets biomedische en farmaceutische wetenschappen, juli 2026 – oefening 30 (chemie)',
      pdf: PDF('2026/STARTTOETS_BW_FA_juli_2026_vragen_1-30_%2B_model.pdf'),
      tekst: `<p>Rangschik de volgende oplossingen op basis van hun zuurtegraad, van de meest zure naar de minst zure oplossing:</p>
<ol class="genummerd">
  <li>0,1 mol/L HCl-oplossing</li>
  <li>water</li>
  <li>0,1 mol/L KOH-oplossing</li>
  <li>0,1 mol/L azijnzuuroplossing (CH<sub>3</sub>COOH)</li>
</ol>`,
      opties: ['1, 4, 2, 3', '4, 1, 3, 2', '3, 4, 2, 1', '1, 2, 4, 3'],
      juist: 0
    }
  },
  {
    code: 'fa', soort: 'Starttoets', naam: 'Farmaceutische wetenschappen',
    opleidingen: [{ naam: 'Farmaceutische wetenschappen', slug: 'farmaceutische-wetenschappen' }],
    vraag: {
      bron: 'Starttoets biomedische en farmaceutische wetenschappen, juli 2026 – oefening 24 (chemie)',
      pdf: PDF('2026/STARTTOETS_BW_FA_juli_2026_vragen_1-30_%2B_model.pdf'),
      tekst: `<p>Kaliumfosfaat (K<sub>3</sub>PO<sub>4</sub>) is een goed oplosbaar zout dat in water volledig splitst in ionen. Je neemt 100&nbsp;mL van een kaliumfosfaatoplossing met een molaire concentratie van 0,150&nbsp;mol/L. Daarna verdun je deze oplossing door water toe te voegen totdat het totale volume 300&nbsp;mL is.</p>
<p>Hoeveel bedraagt de molaire concentratie aan kaliumionen in de verdunde oplossing?</p>`,
      opties: ['0,0500 mol/L', '0,150 mol/L', '0,450 mol/L', '1,35 mol/L'],
      juist: 1
    }
  },
  {
    code: 'bs', soort: 'Starting test', naam: 'Biomedical Sciences (English)', taal: 'en',
    opleidingen: [{ naam: 'Biomedical Sciences (English)', slug: 'biomedical-sciences' }],
    vraag: {
      bron: 'Starttoets biomedische en farmaceutische wetenschappen, juli 2026 – oefening 23 (chemistry), translated',
      pdf: PDF('2026/STARTTOETS_BW_FA_juli_2026_vragen_1-30_%2B_model.pdf'),
      opmerking: 'No previous tests are published yet for Biomedical Sciences (English). This question comes from the most recent Dutch-language test for Biomedische wetenschappen and has been translated.',
      tekst: `<p>20&nbsp;g of a compound contains 0.25&nbsp;mol of that compound. Which compound is it?</p>
<p class="hulp">Atomic masses: H = 1.0; C = 12.0; N = 14.0; O = 16.0; Na = 23.0; K = 39.1 (as in the periodic table you receive with the test).</p>`,
      opties: ['CH<sub>3</sub>COOH', 'KHCO<sub>3</sub>', 'NaOH', 'NH<sub>4</sub>NO<sub>3</sub>'],
      juist: 3
    }
  },
  {
    code: 'rw', soort: 'Starttoets', naam: 'Revalidatiewetenschappen en kinesitherapie',
    opleidingen: [{ naam: 'Revalidatiewetenschappen en kinesitherapie', slug: 'revalidatiewetenschappen-en-kinesitherapie' }],
    vraag: {
      bron: 'Starttoets revalidatiewetenschappen en kinesitherapie, 1 juli 2025 – oefening 8 (wiskunde)',
      pdf: PDF('2025/2025_Ijkingstoets_rw.pdf'),
      tekst: `<p>Onderstaand stelsel van vergelijkingen vindt zijn oorsprong in de fysica.</p>
<div class="stelsel"><span><i>mg</i> − <i>T</i> = <i>ma</i></span><span><i>T</i> − <i>Mg</i>&thinsp;sin&thinsp;<i>θ</i> = <i>Ma</i></span></div>
<p>Veronderstel dat <i>m</i>, <i>M</i>, <i>θ</i> en <i>g</i> gekend zijn. Bepaal <i>a</i> in functie van <i>m</i>, <i>M</i>, <i>θ</i> en <i>g</i>.</p>`,
      opties: [
        '<i>a</i> = <span class="breuk"><span><i>mg</i> + <i>Mg</i>&thinsp;sin&thinsp;<i>θ</i></span><span><i>m</i> + <i>M</i></span></span>',
        '<i>a</i> = <span class="breuk"><span><i>mg</i> − <i>Mg</i>&thinsp;sin&thinsp;<i>θ</i></span><span><i>m</i> + <i>M</i></span></span>',
        '<i>a</i> = <span class="breuk"><span><i>mg</i> + <i>Mg</i>&thinsp;sin&thinsp;<i>θ</i></span><span><i>m</i> − <i>M</i></span></span>',
        '<i>a</i> is niet eenduidig te bepalen uit de twee gegeven vergelijkingen.'
      ],
      juist: 1
    }
  },
  {
    code: 'la', soort: 'IJkingstoets', naam: 'Logopedische en audiologische wetenschappen',
    opleidingen: [{ naam: 'Logopedische en audiologische wetenschappen', slug: 'logopedische-en-audiologische-wetenschappen' }],
    vraag: {
      bron: 'IJkingstoets logopedische en audiologische wetenschappen, juli 2025 – oefening 23 (taalvragen)',
      pdf: PDF('2025/LA_ijkingstoets_juli_2025_%2B_model_-_openbaar.pdf'),
      tekst: `<p class="hulp">Lees de voorbeeldzin heel aandachtig: elk woord kan relevant zijn voor het antwoord.</p>
<p class="voorbeeldzin">Dit was het meest overtuigende betoog van allemaal, duidelijker kun je het niet zeggen.</p>`,
      opties: [
        'Deze zin bevat een syntactische superlatief en een syntactische comparatief.',
        'Deze zin bevat een morfologische superlatief en een morfologische comparatief.',
        'Deze zin bevat een syntactische superlatief en een morfologische comparatief.',
        'Deze zin bevat een morfologische superlatief en een syntactische comparatief.'
      ],
      juist: 2
    }
  },
  {
    code: 'ew', soort: 'IJkingstoets', naam: '(Toegepaste/Sociaal-) Economische wetenschappen',
    opleidingen: [{ naam: '(Toegepaste/Sociaal-) Economische wetenschappen', slug: 'economische-wetenschappen' }],
    vraag: {
      bron: 'IJkingstoets (S)(T)EW 2026 – vraag 17 (basiskennis wiskunde)',
      pdf: PDF('2026/2026_ijkingstoets_%28S%29%28T%29EW.pdf'),
      tekst: `<p>De waarde van een aandeel steeg het eerste jaar met 10&nbsp;%, maar daalde het tweede jaar met 5&nbsp;%. Hoe is de waarde van het aandeel veranderd over de 2 jaar samen?</p>`,
      opties: [
        'De waarde is met 0,5 % gedaald.',
        'De waarde is met 2,5 % gestegen.',
        'De waarde is met 4,5 % gestegen.',
        'De waarde is met 5 % gestegen.'
      ],
      juist: 2
    }
  },
  {
    code: 'hi', soort: 'IJkingstoets', naam: 'Handelsingenieur',
    opleidingen: [{ naam: 'Handelsingenieur (in de beleidsinformatica)', slug: 'handelsingenieur' }],
    vraag: {
      bron: 'IJkingstoets handelsingenieur (in de beleidsinformatica) 2026 – vraag 31 (standaard wiskunde)',
      pdf: PDF('2026/2026_ijkingstoets_HIR%28B%29.pdf'),
      tekst: `<p>De kosten om juwelen te verzekeren bestaan uit een vast bedrag plus een percentage van de waarde van de juwelen. Het kost €&nbsp;40 om €&nbsp;2000 aan juwelen te verzekeren en €&nbsp;58 om €&nbsp;5000 aan juwelen te verzekeren. Wat is het vaste bedrag om juwelen te verzekeren?</p>`,
      opties: ['€ 9', '€ 18', '€ 21', '€ 28'],
      juist: 3
    }
  },
  {
    code: 'hw', soort: 'IJkingstoets', naam: 'Handelswetenschappen',
    opleidingen: [{ naam: 'Handelswetenschappen', slug: 'handelswetenschappen' }],
    vraag: {
      bron: 'IJkingstoets handelswetenschappen 2026 – vraag 24 (basiskennis wiskunde)',
      pdf: PDF('2026/2026_ijkingstoets_HW.pdf'),
      tekst: `<p>Twee taxibedrijven bieden hun diensten aan, maar berekenen hun prijs op verschillende manieren:</p>
<ul>
  <li>bedrijf Taxi Sonja rekent 3 euro startgeld en 0,75 euro/km,</li>
  <li>bedrijf Taxi Tarek rekent 5 euro startgeld en 0,65 euro/km.</li>
</ul>
<p>Voor welke afstanden is Taxi Sonja duurder dan Taxi Tarek?</p>`,
      opties: [
        'Voor alle afstanden kleiner dan 20 km.',
        'Voor alle afstanden groter dan 10 km.',
        'Voor alle afstanden groter dan 15 km.',
        'Voor alle afstanden groter dan 20 km.'
      ],
      juist: 3
    }
  }
];

window.SITE = SITE;
