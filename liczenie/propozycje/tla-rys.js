// Rysunki tła kart biomów (TLA.B[biom] = [karta1, karta2, karta3]). Szkice stylów: TLA.S.
"use strict";
const PW = { w0: "#a6dcfa", w1: "#86c9f6", w2: "#68b6ef", w3: "#4f9fe2", ray: "#b9e4fc", sand: "#f2d08a", sandD: "#ddb366", sandL: "#fbe3ad",
    weed: "#4caf50", weedD: "#2e7d34", weedL: "#8bd06a", rock: "#8a9bb0", rockL: "#b4c3d4", rockD: "#5f6f84",
    cor: "#ff7f8f", corL: "#ffc0c8", cor2: "#ffb347", bub: "#e4f6ff" };
TLA.S = {
    // A — scena jak łąka w Łatce: woda w pasach, promienie, piasek z wodorostami i kamieniami, bąbelki po bokach
    A(T) {
        T.bands([[0, PW.w0], [40, PW.w1], [92, PW.w2], [132, PW.sand]]);
        for (let k = 0; k < 4; k++) { const x0 = 8 + k * 26; for (let y = 0; y < 70; y++) if ((y + k) % 3) T.rect(x0 + y * 0.35, y, 3, 1, PW.ray); }
        for (let x = 0; x < 96; x += 2) T.px(x, 133 + ((x >> 1) % 3 === 0 ? 1 : 0), PW.sandL);
        for (let i = 0; i < 40; i++) T.px(T.R() * 96, 138 + T.R() * 50, T.R() < 0.5 ? PW.sandD : PW.sandL);
        T.weed(3, 136, 44, PW.weed, PW.weedD, 0).weed(7, 136, 30, PW.weedL, PW.weed, 2).weed(86, 136, 50, PW.weed, PW.weedD, 1).weed(90, 136, 34, PW.weedL, PW.weed, 4);
        T.rock(14, 138, 12, 7, PW.rock, PW.rockL, PW.rockD).rock(68, 138, 9, 5, PW.rock, PW.rockL, PW.rockD);
        T.coral(78, 137, 6, PW.cor, PW.corL).coral(24, 150, 5, PW.cor2, PW.sandL);
        [[12, 70, 2], [9, 58, 1], [14, 48, 1], [84, 64, 2], [88, 52, 1], [82, 40, 1]].forEach(([x, y, r]) => T.bubble(x, y, r, PW.bub));
    },
    // B — tapeta: jeden kolor i równy wzorek z bąbelków i muszelek
    B(T) {
        T.rect(0, 0, 96, 192, "#8fd0f4");
        for (let y = 4; y < 192; y += 16) for (let x = (y / 16) % 2 ? 12 : 4; x < 96; x += 16) {
            if ((x + y) % 32 === 4) T.bubble(x, y, 2, "#d6efff"); else T.px(x, y, "#c6e8fc").px(x + 1, y, "#c6e8fc");
        }
        for (let x = 0; x < 96; x++) T.rect(x, 186 + Math.round(Math.sin(x / 4) * 1.5), 1, 8, PW.sand);
    },
    // C — ramka: spokojny środek, dekoracja dookoła
    C(T) {
        T.rect(0, 0, 96, 192, "#b3e1fa");
        T.rect(0, 0, 96, 10, PW.w2); for (let x = 0; x < 96; x++) T.rect(x, 10, 1, 2 + Math.round(Math.sin(x / 3) * 1.4), PW.w2);
        T.rect(0, 0, 5, 192, PW.w2).rect(91, 0, 5, 192, PW.w2);
        T.rect(0, 176, 96, 16, PW.sand); for (let x = 0; x < 96; x++) T.rect(x, 174 + Math.round(Math.sin(x / 5) * 1.2), 1, 3, PW.sand);
        for (let y = 20; y < 170; y += 22) { T.weed(1, y + 14, 12, PW.weed, PW.weedD, y); T.weed(92, y + 4, 12, PW.weed, PW.weedD, y + 2); }
        T.coral(10, 176, 5, PW.cor, PW.corL).coral(84, 176, 5, PW.cor2, PW.sandL).rock(40, 179, 12, 5, PW.rock, PW.rockL, PW.rockD);
        T.bubble(20, 20, 2, "#e8f7ff").bubble(76, 22, 1, "#e8f7ff");
    },
};

