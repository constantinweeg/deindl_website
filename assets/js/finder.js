// Geflügelfinder: Rassenempfehlung per Schieberegler
//
// Datenbasis: eigene Aufzuchtdaten von gieseker.de (Legespitze, Gewicht mit
// 78 Wochen, Futterverbrauch) sowie gängige Richtwerte für die jährliche
// Legeleistung von Legehybriden und Rassegeflügel (u. a. huehner-hof.com,
// huehner-ratgeber.de, hausgarten.net).

const BREEDS = [
  { id: 'braun',        name: 'Braun',            img: 'assets/img/ge/I22_1.gif', eggs: 300, weight: 2.2, feed: 122, eiFarbe: 'braun',         note: 'Der bewährte Klassiker: zuverlässige Spitzenlegerin mit ruhigem Wesen, ideal für Einsteiger.' },
  { id: 'schwarz',      name: 'Schwarz',          img: 'assets/img/ge/I20.gif',   eggs: 290, weight: 2.3, feed: 125, eiFarbe: 'braun',         note: 'Robuste Vielleger-Hybride mit glänzend schwarzem Gefieder und brauner Eischale.' },
  { id: 'weiss',        name: 'Weiß',             img: 'assets/img/ge/I21_R.gif', eggs: 300, weight: 2.0, feed: 120, eiFarbe: 'weiß',          note: 'Leicht und effizient: viele weiße Eier bei niedrigem Futterverbrauch.' },
  { id: 'tricolor',     name: 'Tricolor',         img: 'assets/img/ge/I31.gif',   eggs: 270, weight: 2.1, feed: 120, eiFarbe: 'beige',         note: 'Hübsche dreifarbige Italiener-Hybride mit beigefarbenen Eiern.' },
  { id: 'sperber',      name: 'Sperber',          img: 'assets/img/ge/I19_R.gif', eggs: 280, weight: 2.5, feed: 128, eiFarbe: 'braun',         note: 'Kräftige, wetterharte Henne im Sperberkleid, legt fleißig braune Eier.' },
  { id: 'goldsperber',  name: 'Goldsperber',      img: 'assets/img/ge/I30.gif',   eggs: 275, weight: 2.5, feed: 128, eiFarbe: 'braun',         note: 'Wie der Sperber, nur in Gold: robust, zutraulich und legefreudig.' },
  { id: 'sussex',       name: 'Sussex',           img: 'assets/img/ge/I17_R.gif', eggs: 260, weight: 2.8, feed: 130, eiFarbe: 'braun',         note: 'Die Schwerste im Sortiment: viel Fleischansatz und trotzdem ordentliche Legeleistung: das klassische Zwiehuhn.' },
  { id: 'gruenleger',   name: 'Grünleger',        img: 'assets/img/ge/I13_I29.gif', eggs: 240, weight: 2.2, feed: 120, eiFarbe: 'grün',        note: 'Das besondere Frühstücksei: grüne Schale, sehr gute Schalenstabilität und feiner Eigengeschmack.' },
  { id: 'koenigsberger', name: 'Königsberger',    img: 'assets/img/ge/I14_1.gif', eggs: 260, weight: 2.3, feed: 121, eiFarbe: 'braun',         note: 'Ruhige, zutrauliche Henne in Grau-Weiß, beliebt in der Hobbyhaltung.' },
  { id: 'zwerge',       name: 'Zwerge (Welsumer)', img: 'assets/img/ge/I25.gif',  eggs: 180, weight: 0.9, feed: 65,  eiFarbe: 'braun',         note: 'Klein, wetterfest und äußerst sparsam im Futter, mit erstaunlich großen Eiern für ihre Größe.' },
  { id: 'dunklesussex', name: 'Dunkle Sussex',    img: 'assets/img/ge/I24_R.gif', eggs: 255, weight: 2.5, feed: 123, eiFarbe: 'braun',         note: 'Kräftige Sussex-Variante mit dunkler Zeichnung, ausgewogen in Fleisch und Legeleistung.' },
  { id: 'rebitaliener', name: 'Reb-Italiener',    img: 'assets/img/ge/I15.gif',   eggs: 250, weight: 2.2, feed: 120, eiFarbe: 'weiß',          note: 'Lebhafte, rebhuhnfarbige Italienerin: flink, aufmerksam und gute Futtersucherin im Auslauf.' },
  { id: 'maran',        name: 'Maran +',          img: 'assets/img/ge/I12_1.gif', eggs: 220, weight: 2.5, feed: 120, eiFarbe: 'dunkelbraun',   note: 'Berühmt für ihre schokoladenbraunen Eier, eine Rarität im Eierkarton.' },
  { id: 'rhodelaender', name: 'Rhodeländer',      img: 'assets/img/ge/I18.png',   eggs: 270, weight: 2.3, feed: 123, eiFarbe: 'braun',         note: 'Traditionsrasse mit ausdauernder Legeleistung über viele Jahre.' },
  { id: 'dalmatiner',   name: 'Dalmatiner',       img: 'assets/img/ge/I32.gif',   eggs: 250, weight: 2.1, feed: 120, eiFarbe: 'weiß',          note: 'Auffällig getupfte Italiener-Hybride, ein Hingucker im Auslauf.' },
  { id: 'silber',       name: 'Silber-Italiener', img: 'assets/img/ge/I16.gif',   eggs: 250, weight: 2.1, feed: 120, eiFarbe: 'weiß',          note: 'Elegante silberhalsige Henne, leichtfuttrig und legefreudig.' },
  { id: 'vorwerk',      name: 'Vorwerk',          img: 'assets/img/ge/I28.gif',   eggs: 175, weight: 2.3, feed: 130, eiFarbe: 'hell gelblich', note: 'Anspruchslos in der Haltung, ruhig und zutraulich: die Rasse fürs Herz, nicht für den Eierrekord.' }
];

