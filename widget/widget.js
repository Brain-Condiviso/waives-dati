// WAIves: le notizie AI della pagina WAIves, nello stile "Strati" (pila di carte in alto, accenno della notizia sotto).
// Un solo codice per due edizioni: PUB = false e' la WAIves personale di Luigi, PUB = true la WAIves pubblica.
// Il design (colori, scritte, nomi delle categorie) sta in widget/tema.json nel repository Brain-Condiviso/waives-dati:
// il widget lo rilegge a ogni aggiornamento, quindi una modifica li' arriva a tutti i widget.
const PUB = false;
const REPO = "https://raw.githubusercontent.com/Brain-Condiviso/waives-dati/main/";
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const PAGE = PUB ? "https://claude.ai/artifact/XpsEs3iaopCp1wprtiBTZM" : "https://claude.ai/artifact/85TqnuNcp687eCSMv3McMG";
// Default design, used until tema.json is read (and for any value it lacks).
const BASE = {
  personale: { scritta: "Per te", fondo: "#ECECEF", accento: "#D42E1E", strato1: "#C9CAD1", strato2: "#DCDDE2" },
  pubblica: { scritta: "Pubblica", fondo: "#E3EAF6", accento: "#1F4FD0", strato1: "#B9C8E6", strato2: "#CFDAEF" },
  carta: "#FFFFFF", inchiostro: "#101114",
  categorie: {
    fare: { nome: "Devi fare qualcosa", colore: "#C42414" }, provare: { nome: "Nuove cose da provare", colore: "#1F55E0" },
    meglio: { nome: "Lavora meglio", colore: "#6440D8" }, ai: { nome: "Nuove AI", colore: "#101114" },
    proteggiti: { nome: "Proteggiti", colore: "#8A5300" }, mondo: { nome: "Il mondo dell'AI", colore: "#55575F" },
  },
};
const hex = (v, d) => (typeof v === "string" && /^#[0-9A-Fa-f]{6}$/.test(v) ? v : d);
const word = (v, d, max) => (typeof v === "string" && v.trim() && v.trim().length <= max ? v.trim() : d);
// Reads a tema.json into a clean design: only colors and short words, the rest from BASE.
const cleanTema = th => {
  th = th && typeof th === "object" ? th : {};
  const ed = (k) => { const b = BASE[k], o = th[k] && typeof th[k] === "object" ? th[k] : {};
    return { scritta: word(o.scritta, b.scritta, 10), fondo: hex(o.fondo, b.fondo), accento: hex(o.accento, b.accento), strato1: hex(o.strato1, b.strato1), strato2: hex(o.strato2, b.strato2) }; };
  const cats = {}; const tc = th.categorie && typeof th.categorie === "object" ? th.categorie : {};
  for (const k of Object.keys(BASE.categorie)) { const b = BASE.categorie[k], o = tc[k] && typeof tc[k] === "object" ? tc[k] : {}; cats[k] = { nome: word(o.nome, b.nome, 24), colore: hex(o.colore, b.colore) }; }
  return { personale: ed("personale"), pubblica: ed("pubblica"), carta: hex(th.carta, BASE.carta), inchiostro: hex(th.inchiostro, BASE.inchiostro), categorie: cats };
};
// The colors of this render (set from the design at the start of render).
let GROUND, CARD, INK, GRAY, RED, LAYER2, LAYER3, ED, CAT;
const useTema = th => {
  const T = cleanTema(th), E = PUB ? T.pubblica : T.personale;
  GROUND = { light: E.fondo, dark: E.fondo }; CARD = T.carta; INK = T.inchiostro; GRAY = T.inchiostro + "B3";
  RED = E.accento; LAYER2 = E.strato1; LAYER3 = E.strato2; ED = E.scritta;
  CAT = {}; for (const k of Object.keys(T.categorie)) CAT[k] = [T.categorie[k].nome, T.categorie[k].colore];
};
useTema(null);
const href = v => v.i ? PAGE + "#notizia-" + encodeURIComponent(v.i) : PAGE;
const DAY = 86400000, LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
const catOf = k => CAT[k] || CAT.mondo;
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const second = (s, font = 13, o = {}) => t(s, font, "regular", { color: GRAY, ...o });
const text = v => (typeof v === "string" ? v.trim() : "");
const sayDate = (iso, locale) => { const [y, m, d] = iso.split("-").map(Number); return y ? new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, d))) : ""; };
// The logo of WAIves: three waves, the top one laser red.
const wave = (c, w) => Path({ d: [["M", 0.06, 0.5], ["Q", 0.185, 0.1, 0.31, 0.5], ["Q", 0.435, 0.9, 0.56, 0.5], ["Q", 0.685, 0.1, 0.81, 0.5], ["Q", 0.9, 0.79, 0.94, 0.62]], stroke: c, lineWidth: Math.max(2, w * 0.08), lineCap: "round", width: w, height: w * 0.14 });
const logo = (w = 24) => VStack({ spacing: w * 0.04, width: w + 6, height: w * 0.5 + 6, label: "WAIves" }, wave(RED, w), wave(INK, w), wave(LAYER2, w));
// The red dot: a new news item not read yet. Tapping it marks the item as read.
const key = v => v.u + "|" + v.t;
const dot = v => Button({ action: "leggi", args: { k: key(v) }, style: "plain", hidden: !v.n, width: 32, height: 32, label: "Segna come letta: " + v.t },
  Circle({ fill: RED, width: 10, height: 10 }));

