'use strict';
/* Menda — catálogo, gusto y recomendaciones.
   Todo dato externo (APIs, CSV) se escapa antes de entrar en el DOM. */
const KIND = {F:'Película', S:'Serie', M:'Álbum', B:'Libro', P:'Pódcast', D:'Documental'};
const KINDS = ['F','S','M','B','P','D'];
const COL = ['#8e3b46','#1f4e79','#2f6b57','#5b3f8c','#8a5a2b'];
const W = {love:2, like:1, seen:0, no:-1, hide:-2};
const PAGE = 60;

const CATALOG = `F|Parasite|2019|sátira,clase social,humor negro,tensión
F|The Square|2017|sátira,incomodidad,arte,clase social
F|Toni Erdmann|2016|incomodidad,familia,humor negro,trabajo
F|Synecdoche, New York|2008|filosofía,poco convencional,identidad,arte
F|Nightcrawler|2014|medios,tensión,sátira,obsesión
F|Spirited Away|2001|fantasía,identidad,asombro,familia
S|Nathan for You|2013|incomodidad,poco convencional,conducta humana,humor negro
S|Fleabag|2016|incomodidad,humor negro,familia,intimidad
S|Severance|2022|trabajo,identidad,misterio,filosofía
S|The Rehearsal|2022|poco convencional,conducta humana,incomodidad,identidad
D|The Act of Killing|2012|investigación,poco convencional,conducta humana,política
D|Man on Wire|2008|obsesión,asombro,tensión
D|The Thin Blue Line|1988|investigación,crimen,poco convencional
D|HyperNormalisation|2016|política,medios,filosofía
M|OK Computer Radiohead|1997|alienación,tecnología,melancolía
M|To Pimp a Butterfly Kendrick Lamar|2015|clase social,política,identidad
M|El mal querer Rosalía|2018|intimidad,identidad,arte,tradición
M|Currents Tame Impala|2015|identidad,melancolía,asombro
M|Kind of Blue Miles Davis|1959|calma,arte,asombro
B|The Stranger|1942|filosofía,alienación,crimen
B|In Cold Blood|1966|investigación,crimen,conducta humana
B|Nineteen Eighty-Four|1949|política,tecnología,medios,tensión
B|Ficciones|1944|poco convencional,filosofía,misterio,asombro
B|Never Let Me Go|2005|melancolía,identidad,tecnología,intimidad
B|Bullshit Jobs|2018|trabajo,clase social,sátira,conducta humana
P|Serial|2014|investigación,crimen,misterio
P|Radiolab|2002|asombro,investigación,filosofía
P|Search Engine|2023|tecnología,investigación,conducta humana`;
const C = CATALOG.split('\n').filter(Boolean).map((l, id) => {
  const p = l.split('|');
  return {id, k:p[0], t:p[1], y:+p[2], g:p[3].split(',')};
});

let S = {r:{}, saved:[], adj:{}, sig:{}, img:{}, extra:[], keys:{}, duel:0, k:'', page:0};
try { Object.assign(S, JSON.parse(localStorage.menda2 || '{}')); } catch (e) {}
if (!KINDS.includes(S.k)) S.k = '';
if (!S.keys || typeof S.keys !== 'object') S.keys = {};
if (!Array.isArray(S.extra)) S.extra = [];
if (!S.r || typeof S.r !== 'object') S.r = {};
if (!Array.isArray(S.saved)) S.saved = [];
if (!S.img || typeof S.img !== 'object') S.img = {};

