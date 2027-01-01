'use strict';
// Starter crate, used until a Discogs token is saved.
// artist | track | year | country | genre | style | sounds | tempo (S slow, M medium, F fast)
const CRATE = `Ahmad Jamal|Swahililand|1974|USA|Jazz||piano,drums|S
Dorothy Ashby|Come Live With Me|1968|USA|Jazz||harp,strings|S
Bob James|Nautilus|1974|USA|Jazz||keys,drums,bass|M
Ramsey Lewis|Sun Goddess|1974|USA|Jazz||keys,vocal|M
Lonnie Liston Smith|Expansions|1975|USA|Jazz||bass,vocal,flute|F
Grant Green|Down Here on the Ground|1970|USA|Jazz||guitar|S
Cal Tjader|Aquarius|1968|USA|Jazz||vibes|S
Roy Ayers Ubiquity|Everybody Loves the Sunshine|1976|USA|Funk / Soul||synth,vocal|M
Alice Coltrane|Journey in Satchidananda|1971|USA|Jazz||harp,bass|S
Jack Wilkins|Red Clay|1973|USA|Jazz||guitar,drums|M
Gene Harris and The Three Sounds|Put On Train|1971|USA|Jazz||piano,drums|M
Ryo Fukui|Early Summer|1976|Japan|Jazz||piano,drums|F
Hiroshi Suzuki|Romance|1976|Japan|Jazz||horns,keys|S
The Delfonics|Ready or Not Here I Come|1968|USA|Funk / Soul||strings,vocal,horns|S
Syl Johnson|Is It Because I'm Black|1969|USA|Funk / Soul||vocal,guitar|S
Ann Peebles|I Can't Stand the Rain|1973|USA|Funk / Soul||vocal,drums|S
Baby Huey|Hard Times|1971|USA|Funk / Soul||horns,vocal,drums|M
Linda Jones|Hypnotized|1967|USA|Funk / Soul||vocal|S
Eddie Kendricks|My People... Hold On|1972|USA|Funk / Soul||vocal,drums|M
Shuggie Otis|Aht Uh Mi Hed|1974|USA|Funk / Soul||strings,keys,vocal|S
Minnie Riperton|Inside My Love|1975|USA|Funk / Soul||vocal,keys|S
Skull Snaps|It's a New Day|1973|USA|Funk / Soul||drums,horns|M
The Honey Drippers|Impeach the President|1973|USA|Funk / Soul||drums,vocal|M
Melvin Bliss|Synthetic Substitution|1973|USA|Funk / Soul||drums,piano,vocal|M
The Blackbyrds|Rock Creek Park|1975|USA|Funk / Soul||bass,synth,drums|M
Manzel|Midnight Theme|1979|USA|Funk / Soul||drums,synth|M
ESG|UFO|1981|USA|Funk / Soul||bass,guitar,drums|M
Cymande|Dove|1972|UK|Funk / Soul||guitar,bass|S
Lafayette Afro Rock Band|Darkest Light|1975|France|Funk / Soul||horns,drums|M
David Axelrod|Holy Thursday|1968|USA|Stage & Screen|Soundtrack|strings,drums,bass|S
Lalo Schifrin|Danube Incident|1968|USA|Stage & Screen|Soundtrack|bass,strings|S
Galt MacDermot|Coffee Cold|1966|USA|Stage & Screen|Soundtrack|piano,drums|M
Les Baxter|Hogin' Machine|1969|USA|Stage & Screen|Soundtrack|drums,guitar|M
Roy Budd|Get Carter|1971|UK|Stage & Screen|Soundtrack|keys,bass|M
Ennio Morricone|Chi Mai|1971|Italy|Stage & Screen|Soundtrack|strings|S
Piero Umiliani|Crepuscolo sul mare|1969|Italy|Stage & Screen|Soundtrack|vocal,strings|S
Piero Piccioni|Easy Lovers|1969|Italy|Stage & Screen|Soundtrack|keys,strings|S
Alain Goraguer|Déshominisation|1973|France|Stage & Screen|Soundtrack|guitar,flute,keys|S
François de Roubaix|Dernier domicile connu|1970|France|Stage & Screen|Soundtrack|strings,bass,drums|M
Arthur Verocai|Na Boca do Sol|1972|Brazil|Latin||strings,vocal|M
Marcos Valle|Estrelar|1983|Brazil|Latin||synth,bass,vocal|F
Milton Nascimento and Lô Borges|Tudo o Que Você Podia Ser|1972|Brazil|Latin||guitar,vocal|M
Novos Baianos|A Menina Dança|1972|Brazil|Latin||guitar,vocal|M
Luiz Bonfá|Seville|1967|Brazil|Latin||guitar|M
Astrud Gilberto|Berimbau|1966|Brazil|Latin||vocal,strings|M
João Donato|Cadê Jodel?|1973|Brazil|Latin||keys,vocal|S
Azymuth|Linha do Horizonte|1975|Brazil|Latin||synth,vocal|S
Joe Cuba|Bang Bang|1966|USA|Latin||piano,vocal,drums|F
Ray Barretto|Acid|1968|USA|Latin||horns,bass,drums|F
Willie Colón|La Murga|1970|USA|Latin||horns,drums|F
Los Ángeles Negros|Y volveré|1969|Chile|Latin||vocal,keys|S
Mulatu Astatke|Yekermo Sew|1969|Ethiopia|Folk, World, & Country|African|horns,keys|S
Hailu Mergia and The Walias|Musicawi Silt|1977|Ethiopia|Folk, World, & Country|African|keys,horns,drums|F
Mahmoud Ahmed|Ere Mela Mela|1975|Ethiopia|Folk, World, & Country|African|vocal,horns|M
William Onyeabor|Fantastic Man|1979|Nigeria|Folk, World, & Country|African|synth,vocal|F
Fela Kuti|Water No Get Enemy|1975|Nigeria|Folk, World, & Country|African|horns,keys,vocal|M
Orchestra Baobab|Utrus Horas|1982|Senegal|Folk, World, & Country|African|guitar,horns,vocal|M
Manu Dibango|Soul Makossa|1972|Cameroon|Folk, World, & Country|African|horns,drums,vocal|F
Francis Bebey|New Track|1982|Cameroon|Folk, World, & Country|African|synth,vocal,drums|F
Ebo Taylor|Heaven|1977|Ghana|Folk, World, & Country|African|horns,drums|M
Asha Bhosle|Dum Maro Dum|1971|India|Folk, World, & Country||vocal,guitar|M
Ananda Shankar|Streets of Calcutta|1975|India|Folk, World, & Country||sitar,drums|F
Shin Joong Hyun and Yup Juns|Mi-in|1974|South Korea|Folk, World, & Country||guitar,vocal|M
Selda|İnce İnce|1976|Turkey|Folk, World, & Country||synth,vocal,drums|M
Erkin Koray|Cemalim|1974|Turkey|Folk, World, & Country||guitar,vocal|M
Kourosh Yaghmaei|Gole Yakh|1974|Iran|Folk, World, & Country||guitar,vocal|S
Fairuz|Al Bosta|1979|Lebanon|Folk, World, & Country||vocal,strings|M
Augustus Pablo|King Tubby Meets Rockers Uptown|1976|Jamaica|Reggae||melodica,bass,drums|S
Sister Nancy|Bam Bam|1982|Jamaica|Reggae||vocal,bass|M
The Congos|Fisherman|1977|Jamaica|Reggae||vocal,bass|S
Haruomi Hosono|Sports Men|1982|Japan|Electronic||synth,vocal|F
Isao Tomita|Snowflakes Are Dancing|1974|Japan|Electronic||synth|S
Raymond Scott|Cindy Electronium|1959|USA|Electronic||synth|M
Delia Derbyshire|Ziwzih Ziwzih OO-OO-OO|1967|UK|Electronic||synth,vocal|M
Kraftwerk|Ananas Symphonie|1973|Germany|Electronic||synth,guitar|S
Cluster|Sowiesoso|1976|Germany|Electronic||synth|S
Mort Garson|Plantasia|1976|USA|Electronic||synth|M
Bruce Haack|Electric to Me Turn|1970|USA|Electronic||synth,vocal|M
Jean-Jacques Perrey|E.V.A.|1970|France|Electronic||synth,drums|M
Vashti Bunyan|Diamond Day|1970|UK|Rock||vocal,guitar,flute|M
Linda Perhacs|Chimacum Rain|1970|USA|Rock||vocal,guitar|S
Pentangle|Light Flight|1969|UK|Rock||vocal,guitar,bass|F
David McWilliams|Days of Pearly Spencer|1967|UK|Rock||strings,vocal|F
Can|Vitamin C|1972|Germany|Rock||drums,bass,vocal|F
Neu!|Hallogallo|1972|Germany|Rock||guitar,drums|F
The United States of America|Love Song for the Dead Ché|1968|USA|Rock||vocal,strings|S
Brigitte Fontaine|Comme à la radio|1969|France|Rock||vocal,horns,bass|M
Françoise Hardy|Voilà|1967|France|Rock||vocal,strings|S
Serge Gainsbourg|Melody|1971|France|Rock||bass,strings,guitar|M
Pastor T.L. Barrett|Like a Ship|1971|USA|Funk / Soul|Gospel|vocal,piano,bass|S
The Staple Singers|Uncloudy Day|1956|USA|Funk / Soul|Gospel|vocal,guitar|S
The Voices of East Harlem|Right On Be Free|1970|USA|Funk / Soul|Gospel|vocal,drums|F`;
const GENRES = {
  'Jazz': ['Soul-Jazz', 'Jazz-Funk', 'Fusion', 'Modal', 'Free Jazz', 'Latin Jazz', 'Hard Bop', 'Cool Jazz', 'Big Band', 'Easy Listening'],
  'Funk / Soul': ['Soul', 'Funk', 'Rhythm & Blues', 'Gospel', 'Disco', 'Psychedelic', 'Boogie'],
  'Stage & Screen': ['Soundtrack', 'Score', 'Theme', 'Musical'],
  'Electronic': ['Ambient', 'Experimental', 'Synth-pop', 'Berlin-School', 'Krautrock', 'Downtempo', 'New Age', 'Musique Concrète', 'Disco'],
  'Latin': ['Bossanova', 'MPB', 'Samba', 'Salsa', 'Boogaloo', 'Cumbia', 'Bolero', 'Descarga', 'Son'],
  'Reggae': ['Roots Reggae', 'Dub', 'Rocksteady', 'Ska', 'Lovers Rock', 'Dancehall'],
  'Folk, World, & Country': ['African', 'Afrobeat', 'Highlife', 'Hindustani', 'Folk', 'Country', 'Fado', 'Flamenco', 'Celtic', 'Gospel'],
  'Rock': ['Psychedelic Rock', 'Prog Rock', 'Folk Rock', 'Krautrock', 'Garage Rock', 'Soft Rock', 'Post-Punk', 'Acid Rock'],
  'Blues': ['Electric Blues', 'Delta Blues', 'Chicago Blues', 'Rhythm & Blues'],
  'Classical': ['Modern', 'Contemporary', 'Baroque', 'Romantic', 'Impressionist'],
  'Pop': ['Chanson', 'Ballad', 'Vocal', 'Easy Listening', 'Kayōkyoku', 'City Pop'],
  'Hip Hop': ['Boom Bap', 'Instrumental', 'Jazzy Hip-Hop', 'Conscious'],
};
const COUNTRIES = {USA: ['US', 'american'], UK: ['UK', 'british'], Argentina: ['', 'argentine'], Brazil: ['', 'brazilian'], Cameroon: ['', 'cameroonian'], Chile: ['', 'chilean'], Colombia: ['', 'colombian'], Cuba: ['', 'cuban'], Czechoslovakia: ['', 'czech'], Ethiopia: ['', 'ethiopian'], France: ['', 'french'], Germany: ['', 'german'], Ghana: ['', 'ghanaian'], Greece: ['', 'greek'], Hungary: ['', 'hungarian'], India: ['', 'indian'], Indonesia: ['', 'indonesian'], Iran: ['', 'iranian'], Italy: ['', 'italian'], Jamaica: ['', 'jamaican'], Japan: ['', 'japanese'], Lebanon: ['', 'lebanese'], Mexico: ['', 'mexican'], Nigeria: ['', 'nigerian'], Peru: ['', 'peruvian'], Poland: ['', 'polish'], Senegal: ['', 'senegalese'], 'South Korea': ['', 'korean'], Spain: ['', 'spanish'], Turkey: ['', 'turkish'], USSR: ['', 'soviet'], Yugoslavia: ['', 'yugoslav']};
const DECADES = ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s'];
const TEMPO = {S: 'Slow', M: 'Medium', F: 'Fast'}, TEMPO_LONG = {S: 'Slow, under 85', M: 'Medium, 85 to 109', F: 'Fast, 110 and up'};
const IDEAS = [{g: 'Jazz', s: 'Modal', d: '1970s'}, {g: 'Stage & Screen', p: 'Italy', d: '1970s'}, {g: 'Funk / Soul', s: 'Gospel', d: '1970s'}, {p: 'Turkey', d: '1970s'}, {g: 'Latin', s: 'MPB'}, {g: 'Jazz', p: 'Japan', d: '1970s'}, {g: 'Reggae', s: 'Dub'}, {g: 'Electronic', s: 'New Age', d: '1980s'}, {p: 'Ethiopia'}, {g: 'Pop', s: 'Chanson', d: '1960s'}, {g: 'Rock', s: 'Psychedelic Rock', p: 'Brazil'}, {p: 'Poland', g: 'Jazz'}, {g: 'Folk, World, & Country', s: 'Highlife'}, {p: 'Hungary', d: '1970s'}, {g: 'Funk / Soul', s: 'Soul', d: '1960s'}];

