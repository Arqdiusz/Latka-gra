"use strict";
// Wspólne z prototypem miski: pomocnicze funkcje pikseli i miska (kopia z proto/miska/miska.js).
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
            if (inside(x, y)) c = y < cy - 0.5 ? "#16324d" : "#1f4467";
            else if (inRim && y <= cy + 0.8) c = y < cy - 1 ? "#c4e6ff" : "#8cc8f4";
            else {
                c = yb >= body - 1.2 ? "#25599a" : yb >= body - 2.2 ? "#2f6fb8" : "#3b84d0";
                if (dx >= -8.6 && dx <= -7.5 && yb >= 1.5 && yb <= body - 2) c = "#9fd0f8";
            }
            g.fillStyle = c;
            g.fillRect(x, y, 1, 1);
        }
    // kropelka na przodzie miski
    const px = Math.round(cx),
        py = Math.floor(cy + 2.6);
    g.fillStyle = "#d6efff";
    for (const [ox, oy] of [[0, 0], [-1, 1], [0, 1], [1, 1], [-2, 2], [-1, 2], [0, 2], [1, 2], [2, 2], [-1, 3], [0, 3], [1, 3]]) g.fillRect(px + ox, py + oy, 1, 1);
    g.fillStyle = "#ffffff";
    g.fillRect(px - 1, py + 2, 1, 1);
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
// ═══════════════════════════════════════════════════════════════
// PROTOTYP „Woda dla pieska” (picie) — osobna strona do testowania mechaniki.
// Miska, obok karafka. Na dole pozioma BELKA: wypełnia się wodą razem z miską, a po niej
// „szaleje” ZNACZNIK (cała szerokość, prawo–lewo, zmienne tempo, nagłe zwroty, krótkie
// przystanki). Dziecko trzyma palec na belce i goni znacznik w prawo / w lewo — gdy palec
// jest na znaczniku (z marginesem), karafka się przechyla i leje wodę; gdy zgubi — karafka
// się prostuje (bez kary). Pomysł z GTA 6 (szlifierka: trzymanie tempa za ruchomym
// wskaźnikiem), tu przeniesiony na poziomą belkę i palec.
// Miska ta sama co przy karmieniu (kod z proto/miska).
// ═══════════════════════════════════════════════════════════════
const $ = (s) => document.querySelector(s);

// ── ustawienia do wyboru (⚙, zapamiętywane) ─────────────────────
const PRESETS = {
    speed: {
        calm: { name: "Spokojny", v: [70, 150], turn: 0.35, pause: 0.25 },
        mid: { name: "Średni", v: [110, 240], turn: 0.75, pause: 0.15 },
        wild: { name: "Szalony", v: [170, 380], turn: 1.4, pause: 0.08 },
    },
    zone: { wide: { name: "Szerokie", px: 52 }, mid: { name: "Średnie", px: 38 }, narrow: { name: "Wąskie", px: 28 } },
    layout: { A: "A · Suwak", B: "B · Wagonik", C: "C · Przeciąganie" },
    fill: { 7: "7 s", 10: "10 s", 14: "14 s" },
};
let S = { layout: "A", speed: "mid", zone: "mid", fill: "10" };
try {
    Object.assign(S, JSON.parse(localStorage.getItem("wodaProto2") || "{}"));
} catch (_) {}
const saveS = () => {
    try {
        localStorage.setItem("wodaProto2", JSON.stringify(S));
    } catch (_) {}
};