const save = () => { try { localStorage.menda2 = JSON.stringify(S); } catch (e) {} };
const esc = s => String(s == null ? '' : s).replace(/[&<>"'`]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'}[c]));
const all = () => C.concat(S.extra);
const get = id => all().find(x => x.id == id);
const ofKind = k => all().filter(x => !k || x.k === k);
const kindName = k => KIND[k] || 'Otro';

/* ---------- perfil de gusto, por tipo ---------- */
function profile(kind) {
  const p = {};
  const add = (g, w) => { if (typeof g === 'string' && g) p[g] = (p[g] || 0) + w; };
  for (const g in S.adj) add(g, +S.adj[g] || 0);
  const sig = (name, kinds) => {
    if (kind && !kinds.includes(kind)) return;
    const s = S.sig[name];
    if (!s || typeof s !== 'object') return;
    for (const g in s) add(g, +s[g] || 0);
  };
  sig('Spotify', ['M']);
  sig('YouTube', ['F','S','D']);
  for (const id in S.r) {
    const x = get(id);
    if (!x || (kind && x.k !== kind)) continue;
    const w = (W[S.r[id]] || 0) * (x.id >= 1000 ? 0.3 : 1);
    x.g.forEach(g => add(g, w));
  }
  return p;
}
const score = (x, p) => x.g.reduce((s, g) => s + (p[g] || 0), 0) / Math.sqrt(x.g.length || 1);
const ranked = (kind, p) => ofKind(kind).filter(x => !(x.id in S.r)).sort((a, b) => score(b, p) - score(a, p));
const why = (x, p) => {
  const t = x.g.filter(g => p[g] > 0).sort((a, b) => p[b] - p[a]).slice(0, 2);
  return t.length ? 'Porque tiras hacia ' + esc(t.join(' y ')) + '.' : 'Un punto de partida: aún no sé si va contigo.';
};

/* ---------- portadas (con caché y sin inundar las APIs) ---------- */
const J = async (u, o) => {
  const r = await fetch(u, o);
  if (!r.ok) throw Error(r.status);
  return r.json();
};
const E = encodeURIComponent;
const noCover = new Set();
const queue = [];
let inflight = 0;

async function cover(x) {
  const t = E(x.t);
  if (x.k === 'M' || x.k === 'P') {
    const d = await J('https://itunes.apple.com/search?term=' + t + '&limit=1&entity=' + (x.k === 'M' ? 'album' : 'podcast'));
    const u = d.results && d.results[0] && d.results[0].artworkUrl100;
    return u ? String(u).replace('100x100', '600x600') : null;
  }
  if (x.k === 'B') {
    const d = await J('https://openlibrary.org/search.json?title=' + t + '&limit=1');
    const i = d.docs && d.docs[0] && d.docs[0].cover_i;
    return i ? 'https://covers.openlibrary.org/b/id/' + E(String(i)) + '-L.jpg' : null;
  }
  if (x.k === 'S') {
    const d = await J('https://api.tvmaze.com/singlesearch/shows?q=' + t);
    return (d && d.image && d.image.original) || null;
  }
  if (S.keys.tmdb) {
    const d = await J('https://api.themoviedb.org/3/search/movie?api_key=' + E(S.keys.tmdb) + '&query=' + t + '&year=' + E(String(x.y)));
    const m = d.results && d.results[0];
    if (m && m.poster_path) return 'https://image.tmdb.org/t/p/w500' + m.poster_path;
  }
  const d = await J('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=1&gsrsearch=' + E(x.t + ' ' + x.y + ' film') + '&prop=pageimages&piprop=thumbnail&pithumbsize=500&pilicense=any');
  const pages = (d.query && d.query.pages) || {};
  const first = Object.values(pages)[0];
  return (first && first.thumbnail && first.thumbnail.source) || null;
}
const imgTag = (u, x) => '<img src="' + esc(u) + '" alt="' + esc(x.t) + '" loading="lazy" decoding="async">';

function paint(id, url) {
  const x = get(id);
  if (!x) return;
  document.querySelectorAll('[data-c="' + Number(id) + '"]').forEach(el => {
    el.style.background = 'none';
    el.innerHTML = imgTag(url, x);
  });
}
function pump() {
  while (inflight < 3 && queue.length) {
    const id = queue.shift();
    if (S.img[id] || noCover.has(id)) continue;
    inflight++;
    const x = get(id);
    Promise.resolve(x ? cover(x) : null).then(u => {
      if (u) { S.img[id] = u; save(); paint(id, u); } else { noCover.add(id); }
    }).catch(() => { noCover.add(id); }).then(() => { inflight--; pump(); });
  }
}
function observeCovers() {
  const els = document.querySelectorAll('.art[data-c]');
  if (!('IntersectionObserver' in window)) { els.forEach(el => { queue.push(el.dataset.c); }); pump(); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      queue.push(e.target.dataset.c);
    });
    pump();
  }, {rootMargin: '400px'});
  els.forEach(el => io.observe(el));
}

