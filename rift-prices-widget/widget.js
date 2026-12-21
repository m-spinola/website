// Riftbound card prices from Cardmarket's public daily price guide (game 22). Trend price in EUR, change against the 7-day average.
const GUIDE = "https://downloads.s3.cardmarket.com/productCatalog/priceGuide/price_guide_22.json";
const CARDS = "https://downloads.s3.cardmarket.com/productCatalog/productList/products_singles_22.json";
const SETS = { 6286: "Origins", 6399: "Spiritforged", 6491: "Unleashed", 6587: "Vendetta", 6659: "Radiance" };
const KEEP = 30;

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    quiet: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o, hidden: undefined })),
    round: (icon, label, action, args, o) => Button({ action, args, hidden: o?.hidden }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o, hidden: undefined })),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const P = (light, dark) => ({ light, dark }), LEFT = { maxWidth: "infinity", frameAlign: "leading" };
const S = system({ ground: P("#FAF9F5", "#262624"), well: P("#F0EEE6", "#30302E"), ink: P("#141413", "#FAF9F5"), gray: P("#141413B3", "#FAF9F5B3"), accent: P("#B5532F", "#D97757"), muted: P("#1414139E", "#FAF9F58C") });
const UP = P("#2F7D4F", "#6CC08B"), DOWN = P("#B3412E", "#E88672");
const { t, second, root, chip, quiet, round } = S;

const FMT = new Map();
const num = (locale, o) => { const k = locale + JSON.stringify(o); if (!FMT.has(k)) FMT.set(k, new Intl.NumberFormat(locale, o)); return FMT.get(k); };
const eur = (v, locale) => num(locale, { style: "currency", currency: "EUR", minimumFractionDigits: v >= 100 ? 0 : 2, maximumFractionDigits: v >= 100 ? 0 : 2 }).format(v);
const short = (v, locale) => num(locale, { style: "currency", currency: "EUR", notation: "compact", maximumFractionDigits: v >= 100 ? 1 : 2 }).format(v);
const pctText = (p, long) => (p == null ? "\u2013" : Math.abs(p) < 0.05 ? "0%" + (long ? " vs 7-day avg" : "") : (p > 0 ? "+" : "\u2212") + (Math.abs(p) >= 10 ? Math.round(Math.abs(p)) : Math.abs(p).toFixed(1)) + "%" + (long ? " vs 7-day avg" : ""));
const kind = x => [x.foil ? "Foil" : "", x.set].filter(Boolean).join(" \u00B7 ") || "Single";
const link = x => "https://www.cardmarket.com/en/Riftbound/Products/Search?searchString=" + encodeURIComponent(x.name);
const change = (x, font = 13, long = false, o = {}) => t(pctText(x.pct, long), font, x.pct > 0 ? "semibold" : "regular", { color: x.pct > 0.05 ? UP : x.pct < -0.05 ? DOWN : S.gray, fixedSize: true, monospacedDigit: true, ...o });
const rank = (i, size = 28) => chip(String(i + 1), 13, { width: size, height: size, cornerRadius: 8, padding: 0, label: "Rank " + (i + 1) });

// One row: rank chip, the whole name on line 1; price, kind and 7-day change on line 2.
const row = (x, i, h, ctx) => Link(link(x), HStack({ spacing: 10, height: h, maxWidth: "infinity" }, rank(i),
  VStack({ align: "leading", spacing: 4, ...LEFT }, t(x.name, 13, "semibold", LEFT),
    HStack({ spacing: 8, maxWidth: "infinity" }, t(eur(x.now, ctx.locale), 13, "semibold", { monospacedDigit: true, fixedSize: true }), second(kind(x), 13, LEFT), change(x, 13)))));

