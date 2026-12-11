// Główki zwierząt (nowy zestaw ikon, wzór: arkusze główek od autora + delfin v10).
// Siatka 29 (piksel 2 px w komórce 64), oko 3×4 z błyskiem (PW.eye), rumieńce, płaskie pastelowe kolory,
// czarne linie wewnątrz (granice części: uszy, pyszczek), kontur z PX.finish.
// Wymaga pixel.js i pixel-rys.js (PX, PW, RYS).
"use strict";
const ZW = {
    K: "#000000", W: "#ffffff",
    E: (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1.0001,
    // wielokąt (środki pikseli)
    Poly: (pts) => (x, y) => {
        let inside = false;
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
            const [xi, yi] = pts[i], [xj, yj] = pts[j];
            if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
        }
        return inside;
    },
    // lustro względem środka siatki 29 (x = 14)
    Mir: (t) => (x, y) => t(x, y) || t(28 - x, y),
    And: (a, b) => (x, y) => a(x, y) && b(x, y),
    Not: (a) => (x, y) => !a(x, y),
    // warstwa: wypełnij; line = czarna linia tam, gdzie warstwa styka się z wcześniej narysowanym
    lay(P, t, c, line) {
        const N = P.N, inT = (x, y) => x >= 0 && y >= 0 && x < N && y < N && t(x, y);
        const old = P.g.map((r) => r.slice());
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (inT(x, y)) P.set(x, y, c);
        if (line) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
            if (!inT(x, y)) continue;
            const nb = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]];
            if (nb.some(([a, b]) => !inT(a, b) && old[b] && old[b][a] && old[b][a] !== ZW.K)) P.set(x, y, ZW.K, 1);
        }
        return P;
    },
    eyes(P, x, y, d) { PW.eye(P, x, y); PW.eye(P, x + d, y); },
    blush(P, x, y, d, c) { PW.blush(P, x, y, c); PW.blush(P, x + d, y, c); },
    // piksele po konturze (wąsy, czułki): bez obrysu, dorysowane po finish
    over(grid, pts, c) { pts.forEach(([x, y]) => { if (grid[y] && x >= 0 && x < grid.length) grid[y][x] = c || ZW.K; }); return grid; },
    mirPts: (pts) => pts.concat(pts.map(([x, y]) => [28 - x, y])),
};

// ═══ GRUPA 1: DOMOWE ═══
RYS.push({ id: "z_kot", n: "Kotek", v: 1, draw() {
    const P = PX.canvas(29), G = "#a3a8bd", Gd = "#7d8299", Pk = "#ffb3c6", Wt = "#fbf7f0";
    ZW.lay(P, ZW.Mir(ZW.Poly([[5, 13], [6.5, 3], [13, 9]])), G);              // uszy
    ZW.lay(P, ZW.Mir(ZW.Poly([[7, 11], [7.5, 5.5], [11, 9]])), Pk, true);       // środek uszu
    ZW.lay(P, ZW.E(14, 15, 10.4, 8.2), G, true);                               // głowa
    ZW.lay(P, ZW.Mir(ZW.E(11.6, 19, 3.4, 2.6)), Wt, true);                      // pyszczek
    P.pts([[13, 3 + 6], [14, 9], [15, 9], [14, 10]], Gd, 1);                    // paski na czole
    P.pts([[11, 9], [17, 9], [14, 8]], Gd, 1);
    ZW.eyes(P, 8, 13, 10);
    ZW.blush(P, 6, 18, 15);
    P.pts([[13, 17], [14, 17], [15, 17], [14, 18]], "#ff7f9e", 1);              // nosek
    P.pts([[14, 19], [13, 20], [15, 20]], ZW.K, 1);
    const out = PX.finish(P, { shine: [[9, 9]] });
    return ZW.over(out, ZW.mirPts([[1, 17], [2, 17], [0, 20], [1, 20], [2, 19]]));
} });

RYS.push({ id: "z_pies", n: "Piesek (jamniczek)", v: 1, draw() {
    const P = PX.canvas(29), B = "#c98a55", Bd = "#8a5530", T = "#f3d7a8";
    ZW.lay(P, ZW.E(14, 13, 9, 8.4), B);                                          // głowa
    ZW.lay(P, ZW.E(14, 18.5, 5.2, 4), T, true);                                  // pyszczek
    ZW.lay(P, ZW.Mir(ZW.Poly([[3, 9], [8, 6], [9.5, 12], [8, 21], [4.5, 22], [2.5, 17]])), Bd, true); // klapnięte uszy
    ZW.eyes(P, 9, 11, 8);
    ZW.blush(P, 8, 16, 11);
    P.pts([[12, 16], [13, 16], [14, 16], [15, 16], [16, 16], [13, 17], [14, 17], [15, 17]], ZW.K, 1);
    P.set(13, 16, "#6b6b6b", 1);
    P.pts([[14, 18], [13, 19], [15, 19]], ZW.K, 1);
    P.pts([[14, 20], [14, 21]], "#ef8fa0", 1);                                  // języczek
    return PX.finish(P, { shine: [[10, 6]] });
} });

RYS.push({ id: "z_krolik", n: "Króliczek", v: 1, draw() {
    const P = PX.canvas(29), Wt = "#f4eef4", Gd = "#d9cfe0", Pk = "#ffb3c6";
    ZW.lay(P, ZW.Mir(ZW.E(9.5, 6.5, 2.6, 6.2)), Wt);                            // uszy
    ZW.lay(P, ZW.Mir(ZW.E(9.5, 7, 1.1, 4.3)), Pk, true);
    ZW.lay(P, ZW.E(14, 18.5, 9.4, 7.4), Wt, true);                               // głowa
    ZW.lay(P, ZW.Mir(ZW.E(12, 22, 2.8, 2.1)), Gd, true);                         // policzki
    ZW.eyes(P, 8, 16, 10);
    ZW.blush(P, 6, 20, 15);
    P.pts([[13, 20], [14, 20], [15, 20], [14, 21]], "#ff7f9e", 1);
    P.pts([[13, 24], [14, 24], [13, 25], [14, 25]], ZW.W, 1);                  // ząbki (lewy)
    P.pts([[15, 24], [15, 25]], ZW.W, 1);
    P.pts([[14, 24], [14, 25]], "#d9cfe0", 1);
    return PX.finish(P, { shine: [[8, 14]] });
} });

RYS.push({ id: "z_mysz", n: "Myszka", v: 1, draw() {
    const P = PX.canvas(29), G = "#c5c2cf", Pk = "#ffb3c6";
    ZW.lay(P, ZW.Mir(ZW.E(6.5, 8.5, 5.2, 5.2)), G);                             // uszy
    ZW.lay(P, ZW.Mir(ZW.E(6.5, 8.5, 3.3, 3.3)), Pk, true);
    ZW.lay(P, ZW.Poly([[4.5, 15], [9, 10], [19, 10], [23.5, 15], [19, 23], [14, 25], [9, 23]]), G, true); // głowa (zwęża się do noska)
    ZW.lay(P, ZW.E(14, 16, 9, 6.3), G);
    ZW.eyes(P, 8, 14, 10);
    ZW.blush(P, 7, 19, 14);
    P.pts([[13, 22], [14, 22], [15, 22], [13, 23], [14, 23], [15, 23], [14, 24]], "#ff7f9e", 1);
    const out = PX.finish(P, { shine: [[10, 11]] });
    return ZW.over(out, ZW.mirPts([[5, 21], [6, 21], [7, 21], [4, 23], [5, 23], [6, 22]]));
} });

RYS.push({ id: "z_swinka", n: "Świnka", v: 1, draw() {
    const P = PX.canvas(29), Pk = "#ffb3c6", Pd = "#f28aa6", Pl = "#ffd0dc";
    ZW.lay(P, ZW.Mir(ZW.Poly([[4, 11], [4, 3], [11, 7]])), Pk);                  // uszy
    ZW.lay(P, ZW.Mir(ZW.Poly([[5.5, 9.5], [5.5, 5.5], [9, 7.5]])), Pd, true);
    ZW.lay(P, ZW.E(14, 15, 10.4, 8.6), Pk, true);
    ZW.lay(P, ZW.E(14, 18.5, 4.6, 3.2), Pl, true);                               // ryjek
    P.pts([[12, 18], [12, 19], [16, 18], [16, 19]], "#c4587a", 1);
    ZW.eyes(P, 7, 11, 12);
    ZW.blush(P, 5, 17, 17, "#ff7f9e");
    return PX.finish(P, { shine: [[10, 9]] });
} });

RYS.push({ id: "z_krowa", n: "Krówka", v: 1, draw() {
    const P = PX.canvas(29), Wt = "#fbf7f0", Bk = "#4a3a36", Pk = "#ffb3c6", H = "#f0dcae";
    ZW.lay(P, ZW.Mir(ZW.Poly([[8, 7], [6.5, 2], [8.5, 2.5], [10.5, 6]])), H);    // różki
    ZW.lay(P, ZW.Mir(ZW.E(4, 10.5, 3.8, 2.2)), Wt);                             // uszy na boki
    ZW.lay(P, ZW.Mir(ZW.E(4.5, 10.5, 2, 1)), Pk, true);
    ZW.lay(P, ZW.E(14, 13, 8, 7.4), Wt, true);                                   // głowa
    ZW.lay(P, ZW.And(ZW.E(14, 13, 8, 7.4), ZW.E(18.5, 8.5, 4.5, 4)), Bk);       // łatka
    ZW.lay(P, ZW.E(14, 21, 8, 5), Pk, true);                                     // pyska
    P.pts([[11, 21], [11, 22], [17, 21], [17, 22]], "#c4587a", 1);
    ZW.eyes(P, 9, 11, 8);
    P.set(18, 11, "#4a3a36", 1); P.set(19, 13, "#4a3a36", 1);                   // brzeg łatki przy oku
    return PX.finish(P, { shine: [[9, 7]] });
} });

RYS.push({ id: "z_owca", n: "Owieczka", v: 1, draw() {
    const P = PX.canvas(29), Wl = "#fbf7f0", F = "#f3d7b4", Fd = "#5a4436";
    // wełna: kółka dookoła
    const puffs = [[14, 4.5], [9, 6], [19, 6], [5.5, 10], [22.5, 10], [4.5, 15], [23.5, 15], [6, 20], [22, 20], [10, 23.5], [18, 23.5], [14, 24.5]];
    puffs.forEach(([x, y]) => ZW.lay(P, ZW.E(x, y, 3.6, 3.6), Wl));
    ZW.lay(P, ZW.E(14, 14, 9, 9), Wl);
    ZW.lay(P, ZW.Mir(ZW.E(5, 13.5, 3.4, 1.8)), F, true);                        // uszka
    ZW.lay(P, ZW.Poly([[9, 11], [19, 11], [18, 20], [14, 22], [10, 20]]), F, true); // buzia
    ZW.lay(P, ZW.Mir(ZW.E(11, 8.5, 3, 2.5)), Wl, true);                         // grzywka
    ZW.lay(P, ZW.E(14, 7.5, 3, 2.5), Wl, true);
    ZW.eyes(P, 10, 13, 6);
    ZW.blush(P, 9, 18, 9);
    P.pts([[13, 18], [14, 18], [15, 18], [14, 19]], Fd, 1);
    return PX.finish(P, { shine: [[8, 4]] });
} });

RYS.push({ id: "z_kura", n: "Kurka", v: 1, draw() {
    const P = PX.canvas(29), Wt = "#fbf7f0", R = "#e8483e", Y = "#ffc93c";
    ZW.lay(P, ZW.E(11, 4.5, 2.4, 2.6), R); ZW.lay(P, ZW.E(14.5, 3.5, 2.4, 2.8), R); ZW.lay(P, ZW.E(18, 4.8, 2.2, 2.4), R); // grzebień
    ZW.lay(P, ZW.E(14, 15, 9, 9.6), Wt, true);                                   // głowa
    ZW.lay(P, ZW.Poly([[11, 15], [17, 15], [14, 20.5]]), Y, true);               // dziób
    ZW.lay(P, ZW.E(14, 21.5, 1.6, 2.4), R, true);                               // korale
    ZW.eyes(P, 8, 11, 10);
    ZW.blush(P, 7, 16, 13);
    P.pts([[12, 17], [13, 17], [14, 17], [15, 17], [16, 17]], "#d99a1c", 1);
    return PX.finish(P, { shine: [[9, 8]] });
} });

// ── v2: poprawki po pierwszym arkuszu ──
ZW.U = (...ts) => (x, y) => ts.some((t) => t(x, y));

RYS.push({ id: "z_kot", n: "Kotek", v: 2, draw() {
    const P = PX.canvas(29), G = "#a3a8bd", Gd = "#868ba3", Pk = "#ffb3c6", Wt = "#fbf7f0";
    ZW.lay(P, ZW.Mir(ZW.Poly([[4.5, 14], [6, 2.5], [13.5, 9]])), G);
    ZW.lay(P, ZW.Mir(ZW.Poly([[6.5, 11.5], [7, 4.5], [11.5, 9]])), Pk, true);
    ZW.lay(P, ZW.E(14, 15.5, 10.4, 8), G, true);
    ZW.lay(P, ZW.U(ZW.E(12, 19.8, 2.8, 2.2), ZW.E(16, 19.8, 2.8, 2.2)), Wt, true); // pyszczek jednym kształtem
    P.pts([[13, 8], [13, 9], [15, 8], [15, 9], [14, 8], [14, 9], [14, 10]], Gd, 1);   // pręgi na czole
    ZW.eyes(P, 8, 13, 10);
    ZW.blush(P, 6, 18, 15);
    P.pts([[13, 18], [14, 18], [15, 18], [14, 19]], "#ff7f9e", 1);
    P.pts([[13, 20], [15, 20]], "#3a3a48", 1);
    const out = PX.finish(P, { shine: [[9, 10]] });
    return ZW.over(out, ZW.mirPts([[1, 17], [2, 17], [3, 17], [1, 20], [2, 20], [3, 19]]));
} });

RYS.push({ id: "z_pies", n: "Piesek (jamniczek)", v: 2, draw() {
    const P = PX.canvas(29), B = "#d39a60", Bd = "#8a5530", T = "#f6e2bd";
    ZW.lay(P, ZW.E(14, 13.5, 8.6, 8.2), B);
    ZW.lay(P, ZW.E(14, 19, 4.6, 3.3), T, true);
    ZW.lay(P, ZW.Mir(ZW.Poly([[3.5, 8], [8, 5.5], [9.5, 11], [8, 21], [5, 22.5], [3, 18]])), Bd, true);
    ZW.eyes(P, 9, 11, 8);
    ZW.blush(P, 9, 16, 9);
    P.pts([[13, 16], [14, 16], [15, 16], [13, 17], [14, 17], [15, 17]], ZW.K, 1).set(13, 16, "#7a7a7a", 1);
    P.pts([[14, 18], [13, 19], [15, 19]], ZW.K, 1);
    P.pts([[14, 20], [14, 21], [13, 20]], "#ef8fa0", 1);
    return PX.finish(P, { shine: [[11, 7]] });
} });

RYS.push({ id: "z_krolik", n: "Króliczek", v: 2, draw() {
    const P = PX.canvas(29), Wt = "#f4eef4", Pk = "#ffb3c6";
    ZW.lay(P, ZW.Mir(ZW.E(9.5, 7, 2.8, 6.4)), Wt);
    ZW.lay(P, ZW.Mir(ZW.E(9.5, 7.5, 1.3, 4.4)), Pk, true);
    ZW.lay(P, ZW.E(14, 18.5, 9.4, 7.4), Wt, true);
    ZW.eyes(P, 8, 16, 10);
    ZW.blush(P, 6, 21, 15);
    P.pts([[13, 20], [14, 20], [15, 20], [14, 21]], "#ff7f9e", 1);
    P.pts([[12, 22], [13, 23], [15, 23], [16, 22], [14, 22]], "#5a4650", 1);
    P.pts([[13, 24], [14, 24], [13, 25], [14, 25]], ZW.W, 1);
    P.pts([[12, 24], [12, 25], [15, 24], [15, 25], [13, 26], [14, 26]], "#5a4650", 1);
    return PX.finish(P, { shine: [[8, 14]] });
} });

RYS.push({ id: "z_swinka", n: "Świnka", v: 2, draw() {
    const P = PX.canvas(29), Pk = "#ffb3c6", Pd = "#ef7f9e", Pl = "#ffd0dc";
    ZW.lay(P, ZW.Mir(ZW.Poly([[3.5, 12], [4, 2.5], [12, 7]])), Pk);
    ZW.lay(P, ZW.Mir(ZW.Poly([[5, 10], [5.3, 4.5], [10, 7.5]])), Pd, true);
    ZW.lay(P, ZW.E(14, 15, 10.4, 8.6), Pk, true);
    ZW.lay(P, ZW.E(14, 18.5, 4.6, 3.2), Pl, true);
    P.pts([[12, 18], [12, 19], [16, 18], [16, 19]], "#c4587a", 1);
    ZW.eyes(P, 7, 11, 12);
    ZW.blush(P, 5, 17, 17, "#ff7f9e");
    return PX.finish(P, { shine: [[10, 9]] });
} });

RYS.push({ id: "z_krowa", n: "Krówka", v: 2, draw() {
    const P = PX.canvas(29), Wt = "#fbf7f0", Bk = "#5a4440", Pk = "#ffb3c6", H = "#f0dcae";
    ZW.lay(P, ZW.Mir(ZW.Poly([[8, 7], [6.5, 2], [8.5, 2.5], [10.5, 6]])), H);
    ZW.lay(P, ZW.Mir(ZW.E(4, 10.5, 3.8, 2.2)), Wt);
    ZW.lay(P, ZW.Mir(ZW.E(4.5, 10.5, 2, 1)), Pk, true);
    ZW.lay(P, ZW.E(14, 13, 8, 7.4), Wt, true);
    ZW.lay(P, ZW.And(ZW.E(14, 13, 8, 7.4), ZW.E(19.5, 7, 4.2, 3.4)), Bk);       // łatka na czubku, z dala od oka
    ZW.lay(P, ZW.E(14, 21, 8, 5), Pk, true);
    P.pts([[11, 21], [11, 22], [17, 21], [17, 22]], "#c4587a", 1);
    ZW.eyes(P, 9, 11, 8);
    ZW.blush(P, 7, 16, 13);
    return PX.finish(P, { shine: [[9, 7]] });
} });

RYS.push({ id: "z_owca", n: "Owieczka", v: 2, draw() {
    const P = PX.canvas(29), Wl = "#fbf7f0", F = "#f3d7b4", Fd = "#5a4436";
    const puffs = [[14, 4.5], [9, 6], [19, 6], [5.5, 10], [22.5, 10], [4.5, 15], [23.5, 15], [6, 20], [22, 20], [10, 23.5], [18, 23.5], [14, 24.5]];
    ZW.lay(P, ZW.U(ZW.E(14, 14, 9, 9), ...puffs.map(([x, y]) => ZW.E(x, y, 3.6, 3.6))), Wl);
    ZW.lay(P, ZW.Mir(ZW.E(5.5, 13.5, 3.2, 1.8)), F, true);
    ZW.lay(P, ZW.E(14, 16, 5.6, 6.4), F, true);                                   // buzia
    ZW.lay(P, ZW.U(ZW.E(10.5, 10, 2.6, 2.4), ZW.E(14, 9.4, 2.8, 2.6), ZW.E(17.5, 10, 2.6, 2.4)), Wl, true); // grzywka jednym kształtem
    ZW.eyes(P, 10, 14, 6);
    ZW.blush(P, 9, 19, 9);
    P.pts([[13, 19], [14, 19], [15, 19], [14, 20]], Fd, 1);
    return PX.finish(P, { shine: [[8, 4]] });
} });

RYS.push({ id: "z_kura", n: "Kurka", v: 2, draw() {
    const P = PX.canvas(29), Wt = "#fbf7f0", R = "#e8483e", Y = "#ffc93c";
    ZW.lay(P, ZW.U(ZW.E(11, 4.8, 2.4, 2.6), ZW.E(14.5, 3.6, 2.4, 2.8), ZW.E(18, 5, 2.2, 2.4)), R);
    ZW.lay(P, ZW.E(14, 15, 9, 9.6), Wt, true);
    ZW.lay(P, ZW.E(14, 21, 1.8, 2.6), R, true);                                   // korale
    ZW.lay(P, ZW.Poly([[10.5, 14.5], [17.5, 14.5], [14, 19.5]]), Y, true);       // dziób
    ZW.eyes(P, 8, 11, 10);
    ZW.blush(P, 6, 16, 15);
    return PX.finish(P, { shine: [[9, 8]] });
} });

// ── v3 ──
RYS.push({ id: "z_kot", n: "Kotek", v: 3, draw() {
    const P = PX.canvas(29), G = "#a3a8bd", Gd = "#868ba3", Pk = "#ffb3c6", Wt = "#e9e8f2";
    ZW.lay(P, ZW.Mir(ZW.Poly([[4.5, 14], [6, 2.5], [13.5, 9]])), G);
    ZW.lay(P, ZW.Mir(ZW.Poly([[6.5, 11.5], [7, 4.5], [11.5, 9]])), Pk, true);
    ZW.lay(P, ZW.E(14, 15.5, 10.4, 8), G, true);
    ZW.lay(P, ZW.U(ZW.E(12.2, 19.6, 2.6, 2), ZW.E(15.8, 19.6, 2.6, 2)), Wt);     // jaśniejszy pyszczek bez linii
    P.pts([[13, 8], [13, 9], [15, 8], [15, 9], [14, 8], [14, 9], [14, 10]], Gd, 1);
    ZW.eyes(P, 8, 13, 10);
    ZW.blush(P, 6, 18, 15);
    P.pts([[13, 18], [14, 18], [15, 18], [14, 19]], "#ff7f9e", 1);
    P.pts([[14, 20], [13, 21], [15, 21], [12, 20], [16, 20]], "#3a3a48", 1);   // buzia „w”
    const out = PX.finish(P, { shine: [[9, 10]] });
    return ZW.over(out, ZW.mirPts([[1, 17], [2, 17], [3, 17], [1, 20], [2, 20], [3, 19]]));
} });