// ── KARAFKA (art px): szklana, brzuchata, szyjka z dzióbkiem w prawo ──
const CARAFE = (() => {
    const W = 16,
        H = 26;
    // wiersze wnętrza [od, do] (kontur dokłada addOutline)
    const R = { 1: [5, 11], 2: [5, 10], 3: [6, 9], 4: [6, 9], 5: [6, 9], 6: [6, 9], 7: [6, 9], 8: [5, 10], 9: [4, 11], 10: [3, 12], 11: [2, 13], 21: [2, 13], 22: [3, 12], 23: [4, 11], 24: [5, 10] };
    for (let y = 12; y <= 20; y++) R[y] = [1, 14];
    const glass = pixCanvas(W, H),
        g = glass.getContext("2d"),
        inside = [];
    for (let y = 1; y <= 24; y++) {
        const [a, b] = R[y];
        for (let x = a; x <= b; x++) {
            const edge = x === a || x === b || y === 24;
            g.fillStyle = edge ? "rgba(178,222,244,0.95)" : "rgba(222,244,255,0.42)";
            if ((x === a + 1 && y > 10 && y < 21) || (x === a + 2 && y > 12 && y < 16)) g.fillStyle = "rgba(255,255,255,0.95)"; // odblask
            g.fillRect(x, y, 1, 1);
            if (y >= 2 && x > a && x < b) inside.push([x, y]);
        }
    }
    g.fillStyle = "rgba(178,222,244,0.95)";
    g.fillRect(12, 1, 1, 1); // dzióbek
    addOutline(glass);
    return { W, H, glass, inside, spout: [12.5, 1.5], c: [8, 13] };
})();

// ── stan ─────────────────────────────────────────────────────────
const cv = $("#cv"),
    ctx = cv.getContext("2d"),
    app = $("#app");
let q = 1;
const K_B = 8,
    K_C = 7,
    FG = 600, // podłoga
    BAR = { x: 14, y: 616, w: 356, h: 48 };
// układy sterowania: gdzie belka, gdzie rączka
const LAYOUTS = {
    A: { bar: 612, h: 46, track: 690 }, // osobny suwak pod belką
    B: { bar: 612, h: 50, grip: 690 }, // rączka zwisa z kropelki (wagonik na szynie)
    C: { bar: 616, h: 54, pad: 694 }, // przeciąganie palcem w dowolnym miejscu pola
};
const L_ = () => LAYOUTS[S.layout] || LAYOUTS.A;
const BOWLPOS = { x: 384 - 14 - BOWL.W * K_B, y: FG - (BOWL.bottom + 1) * K_B };
let t = 0,
    fill = 0, // 0..1 miska
    carafe = 1, // woda w karafce 1..0.15
    tilt = 0, // 0..1 przechyłu karafki
    fingerX = null, // palec (do rysowania w układzie C)
    dropX = 192, // kropelka gracza na belce
    dropTo = 192,
    hit = false,
    onTarget = 0,
    played = 0,
    done = false,
    drops = [], // krople w powietrzu
    puddle = [], // krople na podłodze
    ripples = [],
    mk = null; // znacznik

function layout() {
    const s = Math.min(innerWidth / 384, innerHeight / 768);
    app.style.transform = `translate(-50%,-50%) scale(${s})`;
    q = Math.min(4, Math.max(1, Math.ceil(s * (window.devicePixelRatio || 1))));
    cv.width = 384 * q;
    cv.height = 768 * q;
}
addEventListener("resize", layout);

// ── znacznik: „szaleje” po całej belce ─────────────────────────────
const zoneHalf = () => PRESETS.zone[S.zone].px;
function newMarker() {
    const L = BAR.x + zoneHalf() + 4,
        R = BAR.x + BAR.w - zoneHalf() - 4;
    mk = { x: Math.random() < 0.5 ? L + 20 : R - 20, v: 0, target: rnd(L, R), speed: 150, pauseTo: 0, L, R };
    retarget(true);
}
function retarget(first) {
    const P = PRESETS.speed[S.speed];
    // nowy cel: zwykle daleko (żeby znacznik jeździł po całej belce), czasem blisko
    const far = Math.random() < 0.7;
    let tx;
    do tx = rnd(mk.L, mk.R);
    while (far && Math.abs(tx - mk.x) < (mk.R - mk.L) * 0.35);
    mk.target = tx;
    mk.speed = rnd(P.v[0], P.v[1]);
    if (!first && Math.random() < P.pause) mk.pauseTo = t + rnd(220, 520); // przystanek
}
function updateMarker(dt) {
    const P = PRESETS.speed[S.speed];
    if (t < mk.pauseTo) {
        mk.v *= 0.8;
        return;
    }
    const d = mk.target - mk.x,
        want = Math.sign(d) * Math.min(mk.speed, Math.abs(d) * 4); // hamuje przed celem
    mk.v += (want - mk.v) * Math.min(1, dt * 7);
    mk.x += mk.v * dt;
    mk.x = Math.max(mk.L, Math.min(mk.R, mk.x));
    if (Math.abs(d) < 4 || Math.random() < P.turn * dt) retarget(); // dotarł albo nagły zwrot
}

