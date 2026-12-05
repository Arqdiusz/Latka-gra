"use strict";
// ═══════════════════════════════════════════════════════════════
// PROTOTYP „Miska pieska” (karmienie) — osobna strona do testowania mechaniki,
// gra główna jej nie używa. Wariant: MIARKA + ZAMÓWIENIE.
//  1. Piesek w dymku pokazuje zamówienie (np. 2 × chrupki, 1 × kolorowe).
//  2. Dziecko wybiera worek z półki — worek staje otwarty na podłodze, w nim miarka.
//  3. Ciągnie miarkę do worka (nabiera), potem nad miskę i puszcza → karma sypie się
//     do miski. Karma to pojedyncze „piksele” (komórki) układające się w kopiec jak
//     piasek, więc różne karmy tworzą prawdziwe warstwy / miks.
//  4. Zła karma (niezamówiona albo już jej dość) → piesek kręci nosem, miarka wraca.
//  5. Komplet → miska jedzie do kuchni pod pysk pieska. Piesek je: przy każdym
//     „gryzie” znika kawałek z wierzchu kopca przy pysku, reszta się osypuje,
//     okruszki spadają na podłogę.
// Grafiki pieska: klatki od autora gry (img/dog1–8.png), miska i miarka rysowane tu.
// ═══════════════════════════════════════════════════════════════

const $ = (s) => document.querySelector(s);
const FOODS = {
    bones: ["#f1dba8", "#e3c283", "#c99a5a", "#a8743a"],
    brown: ["#5b2f17", "#7d4422", "#a0612f", "#c4874a"],
    color: ["#e0483e", "#f2c23a", "#6cbf4a", "#f08a3a", "#5aa0dc", "#8a5a32"],
};
const SPECK = { bones: "#8a5a2c", brown: "#3a1d0e", color: null };
const NAMES = { bones: "Kosteczki", brown: "Chrupki", color: "Kolorowe" };
const ANCHOR = { 1: 4, 2: 3, 3: 2, 4: 2, 5: 4, 6: 3, 7: 1, 8: 2 }; // lewy brzeg tułowia w klatce (wyrównanie)

const DEF = { scoops: 3, kinds: 2, frameMs: 280, bites: 16, pourMs: 700 };
let S = { ...DEF };
try {
    Object.assign(S, JSON.parse(localStorage.getItem("miskaProto") || "{}"));
} catch (_) {}
const saveS = () => {
    try {
        localStorage.setItem("miskaProto", JSON.stringify(S));
    } catch (_) {}
};

// ── obrazki ──────────────────────────────────────────────────────
const IMG = {};
function load(name, src) {
    return new Promise((ok) => {
        const i = new Image();
        i.onload = () => ok((IMG[name] = i));
        i.onerror = () => ok(null);
        i.src = src;
    });
}
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];

// Piksel-canvas: rysowanie po siatce + czarny kontur na zewnątrz
function pixCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
}
function addOutline(cv, skip) {
    const g = cv.getContext("2d"),
        d = g.getImageData(0, 0, cv.width, cv.height),
        W = cv.width,
        H = cv.height,
        a = (x, y) => x >= 0 && y >= 0 && x < W && y < H && d.data[(y * W + x) * 4 + 3] > 0,
        ring = [];
    for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) if (!a(x, y) && (a(x - 1, y) || a(x + 1, y) || a(x, y - 1) || a(x, y + 1)) && !(skip && skip(x, y))) ring.push([x, y]);
    g.fillStyle = "#000";
    for (const [x, y] of ring) g.fillRect(x, y, 1, 1);
}

