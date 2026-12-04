/* Wat betekent de start- of ijkingstoets voor jou? — interactief schema voor studenten vóór de toets.
   De student kiest een opleiding en beantwoordt een paar vragen; het schema toont dan
   of hij kan inschrijven en of hij (verplichte) remediëring moet volgen.

   Bronnen (allemaal van starttoets-ijkingstoets.be, geraadpleegd in december 2026):
   - /nl/starttoets, /nl/ijkingstoets, /verplicht, /faq
   - /alternatieve-voorwaarden en /compatibele-toetsen
   - het tabblad 'Resultaat & verder' van elke toets (cesuur)
   - het instellingsoverschrijdend reglement 2026-2027 (art. 13, 20, 22, 23, 26)
   Vanaf de toetsen van 2027 zijn ook informatica/AI, revalidatiewetenschappen en
   Biomedical Sciences starttoetsen (nieuwsbericht 9 oktober 2026).

   Navigatie via de URL-hash: #/<opleiding-slug>/<antwoord>/<antwoord>/…
   Zo heeft elke situatie een eigen link die je kan delen. */
(function () {
  'use strict';

  const SITE = 'https://www.starttoets-ijkingstoets.be';
  const TOETSEN = window.TOETSEN || [];
  const toets = code => TOETSEN.find(t => t.code === code);
  const $ = id => document.getElementById(id);
  // eerste letter klein (behalve bij Engelse namen zoals "Engineering Technology (English)")
  const klein = s => /^(Engineering|Biomedical) /.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);

  /* ---------- gegevens ---------- */

  const SESSIES = {
    s1: 'donderdag 1 juli 2027', s1deadline: '15 juni 2027',
    s2: 'zaterdag 21 augustus 2027', s2deadline: '15 augustus 2027'
  };

  const IJKING = ['la', 'ew', 'hi', 'hw'];
  const isStart = code => !IJKING.includes(code);

  // Wanneer ben je geslaagd? (tabblad 'Resultaat & verder' van elke toets)
  const CESUUR = {
    ir: 'minstens 10/20, dat is minstens 19 van de 30 vragen juist',
    ia: 'minstens 10/20 voor het geheel (19 van de 30 vragen juist) én minstens 10/20 voor de module wiskunde (16 van de 25 vragen juist)',
    ww: 'minstens 10/20, dat is minstens 19 van de 30 vragen juist',
    wf: 'minstens 10/20, dat is minstens 19 van de 30 vragen juist',
    wb: 'minstens 10/20, dat is minstens 25 van de 40 vragen juist',
    bi: 'minstens 10/20, dat is minstens 19 van de 30 vragen juist',
    ib: 'minstens 10/20 voor het deel wiskunde, dat is minstens 16 van de 26 wiskundevragen juist',
    in: 'minstens 10/20, dat is minstens 21 van de 34 vragen juist',
    et: 'minstens 10/20, dat is minstens 21 van de 33 vragen juist',
    bw: 'minstens 10/20, dat is minstens 25 van de 40 vragen juist',
    fa: 'minstens 10/20, dat is minstens 25 van de 40 vragen juist',
    bs: 'minstens 10/20 voor het geheel',
    rw: 'minstens 10/20, dat is minstens 25 van de 40 vragen juist',
    la: 'minstens 10/20, dat is minstens 25 van de 40 vragen juist',
    ew: 'minstens 10/20 voor de module wiskunde (19 van de 30 vragen juist) én minstens 10/20 voor het geheel (25 van de 40 vragen juist)',
    hi: 'minstens 10/20 voor de module wiskunde (19 van de 30 vragen juist) én minstens 10/20 voor het geheel (25 van de 40 vragen juist)',
    hw: 'minstens 10/20 voor de module wiskunde (19 van de 30 vragen juist) én minstens 10/20 voor het geheel (25 van de 40 vragen juist)'
  };

  // Andere toetsen die als alternatieve voorwaarde gelden (en soms compatibel zijn).
  const EXAMENS = {
    arts: { naam: 'het toelatingsexamen arts, tandarts of dierenarts (Vlaamse of Franse Gemeenschap)',
            kort: 'Toelatingsexamen (tand)arts of dierenarts',
            cesuur: 'minstens 15/30 voor wiskunde én 15/30 voor chemie (Franse Gemeenschap: 10/20 voor elk)' },
    kms:  { naam: 'de toelatingsproef van de Koninklijke Militaire School',
            kort: 'Toelatingsproef Koninklijke Militaire School',
            cesuur: 'minstens 10/20 voor wiskunde' },
    irf:  { naam: 'het toelatingsexamen burgerlijk ingenieur van de Franse Gemeenschap',
            kort: 'Toelatingsexamen burgerlijk ingenieur (Franse Gemeenschap)',
            cesuur: 'minstens 10/20' }
  };

  // Compatibele (c) en gedeeltelijk compatibele (gc: chemie nog te remediëren) toetsen,
  // per opleiding met starttoets. Bron: /compatibele-toetsen.
  // null = er is (nog) geen lijst gepubliceerd.
  const GC_MED = ['bi', 'et', 'ir', 'ia', 'in', 'ww', 'wf', 'ew', 'hi', 'la', 'kms', 'irf'];
  const COMPAT = {
    ir: { c: ['ww', 'ia', 'kms', 'irf'] },
    ia: { c: ['ir', 'ww', 'kms', 'irf'] },
    ww: { c: ['ir', 'ia', 'kms', 'irf'] },
    bi: { c: ['ir', 'ia', 'ww', 'hi', 'arts', 'kms', 'irf'] },
    wb: { c: ['bi', 'bw', 'bs', 'et', 'fa', 'ib', 'in', 'wf', 'ir', 'ia', 'ww', 'ew', 'hi', 'la', 'arts', 'kms', 'irf'] },
    et: { c: ['bi', 'bw', 'bs', 'fa', 'ir', 'ia', 'ib', 'in', 'ww', 'wb', 'wf', 'ew', 'hi', 'arts', 'kms', 'irf'] },
    ib: { c: ['bi', 'bw', 'bs', 'et', 'fa', 'ir', 'ia', 'in', 'ww', 'wb', 'wf', 'ew', 'hi', 'arts', 'kms', 'irf'] },
    in: { c: ['bi', 'bw', 'bs', 'et', 'fa', 'ir', 'ia', 'ib', 'ww', 'wb', 'wf', 'ew', 'hi', 'arts', 'kms', 'irf'] },
    bw: { c: ['bs', 'fa', 'ib', 'wb', 'arts'], gc: GC_MED },
    fa: { c: ['bw', 'bs', 'ib', 'wb', 'arts'], gc: GC_MED },
    bs: { c: ['bw', 'fa', 'ib', 'wb', 'arts'], gc: GC_MED },
    wf: null,
    rw: null
  };

  function compat(doel, bron) {
    const lijst = COMPAT[doel];
    if (!lijst) return 'onbekend';
    if (lijst.c.includes(bron)) return 'c';
    if ((lijst.gc || []).includes(bron)) return 'gc';
    return 'nee';
  }

  // Remediëringsmodules per opleiding (reglement art. 23.1; bs: chemie volgens /compatibele-toetsen).
  const MODULES = { bw: 'wiskunde en chemie', fa: 'wiskunde en chemie', bs: 'wiskunde en chemie' };
  const remModules = code => MODULES[code] || (code === 'wf' || code === 'rw' ? null : 'wiskunde');

  const UNIVS = [
    ['KU Leuven', 'https://www.kuleuven.be/toekomstigestudenten/voorkennis-en-voorbereiding/starttoets-ijkingstoets'],
    ['UGent', 'https://www.ugent.be/nl/opleidingen/bacheloropleidingen/studiekeuze/ijkingstoetsen.htm'],
    ['UAntwerpen', 'https://www.uantwerpen.be/nl/studeren/voorbereiding-advies-studiekeuze/secundair-universiteit/ijkingstoets/'],
    ['UHasselt', 'https://www.uhasselt.be/nl/studeren/inschrijven/toelatingsvoorwaarden#anch-c11-ijkingstoets'],
    ['VUB', 'https://www.vub.be/nl/studeren-aan-de-vub/10-redenen-om-voor-de-vub-te-kiezen/voorkennistesten-en-ijkingstoetsen/ijkingstoetsen']
  ];

  const LINK = {
    reglement: [SITE + '/nl/reglement', 'Reglement start- en ijkingstoetsen (pdf)'],
    compat: [SITE + '/compatibele-toetsen', 'Overzicht compatibele toetsen'],
    alternatief: [SITE + '/alternatieve-voorwaarden', 'Alternatieve voorwaarden'],
    inschrijven: ['https://admin.starttoets-ijkingstoets.be/deelnemers/registreer', 'Registreer je voor een toets'],
    vind: [SITE + '/vindjouwtoets', 'Vind jouw toets: data en locaties'],
    faq: [SITE + '/faq', 'Veelgestelde vragen']
  };

  /* ---------- opleidingen ---------- */

  // Alle opleidingen uit vragen.js, met de toets die erbij hoort.
  const OPLEIDINGEN = [];
  TOETSEN.forEach(t => t.opleidingen.forEach(o => OPLEIDINGEN.push({ slug: o.slug, naam: o.naam, code: t.code })));
  OPLEIDINGEN.sort((a, b) => a.naam.replace(/^\(/, '').localeCompare(b.naam.replace(/^\(/, ''), 'nl'));
  const opleiding = slug => slug === 'andere' ? { slug: 'andere', naam: 'Een andere opleiding', code: null }
                                             : OPLEIDINGEN.find(o => o.slug === slug);

  /* ---------- het schema ----------
     knoop(opl, pad) geeft de stap voor een gegeven pad van antwoorden:
       { vraag, uitleg?, opties: [{ id, label, sub? }], raster? }   een vraag
       { uitkomst: 'groen'|'oranje'|'blauw'|'rood', titel, tekst: [], acties: [], links: [] }   een eindpunt */

  const naamToets = code => {
    if (EXAMENS[code]) return EXAMENS[code].kort;
    const t = toets(code);
    return (isStart(code) ? 'Starttoets ' : 'IJkingstoets ') + klein(t.naam);
  };
  const naamKort = code => EXAMENS[code] ? EXAMENS[code].kort : toets(code).naam;

  // Kop met hoofdletter: 'de starttoets …' → 'De starttoets …'
  const Hoofd = s => s.charAt(0).toUpperCase() + s.slice(1);

  // De student zit vóór de toets: hij verkent wat er gebeurt als hij slaagt of niet slaagt.
  const watAlsVraag = (code, deToets, praktisch) => ({
    vraag: 'Wat wil je weten?',
    uitleg: `Voor ${deToets} slaag je met ${EXAMENS[code] ? EXAMENS[code].cesuur : CESUUR[code]}.`,
    opties: [
      { id: 'slaagt', label: 'Wat als je slaagt?' },
      { id: 'niet', label: 'Wat als je niet slaagt?' }
    ].concat(praktisch ? [{ id: 'praktisch', label: 'Wanneer en hoe neem je deel?', sub: 'Data, inschrijven en voorbereiden' }] : [])
  });

  const tweeKansen = code =>
    `Je kan twee keer deelnemen aan de starttoets ${klein(toets(code).naam)}: op ${SESSIES.s1} en op ${SESSIES.s2}. ` +
    'Slaag je in juli niet, dan kan je het in augustus opnieuw proberen. Slaag je dan wel, dan hoef je geen remediëring te volgen.';

  function remediering(code) {
    const mod = remModules(code);
    const tekst = [
      'De universiteit kan je inschrijving niet weigeren: de starttoets is geen toelatingsexamen. ' +
      'Wel zal ze je <strong>verplichte remediëring</strong> opleggen' + (mod ? ` voor <strong>${mod}</strong>` : '') + '.',
      'Remediëring zijn lessen en oefeningen, online of op de campus, van 1 tot 3 studiepunten (30 tot 90 uur). ' +
      'Je volgt ze het best vóór de start van het academiejaar; elke universiteit biedt ze ook nog aan na de start.'
    ];
    if (code === 'bw' || code === 'fa') {
      tekst.push('Haal je voor één onderdeel wel de deelcesuur (10/20 voor wiskunde-standaard of voor chemie), ' +
        'dan moet je enkel het andere onderdeel remediëren.');
    }
    return tekst;
  }

  const univLinks = () => UNIVS.map(([n, u]) => [u, n]);

  function praktisch(code, extra, oefen) {
    const t = toets(code);
    const start = isStart(code);
    return {
      uitkomst: 'blauw', titel: 'Zo neem je deel',
      tekst: [
        start
          ? `De starttoets ${klein(t.naam)} vindt in 2027 twee keer plaats: op <strong>${SESSIES.s1}</strong> ` +
            `(inschrijven tot ${SESSIES.s1deadline}) en op <strong>${SESSIES.s2}</strong> (inschrijven tot ${SESSIES.s2deadline}). ` +
            'Je mag aan beide sessies deelnemen.'
          : `De ijkingstoets ${klein(t.naam)} vindt enkel plaats op <strong>${SESSIES.s1}</strong> (inschrijven tot ${SESSIES.s1deadline}).`,
        'Inschrijven is gratis en kan vanaf 15 januari: eerst maak je een account aan, daarna schrijf je je in voor een toets en locatie. ' +
        'De deadlines zijn strikt. Je kan niet aan twee toetsen op dezelfde dag deelnemen.',
        'De toets duurt drie uur, plus een uur extra tijd voor iedereen. Hij bestaat uit meerkeuzevragen met vier antwoorden; ' +
        'een vraag blanco laten kan niet. Studeren is niet verplicht, maar voorbereiden is wel aangeraden: ' +
        'bekijk de inhoud en oefen met de oude toetsen onder <em>Voorbereiding</em>.',
        'Na de toets krijg je een deelnameattest, en binnen zeven dagen je resultaat met feedback.'
      ].concat(extra),
      acties: [oefen],
      links: [LINK.inschrijven, LINK.vind, [SITE + '/opleidingen/' + OPL + '/voorbereiding', 'Voorbereiding: oude toetsen en oefenreeksen']]
    };
  }

  function knoopStart(code, pad) {
    const t = toets(code);
    const [a1, a2, a3] = pad;
    const oefen = { href: 'index.html#/toets/' + code, label: 'Oefen een echte vraag van de starttoets ' + klein(t.naam) };
    const deEigen = 'de ' + klein(naamToets(code));
    const extraEt = code === 'et'
      ? ['Let op: voor Engineering Technology (KU Leuven Groep T) is ook deelname aan de introductory course een voorwaarde om in te schrijven. ' +
         'In plaats van de starttoets kan je ook slagen voor de OMPT-G-test met minstens 60 %.'] : [];

    if (!a1) return {
      vraag: 'Aan welke toets wil je deelnemen?',
      uitleg: `${opleiding(OPL).naam} heeft een <strong>starttoets</strong>: deelnemen aan een start- of ijkingstoets is verplicht om te kunnen inschrijven. ` +
              'Welke toets je kiest, bepaalt mee of je remediëring zal moeten volgen.',
      opties: [
        { id: 'eigen', label: 'Aan de starttoets van deze opleiding', sub: naamToets(code) },
        { id: 'ander', label: 'Aan een andere start- of ijkingstoets', sub: 'bijvoorbeeld omdat je nog twijfelt tussen opleidingen' },
        { id: 'geen', label: 'Ik wil geen toets afleggen', sub: 'Kan dat?' }
      ]
    };

    if (a1 === 'eigen') {
      if (!a2) return watAlsVraag(code, deEigen, true);
      if (a2 === 'slaagt') return {
        uitkomst: 'groen', titel: 'Als je slaagt: je kan inschrijven zonder remediëring',
        tekst: [
          'Slaag je voor de starttoets van je opleiding, dan kan je inschrijven en hoef je geen remediëring te volgen.',
          'Je resultaat toont dat je voorkennis goed aansluit bij wat de opleiding verwacht: je start met vertrouwen. ' +
          'Bewaar je deelnameattest; je legt het voor wanneer je inschrijft.'
        ].concat(code === 'ir' || code === 'ia'
          ? ['Extra: aan KU Leuven krijg je een vrijstelling (eerder verworven kwalificatie) in de opleiding als je slaagt voor deze starttoets.']
          : []).concat(extraEt),
        acties: [oefen],
        links: univLinks()
      };
      if (a2 === 'niet') return {
        uitkomst: 'oranje', titel: 'Als je niet slaagt: je kan toch inschrijven, met verplichte remediëring',
        tekst: remediering(code).concat([tweeKansen(code)]).concat(extraEt),
        acties: [oefen],
        links: univLinks().concat([LINK.reglement])
      };
      return praktisch(code, extraEt, oefen);
    }

    if (a1 === 'ander') {
      if (!a2) {
        const opties = TOETSEN.filter(x => x.code !== code).map(x => ({ id: x.code, label: x.naam, sub: isStart(x.code) ? 'Starttoets' : 'IJkingstoets' }));
        return {
          vraag: 'Aan welke toets denk je?',
          uitleg: 'Deelnemen aan eender welke start- of ijkingstoets volstaat om te mogen inschrijven. ' +
                  'Of je remediëring zal moeten volgen, hangt af van de toets en je resultaat.',
          opties, raster: true
        };
      }
      return gevolgAndereToets(code, a2, a3, oefen, extraEt, false);
    }

    if (a1 === 'geen') {
      if (!a2) return {
        vraag: 'Geldt een van deze situaties voor jou?',
        uitleg: 'Zonder start- of ijkingstoets kan je enkel inschrijven met een vrijstelling van deelname (een "standaarduitzondering"). ' +
                'Die krijg je alleen in deze situaties.',
        opties: [
          { id: 'arts', label: 'Ik doe (of deed) het toelatingsexamen arts, tandarts of dierenarts', sub: 'Vlaamse of Franse Gemeenschap' },
          { id: 'kms', label: 'Ik doe (of deed) de toelatingsproef van de Koninklijke Militaire School' },
          { id: 'irf', label: 'Ik doe (of deed) het toelatingsexamen burgerlijk ingenieur van de Franse Gemeenschap' },
          { id: 'sp60', label: 'Ik heb al 60 studiepunten behaald in een academische bachelor', sub: 'in België' },
          { id: 'herin', label: 'Ik schrijf me opnieuw in voor een opleiding die ik eerder volgde', sub: 'na een onderbreking of na dezelfde opleiding elders' },
          { id: 'geen', label: 'Nee, geen van deze' }
        ]
      };
      if (EXAMENS[a2]) return gevolgAndereToets(code, a2, a3, oefen, extraEt, true);
      if (a2 === 'sp60') return {
        uitkomst: 'blauw', titel: 'Je kan een standaarduitzondering aanvragen',
        tekst: [
          'Met 60 behaalde studiepunten in een academische bachelor kom je in aanmerking voor een vrijstelling van deelname aan de starttoets. ' +
          'Je vraagt die aan via de procedure van de universiteit waar je wil inschrijven, met de nodige bewijsstukken.',
          'Een vrijstelling van deelname betekent niet automatisch dat je ook geen remediëring moet volgen. ' +
          'Dat is enkel zo als je kan instappen in een verkorte bachelor of als je studiepunten als gelijkwaardig aan de startcompetenties van de opleiding gelden.'
        ],
        links: univLinks().concat([LINK.alternatief])
      };
      if (a2 === 'herin') return {
        uitkomst: 'groen', titel: 'Je hoeft niet deel te nemen',
        tekst: [
          'Schrijf je je opnieuw in voor een opleiding met starttoets waarvoor je eerder al een diplomacontract had, ' +
          'dan ben je een herinschrijver. Herinschrijvers moeten niet deelnemen aan de starttoets.',
          'Volgde je eerder al de verplichte remediëring voor deze opleiding? Dan hoef je die niet nog eens te volgen, ' +
          'ook niet aan een andere universiteit. Het attest van remediëring is vijf academiejaren geldig. ' +
          'Vraag het aan bij de universiteit waar je de remediëring volgde.'
        ],
        links: univLinks().concat([LINK.reglement])
      };
      return {
        uitkomst: 'rood', titel: 'Zonder toets kan je niet inschrijven',
        tekst: [
          'Voor deze opleiding moet je deelnemen aan een start- of ijkingstoets. ' +
          'Remediëring volgen in de plaats van de toets kan niet.',
          `Schrijf je dus in voor een toets: op ${SESSIES.s1} (inschrijven tot ${SESSIES.s1deadline}) ` +
          `of op ${SESSIES.s2} (inschrijven tot ${SESSIES.s2deadline}). Inschrijven is gratis.`,
          'Je hoeft niet te slagen om te kunnen inschrijven: deelnemen volstaat. Slaag je niet, dan volg je wel verplichte remediëring.',
          'Kan je door ziekte of overmacht niet deelnemen? Bezorg dan binnen drie werkdagen na de toets een attest. ' +
          'Je kan ook een uitzondering op basis van <strong>bijzondere individuele omstandigheden</strong> aanvragen bij de uitzonderingscommissie van de universiteit.'
        ],
        acties: [oefen],
        links: [LINK.inschrijven, LINK.vind].concat(univLinks())
      };
    }
    return null;
  }

  // Gevolg van deelname aan een andere toets (of een toelatingsexamen) voor opleiding 'code'.
  function gevolgAndereToets(code, bron, a, oefen, extraEt, isExamen) {
    const soort = compat(code, bron);
    const naamX = klein(toets(code).naam);
    const uitzondering = isExamen
      ? [`Deelname aan ${EXAMENS[bron].naam} geeft recht op een <strong>standaarduitzondering</strong>: ` +
         'je bent dan vrijgesteld van deelname aan de starttoets. Vraag die aan via de procedure van je universiteit, met bewijsstukken.']
      : [];
    const deToets = isExamen ? EXAMENS[bron].naam : 'de ' + klein(naamToets(bron));
    const beide = isExamen ? [] : [
      'Twijfel je tussen opleidingen? Je mag aan twee toetsen deelnemen, één in juli en één in augustus. ' +
      `Zo kan je zowel ${deToets} als de starttoets ${naamX} afleggen.`
    ];

    if (soort === 'onbekend') return {
      uitkomst: 'blauw', titel: 'Je kan inschrijven; vraag na of je remediëring zal moeten volgen',
      tekst: uitzondering.concat([
        (isExamen ? '' : 'Deelnemen aan een start- of ijkingstoets volstaat om te mogen inschrijven. ') +
        `De starttoets ${naamX} is nieuw vanaf 2027. ` +
        'Op de website staat nog geen lijst van toetsen die hiermee compatibel zijn.',
        'Slaag je niet voor de starttoets van de opleiding zelf of voor een compatibele toets, dan legt de universiteit je verplichte remediëring op. ' +
        'Vraag bij je universiteit na hoe ze met jouw toets omgaat. Wil je zeker zijn, kies dan de starttoets van de opleiding zelf.'
      ]).concat(beide),
      acties: [oefen],
      links: [LINK.compat].concat(univLinks())
    };

    if (soort === 'nee') return {
      uitkomst: 'oranje', titel: 'Je kan inschrijven, maar je zal sowieso remediëring volgen',
      tekst: uitzondering.concat([
        (isExamen ? '' : 'Deelnemen aan een andere start- of ijkingstoets volstaat om te mogen inschrijven. ') +
        `Maar ${deToets} is <strong>niet compatibel</strong> met de starttoets ${naamX}. ` +
        'Daarom zal je, wat je resultaat ook is, de verplichte remediëring van de opleiding moeten volgen.'
      ]).concat(remediering(code).slice(1)).concat([
        `Wil je de remediëring vermijden? Neem dan (ook) deel aan de starttoets ${naamX} en slaag ervoor.`
      ]).concat(beide).concat(extraEt),
      acties: [oefen],
      links: [LINK.compat].concat(univLinks())
    };

    // compatibel of gedeeltelijk compatibel: het resultaat telt
    if (!a) {
      const v = watAlsVraag(bron, deToets, false);
      v.uitleg = `${Hoofd(deToets)} is <strong>${soort === 'gc' ? 'gedeeltelijk ' : ''}compatibel</strong> met de starttoets ${naamX}: ` +
        'je resultaat telt dus mee. ' + v.uitleg;
      return v;
    }
    const titel = rest => isExamen ? 'Met een standaarduitzondering: ' + rest : Hoofd(rest);

    if (a === 'slaagt' && soort === 'c') return {
      uitkomst: 'groen', titel: titel('als je slaagt, volg je geen remediëring'),
      tekst: uitzondering.concat([
        `${Hoofd(deToets)} is <strong>compatibel</strong> met de starttoets ${naamX}. ` +
        'Slaag je ervoor, dan kan je inschrijven zonder remediëring.'
      ]).concat(extraEt),
      acties: [oefen],
      links: [LINK.compat].concat(univLinks())
    };

    if (a === 'slaagt') return {
      uitkomst: 'oranje', titel: titel('als je slaagt, volg je enkel remediëring chemie'),
      tekst: uitzondering.concat([
        `${Hoofd(deToets)} is <strong>gedeeltelijk compatibel</strong>: die toets bevat geen chemie. ` +
        'Slaag je ervoor, dan moet je enkel de verplichte remediëring <strong>chemie</strong> volgen.',
        'Remediëring zijn lessen en oefeningen, online of op de campus. Je volgt ze het best vóór de start van het academiejaar.'
      ]).concat(beide),
      acties: [oefen],
      links: [LINK.compat].concat(univLinks())
    };

    return {
      uitkomst: 'oranje', titel: titel('als je niet slaagt, volg je verplichte remediëring'),
      tekst: uitzondering.concat([
        `${Hoofd(deToets)} is ${soort === 'gc' ? 'gedeeltelijk ' : ''}compatibel met de starttoets ${naamX}. ` +
        'Slaag je er niet voor, dan kan je toch inschrijven.'
      ]).concat(remediering(code)).concat(
        soort === 'gc' ? ['Chemie moet je in elk geval remediëren, omdat die toets geen chemie bevat.'] : []
      ).concat(isExamen ? [] : [
        `Je kan ook nog deelnemen aan de starttoets ${naamX}. Slaag je daarvoor, dan vervalt de remediëring.`
      ]).concat(extraEt),
      acties: [oefen],
      links: [LINK.compat, LINK.reglement].concat(univLinks())
    };
  }

  function knoopIjking(code, pad) {
    const t = toets(code);
    const [a1, a2] = pad;
    const oefen = { href: 'index.html#/toets/' + code, label: 'Oefen een echte vraag van de ijkingstoets ' + klein(t.naam) };

    if (!a1) return {
      vraag: 'Aan welke toets wil je deelnemen?',
      uitleg: `${opleiding(OPL).naam} heeft een <strong>ijkingstoets</strong>: niet verplicht, wel sterk aanbevolen. ` +
              'Je kan inschrijven, wat je resultaat ook is.',
      opties: [
        { id: 'eigen', label: 'Aan de ijkingstoets van deze opleiding', sub: naamToets(code) },
        { id: 'ander', label: 'Aan een andere start- of ijkingstoets', sub: 'bijvoorbeeld omdat je nog twijfelt tussen opleidingen' },
        { id: 'geen', label: 'Ik wil geen toets afleggen', sub: 'Kan dat?' }
      ]
    };

    if (a1 === 'eigen') {
      if (!a2) return watAlsVraag(code, 'de ' + klein(naamToets(code)), true);
      if (a2 === 'slaagt') return {
        uitkomst: 'groen', titel: 'Als je slaagt: je start goed voorbereid',
        tekst: ['Slaag je voor de ijkingstoets, dan sluit je voorkennis goed aan bij wat de opleiding verwacht. Je kan inschrijven en met vertrouwen starten.',
                'Je deelnameattest is bovendien vijf academiejaren geldig, ook als je later toch kiest voor een opleiding met starttoets.'],
        acties: [oefen],
        links: univLinks()
      };
      if (a2 === 'niet') return {
        uitkomst: 'blauw', titel: 'Als je niet slaagt: je kan toch inschrijven; remediëring is vrijblijvend',
        tekst: ['Ook als je niet slaagt, kan je gewoon inschrijven. Bij een ijkingstoets is remediëring <strong>niet verplicht</strong>.',
                'Je resultaat toont dan wel dat je voorkennis nog niet helemaal aansluit. Je kan die bijspijkeren, bijvoorbeeld met een zomercursus of de ' +
                'vrijblijvende remediëring van je universiteit. De feedback in je resultaatmail toont welke onderdelen minder goed gingen.',
                'Je kan je resultaat ook bespreken met de studieadviseurs van een universiteit: ' +
                'elke deelnemer heeft recht op een feedbackgesprek. Zo kan je je studiekeuze nog eens toetsen.'],
        acties: [oefen],
        links: univLinks()
      };
      return praktisch(code, [], oefen);
    }
    if (a1 === 'ander') return {
      uitkomst: 'blauw', titel: 'Je kan inschrijven',
      tekst: ['Voor een opleiding met ijkingstoets is deelname niet verplicht: je kan gewoon inschrijven.',
              `Een andere toets zegt wel minder over de voorkennis die ${klein(opleiding(OPL).naam)} verwacht. ` +
              `De ijkingstoets ${klein(t.naam)} vindt enkel plaats op ${SESSIES.s1} (inschrijven tot ${SESSIES.s1deadline}). ` +
              `Twijfel je tussen opleidingen? Je mag aan twee toetsen deelnemen: één in juli en een starttoets in augustus. ` +
              'Twee toetsen op dezelfde dag kan niet.'],
      acties: [oefen],
      links: [LINK.inschrijven, LINK.vind]
    };
    return {
      uitkomst: 'blauw', titel: 'Je kan inschrijven zonder toets; deelnemen is wel aangeraden',
      tekst: ['Voor een opleiding met ijkingstoets is deelname niet verplicht: je kan gewoon inschrijven.',
              'Toch raden de universiteiten aan om deel te nemen. De toets toont of je goed voorbereid start. ' +
              `De ijkingstoets ${klein(t.naam)} vindt enkel plaats op <strong>${SESSIES.s1}</strong> ` +
              `(inschrijven tot ${SESSIES.s1deadline}). Inschrijven is gratis.`,
              'Bijkomend voordeel: met je deelnameattest kan je vijf academiejaren lang ook inschrijven voor een opleiding met starttoets.'],
      acties: [oefen],
      links: [LINK.inschrijven, LINK.vind]
    };
  }

  function knoopAndere() {
    return {
      uitkomst: 'blauw', titel: 'Voor jouw opleiding is geen toets verplicht',
      tekst: ['Staat je opleiding niet in de lijst, dan heeft ze geen starttoets. Je kan inschrijven zonder toets.',
              'Toch kan deelnemen nuttig zijn. Kies dan de toets die het dichtst aanleunt bij je studiekeuze: ' +
              'zo weet je of je voorkennis volstaat. Je deelnameattest blijft vijf academiejaren geldig, ' +
              'ook als je later toch kiest voor een opleiding met starttoets.',
              `De toetsen van 2027 vinden plaats op ${SESSIES.s1} en (enkel de starttoetsen) op ${SESSIES.s2}.`],
      acties: [{ href: 'index.html', label: 'Oefen een vraag van een start- of ijkingstoets' }],
      links: [LINK.vind, LINK.faq]
    };
  }

  let OPL = null;   // slug van de gekozen opleiding

  function knoop(slug, pad) {
    OPL = slug;
    if (slug === 'andere') return pad.length ? null : knoopAndere();
    const o = opleiding(slug);
    if (!o) return null;
    return isStart(o.code) ? knoopStart(o.code, pad) : knoopIjking(o.code, pad);
  }

  /* ---------- weergave ---------- */

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hashVoor = (slug, pad) => '#/' + [slug].concat(pad).join('/');

  // Korte tekst voor een gekozen antwoord in het spoor bovenaan.
  function labelVoor(slug, padTot, id) {
    const k = knoop(slug, padTot);
    const opt = k && k.opties && k.opties.find(x => x.id === id);
    return opt ? opt.label : id;
  }

  function toonKeuze() {
    $('kies').hidden = false;
    $('stap').hidden = true;
    document.title = 'Wat betekent de start- of ijkingstoets voor jou? – interactief schema';
  }

  function bouwKeuze() {
    const start = $('opl-start'), ijk = $('opl-ijk');
    OPLEIDINGEN.forEach(o => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'toets';
      a.href = hashVoor(o.slug, []);
      a.dataset.zoek = (o.naam + ' ' + toets(o.code).naam).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      a.innerHTML = `<span class="naam">${esc(o.naam)}</span><span class="opl">${isStart(o.code) ? 'Starttoets' : 'IJkingstoets'} ${esc(klein(toets(o.code).naam))}</span>`;
      li.appendChild(a);
      (isStart(o.code) ? start : ijk).appendChild(li);
    });
    $('zoek-opl').addEventListener('input', e => {
      const q = e.target.value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
      let n = 0;
      document.querySelectorAll('#kies .toetsen li').forEach(li => {
        const a = li.querySelector('a');
        const ok = !q || !a.dataset.zoek || a.dataset.zoek.includes(q);
        li.hidden = !ok;
        if (ok && a.dataset.zoek) n++;
      });
      $('opl-geen').hidden = n > 0;
      // verberg een groep (starttoets/ijkingstoets) waarin niets meer overblijft
      ['opl-start', 'opl-ijk'].forEach(id => {
        $(id).closest('section').hidden = ![...$(id).children].some(li => !li.hidden);
      });
    });
  }

  function toonStap(slug, pad) {
    OPL = slug;
    const o = opleiding(slug);
    const k = o && knoop(slug, pad);
    if (!k) { location.hash = '#/'; return; }

    $('kies').hidden = true;
    $('stap').hidden = false;

    // spoor van gekozen antwoorden
    const spoor = $('spoor');
    spoor.innerHTML = '';
    const items = [{ href: '#/', label: 'Opleiding' }, { href: hashVoor(slug, []), label: o.naam }];
    pad.forEach((id, i) => items.push({ href: hashVoor(slug, pad.slice(0, i + 1)), label: labelVoor(slug, pad.slice(0, i), id) }));
    items.forEach((it, i) => {
      const li = document.createElement('li');
      if (i === items.length - 1) { li.innerHTML = `<span aria-current="step">${esc(it.label)}</span>`; }
      else { li.innerHTML = `<a href="${it.href}">${esc(it.label)}</a>`; }
      spoor.appendChild(li);
    });

    $('terug').href = pad.length ? hashVoor(slug, pad.slice(0, -1)) : '#/';
    $('terug').textContent = pad.length ? '← Vorige vraag' : '← Kies een andere opleiding';

    const kaart = $('kaart');
    if (k.vraag) {
      kaart.className = 'kaart schema-vraag';
      kaart.innerHTML =
        `<p class="soort">Vraag ${pad.length + 1}</p>` +
        `<h1 id="kop" tabindex="-1">${esc(k.vraag)}</h1>` +
        (k.uitleg ? `<p class="voor">${k.uitleg}</p>` : '') +
        `<ul class="keuzes${k.raster ? ' raster' : ''}">` +
        k.opties.map(op => `<li><a class="keuze" href="${hashVoor(slug, pad.concat(op.id))}">` +
          `<span class="naam">${esc(op.label)}</span>${op.sub ? `<span class="opl">${esc(op.sub)}</span>` : ''}</a></li>`).join('') +
        '</ul>';
      document.title = k.vraag + ' – Wat betekent de toets?';
    } else {
      const icoon = { groen: '✓', oranje: '!', blauw: 'i', rood: '✕' }[k.uitkomst];
      kaart.className = 'kaart uitkomst ' + k.uitkomst;
      kaart.innerHTML =
        `<p class="soort">Wat betekent dit?</p>` +
        `<div class="uitkomst-kop"><span class="icoon" aria-hidden="true">${icoon}</span>` +
        `<h1 id="kop" tabindex="-1">${esc(k.titel)}</h1></div>` +
        k.tekst.map(p => `<p>${p}</p>`).join('') +
        ((k.acties || []).length ? '<div class="knoppen">' + k.acties.map(a => `<a class="knop" href="${a.href}">${esc(a.label)}</a>`).join('') + '</div>' : '') +
        ((k.links || []).length ? '<div class="meer-info"><h2>Meer info</h2><ul>' +
          k.links.map(([u, l]) => `<li><a href="${u}" target="_blank" rel="noopener">${esc(l)}</a></li>`).join('') + '</ul></div>' : '') +
        `<p class="opnieuw"><a href="#/">Begin opnieuw</a> · <a href="${hashVoor(slug, [])}">Andere antwoorden voor ${esc(o.naam)}</a></p>`;
      document.title = k.titel + ' – Wat betekent de toets?';
    }
    const kop = $('kop');
    if (kop && document.activeElement !== document.body) kop.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function route() {
    const delen = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    if (!delen.length) { toonKeuze(); return; }
    toonStap(delen[0], delen.slice(1));
  }

  bouwKeuze();
  window.addEventListener('hashchange', route);
  route();

  // voor tests
  window.SCHEMA = { knoop, OPLEIDINGEN, COMPAT };
})();
