'use strict';
// Tapes: gathers exported songs into beat tapes, EPs and albums, makes a cover, and sends the finished thing out.
// Music and pictures stay in this browser (IndexedDB). Nothing here uploads anything. Uses $, esc, say, store, load from app.js.
{
const KINDS = ['Beat tape', 'EP', 'Album', 'Single'];
const INKS = {Black: ['#000', '#fff'], White: ['#fff', '#000'], Purple: ['#8462ff', '#000']}, PHOTO = ['Colour', 'Black and white', 'Purple'];
const el = document.createElement('style'); el.textContent = `
#shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;margin-top:14px}
#shelf button{background:none;padding:0;text-align:left;border-radius:0}#shelf img,#shelf i{display:block;width:100%;aspect-ratio:1;border:2px solid #fff;border-radius:7px;background:#1a1a1a}
#shelf b,#shelf span{display:block;overflow-wrap:anywhere}#shelf span{color:var(--dim);font-size:15px}#shelf b{font-size:19px;margin-top:6px}
#cover{display:block;width:100%;max-width:480px;aspect-ratio:1;border:2px solid #fff;border-radius:7px}
#songs li{display:grid;grid-template-columns:46px minmax(0,1fr) auto 44px 44px 44px;align-items:center;gap:2px;padding:4px 6px}#songs li+li{border-top:1px solid #343434}
#songs li.none{display:block;padding:14px 12px}#songs button{background:none;padding:0;display:grid;place-items:center;text-align:center}#songs button:hover{background:var(--g2);color:#fff}#songs svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
#songs input{background:none;min-height:46px;padding:0 6px}#songs span{font-size:15px;padding-inline:4px}#songs li.now{background:#8462ff55}
#seek{width:100%;accent-color:#8462ff;background:none;padding:0;margin-top:6px}
#tapes label button,#tapes label input{color:#fff;font-size:17px}#tapes .warn{border:2px solid var(--pur);border-radius:7px;padding:10px 12px;margin-top:14px}#tapes .three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:8px}
@media(max-width:420px){#songs li{grid-template-columns:42px minmax(0,1fr) auto 38px 38px 38px}}
@media(min-width:760px){#tape.on{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:0 32px;align-items:start}#tape .full{grid-column:1/-1}#tape>div>section:first-child{margin-top:0}}`;
document.head.append(el);
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I = {play: svg('M7 4l13 8-13 8z'), stop: svg('M7 5v14M17 5v14'), up: svg('M12 20V4M5 11l7-7 7 7'), down: svg('M12 4v16M5 13l7 7 7-7'), x: svg('M5 5l14 14M19 5L5 19')};

// ---- Storage ----
const mem = {tapes: new Map, blobs: new Map, conf: new Map}; let base, unsaved = false;
const open = () => base ||= new Promise(ok => {
  let q; try { q = indexedDB.open('orwha-tapes', 1); } catch { unsaved = true; return ok(null); }
  q.onupgradeneeded = () => { for (const s in mem) q.result.createObjectStore(s); };
  q.onsuccess = () => ok(q.result); q.onerror = () => { unsaved = true; ok(null); };
});
async function io(s, mode, f) {
  const d = await open(); if (!d) return null;
  return new Promise((ok, no) => { const t = d.transaction(s, mode), r = f(t.objectStore(s)); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error || r.error); });
}
const put = async (s, k, v) => { if (!await open()) return void mem[s].set(k, v); await io(s, 'readwrite', o => o.put(v, k)); };
const get = async (s, k) => await open() ? io(s, 'readonly', o => o.get(k)) : mem[s].get(k);
const del = async (s, k) => { if (!await open()) return void mem[s].delete(k); await io(s, 'readwrite', o => o.delete(k)); };
const all = async s => await open() ? io(s, 'readonly', o => o.getAll()) : [...mem[s].values()];
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// ---- Reading sound files ----
// Looks at small pieces of a WAV, so a long song never has to be loaded whole on a phone.
async function inspect(f) {
  try {
    const v = new DataView(await f.slice(0, 65536).arrayBuffer()), tag = i => String.fromCharCode(...new Uint8Array(v.buffer, i, 4));
    if (tag(0) === 'RIFF' && tag(8) === 'WAVE') {
      let p = 12, ch, rate, bits, fl;
      while (p + 8 <= v.byteLength) {
        const n = v.getUint32(p + 4, true), t = tag(p);
        if (t === 'fmt ') { fl = v.getUint16(p + 8, true); ch = v.getUint16(p + 10, true); rate = v.getUint32(p + 12, true); bits = v.getUint16(p + 22, true); if (fl === 0xfffe) fl = v.getUint16(p + 32, true); }
        if (t === 'data' && rate && ch && bits >= 16) {
          const by = bits / 8, fr = by * ch, len = Math.floor(Math.min(n, f.size - p - 8) / fr), peaks = [];
          for (let i = 0; i < 96; i++) {
            const a = p + 8 + Math.floor(len * i / 96) * fr, b = new DataView(await f.slice(a, a + 1024 * fr).arrayBuffer()); let m = 0;
            for (let o = 0; o + by <= b.byteLength; o += by) m = Math.max(m, Math.abs(fl === 3 ? b.getFloat32(o, true) : by === 2 ? b.getInt16(o, true) / 32768 : by === 3 ? (b.getInt8(o + 2) * 65536 + b.getUint16(o, true)) / 8388608 : b.getInt32(o, true) / 2147483648));
            peaks.push(+Math.min(1, m).toFixed(3));
          }
          return {dur: len / rate, peaks};
        }
        p += 8 + n + (n & 1);
      }
    }
  } catch {}
  return new Promise(ok => { const a = new Audio, u = URL.createObjectURL(f), end = d => { URL.revokeObjectURL(u); ok(d ? {dur: d, peaks: null} : null); }; a.preload = 'metadata'; a.onloadedmetadata = () => end(isFinite(a.duration) ? a.duration : 1); a.onerror = () => end(0); setTimeout(() => end(0), 8000); a.src = u; });
}
const MIX = /^full mix( ?\(?\d+\)?)?$/i, SOUND = /\.(wav|mp3|aiff?|flac|m4a|ogg)$/i, bare = n => n.replace(/\.[^.]+$/, '');
// The MPC calls every mix "Full mix", in a folder with the song's name, so the folder name is used when the browser gives it.
function songName(f, n) {
  const dir = (f.webkitRelativePath || '').split('/').slice(-2, -1)[0] || '';
  let s = bare(f.name); if (MIX.test(s)) s = dir && dir !== 'exports' ? dir : 'Song ' + n;
  if (tape.name && s.toLowerCase().startsWith(tape.name.toLowerCase() + ' - ')) s = s.slice(tape.name.length + 3);
  return s.slice(0, 80);
}
// From a whole folder, take the finished mixes and leave the stems behind.
function mixes(l) {
  const m = l.filter(f => { const s = bare(f.name), dir = (f.webkitRelativePath || '').split('/').slice(-2, -1)[0]; return MIX.test(s) || s === dir; });
  return m.length ? m : l;
}

