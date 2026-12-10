// Mój warsztat pixel artu: rysuję piksel po pikselu (kształty i pojedyncze piksele) na siatce 21×21,
// jak owoce z gry (1 piksel rysunku = 3 px komórki 64 px). Kontur i cień według zasad z jabłka.
"use strict";
const PX = (() => {
    const N = 21;
    const hx = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
    const toHex = (a) => "#" + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
    const mix = (c, d, t) => { const a = hx(c), b = hx(d); return toHex(a.map((v, i) => v + (b[i] - v) * t)); };
    const lum = (c) => { const [r, g, b] = hx(c); return 0.3 * r + 0.59 * g + 0.11 * b; };

    // płótno: g[y][x] = kolor albo null; flat — piksele bez automatycznego cieniowania (oczy, kontury wewnętrzne, błyski)
    function canvas(size) {
        const N = size || 21;
        const g = Array.from({ length: N }, () => Array(N).fill(null)), flat = new Set();
        const ok = (x, y) => x >= 0 && y >= 0 && x < N && y < N;
        const P = {
            g, flat, N,
            set(x, y, c, keep) { if (ok(x, y)) { g[y][x] = c; if (keep) flat.add(y * N + x); else flat.delete(y * N + x); } return P; },
            clear(x, y) { if (ok(x, y)) g[y][x] = null; return P; },
            pts(list, c, keep) { list.forEach(([x, y]) => (c ? P.set(x, y, c, keep) : P.clear(x, y))); return P; },
            rect(x, y, w, h, c) { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) P.set(i, j, c); return P; },
            // elipsa po środkach pikseli (cx, cy mogą być połówkowe)
            ell(cx, cy, rx, ry, c, test) {
                for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
                    const dx = (x - cx) / rx, dy = (y - cy) / ry;
                    if (dx * dx + dy * dy <= 1.0001 && (!test || test(x, y))) P.set(x, y, c);
                }
                return P;
            },
            line(x0, y0, x1, y1, c, keep) { // Bresenham
                let dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx + dy;
                for (;;) { P.set(x0, y0, c, keep); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
                return P;
            },
            // mapa znaków: wiersze (21 albo 11 znaków — wtedy lustro), '.' puste, litery z palety; małe litery = bez cieniowania
            map(rows, pal) {
                rows.forEach((r, y) => {
                    const full = r.length === 11 ? r + r.slice(0, 10).split("").reverse().join("") : r;
                    [...full].forEach((ch, x) => { if (ch !== ".") P.set(x, y, pal[ch.toUpperCase()], ch !== ch.toUpperCase()); });
                });
                return P;
            },
            mirror() { for (let y = 0; y < N; y++) for (let x = 0; x < N >> 1; x++) { g[y][N - 1 - x] = g[y][x]; if (flat.has(y * N + x)) flat.add(y * N + N - 1 - x); else flat.delete(y * N + N - 1 - x); } return P; },
        };
        return P;
    }
    // kontur #000 (4 sąsiadów), cień z prawej i na dole, światło z lewej i u góry, błysk
    function finish(P, opt = {}) {
        const N = P.N || 21;
        // ostrzeżenie: rysunek szerszy/wyższy niż 19 px traci kontur na brzegu
        // wyśrodkuj rysunek w kratce (z miejscem na kontur)
        let x0 = N, y0 = N, x1 = -1, y1 = -1;
        P.g.forEach((r, y) => r.forEach((v, x) => { if (v) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }));
        const dx = Math.floor((N - 1 - x1 - x0) / 2), dy = Math.floor((N - 1 - y1 - y0) / 2);
        if (dx || dy) {
            const og = P.g.map((r) => r.slice()), of = new Set(P.flat);
            P.g.forEach((r, y) => r.fill(null)); P.flat.clear();
            og.forEach((r, y) => r.forEach((v, x) => { if (v && P.g[y + dy] && x + dx >= 0 && x + dx < N) { P.g[y + dy][x + dx] = v; if (of.has(y * N + x)) P.flat.add((y + dy) * N + x + dx); } }));
            (opt.shine || []).forEach((p) => { p[0] += dx; p[1] += dy; });
        }
        const g = P.g, at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? null : g[y][x]);
        const out = g.map((r) => r.slice());
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
            const v = g[y][x];
            if (!v || P.flat.has(y * N + x) || lum(v) < 60) continue;
            const white = lum(v) > 235;
            if (!at(x + 1, y) || !at(x, y + 1)) out[y][x] = mix(v, "#000000", white ? 0.13 : 0.26);
            else if (opt.band !== false && !at(x + 2, y)) out[y][x] = mix(v, "#000000", white ? 0.06 : 0.13);
            else if (!at(x - 1, y) || !at(x, y - 1)) out[y][x] = white ? v : mix(v, "#ffffff", 0.32);
        }
        (opt.shine || []).forEach(([x, y, c]) => (out[y][x] = c || "#ffffff"));
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++)
            if (!g[y][x] && [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].some(Boolean)) out[y][x] = "#000000";
        return out;
    }
    function paint(ctx, grid, x0, y0, s) {
        const N = grid.length;
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (grid[y][x]) { ctx.fillStyle = grid[y][x]; ctx.fillRect(x0 + x * s, y0 + y * s, s, s); }
    }
    return { N, canvas, finish, paint, mix };
})();