// ── pętla gry ────────────────────────────────────────────────────
function update(dt) {
    if (!done) {
        updateMarker(dt);
        played += dt;
        // kropelka idzie za rączką (lekko wygładzone, żeby nie skakała)
        dropX += (dropTo - dropX) * Math.min(1, dt * 22);
        hit = Math.abs(dropX - mk.x) <= zoneHalf();
        if (hit) onTarget += dt;
    } else hit = false;
    // karafka: przechyla się, gdy trafiasz; prostuje, gdy nie
    tilt += ((hit ? 1 : 0) - tilt) * Math.min(1, dt * (hit ? 6 : 4));
    const pour = Math.max(0, (tilt - 0.72) / 0.28); // leje dopiero, gdy woda sięga dzióbka
    if (pour > 0 && !done) {
        const rate = pour / +S.fill;
        fill = Math.min(1, fill + rate * dt);
        carafe = Math.max(0.15, 1 - fill * 0.85);
        // strumień uderza w wodę: zmarszczki i rozbryzg (część kropel ląduje na podłodze)
        const sp = spoutWorld();
        if (Math.random() < pour * dt * 14) ripples.push({ x: sp.x, t0: t });
        if (Math.random() < pour * dt * 6) {
            const side = Math.random() < 0.5 ? -1 : 1;
            drops.push({ x: sp.x, y: waterTopY(sp.x) - 4, vx: side * rnd(60, 160), vy: -rnd(150, 280), floor: FG + rnd(-24, 18) });
        }
        if (fill >= 1) finish();
    }
    for (const d of drops) {
        d.vy += 1400 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        // nad miską: spada z powrotem do wody (nie widać), obok — na podłogę
        const inBowl = d.x > BOWLPOS.x + 10 && d.x < BOWLPOS.x + BOWL.W * K_B - 10;
        if (inBowl && d.vy > 0 && d.y > waterTopY(d.x)) d.dead = true;
        else if (!inBowl && d.y >= d.floor) {
            d.dead = true;
            puddle.push({ x: d.x, y: d.floor, t0: t });
        }
    }
    drops = drops.filter((d) => !d.dead);
    ripples = ripples.filter((r) => t - r.t0 < 600);
    puddle = puddle.filter((p) => t - p.t0 < 9000);
}
function finish() {
    done = true;
    fingerX = null;
    setTimeout(() => {
        $(".cardTxt").innerHTML = `Kropelka w polu: <b>${Math.round((onTarget / Math.max(0.1, played)) * 100)}%</b> czasu · czas: <b>${played.toFixed(1)} s</b><br><small>${PRESETS.layout[S.layout]} · ${PRESETS.speed[S.speed].name.toLowerCase()} · pole ${PRESETS.zone[S.zone].name.toLowerCase()} · ${S.fill} s lania</small>`;
        $(".over").hidden = false;
    }, 700);
    $(".hint").textContent = "Brawo! Miska pełna";
}
function restart() {
    fill = 0;
    carafe = 1;
    tilt = 0;
    fingerX = null;
    pid = null;
    dropX = dropTo = 192;
    const L = L_();
    BAR.y = L.bar;
    BAR.h = L.h;
    onTarget = 0;
    played = 0;
    done = false;
    drops = [];
    puddle = [];
    ripples = [];
    newMarker();
    $(".over").hidden = true;
    $(".hint").textContent = S.layout === "C" ? "Przesuwaj palcem — kropelka w ciemne pole" : "Przesuwaj rączkę — kropelka w ciemne pole";
}

