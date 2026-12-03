/* ==========================================================================
   ESQUINER · comportamento dos relatórios da Esquina
   - monta a marca (logo e supergráfico IA) com a geometria oficial
   - animações de entrada da marca: "abre" (a barra abre) e "acende" (neon)
   - revelação ao rolar, contadores, destaque, rastro, ranking
   - barra de navegação, menu, carrossel, exportar PDF
   - tema de gráficos (Chart.js 4): barras tombadas 14°, uma cor, destaque cheio
   Uso: <script>document.documentElement.classList.add('js')</script> no <head>
        <script src="esquiner/esquiner.js" defer></script> no fim do <body>
   ========================================================================== */
(() => {
'use strict';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const COR = { carvao: '#17161a', papel: '#eceae3', claro: '#f7f5ef', cinza: '#5d5a53', linha: '#d6d2c6', laranja: '#ff6a3d', rosa: '#ff3d8b', roxo: '#8b5cff', azul: '#2f8fff' };
const DEG = [['0', '#ff6a3d'], ['.33', '#ff3d8b'], ['.67', '#8b5cff'], ['1', '#2f8fff']];
const P = {"bar":"M1996.7 0L2140.7 0L2322.8 -730L2178.8 -730Z","A":"M2823.4 0L3005.4 -730L3149.4 -730L3331.5 0L3187.5 0L3077.4 -441.2L2967.4 0Z","letters":["M263 10Q190 10 135.5 -23.5Q81 -57 51 -117Q21 -177 21 -256Q21 -336 51 -395.5Q81 -455 135.5 -487.5Q190 -520 263 -520Q333 -520 383 -489.5Q433 -459 460 -402.5Q487 -346 487 -267Q487 -252 486 -239.5Q485 -227 483 -216H166Q171 -162 189 -133Q214 -94 265 -94Q296 -94 316 -109Q336 -124 345 -156H476Q457 -81 404 -35.5Q351 10 263 10ZM168 -310H351Q347 -359 328 -385Q304 -416 262 -416Q215 -416 190 -377Q174 -352 168 -310Z","M717 10Q622.5 10 567.2 -34.5Q512 -79 507 -159H629.5Q633.5 -125 656.5 -107.5Q679.5 -90 718.5 -90Q751.5 -90 768 -101.8Q784.5 -113.5 784.5 -135.5Q784.5 -154 773.5 -165.8Q762.5 -177.5 730 -190.5L659.5 -216.5Q593 -238.5 560.5 -275.8Q528 -313 528 -369Q528 -438 577 -479Q626 -520 710 -520Q796.5 -520 847 -479.5Q897.5 -439 902.5 -367H780Q777 -394.5 759.5 -407.2Q742 -420 711.5 -420Q683.5 -420 668.2 -409.5Q653 -399 653 -379.5Q653 -362.5 666 -350.5Q679 -338.5 710.5 -327L790 -298Q847.5 -279 878.5 -237.8Q909.5 -196.5 909.5 -142.5Q909.5 -71.5 859 -30.8Q808.5 10 717 10Z","M1276 205V-66Q1262 -39 1236 -21Q1193 10 1134 10Q1075 10 1032 -22Q989 -54 966 -112Q943 -170 943 -251Q943 -333 967.5 -393.5Q992 -454 1037 -487Q1082 -520 1143 -520Q1201 -520 1241 -489Q1267 -468 1280 -436V-510H1420V205ZM1186 -105Q1230 -105 1254.5 -143Q1279 -181 1279 -256Q1279 -331 1254.5 -368Q1230 -405 1185 -405Q1141 -405 1116.5 -367Q1092 -329 1092 -254Q1092 -179 1116.5 -142Q1141 -105 1186 -105Z","M1655 10Q1611 10 1579.5 -9Q1548 -28 1531 -61.5Q1514 -95 1514 -139V-510H1658V-171Q1658 -138 1674 -121.5Q1690 -105 1718 -105Q1744 -105 1763 -118Q1782 -131 1793 -153.5Q1804 -176 1804 -204V-510H1948V0H1808V-82Q1787 -45 1755 -21Q1714 10 1655 10Z","M2316.6 0V-510H2456.6V-428Q2477.6 -466 2509.6 -489Q2552.6 -520 2613.6 -520Q2682.6 -520 2720.6 -479.5Q2758.6 -439 2758.6 -368V0H2614.6V-338Q2614.6 -372 2598.1 -388.5Q2581.6 -405 2550.6 -405Q2523.6 -405 2503.1 -392Q2482.6 -379 2471.6 -357Q2460.6 -335 2460.6 -306V0Z"]}; // { letters:[e,s,q,u,n], bar, A }
const IA = 'M0 0L144 0L326 -730L182 -730ZM266.4 0L448.4 -730L592.4 -730L774.4 0L630.4 0L520.4 -441.2L410.4 0Z';
const IA_B = 'M0 0L144 0L326 -730L182 -730Z', IA_A = 'M266.4 0L448.4 -730L592.4 -730L774.4 0L630.4 0L520.4 -441.2L410.4 0Z';
let uid = 0;
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- marca ---------- */
function grad(id, x1, y1, x2, y2) {
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${DEG.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
}
function logoSVG(v, cor, anim) {
  const n = ++uid, g = `eg${n}`, f = `ef${n}`, cb = `ecb${n}`, ca = `eca${n}`;
  const escuroTxt = v === 'degrade' || v === 'neon';
  const fl = cor || (escuroTxt ? COR.papel : (v === 'degrade-claro' ? COR.carvao : 'currentColor'));
  const temGrad = v === 'degrade' || v === 'degrade-claro' || v === 'neon';
  const brilho = v === 'neon';
  const ordem = [3, 2, 1, 0];
  let s = `<svg xmlns="${NS}" viewBox="21 -730 3310.5 935" role="img" aria-label="esquina"><defs>${grad(g, 1996.7, 0, 3331.5, -365)}<filter id="${f}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="79.2"/></filter><clipPath id="${cb}"><path d="${P.bar}"/></clipPath><clipPath id="${ca}"><path d="${P.A}"/></clipPath></defs>`;
  P.letters.forEach((d, i) => { s += i < 4 ? `<path class="l" style="--i:${ordem[i]}" fill="${fl}" d="${d}"/>` : `<path class="l dn" style="--i:0" fill="${fl}" d="${d}"/>`; });
  if (brilho) s += `<g class="gl" filter="url(#${f})"><path fill="url(#${g})" d="${P.bar}"/><path fill="url(#${g})" d="${P.A}"/></g>`;
  const pinta = temGrad ? `url(#${g})` : fl;
  if (anim === 'acende') {
    s += `<g class="o"><path d="${P.bar}" fill="none" stroke="${pinta}" stroke-width="57.6" clip-path="url(#${cb})" pathLength="1"/></g><g class="o"><path d="${P.A}" fill="none" stroke="${pinta}" stroke-width="57.6" clip-path="url(#${ca})" pathLength="1"/></g>`;
    if (v !== 'contorno') s += `<path class="f" fill="${pinta}" d="${P.bar} ${P.A}"/>`;
  } else if (v === 'contorno') {
    s += `<g class="b"><path d="${P.bar}" fill="none" stroke="${pinta}" stroke-width="57.6" clip-path="url(#${cb})"/></g><g class="a"><path d="${P.A}" fill="none" stroke="${pinta}" stroke-width="57.6" clip-path="url(#${ca})"/></g>`;
  } else {
    s += `<g class="b"><path fill="${pinta}" d="${P.bar}"/></g><g class="a"><path fill="${pinta}" d="${P.A}"/></g>`;
  }
  return s + '</svg>';
}
function montaLogo(el) {
  let v = el.dataset.v || 'contorno';
  el.innerHTML = logoSVG(v, el.dataset.cor, el.dataset.anim);
  // regra da marca: IA em contorno só de 120 px de largura para cima; abaixo disso, cheio
  if (v === 'contorno' && el.dataset.anim !== 'acende') {
    const w = el.getBoundingClientRect().width;
    if (w && w < 120) el.innerHTML = logoSVG('cheia', el.dataset.cor, el.dataset.anim);
  }
}
function supSVG(v) {
  const n = ++uid, g = `sg${n}`, cb = `scb${n}`, ca = `sca${n}`;
  const neon = v === 'neon';
  const pinta = neon ? `url(#${g})` : (v === 'contorno-claro' ? COR.papel : (v === 'grad' ? `url(#${g})` : COR.carvao));
  const w = neon ? 34.6 : 28.8;
  return `<svg xmlns="${NS}" viewBox="0 -730 774.4 730" aria-hidden="true"><defs>${grad(g, 0, 0, 774.4, -730)}<clipPath id="${cb}"><path d="${IA_B}"/></clipPath><clipPath id="${ca}"><path d="${IA_A}"/></clipPath></defs><g class="o"><path d="${IA_B}" fill="none" stroke="${pinta}" stroke-width="${w}" clip-path="url(#${cb})" pathLength="1"/></g><g class="o"><path d="${IA_A}" fill="none" stroke="${pinta}" stroke-width="${w}" clip-path="url(#${ca})" pathLength="1"/></g></svg>`;
}

/* ---------- formatação pt-BR ---------- */
const nf = (d = 0) => new Intl.NumberFormat('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
function fmt(n, tipo = 'int', dec) {
  if (n == null || isNaN(n)) return '–';
  switch (tipo) {
    case 'compact': {
      const a = Math.abs(n);
      if (a >= 1e9) return nf(dec ?? 1).format(n / 1e9) + ' bi';
      if (a >= 1e6) return nf(dec ?? 1).format(n / 1e6) + ' mi';
      if (a >= 1e3) return nf(dec ?? (a >= 1e5 ? 0 : 1)).format(n / 1e3) + ' mil';
      return nf(0).format(n);
    }
    case 'k': { // curto para eixo
      const a = Math.abs(n);
      if (a >= 1e6) return nf(a >= 1e7 ? 0 : 1).format(n / 1e6) + 'M';
      if (a >= 1e3) return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: a >= 1e4 ? 0 : 1 }).format(n / 1e3) + 'K';
      return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 }).format(n);
    }
    case 'brl': return 'R$ ' + nf(dec ?? 2).format(n);
    case 'pct': return nf(dec ?? 1).format(n) + '%';
    case 'dec': return nf(dec ?? 1).format(n);
    default: return nf(dec ?? 0).format(n);
  }
}

