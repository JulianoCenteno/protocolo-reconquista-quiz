// Monta os ebooks em HTML e imprime em PDF com Playwright.
// Uso: node build.js [slug...]
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const OUT = path.join(__dirname, '..', 'app', 'ebooks');
fs.mkdirSync(OUT, { recursive: true });
const b64 = (f, m) => `data:${m};base64,` + fs.readFileSync(f).toString('base64');
const F = p => b64(path.join(__dirname, 'fonts', p), 'font/woff2');
const IN = w => b64('/usr/share/fonts/opentype/inter/Inter-' + w + '.otf', 'font/otf');
const LOGO = b64(path.join(__dirname, '..', 'images', 'site', 'logo.webp'), 'image/webp');

const css = `
@font-face{font-family:Cinzel;src:url(${F('cinzel-latin-700-normal.woff2')});font-weight:700}
@font-face{font-family:Cinzel;src:url(${F('cinzel-latin-800-normal.woff2')});font-weight:800}
@font-face{font-family:Cinzel;src:url(${F('cinzel-latin-400-normal.woff2')});font-weight:400}
@font-face{font-family:Brico;src:url(${F('bricolage-grotesque-latin-800-normal.woff2')});font-weight:800}
@font-face{font-family:Brico;src:url(${F('bricolage-grotesque-latin-700-normal.woff2')});font-weight:700}
@font-face{font-family:InterE;src:url(${IN('Regular')});font-weight:400}
@font-face{font-family:InterE;src:url(${IN('SemiBold')});font-weight:600}
@font-face{font-family:InterE;src:url(${IN('Bold')});font-weight:700}
@font-face{font-family:InterE;src:url(${IN('ExtraBold')});font-weight:800 900}
@font-face{font-family:InterE;src:url(${IN('Italic')});font-style:italic}
@page{size:148mm 210mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:InterE,sans-serif;color:#1c1917;font-size:10.2pt;line-height:1.55}
.pg{width:148mm;height:210mm;position:relative;overflow:hidden;page-break-after:always;break-after:page}
/* COVER */
.cover{background:radial-gradient(120% 70% at 50% 40%,#1a0b0b 0%,#0a0a0b 60%,#050505 100%);color:#fff}
.cover svg.frame{position:absolute;inset:0}
.cover .tag{position:absolute;top:13.5mm;left:50%;transform:translateX(-50%);font-family:Cinzel;font-weight:700;letter-spacing:.22em;font-size:10.5pt;color:#c9a35a;padding:1.6mm 6mm;border:.35mm solid #9d712e;background:#0b0907;white-space:nowrap}
.cover .ct{position:absolute;left:16mm;right:16mm;top:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.cover h1{font-family:Cinzel;font-weight:800;color:#d10c0c;text-transform:uppercase;line-height:1.12;letter-spacing:.02em;text-shadow:0 0 6mm rgba(209,12,12,.35)}
.cover .sub{margin-top:6mm;font-family:Cinzel;color:#c9a35a;font-size:10.5pt;letter-spacing:.04em}
.cover .rule{width:30mm;height:.3mm;background:linear-gradient(90deg,transparent,#c9a35a,transparent);margin:6mm auto}
.cover .desc{font-size:8.8pt;color:#d6d3d1;max-width:92mm;line-height:1.5}
.cover img.logo{width:20mm;height:20mm;object-fit:contain;margin-top:8mm;filter:drop-shadow(0 0 3mm rgba(239,68,68,.5))}
.cover .brand{position:absolute;bottom:13mm;left:0;right:0;text-align:center;font-family:Cinzel;font-size:8pt;letter-spacing:.2em;color:#9d712e}
/* INTERIOR */
.in{background:#fbf8f3;padding:16mm 15mm 18mm}
.in .hdr{position:absolute;top:7mm;left:15mm;right:15mm;display:flex;justify-content:space-between;font-family:Cinzel;font-size:6.5pt;letter-spacing:.14em;color:#a8a29e;text-transform:uppercase}
.in .ftr{position:absolute;bottom:8mm;left:0;right:0;text-align:center;font-size:7.5pt;color:#a8a29e;font-family:Cinzel}
.flow{height:176mm;overflow:hidden}
h2.ch{font-family:Cinzel;font-weight:800;font-size:17pt;line-height:1.15;color:#7f1d1d;margin-bottom:2mm}
.chn{font-family:Cinzel;font-weight:700;font-size:8pt;letter-spacing:.2em;color:#b45309;text-transform:uppercase}
.bar{width:16mm;height:.8mm;background:#d10c0c;margin:3mm 0 5mm}
.flow p{margin-top:2.6mm;text-align:left}
.flow h3{font-family:Brico;font-weight:800;font-size:11.5pt;color:#111;margin:5mm 0 1mm}
.flow ul,.flow ol{margin:2mm 0 0 5mm}
.flow li{margin-top:1.4mm}
.flow ul.no{list-style:none;margin-left:0}
.flow ul.no li::before{content:"✕  ";color:#d10c0c;font-weight:900}
.flow ul.ok{list-style:none;margin-left:0}
.flow ul.ok li::before{content:"✓  ";color:#15803d;font-weight:900}
.tip{margin-top:4mm;padding:3mm 4mm;border-radius:2mm;background:#fef3c7;border-left:1mm solid #d97706;font-size:9.4pt}
.ex{margin-top:4mm;padding:3mm 4mm;border-radius:2mm;background:#fee2e2;border-left:1mm solid #d10c0c;font-size:9.4pt}
.msg{margin-top:2.5mm;padding:2.5mm 3.5mm;border-radius:3mm 3mm 3mm 1mm;background:#e7f5e9;border:.25mm solid #bfe3c5;font-size:9.4pt;break-inside:avoid}
.msg small{display:block;font-size:6.8pt;font-weight:800;letter-spacing:.1em;color:#15803d;text-transform:uppercase;margin-bottom:.6mm}
.lines{margin-top:3mm}
.lines i{display:block;height:7mm;border-bottom:.25mm solid #d6d3d1}
.check{list-style:none!important;margin-left:0!important}
.check li::before{content:"☐  ";font-size:11pt;color:#7f1d1d}
.box{margin-top:4mm;padding:4mm;border:.3mm solid #e7e5e4;border-radius:2mm;background:#fff;break-inside:avoid}
.box b.t{display:block;font-family:Brico;font-size:10.5pt;margin-bottom:1mm}
table.t{width:100%;border-collapse:collapse;margin-top:3mm;font-size:8.8pt}
table.t td,table.t th{border:.25mm solid #e7e5e4;padding:1.8mm 2mm;text-align:left;vertical-align:top}
table.t th{background:#7f1d1d;color:#fff;font-weight:700}
.quote{margin:5mm 0;font-family:Cinzel;font-size:11.5pt;text-align:center;color:#7f1d1d;line-height:1.4}
/* special pages */
.toc{list-style:none;margin-top:4mm}
.toc li{display:flex;gap:3mm;padding:1.6mm 0;border-bottom:.25mm dotted #d6d3d1;font-size:10pt}
.toc li span{color:#b45309;font-family:Cinzel;font-weight:700;width:9mm;flex:none}
.opener{background:#0a0a0b;color:#fff;display:flex;flex-direction:column;justify-content:center;padding:0 18mm}
.opener .n{font-family:Cinzel;font-size:46pt;font-weight:800;color:#d10c0c;line-height:1}
.opener h2{font-family:Cinzel;font-size:18pt;font-weight:800;margin-top:4mm;line-height:1.2}
.opener p{margin-top:5mm;color:#d6d3d1;font-size:10pt}
.opener .rule{width:22mm;height:.4mm;background:#c9a35a;margin-top:6mm}
.end{background:#0a0a0b;color:#fff;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 18mm}
.end h2{font-family:Cinzel;font-size:16pt;margin-top:5mm}
.end p{margin-top:4mm;color:#d6d3d1;font-size:9.5pt}
.legal{font-size:7.5pt;color:#78716c;margin-top:4mm}
`;

