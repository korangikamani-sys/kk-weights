/* Korangi Kamani — production report parser (shared by admin upload and tests) */
(function (root) {
  const GROUPS = [
    ['NISSAN / UD', /\bUD\b|R\.UD|NISSAN/],
    ['HINO', /HINO|DUTRO|\bFB\b|\bFG|\bFM|\bFL\b|AK-?96|\bAK\b|\bSG\b|SINGAPORI/],
    ['TRAILER', /TRAILER|TROLLY/],
    ['ISUZU', /ISUZU|\bFVR|\bFVZ|\bFXZ|\bFTR|\bFTS|\bNPR|\bNMR|\bNKR|\bCYZ|\bCPB/],
    ['MAZDA', /MAZDA|MZADA|MAZADA/],
    ['CANTER', /CANTAR|CANTER|MITSUBISHI/],
    ['JAC', /\bJAC/],
    ['BEDFORD', /BEDFORD/]
  ];
  const LOOSE = /…|\.\.|\bNO\.?\s*\d|\b[1-9]\/\d+\b/;
  const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  function disp(d) {
    d = String(d).toUpperCase().replace(/×/g, 'X').replace(/”/g, '"').replace(/''/g, '"')
      .replace(/TRAILOR/g, 'TRAILER').replace(/SINGAPOORI/g, 'SINGAPORI');
    d = d.replace(/\(\s*(\d+)\s*X\s*(\d+(?:\.\d+)?)\s*\)/g, '($1X$2)');
    d = d.replace(/\b0(\d)L/g, '$1L');
    return d.replace(/\s+/g, ' ').replace(/^[ .,\-]+|[ .,\-]+$/g, '');
  }
  const SYN = [[/TRAILOR/g,'TRAILER'],[/CANTER/g,'CANTAR'],[/MZADA|MAZADA/g,'MAZDA'],[/SINGAPOORI|SINAPORI|SINGAPURI|SINGAPOR\b/g,'SINGAPORI'],
    [/SPACERS|SPACER|SPCR/g,'SP'],[/MOTEY|MOTAY|MOTA\b|MOTE\b|MOTI\b/g,'MOTY'],[/ISUUZ/g,'ISUZU'],[/\bFRV/g,'FVR']];
  /* product key: same words and numbers in any order and spacing = same product
     ("8L + 1 SPACER" = "8L+1SP", "NPR-71" = "NPR 71", "06L" = "6L") */
  function tokens(d) {
    let s = disp(d);
    for (const [a, b] of SYN) s = s.replace(a, b);
    return (s.match(/[A-Z]+|\d+(?:\.\d+)?/g) || []).map(t => /^\d/.test(t) ? String(+t) : t);
  }
  function key(d) { return tokens(d).sort().join(' '); }
  function group(name) {
    for (const [g, rx] of GROUPS) if (rx.test(name)) return g;
    return 'OTHER';
  }
  const up = c => (c == null ? '' : String(c).trim().toUpperCase());

  function findTable(rows) {
    for (let i = 0; i < Math.min(rows.length, 6); i++) {
      const h = (rows[i] || []).map(up);
      const di = h.indexOf('DESCRIPTION');
      const qi = h.findIndex(x => x.startsWith('QT'));
      const wi = h.findIndex(x => x.startsWith('WEIGHT'));
      if (di < 0 || qi < 0 || wi < 0) continue;
      return { row: i, di, qi, wi, raw: h.includes('FLAT BAR') || h.includes('DATE'),
        fi: h.indexOf('FLAT BAR'), dti: h.indexOf('DATE'), si: h.findIndex(x => x.startsWith('STENCIL')) };
    }
    return null;
  }
  function toDate(v) {
    if (v instanceof Date && !isNaN(v)) return v;
    if (typeof v === 'number' && v > 30000 && v < 80000) return new Date(Math.round((v - 25569) * 864e5));
    return null;
  }
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

  /* wb = XLSX workbook read with {cellDates:true}; returns rows ready for the report_rows table */
  function parseWorkbook(XLSX, wb, source, fallbackDate) {
    let best = null;
    for (const sn of wb.SheetNames) {
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, defval: null, raw: true });
      const t = findTable(rows);
      if (!t) continue;
      if (t.raw) { best = { rows, t }; break; }
      if (!best) best = { rows, t };
    }
    if (!best) return { rows: [], error: 'No sheet with DESCRIPTION / QTY / WEIGHT columns' };
    const { rows, t } = best, out = [];
    const fb = fallbackDate || new Date();
    for (let r = t.row + 1; r < rows.length; r++) {
      const c = rows[r] || [];
      const descr = c[t.di], w = c[t.wi], q = c[t.qi];
      if (!descr || typeof w !== 'number' || !(w > 0)) continue;
      const dt = (t.dti >= 0 && toDate(c[t.dti])) || fb;
      const clean = String(descr).replace(/\s+/g, ' ').trim();
      const name = disp(clean);
      out.push({
        d: iso(dt), month: MON[dt.getMonth()] + ' ' + dt.getFullYear(),
        descr: clean, name, key: key(clean), grp: group(name),
        qty: typeof q === 'number' && q > 0 ? q : null, weight: w,
        flat_bar: t.fi >= 0 && c[t.fi] ? up(c[t.fi]) : null,
        stencil: t.si >= 0 && c[t.si] ? String(c[t.si]).trim() : null,
        loose: LOOSE.test(clean) && !(typeof q === 'number' && q > 0 && /\d+\s*L/i.test(clean)), source, rn: r
      });
    }
    return { rows: out };
  }

  /* same averaging the database view does — used for offline tests */
  function aggregate(rows) {
    const g = new Map();
    for (const r of rows) if (r.qty && !r.loose) { if (!g.has(r.key)) g.set(r.key, []); g.get(r.key).push(r); }
    const out = [];
    for (const [k, v] of g) {
      const per = v.map(x => x.weight / x.qty).sort((a, b) => a - b), n = per.length;
      const med = n % 2 ? per[(n - 1) / 2] : (per[n / 2 - 1] + per[n / 2]) / 2;
      let good = v.filter(x => { const p = x.weight / x.qty; return p >= 0.6 * med && p <= 1.6 * med; });
      if (!good.length) good = v;
      const tq = good.reduce((s, x) => s + x.qty, 0), tw = good.reduce((s, x) => s + x.weight, 0);
      const cnt = {}; good.forEach(x => cnt[x.name] = (cnt[x.name] || 0) + 1);
      const name = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a] || (a < b ? -1 : 1))[0];
      out.push({ key: k, name, grp: group(name), avg: Math.round(tw / tq * 10) / 10, q: tq });
    }
    return out;
  }

  root.KKParse = { disp, key, group, parseWorkbook, aggregate, GROUPS, tokens };
  if (typeof module !== 'undefined') module.exports = root.KKParse;
})(typeof window !== 'undefined' ? window : globalThis);