/* ---------- contador ---------- */
function conta(el) {
  const alvo = parseFloat(el.dataset.count), tipo = el.dataset.fmt || 'int', dec = el.dataset.dec != null ? +el.dataset.dec : undefined;
  const pre = el.dataset.pre || '', suf = el.dataset.suf || '';
  const pinta = v => {
    let t = fmt(v, tipo, dec);
    const m = t.match(/^(.*?)( (?:mi|mil|bi))$/);
    el.innerHTML = pre + (m ? `${m[1]}<small>${m[2].trim()}</small>` : t) + suf;
  };
  if (reduz) return pinta(alvo);
  const t0 = performance.now(), dur = +(el.dataset.dur || 1800);
  const passo = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4); pinta(alvo * e); if (k < 1) requestAnimationFrame(passo); else pinta(alvo); };
  requestAnimationFrame(passo);
}

/* ---------- observadores ---------- */
const toca = e => { e.classList.remove('play'); void e.getBoundingClientRect(); e.classList.add('play'); };
function quandoVisivel(els, fn, opts = { threshold: .18, rootMargin: '0px 0px -6% 0px' }) {
  if (!('IntersectionObserver' in window)) { els.forEach(fn); return; }
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { fn(x.target); io.unobserve(x.target); } }), opts);
  els.forEach(e => io.observe(e));
}