// ── MISKA (art px) ───────────────────────────────────────────────
// Mniejsza niż w pierwszej wersji (ok. 40 % długości pieska — jak miska w obecnej animacji gry),
// otwór lekko z góry (elipsa), czerwona ścianka, odblask i łapka z przodu.
const BOWL = (() => {
    const W = 23,
        H = 21,
        cx = 11,
        cy = 8.5,
        rx = 9.6,
        ry = 3.2,
        irx = 7.8,
        iry = 2.2,
        body = 6.2;
    const full = pixCanvas(W, H),
        g = full.getContext("2d");
    const inside = (x, y) => ((x - cx) / irx) ** 2 + ((y - cy) / iry) ** 2 <= 1;
    for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
            const dx = x - cx,
                yb = y - cy,
                hw = rx + Math.max(0, yb) * 0.1,
                inRim = (dx / rx) ** 2 + (yb / ry) ** 2 <= 1,
                inBody = yb >= 0 && yb <= body && Math.abs(dx) <= hw - (yb > body - 0.8 ? 0.6 : 0),
                inBot = (dx / (hw - 0.5)) ** 2 + ((y - (cy + body - 0.6)) / 1.4) ** 2 <= 1;
            if (!(inRim || inBody || inBot)) continue;
            let c;
            if (inside(x, y)) c = y < cy - 0.5 ? "#4d1715" : "#6e2320";
            else if (inRim && y <= cy + 0.8) c = y < cy - 1 ? "#f9b0a4" : "#f2877a";
            else {
                c = yb >= body - 1.2 ? "#a7332d" : yb >= body - 2.2 ? "#c23d35" : "#d8473d";
                if (dx >= -8.6 && dx <= -7.5 && yb >= 1.5 && yb <= body - 2) c = "#f39a8f";
            }
            g.fillStyle = c;
            g.fillRect(x, y, 1, 1);
        }
    g.fillStyle = "#f6c0b8";
    const px = Math.round(cx),
        py = Math.floor(cy + 2.6);
    for (const [ox, oy] of [[-1, 0], [1, 0], [0, 1], [-1, 2], [0, 2], [1, 2]]) g.fillRect(px + ox, py + oy, 1, 1);
    addOutline(full);
    // warstwy: przód (ścianka i dolna część brzegu, bez wnętrza) rysowany NAD karmą i pyskiem
    const split = Math.ceil(cy),
        back = pixCanvas(W, H),
        front = pixCanvas(W, H),
        d = g.getImageData(0, 0, W, H);
    let bottom = 0;
    const bd = back.getContext("2d").createImageData(W, H),
        fd = front.getContext("2d").createImageData(W, H);
    for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
            const i = (y * W + x) * 4;
            if (!d.data[i + 3]) continue;
            bottom = Math.max(bottom, y);
            const tgt = y >= split && !inside(x, y) ? fd : bd;
            for (let k = 0; k < 4; k++) tgt.data[i + k] = d.data[i + k];
        }
    back.getContext("2d").putImageData(bd, 0, 0);
    front.getContext("2d").putImageData(fd, 0, 0);
    return { W, H, cx, cy, irx, iry, back, front, bottom, inside };
})();

// ── KARMA W MISCE: poziom + malowana powierzchnia ────────────────
// Miskę widać lekko z góry, więc karma to POWIERZCHNIA: elipsa, która przy napełnianiu
// podnosi się od dna (widać wtedy coraz mniej tylnej ścianki), a ponad brzegiem rośnie
// z niej kopczyk. Każdy wpadający kawałek dodaje objętość i „maluje” kilka pikseli
// powierzchni w swoim kolorze koło miejsca, gdzie spadł — tak powstaje miks i widać,
// co dosypano na końcu. Jedzenie zmniejsza objętość i robi dołek przy pysku.
const VFULL = 100, // objętość do równa z brzegiem
    VMAX = 142, // z kopczykiem
    DEPTH = 3.4, // ile wierszy pod brzegiem jest dno (powierzchnia przy pustej misce)
    DOME = 3.6; // wysokość kopczyka nad brzegiem przy VMAX