RYS.push({ id: "z_pies", n: "Piesek (jamniczek)", v: 3, draw() {
    const P = PX.canvas(29), B = "#d39a60", Bd = "#8a5530", T = "#f6e2bd";
    ZW.lay(P, ZW.E(14, 14, 9.2, 8.6), B);
    ZW.lay(P, ZW.E(14, 19.5, 5.4, 3.6), T, true);
    // uszy: od czubka głowy w dół, zaokrąglone na dole
    ZW.lay(P, ZW.Mir(ZW.U(ZW.Poly([[5.5, 7], [9.5, 5.5], [8.5, 16], [4, 17]]), ZW.E(5.8, 17.5, 2.6, 3.4))), Bd, true);
    ZW.eyes(P, 9, 12, 8);
    ZW.blush(P, 9, 17, 9);
    P.pts([[13, 17], [14, 17], [15, 17], [14, 18]], ZW.K, 1).set(13, 17, "#7a7a7a", 1);
    P.pts([[14, 19], [13, 20], [15, 20], [12, 19], [16, 19]], ZW.K, 1);
    P.pts([[14, 21], [15, 21]], "#ef8fa0", 1);
    return PX.finish(P, { shine: [[11, 8]] });
} });

RYS.push({ id: "z_krolik", n: "Króliczek", v: 3, draw() {
    const P = PX.canvas(29), Wt = "#f4eef4", Pk = "#ffb3c6", D = "#5a4650";
    ZW.lay(P, ZW.Mir(ZW.E(9.5, 7, 2.8, 6.4)), Wt);
    ZW.lay(P, ZW.Mir(ZW.E(9.5, 7.5, 1.3, 4.4)), Pk, true);
    ZW.lay(P, ZW.E(14, 18.5, 9.4, 7.4), Wt, true);
    ZW.eyes(P, 8, 16, 10);
    ZW.blush(P, 6, 21, 15);
    P.pts([[13, 20], [14, 20], [15, 20], [14, 21]], "#ff7f9e", 1);
    P.pts([[14, 22], [13, 22], [15, 22]], D, 1);
    P.pts([[13, 23], [14, 23], [13, 24], [14, 24]], ZW.W, 1);                  // dwa ząbki
    P.pts([[12, 23], [12, 24], [15, 23], [15, 24], [13, 25], [14, 25]], D, 1);
    P.set(14, 23, "#dcd6e6", 1).set(14, 24, "#dcd6e6", 1);
    return PX.finish(P, { shine: [[8, 14]] });
} });

RYS.push({ id: "z_kura", n: "Kurka", v: 3, draw() {
    const P = PX.canvas(29), Wt = "#fbf7f0", R = "#e8483e", Y = "#ffc93c", Yd = "#e0a020";
    ZW.lay(P, ZW.U(ZW.E(11, 4.8, 2.4, 2.6), ZW.E(14.5, 3.6, 2.4, 2.8), ZW.E(18, 5, 2.2, 2.4)), R);
    ZW.lay(P, ZW.E(14, 15, 9, 9.6), Wt, true);
    P.pts([[13, 19], [14, 19], [15, 19], [13, 20], [14, 20], [15, 20], [14, 21]], R, 1); // korale
    P.pts([[12, 19], [16, 19], [12, 20], [16, 20], [13, 21], [15, 21], [14, 22]], ZW.K, 1);
    P.pts([[11, 15], [12, 15], [13, 15], [14, 15], [15, 15], [16, 15], [17, 15], [12, 16], [13, 16], [14, 16], [15, 16], [16, 16], [13, 17], [14, 17], [15, 17]], Y, 1);
    P.pts([[12, 16], [13, 16], [14, 16], [15, 16], [16, 16]], Yd, 1).pts([[13, 16], [14, 16], [15, 16]], Y, 1);
    P.pts([[10, 15], [18, 15], [11, 16], [17, 16], [12, 17], [16, 17], [13, 18], [14, 18], [15, 18], [11, 14], [12, 14], [13, 14], [14, 14], [15, 14], [16, 14], [17, 14]], ZW.K, 1);
    ZW.eyes(P, 8, 10, 10);
    ZW.blush(P, 6, 15, 15);
    return PX.finish(P, { shine: [[9, 8]] });
} });

RYS.push({ id: "z_krolik", n: "Króliczek", v: 4, draw() {
    const P = PX.canvas(29), Wt = "#f4eef4", Pk = "#ffb3c6", D = "#5a4650";
    ZW.lay(P, ZW.Mir(ZW.E(9.5, 7, 2.8, 6.4)), Wt);
    ZW.lay(P, ZW.Mir(ZW.E(9.5, 7.5, 1.3, 4.4)), Pk, true);
    ZW.lay(P, ZW.E(14, 18.5, 9.4, 7.4), Wt, true);
    ZW.eyes(P, 8, 16, 10);
    ZW.blush(P, 6, 21, 15);
    P.pts([[13, 20], [14, 20], [15, 20], [14, 21]], "#ff7f9e", 1);
    P.pts([[14, 22], [13, 23], [15, 23], [12, 22], [16, 22]], D, 1);         // buzia „w”
    return PX.finish(P, { shine: [[8, 14]] });
} });

// ── Piesek bajkowy: duże oczy 4×5 z dwoma błyskami, miękkie uszy-łezki, nosek z błyskiem, języczek ──
ZW.bigEye = (P, x, y) => {
    P.pts([[x + 1, y], [x + 2, y], [x, y + 1], [x + 1, y + 1], [x + 2, y + 1], [x + 3, y + 1], [x, y + 2], [x + 1, y + 2], [x + 2, y + 2], [x + 3, y + 2],
        [x, y + 3], [x + 1, y + 3], [x + 2, y + 3], [x + 3, y + 3], [x + 1, y + 4], [x + 2, y + 4]], ZW.K, 1);
    P.set(x + 1, y + 1, ZW.W, 1).set(x + 2, y + 1, ZW.W, 1).set(x + 1, y + 2, ZW.W, 1).set(x + 2, y + 3, "#9aa0b8", 1);
};
ZW.puppy = (o) => {
    const P = PX.canvas(29), T = "#fbf1df", Kn = "#2a2226";
    if (o.tuft) ZW.lay(P, ZW.U(ZW.E(13, 5.5, 1.6, 2.2), ZW.E(15.2, 5, 1.4, 2.4)), o.head);         // czupryna
    ZW.lay(P, ZW.U(ZW.E(14, 14.5, 9.6, 8.6), ZW.E(14, 18, 8.4, 6)), o.head, !!o.tuft);           // głowa
    if (o.patch) ZW.lay(P, ZW.And(ZW.E(14, 14.5, 9.6, 8.6), ZW.E(o.patch[0], o.patch[1], 3.6, 3.4)), o.patchC);
    ZW.lay(P, ZW.U(ZW.E(11.6, 20, 3.8, 2.8), ZW.E(16.4, 20, 3.8, 2.8)), T, true);              // pyszczek
    // uszy-łezki, przed głową, lekko na zewnątrz
    const ear = (x, y) => ZW.U(ZW.E(x, y, 3.3, 5.6), ZW.E(x + (x < 14 ? -0.6 : 0.6), y + 3.2, 3, 3));
    ZW.lay(P, ZW.U(ear(5.2, 11.5), ear(22.8, 11.5)), o.ear, true);
    if (o.bow) { ZW.lay(P, ZW.U(ZW.E(21, 5.5, 1.8, 1.6), ZW.E(25, 5.5, 1.8, 1.6)), o.bow, true); P.set(23, 5, ZW.K, 1).set(23, 6, ZW.K, 1).set(22, 5, o.bow, 1); }
    ZW.bigEye(P, 8, 12); ZW.bigEye(P, 16, 12);
    ZW.blush(P, 7, 18, 13, "#ff9fb8");
    P.pts([[12, 17], [13, 17], [14, 17], [15, 17], [16, 17], [12, 18], [13, 18], [14, 18], [15, 18], [16, 18], [13, 19], [14, 19], [15, 19]], Kn, 1).set(13, 17, "#8a8490", 1);
    P.pts([[14, 20], [13, 21], [12, 21], [15, 21], [16, 21]], Kn, 1);
    if (o.tongue) P.pts([[13, 22], [14, 22], [15, 22], [13, 23], [14, 23], [15, 23]], "#ef8fa0", 1).set(14, 23, "#d96f86", 1);
    return PX.finish(P, { shine: o.shine || [[10, 8]] });
};
RYS.push({ id: "z_pies", n: "Piesek A (jamniczek z łatką)", v: 4, draw() {
    return ZW.puppy({ head: "#e3a96b", ear: "#8a5530", patch: [18, 13.5], patchC: "#b9773f", tongue: true });
} });
RYS.push({ id: "z_pies", n: "Piesek B (biały szczeniaczek)", v: 5, draw() {
    return ZW.puppy({ head: "#fbf7f0", ear: "#c98a55", patch: [10, 13.5], patchC: "#e2b07a", tongue: true, tuft: true });
} });
RYS.push({ id: "z_pies", n: "Piesek C (z kokardką)", v: 6, draw() {
    return ZW.puppy({ head: "#f2c27e", ear: "#c98040", bow: "#ff7fa6", tongue: true });
} });

ZW.puppy2 = (o) => {
    const P = PX.canvas(29), T = "#fbf1df", Kn = "#2a2226", Pk = "#ef8fa0";
    if (o.tuft) ZW.lay(P, ZW.U(ZW.E(13, 4.5, 1.6, 2.2), ZW.E(15.2, 4, 1.4, 2.4)), o.head);
    ZW.lay(P, ZW.U(ZW.E(14, 13, 10, 8.6), ZW.E(14, 17, 9, 6.4)), o.head, !!o.tuft);
    if (o.patch) ZW.lay(P, ZW.And(ZW.E(14, 13, 10, 8.6), ZW.E(o.patch[0], o.patch[1], 4, 3.6)), o.patchC);
    ZW.lay(P, ZW.E(14, 19.5, 5.4, 3.9), T);                                                       // pyszczek bez linii, miękko
    const ear = (x) => ZW.U(ZW.E(x, 11.5, 3.2, 5.4), ZW.E(x + (x < 14 ? -0.7 : 0.7), 15.5, 3.1, 3.4));
    ZW.lay(P, ZW.U(ear(5.2), ear(22.8)), o.ear, true);
    if (o.bow) { ZW.lay(P, ZW.U(ZW.E(20.5, 4.5, 1.9, 1.7), ZW.E(24.5, 4.5, 1.9, 1.7)), o.bow, true); P.set(22, 4, ZW.K, 1).set(22, 5, ZW.K, 1).set(23, 4, o.bow, 1).set(23, 5, o.bow, 1); }
    ZW.bigEye(P, 8, 10); ZW.bigEye(P, 17, 10);
    ZW.blush(P, 7, 16, 13, "#ff9fb8");
    P.pts([[13, 16], [14, 16], [15, 16], [12, 17], [13, 17], [14, 17], [15, 17], [16, 17], [13, 18], [14, 18], [15, 18]], Kn, 1).set(13, 16, "#8a8490", 1);
    P.pts([[14, 19], [14, 20], [13, 21], [12, 20], [15, 21], [16, 20]], Kn, 1);
    if (o.tongue) P.pts([[14, 21], [13, 22], [14, 22], [15, 22], [14, 23]], Pk, 1).pts([[12, 22], [16, 22], [13, 23], [15, 23], [14, 24]], Kn, 1).set(14, 22, "#d96f86", 1);
    return PX.finish(P, { shine: o.shine || [[10, 6], [11, 5]] });
};
RYS.push({ id: "z_pies", n: "Piesek A (jamniczek z łatką)", v: 7, draw() {
    return ZW.puppy2({ head: "#e3a96b", ear: "#8a5530", patch: [18.5, 11.5], patchC: "#a8663a", tongue: true });
} });
RYS.push({ id: "z_pies", n: "Piesek B (biały szczeniaczek)", v: 8, draw() {
    return ZW.puppy2({ head: "#fbf7f0", ear: "#c98a55", patch: [9.5, 11.5], patchC: "#e9bd8a", tongue: true, tuft: true, shine: [] });
} });
RYS.push({ id: "z_pies", n: "Piesek C (z kokardką)", v: 9, draw() {
    return ZW.puppy2({ head: "#f2c27e", ear: "#c98040", bow: "#ff7fa6", tongue: true });
} });

// ── trzy pieski jako osobne zwierzęta zestawu (wybór autora: wszystkie trzy) ──
[["z_piesA", 7, "Piesek A (jamniczek)"], ["z_piesB", 8, "Piesek B (szczeniaczek)"], ["z_piesC", 9, "Piesek C (z kokardką)"]].forEach(([id, v, n]) => {
    const src = RYS.find((r) => r.id === "z_pies" && r.v === v);
    RYS.push({ id, n, v: 1, draw: src.draw });
});

// ═══ GRUPA 2: SAFARI (oczy bajkowe 4×5 jak u piesków) ═══
ZW.eyes2 = (P, x, y, d) => { ZW.bigEye(P, x, y); ZW.bigEye(P, x + d, y); };
ZW.ring = (cx, cy, R, n, r, a0) => ZW.U(...Array.from({ length: n }, (_, i) => { const a = (a0 || 0) + (i * 2 * Math.PI) / n; return ZW.E(cx + Math.cos(a) * R, cy + Math.sin(a) * R, r, r); }));

RYS.push({ id: "z_lew", n: "Lew", v: 1, draw() {
    const P = PX.canvas(29), M = "#e0832e", Y = "#ffc95c", T = "#fff0c8", Br = "#6a3a22";
    ZW.lay(P, ZW.U(ZW.E(14, 14, 10.5, 10.5), ZW.ring(14, 14, 10.4, 11, 2.6, -Math.PI / 2)), M);      // grzywa
    ZW.lay(P, ZW.Mir(ZW.E(8.5, 7.5, 2.4, 2.4)), Y, true);                                          // uszka
    ZW.lay(P, ZW.E(14, 15, 7.6, 7.2), Y, true);                                                   // twarz
    ZW.lay(P, ZW.U(ZW.E(12.2, 19.2, 2.6, 2), ZW.E(15.8, 19.2, 2.6, 2)), T);                       // pyszczek
    ZW.eyes2(P, 9, 11, 7);
    ZW.blush(P, 8, 17, 11, "#ff9f8a");
    P.pts([[13, 17], [14, 17], [15, 17], [14, 18]], Br, 1);
    P.pts([[14, 19], [13, 20], [15, 20], [12, 19], [16, 19]], Br, 1);
    return PX.finish(P, { shine: [[6, 4], [7, 4]] });
} });

RYS.push({ id: "z_tygrys", n: "Tygrys", v: 1, draw() {
    const P = PX.canvas(29), O = "#ff9a3c", Wt = "#fbf3e6", K = ZW.K;
    ZW.lay(P, ZW.Mir(ZW.E(7, 6.5, 3, 3)), O);
    ZW.lay(P, ZW.Mir(ZW.E(7.2, 6.8, 1.5, 1.5)), Wt, true);
    ZW.lay(P, ZW.U(ZW.E(14, 15, 10.2, 8.4), ZW.Mir(ZW.Poly([[3.6, 15], [6, 21], [1.5, 20]]))), O, true); // głowa z bokobrodami
    ZW.lay(P, ZW.U(ZW.E(11.6, 19.6, 3.4, 2.8), ZW.E(16.4, 19.6, 3.4, 2.8)), Wt, true);
    // paski
    P.pts([[14, 7], [14, 8], [14, 9], [12, 8], [12, 9], [16, 8], [16, 9]], K, 1);
    P.pts(ZW.mirPts([[5, 12], [6, 12], [7, 13], [4, 15], [5, 15], [6, 15]]), K, 1);
    ZW.eyes2(P, 8, 11, 9);
    ZW.blush(P, 7, 17, 13, "#ff7f7f");
    P.pts([[13, 17], [14, 17], [15, 17], [14, 18]], "#ff7f9e", 1);
    P.pts([[14, 19], [13, 20], [15, 20], [12, 19], [16, 19]], "#3a2a22", 1);
    return PX.finish(P, { shine: [[9, 9]] });
} });

RYS.push({ id: "z_slon", n: "Słoń", v: 1, draw() {
    const P = PX.canvas(29), G = "#a9b4cc", Pk = "#f5b8c8";
    ZW.lay(P, ZW.Mir(ZW.E(4.6, 13, 4.4, 6.4)), G);                                                 // uszy
    ZW.lay(P, ZW.Mir(ZW.E(4.4, 13.2, 2.6, 4.4)), Pk, true);
    ZW.lay(P, ZW.E(14, 12.5, 8, 8), G, true);                                                      // głowa
    // trąba: w dół i zawinięta w prawo
    ZW.lay(P, ZW.U(ZW.Poly([[11.5, 15], [16.5, 15], [16, 23], [12, 23]]), ZW.E(14.5, 23, 2.6, 2.2), ZW.E(17, 22.5, 1.8, 2)), G);
    P.pts([[13, 19], [14, 19], [15, 19], [13, 21], [14, 21], [15, 21]], "#8f9ab4", 1);           // fałdki
    ZW.eyes2(P, 8, 9, 9);
    ZW.blush(P, 7, 15, 13, "#ff9fb8");
    return PX.finish(P, { shine: [[10, 6]] });
} });

RYS.push({ id: "z_zyrafa", n: "Żyrafa", v: 1, draw() {
    const P = PX.canvas(29), Y = "#ffd36b", Bp = "#d98f3f", Sn = "#ffe9b5", Br = "#8a5530";
    ZW.lay(P, ZW.Mir(ZW.Poly([[10.5, 8], [11.5, 3], [12.5, 8]])), Y);                              // różki
    ZW.lay(P, ZW.Mir(ZW.E(11.5, 2.5, 1.6, 1.6)), Br);
    ZW.lay(P, ZW.Mir(ZW.Poly([[8.5, 10], [2.5, 8.5], [3.5, 12], [8.5, 12.5]])), Y);                 // uszy na boki
    ZW.lay(P, ZW.U(ZW.E(14, 13, 6.6, 6.4), ZW.E(14, 19, 6, 6)), Y, true);                         // głowa
    ZW.lay(P, ZW.E(14, 21, 5.2, 3.8), Sn, true);                                                  // pyszczek
    [[9, 8], [18, 9], [8, 15], [20, 16], [14, 7]].forEach(([x, y]) => ZW.lay(P, ZW.And(ZW.E(14, 13, 6.6, 6.4), ZW.E(x, y, 1.5, 1.2)), Bp));
    ZW.eyes2(P, 9, 11, 7);
    ZW.blush(P, 9, 17, 9, "#ff9f8a");
    P.pts([[12, 21], [16, 21]], Br, 1);
    P.pts([[13, 23], [14, 23], [15, 23]], Br, 1);
    return PX.finish(P, { shine: [[10, 8]] });
} });

RYS.push({ id: "z_zebra", n: "Zebra", v: 1, draw() {
    const P = PX.canvas(29), Wt = "#fbf9f4", K = "#2a2830", Gm = "#6d6878";
    ZW.lay(P, ZW.U(ZW.E(14, 4, 2.6, 2.6), ZW.E(14, 6, 2.2, 2)), K);                                // grzywka
    ZW.lay(P, ZW.Mir(ZW.Poly([[9, 9], [7.5, 2], [11.5, 7]])), Wt);                                 // uszy
    ZW.lay(P, ZW.U(ZW.E(14, 12.5, 7, 6.4), ZW.E(14, 18.5, 6, 6)), Wt, true);
    ZW.lay(P, ZW.E(14, 21.2, 5.2, 3.6), Gm, true);                                                // ciemny pyszczek
    const head = ZW.U(ZW.E(14, 12.5, 7, 6.4), ZW.E(14, 18.5, 6, 6));
    // paski po bokach (łuki) i na czole
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        if (!head(x, y) || P.g[y][x] !== Wt) continue;
        const d = Math.abs(x - 14);
        if (d >= 5 && (y + Math.round(d * 0.5)) % 3 === 0) P.set(x, y, K, 1);
        if (d <= 1 && y >= 8 && y <= 11 && y % 2 === 0) P.set(x, y, K, 1);
    }
    P.pts([[12, 21], [16, 21]], "#2a2830", 1);
    ZW.eyes2(P, 8, 12, 9);
    ZW.blush(P, 8, 17, 11, "#ff9fb8");
    return PX.finish(P, {});
} });

RYS.push({ id: "z_hipcio", n: "Hipopotam", v: 1, draw() {
    const P = PX.canvas(29), H = "#b3a4cf", L = "#d6cbe8", Pk = "#f5b8c8";
    ZW.lay(P, ZW.Mir(ZW.E(8, 5.5, 2, 2)), H);
    ZW.lay(P, ZW.Mir(ZW.E(8, 5.6, 0.9, 0.9)), Pk, true);
    ZW.lay(P, ZW.E(14, 11, 7.6, 5.6), H, true);                                                   // czoło
    ZW.lay(P, ZW.E(14, 18.5, 11, 6.6), H);                                                        // szeroki pysk
    ZW.lay(P, ZW.E(14, 19, 9.4, 5), L, true);
    P.pts([[10, 17], [11, 17], [17, 17], [18, 17], [10, 18], [18, 18]], "#7d6a9e", 1);           // dziurki
    P.pts([[11, 23], [17, 23]], ZW.W, 1).pts([[11, 22], [17, 22]], ZW.W, 1);                     // ząbki
    ZW.eyes2(P, 8, 8, 9);
    ZW.blush(P, 4, 17, 19, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 6]] });
} });