function iniciar() {
  document.documentElement.classList.add('js');
  // marca
  $$('.esq-logo[data-v]').forEach(montaLogo);
  $$('.esq-sup[data-v]').forEach(el => { el.innerHTML = supSVG(el.dataset.v); if (!el.dataset.anim) el.dataset.anim = 'acende'; });
  quandoVisivel($$('[data-anim]'), e => setTimeout(() => toca(e), +(e.dataset.atraso || 0)), { threshold: .4 });
  $$('[data-anim][data-repete]').forEach(e => e.addEventListener('click', () => toca(e)));

  // revelação: filhos em cascata
  $$('[data-rev-filhos]').forEach(p => [...p.children].forEach((c, i) => { if (!c.hasAttribute('data-rev')) c.setAttribute('data-rev', p.dataset.revFilhos || ''); c.style.setProperty('--d', (i * 0.07).toFixed(2) + 's'); }));
  // o IntersectionObserver do Chrome respeita clip-path: um título recortado ("sobe") nunca seria
  // visto. Por isso o gatilho de "sobe" (e de um .px dentro dele) é o elemento pai.
  const gatilho = e => { const s = e.closest('[data-rev=sobe]'); return s ? s.parentElement : e; };
  const porGatilho = (els, fn, opts) => {
    const m = new Map(); els.forEach(e => { const g = gatilho(e); m.has(g) ? m.get(g).push(e) : m.set(g, [e]); });
    quandoVisivel([...m.keys()], g => m.get(g).forEach(fn), opts);
  };
  porGatilho($$('[data-rev]'), e => e.classList.add('on'), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  porGatilho($$('.px'), e => setTimeout(() => e.classList.add('on'), e.closest('[data-rev=sobe]') ? 450 : 0), { threshold: .5 });
  $$('[data-p]').forEach(e => e.style.setProperty('--p', e.dataset.p));
  quandoVisivel($$('.esq-rastro, .esq-rank'), e => e.classList.add('on'), { threshold: .35 });
  quandoVisivel($$('[data-count]'), conta, { threshold: .5 });

  // barra
  const barra = $('.esq-barra'), capa = $('.esq-capa');
  if (barra) {
    if (capa && 'IntersectionObserver' in window) {
      new IntersectionObserver(([x]) => barra.classList.toggle('solida', !x.isIntersecting), { rootMargin: `-${barra.offsetHeight}px 0px 0px 0px` }).observe(capa);
    } else barra.classList.add('solida');
    const links = $$('nav a[href^="#"]', barra);
    // cada seção com id acende o link do menu do capítulo em que está (o último alvo de menu antes dela)
    const ids = new Set(links.map(a => a.getAttribute('href').slice(1)));
    let atual = null; const dono = new Map();
    // alvos do menu podem ser qualquer elemento (ex.: <div id="diagnostico">); a ordem é a do documento
    const alvos = new Set([...$$('section[id], footer[id]'), ...[...ids].map(i => document.getElementById(i)).filter(Boolean)]);
    [...alvos].sort((a, b) => a.compareDocumentPosition(b) & 4 ? -1 : 1)
      .forEach(s => { if (ids.has(s.id)) atual = s.id; dono.set(s, atual); });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(x => {
        if (!x.isIntersecting) return; const id = dono.get(x.target);
        links.forEach(a => a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      }), { rootMargin: '-40% 0px -55% 0px' });
      dono.forEach((_, s) => io.observe(s));
    }
    const menu = $('.esq-menu', barra);
    menu && menu.addEventListener('click', () => barra.classList.toggle('aberta'));
    links.forEach(a => a.addEventListener('click', () => barra.classList.remove('aberta')));
  }
  $$('[data-print]').forEach(b => b.addEventListener('click', () => { $$('[data-rev],.px,.esq-rastro,.esq-rank').forEach(e => e.classList.add('on')); window.print(); }));
  addEventListener('beforeprint', () => $$('[data-rev],.px,.esq-rastro,.esq-rank').forEach(e => e.classList.add('on')));

  // carrossel
  $$('.esq-car').forEach(c => {
    const tr = $('.trilho', c), n = tr.children.length; let i = 0;
    const cont = $('.ctl span', c);
    const vai = k => { i = (k + n) % n; tr.style.transform = `translateX(${-i * 100}%)`; if (cont) cont.textContent = `${i + 1} / ${n}`; };
    $$('.ctl button', c).forEach((b, k) => b.addEventListener('click', () => vai(i + (k ? 1 : -1))));
    let x0 = null; c.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
    c.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) vai(i + (dx < 0 ? 1 : -1)); x0 = null; });
    vai(0);
  });
}