widget = {
  layout: 2,
  initialState: { at: 0, nuove: 0, voci: [], lette: [], tema: null },
  refreshMinutes: 60,
  leftOut: { small: ["leggi"], medium: ["leggi"] },
  // The iPhone puts the newest data.json under "data", then runs load().
  async load(ctx) {
    // The design: tema.json from the shared repository (the last good one stays if it cannot be read).
    const [tr, dr] = await Promise.all([fetch(REPO + "widget/tema.json").catch(() => null), PUB ? fetch(REPO + "data.json") : null]);
    if (tr && tr.ok) { try { ctx.state.tema = cleanTema(await tr.json()); } catch (e) {} }
    let d;
    if (PUB) { if (!dr.ok) throw new Error("Le notizie non si leggono: " + dr.status); d = await dr.json(); }
    else d = storage.get("data", null);
    const at = d && typeof d.at === "string" ? Date.parse(d.at) : NaN;
    ctx.state.at = isNaN(at) ? 0 : at;
    const voci = (d && Array.isArray(d.voci) ? d.voci : []).filter(v => v && text(v.t) && /^https:\/\//.test(text(v.u))).slice(0, 12);
    const lette = Array.isArray(ctx.state.lette) ? ctx.state.lette : [];
    ctx.state.voci = voci.map(v => ({ t: text(v.t), k: CAT[v.k] ? v.k : "mondo", d: text(v.d), u: text(v.u), n: v.n === true, i: text(v.i).replace(/[^a-z0-9-]/gi, ""), c: text(v.c) }));
    const keys = ctx.state.voci.map(key);
    ctx.state.lette = lette.filter(k => keys.includes(k));
    ctx.state.voci.forEach(v => { if (ctx.state.lette.includes(key(v))) v.n = false; });
    ctx.state.nuove = ctx.state.voci.filter(v => v.n).length;
  },
  actions: {
    async leggi(ctx, args) {
      const k = args && args.k; if (!k) return;
      ctx.state.lette = [...new Set([...(ctx.state.lette || []), k])].slice(-40);
      ctx.state.voci.forEach(v => { if (key(v) === k) v.n = false; });
      ctx.state.nuove = ctx.state.voci.filter(v => v.n).length;
    },
  },
  // A stack of cards on top (the news title on the front card), a glimpse of the news below.
  // The arrows of the List flip the cards, one news per page; a tap opens that news on the page.
  render(ctx) {
    useTema(ctx.state.tema);
    const f = ctx.family, H = ctx.height, s = ctx.state, list = s.voci, small = f === "small", medium = f === "medium", xl = f === "extraLarge";
    const root = { containerBackground: { linear: [GROUND, GROUND] }, tint: RED, color: INK, lineGap: 3, padding: { horizontal: 4, bottom: 6 }, ...FULL, spacing: 0, align: "leading" };
    const old = s.at > 0 && ctx.now - s.at > 17 * 3600000;
    const ed = ED;
    if (!list.length) return VStack({ ...root, padding: { horizontal: 4, bottom: 4, top: 8 } }, logo(small ? 28 : 36), Spacer(),
      t(s.at ? "Nessuna notizia" : "Prima edizione", small ? 17 : 20, "semibold", { ...LEFT, lineLimit: 2 }), t(ed, 15, "semibold", { color: RED, ...LEFT, padding: { top: 6 } }), small ? null : second("Arrivano al prossimo giro.", 15, { ...LEFT, lineLimit: 2, padding: { top: 4 } }));
    const n = s.nuove;
    const count = small ? ed : ed + (n > 0 ? (n === 1 ? " · 1 nuova" : " · " + n + " nuove") : " · notizie AI");
    const head = Header({ spacing: 8, height: 32 }, small ? null : logo(20),
      old ? HStack({ spacing: 6, ...LEFT }, t(ed, small ? 13 : 17, "semibold", { color: RED, layoutPriority: 1 }), small ? null : Text({ date: s.at, style: "relative", font: 15, color: GRAY, lineLimit: 1, minScale: 0.8, ...LEFT }))
          : t(count, small ? 13 : 17, small ? "regular" : "semibold", { minScale: 0.85, ...LEFT, color: RED, opacity: small ? 0.8 : 1 }));
    const rh = H - 70, peek = medium ? 6 : 10;
    const meta = v => HStack({ spacing: 0, ...LEFT }, t(catOf(v.k)[0], 15, "semibold", { color: catOf(v.k)[1], layoutPriority: 1 }), second(v.d ? " · " + sayDate(v.d, ctx.locale) : "", 15));
    // Small: the title alone, with its category as a thin colored bar.
    if (small) return VStack(root, List({ id: "carte", spacing: 0 }, head, list.map(v => Link(href(v),
      HStack({ spacing: 8, height: rh, ...LEFT, align: "top" }, Capsule({ fill: catOf(v.k)[1], width: 4, maxHeight: "infinity" }),
        t(v.t, 13, "semibold", { lineLimit: 5, lineGap: 0, ...LEFT, frameAlign: "topLeading", accentable: true }))))));
    const cardH = medium ? rh : xl ? 180 : 146, tz = medium ? 15 : xl ? 20 : 17, tl = medium ? 3 : 4;
    // The stack: two cards peek out under the front card, as on the page.
    const stack = v => ZStack({ align: "top", height: cardH, maxWidth: "infinity" },
      RoundedRectangle({ radius: 16, fill: LAYER3, height: cardH - 2 * peek, padding: { horizontal: 16 }, offset: { y: 2 * peek } }),
      RoundedRectangle({ radius: 16, fill: LAYER2, height: cardH - 2 * peek, padding: { horizontal: 8 }, offset: { y: peek } }),
      VStack({ align: "leading", spacing: 6, padding: { horizontal: 14, vertical: medium ? 8 : 14 }, height: cardH - 2 * peek, ...LEFT, background: CARD, cornerRadius: 16 },
        medium ? null : meta(v),
        t(v.t, tz, "bold", { lineLimit: tl, ...LEFT, accentable: true }), Spacer({ minLength: 0 })));
    if (medium) return VStack(root, List({ id: "carte", spacing: 0 }, head, list.map(v => Link(href(v), stack(v)))));
    const after = (v, k) => list.slice(list.indexOf(v) + 1, list.indexOf(v) + 1 + k);
    const item = v => VStack({ spacing: 12, height: rh, ...LEFT, frameAlign: "topLeading" },
      Link(href(v), stack(v)),
      HStack({ spacing: 4, ...LEFT, align: "top" },
        Link(href(v), second(v.c || "Apri la notizia sulla pagina WAIves.", 15, { lineLimit: xl ? 5 : 4, ...LEFT })),
        VStack({ spacing: 4, width: 32 }, PUB ? null : Link(v.i ? PAGE + "#implementa-" + encodeURIComponent(v.i) : PAGE,
          Icon("lightning", { font: 17, style: "fill", color: INK, width: 32, height: 32, background: CARD, clip: "circle", label: "Implementa nel brain" })), dot(v))),
      xl ? VStack({ spacing: 8, ...LEFT, padding: { top: 4 } }, second("Dopo", 13, { ...LEFT }),
        ...after(v, 2).map(r => HStack({ spacing: 8, ...LEFT, align: "top" }, Circle({ fill: catOf(r.k)[1], width: 8, height: 8, padding: { top: 5 } }), t(r.t, 13, "regular", { ...LEFT, lineLimit: 2, color: GRAY })))) : null,
      Spacer({ minLength: 0 }));
    return VStack(root, List({ id: "carte", spacing: 0 }, head, list.map(item)));
  },
};
