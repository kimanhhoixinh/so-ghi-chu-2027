// Dịch vụ nhỏ lấy ảnh giới thiệu (visual abstract) của một bài báo theo DOI.
//
// VÌ SAO CẦN: trình duyệt không cho trang web này đọc nội dung trang của ACS,
// Elsevier, Wiley… (quy tắc CORS). Một dịch vụ đứng giữa thì đọc được, vì nó
// chạy trên máy chủ chứ không trong trình duyệt. Mã dưới đây chỉ đọc đúng
// thẻ ảnh giới thiệu của bài rồi trả về địa chỉ ảnh.
//
// CÀI ĐẶT (miễn phí, khoảng 10 phút, không cần thẻ ngân hàng):
// 1. Vào dash.cloudflare.com, tạo tài khoản.
// 2. Compute (Workers) → Create → Start with Hello World → Deploy.
// 3. Bấm Edit code, xoá hết, dán toàn bộ tệp này vào, bấm Deploy.
// 4. Chép địa chỉ dạng https://ten-cua-ban.workers.dev
// 5. Về sổ → Báo khoa học → Nguồn, tạp chí và nhắc việc → dán vào ô
//    “Dịch vụ lấy ảnh tự động” → Thử dịch vụ → Lưu cài đặt.
//
// Gọi thử bằng tay: https://ten-cua-ban.workers.dev/?doi=10.1038/s41586-020-2649-2
// Trả về: {"image":"https://…","title":"…","source":"og:image"}
//
// LƯU Ý THẬT: vài nhà xuất bản chặn mọi thứ không phải trình duyệt thật
// (hay gặp nhất là ACS và Elsevier). Khi đó dịch vụ trả {"image":null,
// "reason":"…"} và bạn vẫn dán ảnh bằng tay trong sổ. Dịch vụ chỉ nhận
// mã DOI, không nhận ghi chú hay dữ liệu nào khác của bạn.

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,OPTIONS',
  'Access-Control-Max-Age': '86400'
};
const UA = 'Mozilla/5.0 (compatible; so-ghi-chu-2027/1.0; +https://github.com/)';

const json = (o, status = 200) =>
  new Response(JSON.stringify(o), {
    status,
    headers: { ...CORS, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=604800' }
  });

// Lấy nội dung của một thẻ meta, thử lần lượt nhiều tên
function meta(html, names) {
  for (const n of names) {
    const re = new RegExp(
      '<meta[^>]+(?:property|name)\\s*=\\s*["\']' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') +
      '["\'][^>]*>', 'i');
    const tag = html.match(re);
    if (!tag) continue;
    const c = tag[0].match(/content\s*=\s*["']([^"']+)["']/i);
    if (c && c[1].trim()) return c[1].trim();
  }
  return null;
}

const abs = (u, base) => { try { return new URL(u, base).toString() } catch { return null } };

async function doiTrang(doi) {
  const r = await fetch('https://doi.org/' + encodeURIComponent(doi), {
    redirect: 'follow',
    headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml' }
  });
  return { ok: r.ok, status: r.status, url: r.url, html: r.ok ? await r.text() : '' };
}

// Bài có toàn văn mở trên Europe PMC thì lấy hình đầu tiên trong toàn văn
async function epmc(doi) {
  const s = await fetch('https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=' +
    encodeURIComponent('DOI:"' + doi + '"') + '&format=json&pageSize=1', { headers: { 'user-agent': UA } });
  if (!s.ok) return null;
  const j = await s.json();
  const pmcid = j?.resultList?.result?.[0]?.pmcid;
  if (!pmcid) return null;
  const f = await fetch('https://www.ebi.ac.uk/europepmc/webservices/rest/' + pmcid + '/fullTextXML',
    { headers: { 'user-agent': UA } });
  if (!f.ok) return null;
  const xml = await f.text();
  const figs = [...xml.matchAll(/<fig\b[\s\S]*?<\/fig>/g)].map(m => m[0]);
  const fig = figs.find(x => /graphical abstract|visual abstract|scheme 1/i.test(x)) || figs[0];
  const h = fig && fig.match(/xlink:href="([^"]+)"/);
  if (!h) return null;
  return {
    image: 'https://europepmc.org/articles/' + pmcid + '/bin/' + h[1].replace(/\.(jpg|png|gif|tif)$/i, '') + '.jpg',
    source: 'europepmc'
  };
}

export default {
  async fetch(req) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });
    const u = new URL(req.url);
    const doi = (u.searchParams.get('doi') || '').trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, '');
    if (!doi) return json({ image: null, reason: 'Thiếu tham số doi' }, 400);
    if (!/^10\.\d{4,9}\/\S+$/.test(doi)) return json({ image: null, reason: 'DOI không đúng dạng' }, 400);

    const hit = await caches.default.match(req);
    if (hit) return hit;

    let out = { image: null, reason: 'Không tìm thấy ảnh' };
    try {
      const p = await doiTrang(doi);
      if (p.ok) {
        const img = meta(p.html, ['og:image', 'og:image:secure_url', 'twitter:image', 'twitter:image:src', 'citation_image']);
        const title = meta(p.html, ['og:title', 'citation_title', 'dc.title']);
        if (img) out = { image: abs(img, p.url), title: title || null, source: 'og:image', page: p.url };
      } else {
        out.reason = 'Trang tạp chí trả lỗi ' + p.status + ' (nhiều nhà xuất bản chặn máy chủ tự động)';
      }
    } catch (e) {
      out.reason = 'Không mở được trang tạp chí: ' + (e && e.message);
    }

    if (!out.image) {
      try { const e = await epmc(doi); if (e) out = { ...e, title: null }; } catch {}
    }

    const res = json(out);
    if (out.image) await caches.default.put(req, res.clone());
    return res;
  }
};