/* ==========================================================================
   GRÁFICOS · tema Esquina para Chart.js 4
   ESQ.barras('id', {labels, data, destaque:'max'|n|[n], horizontal, fmt, cor:'carvao'|'grad', series:[{label,data}], escuro})
   ESQ.linha('id',  {labels, series:[{label,data}], fmt, escuro})
   ESQ.rosca('id',  {labels, data, centro:{v,r}, fmt, escuro})
   Os gráficos nascem quando entram na tela (a animação acontece à vista).
   ========================================================================== */
const TAN = Math.tan(14 * Math.PI / 180);
const PALETA = ['#17161a', '#ff3d8b', '#8b5cff', '#2f8fff', '#ff6a3d', '#a8a49a'];
const PALETA_ESC = ['#eceae3', '#ff3d8b', '#8b5cff', '#2f8fff', '#ff6a3d', '#77736b'];
let temaPronto = false;
function tema() {
  if (temaPronto || !window.Chart) return !!window.Chart;
  const C = window.Chart;
  C.defaults.font.family = '"Instrument", system-ui, sans-serif';
  C.defaults.font.size = 12.5;
  C.defaults.color = COR.cinza;
  C.defaults.borderColor = 'rgba(23,22,26,.08)';
  C.defaults.animation.duration = 1400;
  C.defaults.animation.easing = 'easeOutQuart';
  C.defaults.plugins.legend.display = false;
  Object.assign(C.defaults.plugins.tooltip, {
    backgroundColor: COR.carvao, titleColor: COR.papel, bodyColor: 'rgba(236,234,227,.85)', padding: 12, cornerRadius: 10,
    displayColors: false, titleFont: { weight: '600', size: 13 }, bodyFont: { size: 12.5 }, caretSize: 5
  });
  C.defaults.scale.grid.color = 'rgba(23,22,26,.07)';
  C.defaults.scale.border = { display: false };
  // barra tombada 14°: o retângulo do Chart.js vira o paralelogramo da marca
  class BarraEsq extends C.BarElement {
    draw(ctx) {
      const { x, y, base, width, height, horizontal } = this.getProps(['x', 'y', 'base', 'width', 'height', 'horizontal']);
      const o = this.options, bw = o.borderWidth && typeof o.borderWidth === 'object' ? 1.2 : (o.borderWidth ?? 0);
      ctx.save(); ctx.beginPath();
      if (!horizontal) {
        const l = x - width / 2, r = x + width / 2, top = Math.min(y, base), bot = Math.max(y, base), s = (bot - top) * TAN;
        ctx.moveTo(l, bot); ctx.lineTo(r, bot); ctx.lineTo(r + s, top); ctx.lineTo(l + s, top);
      } else {
        const t = y - height / 2, b = y + height / 2, l = Math.min(x, base), r = Math.max(x, base), s = height * TAN;
        ctx.moveTo(l, b); ctx.lineTo(r, b); ctx.lineTo(r + s, t); ctx.lineTo(l + s, t);
      }
      ctx.closePath();
      if (o.backgroundColor && o.backgroundColor !== 'transparent') { ctx.fillStyle = o.backgroundColor; ctx.fill(); }
      if (bw) { ctx.lineWidth = bw; ctx.strokeStyle = o.borderColor; ctx.lineJoin = 'miter'; ctx.stroke(); }
      ctx.restore();
    }
  }
  BarraEsq.id = 'barraEsq';
  BarraEsq.defaults = { ...C.BarElement.defaults };
  class BarrasEsq extends C.BarController {}
  BarrasEsq.id = 'barrasEsq';
  BarrasEsq.defaults = { ...C.BarController.defaults, dataElementType: 'barraEsq' };
  BarrasEsq.overrides = C.BarController.overrides;
  C.register(BarraEsq, BarrasEsq);
  // rótulos de valor nas barras
  C.register({
    id: 'esqRotulos',
    afterDatasetsDraw(ch, _a, op) {
      if (!op || op.mostrar === false || !op.fmt) return;
      const { ctx } = ch, hz = ch.options.indexAxis === 'y';
      ch.data.datasets.forEach((ds, di) => {
        const meta = ch.getDatasetMeta(di); if (meta.hidden) return;
        meta.data.forEach((el, i) => {
          const v = ds.data[i]; if (v == null) return;
          const p = el.getProps(['x', 'y', 'base', 'height', 'width'], true);
          ctx.save(); ctx.font = `600 12px "Instrument", system-ui, sans-serif`; ctx.fillStyle = op.cor || COR.carvao;
          if (hz) { ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(fmt(v, op.fmt, op.dec), p.x + p.height * TAN + 10, p.y); }
          else { ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(fmt(v, op.fmt, op.dec), p.x + Math.abs(p.base - p.y) * TAN, p.y - 7); }
          ctx.restore();
        });
      });
    }
  });
  // texto no centro da rosca
  C.register({
    id: 'esqCentro',
    afterDraw(ch, _a, op) {
      if (!op || !op.v) return;
      const { ctx, chartArea: a } = ch, cx = (a.left + a.right) / 2, cy = (a.top + a.bottom) / 2, r = Math.min(a.right - a.left, a.bottom - a.top) / 2;
      ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = op.cor || COR.carvao;
      ctx.font = `700 ${Math.round(r * .34)}px "Instrument", system-ui, sans-serif`;
      try { ctx.fontStretch = 'semi-condensed'; ctx.letterSpacing = '-1px'; } catch (e) {}
      ctx.fillText(op.v, cx, cy - (op.r ? r * .08 : 0));
      if (op.r) { ctx.font = `500 ${Math.max(11, Math.round(r * .09))}px ui-monospace, Menlo, monospace`; ctx.letterSpacing = '0px'; ctx.fillStyle = op.corR || COR.cinza; ctx.fillText(op.r, cx, cy + r * .2); }
      ctx.restore();
    }
  });
  temaPronto = true;
  return true;
}
function quandoPronto(id, cria) {
  const cv = typeof id === 'string' ? document.getElementById(id) : id;
  if (!cv) return;
  const vai = () => { if (!tema()) return console.warn('esquiner: Chart.js não carregou'); cria(cv); };
  if (reduz || !('IntersectionObserver' in window)) return vai();
  quandoVisivel([cv], vai, { threshold: .3 });
}
function eixos(o, hz) {
  const cl = o.escuro ? 'rgba(236,234,227,.62)' : COR.cinza, gr = o.escuro ? 'rgba(236,234,227,.08)' : 'rgba(23,22,26,.07)';
  const val = { beginAtZero: true, grid: { color: gr, drawTicks: false }, ticks: { color: cl, padding: 10, callback: v => {
    const t = o.fmtEixo || (o.fmt === 'brl' ? 'brl' : o.fmt === 'pct' ? 'pct' : 'k');
    const casas = Math.abs(v) < 1 && v !== 0 ? 2 : (v % 1 ? 1 : 0); // 0,05% · 2,5% · 40%
    return fmt(v, t, t === 'brl' ? 0 : t === 'pct' ? casas : undefined);
  } } };
  const cat = { grid: { display: false }, ticks: { color: o.escuro ? COR.papel : COR.carvao, padding: 8, font: { weight: '500' } } };
  return hz ? { x: val, y: cat } : { x: cat, y: val };
}
function idxDestaque(d, data) {
  if (d == null) return [];
  if (d === 'max') return [data.indexOf(Math.max(...data))];
  return [].concat(d);
}
const ESQ = window.ESQ = {
  fmt, COR, tema,
  barras(id, o) {
    quandoPronto(id, cv => {
      const hz = !!o.horizontal, esc = !!o.escuro, tinta = esc ? COR.papel : COR.carvao;
      let datasets;
      if (o.series) {
        const pal = esc ? PALETA_ESC : PALETA;
        datasets = o.series.map((s, k) => ({ label: s.label, data: s.data, backgroundColor: k === 1 ? 'transparent' : pal[k === 0 ? 0 : k], borderColor: k === 1 ? tinta : pal[k === 0 ? 0 : k], borderWidth: k === 1 ? 1.3 : 0, barPercentage: .62, categoryPercentage: .7 }));
      } else {
        const on = idxDestaque(o.destaque ?? 'max', o.data);
        const cheio = ctx => {
          if (o.cor !== 'grad') return tinta;
          const { chart } = ctx, a = chart.chartArea; if (!a) return tinta;
          const g = hz ? chart.ctx.createLinearGradient(a.left, 0, a.right, 0) : chart.ctx.createLinearGradient(0, a.bottom, 0, a.top);
          g.addColorStop(0, COR.laranja); g.addColorStop(1, COR.rosa); return g;
        };
        datasets = [{
          data: o.data,
          backgroundColor: ctx => on.includes(ctx.dataIndex) ? cheio(ctx) : 'transparent',
          borderColor: ctx => on.includes(ctx.dataIndex) && o.cor === 'grad' ? 'transparent' : tinta,
          hoverBackgroundColor: ctx => on.includes(ctx.dataIndex) ? cheio(ctx) : (esc ? 'rgba(236,234,227,.14)' : 'rgba(23,22,26,.08)'),
          borderWidth: 1.3, barPercentage: o.largura || .5, categoryPercentage: .8
        }];
      }
      // a barra tomba 14° para a direita: não recortar na área do gráfico e reservar espaço à direita
      datasets.forEach(d => { d.clip = false; });
      const folga = hz ? 70 : Math.round((cv.parentElement.clientHeight || 300) * TAN * .8);
      new Chart(cv, {
        type: 'barrasEsq',
        data: { labels: o.labels, datasets },
        options: {
          indexAxis: hz ? 'y' : 'x', maintainAspectRatio: false, responsive: true,
          layout: { padding: { top: hz ? 0 : 26, right: folga } },
          scales: eixos(o, hz),
          plugins: {
            legend: { display: false },
            esqRotulos: { fmt: o.rotulos === false ? null : (o.fmtRotulo || (o.fmt === 'pct' ? 'pct' : 'compact')), dec: o.decRotulo ?? (o.fmt === 'pct' && Math.max(...(o.data || [1])) < 1 ? 2 : undefined), cor: esc ? COR.papel : COR.carvao },
            tooltip: { callbacks: { label: c => ' ' + (c.dataset.label ? c.dataset.label + ': ' : '') + fmt(c.raw, o.fmt || 'int', o.dec) + (o.extra ? ' · ' + o.extra(c.dataIndex) : '') } }
          }
        }
      });
    });
  },
  linha(id, o) {
    quandoPronto(id, cv => {
      const esc = !!o.escuro;
      const gradLinha = ctx => { const { chart } = ctx, a = chart.chartArea; if (!a) return COR.rosa; const g = chart.ctx.createLinearGradient(a.left, 0, a.right, 0); DEG.forEach(([p, c]) => g.addColorStop(+p, c)); return g; };
      const gradArea = ctx => { const { chart } = ctx, a = chart.chartArea; if (!a) return 'transparent'; const g = chart.ctx.createLinearGradient(0, a.top, 0, a.bottom); g.addColorStop(0, 'rgba(139,92,255,.16)'); g.addColorStop(1, 'rgba(139,92,255,0)'); return g; };
      const tinta = esc ? COR.papel : COR.carvao;
      const datasets = o.series.map((s, k) => ({
        label: s.label, data: s.data, tension: .35, borderWidth: k === 0 ? 2.6 : 1.6,
        borderColor: k === 0 ? gradLinha : k === 1 ? tinta : (esc ? 'rgba(236,234,227,.45)' : 'rgba(23,22,26,.4)'),
        borderDash: k >= 2 ? [5, 5] : undefined,
        backgroundColor: k === 0 ? gradArea : 'transparent', fill: k === 0 && o.area !== false,
        pointRadius: 0, pointHoverRadius: 5, pointHoverBorderWidth: 2, pointHoverBackgroundColor: esc ? COR.carvao : COR.claro, pointHoverBorderColor: tinta
      }));
      new Chart(cv, {
        type: 'line', data: { labels: o.labels, datasets },
        options: {
          maintainAspectRatio: false, responsive: true, interaction: { mode: 'index', intersect: false },
          scales: (() => { const e = eixos(o, false); e.y.beginAtZero = o.zero !== false; return e; })(),
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => ' ' + (c.dataset.label ? c.dataset.label + ': ' : '') + fmt(c.raw, o.fmt || 'int', o.dec) } } }
        }
      });
    });
  },
  rosca(id, o) {
    quandoPronto(id, cv => {
      const esc = !!o.escuro, pal = o.cores || (esc ? PALETA_ESC : PALETA);
      const total = o.data.reduce((a, b) => a + b, 0);
      new Chart(cv, {
        type: 'doughnut',
        data: { labels: o.labels, datasets: [{ data: o.data, backgroundColor: pal, borderWidth: 0, spacing: 3, hoverOffset: 6 }] },
        options: {
          maintainAspectRatio: false, responsive: true, cutout: o.corte || '80%', rotation: -90 + 14,
          animation: { animateRotate: true, duration: 1600 },
          plugins: {
            legend: { display: false },
            esqCentro: o.centro ? { ...o.centro, cor: esc ? COR.papel : COR.carvao, corR: esc ? 'rgba(236,234,227,.6)' : COR.cinza } : null,
            tooltip: { callbacks: { label: c => ` ${fmt(c.raw, o.fmt || 'int', o.dec)} · ${fmt(c.raw / total * 100, 'pct', 1)}` } }
          }
        }
      });
      // legenda HTML com o marcador da barra, se houver um container .esq-legenda[data-de=id]
      const lg = document.querySelector(`.esq-legenda[data-de="${cv.id}"]`);
      if (lg && !lg.children.length) lg.innerHTML = o.labels.map((l, i) => `<span style="--c:${pal[i % pal.length]}"><i></i>${l} <b class="esq-num">${fmt(o.data[i] / total * 100, 'pct', 1)}</b></span>`).join('');
    });
  }
};

document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', iniciar) : iniciar();
})();
