// Đóng gói và mở tệp .zip không nén, dùng để chuyển dữ liệu và sao lưu.
const Zip = (() => {
  const T = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const crc = b => { let c = ~0; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
  const head = (sig, size, set) => { const v = new DataView(new ArrayBuffer(size)); v.setUint32(0, sig, true); set((o, x) => v.setUint16(o, x, true), (o, x) => v.setUint32(o, x, true)); return v.buffer; };
  async function make(files) {           // files: [[tên, Blob]]
    const out = [], dir = []; let at = 0, dirSize = 0;
    for (const [name, blob] of files) {
      const n = new TextEncoder().encode(name), c = crc(new Uint8Array(await blob.arrayBuffer())), s = blob.size;
      out.push(head(0x04034b50, 30, (h, w) => { h(4, 20); h(6, 0x800); h(12, 0x21); w(14, c); w(18, s); w(22, s); h(26, n.length); }), n, blob);
      const o = at; dir.push(head(0x02014b50, 46, (h, w) => { h(4, 20); h(6, 20); h(8, 0x800); h(14, 0x21); w(16, c); w(20, s); w(24, s); h(28, n.length); w(42, o); }), n);
      at += 30 + n.length + s; dirSize += 46 + n.length;
    }
    return new Blob([...out, ...dir, head(0x06054b50, 22, (h, w) => { h(8, files.length); h(10, files.length); w(12, dirSize); w(16, at); })], { type: 'application/zip' });
  }
  async function open(blob) {            // trả về Map tên -> Blob
    const start = Math.max(0, blob.size - 65557), end = new DataView(await blob.slice(start).arrayBuffer());
    let e = end.byteLength - 22; while (e >= 0 && end.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('not a zip');
    const n = end.getUint16(e + 10, true), size = end.getUint32(e + 12, true), off = end.getUint32(e + 16, true);
    const buf = await blob.slice(off, off + size).arrayBuffer(), d = new DataView(buf), m = new Map();
    for (let i = 0, p = 0; i < n; i++) {
      const nl = d.getUint16(p + 28, true), o = d.getUint32(p + 42, true), s = d.getUint32(p + 20, true), name = new TextDecoder().decode(new Uint8Array(buf, p + 46, nl));
      if (d.getUint16(p + 10, true)) throw new Error('compressed');
      const l = new DataView(await blob.slice(o, o + 30).arrayBuffer()), a = o + 30 + l.getUint16(26, true) + l.getUint16(28, true);
      m.set(name, blob.slice(a, a + s)); p += 46 + nl + d.getUint16(p + 30, true) + d.getUint16(p + 32, true);
    }
    return m;
  }
  return { make, open };
})();