const frame = `<svg class="frame" viewBox="0 0 148 210" preserveAspectRatio="none"><g fill="none" stroke="#9d712e">
<rect x="8" y="8" width="132" height="194" stroke-width=".5"/><rect x="10" y="10" width="128" height="190" stroke-width=".2"/>
${[[8,8,1,1],[140,8,-1,1],[8,202,1,-1],[140,202,-1,-1]].map(([x,y,a,b])=>`<path d="M${x} ${y+9*b} Q${x} ${y} ${x+9*a} ${y} M${x+3*a} ${y+3*b} l${3*a} 0 M${x+3*a} ${y+3*b} l0 ${3*b}" stroke-width=".5"/><circle cx="${x+4.5*a}" cy="${y+4.5*b}" r=".9" fill="#c9a35a" stroke="none"/>`).join('')}
</g></svg>`;

function cover(e) {
  const len = e.title.length, fs = len > 40 ? 20 : len > 28 ? 23 : len > 18 ? 27 : 32;
  return `<section class="pg cover">${frame}${e.tag ? `<div class="tag">${e.tag}</div>` : ''}
  <div class="ct"><h1 style="font-size:${fs}pt">${e.title}</h1><div class="sub">${e.subtitle || 'Protocolo de la Reconquista'}</div>
  <div class="rule"></div><div class="desc">${e.tagline || ''}</div><img class="logo" src="${LOGO}"></div>
  <div class="brand">PROTOCOLO DE LA RECONQUISTA</div></section>`;
}

