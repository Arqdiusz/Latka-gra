"use strict";
// ═══════════════════════════════════════════════════════════════
// PICIE „Woda dla pieska” (REGULY §88): mini gra + piesek pije w kuchni.
// „Napój” → piesek biegnie do kuchni → nakładka .waterFull: niebieska miska z kropelką, szklana
// karafka, u góry belka z wodą (postęp) i uciekającym ciemnym polem, na dole suwak z rączką.
// Kropelka na belce jest dokładnie nad rączką — gdy jest w ciemnym polu, karafka się przechyla
// i leje; zgubione pole = karafka wraca (bez kary). Pełna miska → kuchnia: czary-mary (gwiazdki),
// miska pojawia się pod pyskiem, piesek pije, gwiazdki — miska znika, 2–4 serduszka nad głową.
// Picie w kuchni w dwóch wersjach do wyboru (DEV „Picie: …”, localStorage latkaDrink):
//   "feed" — piesek z klatek jedzenia (warstwy, js/minigame-feed.js → feedDog) + niebieska miska
//            z wodą i języczek, który chłepcze wodę;
//   "game" — dawne klatki picia z arkusza a01 (miska wrysowana: 5–6 siedząc, 11–12, 58 krople).
// Prototyp mechaniki: proto/woda/ (§85–§87).
// ═══════════════════════════════════════════════════════════════
(() => {
    const root = $(".waterFull");
    if (!root) return;
    const Q = (s) => root.querySelector(s),
        cv = Q(".wtCv"),
        wx = cv.getContext("2d");
    const rnd = (a, b) => a + Math.random() * (b - a);
    function pixCanvas(w, h) {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        return c;
    }
    function addOutline(c) {
        const g = c.getContext("2d"),
            d = g.getImageData(0, 0, c.width, c.height),
            W = c.width,
            H = c.height,
            a = (x, y) => x >= 0 && y >= 0 && x < W && y < H && d.data[(y * W + x) * 4 + 3] > 0,
            ring = [];
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!a(x, y) && (a(x - 1, y) || a(x + 1, y) || a(x, y - 1) || a(x, y + 1))) ring.push([x, y]);
        g.fillStyle = "#000";
        for (const [x, y] of ring) g.fillRect(x, y, 1, 1);
    }

    // ── niebieska miska z kropelką (ten sam kształt co miska na karmę) — ta sama w mini grze i przy piciu
    function makeBowl(o) {
        const { W, H, cx, cy, rx, ry, irx, iry, body, drop, depth, taper = 0.1 } = o;
        const full = pixCanvas(W, H),
            g = full.getContext("2d");
        const inside = (x, y) => ((x - cx) / irx) ** 2 + ((y - cy) / iry) ** 2 <= 1;
        for (let y = 0; y < H; y++)
            for (let x = 0; x < W; x++) {
                const dx = x - cx,
                    yb = y - cy,
                    hw = rx + Math.max(0, yb) * taper,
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
        const px = Math.round(cx),
            py = Math.floor(cy + drop.dy);
        g.fillStyle = "#d6efff";
        for (const [ox, oy] of drop.px) g.fillRect(px + ox, py + oy, 1, 1);
        g.fillStyle = "#ffffff";
        g.fillRect(px + drop.hi[0], py + drop.hi[1], 1, 1);
        addOutline(full);
        // warstwy: tył (z wnętrzem) i przód (ścianka) — między nimi woda i pyszczek
        const split = Math.ceil(cy),
            back = pixCanvas(W, H),
            front = pixCanvas(W, H),
            d = g.getImageData(0, 0, W, H),
            bd = back.getContext("2d").createImageData(W, H),
            fd = front.getContext("2d").createImageData(W, H);
        let bottom = 0;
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
        return { W, H, cx, cy, irx, iry, back, front, bottom, inside, depth, waterCv: pixCanvas(W, H) };
    }
    const BOWL = makeBowl({
            W: 23, H: 21, cx: 11, cy: 8.5, rx: 9.6, ry: 3.2, irx: 7.8, iry: 2.2, body: 6.2, depth: 3.4,
            drop: { dy: 2.6, px: [[0, 0], [-1, 1], [0, 1], [1, 1], [-2, 2], [-1, 2], [0, 2], [1, 2], [2, 2], [-1, 3], [0, 3], [1, 3]], hi: [-1, 2] },
        });

    // woda w misce: lustro (elipsa) podnosi się od przedniego brzegu do pełnej elipsy
    function waterTopRow(x, lvl, B = BOWL) {
        const f = Math.min(0.97, lvl),
            dx = x - B.cx;
        if (f <= 0.01) return Infinity;
        const rs = 1 - 0.2 * (1 - f),
            a = B.irx * rs;
        if (Math.abs(dx) > a) return Infinity;
        return B.cy + B.depth * (1 - f) - B.iry * rs * Math.sqrt(1 - (dx / a) ** 2);
    }
    // rip: [{ax (kolumna miski), u (0..1)}]
    function waterRender(lvl, rip, now, B = BOWL) {
        const g = B.waterCv.getContext("2d");
        g.clearRect(0, 0, B.W, B.H);
        for (let y = 0; y < B.H; y++)
            for (let x = 0; x < B.W; x++) {
                if (!B.inside(x, y)) continue;
                const top = waterTopRow(x, lvl, B);
                if (y + 0.5 < top) continue;
                let c = "#68b6ef";
                if (y < top + 1) c = "#3f8bd0";
                else if (y > B.cy + 1.2) c = "#86c9f6";
                if (Math.sin(x * 1.7 + y * 2.3 + now / 260) + Math.sin(x * 0.9 - now / 410) > 1.8) c = "#d8f0ff";
                for (const r of rip) if (Math.abs(Math.hypot(x - r.ax, (y - (top + 1)) * 2.2) - r.u * 6) < 0.6) c = "#d4efff";
                g.fillStyle = c;
                g.fillRect(x, y, 1, 1);
            }
        return B.waterCv;
    }

    // ── karafka (szklana, brzuchata, dzióbek w prawo) ──
    const CARAFE = (() => {
        const W = 16,
            H = 26,
            R = { 1: [5, 11], 2: [5, 10], 3: [6, 9], 4: [6, 9], 5: [6, 9], 6: [6, 9], 7: [6, 9], 8: [5, 10], 9: [4, 11], 10: [3, 12], 11: [2, 13], 21: [2, 13], 22: [3, 12], 23: [4, 11], 24: [5, 10] };
        for (let y = 12; y <= 20; y++) R[y] = [1, 14];
        const glass = pixCanvas(W, H),
            g = glass.getContext("2d"),
            inside = [];
        for (let y = 1; y <= 24; y++) {
            const [a, b] = R[y];
            for (let x = a; x <= b; x++) {
                const edge = x === a || x === b || y === 24;
                g.fillStyle = edge ? "rgba(178,222,244,0.95)" : "rgba(222,244,255,0.42)";
                if ((x === a + 1 && y > 10 && y < 21) || (x === a + 2 && y > 12 && y < 16)) g.fillStyle = "rgba(255,255,255,0.95)";
                g.fillRect(x, y, 1, 1);
                if (y >= 2 && x > a && x < b) inside.push([x, y]);
            }
        }
        g.fillStyle = "rgba(178,222,244,0.95)";
        g.fillRect(12, 1, 1, 1);
        addOutline(glass);
        return { W, H, glass, inside, spout: [12.5, 1.5], c: [8, 13] };
    })();

    // ── mini gra ──────────────────────────────────────────────────
    const K_B = 8,
        K_C = 7,
        FG = 600,
        BAR = { x: 14, y: 80, w: 356, h: 54 }, // belka u góry (pod paskiem tytułu)
        TRACK = 690, // suwak z rączką na dole
        ZONE = 38, // pół szerokości ciemnego pola
        SPEED = { v: [110, 240], turn: 0.75, pause: 0.15 },
        FILL_S = 10, // s lania do pełna
        BOWLPOS = { x: 384 - 14 - BOWL.W * K_B, y: FG - (BOWL.bottom + 1) * K_B },
        C_ANG = 1.92;
    let q = 1,
        scene = "off", // off | fill | done | toDrink
        t = 0,
        raf = 0,
        fill = 0,
        carafe = 1,
        tilt = 0,
        dropX = 192,
        dropTo = 192,
        hit = false,
        pid = null,
        drops = [],
        puddle = [],
        ripples = [],
        mk = null,
        // nagroda za równe prowadzenie: im dłużej kropelka w polu, tym szybciej się nalewa (×1,5 → ×2 → ×2,5);
        // krótkie zgubienie pola (do COMBO.grace s) nie kasuje przyspieszenia
        streak = 0,
        miss = 0,
        combo = 0,
        comboAt = 0,
        stars = [];
    const COMBO = { step: 1.4, max: 3, add: 0.5, grace: 0.6 },
        COMBO_TXT = ["", "Super! Szybciej ×1,5", "Ekstra! ×2", "Mistrz! ×2,5"],
        HINT = "Przesuwaj rączkę — kropelka w ciemne pole";

    function wtLayout() {
        const r = root.getBoundingClientRect(),
            s = r.width / 384 || 1;
        q = Math.min(4, Math.max(1, Math.ceil(s * (window.devicePixelRatio || 1))));
        if (cv.width !== 384 * q) {
            cv.width = 384 * q;
            cv.height = 768 * q;
        }
    }
    function newZone() {
        const L = BAR.x + ZONE + 4,
            R = BAR.x + BAR.w - ZONE - 4;
        mk = { x: Math.random() < 0.5 ? L + 20 : R - 20, v: 0, target: 0, speed: 150, pauseTo: 0, L, R };
        retarget(true);
    }
    function retarget(first) {
        const far = Math.random() < 0.7;
        let tx;
        do tx = rnd(mk.L, mk.R);
        while (far && Math.abs(tx - mk.x) < (mk.R - mk.L) * 0.35);
        mk.target = tx;
        mk.speed = rnd(SPEED.v[0], SPEED.v[1]);
        if (!first && Math.random() < SPEED.pause) mk.pauseTo = t + rnd(220, 520);
    }
    function updateZone(dt) {
        if (t < mk.pauseTo) {
            mk.v *= 0.8;
            return;
        }
        const d = mk.target - mk.x,
            want = Math.sign(d) * Math.min(mk.speed, Math.abs(d) * 4);
        mk.v += (want - mk.v) * Math.min(1, dt * 7);
        mk.x = Math.max(mk.L, Math.min(mk.R, mk.x + mk.v * dt));
        if (Math.abs(d) < 4 || Math.random() < SPEED.turn * dt) retarget();
    }
    function carafePose() {
        const u = tilt,
            e = u * u * (3 - 2 * u),
            a = C_ANG * Math.min(1, u * 1.08),
            rest = { x: 74, y: FG - (CARAFE.H - CARAFE.c[1] - 1) * K_C },
            bcx = BOWLPOS.x + BOWL.cx * K_B,
            sx = (CARAFE.spout[0] - CARAFE.c[0]) * K_C,
            sy = (CARAFE.spout[1] - CARAFE.c[1]) * K_C,
            c = Math.cos(C_ANG),
            s = Math.sin(C_ANG),
            pour = { x: bcx - 6 - (sx * c - sy * s), y: BOWLPOS.y - 34 - (sx * s + sy * c) },
            lift = Math.sin(e * Math.PI) * 26;
        return { a, px: rest.x + (pour.x - rest.x) * e, py: rest.y + (pour.y - rest.y) * e - lift };
    }
    function toWorld(lx, ly) {
        const { a, px, py } = carafePose(),
            dx = (lx - CARAFE.c[0]) * K_C,
            dy = (ly - CARAFE.c[1]) * K_C,
            c = Math.cos(a),
            s = Math.sin(a);
        return { x: px + dx * c - dy * s, y: py + dx * s + dy * c };
    }
    const spoutWorld = () => toWorld(CARAFE.spout[0] + 0.5, CARAFE.spout[1]);
    function waterTopY(sx) {
        const r = waterTopRow(Math.round((sx - BOWLPOS.x) / K_B), fill);
        return BOWLPOS.y + (isFinite(r) ? r : BOWL.cy + BOWL.iry) * K_B;
    }
    const pourAmt = () => Math.max(0, (tilt - 0.72) / 0.28); // leje dopiero, gdy woda sięga dzióbka

    function wtUpdate(dt) {
        if (scene === "fill") {
            updateZone(dt);
            dropX += (dropTo - dropX) * Math.min(1, dt * 22);
            hit = Math.abs(dropX - mk.x) <= ZONE;
            if (hit) {
                streak += dt;
                miss = 0;
            } else if ((miss += dt) > COMBO.grace) streak = 0;
            const lv = Math.min(COMBO.max, Math.floor(streak / COMBO.step));
            if (lv > combo) comboUp(lv);
            else if (lv < combo) {
                combo = lv;
                hint(HINT);
            }
        } else hit = false;
        tilt += ((hit ? 1 : 0) - tilt) * Math.min(1, dt * (hit ? 6 : 4));
        const pour = pourAmt();
        if (pour > 0 && scene === "fill") {
            fill = Math.min(1, fill + (pour / FILL_S) * (1 + combo * COMBO.add) * dt);
            carafe = Math.max(0.15, 1 - fill * 0.85);
            sfx("water");
            const sp = spoutWorld();
            if (Math.random() < pour * dt * 14) ripples.push({ x: sp.x, t0: t });
            if (Math.random() < pour * dt * 6) {
                const side = Math.random() < 0.5 ? -1 : 1;
                drops.push({ x: sp.x, y: waterTopY(sp.x) - 4, vx: side * rnd(60, 160), vy: -rnd(150, 280), floor: FG + rnd(-24, 18) });
            }
            if (fill >= 1) wtFull();
        }
        for (const d of drops) {
            d.vy += 1400 * dt;
            d.x += d.vx * dt;
            d.y += d.vy * dt;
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
        stars = stars.filter((p) => t - p.t0 < 650);
    }
    function comboUp(lv) {
        combo = lv;
        comboAt = t;
        sfx("good");
        hint(COMBO_TXT[lv]);
        // gwiazdki równo dookoła kropelki (każda w swoją stronę, nie nakładają się), co druga mniejsza
        const n = 5 + lv,
            a0 = rnd(0, Math.PI * 2);
        stars = [];
        for (let i = 0; i < n; i++) stars.push({ a: a0 + (i / n) * Math.PI * 2, r: i % 2 ? 46 : 60, t0: t + i * 25, big: i % 2 === 0 });
    }

    function rr(X, Y, W2, H2, R2) {
        wx.beginPath();
        wx.roundRect(X, Y, W2, H2, R2);
    }
    function wtDraw() {
        wx.setTransform(q, 0, 0, q, 0, 0);
        wx.imageSmoothingEnabled = false;
        wx.clearRect(0, 0, 384, 768);
        for (const p of puddle) {
            const u = (t - p.t0) / 9000;
            wx.globalAlpha = 0.85 * (1 - Math.max(0, u - 0.7) / 0.3);
            wx.fillStyle = "#7cc0f0";
            wx.fillRect(Math.round(p.x / K_B) * K_B, Math.round(p.y / K_B) * K_B, K_B, K_B / 2);
            wx.globalAlpha = 1;
        }
        const bx = BOWLPOS.x,
            by = BOWLPOS.y,
            rip = ripples.map((r) => ({ ax: (r.x - bx) / K_B, u: (t - r.t0) / 600 }));
        wx.drawImage(BOWL.back, bx, by, BOWL.W * K_B, BOWL.H * K_B);
        wx.drawImage(waterRender(fill, rip, t), bx, by, BOWL.W * K_B, BOWL.H * K_B);
        drawStream();
        wx.drawImage(BOWL.front, bx, by, BOWL.W * K_B, BOWL.H * K_B);
        drawCarafe();
        wx.fillStyle = "#9fd6ff";
        for (const d of drops) wx.fillRect(Math.round(d.x / 4) * 4, Math.round(d.y / 4) * 4, 6, 6);
        drawBar();
        drawSlider();
    }
    function drawCarafe() {
        const { a, px, py } = carafePose();
        wx.save();
        wx.translate(px, py);
        wx.rotate(a);
        wx.translate(-CARAFE.c[0] * K_C, -CARAFE.c[1] * K_C);
        // woda w karafce zawsze pozioma (liczona w świecie)
        const pts = CARAFE.inside.map(([x, y]) => ({ x, y, wy: toWorld(x + 0.5, y + 0.5).y }));
        pts.sort((p1, p2) => p2.wy - p1.wy);
        const n = Math.round(pts.length * carafe * 0.8),
            level = pts[Math.max(0, n - 1)]?.wy ?? Infinity;
        wx.drawImage(CARAFE.glass, 0, 0, CARAFE.W * K_C, CARAFE.H * K_C);
        for (let i = 0; i < n; i++) {
            const p = pts[i];
            wx.fillStyle = p.wy - level < K_C * 0.9 ? "#8fcdf7" : "#5aaae6";
            wx.fillRect(p.x * K_C, p.y * K_C, K_C, K_C);
        }
        wx.restore();
    }
    function drawStream() {
        const pour = pourAmt();
        if (pour <= 0.02 || scene !== "fill") return;
        const sp = spoutWorld(),
            y1 = waterTopY(sp.x),
            w = Math.max(K_B * 0.5, K_B * 1.2 * pour * (1 + combo * 0.25)); // przy przyspieszeniu grubszy strumień
        for (let y = sp.y; y < y1; y += K_B / 2) {
            wx.fillStyle = Math.sin(y / 5 - t / 50) > 0.6 ? "#d9f1ff" : "#7cc4f5";
            wx.fillRect(Math.round(sp.x - w / 2 + Math.sin(y / 9 + t / 70) * 2), Math.round(y), Math.round(w), K_B / 2);
        }
    }
    function drawBar() {
        const { x, y, w, h } = BAR,
            r = h / 2;
        rr(x, y, w, h, r);
        wx.fillStyle = "#ead7ad";
        wx.fill();
        wx.lineWidth = 4;
        wx.strokeStyle = "#c9ad78";
        wx.stroke();
        wx.save();
        rr(x + 4, y + 4, w - 8, h - 8, r - 4);
        wx.clip();
        if (fill > 0) {
            const fw = (w - 8) * fill;
            wx.fillStyle = "#86c9f6";
            wx.fillRect(x + 4, y + 4, fw, h - 8);
            wx.fillStyle = "#b4e0fc";
            wx.fillRect(x + 4, y + 4, fw, 8);
            wx.fillStyle = "#5aaae6";
            for (let yy = y + 4; yy < y + h - 4; yy += 6) wx.fillRect(x + fw + Math.sin(yy / 7 + t / 120) * 3, yy, 4, 6);
        }
        if (mk) {
            rr(mk.x - ZONE, y + 4, ZONE * 2, h - 8, 10);
            wx.fillStyle = hit ? "rgba(40,120,40,0.30)" : "rgba(70,45,15,0.24)";
            wx.fill();
            wx.setLineDash([6, 5]);
            wx.lineWidth = 3;
            wx.strokeStyle = hit ? "rgba(46,140,46,0.9)" : "rgba(90,60,25,0.45)";
            wx.stroke();
            wx.setLineDash([]);
        }
        wx.restore();
        // kropelka gracza
        const k = 4,
            m = [".....#.....", "....#b#....", "...#bbb#...", "..#bbbbb#..", ".#bwbbbbb#.", ".#bwbbbbb#.", ".#bbbbbbb#.", "..#bbbbb#..", "...#####..."],
            col = { "#": "#1f3a5a", b: "#4fa6ea", w: "#e6f6ff" },
            cy = y + h / 2,
            bob = hit ? Math.sin(t / 90) * 2 : 0;
        if (hit) {
            wx.fillStyle = "rgba(255,255,255,0.6)";
            wx.beginPath();
            wx.arc(dropX, cy, 22, 0, Math.PI * 2);
            wx.fill();
        }
        const ox = Math.round(dropX - (m[0].length * k) / 2),
            oy = Math.round(cy - (m.length * k) / 2 + bob);
        m.forEach((row, yy) => [...row].forEach((ch, xx) => ch !== "." && ((wx.fillStyle = col[ch]), wx.fillRect(ox + xx * k, oy + yy * k, k, k))));
        // gwiazdki przy wejściu na wyższy poziom: rozlatują się równo od kropelki, mrugają i gasną
        for (const p of stars) {
            const u = (t - p.t0) / 650;
            if (u < 0) continue;
            const e = 1 - (1 - u) * (1 - u),
                rr2 = 22 + (p.r - 22) * e, // startują już poza kropelką
                px = Math.round(dropX + Math.cos(p.a) * rr2),
                py = Math.round(cy + Math.sin(p.a) * rr2 * 0.7),
                k2 = (p.big ? 3 : 2) * (u < 0.25 ? 0.6 + u * 1.6 : 1);
            wx.globalAlpha = u > 0.6 ? 1 - (u - 0.6) / 0.4 : 1;
            drawSpark(px, py, Math.max(1, Math.round(k2)));
            wx.globalAlpha = 1;
        }
        // znaczek przyspieszenia przy kropelce (miga, gdy pole na chwilę zgubione)
        if (combo > 0 && !(miss > 0 && Math.floor(t / 120) % 2)) {
            const pop = Math.max(0, 1 - (t - comboAt) / 250),
                txt = ["", "×1,5", "×2", "×2,5"][combo],
                bw = 46 + pop * 8,
                bx = Math.max(BAR.x + 4, Math.min(BAR.x + BAR.w - bw - 4, dropX + 18)),
                by = y - 8 - pop * 3;
            rr(bx, by, bw, 22, 11);
            wx.fillStyle = "#ffcf3f";
            wx.fill();
            wx.lineWidth = 3;
            wx.strokeStyle = "#c9861a";
            wx.stroke();
            wx.fillStyle = "#6a3d0a";
            wx.font = '800 15px "Baloo 2", sans-serif';
            wx.textAlign = "center";
            wx.textBaseline = "middle";
            wx.fillText(txt, bx + bw / 2, by + 12);
        }
    }
    // pikselowa gwiazdka (4 ramiona, jasny środek) — piksel k
    const SPARK = ["...y...", "...y...", "..yyy..", "yyywyyy", "..yyy..", "...y...", "...y..."];
    function drawSpark(cx, cy, k) {
        const o = (SPARK.length * k) / 2;
        SPARK.forEach((row, yy) =>
            [...row].forEach((ch, xx) => {
                if (ch === ".") return;
                wx.fillStyle = ch === "w" ? "#ffffff" : "#ffd23f";
                wx.fillRect(Math.round(cx - o + xx * k), Math.round(cy - o + yy * k), k, k);
            })
        );
    }
    function drawSlider() {
        const ty = TRACK;
        rr(BAR.x + 16, ty + 22, BAR.w - 32, 14, 7);
        wx.fillStyle = "#b8925a";
        wx.fill();
        wx.fillStyle = "#8d6a38";
        wx.fillRect(BAR.x + 24, ty + 27, BAR.w - 48, 4);
        const cx = dropX,
            w = 64,
            h = 58;
        rr(cx - w / 2, ty + 4, w, h, 14);
        wx.fillStyle = "rgba(60,35,10,0.25)";
        wx.fill();
        rr(cx - w / 2, ty, w, h, 14);
        wx.fillStyle = pid !== null ? "#ffe3a8" : "#fff4dc";
        wx.fill();
        wx.lineWidth = 4;
        wx.strokeStyle = "#a8783c";
        wx.stroke();
        wx.fillStyle = "#c69a5c";
        for (const dx of [-12, 0, 12]) wx.fillRect(cx + dx - 2, ty + h / 2 - 12, 4, 24);
        wx.fillStyle = "#a8783c";
        wx.beginPath();
        wx.moveTo(cx - 10, ty + 1);
        wx.lineTo(cx + 10, ty + 1);
        wx.lineTo(cx, ty - 11);
        wx.fill();
    }

    // wejście: rączka suwaka 1:1, dotyk tylko w dolnej części ekranu
    function pt(e) {
        const r = root.getBoundingClientRect();
        return { x: ((e.clientX - r.left) * 384) / r.width, y: ((e.clientY - r.top) * 768) / r.height };
    }
    const clampX = (v) => Math.max(BAR.x + 12, Math.min(BAR.x + BAR.w - 12, v));
    cv.addEventListener("pointerdown", (e) => {
        if (scene !== "fill") return;
        const p = pt(e);
        if (p.y < TRACK - 110) return;
        pid = e.pointerId;
        cv.setPointerCapture(pid);
        dropTo = clampX(p.x);
    });
    cv.addEventListener("pointermove", (e) => {
        if (e.pointerId !== pid || scene !== "fill") return;
        dropTo = clampX(pt(e).x);
    });
    const up = (e) => {
        if (e.pointerId === pid) pid = null;
    };
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    Q(".waterClose").onclick = () => waterLeave();

    function hint(s) {
        Q(".wtHint").textContent = s;
    }
    function wtLoop(now) {
        if (scene === "off") return;
        const dt = Math.min(0.05, (now - (wtLoop.last || now)) / 1000);
        wtLoop.last = now;
        t = now;
        wtUpdate(dt);
        wtDraw();
        raf = requestAnimationFrame(wtLoop);
    }
    // „Napój” (activity("water") po dobiegnięciu do kuchni)
    window.waterOpen = function () {
        phase = "water";
        stage = "water-game";
        bubble = null;
        startQueue([{ sheet: "a01", anim: 16, time: 600000 }]);
        locks();
        root.hidden = false;
        wtLayout();
        scene = "fill";
        fill = 0;
        carafe = 1;
        tilt = 0;
        dropX = dropTo = 192;
        pid = null;
        drops = [];
        puddle = [];
        ripples = [];
        newZone();
        streak = miss = combo = 0;
        stars = [];
        hint(HINT);
        cancelAnimationFrame(raf);
        wtLoop.last = 0;
        raf = requestAnimationFrame(wtLoop);
    };
    function wtClose() {
        scene = "off";
        cancelAnimationFrame(raf);
        root.hidden = true;
        pid = null;
    }
    // ✕: wyjście bez picia — piesek dalej spragniony
    function waterLeave() {
        if (scene === "off" || scene === "toDrink") return;
        wtClose();
        const grace = clock + 4000;
        nextMoleSpawn = Math.max(nextMoleSpawn, grace);
        nextAmbientSpawn = Math.max(nextAmbientSpawn, grace);
        nextButterfly = Math.max(nextButterfly, grace);
        idle(16);
    }
    function wtFull() {
        scene = "done";
        hint("Brawo! Miska pełna");
        sfx("pair");
        setTimeout(() => {
            if (scene !== "done") return;
            scene = "toDrink";
            wtClose();
            drinkBegin();
        }, 1100);
    }
    window.waterStop = () => {
        if (scene === "fill" || scene === "done") wtClose();
    };

    // ── picie w kuchni ────────────────────────────────────────────
    // domyślnie „game”: dawna animacja picia (a01) z miską z mini gry; „feed” — piesek z klatek jedzenia
    const variant = () => {
        try {
            return localStorage.getItem("latkaDrink") === "feed" ? "feed" : "game";
        } catch (_) {
            return "game";
        }
    };
    let dr = null,
        gd = null; // stan picia w wersji „game”
    function drinkEnd() {
        if (ACTION_EFFECTS.water) {
            changeNeeds(ACTION_EFFECTS.water);
            save();
        }
        dr = null;
        gd = null;
        if (typeof heartsUp === "function") heartsUp();
        bubble = null;
        nextBubble = Math.max(nextBubble, clock + 4000);
        if (typeof nextWishBubble !== "undefined") nextWishBubble = Math.max(nextWishBubble, clock + 6000);
    }
    function drinkBegin() {
        pending = "water";
        phase = "activity";
        stage = "water-drink";
        left = false; // przy misce zawsze w prawo
        locks();
        if (variant() === "game" || typeof feedDog === "undefined") return startQueue(gameFramesQueue());
        startQueue([
            {
                sheet: "a01",
                anim: 16,
                facing: false,
                time: 600000,
                onStart: () => startDrink(),
                update: () => {
                    if (dr && dr.phase === "end" && segment) segment.time = Math.max(1, clock - segment.started);
                },
                onEnd: drinkEnd,
            },
        ]);
    }

    // wersja „game”: dawne klatki picia z arkusza a01 (5–6 siedząc, 11–12 stojąc, 58 krople), z których
    // usunięto wrysowaną miskę (assets/sprites/drink/, source/drink/oczysc-klatki.py) — w to samo miejsce
    // rysujemy TĘ SAMĄ niebieską miskę co w mini grze (BOWL, tylko mniejszą) z wodą, która ubywa przy chłeptaniu
    const OLD = { cx: 99.5, bottom: 107.5, rim: 85, tongue: [97, 85], mouth: [96, 60], open: [99, 62] }; // piksele komórki 128 px
    const ART = 2.65, // piksel rysunku pieska = 2,65 px arkusza
        BK = 1.95; // piksel miski = 1,95 px arkusza — miska zajmuje miejsce dawnej (ok. 45 × 27 px komórki)
    function a01Point(px, py) {
        const g = geometry();
        return { x: x * W + (left ? -1 : 1) * ((px - g.w / 2) * g.s + g.o.x * BASE), y: GROUND + jumpY + (py - g.g) * g.s + g.o.y * BASE, k: ART * g.s };
    }
    function smallBowl() {
        const p = a01Point(OLD.cx, OLD.bottom),
            k = (p.k / ART) * BK;
        return { x: Math.round(p.x - (BOWL.cx + 0.5) * k), y: Math.round(p.y - (BOWL.bottom + 1) * k), k, w: BOWL.W * k, h: BOWL.H * k };
    }
    function gDrop(cellPt, n, spread) {
        const p = a01Point(cellPt[0], cellPt[1]);
        for (let i = 0; i < n; i++) {
            const side = spread ? (i % 2 ? 1 : -1) : 0;
            gd.drops.push({
                x: p.x + rnd(-3, 3),
                y: p.y,
                vx: spread ? side * rnd(80, 200) : rnd(-20, 30),
                vy: spread ? -rnd(130, 250) : rnd(-30, 10),
                floor: GROUND + rnd(-2, 14),
            });
        }
    }
    function gameFramesQueue() {
        const burst = () => {
            const b = smallBowl();
            sparkleBurst(b.x + b.w / 2, b.y + b.h * 0.45, SPARKLE_BIG, 0, true);
            sfx("magic");
        };
        let lastF = 0;
        // przy każdym chłepnięciu (klatka 6, języczek w wodzie): plum, zmarszczka, woda ubywa,
        // kropelki pryskają w lewo i w prawo; stojąc (12) z pyszczka kapią kropelki
        const onFrame = () => {
            const f = currentFrame();
            if (f !== lastF && gd) {
                if (f === 6) {
                    sfx("lap");
                    gd.laps++;
                    gd.level = Math.max(0.8, 1 - gd.laps * 0.035); // ubywa po trochu — lustro wody zostaje pod języczkiem
                    gd.ripples.push({ ax: BOWL.cx + (OLD.tongue[0] - OLD.cx) / BK, t0: clock });
                    gDrop(OLD.tongue, Math.random() < 0.5 ? 2 : 4, true);
                }
                if (f === 12) gDrop(OLD.mouth, 2, false);
                // otwiera pyszczek (65) — kropelki lecą z pyska na boki
                if (f === 65) gDrop(OLD.open, Math.random() < 0.5 ? 3 : 4, true);
            }
            lastF = f;
        };
        return [
            {
                sheet: "a01",
                frames: [63],
                tempo: 200,
                time: 200,
                facing: false,
                onStart: () => {
                    gd = { bowlOn: false, level: 1, laps: 0, drops: [], puddle: [], ripples: [] };
                    burst(); // błysk — miska pojawia się w szczycie
                },
            },
            { sheet: "a01", frames: [5], tempo: 500, time: 500, onStart: () => gd && (gd.bowlOn = true) },
            { sheet: "a01", frames: [5, 6], tempo: 240, time: 240 * 12, update: onFrame },
            { sheet: "a01", frames: [11, 12, 11], tempo: 260, time: 260 * 3, update: onFrame },
            // podniesiony łeb: otwiera i zamyka pyszczek (65 ↔ 63), z pyska lecą kropelki
            { sheet: "a01", frames: [65, 63, 65, 63], tempo: 240, time: 240 * 4, update: onFrame },
            {
                sheet: "a01",
                frames: [12],
                tempo: 200,
                time: 200,
                onStart: () => {
                    burst(); // błysk — miska i kałużki znikają
                    if (gd) gd.puddle.slice(0, 5).forEach((p, i) => sparkleBurst(p.x, p.y, SPARKLE_PAW, 40 + i * 50));
                },
            },
            { sheet: "a01", frames: [58], tempo: 700, time: 700, onStart: () => gd && ((gd.bowlOn = false), (gd.puddle = [])) },
            { sheet: "a01", frames: [63], tempo: 300, time: 300, onEnd: drinkEnd },
        ];
    }
    function gameSceneDraw(c) {
        const dt = Math.min(0.06, (clock - (gameSceneDraw.last || clock)) / 1000);
        gameSceneDraw.last = clock;
        const b = gd.bowlOn ? smallBowl() : null;
        for (const d of gd.drops) {
            d.vy += 1500 * dt;
            d.x += d.vx * dt;
            d.y += d.vy * dt;
            const inBowl = b && d.x > b.x + b.k && d.x < b.x + b.w - b.k && d.y < b.y + (BOWL.cy + 1.5) * b.k;
            if (d.vy > 0 && inBowl && d.y > b.y + BOWL.cy * b.k) d.dead = true;
            else if (d.y >= d.floor) {
                d.dead = true;
                if (gd.bowlOn && gd.puddle.length < 8) gd.puddle.push({ x: d.x, y: d.floor });
            }
        }
        gd.drops = gd.drops.filter((d) => !d.dead);
        gd.ripples = gd.ripples.filter((r) => clock - r.t0 < 600);
        c.save();
        c.imageSmoothingEnabled = false;
        const K = ART * geometry().s;
        c.fillStyle = "#7cc0f0";
        for (const p of gd.puddle) c.fillRect(Math.round(p.x), Math.round(p.y), Math.round(K), Math.round(K / 2));
        c.restore();
        if (!dogHidden) drawDog(c);
        if (b) {
            const im = (cv2) => c.drawImage(cv2, b.x, b.y, b.w, b.h);
            c.save();
            c.imageSmoothingEnabled = false;
            im(BOWL.back);
            im(waterRender(gd.level, gd.ripples.map((r) => ({ ax: r.ax, u: (clock - r.t0) / 600 })), clock, BOWL));
            c.restore();
            // to, co w dawnej klatce było nad wrysowaną miską (pyszczek, języczek), jest przed tylnym brzegiem
            const rim = a01Point(0, OLD.rim).y;
            c.save();
            c.beginPath();
            c.rect(b.x - 8, rim - 300, b.w + 16, 300);
            c.clip();
            if (!dogHidden) drawDog(c);
            c.restore();
            c.save();
            c.imageSmoothingEnabled = false;
            im(BOWL.front);
            c.restore();
        }
        c.fillStyle = "#9fd6ff";
        for (const d of gd.drops) c.fillRect(Math.round(d.x), Math.round(d.y), Math.round(K), Math.round(K));
        return true;
    }
    // klatki 5, 6, 11, 12 bez wrysowanej miski podmieniamy w arkuszu a01 zaraz po wczytaniu gry
    {
        const ims = {};
        Promise.all(
            [5, 6, 11, 12].map(
                (f) =>
                    new Promise((ok) => {
                        const im = new Image();
                        im.onload = () => ok((ims[f] = im));
                        im.onerror = () => ok();
                        im.src = "assets/sprites/drink/a01-" + f + ".png";
                    })
            )
        ).then(() => {
            const wait = setInterval(() => {
                if (typeof cells === "undefined" || !loaded || !cells.a01 || !cells.a01[11]) return;
                clearInterval(wait);
                for (const f of [5, 6, 11, 12]) {
                    const cell = cells.a01[f - 1],
                        im = ims[f];
                    if (!cell || !im) continue;
                    const g = cell.getContext("2d");
                    g.clearRect(0, 0, cell.width, cell.height);
                    g.imageSmoothingEnabled = false;
                    g.drawImage(im, 0, 0, cell.width, cell.height);
                    delete furPixCache["a01" + f];
                    for (const key of Object.keys(furOverCache)) if (key.startsWith("a01" + f + "_")) delete furOverCache[key];
                }
            }, 200);
        });
    }

    // wersja „feed”: piesek z klatek jedzenia, niebieska miska z wodą. Jak w dawnej animacji picia:
    // łeb pochylony NAD miską (klatka 7 — nos i pyszczek nad brzegiem, nie w wodzie), a spod brody
    // wysuwa się i chowa języczek, który sięga wody (dolna część chowa się za przednią ścianką)
    let TONGUE = null;
    const TF = 7, // klatka picia
        TG = [
            [35, 31, "P"], [36, 31, "P"],
            [35, 32, "P"], [36, 32, "D"], [37, 32, "P"],
            [35, 33, "P"], [36, 33, "D"], [37, 33, "P"],
            [36, 34, "P"], [37, 34, "P"],
        ],
        TIP = [36.5, 33]; // koniuszek języczka (piksel klatki 7)
    function tongue() {
        if (TONGUE) return TONGUE;
        const im = feedDog.img(TF);
        if (!im) return null;
        const c = pixCanvas(im.width, im.height + 3),
            g = c.getContext("2d"),
            col = { P: "#ef8fa0", D: "#c8607a" },
            on = new Set(TG.map(([x, y]) => x + "," + y));
        for (const [x, y, k] of TG) {
            g.fillStyle = col[k];
            g.fillRect(x, y, 1, 1);
        }
        // kontur po bokach i od dołu (górą języczek wychodzi spod pyszczka)
        g.fillStyle = "#000";
        for (const [x, y] of TG)
            for (const [dx, dy] of [[-1, 0], [1, 0], [0, 1]]) {
                const k = x + dx + "," + (y + dy);
                if (!on.has(k) && y + dy >= 32) {
                    on.add(k);
                    g.fillRect(x + dx, y + dy, 1, 1);
                }
            }
        return (TONGUE = c);
    }
    const LAPS = 8;
    function dg() {
        const g = feedDog.geom();
        g.bx = g.X0 + (g.BOWL_REL - BOWL.cx) * g.KE;
        g.by = g.EG - g.RIM_UP * g.KE - BOWL.cy * g.KE;
        return g;
    }
    function startDrink() {
        t = clock;
        dr = { t0: t, phase: "magic", frame: 4, nextAt: t + 700, step: 0, laps: 0, tongue: false, bowlOn: false, level: 1, drops: [], puddle: [], ripples: [] };
    }
    function bowlMid(g) {
        return { x: g.bx + (BOWL.cx + 0.5) * g.KE, y: g.by + BOWL.cy * g.KE };
    }
    function mouthDrop(g, frame, small) {
        const m = g.MOUTH[frame] || g.MOUTH[2];
        dr.drops.push({ x: g.X0 + m[0] * g.KE + rnd(-4, 4), y: g.EG - m[1] * g.KE, vx: small ? rnd(-25, 45) : rnd(-150, 200), vy: small ? rnd(-40, 0) : rnd(-240, -80), floor: g.EG + (rnd(-10, 30) * g.KE) / 4 });
    }
    // chlapnięcie przy chłeptaniu: kropelki spod języczka w lewo i w prawo
    function splash(g) {
        const sx = g.X0 + (TIP[0] - g.ANCHOR[TF]) * g.KE,
            sy = g.EG - (feedDog.img(TF).height - TIP[1]) * g.KE;
        for (const side of [-1, 1])
            for (let i = 0, n = Math.random() < 0.5 ? 1 : 2; i < n; i++)
                dr.drops.push({ x: sx + side * rnd(2, 8), y: sy, vx: side * rnd(90, 230), vy: -rnd(140, 280), floor: g.EG + (rnd(-6, 30) * g.KE) / 4 });
    }
    function updateDrink(dt, g) {
        const e = dr;
        for (const d of e.drops) {
            d.vy += 1500 * dt;
            d.x += d.vx * dt;
            d.y += d.vy * dt;
            const inBowl = d.x > g.bx + g.KE && d.x < g.bx + (BOWL.W - 1) * g.KE && d.y < g.by + (BOWL.cy + 2) * g.KE;
            if (d.vy > 0 && inBowl && d.y > g.by + BOWL.cy * g.KE && e.bowlOn) d.dead = true;
            else if (d.y >= d.floor) {
                d.dead = true;
                if (e.puddle.length < 8) e.puddle.push({ x: d.x, y: d.floor });
            }
        }
        e.drops = e.drops.filter((d) => !d.dead);
        e.ripples = e.ripples.filter((r) => t - r.t0 < 600);
        if (e.phase === "magic") {
            if (!e.burst) {
                e.burst = true;
                const c = bowlMid(g);
                sparkleBurst(c.x, c.y, SPARKLE_BIG, 0, true);
                sfx("magic");
            }
            if (t - e.t0 > 180) e.bowlOn = true;
            if (t - e.t0 > 700) {
                e.phase = "lap";
                e.step = 0;
                e.nextAt = t;
            }
            return;
        }
        if (e.phase === "vanish") {
            if (t - e.vt > 200) {
                e.bowlOn = false;
                e.puddle = [];
                e.drops = [];
            }
            if (t - e.vt > 650) e.phase = "end";
            return;
        }
        if (e.phase === "end" || t < e.nextAt) return;
        if (e.phase === "lap") {
            // chłeptanie: łeb pochylony nad miską stoi (klatka 7), języczek wysuwa się i chowa
            e.frame = TF;
            e.tongue = !e.tongue;
            e.nextAt = t + (e.tongue ? 210 : 190);
            if (e.tongue) {
                e.laps++;
                e.level = Math.max(0.2, 1 - (e.laps / LAPS) * 0.8);
                e.ripples.push({ ax: TIP[0] - g.ANCHOR[TF] - (g.BOWL_REL - BOWL.cx), t0: t }); // kolumna miski pod języczkiem
                sfx("lap");
                splash(g);
            } else if (e.laps >= LAPS) {
                e.phase = "happy";
                e.seq = [4, 4, 4, 4];
                e.step = 0;
            }
        } else if (e.phase === "happy") {
            // podnosi łeb, stoi i oblizuje się — z pyska kapie jeszcze kropelka
            e.frame = e.seq[e.step++];
            const last = e.step >= e.seq.length;
            e.nextAt = t + (last ? 450 : e.frame === 7 ? 220 : 280);
            // po piciu z pyszczka spada jeszcze kilka kropelek
            if (e.step <= 4) for (let i = 0, n = e.step === 1 ? 2 : 1; i < n; i++) mouthDrop(g, e.frame, true);
            if (last) {
                e.phase = "vanish";
                e.vt = t;
                const c = bowlMid(g);
                sparkleBurst(c.x, c.y, SPARKLE_BIG, 0, true);
                e.puddle.slice(0, 5).forEach((p, i) => sparkleBurst(p.x + g.KE / 2, p.y, SPARKLE_PAW, 40 + i * 50));
                sfx("magic");
            }
        }
    }
    // rysowanie w scenie gry zamiast zwykłego pieska (true = narysowano)
    window.waterSceneDraw = function (c) {
        if (gd && stage === "water-drink") return gameSceneDraw(c);
        if (!dr || stage !== "water-drink") return false;
        const dt = Math.min(0.06, (clock - (waterSceneDraw.last || clock)) / 1000);
        waterSceneDraw.last = clock;
        t = clock;
        const g = dg();
        updateDrink(dt, g);
        const K = g.KE,
            f = dr.frame;
        c.save();
        c.imageSmoothingEnabled = false;
        c.fillStyle = "#7cc0f0";
        for (const p of dr.puddle) c.fillRect(Math.round(p.x), Math.round(p.y), Math.round(K), Math.round(K / 2));
        feedDog.layer(c, "Body", f);
        if (dr.bowlOn) {
            const im = (cv2) => c.drawImage(cv2, Math.round(g.bx), Math.round(g.by), BOWL.W * K, BOWL.H * K),
                rip = dr.ripples.map((r) => ({ ax: r.ax, u: (t - r.t0) / 600 }));
            im(BOWL.back);
            im(waterRender(dr.level, rip, t));
            // cały łeb nad wodą i tylnym brzegiem — piesek nie wkłada nosa do miski
            feedDog.layer(c, "Jaw", f);
            feedDog.layer(c, "Head", f);
            if (f === TF && dr.tongue && tongue()) c.drawImage(TONGUE, Math.round(g.X0 - g.ANCHOR[TF] * K), Math.round(g.EG - (TONGUE.height - 3) * K), TONGUE.width * K, TONGUE.height * K);
            im(BOWL.front);
        } else {
            feedDog.layer(c, "Jaw", f);
            feedDog.layer(c, "Head", f);
        }
        c.fillStyle = "#9fd6ff";
        for (const d of dr.drops) c.fillRect(Math.round(d.x), Math.round(d.y), Math.round(K), Math.round(K));
        c.restore();
        return true;
    };

    // DEV: przełącznik wersji picia
    const devBtn = $(".devDrink");
    const devLabel = () => devBtn && (devBtn.textContent = variant() === "game" ? "Picie: dawne klatki" : "Picie: klatki z jedzenia");
    if (devBtn) {
        devLabel();
        devBtn.onclick = () => {
            try {
                localStorage.setItem("latkaDrink", variant() === "game" ? "feed" : "game");
            } catch (_) {}
            devLabel();
        };
    }
    // do testów (Playwright): od razu picie, bez mini gry
    const drinkNow = () => {
        wtClose();
        drinkBegin();
    };
    window.__water = {
        drinkNow,
        variant,
        get scene() { return scene; },
        get dr() { return dr; },
        get gd() { return gd; },
        get mk() { return mk; },
        get fill() { return fill; },
        get dropX() { return dropX; },
        get tilt() { return tilt; },
        get combo() { return combo; },
        BAR,
        TRACK,
    };
})();