const food = {
    V: 0,
    comp: {}, // objętość każdej karmy (do odsłaniania „spodu” przy jedzeniu)
    paint: new Map(), // "x,y" → kolor
    near: [], // ostatnio dosypana karma przy kolumnie x
    dent: new Float32Array(BOWL.W), // dołek przy pysku (w wierszach), wygasa
    clear() {
        this.V = 0;
        this.comp = {};
        this.paint.clear();
        this.near = [];
        this.dent.fill(0);
    },
    frac() {
        return this.V / VFULL;
    },
    // górna granica karmy w kolumnie x (wiersz, ułamkowy); Infinity = w tej kolumnie nie widać karmy
    top(x) {
        const f = this.frac(),
            dx = x - BOWL.cx;
        if (f <= 0) return Infinity;
        let y;
        if (f <= 1) {
            const rs = 1 - 0.2 * (1 - f),
                a = BOWL.irx * rs;
            if (Math.abs(dx) > a) return Infinity;
            y = BOWL.cy + DEPTH * (1 - f) - BOWL.iry * rs * Math.sqrt(1 - (dx / a) ** 2);
        } else {
            if (Math.abs(dx) > BOWL.irx) return Infinity;
            const m = (DOME * (f - 1)) / ((VMAX - VFULL) / VFULL);
            y = BOWL.cy - BOWL.iry * Math.sqrt(1 - (dx / BOWL.irx) ** 2) - m * Math.sqrt(Math.max(0, 1 - (dx / (BOWL.irx + 0.6)) ** 2)) ** 1.3;
        }
        return y + (this.dent[x] || 0);
    },
    // czy piksel (x, y) jest karmą
    is(x, y) {
        const t = this.top(x);
        if (y + 0.5 < t) return false;
        if (BOWL.inside(x, y)) return true;
        return this.frac() > 1 && y < BOWL.cy && Math.abs(x - BOWL.cx) <= BOWL.irx; // kopczyk nad brzegiem
    },
    pixels() {
        const out = [];
        for (let y = 0; y < BOWL.H; y++) for (let x = 0; x < BOWL.W; x++) if (this.is(x, y)) out.push([x, y]);
        return out;
    },
    // kolor nowo odsłoniętego piksela: karma ostatnio dosypana w pobliżu, inaczej losowo wg składu
    colorFor(x) {
        for (let r = 0; r < 4; r++) for (const xx of [x - r, x + r]) if (this.near[xx]) return foodColor(this.near[xx]);
        return foodColor(this.pickComp());
    },
    pickComp() {
        const tot = Object.values(this.comp).reduce((s, v) => s + v, 0);
        let r = Math.random() * tot;
        for (const [f, v] of Object.entries(this.comp)) if ((r -= v) <= 0) return f;
        return Object.keys(this.comp)[0] || "brown";
    },
    add(f, x, amount = 1) {
        if (this.V >= VMAX) return false;
        this.V = Math.min(VMAX, this.V + amount);
        this.comp[f] = (this.comp[f] || 0) + amount;
        // kawałki rozsypują się po powierzchni: miejsce upadku ± kilka px
        const cxl = Math.max(1, Math.min(BOWL.W - 2, Math.round(x + rnd(-2.5, 2.5) + (BOWL.cx - x) * 0.25)));
        for (let k = -2; k <= 2; k++) this.near[cxl + k] = f;
        const px = this.pixels().filter(([px2]) => Math.abs(px2 - cxl) <= 3);
        for (let i = 0; i < 3 && px.length; i++) {
            const [a, b] = px.splice(Math.floor(Math.random() * px.length), 1)[0];
            this.paint.set(a + "," + b, foodColor(f));
        }
        return true;
    },
    // gryz: mniej karmy, dołek przy pysku, spod spodu wychodzi miks wg składu
    eat(amount, mouthX) {
        const tot = this.V;
        if (tot <= 0) return [];
        const take = Math.min(amount, tot),
            eaten = [];
        for (const f of Object.keys(this.comp)) {
            const d = (this.comp[f] / tot) * take;
            this.comp[f] -= d;
            if (d > 0.3) eaten.push(f);
            if (this.comp[f] < 0.01) delete this.comp[f];
        }
        this.V = Math.max(0, tot - take);
        if (this.V < 0.5) {
            this.V = 0;
            this.comp = {};
        }
        for (let k = -3; k <= 3; k++) {
            const x = mouthX + k;
            if (x >= 0 && x < BOWL.W) this.dent[x] = Math.max(this.dent[x], 1.4 * (1 - Math.abs(k) / 4));
        }
        this.near = [];
        for (const [x, y] of this.pixels()) if (Math.abs(x - mouthX) <= 3 && Math.random() < 0.35) this.paint.set(x + "," + y, foodColor(this.pickComp()));
        return eaten;
    },
    update(dt) {
        for (let x = 0; x < BOWL.W; x++) this.dent[x] = Math.max(0, this.dent[x] - dt * 1.6); // karma się osypuje
    },
    snapshot() {
        return { V: this.V, comp: { ...this.comp }, paint: new Map(this.paint) };
    },
    restore(s) {
        this.clear();
        this.V = s.V;
        this.comp = { ...s.comp };
        this.paint = new Map(s.paint);
    },
};
function foodColor(f) {
    const sp = SPECK[f];
    return sp && Math.random() < 0.13 ? sp : pick(FOODS[f]);
}
// Karma rysowana do canvasu w px miski (kopczyk nad brzegiem z czarnym konturem)
const heapCv = pixCanvas(BOWL.W, BOWL.H);
function heapRender() {
    const g = heapCv.getContext("2d");
    g.clearRect(0, 0, BOWL.W, BOWL.H);
    const px = food.pixels(),
        occ = new Set(px.map(([x, y]) => x + "," + y));
    for (const key of [...food.paint.keys()]) if (!occ.has(key)) food.paint.delete(key); // zjedzone / zakryte
    for (const [x, y] of px) {
        const key = x + "," + y;
        let c = food.paint.get(key);
        if (!c) food.paint.set(key, (c = food.colorFor(x)));
        g.fillStyle = c;
        g.fillRect(x, y, 1, 1);
    }
    g.fillStyle = "#000";
    for (const [x, y] of px) {
        if (BOWL.inside(x, y)) continue;
        for (const [x2, y2] of [[x, y - 1], [x - 1, y], [x + 1, y]]) if (!occ.has(x2 + "," + y2) && !BOWL.inside(x2, y2)) g.fillRect(x2, y2, 1, 1);
    }
}

