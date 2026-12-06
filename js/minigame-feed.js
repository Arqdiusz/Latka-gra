"use strict";
// ═══════════════════════════════════════════════════════════════
// KARMIENIE „Miska pieska” (v0.8.267) — mini gra MIARKA + ZAMÓWIENIE i jedzenie z miski
// (dopracowane w prototypie proto/miska/, REGULY §81, wpięte do gry: §82).
//  • „Nakarm” → piesek biegnie do kuchni → nakładka .feedFull (belka z ✕ jak w innych grach):
//    dymek „Piesek chce:” (np. 2 × chrupki, 1 × kolorowe), półka z 3 workami, worek staje
//    otwarty na podłodze z miarką; miarka do worka = nabiera, nad miskę i puścić = sypie.
//    Karma w misce: poziom + kawałki (kości / kwadraciki / kuleczki), ostatnia miarka robi
//    niski kopczyk; trochę karmy rozsypuje się na podłogę. Zła karma → dymek drga.
//  • Pełna miska → nakładka znika, w kuchni czary-mary: błysk gwiazdek i miska pojawia się pod
//    pyskiem; piesek je nowymi klatkami (assets/sprites/feed/dog1–9.png) w warstwach: tułów
//    i łapy → tył miski → żuchwa → karma → nos i górna szczęka → przód miski; potem stoi
//    i dojada (4↔9) → błysk gwiazdek, miska i okruchy znikają → jedzenie 100 % (bez karty)
//    i kilka serduszek leci w górę nad głową (v0.8.269).
//  • Skala i podłoga jak zwykłe stanie (a01, klatka 63): 2,65 px arkusza na piksel klatki,
//    lewy brzeg tułowia i linia łap w tym samym miejscu → bez przeskoku między animacjami.
//    Piesek przy misce zawsze patrzy w prawo. Brud na sierści i łapkach działa (warstwy
//    są w cells.feedBody/feedJaw/feedHead, punkty łap w skeleton.feedBody).
// Wszystko w jednym zasięgu (IIFE) — na zewnątrz tylko feedOpen, feedSceneDraw, feedAfterDraw.
// ═══════════════════════════════════════════════════════════════
(() => {
    const FEED_DIR = "assets/sprites/feed/";
    const FOODS = {
        bones: ["#f1dba8", "#e3c283", "#c99a5a", "#a8743a"],
        brown: ["#5b2f17", "#7d4422", "#a0612f", "#c4874a"],
        color: ["#e0483e", "#f2c23a", "#6cbf4a", "#f08a3a", "#5aa0dc", "#8a5a32"],
    };
    const SPECK = { bones: "#8a5a2c", brown: "#3a1d0e", color: null };
    const NAMES = { bones: "Kosteczki", brown: "Chrupki", color: "Kolorowe" };
    const ANCHOR = { 1: 4, 2: 3, 3: 2, 4: 2, 5: 4, 6: 3, 7: 1, 8: 2, 9: 2 }; // lewy brzeg tułowia w klatce (wyrównanie); 9 = 4 z lekko otwartym pyskiem
    // 3 miarki, do 2 rodzajów karmy, sypanie 0,7 s; jedzenie skrócone o połowę (v0.8.268): 8 gryzów, klatka 240 ms
    const S = { scoops: 3, kinds: 2, frameMs: 240, bites: 8, pourMs: 700 };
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

// ── KAWAŁKI KARMY (stemple w px) ─────────────────────────────────
// Każda karma ma swoje kształty: kosteczki = małe kości (5×3 lub 3×5), chrupki = brązowe
// kwadraciki 2×2 / 3×2, kolorowe = kwadraciki 2×2 i kuleczki 3×3. Kolory: m główny, l jasny, s cień.
const GAP = "#4e2c15"; // szpary między kawałkami
const SHAPES = {
    bones: [
        [[0, 0, "m"], [4, 0, "m"], [0, 1, "m"], [1, 1, "l"], [2, 1, "l"], [3, 1, "m"], [4, 1, "m"], [0, 2, "s"], [4, 2, "s"]],
        [[0, 0, "m"], [2, 0, "m"], [0, 1, "l"], [1, 1, "m"], [2, 1, "m"], [1, 2, "m"], [1, 3, "s"], [0, 4, "s"], [1, 4, "s"], [2, 4, "s"]].map(([x, y, c]) => [x, y, c]),
    ],
    brown: [
        [[0, 0, "l"], [1, 0, "m"], [0, 1, "m"], [1, 1, "s"]],
        [[0, 0, "l"], [1, 0, "m"], [2, 0, "m"], [0, 1, "m"], [1, 1, "s"], [2, 1, "s"]],
    ],
    color: [
        [[0, 0, "l"], [1, 0, "m"], [0, 1, "m"], [1, 1, "s"]],
        [[1, 0, "l"], [0, 1, "m"], [1, 1, "m"], [2, 1, "m"], [1, 2, "s"]],
    ],
};
// pionowa kość: poprawny kształt (gałki u góry i u dołu)
SHAPES.bones[1] = [[0, 0, "m"], [2, 0, "m"], [0, 1, "l"], [1, 1, "l"], [2, 1, "m"], [1, 2, "m"], [0, 3, "m"], [1, 3, "m"], [2, 3, "s"], [0, 4, "s"], [2, 4, "s"]];
const TONES = {
    bones: [{ m: "#f1dba8", l: "#fff3d6", s: "#c99a5a" }, { m: "#e8c98e", l: "#f8e6bd", s: "#b8874a" }],
    brown: [
        { m: "#7d4422", l: "#a0612f", s: "#5b2f17" },
        { m: "#a0612f", l: "#c4874a", s: "#7d4422" },
        { m: "#5b2f17", l: "#7d4422", s: "#3f200f" },
        { m: "#c4874a", l: "#ddb07a", s: "#a0612f" },
    ],
    color: ["#e0483e", "#f2c23a", "#6cbf4a", "#f08a3a", "#5aa0dc"].map((m) => ({ m, l: shade(m, 0.35), s: shade(m, -0.3) })),
};
function shade(h, k) {
    const c = hex(h).map((v) => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)));
    return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
}
// stempel: kawałek karmy f w (x, y) (lewy górny róg); w = 0 → kształt losowy (kości częściej poziomo)
function stamp(f, x, y) {
    const shs = SHAPES[f],
        sh = f === "bones" ? (Math.random() < 0.75 ? shs[0] : shs[1]) : pick(shs);
    return { f, x, y, sh, t: pick(TONES[f]) };
}
const stampW = (st) => 1 + Math.max(...st.sh.map((p) => p[0])),
    stampH = (st) => 1 + Math.max(...st.sh.map((p) => p[1]));