/* ---------- piezas de interfaz ---------- */
const art = x => '<div class="art' + (x.k === 'M' || x.k === 'P' ? ' sq' : '') + '" data-c="' + Number(x.id) + '" style="background:linear-gradient(165deg,' + COL[x.id % 5] + ',#111118)">' + (S.img[x.id] ? imgTag(S.img[x.id], x) : esc(x.t)) + '</div>';
const ACTIONS = [['love','Me encanta'],['like','Me gusta'],['no','No me interesa'],['seen','Ya lo conozco'],['hide','Menos así'],['save','']];
const card = (x, p) => '<article>' + art(x) + '<div class="info"><span class="tag">' + esc(kindName(x.k)) + '</span><b>' + esc(x.t) + '</b><br><small>' + x.y + '</small><p>' + why(x, p) + '</p><div class="acts">' +
  ACTIONS.map(([a, n]) => '<button data-a="' + a + '" data-id="' + Number(x.id) + '" aria-pressed="' + (a === 'save' ? S.saved.includes(x.id) : S.r[x.id] === a) + '">' + (a === 'save' ? (S.saved.includes(x.id) ? 'Quitar' : 'Guardar') : n) + '</button>').join('') +
  '</div></div></article>';
const grid = (l, p) => l.length ? '<div class="grid">' + l.map(x => card(x, p)).join('') + '</div>' : '<p>Aquí no hay nada todavía.</p>';
const chips = () => '<div class="chips"><button data-k="" aria-pressed="' + (S.k === '') + '">Todo</button>' +
  KINDS.map(k => '<button data-k="' + k + '" aria-pressed="' + (S.k === k) + '">' + KIND[k] + '</button>').join('') + '</div>';
const field = (k, n) => '<label class="field">' + esc(n) + '<br><input type="password" autocomplete="off" spellcheck="false" data-key="' + k + '" value="' + esc(S.keys[k] || '') + '"></label>';

/* ---------- duelo: siempre dentro del mismo tipo ---------- */
function duelPair() {
  const kinds = S.k ? [S.k] : KINDS;
  const kind = kinds[S.duel % kinds.length];
  const pool = all().filter(x => x.k === kind && !(x.id in S.r));
  if (pool.length < 2) return null;
  const n = pool.length;
  const a = pool[(S.duel * 7) % n];
  let b = pool[(S.duel * 13 + 3) % n];
  if (b.id === a.id) b = pool[(pool.indexOf(a) + 1) % n];
  return b.id === a.id ? null : [a, b];
}