const $ = i => document.getElementById(i), pick = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const slug = s => s.normalize('NFD').toLowerCase().replace(/ı/g, 'i').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const yts = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);

const crate = CRATE.split('\n').map(l => { const [a, t, y, p, g, s, snd, b] = l.split('|'); return {id: slug(a + ' ' + t), a, t, y: +y, p, g, s: s ? [s] : [], snd, b}; });
const byId = Object.fromEntries(crate.map(r => [r.id, r]));
// marks: id -> {h heard at, k kept at, n note, b tapped bpm, t changed at, r the record itself when it is not in the starter crate}
let marks = load('digger-marks', {}), F = {g: '', s: '', p: '', d: '', b: '', ...load('digger-filters', {})};
let token = load('digger-discogs', ''), songKey = load('digger-getsong', '');
let dead = load('digger-dead', {}), skips = 0, dealt = null;
let cur, past = [], seen = new Set, page = 0, job = 0, taps = [], turn = 0;
const mark = id => marks[id] || {h: 0, k: 0, n: '', b: 0};
const rec = id => byId[id] || marks[id]?.r;
const bandOf = b => b < 85 ? 'S' : b < 110 ? 'M' : 'F';
const band = r => { const b = mark(r.id).b || r.bpm; return b ? bandOf(b) : r.b; };
let toastT;
function say(t) { $('toast').textContent = t; $('toast').classList.add('up'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('up'), 3600); }
function set(id, c) {
  const r = byId[id] ? undefined : marks[id]?.r || (cur.id === id ? cur : undefined);
  marks[id] = {...mark(id), ...c, t: Date.now(), ...(r && {r})};
  if (!store('digger-marks', marks)) say('This browser is not saving your lists');
  draw();
}