// rysuje stemple przycięte do obszaru (Set "x,y") na kontekście g w skali k z przesunięciem (ox, oy)
function paintStamps(g, region, stamps, k = 1, ox = 0, oy = 0) {
    g.fillStyle = GAP;
    for (const key of region) {
        const [x, y] = key.split(",").map(Number);
        g.fillRect(ox + x * k, oy + y * k, k, k);
    }
    const owner = new Map();
    for (const st of stamps)
        for (const [dx, dy, c] of st.sh) {
            const key = st.x + dx + "," + (st.y + dy);
            if (!region.has(key)) continue;
            g.fillStyle = st.t[c];
            g.fillRect(ox + (st.x + dx) * k, oy + (st.y + dy) * k, k, k);
            owner.set(key, st);
        }
    return owner; // piksel → stempel na wierzchu
}
// jeden kawałek poza miską (w powietrzu albo na podłodze): ten sam rozmiar pikseli co miska,
// przyklejony do jej siatki pikseli (gx, gy = początek siatki), BEZ czarnego konturu;
// w powietrzu delikatny cień 1 px pod spodem, żeby jasne kosteczki odcinały się od ściany.
function drawStampFree(g, st, x, y, k, gx = 0, gy = 0, shadow = false) {
    const sx = gx + Math.round((x - gx) / k) * k,
        sy = gy + Math.round((y - gy) / k) * k;
    if (shadow) {
        g.fillStyle = "rgba(90,50,20,0.28)";
        for (const [dx, dy] of st.sh) g.fillRect(sx + dx * k, sy + (dy + 1) * k, k, k);
    }
    for (const [dx, dy, c] of st.sh) {
        g.fillStyle = st.t[c];
        g.fillRect(sx + dx * k, sy + dy * k, k, k);
    }
}
// okruch: 1 px karmy albo cały mały kawałek
function crumbStamp(f) {
    if (Math.random() < 0.55) return { f, x: 0, y: 0, sh: [[0, 0, Math.random() < 0.5 ? "m" : "s"]], t: pick(TONES[f]) };
    return stamp(f, 0, 0);
}

// Układanie kawałków BEZ nakładania: każdy ma wokół siebie 1 px szpary (ciemne tło), dzięki
// czemu widać kształt (kość, kwadracik, kuleczka). Najpierw zostają te z wierzchu (późniejsze),
// potem dziury w obszarze są dopełniane nowymi kawałkami karmy wybranej przez pick(x).
const pxKeys = (st) => st.sh.map(([dx, dy]) => st.x + dx + "," + (st.y + dy));
function haloKeys(st) {
    const out = new Set();
    for (const [dx, dy] of st.sh) for (const [ex, ey] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) out.add(st.x + dx + ex + "," + (st.y + dy + ey));
    return out;
}
function packStamps(region, stamps, pickFood) {
    const taken = new Set(),
        kept = [];
    for (let i = stamps.length - 1; i >= 0; i--) {
        const st = stamps[i],
            keys = pxKeys(st);
        if (!keys.some((k) => region.has(k)) || keys.some((k) => taken.has(k))) continue;
        for (const k of haloKeys(st)) taken.add(k);
        kept.unshift(st);
    }
    if (pickFood) {
        // dopełnianie wierszami od góry (gęste ułożenie): w każdej dziurze próbujemy kształtów tak,
        // żeby ten piksel był ich lewym górnym rogiem; za ciasno → zostaje szpara
        const bare = [...region]
            .filter((k) => !taken.has(k))
            .map((k) => k.split(",").map(Number))
            .sort((p, q) => p[1] - q[1] || p[0] - q[0]);
        for (const [x, y] of bare) {
            if (taken.has(x + "," + y)) continue;
            const f = pickFood(x);
            let ok = null;
            for (let tr = 0; tr < 8 && !ok; tr++) {
                const st = stamp(f, 0, 0),
                    top = st.sh.filter((p) => p[1] === 0),
                    [ax, ay] = tr < 4 ? top[0] : pick(st.sh);
                st.x = x - ax + (tr >= 6 ? -1 : 0);
                st.y = y - ay;
                const keys = pxKeys(st);
                if (keys.every((k) => !taken.has(k)) && keys.some((k) => region.has(k))) ok = st;
            }
            if (!ok) {
                // za ciasno na cały kawałek → okruch 1 px (żeby nie było pustych ciemnych plam)
                if (Math.random() < 0.55) {
                    ok = { f, x, y, sh: [[0, 0, Math.random() < 0.5 ? "m" : "s"]], t: pick(TONES[f]) };
                    taken.add(x + "," + y);
                    kept.unshift(ok);
                }
                continue;
            }
            for (const k of haloKeys(ok)) taken.add(k);
            kept.unshift(ok);
        }
    }
    return kept;
}

// ── KARMA W MISCE: poziom + malowana powierzchnia ────────────────
// Miskę widać lekko z góry, więc karma to POWIERZCHNIA: elipsa, która przy napełnianiu
// podnosi się od dna (widać wtedy coraz mniej tylnej ścianki), a ponad brzegiem rośnie
// z niej kopczyk. Każdy wpadający kawałek dodaje objętość i „maluje” kilka pikseli
// powierzchni w swoim kolorze koło miejsca, gdzie spadł — tak powstaje miks i widać,
// co dosypano na końcu. Jedzenie zmniejsza objętość i robi dołek przy pysku.
const VFULL = 100, // objętość do równa z brzegiem
    VMAX = 142, // z kopczykiem
    DEPTH = 3.4, // ile wierszy pod brzegiem jest dno (powierzchnia przy pustej misce)
    DOME = 2.2; // wysokość kopczyka nad brzegiem przy VMAX (niski, płaski na górze — nie szpiczasty)
