// Tła kart biomów: pixel art na płótnie 96×192 (1 piksel = 4 px ekranu 384×768), skalowane `pixelated`.
// Zasada: spokojny środek (tam stoją tace), szczegóły na brzegach: u góry i na dole.
"use strict";
const TLA = (() => {
    const W = 96, H = 192;
    function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
    function make(seed) {
        const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
        const g = cv.getContext("2d"), R = rng(seed);
        const T = {
            cv, g, R, W, H,
            px(x, y, c) { g.fillStyle = c; g.fillRect(x | 0, y | 0, 1, 1); return T; },
            rect(x, y, w, h, c) { g.fillStyle = c; g.fillRect(x | 0, y | 0, w | 0, h | 0); return T; },
            // pasy z ditheringiem na granicy (stops: [y, kolor] od góry)
            bands(stops) {
                for (let i = 0; i < stops.length; i++) {
                    const [y0, c] = stops[i], y1 = i + 1 < stops.length ? stops[i + 1][0] : H;
                    T.rect(0, y0, W, y1 - y0, c);
                    if (i + 1 < stops.length) for (let x = 0; x < W; x++) if (x % 2 === 0) T.px(x, y1, c), (x % 4 === 0 && T.px(x + 1, y1 + 1, c));
                }
                return T;
            },
            disc(cx, cy, r, c, ry) {
                ry = ry || r;
                for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) {
                    const dx = (x + 0.5 - cx) / r, dy = (y + 0.5 - cy) / ry;
                    if (dx * dx + dy * dy <= 1) T.px(x, y, c);
                }
                return T;
            },
            ring(cx, cy, r, c) {
                for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
                    const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
                    if (d <= r + 0.5 && d > r - 0.6) T.px(x, y, c);
                }
                return T;
            },
            // bąbelek: obwódka + błysk
            bubble(x, y, r, c, hi) { T.ring(x, y, r, c); if (r >= 2) T.px(x - r / 2, y - r / 2, hi || "#ffffff"); else T.px(x, y, hi || "#ffffff"); return T; },
            // falujące źdźbło wodorostu (z dołu w górę)
            weed(x, yb, h, c, cd, ph) {
                for (let i = 0; i < h; i++) {
                    const ox = Math.round(Math.sin((i + ph) / 3.2) * 1.4);
                    T.rect(x + ox, yb - i, 2, 1, c);
                    if (i % 3 === 0) T.px(x + ox + 1, yb - i, cd);
                }
                return T;
            },
            // kamień: kopułka z jaśniejszym wierzchem
            rock(x, yb, w, h, c, cl, cd) {
                T.disc(x + w / 2, yb, w / 2, c, h);
                T.disc(x + w / 2 - 1, yb - h * 0.45, w / 3.2, cl, h / 3.5);
                T.rect(x + w * 0.65, yb - h * 0.6, 1, h * 0.6, cd);
                return T;
            },
            // koral: rozgałęziony krzaczek
            coral(x, yb, s, c, cl) {
                const br = (x0, y0, len, dir) => { for (let i = 0; i < len; i++) T.rect(x0 + dir * Math.floor(i / 2), y0 - i, 2, 1, c); return [x0 + dir * Math.floor(len / 2), y0 - len]; };
                T.rect(x, yb - s, 2, s, c);
                const [ax, ay] = br(x, yb - s + 1, s, -1), [bx, by] = br(x, yb - s + 2, s - 1, 1);
                br(x, yb - s - 1, s, 0);
                T.px(ax, ay, cl).px(bx, by, cl).px(x, yb - 2 * s, cl);
                return T;
            },
            sparkle(x, y, c) { T.px(x, y, c).px(x - 1, y, c).px(x + 1, y, c).px(x, y - 1, c).px(x, y + 1, c); return T; },
        };
        return T;
    }
    const B = {}; // B[id] = [fn, fn, fn] — trzy karty
    return { W, H, make, B };
})();