RYS.push({ id: "z_nosorozec", n: "Nosorożec", v: 1, draw() {
    const P = PX.canvas(29), G = "#b6b9c4", L = "#d3d6de", Hn = "#f3e4c4";
    ZW.lay(P, ZW.Mir(ZW.Poly([[6.5, 10], [4, 3], [10, 7.5]])), G);                                 // uszy
    ZW.lay(P, ZW.U(ZW.E(14, 13, 7.6, 6.6), ZW.E(14, 18.5, 7, 6)), G, true);
    ZW.lay(P, ZW.E(14, 21, 6, 3.6), L, true);                                                     // pyszczek
    ZW.lay(P, ZW.Poly([[11, 18.5], [17, 18.5], [15, 10], [14, 9.5]]), Hn, true);                  // duży róg
    ZW.lay(P, ZW.Poly([[12.5, 9], [15.5, 9], [14.5, 5.5]]), Hn, true);                            // mały róg
    P.pts([[11, 21], [17, 21]], "#5a5d68", 1);
    ZW.eyes2(P, 7, 12, 11);
    ZW.blush(P, 6, 18, 15, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 9]] });
} });

RYS.push({ id: "z_malpka", n: "Małpka", v: 1, draw() {
    const P = PX.canvas(29), B = "#a8683a", F = "#f6d2a2", Br = "#5a3420";
    ZW.lay(P, ZW.Mir(ZW.E(4, 14, 3.4, 3.6)), B);                                                   // uszy
    ZW.lay(P, ZW.Mir(ZW.E(4.2, 14, 1.8, 2)), F, true);
    ZW.lay(P, ZW.E(14, 14, 9.4, 9.2), B, true);                                                   // głowa
    ZW.lay(P, ZW.U(ZW.E(11, 12.5, 3.8, 3.8), ZW.E(17, 12.5, 3.8, 3.8), ZW.E(14, 18.5, 7, 4.6)), F, true); // buzia w serduszko
    P.pts([[13, 6], [14, 5], [15, 6], [14, 6]], B);                                                // czubek
    ZW.eyes2(P, 9, 10, 7);
    ZW.blush(P, 8, 16, 11, "#ff9f8a");
    P.pts([[13, 16], [15, 16]], Br, 1);
    P.pts([[11, 19], [12, 20], [13, 20], [14, 20], [15, 20], [16, 20], [17, 19]], Br, 1);
    return PX.finish(P, { shine: [[8, 8]] });
} });

RYS.push({ id: "z_tygrys", n: "Tygrys", v: 2, draw() {
    const P = PX.canvas(29), O = "#ff9a3c", Wt = "#fbf3e6", K = ZW.K;
    ZW.lay(P, ZW.Mir(ZW.E(6.5, 6.5, 3, 3)), O);
    ZW.lay(P, ZW.Mir(ZW.E(6.7, 6.8, 1.5, 1.5)), Wt, true);
    ZW.lay(P, ZW.E(14, 15, 10.4, 8.6), O, true);
    ZW.lay(P, ZW.U(ZW.E(11.8, 19.8, 3.4, 2.6), ZW.E(16.2, 19.8, 3.4, 2.6)), Wt);
    ZW.lay(P, ZW.Mir(ZW.E(5.5, 17.5, 2, 2.2)), Wt);                                                // białe policzki
    P.pts([[14, 7], [14, 8], [14, 9], [12, 8], [12, 9], [16, 8], [16, 9]], K, 1);
    P.pts(ZW.mirPts([[4, 11], [5, 11], [6, 12], [4, 14], [5, 14], [6, 14]]), K, 1);
    ZW.eyes2(P, 8, 11, 9);
    ZW.blush(P, 8, 17, 11, "#ff7f7f");
    P.pts([[13, 17], [14, 17], [15, 17], [14, 18]], "#ff7f9e", 1);
    P.pts([[14, 19], [13, 20], [15, 20], [12, 19], [16, 19]], "#3a2a22", 1);
    return PX.finish(P, { shine: [[9, 9]] });
} });

RYS.push({ id: "z_zebra", n: "Zebra", v: 2, draw() {
    const P = PX.canvas(29), Wt = "#fbf9f4", K = "#2a2830", Gm = "#6d6878";
    ZW.lay(P, ZW.Mir(ZW.Poly([[8.5, 9], [6.5, 2.5], [11.5, 7]])), Wt);
    ZW.lay(P, ZW.Mir(ZW.Poly([[8.7, 7.5], [7.6, 4.5], [10, 7]])), K);
    const head = ZW.U(ZW.E(14, 12.5, 7.6, 6.6), ZW.E(14, 18.5, 6.4, 6));
    ZW.lay(P, head, Wt, true);
    // grzywka: czarno-białe kosmyki
    ZW.lay(P, ZW.U(ZW.E(12.5, 5.5, 1.4, 2.2), ZW.E(15.5, 5.5, 1.4, 2.2), ZW.E(14, 4.5, 1.4, 2.4)), K);
    P.pts([[14, 4], [14, 5]], "#ffffff", 1);
    // paski: od brzegu do środka, lekko w dół
    for (let s = 0; s < 4; s++) {
        const y0 = 9 + s * 3;
        for (let i = 0; i < 4 - (s === 3 ? 1 : 0); i++) { [[6 + i, y0 + (i >> 1)], [22 - i, y0 + (i >> 1)]].forEach(([x, y]) => { if (head(x, y)) P.set(x, y, K, 1); }); }
    }
    P.pts([[13, 8], [14, 8], [15, 8], [13, 10], [14, 10], [15, 10]], K, 1);
    ZW.lay(P, ZW.E(14, 21.5, 5.4, 3.4), Gm, true);
    P.pts([[12, 21], [16, 21]], K, 1);
    ZW.eyes2(P, 8, 12, 9);
    ZW.blush(P, 8, 17, 11, "#ff9fb8");
    return PX.finish(P, {});
} });

RYS.push({ id: "z_nosorozec", n: "Nosorożec", v: 2, draw() {
    const P = PX.canvas(29), G = "#b6b9c4", L = "#d3d6de", Hn = "#f3e4c4";
    ZW.lay(P, ZW.Mir(ZW.Poly([[6.5, 10], [4, 3], [10, 7.5]])), G);
    ZW.lay(P, ZW.U(ZW.E(14, 12, 8.4, 6.6), ZW.E(14, 18.5, 7.6, 6.4)), G, true);
    ZW.lay(P, ZW.E(14, 21, 6.6, 3.9), L, true);
    // róg: z pyszczka w górę, zakrzywiony do tyłu
    ZW.lay(P, ZW.Poly([[11.5, 19], [16.5, 19], [15.5, 14], [14.5, 10.5], [13.8, 13]]), Hn, true);
    P.pts([[11, 22], [17, 22]], "#5a5d68", 1);
    ZW.eyes2(P, 6, 11, 13);
    ZW.blush(P, 5, 17, 17, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 8]] });
} });

RYS.push({ id: "z_zebra", n: "Zebra", v: 3, draw() {
    const P = PX.canvas(29), Wt = "#fbf9f4", K = "#2a2830", Gm = "#6d6878";
    ZW.lay(P, ZW.Mir(ZW.Poly([[8.5, 9], [6.5, 2.5], [11.5, 7]])), Wt);
    ZW.lay(P, ZW.Mir(ZW.Poly([[8.7, 7.5], [7.6, 4.5], [10, 7]])), K);
    const head = ZW.U(ZW.E(14, 12, 8.6, 6.8), ZW.E(14, 18.5, 6.8, 6.2));
    ZW.lay(P, head, Wt, true);
    ZW.lay(P, ZW.U(ZW.E(12.6, 4.8, 1.5, 2), ZW.E(15.4, 4.8, 1.5, 2)), K);                         // grzywka
    // paski-szewrony na czole i policzkach (2 px przerwy białej)
    const ch = (y, x0) => { for (let x = x0; x <= 13; x++) { const yy = y + Math.round((13 - x) * 0.35); [x, 28 - x].forEach((xx) => { if (head(xx, yy) && head(xx - 1, yy) && head(xx + 1, yy)) P.set(xx, yy, K, 1); }); } };
    ch(7, 7); ch(10, 6);
    P.pts(ZW.mirPts([[7, 17], [8, 17], [9, 18], [8, 20], [9, 20]]), K, 1);
    ZW.lay(P, ZW.E(14, 21.5, 5.6, 3.4), Gm, true);
    P.pts([[12, 21], [16, 21]], K, 1);
    ZW.eyes2(P, 7, 12, 11);
    ZW.blush(P, 10, 17, 7, "#ff9fb8");
    return PX.finish(P, {});
} });

RYS.push({ id: "z_nosorozec", n: "Nosorożec", v: 3, draw() {
    const P = PX.canvas(29), G = "#b6b9c4", L = "#d3d6de", Hn = "#f6ead0";
    ZW.lay(P, ZW.Mir(ZW.Poly([[6.5, 10], [4, 3], [10, 7.5]])), G);
    ZW.lay(P, ZW.U(ZW.E(14, 12, 8.4, 6.6), ZW.E(14, 18.5, 7.6, 6.4)), G, true);
    ZW.lay(P, ZW.E(14, 21, 6.6, 3.9), L, true);
    ZW.lay(P, ZW.Poly([[11, 19.5], [17, 19.5], [15.2, 13], [14, 7.5], [12.8, 13]]), Hn, true);
    P.pts([[11, 22], [17, 22]], "#5a5d68", 1);
    ZW.eyes2(P, 6, 12, 13);
    ZW.blush(P, 5, 18, 17, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 8]] });
} });

RYS.push({ id: "z_zebra", n: "Zebra", v: 4, draw() {
    const P = PX.canvas(29), Wt = "#fbf9f4", K = "#2a2830", Gm = "#6d6878";
    ZW.lay(P, ZW.Mir(ZW.Poly([[8, 9], [5.5, 2.5], [11, 6.5]])), Wt);
    ZW.lay(P, ZW.Mir(ZW.Poly([[8.2, 7.5], [6.7, 4.5], [9.5, 6.8]])), K);
    const head = ZW.U(ZW.E(14, 12, 9.4, 7), ZW.E(14, 18.5, 7.2, 6.2));
    ZW.lay(P, head, Wt, true);
    ZW.lay(P, ZW.U(ZW.E(12.6, 4.6, 1.5, 2), ZW.E(15.4, 4.6, 1.5, 2)), K);
    const ch = (y, x0) => { for (let x = x0; x <= 13; x++) { const yy = y + Math.round((13 - x) * 0.4); [x, 28 - x].forEach((xx) => { if (head(xx, yy) && head(xx - 1, yy) && head(xx + 1, yy)) P.set(xx, yy, K, 1).set(xx, yy + 1, K, 1); }); } };
    ch(7, 6); ch(10, 4);                                                                         // grube szewrony na czole
    P.pts(ZW.mirPts([[6, 16], [7, 16], [8, 17], [6, 18], [7, 19], [8, 19], [9, 20]]), K, 1);
    ZW.lay(P, ZW.E(14, 21.5, 5.8, 3.4), Gm, true);
    P.pts([[12, 21], [16, 21]], K, 1);
    ZW.eyes2(P, 8, 12, 9);
    ZW.blush(P, 10, 18, 7, "#ff9fb8");
    return PX.finish(P, {});
} });

RYS.push({ id: "z_nosorozec", n: "Nosorożec", v: 4, draw() {
    const P = PX.canvas(29), G = "#b6b9c4", L = "#d3d6de", Hn = "#f6ead0";
    ZW.lay(P, ZW.Mir(ZW.Poly([[7, 11], [4, 4.5], [10.5, 8.5]])), G);
    ZW.lay(P, ZW.U(ZW.E(14, 13.5, 8.6, 6.4), ZW.E(14, 19, 7.6, 6)), G, true);
    ZW.lay(P, ZW.E(14, 21.5, 6.6, 3.6), L, true);
    // wielki róg wystaje ponad głowę
    ZW.lay(P, ZW.Poly([[10.8, 20], [17.2, 20], [16.2, 12], [14.8, 6], [14, 1.5], [13.2, 6], [11.8, 12]]), Hn, true);
    P.pts([[11, 22], [17, 22]], "#5a5d68", 1);
    ZW.eyes2(P, 6, 13, 13);
    ZW.blush(P, 6, 19, 15, "#ff9fb8");
    return PX.finish(P, { shine: [[8, 10]] });
} });

RYS.push({ id: "z_nosorozec", n: "Nosorożec", v: 5, draw() {
    const P = PX.canvas(29), G = "#b6b9c4", L = "#d3d6de", Hn = "#f6ead0";
    ZW.lay(P, ZW.Mir(ZW.Poly([[7, 11], [4, 4.5], [10.5, 8.5]])), G);
    ZW.lay(P, ZW.U(ZW.E(14, 13.5, 8.6, 6.4), ZW.E(14, 19, 7.6, 6)), G, true);
    ZW.lay(P, ZW.E(14, 21.5, 6.6, 3.6), L, true);
    ZW.lay(P, ZW.Poly([[9.5, 20], [18.5, 20], [17, 13], [15.4, 7], [14, 2], [12.6, 7], [11, 13]]), Hn, true);
    P.pts([[11, 22], [17, 22]], "#5a5d68", 1);
    ZW.eyes2(P, 5, 13, 15);
    ZW.blush(P, 5, 19, 17, "#ff9fb8");
    return PX.finish(P, { shine: [[8, 10]] });
} });

// ── Domowe z dużymi bajkowymi oczami (jak pieski i Safari): ten sam rysunek, oko 4×5 zamiast 3×4 ──
ZW.withBigEyes = (draw) => () => {
    const old = ZW.eyes;
    ZW.eyes = (P, x, y, d) => ZW.eyes2(P, x - 1, y - 1, d + 1);
    try { return draw(); } finally { ZW.eyes = old; }
};
[["z_kot", 3], ["z_krolik", 4], ["z_mysz", 1], ["z_swinka", 2], ["z_krowa", 2], ["z_owca", 2], ["z_kura", 3]].forEach(([id, v]) => {
    const src = RYS.find((r) => r.id === id && r.v === v);
    RYS.push({ id, n: src.n, v: 10, draw: ZW.withBigEyes(src.draw) });
});

// ═══ GRUPA 3: LAS ═══
RYS.push({ id: "z_lis", n: "Lisek", v: 1, draw() {
    const P = PX.canvas(29), O = "#f08a30", Wt = "#fbf3e6", D = "#5a3420";
    ZW.lay(P, ZW.Mir(ZW.Poly([[4, 12], [5.5, 1.5], [12, 8]])), O);
    ZW.lay(P, ZW.Mir(ZW.Poly([[6, 10], [6.6, 4.5], [10, 8]])), D, true);
    const head = ZW.U(ZW.E(14, 13, 10.4, 6.6), ZW.Poly([[3.8, 14], [24.2, 14], [17, 22], [14, 23.5], [11, 22]]));
    ZW.lay(P, head, O, true);
    ZW.lay(P, ZW.And(head, ZW.Mir(ZW.Poly([[2, 15], [9, 14.5], [13, 18], [14, 24], [10, 22]]))), Wt, true); // białe policzki
    ZW.eyes2(P, 8, 10, 9);
    ZW.blush(P, 7, 16, 13, "#ff9f8a");
    P.pts([[13, 20], [14, 20], [15, 20], [13, 21], [14, 21], [15, 21], [14, 22]], "#2a2226", 1).set(13, 20, "#7a7a7a", 1);
    return PX.finish(P, { shine: [[10, 8]] });
} });

RYS.push({ id: "z_jelen", n: "Jelonek", v: 1, draw() {
    const P = PX.canvas(29), B = "#c98a55", L = "#f3d7b4", A = "#e9cfa0";
    // poroże
    const ant = (s) => { const X = (x) => (s < 0 ? 28 - x : x); P.line(X(10), 8, X(7), 2, A).line(X(9), 8, X(6), 2, A).line(X(8), 5, X(4), 4, A).line(X(8), 6, X(4), 5, A).line(X(7), 3, X(9), 1, A); };
    ant(1); ant(-1);
    ZW.lay(P, ZW.Mir(ZW.E(4.8, 11.5, 3.4, 1.8)), B);
    ZW.lay(P, ZW.Mir(ZW.E(5, 11.5, 1.8, 0.9)), "#f5b8c8", true);
    ZW.lay(P, ZW.U(ZW.E(14, 13, 7.2, 6), ZW.E(14, 19, 5.6, 6)), B, true);
    ZW.lay(P, ZW.E(14, 21.5, 4.4, 3.2), L, true);
    P.pts([[13, 8], [15, 8], [14, 9]], L, 1);                                                      // jasna plamka na czole
    P.pts([[13, 20], [14, 20], [15, 20], [14, 21]], "#2a2226", 1);
    ZW.eyes2(P, 9, 12, 7);
    ZW.blush(P, 8, 18, 11, "#ff9fb8");
    return PX.finish(P, { shine: [[10, 10]] });
} });

RYS.push({ id: "z_dzik", n: "Dzik", v: 1, draw() {
    const P = PX.canvas(29), B = "#8f6e5e", Bd = "#5e463c", Sn = "#d6a894";
    ZW.lay(P, ZW.Mir(ZW.Poly([[5, 11], [5, 3], [11, 7.5]])), B);
    ZW.lay(P, ZW.Mir(ZW.Poly([[6.4, 9.5], [6.5, 5.5], [9.5, 7.6]])), Bd, true);
    ZW.lay(P, ZW.U(ZW.E(14, 13.5, 9.6, 8), ZW.Poly([[13, 5], [14, 2.5], [15, 5]]), ZW.Poly([[11, 6], [11.5, 3.5], [13, 6]]), ZW.Poly([[15, 6], [16.5, 3.5], [17, 6]])), B, true);
    ZW.lay(P, ZW.E(14, 19.5, 5.6, 4), Sn, true);                                                  // ryj
    P.pts([[12, 19], [12, 20], [16, 19], [16, 20]], "#7a4a3a", 1);
    ZW.lay(P, ZW.Mir(ZW.Poly([[8, 19], [9.5, 19], [8.5, 14.5]])), "#fbf7f0", true);               // kły
    ZW.eyes2(P, 8, 10, 9);
    ZW.blush(P, 5, 15, 17, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 8]] });
} });

RYS.push({ id: "z_sowa", n: "Sówka", v: 1, draw() {
    const P = PX.canvas(29), B = "#a8683a", Fc = "#f3d7b4", Y = "#ffc93c";
    ZW.lay(P, ZW.U(ZW.E(14, 15, 10.4, 9.6), ZW.Mir(ZW.Poly([[4.5, 10], [5, 2.5], [10.5, 7]]))), B); // głowa z pióropuszami
    ZW.lay(P, ZW.Mir(ZW.E(10, 14, 4.4, 4.4)), Fc, true);                                           // jasne tarcze wokół oczu
    ZW.eyes2(P, 8, 12, 8);
    ZW.lay(P, ZW.Poly([[12, 17], [16, 17], [14, 21]]), Y, true);                                  // dziób
    P.pts(ZW.mirPts([[9, 21], [10, 22], [11, 21], [8, 23]]), "#7a4a28", 1);                       // piórka
    P.pts([[14, 23], [13, 24], [15, 24]], "#7a4a28", 1);
    return PX.finish(P, { shine: [[6, 9]] });
} });

RYS.push({ id: "z_szop", n: "Szop", v: 1, draw() {
    const P = PX.canvas(29), G = "#a8a8b8", Wt = "#f4f2f6", M = "#4a4a58";
    ZW.lay(P, ZW.Mir(ZW.E(6.5, 6.5, 3, 3)), G);
    ZW.lay(P, ZW.Mir(ZW.E(6.7, 6.8, 1.5, 1.5)), Wt, true);
    const head = ZW.U(ZW.E(14, 13.5, 10.2, 7.6), ZW.Poly([[4, 15], [24, 15], [17, 22], [14, 23.5], [11, 22]]));
    ZW.lay(P, head, G, true);
    ZW.lay(P, ZW.And(head, ZW.U(ZW.E(14, 9, 5, 2.6), ZW.E(14, 19.5, 4.6, 4.2))), Wt, true);      // białe czoło i pyszczek
    ZW.lay(P, ZW.And(head, ZW.Mir(ZW.Poly([[3.5, 12], [12.5, 11.5], [13.5, 15], [10, 17.5], [5, 17]]))), M, true); // maska
    P.pts([[14, 6], [14, 7], [14, 8], [14, 9]], "#8a8a9c", 1);
    ZW.eyes2(P, 8, 11, 9);
    P.pts([[13, 19], [14, 19], [15, 19], [14, 20]], "#2a2226", 1);
    P.pts([[14, 21], [13, 22], [15, 22]], "#2a2226", 1);
    return PX.finish(P, { shine: [[10, 7]] });
} });

RYS.push({ id: "z_bobr", n: "Bóbr", v: 1, draw() {
    const P = PX.canvas(29), B = "#a8683a", T = "#e9bd8a", Br = "#5a3420";
    ZW.lay(P, ZW.Mir(ZW.E(6.5, 7.5, 2.2, 2.2)), B);
    ZW.lay(P, ZW.Mir(ZW.E(6.6, 7.6, 1, 1)), Br, true);
    ZW.lay(P, ZW.E(14, 14.5, 9.8, 9), B, true);
    ZW.lay(P, ZW.U(ZW.E(11.6, 18.5, 3.6, 2.8), ZW.E(16.4, 18.5, 3.6, 2.8)), T, true);
    P.pts([[13, 16], [14, 16], [15, 16], [13, 17], [14, 17], [15, 17]], Br, 1).set(13, 16, "#8a6a5a", 1);
    ZW.lay(P, ZW.Poly([[11.5, 20.5], [16.5, 20.5], [16.5, 25], [11.5, 25]]), "#fbf7f0", true);      // wielkie ząbki
    P.pts([[14, 21], [14, 22], [14, 23]], ZW.K, 1);
    ZW.eyes2(P, 8, 10, 9);
    ZW.blush(P, 6, 16, 16, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 8]] });
} });

