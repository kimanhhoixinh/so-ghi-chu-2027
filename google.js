// Lưu sổ vào Google Drive của chính người dùng và đặt nhắc việc trong Google Calendar.
//
// Mỗi thiết bị chỉ ghi các tệp dữ liệu của riêng nó, nên hai máy không bao giờ ghi đè nhau.
// Mỗi tệp là một bảng { đường dẫn: [giá trị, thời điểm] }. Khi đọc, app gộp mọi tệp lại,
// giá trị có thời điểm mới hơn thắng. Mọi thay đổi vào IndexedDB trên máy trước rồi mới lên Drive.
const So = (() => {
  const LS = localStorage, SCOPE = 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/calendar.events';
  const DRIVE = 'https://www.googleapis.com/drive/v3/', UP = 'https://www.googleapis.com/upload/drive/v3/files', CAL = 'https://www.googleapis.com/calendar/v3/calendars/primary/events';
  const home = location.origin + location.pathname.replace(/index\.html$/, '');
  const read = k => { try { return JSON.parse(LS.getItem(k)); } catch { return null; } }, save = (k, v) => v == null ? LS.removeItem(k) : LS.setItem(k, JSON.stringify(v));
  let tok = read('so-token'), user = read('so-tk'), loginError = '';

  // ---- Đăng nhập Google (chuyển trang rồi quay lại) ----
  if (/(^#|&)(access_token|error)=/.test(location.hash)) {
    const q = new URLSearchParams(location.hash.slice(1)), st = read('so-state'); save('so-state', null);
    const good = st && q.get('state') === st.id;
    if (good && q.get('access_token')) { tok = { t: q.get('access_token'), exp: Date.now() + (+q.get('expires_in') || 3600) * 1000, scope: q.get('scope') || '' }; save('so-token', tok); sessionStorage.removeItem('so-thu'); }
    else if (good && !st.quiet) loginError = q.get('error') === 'access_denied' ? 'Bạn chưa cho phép. Hãy đăng nhập lại và bấm Cho phép.' : 'Google chưa cho đăng nhập (' + String(q.get('error')).slice(0, 60) + ').';
    history.replaceState(null, '', location.pathname + (good && st.hash || ''));
  }
  const valid = () => !!tok && tok.exp - 60000 > Date.now();
  function login(quiet) {
    const id = crypto.randomUUID(); save('so-state', { id, quiet: !!quiet, hash: location.hash });
    const p = new URLSearchParams({ client_id: CLIENT_ID, redirect_uri: home, response_type: 'token', scope: SCOPE, state: id, include_granted_scopes: 'true' });
    if (quiet) { p.set('prompt', 'none'); sessionStorage.setItem('so-thu', Date.now()); } else if (!user) p.set('prompt', 'select_account');
    if (user?.email) p.set('login_hint', user.email);
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + p);
  }
  let mayLeave = () => false;
  // Phiên Google chỉ dài 1 giờ. Khi hết, thử xin lại không cần hỏi, nếu người dùng không đang gõ dở.
  async function renew() {
    if (valid() || !user || !CLIENT_ID || !navigator.onLine || Date.now() - (+sessionStorage.getItem('so-thu') || 0) < 6e5) return;
    try { await fetch('https://accounts.google.com/generate_204', { mode: 'no-cors', signal: AbortSignal.timeout(5000) }); } catch { return; }
    if (!valid() && mayLeave()) login(true);
  }

  // ---- Gọi Google ----
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function api(url, opt = {}, again = 2) {
    if (!valid()) throw { code: 'needs_reauth' };
    let r; try { r = await fetch(url, { ...opt, headers: { ...opt.headers, Authorization: 'Bearer ' + tok.t } }); } catch { throw { code: 'offline' }; }
    if (r.ok) return r;
    const e = (await r.json().catch(() => ({}))).error || {}, why = JSON.stringify([e.errors, e.details, e.status]) || '';
    if (r.status === 401) { tok = null; save('so-token', null); throw { code: 'needs_reauth' }; }
    if (/accessNotConfigured|SERVICE_DISABLED/.test(why)) throw { code: 'api_off' };
    if (/storageQuotaExceeded/.test(why)) throw { code: 'full' };
    if (r.status === 429 || r.status >= 500 || /[rR]ateLimitExceeded/.test(why)) { if (again && (!opt.method || opt.method === 'GET')) { await wait(700 * (3 - again) + Math.random() * 600); return api(url, opt, again - 1); } throw { code: 'busy' }; }
    if (r.status === 403) throw { code: /insufficient|SCOPE/i.test(why) ? 'no_scope' : 'forbidden', message: e.message };
    throw { code: 'http', status: r.status, message: e.message };
  }
  const json = async (u, o) => (await api(u, o)).json();
  const J = (method, x) => ({ method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(x) });
  function multipart(meta, blob) {
    const b = 'so' + crypto.randomUUID();
    return json(UP + '?uploadType=multipart&fields=id', { method: 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + b },
      body: new Blob([`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${b}\r\nContent-Type: ${meta.mimeType}\r\n\r\n`, blob, `\r\n--${b}--`]) });
  }

  // ---- Kho trên máy ----
  let idb;
  const openDB = () => new Promise((ok, no) => { const r = indexedDB.open('so2027-' + user.id, 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  // Chạy fn(store, get) trong một giao dịch duy nhất nên hai thẻ mở cùng lúc không ghi đè nhau
  const tx = (mode, fn) => new Promise((ok, no) => {
    const t = idb.transaction('kv', mode), s = t.objectStore('kv'); let out;
    const get = (k, cb) => { const r = s.get(k); r.onsuccess = () => cb(r.result); };
    t.oncomplete = () => ok(out); t.onerror = t.onabort = () => no(t.error); fn(s, get, v => { out = v; });
  });
  const kget = k => tx('readonly', (s, get, ret) => get(k, ret)), kput = (k, v) => tx('readwrite', s => { v === undefined ? s.delete(k) : s.put(v, k); });
  const hash = x => { let h = 0; for (const c of x) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 8; };
  // Chia dữ liệu theo tháng để mỗi lần lưu chỉ gửi một tệp nhỏ
  const shardOf = k => k.startsWith('days/') ? 'thang-' + k.slice(10, 12) : k.startsWith('cal/') ? 'lich-' + hash(k.slice(4)) : 'khac';

  let regs = new Map(), clock = 0, pulled = false, listeners = [];
  const newer = (a, b) => !b || a[1] > b[1] || (a[1] === b[1] && JSON.stringify(a[0]) > JSON.stringify(b[0]));
  const absorb = o => { for (const k in o) { const r = o[k]; if (!Array.isArray(r) || !(r[1] > 0)) continue; if (newer(r, regs.get(k))) regs.set(k, r); if (r[1] > clock && r[1] < Date.now() + 864e5) clock = r[1]; } };
  async function loadLocal() {
    const all = await tx('readonly', (s, get, ret) => { const a = [], c = s.openCursor(); c.onsuccess = () => { const x = c.result; if (!x) return ret(a); if (/^[mo]:/.test(x.key)) a.push(x.key[0] === 'm' ? x.value : x.value.data); x.continue(); }; });
    for (const o of all) absorb(o);
  }

  function view() {
    const V = { days: {}, cal: {}, settings: {}, board: {}, bao: {}, cn: {} }, dead = k => { const r = regs.get(k); return r && r[0] === null ? r[1] : 0; };
    for (const [k, [v, t]] of regs) {
      const p = k.split('/');
      if (p[0] === 'cal' || p[0] === 'settings' || p[0] === 'board' || p[0] === 'bao' || p[0] === 'cn') { if (v !== null) V[p[0]][p[1]] = v; continue; }
      if (p[0] !== 'days') continue;
      const d = V.days[p[1]] ||= {};
      if (p[2] === 'tasks') {
        if (p.length === 4 || t <= dead(p.slice(0, 4).join('/'))) continue;
        const o = (d.tasks ||= {})[p[3]] ||= {}; if (p[4] === 'files') (o.files ||= {})[p[5]] = v; else o[p[4]] = v;
      } else if (p[2] === 'files') (d.files ||= {})[p[3]] = v;
      else if (p[2] === 'tom' || p[2] === 'tien') { if (v !== null) (d[p[2]] ||= {})[p[3]] = v; }
      else d[p[2]] = v;
    }
    // Phần sót lại của việc đã xoá ở máy khác thì không hiện
    for (const d of Object.values(V.days)) for (const id in d.tasks) if (!d.tasks[id].at || typeof d.tasks[id].text !== 'string') delete d.tasks[id];
    return V;
  }
  const emit = () => { const V = view(); for (const f of [...listeners]) f(V); };
  const chan = 'BroadcastChannel' in window ? new BroadcastChannel('so2027') : null;
  if (chan) chan.onmessage = async () => { if (idb) { await loadLocal(); emit(); } };

  const isObj = x => x && typeof x === 'object' && !Array.isArray(x);
  function flat(k, v, out) { if (isObj(v) && !/\/(files|tom|tien)\/[^/]+$/.test(k)) for (const x in v) flat(k + '/' + x, v[x], out); else out[k] = v; }
  async function write(o) {              // o: {đường dẫn: giá trị}
    const t = clock = Math.max(Date.now(), clock + 1), by = {};
    for (const k in o) (by[shardOf(k)] ||= {})[k] = [o[k], t];
    await tx('readwrite', (s, get) => { for (const n in by) { get('m:' + n, m => s.put({ ...m, ...by[n] }, 'm:' + n)); get('d:' + n, d => s.put((d || 0) + 1, 'd:' + n)); } });
    for (const n in by) absorb(by[n]);
    dirty ||= 1; emit(); chan?.postMessage(1); say(); soon(2000);
  }

  // ---- Đồng bộ với Drive ----
  let folders = {}, timer, syncing = false, err = '', dirty = 0, sayFn = () => {};
  const say = () => sayFn({ err, dirty, syncing, online: navigator.onLine, valid: valid(), pulled });
  const soon = (ms = 0) => { clearTimeout(timer); timer = setTimeout(sync, ms); };
  const tag = (loai, extra) => ({ so2027: loai, ...extra });
  async function folder(name, loai, parent) {
    if (folders[loai]) return folders[loai];
    const q = `appProperties has { key='so2027' and value='${loai}' } and trashed=false`;
    const f = (await json(DRIVE + 'files?' + new URLSearchParams({ q, fields: 'files(id)', orderBy: 'createdTime', pageSize: 1 }))).files[0]
      || await json(DRIVE + 'files?fields=id', J('POST', { name, mimeType: 'application/vnd.google-apps.folder', appProperties: tag(loai), ...(parent && { parents: [parent] }) }));
    return folders[loai] = f.id;
  }
  const root = () => folder('Sổ ghi chú 2027', 'goc');
  const dataDir = async () => folder('Dữ liệu (đừng xoá)', 'dulieu', await root()), fileDir = async () => folder('Minh chứng', 'minhchung', await root());

  async function pull() {
    const q = "appProperties has { key='so2027' and value='bang' } and trashed=false", list = []; let page = '';
    do { const r = await json(DRIVE + 'files?' + new URLSearchParams({ q, fields: 'nextPageToken,files(id,md5Checksum)', pageSize: 1000, ...(page && { pageToken: page }) })); list.push(...r.files); page = r.nextPageToken; } while (page);
    const own = await tx('readonly', (s, get, ret) => { const a = {}, c = s.openCursor(IDBKeyRange.bound('f:', 'f:\uffff')); c.onsuccess = () => { const x = c.result; if (!x) return ret(a); a[x.value] = x.key.slice(2); x.continue(); }; });
    const there = new Set(list.map(f => f.id));
    // Tệp của máy này bị xoá khỏi Drive thì gửi lại
    for (const id in own) if (!there.has(id) && await api(DRIVE + 'files/' + id + '?fields=trashed').then(r => r.json()).then(r => r.trashed, e => { if (e.status === 404) return true; throw e; }))
      await tx('readwrite', (s, get) => { s.delete('f:' + own[id]); get('d:' + own[id], d => s.put((d || 0) + 1, 'd:' + own[id])); });
    const need = []; for (const f of list) if (!own[f.id] && (await kget('o:' + f.id))?.md5 !== f.md5Checksum) need.push(f);
    const got = []; let i = 0;
    await Promise.all([...Array(6)].map(async () => { while (i < need.length) { const f = need[i++]; got.push([f, await json(DRIVE + 'files/' + f.id + '?alt=media')]); } }));
    if (got.length) { await tx('readwrite', s => { for (const [f, data] of got) s.put({ md5: f.md5Checksum, data }, 'o:' + f.id); }); for (const [, d] of got) absorb(d); }
    return got.length;
  }
  const dirtyList = () => tx('readonly', (s, get, ret) => { const a = [], c = s.openCursor(IDBKeyRange.bound('d:', 'd:\uffff')); c.onsuccess = () => { const x = c.result; if (!x) return ret(a); a.push([x.key.slice(2), x.value]); x.continue(); }; });
  async function push() {
    // Tháng trước, lịch sau: máy khác không thấy lịch mới mà thiếu việc mới
    for (const [n, v] of (await dirtyList()).sort((a, b) => a[0] < b[0] ? 1 : -1)) {
      const body = new Blob([JSON.stringify(await kget('m:' + n))], { type: 'application/json' }); let id = await kget('f:' + n);
      if (id) await api(UP + '/' + id + '?uploadType=media&fields=id', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body }).catch(async e => { if (e.status !== 404) throw e; id = null; });
      if (!id) await kput('f:' + n, (await multipart({ name: n + '-' + (await device()) + '.json', mimeType: 'application/json', parents: [await dataDir()], appProperties: tag('bang') }, body)).id);
      await tx('readwrite', (s, get) => get('d:' + n, d => { if (d === v) s.delete('d:' + n); }));
    }
  }
  async function device() { let d = await kget('may'); if (!d) { d = Math.random().toString(36).slice(2, 7); await kput('may', d); } return d; }
  const lock = f => navigator.locks ? navigator.locks.request('so2027-sync', f) : f();
  async function sync() {
    clearTimeout(timer); if (!idb) return;
    if (syncing) return soon(1500);
    dirty = (await dirtyList()).length;
    if (!valid()) { pulled = true; emit(); say(); renew(); return; }
    syncing = true; say(); let fresh = !pulled;
    try { if (!tok.seen) await verify(); await lock(async () => { const n = await pull(); await push(); if (n) { fresh = true; chan?.postMessage(1); } }); err = ''; }
    catch (e) { err = e?.code || 'x'; if (err === 'x') console.error(e); if (e?.status === 404) folders = {}; }
    syncing = false; pulled = true; dirty = (await dirtyList()).length; if (fresh) emit(); say();
    clearTimeout(timer); timer = setTimeout(() => document.hidden || sync(), err ? 60000 : dirty ? 1000 : 30000);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) soon(200); else if (dirty) soon(0); });
  addEventListener('online', () => soon(500)); addEventListener('offline', say);

  // ---- Tệp minh chứng ----
  const bucket = () => 'caches' in window ? caches.open('so2027-tep') : null, key = id => home + '_tep/' + id, urls = {};
  async function upload(blob, name, type) {
    const meta = { name, mimeType: type || 'application/octet-stream', parents: [await fileDir()], appProperties: tag('tep') }; let f;
    try {
      if (blob.size < 4e6) f = await multipart(meta, blob);
      else { const r = await api(UP + '?uploadType=resumable&fields=id', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=UTF-8', 'X-Upload-Content-Type': meta.mimeType }, body: JSON.stringify(meta) }); f = await json(r.headers.get('Location'), { method: 'PUT', body: blob }); }
    } catch (e) { if (e?.status === 404) folders = {}; throw e; }
    if (blob.size < 2e7) try { await (await bucket())?.put(key(f.id), new Response(blob, { headers: { 'Content-Type': meta.mimeType } })); } catch {}
    return f.id;
  }
  async function blob(id) {
    const c = await bucket(), hit = await c?.match(key(id)); if (hit) return hit.blob();
    const r = await api(DRIVE + 'files/' + encodeURIComponent(id) + '?alt=media'), b = await r.blob();
    if (b.size < 2e7) try { await c?.put(key(id), new Response(b, { headers: { 'Content-Type': b.type } })); } catch {}
    return b;
  }
  const url = id => urls[id] ||= blob(id).then(b => URL.createObjectURL(b), e => { delete urls[id]; throw e; });
  const trash = async id => { await api(DRIVE + 'files/' + encodeURIComponent(id), J('PATCH', { trashed: true })); (await bucket())?.delete(key(id)); };

  // ---- Google Calendar. Mã sự kiện suy ra từ mã việc nên không thể tạo trùng ----
  const evId = id => 'so' + [...new TextEncoder().encode(id)].map(b => b.toString(16).padStart(2, '0')).join('');
  async function calPut(id, ev, x) {
    for (const e of new Set([ev || evId(id), evId(id)])) try { await api(CAL + '/' + encodeURIComponent(e), J('PATCH', { ...x, status: 'confirmed' })); return e; } catch (r) { if (r.status !== 404 && r.status !== 410) throw r; }
    await api(CAL, J('POST', { ...x, id: evId(id) })); return evId(id);
  }
  const calDel = ev => api(CAL + '/' + encodeURIComponent(ev), { method: 'DELETE' }).catch(e => { if (e.status !== 404 && e.status !== 410) throw e; });

  // Biết chắc phiên này thuộc tài khoản nào trước khi gửi dữ liệu; đổi tài khoản thì mở đúng kho của tài khoản đó
  async function verify() {
    const u = (await json(DRIVE + 'about?fields=user(permissionId,emailAddress)')).user, old = user;
    user = { id: u.permissionId, email: u.emailAddress }; save('so-tk', user); tok.seen = 1; save('so-token', tok);
    if (old && old.id !== user.id) { location.reload(); await new Promise(() => {}); }
  }
  async function start(leave) {
    mayLeave = leave;
    if (!user && valid()) await verify();
    if (!user) return false;
    idb = await openDB(); await loadLocal(); navigator.storage?.persist?.().catch(() => {});
    setTimeout(() => { if (!pulled) { pulled = true; emit(); } }, 9000); soon(0); return true;
  }
  return { start, login, home, api, upload, blob, url, trash, calPut, calDel, write, sync: soon,
    get user() { return user; }, get error() { return loginError; }, get valid() { return valid(); }, get regs() { return regs; }, view,
    get canCal() { return valid() && pulled && !err && navigator.onLine; }, get calAllowed() { return !tok || /calendar\.events/.test(tok.scope); }, status: f => { sayFn = f; say(); },
    logout() { save('so-token', null); save('so-tk', null); sessionStorage.removeItem('so-thu'); location.replace(home); location.reload(); },
    // Giao diện dữ liệu mà index.html dùng
    db: {
      collection: c => ({ onSnapshot(cb) { const f = V => cb({ docs: Object.entries(V[c] || {}).map(([id, v]) => ({ id, data: () => v })), metadata: { fromCache: !pulled } }); listeners.push(f); setTimeout(() => f(view())); } }),
      doc: p => { const [c, id] = p.split('/'); return {
        onSnapshot(cb) { const f = V => cb({ exists: !!V[c][id], data: () => V[c][id], metadata: { fromCache: !pulled } }); listeners.push(f); setTimeout(() => f(view())); },
        update(o) { const out = {}; flat(p, o, out); return write(out); }, set: v => write({ [p]: v }), delete: () => write({ [p]: null }) }; }
    } };
})();