// ── MIARKA (art px) ──────────────────────────────────────────────
const SCOOP = (() => {
    const W = 21,
        H = 12,
        oy = 3, // wiersz brzegu kubka
        cv = pixCanvas(W, H),
        g = cv.getContext("2d");
    for (let y = oy; y < H; y++)
        for (let x = 1; x <= 11; x++) {
            if (((x - 6) / 5.4) ** 2 + ((y - oy) / 6.2) ** 2 > 1) continue;
            g.fillStyle = y === oy ? "#f4f8fb" : x < 4 ? "#eef3f7" : x > 9 ? "#9aa6b1" : "#c9d2da";
            g.fillRect(x, y, 1, 1);
        }
    for (let x = 11; x <= 19; x++)
        for (let y = oy + 1; y <= oy + 2; y++) {
            g.fillStyle = x >= 14 ? (y === oy + 1 ? "#f0675e" : "#c23d35") : "#9aa6b1";
            g.fillRect(x, y, 1, 1);
        }
    addOutline(cv);
    // kształt karmy w pełnej miarce (kopczyk nad brzegiem kubka)
    const slots = [];
    for (let x = 2; x <= 10; x++) slots.push([x, oy], [x, oy + 1]);
    for (let x = 3; x <= 9; x++) slots.push([x, oy - 1]);
    for (let x = 4; x <= 8; x++) slots.push([x, oy - 2]);
    return { cv, W, H, cupX: 6, cupY: oy, slots };
})();

// ── stan ─────────────────────────────────────────────────────────
const cv = $("#cv"),
    ctx = cv.getContext("2d"),
    app = $("#app");
let q = 1; // rozdzielczość canvasu względem układu 384×768
const K_B = 8, // skala miski w mini grze
    K_S = 6, // skala worka i miarki
    GROUND = 604;
const SACK = { x: 14, y: 0, w: 0, h: 0 },
    BOWLPOS = { x: 0, y: 0 };
let scene = "load",
    order = null, // { need: {food: n}, total }
    active = null, // wybrany worek
    sc = null, // miarka: { x, y, a, full, food, cells[], state }
    parts = [], // spadająca karma
    crumbs = [],
    dogFace = { f: 4, until: 0, shake: 0 },
    eat = null,
    t = 0,
    perScoop = 20,
    snap = null;

function layout() {
    const s = Math.min(innerWidth / 384, innerHeight / 768);
    app.style.transform = `translate(-50%,-50%) scale(${s})`;
    q = Math.min(4, Math.max(1, Math.ceil(s * (window.devicePixelRatio || 1))));
    cv.width = 384 * q;
    cv.height = 768 * q;
}
addEventListener("resize", layout);

function sackGeom() {
    const im = IMG["sack-" + (active || "brown") + "-open"];
    SACK.w = im.width * K_S;
    SACK.h = im.height * K_S;
    SACK.y = GROUND - SACK.h;
    BOWLPOS.x = 384 - 14 - BOWL.W * K_B;
    BOWLPOS.y = GROUND - (BOWL.bottom + 1) * K_B;
}
const mouthRect = () => ({ x: SACK.x + 2 * K_S, y: SACK.y - 4 * K_S, w: SACK.w - 4 * K_S, h: 10 * K_S });
const restPos = () => ({ x: SACK.x + SACK.w * 0.46, y: SACK.y + 2 * K_S, a: -0.35 });
const opening = () => ({
    x: BOWLPOS.x + (BOWL.cx - BOWL.irx) * K_B,
    w: BOWL.irx * 2 * K_B,
    y: BOWLPOS.y + (BOWL.cy - BOWL.iry) * K_B,
});

// ── zamówienie ───────────────────────────────────────────────────
function newOrder() {
    const kinds = Math.max(1, Math.min(3, Math.round(S.kinds))),
        n = Math.max(2, Math.min(4, Math.round(S.scoops))),
        k = Math.min(n, 1 + Math.floor(Math.random() * kinds)),
        foods = Object.keys(FOODS).sort(() => Math.random() - 0.5).slice(0, k),
        need = {};
    foods.forEach((f) => (need[f] = 1));
    for (let i = k; i < n; i++) need[pick(foods)]++;
    order = { need, total: n, left: { ...need } };
    perScoop = Math.floor(VMAX / n); // ostatnia miarka robi kopczyk
    renderOrder();
}
function renderOrder() {
    $(".want").innerHTML = Object.entries(order.need)
        .map(([f, n]) => `<span class="${order.left[f] ? "" : "done"}"><img src="img/sack-${f}.png" alt="${NAMES[f]}"><b>×${n}</b></span>`)
        .join("");
}
function hint(t) {
    $(".hint").textContent = t;
}