// ── Pomocnicze rzeczy wspólne dla kart ──
const TT = {
    // pas ziemi od y w dół, z falistą górną krawędzią i drobinkami
    ground(T, y, c, cl, cd, amp = 1, per = 6) {
        for (let x = 0; x < 96; x++) T.rect(x, y + Math.round(Math.sin(x / per) * amp), 1, 192, c);
        for (let x = 0; x < 96; x += 2) T.px(x, y + Math.round(Math.sin(x / per) * amp), cl);
        for (let i = 0; i < 46; i++) T.px(T.R() * 96, y + 4 + T.R() * 70, T.R() < 0.5 ? cd : cl);
    },
    cloud(T, x, y, s, c = "#ffffff", cd = "#dbeefb") {
        T.disc(x, y, 3 * s, c, 2 * s).disc(x + 3 * s, y - s, 3 * s, c, 2.4 * s).disc(x + 6 * s, y, 2.6 * s, c, 1.8 * s);
        T.rect(x - 2 * s, y + s, 10 * s, s, cd);
    },
    sun(T, x, y, r = 6) {
        T.disc(x, y, r + 2, "#fff3b0").disc(x, y, r, "#ffd23f").px(x - r / 2, y - r / 2, "#ffffff");
    },
    tree(T, x, yb, h, leaf, leafL, leafD, trunk = "#8a5a2b") {
        T.rect(x - 1, yb - h * 0.45, 3, h * 0.45, trunk).px(x + 1, yb - 3, "#6b4421");
        const cy = yb - h * 0.62, r = h * 0.36;
        T.disc(x + 0.5, cy, r, leafD).disc(x, cy - 1, r - 1, leaf).disc(x - r * 0.35, cy - r * 0.35, r * 0.4, leafL);
    },
    pine(T, x, yb, h, c, cd) {
        T.rect(x, yb - 3, 2, 3, "#7a4a28");
        for (let i = 0; i < h; i++) { const w = Math.round((i % 5) * 0.9 + i * 0.35) + 1; T.rect(x + 1 - w, yb - 3 - h + i, w * 2, 1, i % 5 === 4 ? cd : c); }
    },
    flower(T, x, y, c, mid = "#ffd23f") { T.px(x, y - 1, c).px(x - 1, y, c).px(x + 1, y, c).px(x, y + 1, c).px(x, y, mid).px(x, y + 2, "#4caf50"); },
    tuft(T, x, y, c) { T.px(x, y, c).px(x + 2, y, c).px(x + 1, y - 1, c).px(x - 1, y - 1, c).px(x + 3, y - 1, c); },
    hills(T, y, c, amp, per, ph) { for (let x = 0; x < 96; x++) T.rect(x, y - Math.round((Math.sin(x / per + ph) + 1) * amp), 1, 192, c); },
    fishy(T, x, y, c, dir = 1) { T.rect(x, y, 4, 2, c).px(x + (dir > 0 ? -1 : 4), y - 1, c).px(x + (dir > 0 ? -1 : 4), y + 2, c).px(x + (dir > 0 ? 3 : 0), y, "#20304a"); },
    shell(T, x, y, c, cd) { T.disc(x, y, 3, c, 2.2).rect(x - 1, y + 1, 3, 1, cd).px(x - 1, y - 1, cd).px(x + 1, y - 1, cd); },
    star(T, x, y, c) { T.rect(x - 1, y, 3, 1, c).px(x, y - 1, c).px(x - 2, y + 1, c).px(x + 2, y + 1, c); },
    reed(T, x, yb, h, c = "#6aa84f", head = "#8a5a2b") { T.rect(x, yb - h, 1, h, c); T.rect(x, yb - h - 4, 2, 4, head); },
};

// ════ POD WODĄ ════
const UW = (T) => { T.bands([[0, PW.w0], [34, PW.w1], [80, PW.w2]]); TT.ground(T, 116, PW.sand, PW.sandL, PW.sandD, 1.2, 7); };
const rays = (T) => { for (let k = 0; k < 4; k++) { const x0 = 6 + k * 26; for (let y = 0; y < 60; y++) if ((y + k) % 3) T.rect(x0 + y * 0.35, y, 3, 1, PW.ray); } };
TLA.B.podwoda = [
    // 1. rafa: koralowce i kamienie po bokach, bąbelki
    (T) => {
        UW(T); rays(T);
        T.coral(6, 117, 7, PW.cor, PW.corL).coral(13, 119, 4, PW.cor2, PW.sandL).coral(86, 117, 8, "#c27bff", "#ead2ff").coral(80, 120, 4, PW.cor, PW.corL);
        T.rock(20, 120, 10, 6, PW.rock, PW.rockL, PW.rockD).rock(66, 120, 8, 4, PW.rock, PW.rockL, PW.rockD);
        TT.star(T, 40, 124, "#ff7f6b"); TT.shell(T, 56, 126, "#ffb6c8", "#e0708e");
        TT.fishy(T, 40, 52, "#ffb347"); TT.fishy(T, 50, 56, "#ff8fb1", -1);
        [[10, 76, 2], [7, 64, 1], [12, 54, 1], [86, 70, 2], [89, 58, 1], [84, 48, 1]].forEach(([x, y, r]) => T.bubble(x, y, r, PW.bub));
    },
    // 2. wodorosty: wysokie zielone wstęgi po bokach, ławica rybek u góry
    (T) => {
        UW(T); rays(T);
        [[2, 70, 0], [6, 52, 2], [10, 36, 4], [84, 64, 1], [88, 80, 3], [92, 46, 5]].forEach(([x, h, ph], i) => T.weed(x, 118, h, i % 2 ? PW.weedL : PW.weed, PW.weedD, ph));
        TT.fishy(T, 34, 50, "#ffb347"); TT.fishy(T, 41, 54, "#ffb347"); TT.fishy(T, 36, 58, "#ffb347");
        TT.fishy(T, 64, 52, "#ff8fb1", -1);
        T.rock(30, 120, 9, 4, PW.rock, PW.rockL, PW.rockD).rock(54, 121, 12, 5, PW.rock, PW.rockL, PW.rockD);
    },
    // 3. skarby na dnie: kotwica, muszelki, rozgwiazdy, wodorosty niskie
    (T) => {
        UW(T);
        for (let y = 0; y < 30; y++) for (let x = 0; x < 96; x += 6) if ((x / 6 + y) % 5 === 0) T.px(x + (y % 3), y + 2, PW.ray);
        const ax = 80, ay = 118; // kotwica wbita w piasek
        T.rect(ax, ay - 24, 2, 24, "#6f7f93").rect(ax - 4, ay - 20, 10, 2, "#6f7f93").ring(ax + 1, ay - 26, 2, "#6f7f93");
        T.rect(ax - 6, ay - 3, 2, 3, "#6f7f93").rect(ax + 6, ay - 3, 2, 3, "#6f7f93").rect(ax - 5, ay - 1, 12, 2, "#6f7f93").px(ax, ay - 18, "#9fb0c4");
        TT.shell(T, 14, 124, "#ffb6c8", "#e0708e"); TT.shell(T, 46, 128, "#fff3e0", "#d9b98f"); TT.star(T, 28, 122, "#ff7f6b"); TT.star(T, 64, 126, "#ffc93c");
        T.weed(4, 118, 26, PW.weed, PW.weedD, 1).weed(9, 118, 18, PW.weedL, PW.weed, 3).weed(90, 118, 22, PW.weed, PW.weedD, 2);
        [[14, 70, 2], [10, 60, 1], [88, 66, 1], [84, 56, 2], [46, 54, 2], [52, 48, 1]].forEach(([x, y, r]) => T.bubble(x, y, r, PW.bub));
    },
];