RYS.push({ id: "z_mis", n: "Niedźwiadek", v: 1, draw() {
    const P = PX.canvas(29), B = "#9a6038", T = "#e3b27c", Br = "#3a2418";
    ZW.lay(P, ZW.Mir(ZW.E(6, 6.5, 3.4, 3.4)), B);
    ZW.lay(P, ZW.Mir(ZW.E(6.2, 6.8, 1.7, 1.7)), T, true);
    ZW.lay(P, ZW.E(14, 15, 10, 8.8), B, true);
    ZW.lay(P, ZW.E(14, 19.5, 5, 3.6), T, true);
    P.pts([[13, 17], [14, 17], [15, 17], [12, 18], [13, 18], [14, 18], [15, 18], [16, 18], [14, 19]], Br, 1).set(13, 17, "#7a6a64", 1);
    P.pts([[14, 20], [13, 21], [15, 21]], Br, 1);
    ZW.eyes2(P, 8, 12, 9);
    ZW.blush(P, 6, 18, 16, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 9]] });
} });

RYS.push({ id: "z_jez", n: "Jeżyk", v: 1, draw() {
    const P = PX.canvas(29), S = "#8a5a36", Fc = "#f6dcb0";
    // kolce: ząbkowany wieniec
    const spikes = (x, y) => { const dx = x - 14, dy = y - 14, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx); return r <= 9.6 + 2.6 * Math.max(0, Math.cos(a * 9)) && y <= 22; };
    ZW.lay(P, spikes, S);
    const face = ZW.U(ZW.E(14, 15.5, 7, 6), ZW.Poly([[8, 17], [20, 17], [15.5, 23], [14, 24.5], [12.5, 23]]));
    ZW.lay(P, face, Fc, true);
    P.pts([[13, 22], [14, 22], [15, 22], [13, 23], [14, 23], [15, 23]], "#2a2226", 1).set(13, 22, "#7a7a7a", 1);
    ZW.eyes2(P, 9, 13, 7);
    ZW.blush(P, 8, 19, 11, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 6]] });
} });

RYS.push({ id: "z_dzik", n: "Dzik", v: 2, draw() {
    const P = PX.canvas(29), B = "#8f6e5e", Bd = "#4e3a32", Sn = "#d6a894", Wt = "#fbf7f0";
    ZW.lay(P, ZW.Mir(ZW.Poly([[5, 11], [5, 3], [11, 7.5]])), B);
    ZW.lay(P, ZW.Mir(ZW.Poly([[6.4, 9.5], [6.5, 5.5], [9.5, 7.6]])), Bd, true);
    ZW.lay(P, ZW.E(14, 13.5, 9.6, 8), B, true);
    ZW.lay(P, ZW.U(ZW.E(14, 5.5, 2.6, 2.4), ZW.E(12, 6.5, 1.6, 2), ZW.E(16, 6.5, 1.6, 2)), Bd);     // szczecina
    ZW.lay(P, ZW.E(14, 19.5, 5.6, 4), Sn, true);
    P.pts([[12, 19], [12, 20], [16, 19], [16, 20]], "#7a4a3a", 1);
    ZW.lay(P, ZW.Mir(ZW.Poly([[6, 21.5], [9, 21.5], [7.5, 15]])), Wt, true);                     // kły
    ZW.eyes2(P, 8, 10, 9);
    ZW.blush(P, 5, 15, 17, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 8]] });
} });

RYS.push({ id: "z_sowa", n: "Sówka", v: 2, draw() {
    const P = PX.canvas(29), B = "#a8683a", Fc = "#f3d7b4", Y = "#ffc93c";
    ZW.lay(P, ZW.U(ZW.E(14, 15, 10.4, 9.6), ZW.Mir(ZW.Poly([[4.5, 10], [5, 2.5], [10.5, 7]]))), B);
    ZW.lay(P, ZW.Mir(ZW.E(10, 14, 4.4, 4.4)), Fc);                                                 // tarcze bez linii
    ZW.eyes2(P, 8, 12, 8);
    ZW.lay(P, ZW.Poly([[11.5, 16.5], [16.5, 16.5], [14, 21.5]]), Y, true);
    P.pts(ZW.mirPts([[9, 21], [10, 22], [11, 21], [8, 23]]), "#7a4a28", 1);
    P.pts([[14, 23], [13, 24], [15, 24]], "#7a4a28", 1);
    return PX.finish(P, { shine: [[6, 9]] });
} });

RYS.push({ id: "z_szop", n: "Szop", v: 2, draw() {
    const P = PX.canvas(29), G = "#a8a8b8", Wt = "#f4f2f6", M = "#55556a";
    ZW.lay(P, ZW.Mir(ZW.E(6.5, 6.5, 3, 3)), G);
    ZW.lay(P, ZW.Mir(ZW.E(6.7, 6.8, 1.5, 1.5)), Wt, true);
    const head = ZW.U(ZW.E(14, 13.5, 10.2, 7.6), ZW.Poly([[4, 15], [24, 15], [17, 22], [14, 23.5], [11, 22]]));
    ZW.lay(P, head, G, true);
    ZW.lay(P, ZW.And(head, ZW.E(14, 20, 5.6, 4)), Wt);                                             // biały pyszczek
    ZW.lay(P, ZW.And(head, ZW.Mir(ZW.Poly([[3.5, 12.5], [13, 11.5], [13, 14], [10.5, 17], [5.5, 17.5]]))), M); // maska
    P.pts([[14, 7], [14, 8], [14, 9], [14, 10]], "#8a8a9c", 1);
    ZW.eyes2(P, 7, 12, 11);
    ZW.lay(P, ZW.Mir(ZW.E(9, 10, 2, 0.8)), Wt);                                                   // białe brwi
    P.pts([[13, 18], [14, 18], [15, 18], [14, 19]], "#2a2226", 1);
    P.pts([[14, 20], [13, 21], [15, 21]], "#2a2226", 1);
    return PX.finish(P, { shine: [[10, 7]] });
} });

RYS.push({ id: "z_bobr", n: "Bóbr", v: 2, draw() {
    const P = PX.canvas(29), B = "#a8683a", T = "#e9bd8a", Br = "#5a3420";
    ZW.lay(P, ZW.Mir(ZW.E(6.5, 7.5, 2.2, 2.2)), B);
    ZW.lay(P, ZW.Mir(ZW.E(6.6, 7.6, 1, 1)), Br, true);
    ZW.lay(P, ZW.E(14, 14, 9.8, 9), B, true);
    ZW.lay(P, ZW.U(ZW.E(11.6, 18, 3.6, 2.8), ZW.E(16.4, 18, 3.6, 2.8)), T, true);
    P.pts([[13, 15], [14, 15], [15, 15], [13, 16], [14, 16], [15, 16]], Br, 1).set(13, 15, "#8a6a5a", 1);
    ZW.lay(P, ZW.Poly([[10.5, 20], [17.5, 20], [17.5, 24], [10.5, 24]]), "#fbf7f0", true);
    P.pts([[14, 21], [14, 22], [14, 23]], ZW.K, 1);
    ZW.eyes2(P, 8, 9, 9);
    ZW.blush(P, 6, 15, 16, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 7]] });
} });

RYS.push({ id: "z_dzik", n: "Dzik", v: 3, draw() {
    const P = PX.canvas(29), B = "#8f6e5e", Bd = "#4e3a32", Sn = "#d6a894", Wt = "#fbf7f0";
    ZW.lay(P, ZW.Mir(ZW.Poly([[5, 11], [5, 3], [11, 7.5]])), B);
    ZW.lay(P, ZW.Mir(ZW.Poly([[6.4, 9.5], [6.5, 5.5], [9.5, 7.6]])), Bd, true);
    ZW.lay(P, ZW.E(14, 13.5, 9.6, 8), B, true);
    ZW.lay(P, ZW.U(ZW.E(14, 5.5, 2.6, 2.4), ZW.E(12, 6.5, 1.6, 2), ZW.E(16, 6.5, 1.6, 2)), Bd);     // szczecina
    ZW.lay(P, ZW.E(14, 19.5, 5.6, 4), Sn, true);
    P.pts([[12, 19], [12, 20], [16, 19], [16, 20]], "#7a4a3a", 1);
    P.pts(ZW.mirPts([[7, 15], [7, 16], [8, 16], [7, 17], [8, 17], [8, 18], [9, 18], [9, 19]]), Wt, 1);   // kły zakrzywione w górę
    P.pts(ZW.mirPts([[6, 15], [6, 16], [6, 17], [7, 18], [8, 19], [7, 14], [8, 15], [9, 17], [10, 18], [10, 19], [9, 20]]), ZW.K, 1);
    ZW.eyes2(P, 8, 10, 9);
    ZW.blush(P, 5, 15, 17, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 8]] });
} });

// ═══ GRUPA 4: DALEKIE KRAJE ═══
RYS.push({ id: "z_panda", n: "Panda", v: 1, draw() {
    const P = PX.canvas(29), Wt = "#fbf9f4", K = "#3a3a48";
    ZW.lay(P, ZW.Mir(ZW.E(6, 6.5, 3.4, 3.4)), K);
    ZW.lay(P, ZW.E(14, 15, 10.2, 8.8), Wt, true);
    ZW.lay(P, ZW.Mir(ZW.Poly([[6.5, 15.5], [8.5, 11], [12, 10.5], [12.5, 13.5], [9.5, 17.5]])), K);  // łaty wokół oczu
    ZW.eyes2(P, 8, 11, 9);
    ZW.blush(P, 6, 18, 16, "#ff9fb8");
    P.pts([[13, 17], [14, 17], [15, 17], [14, 18]], "#2a2226", 1);
    P.pts([[14, 19], [13, 20], [15, 20], [12, 19], [16, 19]], "#2a2226", 1);
    return PX.finish(P, { shine: [[8, 9], [9, 8]] });
} });

RYS.push({ id: "z_koala", n: "Koala", v: 1, draw() {
    const P = PX.canvas(29), G = "#a9adbd", Wt = "#f4f2f6", N = "#3a3a48";
    ZW.lay(P, ZW.Mir(ZW.E(5, 9.5, 4.6, 4.4)), G);
    ZW.lay(P, ZW.Mir(ZW.E(5.2, 9.8, 2.8, 2.8)), Wt, true);
    ZW.lay(P, ZW.E(14, 15.5, 9, 8.2), G, true);
    ZW.lay(P, ZW.E(14, 17.5, 2.8, 3.6), N, true);                                                 // duży nos
    P.set(13, 15, "#6a6a7c", 1);
    P.pts([[14, 22], [13, 22], [15, 22]], N, 1);
    ZW.eyes2(P, 7, 12, 11);
    ZW.blush(P, 7, 18, 13, "#ff9fb8");
    return PX.finish(P, { shine: [[10, 10]] });
} });

RYS.push({ id: "z_kangur", n: "Kangur", v: 1, draw() {
    const P = PX.canvas(29), B = "#e0a060", L = "#f6dcb4", Pk = "#f5b8c8";
    ZW.lay(P, ZW.Mir(ZW.E(8.5, 6, 2.4, 5.4)), B);
    ZW.lay(P, ZW.Mir(ZW.E(8.6, 6.4, 1.1, 3.6)), Pk, true);
    ZW.lay(P, ZW.U(ZW.E(14, 14, 7.6, 6.2), ZW.E(14, 19.5, 5.2, 5.4)), B, true);
    ZW.lay(P, ZW.E(14, 21, 4.4, 3.6), L, true);
    P.pts([[13, 19], [14, 19], [15, 19], [14, 20]], "#2a2226", 1);
    P.pts([[14, 21], [13, 22], [15, 22]], "#2a2226", 1);
    ZW.eyes2(P, 8, 12, 9);
    ZW.blush(P, 7, 18, 13, "#ff9fb8");
    return PX.finish(P, { shine: [[10, 10]] });
} });

RYS.push({ id: "z_leniwiec", n: "Leniwiec", v: 1, draw() {
    const P = PX.canvas(29), B = "#b48a64", Fc = "#f3dcb8", D = "#5a3a22";
    ZW.lay(P, ZW.E(14, 14.5, 10.4, 9.2), B);
    ZW.lay(P, ZW.U(ZW.E(14, 15.5, 8.2, 6.2)), Fc, true);                                           // jasna buzia
    ZW.lay(P, ZW.Mir(ZW.Poly([[4.5, 15.5], [9, 12], [12.5, 13], [11, 17], [6, 17.5]])), D);        // ciemne paski przy oczach
    ZW.lay(P, ZW.E(14, 9, 4, 1.6), "#8a6440");                                                     // grzywka
    ZW.eyes2(P, 8, 12, 9);
    P.pts([[13, 17], [14, 17], [15, 17], [14, 18]], D, 1);
    P.pts([[11, 19], [12, 20], [13, 20], [14, 20], [15, 20], [16, 20], [17, 19]], D, 1);            // uśmiech
    ZW.blush(P, 8, 18, 11, "#ff9fb8");
    return PX.finish(P, { shine: [[7, 9]] });
} });

RYS.push({ id: "z_papuga", n: "Papużka", v: 1, draw() {
    const P = PX.canvas(29), R = "#e8483e", Wt = "#fbf7f0", Bk = "#f3e4c4", Bd = "#3a3a48", Y = "#ffc93c";
    ZW.lay(P, ZW.U(ZW.E(12.5, 4.5, 1.6, 2.6), ZW.E(15.5, 4.2, 1.6, 2.8)), Y);                     // czubek
    ZW.lay(P, ZW.U(ZW.E(14, 13.5, 9, 8.6), ZW.E(14, 20, 7, 5)), R, true);
    ZW.lay(P, ZW.Mir(ZW.E(9.5, 13.5, 3.6, 3.2)), Wt, true);                                        // białe policzki
    ZW.eyes2(P, 8, 11, 9);
    ZW.lay(P, ZW.U(ZW.E(14, 17.5, 3.4, 3), ZW.Poly([[11.5, 18], [16.5, 18], [14, 24]])), Bk, true); // zakrzywiony dziób
    P.pts([[13, 23], [14, 23], [14, 22]], Bd, 1);
    P.pts([[13, 16], [15, 16]], "#c9a878", 1);
    return PX.finish(P, { shine: [[10, 7]] });
} });

RYS.push({ id: "z_krokodyl", n: "Krokodylek", v: 1, draw() {
    const P = PX.canvas(29), G = "#7cc45a", L = "#c4e89a", Wt = "#fbf7f0";
    ZW.lay(P, ZW.Mir(ZW.E(9, 9, 4, 3.6)), G);                                                       // wyłupiaste oczy
    ZW.lay(P, ZW.U(ZW.E(14, 14, 10, 5.2), ZW.E(14, 19.5, 8.4, 5)), G, true);                      // głowa i szeroki pysk
    ZW.lay(P, ZW.E(14, 21, 7, 2.6), L, true);
    P.pts([[11, 16], [12, 16], [16, 16], [17, 16]], "#3e7a34", 1);                               // dziurki
    P.pts([[8, 19], [10, 20], [12, 19], [16, 19], [18, 20], [20, 19]], Wt, 1);                   // ząbki
    P.pts([[9, 12], [10, 12], [18, 12], [19, 12]], "#3e7a34", 1);
    ZW.eyes2(P, 7, 7, 11);
    ZW.blush(P, 4, 15, 19, "#ff9fb8");
    return PX.finish(P, { shine: [[5, 9]] });
} });

RYS.push({ id: "z_tukan", n: "Tukan", v: 1, draw() {
    const P = PX.canvas(29), K = "#2e2e3a", Wt = "#fbf7f0", O = "#ff9a3c", Y = "#ffd23f";
    ZW.lay(P, ZW.E(11, 14, 8.4, 9), K);                                                            // głowa (z boku)
    ZW.lay(P, ZW.E(11.5, 17, 5.6, 5.6), Wt, true);                                                 // białe gardło
    ZW.lay(P, ZW.Poly([[15, 9], [24, 11], [27, 15], [25, 18], [16, 17]]), O, true);                // wielki dziób
    ZW.lay(P, ZW.Poly([[15, 9], [24, 11], [25.5, 13], [16, 12.5]]), Y);
    P.pts([[26, 15], [26, 16], [25, 17]], "#c9461a", 1);
    ZW.lay(P, ZW.E(11.5, 11.5, 3.2, 3.2), "#7cd0f0", true);                                        // niebieska obwódka oka
    ZW.bigEye(P, 10, 9);
    return PX.finish(P, { shine: [[6, 8]] });
} });

RYS.push({ id: "z_lama", n: "Lama", v: 1, draw() {
    const P = PX.canvas(29), C = "#f6e7cc", Wl = "#fbf7f0", B = "#c9a27a";
    ZW.lay(P, ZW.Mir(ZW.Poly([[7, 10], [6.5, 3], [8, 1.5], [10, 3.5], [10.5, 9]])), C);            // uszy-banany
    ZW.lay(P, ZW.Mir(ZW.Poly([[7.8, 8], [7.6, 4], [9.2, 5], [9.4, 8]])), "#f5b8c8", true);
    ZW.lay(P, ZW.U(ZW.E(14, 13, 6.6, 6), ZW.E(14, 19.5, 5.4, 5.6)), C, true);
    ZW.lay(P, ZW.U(ZW.E(11.5, 7.5, 2.4, 2.2), ZW.E(14, 6.5, 2.6, 2.4), ZW.E(16.5, 7.5, 2.4, 2.2)), Wl, true); // wełniana grzywka
    ZW.lay(P, ZW.E(14, 21, 4.2, 3.2), "#ffffff", true);
    P.pts([[13, 20], [15, 20], [14, 21], [13, 22], [15, 22]], B, 1);
    ZW.eyes2(P, 8, 12, 9);
    ZW.blush(P, 8, 18, 11, "#ff9fb8");
    return PX.finish(P, { shine: [[11, 11]] });
} });

RYS.push({ id: "z_panda", n: "Panda", v: 2, draw() {
    const P = PX.canvas(29), Wt = "#fbf9f4", K = "#3a3a48", Pt = "#5e5e74";
    ZW.lay(P, ZW.Mir(ZW.E(6, 6.5, 3.4, 3.4)), K);
    ZW.lay(P, ZW.E(14, 15, 10.2, 8.8), Wt, true);
    ZW.lay(P, ZW.Mir(ZW.Poly([[6.5, 16], [8, 11], [12, 10], [13, 13.5], [10, 18]])), Pt);
    ZW.eyes2(P, 8, 11, 9);
    ZW.blush(P, 6, 18, 16, "#ff9fb8");
    P.pts([[13, 17], [14, 17], [15, 17], [14, 18]], "#2a2226", 1);
    P.pts([[14, 19], [13, 20], [15, 20], [12, 19], [16, 19]], "#2a2226", 1);
    return PX.finish(P, { shine: [[8, 9], [9, 8]] });
} });

RYS.push({ id: "z_papuga", n: "Papużka", v: 2, draw() {
    const P = PX.canvas(29), R = "#e8483e", Wt = "#fbf7f0", Bk = "#f3e4c4", Bd = "#3a3a48", Y = "#ffc93c";
    ZW.lay(P, ZW.U(ZW.E(12.5, 4.5, 1.6, 2.6), ZW.E(15.5, 4.2, 1.6, 2.8)), Y);
    ZW.lay(P, ZW.U(ZW.E(14, 13.5, 9, 8.6), ZW.E(14, 20, 7, 5)), R, true);
    ZW.lay(P, ZW.Mir(ZW.E(9, 13, 3.6, 3.4)), Wt);
    ZW.eyes2(P, 7, 11, 11);
    ZW.lay(P, ZW.U(ZW.E(14, 16.5, 3.6, 3), ZW.Poly([[10.8, 17], [17.2, 17], [15, 23], [13.5, 24]])), Bk, true);
    P.pts([[13, 22], [14, 22], [14, 23], [13, 23]], Bd, 1);
    P.pts([[13, 15], [15, 15]], "#c9a878", 1);
    return PX.finish(P, { shine: [[10, 7]] });
} });

RYS.push({ id: "z_krokodyl", n: "Krokodylek (z boku)", v: 2, draw() {
    const P = PX.canvas(29), G = "#7cc45a", L = "#c4e89a", Wt = "#fbf7f0", D = "#3e7a34";
    ZW.lay(P, ZW.E(8.5, 9.5, 4, 3.8), G);                                                          // guz oka
    ZW.lay(P, ZW.U(ZW.E(8, 15, 6.6, 5.6), ZW.Poly([[8, 11], [25, 13], [27, 15.5], [25.5, 17.5], [8, 18]])), G, true); // głowa i długi pysk
    ZW.lay(P, ZW.Poly([[6, 18], [26, 17.5], [25, 20], [8, 21.5]]), L, true);                       // żuchwa
    P.pts([[11, 18], [13, 18], [15, 18], [17, 18], [19, 18], [21, 18], [23, 18]], Wt, 1);         // ząbki
    P.pts([[25, 14], [24, 14]], D, 1);
    P.pts([[4, 13], [6, 12], [12, 12], [15, 13], [18, 13]], D, 1);                                 // łuski
    ZW.bigEye(P, 7, 7);
    ZW.blush(P, 11, 15, 0, "#ff9fb8");
    return PX.finish(P, { shine: [[5, 10]] });
} });

RYS.push({ id: "z_lama", n: "Lama", v: 2, draw() {
    const P = PX.canvas(29), C = "#f6e7cc", Wl = "#ffffff", B = "#a8784c";
    ZW.lay(P, ZW.Mir(ZW.Poly([[7, 10], [6.5, 3], [8, 1.5], [10, 3.5], [10.5, 9]])), C);
    ZW.lay(P, ZW.Mir(ZW.Poly([[7.8, 8], [7.6, 4], [9.2, 5], [9.4, 8]])), "#f5b8c8", true);
    ZW.lay(P, ZW.U(ZW.E(14, 13, 6.6, 6), ZW.E(14, 19.5, 5.4, 5.6)), C, true);
    ZW.lay(P, ZW.U(ZW.E(11.5, 7.5, 2.4, 2.2), ZW.E(14, 6.5, 2.6, 2.4), ZW.E(16.5, 7.5, 2.4, 2.2)), Wl);
    ZW.lay(P, ZW.E(14, 21, 4.2, 3.2), "#fffaf0");
    P.pts([[12, 20], [16, 20]], B, 1);
    P.pts([[14, 21], [14, 22], [13, 23], [15, 23]], B, 1);
    ZW.eyes2(P, 8, 12, 9);
    ZW.blush(P, 8, 18, 11, "#ff9fb8");
    return PX.finish(P, { shine: [[11, 11]] });
} });