const views = ctx => {
  const rise = ctx.state.view === "rise", items = (rise ? ctx.state.rise : ctx.state.top) || [];
  return { rise, items, title: rise ? "7-day risers" : "Top singles", heroLabel: rise ? "Top riser" : "Top card", other: rise ? "Most valuable" : "Biggest 7-day risers", others: ((rise ? ctx.state.top : ctx.state.rise) || []).slice(0, 3) };
};
const toggle = v => quiet(v.rise ? "Top" : "Risers", "toggle", null, { font: 13, width: 80 });
const again = () => round("arrow-clockwise", "Refresh prices", "refresh", null, { frameAlign: "trailing" });
// Opens the Rift card scanner page in Claude (photo or name search).
const SCANNER = "https://claude.ai/artifact/6zYYgPZ2KB7aHjndxR8UDP";
const scan = () => Link(SCANNER, Icon("camera", { label: "Open card scanner", font: 17, style: "bold", color: S.accent, width: 32, height: 32, frameAlign: "trailing" }));

// The hero: the first card's name, its price large, then kind and change. The view switch sits at its top right.
const hero = (x, v, ctx, refresh) => ZStack({ align: "topTrailing", maxWidth: "infinity", height: 81 },
  VStack({ align: "leading", spacing: 2, height: 81, ...LEFT },
    second(v.heroLabel + (x.foil ? " \u00B7 Foil" : ""), 15, { padding: { trailing: refresh ? 168 : 128 }, ...LEFT }),
    t(eur(x.now, ctx.locale), 34, "bold", { contentTransition: "numericText", accentable: true }),
    HStack({ spacing: 8, maxWidth: "infinity" }, t(x.name, 15, "semibold", { minScale: 0.7, ...LEFT }), change(x, 15))),
  HStack({ spacing: 8, height: 32 }, toggle(v), scan(), refresh ? again() : null));
// A List at the top of its column, with Refresh in its corner.
const topList = (id, title, rows, button) => ZStack({ align: "topTrailing", ...FULL },
  List({ id, spacing: 0 }, Header({ height: 32, padding: { trailing: 40 } }, t(title, 17, "semibold", { ...LEFT, minScale: 0.8 })), rows), button);

// The other view's first 2 cards, as plain rows of 2 lines: a block that large does not have.
const block = (v, ctx) => VStack({ align: "leading", spacing: 0, height: 120, maxWidth: "infinity" }, t(v.other, 15, "semibold", { height: 24, frameAlign: "topLeading" }),
  v.others.slice(0, 2).map(x => Link(link(x), VStack({ align: "leading", spacing: 4, height: 48, maxWidth: "infinity", frameAlign: "leading" }, t(x.name, 13, "semibold", LEFT),
    HStack({ spacing: 8, maxWidth: "infinity" }, t(eur(x.now, ctx.locale), 13, "semibold", { monospacedDigit: true, fixedSize: true }), second(kind(x), 13, LEFT), change(x, 13))))));

const empty = ctx => VStack({ ...root, spacing: 12, align: "center" }, Icon("cards", { font: 48, style: "duotone", color: S.ink, fill: S.accent, label: "Cards" }),
  t(ctx.loadError ? "No prices right now" : "Getting Cardmarket prices", 17, "semibold", { lineLimit: 2, textAlign: "center" }));

const topLine = ctx => { const x = (ctx.state.top || [])[0]; return x ? { x, price: eur(x.now, ctx.locale), compact: short(x.now, ctx.locale) } : null; };