// ════ LAS ════
const SKY = (T, a = "#a6dcfa", b = "#cdeeff") => T.bands([[0, a], [50, b]]);
TLA.B.las = [
    // 1. polanka: drzewa liściaste po bokach, trawa, kwiatki i grzybek
    (T) => {
        SKY(T); TT.cloud(T, 40, 14, 2); TT.hills(T, 104, "#9fd889", 3, 9, 1);
        TT.tree(T, 8, 118, 56, "#4caf50", "#8bd06a", "#2e7d34"); TT.tree(T, 88, 118, 62, "#4caf50", "#8bd06a", "#2e7d34"); TT.tree(T, 76, 116, 34, "#5dbb4f", "#9ee07a", "#3a8f3c");
        TT.ground(T, 116, "#7fd062", "#a8e283", "#5fae4a", 1, 8);
        [[20, 124, "#ff8fb1"], [34, 130, "#ffffff"], [60, 126, "#ffd23f"], [72, 132, "#ff8fb1"]].forEach(([x, y, c]) => TT.flower(T, x, y, c));
        T.disc(48, 124, 3, "#e8483e", 2).px(47, 123, "#ffffff").px(49, 124, "#ffffff").rect(47, 126, 2, 2, "#f6e2bd");
    },
    // 2. iglasty las: choinki w dwóch rzędach, mech, szyszki
    (T) => {
        SKY(T, "#bfe6fb", "#e2f5ff"); TT.hills(T, 100, "#8cc9a0", 4, 7, 0);
        [[4, 112, 30], [16, 110, 22], [82, 112, 34], [92, 114, 24]].forEach(([x, yb, h]) => TT.pine(T, x, yb, h, "#3f9e5a", "#2b7a44"));
        TT.pine(T, 70, 116, 18, "#4fb56a", "#3f9e5a");
        TT.ground(T, 116, "#6cbf5a", "#93d977", "#4f9e44", 1, 6);
        [[26, 124], [58, 128], [80, 126]].forEach(([x, y]) => T.disc(x, y, 1.5, "#a0643a", 2).px(x, y - 1, "#c98a55"));
        TT.tuft(T, 40, 122, "#4f9e44"); TT.tuft(T, 12, 130, "#4f9e44");
    },
    // 3. jesienny las: pomarańczowe korony, spadające liście
    (T) => {
        SKY(T, "#b5e0fa", "#f2f7e2"); TT.cloud(T, 58, 18, 2);
        TT.tree(T, 9, 118, 58, "#f08a30", "#ffc163", "#c9661c"); TT.tree(T, 86, 118, 52, "#e8483e", "#ff9f7a", "#b8322a"); TT.tree(T, 74, 116, 30, "#ffc93c", "#ffe9a0", "#e0a800");
        TT.ground(T, 116, "#a9cf5a", "#cde38a", "#86a83f", 1, 7);
        [[30, 50, "#f08a30"], [52, 58, "#e8483e"], [64, 46, "#ffc93c"], [24, 120, "#f08a30"], [50, 128, "#e8483e"], [66, 122, "#ffc93c"]].forEach(([x, y, c]) => T.rect(x, y, 2, 1, c).px(x + 1, y + 1, c));
    },
];

// ════ PLAŻA ════
const SEA = (T, y, c = "#4fb3e8", cl = "#bfe9ff") => { T.rect(0, y, 96, 30, c); for (let x = 0; x < 96; x += 6) T.rect(x + ((y / 2) % 3), y + 3 + (x % 12 ? 0 : 4), 3, 1, cl); };
TLA.B.plaza = [
    // 1. słońce, morze, piasek, palma
    (T) => {
        SKY(T, "#8fd4fb", "#cdeeff"); TT.sun(T, 76, 16); TT.cloud(T, 20, 22, 2);
        SEA(T, 88); TT.ground(T, 108, "#f2d08a", "#fbe3ad", "#ddb366", 1.5, 8);
        // palma
        for (let i = 0; i < 40; i++) T.rect(8 + Math.round(Math.sin(i / 14) * 3), 110 - i, 3, 1, i % 4 ? "#b07a44" : "#8a5a2b");
        [[-12, 4], [12, 4], [-9, -4], [9, -5], [0, -7]].forEach(([dx, dy]) => { for (let k = 0; k <= 12; k++) T.rect(10 + dx * k / 12, 68 + dy * k / 12 + Math.abs(dx) * (k / 12) * (k / 12) * 0.5, 3, 2, "#3f9e5a"); });
        TT.shell(T, 40, 124, "#ffb6c8", "#e0708e"); TT.star(T, 70, 122, "#ff7f6b");
    },
    // 2. parasole i wiaderko na piasku, mewy
    (T) => {
        SKY(T, "#9fdcff", "#d6f1ff"); TT.cloud(T, 54, 16, 2);
        [[30, 40], [38, 36], [62, 46]].forEach(([x, y]) => T.px(x - 1, y, "#ffffff").px(x - 2, y - 1, "#ffffff").px(x + 1, y, "#ffffff").px(x + 2, y - 1, "#ffffff").px(x, y + 1, "#ffffff"));
        SEA(T, 84, "#3fa6e0"); TT.ground(T, 106, "#f2d08a", "#fbe3ad", "#ddb366", 1.2, 9);
        const um = (x, yb, c) => { T.rect(x, yb - 22, 1, 22, "#6a4a2b"); for (let i = 0; i < 6; i++) T.rect(x - 10 + i, yb - 22 - 5 + i, 22 - 2 * i, 1, i % 2 ? "#ffffff" : c); T.disc(x, yb - 26, 10, c, 4); for (let k = -10; k <= 10; k += 5) T.rect(x + k - 1, yb - 26, 3, 3, "#ffffff"); };
        um(10, 116, "#e8483e"); um(86, 114, "#2f8fe0");
        T.rect(56, 120, 7, 6, "#ffd23f").rect(55, 119, 9, 1, "#e0a800"); TT.star(T, 30, 126, "#ff7f6b");
    },
    // 3. wydmy z trawą i zamkiem z piasku, zachód słońca
    (T) => {
        T.bands([[0, "#ffd6a0"], [30, "#ffe8c2"], [60, "#fff3dc"]]); TT.sun(T, 48, 74, 9);
        SEA(T, 80, "#5fb4e6", "#ffe2a0"); TT.hills(T, 110, "#f2d08a", 5, 10, 2); TT.ground(T, 116, "#f2d08a", "#fbe3ad", "#ddb366", 1, 8);
        [[6, 104], [12, 106], [84, 102], [90, 104]].forEach(([x, y]) => { T.rect(x, y - 6, 1, 6, "#6aa84f").rect(x - 2, y - 4, 1, 4, "#6aa84f").rect(x + 2, y - 5, 1, 5, "#8bc34a"); });
        T.rect(60, 120, 12, 6, "#e3b766").rect(60, 116, 3, 4, "#e3b766").rect(69, 116, 3, 4, "#e3b766").rect(64, 114, 4, 6, "#e3b766").rect(65, 110, 1, 4, "#6a4a2b").rect(66, 110, 2, 2, "#e8483e");
    },
];