// ═══ GRUPA 5: WODA I LÓD ═══
RYS.push({ id: "z_pingwin", n: "Pingwinek", v: 1, draw() {
    const P = PX.canvas(29), K = "#2e2e3a", Wt = "#fbf9f4", O = "#ff9a3c";
    ZW.lay(P, ZW.E(14, 14.5, 10, 9.4), K);
    ZW.lay(P, ZW.U(ZW.E(10.5, 15, 4.6, 5.6), ZW.E(17.5, 15, 4.6, 5.6), ZW.E(14, 19, 6, 4.4)), Wt, true); // biała buzia w serduszko
    ZW.eyes2(P, 8, 12, 9);
    ZW.lay(P, ZW.Poly([[11.5, 17], [16.5, 17], [14, 20.5]]), O, true);
    ZW.blush(P, 7, 18, 13, "#ff9fb8");
    return PX.finish(P, { shine: [[8, 8], [9, 7]] });
} });

RYS.push({ id: "z_mors", n: "Mors", v: 1, draw() {
    const P = PX.canvas(29), B = "#b98a6a", T = "#e3c3a0", Wt = "#fbf7f0", D = "#6a4a3a";
    ZW.lay(P, ZW.E(14, 13, 10, 8.6), B, true);
    ZW.lay(P, ZW.Mir(ZW.Poly([[10, 17], [12.6, 17], [12, 26], [10.6, 26]])), Wt, true);            // kły
    ZW.lay(P, ZW.U(ZW.E(11.2, 17, 3.6, 2.8), ZW.E(16.8, 17, 3.6, 2.8)), T, true);                 // wąsy
    P.pts([[10, 17], [12, 16], [11, 18], [16, 16], [18, 17], [17, 18]], D, 1);
    P.pts([[13, 14], [14, 14], [15, 14], [14, 15]], "#3a2a22", 1);
    ZW.eyes2(P, 8, 8, 9);
    ZW.blush(P, 6, 13, 16, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 6]] });
} });

RYS.push({ id: "z_foka", n: "Foczka", v: 1, draw() {
    const P = PX.canvas(29), G = "#c9d3e2", L = "#eef2f8", D = "#3a3a48";
    ZW.lay(P, ZW.E(14, 14.5, 10.2, 9), G, true);
    ZW.lay(P, ZW.U(ZW.E(11.6, 18.5, 3.2, 2.6), ZW.E(16.4, 18.5, 3.2, 2.6)), L);
    P.pts([[13, 16], [14, 16], [15, 16], [14, 17]], D, 1);
    P.pts([[14, 18], [13, 19], [15, 19]], D, 1);
    P.pts([[10, 18], [11, 19], [17, 19], [18, 18]], "#9aa6b8", 1);
    ZW.eyes2(P, 8, 11, 9);
    ZW.blush(P, 6, 16, 16, "#ff9fb8");
    const out = PX.finish(P, { shine: [[9, 8]] });
    return ZW.over(out, ZW.mirPts([[1, 17], [2, 17], [3, 18], [2, 20], [3, 20]]));
} });

RYS.push({ id: "z_wydra", n: "Wydra", v: 1, draw() {
    const P = PX.canvas(29), B = "#9a6440", L = "#f0d2aa", D = "#3a2418";
    ZW.lay(P, ZW.Mir(ZW.E(6.5, 9, 2, 2)), B);
    ZW.lay(P, ZW.E(14, 14, 9.6, 8.2), B, true);
    ZW.lay(P, ZW.U(ZW.E(14, 18.5, 7, 4.6), ZW.Mir(ZW.E(9, 13.5, 2.6, 2.4))), L, true);
    P.pts([[13, 16], [14, 16], [15, 16], [13, 17], [14, 17], [15, 17]], D, 1).set(13, 16, "#7a6a64", 1);
    P.pts([[14, 18], [13, 19], [15, 19]], D, 1);
    ZW.eyes2(P, 8, 10, 9);
    ZW.blush(P, 6, 16, 16, "#ff9fb8");
    const out = PX.finish(P, { shine: [[10, 7]] });
    return ZW.over(out, ZW.mirPts([[2, 18], [3, 18], [4, 18], [2, 21], [3, 20]]));
} });

RYS.push({ id: "z_zabka", n: "Żabka", v: 1, draw() {
    const P = PX.canvas(29), G = "#8bd06a", L = "#c9ec9e", D = "#3e7a34";
    ZW.lay(P, ZW.Mir(ZW.E(8.5, 9, 4.4, 4.2)), G);
    ZW.lay(P, ZW.E(14, 16.5, 11, 7.4), G, true);
    ZW.lay(P, ZW.E(14, 20.5, 7, 2.8), L);
    P.pts([[8, 18], [9, 19], [10, 19], [11, 20], [12, 20], [13, 20], [14, 20], [15, 20], [16, 20], [17, 20], [18, 19], [19, 19], [20, 18]], D, 1);
    P.pts([[13, 15], [15, 15]], D, 1);
    ZW.eyes2(P, 7, 7, 11);
    ZW.blush(P, 5, 17, 17, "#ff9fb8");
    return PX.finish(P, { shine: [[6, 7]] });
} });

RYS.push({ id: "z_kaczka", n: "Kaczuszka", v: 1, draw() {
    const P = PX.canvas(29), Y = "#ffd65a", O = "#ff9a3c";
    ZW.lay(P, ZW.U(ZW.E(13, 4.5, 1.6, 2.4), ZW.E(15.5, 5, 1.4, 2)), Y);
    ZW.lay(P, ZW.E(14, 14.5, 9.6, 9), Y, true);
    ZW.lay(P, ZW.U(ZW.E(14, 19, 5.6, 2.6)), O, true);                                              // płaski dziób
    P.pts([[9, 19], [10, 19], [18, 19], [19, 19], [11, 19], [17, 19]], "#d9741f", 1);
    P.pts([[13, 18], [15, 18]], "#c9601a", 1);
    ZW.eyes2(P, 8, 11, 9);
    ZW.blush(P, 6, 16, 16, "#ff9f8a");
    return PX.finish(P, { shine: [[9, 8]] });
} });

RYS.push({ id: "z_meduza", n: "Meduza", v: 1, draw() {
    const P = PX.canvas(29), M = "#c9a8f0", L = "#e8d8ff", T = "#f5a8c8";
    // macki faliste
    [8, 11, 14, 17, 20].forEach((x0, k) => { for (let y = 15; y <= 25; y++) { const x = x0 + Math.round(Math.sin((y + k) * 0.9)); P.set(x, y, T); } });
    ZW.lay(P, ZW.And(ZW.E(14, 13, 10, 9.4), (x, y) => y <= 15), M, true);                         // kopuła
    ZW.lay(P, ZW.Poly([[4, 15], [24, 15], [24, 17], [4, 17]]), M);
    P.pts([[7, 8], [8, 7], [19, 7], [20, 8], [10, 5]], L, 1);
    ZW.eyes2(P, 8, 9, 9);
    ZW.blush(P, 7, 14, 14, "#ff7fb0");
    P.pts([[13, 14], [14, 15], [15, 14]], "#6a4a9a", 1);
    return PX.finish(P, { shine: [[7, 6]] });
} });

RYS.push({ id: "z_wieloryb", n: "Wieloryb", v: 1, draw() {
    const P = PX.canvas(29), B = "#5a9be0", L = "#cfe6fb", W = "#9fd6ff";
    // fontanna
    P.pts([[11, 3], [11, 4], [11, 5], [9, 2], [10, 3], [13, 2], [12, 3], [8, 4], [14, 4]], W);
    ZW.lay(P, ZW.U(ZW.E(12, 14, 10, 7), ZW.Poly([[19, 13], [24, 10], [27, 8], [26, 12], [27.5, 16], [24, 15]])), B, true); // ciało i ogon
    ZW.lay(P, ZW.And(ZW.E(12, 14, 10, 7), (x, y) => y >= 16), L, true);                            // jasny brzuch
    P.pts([[5, 17], [6, 18], [7, 19], [9, 18], [10, 19], [12, 18], [13, 19], [15, 18]], "#7aaedc", 1);
    ZW.bigEye(P, 6, 10);
    ZW.blush(P, 5, 16, 0, "#ff9fb8");
    P.pts([[3, 15], [4, 16]], "#2a4a7a", 1);
    return PX.finish(P, { shine: [[13, 9], [14, 9]] });
} });

RYS.push({ id: "z_meduza", n: "Meduza", v: 2, draw() {
    const P = PX.canvas(29), M = "#c9a8f0", L = "#e8d8ff", T = "#f5a8c8";
    [7, 12, 17, 22].forEach((x0, k) => { for (let y = 16; y <= 25; y++) { const x = x0 + Math.round(Math.sin(y * 0.8 + k) * 1.2); P.set(x, y, T).set(x - 1, y, T); } });
    ZW.lay(P, ZW.And(ZW.E(14, 13, 10, 9.4), (x, y) => y <= 15), M, true);
    ZW.lay(P, ZW.Poly([[4, 15], [24, 15], [24, 17], [4, 17]]), M);
    P.pts([[7, 8], [8, 7], [19, 7], [20, 8], [10, 5]], L, 1);
    ZW.eyes2(P, 8, 9, 9);
    ZW.blush(P, 7, 14, 14, "#ff7fb0");
    P.pts([[13, 14], [14, 15], [15, 14]], "#6a4a9a", 1);
    return PX.finish(P, { shine: [[7, 6]] });
} });

// ═══ GRUPA 6: MAŁE STWORKI ═══
// oko na ciemnym: białe 3×3 ze źrenicą 2×2
ZW.darkEye = (P, x, y) => { P.pts([[x, y], [x + 1, y], [x + 2, y], [x, y + 1], [x, y + 2], [x + 1, y + 2], [x + 2, y + 2], [x + 2, y + 1]], ZW.W, 1); P.set(x + 1, y + 1, ZW.K, 1).set(x + 2, y + 1, ZW.K, 1).set(x + 1, y + 2, ZW.K, 1).set(x + 2, y + 2, ZW.K, 1); };

RYS.push({ id: "z_biedronka", n: "Biedronka", v: 1, draw() {
    const P = PX.canvas(29), R = "#e8483e", K = "#2e2e3a";
    P.line(11, 6, 9, 3, K).line(17, 6, 19, 3, K);                                                   // czułki
    ZW.lay(P, ZW.E(14, 9.5, 5.4, 4), K);                                                           // główka
    ZW.lay(P, ZW.E(14, 17, 9.6, 8.4), R, true);                                                    // pancerz
    P.pts([[14, 10], [14, 11], [14, 12], [14, 13], [14, 14], [14, 15], [14, 16], [14, 17], [14, 18], [14, 19], [14, 20], [14, 21], [14, 22], [14, 23], [14, 24]], K, 1);
    [[9, 14], [10, 15], [9, 15], [10, 14], [19, 14], [18, 15], [19, 15], [18, 14], [8, 19], [9, 19], [8, 20], [9, 20], [20, 19], [19, 19], [20, 20], [19, 20], [11, 22], [12, 22], [11, 23], [17, 22], [16, 22], [17, 23]].forEach(([x, y]) => P.set(x, y, K, 1));
    ZW.darkEye(P, 10, 8); ZW.darkEye(P, 15, 8);
    return PX.finish(P, { shine: [[8, 12], [7, 13]] });
} });

RYS.push({ id: "z_motylek", n: "Motylek", v: 1, draw() {
    const P = PX.canvas(29), A = "#8fc8f5", B = "#ffb3c6", K = "#3a3a48", Wt = "#ffffff";
    ZW.lay(P, ZW.Mir(ZW.E(7.5, 9, 5.6, 5.6)), A);                                                  // górne skrzydła
    ZW.lay(P, ZW.Mir(ZW.E(8.5, 19.5, 4.4, 4.4)), B, true);                                         // dolne
    ZW.lay(P, ZW.Mir(ZW.E(7, 9, 2, 2)), Wt, true);
    ZW.lay(P, ZW.Mir(ZW.E(8.2, 19.5, 1.5, 1.5)), "#fff0f4", true);
    ZW.lay(P, ZW.E(14, 16, 2, 8), K, true);                                                        // tułów
    ZW.lay(P, ZW.E(14, 8, 3.4, 3.2), "#6a6a7c", true);                                             // główka
    P.line(13, 5, 11, 1, K).line(15, 5, 17, 1, K);
    P.pts([[12, 7], [16, 7]], ZW.W, 1).pts([[12, 8], [16, 8]], ZW.K, 1);
    return PX.finish(P, { shine: [[4, 6]] });
} });

RYS.push({ id: "z_pszczola", n: "Pszczółka", v: 1, draw() {
    const P = PX.canvas(29), Y = "#ffd23f", K = "#2e2e3a", Wg = "#e3f3ff";
    ZW.lay(P, ZW.Mir(ZW.E(8.5, 7.5, 3.6, 4.2)), Wg);                                               // skrzydełka
    ZW.lay(P, ZW.E(14, 16, 10, 9), Y, true);
    [[18, 2], [21, 2], [24, 2]].forEach(([y]) => { for (let x = 0; x < 29; x++) if (P.g[y] && P.g[y][x] === Y) P.set(x, y, K, 1).set(x, y + 1, K, 1); });
    P.line(11, 7, 9, 3, K).line(17, 7, 19, 3, K);
    P.pts([[8, 3], [9, 2], [19, 2], [20, 3]], K, 1);
    ZW.eyes2(P, 8, 10, 9);
    ZW.blush(P, 6, 15, 16, "#ff9f8a");
    P.pts([[13, 15], [14, 16], [15, 15]], "#8a5a20", 1);
    return PX.finish(P, { shine: [[8, 11]] });
} });

RYS.push({ id: "z_wazka", n: "Ważka", v: 1, draw() {
    const P = PX.canvas(29), Tq = "#4fc2c0", Wg = "#d8f0ff", K = "#2e6a7a";
    ZW.lay(P, ZW.Mir(ZW.Poly([[13, 11], [2, 7], [1.5, 10.5], [12.5, 13]])), Wg);                   // skrzydła górne
    ZW.lay(P, ZW.Mir(ZW.Poly([[13, 14], [3, 15], [3.5, 18], [13, 16]])), Wg, true);
    ZW.lay(P, ZW.U(ZW.E(14, 18, 1.6, 9), ZW.E(14, 12, 2.4, 3)), Tq, true);                         // tułów
    ZW.lay(P, ZW.E(14, 6.5, 5.4, 4), Tq, true);                                                    // głowa
    [20, 23, 26].forEach((y) => P.set(13, y, K, 1).set(14, y, K, 1).set(15, y, K, 1));
    ZW.eyes2(P, 9, 4, 7);
    return PX.finish(P, { shine: [[11, 4]] });
} });

RYS.push({ id: "z_zuczek", n: "Żuczek", v: 1, draw() {
    const P = PX.canvas(29), B = "#7fb8e8", Bd = "#4a7fb8", K = "#2e2e3a";
    // nóżki
    [[8, 13, 4, 11], [8, 17, 3, 17], [8, 21, 4, 24]].forEach(([a, b, c, d]) => { P.line(a, b, c, d, K); P.line(28 - a, b, 28 - c, d, K); });
    P.line(11, 6, 9, 2, K).line(17, 6, 19, 2, K);
    ZW.lay(P, ZW.E(14, 8.5, 4.6, 3.4), "#3a3a4e");
    ZW.lay(P, ZW.E(14, 17.5, 7.6, 8), B, true);
    P.pts([[14, 11], [14, 12], [14, 13], [14, 14], [14, 15], [14, 16], [14, 17], [14, 18], [14, 19], [14, 20], [14, 21], [14, 22], [14, 23], [14, 24]], K, 1);
    P.pts([[10, 16], [11, 16], [10, 20], [18, 16], [17, 16], [18, 20], [11, 23], [17, 23]], Bd, 1);
    ZW.darkEye(P, 11, 7); ZW.darkEye(P, 15, 7);
    return PX.finish(P, { shine: [[9, 13], [9, 14]] });
} });

RYS.push({ id: "z_slimak", n: "Ślimaczek", v: 1, draw() {
    const P = PX.canvas(29), S = "#e3a96b", Sd = "#a8663a", Bd = "#b9e08a";
    P.line(22, 12, 21, 7, "#7cb85a").line(25, 12, 26, 8, "#7cb85a");                                // czułki
    ZW.lay(P, ZW.U(ZW.Poly([[3, 22], [26, 22], [27, 19], [24, 13], [20, 13], [18, 19]]), ZW.E(23, 15, 4, 3.6)), Bd); // ciało z główką
    ZW.lay(P, ZW.E(11.5, 14, 8, 7.6), S, true);                                                     // muszla
    // spirala
    P.pts([[11, 14], [12, 14], [12, 13], [11, 12], [10, 12], [9, 13], [9, 14], [9, 15], [10, 16], [11, 17], [12, 17], [13, 17], [14, 16], [15, 15], [15, 14], [15, 13], [15, 12], [14, 10], [13, 9], [11, 9], [9, 9], [7, 11], [6, 13], [6, 15], [7, 17]], Sd, 1);
    ZW.bigEye(P, 21, 13);
    P.pts([[25, 18], [24, 19]], "#3e7a34", 1);
    ZW.blush(P, 25, 17, 0, "#ff9fb8");
    const out = PX.finish(P, { shine: [[8, 8]] });
    return ZW.over(out, [[21, 6], [26, 7]], "#3e7a34");
} });

RYS.push({ id: "z_gasienica", n: "Gąsieniczka", v: 1, draw() {
    const P = PX.canvas(29), G = "#8bd06a", L = "#c9ec9e";
    [[5, 20], [9.5, 21.5], [14, 20], [18, 16.5]].forEach(([x, y]) => ZW.lay(P, ZW.E(x, y, 3.4, 3.4), G, true));
    ZW.lay(P, ZW.E(20.5, 10.5, 6, 5.6), G, true);                                                   // główka
    P.line(18, 5, 16, 1, "#3e7a34").line(23, 5, 25, 1, "#3e7a34");
    ZW.lay(P, ZW.U(ZW.E(16, 1.2, 1.2, 1.2), ZW.E(25, 1.2, 1.2, 1.2)), "#ff9fb8");
    [[5, 18], [9, 20], [14, 18], [18, 15]].forEach(([x, y]) => P.set(x, y, L, 1));
    ZW.eyes2(P, 16, 8, 6);
    P.pts([[19, 13], [20, 14], [21, 14], [22, 13]], "#3e7a34", 1);
    return PX.finish(P, { shine: [[17, 6]] });
} });

RYS.push({ id: "z_nietoperz", n: "Nietoperek", v: 1, draw() {
    const P = PX.canvas(29), V = "#8f80b0", L = "#c3b6e0", Pk = "#f5b8c8";
    ZW.lay(P, ZW.Mir(ZW.Poly([[10, 12], [1, 8], [3, 12], [1, 16], [5, 15], [6, 19], [10, 17]])), V);  // skrzydła
    ZW.lay(P, ZW.Mir(ZW.Poly([[9.5, 11], [8, 3], [13, 8]])), V);                                     // uszy
    ZW.lay(P, ZW.Mir(ZW.Poly([[10, 9.5], [9.2, 5.5], [11.8, 8.2]])), Pk, true);
    ZW.lay(P, ZW.E(14, 14, 6.4, 6.4), V, true);
    ZW.lay(P, ZW.E(14, 17.5, 3.4, 2.4), L);
    ZW.eyes2(P, 9, 11, 7);
    P.pts([[13, 17], [14, 17], [15, 17], [14, 18]], "#4a3a6a", 1);
    P.pts([[12, 19], [16, 19]], ZW.W, 1);                                                            // ząbki-kiełki
    ZW.blush(P, 8, 16, 11, "#ff9fb8");
    return PX.finish(P, { shine: [[10, 9]] });
} });

// ── Jeżyk do poprawki (uwaga autora) ──
RYS.push({ id: "z_jez", n: "Jeżyk A (z boku)", v: 2, draw() {
    const P = PX.canvas(29), S = "#8a5a36", Sl = "#b07a4a", Fc = "#f6dcb0", K = "#2a2226";
    // kolce: kopuła z równymi trójkątami na brzegu
    const dome = (x, y) => { const dx = (x - 12) / 10, dy = (y - 17) / 9; return dx * dx + dy * dy <= 1 && y <= 21; };
    const spike = (x, y) => { const a = Math.atan2(y - 17, x - 12); if (a > 0.2 || a < -Math.PI + 0.1) return false; const r = Math.hypot((x - 12) / 12.4, (y - 17) / 11.4); const k = Math.abs(((a + 4) * 7 / Math.PI) % 1 - 0.5) * 2; return r <= 1 && r <= 0.82 + 0.18 * (1 - k); };
    ZW.lay(P, ZW.U(dome, spike), S);
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) if (P.g[y][x] === S && (x + y * 2) % 5 === 0 && dome(x, y)) P.set(x, y, Sl, 1); // jaśniejsze kreski
    ZW.lay(P, ZW.U(ZW.E(19.5, 17.5, 5.6, 4.6), ZW.Poly([[20, 15], [27.5, 19], [20, 22]])), Fc, true); // buzia z ryjkiem
    ZW.lay(P, ZW.E(17, 12.6, 1.6, 1.6), Fc, true);                                                    // uszko
    ZW.lay(P, ZW.Mir(ZW.E(8, 23, 2, 1.4)), "#d9a878");                                                // nóżki
    P.pts([[27, 18], [27, 19], [26, 18], [26, 19]], K, 1);
    ZW.bigEye(P, 19, 14);
    ZW.blush(P, 21, 20, 0, "#ff9fb8");
    P.pts([[23, 21], [24, 21]], "#a8663a", 1);
    return PX.finish(P, { shine: [[6, 12], [7, 11]] });
} });