// ---- State ----
let tapes = [], tape = null, packed = null, making = 0;
const clock = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const total = t => t.songs.reduce((a, s) => a + (s.dur || 0), 0), title = t => t.name || 'Untitled';
const facts = t => `${t.kind}, ${t.songs.length} song${t.songs.length === 1 ? '' : 's'}${t.songs.length ? ', ' + clock(total(t)) : ''}`;
let saveT;
async function keep(now) {
  const t = tape; packed = null; drawSend(); clearTimeout(saveT);
  const go = async () => { try { await put('tapes', t.id, t); } catch { say('This device would not save that. It may be full'); } };
  if (now) await go(); else saveT = setTimeout(go, 400);
}

// ---- Cover ----
async function paint(cv, t, size) {
  const c = cv.getContext('2d'), photo = t.photo && await get('blobs', t.photo).catch(() => null); let im = null;
  if (photo) try { im = await createImageBitmap(photo); } catch {}
  try { await document.fonts.load('700 100px Dosis'); } catch {}
  cv.width = cv.height = size; const k = size / 1000; c.scale(k, k);
  let ink = '#fff';
  if (im) {
    const s = Math.min(im.width, im.height); c.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 1000, 1000); im.close();
    const over = (m, col) => { c.globalCompositeOperation = m; c.fillStyle = col; c.fillRect(0, 0, 1000, 1000); c.globalCompositeOperation = 'source-over'; };
    if (t.look !== PHOTO[0]) over('saturation', '#808080'); if (t.look === PHOTO[2]) over('multiply', '#8462ff');
    if (t.words !== 'None') { const g = c.createLinearGradient(0, t.words === 'Top' ? 420 : 580, 0, t.words === 'Top' ? 0 : 1000); g.addColorStop(0, '#0000'); g.addColorStop(1, '#000c'); c.fillStyle = g; c.fillRect(0, 0, 1000, 1000); }
  } else {
    const [bg, fg] = INKS[t.look] || INKS.Black; ink = fg; c.fillStyle = bg; c.fillRect(0, 0, 1000, 1000); c.fillStyle = fg;
    // One row for each song, drawn from its own sound.
    const rows = t.songs.length ? t.songs.slice(0, 16) : [{id: t.id}], y0 = t.words === 'Top' ? 330 : 70, h = (t.words === 'None' ? 860 : 600) / rows.length;
    rows.forEach((s, r) => { let z = 9; for (const q of s.id) z = (z * 31 + q.charCodeAt()) >>> 0;
      for (let i = 0; i < 96; i++) { const v = s.peaks ? s.peaks[i] : Math.abs(Math.sin(i * (.21 + z % 9 * .05)) * Math.cos(i * .11 + z % 7)), b = Math.max(3, v * h * .86); c.fillRect(70 + i * 9, y0 + h * (r + .5) - b / 2, 5, b); } });
  }
  if (t.words !== 'None') {
    c.fillStyle = ink; c.textBaseline = 'alphabetic'; let px = 190; const n = title(t); do c.font = `700 ${px -= 4}px Dosis, "Arial Narrow", sans-serif`; while (px > 44 && c.measureText(n).width > 860);
    const y = t.words === 'Top' ? 60 + px * .8 : t.artist ? 860 : 920; c.fillText(n, 70, y, 860);
    if (t.artist) { c.font = '600 54px Dosis, "Arial Narrow", sans-serif'; c.fillText(t.artist, 72, y + 70, 860); }
  }
}
let paintT;
function repaint() { clearTimeout(paintT); paintT = setTimeout(async () => {
  const t = tape; if (!t) return; await paint($('cover'), t, 1000); const s = document.createElement('canvas'); s.width = s.height = 320; s.getContext('2d').drawImage($('cover'), 0, 0, 320, 320);
  t.thumb = s.toDataURL('image/jpeg', .8); put('tapes', t.id, t).catch(() => {});
}, 120); }
const shot = cv => new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(Error('cover')), 'image/jpeg', .92));