// ════ NA WODZIE ════
const POND = (T, y, c = "#5fb4e6", cl = "#a6dcfa") => { T.rect(0, y, 96, 192, c); for (let r = 0; r < 14; r++) for (let x = (r * 7) % 12; x < 96; x += 12) T.rect(x, y + 4 + r * 6, 4, 1, cl); };
TLA.B.nawodzie = [
    // 1. staw z liliami i trzciną
    (T) => {
        SKY(T, "#a6dcfa", "#d6f1ff"); TT.cloud(T, 30, 16, 2); TT.hills(T, 64, "#7fd062", 3, 8, 0);
        POND(T, 66);
        [[4, 70, 26], [7, 72, 32], [10, 70, 22], [88, 70, 28], [91, 72, 34]].forEach(([x, yb, h]) => TT.reed(T, x, yb, h));
        const lily = (x, y, f) => { T.disc(x, y, 6, "#4caf50", 2.5).disc(x - 1, y - 0.5, 4, "#6cc35a", 1.6).rect(x + 2, y - 2, 4, 1, "#5fb4e6"); if (f) T.disc(x - 1, y - 2, 2, "#ffb3c6", 1.6).px(x - 1, y - 2, "#ffd23f"); };
        lily(14, 124, true); lily(80, 128, false); lily(48, 132, true); lily(84, 70, false); lily(40, 56 + 14, false);
    },
    // 2. jezioro z pomostem i górami
    (T) => {
        SKY(T, "#9fd4fb", "#e2f5ff"); TT.sun(T, 20, 18, 5);
        for (let x = 0; x < 96; x++) { const h = Math.max(0, 24 - Math.abs(((x * 1.3) % 48) - 24)); T.rect(x, 60 - h, 1, h, "#8fa9c8"); if (h > 18) T.rect(x, 60 - h, 1, 3, "#ffffff"); }
        TT.hills(T, 66, "#6cbf5a", 2, 6, 1); POND(T, 68, "#4fa6e0", "#9fd4fb");
        for (let i = 0; i < 5; i++) T.rect(70, 116 + i * 2, 26, 1, i % 2 ? "#8a5a2b" : "#b07a44"); T.rect(72, 124, 2, 10, "#6b4421").rect(90, 124, 2, 10, "#6b4421");
        T.rect(10, 124, 2, 1, "#ffffff").rect(30, 130, 3, 1, "#ffffff");
    },
    // 3. rzeka z kamieniami i wierzbą
    (T) => {
        SKY(T, "#b5e0fa", "#e2f5ff"); TT.cloud(T, 58, 18, 2);
        T.rect(0, 60, 96, 132, "#7fd062");
        for (let y = 60; y < 192; y++) { const cx = 48 + Math.sin(y / 18) * 10, w = 18 + (y - 60) * 0.22; T.rect(cx - w, y, w * 2, 1, "#5fb4e6"); if (y % 6 === 0) T.rect(cx - 4 + (y % 12), y, 5, 1, "#a6dcfa"); }
        TT.tree(T, 8, 100, 52, "#6cbf5a", "#a8e283", "#4f9e44"); TT.tree(T, 88, 104, 44, "#4caf50", "#8bd06a", "#2e7d34");
        [[28, 124, 6], [66, 120, 5], [40, 134, 4]].forEach(([x, y, w]) => T.rock(x, y, w, 3, PW.rock, PW.rockL, PW.rockD));
        [[18, 116, "#ffd23f"], [80, 118, "#ffffff"]].forEach(([x, y, c]) => TT.flower(T, x, y, c));
    },
];

// ════ POWIETRZE ════
TLA.B.powietrze = [
    // 1. chmurki i zielone pagórki
    (T) => {
        T.bands([[0, "#7fc8f5"], [40, "#a6dcfa"], [80, "#cdeeff"]]);
        TT.cloud(T, 8, 50, 2); TT.cloud(T, 66, 60, 3); TT.cloud(T, 34, 24, 2); TT.cloud(T, 76, 16, 1);
        TT.hills(T, 120, "#8fd36a", 5, 11, 0); TT.hills(T, 124, "#6cbf5a", 3, 7, 2); TT.ground(T, 128, "#6cbf5a", "#93d977", "#4f9e44", 0, 6);
        [[20, 132, "#ffffff"], [70, 134, "#ff8fb1"]].forEach(([x, y, c]) => TT.flower(T, x, y, c));
    },
    // 2. tęcza nad łąką
    (T) => {
        T.bands([[0, "#8fd4fb"], [60, "#d6f1ff"]]);
        ["#e8483e", "#ff9f43", "#ffd23f", "#4caf50", "#2f8fe0", "#7e57c2"].forEach((c, i) => T.ring(48, 96, 58 - i * 2.2, c).ring(48, 96, 57 - i * 2.2, c));
        TT.cloud(T, 0, 90, 3); TT.cloud(T, 76, 92, 3);
        TT.ground(T, 116, "#7fd062", "#a8e283", "#5fae4a", 1, 8);
        [[30, 124, "#ffd23f"], [62, 128, "#ff8fb1"]].forEach(([x, y, c]) => TT.flower(T, x, y, c));
    },
    // 3. wysoko w górze: same chmury, słońce, ptaszki
    (T) => {
        T.bands([[0, "#5fb4e6"], [50, "#7fc8f5"], [100, "#a6dcfa"], [150, "#cdeeff"]]); TT.sun(T, 80, 18, 7);
        TT.cloud(T, 4, 64, 3); TT.cloud(T, 70, 52, 2); TT.cloud(T, 30, 118, 4); TT.cloud(T, -6, 128, 3); TT.cloud(T, 74, 124, 3);
        [[24, 34], [32, 30], [58, 74]].forEach(([x, y]) => T.px(x - 1, y, "#20304a").px(x - 2, y - 1, "#20304a").px(x + 1, y, "#20304a").px(x + 2, y - 1, "#20304a").px(x, y + 1, "#20304a"));
    },
];