const food = {
    V: 0,
    comp: {}, // objętość każdej karmy (do odsłaniania „spodu” przy jedzeniu)
    stamps: [], // kawałki na powierzchni (późniejsze na wierzchu)
    near: [], // ostatnio dosypana karma przy kolumnie x
    dent: new Float32Array(BOWL.W), // dołek przy pysku (w wierszach), wygasa
    clear() {
        this.V = 0;
        this.comp = {};
        this.stamps = [];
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
            const u = Math.abs(dx) / (BOWL.irx + 0.6);
            y = BOWL.cy - BOWL.iry * Math.sqrt(1 - (dx / BOWL.irx) ** 2) - m * Math.max(0, 1 - u ** 2.6) ** 0.6; // płaska czapa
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
    // karma dla nowo odsłoniętego miejsca: ostatnio dosypana w pobliżu, inaczej losowo wg składu
    foodFor(x) {
        for (let r = 0; r < 4; r++) for (const xx of [x - r, x + r]) if (this.near[xx]) return this.near[xx];
        return this.pickComp();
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
        // nowy kawałek ląduje na wierzchu w pobliżu (co 2. jednostka objętości = 1 widoczny kawałek)
        {
            const tx = cxl + Math.round(rnd(-1.5, 1.5)),
                ty = Math.round(Math.min(this.top(tx), BOWL.cy + 1) + rnd(-0.5, 1.2));
            const st = stamp(f, 0, 0);
            st.x = tx - Math.floor(stampW(st) / 2);
            st.y = ty - Math.floor(stampH(st) / 2);
            this.stamps.push(st);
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
        // kawałki przy pysku znikają (zjedzone) — spod spodu wychodzą inne wg składu
        this.stamps = this.stamps.filter((st) => !(Math.abs(st.x + stampW(st) / 2 - mouthX) <= 3.5 && Math.random() < 0.6));
        return eaten;
    },
    update(dt) {
        for (let x = 0; x < BOWL.W; x++) this.dent[x] = Math.max(0, this.dent[x] - dt * 1.6); // karma się osypuje
    },
    snapshot() {
        return { V: this.V, comp: { ...this.comp }, stamps: this.stamps.map((s) => ({ ...s })) };
    },
    restore(s) {
        this.clear();
        this.V = s.V;
        this.comp = { ...s.comp };
        this.stamps = s.stamps.map((s2) => ({ ...s2 }));
    },
};
function foodColor(f) {
    const sp = SPECK[f];
    return sp && Math.random() < 0.13 ? sp : pick(FOODS[f]);
}
// Karma rysowana do canvasu w px miski: szpary + kawałki (stemple) przycięte do powierzchni,
// kopczyk nad brzegiem z czarnym konturem. Odsłonięte miejsca bez kawałka dostają nowy.
const heapCv = pixCanvas(BOWL.W, BOWL.H);
function heapRender() {
    const g = heapCv.getContext("2d");
    g.clearRect(0, 0, BOWL.W, BOWL.H);
    const px = food.pixels(),
        region = new Set(px.map(([x, y]) => x + "," + y));
    food.stamps = packStamps(region, food.stamps, (x) => food.foodFor(x));
    const owner = paintStamps(g, region, food.stamps);
    // bez czarnego konturu: nad brzegiem miski kształt kopczyka robią same kawałki —
    // szpary na jego brzegu są przezroczyste (żadnej ciemnej obwódki)
    for (const [x, y] of px) {
        const key = x + "," + y;
        if (BOWL.inside(x, y) || owner.has(key)) continue;
        if ([[x, y - 1], [x - 1, y], [x + 1, y]].some(([a, b]) => !region.has(a + "," + b))) g.clearRect(x, y, 1, 1);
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

// kawałki w pełnej miarce: stemple pokrywające kształt kopczyka (SCOOP.slots)
function scoopStamps(f) {
    const reg = new Set(SCOOP.slots.map(([x, y]) => x + "," + y));
    return packStamps(reg, [], () => f);
}


    // ── nakładka mini gry ───────────────────────────────────────────
    const root = $(".feedFull"),
        Q = (s) => root.querySelector(s),
        QA = (s) => root.querySelectorAll(s),
        cv = Q(".fdCv"),
        fx = cv.getContext("2d");
    let G = fx, // bieżący kontekst rysowania: mini gra albo scena gry
        q = 1;
    const K_B = 8, // skala miski w mini grze
        K_S = 6, // skala worka i miarki
        FG = 584; // podłoga mini gry (spód worka i miski)
    const SACK = { x: 14, y: 0, w: 0, h: 0 },
        BOWLPOS = { x: 0, y: 0 };
    let scene = "off",
        ord = null, // zamówienie { need: {karma: n}, left }
        active = null, // wybrany worek
        sc = null, // miarka
        parts = [], // spadająca karma
        mess = [], // karma rozsypana na podłodze (mini gra)
        crumbs = [], // okruchy w kuchni
        eat = null,
        t = 0,
        perScoop = 20,
        snap = null,
        drag = null,
        raf = 0,
        ready = null;
    // scena jedzenia w kuchni (liczone z pozycji pieska w grze, patrz eatGeom)
    let KE = 4,
        X0 = 0,
        EG = 0;
    const BOWL_REL = 35, // środek miski względem tułowia pieska (piksele klatki) — pod pyskiem
        RIM_UP = 3.5; // brzeg miski tyle pikseli klatki nad linią łap → miska bliżej widza niż łapy
    function eatGeom() {
        const s = BASE * 0.7; // skala zwykłego stania (a01, klatka 63, offset 100 %)
        KE = 2.65 * s; // 2,65 px arkusza na piksel nowej klatki (zmierzone: ta sama długość pieska)
        X0 = x * W + (14 - 64) * s; // lewy brzeg tułowia: w klatce 63 kolumna 14 komórki 128 px
        EG = GROUND + (116 - (CFG.a01.ground || 113)) * s; // spód łap: wiersz 115 komórki
    }

    function fdLayout() {
        const r = root.getBoundingClientRect(),
            s = r.width / 384 || 1;
        q = Math.min(4, Math.max(1, Math.ceil(s * (window.devicePixelRatio || 1))));
        if (cv.width !== 384 * q) {
            cv.width = 384 * q;
            cv.height = 768 * q;
        }
    }
    function sackGeom() {
        const im = IMG["sack-" + (active || "brown") + "-open"];
        SACK.w = im.width * K_S;
        SACK.h = im.height * K_S;
        SACK.y = FG - SACK.h;
        BOWLPOS.x = 384 - 14 - BOWL.W * K_B;
        BOWLPOS.y = FG - (BOWL.bottom + 1) * K_B;
    }
    const mouthRect = () => ({ x: SACK.x + 2 * K_S, y: SACK.y - 4 * K_S, w: SACK.w - 4 * K_S, h: 10 * K_S });
    const restPos = () => ({ x: SACK.x + SACK.w * 0.46, y: SACK.y + 2 * K_S, a: -0.35 });
    const opening = () => ({
        x: BOWLPOS.x + (BOWL.cx - BOWL.irx) * K_B,
        w: BOWL.irx * 2 * K_B,
        y: BOWLPOS.y + (BOWL.cy - BOWL.iry) * K_B,
    });
function newOrder() {
    const kinds = Math.max(1, Math.min(3, Math.round(S.kinds))),
        n = Math.max(2, Math.min(4, Math.round(S.scoops))),
        k = Math.min(n, 1 + Math.floor(Math.random() * kinds)),
        foods = Object.keys(FOODS).sort(() => Math.random() - 0.5).slice(0, k),
        need = {};
    foods.forEach((f) => (need[f] = 1));
    for (let i = k; i < n; i++) need[pick(foods)]++;
    ord = { need, total: n, left: { ...need } };
    perScoop = Math.floor(VMAX / n); // ostatnia miarka robi kopczyk
    renderOrder();
}
function renderOrder() {
    Q(".fdWant").innerHTML = Object.entries(ord.need)
        .map(([f, n]) => `<span class="${ord.left[f] ? "" : "done"}"><img src="${FEED_DIR}sack-${f}.png" alt="${NAMES[f]}"><b>×${n}</b></span>`)
        .join("");
}
function bubbleFx(c) {
    const b = Q(".fdBubble");
    b.classList.remove("shake", "happy");
    void b.offsetWidth;
    b.classList.add(c);
}
function hint(t) {
    Q(".fdHint").textContent = t;
}

function selectSack(f) {
    if (scene !== "fill" || (sc && sc.state === "pour")) return;
    active = f;
    QA(".fdSk").forEach((b) => b.classList.toggle("on", b.dataset.f === f));
    sackGeom();
    const r = restPos();
    sc = { x: r.x, y: r.y, a: r.a, full: false, food: null, region: [], stamps: [], state: "rest", pop: t };
    hint("Nabierz karmę miarką");
    sfx("tap");
}
function fillScoop() {
    sc.full = true;
    sc.food = active;
    sc.region = SCOOP.slots.slice();
    sc.stamps = scoopStamps(active);
    sc.drip = 3; // tyle kawałków zsypie się z miarki, gdy wyjdzie z worka (widać, że lecą z łyżki)
    sc.dripAt = 0;
    hint("Przenieś do miski i puść");
    sfx("flip");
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
    bubbleFx("shake");
    sfx("miss");
    hint(ord.left[sc.food] === undefined ? "Piesek tego nie zamówił" : "Tej karmy już wystarczy");
    // karma wraca do worka
    sc.full = false;
    sc.region = [];
    scoopBack();
}
function startPour() {
    const o = opening();
    ord.left[sc.food]--;
    renderOrder();
    sc.state = "pour";
    sc.from = { x: sc.x, y: sc.y, a: sc.a, t };
    sc.to = { x: o.x + o.w * 0.62, y: o.y - 92, a: -1.25 };
    sc.emitted = 0;
    sc.pourT = t + 260;
    bubbleFx("happy");
    hint("");
    sfx("good");
    setTimeout(() => scene !== "off" && sfx("pour"), 260);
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
            // jeden widoczny kawałek = 2 jednostki objętości (strumień nie jest zbity w kolumnę)
            while (sc.emitted < want) {
                const p = lipPoint();
                parts.push({ x: p.x + rnd(-12, 12), y: p.y + rnd(-2, 10), vx: rnd(-110, 110), vy: rnd(-20, 80), st: stamp(sc.food, 0, 0), f: sc.food, amt: Math.min(2, perScoop - sc.emitted) });
                sc.emitted += 2;
                // miarka pustoszeje
                const keep = Math.ceil(SCOOP.slots.length * (1 - sc.emitted / perScoop));
                sc.region = SCOOP.slots.slice(0, Math.max(0, keep)); // miarka pustoszeje od góry
            }
            if (sc.emitted >= perScoop) {
                sc.full = false;
                sc.region = [];
                scoopBack();
                const done = Object.values(ord.left).every((n) => n === 0);
                if (done) {
                    scene = "done";
                    hint("Brawo! Miska pełna");
                    sfx("pair");
                }
                else hint(Object.values(ord.left).some((n, i) => n > 0) ? "Nabierz karmę miarką" : "");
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
        // obok miski / odbite od brzegu / rozsypane przy nabieraniu → zostają na podłodze
        if (p.spill || p.bounced || p.x < o.x - 2 * K_B || p.x > o.x + o.w + 2 * K_B) {
            if (p.floor === undefined) p.floor = FG + rnd(-30, 22);
            if (p.x < 8 || p.x > 368) p.vx = -p.vx * 0.6; // odbija się od brzegu ekranu
            // za miską albo za workiem byłby niewidoczny — ląduje przed nimi
            if (!p.fixed && p.y >= p.floor - 2) {
                const behindBowl = p.x > BOWLPOS.x - K_B && p.x < BOWLPOS.x + BOWL.W * K_B && p.floor < FG,
                    behindSack = active && p.x > SACK.x && p.x < SACK.x + SACK.w && p.floor < FG;
                if (behindBowl || behindSack) p.floor = FG + rnd(0, 20);
                p.fixed = true;
            }
            if (p.y >= p.floor) {
                mess.push({ st: p.st, x: p.x, y: p.floor });
                p.dead = true;
            }
            continue;
        }
        const ax = Math.max(0, Math.min(BOWL.W - 1, Math.round((p.x - BOWLPOS.x) / K_B))),
            t0 = food.top(ax),
            front = BOWL.cy + BOWL.iry * Math.sqrt(Math.max(0, 1 - ((ax - BOWL.cx) / BOWL.irx) ** 2)),
            landY = BOWLPOS.y + Math.min(t0, front) * K_B;
        if (p.y >= landY) {
            // część kawałków odbija się od kopczyka / brzegu i wypada na podłogę
            const edge = Math.abs(ax - BOWL.cx) > BOWL.irx - 2.5;
            food.add(p.f, ax, p.amt || 1); // objętość zawsze trafia do miski
            p.dead = true;
            if (Math.random() < (edge ? 0.35 : 0.12) + (food.frac() > 1.1 ? 0.12 : 0)) {
                // …a okruch odbija się od kopczyka / brzegu i wypada na podłogę
                const side = Math.sign(p.x - (o.x + o.w / 2) || 1);
                parts.push({ x: p.x, y: p.y - K_B, vx: side * rnd(90, 200), vy: -rnd(220, 380), st: crumbStamp(p.f), bounced: true, top: true, floor: FG + rnd(-30, 22) });
            }
        }
    }
    parts = parts.filter((p) => !p.dead);
    if (scene === "done" && !parts.length && sc && sc.state === "rest") fdFinish();
}


    // ── jedzenie w kuchni ─────────
const MOUTH = { 2: [36, 4], 6: [32, 5], 7: [37, 7], 3: [36, 11], 1: [40, 12], 4: [33, 21], 9: [33, 20] };
const bowlCenter = () => ({ x: eat.bowlX + (BOWL.cx + 0.5) * KE, y: bowlYEat() + BOWL.cy * KE });
const bowlXEat = () => X0 + (BOWL_REL - BOWL.cx) * KE,
    bowlYEat = () => EG - RIM_UP * KE - BOWL.cy * KE;
function startEat() {
    eatGeom();
    parts = [];
    crumbs = [];
    eat = {
        t0: t,
        phase: "magic", // czary-mary: błysk gwiazdek i miska pojawia się pod pyskiem
        bowlX: bowlXEat(),
        targetX: bowlXEat(),
        bowlOn: false,
        frame: 4,
        nextAt: t + 900,
        step: 0,
        cycle: 0,
        bite: Math.max(1, food.V / S.bites),
        foods: Object.keys(food.comp).length ? Object.keys(food.comp) : ["brown"], // co było w misce (okruchy po jedzeniu)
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
    if (e.phase === "magic") {
        if (!e.burst) {
            e.burst = true;
            const c = bowlCenter();
            sparkleBurst(c.x, c.y, SPARKLE_BIG, 0, true);
            sfx("magic");
        }
        if (t - e.t0 > 180) e.bowlOn = true; // miska pojawia się w szczycie błysku
        if (t - e.t0 > 700) {
            e.phase = "lick";
            e.frame = 1;
            e.nextAt = t + 350;
        }
        return;
    }
    if (e.phase === "vanish") {
        // błysk: miska i okruchy znikają, potem koniec (needs + serduszka nad głową)
        if (t - e.vt > 200) {
            e.bowlOn = false;
            crumbs = [];
        }
        if (t - e.vt > 650) e.phase = "end";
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
        if (e.frame === 6) {
            biteOnce();
            sfx("crunch");
        }
        if (e.frame === 3) for (let i = 0; i < 3; i++) crumbFrom(3, pick(Object.keys(food.comp).length ? Object.keys(food.comp) : e.foods));
        e.step++;
        if (e.step >= seq.length) {
            e.step = 0;
            e.cycle++;
        }
        if (food.V <= 0 && e.frame === 6) {
            // po jedzeniu: podnosi łeb (7), staje wyprostowany i dojada — pysk otwiera się i zamyka (4 ↔ 9),
            // z pyska wypada jeszcze trochę karmy
            e.phase = "happy";
            e.seq = [7, 4, 9, 4, 9, 4];
            e.step = 0;
        }
    } else if (e.phase === "happy") {
        e.frame = e.seq[e.step++];
        const last = e.step >= e.seq.length;
        e.nextAt = t + (last ? 500 : e.frame === 7 ? 220 : 200);
        if (e.frame === 9 && (e.opens = (e.opens || 0) + 1) % 2 === 0) crumbFrom(9, pick(e.foods), true); // symbolicznie: co drugie otwarcie 1 okruszek
        if (last) {
            // koniec jedzenia: czary-mary — gwiazdki nad miską i okruchami, wszystko znika
            e.phase = "vanish";
            e.vt = t;
            const c = bowlCenter();
            sparkleBurst(c.x, c.y, SPARKLE_BIG, 0, true);
            crumbs
                .filter((p) => p.rest)
                .sort(() => Math.random() - 0.5)
                .slice(0, 5)
                .forEach((p, i) => sparkleBurst(p.x + KE / 2, p.y, SPARKLE_PAW, 40 + i * 50));
            sfx("magic");
        }
    }
}
function crumbFrom(frame, f, small) {
    const m = MOUTH[frame] || MOUTH[2],
        st = small ? { f, x: 0, y: 0, sh: [[0, 0, "m"]], t: pick(TONES[f]) } : crumbStamp(f);
    crumbs.push({ x: X0 + m[0] * KE + rnd(-6, 6), y: EG - m[1] * KE, vx: small ? rnd(-30, 50) : rnd(-170, 230), vy: small ? rnd(-40, 0) : rnd(-260, -60), st, rest: false, floor: EG + (rnd(-14, 30) * KE) / 4 });
}
// gryz: ubywa karmy (cała powierzchnia obniża się), przy pysku zostaje dołek, czasem okruszek
function biteOnce() {
    const eaten = food.eat(eat.bite, Math.round(BOWL.cx - 2));
    if (eaten.length) {
        const r = Math.random(),
            n = r < 0.1 ? 0 : r < 0.55 ? 1 : r < 0.9 ? 2 : 3; // piesek brudzi wokół miski
        for (let i = 0; i < n; i++) crumbFrom(6, pick(eaten));
    }
}
function updateCrumbs(dt) {
    const bx0 = eat ? eat.bowlX - KE : 0,
        bx1 = eat ? eat.bowlX + (BOWL.W + 1) * KE : 0,
        foot = bowlYEat() + (BOWL.bottom + 1) * KE;
    for (const p of crumbs) {
        if (p.rest) continue;
        p.vy += 1500 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < 6 || p.x > W - 12) p.vx = -p.vx; // nie wylatują za ekran
        // nad miską: okruch nie może wylądować za nią (byłby niewidoczny) — spada przed miskę
        if (!p.fixed && p.y >= p.floor - 2 && p.x > bx0 && p.x < bx1 && p.floor < foot + 2) {
            p.floor = foot + (rnd(2, 22) * KE) / 4;
            p.fixed = true;
        }
        if (p.y >= p.floor) {
            p.y = p.floor;
            p.rest = true;
            p.restT = t;
        }
    }
    // okruchy zostają do końca jedzenia
}


function art(img, x, y, k, sx = 0, sy = 0, sw = img.width, sh = img.height) {
    G.drawImage(img, sx, sy, sw, sh, Math.round(x), Math.round(y), sw * k, sh * k);
}
// warstwy: tył miski (z wnętrzem) → [żuchwa] → karma → [nos i górna szczęka] → przednia ścianka
function drawBowl(x, y, k, under, over) {
    heapRender();
    art(BOWL.back, x, y, k);
    under && under();
    art(heapCv, x, y, k);
    over && over();
    art(BOWL.front, x, y, k);
}
function drawScoop() {
    if (!sc) return;
    G.save();
    G.translate(Math.round(sc.x), Math.round(sc.y));
    G.rotate(sc.a);
    const ox = -SCOOP.cupX * K_S,
        oy = -SCOOP.cupY * K_S;
    G.drawImage(SCOOP.cv, ox, oy, SCOOP.W * K_S, SCOOP.H * K_S);
    if (sc.region.length) {
        const reg = new Set(sc.region.map(([x, y]) => x + "," + y));
        paintStamps(G, reg, sc.stamps, K_S, ox, oy);
        // kontur kopczyka nad brzegiem miarki
        G.fillStyle = "#000";
        for (const [x, y] of sc.region) if (y < SCOOP.cupY && !reg.has(x + "," + (y - 1))) G.fillRect(ox + x * K_S, oy + (y - 1) * K_S, K_S, K_S);
    }
    G.restore();
}

let LEGMASK = {}; // piksele dorysowanej dalszej przedniej łapy (img/legmask.json)
const HEAD_X = { 2: 33, 6: 30, 7: 34 };
// Głowa jeszcze raz dzielona: ŻUCHWA (z językiem) chowa się w karmie, a NOS i GÓRNA SZCZĘKA są
// rysowane nad karmą — przy pełnej misce widać, że piesek wkłada pysk, a nie znika w misce.
// Granice z mapy pikseli: klatka 2 — linia pyska w kolumnie 34–35 od wiersza 30, spód od 33;
// klatka 6 (otwarty pysk) — żuchwa z językiem x ≤ 36 od wiersza 29, spód od 34; klatka 7 — podbródek od 30.
const JAW = {
    2: (x, y) => (x <= 35 && y >= 30) || y >= 33,
    6: (x, y) => (x <= 36 && y >= 29) || y >= 34,
    7: (x, y) => y >= 30,
};
function splitDog() {
    const legs = {};
    for (const [k, list] of Object.entries(LEGMASK)) legs[k] = new Set(list.map(([x, y]) => x + "," + y));
    for (let k = 1; k <= 9; k++) {
        const im = IMG["dog" + k];
        if (!im) continue;
        const W = im.width,
            H = im.height,
            hx = HEAD_X[k] ?? 999,
            src = pixCanvas(W, H);
        src.getContext("2d").drawImage(im, 0, 0);
        const d = src.getContext("2d").getImageData(0, 0, W, H),
            parts = { Body: pixCanvas(W, H), Jaw: pixCanvas(W, H), Head: pixCanvas(W, H) },
            data = {};
        for (const n in parts) data[n] = parts[n].getContext("2d").createImageData(W, H);
        for (let y = 0; y < H; y++)
            for (let x = 0; x < W; x++) {
                const i = (y * W + x) * 4;
                if (!d.data[i + 3]) continue;
                const n = x < hx || (legs[k] && legs[k].has(x + "," + y)) ? "Body" : JAW[k] && JAW[k](x, y) ? "Jaw" : "Head"; // dorysowana łapa zawsze za miską
                for (let c = 0; c < 4; c++) data[n].data[i + c] = d.data[i + c];
            }
        for (const n in parts) {
            parts[n].getContext("2d").putImageData(data[n], 0, 0);
            IMG["dog" + n + k] = parts[n];
        }
    }
}
function drawDogPart(part, frame, x0, ground, k) {
    const im = IMG["dog" + part + frame];
    if (!im) return;
    art(im, x0 - ANCHOR[frame] * k, ground - im.height * k, k);
}

    // warstwy pieska w rozdzielczości arkusza (×3) — do brudu na sierści (furOverlay) i łapkach
    // (pawDirtDraw z punktami łap liczonymi z klatki: spody nóg przy ziemi)
    function feedCells() {
        skeleton = skeleton || {};
        for (const part of ["Body", "Jaw", "Head"]) {
            cells["feed" + part] = [];
            if (part === "Body") skeleton.feedBody = [];
        }
        for (let k = 1; k <= 9; k++)
            for (const part of ["Body", "Jaw", "Head"]) {
                const im = IMG["dog" + part + k];
                if (!im) continue;
                const c = pixCanvas(im.width * 3, im.height * 3),
                    g = c.getContext("2d");
                g.imageSmoothingEnabled = false;
                g.drawImage(im, 0, 0, c.width, c.height);
                cells["feed" + part][k - 1] = c;
                if (part === "Body") skeleton.feedBody[k - 1] = { paws: pawsOf(im) };
            }
    }
    function pawsOf(im) {
        const W2 = im.width,
            H2 = im.height,
            d = im.getContext("2d").getImageData(0, 0, W2, H2).data,
            low = [];
        for (let xx = 0; xx < W2; xx++) {
            let y = -1;
            for (let yy = H2 - 1; yy >= 0; yy--)
                if (d[(yy * W2 + xx) * 4 + 3]) {
                    y = yy;
                    break;
                }
            low.push(y);
        }
        const paws = [];
        let run = null;
        for (let xx = 0; xx <= W2; xx++) {
            const ok = xx < W2 && low[xx] >= H2 - 5;
            if (ok && !run) run = { a: xx, y: low[xx] };
            else if (ok) run.y = Math.max(run.y, low[xx]);
            if (!ok && run) {
                if (xx - run.a >= 3) paws.push([((run.a + xx) / 2) * 3, (run.y - 1) * 3]);
                run = null;
            }
        }
        return paws;
    }
    function eatLayer(part, f) {
        const sh = "feed" + part,
            cell = cells[sh] && cells[sh][f - 1];
        if (!cell) return;
        const k = KE / 3,
            left = Math.round(X0 - ANCHOR[f] * KE),
            top = Math.round(EG - (cell.height / 3) * KE),
            w = cell.width * k,
            h = cell.height * k;
        G.drawImage(cell, left, top, w, h);
        const fl = furLevel();
        if (fl > 0.02) G.drawImage(furOverlay(sh, f, Math.max(1, Math.round((fl / FUR_MAX) * FUR_STEPS))), left, top, w, h);
        if (part === "Body" && pawDirt >= 4) {
            G.save();
            G.translate(left, top);
            G.scale(k, k);
            pawDirtDraw(G, sh, f, pawDirt / 100);
            G.restore();
        }
    }

    function fdDraw() {
        G = fx;
        G.setTransform(q, 0, 0, q, 0, 0);
        G.imageSmoothingEnabled = false;
        G.clearRect(0, 0, 384, 768);
        if (!active && !mess.length) {
            drawBowl(BOWLPOS.x, BOWLPOS.y, K_B);
            return;
        }
        // karma na podłodze: za miską (wyżej) przed nią, przed miską (niżej) po niej
        const bowlFoot = BOWLPOS.y + (BOWL.bottom + 1) * K_B;
        for (const m of mess) if (m.y < bowlFoot - K_B) drawStampFree(G, m.st, m.x, m.y, K_B, BOWLPOS.x, BOWLPOS.y);
        // spadające kawałki rysowane przed przednią ścianką: wpadając do miski chowają się za nią
        drawBowl(BOWLPOS.x, BOWLPOS.y, K_B, null, () => {
            for (const p of parts) if (!p.top) drawStampFree(G, p.st, p.x, p.y, K_B, BOWLPOS.x, BOWLPOS.y);
        });
        for (const m of mess) if (m.y >= bowlFoot - K_B) drawStampFree(G, m.st, m.x, m.y, K_B, BOWLPOS.x, BOWLPOS.y);
        if (active) {
            const im = IMG["sack-" + active + "-open"],
                pop = Math.min(1, (t - sc.pop) / 220),
                s = 0.85 + 0.15 * pop;
            const resting = sc.state === "rest" || sc.state === "back";
            if (resting) drawScoop(); // miarka tkwi w worku
            G.save();
            G.translate(SACK.x + SACK.w / 2, FG);
            G.scale(s, s);
            G.drawImage(im, -SACK.w / 2, -SACK.h, SACK.w, SACK.h);
            G.restore();
            if (!resting) drawScoop();
        }
        // wskazówka: pulsujący okrąg na miarce, gdy czeka
        if (sc && sc.state === "rest" && !drag) {
            const r = 34 + Math.sin(t / 220) * 5;
            G.strokeStyle = `rgba(255,255,255,${0.55 + 0.35 * Math.sin(t / 220)})`;
            G.lineWidth = 4;
            G.beginPath();
            G.arc(sc.x + 10, sc.y + 4, r, 0, Math.PI * 2);
            G.stroke();
        }
        // okruchy zsypujące się z miarki i odbite od miski — na wierzchu (widać, skąd lecą)
        for (const p of parts) if (p.top) drawStampFree(G, p.st, p.x, p.y, K_B, BOWLPOS.x, BOWLPOS.y);
        if (drag && sc.full && overBowl(sc.x, sc.y)) {
            const o = opening();
            G.strokeStyle = "rgba(255,255,255,.8)";
            G.lineWidth = 4;
            G.setLineDash([6, 8]);
            G.beginPath();
            G.ellipse(o.x + o.w / 2, o.y + BOWL.iry * K_B, o.w / 2 + 10, BOWL.iry * K_B + 12, 0, 0, Math.PI * 2);
            G.stroke();
            G.setLineDash([]);
        }
    }
function pt(e) {
    const r = root.getBoundingClientRect();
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
    // pełna miarka tuż po wyjęciu z worka gubi kilka kawałków — spadają z jej brzegu na podłogę
    const inMouth = sc.x > m.x && sc.x < m.x + m.w && sc.y > m.y && sc.y < m.y + m.h;
    if (sc.full && sc.drip > 0 && !inMouth && t - sc.dripAt > 140) {
        sc.drip--;
        sc.dripAt = t;
        const side = Math.random() < 0.5 ? -1 : 1;
        parts.push({ x: sc.x + side * rnd(14, 30), y: sc.y - K_S, vx: side * rnd(10, 50), vy: rnd(-40, 20), st: crumbStamp(sc.food), spill: true, top: true, floor: FG + rnd(-30, 22) });
    }
});
const up = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    drag = null;
    if (sc.full && overBowl(sc.x, sc.y)) {
        if (ord.left[sc.food] > 0) startPour();
        else reject();
    } else scoopBack();
};
cv.addEventListener("pointerup", up);
cv.addEventListener("pointercancel", up);

    QA(".fdSk").forEach((b) => (b.onclick = () => selectSack(b.dataset.f)));
    Q(".feedClose").onclick = () => feedLeave();

    // ── przebieg w grze ───────────────────────────────────────────
    function fdLoop(now) {
        if (scene === "off") return;
        const dt = Math.min(0.05, (now - (fdLoop.last || now)) / 1000);
        fdLoop.last = now;
        t = now;
        updateScoop(dt);
        updateParts(dt);
        fdDraw();
        raf = requestAnimationFrame(fdLoop);
    }
    // „Nakarm” (activity("food") po dobiegnięciu do kuchni) — otwiera mini grę
    window.feedOpen = async function () {
        phase = "feed";
        stage = "feed-game";
        bubble = null;
        // piesek czeka w kuchni (zwykłe stanie) — długi segment, żeby kolejka nie wróciła sama do idle()
        startQueue([{ sheet: "a01", anim: 16, time: 600000 }]);
        locks();
        await ready;
        root.hidden = false;
        fdLayout();
        scene = "fill";
        food.clear();
        mess = [];
        parts = [];
        active = null;
        sc = null;
        drag = null;
        QA(".fdSk").forEach((b) => b.classList.remove("on"));
        newOrder();
        sackGeom();
        hint("Wybierz worek z półki");
        cancelAnimationFrame(raf);
        fdLoop.last = 0;
        raf = requestAnimationFrame(fdLoop);
    };
    function fdClose() {
        scene = "off";
        cancelAnimationFrame(raf);
        root.hidden = true;
        drag = null;
    }
    // ✕: wyjście bez karmienia — piesek dalej głodny
    function feedLeave() {
        if (scene === "off" || scene === "toEat") return;
        fdClose();
        const grace = clock + 4000;
        nextMoleSpawn = Math.max(nextMoleSpawn, grace);
        nextAmbientSpawn = Math.max(nextAmbientSpawn, grace);
        nextButterfly = Math.max(nextButterfly, grace);
        idle(16);
    }
    // miska pełna i wszystko opadło → za chwilę kuchnia: miska wjeżdża, piesek je
    function fdFinish() {
        if (scene !== "done") return;
        scene = "toEat";
        bubbleFx("happy");
        setTimeout(() => {
            if (scene !== "toEat") return;
            fdClose();
            eatBegin();
        }, 1000);
    }
    // idle() z zewnątrz (np. blokada rodzica) zamyka otwartą mini grę
    window.feedStop = () => {
        if (scene === "fill" || scene === "done") fdClose();
    };
    function eatBegin() {
        pending = "food";
        phase = "activity";
        stage = "feed-eat";
        left = false; // przy misce zawsze w prawo
        locks();
        startQueue([
            {
                sheet: "a01",
                anim: 16,
                facing: false,
                time: 600000,
                onStart: () => {
                    t = clock;
                    startEat();
                },
                // koniec jedzenia (po zniknięciu miski) → jedzenie 100 % bez karty z serduszkiem,
                // za to kilka serduszek leci w górę nad głową pieska (feedAfterDraw)
                update: () => {
                    if (eat && eat.phase === "end" && segment) segment.time = Math.max(1, clock - segment.started);
                },
                onEnd: () => {
                    if (ACTION_EFFECTS.food) {
                        changeNeeds(ACTION_EFFECTS.food);
                        save();
                    }
                    eat = null;
                    heartsUp();
                    // same serduszka — bez dymku z myślą/życzeniem przez kilka sekund
                    bubble = null;
                    nextBubble = Math.max(nextBubble, clock + 4000);
                    if (typeof nextWishBubble !== "undefined") nextWishBubble = Math.max(nextWishBubble, clock + 6000);
                },
            },
        ]);
    }

    // rysowanie w scenie gry: zamiast zwykłego pieska, gdy piesek je (true = narysowano pieska)
    window.feedSceneDraw = function (c) {
        if (!eat || stage !== "feed-eat") return false;
        const dt = Math.min(0.06, (clock - (feedSceneDraw.last || clock)) / 1000);
        feedSceneDraw.last = clock;
        t = clock;
        eatGeom();
        updateEat(dt);
        food.update(dt);
        updateCrumbs(dt);
        G = c;
        const by = bowlYEat(),
            foot = by + (BOWL.bottom + 1) * KE;
        for (const p of crumbs) if (p.rest && p.y < foot - KE) drawStampFree(G, p.st, p.x, p.y, KE, eat.bowlX, by);
        eatLayer("Body", eat.frame); // tułów i łapy — za miską
        if (eat.bowlOn)
            drawBowl(
                eat.bowlX,
                by,
                KE,
                () => eatLayer("Jaw", eat.frame), // żuchwa — pod karmą
                () => eatLayer("Head", eat.frame) // nos i górna szczęka — nad karmą
            );
        else {
            eatLayer("Jaw", eat.frame);
            eatLayer("Head", eat.frame);
        }
        for (const p of crumbs) if (p.rest && p.y >= foot - KE) drawStampFree(G, p.st, p.x, p.y, KE, eat.bowlX, by);
        for (const p of crumbs) if (!p.rest) drawStampFree(G, p.st, p.x, p.y, KE, eat.bowlX, by);
        G = fx;
        return true;
    };
    // nagroda (po jedzeniu, piciu i zamiast dawnej karty z serduszkiem w rewardParts): 2–4 ikonki
    // lecą w górę nad głową, bez dymku — na zmianę serduszko i uśmiechnięta buźka; jedna duża,
    // reszta mniejsze, różna przezroczystość, start i kołysanie; ok. 2 s, w tym pokoju, w którym padły
    let hearts = [],
        heartsRoom = null;
    // uśmiechnięta buźka (16×16 px, w stylu ikon gry — w arkuszu ikon jej nie ma)
    const SMILE = (() => {
        const c = pixCanvas(16, 16),
            g = c.getContext("2d");
        for (let y = 0; y < 16; y++)
            for (let x = 0; x < 16; x++) {
                const d = Math.hypot(x - 7.5, y - 7.5);
                if (d > 7.6) continue;
                let col = d > 6.6 ? "#000" : "#ffd23f";
                if (col !== "#000" && x + y > 19 && d > 4.2) col = "#f0a91e"; // cień w prawo w dół
                if (col !== "#000" && x + y < 10 && d > 4) col = "#fff1a0"; // odblask w lewo w górę
                g.fillStyle = col;
                g.fillRect(x, y, 1, 1);
            }
        g.fillStyle = "#000";
        for (const [x, y] of [[5, 5], [5, 6], [5, 7], [10, 5], [10, 6], [10, 7], [4, 9], [5, 10], [6, 11], [7, 11], [8, 11], [9, 11], [10, 10], [11, 9]]) g.fillRect(x, y, 1, 1);
        g.fillStyle = "#ff8f8f";
        for (const [x, y] of [[3, 9], [12, 9]]) g.fillRect(x, y, 1, 1);
        g.fillStyle = "#fff";
        for (const [x, y] of [[5, 5], [10, 5]]) g.fillRect(x, y, 1, 1);
        return c;
    })();
    function heartsUp() {
        const h = headPosition(),
            n = 2 + Math.floor(Math.random() * 3),
            sizes = [rnd(50, 60), rnd(32, 40), rnd(38, 46), rnd(30, 36)].slice(0, n).sort(() => Math.random() - 0.5),
            first = Math.random() < 0.5 ? 0 : 1; // na zmianę: serduszko, buźka, serduszko…
        hearts = [];
        heartsRoom = room;
        for (let i = 0; i < n; i++)
            hearts.push({
                smile: (i + first) % 2 === 1,
                x: h.x + rnd(-30, 30),
                y: h.y - 18 + rnd(-6, 6),
                t0: clock + i * 200 + rnd(0, 80),
                life: rnd(1600, 2200),
                rise: rnd(90, 140),
                sz: sizes[i],
                a: rnd(0.6, 1),
                sway: rnd(4, 10),
                ph: rnd(0, 6.28),
            });
    }
    window.heartsUp = heartsUp;
    window.feedAfterDraw = function (c) {
        if (!hearts.length) return;
        if (room !== heartsRoom) return void (hearts = []);
        const ic = cells.ui && UI && UI.map && cells.ui[UI.map.heart - 1];
        if (!ic) return void (hearts = []);
        hearts = hearts.filter((p) => clock < p.t0 + p.life);
        c.save();
        c.imageSmoothingEnabled = false;
        for (const p of hearts) {
            const u = (clock - p.t0) / p.life;
            if (u < 0) continue;
            const fade = u < 0.15 ? u / 0.15 : u > 0.6 ? 1 - (u - 0.6) / 0.4 : 1,
                z = p.sz * (0.8 + 0.2 * Math.min(1, u * 4));
            c.globalAlpha = Math.max(0, p.a * fade);
            c.drawImage(p.smile ? SMILE : ic, Math.round(p.x + Math.sin(p.ph + u * 6) * p.sway - z / 2), Math.round(p.y - p.rise * u - z / 2), z, z);
        }
        c.restore();
    };

    // ── grafiki ──────────────────────────────────────────────────
    ready = (async () => {
        const names = [];
        for (let i = 1; i <= 9; i++) names.push(["dog" + i, FEED_DIR + `dog${i}.png`]);
        for (const f of Object.keys(FOODS)) names.push(["sack-" + f + "-open", FEED_DIR + `sack-${f}-open.png`]);
        try {
            LEGMASK = await (await fetch(FEED_DIR + "legmask.json")).json();
        } catch (_) {}
        await Promise.all(names.map(([n, s]) => load(n, s)));
        // klatki jako canvas (getImageData w pawsOf)
        for (let i = 1; i <= 9; i++) {
            const im = IMG["dog" + i];
            if (!im) continue;
            const c = pixCanvas(im.width, im.height);
            c.getContext("2d").drawImage(im, 0, 0);
            IMG["dog" + i] = c;
        }
        splitDog();
        const wait = setInterval(() => {
            if (typeof cells === "undefined" || !loaded) return;
            clearInterval(wait);
            feedCells();
        }, 200);
        active = "brown";
        sackGeom();
        active = null;
    })();
    // do testów (Playwright): od razu jedzenie z pełną miską (miks), bez mini gry
    const eatNow = () => {
        fdClose();
        if (!food.V) for (const f of ["brown", "bones", "color"]) for (let i = 0; i < VMAX / 3; i++) food.add(f, BOWL.cx + rnd(-4, 4));
        eatBegin();
    };
    // dla picia (js/minigame-water.js): ten sam piesek w warstwach i ta sama geometria co przy jedzeniu
    window.feedDog = {
        geom() {
            eatGeom();
            return { KE, X0, EG, BOWL_REL, RIM_UP, ANCHOR, MOUTH, cx: BOWL.cx, cy: BOWL.cy, bottom: BOWL.bottom };
        },
        layer(c, part, f) {
            const g0 = G;
            G = c;
            eatGeom();
            eatLayer(part, f);
            G = g0;
        },
        img: (f) => IMG["dog" + f],
    };
    window.__feed = { eatNow, get scene() { return scene; }, get ord() { return ord; }, get sc() { return sc; }, get eat() { return eat; }, food, BOWL, mouthRect, opening };
})();