// ── mini gra ─────────────────────────────────────────────────────
function startGame() {
    scene = "fill";
    for (const e of [".wall", ".floor", ".bubble", ".shelf", ".hint"]) $(e).hidden = false;
    $(".kitchen").hidden = true;
    $(".over").hidden = true;
    food.clear();
    parts = [];
    crumbs = [];
    active = null;
    sc = null;
    eat = null;
    document.querySelectorAll(".sk").forEach((b) => b.classList.remove("on"));
    newOrder();
    hint("Wybierz worek z półki");
    dogFace = { f: 4, until: 0, shake: 0 };
}
function selectSack(f) {
    if (scene !== "fill" || (sc && sc.state === "pour")) return;
    active = f;
    document.querySelectorAll(".sk").forEach((b) => b.classList.toggle("on", b.dataset.f === f));
    sackGeom();
    const r = restPos();
    sc = { x: r.x, y: r.y, a: r.a, full: false, food: null, cells: [], state: "rest", pop: t };
    hint("Nabierz karmę miarką");
}
function fillScoop() {
    sc.full = true;
    sc.food = active;
    sc.cells = SCOOP.slots.map(() => foodColor(active));
    for (let i = 0; i < 6; i++) parts.push({ x: sc.x + rnd(-20, 20), y: sc.y - 6, vx: rnd(-90, 90), vy: rnd(-260, -120), c: pick(FOODS[active]), life: 0.5, fly: true });
    hint("Przenieś do miski i puść");
}
function overBowl(x, y) {
    const o = opening();
    return x > o.x - 30 && x < o.x + o.w + 30 && y > o.y - 230 && y < o.y + 40;
}
function scoopBack() {
    const r = restPos();
    sc.state = "back";
    sc.from = { x: sc.x, y: sc.y, a: sc.a, t };
    sc.to = r;
}
function reject() {
    $(".bubble").classList.remove("shake");
    void $(".bubble").offsetWidth;
    $(".bubble").classList.add("shake");
    dogFace = { f: 3, until: t + 900, shake: t };
    hint(order.left[sc.food] === undefined ? "Piesek tego nie zamówił" : "Tej karmy już wystarczy");
    // karma wraca do worka
    sc.full = false;
    sc.cells = [];
    scoopBack();
}
function startPour() {
    const o = opening();
    order.left[sc.food]--;
    renderOrder();
    sc.state = "pour";
    sc.from = { x: sc.x, y: sc.y, a: sc.a, t };
    sc.to = { x: o.x + o.w * 0.62, y: o.y - 92, a: -1.25 };
    sc.emitted = 0;
    sc.pourT = t + 260;
    dogFace = { f: 8, until: t + 700, shake: 0 };
    hint("");
}
function lipPoint() {
    // lewy brzeg kubka po obrocie (stamtąd sypie się karma)
    const lx = (1 - SCOOP.cupX) * K_S,
        ly = 0,
        c = Math.cos(sc.a),
        s = Math.sin(sc.a);
    return { x: sc.x + lx * c - ly * s, y: sc.y + lx * s + ly * c };
}
function updateScoop(dt) {
    if (!sc) return;
    const ease = (u) => 1 - (1 - Math.min(1, u)) ** 3;
    if (sc.state === "back") {
        const u = ease((t - sc.from.t) / 320);
        sc.x = sc.from.x + (sc.to.x - sc.from.x) * u;
        sc.y = sc.from.y + (sc.to.y - sc.from.y) * u;
        sc.a = sc.from.a + (sc.to.a - sc.from.a) * u;
        if (u >= 1) sc.state = "rest";
    } else if (sc.state === "pour") {
        const u = ease((t - sc.from.t) / 260);
        sc.x = sc.from.x + (sc.to.x - sc.from.x) * u;
        sc.y = sc.from.y + (sc.to.y - sc.from.y) * u;
        sc.a = sc.from.a + (sc.to.a - sc.from.a) * u;
        if (t >= sc.pourT) {
            const want = Math.min(perScoop, Math.round((perScoop * (t - sc.pourT)) / S.pourMs));
            while (sc.emitted < want) {
                const p = lipPoint();
                parts.push({ x: p.x + rnd(-4, 4), y: p.y + rnd(-2, 4), vx: rnd(-35, 35), vy: rnd(0, 60), c: foodColor(sc.food), f: sc.food });
                sc.emitted++;
                // miarka pustoszeje
                const keep = Math.ceil(SCOOP.slots.length * (1 - sc.emitted / perScoop));
                sc.cells.length = Math.max(0, keep);
            }
            if (sc.emitted >= perScoop) {
                sc.full = false;
                sc.cells = [];
                scoopBack();
                const done = Object.values(order.left).every((n) => n === 0);
                if (done) {
                    scene = "done";
                    hint("Brawo! Miska pełna");
                }
                else hint(Object.values(order.left).some((n, i) => n > 0) ? "Nabierz karmę miarką" : "");
            }
        }
    }
}
function updateParts(dt) {
    const o = opening();
    for (const p of parts) {
        p.vy += 1700 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.fly) {
            p.life -= dt;
            if (p.life <= 0) p.dead = true;
            continue;
        }
        if (p.x < o.x - 3 * K_B || p.x > o.x + o.w + 3 * K_B) {
            if (p.y > GROUND - 6) p.dead = true; // obok miski — znika na podłodze
            continue;
        }
        const ax = Math.max(0, Math.min(BOWL.W - 1, Math.round((p.x - BOWLPOS.x) / K_B))),
            t0 = food.top(ax),
            front = BOWL.cy + BOWL.iry * Math.sqrt(Math.max(0, 1 - ((ax - BOWL.cx) / BOWL.irx) ** 2)),
            landY = BOWLPOS.y + Math.min(t0, front) * K_B;
        if (p.y >= landY) {
            food.add(p.f, ax);
            p.dead = true;
        }
    }
    parts = parts.filter((p) => !p.dead);
    if (scene === "done" && !parts.length && sc && sc.state === "rest" && !eat) {
        scene = "toEat";
        dogFace = { f: 8, until: t + 1000, shake: 0 };
        setTimeout(() => startEat(), 1000);
    }
}