/* ---------- vistas ---------- */
function render() {
  const p = profile(S.k);
  const nav = document.getElementById('nav');
  nav.innerHTML = ['Inicio','Explorar','Mi gusto','Guardados','Conexiones'].map(v =>
    '<button data-v="' + v + '" aria-pressed="' + (v === view) + '">' + v + '</button>').join('');
  let h = '';

  if (view === 'Inicio') {
    const d = duelPair();
    let body = '';
    if (S.k) body = '<h2>Para ti</h2>' + grid(ranked(S.k, p).slice(0, 12), p);
    else body = KINDS.map(k => {
      const l = ranked(k, p).slice(0, 4);
      return l.length ? '<h2>' + KIND[k] + '</h2><div class="grid">' + l.map(x => card(x, p)).join('') + '</div>' : '';
    }).join('');
    const surprisePool = ofKind(S.k);
    const sx = surprisePool[spin % (surprisePool.length || 1)];
    h = '<h1>Descubre lo próximo que te va a encantar.</h1>' + chips() +
      (d ? '<h2>¿Cuál te llama más?</h2><div class="duel">' + d.map(x => '<button data-duel="' + Number(x.id) + '">' + art(x) + '<span class="cap">' + esc(x.t) + '</span></button>').join('') + '</div><p><button data-duel="no">Ninguno</button></p>' : '') +
      body +
      '<h2>Sorpréndeme</h2><p><button data-spin>Otra</button></p>' + grid(sx ? [sx] : [], p);
  }

  if (view === 'Explorar') {
    const w = q.toLowerCase();
    const list = ranked(S.k, p).filter(x => (x.t + ' ' + kindName(x.k) + ' ' + x.g.join(' ')).toLowerCase().includes(w));
    const show = list.slice(0, (S.page + 1) * PAGE);
    h = '<h2>Explorar</h2>' + chips() +
      '<input id="q" placeholder="Título, tipo o tema" value="' + esc(q) + '"><p>Pulsa Intro para buscar. ' + list.length + ' resultados.</p>' +
      grid(show, p) + (show.length < list.length ? '<p><button data-more>Ver más</button></p>' : '');
  }

  if (view === 'Mi gusto') {
    const t = Object.entries(p).filter(a => a[1]).sort((a, b) => b[1] - a[1]);
    h = '<h2>Tu gusto, hasta ahora</h2>' + chips() +
      '<p>' + (S.k ? 'Solo lo que has valorado en ' + esc(kindName(S.k).toLowerCase()) + '.' : 'Sumando todos los tipos.') + '</p>' +
      (t.length ? t.map(([g, v]) => '<p><button data-adj="' + esc(g) + '" data-d="-1" aria-label="Menos">−</button> <button data-adj="' + esc(g) + '" data-d="1" aria-label="Más">+</button> ' + esc(g) + ' (' + v.toFixed(1) + ')</p>').join('') : '<p>Valora algo para empezar.</p>');
  }

  if (view === 'Guardados') {
    h = '<h2>Guardados</h2>' + chips() + grid(S.saved.map(get).filter(x => x && (!S.k || x.k === S.k)), p);
  }

  if (view === 'Conexiones') {
    h = '<h2>Conexiones</h2><p role="status">' + esc(note) + '</p>' +
      '<p>Dirección de retorno para Spotify: ' + esc(location.origin + location.pathname) + '</p>' +
      '<h2>Letterboxd</h2><p>Sube el archivo ratings.csv de tu exportación (máximo 2 MB). Con la clave de TMDB se añaden tus películas; sin ella, solo cuentan las del catálogo. <a href="https://letterboxd.com/settings/data/" target="_blank" rel="noopener noreferrer">Descargar tu exportación</a></p>' +
      field('tmdb', 'Clave API de TMDB') + '<p class="hint">Las claves se quedan en este navegador. <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noopener noreferrer">Sacar una clave de TMDB</a></p>' +
      '<input type="file" id="csv" accept=".csv,text/csv">' +
      '<h2>Spotify</h2>' + field('sp', 'Client ID') + '<button data-sp>Conectar Spotify</button>' +
      '<h2>YouTube</h2>' + field('yt', 'Client ID de Google (OAuth web)') + '<button data-yt>Conectar YouTube</button>' +
      '<h2>Tus datos</h2><button data-off>Borrar lo importado</button>';
  }

  document.getElementById('view').innerHTML = h;
  observeCovers();
}

/* ---------- importadores ---------- */
const MAP = [[/indie|alternative|sad|emo|shoegaze/,'melancolía'],[/hip hop|rap|punk|polít|politi|news|noticias/,'política'],[/jazz|classical|ambient|lofi|relax/,'calma'],[/flamenco|folk|tradici/,'tradición'],[/psych|space|science|ciencia/,'asombro'],[/experimental|art /,'poco convencional'],[/electro|techno|tech|tecnolog/,'tecnología'],[/comedy|comedia|humor/,'humor negro'],[/crime|crimen|misterio/,'crimen'],[/document|investig|history|historia/,'investigación'],[/philosoph|filosof/,'filosofía']];