// ---- Discogs ----
class Stop extends Error {}
async function discogs(path, params = {}) {
  const u = new URL('https://api.discogs.com' + path);
  for (const k in params) if (params[k]) u.searchParams.set(k, params[k]);
  u.searchParams.set('token', token);
  let r;
  try { r = await fetch(u, {referrerPolicy: 'no-referrer'}); } catch { throw new Stop(navigator.onLine ? 'Discogs did not answer. Check your token in Set Up' : 'You are offline'); }
  if (r.status === 401) throw new Stop('Discogs did not accept your token. Check Set Up');
  if (r.status === 429) throw new Stop('Discogs needs a minute. Try again shortly');
  if (r.status === 404) return null;
  if (!r.ok) throw new Stop('Discogs has a problem right now. Try again shortly');
  return r.json();
}
const pages = {};
// One random page of records that fit the filters. Discogs only serves the first 10,000 results, so the year and genre are picked at random too.
async function randomPage() {
  const y = F.d ? parseInt(F.d) + Math.floor(Math.random() * 10) : 1955 + Math.floor(Math.random() * 40);
  const q = {type: 'master', per_page: 50, genre: F.g || (F.s || F.p ? '' : pick(Object.keys(GENRES).slice(0, 8))), style: F.s, country: F.p && (COUNTRIES[F.p]?.[0] || F.p), year: y};
  const key = JSON.stringify(q), n = pages[key];
  if (n === 0) return [];
  let p = n ? 1 + Math.floor(Math.random() * n) : 1, j = await discogs('/database/search', {...q, page: p});
  if (!j) return [];
  if (n === undefined) {
    const c = pages[key] = j.pagination.items ? Math.min(200, j.pagination.pages) : 0;
    if (c > 1 && (p = 1 + Math.floor(Math.random() * c)) > 1) j = await discogs('/database/search', {...q, page: p}) || j;
  }
  return j.results.sort(() => Math.random() - .5);
}
const videoId = u => { const m = /^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/watch\?(?:.*&)?v=|youtu\.be\/)([\w-]{11})/.exec(u || ''); return m && m[1]; };
// Asks YouTube whether the video still exists and may play on other sites. Many music videos may not.
async function alive(v) {
  try { return (await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + v), {signal: AbortSignal.timeout(6000)})).ok; }
  catch { return navigator.onLine; }
}
const clean = s => String(s).replace(/ \(\d+\)$/, '');
async function songTempo(r) {
  if (!songKey) return 0;
  try {
    const u = new URL('https://api.getsong.co/search/');
    u.search = new URLSearchParams({api_key: songKey, type: 'both', lookup: `song:${r.t} artist:${r.a}`, limit: 1});
    const j = await (await fetch(u)).json(), b = Array.isArray(j.search) ? +j.search[0]?.tempo : 0;
    return b >= 40 && b <= 220 ? Math.round(b) : 0;
  } catch { return 0; }
}
function trackName(title, artist) { // "Artist - Track" becomes "Track"
  const p = title.split(/\s+[-–—]\s+/); return p.length > 1 && slug(p[0]) === slug(artist) ? p.slice(1).join(' - ') : title;
}
async function dig(fresh, mine) {
  let tries = 0, spare;
  for (let i = 0; i < 5; i++) {
    const l = await randomPage();
    if (mine !== job) return;
    for (const x of l.slice(0, 6)) {
      if (++tries > 14) return spare;
      const m = await discogs('/masters/' + Number(x.master_id || x.id));
      if (mine !== job) return;
      const a = clean(m?.artists?.map(q => clean(q.name)).join(', ') || 'Unknown artist');
      const vs = (m?.videos || []).filter(v => v.embed !== false && videoId(v.uri) && (v.duration || 0) < 1500).map(v => ({...v, id: videoId(v.uri)})).filter(v => !dead[v.id] && !seen.has('yt-' + v.id) && !(fresh && mark('yt-' + v.id).h));
      if (!vs.length) continue;
      const v = pick(vs);
      if (!await alive(v.id)) continue;
      const r = {id: 'yt-' + v.id, v: v.id, a, t: trackName(v.title || m.title, a), al: m.title, y: m.year || +x.year || 0, p: x.country === 'US' ? 'USA' : x.country || '', g: m.genres?.[0] || '', s: (m.styles || []).slice(0, 4), u: 'https://www.discogs.com/master/' + Number(m.id)};
      r.bpm = await songTempo(r);
      if (mine !== job) return;
      if (F.b && songKey && (!r.bpm || bandOf(r.bpm) !== F.b)) { spare ||= r; continue; }
      return r;
    }
  }
  return spare;
}