// ── jedzenie ─────────────────────────────────────────────────────
const KE = 4, // skala sceny jedzenia (art px → px)
    EG = 640, // linia podłogi (spód łap)
    X0 = 64, // gdzie stoi tułów pieska (px)
    BOWL_REL = 35, // środek miski względem tułowia pieska (art px) — pod pyskiem, przed przednimi łapami
    RIM_UP = 3.5; // brzeg miski tyle wierszy nad linią łap → miska stoi bliżej widza niż łapy (jak w grze)
// pysk w klatkach (względem tułowia, art px; y od linii łap w górę) — do okruszków
const MOUTH = { 2: [36, 4], 6: [32, 5], 7: [37, 7], 3: [36, 11], 1: [40, 12] };
const bowlXEat = () => X0 + (BOWL_REL - BOWL.cx) * KE,
    bowlYEat = () => EG - RIM_UP * KE - BOWL.cy * KE;
function startEat(fromSnap) {
    scene = "eat";
    if (fromSnap) food.restore(snap);
    else snap = food.snapshot();
    for (const e of [".wall", ".floor", ".bubble", ".shelf", ".hint"]) $(e).hidden = true;
    $(".kitchen").hidden = false;
    $(".over").hidden = true;
    parts = [];
    crumbs = [];
    eat = {
        t0: t,
        phase: "slide",
        bowlX: 430,
        targetX: bowlXEat(),
        frame: 4,
        nextAt: t + 900,
        step: 0,
        cycle: 0,
        bite: Math.max(1, food.V / S.bites),
    };
}
// pętla jedzenia: głowa w misce (2), gryz z otwartym pyskiem (6), co drugą pętlę unosi łeb (7)
// i żuje z podniesioną głową (3) — wtedy z pyska spadają okruszki
function eatSeq(cycle) {
    return cycle % 2 ? [2, 6, 2, 6, 7, 3] : [2, 6, 2, 6];
}
function updateEat(dt) {
    const e = eat;
    if (!e) return;
    if (e.phase === "slide") {
        const u = Math.min(1, (t - e.t0) / 900),
            k = 1 - (1 - u) ** 3;
        e.bowlX = 430 + (e.targetX - 430) * k;
        if (u >= 1) {
            e.phase = "lick";
            e.frame = 1;
            e.nextAt = t + 500;
        }
        return;
    }
    if (t < e.nextAt) return;
    e.nextAt = t + S.frameMs;
    if (e.phase === "lick") {
        e.phase = "eat";
        e.step = 0;
    }
    if (e.phase === "eat") {
        const seq = eatSeq(e.cycle);
        e.frame = seq[e.step];
        if (e.frame === 6) biteOnce();
        if (e.frame === 3) for (let i = 0; i < 2; i++) crumbFrom(3, pick(Object.keys(food.comp).length ? Object.keys(food.comp) : ["brown"]));
        e.step++;
        if (e.step >= seq.length) {
            e.step = 0;
            e.cycle++;
        }
        if (food.V <= 0 && e.frame === 6) {
            e.phase = "happy";
            e.seq = [7, 3, 1, 5, 4, 8];
            e.step = 0;
        }
    } else if (e.phase === "happy") {
        e.frame = e.seq[e.step++];
        e.nextAt = t + (e.frame === 8 ? 900 : S.frameMs + 60);
        if (e.step >= e.seq.length) {
            e.phase = "end";
            setTimeout(() => ($(".over").hidden = false), 900);
        }
    }
}
function crumbFrom(frame, f) {
    const m = MOUTH[frame] || MOUTH[2];
    crumbs.push({ x: X0 + m[0] * KE + rnd(-4, 4), y: EG - m[1] * KE, vx: rnd(-40, 90), vy: rnd(-120, -30), c: foodColor(f), rest: false, floor: EG + rnd(2, 18) });
}
// gryz: ubywa karmy (cała powierzchnia obniża się), przy pysku zostaje dołek, czasem okruszek
function biteOnce() {
    const eaten = food.eat(eat.bite, Math.round(BOWL.cx - 2));
    if (eaten.length && Math.random() < 0.45) crumbFrom(6, pick(eaten));
}
function updateCrumbs(dt) {
    for (const p of crumbs) {
        if (p.rest) continue;
        p.vy += 1500 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y >= p.floor) {
            p.y = p.floor;
            p.rest = true;
            p.restT = t;
        }
    }
    crumbs = crumbs.filter((p) => !p.rest || t - p.restT < 6000);
}