// ════ BOISKO ════
TLA.B.boisko = [
    // 1. boisko do piłki: pasy trawy, biała linia, bramka z siatką
    (T) => {
        SKY(T, "#9fdcff", "#d6f1ff"); TT.cloud(T, 20, 16, 2);
        for (let x = 0; x < 96; x++) T.px(x, 64, "#ffffff");
        for (let y = 66; y < 192; y++) T.rect(0, y, 96, 1, Math.floor((y - 66) / 12) % 2 ? "#6cbf5a" : "#7fd062");
        T.rect(0, 64, 96, 2, "#5fa84a");
        const gx = 30, gy = 40; T.rect(gx, gy, 36, 2, "#ffffff").rect(gx, gy, 2, 26, "#ffffff").rect(gx + 34, gy, 2, 26, "#ffffff");
        for (let y = gy + 3; y < gy + 26; y += 3) T.rect(gx + 2, y, 32, 1, "#dbe7ef"); for (let x = gx + 4; x < gx + 34; x += 3) T.rect(x, gy + 2, 1, 24, "#dbe7ef");
        for (let x = 4; x < 92; x++) T.px(x, 124, "#ffffff"); T.ring(48, 124, 9, "#ffffff");
    },
    // 2. boisko do kosza: pomarańczowa nawierzchnia, kosz na słupie
    (T) => {
        SKY(T, "#a6dcfa", "#e2f5ff"); TT.cloud(T, 60, 14, 2);
        T.rect(0, 66, 96, 126, "#e98a4a"); for (let y = 70; y < 192; y += 8) T.rect(0, y, 96, 1, "#d97a3a");
        T.rect(0, 64, 96, 2, "#5fae4a");
        T.rect(84, 24, 3, 44, "#6f7f93").rect(74, 22, 20, 14, "#ffffff").rect(79, 27, 9, 6, "#e8483e").rect(80, 28, 7, 4, "#ffffff").rect(76, 36, 12, 2, "#e8483e");
        for (let i = 0; i < 6; i++) T.px(77 + i * 2, 38 + (i % 2), "#ffffff").px(78 + i * 2, 41, "#ffffff");
        T.ring(48, 128, 12, "#ffffff"); for (let x = 0; x < 96; x++) T.px(x, 112, "#ffffff");
    },
    // 3. plac zabaw: zjeżdżalnia, huśtawka, piaskownica
    (T) => {
        SKY(T, "#9fdcff", "#d6f1ff"); TT.sun(T, 16, 16, 5); TT.cloud(T, 54, 20, 2);
        TT.tree(T, 88, 112, 48, "#4caf50", "#8bd06a", "#2e7d34");
        TT.ground(T, 112, "#7fd062", "#a8e283", "#5fae4a", 1, 8);
        // zjeżdżalnia (lewa)
        T.rect(4, 78, 2, 34, "#2f8fe0").rect(12, 78, 2, 34, "#2f8fe0"); for (let y = 82; y < 112; y += 5) T.rect(4, y, 10, 1, "#2f8fe0");
        for (let i = 0; i < 26; i++) T.rect(14 + i * 0.8, 78 + i * 1.3, 4, 2, "#ffd23f");
        // huśtawka (u góry po prawej)
        T.rect(60, 72, 22, 2, "#e8483e").rect(60, 72, 2, 40, "#e8483e").rect(80, 72, 2, 40, "#e8483e").rect(66, 74, 1, 18, "#6a4a2b").rect(74, 74, 1, 18, "#6a4a2b").rect(65, 92, 11, 2, "#a0643a");
        T.rect(30, 124, 34, 8, "#f2d08a").rect(30, 122, 34, 2, "#b07a44").rect(30, 132, 34, 2, "#b07a44");
    },
];