// ---- Dealing ----
const match = () => crate.filter(r => (!F.g || r.g === F.g) && (!F.s || r.s.includes(F.s)) && (!F.p || r.p === F.p) && (!F.d || Math.floor(r.y / 10) * 10 + 's' === F.d) && (!F.b || band(r) === F.b));
async function deal(fresh) {
  if (!token) {
    const m = match().filter(r => !fresh || !mark(r.id).h);
    if (!m.length) return say('Nothing left in the starter crate. Change a filter, or add Discogs in Set Up');
    let o = m.filter(r => r !== cur && !seen.has(r.id));
    if (!o.length) { m.forEach(r => seen.delete(r.id)); o = m.filter(r => r !== cur); }
    return o.length ? show(pick(o)) : say('This is the only one that matches');
  }
  const mine = ++job;
  document.body.classList.add('busy'); $('left').textContent = 'Digging';
  try {
    const r = await dig(fresh, mine);
    if (mine !== job) return;
    if (!r) say('Nothing found this time. Press again, or loosen a filter');
    else { show(r); dealt = {r, fresh}; if (F.b && songKey && band(r) !== F.b) say(r.bpm ? 'No tempo match found. This one is close to your other filters' : 'No tempo listed for this one. Try Tap Tempo'); }
  } catch (e) { if (mine === job) say(e instanceof Stop ? e.message : 'Something went wrong. Try again'); }
  finally { if (mine === job) { document.body.classList.remove('busy'); draw(); } }
}

