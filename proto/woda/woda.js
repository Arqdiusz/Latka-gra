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
    tol: { wide: { name: "Szeroki", px: 48 }, mid: { name: "Średni", px: 34 }, narrow: { name: "Wąski", px: 24 } },
    marker: { drop: "Kropla", paw: "Łapka", star: "Gwiazdka" },
    fill: { 7: "7 s", 10: "10 s", 14: "14 s" },
};
let S = { speed: "mid", tol: "mid", marker: "drop", fill: "10" };
try {
    Object.assign(S, JSON.parse(localStorage.getItem("wodaProto") || "{}"));
} catch (_) {}
const saveS = () => {
    try {
        localStorage.setItem("wodaProto", JSON.stringify(S));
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
    BAR = { x: 14, y: 640, w: 356, h: 74 };
const BOWLPOS = { x: 384 - 14 - BOWL.W * K_B, y: FG - (BOWL.bottom + 1) * K_B };
let t = 0,
    fill = 0, // 0..1 miska
    carafe = 1, // woda w karafce 1..0.15
    tilt = 0, // 0..1 przechyłu karafki
    fingerX = null,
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
const MR = 22; // promień znacznika
function newMarker() {
    const L = BAR.x + MR + 6,
        R = BAR.x + BAR.w - MR - 6;
    mk = { x: (L + R) / 2, v: 0, target: rnd(L, R), speed: 150, pauseTo: 0, L, R };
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
        hit = fingerX !== null && Math.abs(fingerX - mk.x) <= PRESETS.tol[S.tol].px;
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
        $(".cardTxt").innerHTML = `Na znaczniku: <b>${Math.round((onTarget / Math.max(0.1, played)) * 100)}%</b> czasu · czas: <b>${played.toFixed(1)} s</b><br><small>${PRESETS.speed[S.speed].name} · margines ${PRESETS.tol[S.tol].name.toLowerCase()} · ${S.fill} s lania</small>`;
        $(".over").hidden = false;
    }, 700);
    $(".hint").textContent = "Brawo! Miska pełna";
}
function restart() {
    fill = 0;
    carafe = 1;
    tilt = 0;
    fingerX = null;
    onTarget = 0;
    played = 0;
    done = false;
    drops = [];
    puddle = [];
    ripples = [];
    newMarker();
    $(".over").hidden = true;
    $(".hint").textContent = "Trzymaj palec na znaczniku";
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
            if (sh > 1.55) c = "#e3f5ff";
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
function drawBar() {
    const { x, y, w, h } = BAR,
        r = h / 2;
    const rr = (X, Y, W, H, R) => {
        ctx.beginPath();
        ctx.roundRect(X, Y, W, H, R);
    };
    // tor
    rr(x, y, w, h, r);
    ctx.fillStyle = "#e8d2a2";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#d1b988";
    ctx.stroke();
    // postęp napełnienia: woda w belce od lewej (z falką na brzegu)
    if (fill > 0) {
        ctx.save();
        rr(x + 4, y + 4, w - 8, h - 8, r - 4);
        ctx.clip();
        const fw = (w - 8) * fill;
        ctx.fillStyle = "#7cc4f5";
        ctx.fillRect(x + 4, y + 4, fw, h - 8);
        ctx.fillStyle = "#a8dbfb";
        ctx.fillRect(x + 4, y + 4, fw, 10);
        // falka na czole wody
        ctx.fillStyle = "#5aaae6";
        for (let yy = y + 4; yy < y + h - 4; yy += 6) {
            const wob = Math.sin(yy / 7 + t / 120) * 3;
            ctx.fillRect(x + 4 + fw - 4 + wob, yy, 4, 6);
        }
        ctx.restore();
    }
    // margines trafienia wokół znacznika
    const tol = PRESETS.tol[S.tol].px;
    ctx.fillStyle = hit ? "rgba(76,175,80,0.32)" : "rgba(255,255,255,0.45)";
    rr(mk.x - tol, y + 8, tol * 2, h - 16, 14);
    ctx.fill();
    // palec
    if (fingerX !== null) {
        ctx.lineWidth = 5;
        ctx.strokeStyle = hit ? "#3aa83a" : "#d9534f";
        ctx.beginPath();
        ctx.arc(fingerX, y + h / 2, 26, 0, Math.PI * 2);
        ctx.stroke();
    }
    drawMarker(mk.x, y + h / 2);
}
function drawMarker(cx, cy) {
    const k = 4; // piksel znacznika
    const shapes = {
        drop: [".....#.....", "....#b#....", "...#bbb#...", "..#bbbbb#..", ".#bwbbbbb#.", ".#bwbbbbb#.", ".#bbbbbbb#.", "..#bbbbb#..", "...#####..."],
        paw: ["..##...##..", ".#pp#.#pp#.", ".#pp#.#pp#.", "..##.#.##..", "...#ppp#...", "..#ppppp#..", "..#ppppp#..", "...#####..."],
        star: [".....#.....", "....#y#....", "....#y#....", "####yyy####", "#yyyyyyyyy#", ".##yyyyy##.", "..#yy#yy#..", ".#y#...#y#.", ".#.......#."],
    };
    const col = { "#": "#2a3a4a", b: "#4fa6ea", w: "#dff3ff", p: "#c0703a", y: "#ffd23f" },
        m = shapes[S.marker] || shapes.drop,
        bob = hit ? Math.sin(t / 90) * 2 : 0;
    const ox = Math.round(cx - (m[0].length * k) / 2),
        oy = Math.round(cy - (m.length * k) / 2 + bob);
    // poświata, gdy trafiasz
    if (hit) {
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.beginPath();
        ctx.arc(cx, cy, 28, 0, Math.PI * 2);
        ctx.fill();
    }
    m.forEach((row, yy) =>
        [...row].forEach((ch, xx) => {
            if (ch === ".") return;
            ctx.fillStyle = col[ch];
            ctx.fillRect(ox + xx * k, oy + yy * k, k, k);
        })
    );
}

// ── wejście: palec na belce (dolna część ekranu), liczy się tylko poziom ──
function pt(e) {
    const r = app.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * 384) / r.width, y: ((e.clientY - r.top) * 768) / r.height };
}
let pid = null;
cv.addEventListener("pointerdown", (e) => {
    if (done) return;
    const p = pt(e);
    if (p.y < BAR.y - 90) return; // dotyk w okolicy belki (z zapasem)
    pid = e.pointerId;
    cv.setPointerCapture(pid);
    fingerX = Math.max(BAR.x, Math.min(BAR.x + BAR.w, p.x));
});
cv.addEventListener("pointermove", (e) => {
    if (e.pointerId !== pid || done) return;
    fingerX = Math.max(BAR.x, Math.min(BAR.x + BAR.w, pt(e).x));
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
        ["speed", "Znacznik szaleje", Object.fromEntries(Object.entries(PRESETS.speed).map(([k, v]) => [k, v.name]))],
        ["tol", "Margines błędu", Object.fromEntries(Object.entries(PRESETS.tol).map(([k, v]) => [k, v.name]))],
        ["marker", "Znacznik", PRESETS.marker],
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
window.__woda = { get mk() { return mk; }, get fill() { return fill; }, get tilt() { return tilt; }, get done() { return done; }, get hit() { return hit; }, BAR, S, restart };
