/* Starttoets oefenen — startscherm en vraagscherm.
   Navigatie via de URL-hash, zodat elke toets een eigen link heeft:
     #/            startscherm
     #/toets/ir    de demovraag van toets 'ir'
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
      voorbereiding: 'Voorbereiding', terug: '← Kies een andere toets', legend: 'Kies één antwoord', titel: 'oefenvraag'
    },
    en: {
      voor: 'For', check: 'Check', opnieuw: 'Try again', toon: 'Show the correct answer',
      juist: 'Correct!', fout: 'Wrong.', foutUitleg: 'That is not the correct answer. Give it another try.',
      juistIs: l => `The correct answer is ${l}.`,
      procent: p => `In the real test ${p}% of the participants answered this question correctly.`,
      bron: 'Source', pdf: 'view the full document (pdf)', meer: 'Want more practice? See',
      voorbereiding: 'Preparation', terug: '← Choose another test', legend: 'Choose one answer', titel: 'practice question'
    }
  };

  /* ---------- startscherm ---------- */

  function isIjking(t) { return t.soort === 'IJkingstoets'; }

  function kaartVoorToets(t) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.className = 'toets';
    a.href = '#/toets/' + t.code;
    a.dataset.zoek = [t.naam, t.code, ...t.opleidingen.map(o => o.naam)].join(' ').toLowerCase();
    a.innerHTML =
      `<span class="naam">${t.naam}</span>` +
      `<span class="opl">${t.opleidingen.map(o => o.naam).join(' · ')}</span>` +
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
    document.querySelectorAll('.toetsen li').forEach(li => {
      const ok = !q || normaal(li.firstChild.dataset.zoek).includes(q);
      li.hidden = !ok;
      if (ok) zichtbaar++;
    });
    document.querySelectorAll('#start section[aria-labelledby]').forEach(sec => {
      sec.hidden = !sec.querySelector('li:not([hidden])');
    });
    $('geen').hidden = zichtbaar > 0;
  }

  /* ---------- vraagscherm ---------- */

  let huidige = null;   // de toets die nu getoond wordt
  let beantwoord = false;

  function toonVraag(t) {
    huidige = t;
    beantwoord = false;
    const v = t.vraag, tx = T[t.taal || 'nl'];
    document.documentElement.lang = t.taal || 'nl';

    $('terug').textContent = tx.terug;
    $('q-soort').textContent = t.soort + ' · ' + t.code;
    $('q-naam').textContent = t.naam;
    $('q-voor').textContent = tx.voor + ': ' + t.opleidingen.map(o => o.naam).join(', ');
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
    $('q-check').disabled = true;
    $('q-check').hidden = false;
    $('q-opnieuw').textContent = tx.opnieuw;
    $('q-opnieuw').hidden = true;
    $('q-toon').textContent = tx.toon;
    $('q-toon').hidden = true;
    $('q-feedback').className = 'feedback';
    $('q-feedback').innerHTML = '';

    $('q-bron').innerHTML = `<strong>${tx.bron}:</strong> ${v.bron} — ` +
      `<a href="${v.pdf}" target="_blank" rel="noopener">${tx.pdf}</a>`;
    $('q-opmerking').hidden = !v.opmerking;
    $('q-opmerking').textContent = v.opmerking || '';
    const voorbereiding = window.SITE + '/opleidingen/' + t.opleidingen[0].slug + '/voorbereiding';
    $('q-meer').innerHTML = `${tx.meer} <a href="${voorbereiding}" target="_blank" rel="noopener">${tx.voorbereiding}</a>.`;

    $('start').hidden = true;
    $('quiz').hidden = false;
    document.title = t.naam + ' – ' + tx.titel;
    window.scrollTo(0, 0);
    $('q-naam').focus({ preventScroll: true });
  }

  function gekozen() {
    const r = document.querySelector('#q-opties input:checked');
    return r ? Number(r.value) : null;
  }

  function controleer(e) {
    e.preventDefault();
    const keuze = gekozen();
    if (keuze === null || beantwoord) return;
    const v = huidige.vraag, tx = T[huidige.taal || 'nl'];
    const ok = keuze === v.juist;
    beantwoord = true;

    document.querySelectorAll('#q-opties input').forEach(r => { r.disabled = true; });
    const label = document.querySelector(`.optie[data-i="${keuze}"]`);
    label.classList.add(ok ? 'is-juist' : 'is-fout');

    const fb = $('q-feedback');
    fb.className = 'feedback ' + (ok ? 'juist' : 'fout');
    if (ok) {
      fb.innerHTML = `<strong>${tx.juist}</strong>` + (v.procent ? ` <span>${tx.procent(v.procent)}</span>` : '');
    } else {
      fb.innerHTML = `<strong>${tx.fout}</strong> <span>${tx.foutUitleg}</span>`;
    }
    $('q-check').hidden = true;
    $('q-opnieuw').hidden = ok;
    $('q-toon').hidden = ok;
  }

  function opnieuw() {
    beantwoord = false;
    document.querySelectorAll('#q-opties input').forEach(r => { r.disabled = false; r.checked = false; });
    document.querySelectorAll('.optie').forEach(l => l.classList.remove('is-juist', 'is-fout', 'is-oplossing'));
    $('q-feedback').className = 'feedback';
    $('q-feedback').innerHTML = '';
    $('q-check').hidden = false;
    $('q-check').disabled = true;
    $('q-opnieuw').hidden = true;
    $('q-toon').hidden = true;
  }

  function toonOplossing() {
    const v = huidige.vraag, tx = T[huidige.taal || 'nl'];
    document.querySelector(`.optie[data-i="${v.juist}"]`).classList.add('is-oplossing');
    $('q-feedback').innerHTML = `<strong>${tx.fout}</strong> <span>${tx.juistIs(LETTERS[v.juist])}</span>` +
      (v.procent ? ` <span>${tx.procent(v.procent)}</span>` : '');
    $('q-toon').hidden = true;
    $('q-opnieuw').hidden = true;
  }

  /* ---------- navigatie ---------- */

  function route() {
    const m = location.hash.match(/^#\/toets\/([a-z]+)/);
    const t = m && TOETSEN.find(x => x.code === m[1]);
    if (t) { toonVraag(t); return; }
    huidige = null;
    document.documentElement.lang = 'nl';
    document.title = 'Oefen een vraag van de start- en ijkingstoets';
    $('quiz').hidden = true;
    $('start').hidden = false;
  }

  bouwStart();
  $('q-opties').addEventListener('change', () => { $('q-check').disabled = gekozen() === null; });
  $('q-form').addEventListener('submit', controleer);
  $('q-opnieuw').addEventListener('click', opnieuw);
  $('q-toon').addEventListener('click', toonOplossing);
  window.addEventListener('hashchange', route);
  route();
})();