// ── geometria karafki: w spoczynku stoi na podłodze obok miski; przy laniu unosi się
// i obraca (do ok. 110°), aż dzióbek jest nad środkiem miski ──
const C_ANG = 1.92;
function carafePose() {
    const u = tilt,
        e = u * u * (3 - 2 * u), // płynnie
        a = C_ANG * Math.min(1, u * 1.08),
        rest = { x: 74, y: FG - (CARAFE.H - CARAFE.c[1] - 1) * K_C },
        // gdzie musi być środek, żeby przy pełnym przechyle dzióbek był nad miską
        bcx = BOWLPOS.x + BOWL.cx * K_B,
        sx = (CARAFE.spout[0] - CARAFE.c[0]) * K_C,
        sy = (CARAFE.spout[1] - CARAFE.c[1]) * K_C,
        c = Math.cos(C_ANG),
        s = Math.sin(C_ANG),
        pour = { x: bcx - 6 - (sx * c - sy * s), y: BOWLPOS.y - 34 - (sx * s + sy * c) };
    const lift = Math.sin(e * Math.PI) * 26; // lekki łuk w górę
    return { a, px: rest.x + (pour.x - rest.x) * e, py: rest.y + (pour.y - rest.y) * e - lift };
}
function toWorld(lx, ly) {
    // lx, ly — piksele karafki; obrót wokół środka brzucha
    const { a, px, py } = carafePose(),
        dx = (lx - CARAFE.c[0]) * K_C,
        dy = (ly - CARAFE.c[1]) * K_C,
        c = Math.cos(a),
        s = Math.sin(a);
    return { x: px + dx * c - dy * s, y: py + dx * s + dy * c };
}
function spoutWorld() {
    return toWorld(CARAFE.spout[0] + 0.5, CARAFE.spout[1]);
}

// ── woda w misce: powierzchnia (elipsa) podnosi się od dna ──
const DEPTH = 3.4;
function waterTopRow(x) {
    // wiersz (px miski) górnej krawędzi wody w kolumnie x; Infinity = brak
    const f = Math.min(0.97, fill),
        dx = x - BOWL.cx;
    if (f <= 0.01) return Infinity;
    const rs = 1 - 0.2 * (1 - f),
        a = BOWL.irx * rs;
    if (Math.abs(dx) > a) return Infinity;
    return BOWL.cy + DEPTH * (1 - f) - BOWL.iry * rs * Math.sqrt(1 - (dx / a) ** 2);
}
function waterTopY(sx) {
    const ax = Math.round((sx - BOWLPOS.x) / K_B),
        r = waterTopRow(ax);
    return BOWLPOS.y + (isFinite(r) ? r : BOWL.cy + BOWL.iry) * K_B;
}
const waterCv = pixCanvas(BOWL.W, BOWL.H);
function waterRender() {
    const g = waterCv.getContext("2d");
    g.clearRect(0, 0, BOWL.W, BOWL.H);
    const rip = ripples.map((r) => ({ ax: (r.x - BOWLPOS.x) / K_B, u: (t - r.t0) / 600 }));
    for (let y = 0; y < BOWL.H; y++)
        for (let x = 0; x < BOWL.W; x++) {
            if (!BOWL.inside(x, y)) continue;
            const top = waterTopRow(x);
            if (y + 0.5 < top) continue;
            let c = "#68b6ef";
            if (y < top + 1) c = "#3f8bd0"; // tylna krawędź (cień ścianki)
            else if (y > BOWL.cy + 1.2) c = "#86c9f6"; // przód jaśniej
            // migotanie powierzchni
            const sh = Math.sin(x * 1.7 + y * 2.3 + t / 260) + Math.sin(x * 0.9 - t / 410);
            if (sh > 1.8) c = "#d8f0ff";
            // zmarszczki od strumienia
            for (const r of rip) {
                const d = Math.hypot((x - r.ax) / 1, (y - (top + 1)) * 2.2);
                if (Math.abs(d - r.u * 6) < 0.6) c = "#d4efff";
            }
            g.fillStyle = c;
            g.fillRect(x, y, 1, 1);
        }
}