// ── rysowanie ────────────────────────────────────────────────────
function art(img, x, y, k, sx = 0, sy = 0, sw = img.width, sh = img.height) {
    ctx.drawImage(img, sx, sy, sw, sh, Math.round(x), Math.round(y), sw * k, sh * k);
}
// warstwy: tył miski (z wnętrzem) → [piesek] → karma (zakrywa koniec pyska) → przednia ścianka
function drawBowl(x, y, k, dog) {
    heapRender();
    art(BOWL.back, x, y, k);
    dog && dog();
    art(heapCv, x, y, k);
    art(BOWL.front, x, y, k);
}
function drawScoop() {
    if (!sc) return;
    ctx.save();
    ctx.translate(Math.round(sc.x), Math.round(sc.y));
    ctx.rotate(sc.a);
    const ox = -SCOOP.cupX * K_S,
        oy = -SCOOP.cupY * K_S;
    ctx.drawImage(SCOOP.cv, ox, oy, SCOOP.W * K_S, SCOOP.H * K_S);
    if (sc.cells.length) {
        sc.cells.forEach((c, i) => {
            const [x, y] = SCOOP.slots[i];
            ctx.fillStyle = c;
            ctx.fillRect(ox + x * K_S, oy + y * K_S, K_S, K_S);
        });
        // kontur kopczyka w miarce
        ctx.fillStyle = "#000";
        const tops = {};
        sc.cells.forEach((_, i) => {
            const [x, y] = SCOOP.slots[i];
            tops[x] = Math.min(tops[x] ?? 99, y);
        });
        for (const x in tops) if (tops[x] < SCOOP.cupY) ctx.fillRect(ox + x * K_S, oy + (tops[x] - 1) * K_S, K_S, K_S);
    }
    ctx.restore();
}
function drawPart(p, k) {
    ctx.fillStyle = "#000";
    ctx.fillRect(Math.round(p.x) - 1, Math.round(p.y) - 1, k + 2, k + 2);
    ctx.fillStyle = p.c;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), k, k);
}
function drawDog(frame, x0, ground, k) {
    const im = IMG["dog" + frame];
    if (!im) return;
    art(im, x0 - ANCHOR[frame] * k, ground - im.height * k, k);
}
function draw() {
    ctx.setTransform(q, 0, 0, q, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 384, 768);
    if (scene === "fill" || scene === "done" || scene === "toEat") {
        // piesek przy dymku (reakcje: radość / kręci nosem)
        let f = t < dogFace.until ? dogFace.f : 4,
            jx = 0;
        if (dogFace.shake && t < dogFace.until) {
            f = Math.floor((t - dogFace.shake) / 150) % 2 ? 3 : 4;
            jx = Math.sin((t - dogFace.shake) / 40) * 3;
        }
        drawDog(f, 18 + jx, 206, 3);
        // cienie na podłodze
        ctx.fillStyle = "#7a4a2244";
        ctx.beginPath();
        ctx.ellipse(BOWLPOS.x + (BOWL.W * K_B) / 2, GROUND - 2, (BOWL.W * K_B) / 2 - 4, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        if (active) {
            ctx.beginPath();
            ctx.ellipse(SACK.x + SACK.w / 2, GROUND - 2, SACK.w / 2 - 2, 9, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        drawBowl(BOWLPOS.x, BOWLPOS.y, K_B);
        if (active) {
            const im = IMG["sack-" + active + "-open"],
                pop = Math.min(1, (t - sc.pop) / 220),
                s = 0.85 + 0.15 * pop;
            const resting = sc.state === "rest" || sc.state === "back";
            if (resting) drawScoop(); // miarka tkwi w worku
            ctx.save();
            ctx.translate(SACK.x + SACK.w / 2, GROUND);
            ctx.scale(s, s);
            ctx.drawImage(im, -SACK.w / 2, -SACK.h, SACK.w, SACK.h);
            ctx.restore();
            if (!resting) drawScoop();
        }
        // wskazówka: pulsujący okrąg na miarce, gdy czeka
        if (sc && sc.state === "rest" && !drag) {
            const r = 34 + Math.sin(t / 220) * 5;
            ctx.strokeStyle = `rgba(255,255,255,${0.55 + 0.35 * Math.sin(t / 220)})`;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(sc.x + 10, sc.y + 4, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        if (drag && sc.full && overBowl(sc.x, sc.y)) {
            const o = opening();
            ctx.strokeStyle = "rgba(255,255,255,.8)";
            ctx.lineWidth = 4;
            ctx.setLineDash([6, 8]);
            ctx.beginPath();
            ctx.ellipse(o.x + o.w / 2, o.y + BOWL.iry * K_B, o.w / 2 + 10, BOWL.iry * K_B + 12, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
        }
        for (const p of parts) drawPart(p, K_B - 1);
    } else if (eat) {
        const by = bowlYEat();
        ctx.fillStyle = "#7a4a2244";
        ctx.beginPath();
        ctx.ellipse(X0 + 56, EG + 2, 86, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(eat.bowlX + (BOWL.W * KE) / 2, by + (BOWL.bottom + 1) * KE - 2, (BOWL.W * KE) / 2 - 2, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        for (const p of crumbs) if (p.rest) drawPart(p, KE);
        drawBowl(eat.bowlX, by, KE, () => drawDog(eat.frame, X0, EG, KE));
        for (const p of crumbs) if (!p.rest) drawPart(p, KE);
    }
}

// ── wejście ──────────────────────────────────────────────────────
let drag = null;
function pt(e) {
    const r = app.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * 384) / r.width, y: ((e.clientY - r.top) * 768) / r.height };
}
cv.addEventListener("pointerdown", (e) => {
    if (scene !== "fill" || !sc || (sc.state !== "rest" && sc.state !== "back")) return;
    const p = pt(e);
    if (Math.hypot(p.x - sc.x, p.y - sc.y) > 70 && Math.hypot(p.x - (sc.x + 60), p.y - (sc.y + 20)) > 50) return;
    drag = { id: e.pointerId, dx: sc.x - p.x, dy: sc.y - p.y };
    sc.state = "drag";
    cv.setPointerCapture(e.pointerId);
});
cv.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const p = pt(e);
    sc.x = p.x + drag.dx;
    sc.y = p.y + drag.dy;
    sc.a += (0 - sc.a) * 0.3;
    const m = mouthRect();
    if (!sc.full && sc.x > m.x && sc.x < m.x + m.w && sc.y > m.y && sc.y < m.y + m.h) fillScoop();
});
const up = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    if (sc.full && overBowl(sc.x, sc.y)) {
        if (order.left[sc.food] > 0) startPour();
        else reject();
    } else scoopBack();
};
cv.addEventListener("pointerup", up);
cv.addEventListener("pointercancel", up);
document.querySelectorAll(".sk").forEach((b) => (b.onclick = () => selectSack(b.dataset.f)));
$(".restart").onclick = () => startGame();
$(".again").onclick = () => startGame();
$(".replayEat").onclick = () => snap && startEat(true);

// panel testowy
$(".gear").onclick = () => ($(".dev").hidden = !$(".dev").hidden);
document.querySelectorAll(".dev input").forEach((inp) => {
    const k = inp.dataset.k,
        out = inp.nextElementSibling;
    inp.value = S[k];
    out.textContent = S[k];
    inp.oninput = () => {
        S[k] = +inp.value;
        out.textContent = inp.value;
        saveS();
    };
});
document.querySelectorAll(".dev [data-test]").forEach(
    (b) =>
        (b.onclick = () => {
            const w = b.dataset.test;
            $(".dev").hidden = true;
            if (w === "close") return;
            food.clear();
            const layers = w === "mix" ? ["brown", "bones", "color"] : [w, w, w],
                per = VMAX / 3;
            for (const f of layers) for (let i = 0; i < per; i++) food.add(f, BOWL.cx + rnd(-4, 4));
            startEat();
        })
);

// ── pętla ────────────────────────────────────────────────────────
let last = performance.now();
function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t = now;
    updateScoop(dt);
    updateParts(dt);
    updateEat(dt);
    food.update(dt);
    updateCrumbs(dt);
    draw();
    requestAnimationFrame(loop);
}
(async () => {
    layout();
    const names = [];
    for (let i = 1; i <= 8; i++) names.push(["dog" + i, `img/dog${i}.png`]);
    for (const f of Object.keys(FOODS)) names.push(["sack-" + f + "-open", `img/sack-${f}-open.png`]);
    await Promise.all(names.map(([n, s]) => load(n, s)));
    active = "brown";
    sackGeom();
    active = null;
    startGame();
    requestAnimationFrame(loop);
})();
// do testów automatycznych
window.__miska = { food, BOWL, get order() { return order; }, get sc() { return sc; }, get scene() { return scene; }, get eat() { return eat; }, mouthRect, opening, S };