// ════ ZIMA ════
const ZW = { snow: "#f4f9ff", snowL: "#ffffff", snowD: "#cfe3f3", ice: "#bfe6fb", iceD: "#8fcbef", pine: "#2f8a5a", pineD: "#226b45" };
const snowPine = (T, x, yb, h) => {
    TT.pine(T, x, yb, h, ZW.pine, ZW.pineD);
    for (let i = 0; i < h; i++) if (i % 5 === 0) { const w = Math.round(i * 0.35) + 1; T.rect(x + 1 - w, yb - 3 - h + i, w * 2, 1, ZW.snowL); }
};
const flakes = (T, list) => list.forEach(([x, y]) => T.px(x, y, "#ffffff").px(x - 1, y, "#e6f3fd").px(x + 1, y, "#e6f3fd").px(x, y - 1, "#e6f3fd").px(x, y + 1, "#e6f3fd"));
const SNOWG = (T, y = 116) => TT.ground(T, y, ZW.snow, ZW.snowL, ZW.snowD, 1.2, 8);
TLA.B.zima = [
    // 1. zaśnieżone choinki, padający śnieg, bałwanek
    (T) => {
        T.bands([[0, "#a9d8f5"], [50, "#d4ecfb"]]); TT.hills(T, 104, "#e4f1fb", 3, 9, 0.5);
        snowPine(T, 6, 116, 40); snowPine(T, 18, 114, 26); snowPine(T, 88, 118, 46); snowPine(T, 76, 115, 24);
        SNOWG(T);
        // bałwanek na dole
        T.disc(30, 130, 5, ZW.snowL).disc(30, 122, 3.5, ZW.snowL).px(29, 121, "#20304a").px(31, 121, "#20304a").px(30, 122, "#ff9f43").rect(27, 125, 7, 1, "#e8483e").rect(28, 116, 5, 3, "#3b4f8a").rect(27, 118, 7, 1, "#3b4f8a");
        T.px(26, 134, ZW.snowD).px(34, 134, ZW.snowD);
        flakes(T, [[12, 14], [30, 30], [52, 10], [70, 24], [88, 12], [6, 60], [90, 66], [44, 40]]);
    },
    // 2. górka do zjeżdżania, lodowisko, słońce
    (T) => {
        T.bands([[0, "#8fcff4"], [50, "#c4e6fb"]]); TT.sun(T, 80, 18, 6);
        for (let x = 0; x < 60; x++) T.rect(x, 116 - Math.round(Math.max(0, 30 - x * 0.6) * Math.sin(Math.min(1, x / 18) * 1.57)), 1, 80, ZW.snow);
        snowPine(T, 90, 118, 36);
        SNOWG(T);
        T.disc(56, 140, 30, ZW.iceD, 9).disc(56, 139, 28, ZW.ice, 7.5);
        for (let i = 0; i < 4; i++) T.rect(38 + i * 9, 136 + (i % 2) * 3, 4, 1, "#ffffff");
        // sanki na górce
        T.rect(12, 98, 9, 2, "#c98a4a").rect(12, 101, 11, 1, "#e8483e").px(13, 100, "#e8483e").px(19, 100, "#e8483e").px(23, 100, "#e8483e");
        TT.cloud(T, 22, 30, 2);
    },
    // 3. igloo pod zorzą, wieczór
    (T) => {
        T.bands([[0, "#1c2a5a"], [40, "#24407a"], [80, "#3a64a0"]]);
        for (let x = 0; x < 96; x++) { const y = 22 + Math.round(Math.sin(x / 9) * 5); T.rect(x, y, 1, 3, "#3fd0a0"); T.rect(x, y + 3, 1, 2, "#2a9a8a"); if (x % 3 === 0) T.px(x, y - 1, "#a8f5d8"); }
        for (let x = 0; x < 96; x++) { const y = 36 + Math.round(Math.sin(x / 7 + 2) * 3); if (x % 2) T.px(x, y, "#c08af0"); }
        [[8, 8], [30, 6], [50, 12], [72, 4], [90, 10], [14, 54], [84, 60], [4, 76], [92, 84]].forEach(([x, y]) => T.px(x, y, "#ffffff"));
        T.disc(80, 50, 5, "#fff6c8").disc(82, 48, 4.2, "#24407a");
        SNOWG(T);
        // igloo
        T.disc(74, 120, 14, ZW.snowL, 12); T.rect(60, 120, 29, 10, ZW.snow);
        for (const y of [111, 116, 121, 126]) T.rect(62, y, 25, 1, ZW.snowD);
        for (const [x, y] of [[68, 112], [78, 117], [66, 122], [82, 127]]) T.rect(x, y - 4, 1, 4, ZW.snowD);
        T.disc(70, 126, 4, "#20304a", 5).rect(66, 126, 9, 4, "#20304a");
        snowPine(T, 8, 118, 30); snowPine(T, 18, 116, 20);
    },
];