function signal(name, texts) {
  const s = {};
  texts.slice(0, 500).forEach(t => {
    const low = String(t == null ? '' : t).toLowerCase();
    MAP.forEach(([r, g]) => { if (r.test(low)) s[g] = (s[g] || 0) + 1; });
  });
  const m = Math.max(1, ...Object.values(s));
  for (const g in s) s[g] = +(3 * s[g] / m).toFixed(1);
  S.sig[name] = s;
  note = name + ': ' + Math.min(texts.length, 500) + ' elementos leídos, ' + Object.keys(s).length + ' temas detectados.';
  view = 'Conexiones'; save(); render();
}

const b64 = a => btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
async function spotify() {
  if (!S.keys.sp) return fail('Falta el Client ID de Spotify.');
  const v = b64(crypto.getRandomValues(new Uint8Array(48)));
  sessionStorage.v = v;
  location = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({
    client_id: S.keys.sp, response_type: 'code', redirect_uri: location.origin + location.pathname,
    scope: 'user-top-read', code_challenge_method: 'S256',
    code_challenge: b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)))
  });
}
async function spotifyBack() {
  const code = new URLSearchParams(location.search).get('code');
  if (!code || !sessionStorage.v) return;
  history.replaceState(null, '', location.pathname);
  try {
    const t = await J('https://accounts.spotify.com/api/token', {method: 'POST', body: new URLSearchParams({
      client_id: S.keys.sp, grant_type: 'authorization_code', code,
      redirect_uri: location.origin + location.pathname, code_verifier: sessionStorage.v
    })});
    const d = await J('https://api.spotify.com/v1/me/top/artists?limit=50', {headers: {Authorization: 'Bearer ' + t.access_token}});
    signal('Spotify', (d.items || []).map(a => (a.genres || []).join(' ') + ' '));
  } catch (e) { fail('Spotify ha rechazado la conexión (' + e.message + '). Revisa que tu usuario esté autorizado en la app.'); }
}
function youtube() {
  if (!S.keys.yt || !window.google) return fail('Falta el Client ID de Google o no ha cargado su script.');
  google.accounts.oauth2.initTokenClient({
    client_id: S.keys.yt, scope: 'https://www.googleapis.com/auth/youtube.readonly',
    callback: async t => {
      try {
        const d = await J('https://www.googleapis.com/youtube/v3/subscriptions?part=snippet&mine=true&maxResults=50', {headers: {Authorization: 'Bearer ' + t.access_token}});
        signal('YouTube', (d.items || []).map(i => i.snippet.title + ' ' + (i.snippet.description || '')));
      } catch (e) { fail('YouTube ha dado error ' + e.message); }
    }
  }).requestAccessToken();
}
function fail(m) { note = String(m); view = 'Conexiones'; render(); }

/* ---------- CSV de Letterboxd: validado antes de tocar nada ---------- */
const GEN = {28:'tensión',53:'tensión',35:'humor negro',80:'crimen',99:'investigación',18:'intimidad',10751:'familia',14:'fantasía',12:'asombro',878:'tecnología',9648:'misterio',36:'tradición',10749:'intimidad',10752:'política',27:'tensión'};
const MAX_BYTES = 2 * 1024 * 1024, MAX_ROWS = 5000, MAX_TMDB = 120;

function parseCSV(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c !== '\r') cell += c;
    if (rows.length > MAX_ROWS + 1) throw Error('Demasiadas filas');
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}
const clean = s => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 200);

