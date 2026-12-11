/* Faboo Store · catálogo de la tienda (index.html).
 * Basado en la tienda de Daily Essentials. Los productos de abajo son los de fábrica; cuando Faboo
 * tenga su propia base de datos (Supabase), los cambios del panel se aplicarán encima. */
(() => {
'use strict';

/* ---------- Fotos (crop = [x, y, ancho, alto] en fracciones de la foto original) ---------- */
const PH = {
  p3Front: { src: 'img/11.webp', crop: [0.125, 0.225, 0.76, 0.55], label: 'Frente' },
  p3Back:  { src: 'img/12.webp', crop: [0.125, 0.205, 0.78, 0.57], label: 'Atrás' },
  p3In:    { src: 'img/6.png', label: 'Interior' },
  p2Front: { src: 'img/14.webp', crop: [0.075, 0.19, 0.82, 0.575], label: 'Frente' },
  p2Back:  { src: 'img/13.webp', crop: [0.075, 0.17, 0.81, 0.6], label: 'Atrás' },
  p2In:    { src: 'img/7.png', label: 'Interior' },
  a4:      { src: 'img/5.png', label: 'Producto' },
  max:     { src: 'img/16.png', label: 'Producto' },
  combo:   { src: 'img/3.png', crop: [0, 0.4, 1, 0.6], label: 'Cubo + cable' },
  cubo:    { src: 'img/3.png', crop: [0.06, 0.38, 0.47, 0.62], label: 'Cubo 20W' },
  cable:   { src: 'img/3.png', crop: [0.53, 0.38, 0.47, 0.62], label: 'Cable' },
  gen:     { src: 'img/2.png', crop: [0, 0.27, 1, 0.73], label: 'Caja' },
  bat:     { src: 'img/9.png', crop: [0, 0.285, 1, 0.48], label: 'Producto' },
  bat2:    { src: 'img/8.jpg', label: 'En uso' },
  ear:     { src: 'img/10.webp', crop: [0, 0.275, 0.79, 0.47], label: 'Caja' },
  /* Productos fuera de la caja (para el 3D) */
  podsPro:  { src: 'img/17.png' },
  a4Obj:    { src: 'img/5.png', crop: [0.555, 0.47, 0.335, 0.36], mask: 'soft' },
  comboObj: { src: 'img/2.png', crop: [0.3, 0.58, 0.58, 0.42], boost: true, mask: true },
  cuboObj:  { src: 'img/2.png', crop: [0.335, 0.6, 0.19, 0.4], boost: true, mask: true, pad: 20 },
  cableObj: { src: 'img/2.png', crop: [0.57, 0.58, 0.31, 0.42], boost: true, mask: true, pad: 6 },
  batObj:   { src: 'img/9.png', crop: [0.02, 0.31, 0.29, 0.43], cut: 40, pad: 8 },
  earNew:   { src: 'img/19.png', label: 'Caja frente y atrás' },
  cuboNew:  { src: 'img/20.png', label: 'Cubo 20W', pad: 6 },
  cableNew: { src: 'img/21.png', label: 'Cable y caja', pad: 4 },
  comboNew: { src: 'img/22.png', label: 'Cubo + cable', pad: 4 },
  genNew:   { src: 'img/23.png', label: 'Cubo + cable', pad: 4 },
  a4New:    { src: 'img/24.png', label: 'Producto' },
  batNew:   { src: 'img/26.png', label: 'Frente y atrás', pad: 6 },
  comboBoxes: { src: 'img/3.png', crop: [0.06, 0.41, 0.93, 0.59], label: 'Las 2 cajas', boost: true, w: 96 },
  /* Recortes sin fondo para la mesa de la portada */
  dMax:   { src: 'img/16.png', crop: [0, 0, 1, 1], cut: 24, cutAll: true },
  /* fondo blanco puro (255): se corta solo ese blanco para no comerse el producto */
  dBat:   { src: 'img/26.png', crop: [0, 0, 1, 1], cut: 2 },
  dPro:   { src: 'img/pro3d.png', crop: [0, 0, 1, 1], cut: 1.5 },
  dA4:    { src: 'img/24.png', crop: [0, 0, 1, 1], cut: 1.5 },
  dCubo:  { src: 'img/cubo3d.png', crop: [0, 0, 1, 1], cut: 1.5 },
  dCable: { src: 'img/cable3d.webp' },   // ya viene sin fondo
  /* Fotos 3D nuevas para las tarjetas de la tienda */
  pro3d:   { src: 'img/pro3d.png', label: 'Producto' },
  cubo3d:  { src: 'img/cubo3d.png', label: 'Cubo 20W', pad: 8 },
  cable3d: { src: 'img/cable3d.webp', label: 'Cable', pad: 4 },
};

/* Categorías de la tienda (coinciden con los filtros de index.html) */
const CATS = [
  { id: 'airpods', nombre: 'AirPods' },
  { id: 'cargadores', nombre: 'Cargadores' },
  { id: 'accesorios', nombre: 'Accesorios' },
];

/* ---------- Catálogo de fábrica ---------- */
/* Precios y textos tomados de los anuncios de Faboo Store */
const BASE = [
  { id: 'airpods-pro-3', cat: 'airpods', catLabel: 'AirPods', name: 'AirPods Pro 3',
    sub: 'Audio inmersivo · cancelación de ruido avanzada', price: 1099, badge: 'Nuevo',
    obj: PH.pro3d, gallery: [PH.p3Front, PH.p3Back, PH.p3In],
    feats: ['Cancelación de ruido avanzada', 'Audio espacial', 'Mayor autonomía', 'Conexión automática con iPhone'] },
  { id: 'airpods-pro-2', cat: 'airpods', catLabel: 'AirPods', name: 'AirPods Pro 2',
    sub: 'Cancelación de ruido activa · sonido profesional', price: 990,
    obj: PH.podsPro, gallery: [PH.p2Front, PH.p2Back, PH.p2In],
    feats: ['Cancelación de ruido activa', 'Hasta 6 horas de reproducción', 'Audio espacial', 'Conexión automática con iPhone'] },
  { id: 'airpods-4', cat: 'airpods', catLabel: 'AirPods', name: 'AirPods 4',
    sub: 'Conexión automática · sonido envolvente', price: 1200, obj: PH.a4New, gallery: [PH.a4New, PH.a4],
    feats: ['Audio envolvente', 'Larga duración', 'Conexión automática'] },
  { id: 'airpods-max', cat: 'airpods', catLabel: 'AirPods', name: 'AirPods Max',
    sub: 'Audio de alta fidelidad · diseño icónico', price: 799, badge: 'Precio especial', obj: PH.max, gallery: [PH.max],
    feats: ['Audio de alta fidelidad', 'Cancelación activa de ruido', 'Gran autonomía', 'Conexión automática'] },
  { id: 'bateria-magsafe', cat: 'accesorios', catLabel: 'Accesorios · Original Apple', name: 'Batería MagSafe',
    sub: 'Energía extra para tu día', price: 899, obj: PH.batNew, gallery: [PH.batNew, PH.bat, PH.bat2],
    feats: ['Carga magnética (MagSafe)', 'Batería portátil', '100% original Apple'] },
  { id: 'cargador-apple', cat: 'cargadores', catLabel: 'Cargadores · Original Apple', name: 'Cargador original',
    sub: 'Cubo USB‑C 20W + cable Lightning (1 m)', price: 699, badge: 'Combo', obj: PH.comboBoxes, gallery: [PH.comboBoxes, PH.cubo, PH.cable],
    feats: ['Carga rápida 20W', '100% original', 'Cable Lightning (1 m)'] },
  { id: 'cargador-completo-lightning', cat: 'cargadores', catLabel: 'Cargadores', name: 'Cargador completo Lightning',
    sub: 'Cubo de carga 35W + cable Lightning', price: 399, obj: PH.genNew, gallery: [PH.genNew, PH.gen],
    feats: ['Carga rápida', 'Potencia de 35W', 'Cable Lightning incluido'] },
];

/* Campos que el panel puede cambiar (se guardan como texto/números, sin las fotos de fábrica). */
const CAMPOS = ['cat', 'catLabel', 'name', 'sub', 'price', 'was', 'badge', 'preorder', 'feats', 'note', 'foto', 'oculto', 'agotado'];

/* Producto sin foto: la bolsa de la marca. */
const SIN_FOTO = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#f1ede6"/><g fill="none" stroke="#b9b2a7" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"><path d="M120 150h160l-12 150a18 18 0 0 1-18 16H150a18 18 0 0 1-18-16z"/><path d="M160 170v-36a40 40 0 0 1 80 0v36"/></g></svg>');

/* ---------- Base de datos en línea ----------
   Base de datos de Faboo (Supabase, proyecto faboo-store). La clave pública solo permite LEER;
   guardar exige entrar al panel como administrador (lo valida Supabase en el servidor). */
const SB = {
  url: 'https://gwgsanjmdavkwueeumyj.supabase.co',
  key: 'sb_publishable_4e4ruevMEFrFvbX7uxHmvg_Ycb29I4M',
};
const KEY = 'faboo_catalogo_v1';   // copia local, para abrir rápido y por si no hay internet

/* Lo guardado por el panel: { rev, productos: [ {id, ...campos, editado, hist, nuevo?, eliminado?} ], orden: [ids] } */
const VACIO = () => ({ rev: 0, productos: [], orden: [], portada: {} });

/* ---------- Portada: Preventa (con contador de envío gratis) y Promoción ----------
   Se editan en el panel (Portada). precio vacío = se usa el precio normal del producto. */
const PORTADA = {
  preventa: { activo: true, producto: 'airpods-pro-3', precio: '', texto: 'Resérvalos hoy y te llegan en la entrega de la semana. Pagas al recibir.', minutos: 5 },
  promo: { activo: true, etiqueta: 'Promo de la semana', titulo: '', producto: 'airpods-max', precio: '', texto: 'Audio de alta fidelidad y cancelación de ruido a precio especial.', hasta: '' },
};
function portada(datos = leer()) {
  const p = (datos && datos.portada) || {};
  return { preventa: { ...PORTADA.preventa, ...(p.preventa || {}) }, promo: { ...PORTADA.promo, ...(p.promo || {}) } };
}
function leer() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Array.isArray(d.productos)) return d; } catch (e) { /* dañado */ }
  return VACIO();
}
/* Guarda la copia local solo si cambió (así las otras pestañas no se recargan por nada). */
function guardarCopia(d) {
  const viejo = leer();
  if (viejo.rev === d.rev && JSON.stringify(viejo) === JSON.stringify(d)) return;
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* sin espacio: no pasa nada */ }
}