// ---- Packing ----
const T = new Uint32Array(256).map((_, n) => { for (let i = 0; i < 8; i++) n = n & 1 ? n >>> 1 ^ 0xedb88320 : n >>> 1; return n; });
async function crc(b, tick) { let c = -1; for (let p = 0; p < b.size; p += 4 << 20) { const a = new Uint8Array(await b.slice(p, p + (4 << 20)).arrayBuffer()); for (let i = 0; i < a.length; i++) c = T[(c ^ a[i]) & 255] ^ c >>> 8; tick(a.length); } return ~c >>> 0; }
// A plain zip without compression. The songs are referred to, not copied, so a big album still packs on a phone.
async function zip(files, tick) {
  const out = [], dir = [], d = new Date, dt = (d.getFullYear() - 1980 << 9 | d.getMonth() + 1 << 5 | d.getDate()) << 16 | d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1; let at = 0, dn = 0;
  for (const {name, blob} of files) {
    const n = new TextEncoder().encode(name), sum = await crc(blob, tick), h = new DataView(new ArrayBuffer(30)), e = new DataView(new ArrayBuffer(46));
    h.setUint32(0, 0x04034b50, true); e.setUint32(0, 0x02014b50, true); e.setUint16(4, 20, true);
    for (const [v, o] of [[h, 4], [e, 6]]) { v.setUint16(o, 20, true); v.setUint16(o + 2, 0x800, true); v.setUint32(o + 6, dt >>> 0, true); v.setUint32(o + 10, sum, true); v.setUint32(o + 14, blob.size, true); v.setUint32(o + 18, blob.size, true); v.setUint16(o + 22, n.length, true); }
    e.setUint32(42, at, true); out.push(h, n, blob); dir.push(e, n); at += 30 + n.length + blob.size; dn += 46 + n.length;
  }
  const z = new DataView(new ArrayBuffer(22)); z.setUint32(0, 0x06054b50, true); z.setUint16(8, files.length, true); z.setUint16(10, files.length, true); z.setUint32(12, dn, true); z.setUint32(16, at, true);
  return new Blob([...out, ...dir, z], {type: 'application/zip'});
}
const safe = s => s.replace(/[\\/:*?"<>|\x00-\x1f]/g, '-').replace(/[ .]+$/, '').trim() || 'Untitled';
async function collect(t) {
  const files = [], cv = document.createElement('canvas'); let n = 0;
  for (const s of t.songs) { const b = await get('blobs', s.id); if (!b) throw Error('missing ' + s.name); files.push({name: `${String(++n).padStart(2, '0')} ${safe(s.name)}${s.ext}`, blob: b}); }
  await paint(cv, t, 3000); files.push({name: 'cover.jpg', blob: await shot(cv)}); cv.width = 0;
  files.push({name: 'tracklist.txt', blob: new Blob([[title(t), t.artist, facts(t), '', ...t.songs.map((s, i) => `${i + 1}. ${s.name}  ${clock(s.dur || 0)}`), ''].filter((x, i) => x || i !== 1).join('\r\n')], {type: 'text/plain'})});
  return files;
}

// ---- Where it goes: each device remembers its own choice ----
const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1, device = /iPhone|iPod/.test(navigator.userAgent) ? 'iPhone' : ios ? 'iPad' : /Android/.test(navigator.userAgent) ? 'phone' : 'computer';
const canShare = f => { try { return !!navigator.canShare?.({files: f}); } catch { return false; } };
let saver = null, folder = null;      // saver: the download helper when this runs as a preview inside Claude
const WAYS = {share: ['Share menu', 'Opens this device\'s own menu, so you can pick Files, iCloud Drive, AirDrop, Dropbox or any app you have.'], folder: ['A folder you choose', 'Makes a new folder there for each tape. Pick a Dropbox or iCloud Drive folder and it reaches your other devices too.'], zip: ['Downloads, as one zip', 'The songs in order, the cover and a track list, all in one file.']};
const ways = () => [!window.PREVIEW && canShare([new File(['a'], 'a.wav', {type: 'audio/wav'})]) && 'share', window.showDirectoryPicker && !window.PREVIEW && 'folder', 'zip'].filter(Boolean);
const way = () => { const w = ways(), s = load('tapes-way', ''); return w.includes(s) ? s : w[0] === 'share' && device === 'computer' ? w[1] : w[0]; };
async function pack() {
  const t = tape, w = way(); if (making || !t) return;
  if (!t.songs.length) return say('Add a song first');
  let root;
  if (w === 'folder') try {
    root = folder; if (root && await root.queryPermission({mode: 'readwrite'}) !== 'granted' && await root.requestPermission({mode: 'readwrite'}) !== 'granted') root = null;
    if (!root) { root = folder = await showDirectoryPicker({id: 'tapes', mode: 'readwrite'}); put('conf', 'folder', root).catch(() => {}); }
  } catch (e) { return say(e.name === 'AbortError' ? 'No folder picked' : 'That folder could not be opened'); }
  making = 1; drawSend();
  try {
    const files = await collect(t), size = files.reduce((a, f) => a + f.blob.size, 0); let done = 0;
    const tick = n => { done += n; $('sendmsg').textContent = `Packing ${Math.floor(100 * done / size)}%`; };
    if (w === 'folder') {
      let name = safe(title(t)), d; for (let i = 2; ; i++) { try { await root.getDirectoryHandle(name); name = `${safe(title(t))} (${i})`; } catch (e) { if (e.name !== 'NotFoundError') throw e; d = await root.getDirectoryHandle(name, {create: true}); break; } }
      for (const f of files) { const o = await (await d.getFileHandle(f.name, {create: true})).createWritable(); await o.write(f.blob); await o.close(); tick(f.blob.size); }
      making = 0; drawSend(); $('sendmsg').textContent = `Saved in ${root.name}, ${name}.`; return;
    }
    if (w === 'zip' && size > 4e9) throw Error('big');
    const r = {t, w, name: safe(title(t))};
    if (w === 'share') r.files = files.map(f => new File([f.blob], f.name, {type: f.name.endsWith('.wav') ? 'audio/wav' : f.blob.type})); else r.zip = await zip(files, tick);
    if (tape === t) packed = r;
  } catch (e) { console.error(e); making = 0; drawSend(); $('sendmsg').textContent = e.message === 'big' ? 'This is over 4 GB, which is too big for one zip.' : 'That did not finish. Check there is room, then try again.'; return; }
  making = 0; drawSend();
}
// A second press, because iPhones and iPads only open the share menu straight from a tap.
async function send() {
  const p = packed; if (!p) return pack();
  try {
    if (p.w === 'share') { if (!canShare(p.files)) throw Error('share'); await navigator.share({files: p.files}); $('sendmsg').textContent = 'Handed over.'; }
    else if (saver) { await saver.save({filename: p.name + '.zip', data: p.zip}); $('sendmsg').textContent = 'Saved.'; }
    else { const a = document.createElement('a'), u = a.href = URL.createObjectURL(p.zip); a.download = p.name + '.zip'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 6e5); $('sendmsg').textContent = 'Sent to your downloads.'; }
  } catch (e) { if (e.name !== 'AbortError') $('sendmsg').textContent = p.w === 'share' ? 'This device would not share those files. Try Downloads instead.' : 'That was not saved. Try again.'; }
}

// ---- Playing ----
const au = new Audio; let now = '', url = '';
async function play(id) {
  if (now === id) { if (au.paused) au.play().catch(() => {}); else au.pause(); return; }
  const b = await get('blobs', id).catch(() => null); if (!b) return say('That song is missing from this device');
  URL.revokeObjectURL(url); url = URL.createObjectURL(b); now = id; au.src = url; au.play().catch(() => say('This browser cannot play that file')); drawSongs();
}
const hush = () => { au.pause(); au.removeAttribute('src'); now = ''; };
au.onplay = au.onpause = () => tape && drawSongs();
au.onended = () => { const i = tape ? tape.songs.findIndex(s => s.id === now) : -1, n = tape?.songs[i + 1]; if (i >= 0 && n) play(n.id); else { now = ''; if (tape) drawSongs(); } };
au.ontimeupdate = () => { const s = $('seek'); if (s && document.activeElement !== s && au.duration) s.value = 1000 * au.currentTime / au.duration; };

// ---- Screen ----
const opts = (l, c) => l.map(x => `<option${x === c ? ' selected' : ''}>${esc(x)}</option>`).join('');
async function shelf() {
  tape = null; hush(); tapes = (await all('tapes').catch(() => [])).sort((a, b) => b.t - a.t); $('tape').className = '';
  const loose = ios && !navigator.standalone && !window.claude;
  $('tape').innerHTML = `<div class="two" style="margin-top:0"><button class="lit big" id="newtape">New Tape</button><p class="dim" style="align-self:center">Songs from your MPC, in order, with a cover.</p></div>
  ${unsaved ? '<p class="warn">This browser is not saving tapes. They will be gone when you close the page.</p>' : loose ? `<p class="warn">Add this page to your Home Screen first, and use it from there. Safari can clear music saved in an ordinary tab.</p>` : ''}
  <div id="shelf">${tapes.map(t => `<button data-id="${esc(t.id)}">${/^data:image\/jpeg/.test(t.thumb || '') ? `<img alt="" src="${esc(t.thumb)}">` : '<i></i>'}<b>${esc(title(t))}</b><span>${esc(facts(t))}</span></button>`).join('')}</div>
  ${tapes.length ? '' : '<p class="dim">No tapes yet.</p>'}`;
  $('newtape').onclick = async () => { const t = {id: uid(), name: '', artist: load('tapes-artist', ''), kind: KINDS[0], songs: [], look: 'Black', words: 'Bottom', t: Date.now()}; tape = t; await keep(true); view(t); $('tname').focus(); };
  $('shelf').onclick = e => { const b = e.target.closest('button'); if (b) view(tapes.find(t => t.id === b.dataset.id)); };
  if (page === 4) $('left').textContent = tapes.length + (tapes.length === 1 ? ' tape' : ' tapes');
}
function view(t) {
  tape = t; packed = null; $('tape').className = 'on'; $('left').textContent = t.kind;
  $('tape').innerHTML = `<div class="full"><div class="row" style="margin:0 0 14px"><button id="toshelf">All Tapes</button></div></div>
  <div><section><canvas id="cover" role="img" aria-label="Cover"></canvas>
  <div class="three"><label class="lab">Picture<button id="photo">${t.photo ? 'Remove' : 'Add Photo'}</button></label><label class="lab">Look<select id="look"></select></label><label class="lab">Title<select id="words">${opts(['Bottom', 'Top', 'None'], t.words)}</select></label></div>
  <p class="dim" style="margin-top:8px">Made your own art? Add it as the photo and set Title to None.</p><input type="file" id="photofile" accept="image/*" hidden></section></div>
  <div><section><label class="lab" for="tname" style="margin-top:0">Name</label><input id="tname" maxlength="60" autocomplete="off"><div class="two"><label class="lab">Artist<input id="tartist" maxlength="60" autocomplete="off"></label><label class="lab">Type<select id="tkind">${opts(KINDS, t.kind)}</select></label></div></section>
  <section><div class="head"><h3>Songs</h3><span class="dim" id="sum"></span></div><ul id="songs"></ul><input type="range" id="seek" min="0" max="1000" value="0" aria-label="Position in song" hidden>
  <div class="two"><button class="lit" id="add">Add Songs</button><button id="addf"${device === 'computer' ? '' : ' hidden'}>Add a Folder</button></div><p class="dim" id="addmsg" role="status" style="margin-top:8px">On the MPC, export from SONG, then open SD Card Access. Pick the songs from orwha, exports.</p>
  <input type="file" id="files" accept="audio/*,.wav,.mp3,.aif,.aiff,.flac,.m4a" multiple hidden><input type="file" id="dir" webkitdirectory hidden></section>
  <section id="send"><h3>Send it out</h3><label class="lab">On this ${device}, tapes go to<select id="way">${ways().map(w => `<option value="${w}"${w === way() ? ' selected' : ''}>${WAYS[w][0]}</option>`).join('')}</select></label><p class="dim" id="waymsg" style="margin-top:8px"></p>
  <div class="two"><button class="lit big" id="go"></button><button id="refolder" hidden>Change Folder</button></div><p id="sendmsg" role="status" style="margin-top:8px"></p>
  <p class="dim" style="margin-top:8px">Then upload it: <a href="https://bandcamp.com" target="_blank" rel="noopener">Bandcamp</a>, <a href="https://soundcloud.com/upload" target="_blank" rel="noopener">SoundCloud</a> or <a href="https://distrokid.com" target="_blank" rel="noopener">DistroKid</a>.</p></section>
  <section><button id="bin">Delete This Tape</button></section></div>`;
  $('tname').value = t.name; $('tartist').value = t.artist; looks(); drawSongs(); drawSend(); repaint(); scrollTo(0, 0);
  $('toshelf').onclick = async () => { clearTimeout(saveT); await put('tapes', t.id, t).catch(() => {}); shelf(); };
  $('tname').oninput = e => { t.name = e.target.value; keep(); repaint(); }; $('tartist').oninput = e => { t.artist = e.target.value; store('tapes-artist', t.artist); keep(); repaint(); };
  $('tkind').onchange = e => { t.kind = e.target.value; $('left').textContent = t.kind; keep(); drawSongs(); }; $('look').onchange = e => { t.look = e.target.value; keep(); repaint(); }; $('words').onchange = e => { t.words = e.target.value; keep(); repaint(); };
  $('photo').onclick = async e => { e.preventDefault(); if (!t.photo) return $('photofile').click(); const old = t.photo; t.photo = ''; t.look = 'Black'; await keep(true); del('blobs', old).catch(() => {}); looks(); repaint(); };
  $('photofile').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { (await createImageBitmap(f)).close(); const id = uid(); await put('blobs', id, f); t.photo = id; t.look = PHOTO[0]; await keep(true); looks(); repaint(); } catch { say('That picture could not be opened'); } };
  $('add').onclick = () => $('files').click(); $('addf').onclick = () => $('dir').click();
  $('files').onchange = e => add([...e.target.files]).then(() => e.target.value = ''); $('dir').onchange = e => add(mixes([...e.target.files].filter(f => SOUND.test(f.name)))).then(() => e.target.value = '');
  $('songs').onclick = async e => {
    const b = e.target.closest('button'); if (!b) return; const i = t.songs.findIndex(s => s.id === b.closest('li').dataset.id), s = t.songs[i], a = b.dataset.a;
    if (a === 'play') return play(s.id);
    if (a === 'x') { if (!b.classList.contains('lit')) { b.classList.add('lit'); setTimeout(() => b.classList.remove('lit'), 3000); return say('Tap again to take it out. The MPC keeps its copy'); } if (now === s.id) hush(); t.songs.splice(i, 1); await keep(true); del('blobs', s.id).catch(() => {}); }
    else { const j = i + (a === 'up' ? -1 : 1); if (j < 0 || j >= t.songs.length) return; t.songs.splice(i, 1); t.songs.splice(j, 0, s); keep(); }
    drawSongs(); repaint(); if (a !== 'x') $('songs').querySelector(`[data-id="${s.id}"] [data-a=${a}]`)?.focus();
  };
  $('songs').oninput = e => { const s = t.songs.find(s => s.id === e.target.closest('li').dataset.id); s.name = e.target.value; keep(); };
  $('seek').oninput = e => { if (au.duration) au.currentTime = e.target.value / 1000 * au.duration; };
  $('way').onchange = e => { store('tapes-way', e.target.value); packed = null; drawSend(); }; $('go').onclick = send; $('refolder').onclick = () => { folder = null; pack(); };
  let sure = 0; $('bin').onclick = async e => { if (!sure) { sure = 1; e.target.textContent = 'Tap Again to Delete It for Good'; e.target.classList.add('lit'); setTimeout(() => { sure = 0; if (e.target.isConnected) { e.target.textContent = 'Delete This Tape'; e.target.classList.remove('lit'); } }, 4000); return; } clearTimeout(saveT); clearTimeout(paintT); hush(); tape = null; await del('tapes', t.id); for (const s of t.songs) del('blobs', s.id).catch(() => {}); if (t.photo) del('blobs', t.photo).catch(() => {}); shelf(); };
}
function looks() { const l = tape.photo ? PHOTO : Object.keys(INKS); $('look').innerHTML = opts(l, tape.look); $('photo').textContent = tape.photo ? 'Remove' : 'Add Photo'; }
function drawSongs() {
  const t = tape, f = document.activeElement; $('sum').textContent = facts(t).split(', ').slice(1).join(', '); $('seek').hidden = !now;
  const html = t.songs.map((s, i) => `<li data-id="${esc(s.id)}" class="${now === s.id ? 'now' : ''}"><button data-a="play" aria-label="${now === s.id && !au.paused ? 'Pause' : 'Play'} ${esc(s.name)}">${now === s.id && !au.paused ? I.stop : I.play}</button><input aria-label="Name of song ${i + 1}" maxlength="80" value="${esc(s.name)}"><span class="dim">${clock(s.dur || 0)}</span><button data-a="up" aria-label="Move up"${i ? '' : ' disabled'}>${I.up}</button><button data-a="down" aria-label="Move down"${i < t.songs.length - 1 ? '' : ' disabled'}>${I.down}</button><button data-a="x" aria-label="Take out">${I.x}</button></li>`).join('') || '<li class="none">Add the songs you exported. You can rename and reorder them here.</li>';
  if (f?.closest?.('#songs') && f.tagName === 'INPUT') return setTimeout(() => f.addEventListener('blur', () => tape === t && setTimeout(drawSongs), {once: true})); // never redraw under someone typing
  $('songs').innerHTML = html;
}
function drawSend() {
  if (!tape || !$('go')) return; const w = way(); $('waymsg').textContent = WAYS[w][1] + (w === 'folder' && folder ? ` Now set to ${folder.name}.` : '');
  $('go').textContent = making ? 'Packing' : packed ? w === 'share' ? 'Send It' : 'Save It' : w === 'folder' ? 'Save Tape' : 'Pack Tape'; $('go').disabled = !!making; $('refolder').hidden = w !== 'folder' || !folder; $('sendmsg').textContent = packed ? `Ready: ${Math.max(1, Math.round((packed.zip?.size || packed.files.reduce((a, f) => a + f.size, 0)) / 1e6))} MB. Press ${w === 'share' ? 'Send It' : 'Save It'}.` : '';
}
async function add(l) {
  const t = tape; if (!l.length) return; navigator.storage?.persist?.().catch(() => {}); let n = 0, bad = 0;
  for (const f of l) {
    $('addmsg') && ($('addmsg').textContent = `Copying ${n + bad + 1} of ${l.length}. Keep the MPC connected.`);
    try { const i = await inspect(f); if (!i) { bad++; continue; } const id = uid(); await put('blobs', id, f); t.songs.push({id, name: songName(f, t.songs.length + 1), ext: (/\.[^.]+$/.exec(f.name) || ['.wav'])[0].toLowerCase(), dur: i.dur, peaks: i.peaks}); n++; }
    catch (e) { bad++; if (e?.name === 'QuotaExceededError') { say('This device is out of room'); break; } }
  }
  if (tape !== t) return void put('tapes', t.id, t).catch(() => {});
  await keep(true); drawSongs(); repaint(); $('addmsg').textContent = `${n} added${bad ? `, ${bad} could not be read` : ''}. They are copied here, so you can unplug the MPC.`;
}
// Dropping files on the page works too.
$('tapes').ondragover = e => e.preventDefault(); $('tapes').ondrop = e => { e.preventDefault(); if (tape) add([...e.dataTransfer.files].filter(f => SOUND.test(f.name))); else say('Open a tape first'); };
window.tapesPage = on => { if (!on) { au.pause(); return; } if (!tape && !$('tape').innerHTML) shelf(); else if (!tape) $('left').textContent = tapes.length + (tapes.length === 1 ? ' tape' : ' tapes'); else $('left').textContent = tape.kind; };
get('conf', 'folder').then(h => { folder = h || null; drawSend(); }, () => {});
window.claude?.use?.('downloads').then(d => saver = d, () => {});
if (location.hash === '#tapes') { page = 4; draw(); }
}