// ════ WIEŚ ════
const fence = (T, y, x0 = 0, x1 = 96, c = "#fff4dc", cd = "#c9a878") => {
    for (let x = x0; x < x1; x += 8) T.rect(x + 2, y - 8, 2, 10, c).px(x + 3, y - 8, cd);
    T.rect(x0, y - 6, x1 - x0, 1, c).rect(x0, y - 2, x1 - x0, 1, c).rect(x0, y - 5, x1 - x0, 1, cd).rect(x0, y - 1, x1 - x0, 1, cd);
};
const sunflower = (T, x, yb, h) => {
    T.rect(x, yb - h, 1, h, "#4f9e44").px(x + 1, yb - h * 0.5, "#4f9e44").px(x + 2, yb - h * 0.5 - 1, "#7fd062");
    T.disc(x + 0.5, yb - h - 2, 3, "#ffc93c").disc(x + 0.5, yb - h - 2, 1.4, "#8a5a2b");
};
TLA.B.wies = [
    // 1. czerwona stodoła, płotek, kwiatki
    (T) => {
        SKY(T); TT.sun(T, 82, 16, 6); TT.cloud(T, 16, 22, 2);
        TT.hills(T, 106, "#9fd889", 3, 10, 2);
        const bx = 4, by = 116; // stodoła po lewej
        T.rect(bx, by - 22, 22, 22, "#d8473d").rect(bx, by - 22, 22, 1, "#f2877a");
        for (let i = 0; i < 12; i++) T.rect(bx - 2 + i, by - 22 - i, 26 - 2 * i, 1, "#a7332d");
        T.rect(bx + 7, by - 12, 8, 12, "#fff4dc").rect(bx + 8, by - 11, 6, 11, "#a7332d");
        T.line ? 0 : 0; for (let i = 0; i < 6; i++) T.px(bx + 8 + i, by - 11 + i * 2, "#fff4dc").px(bx + 13 - i, by - 11 + i * 2, "#fff4dc");
        T.rect(bx + 9, by - 30, 4, 4, "#fff4dc").rect(bx + 10, by - 29, 2, 2, "#8a5a2b");
        TT.ground(T, 116, "#7fd062", "#a8e283", "#5fae4a", 1, 8);
        fence(T, 120, 30, 96);
        [[20, 130, "#ff8fb1"], [44, 136, "#ffd23f"], [70, 132, "#ffffff"], [86, 138, "#ff8fb1"]].forEach(([x, y, c]) => TT.flower(T, x, y, c));
    },
    // 2. pole słoneczników i wiatrak
    (T) => {
        SKY(T, "#9fdcff", "#e5f6ff"); TT.cloud(T, 50, 16, 2);
        TT.hills(T, 104, "#a8d878", 4, 8, 0);
        const wx = 80; // wiatrak
        for (let i = 0; i < 26; i++) T.rect(wx - 3 - Math.floor(i / 6), 116 - i, 6 + 2 * Math.floor(i / 6), 1, i % 6 ? "#fff4dc" : "#e6d2b0");
        T.rect(wx - 2, 110, 4, 6, "#8a5a2b");
        T.rect(wx - 4, 84, 8, 6, "#a7332d");
        for (let i = -12; i <= 12; i++) { T.px(wx + i, 87 + i, "#8a5a2b"); T.px(wx + i, 87 - i, "#8a5a2b"); }
        T.disc(wx, 87, 1.5, "#5a3418");
        TT.ground(T, 116, "#7fd062", "#a8e283", "#5fae4a", 1, 7);
        for (const [x, h] of [[4, 18], [12, 14], [20, 20], [28, 12], [62, 14], [70, 18], [90, 16]]) sunflower(T, x, 122, h);
        for (const [x, h] of [[8, 10], [36, 10], [56, 9], [84, 11]]) sunflower(T, x, 136, h);
    },
    // 3. stóg siana o zachodzie
    (T) => {
        T.bands([[0, "#ff9e7a"], [30, "#ffb98a"], [60, "#ffd8a0"], [90, "#ffe9c0"]]);
        T.disc(48, 104, 12, "#fff0a0").disc(48, 104, 9, "#ffd23f");
        TT.hills(T, 108, "#c9b060", 3, 9, 1);
        TT.ground(T, 116, "#d9b85a", "#ecd283", "#b8963a", 1, 9);
        const hay = (x, yb, w, h) => { T.disc(x, yb, w, "#e8c45a", h); for (let i = 0; i < 6; i++) T.rect(x - w + 2 + i * (w / 3), yb - h * 0.6 + (i % 2), 1, h * 0.8, "#c9a03a"); T.rect(x - w, yb, 2 * w, 2, "#b8963a"); };
        hay(14, 120, 11, 14); hay(84, 122, 9, 11);
        fence(T, 126, 30, 66, "#a8783c", "#7a5428");
        [[8, 20], [22, 14], [70, 18], [86, 26]].forEach(([x, y]) => T.px(x, y, "#5a3418").px(x - 1, y - 1, "#5a3418").px(x + 1, y - 1, "#5a3418"));
    },
];