/* Trae el catálogo de la base de datos. Si tarda más de `espera` ms o falla, usa la copia local. */
async function cargar({ espera = 5000, token } = {}) {
  if (!SB.url) return leer();
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), espera);
  try {
    const r = await fetch(`${SB.url}/rest/v1/catalogo?id=eq.1&select=datos,rev`, {
      headers: { apikey: SB.key, ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      signal: ctl.signal, cache: 'no-store',
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const [fila] = await r.json();
    if (!fila) throw new Error('sin datos');
    const d = { productos: [], orden: [], portada: {}, ...fila.datos, rev: fila.rev };
    guardarCopia(d);
    return d;
  } catch (e) {
    if (token) throw e;          // el panel necesita el dato real, no la copia
    return leer();
  } finally { clearTimeout(t); }
}

/* Une los productos de fábrica con los cambios del panel. Devuelve TODOS (incluidos los ocultos), en orden. */
function catalogo(datos = leer(), crudo = false) {   // crudo: sin aplicar preventa/promo (para el panel)
  const cambios = new Map(datos.productos.map(p => [p.id, p]));
  const ids = [...BASE.map(p => p.id), ...datos.productos.filter(p => p.nuevo).map(p => p.id)];
  const orden = [...(datos.orden || []).filter(id => ids.includes(id)), ...ids.filter(id => !(datos.orden || []).includes(id))];
  return orden.map(id => {
    const b = BASE.find(p => p.id === id), c = cambios.get(id) || {};
    if (c.eliminado || (!b && !c.nuevo)) return null;
    const p = { ...(b || { feats: [], gallery: [] }), id, base: !!b };
    CAMPOS.forEach(k => { if (c[k] !== undefined) p[k] = c[k]; });
    p.editado = c.editado || 0; p.hist = c.hist || [];
    p.price = Number(p.price) || 0;
    p.was = Number(p.was) > p.price ? Number(p.was) : 0;
    p.badgeCls = p.preorder ? 'badge--wood' : (b && b.badgeCls) || '';
    if (p.foto) {
      const mia = { src: p.foto, label: 'Producto', pad: 6 };
      p.obj = mia; p.gallery = [mia, ...((b && b.gallery) || []).filter(g => g.src !== p.foto)];
    } else if (!b) {
      p.obj = { src: SIN_FOTO, pad: 6 }; p.gallery = [{ src: SIN_FOTO, label: 'Producto' }];
    }
    if (!p.gallery.length) p.gallery = [p.obj];
    return p;
  }).filter(Boolean).map(p => crudo ? p : aplicarPortada(p, portada(datos)));
}

/* La preventa y la promoción de la portada cambian el precio del producto en toda la tienda
   (tarjeta, carrito y mensaje de WhatsApp), con el precio normal tachado. */
function aplicarPortada(p, pt) {
  const pre = pt.preventa, pro = pt.promo;
  const nuevo = (precio) => { const n = Math.round(+precio); if (precio !== '' && precio != null && n > 0 && n < p.price) { p.was = p.price; p.price = n; } };
  if (pre.activo && pre.producto === p.id) { nuevo(pre.precio); p.preorder = true; p.badge = 'Preventa'; p.badgeCls = 'badge--wood'; }
  else if (pro.activo && pro.producto === p.id && promoVigente(pro)) { nuevo(pro.precio); p.promo = true; p.badge = (pro.etiqueta || 'Promo').slice(0, 18); }
  return p;
}
const promoVigente = pro => !pro.hasta || new Date(pro.hasta).getTime() > Date.now();

/* Recorta las fotos de fábrica (quita precios y textos de publicaciones) en el navegador */
function prepare() {
  const items = Object.values(PH).filter(p => p.crop && !p.url);
  return Promise.all(items.map(p => new Promise(res => {
    const im = new Image();
    im.onload = () => {
      try {
        const [x, y, w, h] = p.crop;
        const sw = Math.round(im.naturalWidth * w), sh = Math.round(im.naturalHeight * h);
        const c = document.createElement('canvas'); c.width = sw; c.height = sh;
        const ctx = c.getContext('2d');
        ctx.drawImage(im, Math.round(im.naturalWidth * x), Math.round(im.naturalHeight * y), sw, sh, 0, 0, sw, sh);
        if (p.cut) cutBackground(ctx, sw, sh, p.cut, p.cutAll);
        c.toBlob(b => { if (b) p.url = URL.createObjectURL(b); res(); }, p.cut ? 'image/png' : 'image/jpeg', 0.92);
      } catch (e) { res(); }
    };
    im.onerror = res;
    im.src = p.src;
  })));
}

/* Quita un fondo liso (p. ej. negro) conectado a los bordes */
function cutBackground(ctx, W, H, tol, all) {
  const d = ctx.getImageData(0, 0, W, H), a = d.data;
  const bg = [0, 0, 0]; let n = 0;
  for (const [cx, cy] of [[2, 2], [W - 3, 2], [2, H - 3], [W - 3, H - 3]]) { const i = (cy * W + cx) * 4; bg[0] += a[i]; bg[1] += a[i + 1]; bg[2] += a[i + 2]; n++; }
  bg.forEach((v, k) => bg[k] = v / n);
  const dist = i => Math.hypot(a[i] - bg[0], a[i + 1] - bg[1], a[i + 2] - bg[2]);
  const m = new Uint8Array(W * H), st = [];
  const seed = p => { if (!m[p] && dist(p * 4) < tol) { m[p] = 1; st.push(p); } };
  for (let X = 0; X < W; X++) { seed(X); seed((H - 1) * W + X); }
  for (let Y = 0; Y < H; Y++) { seed(Y * W); seed(Y * W + W - 1); }
  while (st.length) {
    const p = st.pop(), X = p % W, Y = (p / W) | 0;
    for (const q of [X > 0 ? p - 1 : -1, X < W - 1 ? p + 1 : -1, Y > 0 ? p - W : -1, Y < H - 1 ? p + W : -1]) seed(q < 0 ? p : q);
  }
  // all: también quita huecos cerrados del mismo color (p. ej. el interior de la diadema)
  if (all) for (let p = 0; p < W * H; p++) if (!m[p] && dist(p * 4) < tol) m[p] = 1;
  for (let p = 0; p < W * H; p++) {
    if (m[p]) { a[p * 4 + 3] = 0; continue; }
    let k = 0; for (const q of [p - 1, p + 1, p - W, p + W]) if (q >= 0 && q < W * H && m[q]) k++;
    if (k) a[p * 4 + 3] = Math.min(255, 90 + dist(p * 4) * 2);
  }
  ctx.putImageData(d, 0, 0);
}

window.DE = { KEY, SB, PH, CATS, BASE, CAMPOS, SIN_FOTO, VACIO, PORTADA, leer, guardarCopia, cargar, catalogo, portada, promoVigente, prepare };
})();
