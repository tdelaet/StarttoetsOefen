/* Starttoets oefenen — startscherm, modulescherm en vraagscherm.
   Navigatie via de URL-hash, zodat elke toets en module een eigen link heeft:
     #/                      startscherm
     #/toets/wb              modulescherm van toets 'wb'
                             (een toets met maar één module toont meteen de vraag)
     #/toets/wb/chemie       de demovraag van module 'chemie' van toets 'wb'
   De inhoud komt uit vragen.js (window.TOETSEN). */
(function () {
  'use strict';

  const TOETSEN = window.TOETSEN || [];
  const LETTERS = ['A', 'B', 'C', 'D'];
  const $ = id => document.getElementById(id);

  // Teksten in de taal van de toets (de Engelstalige toetsen krijgen Engelse knoppen).
  const T = {
    nl: {
      voor: 'Voor', check: 'Controleer', opnieuw: 'Probeer opnieuw', toon: 'Toon het juiste antwoord',
      juist: 'Juist!', fout: 'Fout.', foutUitleg: 'Dat is niet het juiste antwoord. Probeer het nog eens.',
      juistIs: l => `Het juiste antwoord is ${l}.`,
      procent: p => `In de echte toets beantwoordde ${p}&nbsp;% van de deelnemers deze vraag juist.`,
      bron: 'Bron', pdf: 'bekijk de volledige toets (pdf)', meer: 'Meer oefenen? Bekijk alle oude toetsen bij',
      voorbereiding: 'Voorbereiding', terug: '← Kies een andere toets', terugModule: '← Kies een andere module',
      andere: 'Kies een andere module', legend: 'Kies één antwoord', titel: 'oefenvraag',
      module: 'Module', modules: n => `Deze toets bestaat uit ${n} modules. Uit welke module wil je een vraag oplossen?`,
      nietVrij: 'Geen vragen vrijgegeven',
      voetnoot: 'Van sommige modules worden geen vragen openbaar gemaakt, omdat ze ook als interne controle voor de toets dienen.'
    },
    en: {
      voor: 'For', check: 'Check', opnieuw: 'Try again', toon: 'Show the correct answer',
      juist: 'Correct!', fout: 'Wrong.', foutUitleg: 'That is not the correct answer. Give it another try.',
      juistIs: l => `The correct answer is ${l}.`,
      procent: p => `In the real test ${p}% of the participants answered this question correctly.`,
      bron: 'Source', pdf: 'view the full document (pdf)', meer: 'Want more practice? See',
      voorbereiding: 'Preparation', terug: '← Choose another test', terugModule: '← Choose another module',
      andere: 'Choose another module', legend: 'Choose one answer', titel: 'practice question',
      module: 'Module', modules: n => `This test consists of ${n} modules. From which module would you like to try a question?`,
      nietVrij: 'No questions published',
      voetnoot: 'For some modules no sample questions are published.'
    }
  };

  const taal = t => T[t.taal || 'nl'];
  const metVraag = t => t.modules.filter(m => m.vraag);

  /* ---------- startscherm ---------- */

  function isIjking(t) { return t.soort === 'IJkingstoets'; }

  function kaartVoorToets(t) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'toets';
    a.href = '#/toets/' + t.code;
    a.dataset.zoek = [t.naam, t.code, ...t.opleidingen.map(o => o.naam)].join(' ').toLowerCase();
    const n = t.modules.length;
    a.innerHTML =
      `<span class="naam">${t.naam}</span>` +
      `<span class="opl">${t.opleidingen.map(o => o.naam).join(' · ')}</span>` +
      (n > 1 ? `<span class="aantal">${n} modules</span>` : '') +
      `<span class="code">${t.code}</span>`;
    li.appendChild(a);
    return li;
  }

  function bouwStart() {
    const start = $('lijst-start'), ijk = $('lijst-ijk');
    TOETSEN.forEach(t => (isIjking(t) ? ijk : start).appendChild(kaartVoorToets(t)));
    $('zoek').addEventListener('input', filter);
  }

  // Zoeken zonder accenten, zodat "artificiele" ook "artificiële" vindt.
  const normaal = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  function filter() {
    const q = normaal($('zoek').value.trim());
    let zichtbaar = 0;
    document.querySelectorAll('#start .toetsen li').forEach(li => {
      const ok = !q || normaal(li.firstChild.dataset.zoek).includes(q);
      li.hidden = !ok;
      if (ok) zichtbaar++;
    });
    document.querySelectorAll('#start section[aria-labelledby]').forEach(sec => {
      sec.hidden = !sec.querySelector('li:not([hidden])');
    });
    $('geen').hidden = zichtbaar > 0;
  }

  /* ---------- modulescherm ---------- */

  function kopTekst(t, prefix) {
    const tx = taal(t);
    $(prefix + '-soort').textContent = t.soort + ' · ' + t.code;
    $(prefix + '-naam').textContent = t.naam;
    $(prefix + '-voor').textContent = tx.voor + ': ' + t.opleidingen.map(o => o.naam).join(', ');
  }

  function toonModules(t) {
    const tx = taal(t);
    document.documentElement.lang = t.taal || 'nl';
    kopTekst(t, 'm');
    $('m-terug').textContent = tx.terug;
    $('m-uitleg').textContent = tx.modules(t.modules.length);
    $('m-lijst').innerHTML = t.modules.map((m, i) => {
      const inhoud =
        `<span class="naam">${m.naam}</span>` +
        `<span class="opl">${m.vraag ? (m.aantal || '') : tx.nietVrij + (m.aantal ? ' · ' + m.aantal : '')}</span>` +
        `<span class="code">${tx.module} ${i + 1}</span>`;
      return m.vraag
        ? `<li><a class="toets" href="#/toets/${t.code}/${m.id}">${inhoud}</a></li>`
        : `<li><div class="toets niet-vrij" aria-disabled="true">${inhoud}</div></li>`;
    }).join('');
    $('m-voetnoot').hidden = metVraag(t).length === t.modules.length;
    $('m-voetnoot').textContent = tx.voetnoot;

    toonScherm('modules');
    document.title = t.naam + ' – ' + tx.titel;
    $('m-naam').focus({ preventScroll: true });
  }

  /* ---------- vraagscherm ---------- */

  let huidige = null;   // { toets, module } die nu getoond wordt
  let beantwoord = false;

  function toonVraag(t, m) {
    huidige = { toets: t, module: m };
    beantwoord = false;
    const v = m.vraag, tx = taal(t);
    const meerdere = t.modules.length > 1;
    document.documentElement.lang = t.taal || 'nl';

    kopTekst(t, 'q');
    $('terug').textContent = meerdere ? tx.terugModule : tx.terug;
    $('terug').href = meerdere ? '#/toets/' + t.code : '#/';
    $('q-module').hidden = !meerdere;
    $('q-module').textContent = meerdere
      ? `${tx.module} ${t.modules.indexOf(m) + 1}: ${m.naam}` : '';
    $('q-tekst').innerHTML = v.tekst;

    const figs = v.figuur ? [].concat(v.figuur) : [];
    $('q-figuur').innerHTML = figs.map(f =>
      `<img src="${f.src}" alt="${f.alt}" class="${f.klein ? 'klein' : ''}" loading="lazy">`).join('');

    $('q-vraagzin').hidden = !v.vraagzin;
    $('q-vraagzin').textContent = v.vraagzin || '';

    $('q-legend').textContent = tx.legend;
    $('q-opties').innerHTML = v.opties.map((o, i) =>
      `<label class="optie" data-i="${i}">
         <input type="radio" name="antwoord" value="${i}">
         <span class="letter">${LETTERS[i]}</span>
         <span class="tekst">${o}</span>
       </label>`).join('');

    $('q-check').textContent = tx.check;
    $('q-opnieuw').textContent = tx.opnieuw;
    $('q-toon').textContent = tx.toon;
    $('q-andere').textContent = tx.andere;
    $('q-andere').href = '#/toets/' + t.code;
    zetKnoppen('vraag');
    $('q-feedback').className = 'feedback';
    $('q-feedback').innerHTML = '';

    $('q-bron').innerHTML = `<strong>${tx.bron}:</strong> ${v.bron} — ` +
      `<a href="${v.pdf}" target="_blank" rel="noopener">${tx.pdf}</a>`;
    $('q-opmerking').hidden = !v.opmerking;
    $('q-opmerking').textContent = v.opmerking || '';
    const voorbereiding = window.SITE + '/opleidingen/' + t.opleidingen[0].slug + '/voorbereiding';
    $('q-meer').innerHTML = `${tx.meer} <a href="${voorbereiding}" target="_blank" rel="noopener">${tx.voorbereiding}</a>.`;

    toonScherm('quiz');
    document.title = t.naam + (meerdere ? ' – ' + m.naam : '') + ' – ' + tx.titel;
    $('q-naam').focus({ preventScroll: true });
  }

  // Welke knoppen zichtbaar zijn: 'vraag' (nog niet beantwoord), 'juist', 'fout' of 'oplossing'.
  function zetKnoppen(stand) {
    const meerdere = huidige.toets.modules.length > 1 && metVraag(huidige.toets).length > 1;
    $('q-check').hidden = stand !== 'vraag';
    $('q-check').disabled = true;
    $('q-opnieuw').hidden = stand !== 'fout';
    $('q-toon').hidden = stand !== 'fout';
    $('q-andere').hidden = !meerdere || !(stand === 'juist' || stand === 'oplossing');
  }

  function gekozen() {
    const r = document.querySelector('#q-opties input:checked');
    return r ? Number(r.value) : null;
  }

  function controleer(e) {
    e.preventDefault();
    const keuze = gekozen();
    if (keuze === null || beantwoord) return;
    const v = huidige.module.vraag, tx = taal(huidige.toets);
    const ok = keuze === v.juist;
    beantwoord = true;

    document.querySelectorAll('#q-opties input').forEach(r => { r.disabled = true; });
    document.querySelector(`.optie[data-i="${keuze}"]`).classList.add(ok ? 'is-juist' : 'is-fout');

    const fb = $('q-feedback');
    fb.className = 'feedback ' + (ok ? 'juist' : 'fout');
    fb.innerHTML = ok
      ? `<strong>${tx.juist}</strong>` + (v.procent ? ` <span>${tx.procent(v.procent)}</span>` : '')
      : `<strong>${tx.fout}</strong> <span>${tx.foutUitleg}</span>`;
    zetKnoppen(ok ? 'juist' : 'fout');
  }

  function opnieuw() {
    beantwoord = false;
    document.querySelectorAll('#q-opties input').forEach(r => { r.disabled = false; r.checked = false; });
    document.querySelectorAll('.optie').forEach(l => l.classList.remove('is-juist', 'is-fout', 'is-oplossing'));
    $('q-feedback').className = 'feedback';
    $('q-feedback').innerHTML = '';
    zetKnoppen('vraag');
  }

  function toonOplossing() {
    const v = huidige.module.vraag, tx = taal(huidige.toets);
    document.querySelector(`.optie[data-i="${v.juist}"]`).classList.add('is-oplossing');
    $('q-feedback').innerHTML = `<strong>${tx.fout}</strong> <span>${tx.juistIs(LETTERS[v.juist])}</span>` +
      (v.procent ? ` <span>${tx.procent(v.procent)}</span>` : '');
    zetKnoppen('oplossing');
  }

  /* ---------- navigatie ---------- */

  function toonScherm(id) {
    ['start', 'modules', 'quiz'].forEach(s => { $(s).hidden = s !== id; });
    window.scrollTo(0, 0);
  }

  function route() {
    const m = location.hash.match(/^#\/toets\/([a-z]+)(?:\/([a-z-]+))?/);
    const t = m && TOETSEN.find(x => x.code === m[1]);
    if (t) {
      const mod = m[2] && t.modules.find(x => x.id === m[2] && x.vraag);
      if (mod) { toonVraag(t, mod); return; }
      if (t.modules.length === 1) { toonVraag(t, t.modules[0]); return; }
      toonModules(t);
      return;
    }
    huidige = null;
    document.documentElement.lang = 'nl';
    document.title = 'Oefen een vraag van de start- en ijkingstoets';
    toonScherm('start');
  }

  bouwStart();
  $('q-opties').addEventListener('change', () => { $('q-check').disabled = gekozen() === null; });
  $('q-form').addEventListener('submit', controleer);
  $('q-opnieuw').addEventListener('click', opnieuw);
  $('q-toon').addEventListener('click', toonOplossing);
  window.addEventListener('hashchange', route);
  route();
})();