// Paginação: cada capítulo vira N páginas, fatiando o HTML por blocos até a altura caber.
async function paginate(page, e) {
  const blocks = [];
  // abertura + sumário
  blocks.push({ type: 'flow', chn: 'Antes de empezar', title: 'Cómo usar este material', body: e.intro });
  if (e.chapters.length > 2) blocks.push({ type: 'raw', html: `<section class="pg in"><div class="flow"><div class="chn">Contenido</div><h2 class="ch">Índice</h2><div class="bar"></div>
    <ul class="toc"${e.chapters.length>9?' style="font-size:9pt"':''}>${e.chapters.map((c, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${c.title}</li>`).join('')}</ul></div></section>` });
  e.chapters.forEach((c, i) => {
    if (e.openers !== false && c.opener !== false && e.chapters.length > 2)
      blocks.push({ type: 'raw', html: `<section class="pg opener"><div class="n">${String(i + 1).padStart(2, '0')}</div><h2>${c.title}</h2>${c.lead ? `<p>${c.lead}</p>` : ''}<div class="rule"></div></section>` });
    blocks.push({ type: 'flow', chn: `Capítulo ${i + 1}`, title: c.title, body: c.body });
  });
  blocks.push({ type: 'raw', html: `<section class="pg end"><img src="${LOGO}" style="width:22mm;filter:drop-shadow(0 0 3mm rgba(239,68,68,.5))"><h2>${e.outroTitle || 'Esto recién empieza'}</h2><p>${e.outro || 'Vuelve a este material cada vez que lo necesites. Y recuerda: todo lo que leíste también está en tu app, con tu progreso, tus tareas y el botón 🆘 para los momentos difíciles.'}</p><p class="legal" style="color:#78716c">© Protocolo de la Reconquista. Material de uso personal. Prohibida su reproducción o distribución. Los resultados dependen de cada persona y de cada relación.</p></section>` });

  // mede e fatia os blocos "flow"
  await page.setContent(`<html><head><style>${css}</style></head><body><section class="pg in"><div class="flow" id="f"></div></section></body></html>`);
  const pages = [];
  for (const b of blocks) {
    if (b.type === 'raw') { pages.push(b.html); continue; }
    const parts = await page.evaluate(({ chn, title, body }) => {
      const f = document.getElementById('f'); const H = f.clientHeight;
      const tmp = document.createElement('div'); tmp.innerHTML = body;
      const nodes = [...tmp.childNodes].filter(n => !(n.nodeType === 3 && !n.textContent.trim()));
      const out = []; let cur = []; let first = true;
      const head = () => first ? `<div class="chn">${chn}</div><h2 class="ch">${title}</h2><div class="bar"></div>` : '';
      const fits = arr => { f.innerHTML = head() + arr.map(n => n.outerHTML || n.textContent).join(''); return f.scrollHeight <= H + 1; };
      for (let k = 0; k < nodes.length; k++) {
        const n = nodes[k];
        if (fits([...cur, n])) { cur.push(n); continue; }
        // lista longa: quebra item a item
        if ((n.tagName === 'UL' || n.tagName === 'OL') && n.children.length > 1) {
          const lis = [...n.children]; let part = n.cloneNode(false);
          for (const li of lis) {
            const t = part.cloneNode(true); t.appendChild(li.cloneNode(true));
            if (fits([...cur, t])) { part = t; continue; }
            if (part.children.length) cur.push(part);
            out.push(head() + cur.map(x => x.outerHTML || x.textContent).join('')); first = false; cur = [];
            part = n.cloneNode(false); if (n.tagName === 'OL') part.setAttribute('start', lis.indexOf(li) + 1); part.appendChild(li.cloneNode(true));
          }
          if (part.children.length) cur.push(part);
          continue;
        }
        // evita título órfão no fim da página
        let carry = [];
        if (cur.length && /^H3$/.test(cur[cur.length - 1].tagName)) carry = [cur.pop()];
        else if (cur.length > 1 && n.classList && n.classList.contains('lines')) carry = [cur.pop()];
        out.push(head() + cur.map(x => x.outerHTML || x.textContent).join('')); first = false;
        cur = [...carry, n];
      }
      if (cur.length) out.push(head() + cur.map(x => x.outerHTML || x.textContent).join(''));
      return out;
    }, b);
    parts.forEach(p => pages.push(`<section class="pg in"><div class="flow">${p}</div></section>`));
  }
  // numeração + cabeçalho
  return pages.map((h, i) => h.includes('class="pg in"')
    ? h.replace('<div class="flow">', `<div class="hdr"><span>Protocolo de la Reconquista</span><span>${e.short || ''}</span></div><div class="ftr">${i + 2}</div><div class="flow">`)
    : h);
}

(async () => {
  const want = process.argv.slice(2);
  const dir = path.join(__dirname, 'books');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort();
  const b = await chromium.launch(); const page = await b.newPage();
  for (const f of files) {
    delete require.cache[path.join(dir, f)];
    const e = require(path.join(dir, f));
    if (want.length && !want.includes(e.slug)) continue;
    const inner = await paginate(page, e);
    const html = `<html><head><meta charset="utf-8"><style>${css}</style></head><body>${cover(e)}${inner.join('')}</body></html>`;
    fs.writeFileSync(path.join(__dirname, 'out-' + e.slug + '.html'), html);
    const p2 = await b.newPage(); await p2.setContent(html, { waitUntil: 'load' }); await p2.waitForTimeout(300);
    await p2.pdf({ path: path.join(OUT, e.slug + '.pdf'), width: '148mm', height: '210mm', printBackground: true, preferCSSPageSize: true });
    await p2.close();
    console.log(e.slug, inner.length + 1, 'páginas');
  }
  await b.close();
})();