async function letterboxd(file) {
  if (!file) return;
  if (file.size > MAX_BYTES) return fail('Ese archivo es demasiado grande para un ratings.csv.');
  let rows;
  try { rows = parseCSV(await file.text()); }
  catch (e) { return fail('No he podido leer el archivo: ' + e.message + '.'); }
  if (!rows.length) return fail('El archivo está vacío.');
  const hd = rows.shift().map(h => h.trim());
  const [n, y, r] = ['Name','Year','Rating'].map(k => hd.indexOf(k));
  if (n < 0 || y < 0 || r < 0) return fail('Ese archivo no es ratings.csv (faltan Name, Year o Rating).');
  const list = rows.filter(c => c.length > r).slice(-300);
  const thisYear = new Date().getFullYear();
  let done = 0, lookups = 0;
  for (const [i, c] of list.entries()) {
    const name = clean(c[n]), year = parseInt(clean(c[y]), 10), rating = parseFloat(clean(c[r]));
    if (!name || !(year >= 1880 && year <= thisYear + 2) || !isFinite(rating)) continue;
    let x = all().find(m => m.t.toLowerCase() === name.toLowerCase() && m.y === year);
    if (!x && S.keys.tmdb && lookups < MAX_TMDB) {
      lookups++;
      try {
        const m = (await J('https://api.themoviedb.org/3/search/movie?api_key=' + E(S.keys.tmdb) + '&query=' + E(name) + '&year=' + year)).results[0];
        if (m && Array.isArray(m.genre_ids)) {
          const tags = [...new Set(m.genre_ids.map(g => GEN[g]).filter(Boolean))];
          if (tags.length) {
            x = {id: 1000 + S.extra.length, k: 'F', t: name, y: year, g: tags};
            S.extra.push(x);
            if (m.poster_path) S.img[x.id] = 'https://image.tmdb.org/t/p/w500' + m.poster_path;
          }
        }
      } catch (e) { return fail('TMDB no responde o la clave no es válida.'); }
    }
    if (x) { S.r[x.id] = rating >= 4.5 ? 'love' : rating >= 3.5 ? 'like' : rating >= 2.5 ? 'seen' : 'no'; done++; }
    if (i % 10 === 0) {
      const st = document.querySelector('[role=status]');
      if (st) st.textContent = 'Importando ' + (i + 1) + ' de ' + list.length + '…';
    }
  }
  save(); fail('Letterboxd: ' + done + ' películas importadas de ' + list.length + '.');
}

/* ---------- eventos ---------- */
let view = 'Inicio', note = '', q = '', spin = 0;

document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if ('sp' in d) return spotify();
  if ('yt' in d) return youtube();
  if ('v' in d) { view = d.v; S.page = 0; }
  if ('k' in d) { S.k = d.k; S.page = 0; }
  if ('more' in d) S.page = (S.page || 0) + 1;
  if ('spin' in d) spin++;
  if (d.a) {
    const id = +d.id;
    if (d.a === 'save') S.saved = S.saved.includes(id) ? S.saved.filter(i => i != id) : S.saved.concat(id);
    else if (S.r[id] === d.a) delete S.r[id];
    else S.r[id] = d.a;
  }
  if (d.duel) { if (d.duel !== 'no') S.r[d.duel] = 'like'; S.duel++; }
  if (d.adj) S.adj[d.adj] = (+S.adj[d.adj] || 0) + (+d.d);
  if ('off' in d) {
    if (b.textContent !== 'Pulsa otra vez') return (b.textContent = 'Pulsa otra vez');
    S = {...S, r:{}, sig:{}, extra:[], saved:[], adj:{}, img:{}, duel:0};
    noCover.clear(); note = 'Datos borrados.';
  }
  save(); render();
});

document.addEventListener('input', e => {
  const k = e.target.dataset.key;
  if (k) { S.keys[k] = e.target.value.trim(); save(); }
});

document.addEventListener('change', e => {
  if (e.target.id === 'csv' && e.target.files && e.target.files[0]) letterboxd(e.target.files[0]);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'q') { q = e.target.value; S.page = 0; render(); }
});

render();
spotifyBack();