widget = {
  layout: 2,
  initialState: { view: "top", top: [], rise: [], at: "" },
  refreshMinutes: 240,
  async load(ctx) {
    const get = async (url, name) => { const r = await fetch(url); if (!r.ok) throw new Error("HTTP " + r.status + " for " + name + ": " + (await r.text()).slice(0, 200)); return r.json(); };
    const [g, c] = await Promise.all([get(GUIDE, "price guide"), get(CARDS, "card list")]);
    if (!Array.isArray(g?.priceGuides) || !Array.isArray(c?.products)) throw new Error("bad shape of the Cardmarket files");
    const info = new Map(c.products.map(p => [p.idProduct, p])), all = [];
    for (const q of g.priceGuides) {
      const p = info.get(q.idProduct);
      if (!p || !p.name) continue;
      for (const foil of [false, true]) {
        const k = foil ? "-foil" : "", now = q["trend" + k], was = q["avg7" + k];
        if (!(now > 0)) continue;
        all.push({ name: p.name, set: SETS[p.idExpansion] || "", foil, now, pct: was >= 1 ? Math.round((now / was - 1) * 1000) / 10 : null });
      }
    }
    if (!all.length) throw new Error("no Riftbound prices in the guide");
    // Each card name once: its first version in the order of the list (alt arts and foils share a name).
    const once = list => { const seen = new Set(); return list.filter(x => !seen.has(x.name) && seen.add(x.name)).slice(0, KEEP); };
    ctx.state.top = once(all.slice().sort((a, b) => b.now - a.now));
    ctx.state.rise = once(all.filter(x => x.pct > 0 && x.now >= 5).sort((a, b) => b.pct - a.pct));
    ctx.state.at = String(g.createdAt || "");
  },
  actions: {
    async toggle(ctx) { ctx.state.view = ctx.state.view === "rise" ? "top" : "rise"; },
    async refresh(ctx) { await widget.load(ctx); },
  },
  leftOut: { small: ["refresh", "toggle"], medium: ["toggle", "refresh"] },
  render(ctx) {
    const f = ctx.family, v = views(ctx), items = v.items, col = { ...root, align: "leading", spacing: 0 }, id = f + (v.rise ? "-rise" : "-top");
    if (!items.length) return empty(ctx);
    if (f === "small") return VStack({ ...col, padding: { horizontal: 4, bottom: 4 } },
      ZStack({ align: "topTrailing", ...FULL },
        List({ id, spacing: 0 }, Header({ height: 32, padding: { trailing: 34 } }, t(v.rise ? "Gains" : "Top", 15, "semibold", { ...LEFT, minScale: 0.8 })),
          items.map((x, i) => VStack({ align: "leading", spacing: 4, height: 94, maxWidth: "infinity" },
            t(x.name, 13, "semibold", { lineLimit: 3, ...LEFT }),
            Spacer({ minLength: 0 }),
            HStack({ spacing: 8 }, rank(i, 24), t(eur(x.now, ctx.locale), 28, "bold", { accentable: true, contentTransition: "numericText", minScale: 0.7 }))))),
        scan()));
    if (f === "medium") return VStack({ ...col, padding: { horizontal: 4, bottom: 4 } }, topList(id, v.title, items.map((x, i) => row(x, i, 47, ctx)), scan()));
    const rows = (h, from) => { const n = Math.max(2, Math.floor(h / 48)), rh = h / n;
      return items.slice(from).map((x, i) => row(x, i + from, rh, ctx)); };
    const more = v.rise ? "More risers" : "More top singles";
    if (f === "extraWide") return HStack({ ...col, align: "top", spacing: 32 },
      VStack({ align: "leading", spacing: 0, ...FULL }, hero(items[0], v, ctx, false), Spacer({ minLength: 12 }), v.others.length ? block(v, ctx) : null),
      VStack({ align: "leading", padding: { top: -4 }, ...FULL }, topList(id, more, rows(ctx.height - 40 - 32, 1), again())));
    const blockH = f === "extraLarge" && v.others.length ? 120 + 12 : 0;
    return VStack(col, hero(items[0], v, ctx, true), Spacer({ minLength: 12, maxHeight: 12 }),
      blockH ? VStack({ height: blockH, align: "leading", maxWidth: "infinity" }, block(v, ctx), Spacer({ minLength: 0 })) : null,
      List({ id, spacing: 0 }, Header({ height: 32 }, t(more, 17, "semibold", { ...LEFT, minScale: 0.8 })), rows(ctx.height - 40 - 81 - 12 - blockH - 32, 1)));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const a = topLine(ctx); return VStack({ spacing: 0 }, Icon("cards", { font: 17, style: "fill", label: "Top Riftbound card" }), Text(a ? a.compact : "\u2013", { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const a = topLine(ctx); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text("Top Riftbound card", { font: 15, weight: "semibold", lineLimit: 1 }),
      Text(a ? a.x.name : "Getting prices", { font: 15, lineLimit: 1 }),
      Text(a ? a.price + (a.x.foil ? " \u00B7 Foil" : "") : "Cardmarket", { font: 15, lineLimit: 1, minScale: 0.6, color: "secondary" })); },
    inline: ctx => { const a = topLine(ctx); return Text(a ? "Top card " + a.compact : "Riftbound prices"); },
  },
};