RYS.push({ id: "z_jez", n: "Jeżyk B (przodem)", v: 3, draw() {
    const P = PX.canvas(29), S = "#8a5a36", Fc = "#f6dcb0", K = "#2a2226";
    // korona równych kolców nad buzią
    const crown = (x, y) => { const dx = x - 14, dy = y - 15.5, r = Math.hypot(dx, dy), a = Math.atan2(dx, -dy); if (Math.abs(a) > 1.95) return false; const k = Math.abs(((a / 0.39) % 1 + 1) % 1 - 0.5) * 2; return r <= 9 + 3.6 * (1 - k); };
    ZW.lay(P, crown, S);
    ZW.lay(P, ZW.Mir(ZW.E(7.5, 11.5, 2, 2)), Fc, true);                                               // uszka
    ZW.lay(P, ZW.U(ZW.E(14, 16.5, 7.4, 6), ZW.Poly([[9, 19], [19, 19], [15, 24.5], [13, 24.5]])), Fc, true);
    P.pts([[13, 23], [14, 23], [15, 23], [13, 24], [14, 24], [15, 24]], K, 1).set(13, 23, "#7a7a7a", 1);
    ZW.eyes2(P, 9, 14, 7);
    ZW.blush(P, 8, 20, 12, "#ff9fb8");
    return PX.finish(P, { shine: [[9, 6]] });
} });

// zygzak kolców: wielokąt wokół środka (a od a0 do a1, n kolców)
ZW.zig = (cx, cy, rIn, rOut, a0, a1, n, sy) => { const pts = [[cx, cy]]; for (let i = 0; i <= 2 * n; i++) { const a = a0 + ((a1 - a0) * i) / (2 * n), r = i % 2 ? rOut : rIn; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * (sy || 1)]); } return ZW.Poly(pts); };

RYS.push({ id: "z_jez", n: "Jeżyk A (z boku)", v: 4, draw() {
    const P = PX.canvas(29), S = "#8a5a36", Sl = "#b88552", Fc = "#f6dcb0", K = "#2a2226";
    ZW.lay(P, ZW.U(ZW.E(12.5, 18, 9.4, 5.6), ZW.zig(12.5, 19, 8.6, 12.4, Math.PI * 1.02, Math.PI * 1.98, 7, 0.95)), S);
    // jaśniejsze kolce w środku (V)
    [[8, 13], [12, 11], [16, 12], [6, 17], [10, 16], [14, 15]].forEach(([x, y]) => P.pts([[x, y], [x + 1, y + 1], [x + 2, y]], Sl, 1));
    ZW.lay(P, ZW.U(ZW.E(20, 18.5, 5.4, 4.4), ZW.Poly([[20, 16], [27.5, 20], [20, 23]])), Fc, true);
    ZW.lay(P, ZW.E(17.5, 13.8, 1.6, 1.6), Fc, true);
    ZW.lay(P, ZW.Mir(ZW.E(8.5, 23.6, 2, 1.4)), "#d9a878");
    P.pts([[27, 19], [27, 20], [26, 19], [26, 20]], K, 1);
    ZW.bigEye(P, 19, 15);
    ZW.blush(P, 21, 21, 0, "#ff9fb8");
    return PX.finish(P, { shine: [[5, 14]] });
} });

RYS.push({ id: "z_jez", n: "Jeżyk B (przodem)", v: 5, draw() {
    const P = PX.canvas(29), S = "#8a5a36", Sl = "#b88552", Fc = "#f6dcb0", K = "#2a2226";
    ZW.lay(P, ZW.zig(14, 15.5, 9.6, 13, Math.PI * 0.9, Math.PI * 2.1, 9), S);
    [[8, 9], [12, 7], [16, 7], [20, 9]].forEach(([x, y]) => P.pts([[x, y], [x + 1, y + 1], [x + 2, y]], Sl, 1));
    ZW.lay(P, ZW.Mir(ZW.E(7.5, 12, 2, 2)), Fc, true);
    ZW.lay(P, ZW.U(ZW.E(14, 17, 7.4, 6), ZW.Poly([[9, 19], [19, 19], [15, 25], [13, 25]])), Fc, true);
    P.pts([[13, 23], [14, 23], [15, 23], [13, 24], [14, 24], [15, 24]], K, 1).set(13, 23, "#7a7a7a", 1);
    ZW.eyes2(P, 9, 14, 7);
    ZW.blush(P, 8, 20, 12, "#ff9fb8");
    return PX.finish(P, { shine: [[6, 12]] });
} });

RYS.push({ id: "z_jez", n: "Jeżyk A (z boku)", v: 6, draw() {
    const P = PX.canvas(29), S = "#8a5a36", Sl = "#b88552", Fc = "#f6dcb0", K = "#2a2226";
    ZW.lay(P, ZW.U(ZW.E(12.5, 18, 9.4, 5.6), ZW.zig(12.5, 20, 8, 13.4, Math.PI * 1.0, Math.PI * 1.92, 7, 0.9)), S);
    // jaśniejsze kolce w środku (V)
    [[8, 13], [12, 11], [16, 12], [6, 17], [10, 16], [14, 15]].forEach(([x, y]) => P.pts([[x, y], [x + 1, y + 1], [x + 2, y]], Sl, 1));
    ZW.lay(P, ZW.U(ZW.E(20, 18.5, 5.4, 4.4), ZW.Poly([[20, 16], [27.5, 20], [20, 23]])), Fc, true);
    ZW.lay(P, ZW.E(16, 14.6, 1.6, 1.6), Fc, true);
    ZW.lay(P, ZW.Mir(ZW.E(8.5, 23.6, 2, 1.4)), "#d9a878");
    P.pts([[27, 19], [27, 20], [26, 19], [26, 20]], K, 1);
    ZW.bigEye(P, 20, 15);
    ZW.blush(P, 21, 21, 0, "#ff9fb8");
    return PX.finish(P, { shine: [[5, 14]] });
} });

// wybór autora: jeżyk B (przodem) — jako najnowsza wersja
RYS.push({ id: "z_jez", n: "Jeżyk", v: 7, draw: RYS.find((r) => r.id === "z_jez" && r.v === 5).draw });

// ── poprawki: panda (oczy w białej obwódce na łatach) i lama (prostszy pyszczek) ──
ZW.ringEye = (P, x, y, c) => {
    for (let j = -1; j <= 5; j++) for (let i = -1; i <= 4; i++) { const dx = (i - 1.5) / 2.9, dy = (j - 2) / 3.4; if (dx * dx + dy * dy <= 1) P.set(x + i, y + j, c || ZW.W, 1); }
    ZW.bigEye(P, x, y);
};
RYS.push({ id: "z_panda", n: "Panda", v: 3, draw() {
    const P = PX.canvas(29), Wt = "#fbf9f4", K = "#3a3a48";
    ZW.lay(P, ZW.Mir(ZW.E(6, 6.5, 3.4, 3.4)), K);
    ZW.lay(P, ZW.E(14, 15, 10.2, 8.8), Wt, true);
    ZW.lay(P, ZW.Mir(ZW.Poly([[6, 16.5], [7.5, 10.5], [12.5, 9.5], [13.2, 13.5], [10, 18.5]])), K);
    ZW.ringEye(P, 8, 11); ZW.ringEye(P, 17, 11);
    ZW.blush(P, 5, 19, 17, "#ff9fb8");
    P.pts([[13, 17], [14, 17], [15, 17], [14, 18]], "#2a2226", 1);
    P.pts([[14, 19], [13, 20], [15, 20], [12, 19], [16, 19]], "#2a2226", 1);
    return PX.finish(P, { shine: [[9, 8], [10, 7]] });
} });

RYS.push({ id: "z_lama", n: "Lama", v: 3, draw() {
    const P = PX.canvas(29), C = "#f6e7cc", Wl = "#ffffff", B = "#8a6040", M = "#ecd6b0";
    ZW.lay(P, ZW.Mir(ZW.Poly([[7, 10], [6.5, 3], [8, 1.5], [10, 3.5], [10.5, 9]])), C);
    ZW.lay(P, ZW.Mir(ZW.Poly([[7.8, 8], [7.6, 4], [9.2, 5], [9.4, 8]])), "#f5b8c8", true);
    ZW.lay(P, ZW.U(ZW.E(14, 13, 6.8, 6), ZW.E(14, 19.5, 5.6, 5.6)), C, true);
    ZW.lay(P, ZW.U(ZW.E(11.5, 7.6, 2.6, 2.4), ZW.E(14, 6.6, 2.8, 2.6), ZW.E(16.5, 7.6, 2.6, 2.4)), Wl, true); // wełniana grzywka
    ZW.lay(P, ZW.E(14, 21.5, 4, 3), M);                                                                       // pyszczek, bez linii
    P.pts([[12, 20], [16, 20]], B, 1);                                                                         // dziurki
    P.pts([[13, 22], [14, 23], [15, 22]], B, 1);                                                               // uśmiech
    ZW.eyes2(P, 8, 12, 9);
    ZW.blush(P, 8, 18, 11, "#ff9fb8");
    return PX.finish(P, { shine: [[10, 12]] });
} });

ZW.ringEye2 = (P, x, y) => {
    const e = [[1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2], [0, 3], [1, 3], [2, 3], [3, 3], [1, 4], [2, 4]];
    const S = new Set(e.map(([a, b]) => a + "," + b));
    e.forEach(([a, b]) => [[a - 1, b], [a + 1, b], [a, b - 1], [a, b + 1]].forEach(([i, j]) => { if (!S.has(i + "," + j)) P.set(x + i, y + j, ZW.W, 1); }));
    ZW.bigEye(P, x, y);
};
RYS.push({ id: "z_panda", n: "Panda", v: 4, draw() {
    const P = PX.canvas(29), Wt = "#fbf9f4", K = "#3a3a48";
    ZW.lay(P, ZW.Mir(ZW.E(6, 6.5, 3.4, 3.4)), K);
    ZW.lay(P, ZW.E(14, 15, 10.2, 8.8), Wt, true);
    ZW.lay(P, ZW.Mir(ZW.Poly([[5.5, 17], [6.5, 11], [10, 9], [13.4, 10.5], [13.4, 15], [9.5, 19]])), K);   // większe łaty
    ZW.ringEye2(P, 8, 11); ZW.ringEye2(P, 17, 11);
    ZW.blush(P, 5, 19, 17, "#ff9fb8");
    P.pts([[13, 17], [14, 17], [15, 17], [14, 18]], "#2a2226", 1);
    P.pts([[14, 19], [13, 20], [15, 20], [12, 19], [16, 19]], "#2a2226", 1);
    return PX.finish(P, { shine: [[9, 8], [10, 7]] });
} });

RYS.push({ id: "z_lama", n: "Lama", v: 4, draw() {
    const P = PX.canvas(29), C = "#f6e7cc", Wl = "#ffffff", B = "#8a6040", M = "#ecd6b0";
    ZW.lay(P, ZW.Mir(ZW.Poly([[7, 10], [6.5, 3], [8, 1.5], [10, 3.5], [10.5, 9]])), C);
    ZW.lay(P, ZW.Mir(ZW.Poly([[7.8, 8], [7.6, 4], [9.2, 5], [9.4, 8]])), "#f5b8c8", true);
    ZW.lay(P, ZW.U(ZW.E(14, 13, 7.2, 6), ZW.E(14, 19.5, 5.8, 5.6)), C, true);
    ZW.lay(P, ZW.U(ZW.E(11.5, 7.6, 2.6, 2.4), ZW.E(14, 6.6, 2.8, 2.6), ZW.E(16.5, 7.6, 2.6, 2.4)), Wl);
    ZW.lay(P, ZW.E(14, 21.5, 4, 3), M);
    P.pts([[12, 20], [16, 20]], B, 1);
    P.pts([[13, 22], [14, 23], [15, 22]], B, 1);
    ZW.eyes2(P, 9, 12, 7);
    ZW.blush(P, 8, 18, 11, "#ff9fb8");
    return PX.finish(P, { shine: [[10, 11]] });
} });

// ═══ GRUPA 7: WARZYWA (wzory autora: brokuł, papryka, marchewka, cytryna, pomidor, kukurydza, cebula, kalafior) — bez buziek, jak owoce w grze ═══
RYS.push({ id: "w_brokul", n: "Brokuł", v: 1, draw() {
    const P = PX.canvas(29), St = "#a5c85a", G = "#3f9a5c", Gd = "#2a6e42";
    ZW.lay(P, ZW.U(ZW.Poly([[11, 15], [17, 15], [16.5, 25], [11.5, 25]]), ZW.Poly([[9, 14], [11.5, 14], [13, 19], [11.5, 19]]), ZW.Poly([[16.5, 14], [19, 14], [16.5, 19], [15, 19]])), St); // łodyga z gałązkami
    const head = ZW.U(ZW.E(14, 8, 5.4, 4.4), ZW.E(7.5, 11.5, 4.2, 3.8), ZW.E(20.5, 11.5, 4.2, 3.8), ZW.E(10.5, 14, 4, 2.6), ZW.E(17.5, 14, 4, 2.6));
    ZW.lay(P, head, G, true);
    P.pts([[10, 11], [11, 12], [12, 11], [16, 11], [17, 12], [18, 11], [14, 13], [13, 14], [15, 14]], Gd, 1); // podział różyczek
    P.pts([[16, 6], [18, 8], [19, 10], [21, 10], [17, 8]], Gd, 1);                                             // kropki
    return PX.finish(P, { shine: [[11, 6], [12, 5]] });
} });

RYS.push({ id: "w_papryka", n: "Papryka", v: 1, draw() {
    const P = PX.canvas(29), R = "#ef4f6a", Rl = "#ff7a92", G = "#4caf50";
    P.line(14, 6, 14, 3, G).line(15, 3, 17, 2, G).line(15, 6, 15, 4, G);                                        // ogonek
    ZW.lay(P, ZW.Poly([[11, 7], [17, 7], [16, 9], [12, 9]]), G);                                                // szypułka
    ZW.lay(P, ZW.U(ZW.E(9.5, 15.5, 4.2, 8), ZW.E(18.5, 15.5, 4.2, 8)), R, true);                                // boczne płaty
    ZW.lay(P, ZW.E(14, 16, 3.8, 8.4), Rl, true);                                                                 // środkowy płat
    return PX.finish(P, { shine: [[13, 11], [13, 12]] });
} });

RYS.push({ id: "w_marchewka", n: "Marchewka", v: 1, draw() {
    const P = PX.canvas(29), O = "#ff8a3c", Od = "#c9561a", G = "#5cbf4a";
    ZW.lay(P, ZW.U(ZW.E(11.5, 5, 2, 3.4), ZW.E(14, 3.8, 2, 3.6), ZW.E(16.5, 5, 2, 3.4)), G);                     // nać
    ZW.lay(P, ZW.Poly([[9, 9], [19, 9], [18.5, 13], [15, 25], [13.5, 26.5], [12.5, 25], [9.5, 13]]), O, true);
    P.pts([[10, 12], [11, 12], [16, 15], [17, 15], [11, 18], [12, 18], [15, 21], [16, 21]], Od, 1);           // kreseczki
    return PX.finish(P, { shine: [[11, 10], [12, 10]] });
} });

RYS.push({ id: "w_cytryna", n: "Cytryna", v: 1, draw() {
    const P = PX.canvas(29), Y = "#ffd23f", Yd = "#e0a820", In = "#fff1a8", Wt = "#ffffff";
    ZW.lay(P, ZW.U(ZW.E(10, 12.5, 7.6, 6.4), ZW.E(2.6, 13, 1.4, 1.2), ZW.E(17.4, 11.8, 1.4, 1.2)), Y);         // cała cytryna
    P.pts([[7, 11], [9, 14], [6, 15], [11, 10], [12, 15]], Yd, 1);
    ZW.lay(P, ZW.E(18.5, 17.5, 7.4, 7.4), Y, true);                                                             // połówka
    ZW.lay(P, ZW.E(18.5, 17.5, 5.6, 5.6), In, true);
    for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3 + 0.3; for (let r = 1.5; r <= 4.6; r += 0.5) P.set(Math.round(18.5 + Math.cos(a) * r), Math.round(17.5 + Math.sin(a) * r), Yd, 1); } // cząstki
    P.pts([[18, 17], [19, 17], [18, 18], [19, 18]], Wt, 1);
    return PX.finish(P, { shine: [[6, 9], [7, 8]] });
} });

RYS.push({ id: "w_pomidor", n: "Pomidor", v: 1, draw() {
    const P = PX.canvas(29), R = "#e8483e", G = "#3f9a4c";
    ZW.lay(P, ZW.E(14, 16, 11, 9), R);
    ZW.lay(P, ZW.U(ZW.Poly([[14, 9], [7, 7.5], [11, 10.5]]), ZW.Poly([[14, 9], [21, 7.5], [17, 10.5]]), ZW.Poly([[14, 9], [10, 12.5], [12.5, 10]]), ZW.Poly([[14, 9], [18, 12.5], [15.5, 10]]), ZW.E(14, 8.6, 2, 1.6), ZW.Poly([[13.4, 8], [14.6, 8], [15, 4], [14, 4]])), G, true); // szypułka-gwiazdka
    return PX.finish(P, { shine: [[8, 12], [9, 11], [7, 13]] });
} });

RYS.push({ id: "w_kukurydza", n: "Kukurydza", v: 1, draw() {
    const P = PX.canvas(29), Y = "#ffc93c", Yd = "#e09a1c", G = "#6cc04a", Gd = "#3e8a34";
    ZW.lay(P, ZW.E(15, 11, 3.8, 8.8), Y);                                                                         // kolba
    for (let y = 3; y <= 20; y++) for (let x = 11; x <= 19; x++) if (P.g[y][x] === Y && ((x + (y >> 1)) % 2 === 0) && y % 2 === 0) P.set(x, y, Yd, 1);
    ZW.lay(P, ZW.U(ZW.Poly([[14, 26], [5, 10], [3, 11], [9, 21]]), ZW.Poly([[14.5, 26], [12, 13], [10.5, 19]])), G, true); // liście z lewej
    ZW.lay(P, ZW.U(ZW.Poly([[15, 26], [24, 11], [26, 12], [20, 22]]), ZW.Poly([[15, 26], [18.5, 14], [19.5, 20]])), G, true); // z prawej
    P.line(14, 25, 7, 13, Gd, 1).line(16, 25, 23, 13, Gd, 1);
    return PX.finish(P, { shine: [[13, 5], [13, 6]] });
} });

RYS.push({ id: "w_cebula", n: "Cebula", v: 1, draw() {
    const P = PX.canvas(29), V = "#8f3a8a", Vd = "#6a2468", Pk = "#f3c6e6", Pm = "#d98ac8";
    ZW.lay(P, ZW.U(ZW.E(9, 16, 6.6, 7), ZW.Poly([[7, 11], [11, 11], [9.5, 4], [8.5, 4]])), V);                  // cała cebula
    P.pts([[7, 23], [8, 24], [10, 24], [9, 23]], "#d9b88a");                                                    // korzonki
    P.pts([[9, 11], [9, 12], [9, 13], [6, 14], [6, 15], [12, 14], [12, 15]], Vd, 1);
    ZW.lay(P, ZW.U(ZW.E(19.5, 17, 6.8, 7), ZW.Poly([[18, 12], [21, 12], [20, 6], [19, 6]])), V, true);           // przekrojona
    ZW.lay(P, ZW.E(19.5, 17.5, 5.2, 5.4), Pk, true);
    ZW.lay(P, ZW.E(19.5, 18, 3.2, 3.4), Pm, true);
    ZW.lay(P, ZW.E(19.5, 18.5, 1.4, 1.6), Pk, true);
    return PX.finish(P, { shine: [[5, 13], [6, 12]] });
} });

RYS.push({ id: "w_kalafior", n: "Kalafior", v: 1, draw() {
    const P = PX.canvas(29), G = "#3f9a5c", Gd = "#2a6e42", C = "#fbeed8", Cd = "#d9b88a";
    ZW.lay(P, ZW.U(ZW.ring(14, 14.5, 9.4, 7, 3.4, -Math.PI / 2), ZW.E(14, 14.5, 9.6, 9.6)), G);                 // liście dookoła
    P.pts([[14, 3], [14, 4], [5, 11], [6, 12], [23, 11], [22, 12], [8, 22], [9, 21], [20, 22], [19, 21]], Gd, 1);
    const curd = ZW.U(ZW.E(14, 9.5, 3.8, 3.2), ZW.E(9.8, 13, 3.4, 3.2), ZW.E(18.2, 13, 3.4, 3.2), ZW.E(11, 17.5, 3.4, 3), ZW.E(17, 17.5, 3.4, 3), ZW.E(14, 14, 4, 4));
    ZW.lay(P, curd, C, true);
    P.pts([[13, 11], [14, 12], [15, 11], [10, 15], [11, 14], [18, 15], [17, 14], [13, 17], [14, 18], [15, 17]], Cd, 1); // kędziorki
    return PX.finish(P, { shine: [[12, 8], [11, 9]] });
} });

RYS.push({ id: "w_pomidor", n: "Pomidor", v: 2, draw() {
    const P = PX.canvas(29), R = "#e8483e", G = "#3f9a4c";
    ZW.lay(P, ZW.E(14, 16.5, 11, 8.8), R);
    // szypułka: 5 szerokich listków w gwiazdkę + ogonek
    const leaf = (a, len) => { const c = Math.cos(a), s = Math.sin(a); return ZW.Poly([[14 - s * 1.4, 10 + c * 1.4 * 0.6], [14 + c * len, 10 + s * len * 0.55], [14 + s * 1.4, 10 - c * 1.4 * 0.6]]); };
    ZW.lay(P, ZW.U(leaf(Math.PI, 8), leaf(0, 8), leaf(Math.PI * 0.72, 7), leaf(Math.PI * 0.28, 7), leaf(Math.PI * 1.5, 4.5), ZW.E(14, 10, 2.6, 1.8)), G, true);
    ZW.lay(P, ZW.Poly([[13.4, 9], [14.8, 9], [15.4, 4], [14.2, 4]]), G);
    return PX.finish(P, { shine: [[8, 13], [9, 12], [7, 14]] });
} });