// Wertebereiche zur Normierung der Abstände
const RANGES = {
  eggs:   { min: 150, max: 320 },
  weight: { min: 0.9, max: 2.8 },
  feed:   { min: 60,  max: 130 }
};

// Gewichtung: Legeleistung ist meist das Hauptkriterium
const WEIGHTS = { eggs: 0.45, weight: 0.25, feed: 0.30 };

const sliders = {
  eggs:   document.getElementById('sl-eggs'),
  weight: document.getElementById('sl-weight'),
  feed:   document.getElementById('sl-feed')
};
const labels = {
  eggs:   document.getElementById('val-eggs'),
  weight: document.getElementById('val-weight'),
  feed:   document.getElementById('val-feed')
};
const resultsEl = document.getElementById('finder-results');

function norm(key, value) {
  const r = RANGES[key];
  return (value - r.min) / (r.max - r.min);
}

function score(breed, wish) {
  let dist = 0;
  for (const key of ['eggs', 'weight', 'feed']) {
    dist += WEIGHTS[key] * Math.abs(norm(key, breed[key]) - norm(key, wish[key]));
  }
  return Math.round(100 * (1 - dist));
}

function fmtWeight(v) { return v.toFixed(1).replace('.', ','); }

function render() {
  const wish = {
    eggs:   Number(sliders.eggs.value),
    weight: Number(sliders.weight.value),
    feed:   Number(sliders.feed.value)
  };

  labels.eggs.textContent   = `${wish.eggs} Eier / Jahr`;
  labels.weight.textContent = `${fmtWeight(wish.weight)} kg Endgewicht`;
  labels.feed.textContent   = `${wish.feed} g / Tag`;

  const ranked = BREEDS
    .map(b => ({ ...b, match: score(b, wish) }))
    .sort((a, b) => b.match - a.match)
    .slice(0, 3);

  resultsEl.innerHTML = ranked.map((b, i) => `
    <article class="match-card${i === 0 ? ' best' : ''}">
      <div class="match-badge">${i === 0 ? '★ Beste Wahl · ' + b.match + ' %' : b.match + ' % passend'}</div>
      <div class="match-img"><img src="${b.img}" alt="${b.name}"></div>
      <div class="match-body">
        <h3>${b.name}</h3>
        <div class="match-meter" role="img" aria-label="Übereinstimmung ${b.match} Prozent"><span style="width:${b.match}%"></span></div>
        <ul class="quick-facts">
          <li><b>Legeleistung</b> ca. ${b.eggs} Eier/Jahr</li>
          <li><b>Endgewicht</b> ca. ${fmtWeight(b.weight)} kg</li>
          <li><b>Futterbedarf</b> ca. ${b.feed} g/Tag</li>
          <li><b>Eifarbe</b> ${b.eiFarbe}</li>
        </ul>
        <p class="match-note">${b.note}</p>
      </div>
    </article>
  `).join('');
}

if (resultsEl && sliders.eggs) {
  Object.values(sliders).forEach(sl => sl.addEventListener('input', render));
  render();
}