// ── rysowanie ────────────────────────────────────────────────────
function draw() {
    ctx.setTransform(q, 0, 0, q, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, 384, 768);
    const bx = BOWLPOS.x,
        by = BOWLPOS.y;
    // kałuża (krople na podłodze)
    for (const p of puddle) {
        const u = (t - p.t0) / 9000;
        ctx.globalAlpha = 0.85 * (1 - Math.max(0, u - 0.7) / 0.3);
        ctx.fillStyle = "#7cc0f0";
        ctx.fillRect(Math.round(p.x / K_B) * K_B, Math.round(p.y / K_B) * K_B, K_B, K_B / 2);
        ctx.globalAlpha = 1;
    }
    // miska: tył → woda → strumień → przód
    waterRender();
    ctx.drawImage(BOWL.back, bx, by, BOWL.W * K_B, BOWL.H * K_B);
    ctx.drawImage(waterCv, bx, by, BOWL.W * K_B, BOWL.H * K_B);
    drawStream();
    ctx.drawImage(BOWL.front, bx, by, BOWL.W * K_B, BOWL.H * K_B);
    drawCarafe();
    for (const d of drops) {
        ctx.fillStyle = "#9fd6ff";
        ctx.fillRect(Math.round(d.x / 4) * 4, Math.round(d.y / 4) * 4, 6, 6);
    }
    drawBar();
}
function drawCarafe() {
    const { a, px, py } = carafePose();
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(a);
    ctx.translate(-CARAFE.c[0] * K_C, -CARAFE.c[1] * K_C);
    // woda w karafce: zawsze pozioma (liczona w świecie), ile zostało
    const pts = CARAFE.inside.map(([x, y]) => ({ x, y, wy: toWorld(x + 0.5, y + 0.5).y }));
    pts.sort((p1, p2) => p2.wy - p1.wy);
    const n = Math.round(pts.length * carafe * 0.8),
        level = pts[Math.max(0, n - 1)]?.wy ?? Infinity;
    ctx.drawImage(CARAFE.glass, 0, 0, CARAFE.W * K_C, CARAFE.H * K_C);
    for (let i = 0; i < n; i++) {
        const p = pts[i];
        ctx.fillStyle = p.wy - level < K_C * 0.9 ? "#8fcdf7" : "#5aaae6";
        ctx.fillRect(p.x * K_C, p.y * K_C, K_C, K_C);
    }
    ctx.restore();
}
function drawStream() {
    const pour = Math.max(0, (tilt - 0.72) / 0.28);
    if (pour <= 0.02 || done) return;
    const sp = spoutWorld(),
        y1 = waterTopY(sp.x),
        w = Math.max(K_B * 0.5, K_B * 1.2 * pour);
    for (let y = sp.y; y < y1; y += K_B / 2) {
        const wob = Math.sin(y / 9 + t / 70) * 2;
        ctx.fillStyle = Math.sin(y / 5 - t / 50) > 0.6 ? "#d9f1ff" : "#7cc4f5";
        ctx.fillRect(Math.round(sp.x - w / 2 + wob), Math.round(y), Math.round(w), K_B / 2);
    }
}
function rr(X, Y, W, H, R) {
    ctx.beginPath();
    ctx.roundRect(X, Y, W, H, R);
}
function drawBar() {
    const { x, y, w, h } = BAR,
        r = h / 2,
        Ly = L_();
    // rączka pod belką (rysowana najpierw, żeby trzonek wagonika chował się pod belką)
    if (S.layout === "A") drawSlider(Ly.track);
    if (S.layout === "B") drawWagon(y + h, Ly.grip);
    if (S.layout === "C") drawPad(Ly.pad);
    // tor
    rr(x, y, w, h, r);
    ctx.fillStyle = "#ead7ad";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#c9ad78";
    ctx.stroke();
    ctx.save();
    rr(x + 4, y + 4, w - 8, h - 8, r - 4);
    ctx.clip();
    // postęp napełnienia: woda w belce od lewej (z falką na czole)
    if (fill > 0) {
        const fw = (w - 8) * fill;
        ctx.fillStyle = "#86c9f6";
        ctx.fillRect(x + 4, y + 4, fw, h - 8);
        ctx.fillStyle = "#b4e0fc";
        ctx.fillRect(x + 4, y + 4, fw, 8);
        ctx.fillStyle = "#5aaae6";
        for (let yy = y + 4; yy < y + h - 4; yy += 6) ctx.fillRect(x + fw + Math.sin(yy / 7 + t / 120) * 3, yy, 4, 6);
    }
    // ciemniejsze pole, które „ucieka” — w nim kropelka nalewa wodę
    const zh = zoneHalf();
    rr(mk.x - zh, y + 4, zh * 2, h - 8, 10);
    ctx.fillStyle = hit ? "rgba(40,120,40,0.30)" : "rgba(70,45,15,0.24)";
    ctx.fill();
    ctx.setLineDash([6, 5]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = hit ? "rgba(46,140,46,0.9)" : "rgba(90,60,25,0.45)";
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    drawDrop(dropX, y + h / 2);
}
function drawDrop(cx, cy) {
    const k = 4,
        m = [".....#.....", "....#b#....", "...#bbb#...", "..#bbbbb#..", ".#bwbbbbb#.", ".#bwbbbbb#.", ".#bbbbbbb#.", "..#bbbbb#..", "...#####..."],
        col = { "#": "#1f3a5a", b: "#4fa6ea", w: "#e6f6ff" },
        bob = hit ? Math.sin(t / 90) * 2 : 0;
    if (hit) {
        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.beginPath();
        ctx.arc(cx, cy, 22, 0, Math.PI * 2);
        ctx.fill();
    }
    const ox = Math.round(cx - (m[0].length * k) / 2),
        oy = Math.round(cy - (m.length * k) / 2 + bob);
    m.forEach((row, yy) => [...row].forEach((ch, xx) => ch !== "." && ((ctx.fillStyle = col[ch]), ctx.fillRect(ox + xx * k, oy + yy * k, k, k))));
}
// rączka: drewniany uchwyt z karbami
function grip(cx, top, w, h, arrow) {
    rr(cx - w / 2, top + 4, w, h, 14);
    ctx.fillStyle = "rgba(60,35,10,0.25)";
    ctx.fill(); // cień
    rr(cx - w / 2, top, w, h, 14);
    ctx.fillStyle = pid !== null ? "#ffe3a8" : "#fff4dc";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#a8783c";
    ctx.stroke();
    ctx.fillStyle = "#c69a5c";
    for (const dx of [-12, 0, 12]) ctx.fillRect(cx + dx - 2, top + h / 2 - 12, 4, 24);
    if (arrow) {
        ctx.fillStyle = "#a8783c";
        ctx.beginPath();
        ctx.moveTo(cx - 10, top + 1);
        ctx.lineTo(cx + 10, top + 1);
        ctx.lineTo(cx, top - 11);
        ctx.fill();
    }
}
function drawSlider(ty) {
    // A: osobny tor suwaka pod belką, rączka 1:1 pod kropelką
    rr(BAR.x + 16, ty + 22, BAR.w - 32, 14, 7);
    ctx.fillStyle = "#b8925a";
    ctx.fill();
    ctx.fillStyle = "#8d6a38";
    ctx.fillRect(BAR.x + 24, ty + 27, BAR.w - 48, 4);
    grip(dropX, ty, 64, 58, true);
}
function drawWagon(y0, gy) {
    // B: kropelka jedzie po szynie, a rączka wisi pod nią na trzonku
    ctx.fillStyle = "#a8783c";
    ctx.fillRect(dropX - 4, y0 - 6, 8, gy - y0 + 10);
    ctx.fillStyle = "#c69a5c";
    ctx.fillRect(dropX - 2, y0 - 6, 3, gy - y0 + 10);
    grip(dropX, gy, 70, 56, false);
}
function drawPad(py) {
    // C: pole do przeciągania — palec może być gdziekolwiek, kropelka rusza się o tyle, o ile palec
    rr(BAR.x, py, BAR.w, 62, 20);
    ctx.fillStyle = pid !== null ? "rgba(255,244,220,0.85)" : "rgba(255,244,220,0.6)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.strokeStyle = "#c9ad78";
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#a8783c";
    ctx.font = '800 16px "Baloo 2", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("◀   przesuwaj palcem   ▶", 192, py + 31);
    if (fingerX !== null) {
        ctx.lineWidth = 4;
        ctx.strokeStyle = "rgba(168,120,60,0.8)";
        ctx.beginPath();
        ctx.arc(fingerX, py + 31, 22, 0, Math.PI * 2);
        ctx.stroke();
    }
}

// ── wejście ──
// A, B: rączka 1:1 (kropelka dokładnie nad palcem, a palec jest niżej — belka zawsze widoczna);
// C: ruch względny — palec w dowolnym miejscu pola, kropelka przesuwa się o tyle, o ile palec (×1,4).
function pt(e) {
    const r = app.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * 384) / r.width, y: ((e.clientY - r.top) * 768) / r.height };
}
const clampX = (x) => Math.max(BAR.x + 12, Math.min(BAR.x + BAR.w - 12, x));
let pid = null,
    lastX = 0;