RYS.push({ id: "w_marchewka", n: "Marchewka", v: 2, draw() {
    const P = PX.canvas(29), O = "#ff8a3c", Od = "#c9561a", G = "#5cbf4a";
    ZW.lay(P, ZW.U(ZW.Poly([[13, 9], [9, 1.5], [7.5, 3], [11.5, 9.5]]), ZW.Poly([[13.5, 9], [14, 0.8], [15.5, 9]]), ZW.Poly([[15, 9.5], [19.5, 2], [21, 3.5], [16.5, 9.5]])), G); // nać w wachlarz
    ZW.lay(P, ZW.Poly([[9, 9], [19, 9], [18.5, 13], [15, 25], [13.5, 26.5], [12.5, 25], [9.5, 13]]), O, true);
    P.pts([[10, 12], [11, 12], [16, 15], [17, 15], [11, 18], [12, 18], [15, 21], [16, 21]], Od, 1);
    return PX.finish(P, { shine: [[11, 10], [12, 10]] });
} });

RYS.push({ id: "w_pomidor", n: "Pomidor", v: 3, draw() {
    const P = PX.canvas(29), R = "#e8483e", G = "#3f9a4c";
    ZW.lay(P, ZW.E(14, 16.5, 11, 8.8), R);
    // szypułka: 5 szerokich listków w gwiazdkę + ogonek
    const leaf = (a, len) => { const c = Math.cos(a), s = Math.sin(a); return ZW.Poly([[14 - s * 1.4, 10 + c * 1.4 * 0.6], [14 + c * len, 10 + s * len * 0.55], [14 + s * 1.4, 10 - c * 1.4 * 0.6]]); };
    ZW.lay(P, ZW.U(leaf(Math.PI, 9), leaf(0, 9), leaf(Math.PI * 0.72, 7), leaf(Math.PI * 0.28, 7), leaf(Math.PI * 1.5, 4.5), ZW.E(14, 10, 2.6, 1.8)), G);
    ZW.lay(P, ZW.Poly([[13.4, 9], [14.8, 9], [15.4, 4], [14.2, 4]]), G);
    return PX.finish(P, { shine: [[8, 13], [9, 12], [7, 14]] });
} });

// ── Warzywa, druga próba (bliżej wzorów: grubsze kształty, czytelne liście i szypułki) ──
ZW.thick = (P, pts, c, w) => { for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < (w || 2); k++) P.line(pts[i][0], pts[i][1] + k, pts[i + 1][0], pts[i + 1][1] + k, c); return P; };

RYS.push({ id: "w_brokul", n: "Brokuł", v: 10, draw() {
    const P = PX.canvas(29), St = "#b2cc5a", G = "#3d8f62", Gd = "#24604a";
    ZW.lay(P, ZW.U(ZW.Poly([[10.5, 17], [17.5, 17], [17, 25.5], [11, 25.5]]), ZW.Poly([[8.5, 15], [11, 15], [13, 20], [11.5, 20.5]]), ZW.Poly([[17, 15], [19.5, 15], [16.5, 20.5], [15, 20]])), St);
    const head = ZW.U(ZW.E(14, 9, 5.6, 5), ZW.E(8, 11, 4.6, 4.4), ZW.E(20, 11, 4.6, 4.4), ZW.E(4.8, 14.5, 3, 2.8), ZW.E(23.2, 14.5, 3, 2.8), ZW.E(10.5, 15, 4.4, 2.8), ZW.E(17.5, 15, 4.4, 2.8), ZW.E(14, 13, 6, 4));
    ZW.lay(P, head, G, true);
    P.pts([[9, 14], [10, 15], [11, 14], [17, 14], [18, 15], [19, 14], [6, 12], [7, 13], [21, 13], [22, 12], [14, 11], [13, 12], [15, 12]], Gd, 1);
    P.pts([[16, 6], [17, 7], [18, 6], [19, 9], [21, 9], [11, 8], [22, 12]], Gd, 1);
    return PX.finish(P, { shine: [[11, 6], [10, 7]] });
} });

RYS.push({ id: "w_papryka", n: "Papryka", v: 10, draw() {
    const P = PX.canvas(29), R = "#e84a68", Rl = "#ff6f8c", G = "#4caf50";
    ZW.thick(P, [[14, 7], [14, 4], [16, 2], [18, 2]], G, 2);                                                 // zakrzywiony ogonek
    ZW.lay(P, ZW.U(ZW.E(8.6, 15.5, 4.8, 9), ZW.E(19.4, 15.5, 4.8, 9), ZW.Poly([[6, 9], [22, 9], [22, 12], [6, 12]])), R, true);
    ZW.lay(P, ZW.E(14, 16, 4.2, 9.2), Rl, true);
    ZW.lay(P, ZW.Poly([[10.5, 7], [17.5, 7], [16.5, 9.5], [11.5, 9.5]]), G, true);
    return PX.finish(P, { shine: [[13, 11], [13, 12], [13, 13]] });
} });

RYS.push({ id: "w_marchewka", n: "Marchewka", v: 10, draw() {
    const P = PX.canvas(29), O = "#ff8a3c", Od = "#c9561a", G = "#5cbf4a";
    ZW.lay(P, ZW.U(ZW.E(11, 5.5, 2.4, 3.6), ZW.E(17, 5.5, 2.4, 3.6)), G);                                   // nać: listki
    ZW.lay(P, ZW.E(14, 4.5, 2.4, 4), G, true);
    ZW.lay(P, ZW.U(ZW.E(14, 12.5, 5.6, 3.6), ZW.Poly([[8.5, 12.5], [19.5, 12.5], [15.5, 26], [12.5, 26]])), O, true);
    P.pts([[10, 13], [11, 13], [16, 15], [17, 15], [11, 18], [12, 18], [15, 21], [16, 21], [13, 24]], Od, 1);
    return PX.finish(P, { shine: [[11, 11], [10, 12]] });
} });

RYS.push({ id: "w_cytryna", n: "Cytryna", v: 10, draw() {
    const P = PX.canvas(29), Y = "#ffc93c", Yd = "#d9961a", In = "#ffe8a0", Wt = "#fffdf4";
    ZW.lay(P, ZW.U(ZW.E(10, 12, 8, 6.8), ZW.E(2.4, 13.5, 1.6, 1.4), ZW.E(17.2, 10.5, 1.6, 1.4)), Y);
    P.pts([[6, 10], [8, 13], [5, 15], [10, 9], [11, 15], [7, 17]], Yd, 1);
    ZW.lay(P, ZW.E(19, 17.5, 8, 8), Y, true);
    ZW.lay(P, ZW.E(19, 17.5, 6.4, 6.4), Wt, true);
    ZW.lay(P, ZW.E(19, 17.5, 5.2, 5.2), In);
    for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3 + 0.3; for (let r = 1.6; r <= 5; r += 0.4) P.set(Math.round(19 + Math.cos(a) * r), Math.round(17.5 + Math.sin(a) * r), Wt, 1); }
    P.pts([[18, 17], [19, 17], [18, 18], [19, 18]], Wt, 1);
    return PX.finish(P, { shine: [[6, 8], [7, 7]] });
} });

RYS.push({ id: "w_pomidor", n: "Pomidor", v: 10, draw() {
    const P = PX.canvas(29), R = "#ec4a50", G = "#3f9a4c";
    ZW.lay(P, ZW.E(14, 16.5, 11.4, 9.4), R);
    // szypułka: gwiazdka z 5 grubych listków
    ZW.thick(P, [[13, 9], [9, 8], [5, 10]], G, 2);
    ZW.thick(P, [[15, 9], [19, 8], [23, 10]], G, 2);
    ZW.thick(P, [[13, 10], [10, 13]], G, 2);
    ZW.thick(P, [[15, 10], [18, 13]], G, 2);
    P.rect(12, 8, 5, 3, G);
    ZW.thick(P, [[14, 8], [14, 4], [15, 3]], G, 2);
    return PX.finish(P, { shine: [[7, 14], [8, 13], [6, 15]] });
} });

RYS.push({ id: "w_kukurydza", n: "Kukurydza", v: 10, draw() {
    const P = PX.canvas(29), Y = "#ffc93c", Yd = "#e09a1c", G = "#6cc04a", Gd = "#3e8a34";
    ZW.lay(P, ZW.E(14, 11.5, 4.4, 9.2), Y);
    for (let y = 3; y <= 21; y++) for (let x = 9; x <= 19; x++) if (P.g[y][x] === Y && (y % 2 === 0 ? x % 2 === 0 : false)) P.set(x, y, Yd, 1);
    ZW.lay(P, ZW.Poly([[14, 26.5], [9.5, 21], [7.5, 14], [4.5, 7.5], [9.5, 11], [12.5, 17], [14, 20]]), G, true);     // liść lewy
    ZW.lay(P, ZW.Poly([[14, 26.5], [18.5, 21], [20.5, 14], [23.5, 7.5], [18.5, 11], [15.5, 17], [14, 20]]), G, true); // prawy
    P.line(13, 24, 8, 13, Gd, 1).line(15, 24, 20, 13, Gd, 1);
    return PX.finish(P, { shine: [[12, 5], [12, 6]] });
} });

RYS.push({ id: "w_cebula", n: "Cebula", v: 10, draw() {
    const P = PX.canvas(29), V = "#8f3a8a", Vd = "#6a2468", Pk = "#f6d2ec", Pm = "#c86ab4";
    const bulb = (cx) => ZW.U(ZW.E(cx, 17, 6.4, 6.8), ZW.Poly([[cx - 3.5, 12], [cx + 3.5, 12], [cx + 0.6, 5], [cx - 0.6, 5]]));
    ZW.lay(P, bulb(8.5), V);
    P.pts([[7, 24], [8, 25], [10, 25], [9, 24]], "#d9b88a");
    P.line(6, 13, 4, 19, Vd, 1).line(11, 13, 13, 19, Vd, 1).line(8, 12, 8, 21, Vd, 1);
    ZW.lay(P, bulb(20), V, true);
    ZW.lay(P, ZW.U(ZW.E(20, 17.5, 4.8, 5.2), ZW.Poly([[18, 13], [22, 13], [20, 9]])), Pk, true);
    ZW.lay(P, ZW.U(ZW.E(20, 18.5, 2.8, 3.2), ZW.Poly([[19, 16], [21, 16], [20, 13]])), Pm, true);
    ZW.lay(P, ZW.E(20, 19.5, 1, 1.2), Pk, true);
    return PX.finish(P, { shine: [[5, 14], [6, 13]] });
} });

RYS.push({ id: "w_kalafior", n: "Kalafior", v: 10, draw() {
    const P = PX.canvas(29), G = "#3f9a5c", Gd = "#24604a", C = "#fbeed8", Cd = "#d9b88a";
    ZW.lay(P, ZW.U(ZW.ring(14, 14.5, 9.6, 7, 3.6, -Math.PI / 2), ZW.E(14, 14.5, 9.6, 9.6)), G);
    [[14, 2, 14, 6], [4, 10, 7, 12], [24, 10, 21, 12], [7, 23, 9, 20], [21, 23, 19, 20]].forEach(([a, b, c, d]) => P.line(a, b, c, d, Gd, 1));
    const curd = ZW.U(ZW.E(14, 9.5, 4, 3.4), ZW.E(9.6, 13, 3.6, 3.4), ZW.E(18.4, 13, 3.6, 3.4), ZW.E(11, 17.5, 3.6, 3.2), ZW.E(17, 17.5, 3.6, 3.2), ZW.E(14, 14, 4.4, 4.4));
    ZW.lay(P, curd, C, true);
    P.pts([[13, 11], [14, 12], [15, 11], [10, 15], [11, 14], [18, 15], [17, 14], [13, 17], [14, 18], [15, 17], [12, 8], [16, 8]], Cd, 1);
    return PX.finish(P, { shine: [[12, 8], [11, 9]] });
} });

RYS.push({ id: "w_pomidor", n: "Pomidor", v: 11, draw() {
    const P = PX.canvas(29), R = "#ec4a50", G = "#3f9a4c";
    ZW.lay(P, ZW.E(14, 16.5, 11.4, 9.4), R);
    const cal = ZW.U(ZW.E(14, 9.5, 3.4, 2.4), ZW.Mir(ZW.Poly([[12, 8], [3.5, 8.5], [6, 12], [12.5, 11.5]])), ZW.Mir(ZW.Poly([[12, 10], [8, 15.5], [11.5, 15], [14, 11]])));
    ZW.lay(P, cal, G, true);
    ZW.lay(P, ZW.Poly([[13, 8.5], [15, 8.5], [16, 3.5], [14.5, 3]]), G);
    return PX.finish(P, { shine: [[6, 15], [7, 14], [5, 16]] });
} });

RYS.push({ id: "w_marchewka", n: "Marchewka", v: 11, draw() {
    const P = PX.canvas(29), O = "#ff8a3c", Od = "#c9561a", G = "#5cbf4a";
    ZW.lay(P, ZW.U(ZW.E(9.5, 5, 2, 4), ZW.E(18.5, 5, 2, 4)), G);
    ZW.lay(P, ZW.E(14, 4, 2.2, 4.4), G, true);
    ZW.lay(P, ZW.U(ZW.E(14, 12.5, 5.6, 3.6), ZW.Poly([[8.5, 12.5], [19.5, 12.5], [15.5, 26], [12.5, 26]])), O, true);
    P.pts([[10, 13], [11, 13], [16, 15], [17, 15], [11, 18], [12, 18], [15, 21], [16, 21], [13, 24]], Od, 1);
    return PX.finish(P, { shine: [[11, 11], [10, 12]] });
} });
RYS.push({ id: "w_cytryna", n: "Cytryna", v: 11, draw: RYS.find((r) => r.id === "w_cytryna" && r.v === 1).draw });

// ═══ OWOCE (wzory autora), rozmiar jak zwierzaki: ok. 20–23 px z 29 ═══
ZW.stemLeaf = (P, x, y, side) => {                     // ogonek brązowy + listek
    ZW.thick(P, [[x, y], [x + side, y - 4]], "#8a5530", 2);
    ZW.lay(P, ZW.E(x + side * 4, y - 4, 2.8, 1.6), "#5cbf4a");
};
RYS.push({ id: "o_jablko", n: "Jabłko", v: 1, draw() {
    const P = PX.canvas(29), R = "#e8483e";
    ZW.stemLeaf(P, 14, 8, 1);
    ZW.lay(P, ZW.U(ZW.E(10.5, 13, 6, 5), ZW.E(17.5, 13, 6, 5), ZW.E(14, 17, 9.4, 8), ZW.E(10.5, 22, 4, 3.4), ZW.E(17.5, 22, 4, 3.4)), R);
    P.clear(14, 9).clear(14, 25);
    return PX.finish(P, { shine: [[8, 12], [7, 13], [8, 13]] });
} });

RYS.push({ id: "o_gruszka", n: "Gruszka", v: 1, draw() {
    const P = PX.canvas(29), G = "#8bcf5a";
    ZW.stemLeaf(P, 14, 6, 1);
    ZW.lay(P, ZW.U(ZW.E(14, 11, 4.6, 5), ZW.E(14, 19.5, 8.4, 7), ZW.Poly([[9.5, 11], [18.5, 11], [21, 16], [7, 16]])), G);
    return PX.finish(P, { shine: [[10, 10], [8, 17], [8, 18]] });
} });

RYS.push({ id: "o_banan", n: "Banan", v: 1, draw() {
    const P = PX.canvas(29), Y = "#ffd23f", Br = "#6a4a2b";
    ZW.lay(P, ZW.And(ZW.E(12, 9, 13, 15), ZW.Not(ZW.E(13.5, 4.5, 11.5, 14.6))), Y);
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) if (P.g[y][x] && (x < 3 || y < 2)) P.clear(x, y);
    // końcówki
    P.pts([[23, 4], [24, 4], [23, 5], [24, 5], [24, 3], [25, 3], [24, 2]], Br, 1);
    P.pts([[4, 20], [5, 21], [4, 21]], Br, 1);
    return PX.finish(P, { shine: [[10, 20], [11, 21]] });
} });

RYS.push({ id: "o_pomarancza", n: "Pomarańcza", v: 1, draw() {
    const P = PX.canvas(29), O = "#ff9a3c", Od = "#e07a1a";
    ZW.lay(P, ZW.E(14, 16, 10, 9.6), O);
    ZW.thick(P, [[14, 7], [15, 3]], "#8a5530", 2);
    ZW.lay(P, ZW.E(19.5, 4.5, 3.4, 1.8), "#5cbf4a");
    P.pts([[10, 18], [17, 13], [19, 20], [12, 22], [21, 15], [15, 18]], Od, 1);
    return PX.finish(P, { shine: [[8, 11], [9, 10], [7, 12]] });
} });

RYS.push({ id: "o_truskawka", n: "Truskawka", v: 1, draw() {
    const P = PX.canvas(29), R = "#ef3f55", S = "#ffe9a0", G = "#3f9a4c";
    ZW.lay(P, ZW.U(ZW.E(14, 13, 9.4, 5.6), ZW.Poly([[4.8, 13], [23.2, 13], [17, 23], [14, 26.5], [11, 23]])), R);
    [[9, 13], [13, 13], [17, 13], [20, 15], [11, 16], [15, 16], [8, 16], [13, 19], [17, 19], [10, 19], [15, 22], [12, 22]].forEach(([x, y]) => P.set(x, y, S, 1));
    ZW.lay(P, ZW.U(ZW.E(14, 8.5, 3.2, 2), ZW.Mir(ZW.Poly([[13, 8], [6, 9], [9, 11.5], [13, 10]]))), G, true);
    ZW.lay(P, ZW.Poly([[13.4, 7.5], [15, 7.5], [16, 3.5], [14.6, 3.2]]), G);
    return PX.finish(P, { shine: [[9, 11], [8, 12]] });
} });

RYS.push({ id: "o_malina", n: "Malina", v: 1, draw() {
    const P = PX.canvas(29), R = "#f0507a", G = "#3f9a4c";
    const rows = [[11, [8, 11.7, 15.3, 19]], [14.4, [6.3, 10, 13.7, 17.4, 21.1].map((x) => x - 0.3)], [17.8, [8, 11.7, 15.3, 19]], [21.2, [9.8, 13.5, 17.2].map((x) => x - 0.5)], [24.4, [12, 15.5].map((x) => x - 0.5)]];
    rows.forEach(([y, xs]) => xs.forEach((x) => ZW.lay(P, ZW.E(x + 0.6, y, 2.2, 2), R, true)));
    ZW.lay(P, ZW.U(ZW.E(14, 8.5, 3, 1.8), ZW.Mir(ZW.Poly([[13, 8], [6.5, 8.5], [9, 10.5], [13, 9.6]]))), G, true);
    ZW.thick(P, [[14, 7], [14, 4], [15, 2]], G, 2);
    return PX.finish(P, { shine: [[7, 13], [8, 10]] });
} });

RYS.push({ id: "o_winogrono", n: "Winogrona", v: 1, draw() {
    const P = PX.canvas(29), V = "#9a5cd0";
    const rows = [[10, [7.5, 12, 16.5, 21]], [14, [9.8, 14.3, 18.8]], [18, [7.5, 12, 16.5, 21].slice(1, 3).concat([]).map((x) => x)], [18, [10, 14.3, 18.6]], [22, [12, 16.5]], [26, [14.3]]];
    rows.forEach(([y, xs]) => xs.forEach((x) => ZW.lay(P, ZW.E(x, y, 2.6, 2.4), V, true)));
    ZW.thick(P, [[14, 7], [13, 3]], "#6a8a30", 2);
    ZW.lay(P, ZW.E(18, 3.5, 3.4, 1.8), "#5cbf4a");
    return PX.finish(P, { shine: [[6, 9], [9, 13]] });
} });

RYS.push({ id: "o_borowki", n: "Borówki", v: 1, draw() {
    const P = PX.canvas(29), B = "#4a4ab8", Bd = "#26267a", Lt = "#8a8ae8";
    [[9, 16.5], [19, 15.5], [14.5, 21.5]].forEach(([x, y]) => {
        ZW.lay(P, ZW.E(x, y, 5.6, 5.4), B, true);
        P.pts([[x - 1, y - 2], [x, y - 2], [x + 1, y - 2], [x, y - 3], [x, y - 1]].map(([a, b]) => [Math.round(a), Math.round(b)]), Bd, 1); // koronka
    });
    P.pts([[6, 14], [16, 13], [11, 19]], Lt, 1);
    return PX.finish(P, {});
} });

RYS.push({ id: "o_ananas", n: "Ananas", v: 1, draw() {
    const P = PX.canvas(29), Y = "#ffb83c", Yd = "#d9861a", G = "#4cae5a";
    ZW.lay(P, ZW.U(ZW.Poly([[14, 0.5], [12.5, 8], [15.5, 8]]), ZW.Poly([[9, 3], [13, 9], [11, 9]]), ZW.Poly([[19, 3], [15, 9], [17, 9]]), ZW.Poly([[6.5, 6.5], [12, 10], [10, 10.5]]), ZW.Poly([[21.5, 6.5], [16, 10], [18, 10.5]])), G);
    ZW.lay(P, ZW.E(14, 18, 7.4, 8.6), Y, true);
    for (let y = 10; y <= 27; y++) for (let x = 6; x <= 22; x++) if (P.g[y][x] === Y && ((x + y) % 4 === 0 || (x - y + 40) % 4 === 0)) P.set(x, y, Yd, 1);
    return PX.finish(P, { shine: [[9, 14]] });
} });

RYS.push({ id: "o_krazek", n: "Krążek ananasa", v: 1, draw() {
    const P = PX.canvas(29), Y = "#ffd65a", Yo = "#ffb83c", Yd = "#e0a020";
    ZW.lay(P, ZW.E(14, 14, 10.4, 10.4), Yo);
    ZW.lay(P, ZW.E(14, 14, 8.6, 8.6), Y, true);
    for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; for (let r = 4.6; r <= 8; r += 0.5) P.set(Math.round(14 + Math.cos(a) * r), Math.round(14 + Math.sin(a) * r), Yd, 1); }
    ZW.lay(P, ZW.E(14, 14, 3, 3), "#fff3c4", true);
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) if (((x - 14) ** 2 + (y - 14) ** 2) <= 2.3) P.clear(x, y); // dziurka
    return PX.finish(P, { shine: [[8, 9], [9, 8]] });
} });

