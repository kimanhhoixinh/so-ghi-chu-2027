// Dịch vụ nhỏ lấy ảnh giới thiệu (visual abstract) của một bài báo theo DOI.
//
// VÌ SAO CẦN: trình duyệt không cho trang web này đọc nội dung trang của ACS,
// Elsevier, Wiley… (quy tắc CORS). Một dịch vụ đứng giữa thì đọc được, vì nó
// chạy trên máy chủ chứ không trong trình duyệt.
//
// CÀI ĐẶT (miễn phí, khoảng 10 phút, không cần thẻ ngân hàng):
// 1. Vào dash.cloudflare.com, tạo tài khoản.
// 2. Compute (Workers) → Create → Start with Hello World → Deploy.
// 3. Bấm Edit code, xoá hết, dán toàn bộ tệp này vào, bấm Deploy.
// 4. Chép địa chỉ dạng https://ten-cua-ban.workers.dev
// 5. Về sổ → Báo khoa học → Nguồn, tạp chí và nhắc việc → dán vào ô
//    “Dịch vụ lấy ảnh tự động” → Thử dịch vụ → Lưu cài đặt.
//
// Gọi thử: https://ten-cua-ban.workers.dev/?doi=10.1038/s41586-020-2649-2
// Xem nó đã thử những đường nào: thêm &debug=1
//
// DỊCH VỤ THỬ LẦN LƯỢT BA ĐƯỜNG, dừng ở đường đầu tiên ra ảnh:
// 1. Vào thẳng trang tạp chí qua doi.org, đọc thẻ ảnh giới thiệu của bài.
// 2. Hỏi OpenAlex xem bài còn bản mở ở kho nào khác không (PMC, kho của
//    trường, bioRxiv…), rồi đọc thẻ ảnh của trang đó.
// 3. Lấy hình đầu tiên trong toàn văn mở trên Europe PMC.
//
// ACS và Elsevier chặn máy chủ tự động (trả lỗi 403). Dịch vụ này xưng đúng
// tên nó chứ không giả làm trình duyệt để lách, vì đó là vượt rào chặn của
// người ta. Bài nào bị chặn mà không có bản mở ở đâu khác thì sổ chịu, bạn
// dán ảnh bằng tay — mở bài, bấm giữ vào hình, Sao chép ảnh, rồi dán vào ô
// tóm tắt của bài trong sổ.

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,OPTIONS',
  'Access-Control-Max-Age': '86400'
};
const UA = 'so-ghi-chu-2027/1.0 (sổ ghi chú cá nhân; lấy ảnh giới thiệu của bài)';
const HDR = { 'user-agent': UA, accept: 'text/html,application/xhtml+xml' };