cv.addEventListener("pointerdown", (e) => {
    if (done) return;
    const p = pt(e);
    if (p.y < BAR.y - 40) return; // tylko dół ekranu
    pid = e.pointerId;
    cv.setPointerCapture(pid);
    lastX = p.x;
    fingerX = p.x;
    if (S.layout !== "C") dropTo = clampX(p.x);
});
cv.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pid || done) return;
    const p = pt(e);
    if (S.layout === "C") dropTo = clampX(dropTo + (p.x - lastX) * 1.4);
    else dropTo = clampX(p.x);
    lastX = fingerX = p.x;
});
const upH = (e) => {
    if (e.pointerId !== pid) return;
    pid = null;
    fingerX = null;
};
cv.addEventListener("pointerup", upH);
cv.addEventListener("pointercancel", upH);

// ── panel wyboru ─────────────────────────────────────────────────
function buildDev() {
    const box = $(".devRows");
    box.innerHTML = "";
    const rows = [
        ["layout", "Sterowanie", PRESETS.layout],
        ["speed", "Pole ucieka", Object.fromEntries(Object.entries(PRESETS.speed).map(([k, v]) => [k, v.name]))],
        ["zone", "Ciemne pole", Object.fromEntries(Object.entries(PRESETS.zone).map(([k, v]) => [k, v.name]))],
        ["fill", "Lanie do pełna", PRESETS.fill],
    ];
    for (const [key, label, opts] of rows) {
        const row = document.createElement("div");
        row.className = "opt";
        row.innerHTML = `<span>${label}</span>`;
        for (const [k, name] of Object.entries(opts)) {
            const b = document.createElement("button");
            b.textContent = name;
            b.className = S[key] === k ? "on" : "";
            b.dataset.k = key;
            b.dataset.v = k;
            b.onclick = () => {
                S[key] = k;
                saveS();
                buildDev();
            };
            row.appendChild(b);
        }
        box.appendChild(row);
    }
}
$(".gear").onclick = () => {
    buildDev();
    $(".dev").hidden = !$(".dev").hidden;
};
$(".devClose").onclick = () => {
    $(".dev").hidden = true;
    restart();
};
$(".restart").onclick = restart;
$(".again").onclick = restart;

let last = performance.now();
function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t = now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
}
layout();
restart();
requestAnimationFrame(loop);
window.__woda = { get mk() { return mk; }, get fill() { return fill; }, get tilt() { return tilt; }, get done() { return done; }, get hit() { return hit; }, get dropX() { return dropX; }, get pid() { return pid; }, BAR, LAYOUTS, S, restart };