RYS.push({ id: "o_arbuz", n: "Arbuz", v: 1, draw() {
    const P = PX.canvas(29), G = "#5cb86a", Gd = "#2e7d44";
    ZW.lay(P, ZW.E(14, 15, 11.6, 9.4), G);
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) if (P.g[y][x] === G) { const s = x - 14 + Math.round(Math.sin(y * 1.1) * 1); if (((s % 6) + 6) % 6 === 0 || ((s % 6) + 6) % 6 === 1) P.set(x, y, Gd, 1); }
    P.pts([[4, 9], [3, 8]], "#8a5530", 1);
    return PX.finish(P, { shine: [[9, 9], [10, 8]] });
} });

RYS.push({ id: "o_kawalek", n: "Kawałek arbuza", v: 1, draw() {
    const P = PX.canvas(29), R = "#ef4f6a", Wt = "#f4f0d8", G = "#4cae5a", K = "#2a2226";
    ZW.lay(P, ZW.Poly([[14, 3], [26, 22], [2, 22]]), R);
    ZW.lay(P, ZW.U(ZW.Poly([[1.5, 22], [26.5, 22], [24, 25.5], [4, 25.5]])), G, true);
    P.pts(Array.from({ length: 23 }, (_, i) => [3 + i, 21]), Wt, 1);
    P.pts([[12, 12], [16, 12], [10, 17], [14, 17], [18, 17], [14, 9]], K, 1);
    return PX.finish(P, { shine: [[11, 9], [10, 11]] });
} });

RYS.push({ id: "o_kiwi", n: "Kiwi", v: 1, draw() {
    const P = PX.canvas(29), Br = "#8a5a3a", G = "#9ad04a", Gl = "#e9f5b0", K = "#2a2226";
    ZW.lay(P, ZW.E(14, 14, 10.6, 10.6), Br);
    ZW.lay(P, ZW.E(14, 14, 8.8, 8.8), G, true);
    ZW.lay(P, ZW.E(14, 14, 3.6, 2.6), Gl);
    for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5; P.set(Math.round(14 + Math.cos(a) * 5), Math.round(14 + Math.sin(a) * 4.4), K, 1); }
    return PX.finish(P, { shine: [[8, 8], [9, 7]] });
} });

RYS.push({ id: "o_awokado", n: "Awokado", v: 1, draw() {
    const P = PX.canvas(29), Gd = "#3e7a34", F = "#e6f0a0", Fg = "#b9dc6a", Pit = "#9a5a30";
    const shape = (s) => ZW.U(ZW.E(14, 9, 5 * s, 6 * s), ZW.E(14, 17.5, 8.6 * s, 8 * s));
    ZW.lay(P, shape(1.08), Gd);
    ZW.lay(P, (x, y) => ZW.U(ZW.E(14, 9.6, 4.2, 5), ZW.E(14, 17.5, 7.6, 7))(x, y), Fg, true);
    ZW.lay(P, ZW.U(ZW.E(14, 10.5, 3, 3.6), ZW.E(14, 17.5, 6, 5.4)), F);
    ZW.lay(P, ZW.E(14, 18, 3.6, 3.6), Pit, true);
    return PX.finish(P, { shine: [[12, 16], [13, 16]] });
} });

RYS.push({ id: "o_smoczy", n: "Smoczy owoc", v: 1, draw() {
    const P = PX.canvas(29), Pk = "#ef4f7a", G = "#6cc04a";
    // łuski: zielone końcówki wystające
    const fl = [[14, 2, 13, 7, 15, 7], [7, 7, 9, 11, 11, 9], [21, 7, 19, 11, 17, 9], [4, 15, 8, 14, 8, 17], [24, 15, 20, 14, 20, 17], [6, 23, 9, 19, 10, 22], [22, 23, 19, 19, 18, 22]];
    fl.forEach(([a, b, c, d, e, f]) => ZW.lay(P, ZW.Poly([[a, b], [c, d], [e, f]]), G));
    ZW.lay(P, ZW.E(14, 16, 7.6, 9.4), Pk, true);
    // łuski na owocu
    [[11, 12, 13, 14], [17, 12, 15, 14], [10, 18, 12, 20], [18, 18, 16, 20], [14, 21, 14, 23]].forEach(([a, b, c, d]) => P.line(a, b, c, d, G, 1));
    return PX.finish(P, { shine: [[10, 10], [9, 11]] });
} });

RYS.push({ id: "o_grejpfrut", n: "Grejpfrut", v: 1, draw() {
    const P = PX.canvas(29), O = "#ffa63c", Wt = "#fff1dc", R = "#f05a5a", Rl = "#ff8a80";
    ZW.lay(P, ZW.E(14, 15, 11, 10.4), O);
    ZW.lay(P, ZW.E(14, 13.5, 10, 8.4), Wt, true);                                                   // przekrój z góry, lekko z ukosa
    ZW.lay(P, ZW.E(14, 13.5, 8.6, 7), R);
    for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4 + 0.2; for (let r = 1; r <= 7.2; r += 0.5) P.set(Math.round(14 + Math.cos(a) * r * 1.2), Math.round(13.5 + Math.sin(a) * r), Rl, 1); }
    P.pts([[14, 13], [14, 14], [13, 13], [15, 14]], Wt, 1);
    return PX.finish(P, { shine: [[6, 18], [7, 20]] });
} });

// ═══ Ręczne poprawki (uwagi autora): cytryna, cebula, kalafior, smoczy owoc, truskawka, banan — kształty wg wzorów, żywe kolory ═══
RYS.push({ id: "w_cytryna", n: "Cytryna", v: 30, draw() {
    const P = PX.canvas(29), Y = "#ffb22e", Yd = "#e0861a", R = "#ffc93c", Wt = "#fffbe8", F = "#ffe066";
    ZW.lay(P, ZW.U(ZW.E(10.5, 12.5, 8.4, 7), ZW.Poly([[3, 10], [0.6, 13.5], [3.4, 16]]), ZW.Poly([[17, 8], [19.6, 6.5], [18.6, 10]])), Y);
    P.pts([[6, 10], [8, 13], [5, 15], [10, 9], [11, 15], [8, 17]], Yd, 1);
    ZW.lay(P, ZW.E(19.5, 17.5, 8.4, 8.4), R, true);                                                       // połówka: skórka
    ZW.lay(P, ZW.E(19.5, 17.5, 6.9, 6.9), Wt);                                                             // białe podbicie
    ZW.lay(P, ZW.E(19.5, 17.5, 6, 6), F);                                                                   // miąższ
    for (let k = 0; k < 7; k++) { const a = (k * 2 * Math.PI) / 7 - Math.PI / 2; for (let r = 1.2; r <= 6.2; r += 0.35) P.set(Math.round(19.5 + Math.cos(a) * r), Math.round(17.5 + Math.sin(a) * r), Wt, 1); }
    P.pts([[19, 17], [20, 17], [19, 18], [20, 18]], Wt, 1);
    return PX.finish(P, { shine: [[6, 8], [7, 7]] });
} });

RYS.push({ id: "w_cebula", n: "Cebula", v: 30, draw() {
    const P = PX.canvas(29), V = "#a8359a", Vd = "#7a1f72", Pk = "#ffc3e6", Pm = "#e57ccc", Wt = "#ffffff", Rt = "#e0c08a";
    const bulb = (cx, rx, ry, cy, top) => ZW.U(ZW.E(cx, cy, rx, ry), ZW.Poly([[cx - rx * 0.55, cy - ry * 0.7], [cx + rx * 0.55, cy - ry * 0.7], [cx + 0.6, top], [cx - 0.6, top]]));
    ZW.lay(P, bulb(8.5, 6.6, 7, 17, 4.5), V);                                                               // cała
    for (const d of [-3.6, 0, 3.6]) for (let y = 11; y <= 23; y++) { const t = (y - 17) / 7.4; if (Math.abs(t) < 1) P.set(Math.round(8.5 + d * Math.sqrt(1 - t * t)), y, Vd, 1); }
    P.pts([[7, 24], [8, 25], [9, 25], [10, 24]], Rt);
    ZW.lay(P, bulb(20, 6.6, 7, 17, 4.5), V, true);                                                          // przekrojona
    ZW.lay(P, bulb(20, 5.2, 5.6, 17.6, 7.5), Pk, true);
    ZW.lay(P, bulb(20, 3.4, 3.8, 18.4, 11), Pm, true);
    ZW.lay(P, bulb(20, 1.8, 2.2, 19, 14.5), Pk, true);
    P.pts([[20, 19], [20, 18]], Wt, 1);
    return PX.finish(P, { shine: [[5, 14], [6, 13]] });
} });

RYS.push({ id: "w_kalafior", n: "Kalafior", v: 30, draw() {
    const P = PX.canvas(29), G = "#2f9a5a", Gl = "#5cc878", C = "#fff2e2", Cd = "#e8c49a";
    // liście dookoła (6), żyłki jaśniejsze
    const L = [[14, 4.5], [5, 9.5], [23, 9.5], [4.5, 19.5], [23.5, 19.5], [14, 24.5]];
    L.forEach(([x, y]) => ZW.lay(P, ZW.E(x, y, 4.2, 4.2), G, true));
    L.forEach(([x, y]) => { const dx = Math.sign(14 - x), dy = Math.sign(14.5 - y); for (let k = -2; k <= 1; k++) P.set(Math.round(x - dx * k), Math.round(y - dy * k), Gl, 1); });
    const curd = ZW.U(ZW.E(14, 9, 4.4, 3.8), ZW.E(9.4, 12.5, 4, 3.8), ZW.E(18.6, 12.5, 4, 3.8), ZW.E(9.8, 17.5, 4, 3.6), ZW.E(18.2, 17.5, 4, 3.6), ZW.E(14, 20, 4.4, 3.4), ZW.E(14, 14.5, 5, 5));
    ZW.lay(P, curd, C, true);
    // kędziorki „c”
    [[12, 9], [16, 9], [9, 13], [17, 13], [13, 15], [10, 18], [17, 18], [13, 20]].forEach(([x, y]) => P.pts([[x, y], [x + 1, y - 1], [x + 1, y + 1]], Cd, 1));
    return PX.finish(P, { shine: [[11, 7], [12, 6]] });
} });

RYS.push({ id: "o_smoczy", n: "Smoczy owoc", v: 30, draw() {
    const P = PX.canvas(29), Pk = "#ff3f7a", G = "#5cc84a", Gd = "#2e9a40";
    // listki na czubku
    ZW.lay(P, ZW.U(ZW.Poly([[14, 1], [12.5, 7], [15.5, 7]]), ZW.Poly([[9.5, 3], [12.5, 8], [10.5, 8.5]]), ZW.Poly([[18.5, 3], [15.5, 8], [17.5, 8.5]])), G);
    // łuski wystające po bokach (zielone końcówki zakręcone do góry)
    const flaps = [[7, 11, -1], [6, 17, -1], [8, 23, -1], [21, 11, 1], [22, 17, 1], [20, 23, 1]];
    flaps.forEach(([x, y, s]) => ZW.lay(P, ZW.Poly([[x - s * 1, y + 2], [x + s * 5, y - 3], [x + s * 4.5, y - 0.5], [x + s * 1.5, y + 2.5]]), G, true));
    ZW.lay(P, ZW.E(14, 16.5, 7.6, 9.2), Pk, true);
    // łuski na owocu
    [[10, 11, -1], [18, 11, 1], [12, 16, -1], [16, 16, 1], [10, 21, -1], [18, 21, 1], [14, 21, 1]].forEach(([x, y, s]) => P.pts([[x, y], [x, y + 1], [x + s, y - 1], [x + s * 2, y - 1]], G, 1).set(x, y + 1, Gd, 1));
    return PX.finish(P, { shine: [[10, 13], [10, 14]] });
} });

RYS.push({ id: "o_truskawka", n: "Truskawka", v: 30, draw() {
    const P = PX.canvas(29), R = "#ff3f5f", S = "#fff3b0", G = "#4cc070";
    ZW.lay(P, ZW.U(ZW.E(10.5, 13, 5.8, 5), ZW.E(17.5, 13, 5.8, 5), ZW.Poly([[4.8, 14], [23.2, 14], [19.5, 21], [14, 26.5], [8.5, 21]])), R);
    // pestki w rzędach
    [[9, 14], [13, 13], [17, 13], [20, 15], [11, 17], [15, 17], [7, 16], [19, 19], [13, 21], [16, 21], [10, 20], [14, 24]].forEach(([x, y]) => P.set(x, y, S, 1));
    // szypułka: gwiazdka z listków
    ZW.lay(P, ZW.U(ZW.E(14, 9, 3, 1.8), ZW.Mir(ZW.Poly([[12.5, 8.5], [6.5, 8], [9, 11], [12.5, 10]])), ZW.Mir(ZW.Poly([[13, 9.5], [10, 13], [12.5, 12.5], [14, 10]]))), G, true);
    ZW.thick(P, [[14, 8], [14, 4], [15, 3]], G, 2);
    return PX.finish(P, { shine: [[8, 11], [7, 12]] });
} });

RYS.push({ id: "o_banan", n: "Banan", v: 30, draw() {
    const P = PX.canvas(29), Y = "#ffd23f", Yd = "#e8a820", Br = "#7a4a28", G = "#a8b840";
    // półksiężyc: z lewego dołu w prawo do góry
    const outer = ZW.E(13, 9.5, 13, 13.2), inner = ZW.E(12, 5, 12.2, 13.6);
    ZW.lay(P, (x, y) => outer(x, y) && !inner(x, y) && y >= 6 && x >= 2, Y);
    // grzbiet banana (linia jaśniejsza/ciemniejsza w środku)
    for (let x = 6; x <= 22; x++) for (let y = 27; y >= 0; y--) if (P.g[y] && P.g[y][x] === Y) { const yy = y - 2; if (P.g[yy] && P.g[yy][x] === Y && P.g[yy - 1] && P.g[yy - 1][x] === Y) P.set(x, yy, Yd, 1); break; }
    // ogonek u góry z prawej
    ZW.lay(P, ZW.Poly([[23, 9], [25.5, 8], [25, 2.5], [23.5, 2.5]]), G);
    P.pts([[24, 2], [25, 2], [24, 3], [25, 3]], Br, 1);
    // ciemna końcówka na dole z lewej
    for (let y = 0; y < 29; y++) for (let x = 0; x < 5; x++) if (P.g[y][x] === Y) P.set(x, y, Br, 1);
    return PX.finish(P, { shine: [[12, 19], [13, 20]] });
} });

RYS.push({ id: "w_cytryna", n: "Cytryna", v: 31, draw() {
    const P = PX.canvas(29), Y = "#ffb22e", Yd = "#e0861a", R = "#ffc93c", Wt = "#ffffff", F = "#ffd84a";
    ZW.lay(P, ZW.U(ZW.E(10.5, 12.5, 8.4, 7), ZW.Poly([[3, 10], [0.6, 13.5], [3.4, 16]]), ZW.Poly([[17, 8], [19.6, 6.5], [18.6, 10]])), Y);
    P.pts([[6, 10], [8, 13], [5, 15], [10, 9], [11, 15], [8, 17]], Yd, 1);
    ZW.lay(P, ZW.E(19.5, 17.5, 8.4, 8.4), R, true);
    ZW.lay(P, ZW.E(19.5, 17.5, 6.9, 6.9), Wt);
    ZW.lay(P, ZW.E(19.5, 17.5, 6, 6), F);
    for (let k = 0; k < 7; k++) { const a = (k * 2 * Math.PI) / 7 - Math.PI / 2; for (let r = 1.2; r <= 6.2; r += 0.35) P.set(Math.round(19.5 + Math.cos(a) * r), Math.round(17.5 + Math.sin(a) * r), Wt, 1); }
    P.pts([[19, 17], [20, 17], [19, 18], [20, 18]], Wt, 1);
    return PX.finish(P, { shine: [[6, 8], [7, 7]] });
} });

RYS.push({ id: "w_cebula", n: "Cebula", v: 31, draw() {
    const P = PX.canvas(29), V = "#a8359a", Vd = "#7a1f72", Pk = "#ffc3e6", Pm = "#e57ccc", Wt = "#ffffff", Rt = "#e0c08a";
    const bulb = (cx, rx, ry, cy, top) => ZW.U(ZW.E(cx, cy, rx, ry), ZW.Poly([[cx - rx * 0.5, cy - ry * 0.75], [cx + rx * 0.5, cy - ry * 0.75], [cx + 0.6, top], [cx - 0.6, top]]));
    ZW.lay(P, bulb(8.5, 6.6, 7, 17, 4.5), V);
    for (const d of [-3.6, 0, 3.6]) for (let y = 11; y <= 23; y++) { const t = (y - 17) / 7.4; if (Math.abs(t) < 1) P.set(Math.round(8.5 + d * Math.sqrt(1 - t * t)), y, Vd, 1); }
    P.pts([[7, 24], [8, 25], [9, 25], [10, 24]], Rt);
    ZW.lay(P, bulb(20, 6.6, 7, 17, 4.5), V, true);
    ZW.lay(P, ZW.U(ZW.E(20, 17.8, 5, 5.2), ZW.Poly([[18.5, 13.5], [21.5, 13.5], [20, 10]])), Pk, true);     // jasna warstwa
    ZW.lay(P, ZW.U(ZW.E(20, 18.6, 3, 3.2), ZW.Poly([[19.2, 16], [20.8, 16], [20, 13.5]])), Pm);             // różowa warstwa (bez linii — miękko)
    ZW.lay(P, ZW.E(20, 19.2, 1.3, 1.5), Wt);                                                                   // środek
    return PX.finish(P, { shine: [[5, 14], [6, 13]] });
} });

RYS.push({ id: "w_kalafior", n: "Kalafior", v: 31, draw() {
    const P = PX.canvas(29), G = "#2f9a5a", Gl = "#5cc878", C = "#fff2e2", Cd = "#e8c49a";
    const L = Array.from({ length: 7 }, (_, k) => { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 7; return [14 + Math.cos(a) * 8.6, 14.5 + Math.sin(a) * 8.6]; });
    L.forEach(([x, y]) => ZW.lay(P, ZW.E(x, y, 4.6, 4.6), G, true));
    L.forEach(([x, y]) => { const dx = (14 - x) / 8.6, dy = (14.5 - y) / 8.6; for (let k = 1; k <= 3; k++) P.set(Math.round(x - dx * k), Math.round(y - dy * k), Gl, 1); });
    const curd = ZW.U(ZW.E(14, 9.5, 4.4, 3.8), ZW.E(9.4, 12.8, 4, 3.8), ZW.E(18.6, 12.8, 4, 3.8), ZW.E(9.8, 17.5, 4, 3.6), ZW.E(18.2, 17.5, 4, 3.6), ZW.E(14, 20, 4.4, 3.4), ZW.E(14, 14.5, 5, 5));
    ZW.lay(P, curd, C, true);
    [[12, 10], [16, 10], [9, 13], [17, 13], [13, 15], [10, 18], [17, 18], [13, 20]].forEach(([x, y]) => P.pts([[x, y], [x + 1, y - 1], [x + 1, y + 1]], Cd, 1));
    return PX.finish(P, { shine: [[11, 8], [12, 7]] });
} });

RYS.push({ id: "o_smoczy", n: "Smoczy owoc", v: 31, draw() {
    const P = PX.canvas(29), Pk = "#ff3f7a", G = "#5cc84a";
    ZW.lay(P, ZW.U(ZW.Poly([[14, 0.5], [12, 7], [16, 7]]), ZW.Poly([[9, 2.5], [12.5, 8], [10, 8.5]]), ZW.Poly([[19, 2.5], [15.5, 8], [18, 8.5]])), G);
    ZW.lay(P, ZW.E(14, 16.5, 7.4, 9), Pk);
    // grube łuski: różowa podstawa + zielony zawinięty czubek, po bokach i na owocu
    const flap = (x, y, s) => { ZW.lay(P, ZW.Poly([[x, y + 2.5], [x + s * 3.5, y - 1], [x + s * 5, y - 2.5], [x + s * 4.5, y + 0.5], [x + s * 1.5, y + 3.5]]), Pk, true); ZW.lay(P, ZW.Poly([[x + s * 3, y - 0.5], [x + s * 5.2, y - 3], [x + s * 4.8, y + 0.8]]), G); };
    flap(9, 11, -1); flap(8.5, 18, -1); flap(19, 11, 1); flap(19.5, 18, 1);
    [[11, 9], [17, 9], [13, 14], [10, 19], [17, 19], [13, 23]].forEach(([x, y], k) => { const s = k % 2 ? 1 : -1; P.pts([[x, y], [x + s, y - 1]], G, 1).pts([[x, y + 1], [x - s, y + 1]], "#d02a5a", 1); });
    return PX.finish(P, { shine: [[10, 13], [10, 14]] });
} });

RYS.push({ id: "o_banan", n: "Banan", v: 31, draw() {
    const P = PX.canvas(29), Y = "#ffd23f", Yd = "#e8a820", Br = "#7a4a28", G = "#a8b840";
    const outer = ZW.E(13.5, 8, 12.5, 15.5), inner = ZW.E(9.5, 2, 13, 16);
    ZW.lay(P, (x, y) => outer(x, y) && !inner(x, y) && x >= 2 && x <= 24, Y);
    for (let x = 5; x <= 22; x++) for (let y = 27; y >= 0; y--) if (P.g[y] && P.g[y][x] === Y) { const yy = y - 2; if (P.g[yy] && P.g[yy][x] === Y && P.g[yy - 1] && P.g[yy - 1][x] === Y) P.set(x, yy, Yd, 1); break; }
    ZW.lay(P, ZW.Poly([[22, 6], [24.5, 6], [25, 1], [23, 1]]), G);
    P.pts([[23, 1], [24, 1], [23, 2], [24, 2]], Br, 1);
    for (let y = 0; y < 29; y++) for (let x = 0; x < 5; x++) if (P.g[y][x] === Y) P.set(x, y, Br, 1);
    return PX.finish(P, { shine: [[11, 19], [12, 20]] });
} });