// ════ v1.40: nowe karty dla nowych zestawów (Kosmos, Safari, Słodycze) ════
const starsBg = (T, n, cols = ["#ffffff", "#cfe6ff", "#ffe9a8"], y1 = 192) => { for (let i = 0; i < n; i++) { const x = T.R() * 96, y = T.R() * y1, c = cols[Math.floor(T.R() * cols.length)]; if (T.R() < 0.18) TT.star(T, x, y, c); else T.px(x, y, c); } };
const moonGround = (T, y, c = "#9aa3c7", cl = "#c3cbe8", cd = "#6f789f") => {
    TT.ground(T, y, c, cl, cd, 1.6, 9);
    [[14, y + 14, 6], [60, y + 22, 8], [34, y + 40, 5], [80, y + 12, 4]].forEach(([x, yy, r]) => T.disc(x, yy, r, cd, r * 0.45).disc(x, yy - 1, r - 1, c, (r - 1) * 0.4));
};
TLA.B.kosmos = [
    // 1. granatowe niebo, planeta z pierścieniem u góry, księżycowy grunt
    (T) => {
        T.bands([[0, "#1b1f4a"], [60, "#262a64"], [120, "#33377d"]]); starsBg(T, 70, undefined, 125);
        T.disc(72, 26, 10, "#ff9a5a", 10).disc(69, 23, 5, "#ffb87a", 5).disc(76, 31, 4, "#e0763a", 3);
        for (let x = 52; x < 94; x++) { const d = (x - 73) / 21; if (d * d <= 1) T.px(x, 27 + Math.round(Math.sqrt(1 - d * d) * 4) - 4 + 4 * 0, x < 62 || x > 83 ? "#ffe9a8" : "#e8c27a"); }
        moonGround(T, 134);
    },
    // 2. fioletowa mgławica, duży księżyc, gwiazdy
    (T) => {
        T.bands([[0, "#2a1b5a"], [50, "#3d2a7e"], [110, "#5a3a9a"], [150, "#7a4aa8"]]); starsBg(T, 80, undefined, 150);
        T.disc(22, 30, 12, "#f4f1d8", 12).disc(18, 26, 3, "#d9d6b4", 3).disc(28, 34, 4, "#d9d6b4", 3).disc(24, 20, 2, "#d9d6b4", 2);
        for (let i = 0; i < 90; i++) T.px(40 + T.R() * 56, 60 + T.R() * 50, T.R() < 0.5 ? "#7a58c0" : "#8e6bd2");
        moonGround(T, 140, "#8a82b8", "#b4acdc", "#605a8c");
    },
    // 3. czarna przestrzeń, czerwona planeta na dole, kometa
    (T) => {
        T.bands([[0, "#0e1233"], [70, "#161a46"], [130, "#202560"]]); starsBg(T, 70, undefined, 140);
        for (let i = 0; i < 22; i++) T.px(70 - i * 1.5, 18 + i * 1.1, i < 3 ? "#ffffff" : i < 10 ? "#cfe6ff" : "#7fa6d8");
        T.disc(70, 18, 3, "#ffffff", 3);
        T.disc(30, 196, 52, "#c8453c", 52).disc(30, 190, 48, "#e0604f", 48); T.disc(12, 150, 5, "#b03a32", 3).disc(40, 146, 4, "#b03a32", 3).disc(58, 156, 3, "#b03a32", 2);
        T.disc(85, 150, 3, "#f4f1d8", 3);
    },
];
// Safari: sawanna z akacjami
const acacia = (T, x, yb, h, c = "#4f8a3a", cd = "#3a6a2a") => { T.rect(x, yb - h, 2, h, "#6b4421"); T.disc(x + 1, yb - h, h * 0.7, c, h * 0.22).disc(x + 1, yb - h - 1, h * 0.55, "#6aa84f", h * 0.14).rect(x - h * 0.5, yb - h + 1, h * 1.4, 1, cd); };
TLA.B.safari = [
    // 1. słoneczne niebo, słońce, akacje i sucha trawa
    (T) => {
        T.bands([[0, "#8fd4fb"], [50, "#bfe6fb"], [100, "#ffe9b0"]]); TT.sun(T, 78, 22, 8); TT.cloud(T, 6, 40, 2);
        TT.hills(T, 128, "#e8c070", 3, 14, 1); TT.ground(T, 132, "#e8c070", "#f5d98f", "#c9a050", 1, 9);
        acacia(T, 10, 134, 22); acacia(T, 80, 136, 16);
        for (let x = 4; x < 96; x += 7) TT.tuft(T, x, 150 + (x % 5) * 6, "#b88a3a");
    },
    // 2. zachód słońca nad sawanną
    (T) => {
        T.bands([[0, "#ff9f6b"], [40, "#ffbd7a"], [80, "#ffd98a"], [118, "#fff0b0"]]); T.disc(48, 124, 16, "#ff7a45", 16).disc(48, 124, 12, "#ffb347", 12);
        TT.ground(T, 126, "#c98a4a", "#e0a45f", "#a56a30", 0.8, 10);
        acacia(T, 14, 130, 24, "#3a5a2a", "#2a4a1e"); acacia(T, 72, 132, 18, "#3a5a2a", "#2a4a1e");
        [[30, 24], [60, 36], [40, 52]].forEach(([x, y]) => TT.cloud(T, x - 12, y, 1.6, "#ffd2b0", "#ffb089"));
    },
    // 3. niebieskie niebo, baobab i zielona trawa
    (T) => {
        T.bands([[0, "#6fc3f2"], [60, "#a6dcfa"], [110, "#d6f1ff"]]); TT.cloud(T, 56, 30, 3); TT.cloud(T, 4, 58, 2);
        TT.ground(T, 124, "#8fc85a", "#b4e27a", "#6aa83a", 1.2, 8);
        T.rect(70, 100, 8, 28, "#8a5a2b").rect(66, 106, 16, 4, "#8a5a2b").disc(74, 98, 14, "#4f8a3a", 5).disc(72, 96, 9, "#6aa84f", 3);
        for (let x = 3; x < 96; x += 9) TT.tuft(T, x, 150 + (x % 4) * 7, "#6aa83a");
        [[16, 140], [40, 160]].forEach(([x, y]) => TT.flower(T, x, y, "#ffd23f"));
    },
];
// Słodycze: cukrowa kraina
const lolli = (T, x, yb, h, c1, c2) => { T.rect(x, yb - h, 2, h, "#fff4dc"); T.disc(x + 1, yb - h - 5, 6, c1, 6).ring(x + 1, yb - h - 5, 3.5, c2).px(x + 1, yb - h - 5, c2); };
TLA.B.slodycze = [
    // 1. różowe niebo, waniliowe pagórki z posypką, lizaki
    (T) => {
        T.bands([[0, "#ffd0e4"], [50, "#ffe0ee"], [100, "#fff0f7"]]); TT.cloud(T, 8, 40, 3, "#ffffff", "#ffd0e4"); TT.cloud(T, 64, 24, 2, "#ffffff", "#ffd0e4");
        TT.hills(T, 128, "#ffc0d8", 5, 12, 0); TT.ground(T, 130, "#fff0d0", "#ffffff", "#f2d7a0", 1, 7);
        lolli(T, 12, 140, 22, "#ff6fa8", "#ffffff"); lolli(T, 80, 142, 16, "#5fcf9a", "#ffffff");
        for (let i = 0; i < 40; i++) T.px(T.R() * 96, 150 + T.R() * 40, ["#ff6fa8", "#5fcf9a", "#ffd23f", "#6fb4ff"][i % 4]);
    },
    // 2. lodowe pagórki: różowy, miętowy, waniliowy
    (T) => {
        T.bands([[0, "#cdeeff"], [70, "#e6f6ff"]]); TT.sun(T, 80, 20, 6);
        TT.hills(T, 110, "#ffc0d8", 6, 10, 0); TT.hills(T, 130, "#b8f0d8", 6, 9, 2); TT.hills(T, 150, "#fff0c8", 5, 8, 4); TT.ground(T, 156, "#ffe2a0", "#fff4cf", "#e8c070", 0.8, 6);
        for (let i = 0; i < 50; i++) T.px(T.R() * 96, 112 + T.R() * 70, ["#ff6fa8", "#5fcf9a", "#ffd23f", "#8a5bd8", "#ffffff"][i % 5]);
    },
    // 3. czekoladowa kraina: tabliczki, cukierki, lukier u góry
    (T) => {
        T.bands([[0, "#ffe2c0"], [60, "#ffeed8"]]);
        for (let x = 0; x < 96; x++) T.rect(x, 0, 1, 10 + Math.round(Math.sin(x / 3.2) * 3), "#fff8ea");
        TT.ground(T, 132, "#8a5a3a", "#a87650", "#6a4226", 1, 7);
        for (let k = 0; k < 8; k++) T.rect(4 + k * 12, 140 + (k % 2) * 18, 10, 8, "#7a4a2c").rect(6 + k * 12, 142 + (k % 2) * 18, 6, 4, "#8e5c38");
        [[18, 150, "#ff6fa8"], [50, 160, "#5fcf9a"], [78, 148, "#ffd23f"], [34, 174, "#6fb4ff"]].forEach(([x, y, c]) => T.disc(x, y, 4, c, 4).px(x - 1, y - 1, "#ffffff"));
    },
];