// ---- Picture and player ----
let player, api, watchT;
function drawing(r) {
  let h = 7, s = ''; for (const c of r.id) h = (h * 31 + c.charCodeAt()) >>> 0;
  const n = k => (h >>> k) % 7;
  for (let i = 0; i < 52; i++) { const v = Math.abs(Math.sin(i * (.3 + n(3) * .09)) * Math.cos(i * .13 + n(6))) * (36 - i % (6 + n(9)) * 3) + 1; s += `<rect x="${4 + i * 3}" y="${45 - v}" width="2" height="${v * 2}" fill="${i > 18 + n(5) * 3 ? '#4a4a4a' : '#fff'}"/>`; }
  return `<svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}<rect x="${24 + (h >>> 4) % 110}" width="1.4" height="90" fill="#8462ff"/></svg>`;
}
// YouTube's own player is there from the start, because iPhones and iPads only play when you tap the player itself.
function picture(r) {
  player = null; clearInterval(watchT);
  if (!r.v) {
    $('pic').innerHTML = drawing(r) + `<div id="novid"><p>${token ? 'This starter record has no video' : 'Videos need your Discogs token on this device'}</p><button class="lit" id="fixit">${token ? 'Dig for one that plays' : 'Open Set Up'}</button></div>`;
    $('fixit').onclick = () => { if (token) deal(true); else { page = 3; draw(); $('tok').focus(); } };
    return;
  }
  const f = document.createElement('iframe');
  f.id = 'yp'; f.title = 'Video: ' + r.t; f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.src = `https://www.youtube.com/embed/${r.v}?playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
  $('pic').replaceChildren(f);
  api ||= new Promise((ok, no) => { window.onYouTubeIframeAPIReady = ok; const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { api = null; no(); }; document.head.append(s); });
  api.then(() => {
    if (cur !== r || !f.isConnected) return;
    const p = player = new YT.Player(f, {events: {onError: e => { if (cur === r && player === p) broken(r, e.data); }}});
    // Counts as heard once the record itself is playing, not an advert.
    watchT = setInterval(() => { if (player === p && p.getPlayerState?.() === 1 && time() > 1) { clearInterval(watchT); skips = 0; if (!mark(r.id).h) set(r.id, {h: Date.now()}); } }, 500);
  }, () => {});
}
function broken(r, code) {
  if (![2, 100, 101, 150].includes(code)) return say(`YouTube could not play this here (error ${code}). Try the YouTube button`);
  dead[r.v] = 1; store('digger-dead', dead);
  if (dealt?.r === r && skips < 5) { skips++; say('That one only plays on YouTube. Finding another'); past = past.filter(x => x !== r); cur = past.pop() || cur; deal(dealt.fresh); }
  else say('This one only plays on YouTube. Use the YouTube button');
}
const time = () => { const t = player?.getCurrentTime?.(); return typeof t === 'number' ? t : null; };

// ---- Screen ----
function show(r, back) {
  job++; document.body.classList.remove('busy');
  if (cur && !back && cur !== r) past.push(cur);
  cur = r; taps = []; seen.add(r.id); store('digger-last', r); picture(r);
  $('ti').textContent = r.t; $('by').textContent = r.a + (r.al && r.al !== r.t ? ', from ' + r.al : '');
  $('facts').textContent = [r.y || 'Year unknown', r.p, r.g, ...r.s].filter(Boolean).join(', ') + (r.snd ? '. ' + r.snd.split(',').join(', ') : '');
  $('src').innerHTML = r.u ? `<a href="${esc(r.u)}" target="_blank" rel="noopener">Data provided by Discogs</a>` : '';
  $('play').hidden = !r.v; $('find').hidden = !!r.v; $('find').href = yts(r.a + ' ' + r.t); $('yt').href = 'https://www.youtube.com/watch?v=' + r.v;
  $('note').value = mark(r.id).n || ''; draw();
}
const label = f => [f.b && TEMPO[f.b], f.s || f.g, f.p, f.d].filter(Boolean).join(', ');
let ideas = [], likes = [];
function chips() {
  ideas = IDEAS.map((x, i) => IDEAS[(i + turn) % IDEAS.length]).filter(f => { if (token) return true; const o = F; F = {g: '', s: '', p: '', d: '', b: '', ...f}; const n = match().length; F = o; return n; }).slice(0, 5);
  const d = Math.floor(cur.y / 10) * 10 + 's', dec = DECADES.includes(d) ? d : '', p = COUNTRIES[cur.p] ? cur.p : '';
  likes = [...cur.s.filter(s => GENRES[cur.g]?.includes(s)).slice(0, 2).map(s => ({g: cur.g, s, d: dec})), {g: GENRES[cur.g] ? cur.g : '', p, d: dec}, p && {p}].filter(x => x && Object.values(x).some(Boolean));
  $('sug').innerHTML = ideas.map((f, i) => `<button data-i="${i}">${esc(label(f))}</button>`).join('');
  $('like').innerHTML = likes.map((f, i) => `<button data-i="${i}">${esc(label(f))}</button>`).join('');
}
const row = r => `<li><button data-id="${esc(r.id)}"><div><b>${esc(r.t)}</b><span>${esc(r.a)}${r.y ? ', ' + Number(r.y) : ''}</span>${mark(r.id).n ? `<span>${esc(mark(r.id).n)}</span>` : ''}</div><span>${mark(r.id).b || r.bpm ? Number(mark(r.id).b || r.bpm) + ' BPM' : ''}</span></button></li>`;
const opt = (v, t, c) => `<option value="${esc(v)}"${v === c ? ' selected' : ''}>${esc(t)}</option>`;
function filters() {
  const st = F.g ? GENRES[F.g] : [...new Set(Object.values(GENRES).flat())].sort(), noTempo = token && !songKey;
  if (F.s && !st.includes(F.s)) F.s = ''; if (noTempo) F.b = '';
  $('filters').innerHTML = [['g', 'Genre', Object.keys(GENRES).map(x => [x, x])], ['s', 'Style', st.map(x => [x, x])], ['p', 'Country', Object.keys(COUNTRIES).map(x => [x, x])], ['d', 'Decade', DECADES.map(x => [x, x])], ['b', 'Tempo', Object.entries(TEMPO_LONG)]]
    .map(([k, n, o]) => `<label>${n}<select id="f-${k}" class="${F[k] ? 'on' : ''}"${k === 'b' && noTempo ? ' disabled' : ''}>${opt('', 'Any', F[k])}${o.map(([v, t]) => opt(v, t, F[k])).join('')}</select></label>`).join('');
  $('hint').innerHTML = !token ? 'Digging in the 92-record starter crate. Add Discogs in Set Up for the whole catalogue.' : noTempo ? 'Tempo needs a GetSongBPM key in Set Up.' : '';
}
function draw() {
  const c = mark(cur.id), b = c.b || cur.bpm;
  $('left').textContent = page === 0 ? token ? 'Discogs' : 'Starter crate' : page === 3 ? 'Set up' : '';
  $('tally').textContent = page === 0 ? Object.values(marks).filter(m => m.h).length + ' heard' : '';
  $('heard').setAttribute('aria-pressed', !!c.h); $('keep').setAttribute('aria-pressed', !!c.k);
  $('back').disabled = !past.length; $('clear').disabled = !Object.values(F).some(Boolean);
  $('bpm').textContent = b ? b + ' BPM' : cur.b ? TEMPO[cur.b] + ' tempo, a guess' : 'Tempo unknown';
  const v = b || {S: 72, M: 96, F: 124}[cur.b] || 40;
  $('hand').setAttribute('transform', `rotate(${Math.max(-135, Math.min(135, (v - 110) / 70 * 135))} 28 28)`);
  [0, 1, 2, 3, 4].forEach(i => $('t' + i).setAttribute('aria-pressed', i === page));
  $('dig').hidden = page !== 0; $('lists').hidden = page !== 1 && page !== 2; $('set').hidden = page !== 3; $('tapes').hidden = page !== 4; window.tapesPage?.(page === 4);
  chips();
  if (page === 1 || page === 2) {
    const q = page === 1 ? 'k' : 'h', l = Object.keys(marks).filter(i => marks[i][q] && rec(i)).sort((x, y) => marks[y][q] - marks[x][q]);
    $('left').textContent = l.length + (page === 1 ? ' kept' : ' heard');
    $('list').innerHTML = l.slice(0, 300).map(i => row(rec(i))).join('') || `<li class="none">${page === 1 ? 'Press Keep on a record and it lands here with your note.' : 'Records you play land here.'}</li>`;
  }
}
function wild() {
  const g = F.g || pick(Object.keys(GENRES).slice(0, 8)), s = F.s || pick(GENRES[g]), p = F.p || pick(Object.keys(COUNTRIES)), y = (F.d ? parseInt(F.d) : pick([1960, 1970, 1980])) + Math.floor(Math.random() * 10);
  const q = [COUNTRIES[p][1], s.toLowerCase(), y, pick(['vinyl', '45', 'full album', 'b side', 'rare', 'obscure'])].join(' ');
  $('wq').textContent = q; $('wyt').href = yts(q);
}
function filt() { store('digger-filters', F); filters(); draw(); wild(); }
const apply = f => { F = {g: '', s: '', p: '', d: '', b: F.b, ...f}; filt(); deal(true); };

$('filters').onchange = e => { const k = e.target.id.slice(2); F[k] = e.target.value; filt(); $('f-' + k).focus(); };
$('clear').onclick = () => { F = {g: '', s: '', p: '', d: '', b: ''}; turn += 5; filt(); };
$('sug').onclick = e => { const b = e.target.closest('button'); if (b) apply(ideas[b.dataset.i]); };
$('like').onclick = e => { const b = e.target.closest('button'); if (b) apply(likes[b.dataset.i]); };
$('rnd').onclick = () => deal(false); $('fresh').onclick = () => deal(true);
$('back').onclick = () => { if (past.length) show(past.pop(), true); };
$('find').onclick = () => { if (!mark(cur.id).h) { set(cur.id, {h: Date.now()}); say('Marked as heard. Tap Heard to undo'); } };
$('heard').onclick = () => set(cur.id, {h: mark(cur.id).h ? 0 : Date.now()});
$('keep').onclick = () => { const k = mark(cur.id).k; set(cur.id, {k: k ? 0 : Date.now()}); say(k ? 'Taken out of Kept' : 'Kept'); };
$('spot').onclick = () => { const d = player?.getDuration?.(); if (d && [1, 2, 3].includes(player.getPlayerState())) player.seekTo(Math.random() * d * .9, true); else say('Play it first'); };
$('stamp').onclick = () => { const t = time(); if (!t) return say('Play it first'); const s = Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'); $('note').value = ($('note').value ? $('note').value + ', ' : '') + s + ' '; set(cur.id, {n: $('note').value, k: mark(cur.id).k || Date.now()}); $('note').focus(); };
let tapT;
$('tap').onclick = () => {
  const t = performance.now(); if (taps.length && t - taps.at(-1) > 2500) taps = []; taps.push(t); if (taps.length > 9) taps.shift(); clearTimeout(tapT);
  if (taps.length < 4) { $('bpm').textContent = 'Keep tapping'; tapT = setTimeout(draw, 2600); return; }
  const id = cur.id, b = Math.round(60000 * (taps.length - 1) / (taps.at(-1) - taps[0])); if (b < 40 || b > 220) return;
  $('bpm').textContent = b + ' BPM'; tapT = setTimeout(() => { if (cur.id === id) { set(id, {b}); say('Tempo saved: ' + b + ' BPM'); } }, 1200);
};
$('note').oninput = () => set(cur.id, {n: $('note').value});
$('wild').onclick = wild;
[0, 1, 2, 3, 4].forEach(i => $('t' + i).onclick = () => { page = i; if (i) try { player?.pauseVideo?.(); } catch {} draw(); });
$('list').onclick = e => { const b = e.target.closest('button'); if (b) { page = 0; show(rec(b.dataset.id)); scrollTo(0, 0); } };

$('toksave').onclick = async () => {
  const v = $('tok').value.trim(); if (!v) return $('tokmsg').textContent = 'Paste your token first.';
  const old = token; token = v; $('tokmsg').textContent = 'Checking.';
  try { const j = await discogs('/database/search', {type: 'master', genre: 'Jazz', per_page: 1}); store('digger-discogs', v); $('tok').value = ''; $('tokmsg').textContent = `Working. Discogs has ${Number(j.pagination.items).toLocaleString()} jazz records to dig through.`; filt(); page = 0; draw(); scrollTo(0, 0); say('Discogs is connected'); deal(true); }
  catch (e) { token = old; $('tokmsg').textContent = e.message + '.'; }
};
$('tokdel').onclick = () => { token = ''; store('digger-discogs', ''); $('tokmsg').textContent = 'Removed. You are back on the starter crate.'; filt(); show(cur, true); };
$('gssave').onclick = () => { songKey = $('gs').value.trim(); store('digger-getsong', songKey); $('gs').value = ''; say(songKey ? 'Saved' : 'Paste a key first'); filt(); };
$('gsdel').onclick = () => { songKey = ''; store('digger-getsong', ''); say('Removed'); filt(); };
$('copy').onclick = async () => { const s = JSON.stringify(marks); try { await navigator.clipboard.writeText(s); say('Copied'); } catch { $('box').value = s; $('box').select(); say('Copy the text in the box'); } };
$('paste').onclick = () => {
  let n = 0;
  try {
    const j = JSON.parse($('box').value);
    for (const id in j) {
      const m = j[id], r = m?.r; if (!m || !/^[\w-]{1,120}$/.test(id) || (m.t || 0) <= (marks[id]?.t || 0)) continue;
      const ok = r && /^[\w-]{11}$/.test(r.v) && r.id === id; if (!byId[id] && !ok) continue;
      marks[id] = {h: +m.h || 0, k: +m.k || 0, n: String(m.n || '').slice(0, 300), b: +m.b || 0, t: +m.t || 0, ...(ok && {r: {id, v: r.v, a: String(r.a), t: String(r.t), al: String(r.al || ''), y: +r.y || 0, p: String(r.p || ''), g: String(r.g || ''), s: [].concat(r.s || []).map(String), bpm: +r.bpm || 0, u: /^https:\/\/www\.discogs\.com\/master\/\d+$/.test(r.u) ? r.u : ''}})}; n++;
    }
    store('digger-marks', marks); $('box').value = ''; say(n ? `Added ${n}` : 'Nothing new in there'); draw();
  } catch { say('That does not look like a copied list'); }
};
filters();
{ const l = load('digger-last', null); show(l && (byId[l.id] || l.v) ? byId[l.id] || l : byId['dorothy-ashby-come-live-with-me']); }
wild();
if (token && !cur.v) deal(true); // with Discogs connected, open on something that plays