const json = (o, status = 200) =>
  new Response(JSON.stringify(o), {
    status,
    headers: { ...CORS, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=604800' }
  });

// Nội dung của một thẻ meta, thử lần lượt nhiều tên
function meta(html, names) {
  for (const n of names) {
    const re = new RegExp('<meta[^>]+(?:property|name)\\s*=\\s*["\']' +
      n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '["\'][^>]*>', 'i');
    const tag = html.match(re);
    if (!tag) continue;
    const c = tag[0].match(/content\s*=\s*["']([^"']+)["']/i);
    if (c && c[1].trim()) return c[1].trim();
  }
  return null;
}

const abs = (u, base) => { try { return new URL(u, base).toString() } catch { return null } };

// Bỏ logo, biểu tượng, ảnh bìa tạp chí: không phải hình của bài
const anhThat = u => !!u && /^https?:/i.test(u) &&
  !/\.svg($|\?)/i.test(u) && !/(logo|favicon|sprite|placeholder|cover-?image|journal-?cover|badge)/i.test(u);

// Đọc một trang bất kỳ rồi lấy thẻ ảnh giới thiệu
async function ogCua(url, tried, nhan) {
  let r;
  try { r = await fetch(url, { redirect: 'follow', headers: HDR }) }
  catch (e) { tried.push(nhan + ': không mở được (' + (e && e.message) + ')'); return null }
  if (!r.ok) { tried.push(nhan + ': HTTP ' + r.status); return null }
  const html = await r.text();
  const img = meta(html, ['og:image', 'og:image:secure_url', 'twitter:image', 'twitter:image:src', 'citation_image']);
  const title = meta(html, ['og:title', 'citation_title', 'dc.title']);
  const u = img && abs(img, r.url);
  if (!anhThat(u)) { tried.push(nhan + ': mở được nhưng không có ảnh của bài'); return null }
  tried.push(nhan + ': ra ảnh');
  return { image: u, title: title || null, page: r.url };
}

// OpenAlex: bài này còn bản mở ở kho nào khác không
async function banMo(doi, tried) {
  let j;
  try {
    const r = await fetch('https://api.openalex.org/works/https://doi.org/' + doi,
      { headers: { accept: 'application/json', 'user-agent': UA } });
    if (!r.ok) { tried.push('OpenAlex: HTTP ' + r.status); return [] }
    j = await r.json();
  } catch (e) { tried.push('OpenAlex: không gọi được'); return [] }
  const L = [];
  for (const loc of [j.best_oa_location, ...(j.locations || [])]) {
    const u = loc && loc.landing_page_url;
    if (u && !/doi\.org/.test(u) && !L.includes(u)) L.push(u);
  }
  tried.push('OpenAlex: ' + L.length + ' bản mở khác');
  return L.slice(0, 3);
}

// Hình đầu tiên trong toàn văn mở của Europe PMC
async function epmc(doi, tried) {
  try {
    const s = await fetch('https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=' +
      encodeURIComponent('DOI:"' + doi + '"') + '&format=json&pageSize=1', { headers: { 'user-agent': UA } });
    if (!s.ok) { tried.push('Europe PMC: HTTP ' + s.status); return null }
    const pmcid = (await s.json())?.resultList?.result?.[0]?.pmcid;
    if (!pmcid) { tried.push('Europe PMC: không có toàn văn mở'); return null }
    const f = await fetch('https://www.ebi.ac.uk/europepmc/webservices/rest/' + pmcid + '/fullTextXML',
      { headers: { 'user-agent': UA } });
    if (!f.ok) { tried.push('Europe PMC toàn văn: HTTP ' + f.status); return null }
    const xml = await f.text();
    const figs = [...xml.matchAll(/<fig\b[\s\S]*?<\/fig>/g)].map(m => m[0]);
    const uu = x => /graphical abstract|visual abstract|scheme 1/i.test(x);
    const xep = [...figs.filter(uu), ...figs.filter(x => !uu(x))].slice(0, 12);
    const L = [];
    for (const f of xep) {
      const h = f.match(/xlink:href="([^"]+)"/);
      if (!h) continue;
      const c = f.match(/<caption>([\s\S]*?)<\/caption>/);
      L.push({
        u: 'https://europepmc.org/articles/' + pmcid + '/bin/' +
          h[1].replace(/\.(jpg|jpeg|png|gif|tif|tiff)$/i, '') + '.jpg',
        c: c ? String(c[1]).replace(/<[^>]+>/g, '').trim().slice(0, 200) : ''
      });
    }
    if (!L.length) { tried.push('Europe PMC: toàn văn không có hình'); return null }
    tried.push('Europe PMC: ra ' + L.length + ' hình');
    return { image: L[0].u, images: L, title: null, page: 'https://europepmc.org/article/PMC/' + pmcid };
  } catch (e) { tried.push('Europe PMC: hỏng (' + (e && e.message) + ')'); return null }
}

export default {
  async fetch(req) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const u = new URL(req.url);
    const dbg = u.searchParams.get('debug') === '1';
    const doi = (u.searchParams.get('doi') || '').trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, '');
    if (!doi) return json({ image: null, reason: 'Thiếu tham số doi' }, 400);
    if (!/^10\.\d{4,9}\/\S+$/.test(doi)) return json({ image: null, reason: 'DOI không đúng dạng' }, 400);

    const hit = await caches.default.match(req);
    if (hit) return hit;

    const tried = [];
    let got = await ogCua('https://doi.org/' + encodeURIComponent(doi), tried, 'Trang tạp chí');

    if (!got) {
      for (const url of await banMo(doi, tried)) {
        got = await ogCua(url, tried, 'Bản mở ' + new URL(url).hostname);
        if (got) break;
      }
    }

    if (!got) got = await epmc(doi, tried);

    const out = got
      ? { image: got.image, ...(got.images ? { images: got.images } : {}), title: got.title || null, source: got.page, ...(dbg ? { tried } : {}) }
      : { image: null, reason: 'Không đường nào ra ảnh', tried };

    const res = json(out);
    if (out.image) await caches.default.put(req, res.clone());
    return res;
  }
};
