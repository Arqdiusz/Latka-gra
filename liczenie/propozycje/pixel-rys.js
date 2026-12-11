// Ręcznie rysowane pixel arty przedmiotów (siatka 21×21, PX z pixel.js). Każdy rysunek: { n, v (wersja), draw() → siatka }.
"use strict";
const RYS = [];
const C = {
    K: "#000000", W: "#ffffff",
    red: "#e8483e", redD: "#b8322a", redL: "#ff7a6a",
    grn: "#4caf50", grnD: "#2e7d34", grnL: "#a5d86b", skin: "#8bcf5a",
    yel: "#ffc93c", yelL: "#ffe9a0", org: "#ff9f43", orgD: "#e07a1a",
};

// ── KRAB v1: przodem, szczypce z wcięciem u góry, oczy na słupkach, 3 nóżki z boku ──
RYS.push({ id: "krab", n: "Krab", v: 1, draw() {
    const P = PX.canvas();
    P.ell(10, 13, 7, 4, C.red);                       // pancerz
    P.line(4, 14, 1, 15, C.redD).line(4, 15, 1, 17, C.redD).line(5, 16, 3, 18, C.redD); // nóżki
    P.line(5, 11, 4, 9, C.red).set(5, 10, C.red);     // ramię
    P.ell(3.5, 6, 2.6, 2.6, C.red);                   // szczypce
    P.pts([[3, 4], [4, 4], [3, 5]]);                  // wcięcie szczypiec (puste)
    P.set(8, 9, C.redD, 1).set(8, 8, C.redD, 1);      // słupek oka
    P.pts([[7, 6], [8, 6], [7, 7]], C.W, 1).set(8, 7, C.K, 1); // oko: 3 białe + źrenica
    P.mirror();
    P.pts([[8, 14], [9, 15], [10, 15], [11, 15], [12, 14]], C.redD, 1); // uśmiech
    return PX.finish(P, { shine: [[6, 11]] });
} });

// ── ŻÓŁW v1: z boku, kopuła skorupy z płytkami, jaśniejszy brzeg, łebek z okiem, 2 nóżki ──
RYS.push({ id: "zolw", n: "Żółw", v: 1, draw() {
    const P = PX.canvas();
    P.rect(4, 13, 3, 3, C.skin).rect(12, 13, 3, 3, C.skin);   // nóżki
    P.set(0, 12, C.skin);                                     // ogonek
    P.ell(18, 9, 2.5, 2.2, C.skin).rect(15, 10, 3, 2, C.skin); // łebek i szyja
    P.ell(9, 12, 8, 7.5, C.grn, (x, y) => y <= 11);          // kopuła
    P.rect(1, 12, 16, 2, C.grnL);                             // brzeg skorupy
    P.pts([[7, 6], [8, 6], [9, 6], [10, 6], [11, 6], [6, 7], [12, 7], [6, 8], [12, 8], [6, 9], [12, 9], [7, 10], [8, 10], [9, 10], [10, 10], [11, 10]], C.grnD, 1); // środkowa płytka
    P.pts([[3, 8], [4, 9], [15, 9], [14, 8]], C.grnD, 1);     // boczne płytki
    P.set(19, 8, C.K, 1).set(19, 10, C.grnD, 1);              // oko, buzia
    return PX.finish(P, { shine: [[5, 6]] });
} });

// ── KONIK MORSKI v1: z profilu w prawo, ryjek-rurka, korona, brzuszek z paskami, płetwa na plecach, ogon zawinięty ──
RYS.push({ id: "konik", n: "Konik morski", v: 1, draw() {
    const P = PX.canvas();
    P.ell(9.5, 4.5, 2.8, 2.5, C.yel);                 // łebek
    P.rect(12, 4, 5, 2, C.yel).set(17, 3, C.yel).set(17, 4, C.yel).set(17, 5, C.yel); // ryjek z lejkiem
    P.pts([[8, 1], [10, 1], [9, 0]], C.org);          // korona
    P.rect(8, 6, 4, 3, C.yel);                        // szyja
    P.ell(10.5, 11, 3.6, 4.2, C.yel);                 // brzuch
    P.pts([[12, 9], [13, 10], [13, 12], [12, 13]], C.yelL, 1); // paski brzucha
    P.pts([[6, 10], [5, 11], [6, 11], [6, 12], [5, 12]], C.org); // płetwa
    P.rect(9, 15, 2, 2, C.yel);                       // ogon w dół
    P.pts([[10, 17], [11, 18], [12, 18], [13, 17], [13, 16], [12, 15]], C.yel); // zawinięcie
    P.set(10, 3, C.W, 1).set(10, 4, C.K, 1);          // oko
    return PX.finish(P, { shine: [[9, 9]] });
} });

// ── v2: mapy znaków (wielka litera = z cieniowaniem, mała = płaski piksel) ──
RYS.push({ id: "krab", n: "Krab", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        "...........",
        ".RR.RR.....",
        ".RR.RR.ww..",
        ".RRRRR.wk..",
        "..RRR...d..",
        "...RR...d..",
        "....RRRRRRR",
        "...RRRRRRRR",
        "..RRRRRRRRR",
        ".DRRRRRRRRR",
        "D.RRRRRdRRR",
        ".DRRRRRRddd",
        "D..RRRRRRRR",
        ".D..RRRRRRR",
        "...........",
    ], { R: C.red, D: C.redD, W: C.W, K: C.K }), { shine: [[5, 8], [6, 8, C.redL]] });
} });
RYS.push({ id: "zolw", n: "Żółw", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        ".....................",
        ".....................",
        ".....................",
        "......GGGGGG.........",
        "....GGGdddGGG........",
        "...GGGdGGGdGGG...SSS.",
        "..GGGdGGGGGdGGG.SSSSS",
        "..GGdGGGGGGGdGG.SSwkS",
        ".GGGdGGGGGGGdGGGSSSSS",
        ".GGGGdGGGGGdGGGSSSSS.",
        ".GGGGGdddddGGGGSSS...",
        "LLLLLLLLLLLLLLLLL....",
        ".LLLLLLLLLLLLLLL.....",
        "..SSS.......SSS......",
        "..SSS.......SSS......",
        ".....................",
    ], { G: C.grn, D: C.grnD, L: C.grnL, S: C.skin, W: C.W, K: C.K }), { shine: [[5, 4]] });
} });
RYS.push({ id: "konik", n: "Konik morski", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        ".....................",
        "......o.o............",
        ".....YYYYY...........",
        "....YYYYYYYYYYYY.....",
        "....YYYwkYYYYYYYY....",
        ".....YYYYY...........",
        "......YYYY...........",
        ".....YYYYYB..........",
        "...OOYYYYYYB.........",
        "..OOOYYYYYYB.........",
        "...OOYYYYYYB.........",
        ".....YYYYYB..........",
        "......YYYY...........",
        ".......YY............",
        "........YY..YYY......",
        "........YY.YY.YY.....",
        "........YY.YY.YY.....",
        ".........YYYYYY......",
        "..........YYYY.......",
        ".....................",
    ], { Y: C.yel, B: C.yelL, O: C.org, W: C.W, K: C.K }), { shine: [[6, 3]] });
} });

// ── v3 ──
RYS.push({ id: "krab", n: "Krab", v: 3, draw() {
    return PX.finish(PX.canvas().map([
        ".RR.RR.....",
        "RRR.RRR.ww.",
        "RRRRRRR.wk.",
        ".RRRRR...d.",
        "..RRR....d.",
        "...RR.RRRRR",
        "....RRRRRRR",
        "..RRRRRRRRR",
        "DDRRRRRRRRR",
        "..RRRRRRRRR",
        "DDRRRRRdRRR",
        "..RRRRRRddd",
        "DD.RRRRRRRR",
        "....RRRRRRR",
    ], { R: C.red, D: C.redD, W: C.W, K: C.K }), { shine: [[4, 7], [5, 7, C.redL]] });
} });
RYS.push({ id: "konik", n: "Konik morski", v: 3, draw() {
    return PX.finish(PX.canvas().map([
        ".........o.o.........",
        "........YYYY.........",
        ".......YYYYYY...Y....",
        ".......YYwkYYYYYY....",
        ".......YYYYYY...Y....",
        "........YYYYY........",
        ".........YYYYB.......",
        "........YYYYYBB......",
        ".......OYYYYYYBB.....",
        "......OOYYYYYYBB.....",
        ".....OOOYYYYYYBB.....",
        "......OOYYYYYYBB.....",
        ".......OYYYYYBB......",
        "........YYYYYB.......",
        ".........YYYY........",
        "..........YY.........",
        "..........YY...YY....",
        "..........YY..YYY....",
        "...........YYYYY.....",
        "............YYY......",
    ], { Y: C.yel, B: C.yelL, O: C.org, W: C.W, K: C.K }), { shine: [[9, 8]] });
} });

// ── v4: oko = czarne 2×2 z białym błyskiem; konik: prążki, cienki ryjek, spirala ogona ──
RYS.push({ id: "krab", n: "Krab", v: 4, draw() {
    return PX.finish(PX.canvas().map([
        ".RR.RR.....",
        "RRR.RRR.wk.",
        "RRRRRRR.kk.",
        ".RRRRR...d.",
        "..RRR....d.",
        "...RR.RRRRR",
        "....RRRRRRR",
        "..RRRRRRRRR",
        "DDRRRRRRRRR",
        "..RRRRRRRRR",
        "DDRRRRRdRRR",
        "..RRRRRRddd",
        "DD.RRRRRRRR",
        "....RRRRRRR",
    ], { R: C.red, D: C.redD, W: C.W, K: C.K }), { shine: [[4, 7], [5, 7, C.redL]] });
} });
RYS.push({ id: "konik", n: "Konik morski", v: 4, draw() {
    return PX.finish(PX.canvas().map([
        "........Y.Y..........",
        ".......YYYYY.........",
        "......YwkYYYY........",
        "......YkkYYYYYYYYY...",
        ".......YYYYY.....YY..",
        "........YYYY.........",
        ".........YYYY........",
        "........YYYYYY.......",
        "......OOddddddd......",
        ".....OOOYYYYYYY......",
        "......OOddddddd......",
        ".......OYYYYYYY......",
        "........dddddd.......",
        ".........YYYYY.......",
        "..........YYY........",
        "..........YY..YYYY...",
        "..........YY.YY..YY..",
        "..........YY.YY..YY..",
        "...........YY...YYY..",
        "............YYYYY....",
    ], { Y: C.yel, D: C.orgD, O: C.org, W: C.W, K: C.K }), { shine: [[9, 7]] });
} });

// ── v5: szczypce pełne z ciemnym wcięciem, białe oczy z czarną źrenicą; konik: jasne płytki brzucha, ogon-haczyk z przerwą 3 px ──
RYS.push({ id: "krab", n: "Krab", v: 5, draw() {
    return PX.finish(PX.canvas().map([
        ".RdR.......",
        "RRdRR..ww..",
        "RRRRR..wk..",
        ".RRR....d..",
        "..RR....d..",
        "...RR.RRRRR",
        "....RRRRRRR",
        "..RRRRRRRRR",
        "DDRRRRRRRRR",
        "..RRRRRRRRR",
        "DDRRRRRdRRR",
        "..RRRRRRddd",
        "DD.RRRRRRRR",
        "....RRRRRRR",
    ], { R: C.red, D: C.redD, W: C.W, K: C.K }), { shine: [[4, 7], [5, 7, C.redL]] });
} });
RYS.push({ id: "konik", n: "Konik morski", v: 5, draw() {
    return PX.finish(PX.canvas().map([
        "........Y.Y..........",
        ".......YYYYY.........",
        "......YwkYYYY........",
        "......YkkYYYYYYYYY...",
        ".......YYYYY.....YY..",
        "........YYYY.........",
        ".........YYYB........",
        "........YYYYBB.......",
        ".......OYYYYYpB......",
        "......OOYYYYYYB......",
        ".....OOOYYYYYpB......",
        "......OOYYYYYYB......",
        ".......OYYYYYpB......",
        "........YYYYYB.......",
        ".........YYYY........",
        "..........YYY........",
        "..........YYY........",
        "..........YYY...YY...",
        "...........YYYYYYY...",
        "............YYYYY....",
    ], { Y: C.yel, B: C.yelL, P: "#e8a020", O: C.org, W: C.W, K: C.K }), { shine: [[9, 8]] });
} });

// ── v6: krab węższy (max 19 px, żeby kontur się zmieścił) ──
RYS.push({ id: "krab", n: "Krab", v: 6, draw() {
    return PX.finish(PX.canvas().map([
        "..RdR......",
        ".RRdRR.ww..",
        ".RRRRR.wk..",
        "..RRR...d..",
        "...RR...d..",
        "....RR.RRRR",
        ".....RRRRRR",
        "...RRRRRRRR",
        ".DDRRRRRRRR",
        "...RRRRRRRR",
        ".DDRRRRdRRR",
        "...RRRRRddd",
        ".DD.RRRRRRR",
        ".....RRRRRR",
    ], { R: C.red, D: C.redD, W: C.W, K: C.K }), { shine: [[4, 7], [5, 7, C.redL]] });
} });

// ── reszta „Pod wodą” (v1, po poprawce cieni) ──
RYS.push({ id: "rybka", n: "Rybka", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        ".......FFFF..........",
        "......FFFFFF.........",
        ".....OOOOOOOOO....FF.",
        "...OOOOOOOSSOOO..FFF.",
        "..OOwkOOOOSSOOOOFFFF.",
        "..OOkkOOOOSSOOOOFFFF.",
        ".dOOOOOOOOSSOOOOFFFF.",
        "..OOOOOOOOSSOOOOFFFF.",
        "...OOOOOOOSSOOO..FFF.",
        ".....OOOOOOOOO....FF.",
        ".......FFF...........",
    ], { O: "#ff9a3c", F: "#ff7a1a", S: "#fff3e0", D: "#7a3500", W: C.W, K: C.K }), { shine: [[5, 3]] });
} });
RYS.push({ id: "rozgwiazda", n: "Rozgwiazda", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        ".........RR",
        ".........RR",
        "........RRR",
        "........RRR",
        ".RRRRRRRRRR",
        "..RRRRRRRRR",
        "...RRRRwkRR",
        "....RRRkkRR",
        ".....RRRdRR",
        "....RRRRRdd",
        "....RRRRRRR",
        "...RRRRR...",
        "...RRRR....",
        "..RRR......",
        "..RR.......",
    ], { R: "#ff7f6b", D: "#b8402e", W: C.W, K: C.K }), { shine: [[8, 2]] });
} });
RYS.push({ id: "muszelka", n: "Muszelka", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "......PPPPP",
        "....PPPPPPP",
        "...PPdPPdPd",
        "..PPPdPPdPd",
        "..PPPdPPdPd",
        ".PPPPdPPdPd",
        ".PPPPPdPdPd",
        "..PPPPdPdPd",
        "...PPPPdddd",
        ".....PPPPPd",
        "......PPPPP",
        ".....PPPPPP",
        ".....PPPPPP",
    ], { P: "#ffb6c8", D: "#e0708e", W: C.W, K: C.K }), { shine: [[6, 2]] });
} });
RYS.push({ id: "osmiornica", n: "Ośmiornica", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "......MMMMM",
        "....MMMMMMM",
        "...MMMMMMMM",
        "..MMMMMMMMM",
        "..MMMlMMMMM",
        "..MMMMMwkMM",
        "..MMMMMkkMM",
        "..MMMMMMMMM",
        "..MMMMMMMdM",
        "..MMMMMMMMd",
        "..MMMMMMMMM",
        ".MM.MM.MM..",
        ".MM.MM.MM..",
        "MM..MM..MM.",
        "M...MM...M.",
    ], { M: "#a46be0", L: "#c9a0ff", D: "#4a1f7a", W: C.W, K: C.K }), { shine: [[6, 2]] });
} });
RYS.push({ id: "delfin", n: "Delfin", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "...........BB........",
        "..........BBB........",
        ".B......BBBBBBBB.....",
        ".BB...BBBBBBBBBBBB...",
        "..BBBBBBBBBBBBBwkBB..",
        "..BBBBBBBBBBBBBkkBBBB",
        "..BBBBBLLLLLLLLLLLLd.",
        ".BB..BBBLLLLLLLLLL...",
        ".B.......BB..........",
        "........BB...........",
    ].map((r) => r.slice(0, 20) + "."), { B: "#5aa7e0", L: "#d6ecff", D: "#1f4f80", W: C.W, K: C.K }), { shine: [[9, 3]] });
} });

// ── poprawki po uwagach autora: krab z wycięciem (z v4) i żółw z całym łebkiem — wszystko w 19 px ──
RYS.push({ id: "krab", n: "Krab", v: 7, draw() {
    return PX.finish(PX.canvas().map([
        ".RR.RR.....",
        ".RR.RR.....",
        ".RRRRR.ww..",
        "..RRR..wk..",
        "...R....d..",
        "...RR...d..",
        "....RRRRRRR",
        "...RRRRRRRR",
        "..RRRRRRRRR",
        ".DDRRRRRRRR",
        "..RRRRRRRRR",
        ".DDRRRRdRRR",
        "..RRRRRRddd",
        ".DD.RRRRRRR",
        ".....RRRRRR",
    ], { R: C.red, D: C.redD, W: C.W, K: C.K }), { shine: [[5, 8], [6, 8, C.redL]] });
} });
RYS.push({ id: "zolw", n: "Żółw", v: 3, draw() {
    return PX.finish(PX.canvas().map([
        "......GGGGGG.........",
        "....GGGdddGGG...SSS..",
        "...GGdGGGGdGGG.SSSSS.",
        "..GGdGGGGGGdGG.SSwkS.",
        "..GdGGGGGGGGdGGSSkkS.",
        ".GGdGGGGGGGGdGSSSSSS.",
        ".GGGdGGGGGGdGGSSSSm..",
        ".GGGGdddddddGGSSS....",
        ".LLLLLLLLLLLLLLLL....",
        "..LLLLLLLLLLLLLL.....",
        "..SSS.......SSS......",
        "..SSS.......SSS......",
    ], { G: C.grn, D: C.grnD, L: C.grnL, S: C.skin, M: "#3e7a2a", W: C.W, K: C.K }), { shine: [[6, 1]] });
} });
RYS.push({ id: "krab", n: "Krab", v: 8, draw() {
    return PX.finish(PX.canvas().map([
        ".RR..RR....",
        ".RR..RR....",
        ".RRRRRR.ww.",
        ".RRRRRR.wk.",
        "..RRRR...d.",
        "...RR....d.",
        "....RRRRRRR",
        "...RRRRRRRR",
        "..RRRRRRRRR",
        ".DDRRRRRRRR",
        "..RRRRRRRRR",
        ".DDRRRRdRRR",
        "..RRRRRRddd",
        ".DD.RRRRRRR",
        ".....RRRRRR",
    ], { R: C.red, D: C.redD, W: C.W, K: C.K }), { shine: [[5, 8], [6, 8, C.redL], [2, 2]] });
} });

// ── krab: szczypce „szczypcowate”, nie serduszko; oczy 2×3 ──
const KRAB_BODY = [
    "....RRRRRRR",
    "...RRRRRRRR",
    "..RRRRRRRRR",
    ".DDRRRRRRRR",
    "..RRRRRRRRR",
    ".DDRRRRdRRR",
    "..RRRRRRddd",
    ".DD.RRRRRRR",
    ".....RRRRRR",
];
RYS.push({ id: "krab", n: "Krab V", v: 9, draw() {
    return PX.finish(PX.canvas().map([
        ".R.........",
        ".R...R.....",
        ".RR.RR.ww..",
        ".RRRRR.wk..",
        ".RRRRR.wk..",
        "..RRR...d..",
        "...RR...d..",
        ...KRAB_BODY,
    ], { R: C.red, D: C.redD, W: C.W, K: C.K }), { shine: [[5, 10], [6, 10, C.redL]] });
} });
RYS.push({ id: "krab", n: "Krab C", v: 10, draw() {
    return PX.finish(PX.canvas().map([
        "..RRR......",
        ".RRRRR.ww..",
        ".RR....wk..",
        ".RR....wk..",
        ".RR.....d..",
        ".RRRRR..d..",
        "..RRR......",
        ...KRAB_BODY,
    ], { R: C.red, D: C.redD, W: C.W, K: C.K }), { shine: [[5, 10], [6, 10, C.redL]] });
} });
RYS.push({ id: "krab", n: "Krab V, oczy na pancerzu", v: 11, draw() {
    return PX.finish(PX.canvas().map([
        ".R.........",
        ".R...R.....",
        ".RR.RR.....",
        ".RRRRR.....",
        ".RRRRR.....",
        "..RRR......",
        "...RR......",
        "....RRRRRRR",
        "...RRRRRRRR",
        "..RRRRwkRRR",
        ".DDRRRkkRRR",
        "..RRRRRRRRR",
        ".DDRRRRdRRR",
        "..RRRRRRddd",
        ".DD.RRRRRRR",
        ".....RRRRRR",
    ], { R: C.red, D: C.redD, W: C.W, K: C.K }), { shine: [[2, 3], [5, 9, C.redL], [4, 9, C.redL], [13, 9, "#ffffff"], [14, 9, "#000000"]] });
} });

// ── DELFIN v2–v4: po uwadze „wygląda jak rekin” — cechy delfina: okrągłe czoło (melon), krótki dziób,
//    uśmiech, mały zakrzywiony płetwa grzbietowa, ogon-płetwa w poziomie (dwa płaty), jasny brzuszek ──
const DELF = { B: "#5aa7e0", L: "#e4f3ff", D: "#3f88c8", M: "#1f4f80", W: C.W, K: C.K, P: "#ff9fb8" };
const pad21 = (rows) => rows.map((r) => r.padEnd(21, "."));
RYS.push({ id: "delfin", n: "Delfin", v: 2, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "..........DD.......",
        ".........DDD.......",
        "........DDDD.......",
        "DD.....BBBBBBBB....",
        "DDD..BBBBBBBBBBBB..",
        ".DDDBBBBBBBBBBBBBB.",
        "..DDBBBBBBBBBBwkBB.",
        "..DDBBBBBBBBBBkkBBB",
        ".DDD.LLLLLLLLLLLBBBB",
        "DDD...LLLLLLLLmmmm..",
        "DD......LLLLLLLL....",
        ".........DD.........",
        "..........D.........",
    ]), DELF), { shine: [[8, 4]] });
} });
// v3: delfin w skoku (łuk), głowa w górę po prawej, ogon w dole po lewej
RYS.push({ id: "delfin", n: "Delfin", v: 3, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...........BBBB....",
        ".........BBBBBBB...",
        "....D..BBBBBBwkBB..",
        "...DD.BBBBBBBkkBBBB",
        "..DDDBBBBBBBBLLmmmm",
        "....BBBBBBBLLLLLL..",
        "...BBBBBBLLLLLL....",
        "..BBBBBLLLLL.......",
        ".BBBBBLLLL.........",
        ".BBBBLLL...........",
        "..BBBL.............",
        "..BBB..............",
        ".DDDDD.............",
        "DDD.DDD............",
        "DD...DD............",
    ]), DELF), { shine: [[10, 1]] });
} });
// v4: jak v2, ale z piłką na dziobie (cyrkowy, od razu „delfin”)
RYS.push({ id: "delfin", n: "Delfin", v: 4, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...............RRR.",
        "..............RYYRR",
        "..............RRRRR",
        "...............RRR.",
        "..........DD....B..",
        ".........DDD...BB..",
        "DD.....BBBBBBBBBB..",
        "DDD..BBBBBBBBBBBB..",
        ".DDDBBBBBBBBBwkBB..",
        "..DDBBBBBBBBBkkBB..",
        ".DDD.LLLLLLLLLLmm..",
        "DDD...LLLLLLLLL....",
        "DD......DD.........",
        ".........D.........",
    ]), { ...DELF, R: "#ff6b8a", Y: "#ffe066" }), { shine: [[8, 7], [15, 1]] });
} });
// v5: skok — jak v3, ale grubsze ciało, okrągłe czoło, dziób stopniem niżej, uśmiech, zakrzywiona płetwa, ogon w poziomie
RYS.push({ id: "delfin", n: "Delfin", v: 5, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "..........BBBB.....",
        "........BBBBBBBB...",
        "..D....BBBBBBBwkB..",
        "..DD..BBBBBBBBkkBB.",
        "...DDBBBBBBBBBBmBBB",
        "....BBBBBBBBLLLmmm.",
        "...BBBBBBBLLLLLLL..",
        "..BBBBBBBLLLLL.....",
        "..BBBBBBLLDD.......",
        ".BBBBBBLLL.D.......",
        ".BBBBBLL...........",
        ".BBBBBL............",
        "..BBBB.............",
        "..BBB..............",
        "DDDDDDD............",
        "DDD.DDD............",
    ]), DELF), { shine: [[9, 1]] });
} });
// v6: z boku, „maluszek”: duża okrągła głowa, krótki dziób stopniem niżej, uśmiech, zakrzywiona płetwa
RYS.push({ id: "delfin", n: "Delfin", v: 6, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".......DD..........",
        "........DD.........",
        "........DDD........",
        "........BBBBBBB....",
        "......BBBBBBBBBB...",
        "DD..BBBBBBBBBBBBB..",
        ".DDBBBBBBBBBBwkBB..",
        "..DBBBBBBBBBBkkBB..",
        "..DBBBBBBBBBBBmBBBB",
        ".DDLLLLLLLLLLLLmmm.",
        "DD..LLLLLLLLLLLLL..",
        "D.....LLLLLLLLL....",
        ".........DD........",
        "..........D........",
    ]), DELF), { shine: [[10, 4]] });
} });
// v7: skok jak v5 — większe okrągłe czoło, oko z dala od konturu, błysk na plecach (nie udaje drugiego oka),
//     cieńszy trzonek ogona i szeroka płetwa ogonowa w poziomie
RYS.push({ id: "delfin", n: "Delfin", v: 7, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".........BBBBB.....",
        ".......BBBBBBBBB...",
        "..D...BBBBBBBBBBB..",
        "..DD.BBBBBBBBwkBBB.",
        "...DDBBBBBBBBkkBBB.",
        "....BBBBBBBBBBBmBBB",
        "...BBBBBBBBLLLLmmm.",
        "..BBBBBBBBLLLLLLL..",
        "..BBBBBBBLLLLLL....",
        ".BBBBBBBLLDD.......",
        ".BBBBBBLLL.D.......",
        ".BBBBBLL...........",
        "..BBBBL............",
        "...BBB.............",
        "...BB..............",
        ".DDDDDD............",
        "DD....DD...........",
    ]), DELF), { shine: [[3, 9]] });
} });
// v8: wg wzoru autora — smukły, wygięty w „C”: głowa w prawym górnym rogu, dziób w prawo w dół,
//     plecy łukiem przez lewą stronę, ogon na dole z dwoma płatami, płetwa grzbietowa z lewej u góry
RYS.push({ id: "delfin", n: "Delfin", v: 8, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".......BBBBBB......",
        "DD...BBBBBBBBBB....",
        ".DD.BBBBBBBBBBBB...",
        "..DBBBBBBBBBBwkBB..",
        "..BBBBLLLLLBBkkBBB.",
        ".BBBBL.....LLLLmBBB",
        ".BBBL.DD....LLLmmm.",
        "BBBBL..DD..........",
        "BBBL....D..........",
        "BBBL...............",
        "BBBL...............",
        "BBBBL..............",
        ".BBBL..............",
        ".BBBBL.............",
        "..BBBL.............",
        "...BBL....DD.......",
        "....BBDDDDDDD......",
        ".....DDD...........",
        ".....DD............",
    ]), DELF), { shine: [[2, 9]] });
} });
// v9: jak v8, ale grubsza głowa (oko nie styka się z konturem), wyraźny dziób, płetwa przy brzuchu, płaski jasny brzuszek
RYS.push({ id: "delfin", n: "Delfin", v: 9, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".......BBBBBB......",
        "DD...BBBBBBBBBB....",
        ".DD.BBBBBBBBBBBB...",
        "..DBBBBBBBBBBBBBB..",
        "..BBBBBBBBBBBwkBBB.",
        ".BBBBBBBBBBBBkkBBBB",
        ".BBBBllllllllllmBBB",
        "BBBBll.......llmmm.",
        "BBBBlDD............",
        "BBBBl.DD...........",
        "BBBBl..D...........",
        "BBBBl..............",
        "BBBBBl.............",
        ".BBBBl.............",
        ".BBBBBl............",
        "..BBBBl............",
        "...BBBBl..DDD......",
        "....BBBBDDDDDD.....",
        ".....DDDD..........",
    ]), DELF), { shine: [[2, 10]] });
} });

// v10: wzór od autora (pixel art 25×29) przepisany do moich kolorów — siatka 29, w sklepie 2 px na piksel.
//      Rumieńce, języczek, duże oko z błyskiem, jasny brzuszek po wewnętrznej stronie łuku.
RYS.push({ id: "delfin", n: "Delfin", v: 10, draw() {
    return PX.finish(PX.canvas(29).map([
        ".",
        ".BBBBB.....BBBBBBB",
        "..BBBD..BBBBBBBBBBB",
        "...BD.BBBBBBBBBBBBBB",
        ".....BBBBBBBBBBBBBBB",
        "....BBBBBBBBBBBkkBBBB",
        "...BBBBBBBBBBBkwkBBBB",
        "...BBBBBBBBBBLkkkLBBBB",
        "..BBBBBBBBBBLLkkkLBBBBBB",
        "..BBBBBBBBBLLpLLLL",
        ".BBBBBBBBBLLLppLLLL.tt",
        ".BBBBBBBBLLLLLLLLLLL",
        ".BBBBBBBLLLLLLL",
        ".BBBBBBLLL",
        ".BBBBBLL...DD",
        ".BBBBBL....BB",
        "..BBBLL....B",
        "..BBBL",
        "...BBL",
        "...BBL",
        "....BBL.....BBB",
        ".....BL.....BB",
        "......BB...BB",
        ".......BBBBB",
        "..........BB",
        "...........BB",
        "...........BB",
        "............B",
        ".",
        "."
    ].map((r) => r.padEnd(29, ".")), { ...DELF, P: "#ffb3c6", T: "#ff6b8a" }), { shine: [[15, 2], [14, 2, "#a9d8f7"], [16, 2, "#a9d8f7"]] });
} });

// ════ BIOM LAS (v1: pierwsze próby) — kawaii jak delfin od autora: duże oczy z błyskiem, rumieńce ════
const LAS = {
    br: "#a0643a", brD: "#7a4a28", brL: "#c98a55", cr: "#f6e2bd", tan: "#e8bf86",
    or: "#f08a30", orD: "#c9661c", gr: "#4caf50", grD: "#2e7d34", bl: "#5468d8", blD: "#3a48a8",
    rd: "#e8483e", yel: "#ffb347", pk: "#ffb3c6", W: C.W, K: C.K,
};
// jagody: trzy kulki z koronkami i listek
RYS.push({ id: "jagody", n: "Jagody", v: 1, draw() {
    const P = PX.canvas();
    const berry = (cx, cy) => {
        P.ell(cx, cy, 4.6, 4.6, null);                 // szczelina wokół (czarna linia po konturze)
        P.ell(cx, cy, 3.6, 3.6, LAS.bl);
        P.pts([[Math.round(cx) - 1, Math.round(cy - 3)], [Math.round(cx), Math.round(cy - 2)], [Math.round(cx) + 1, Math.round(cy - 3)]], LAS.blD, 1); // koronka
    };
    berry(10, 7); berry(6, 13); berry(14, 13);
    P.ell(15.5, 3, 3, 1.6, LAS.gr).ell(4.5, 3.5, 2.6, 1.4, LAS.gr);   // listki
    return PX.finish(P, { shine: [[8, 5], [4, 11], [12, 11]] });
} });
// grzyb: czerwony kapelusz w białe kropki, kremowa nóżka z buźką
RYS.push({ id: "grzyb", n: "Grzybek", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".......RRRRR.......",
        ".....RRRRRRRRR.....",
        "...RRRwwRRRRRRRR...",
        "..RRRRwwRRRRRwwRR..",
        ".RRRRRRRRRRRRwwRRR.",
        ".RRwwRRRRRwwRRRRRR.",
        "RRRwwRRRRRwwRRRRwwR",
        "RRRRRRRRRRRRRRRRwwR",
        "...................",
        "......CCCCCCC......",
        ".....CCkCCCkCC.....",
        ".....CCkCCCkCC.....",
        ".....CpCCCCCpC.....",
        ".....CCCCCCCCC.....",
        "......CCCCCCC......",
        ".....CCCCCCCCC.....",
    ]), { R: LAS.rd, C: LAS.cr, W: C.W, K: C.K, P: LAS.pk }), { shine: [[8, 1]] });
} });
// szyszka: owal z łuskami w kratkę, gałązka z igłami
RYS.push({ id: "szyszka", n: "Szyszka", v: 1, draw() {
    const P = PX.canvas();
    P.ell(10, 11.5, 5.6, 7.6, LAS.br);
    for (let y = 5; y < 20; y++) for (let x = 4; x < 17; x++)
        if (P.g[y][x] && ((x + y) % 4 === 0 || (x - y + 40) % 4 === 0) && y % 2 === 0) P.set(x, y, LAS.brD, 1);
    P.rect(9, 2, 2, 2, LAS.brD);                                   // ogonek
    P.line(11, 2, 15, 0, LAS.gr).line(11, 3, 16, 2, LAS.gr).line(8, 2, 5, 0, LAS.gr); // igły
    return PX.finish(P, { shine: [[7, 7]] });
} });
// jeż: z boku w prawo, kolczasty grzbiet, jasna buźka, nosek, oczko, rumieniec
RYS.push({ id: "jez", n: "Jeżyk", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".....s...s...s.....",
        "...s.SS.SSS.SS.....",
        "..SSSSSSSSSSSSS....",
        ".sSSdSSSdSSSdSSS...",
        "..SSSSSSSSSSSSSFF..",
        "sSSdSSSdSSSdSFFFF..",
        ".SSSSSSSSSSSFFkFFF.",
        "sSSSdSSSdSSFFFkkFFF",
        ".SSSSSSSSSSFpFFFFkk",
        "..SSSSSSSSSFFFFFFF.",
        "...FFFFFFFFFFFFF...",
        "....dd....dd.......",
    ]), { S: LAS.brD, D: "#5a3418", F: LAS.tan, P: LAS.pk, K: C.K }), { shine: [[5, 2]] });
} });
// wiewiórka: siedzi w prawo, wielki puszysty ogon z lewej, żołądź w łapkach
RYS.push({ id: "wiewiorka", n: "Wiewiórka", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "..OOOO.......o.....",
        ".OOOOOO.....OO.....",
        "OOOooOOO...OOOOO...",
        "OOo..OOO..OOOOOOO..",
        "OO....OO..OOOkkOOO.",
        "OO....OO.OOOOkkOOOO",
        ".O....OO.OOpOOOOOkk",
        "......OO..OOOOOOOO.",
        ".....OOO...OCCAAA..",
        "....OOO...OOCAAAAA.",
        "...OOO...OOOCCAAA..",
        "..OOO...OOOOCCCC...",
        "..OOO..OOOOOCCCC...",
        "..OOOO.OOOOOCCCC...",
        "...OOOOOOOOOCCC....",
        "....OOOOOOOOOOO....",
        "........dd..dd.....",
    ]), { O: LAS.or, C: LAS.cr, A: LAS.brD, P: LAS.pk, K: C.K, D: LAS.orD }), { shine: [[2, 1], [11, 3]] });
} });
// sowa: przodem (lustro), duże oczy z błyskiem, dziobek, kępki uszu, brzuszek w „v”
RYS.push({ id: "sowa", n: "Sowa", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "..BB.......",
        "..BBB......",
        "..BBBBBBBBB",
        ".BBCCCCCBBB",
        ".BCWWWWWCBB",
        ".BCWWkkWCBB",
        ".BCWWkkWCYY",
        ".BCWWWWWCBY",
        ".BBCCCCCBBB",
        ".BBBLLLLLLL",
        ".BBLLvLLLvL",
        ".BBLLLLLLLL",
        ".BBLvLLLvLL",
        "..BLLLLLLLL",
        "..BBLLLLLLL",
        "...BBLLLLLL",
        ".......YY..",
    ], { B: LAS.br, C: LAS.cr, W: C.W, K: C.K, L: LAS.tan, V: LAS.brD, Y: LAS.yel }), { shine: [[5, 5], [14, 5], [4, 2]] });
} });
// lis: siedzi przodem (lustro), wielkie uszy, białe policzki i pierś, nosek; ogon z prawej z białym końcem
RYS.push({ id: "lis", n: "Lisek", v: 1, draw() {
    const P = PX.canvas().map([
        "..o........",
        "..OO.......",
        "..OdO......",
        "..OddOOOOOO",
        "..OOOOOOOOO",
        ".OOOOOOOOOO",
        ".OOOkkOOOOO",
        ".WOOkkOOOOO",
        ".WWWOOOWWWW",
        "...WWWWWWkk",
        "....WWWWWWW",
        ".....OOWWWW",
        "....OOOWWWW",
        "....OOOWWWW",
        "....OOOOWWW",
        "....OOOOOOO",
        "....dd..dd.",
    ], { O: LAS.or, D: "#5a3418", W: C.W, K: C.K });
    P.pts([[18, 11], [19, 11], [18, 12], [19, 12], [18, 13], [19, 13], [18, 14], [19, 14], [17, 15], [18, 15]], LAS.or);
    P.pts([[18, 9], [19, 9], [18, 10], [19, 10]], C.W);
    return PX.finish(P, { shine: [[4, 6], [14, 6], [5, 4]] });
} });
// sarenka (rzadka): stoi w prawo, białe kropki, duże ucho, biały ogonek, cienkie nóżki
RYS.push({ id: "sarna", n: "Sarenka", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "............EE.....",
        "...........EEE.....",
        "..........EEbE.....",
        "...........EEEEE...",
        "..........EEEEkkE..",
        "..........EEEEkkEE.",
        "..........EpEEEEEkk",
        "..........EEEEEEE..",
        "..w.......EEECCC...",
        ".wEEEEEEEEEEECC....",
        "..EEwEEEwEEEECC....",
        "..EEEEEwEEEEECC....",
        "..EEwEEEEEwECC.....",
        "...EEEEEEEECC......",
        "...EE.EE..EE.EE....",
        "...EE.EE..EE.EE....",
        "...EE.EE..EE.EE....",
        "...dd.dd..dd.dd....",
    ]), { E: LAS.brL, B: LAS.br, C: LAS.cr, W: C.W, K: C.K, P: LAS.pk, D: LAS.brD }), { shine: [[12, 3]] });
} });
// szyszka v2: łuski „cegiełki” (przerywane ciemne linie co 3 wiersze, na zmianę przesunięte), jasne czubki, krótki ogonek
RYS.push({ id: "szyszka", n: "Szyszka", v: 2, draw() {
    const P = PX.canvas();
    P.ell(10, 10.5, 6.2, 8, LAS.br);
    for (let y = 3; y < 20; y++) for (let x = 3; x < 18; x++) {
        if (!P.g[y][x]) continue;
        const off = (Math.floor(y / 3) % 2) * 2;
        if (y % 3 === 2 && (x + off) % 4 !== 1) P.set(x, y, LAS.brD, 1);
        else if (y % 3 === 0 && (x + off) % 4 === 3) P.set(x, y, LAS.brL, 1);
    }
    P.rect(9, 1, 3, 2, LAS.brD);
    return PX.finish(P, { shine: [[7, 5]] });
} });
// wiewiórka v2: pełny, gruby ogon z jasnym zawijasem (bez dziur), żołądź w łapkach
RYS.push({ id: "wiewiorka", n: "Wiewiórka", v: 2, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...OOOO............",
        ".OOOOOOOO....o.....",
        "OOOOOOOOOO..OO.....",
        "OOOlllOOOO.OOOOO...",
        "OOlOOOlOOO.OOOkkO..",
        "OOlOOOOOOO.OOOkkOOO",
        "OOOlOOOOO..OpOOOOkk",
        ".OOOlOOOO..OOOOOOO.",
        "..OOOOOOO...OCCAAA.",
        "....OOOOO..OOCAAAAA",
        ".....OOOO.OOOCCAAA.",
        ".....OOOOOOOOCCCC..",
        ".....OOOOOOOOCCCC..",
        "......OOOOOOOCCCC..",
        ".......OOOOOOCCC...",
        "........OOOOOOO....",
        ".........dd..dd....",
    ]), { O: LAS.or, L: "#ffc07a", C: LAS.cr, A: LAS.brD, P: LAS.pk, K: C.K, D: LAS.orD }), { shine: [[3, 1], [12, 3]] });
} });

// ════ LAS v2 — wszystkie zwierzęta przodem, siedzą, duża głowa (chibi), oczy zawsze w kolumnach 6–7 / 13–14,
//      wiersze 6–7, błysk z lewej u góry, rumieniec pod okiem, nosek na środku. Lustro (11 znaków). ════
const LAS2 = { ...LAS, sq: "#b8612a", sqL: "#e9b27a", deer: "#c98a55" };
RYS.push({ id: "lis", n: "Lisek", v: 2, draw() {
    const P = PX.canvas().map([
        ".o.........",
        ".OO........",
        ".OdO.......",
        ".OddO......",
        ".OddOOOOOOO",
        ".OOOOOOOOOO",
        ".OOOOOkkOOO",
        ".WOOOOkkOOO",
        ".WWWWpOOWWW",
        "..WWWWWWWkk",
        "...WWWWWWWW",
        "....OOOWWWW",
        "....OOOWWWW",
        "....OOOOWWW",
        "....OOOOOOO",
        "....dd..dd.",
    ], { O: LAS.or, D: "#5a3418", W: C.W, K: C.K, P: LAS.pk });
    P.pts([[16, 11], [17, 11]], null);                     // odstęp przed ogonem
    P.rect(18, 10, 2, 4, LAS.or).pts([[18, 9], [19, 9], [18, 8], [19, 8]], C.W); // ogon z białym końcem
    P.pts([[17, 13], [17, 14]], LAS.or);
    return PX.finish(P, { shine: [[6, 6], [13, 6], [2, 1]] });
} });
RYS.push({ id: "wiewiorka", n: "Wiewiórka", v: 3, draw() {
    const P = PX.canvas().map([
        "..t........",
        "..TT.......",
        "..TTT......",
        "...TTTTTTTT",
        "..TTTTTTTTT",
        "..TTTTTTTTT",
        "..TTTTkkTTT",
        "..TTTTkkTTT",
        "..TTTpLLLLL",
        "...TTTLLLkk",
        "....TTLLLLL",
        ".....TTLLAA",
        ".....TTLAAA",
        ".....TTLLCC",
        ".....TTTLLL",
        ".....dd..dd",
    ], { T: LAS2.sq, L: LAS2.sqL, A: LAS.brD, C: "#d9a066", K: C.K, P: LAS.pk, D: "#7a3a16" });
    // wielki ogon za plecami z prawej: od dołu w górę, zawinięty nad ramieniem
    const tail = [[17, 15], [18, 15], [17, 14], [18, 14], [19, 14], [18, 13], [19, 13], [18, 12], [19, 12], [18, 11], [19, 11], [18, 10], [19, 10], [17, 9], [18, 9], [19, 9], [17, 8], [18, 8], [16, 8]];
    P.pts([[16, 13], [16, 14], [16, 15], [17, 12], [17, 11], [17, 10], [16, 9], [15, 8]], null);
    tail.forEach(([x, y]) => P.set(x, y, LAS2.sq));
    P.pts([[18, 11], [18, 12]], LAS2.sqL, 1);
    return PX.finish(P, { shine: [[6, 6], [13, 6], [3, 4]] });
} });
RYS.push({ id: "jez", n: "Jeżyk", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        ".....s...s.",
        "...s.SS.SSS",
        "..SSSSSSSSS",
        ".sSSSSSSSSS",
        "..SSSFFFFFF",
        ".sSSFFFFFFF",
        "..SSFFkkFFF",
        ".sSSFFkkFFF",
        "..SSFpFFFkk",
        ".sSSSFFFFFF",
        "..SSSSFFFFF",
        "...SSSSSSSS",
        "....dd.....",
    ], { S: LAS.brD, F: LAS.tan, P: LAS.pk, K: C.K, D: "#5a3418" }), { shine: [[6, 6], [13, 6], [5, 2]] });
} });
RYS.push({ id: "sowa", n: "Sowa", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        "..BB.......",
        "..BBB......",
        "..BBBBBBBBB",
        ".BBCCCCCBBB",
        ".BCWWWWWCBB",
        ".BCWWkkWCBB",
        ".BCWWkkWCYY",
        ".BCWWWWWCBY",
        ".BBpCCCCBBB",
        ".BBBLLLLLLL",
        ".BBLLvLLLvL",
        ".BBLLLLLLLL",
        ".BBLvLLLvLL",
        "..BLLLLLLLL",
        "..BBLLLLLLL",
        "...BBLLLLLL",
        ".......YY..",
    ], { B: LAS.br, C: LAS.cr, W: C.W, K: C.K, L: LAS.tan, V: LAS.brD, Y: LAS.yel, P: LAS.pk }), { shine: [[5, 5], [14, 5], [4, 2]] });
} });
RYS.push({ id: "sarna", n: "Sarenka", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        "......EEEEE",
        ".....EEEEEE",
        ".EEE.EEEEEE",
        ".EppEEEEEEE",
        "..EEEEEEEEE",
        "....EEEEEEE",
        "....EEkkEEE",
        "....EEkkEEE",
        "....EpECCCC",
        ".....ECCCkk",
        "......CCCCC",
        "......EEEEE",
        ".....EEwEEE",
        ".....EEEEwE",
        ".....EEEEEE",
        "......EE...",
        "......EE...",
        "......dd...",
    ], { E: LAS2.deer, C: LAS.cr, W: C.W, K: C.K, P: LAS.pk, D: LAS.brD }), { shine: [[6, 6], [13, 6], [7, 1]] });
} });
// jagody v2: widoczne koronki (ciemne „v” w górnej części kulki), większy listek
RYS.push({ id: "jagody", n: "Jagody", v: 2, draw() {
    const P = PX.canvas();
    const berry = (cx, cy) => {
        P.ell(cx, cy, 4.6, 4.6, null);
        P.ell(cx, cy, 3.6, 3.6, LAS.bl);
        P.pts([[cx - 1, cy - 2], [cx + 1, cy - 2], [cx, cy - 1]], LAS.blD, 1);
    };
    berry(10, 8); berry(6, 14); berry(14, 14);
    P.ell(14.5, 3, 3.4, 1.7, LAS.gr).ell(5.5, 3.5, 2.8, 1.5, LAS.gr).set(10, 3, LAS.grD).set(10, 4, LAS.grD);
    return PX.finish(P, { shine: [[8, 6], [4, 12], [12, 12]] });
} });
// szyszka v3: łuski cegiełkami + gałązka z igłami z boku (od razu „las”, nie granat)
RYS.push({ id: "szyszka", n: "Szyszka", v: 3, draw() {
    const P = PX.canvas();
    P.ell(9, 11.5, 5.6, 7.2, LAS.br);
    for (let y = 4; y < 20; y++) for (let x = 2; x < 17; x++) {
        if (!P.g[y][x]) continue;
        const off = (Math.floor(y / 3) % 2) * 2;
        if (y % 3 === 2 && (x + off) % 4 !== 1) P.set(x, y, LAS.brD, 1);
        else if (y % 3 === 0 && (x + off) % 4 === 3) P.set(x, y, LAS.brL, 1);
    }
    P.rect(8, 2, 3, 2, LAS.brD);
    P.line(11, 3, 14, 1, LAS.grD).line(12, 3, 17, 3, LAS.gr).line(12, 2, 16, 0, LAS.gr).line(13, 4, 17, 6, LAS.gr);
    return PX.finish(P, { shine: [[6, 6]] });
} });
// wiewiórka v4: przodem, małe uszka z pędzelkami, wielki ogon „S” za plecami z prawej (wyżej niż głowa) — to ją wyróżnia
RYS.push({ id: "wiewiorka", n: "Wiewiórka", v: 4, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "..t.......t..TTTT..",
        "..TT.....TT.TTTTTT.",
        "..TTTTTTTTT.TTllTTT",
        ".TTTTTTTTTTT.TTlTTT",
        ".TTTTTTTTTTT...TTTT",
        ".TTkkTTTkkTT...TTTT",
        ".TTkkTTTkkTT..TTTTT",
        ".TpLLLLLLLpT.TTTlT.",
        "..TLLLkLLLT.TTTlT..",
        "...LLLLLLL.TTTlT...",
        "...TTLLLTT.TTlTT...",
        "..TTLaaaLTTTTTT....",
        "..TTLAAALTTTTT.....",
        "..TTLLLLLTTTT......",
        "...TTLLLTTTT.......",
        "...dd...dd.........",
    ]), { T: LAS2.sq, L: LAS2.sqL, A: "#d9a066", K: C.K, P: LAS.pk, D: "#7a3a16" }), { shine: [[3, 5], [8, 5], [14, 1]] });
} });
// lisek v3: ogon z odstępem od tułowia (widać go), dłuższy biały koniec
RYS.push({ id: "lis", n: "Lisek", v: 3, draw() {
    const P = PX.canvas().map([
        ".o.........",
        ".OO........",
        ".OdO.......",
        ".OddO......",
        ".OddOOOOOOO",
        ".OOOOOOOOOO",
        ".OOOOOkkOOO",
        ".WOOOOkkOOO",
        ".WWWWpOOWWW",
        "..WWWWWWWkk",
        "...WWWWWWWW",
        "....OOOWWWW",
        "....OOOWWWW",
        "....OOOOWWW",
        "....OOOOOOO",
        "....dd..dd.",
    ], { O: LAS.or, D: "#5a3418", W: C.W, K: C.K, P: LAS.pk });
    P.rect(18, 10, 2, 5, LAS.or).rect(18, 7, 2, 3, C.W).set(17, 14, null);
    return PX.finish(P, { shine: [[6, 6], [13, 6], [2, 1]] });
} });
// lisek v4: bez ogona (przy policzku mylił się z buzią), węższy tułów z białą piersią, puszysty koniec ogona między łapkami
RYS.push({ id: "lis", n: "Lisek", v: 4, draw() {
    return PX.finish(PX.canvas().map([
        ".o.........",
        ".OO........",
        ".OdO.......",
        ".OddO......",
        ".OddOOOOOOO",
        ".OOOOOOOOOO",
        ".OOOOOkkOOO",
        ".WOOOOkkOOO",
        ".WWWWpOOWWW",
        "..WWWWWWWkk",
        "...WWWWWWWW",
        ".....OOWWWW",
        ".....OOWWWW",
        ".....OOOWWW",
        ".....OOOOOO",
        ".....dd.ddd",
    ], { O: LAS.or, D: "#5a3418", W: C.W, K: C.K, P: LAS.pk }), { shine: [[6, 6], [13, 6], [2, 1]] });
} });

// ════ LAS v3 — „odchudzone” (prośba autora): głowy węższe (13–15 px zamiast 19), tułowie 7–9 px ════
RYS.push({ id: "lis", n: "Lisek", v: 5, draw() {
    return PX.finish(PX.canvas().map([
        "...o.......",
        "...OO......",
        "...OdO.....",
        "...OddO....",
        "...OddOOOOO",
        "...OOOOOOOO",
        "...OOOkkOOO",
        "...WOOkkOOO",
        "...WWpOOWWW",
        "....WWWWWkk",
        ".....WWWWWW",
        "......OOWWW",
        "......OOWWW",
        "......OOOWW",
        "......OOOOO",
        "......dd...",
    ], { O: LAS.or, D: "#5a3418", W: C.W, K: C.K, P: LAS.pk }), { shine: [[6, 6], [13, 6], [4, 1]] });
} });
RYS.push({ id: "jez", n: "Jeżyk", v: 3, draw() {
    return PX.finish(PX.canvas().map([
        "......s...s",
        "....s.SS.SS",
        "...SSSSSSSS",
        "..sSSSSSSSS",
        "...SSSFFFFF",
        "..sSSFFFFFF",
        "...SSFkkFFF",
        "..sSSFkkFFF",
        "...SSFpFFkk",
        "..sSSSFFFFF",
        "...SSSSFFFF",
        "....SSSSSSS",
        ".....dd....",
    ], { S: LAS.brD, F: LAS.tan, P: LAS.pk, K: C.K, D: "#5a3418" }), { shine: [[6, 6], [13, 6], [6, 2]] });
} });
RYS.push({ id: "sowa", n: "Sowa", v: 3, draw() {
    return PX.finish(PX.canvas().map([
        "...BB......",
        "...BBB.....",
        "...BBBBBBBB",
        "..BCCCCCBBB",
        "..BCWWWCBBB",
        "..BCWkkCBBB",
        "..BCWkkCBYY",
        "..BCWWWCBBY",
        "..BpCCCBBBB",
        "..BBLLLLLLL",
        "..BLLvLLLvL",
        "..BLLLLLLLL",
        "..BLvLLLvLL",
        "...BLLLLLLL",
        "....BLLLLLL",
        "........YY.",
    ], { B: LAS.br, C: LAS.cr, W: C.W, K: C.K, L: LAS.tan, V: LAS.brD, Y: LAS.yel, P: LAS.pk }), { shine: [[5, 5], [14, 5], [4, 2]] });
} });
RYS.push({ id: "wiewiorka", n: "Wiewiórka", v: 5, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "..t.....t..TTTT..",
        "..TT...TT.TTTTTT.",
        "..TTTTTTT.TTllTTT",
        ".TTTTTTTTT.TTlTTT",
        ".TTTTTTTTT...TTTT",
        ".TkkTTTkkT...TTTT",
        ".TkkTTTkkT..TTTTT",
        ".pLLLLLLLp.TTTlT.",
        "..TLLkLLT.TTTlT..",
        "...LLLLL.TTTlT...",
        "...TLLLT.TTlTT...",
        "...TLLLTTTTTT....",
        "...TLLLTTTTT.....",
        "...TLLLTTTT......",
        "....TLTTTT.......",
        "....d..d.........",
    ]), { T: LAS2.sq, L: LAS2.sqL, K: C.K, P: LAS.pk, D: "#7a3a16" }), { shine: [[2, 5], [7, 5], [13, 1]] });
} });
RYS.push({ id: "sarna", n: "Sarenka", v: 3, draw() {
    return PX.finish(PX.canvas().map([
        ".......EEEE",
        "......EEEEE",
        "..EE.EEEEEE",
        "..EppEEEEEE",
        "...EEEEEEEE",
        ".....EEEEEE",
        ".....EkkEEE",
        ".....EkkEEE",
        ".....pECCCC",
        "......ECCkk",
        ".......CCCC",
        ".......EEEE",
        "......EEwEE",
        "......EEEwE",
        "......EEEEE",
        ".......EE..",
        ".......EE..",
        ".......dd..",
    ], { E: LAS2.deer, C: LAS.cr, W: C.W, K: C.K, P: LAS.pk, D: LAS.brD }), { shine: [[6, 6], [13, 6], [8, 1]] });
} });

// ════ BIOM PLAŻA (v1) — same rzeczy, bez zwierząt; nie na całą kratkę, z powietrzem po bokach ════
const PLZ = {
    sand: "#f2d08a", sandD: "#d9aa5a", red: "#e8483e", redL: "#ff7a6a", blue: "#2f8fe0", blueD: "#2368b8",
    yel: "#ffd23f", yelD: "#e0a800", grn: "#4caf50", pink: "#ff8fb1", mint: "#8fe3c0", cone: "#e3a857", coneD: "#b9782f",
    wood: "#a0643a", woodD: "#7a4a28", gold: "#ffcf3f", goldD: "#c9861a", W: C.W, K: C.K,
};
RYS.push({ id: "lopatka", n: "Łopatka", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...YYYYYYY...",
        "...YYYYYYY...",
        "......Y......",
        "......Y......",
        ".....YYY.....",
        ".....YYY.....",
        ".....YYY.....",
        ".....YYY.....",
        "..BBBBBBBBB..",
        "..BBddddBBB..",
        "..BBddddBBB..",
        "..BBddddBBB..",
        "..BBBddBBBB..",
        "...BBBBBBB...",
        "....BBBBB....",
        ".....BBB.....",
    ]), { Y: PLZ.yel, B: PLZ.blue, D: PLZ.blueD }), { shine: [[3, 9]] });
} });
RYS.push({ id: "wiaderko", n: "Wiaderko", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".....hhhhhhh.....",
        "...hh.......hh...",
        "..h...........h..",
        ".LLLLLLLLLLLLLLL.",
        ".LLLLLLLLLLLLLLL.",
        "..RRRRRRRRRRRRR..",
        "..RRRRRRyRRRRRR..",
        "..RRRRRyyyRRRRR..",
        "...RRyyyyyyyRR...",
        "...RRRRyyyRRRR...",
        "...RRRyyRyyRRR...",
        "....RRRRRRRRR....",
        "....RRRRRRRRR....",
    ]), { H: "#6a4a2b", L: PLZ.redL, R: PLZ.red, Y: PLZ.yel }), { shine: [[4, 6]] });
} });
RYS.push({ id: "lody", n: "Lody", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "......rr.....",
        ".....rrr.....",
        "...PPPPPPP...",
        "..PPPPPPPPP..",
        "..PPPPPPPPP..",
        ".MMPPPPPPPMM.",
        "MMMMMMMMMMMMM",
        "MMMMMMMMMMMMM",
        ".MMMMMMMMMMM.",
        ".CCCCCCCCCCC.",
        "..CcCCcCCcC..",
        "..CCCCCCCCC..",
        "...cCCcCCc...",
        "...CCCCCCC...",
        "....CcCCc....",
        ".....CCC.....",
        "......C......",
    ]), { R: PLZ.red, P: PLZ.pink, M: PLZ.mint, C: PLZ.cone }), { shine: [[4, 3], [2, 6]] });
} });
// piłka plażowa: kliny w 4 kolorach od punktu w lewym górnym rogu, biała czapeczka
RYS.push({ id: "pilka", n: "Piłka plażowa", v: 1, draw() {
    const P = PX.canvas(), cols = [PLZ.red, C.W, PLZ.blue, PLZ.yel];
    P.ell(10, 10, 7.5, 7.5, C.W);
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        if (!P.g[y][x]) continue;
        const a = Math.atan2(y - 6, x - 6) + Math.PI;           // kąt od punktu (6,6)
        P.set(x, y, cols[Math.floor(a / (Math.PI / 4)) % 4]);
    }
    P.ell(6, 6, 1.6, 1.6, C.W);
    return PX.finish(P, { shine: [[6, 5]] });
} });
RYS.push({ id: "parasol", n: "Parasol", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "........k........",
        "......RRRWW......",
        "....RRRRWWWRR....",
        "...RRRRWWWWRRR...",
        "..RRRRWWWWWRRRR..",
        ".RRRRRWWWWWRRRRR.",
        "RRRRRWWWWWWWRRRRR",
        "..R...W.k.W...R..",
        "........k........",
        "........k........",
        "........k........",
        "........k........",
        "........k........",
        "........k........",
        "....SSSSSSSSS....",
        "..SSSSSSSSSSSSS..",
    ]), { R: PLZ.red, W: C.W, K: "#6a4a2b", S: PLZ.sand }), { shine: [[6, 2]] });
} });
RYS.push({ id: "zamek", n: "Zamek z piasku", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "........Fff.......",
        "........Fff.......",
        "........F.........",
        "..S.S..S.S.S..S.S.",
        "..SSS..SSSSS..SSS.",
        "..SSS..SSSSS..SSS.",
        "..SdS..SSdSS..SdS.",
        "..SSS..SSSSS..SSS.",
        "..SSSSSSSSSSSSSSS.",
        "..S.S.S.SSS.S.S.S.",
        "..SSSSSSSSSSSSSSS.",
        "..SSSSSSdddSSSSSS.",
        "..SSSSSdddddSSSSS.",
        "..SSSSSdddddSSSSS.",
        ".AAAAAAAAAAAAAAAAA",
    ]).map((r) => r.replace(/^(.{0,8})F/, "$1F")), { S: PLZ.sand, D: PLZ.woodD, F: "#6a4a2b", A: PLZ.sandD }), { shine: [[3, 4]] });
} });
RYS.push({ id: "kolo", n: "Koło ratunkowe", v: 1, draw() {
    const P = PX.canvas();
    P.ell(10, 10, 8, 8, PLZ.red);
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        if (!P.g[y][x]) continue;
        const a = Math.atan2(y - 10, x - 10) + Math.PI;
        if (Math.floor((a + Math.PI / 4) / (Math.PI / 2)) % 2 === 0) P.set(x, y, C.W);
    }
    P.ell(10, 10, 4, 4, null);
    return PX.finish(P, { shine: [[5, 4]] });
} });
RYS.push({ id: "skrzynia", n: "Skrzynia skarbów", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "....g..g.g..g....",
        "...GGGGGGGGGGG...",
        "..GgGGgGGgGGgGG..",
        ".WWWWWWWWWWWWWWW.",
        ".WOWWWWWWWWWWWOW.",
        ".WOWWWWWWWWWWWOW.",
        ".OOOOOOOLLOOOOOO.",
        ".WOWWWWLkkLWWWOW.",
        ".WOWWWWLLLLWWWOW.",
        ".WOWWWWWWWWWWWOW.",
        ".WOWWWWWWWWWWWOW.",
        ".OOOOOOOOOOOOOOO.",
    ]), { G: PLZ.gold, W: PLZ.wood, O: PLZ.goldD, L: PLZ.gold, K: C.K }), { shine: [[4, 1], [3, 4]] });
} });
// zamek v2: trzy osobne wieże z blankami (środkowa wyższa, z flagą), mur niżej, brama, okienka
RYS.push({ id: "zamek", n: "Zamek z piasku", v: 2, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".........RRR.....",
        "........kRRRR....",
        "........k........",
        "......S.S.S......",
        "......SSSSS......",
        "......SSdSS......",
        "S.S.S.SSdSS.S.S.S",
        "SSSSS.SSSSS.SSSSS",
        "SSdSS.SSSSS.SSdSS",
        "SSdSS.SSSSS.SSdSS",
        "SSSSSSSSSSSSSSSSS",
        "SSSSSSSdddSSSSSSS",
        "SSSSSSdddddSSSSSS",
        "SSSSSSdddddSSSSSS",
        "AAAAAAAAAAAAAAAAA",
    ]), { S: PLZ.sand, D: PLZ.woodD, R: PLZ.red, K: "#6a4a2b", A: PLZ.sandD }), { shine: [[7, 4], [1, 7]] });
} });
// piłka v2: paski zakrzywione jak na kuli (od bieguna do bieguna), biała czapeczka na górze
RYS.push({ id: "pilka", n: "Piłka plażowa", v: 2, draw() {
    const P = PX.canvas(), cols = [PLZ.red, C.W, PLZ.blue, PLZ.yel, C.W, PLZ.grn];
    const cx = 10, cy = 10, r = 7.5;
    P.ell(cx, cy, r, r, C.W);
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        if (!P.g[y][x]) continue;
        const w = Math.sqrt(Math.max(0.01, r * r - (y - cy) * (y - cy)));
        const t = Math.asin(Math.max(-1, Math.min(1, (x - cx) / w)));      // -π/2..π/2 wzdłuż szerokości
        P.set(x, y, cols[Math.min(5, Math.floor((t + Math.PI / 2) / (Math.PI / 6)))]);
    }
    P.ell(cx, cy - 6.5, 1.6, 1.1, C.W);
    return PX.finish(P, { shine: [[6, 6]] });
} });
// lody v2: wafel w ciemniejszą kratkę
RYS.push({ id: "lody", n: "Lody", v: 2, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "......rr.....",
        ".....rrr.....",
        "...PPPPPPP...",
        "..PPPPPPPPP..",
        "..PPPPPPPPP..",
        ".MMPPPPPPPMM.",
        "MMMMMMMMMMMMM",
        "MMMMMMMMMMMMM",
        ".MMMMMMMMMMM.",
        ".CCdCCCdCCCC.",
        "..CCdCdCCdC..",
        "..CCCdCCCdC..",
        "...CdCdCdC...",
        "...dCCCdCC...",
        "....CdCdC....",
        ".....CdC.....",
        "......C......",
    ]), { R: PLZ.red, P: PLZ.pink, M: PLZ.mint, C: PLZ.cone, D: PLZ.coneD }), { shine: [[4, 3], [2, 6]] });
} });
// piłka v3: 4 równe pasy (czerwony, biały, niebieski, żółty) wygięte wzdłuż kuli, biała czapeczka
RYS.push({ id: "pilka", n: "Piłka plażowa", v: 3, draw() {
    const P = PX.canvas(), cols = [PLZ.red, C.W, PLZ.blue, PLZ.yel];
    const cx = 10, cy = 10, r = 7.5;
    P.ell(cx, cy, r, r, C.W);
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        if (!P.g[y][x]) continue;
        const w = Math.sqrt(Math.max(0.01, r * r - (y - cy) * (y - cy))) + 0.5;
        const u = (x - cx) / w;                                   // -1..1 w każdym wierszu
        P.set(x, y, cols[Math.max(0, Math.min(3, Math.floor((u + 1) * 2)))]);
    }
    P.ell(cx, cy - 6.6, 1.6, 1.1, C.W);
    return PX.finish(P, { shine: [[6, 6]] });
} });
// Plaża v2: łopatka z długim trzonkiem 2 px i uchwytem „T”, szufelka spiczasta; wiaderko z grubszym pałąkiem
RYS.push({ id: "lopatka", n: "Łopatka", v: 2, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".YYYYYYY.",
        ".YYYYYYY.",
                "...YYY...",
        "...YYY...",
        "...YYY...",
        "...YYY...",
        "..BBBBB..",
        ".BBBBBBB.",
        "BBBBBBBBB",
        "BBBdddBBB",
        "BBBdddBBB",
        "BBBBdBBBB",
        ".BBBBBBB.",
        "..BBBBB..",
        "...BBB...",
        "....B....",
    ]), { Y: PLZ.yel, B: PLZ.blue, D: PLZ.blueD }), { shine: [[7, 10]] });
} });
RYS.push({ id: "wiaderko", n: "Wiaderko", v: 2, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "....hhhhhhhhh....",
        "...hh.......hh...",
        "..hh.........hh..",
        "..h...........h..",
        ".LLLLLLLLLLLLLLL.",
        ".LLLLLLLLLLLLLLL.",
        "..RRRRRRRRRRRRR..",
        "..RRRRRRyRRRRRR..",
        "..RRRRRyyyRRRRR..",
        "...RRyyyyyyyRR...",
        "...RRRRyyyRRRR...",
        "...RRRyyRyyRRR...",
        "....RRRRRRRRR....",
        "....RRRRRRRRR....",
    ]), { H: "#8a8f99", L: PLZ.redL, R: PLZ.red, Y: PLZ.yel }), { shine: [[4, 7]] });
} });
// łopatka v3: ukośnie (uchwyt prawa góra, szufelka lewy dół) — pionowa czytała się jak buteleczka
RYS.push({ id: "lopatka", n: "Łopatka", v: 3, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "..................",
        "...............YY.",
        "..............YYYY",
        ".............YYYY.",
        "............YYYY..",
        "...........YYY....",
        "..........YYY.....",
        ".........YYY......",
        "........YYY.......",
        "...BBBBYYY........",
        "..BBBBBBY.........",
        ".BBBBBBBB.........",
        ".BBBddBBB.........",
        ".BBddBBBB.........",
        ".BdBBBBBB.........",
        ".BBBBBBB..........",
        ".BBBBBB...........",
        ".BBBB.............",
    ]), { Y: PLZ.yel, B: PLZ.blue, D: PLZ.blueD }), { shine: [[4, 12]] });
} });

// ════ v1.26: poprawki „dziwnych” rysunków i więcej powietrza (rysunek maks. ~15–16 px, z konturem ≤ 18) ════
RYS.push({ id: "rybka", n: "Rybka", v: 2, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "....FFFF........",
        "...OOOOOOO....FF",
        "..OOOOOOSSO..FFF",
        ".OwkOOOOSSOOOFFF",
        "OOkkOOOOSSOOOFFF",
        "dOOOOOOOSSOOOFFF",
        ".OOOOOOOSSOOOFFF",
        "..OOOOOOSSO..FFF",
        "...OOOOOOO....FF",
        ".....FFF........",
    ]), { O: "#ff9a3c", F: "#ff7a1a", S: "#fff3e0", D: "#7a3500", W: C.W, K: C.K }), { shine: [[5, 2]] });
} });
RYS.push({ id: "rozgwiazda", n: "Rozgwiazda", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        ".........RR",
        ".........RR",
        "........RRR",
        "........RRR",
        "...RRRRRRRR",
        "....RRRRRRR",
        ".....RRwkRR",
        "......RkkRR",
        "......RRRRd",
        ".....RRRRRR",
        ".....RRRRRR",
        "....RRRR...",
        "....RRR....",
        "...RRR.....",
        "...RR......",
    ], { R: "#ff7f6b", D: "#b8402e", W: C.W, K: C.K }), { shine: [[9, 1], [12, 6]] });
} });
RYS.push({ id: "muszelka", n: "Muszelka", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        ".......PPPP",
        ".....PPPPPP",
        "....PPdPPdP",
        "...PPPdPPdP",
        "...PPPdPPdP",
        "...PPPdPPdP",
        "....PPPdPdP",
        ".....PPPdPd",
        "......PPPPP",
        "........PPP",
        ".......PPPP",
        ".......PPPP",
    ], { P: "#ffb6c8", D: "#e0708e", W: C.W, K: C.K }), { shine: [[8, 1]] });
} });
RYS.push({ id: "krab", n: "Krab", v: 12, draw() {
    return PX.finish(PX.canvas().map([
        "...R.R.....",
        "...RRR.wk..",
        "...RR...d..",
        "....RR..d..",
        ".....RRRRRR",
        "....RRRRRRR",
        "...DRRRRRRR",
        "....RRRRRRR",
        "...DRRRRdRR",
        "....RRRRRdd",
        "...D.RRRRRR",
        "......RRRRR",
    ], { R: C.red, D: C.redD, W: C.W, K: C.K }), { shine: [[6, 5], [7, 5, C.redL]] });
} });
RYS.push({ id: "konik", n: "Konik morski", v: 6, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "....YYY........",
        "...YYYYY.......",
        "..YYwkYYY......",
        "..YYkkYYYYYYYY.",
        "..YYYYYYYYYYYY.",
        "...YYYYY.......",
        "...YYYYB.......",
        ".OOYYYYBB......",
        "OOOYYYYBBB.....",
        ".OOYYYYBBB.....",
        "...YYYYBBB.....",
        "...YYYYBB......",
        "....YYYB.......",
        ".....YYY.......",
        "..YY..YY.......",
        ".YYY..YY.......",
        ".YY..YYY.......",
        "..YYYYY........",
    ]), { Y: C.yel, B: C.yelL, O: C.org, W: C.W, K: C.K }), { shine: [[5, 1]] });
} });
RYS.push({ id: "zolw", n: "Żółw", v: 4, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "....GGGGG.......",
        "...GGdGdGG..SSS.",
        "..GGdGGGdGG.SSSS",
        ".GGdGGGGGdGGSwkS",
        ".GdGGGGGGGdGSkkS",
        ".GGdddddddGGSSS.",
        ".LLLLLLLLLLLSS..",
        "..LLLLLLLLLL....",
        "..SS......SS....",
        "..SS......SS....",
    ]), { G: C.grn, D: C.grnD, L: C.grnL, S: C.skin, W: C.W, K: C.K }), { shine: [[5, 0]] });
} });
RYS.push({ id: "osmiornica", n: "Ośmiornica", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        ".......MMMM",
        ".....MMMMMM",
        "....MMMMMMM",
        "...MMMMMMMM",
        "...MMMMMMMM",
        "...MMwkMMMM",
        "...MMkkMMMM",
        "...MpMMMMMM",
        "...MMMMMdMM",
        "...MMMMMMdd",
        "...MMMMMMMM",
        "...MM..MM..",
        "..MM...MM..",
        "..M.....MM.",
    ], { M: "#a46be0", D: "#4a1f7a", W: C.W, K: C.K, P: "#ffb3c6" }), { shine: [[6, 1], [5, 5], [14, 5]] });
} });
RYS.push({ id: "szyszka", n: "Szyszka", v: 4, draw() {
    const P = PX.canvas(), cx = 10, cy = 11;
    P.ell(cx, cy, 5.2, 7.2, LAS.br);
    // łuski: rzędy po 2 px, przesunięte co rząd; jasny środek, ciemny dół łuski
    for (let y = 4; y < 19; y++) for (let x = 4; x < 17; x++) {
        if (!P.g[y][x]) continue;
        const row = Math.floor((y - 4) / 2), off = row % 2 ? 1 : 0, sx = (x + off) % 3;
        if ((y - 4) % 2 === 1 || sx === 0) P.set(x, y, LAS.brD, 1);
        else P.set(x, y, LAS.brL);
    }
    P.rect(10, 2, 1, 2, LAS.brD).set(9, 3, LAS.brD);
    return PX.finish(P, { shine: [[7, 6]] });
} });
RYS.push({ id: "wiewiorka", n: "Wiewiórka", v: 6, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".T.....T...TTT..",
        ".TT...TT..TTTTT.",
        ".TTTTTTT.TTTTTTT",
        "TTTTTTTTT.TTLLTT",
        "TTwkTwkTT.TLLTTT",
        "TpkkTkkpT..TTTTT",
        ".LLLkLLL...TTTTT",
        "..LLLLL....TTTT.",
        "...TTT....TTTT..",
        "..TLLLT..TTTT...",
        ".TTLLLTTTTTT....",
        ".TTLLLTTTTT.....",
        ".TTLLLTTTT......",
        "..TLLLTT........",
        "..dd..dd........",
    ]), { T: LAS2.sq, L: LAS2.sqL, K: C.K, P: LAS.pk, D: "#7a3a16", W: C.W }), { shine: [[11, 1]] });
} });
RYS.push({ id: "sarna", n: "Sarenka", v: 4, draw() {
    return PX.finish(PX.canvas().map([
        ".EE........",
        ".EpE.......",
        "..EpE..EEEE",
        "...EEEEEEEE",
        "....EEEEEEE",
        "....EwkEEEE",
        "....EkkEEEE",
        "....pECCCCC",
        "......CCCkk",
        ".......CCCC",
        "........EEE",
        ".......EEEE",
        "......EEwEE",
        "......EEEEw",
        "......EwEEE",
        "......EE...",
        "......EE...",
        "......dd...",
    ], { E: LAS2.deer, C: LAS.cr, W: C.W, K: C.K, P: LAS.pk, D: LAS.brD }), { shine: [[5, 5], [14, 5], [8, 3]] });
} });
RYS.push({ id: "grzyb", n: "Grzybek", v: 2, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".....RRRRR.....",
        "..RRRwwRRRRRR..",
        ".RRRRwwRRRRwwR.",
        "RRwwRRRRRRRwwRR",
        "RRwwRRRRwwRRRRR",
        "RRRRRRRRwwRRRRR",
        "...............",
        "....CCCCCCC....",
        "...CCkCCCkCC...",
        "...CCkCCCkCC...",
        "...CpCCCCCpC...",
        "...CCCCCCCCC...",
        "....CCCCCCC....",
    ]), { R: LAS.rd, C: LAS.cr, W: C.W, K: C.K, P: LAS.pk }), { shine: [[8, 1]] });
} });
RYS.push({ id: "pilka", n: "Piłka plażowa", v: 4, draw() {
    const P = PX.canvas(), cx = 10, cy = 10, r = 7, px = 10, py = 5;
    const cols = [PLZ.red, C.W, PLZ.blue, C.W, PLZ.yel];
    P.ell(cx, cy, r, r, C.W);
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        if (!P.g[y][x]) continue;
        const dx = x - px, dy = (y - py) * 1.3;
        if (dx * dx + dy * dy <= 2.3) { P.set(x, y, C.W); continue; }
        const a = Math.atan2(dx, Math.max(dy, 0.01)) * 180 / Math.PI;   // -90..90
        P.set(x, y, cols[Math.max(0, Math.min(4, Math.floor((a + 90) / 36)))]);
    }
    return PX.finish(P, { shine: [[7, 6]] });
} });
RYS.push({ id: "konik", n: "Konik morski (ryjek prosto, grzebień)", v: 7, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...YYYY.......",
        "..YYYYYY......",
        "..YwkYYYY.....",
        "..YkkYYYYYY...",
        "..YYYYYYYYYYY.",
        "...YYYY...YYYY",
        "...YYYY.......",
        "...YYYYB......",
        "..YYYYYBB.....",
        "...YYYYBBB....",
        "..YYYYYBBB....",
        "...YYYYBB.....",
        "...YYYYB......",
        ".....YYY......",
        "..YY..YY......",
        ".YYY..YY......",
        ".YY..YYY......",
        "..YYYYY.......",
    ]), { Y: "#ffb732", B: C.yelL, W: C.W, K: C.K }), { shine: [[4, 1]] });
} });
RYS.push({ id: "konik", n: "Konik morski (ryjek w dół)", v: 8, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...YYYY.......",
        "..YYYYYY......",
        "..YwkYYYY.....",
        "..YkkYYYYY....",
        "..YYYYYYYYY...",
        "...YYYY.YYYY..",
        "...YYYY...YYY.",
        "...YYYYB...YY.",
        "..YYYYYBB.....",
        "...YYYYBBB....",
        "..YYYYYBBB....",
        "...YYYYBB.....",
        "...YYYYB......",
        ".....YYY......",
        "..YY..YY......",
        ".YYY..YY......",
        ".YY..YYY......",
        "..YYYYY.......",
    ]), { Y: "#ffb732", B: C.yelL, W: C.W, K: C.K }), { shine: [[4, 1]] });
} });
RYS.push({ id: "pilka", n: "Piłka plażowa (kula 3D)", v: 5, draw() {
    const P = PX.canvas(), cx = 10, cy = 10, r = 7, t = -0.6;
    const cols = [C.W, PLZ.red, PLZ.yel, PLZ.blue, C.W, PLZ.red, PLZ.yel, PLZ.blue];
    P.ell(cx, cy, r + 0.3, r + 0.3, C.W);
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        if (!P.g[y][x]) continue;
        const u = (x - cx) / (r + 0.5), v = (y - cy) / (r + 0.5), z = Math.sqrt(Math.max(0, 1 - u * u - v * v));
        // obrót wokół osi X: biegun północny wychyla się do widza (u góry)
        const yy = v * Math.cos(t) + z * Math.sin(t), zz = -v * Math.sin(t) + z * Math.cos(t);
        if (yy > 0.8) { P.set(x, y, C.W); continue; }               // biała czapeczka na biegunie
        const lon = Math.atan2(u, zz) + Math.PI + 0.62;
        P.set(x, y, cols[Math.floor(lon / (Math.PI / 4)) % 8]);
    }
    return PX.finish(P, { shine: [[6, 6]] });
} });

// ════ BIOM NA WODZIE (v1.26) — zwierzęta przodem albo z boku jak w biomie, rzeczy z powietrzem ════
const NW = { lil: "#ff9fc0", lilD: "#e0708e", pad: "#4caf50", padL: "#8bd06a", yel: "#ffd23f", duck: "#ffd23f", beak: "#ff9f43",
    frog: "#6cc35a", frogL: "#c8ec9a", wood: "#a0643a", woodL: "#d9a066", blue: "#2f8fe0", navy: "#2b4f8a", red: "#e8483e",
    beaver: "#a0643a", beaverL: "#e8bf86", W: C.W, K: C.K, P: "#ffb3c6", gray: "#9aa7b4" };
RYS.push({ id: "lilia", n: "Lilia wodna", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "..........P",
        ".........PP",
        ".....P..PPP",
        ".....PPPPPP",
        "......PPPYY",
        "......PPPYY",
        "...LLLPPPPP",
        "..LLLLLLLLL",
        "..LLLLLLLLL",
        "...LLLLLLLL",
        ".....LLLLLL",
    ], { P: NW.lil, Y: NW.yel, L: NW.pad }), { shine: [[8, 3]] });
} });
RYS.push({ id: "kaczka", n: "Kaczuszka", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...YYY..........",
        "..YYYYY.........",
        "..YwkYY.........",
        "OOYkkYY.........",
        "OOYYYYY.........",
        "..YYYYY...YY....",
        "..YYYYYYYYYY....",
        ".YYYYYYYYYYY....",
        ".YYYYYddddYY....",
        ".YYYYYYdddYY....",
        "..YYYYYYYYY.....",
        "....YYYYYY......",
    ]), { Y: NW.duck, O: NW.beak, D: "#e0a800", W: C.W, K: C.K }), { shine: [[3, 1], [3, 6]] });
} });
RYS.push({ id: "zabka", n: "Żabka", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "....GGG....",
        "...GwkG....",
        "...GkkGGGGG",
        "...GGGGGGGG",
        "...GpGGGGGG",
        "....GdGGGGG",
        "....GGddddd",
        ".....GGGGGG",
        "....GGLLLLL",
        "...GGGLLLLL",
        "...GGGLLLLL",
        "...GG..GG..",
    ], { G: NW.frog, L: NW.frogL, W: C.W, K: C.K, P: NW.P, D: "#2e7d34" }), { shine: [[4, 1], [15, 1], [6, 3]] });
} });
RYS.push({ id: "lodka", n: "Łódka", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "............OO.",
        "...........OO..",
        "..........OO...",
        "RRRRRRRRRROORRR",
        "WWWWWWWWWOOWWWW",
        ".WWWWWWWWWWWWW.",
        ".BBBBBBBBBBBBB.",
        "..BBBBBBBBBBB..",
        "...BBBBBBBBB...",
    ]), { R: NW.wood, O: NW.woodL, W: C.W, B: NW.blue }), { shine: [[2, 6]] });
} });
RYS.push({ id: "zaglowka", n: "Żaglówka", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".......mW.......",
        ".......mWW......",
        "......RmWWW.....",
        ".....RRmWWWW....",
        "....RRRmWWWWW...",
        "...RRRRmWWWWWW..",
        "..RRRRRmWWWWWWW.",
        ".......m........",
        "BBBBBBBBBBBBBBBB",
        ".BBBBBBBBBBBBBB.",
        "..BBBBBBBBBBBB..",
    ]), { R: NW.red, W: C.W, M: "#6a4a2b", B: NW.wood }), { shine: [[2, 8]] });
} });
RYS.push({ id: "bobr", n: "Bóbr", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "...BB......",
        "...BBBBBBBB",
        "...BBBBBBBB",
        "...BBwkBBBB",
        "...BBkkBBBB",
        "...BpBLLLLL",
        "....BLLLLkk",
        "....BLLLLLw",
        ".....BBBBww",
        "....BBBBBBB",
        "...BBBLLLLL",
        "...BBBLLLLL",
        "....BBBBBBB",
        "....dd....d",
    ], { B: NW.beaver, L: NW.beaverL, W: C.W, K: C.K, P: NW.P, D: "#5a3418" }), { shine: [[5, 3], [14, 3], [4, 1]] });
} });
RYS.push({ id: "labedz", n: "Łabędź", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...WWW..........",
        "..WWWWW.........",
        "OOWkkWW.........",
        "OOWkkWW.........",
        "....WWW.........",
        "....WWW.........",
        "...WWW..........",
        "..WWW.....WW....",
        "..WWWW..WWWW....",
        "..WWWWWWWggWWWW.",
        "..WWWWWWWWggWWWW",
        "...WWWWWWWWWWWW.",
        ".....WWWWWWWW...",
    ]), { W: C.W, O: NW.beak, K: C.K, G: "#cfe2ee" }), {});
} });
RYS.push({ id: "statek", n: "Statek", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".........RR.....",
        ".........RR.....",
        ".........kk.....",
        "....WWWWWWWWW...",
        "....WbWWbWWbW...",
        "....WWWWWWWWW...",
        "NNNNNNNNNNNNNNNN",
        "NNwNNNwNNNwNNNNN",
        ".RRRRRRRRRRRRRR.",
        "..RRRRRRRRRRRR..",
    ]), { R: NW.red, W: C.W, B: "#68b6ef", N: NW.navy, K: C.K }), { shine: [[10, 0]] });
} });

// ════ BIOM POWIETRZE (v1.26) ════
const PWZ = { sky: "#68b6ef", red: "#e8483e", yel: "#ffd23f", org: "#ff9f43", grn: "#4caf50", blue: "#2f8fe0", vio: "#9b6bd8",
    pink: "#ff8fb1", bird: "#5aa7e0", birdL: "#e4f3ff", wood: "#a0643a", W: C.W, K: C.K, P: "#ffb3c6" };
RYS.push({ id: "chmurka", n: "Chmurka", v: 1, draw() {
    const P = PX.canvas();
    P.ell(6, 11, 3.6, 3.2, C.W).ell(10, 8.5, 4.6, 4.6, C.W).ell(14.5, 10.5, 3.4, 3.2, C.W).rect(4, 11, 13, 3, C.W);
    P.pts([[8, 9], [8, 10], [12, 9], [12, 10]], C.K, 1).pts([[7, 11], [13, 11]], PWZ.P, 1).pts([[9, 12], [10, 12], [11, 12]], "#c8607a", 1);
    return PX.finish(P, {});
} });
RYS.push({ id: "biedronka", n: "Biedronka", v: 1, draw() {
    const P = PX.canvas();
    P.ell(10, 11, 6.2, 6, PWZ.red);
    P.ell(10, 5.6, 3.6, 2.6, C.K);
    for (let y = 6; y < 18; y++) P.set(10, y, C.K, 1);
    [[7, 9], [13, 9], [6, 13], [14, 13], [8, 15], [12, 15]].forEach(([x, y]) => P.rect(x, y, 2, 2, C.K).flat.add(y * 21 + x));
    P.pts([[8, 5], [12, 5]], C.W, 1);
    return PX.finish(P, { shine: [[6, 8]] });
} });
RYS.push({ id: "motylek", n: "Motylek", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "...........",
        "..PPP....k.",
        ".PPPPP...k.",
        ".PPyyPP..KK",
        ".PPyyPPP.KK",
        "..PPPPPPPKK",
        "...PPPPPPKK",
        "....VVVVVKK",
        "...VVVVVVKK",
        "...VVyyVVKK",
        "....VVVV.KK",
        ".........K.",
    ], { P: PWZ.pink, V: PWZ.vio, Y: PWZ.yel, K: "#4a3060" }), { shine: [[3, 2], [16, 2]] });
} });
RYS.push({ id: "ptaszek", n: "Ptaszek", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "......BBBB......",
        ".....BBBBBB.....",
        "....BBBBBwkB....",
        "B...BBBBBkkBOO..",
        "BB..BBBBBBBBOO..",
        "BBBBBDDDBBBB....",
        ".BBBDDDDBLLL....",
        "..BBBDDDLLLL....",
        "...BBBBLLLL.....",
        ".....BBBBB......",
        "......o.o.......",
    ]), { B: PWZ.bird, D: "#3f88c8", L: PWZ.birdL, W: C.W, K: C.K, O: PWZ.org }), { shine: [[7, 1]] });
} });
RYS.push({ id: "balon", n: "Balon", v: 1, draw() {
    const P = PX.canvas(), cols = [PWZ.red, PWZ.yel, PWZ.blue, PWZ.yel, PWZ.red];
    P.ell(10, 7, 6.3, 6.4, PWZ.red);
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) if (P.g[y][x]) {
        const w = Math.sqrt(Math.max(0.01, 41 - (y - 7) * (y - 7))) + 0.5, u = (x - 10) / w;
        P.set(x, y, cols[Math.max(0, Math.min(4, Math.floor((u + 1) * 2.5)))]);
    }
    P.rect(8, 13, 5, 1, PWZ.red).rect(9, 14, 3, 1, PWZ.red);
    P.set(8, 15, "#6a4a2b", 1).set(12, 15, "#6a4a2b", 1).set(8, 16, "#6a4a2b", 1).set(12, 16, "#6a4a2b", 1);
    P.rect(8, 17, 5, 3, PWZ.wood);
    return PX.finish(P, { shine: [[7, 3]] });
} });
RYS.push({ id: "latawiec", n: "Latawiec", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".........R......",
        "........RRY.....",
        ".......RRRYY....",
        "......RRRRYYY...",
        ".....RRRRRYYYY..",
        "......BBBBGGG...",
        ".......BBBGG....",
        "........BBG.....",
        ".........B......",
        "........m.......",
        ".......m........",
        "......PP........",
        ".....m..........",
        "....m...........",
        "..PP............",
    ]), { R: PWZ.red, Y: PWZ.yel, B: PWZ.blue, G: PWZ.grn, M: "#6a4a2b", P: PWZ.pink }), { shine: [[8, 2]] });
} });
RYS.push({ id: "samolot", n: "Samolot", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "..RR............",
        "..RRR...........",
        "..RRRR..........",
        "..RRRRRRRRRRRR..",
        "..RRRRRRRbbRRRRY",
        "...RRRRRRRRRRRRY",
        "....RRRRRRRRRR.Y",
        "......WWWWW.....",
        ".....WWWWW......",
    ]), { R: PWZ.red, W: "#f2f2f2", B: "#68b6ef", Y: "#6a4a2b" }), { shine: [[4, 3]] });
} });
RYS.push({ id: "tecza", n: "Tęcza", v: 1, draw() {
    const P = PX.canvas(), cols = [PWZ.red, PWZ.org, PWZ.yel, PWZ.grn, PWZ.blue];
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        const d = Math.hypot(x - 10, (y - 13) * 1.05);
        if (y <= 13 && d <= 8.6 && d > 3.6) P.set(x, y, cols[Math.min(4, Math.floor((8.6 - d)))]);
    }
    P.ell(3.5, 14, 2.6, 2, C.W).ell(16.5, 14, 2.6, 2, C.W).rect(1, 14, 6, 2, C.W).rect(14, 14, 6, 2, C.W);
    return PX.finish(P, { band: false });
} });

// ════ BIOM BOISKO (v1.26) ════
const BSK = { gold: "#ffcf3f", goldD: "#c9861a", silver: "#c9d3dc", red: "#e8483e", blue: "#2f8fe0", org: "#f08a30", grn: "#4caf50", W: C.W, K: C.K };
RYS.push({ id: "pilkan", n: "Piłka", v: 1, draw() {
    const P = PX.canvas();
    P.ell(10, 10, 7.3, 7.3, C.W);
    const pent = (x, y) => P.pts([[x, y], [x + 1, y], [x - 1, y + 1], [x, y + 1], [x + 1, y + 1], [x + 2, y + 1], [x, y + 2], [x + 1, y + 2]], "#2a2a2a", 1);
    pent(9, 8); pent(4, 6); pent(14, 6); pent(5, 13); pent(13, 13); pent(9, 3);
    return PX.finish(P, { shine: [[7, 5]] });
} });
RYS.push({ id: "gwizdek", n: "Gwizdek", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...rrr..........",
        "..r...r.........",
        "..r...r.........",
        "...r..r.........",
        "......SSSSSSSSS.",
        ".....SSSSSSSSSS.",
        "....SSSSSkSSSSS.",
        "....SSSSSSS.....",
        "....SSSSSSS.....",
        ".....SSSSS......",
    ]), { S: BSK.silver, R: BSK.red, K: "#4a5560" }), { shine: [[6, 5]] });
} });
RYS.push({ id: "skakanka", n: "Skakanka", v: 1, draw() {
    const P = PX.canvas();
    P.rect(3, 3, 3, 6, BSK.red).rect(15, 3, 3, 6, BSK.blue);
    for (let x = 4; x <= 16; x++) { const y = Math.round(9 + Math.sin(((x - 4) / 12) * Math.PI) * 8); P.set(x, y, BSK.org); P.set(x, y + 1, BSK.org); }
    P.set(4, 9, BSK.org).set(16, 9, BSK.org);
    return PX.finish(P, { shine: [[3, 3], [15, 3]] });
} });
RYS.push({ id: "kosz", n: "Piłka do kosza", v: 1, draw() {
    const P = PX.canvas();
    P.ell(10, 10, 7.3, 7.3, BSK.org);
    for (let i = 3; i <= 17; i++) { P.set(10, i, "#7a3a16", 1); P.set(i, 10, "#7a3a16", 1); }
    for (let y = 4; y <= 16; y++) { const dx = Math.round(Math.sqrt(Math.max(0, 30 - (y - 10) * (y - 10))) * 0.75); P.set(10 - dx - 2, y, "#7a3a16", 1).set(10 + dx + 2, y, "#7a3a16", 1); }
    return PX.finish(P, { shine: [[6, 5]] });
} });
RYS.push({ id: "hulajnoga", n: "Hulajnoga", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...HHHH........",
        ".....B.........",
        ".....B.........",
        "......B........",
        "......B........",
        ".......B.......",
        ".......B.......",
        "........BBBBBBB",
        "........BBBBBBB",
        ".......kk....kk",
        "......kkkk..kkkk",
        "......kkkk..kkkk",
        ".......kk....kk",
    ]), { H: "#2a2a2a", B: BSK.blue, K: "#3a3a3a" }), { shine: [[9, 7]] });
} });
RYS.push({ id: "rower", n: "Rower", v: 1, draw() {
    const P = PX.canvas(), ring = (cx, cy) => { for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) { const d = Math.hypot(x - cx, y - cy); if (d <= 3.6 && d > 2.4) P.set(x, y, "#3a3a3a", 1); } P.set(cx, cy, BSK.silver, 1); };
    ring(5, 13); ring(15, 13);
    P.line(5, 13, 9, 8, BSK.red).line(9, 8, 14, 8, BSK.red).line(14, 8, 15, 13, BSK.red).line(9, 8, 10, 13, BSK.red).line(10, 13, 5, 13, BSK.red).line(10, 13, 14, 8, BSK.red);
    P.rect(7, 6, 3, 1, "#2a2a2a").line(14, 8, 13, 5, BSK.red).rect(12, 4, 3, 1, "#2a2a2a");
    return PX.finish(P, {});
} });
RYS.push({ id: "medal", n: "Medal", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "...RR...BB.",
        "....RR.BB..",
        ".....RRB...",
        "......BRR..",
        ".......YYYY",
        "......YYYYY",
        ".....YYYYDY",
        ".....YYYDDD",
        ".....YYYYDY",
        "......YYYYY",
        ".......YYYY",
    ].map((r) => r.slice(0, 11)), { R: BSK.red, B: BSK.blue, Y: BSK.gold, D: "#fff2a8" }), { shine: [[7, 5]] });
} });
RYS.push({ id: "puchar", n: "Puchar", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "...YYYYYYYY",
        "..YYYYYYYYY",
        ".YY.YYYYYYY",
        ".Y..YYYYYYY",
        ".YY.YYYYYYY",
        "..YYYYYYYYY",
        ".....YYYYYY",
        ".......YYYY",
        "........YYY",
        "........YYY",
        "......BBBBB",
        ".....BBBBBB",
    ], { Y: BSK.gold, B: "#a0643a" }), { shine: [[5, 1], [6, 2]] });
} });
// v1.26 poprawki nowych: hulajnoga (kierownica z przodu), samolot, medal, piłka, bóbr, łódka
RYS.push({ id: "hulajnoga", n: "Hulajnoga", v: 2, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "..........HHHHH",
        "............BB.",
        "............BB.",
        "............BB.",
        "...........BB..",
        "...........BB..",
        "...........BB..",
        "..........BB...",
        "BBBBBBBBBBBB...",
        "BBBBBBBBBBBB...",
        ".kk......kk....",
        "kkkk....kkkk...",
        "kkkk....kkkk...",
        ".kk......kk....",
    ]), { H: "#2a2a2a", B: BSK.blue, K: "#3a3a3a" }), { shine: [[1, 8]] });
} });
RYS.push({ id: "samolot", n: "Samolot", v: 2, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".RR..............",
        ".RRR.............",
        ".RRRR............",
        ".RRRRRRRRRRRRR...",
        "RRRRRRRRRRbbbRRRY",
        "RRRRRRRRRRRRRRRRY",
        ".RRRRRDDDDRRRRR.Y",
        ".....DDDDD.......",
        "....DDDDD........",
    ]), { R: "#f5f5f5", D: PWZ.red, B: "#68b6ef", Y: "#6a4a2b" }), { shine: [[3, 3]] });
} });
RYS.push({ id: "medal", n: "Medal", v: 2, draw() {
    const P = PX.canvas();
    P.line(5, 2, 9, 9, BSK.red).line(6, 2, 10, 9, BSK.red).line(15, 2, 11, 9, BSK.blue).line(14, 2, 10, 9, BSK.blue);
    P.ell(10, 13.5, 4.6, 4.6, BSK.gold);
    P.pts([[10, 11], [9, 12], [10, 12], [11, 12], [8, 13], [9, 13], [10, 13], [11, 13], [12, 13], [9, 14], [10, 14], [11, 14], [9, 15], [11, 15]], "#fff2a8", 1);
    return PX.finish(P, { shine: [[7, 11]] });
} });
RYS.push({ id: "pilkan", n: "Piłka", v: 2, draw() {
    const P = PX.canvas(), D = "#2a2a2a";
    P.ell(10, 10, 7.3, 7.3, C.W);
    P.pts([[9, 8], [10, 8], [11, 8], [8, 9], [9, 9], [10, 9], [11, 9], [12, 9], [9, 10], [10, 10], [11, 10], [9, 11], [11, 11]], D, 1);
    P.pts([[3, 8], [4, 8], [3, 9], [4, 9], [3, 10], [16, 8], [17, 8], [16, 9], [17, 9], [17, 10], [8, 3], [9, 3], [10, 3], [11, 3], [12, 3], [5, 15], [6, 15], [6, 16], [14, 15], [15, 15], [14, 16]], D, 1);
    P.pts([[10, 6], [10, 5], [6, 9], [5, 9], [14, 9], [15, 9], [8, 12], [7, 13], [12, 12], [13, 13]], "#c9d3dc", 1);
    return PX.finish(P, { shine: [[6, 5]] });
} });
RYS.push({ id: "bobr", n: "Bóbr", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        "....BB.....",
        "....BBBBBBB",
        "...BBBBBBBB",
        "..BBBBBBBBB",
        "..BBBwkBBBB",
        "..BBBkkBBBB",
        "..BpBBLLLLL",
        "...BBLLLkkk",
        "...BBLLLLwk",
        "....BBLLLwk",
        ".....BBBBBB",
        "....BBBLLLL",
        "....BBBLLLL",
        ".....dd...d",
    ], { B: NW.beaver, L: NW.beaverL, W: C.W, K: C.K, P: NW.P, D: "#5a3418" }), { shine: [[6, 4], [15, 4], [5, 1]] });
} });
RYS.push({ id: "lodka", n: "Łódka", v: 2, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...............R",
        "RRRRRRRRRRRRRRRR",
        "WWWWWWWWWWWWWWW.",
        "WWWWWWWWWWWWWW..",
        "BBBBBBBBBBBBBB..",
        ".BBBBBBBBBBBB...",
        "..BBBBBBBBBB....",
    ]), { R: NW.wood, W: C.W, B: NW.blue }), { shine: [[1, 4]] });
} });
RYS.push({ id: "lodka", n: "Łódka (dziób w górę, fale)", v: 3, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...............RR",
        "..............RR.",
        "RRRRRRRRRRRRRRRR.",
        "WWWWWWWWWWWWWWWW.",
        ".WWWWWWWWWWWWWW..",
        ".BBBBBBBBBBBBBB..",
        "..BBBBBBBBBBBB...",
        "...BBBBBBBBBB....",
    ]), { R: NW.wood, W: C.W, B: NW.blue }), { shine: [[1, 5]] });
} });
// v1.27: łopatka wg wzoru od autora — pionowa, szeroka szufelka u góry, długi trzonek, kółko z dziurką na końcu
RYS.push({ id: "lopatka", n: "Łopatka (wzór autora)", v: 4, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        ".OOOOOOOO.",
        "..OOOOOO..",
        "...OOOO...",
        "....OO....",
        "....OO....",
        "....OO....",
        "....OO....",
        "....OO....",
        "...OOOO...",
        "..OO..OO..",
        "..OO..OO..",
        "...OOOO...",
    ]), { O: "#f07a30" }), { shine: [[6, 2], [7, 2, "#ffb07a"]] });
} });
RYS.push({ id: "lopatka", n: "Łopatka (wzór autora, prosto)", v: 5, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        "OOOOOOOOOO",
        ".OOOOOOOO.",
        "..OOOOOO..",
        "....OO....",
        "....OO....",
        "....OO....",
        "....OO....",
        "....OO....",
        "....OO....",
        "....OO....",
        "...OOOO...",
        "..OO..OO..",
        "...OOOO...",
    ]), { O: "#f07a30" }), { shine: [[6, 2], [7, 2, "#ffb07a"]] });
} });
// ukośnie: kształt liczony w obróconym układzie (u wzdłuż trzonka, v w poprzek)
RYS.push({ id: "lopatka", n: "Łopatka (wzór autora, ukośnie)", v: 6, draw() {
    const P = PX.canvas(), a = -Math.PI / 4, ca = Math.cos(a), sa = Math.sin(a);
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        const dx = x - 10, dy = y - 10, u = dx * ca - dy * sa, v = dx * sa + dy * ca; // u: od szufelki (-) do kółka (+)
        const scoop = u >= -9.5 && u <= -2.5 && Math.abs(v) <= 4.2 && !(u > -4.5 && Math.abs(v) > 4.2 - (u + 4.5) * 1.4);
        const stick = u > -3 && u <= 5 && Math.abs(v) <= 0.8;
        const ringD = Math.hypot(u - 7.2, v), ring = ringD <= 2.4 && ringD > 0.9;
        if (scoop || stick || ring) P.set(x, y, "#f07a30");
    }
    return PX.finish(P, { shine: [[6, 6]] });
} });
RYS.push({ id: "lopatka", n: "Łopatka (wzór autora, ukośnie, łagodne rogi)", v: 7, draw() {
    const P = PX.canvas(), a = -Math.PI / 4, ca = Math.cos(a), sa = Math.sin(a);
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        const dx = x - 10, dy = y - 10, u = dx * ca - dy * sa, v = dx * sa + dy * ca;
        const scoop = u >= -10 && u <= -3 && Math.abs(v) <= 4.4 && !(u > -5.2 && Math.abs(v) > 4.4 - (u + 5.2) * 1.1);
        const stick = u > -3.5 && u <= 5 && Math.abs(v) <= 1.05;
        const ringD = Math.hypot(u - 7.3, v), ring = ringD <= 2.6 && ringD > 0.9;
        if (scoop || stick || ring) P.set(x, y, "#f07a30");
    }
    return PX.finish(P, { shine: [[5, 7]] });
} });
RYS.push({ id: "lopatka", n: "Łopatka (prosto, prostokątna szufelka)", v: 8, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "OOOOOOOOO",
        "OOOOOOOOO",
        "OOOOOOOOO",
        "OOOOOOOOO",
        "OOOOOOOOO",
        "OOOOOOOOO",
        ".OOOOOOO.",
        "...OOO...",
        "....O....",
        "....O....",
        "....O....",
        "....O....",
        "....O....",
        "...OOO...",
        "..OO.OO..",
        "..OO.OO..",
        "...OOO...",
    ]), { O: "#f07a30" }), { shine: [[6, 2], [7, 2, "#ffb07a"]] });
} });
RYS.push({ id: "lopatka", n: "Łopatka (pochylona 25°)", v: 9, draw() {
    const P = PX.canvas(), a = -0.45, ca = Math.cos(a), sa = Math.sin(a);
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        const dx = x - 10, dy = y - 10, v = dx * ca + dy * sa, u = -dx * sa + dy * ca; // u: wzdłuż (góra -), v: w poprzek
        const scoop = u >= -9.5 && u <= -3.2 && Math.abs(v) <= 4.3 && !(u > -4.6 && Math.abs(v) > 4.3 - (u + 4.6) * 1.5);
        const stick = u > -3.6 && u <= 5.2 && Math.abs(v) <= 0.75;
        const ringD = Math.hypot(u - 7.4, v), ring = ringD <= 2.5 && ringD > 0.9;
        if (scoop || stick || ring) P.set(x, y, "#f07a30");
    }
    return PX.finish(P, { shine: [[7, 3]] });
} });
// v1.28: lilia wodna jako wyraźny kwiat (autor: „niech wygląda jak kwiatek, jakieś płatki”) — 5 szpiczastych płatków rozdzielonych czarną linią, żółty środek, mały liść
RYS.push({ id: "lilia", n: "Lilia wodna (płatki)", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        "..........Q",
        ".........QQ",
        ".....P...QQ",
        ".....PP..QQ",
        ".P...PPP.QQ",
        ".PP..PPP.QQ",
        ".PPP.PPPPQQ",
        "..PPP.PPYYY",
        "...PPPPPPPP",
        "...GGGGGGGG",
        "..GGGGGGGGG",
        "....GGGGGGG",
    ], { P: "#ff8fb1", Q: "#ffc2d6", Y: "#ffd23f", G: "#4caf50" }), { shine: [[10, 2], [6, 4], [15, 4]] });
} });
RYS.push({ id: "lilia", n: "Lilia wodna (płatki, otwarta)", v: 3, draw() {
    return PX.finish(PX.canvas().map([
        "..........Q",
        "......P..QQ",
        "......PP.QQ",
        "..P...PPPQQ",
        "..PP..PPPQQ",
        "..PPP.PPPYY",
        "...PPPPPYYY",
        "PP..PPPPPPP",
        ".PPP.PPPPPP",
        "..GGGGGGGGG",
        ".GGGGGGGGGG",
        "...GGGGGGGG",
    ], { P: "#ff8fb1", Q: "#ffc2d6", Y: "#ffd23f", G: "#4caf50" }), { shine: [[10, 2], [7, 3], [14, 3]] });
} });
// v1.28: skakanka czytelniej — drewniane rączki z kolorowymi końcówkami, rozchylone, sznurek 2 px w szeroką pętlę
RYS.push({ id: "skakanka", n: "Skakanka", v: 2, draw() {
    const P = PX.canvas(), rope = "#ff5d8f";
    for (let i = 0; i <= 40; i++) {
        const t = i / 40, x = 5 + t * 10, y = 7 + Math.sin(t * Math.PI) * 10;
        P.set(Math.round(x), Math.round(y), rope).set(Math.round(x), Math.round(y) + 1, rope);
    }
    // rączki: lewa pochylona w lewo, prawa w prawo
    [[3, 1], [3, 2], [4, 2], [4, 3], [4, 4], [5, 4], [5, 5], [5, 6]].forEach(([x, y]) => P.set(x, y, "#d9a066").set(x + 1, y, "#d9a066"));
    [[16, 1], [16, 2], [15, 2], [15, 3], [15, 4], [14, 4], [14, 5], [14, 6]].forEach(([x, y]) => P.set(x, y, "#d9a066").set(x + 1, y, "#d9a066"));
    P.rect(3, 0, 2, 2, BSK.blue).rect(16, 0, 2, 2, BSK.blue);
    return PX.finish(P, { shine: [[3, 0], [16, 0]] });
} });
RYS.push({ id: "skakanka", n: "Skakanka (okrągła pętla, grube rączki)", v: 3, draw() {
    const P = PX.canvas(), rope = "#ff5d8f";
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        const d = Math.hypot((x - 10) / 7.2, (y - 11.5) / 6.4);
        if (d <= 1.04 && d >= 0.8 && !(y < 9 && x > 6 && x < 14)) P.set(x, y, rope);
    }
    const handle = (x) => { P.rect(x, 1, 3, 6, "#d9a066"); P.rect(x, 1, 3, 2, BSK.blue); P.set(x + 1, 5, "#a8783c", 1); };
    handle(3); handle(15);
    return PX.finish(P, { shine: [[3, 1], [15, 1]] });
} });
// v1.29: zamienniki łódki (autor: „nie mam pojęcia, co to jest”)
RYS.push({ id: "wazka", n: "Ważka", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "........kGG",
        ".........GG",
        "..WWWWW..GG",
        ".WWWWWWW.GG",
        "..WWWWWW.GG",
        ".........GG",
        "...WWWWW.GG",
        "..WWWWWW.GG",
        "...WWWW..DD",
        ".........GG",
        ".........DD",
        ".........GG",
        ".........DD",
        "..........G",
    ], { W: "#bfe6ff", G: "#3fbf8f", D: "#2a8a68", K: C.K }), { shine: [[3, 3], [16, 3]] });
} });
RYS.push({ id: "rybaskok", n: "Skacząca rybka", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...........OO..",
        "..........OOOO.",
        ".........OOwkO.",
        "........OOOkkO.",
        ".......OOOOOOd.",
        "......OOOOOOO..",
        ".....OSOOOOO...",
        "....OOSOOOO....",
        "...OOOSOOO.....",
        "..FFOOOO.......",
        ".FFF.OO........",
        "FFF............",
        "...............",
        ".AA..AAAA..AA..",
        "AAAAAAAAAAAAAAA",
    ]), { O: "#ff9a3c", S: "#fff3e0", F: "#ff7a1a", D: "#7a3500", W: C.W, K: C.K, A: "#68b6ef" }), { shine: [[9, 4]] });
} });
RYS.push({ id: "flaming", n: "Dmuchany flaming", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "..........PP...",
        ".........PPPP..",
        ".........PkPWK.",
        "..........PP.K.",
        "..........PP...",
        ".........PP....",
        ".........PP....",
        "..PPPPPPPPPPP..",
        ".PPPPPPPPPPPPP.",
        "PPPPaaaaaaaPPPP",
        "PPPPaaaaaaaPPPP",
        ".PPPPPPPPPPPPP.",
        "..PPPPPPPPPPP..",
    ]), { P: "#ff8fb1", A: "#8fd0f4", K: C.K, W: C.W }), { shine: [[3, 8], [10, 1]] });
} });
RYS.push({ id: "wazka", n: "Ważka (duże oczy)", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        "........kkG",
        "........kkG",
        ".........GG",
        "..WWWWW..GG",
        ".WWWWWWW.GG",
        "..WWWWWW.GG",
        ".........GG",
        "...WWWWW.GG",
        "..WWWWWW.GG",
        "...WWWW..DD",
        ".........GG",
        ".........DD",
        ".........GG",
        ".........DD",
        "..........G",
    ], { W: "#bfe6ff", G: "#3fbf8f", D: "#2a8a68", K: C.K }), { shine: [[3, 4], [16, 4], [8, 0], [11, 0]] });
} });
// rybka obrócona o kąt (próbkowanie wstecz) nad falą z kropelkami
RYS.push({ id: "rybaskok", n: "Skacząca rybka (obrót)", v: 2, draw() {
    const src = [
        "........FFFF....",
        "FF....OOOOOOO...",
        "FFF..OSSOOOOOO..",
        "FFFOOOSSOOOOkwO.",
        "FFFOOOSSOOOOkkOO",
        "FFFOOOSSOOOOOOOd",
        "FFF..OSSOOOOOOO.",
        "FF....OOOOOOO...",
        "........FFF.....",
    ];
    const pal = { O: "#5aa7e0", S: "#ffb3c6", F: "#3f88c8", D: "#1f4f80", W: C.W, K: C.K };
    const P = PX.canvas(), a = -0.5, ca = Math.cos(a), sa = Math.sin(a), cx = 8, cy = 4.5;
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
        const dx = x - 10, dy = y - 7, sx = Math.round(cx + dx * ca + dy * sa), sy = Math.round(cy - dx * sa + dy * ca);
        const ch = src[sy] && src[sy][sx];
        if (ch && ch !== ".") P.set(x, y, pal[ch.toUpperCase()], ch !== ch.toUpperCase());
    }
    for (let x = 3; x < 18; x++) P.set(x, 17 + (x % 4 === 0 ? -1 : 0), "#68b6ef").set(x, 18, "#68b6ef");
    P.rect(5, 14, 1, 1, "#9fd6ff").rect(15, 14, 1, 1, "#9fd6ff");
    return PX.finish(P, {});
} });
RYS.push({ id: "flaming", n: "Dmuchany flaming (obwarzanek)", v: 2, draw() {
    const P = PX.canvas(), pk = "#ff8fb1";
    P.ell(9, 14.5, 7.4, 3.8, pk).ell(9, 14.2, 3.4, 1.4, "#8fd0f4");
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) if (P.g[y][x] === "#8fd0f4") P.flat.add(y * 21 + x);
    P.rect(13, 6, 2, 6, pk).rect(12, 4, 2, 3, pk);           // szyja
    P.ell(13, 3, 2, 1.8, pk);                                 // głowa
    P.set(13, 2, C.K, 1).rect(15, 3, 2, 1, C.W).set(16, 4, C.K, 1).set(17, 3, C.K, 1); // oko, dziób
    return PX.finish(P, { shine: [[5, 12], [12, 2]] });
} });

// ══ ZIMA (propozycja 2026-12-10): zwierzęta przodem, chibi, ten sam szablon twarzy co Las ══
const ZM = {
    ice: "#8fd0f5", iceD: "#4a9be0", snow: "#ffffff", snowS: "#d6e9f5",
    red: "#e8483e", redD: "#b8322a", cream: "#fff4dc",
    mug: "#3d8ef0", coco: "#8a5a2b", cocoD: "#5a3418",
    navy: "#2b3550", org: "#ff9f43", grey: "#9aa8b8", greyD: "#6f7f92", greyL: "#c4ced9",
    wood: "#c98a4a", woodD: "#8a5a2b", hat: "#3b4f8a", pk: "#ff9fb0",
};
RYS.push({ id: "platek", n: "Płatek śniegu", v: 1, draw() {
    const P = PX.canvas();
    P.rect(9, 3, 3, 15, ZM.ice).rect(3, 9, 15, 3, ZM.ice);           // ramiona: pion i poziom
    for (let i = 5; i <= 15; i++) { P.set(i, i, ZM.ice).set(20 - i, i, ZM.ice); }   // skosy
    for (let i = 5; i <= 14; i++) { P.set(i + 1, i, ZM.ice).set(19 - i, i, ZM.ice); }
    // gałązki „V” na końcach pionu i poziomu
    P.pts([[8, 4], [7, 3], [12, 4], [13, 3], [8, 16], [7, 17], [12, 16], [13, 17], [4, 8], [3, 7], [4, 12], [3, 13], [16, 8], [17, 7], [16, 12], [17, 13]], ZM.ice);
    P.ell(10, 10, 2, 2, ZM.snow);                                    // środek
    P.pts([[10, 10]], ZM.iceD, 1);
    return PX.finish(P, { shine: [[9, 4]] });
} });
RYS.push({ id: "rekawiczka", n: "Rękawiczka", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        ".....RRRRR....",
        "....RRRRRRR...",
        "...RRRRRRRRR..",
        "...RRRRRRRRR..",
        "...RRwRRRwRR..",
        "RR.RRRRRRRRR..",
        "RRRRRRRwRRRR..",
        "RRRRRRRRRRRR..",
        ".RRRRwRRRwRR..",
        "..RRRRRRRRRR..",
        "...RRRRRRRRR..",
        "...RRRRRRRRR..",
        "..WWWWWWWWWWW.",
        "..WsWsWsWsWsW.",
        "..WWWWWWWWWWW.",
    ]), { R: ZM.red, W: ZM.snow, S: ZM.snowS }), { shine: [[6, 2]] });
} });
RYS.push({ id: "kakao", n: "Kubek kakao", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "....W...W.......",
        "...WW..WW.......",
        "...W...W........",
        "...WW..WW.......",
        "....W...W.......",
        "................",
        ".MMMMMMMMMMM....",
        ".MccccwwcccM....",
        ".MMMMMMMMMMMMMM.",
        ".MMMMMMMMMMM..MM",
        ".MMwMMMwMMMM..MM",
        ".MMMMMMMMMMM..MM",
        ".MMMMwMMMwMMMMM.",
        ".MMMMMMMMMMMMM..",
        "..MMMMMMMMMM....",
        "...MMMMMMMM.....",
    ]), { M: ZM.red, C: ZM.coco, W: ZM.snow }), { shine: [[2, 9]] });
} });
RYS.push({ id: "balwanek", n: "Bałwanek", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "...........",
        ".......HHHH",
        ".......HHHH",
        ".......HHHH",
        ".....hhhhhh",
        "......WWWWW",
        ".....WWWWWW",
        ".....WWkkWW",
        ".....WWkkWo",
        ".....WWWWWo",
        "......WWWWW",
        ".....RRRRRR",
        "....WWWWRRR",
        "...WWWWWWWR",
        "...WWWWWWkk",
        "..WWWWWWWWW",
        "..WWWWWWWkk",
        "..WWWWWWWWW",
        "...WWWWWWWW",
        "....WWWWWWW",
    ], { H: ZM.hat, W: ZM.snow, K: C.K, O: ZM.org, R: ZM.red }), {});
} });
RYS.push({ id: "sanki", n: "Sanki", v: 1, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "..................",
        "..WWWWWWWWWWWWW...",
        "..WWWWWWWWWWWWW...",
        "...dd..dd..dd.....",
        "..wWWWWWWWWWWWWw..",
        "..WWWWWWWWWWWWWW..",
        "...RR.......RR....",
        "...RR.......RR..RR",
        "RRRRRRRRRRRRRRRRRR",
        ".RRRRRRRRRRRRRRRR.",
    ]), { W: ZM.wood, D: ZM.woodD, R: ZM.red }), { shine: [[3, 1]] });
} });
RYS.push({ id: "pingwin", n: "Pingwin", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "......NNNNN",
        ".....NNNNNN",
        "....NNNNNNN",
        "....NNWWWWN",
        "....NWWWWWW",
        "....NWWkkWW",
        "....NWWkkWW",
        "....NWpWWOO",
        "...NNNWWWOO",
        "..NNNWWWWWW",
        "..NNNWWWWWW",
        "..NN.WWWWWW",
        "....NWWWWWW",
        "....NNWWWWW",
        ".....NNNNNN",
        "......OOO..",
    ], { N: ZM.navy, W: ZM.snow, K: C.K, O: ZM.org, P: ZM.pk }), { shine: [[7, 1], [8, 5], [13, 5]] });
} });
RYS.push({ id: "foka", n: "Foka", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "...........",
        ".......GGGG",
        ".....GGGGGG",
        "....GGGGGGG",
        "....GGkkGGG",
        "....GGkkGGG",
        "....GpGLLLk",
        "....GGLlLLL",
        ".....GGLLLL",
        "....GGGGGGG",
        "..GGGGGLLLL",
        "..GG.GLLLLL",
        ".....GLLLLL",
        "......GGLLL",
        ".......GGGG",
        "......GG.GG",
    ], { G: ZM.grey, L: ZM.greyL, K: C.K, P: ZM.pk }), { shine: [[6, 4], [13, 4], [8, 2]] });
} });
RYS.push({ id: "mis", n: "Miś polarny", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "....WWW....",
        "...WWsWWWWW",
        "...WWWWWWWW",
        "....WWWWWWW",
        "....WWWWWWW",
        "....WWkkWWW",
        "....WWkkWWW",
        "....WpWWWkk",
        ".....WWWWWW",
        "......WWWWW",
        "....WWWWWWW",
        "...WWWWWWWW",
        "...WWWWWWWW",
        "....WWWWWWW",
        "...WWW.WWWW",
        "...sss..sss",
    ], { W: ZM.snow, S: ZM.snowS, K: C.K, P: ZM.pk }), {});
} });
RYS.push({ id: "platek", n: "Płatek śniegu (lżejszy)", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        "...........",
        "...........",
        ".......B.BB",
        "........BBB",
        "....B....BB",
        ".....BB..BB",
        "..B..BB..BB",
        "...B..BBBBB",
        "....BBBBBBB",
        ".......BBww",
        "..BBBBBBBwk",
        ".......BBww",
        "....BBBBBBB",
        "...B..BBBBB",
        "..B..BB..BB",
        ".....BB..BB",
        "....B....BB",
        "........BBB",
        ".......B.BB",
    ], { B: ZM.ice, W: ZM.snow, K: ZM.iceD }), { shine: [[9, 3]] });
} });
RYS.push({ id: "balwanek", n: "Bałwanek (mniejszy)", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        "........HHH",
        "........HHH",
        "......hhhhh",
        ".......WWWW",
        "......WWWWW",
        "......WkkWW",
        "......WkkWo",
        ".......WWWW",
        "......RRRRR",
        ".....WWWWWW",
        "....WWWWWkk",
        "....WWWWWWW",
        "....WWWWWkk",
        "....WWWWWWW",
        ".....WWWWWW",
    ], { H: ZM.hat, W: ZM.snow, K: C.K, O: ZM.org, R: ZM.red }), {});
} });
RYS.push({ id: "sanki", n: "Sanki (wywinięta płoza)", v: 2, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "................RR",
        "................RR",
        "..WWWWWWWWWWWW..RR",
        "..WWWWWWWWWWWW..RR",
        "..dddddddddddd..RR",
        "..WWWWWWWWWWWW.RR.",
        "..WWWWWWWWWWWW.RR.",
        "...RR......RR.RR..",
        "...RR......RR.RR..",
        "RRRRRRRRRRRRRRRR..",
        ".RRRRRRRRRRRRRR...",
    ]), { W: ZM.wood, D: ZM.woodD, R: ZM.red }), { shine: [[3, 2]] });
} });
RYS.push({ id: "foka", n: "Foka (płetwy, wąsy)", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        "...........",
        "........GGG",
        "......GGGGG",
        ".....GGGGGG",
        ".....GkkGGG",
        ".....GkkGGG",
        ".....pGkLLk",
        ".....GkLLLL",
        "......GGLLL",
        "....GGGGLLL",
        "...GGGGGLLL",
        "....GG.GLLL",
        ".......GGLL",
        ".....GG.GGG",
        ".....GGG...",
    ], { G: ZM.grey, L: ZM.greyL, K: C.K, P: ZM.pk }), { shine: [[6, 4], [15, 4], [9, 2]] });
} });
RYS.push({ id: "mis", n: "Miś polarny (pyszczek)", v: 2, draw() {
    return PX.finish(PX.canvas().map([
        "....WWW....",
        "....WsWWWWW",
        "....WWWWWWW",
        ".....WWWWWW",
        ".....WkkWWW",
        ".....WkkWWW",
        ".....pWWSSk",
        "......WSSSS",
        "......WWWWW",
        ".....WWWWWW",
        "....WWWWWWW",
        "....WWWsWWW",
        ".....WWWWWW",
        ".....WWW.WW",
        ".....sss.ss",
    ], { W: "#fbfdff", S: ZM.snowS, K: C.K, P: ZM.pk }), {});
} });
RYS.push({ id: "platek", n: "Płatek śniegu (6 ramion)", v: 3, draw() {
    const P = PX.canvas(), cx = 9.5, cy = 9.5;
    const dab = (x, y) => { const i = Math.round(x - 0.5), j = Math.round(y - 0.5); P.rect(i, j, 2, 2, ZM.ice); };
    for (let a = 0; a < 6; a++) {
        const t = Math.PI / 2 + (a * Math.PI) / 3, ux = Math.cos(t), uy = Math.sin(t);
        for (let r = 0; r <= 7; r += 0.5) dab(cx + ux * r, cy + uy * r);
        for (const s of [-1, 1]) {           // gałązki „V”
            const t2 = t + s * Math.PI / 3, bx = cx + ux * 4.5, by = cy + uy * 4.5;
            for (let r = 0; r <= 2.5; r += 0.5) dab(bx + Math.cos(t2) * r, by + Math.sin(t2) * r);
        }
    }
    P.rect(9, 9, 2, 2, ZM.snow);
    return PX.finish(P, { shine: [[9, 3]] });
} });
RYS.push({ id: "balwanek", n: "Bałwanek (szersza głowa)", v: 3, draw() {
    return PX.finish(PX.canvas().map([
        "........HHH",
        "........HHH",
        "......hhhhh",
        "......WWWWW",
        ".....WWWWWW",
        ".....WWkkWW",
        ".....WWkkWo",
        "......WWWWW",
        "......RRRRR",
        ".....WWWWWW",
        "....WWWWWkk",
        "....WWWWWWW",
        "....WWWWWkk",
        "....WWWWWWW",
        ".....WWWWWW",
    ], { H: ZM.hat, W: ZM.snow, K: C.K, O: ZM.org, R: ZM.red }), {});
} });
RYS.push({ id: "mis", n: "Miś polarny (bliżej oczy)", v: 3, draw() {
    return PX.finish(PX.canvas().map([
        "....WW.....",
        "...WsWWWWWW",
        "...WWWWWWWW",
        "...WWWWWWWW",
        "...WWWkkWWW",
        "...WWWkkWWW",
        "...WpWWWSSk",
        "....WWWWSSS",
        ".....WWWWWW",
        "....WWWWWWW",
        "...WWWWWWWW",
        "...WWW.WWWW",
        "....WWWWWWW",
        "....WWW.WWW",
        "....sss.sss",
    ], { W: "#fbfdff", S: ZM.snowS, K: C.K, P: ZM.pk }), {});
} });
RYS.push({ id: "platek", n: "Płatek śniegu (6 ramion, przerwy)", v: 4, draw() {
    const P = PX.canvas(), cx = 9.5, cy = 9.5;
    const dab = (x, y) => { const i = Math.round(x - 0.5), j = Math.round(y - 0.5); P.rect(i, j, 2, 2, ZM.ice); };
    for (let a = 0; a < 6; a++) {
        const t = Math.PI / 2 + (a * Math.PI) / 3, ux = Math.cos(t), uy = Math.sin(t);
        for (let r = 2; r <= 8; r += 0.5) dab(cx + ux * r, cy + uy * r);
        for (const s of [-1, 1]) {
            const t2 = t + s * Math.PI / 4, bx = cx + ux * 5.5, by = cy + uy * 5.5;
            for (let r = 0; r <= 2; r += 0.5) dab(bx + Math.cos(t2) * r, by + Math.sin(t2) * r);
        }
    }
    P.ell(9.5, 9.5, 1.6, 1.6, ZM.ice);
    P.rect(9, 9, 2, 2, ZM.snow);
    return PX.finish(P, { shine: [[9, 2]] });
} });
RYS.push({ id: "platek", n: "Płatek śniegu (6 ramion, mniejszy)", v: 5, draw() {
    const P = PX.canvas(), cx = 9.5, cy = 9.5;
    const dab = (x, y) => { const i = Math.round(x - 0.5), j = Math.round(y - 0.5); P.rect(i, j, 2, 2, ZM.ice); };
    for (let a = 0; a < 6; a++) {
        const t = Math.PI / 2 + (a * Math.PI) / 3, ux = Math.cos(t), uy = Math.sin(t);
        for (let r = 2; r <= 7; r += 0.5) dab(cx + ux * r, cy + uy * r);
        for (const s of [-1, 1]) {
            const t2 = t + s * Math.PI / 4, bx = cx + ux * 4, by = cy + uy * 4;
            for (let r = 0; r <= 1.5; r += 0.5) dab(bx + Math.cos(t2) * r, by + Math.sin(t2) * r);
        }
    }
    P.ell(9.5, 9.5, 1.6, 1.6, ZM.ice);
    P.rect(9, 9, 2, 2, ZM.snow);
    return PX.finish(P, { shine: [[9, 2]] });
} });
RYS.push({ id: "sanki", n: "Sanki (płoza z zawijasem, nóżki)", v: 3, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "..............RRRR..",
        ".............RR..RR.",
        ".............RR..RR.",
        "..WWWWWWWWWW......RR",
        "..WWWWWWWWWW......RR",
        "..dddddddddd.....RR.",
        "...RR..RR..RR....RR.",
        "...RR..RR..RR...RR..",
        "RRRRRRRRRRRRRRRRRR..",
        ".RRRRRRRRRRRRRRR....",
    ]), { W: ZM.wood, D: ZM.woodD, R: ZM.red }), { shine: [[3, 3]] });
} });
RYS.push({ id: "foka", n: "Foka (z boku, główka w górze)", v: 3, draw() {
    return PX.finish(PX.canvas().map(pad21([
        "...........GGGG...",
        "..........GGGGGG..",
        "..........GGkkGGG.",
        "..........GGkkGLLL",
        "..........GpGGLLkk",
        "..........GGGGLLL.",
        "........GGGGGGG...",
        "GG.....GGGGGGGG...",
        "GGG..GGGGGGLLLG...",
        ".GGGGGGGGLLLLLLG..",
        "..GGGGGLLLLLLLLG..",
        "....GGGGGGGGGGGGGG",
        "............GGG...",
    ]), { G: ZM.grey, L: ZM.greyL, K: C.K, P: ZM.pk }), { shine: [[12, 2], [12, 0]] });
} });
RYS.push({ id: "mis", n: "Miś polarny (kremowy, pyszczek)", v: 4, draw() {
    return PX.finish(PX.canvas().map([
        "....WW.....",
        "...WppWWWWW",
        "...WWWWWWWW",
        "...WWWWWWWW",
        "...WWkkWWWW",
        "...WWkkWmmm",
        "...WqWWmmkk",
        "....WWWmmmm",
        ".....WWWWWW",
        "....WWWWWWW",
        "...WWWWWWWW",
        "...WWWWWWWW",
        "....WWWWWWW",
        "....WWWWWW.",
        "....sssss..",
    ], { W: "#f3e6c8", M: "#fffaf0", S: "#cdb98f", K: C.K, P: "#e8b3a0", Q: ZM.pk }), { shine: [[5, 4], [14, 4]] });
} });
RYS.push({ id: "mis", n: "Miś polarny (kremowy, łapki)", v: 5, draw() {
    return PX.finish(PX.canvas().map([
        "...WWW.....",
        "..WWpWW....",
        "..WWWWWWWWW",
        "...WWWWWWWW",
        "...WWWWWWWW",
        "...WWkkWWWW",
        "...WWkkWmmm",
        "...WqWWmmkk",
        "....WWWmmmm",
        ".....WWWWWW",
        "......WWWWW",
        "....WWWWWWW",
        "...WWW.WWWW",
        "...WW..WWWW",
        ".......WWW.",
        ".......sss.",
    ], { W: "#f3e6c8", M: "#fffaf0", S: "#cdb98f", K: C.K, P: "#e8b3a0", Q: ZM.pk }), {});
} });
RYS.push({ id: "mis", n: "Miś polarny (węższa głowa)", v: 6, draw() {
    return PX.finish(PX.canvas().map([
        "....WWW....",
        "...WWpWW...",
        "...WWWWWWWW",
        "....WWWWWWW",
        "....WWWWWWW",
        "....WWkkWWW",
        "....WWkkmmm",
        "....WqWmmkk",
        ".....WWmmmm",
        "......WWWWW",
        ".......WWWW",
        ".....WWWWWW",
        "....WWW.WWW",
        "....WW..WWW",
        "........WW.",
        "........ss.",
    ], { W: "#f6ecd4", M: "#fffaf0", S: "#cdb98f", K: C.K, P: "#e8b3a0", Q: ZM.pk }), {});
} });

// ══ WIEŚ (2026-12-10): zwierzęta przodem, chibi (oczy 2×2, rumieńce), jak Las i Zima ══
const WS = {
    egg: "#f3d6ae", yel: "#ffd23f", yelD: "#e0a800", org: "#ff9f43", red: "#e8483e",
    wht: "#ffffff", gry: "#cfd8e0", pig: "#ffb3c4", pigD: "#f28aa5", snout: "#ff93ad", nose: "#b84a6a",
    face: "#f2d9b8", leg: "#5a4a40", horn: "#fff0c8", spot: "#3b2a1a", mzl: "#ffb3c4", pk: "#ff9fb0",
    grn: "#4caf50", grnL: "#8bd06a", carrot: "#ff8a2a", tire: "#3d3d46", hub: "#c4ced9", glass: "#9fd6ff", trac: "#e8483e",
};
RYS.push({ id: "jajko", n: "Jajko", v: 1, draw() {
    const P = PX.canvas();
    P.ell(10, 10.5, 5, 6.5, WS.egg);
    return PX.finish(P, { shine: [[7, 6], [8, 6]] });
} });
RYS.push({ id: "marchewka", n: "Marchewka", v: 1, draw() {
    const P = PX.canvas();
    for (let t = 0; t <= 10; t += 0.5) { const r = 2.6 - t * 0.22; P.ell(12 - t * 0.85, 8 + t * 0.85, Math.max(0.6, r), Math.max(0.6, r), WS.carrot); }
    P.pts([[9, 10], [10, 10], [8, 12], [9, 12], [11, 8], [12, 8], [7, 14]], "#d8641a", 1);   // rowki
    P.rect(13, 3, 2, 4, WS.grn).rect(15, 5, 3, 2, WS.grnL).rect(11, 2, 2, 3, WS.grnL).rect(16, 2, 2, 3, WS.grn).set(15, 4, WS.grn);
    return PX.finish(P, { shine: [[11, 7]] });
} });
RYS.push({ id: "kurczak", n: "Kurczaczek", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "..........Y",
        "........YYY",
        "......YYYYY",
        ".....YYYYYY",
        ".....YkkYYY",
        ".....YkkYoo",
        ".....qYYYYo",
        "....YYYYYYY",
        "...DDYYYYYY",
        "...DDYYYYYY",
        "....YYYYYYY",
        ".....YYYYYY",
        ".......oo..",
    ], { Y: WS.yel, D: WS.yelD, K: C.K, O: WS.org, Q: WS.pk }), { shine: [[6, 4], [13, 4]] });
} });
RYS.push({ id: "kura", n: "Kura", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "........R.R",
        "........RRR",
        "......WWWWW",
        ".....WWWWWW",
        ".....WkkWWW",
        ".....WkkWoo",
        ".....qWWWWo",
        "......WWWWr",
        "....WWWWWWr",
        "...WWWWWWWW",
        "...WgWWWWWW",
        "...WWgWWWWW",
        "....WWWWWWW",
        ".....WWWWWW",
        ".......oo..",
    ], { R: WS.red, W: WS.wht, K: C.K, O: WS.org, Q: WS.pk, G: WS.gry }), {});
} });
RYS.push({ id: "swinka", n: "Świnka", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        "....PP.....",
        "....PdP....",
        "....PPPPPPP",
        "...PPPPPPPP",
        "...PPPkkPPP",
        "...PPPkkPPP",
        "...PqPSSSSS",
        "...PPPSnSSS",
        "....PPSSSSS",
        ".....PPPPPP",
        "....PPPPPPP",
        "....PPPPPPP",
        "....PPPPPP.",
        ".....dd..d.",
    ], { P: WS.pig, D: WS.pigD, K: C.K, S: WS.snout, N: WS.nose, Q: "#ff7f98" }), { shine: [[6, 4], [13, 4], [6, 2]] });
} });
RYS.push({ id: "owca", n: "Owieczka", v: 1, draw() {
    return PX.finish(PX.canvas().map([
        ".....WW.WW.",
        "....WWWWWWW",
        "...WWWWWWWW",
        "..eeWWFFFFF",
        "..eeWFFkkFF",
        "....WFFkkFF",
        "....WFqFFFF",
        "...WWWFFFnF",
        "...WWWWFFFF",
        "...WWWWWWWW",
        "...WWWWWWWW",
        "....WWWWWWW",
        ".....WWWWWW",
        ".....ll..l.",
    ], { W: WS.wht, F: WS.face, E: "#e6cba6", K: C.K, Q: WS.pk, N: "#8a5a40", L: WS.leg }), { shine: [[7, 4], [12, 4]] });
} });
RYS.push({ id: "krowa", n: "Krówka", v: 1, draw() {
    const P = PX.canvas().map([
        "....h......",
        "....hhWWWWW",
        "..eeWWWWWWW",
        "..eeWWkkWWW",
        "....WWkkWWW",
        "....WqWWWWW",
        "....MMMMMMM",
        "....MMnMMMM",
        ".....MMMMMM",
        "....WWWWWWW",
        "...WWWWWWWW",
        "...WWWWWWWW",
        "....WWWWWWW",
        "....WWW.WW.",
        "....dd..dd.",
    ], { W: WS.wht, H: WS.horn, E: WS.wht, K: C.K, Q: WS.pk, M: WS.mzl, N: WS.nose, D: WS.leg });
    P.pts([[5, 10], [6, 10], [5, 11], [6, 11], [14, 11], [15, 11], [15, 12], [11, 1], [12, 1], [12, 2], [13, 2], [2, 2], [3, 2]], WS.spot, 1);
    return PX.finish(P, {});
} });
RYS.push({ id: "traktor", n: "Traktor", v: 1, draw() {
    const P = PX.canvas();
    P.rect(12, 2, 2, 4, "#8a95a3");                         // rura wydechowa
    P.rect(3, 3, 7, 1, WS.trac).rect(3, 4, 1, 5, WS.trac).rect(9, 4, 1, 5, WS.trac);   // kabina
    P.rect(4, 4, 5, 4, WS.glass); P.flat.add(4 * 21 + 4);
    P.rect(9, 7, 9, 5, WS.trac).rect(3, 8, 7, 4, WS.trac);  // maska i dół kabiny
    P.ell(6, 13, 3.6, 3.6, WS.tire).ell(6, 13, 1.4, 1.4, WS.hub);
    P.ell(15.5, 14, 2.3, 2.3, WS.tire).set(15, 14, WS.hub).set(16, 14, WS.hub);
    P.pts([[17, 8], [17, 9]], "#ffd23f", 1);                // światło
    return PX.finish(P, { shine: [[4, 4], [10, 7]] });
} });
RYS.push({ id: "jajko", n: "Jajko w gniazdku", v: 2, draw() {
    const P = PX.canvas();
    P.ell(10, 9, 4.2, 5.5, "#fff3e0", (x, y) => y <= 9).ell(10, 9, 4.6, 5, "#fff3e0", (x, y) => y > 9);
    P.ell(10, 15, 7, 2.6, "#c98a4a", (x, y) => y >= 13);
    P.rect(3, 13, 15, 1, "#c98a4a");
    P.pts([[5, 14], [8, 15], [11, 14], [14, 15], [7, 16], [12, 16]], "#8a5a2b", 1).pts([[4, 13], [9, 13], [13, 13], [16, 13]], "#e8b070", 1);
    return PX.finish(P, { shine: [[8, 6], [8, 7]] });
} });
// ── Wieś v2: propozycje A (z boku, cała postać) i C (sama główka, jak emoji) ──
const eye2 = (P, x, y) => P.rect(x, y, 2, 2, C.K).pts([[x, y]], C.W, 1).pts([[x + 1, y], [x, y + 1], [x + 1, y + 1]], C.K, 1);
RYS.push({ id: "swinka", n: "Świnka A (z boku)", v: 2, draw() {
    const P = PX.canvas();
    P.ell(8.5, 10, 6.5, 4.2, WS.pig);                                  // tułów
    P.ell(14, 8, 3.6, 3.6, WS.pig);                                    // głowa
    P.rect(17, 7, 2, 4, WS.snout).pts([[18, 8], [18, 9]], WS.nose, 1); // ryjek
    P.pts([[13, 3], [13, 4], [14, 4], [12, 4], [14, 5], [12, 5]], WS.pigD);    // ucho
    P.rect(4, 13, 2, 3, WS.pig).rect(7, 13, 2, 3, WS.pig).rect(10, 13, 2, 3, WS.pig).rect(13, 12, 2, 4, WS.pig);
    P.pts([[4, 15], [5, 15], [7, 15], [8, 15], [10, 15], [11, 15], [13, 15], [14, 15]], WS.pigD, 1);
    P.pts([[1, 7], [1, 6], [2, 5], [3, 6], [2, 8]], WS.pigD);         // ogonek zakręcony
    eye2(P, 14, 6); P.set(16, 10, "#ff7f98", 1);
    return PX.finish(P, { shine: [[6, 7]] });
} });
RYS.push({ id: "swinka", n: "Świnka C (główka)", v: 3, draw() {
    const P = PX.canvas();
    P.ell(10, 10.5, 7.5, 6.5, WS.pig);
    P.pts([[3, 2], [4, 2], [3, 3], [4, 3], [5, 3], [3, 4], [4, 4], [5, 4], [6, 4], [4, 5], [5, 5], [6, 5]], WS.pig);
    P.pts([[17, 2], [16, 2], [17, 3], [16, 3], [15, 3], [17, 4], [16, 4], [15, 4], [14, 4], [16, 5], [15, 5], [14, 5]], WS.pig);
    P.pts([[4, 3], [4, 4], [5, 4], [16, 3], [16, 4], [15, 4]], WS.pigD, 1);
    P.ell(10, 13, 3.6, 2.4, WS.snout);
    P.pts([[9, 12], [9, 13], [11, 12], [11, 13]], WS.nose, 1);
    eye2(P, 6, 8); eye2(P, 13, 8);
    P.pts([[5, 11], [15, 11]], "#ff7f98", 1);
    return PX.finish(P, {});
} });
RYS.push({ id: "owca", n: "Owieczka A (z boku)", v: 2, draw() {
    const P = PX.canvas(), F = "#4f4a5c";
    for (const [x, y, r] of [[5, 9, 3], [8, 7, 3], [11, 7, 3], [13, 9, 3], [9, 11, 3.4], [5, 12, 2.6], [13, 12, 2.6]]) P.ell(x, y, r, r, WS.wht);
    P.rect(5, 14, 2, 3, F).rect(12, 14, 2, 3, F).rect(8, 14, 2, 3, F);
    P.ell(16, 7, 2.6, 3.2, F); P.rect(13, 5, 2, 2, F);                  // głowa i ucho
    P.ell(15.5, 4.5, 1.8, 1.3, WS.wht);                                  // loczek na czubku
    P.pts([[16, 6], [17, 6], [16, 7]], C.W, 1).set(17, 7, C.K, 1);      // oko
    P.set(18, 9, "#ff9fb0", 1);
    return PX.finish(P, {});
} });
RYS.push({ id: "owca", n: "Owieczka C (główka)", v: 3, draw() {
    const P = PX.canvas(), F = "#4f4a5c";
    for (const [x, y, r] of [[6, 5, 2.6], [10, 4, 2.8], [14, 5, 2.6], [5, 8, 2.2], [15, 8, 2.2]]) P.ell(x, y, r, r, WS.wht);
    P.ell(10, 11, 5, 6, F);
    P.ell(3, 10, 2.4, 1.4, F).ell(17, 10, 2.4, 1.4, F);
    P.ell(10, 5.5, 3, 2, WS.wht);
    for (const x of [7, 12]) P.pts([[x, 9], [x + 1, 9], [x, 10]], C.W, 1).set(x + 1, 10, C.K, 1);
    P.ell(10, 14, 2, 1.2, "#6a6478").pts([[9, 14], [11, 14]], "#2a2632", 1);
    P.pts([[6, 12], [14, 12]], "#d97a92", 1);
    return PX.finish(P, {});
} });
RYS.push({ id: "krowa", n: "Krówka A (z boku)", v: 2, draw() {
    const P = PX.canvas();
    P.rect(2, 7, 12, 6, WS.wht).rect(3, 6, 10, 1, WS.wht).rect(3, 13, 10, 1, WS.wht);   // tułów
    P.ell(16, 7.5, 2.8, 3, WS.wht); P.rect(16, 9, 3, 3, WS.mzl).pts([[18, 10]], WS.nose, 1);  // głowa, pysk
    P.pts([[15, 3], [15, 4], [17, 3], [17, 4]], WS.horn);              // rogi
    P.rect(12, 6, 2, 2, WS.wht);
    P.rect(3, 14, 2, 3, WS.wht).rect(6, 14, 2, 3, WS.wht).rect(10, 14, 2, 3, WS.wht).rect(12, 14, 2, 3, WS.wht);
    P.pts([[3, 16], [4, 16], [6, 16], [7, 16], [10, 16], [11, 16], [12, 16], [13, 16]], WS.leg, 1);
    P.rect(8, 13, 2, 2, WS.mzl);                                         // wymię
    P.pts([[1, 8], [0, 9], [0, 10], [0, 11]], WS.wht);                   // ogon
    P.pts([[3, 8], [4, 8], [5, 8], [4, 9], [5, 9], [4, 7], [9, 10], [10, 10], [10, 11], [11, 11], [9, 9], [8, 7], [9, 7]], WS.spot, 1);
    P.rect(16, 7, 2, 1, C.K).set(16, 8, C.K); P.flat.add(7 * 21 + 16); P.flat.add(7 * 21 + 17); P.flat.add(8 * 21 + 16);
    P.set(13, 7, "#e6e6ee", 1);
    return PX.finish(P, {});
} });
RYS.push({ id: "krowa", n: "Krówka C (główka)", v: 3, draw() {
    const P = PX.canvas();
    P.ell(10, 9, 5.6, 6, WS.wht);
    P.ell(10, 14, 5.6, 3, WS.mzl);
    P.ell(3, 7, 2.2, 1.3, WS.wht).ell(17, 7, 2.2, 1.3, WS.wht);
    P.pts([[3, 7], [17, 7]], "#ffb3c4", 1);
    P.pts([[5, 1], [5, 2], [6, 2], [6, 3], [15, 1], [15, 2], [14, 2], [14, 3]], WS.horn);
    P.ell(6.5, 8, 2.2, 2.6, WS.spot, (x, y) => x <= 7);                 // łata na oku
    P.pts([[12, 3], [13, 3], [13, 4], [11, 4]], WS.spot, 1);
    P.pts([[6, 8], [7, 8], [6, 9]], C.W, 1).set(7, 9, C.K, 1);          // oko w łacie: białe z czarną źrenicą
    eye2(P, 12, 8);
    P.pts([[8, 14], [8, 15], [12, 14], [12, 15]], WS.nose, 1);
    return PX.finish(P, {});
} });
RYS.push({ id: "owca", n: "Owieczka A2 (z boku, większa główka)", v: 4, draw() {
    const P = PX.canvas(), F = "#6a6478";
    for (const [x, y, r] of [[4, 9, 2.6], [7, 7, 2.8], [10, 7, 2.8], [12, 9, 2.6], [8, 11, 3.2], [4, 12, 2.4], [12, 12, 2.4]]) P.ell(x, y, r, r, WS.wht);
    P.rect(4, 14, 2, 3, F).rect(7, 14, 2, 3, F).rect(10, 14, 2, 3, F).rect(12, 14, 2, 3, F);
    P.ell(15.5, 8, 3.2, 3.6, F);
    P.rect(12, 7, 2, 2, F).set(11, 8, F);                                // ucho
    P.ell(15, 4.5, 2.4, 1.5, WS.wht);                                    // loczek
    P.pts([[15, 7], [16, 7], [15, 8]], C.W, 1).set(16, 8, C.K, 1);      // oko
    P.pts([[18, 10]], "#2a2632", 1).set(16, 10, "#d97a92", 1);
    return PX.finish(P, {});
} });
RYS.push({ id: "owca", n: "Owieczka C2 (buźka w runie)", v: 5, draw() {
    const P = PX.canvas(), F = "#f2d9b8";
    for (let a = 0; a < 10; a++) { const t = (a / 10) * Math.PI * 2; P.ell(10 + Math.cos(t) * 6, 10 + Math.sin(t) * 6, 2.6, 2.6, WS.wht); }
    P.ell(10, 10, 6, 6, WS.wht);
    P.ell(3, 11, 2, 1.2, "#e6cba6").ell(17, 11, 2, 1.2, "#e6cba6");
    P.ell(10, 11.5, 4, 4.6, F);
    P.ell(10, 7, 3, 1.6, WS.wht);
    eye2(P, 7, 10); eye2(P, 12, 10);
    P.pts([[9, 14], [10, 14], [11, 14]], "#8a5a40", 1).set(10, 15, "#8a5a40", 1);
    P.pts([[6, 13], [14, 13]], WS.pk, 1);
    return PX.finish(P, {});
} });
RYS.push({ id: "krowa", n: "Krówka A2 (z boku, duże łaty)", v: 4, draw() {
    const P = PX.canvas();
    P.ell(8, 10, 6.5, 3.8, WS.wht);
    P.ell(15.5, 7.5, 3, 3.2, WS.wht); P.ell(16.5, 10.5, 2.4, 1.8, WS.mzl);
    P.pts([[14, 3], [14, 4], [17, 3], [17, 4]], WS.horn);
    P.ell(12.5, 6.5, 1.4, 1, WS.wht);
    P.rect(3, 13, 2, 3, WS.wht).rect(6, 13, 2, 3, WS.wht).rect(10, 13, 2, 3, WS.wht).rect(13, 12, 2, 4, WS.wht);
    P.pts([[3, 15], [4, 15], [6, 15], [7, 15], [10, 15], [11, 15], [13, 15], [14, 15]], WS.leg, 1);
    P.rect(8, 13, 2, 2, WS.mzl);
    P.pts([[1, 8], [1, 9], [0, 10], [0, 11], [1, 11]], WS.wht);
    P.ell(5, 9, 2, 1.6, WS.spot); P.ell(10.5, 8.5, 1.6, 1.3, WS.spot); P.pts([[8, 12], [9, 12], [9, 11]], WS.spot);
    P.pts([[15, 6], [16, 6], [15, 7]], C.W, 1).pts([[16, 7]], C.K, 1); P.pts([[15, 6]], C.K, 1).pts([[16, 6], [15, 7], [16, 7]], C.K, 1).pts([[15, 6]], C.W, 1);
    P.pts([[17, 10]], WS.nose, 1);
    return PX.finish(P, {});
} });
// ── Wieś v3: wg wzorów od autora (owca przodem z runem, krowa 3/4 z łatami, świnka z dużą głową) ──
RYS.push({ id: "owca", n: "Owieczka (wzór autora)", v: 6, draw() {
    const P = PX.canvas().map([
        "........WWW",
        "......WWWWW",
        ".....WWWWWW",
        "..EEEWFFFFF",
        "...EEFkkFFF",
        ".....FkkFFF",
        ".....WFFFFF",
        "....WWWFFpp",
        "...WWWWWFFF",
        "...WWWWWWWW",
        "..WWWWWWWWW",
        "...WWWWWWWW",
        "..WWWWWWWWW",
        "...WWWWWWWW",
        "....WWWWWWW",
        ".......LL..",
        ".......LL..",
    ], { W: "#eceff4", F: "#f6d6b2", E: "#ecc39a", K: C.K, P: "#e88a9a", L: "#7a6a62" });
    P.pts([[5, 1], [7, 0], [13, 0], [15, 1], [4, 10], [6, 12], [14, 11], [16, 13], [8, 13], [12, 12], [5, 14], [15, 9], [10, 14]], "#c3c9d4", 1);
    P.pts([[7, 6], [13, 6]], "#ff9fb0", 1);
    return PX.finish(P, { shine: [[7, 4], [12, 4]] });
} });
RYS.push({ id: "krowa", n: "Krówka (wzór autora, 3/4)", v: 5, draw() {
    const P = PX.canvas(), B = "#fff4e0", S = "#8796ab";
    P.ell(12.5, 10, 6, 3.8, B);
    P.rect(5, 12, 2, 4, B).rect(8, 12, 2, 4, B).rect(13, 12, 2, 4, B).rect(16, 12, 2, 4, B);
    P.pts([[5, 15], [6, 15], [8, 15], [9, 15], [13, 15], [14, 15], [16, 15], [17, 15]], "#5f6b7c", 1);
    P.ell(15, 9, 2, 1.6, S); P.ell(11, 12, 1.4, 1, S); P.pts([[18, 11], [18, 12], [17, 12]], S);
    P.pts([[19, 9], [19, 8], [19, 7], [18, 6]], B).pts([[18, 5], [19, 5], [18, 4]], S);   // ogon w górę
    P.ell(6, 8, 4.4, 4, B);                                           // głowa
    P.pts([[0, 6], [1, 6], [1, 7], [11, 6], [12, 6], [11, 7]], "#f2dcc0");   // uszy
    P.pts([[2, 2], [2, 3], [3, 4], [10, 2], [10, 3], [9, 4]], "#ffd23f");    // rogi
    P.pts([[5, 3], [6, 3], [7, 3], [6, 2]], "#ffd23f");                 // grzywka
    P.ell(8.5, 6, 1.4, 1.2, S);                                       // łata na głowie
    P.ell(6, 11, 3.6, 2.1, "#ffaebd");                                // pysk
    P.pts([[4, 11], [8, 11]], "#d9607a", 1);
    eye2(P, 3, 7); eye2(P, 7, 7);
    return PX.finish(P, {});
} });
RYS.push({ id: "swinka", n: "Świnka (wzór autora)", v: 4, draw() {
    const P = PX.canvas();
    P.ell(10, 14.5, 4.6, 3, WS.pig);                                  // tułów
    P.rect(7, 16, 2, 2, WS.pig).rect(11, 16, 2, 2, WS.pig).pts([[7, 17], [8, 17], [11, 17], [12, 17]], WS.pigD, 1);
    P.pts([[15, 13], [16, 12], [17, 13], [16, 14], [17, 15]], WS.pigD); // ogonek
    P.ell(10, 8, 6.5, 5.4, WS.pig);                                   // głowa
    const ear = (s) => P.pts([[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2], [0, 3], [1, 3], [2, 3], [3, 3]].map(([x, y]) => [10 + s * (6 - x), y + 1]), WS.pig);
    ear(-1); ear(1);
    P.pts([[5, 3], [5, 4], [15, 3], [15, 4], [6, 4], [14, 4]], WS.pigD, 1);
    P.ell(10, 10, 2.6, 1.7, WS.snout).pts([[9, 10], [11, 10]], WS.nose, 1);
    eye2(P, 6, 7); eye2(P, 13, 7);
    P.pts([[5, 10], [15, 10]], "#ff7f98", 1);
    return PX.finish(P, { shine: [[6, 5]] });
} });
RYS.push({ id: "krowa", n: "Krówka (wzór autora, większa głowa)", v: 6, draw() {
    const P = PX.canvas(), B = "#fff4e0", S = "#8796ab";
    P.ell(13, 10.5, 5.6, 3.6, B);
    P.rect(5, 12, 2, 4, B).rect(8, 12, 2, 4, B).rect(13, 12, 2, 4, B).rect(16, 12, 2, 4, B);
    P.pts([[5, 15], [6, 15], [8, 15], [9, 15], [13, 15], [14, 15], [16, 15], [17, 15]], "#5f6b7c", 1);
    P.ell(15.5, 9.5, 1.8, 1.5, S); P.ell(12, 12.5, 1.3, 1, S); P.pts([[18, 11], [18, 12]], S);
    P.pts([[19, 10], [19, 9], [19, 8], [20, 7]], B).pts([[20, 6], [19, 6], [20, 5]], S);
    P.ell(6, 7.5, 4.8, 4.4, B);
    P.pts([[0, 6], [1, 6], [0, 7], [12, 6], [11, 6], [12, 7]], "#f2dcc0");
    P.pts([[2, 1], [2, 2], [3, 2], [3, 3], [10, 1], [10, 2], [9, 2], [9, 3]], "#ffd23f");
    P.ell(9, 4.5, 1.3, 1.1, S);
    P.ell(6, 10.5, 3.6, 1.9, "#ffaebd");
    P.pts([[4, 10], [8, 10]], "#d9607a", 1);
    eye2(P, 3, 6); eye2(P, 7, 6);
    return PX.finish(P, {});
} });
RYS.push({ id: "swinka", n: "Świnka (wzór autora, ogonek)", v: 5, draw() {
    const r = RYS.find((q) => q.id === "swinka" && q.v === 4);
    const P = PX.canvas();
    P.ell(10, 14.5, 4.6, 3, WS.pig);
    P.rect(7, 16, 2, 2, WS.pig).rect(11, 16, 2, 2, WS.pig).pts([[7, 17], [8, 17], [11, 17], [12, 17]], WS.pigD, 1);
    P.pts([[15, 14], [16, 13], [17, 13], [18, 14], [17, 15], [16, 15]], WS.pigD);
    P.ell(10, 8, 6.5, 5.4, WS.pig);
    const ear = (s) => P.pts([[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2], [0, 3], [1, 3], [2, 3], [3, 3]].map(([x, y]) => [10 + s * (6 - x), y + 1]), WS.pig);
    ear(-1); ear(1);
    P.pts([[5, 3], [5, 4], [15, 3], [15, 4], [6, 4], [14, 4]], WS.pigD, 1);
    P.ell(10, 10, 2.6, 1.7, WS.snout).pts([[9, 10], [11, 10]], WS.nose, 1);
    eye2(P, 6, 7); eye2(P, 13, 7);
    P.pts([[5, 10], [15, 10]], "#ff7f98", 1);
    return PX.finish(P, { shine: [[6, 5]] });
} });

RYS.push({ id: "krowa", n: "Krówka (wzór autora, oczy niżej)", v: 7, draw() {
    const P = PX.canvas(), B = "#fff4e0", S = "#8796ab";
    P.ell(13, 10.5, 5.6, 3.6, B);
    P.rect(5, 12, 2, 4, B).rect(8, 12, 2, 4, B).rect(13, 12, 2, 4, B).rect(16, 12, 2, 4, B);
    P.pts([[5, 15], [6, 15], [8, 15], [9, 15], [13, 15], [14, 15], [16, 15], [17, 15]], "#5f6b7c", 1);
    P.ell(15.5, 9.5, 1.8, 1.5, S); P.ell(12, 12.5, 1.3, 1, S); P.pts([[18, 11], [18, 12]], S);
    P.pts([[19, 10], [19, 9], [19, 8], [20, 7]], B).pts([[20, 6], [19, 6], [20, 5]], S);
    P.ell(6, 8, 4.8, 4.6, B);
    P.pts([[0, 6], [1, 6], [0, 7], [12, 6], [11, 6], [12, 7]], "#f2dcc0");
    P.pts([[2, 1], [2, 2], [3, 2], [3, 3], [10, 1], [10, 2], [9, 2], [9, 3]], "#ffd23f");
    P.ell(9, 4.5, 1.3, 1.1, S);
    P.ell(6, 11.5, 3.4, 1.7, "#ffaebd");
    P.pts([[4, 11], [8, 11]], "#d9607a", 1);
    eye2(P, 3, 7); eye2(P, 7, 7);
    return PX.finish(P, {});
} });

// ── POD WODĄ, odsłona 2 (siatka 29 jak delfin v10: piksel 2 px, oko 3×4 z błyskiem, rumieniec, dwa tony ciała) ──
const PW = {
    eye(P, x, y) { P.pts([[x + 1, y], [x + 2, y], [x, y + 1], [x + 2, y + 1], [x, y + 2], [x + 1, y + 2], [x + 2, y + 2], [x, y + 3], [x + 1, y + 3], [x + 2, y + 3]], C.K, 1).set(x + 1, y + 1, C.W, 1); },
    blush(P, x, y, c) { P.pts([[x, y], [x + 1, y]], c || "#ff9fb8", 1); },
    // obszar w środku wielokąta (punkty środków pikseli)
    poly(P, pts, c, test) {
        for (let y = 0; y < P.N; y++) for (let x = 0; x < P.N; x++) {
            let inside = false;
            for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
                const [xi, yi] = pts[i], [xj, yj] = pts[j];
                if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
            }
            if (inside && (!test || test(x, y))) P.set(x, y, c);
        }
        return P;
    },
};

RYS.push({ id: "rybka", n: "Rybka-błazenek (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), O = "#ff8a26", F = "#ff9d3d", S = "#ffffff", E = "#3a1a08";
    PW.poly(P, [[8, 14], [2, 8], [2.6, 14], [2, 20]], F);                // ogon
    P.ell(13.5, 8.5, 5, 3, F, (x, y) => y <= 9);                          // płetwa na grzbiecie
    P.ell(13, 19.6, 2.6, 2, F, (x, y) => y >= 19);                        // płetwa brzuszna
    P.ell(15, 14, 9.2, 6.3, O);                                            // ciało
    const band = (cx, w) => { for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) { if (!P.g[y][x] || y < 6 || y > 21) continue; const bx = cx - 0.05 * (y - 14) * (y - 14); const d = x - bx; if (d >= -w && d < w) P.set(x, y, S); else if (d >= -w - 1 && d < w + 1 && P.g[y][x] !== S) P.set(x, y, E, 1); } };
    band(18.2, 1); band(10.5, 1);
    P.pts([[3, 8], [3, 20], [2, 9], [2, 19]], E, 1);                     // ciemny brzeg ogona
    PW.eye(P, 20, 11);
    PW.blush(P, 21, 16);
    P.pts([[24, 15], [23, 16]], "#a3401a", 1);                            // buzia
    return PX.finish(P, { shine: [[14, 9]] });
} });

RYS.push({ id: "rozgwiazda", n: "Rozgwiazda (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), R = "#ff7d63", L = "#ffc2a8", cx = 14, cy = 15;
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy), a = Math.atan2(dx, -dy);
        const k = Math.cos((5 * a) / 2), lim = 5.6 + 6.4 * Math.pow(Math.abs(k), 1.6);
        if (r <= lim) P.set(x, y, R);
    }
    // kropki na ramionach
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5; [7.5, 10.3].forEach((d) => P.set(Math.round(cx + Math.sin(a) * d), Math.round(cy - Math.cos(a) * d), L, 1)); }
    PW.eye(P, 10, 12); PW.eye(P, 16, 12);
    PW.blush(P, 9, 17); PW.blush(P, 18, 17);
    P.pts([[13, 18], [14, 19], [15, 18]], "#a8332a", 1);                  // uśmiech
    return PX.finish(P, { shine: [[14, 4]] });
} });

RYS.push({ id: "muszelka", n: "Muszelka-przegrzebek (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), A = "#ffb3c4", B = "#ff8fab", D = "#e2668a", hx = 14, hy = 22;
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const dx = x - hx, dy = hy - y, r = Math.hypot(dx, dy), a = Math.atan2(dx, dy);
        if (dy < 0 || Math.abs(a) > 1.25) continue;
        const rib = Math.round(a / 0.25);                                  // 11 żeberek
        const edge = 15 - 1.2 * Math.abs(Math.cos(((a / 0.25) % 1) * Math.PI)) - 1.4 * Math.pow(Math.abs(a) / 1.25, 3);
        if (r > edge) continue;
        const ra = Math.abs(a / 0.25 - rib);
        P.set(x, y, ra > 0.36 && r > 4 ? B : A);
    }
    P.rect(9, 21, 11, 3, A).rect(10, 24, 9, 1, A);                        // „uszka” zawiasu
    P.pts([[14, 21], [14, 22], [14, 23]], D, 1);
    P.pts([[10, 22], [18, 22]], D, 1);
    return PX.finish(P, { shine: [[11, 9], [12, 8]] });
} });

RYS.push({ id: "krab", n: "Krab (siatka 29)", v: 13, draw() {
    const P = PX.canvas(29), R = "#e8483e", D = "#b8322a", Lt = "#ff8c78";
    // nóżki (3 z każdej strony)
    [[6, 17, 2, 19], [6, 19, 3, 22], [7, 21, 5, 24]].forEach(([a, b, c, d]) => { P.line(a, b, c, d, D); P.line(28 - a, b, 28 - c, d, D); });
    // ramiona i szczypce
    P.line(7, 14, 5, 10, R).line(8, 14, 6, 10, R).line(21, 14, 23, 10, R).line(20, 14, 22, 10, R);
    const claw = (cx, s) => { P.ell(cx, 7, 3.4, 3.4, R); P.pts([[cx + s * 0, 3], [cx + s * 0, 4], [cx + s * 1, 4], [cx + s * 0, 5], [cx + s * 1, 5], [cx + s * 1, 3]].map(([x, y]) => [Math.round(x), y])); };
    claw(4.5, 1); claw(23.5, -1);
    // słupki oczu
    P.pts([[11, 11], [11, 12], [17, 11], [17, 12]], D, 1);
    P.ell(14, 17, 8.4, 5.2, R);                                            // pancerz
    PW.eye(P, 10, 8); PW.eye(P, 16, 8);
    PW.blush(P, 9, 18); PW.blush(P, 18, 18);
    P.pts([[12, 18], [13, 19], [14, 19], [15, 19], [16, 18]], "#7a1c16", 1);
    P.pts([[9, 14], [10, 14], [18, 14], [19, 14]], Lt, 1);                // jaśniejsze plamki
    return PX.finish(P, { shine: [[8, 15], [3, 6]] });
} });

RYS.push({ id: "konik", n: "Konik morski (siatka 29)", v: 9, draw() {
    const P = PX.canvas(29), Y = "#ffb52e", L = "#ffe39a", Fn = "#ff8f3a";
    // płetwa grzbietowa z tyłu
    PW.poly(P, [[9, 12], [5.5, 13.5], [6, 17], [9.5, 17]], Fn);
    // ogon: łuk w dół i zawinięcie do przodu
    const tail = [[12, 21], [12, 22], [11, 23], [11, 24], [12, 25], [13, 26], [14, 26], [15, 26], [16, 25], [16, 24], [15, 23], [14, 23]];
    tail.forEach(([x, y]) => P.set(x, y, Y)); P.rect(11, 20, 3, 3, Y).set(10, 22, Y).set(10, 23, Y).set(10, 24, Y).set(11, 25, Y).set(12, 26, Y).set(13, 27, Y).set(14, 27, Y).set(15, 27, Y).set(16, 26, Y).set(17, 25, Y).set(17, 24, Y);
    // brzuch (wypukły do przodu, w prawo)
    P.ell(12.8, 15.2, 4.2, 5.8, Y);
    P.rect(10, 8, 5, 4, Y);                                                // szyja
    P.ell(12.5, 6, 4, 3.6, Y);                                             // łebek
    P.rect(15, 6, 4, 2, Y); P.rect(19, 5, 2, 4, Y);                       // pyszczek-rurka z lejkiem
    P.pts([[10, 2], [12, 1], [14, 2], [11, 2], [13, 2]], Fn);              // korona
    // paski na brzuchu
    for (let y = 11; y <= 20; y += 2) for (let x = 13; x <= 17; x++) if (P.g[y][x] && P.g[y][x + 1] === null) { P.set(x - 1, y, L, 1); P.set(x - 2, y, L, 1); break; }
    PW.eye(P, 12, 4);
    PW.blush(P, 14, 9);
    return PX.finish(P, { shine: [[10, 4]] });
} });

RYS.push({ id: "zolw", n: "Żółw morski (siatka 29)", v: 5, draw() {
    const P = PX.canvas(29), G = "#4fb04f", Gd = "#2f7d34", Gl = "#a5d86b", S = "#8bd06a", Sd = "#5ea844";
    PW.poly(P, [[17, 17], [23, 21], [24, 23], [20, 22], [15, 19]], S);    // przednia płetwa
    PW.poly(P, [[5, 17], [2, 21], [5, 21], [8, 18]], S);                  // tylna płetwa
    P.ell(22.5, 12.5, 3.6, 3.3, S); P.rect(19, 12, 3, 4, S);               // głowa i szyja
    P.ell(12, 15, 9.5, 7.5, G, (x, y) => y <= 16);                         // skorupa
    P.rect(3, 16, 19, 2, Gl);                                              // brzeg skorupy
    // płytki
    P.pts([[9, 10], [10, 9], [11, 9], [12, 9], [13, 9], [14, 10], [14, 11], [13, 12], [9, 11], [10, 12], [11, 12], [12, 12]], Gd, 1);
    P.pts([[6, 12], [6, 13], [5, 14], [17, 12], [17, 13], [18, 14], [12, 13], [12, 14], [12, 15]], Gd, 1);
    PW.eye(P, 22, 10);
    PW.blush(P, 23, 14);
    P.pts([[25, 14], [25, 15]], Sd, 1);
    return PX.finish(P, { shine: [[8, 9]] });
} });

RYS.push({ id: "osmiornica", n: "Ośmiornica (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), M = "#a66be2", Lm = "#d6b3ff";
    P.ell(14, 10, 8.4, 8.2, M, (x, y) => y <= 14);                        // głowa
    P.rect(6, 14, 17, 3, M);
    // 6 macek z zawiniętymi końcami
    const tent = (x0, s, len) => { for (let i = 0; i < len; i++) { P.set(x0 + Math.round(s * i * 0.3), 17 + i, M); P.set(x0 + 1 + Math.round(s * i * 0.3), 17 + i, M); } const ex = x0 + Math.round(s * (len - 1) * 0.3), ey = 17 + len; P.set(ex + (s > 0 ? 2 : -1), ey - 1, M).set(ex + (s > 0 ? 1 : 0), ey, M).set(ex + (s > 0 ? 2 : -1), ey, M); };
    tent(6, -1, 6); tent(9, -0.5, 7); tent(12, 0, 6); tent(15, 0, 6); tent(18, 0.5, 7); tent(21, 1, 6);
    // przyssawki
    P.pts([[9, 20], [10, 22], [17, 20], [18, 22], [12, 19], [15, 21]], Lm, 1);
    P.pts([[9, 6], [10, 5]], Lm, 1);                                       // plamki na głowie
    P.pts([[19, 6], [18, 4]], Lm, 1);
    PW.eye(P, 9, 9); PW.eye(P, 16, 9);
    PW.blush(P, 8, 13); PW.blush(P, 19, 13);
    P.pts([[13, 14], [14, 15], [15, 14]], "#4a1f7a", 1);
    return PX.finish(P, { shine: [[10, 3]] });
} });
PW.half = (rows) => rows.map((r) => { r = r.padEnd(15, "."); return r + r.slice(0, 14).split("").reverse().join(""); });

RYS.push({ id: "rybka", n: "Rybka-błazenek (siatka 29, ogon wachlarz)", v: 4, draw() {
    const P = PX.canvas(29), O = "#ff8a26", F = "#ff9d3d", S = "#ffffff", E = "#3a1a08";
    PW.poly(P, [[9, 14], [4, 7.5], [2.5, 9], [4, 14], [2.5, 19], [4, 20.5]], F); // ogon-wachlarz z wcięciem
    P.ell(14, 8.5, 5, 3, F, (x, y) => y <= 9);
    P.ell(13, 19.6, 2.6, 2, F, (x, y) => y >= 19);
    P.ell(15, 14, 9.2, 6.6, O);
    const band = (cx, w) => { for (let y = 6; y <= 21; y++) for (let x = 0; x < 29; x++) { if (!P.g[y][x]) continue; const bx = cx - 0.05 * (y - 14) * (y - 14); const d = x - bx; if (d >= -w && d < w) P.set(x, y, S); else if (d >= -w - 1 && d < w + 1 && P.g[y][x] !== S) P.set(x, y, E, 1); } };
    band(18.2, 1); band(11, 1);
    PW.eye(P, 20, 11);
    PW.blush(P, 21, 16);
    P.pts([[24, 15], [23, 16]], "#a3401a", 1);
    return PX.finish(P, { shine: [[14, 9]] });
} });

RYS.push({ id: "muszelka", n: "Muszelka-przegrzebek (żeberka liniami)", v: 4, draw() {
    const P = PX.canvas(29), A = "#ffb8c8", D = "#e86e90", hx = 14, hy = 21.5, per = 0.27;
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const u = (x - hx) / 11.2, v = (hy - y) / 15, rn = Math.hypot(u, v), a = Math.atan2(u, v);
        if (v < 0 || Math.abs(a) > 1.22) continue;
        const f = a / per + 0.5, fr = f - Math.floor(f), off = Math.abs(fr - 0.5);   // off 0.5 = środek żeberka, 0 = granica
        const lim = 1 - 0.075 * Math.max(0, 1 - off / 0.22);                        // ząbki brzegu między żeberkami
        if (rn > lim) continue;
        const line = off < 0.5 / Math.max(1, rn * 13 * per) && rn > 0.28 && rn < lim - 0.06;
        P.set(x, y, A, 0);
        if (line) P.set(x, y, D, 1);
    }
    P.rect(9, 20, 11, 3, A).rect(10, 23, 9, 1, A);
    P.pts([[13, 21], [14, 21], [15, 21]], D, 1);
    return PX.finish(P, { shine: [[10, 10], [11, 9]] });
} });

RYS.push({ id: "krab", n: "Krab (siatka 29, oczy na pancerzu)", v: 14, draw() {
    const P = PX.canvas(29).map(PW.half([
        "",
        "",
        "...RR.RR",
        "..RRR.RRR",
        "..RRRRRRR",
        "..RRRRRRR",
        "...RRRRR",
        "....RRR",
        ".....RR",
        "......RR..RRRRR",
        ".......RRRRRRRR",
        "......RRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        "......RRRRRRRRR",
        ".......RRRRRRRR",
        ".........RRRRRR",
    ]), { R: "#e8483e" });
    const D = "#b8322a";
    [[5, 14, 2, 17], [6, 17, 3, 20]].forEach(([a, b, c, d]) => { P.line(a, b, c, d, D); P.line(28 - a, b, 28 - c, d, D); });
    PW.eye(P, 10, 11); PW.eye(P, 16, 11);
    PW.blush(P, 8, 15); PW.blush(P, 19, 15);
    P.pts([[12, 16], [13, 17], [14, 17], [15, 17], [16, 16]], "#7a1c16", 1);
    P.pts([[13, 10], [15, 10], [14, 11]], "#ff8c78", 1);
    return PX.finish(P, { shine: [[3, 4], [7, 12]] });
} });

RYS.push({ id: "konik", n: "Konik morski (siatka 29, ogon spirala)", v: 10, draw() {
    const P = PX.canvas(29), Y = "#ffb52e", L = "#ffe39a", Fn = "#ff8f3a";
    PW.poly(P, [[9, 12], [5.5, 13.5], [6, 17], [9.5, 17]], Fn);
    P.ell(12.8, 15.2, 4.2, 5.8, Y);
    P.rect(11, 20, 3, 2, Y).rect(11, 22, 2, 2, Y).rect(11, 24, 2, 1, Y);
    P.pts([[12, 25], [13, 25], [13, 26], [14, 26], [15, 26], [16, 25], [16, 24], [15, 23], [14, 23]], Y);
    P.rect(10, 8, 5, 4, Y);
    P.ell(12.5, 6, 4, 3.6, Y);
    P.rect(15, 6, 4, 2, Y); P.rect(19, 5, 2, 4, Y);
    P.pts([[10, 2], [12, 1], [14, 2], [11, 2], [13, 2]], Fn);
    for (let y = 11; y <= 20; y += 2) for (let x = 13; x <= 17; x++) if (P.g[y][x] && P.g[y][x + 1] === null) { P.set(x - 1, y, L, 1); P.set(x - 2, y, L, 1); break; }
    PW.eye(P, 12, 4);
    PW.blush(P, 14, 9);
    return PX.finish(P, { shine: [[10, 4]] });
} });

RYS.push({ id: "zolw", n: "Żółw morski (wyższa skorupa, uśmiech)", v: 6, draw() {
    const P = PX.canvas(29), G = "#4fb04f", Gd = "#2f7d34", Gl = "#a5d86b", S = "#8bd06a";
    PW.poly(P, [[16, 16], [22, 20], [23.5, 23], [19, 22], [14, 18.5]], S);
    PW.poly(P, [[6, 16], [2, 20], [5.5, 20.5], [8.5, 17.5]], S);
    P.ell(22.5, 11.5, 3.8, 3.4, S); P.rect(19, 11, 3, 5, S);
    P.ell(12, 16, 9.5, 9, G, (x, y) => y <= 16);
    P.rect(3, 16, 19, 2, Gl);
    // płytki: środkowy sześciokąt i dwa boczne
    P.pts([[10, 9], [11, 9], [12, 9], [13, 9], [9, 10], [14, 10], [9, 11], [14, 11], [9, 12], [14, 12], [10, 13], [11, 13], [12, 13], [13, 13]], Gd, 1);
    P.pts([[10, 8], [13, 8], [11, 14], [12, 14], [11, 15], [12, 15], [8, 10], [7, 10], [6, 11], [15, 10], [16, 10], [17, 11], [8, 13], [7, 14], [15, 13], [16, 14]], Gd, 1);
    PW.eye(P, 21, 9);
    PW.blush(P, 22, 13);
    P.pts([[24, 13], [25, 12]], "#3f7f2e", 1);
    return PX.finish(P, { shine: [[7, 9]] });
} });

RYS.push({ id: "muszelka", n: "Muszelka-przegrzebek (7 żeberek)", v: 5, draw() {
    const P = PX.canvas(29), A = "#ffb8c8", D = "#e86e90", hx = 14, hy = 21.5, per = 0.34;
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const u = (x - hx) / 11.2, v = (hy - y) / 15, rn = Math.hypot(u, v), a = Math.atan2(u, v);
        if (v < 0 || Math.abs(a) > 1.2) continue;
        const f = a / per + 0.5, fr = f - Math.floor(f), off = Math.abs(fr - 0.5);
        const lim = 1 - 0.08 * Math.max(0, 1 - off / 0.2);
        if (rn > lim) continue;
        P.set(x, y, A);
        if (off < 0.42 / (rn * 15 * per) && rn > 0.42 && rn < lim - 0.07) P.set(x, y, D, 1);
    }
    P.rect(8, 20, 13, 3, A);
    P.pts([[11, 21], [17, 21]], D, 1);
    return PX.finish(P, { shine: [[10, 10], [11, 9]] });
} });

RYS.push({ id: "krab", n: "Krab (szczypce z nacięciem)", v: 15, draw() {
    const P = PX.canvas(29).map(PW.half([
        "",
        "",
        "...RRR",
        "..RRRRR",
        "..RRRRRR",
        "..RRRRRR",
        "...RRRRR",
        "....RRR",
        ".....RR",
        "......RR..RRRRR",
        ".......RRRRRRRR",
        "......RRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        "......RRRRRRRRR",
        ".......RRRRRRRR",
        ".........RRRRRR",
    ]), { R: "#e8483e" });
    P.pts([[7, 3], [6, 4], [5, 5], [21, 3], [22, 4], [23, 5]]);          // nacięcie szczypiec
    const D = "#b8322a";
    [[[4, 14], [3, 15], [3, 16]], [[5, 16], [4, 17], [4, 18]]].forEach((leg) => leg.forEach(([x, y]) => { P.set(x, y, D).set(x + 1, y, D); P.set(27 - x, y, D).set(28 - x, y, D); }));
    PW.eye(P, 10, 11); PW.eye(P, 16, 11);
    PW.blush(P, 8, 15); PW.blush(P, 19, 15);
    P.pts([[12, 16], [13, 17], [14, 17], [15, 17], [16, 16]], "#7a1c16", 1);
    P.pts([[13, 10], [15, 10], [14, 11]], "#ff8c78", 1);
    return PX.finish(P, { shine: [[3, 4], [7, 12]] });
} });

RYS.push({ id: "muszelka", n: "Muszelka-przegrzebek (żeberka kreską)", v: 6, draw() {
    const P = PX.canvas(29), A = "#ffb8c8", D = "#e8708f", hx = 14, hy = 21, RX = 11, RY = 15.5, AM = 1.15;
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const u = (x - hx) / RX, v = (hy - y) / RY;
        if (v >= 0 && Math.hypot(u, v) <= 1 && Math.abs(Math.atan2(u, v)) <= AM) P.set(x, y, A);
    }
    const at = (a, r) => [Math.round(hx + Math.sin(a) * r * RX), Math.round(hy - Math.cos(a) * r * RY)];
    [-0.82, -0.49, -0.165, 0.165, 0.49, 0.82].forEach((a) => {
        const [x0, y0] = at(a, 0.4), [x1, y1] = at(a, 0.9); P.line(x0, y0, x1, y1, D, 1);
        const [ex, ey] = at(a, 1); P.clear(ex, ey);                       // ząbek na brzegu
    });
    P.rect(8, 19, 13, 3, A);
    P.pts([[11, 20], [17, 20]], D, 1);
    return PX.finish(P, { shine: [[10, 9], [11, 8]] });
} });

RYS.push({ id: "krab", n: "Krab (szczypce z nacięciem, nóżki)", v: 16, draw() {
    const P = PX.canvas(29).map(PW.half([
        "",
        "",
        "",
        "...RRR",
        "..RRRRR",
        "..RRRRRR",
        "..RRRRRR",
        "...RRRRR",
        "....RRR",
        ".....RR...RRRRR",
        "......RRRRRRRRR",
        "......RRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        "......RRRRRRRRR",
        ".......RRRRRRRR",
        ".........RRRRRR",
    ]), { R: "#e8483e" });
    P.pts([[6, 4], [5, 5], [22, 4], [23, 5]]);                            // nacięcie szczypiec
    const D = "#b8322a";
    [[4, 13], [3, 14], [2, 15], [4, 16], [3, 17], [2, 18]].forEach(([x, y]) => { P.set(x, y, D); P.set(28 - x, y, D); });
    PW.eye(P, 10, 11); PW.eye(P, 16, 11);
    PW.blush(P, 8, 15); PW.blush(P, 19, 15);
    P.pts([[12, 16], [13, 17], [14, 17], [15, 17], [16, 16]], "#7a1c16", 1);
    P.pts([[13, 10], [15, 10], [14, 11]], "#ff8c78", 1);
    return PX.finish(P, { shine: [[3, 5], [7, 12]] });
} });

RYS.push({ id: "krab", n: "Krab (szczypce otwarte do środka)", v: 17, draw() {
    const P = PX.canvas(29).map(PW.half([
        "",
        "..RRR",
        ".RRRRR",
        ".RRR...R",
        ".RRRR.RR",
        ".RRRRRRR",
        "..RRRRRR",
        "...RRRR",
        ".....RR",
        "......RR..RRRRR",
        ".......RRRRRRRR",
        "......RRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        "......RRRRRRRRR",
        ".......RRRRRRRR",
        ".........RRRRRR",
    ]), { R: "#e8483e" });
    const D = "#b8322a";
    [[4, 13], [3, 14], [2, 15], [4, 16], [3, 17], [2, 18]].forEach(([x, y]) => { P.set(x, y, D); P.set(28 - x, y, D); });
    PW.eye(P, 10, 11); PW.eye(P, 16, 11);
    PW.blush(P, 8, 15); PW.blush(P, 19, 15);
    P.pts([[12, 16], [13, 17], [14, 17], [15, 17], [16, 16]], "#7a1c16", 1);
    P.pts([[13, 10], [15, 10], [14, 11]], "#ff8c78", 1);
    return PX.finish(P, { shine: [[3, 3], [7, 12]] });
} });

RYS.push({ id: "krab", n: "Krab (węższy)", v: 18, draw() {
    const P = PX.canvas(29).map(PW.half([
        "",
        "."+"..RRR",
        "."+".RRRRR",
        "."+".RRR...R",
        "."+".RRRR.RR",
        "."+".RRRRRRR",
        "."+"..RRRRRR",
        "."+"...RRRR",
        ".....RR",
        "......RR..RRRRR",
        ".......RRRRRRRR",
        "......RRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        ".....RRRRRRRRRR",
        "......RRRRRRRRR",
        ".......RRRRRRRR",
        ".........RRRRRR",
    ]), { R: "#e8483e" });
    const D = "#b8322a";
    [[4, 13], [3, 14], [3, 15], [5, 16], [4, 17], [4, 18]].forEach(([x, y]) => { P.set(x, y, D); P.set(28 - x, y, D); });
    PW.eye(P, 10, 11); PW.eye(P, 16, 11);
    PW.blush(P, 8, 15); PW.blush(P, 19, 15);
    P.pts([[12, 16], [13, 17], [14, 17], [15, 17], [16, 16]], "#7a1c16", 1);
    P.pts([[13, 10], [15, 10], [14, 11]], "#ff8c78", 1);
    return PX.finish(P, { shine: [[4, 3], [7, 12]] });
} });

// ── Gwiazdka i żółw: druga runda (uwagi Arka „do dopracowania”) ──
PW.star = (P, cx, cy, rin, rout, pw, rot, col) => {
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy), a = Math.atan2(dx, -dy) - rot;
        if (r <= rin + (rout - rin) * Math.pow(Math.abs(Math.cos((5 * a) / 2)), pw)) P.set(x, y, col);
    }
};
RYS.push({ id: "rozgwiazda", n: "Rozgwiazda A: smukła, grzbiet ramion", v: 4, draw() {
    const P = PX.canvas(29), R = "#ff7a5c", L = "#ffb08f", cx = 14, cy = 15;
    PW.star(P, cx, cy, 4.6, 11.5, 2.4, 0, R);
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5; for (let d = 5; d <= 9; d += 2) P.set(Math.round(cx + Math.sin(a) * d), Math.round(cy - Math.cos(a) * d), L, 1); }
    PW.eye(P, 11, 12); PW.eye(P, 15, 12);
    P.pts([[13, 17], [14, 17], [15, 17]], "#a8332a", 1);
    return PX.finish(P, { shine: [[14, 5]] });
} });
RYS.push({ id: "rozgwiazda", n: "Rozgwiazda B: pucołowata, jasny środek", v: 5, draw() {
    const P = PX.canvas(29), R = "#ff8a5c", M = "#ffa97a", cx = 14, cy = 15;
    PW.star(P, cx, cy, 6, 11.5, 1.1, 0, R);
    PW.star(P, cx, cy, 3.5, 6.5, 1.1, 0, M);
    PW.eye(P, 10, 12); PW.eye(P, 16, 12);
    PW.blush(P, 9, 17, "#ff5f7a"); PW.blush(P, 18, 17, "#ff5f7a");
    P.pts([[13, 17], [14, 18], [15, 17]], "#9a2a20", 1);
    return PX.finish(P, { shine: [[14, 5], [13, 6]] });
} });
RYS.push({ id: "rozgwiazda", n: "Rozgwiazda C: lekko przechylona, macha", v: 6, draw() {
    const P = PX.canvas(29), R = "#ff7d63", L = "#ffc2a8", cx = 14, cy = 15, rot = 0.16;
    PW.star(P, cx, cy, 5, 11.6, 1.9, rot, R);
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5 + rot; P.set(Math.round(cx + Math.sin(a) * 8.5), Math.round(cy - Math.cos(a) * 8.5), L, 1); }
    PW.eye(P, 11, 12); PW.eye(P, 16, 13);
    PW.blush(P, 10, 17); PW.blush(P, 18, 18);
    P.pts([[13, 18], [14, 19], [15, 19], [16, 18]], "#a8332a", 1);
    return PX.finish(P, { shine: [[18, 5]] });
} });

RYS.push({ id: "zolw", n: "Żółw A: morski z góry, 4 płetwy", v: 7, draw() {
    const P = PX.canvas(29), G = "#5cb85c", Gd = "#2f7d34", Gl = "#b5e07a", S = "#8bd06a";
    PW.poly(P, [[9, 11], [3, 7], [2.5, 10], [8, 14]], S); PW.poly(P, [[19, 11], [25, 7], [25.5, 10], [20, 14]], S);   // przednie płetwy
    PW.poly(P, [[10, 20], [6, 24], [9, 24.5], [12, 21]], S); PW.poly(P, [[18, 20], [22, 24], [19, 24.5], [16, 21]], S); // tylne
    P.ell(14, 5, 3, 3, S);                                                     // głowa
    P.ell(14, 15, 7, 8, Gl);                                                    // brzeg skorupy
    P.ell(14, 15, 5.6, 6.6, G);
    P.pts([[12, 12], [13, 11], [14, 11], [15, 11], [16, 12], [16, 13], [16, 14], [15, 15], [14, 15], [13, 15], [12, 14], [12, 13]], Gd, 1);
    P.pts([[14, 16], [14, 17], [13, 18], [15, 18], [11, 15], [10, 16], [17, 15], [18, 16], [11, 11], [10, 10], [17, 11], [18, 10]], Gd, 1);
    P.pts([[12, 4], [16, 4]], C.K, 1).pts([[12, 3], [16, 3]], C.W, 1);         // oczka z góry
    P.pts([[13, 7], [14, 7], [15, 7]], "#3f7f2e", 1);
    return PX.finish(P, { shine: [[11, 9]] });
} });
RYS.push({ id: "zolw", n: "Żółw B: z boku, wysoka kopuła, duża główka", v: 8, draw() {
    const P = PX.canvas(29), G = "#4fb04f", Gd = "#2f7d34", Gl = "#ffd98a", S = "#8bd06a";
    P.rect(6, 18, 4, 4, S).rect(15, 18, 4, 4, S);                              // nóżki
    P.pts([[2, 17], [3, 17], [3, 16]], S);                                      // ogonek
    P.ell(22, 12, 4.6, 4.2, S); P.rect(18, 14, 3, 4, S);                        // duża główka
    P.ell(11.5, 17, 8.5, 10, G, (x, y) => y <= 17);                            // kopuła
    P.rect(3, 17, 18, 2, Gl);                                                   // jasny brzeg
    P.pts([[9, 10], [10, 9], [11, 9], [12, 9], [13, 9], [14, 10], [14, 11], [14, 12], [13, 13], [12, 13], [11, 13], [10, 13], [9, 12], [9, 11]], Gd, 1);
    P.pts([[11, 14], [12, 14], [11, 15], [12, 15], [11, 16], [12, 16], [8, 10], [7, 11], [6, 12], [8, 13], [7, 14], [6, 15], [15, 10], [16, 11], [17, 12], [15, 13], [16, 14], [17, 15]], Gd, 1);
    PW.eye(P, 21, 10);
    PW.blush(P, 23, 14);
    P.pts([[24, 14], [25, 14], [26, 13]], "#3f7f2e", 1);
    return PX.finish(P, { shine: [[7, 10], [8, 9]] });
} });
RYS.push({ id: "zolw", n: "Żółw C: morski, płynie w górę", v: 9, draw() {
    const P = PX.canvas(29), G = "#4fb04f", Gd = "#2f7d34", Gl = "#a5d86b", S = "#8bd06a";
    PW.poly(P, [[14, 14], [18, 20], [16, 22.5], [12, 17]], S);                    // przednia płetwa w dół
    PW.poly(P, [[6, 15], [2.5, 19], [5.5, 20], [8.5, 16]], S);                       // tylna
    P.ell(22, 7.5, 3.6, 3.3, S); P.pts([[18, 9], [19, 9], [19, 10], [18, 10], [17, 10], [17, 11], [18, 11]], S);
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {                   // skorupa przechylona
        const u = x - 11.5, v = y - 13, a = -0.45, xr = u * Math.cos(a) - v * Math.sin(a), yr = u * Math.sin(a) + v * Math.cos(a);
        if ((xr / 8.4) ** 2 + (yr / 6.2) ** 2 <= 1 && yr <= 2.2) P.set(x, y, yr > 0.8 ? Gl : G);
    }
    P.pts([[10, 9], [11, 8], [12, 8], [13, 9], [13, 10], [12, 11], [11, 11], [10, 10]], Gd, 1);
    P.pts([[7, 11], [6, 12], [15, 7], [16, 7], [9, 13], [10, 14], [14, 11], [15, 11]], Gd, 1);
    PW.eye(P, 21, 5);
    PW.blush(P, 22, 9);
    P.pts([[24, 9], [25, 8]], "#3f7f2e", 1);
    return PX.finish(P, { shine: [[8, 9]] });
} });
RYS.push({ id: "zolw", n: "Żółw C: kopuła jak B, płetwy morskie", v: 10, draw() {
    const P = PX.canvas(29), G = "#4fb04f", Gd = "#2f7d34", Gl = "#a5d86b", S = "#8bd06a";
    PW.poly(P, [[13, 17], [20, 21], [21.5, 24], [16, 23], [11, 19]], S);         // przednia płetwa
    PW.poly(P, [[6, 17], [1.5, 21], [5, 21.5], [9, 18]], S);                    // tylna płetwa
    P.ell(22, 12, 4.6, 4.2, S); P.rect(18, 14, 3, 4, S);
    P.ell(11.5, 17, 8.5, 10, G, (x, y) => y <= 17);
    P.rect(3, 17, 18, 2, Gl);
    P.pts([[9, 10], [10, 9], [11, 9], [12, 9], [13, 9], [14, 10], [14, 11], [14, 12], [13, 13], [12, 13], [11, 13], [10, 13], [9, 12], [9, 11]], Gd, 1);
    P.pts([[11, 14], [12, 14], [11, 15], [12, 15], [11, 16], [12, 16], [8, 10], [7, 11], [6, 12], [8, 13], [7, 14], [6, 15], [15, 10], [16, 11], [17, 12], [15, 13], [16, 14], [17, 15]], Gd, 1);
    PW.eye(P, 21, 10);
    PW.blush(P, 23, 14);
    P.pts([[24, 14], [25, 14], [26, 13]], "#3f7f2e", 1);
    return PX.finish(P, { shine: [[7, 10], [8, 9]] });
} });
RYS.push({ id: "rozgwiazda", n: "Rozgwiazda C2: przechylona, ostrzejsze ramiona", v: 7, draw() {
    const P = PX.canvas(29), R = "#ff7d63", L = "#ffc2a8", cx = 14, cy = 15, rot = 0.16;
    PW.star(P, cx, cy, 4.8, 12, 2.7, rot, R);
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5 + rot; P.set(Math.round(cx + Math.sin(a) * 8), Math.round(cy - Math.cos(a) * 8), L, 1); }
    PW.eye(P, 11, 12); PW.eye(P, 16, 13);
    PW.blush(P, 10, 17); PW.blush(P, 18, 18);
    P.pts([[13, 18], [14, 19], [15, 19], [16, 18]], "#a8332a", 1);
    return PX.finish(P, { shine: [[17, 5]] });
} });
RYS.push({ id: "rozgwiazda", n: "Rozgwiazda C3: przechylona, szpiczaste ramiona", v: 8, draw() {
    const P = PX.canvas(29), R = "#ff7d63", L = "#ffc2a8", cx = 14, cy = 15, rot = 0.16, per = (2 * Math.PI) / 5;
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy), a = Math.atan2(dx, -dy) - rot;
        const d = Math.abs(((a / per) % 1 + 1.5) % 1 - 0.5) * 2;           // 0 = oś ramienia, 1 = między ramionami
        if (r <= 5.2 + 7 * Math.pow(Math.max(0, 1 - d), 1.35)) P.set(x, y, R);
    }
    for (let i = 0; i < 5; i++) { const a = i * per + rot; P.set(Math.round(cx + Math.sin(a) * 8), Math.round(cy - Math.cos(a) * 8), L, 1); }
    PW.eye(P, 11, 12); PW.eye(P, 16, 13);
    PW.blush(P, 10, 17); PW.blush(P, 18, 18);
    P.pts([[13, 18], [14, 19], [15, 19], [16, 18]], "#a8332a", 1);
    return PX.finish(P, { shine: [[17, 5]] });
} });

// ── LAS, odsłona 2 (siatka 29, styl delfina) ──
RYS.push({ id: "jagody", n: "Jagody (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), B = "#4a5fd0", Bd = "#2c3a8f", G = "#4caf50";
    PW.poly(P, [[14, 9], [8, 4], [4, 5], [7, 9]], G); PW.poly(P, [[14, 9], [20, 3], [24, 4], [21, 8]], "#6cc04a");  // listki
    P.line(14, 9, 14, 11, "#6b4a2b", 1);
    P.ell(9, 18, 5, 5, B); P.ell(19.5, 18, 5, 5, B); P.ell(14.2, 13.6, 4.6, 4.6, B);
    const crown = (x, y) => P.pts([[x, y], [x - 1, y - 1], [x + 1, y - 1], [x, y - 1]], Bd, 1);
    crown(14, 11); crown(9, 16); crown(20, 16);
    return PX.finish(P, { shine: [[6, 16], [7, 15], [12, 12], [17, 16]] });
} });
RYS.push({ id: "grzyb", n: "Muchomorek (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), R = "#e8483e", S = "#fff1d6";
    P.ell(14, 19.5, 4.6, 5.5, S, (x, y) => y >= 14);                         // nóżka
    P.ell(14, 12, 11, 8, R, (x, y) => y <= 12); P.rect(3, 12, 23, 2, R);       // kapelusz
    P.rect(5, 14, 19, 1, "#f2d7b8");                                            // blaszki
    [[9, 7], [10, 7], [9, 8], [10, 8], [16, 6], [17, 6], [17, 5], [16, 5], [20, 10], [21, 10], [6, 11], [13, 10], [14, 10]].forEach(([x, y]) => P.set(x, y, "#ffffff", 1));
    PW.eye(P, 10, 16); PW.eye(P, 16, 16);
    PW.blush(P, 9, 21); PW.blush(P, 18, 21);
    P.pts([[13, 21], [14, 22], [15, 21]], "#a0522d", 1);
    return PX.finish(P, { shine: [[7, 8]] });
} });
RYS.push({ id: "szyszka", n: "Szyszka (siatka 29)", v: 5, draw() {
    const P = PX.canvas(29), Br = "#a0612f", Lt = "#d39556", Dk = "#6b3d1c";
    P.ell(14, 15, 7, 10, Br);
    for (let row = 0; row < 7; row++) {                                          // łuski: łuki przesunięte co rząd
        const y = 7 + row * 3, off = row % 2 ? 2 : 0;
        for (let x = 6 + off; x <= 22; x += 4) { if (!P.g[y] || !P.g[y][x]) continue; P.set(x, y, Lt, 1).set(x + 1, y, Lt, 1); if (P.g[y + 1][x - 1]) P.set(x - 1, y + 1, Dk, 1); if (P.g[y + 1][x + 2]) P.set(x + 2, y + 1, Dk, 1); }
    }
    P.rect(13, 3, 2, 3, "#6b4a2b");                                              // ogonek
    return PX.finish(P, { shine: [[10, 8]] });
} });
RYS.push({ id: "jez", n: "Jeżyk z boku (siatka 29)", v: 4, draw() {
    const P = PX.canvas(29), Sp = "#7a4a26", Sl = "#a8703e", F = "#f2cf9b";
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {                   // kolce: ząbkowany grzbiet
        const dx = x - 12, dy = y - 15, a = Math.atan2(dy, dx), r = Math.hypot(dx / 9.5, dy / 8);
        if (y <= 19 && r <= 1 + 0.16 * Math.max(0, Math.cos(a * 9))) P.set(x, y, Sp);
    }
    for (let y = 9; y <= 18; y += 3) for (let x = 5; x <= 17; x += 4) if (P.g[y][x + (y % 2)]) P.set(x + (y % 2), y, Sl, 1).set(x + (y % 2) + 1, y - 1, Sl, 1);
    P.ell(20.5, 15.5, 5, 4.4, F); PW.poly(P, [[23, 13], [27.5, 16], [23, 18.5]], F);  // pyszczek
    P.pts([[27, 15], [27, 16], [26, 15], [26, 16]], C.K, 1);                   // nosek
    P.rect(4, 19, 21, 2, F, ); P.rect(7, 21, 3, 2, "#c9a06a").rect(17, 21, 3, 2, "#c9a06a");
    PW.eye(P, 19, 12);
    PW.blush(P, 19, 17);
    return PX.finish(P, { shine: [[7, 8]] });
} });
RYS.push({ id: "jagody", n: "Jagody (rozdzielone)", v: 4, draw() {
    const P = PX.canvas(29), B = "#4a5fd0", Bd = "#26306f", G = "#4caf50";
    PW.poly(P, [[14, 9], [8, 4], [4, 5], [7, 9]], G); PW.poly(P, [[14, 9], [20, 3], [24, 4], [21, 8]], "#6cc04a");
    P.line(14, 8, 14, 10, "#6b4a2b", 1);
    const berry = (cx, cy, r) => { P.ell(cx, cy, r + 1, r + 1, Bd); P.ell(cx, cy, r, r, B); P.pts([[Math.round(cx), Math.round(cy - r + 1)], [Math.round(cx) - 1, Math.round(cy - r + 1)], [Math.round(cx) + 1, Math.round(cy - r + 1)], [Math.round(cx), Math.round(cy - r + 2)]], Bd, 1); };
    berry(14.2, 13.6, 4.2); berry(8.8, 19, 4.4); berry(19.6, 19, 4.4);
    return PX.finish(P, { shine: [[6, 17], [7, 16], [12, 12], [17, 17]] });
} });
RYS.push({ id: "grzyb", n: "Muchomorek (szersza nóżka)", v: 4, draw() {
    const P = PX.canvas(29), R = "#e8483e", S = "#fff1d6";
    P.rect(9, 14, 11, 8, S); P.ell(14, 21, 5.5, 3, S);
    P.ell(14, 12, 11, 8, R, (x, y) => y <= 12); P.rect(3, 12, 23, 2, R);
    P.rect(6, 14, 17, 1, "#e9c9a2");
    [[9, 7], [10, 7], [9, 8], [10, 8], [16, 6], [17, 6], [17, 5], [16, 5], [20, 10], [21, 10], [6, 11], [13, 10], [14, 10]].forEach(([x, y]) => P.set(x, y, "#ffffff", 1));
    PW.eye(P, 10, 16); PW.eye(P, 16, 16);
    PW.blush(P, 9, 20, "#ff9fb8"); PW.blush(P, 18, 20);
    P.pts([[13, 20], [14, 21], [15, 20]], "#a0522d", 1);
    return PX.finish(P, { shine: [[7, 8]] });
} });
RYS.push({ id: "szyszka", n: "Szyszka (łuski w kratkę ukośną)", v: 6, draw() {
    const P = PX.canvas(29), Br = "#b0703a", Lt = "#dca066", Dk = "#6b3d1c";
    P.ell(14, 15.5, 6.6, 9.8, Br);
    for (let y = 7; y < 26; y++) for (let x = 0; x < 29; x++) {
        if (!P.g[y][x]) continue;
        const a = (x + y) % 4, b = (x - y + 40) % 4;
        if (a === 0 || b === 0) P.set(x, y, Dk, 1); else if (a === 2 && b === 2) P.set(x, y, Lt, 1);
    }
    P.rect(13, 3, 2, 3, "#6b4a2b");
    return PX.finish(P, { shine: [[10, 9]] });
} });
RYS.push({ id: "jez", n: "Jeżyk z boku (wyraźne kolce)", v: 5, draw() {
    const P = PX.canvas(29), Sp = "#7a4a26", Sl = "#a8703e", F = "#f2cf9b";
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const dx = x - 12, dy = y - 15.5, a = Math.atan2(dy, dx), r = Math.hypot(dx / 9, dy / 7.5);
        const tri = 1 - Math.abs((((a + Math.PI) / (Math.PI / 6)) % 1) - 0.5) * 2;   // ząbki co 30°
        if (y <= 19 && r <= 1 + (dy < 1 ? 0.3 * tri : 0)) P.set(x, y, Sp);
    }
    for (let y = 10; y <= 18; y += 3) for (let x = 6; x <= 16; x += 4) { const xx = x + (y % 2) * 2; if (P.g[y][xx]) P.set(xx, y, Sl, 1).set(xx + 1, y - 1, Sl, 1); }
    P.ell(20.5, 15.5, 4.6, 4.2, F); PW.poly(P, [[23, 13], [27.5, 16], [23, 18.5]], F);
    P.pts([[27, 15], [27, 16], [26, 15], [26, 16]], C.K, 1);
    P.rect(5, 19, 19, 2, F); P.rect(7, 21, 3, 2, "#c9a06a").rect(17, 21, 3, 2, "#c9a06a");
    PW.eye(P, 20, 12);
    PW.blush(P, 20, 17);
    return PX.finish(P, { shine: [[6, 10]] });
} });
RYS.push({ id: "szyszka", n: "Szyszka (duże łuski)", v: 7, draw() {
    const P = PX.canvas(29), Br = "#b0703a", Lt = "#e0a66a", Dk = "#6b3d1c";
    P.ell(14, 15.5, 6.6, 9.8, Br);
    for (let y = 7; y < 26; y++) for (let x = 0; x < 29; x++) {
        if (!P.g[y][x]) continue;
        const a = ((x + y) % 6 + 6) % 6, b = ((x - y) % 6 + 6) % 6;
        if (a === 0 || b === 0) P.set(x, y, Dk, 1); else if ((a === 3 && b === 2) || (a === 2 && b === 3) || (a === 3 && b === 3)) P.set(x, y, Lt, 1);
    }
    P.rect(13, 3, 2, 3, "#6b4a2b");
    return PX.finish(P, { shine: [[10, 9]] });
} });
RYS.push({ id: "jez", n: "Jeżyk z boku (kolce trójkątami)", v: 6, draw() {
    const P = PX.canvas(29), Sp = "#7a4a26", Sl = "#a8703e", F = "#f2cf9b";
    P.ell(12, 15.5, 8.6, 7, Sp, (x, y) => y <= 19);
    for (let i = 0; i <= 7; i++) {                                               // kolce po łuku grzbietu
        const a = Math.PI * (1.02 + i * 0.125), bx = 12 + Math.cos(a) * 8.6, by = 15.5 + Math.sin(a) * 7;
        const tx = 12 + Math.cos(a - 0.12) * 12, ty = 15.5 + Math.sin(a - 0.12) * 10;
        PW.poly(P, [[bx + Math.sin(a) * 2, by - Math.cos(a) * 2], [tx, ty], [bx - Math.sin(a) * 2, by + Math.cos(a) * 2]], Sp);
    }
    for (let y = 10; y <= 18; y += 3) for (let x = 6; x <= 16; x += 4) { const xx = x + (y % 2) * 2; if (P.g[y][xx]) P.set(xx, y, Sl, 1).set(xx + 1, y - 1, Sl, 1); }
    P.ell(20.5, 15.5, 4.6, 4.2, F); PW.poly(P, [[23, 13], [27.5, 16], [23, 18.5]], F);
    P.pts([[27, 15], [27, 16], [26, 15], [26, 16]], C.K, 1);
    P.rect(5, 19, 19, 2, F); P.rect(7, 21, 3, 2, "#c9a06a").rect(17, 21, 3, 2, "#c9a06a");
    PW.eye(P, 20, 12);
    PW.blush(P, 20, 17);
    return PX.finish(P, { shine: [[6, 12]] });
} });

RYS.push({ id: "jez", n: "Jeżyk z boku (większa buzia)", v: 7, draw() {
    const P = PX.canvas(29), Sp = "#7a4a26", Sl = "#a8703e", F = "#f2cf9b";
    P.ell(12, 15.5, 8.6, 7, Sp, (x, y) => y <= 19);
    for (let i = 0; i <= 7; i++) {                                               // kolce po łuku grzbietu
        const a = Math.PI * (1.02 + i * 0.125), bx = 12 + Math.cos(a) * 8.6, by = 15.5 + Math.sin(a) * 7;
        const tx = 12 + Math.cos(a - 0.12) * 12, ty = 15.5 + Math.sin(a - 0.12) * 10;
        PW.poly(P, [[bx + Math.sin(a) * 2, by - Math.cos(a) * 2], [tx, ty], [bx - Math.sin(a) * 2, by + Math.cos(a) * 2]], Sp);
    }
    for (let y = 10; y <= 18; y += 3) for (let x = 6; x <= 16; x += 4) { const xx = x + (y % 2) * 2; if (P.g[y][xx]) P.set(xx, y, Sl, 1).set(xx + 1, y - 1, Sl, 1); }
    P.ell(20.5, 15, 5.2, 4.8, F); PW.poly(P, [[23, 12.5], [27.5, 16], [23, 18.5]], F);
    P.pts([[27, 15], [27, 16], [26, 15], [26, 16]], C.K, 1);
    P.rect(5, 19, 19, 2, F); P.rect(7, 21, 3, 2, "#c9a06a").rect(17, 21, 3, 2, "#c9a06a");
    PW.eye(P, 21, 12);
    PW.blush(P, 21, 17);
    return PX.finish(P, { shine: [[6, 12]] });
} });
RYS.push({ id: "wiewiorka", n: "Wiewiórka z żołędziem (siatka 29)", v: 7, draw() {
    const P = PX.canvas(29), O = "#d0702c", T = "#b85e22", L = "#f6cf98";
    P.ell(8, 12, 5.2, 8.5, T); P.ell(11, 4.5, 3.6, 2.6, T);                     // ogon
    for (let y = 6; y <= 18; y += 3) P.set(7, y, "#e08a45", 1).set(8, y + 1, "#e08a45", 1);
    P.ell(16, 19, 5, 5.6, O);                                                    // tułów
    P.ell(17, 20, 2.6, 3.8, L);                                                  // brzuszek
    P.ell(18.5, 10.5, 5, 4.6, O);                                                // główka
    PW.poly(P, [[15.5, 7], [16, 2.5], [18.5, 6.5]], O);                          // uszko
    P.pts([[16, 5], [16, 4]], "#8a3f16", 1);
    P.ell(21, 12.5, 2.6, 1.8, L);                                                // pyszczek
    P.rect(13, 24, 4, 2, O).rect(18, 24, 4, 2, O);
    P.ell(21.5, 18.5, 2, 2.2, "#a8703e"); P.rect(19, 16, 5, 1, "#6b4a2b").set(21, 15, "#6b4a2b", 1); // żołądź
    P.pts([[23, 11], [23, 12]], C.K, 1);
    PW.eye(P, 18, 8);
    PW.blush(P, 19, 13);
    return PX.finish(P, { shine: [[5, 7], [16, 8]] });
} });
RYS.push({ id: "sowa", n: "Sówka przodem (siatka 29)", v: 4, draw() {
    const P = PX.canvas(29), Br = "#9b6236", Cr = "#f6e2bd", Wd = "#7a4a28", Or = "#f5a23a";
    P.ell(14, 15, 9, 9.6, Br);
    PW.poly(P, [[5.5, 8], [6, 2.5], [10.5, 6]], Br); PW.poly(P, [[22.5, 8], [22, 2.5], [17.5, 6]], Br);  // pióra-uszy
    P.ell(14, 19.5, 5.6, 4.8, Cr);                                               // brzuszek
    [[12, 17], [16, 17], [14, 19], [11, 21], [17, 21], [14, 22]].forEach(([x, y]) => P.pts([[x, y], [x - 1, y - 1], [x + 1, y - 1]], "#d9b98a", 1));
    P.ell(4.8, 17, 2.4, 5, Wd); P.ell(23.2, 17, 2.4, 5, Wd);                   // skrzydełka
    P.ell(10.2, 10.5, 3.8, 3.6, Cr); P.ell(17.8, 10.5, 3.8, 3.6, Cr);           // tarcze oczu
    PW.eye(P, 9, 9); PW.eye(P, 17, 9);
    P.pts([[13, 13], [14, 13], [15, 13], [14, 14]], Or, 1);                    // dziobek
    P.pts([[11, 25], [12, 25], [16, 25], [17, 25]], Or, 1);
    PW.blush(P, 7, 13); PW.blush(P, 20, 13);
    return PX.finish(P, { shine: [[8, 7]] });
} });
RYS.push({ id: "lis", n: "Lisek siedzi przodem (siatka 29)", v: 6, draw() {
    const P = PX.canvas(29), O = "#f0802a", W = "#fff6ea", D = "#5a3418";
    P.ell(21.5, 21, 4.4, 3.2, O); P.ell(25, 19, 1.8, 2, W);                     // ogon z białym końcem
    P.ell(13.5, 20, 5.2, 5.4, O); P.ell(13.5, 20.5, 2.6, 3.6, W);               // tułów, pierś
    P.rect(9, 24, 3, 2, D).rect(15, 24, 3, 2, D);                               // łapki
    PW.poly(P, [[6.5, 8], [5.5, 1.5], [11, 5.5]], O); PW.poly(P, [[20.5, 8], [21.5, 1.5], [16, 5.5]], O); // uszy
    P.pts([[6, 4], [6, 5], [7, 5], [21, 4], [21, 5], [20, 5]], D, 1);
    P.ell(13.5, 10, 7.6, 5.4, O);                                                // główka
    P.ell(10, 13, 3.4, 2.2, W); P.ell(17, 13, 3.4, 2.2, W); P.ell(13.5, 13.5, 2.6, 2.2, W);   // policzki i pyszczek
    P.pts([[13, 12], [14, 12], [13, 13], [14, 13]], C.K, 1);                   // nosek
    PW.eye(P, 8, 8); PW.eye(P, 16, 8);
    PW.blush(P, 7, 12, "#ff9fb8"); PW.blush(P, 19, 12);
    return PX.finish(P, { shine: [[9, 6]] });
} });
RYS.push({ id: "sarna", n: "Sarenka z boku (siatka 29)", v: 5, draw() {
    const P = PX.canvas(29), B = "#c98a55", Cr = "#f6e2bd", H = "#5a3418";
    [[6, 0], [9, 1], [15, 1], [18, 0]].forEach(([x, k]) => { P.rect(x, 17, 2, 8, k ? "#b87a48" : B); P.rect(x, 25, 2, 1, H); });   // nóżki
    P.ell(12, 15, 7.4, 4.3, B);                                                  // tułów
    P.ell(12, 17.5, 5, 1.6, Cr);                                                 // brzuszek
    P.pts([[4, 11], [4, 12], [5, 11]], Cr);                                     // ogonek
    P.rect(17, 8, 4, 7, B);                                                      // szyja
    P.ell(21.5, 7.5, 3.8, 3.2, B); PW.poly(P, [[23, 6], [27, 8], [26.5, 10.5], [22, 10]], B); // główka z pyszczkiem
    P.ell(18, 3.5, 1.6, 2.6, B); P.set(18, 3, "#f3a7b5", 1).set(18, 4, "#f3a7b5", 1);       // ucho
    P.set(26, 8, C.K, 1).set(27, 8, C.K, 1);                                    // nosek
    [[9, 12], [12, 11], [15, 12], [7, 14], [11, 14], [14, 14]].forEach(([x, y]) => P.set(x, y, Cr, 1));  // białe plamki
    PW.eye(P, 21, 5);
    PW.blush(P, 22, 10);
    return PX.finish(P, { shine: [[7, 12]] });
} });
RYS.push({ id: "wiewiorka", n: "Wiewiórka (jaśniejszy ogon, duży żołądź)", v: 8, draw() {
    const P = PX.canvas(29), O = "#c8622a", T = "#e8944c", Ts = "#c97a3a", L = "#f6cf98";
    P.ell(8, 12, 5.2, 8.5, T); P.ell(11, 4.5, 3.6, 2.6, T);
    for (let y = 5; y <= 19; y++) { const x = Math.round(8 + 2.2 * Math.sin((y - 5) / 4)); if (P.g[y][x]) P.set(x, y, Ts, 1); }
    P.ell(16, 19, 5.4, 5.8, "#7a3a14"); P.ell(16, 19, 5, 5.4, O);             // tułów (ciemna szczelina od ogona)
    P.ell(17, 20, 2.6, 3.8, L);
    P.ell(18.5, 10.5, 5.4, 5, "#7a3a14"); P.ell(18.5, 10.5, 5, 4.6, O);
    PW.poly(P, [[15.5, 7], [16, 2.5], [18.5, 6.5]], O);
    P.pts([[16, 5], [16, 4]], "#8a3f16", 1);
    P.ell(21, 12.5, 2.6, 1.8, L);
    P.rect(13, 24, 4, 2, O).rect(18, 24, 4, 2, O);
    P.ell(21.5, 19, 2.4, 2.6, "#e2b071"); P.ell(21.5, 16.8, 3, 1.4, "#6b4a2b"); P.set(21, 14, "#6b4a2b", 1).set(21, 15, "#6b4a2b", 1);
    P.pts([[23, 11], [23, 12]], C.K, 1);
    PW.eye(P, 18, 8);
    PW.blush(P, 19, 13);
    return PX.finish(P, { shine: [[5, 7], [16, 8], [20, 18]] });
} });
RYS.push({ id: "sarna", n: "Sarenka z boku (dwa uszka, cieńsza szyja)", v: 6, draw() {
    const P = PX.canvas(29), B = "#c98a55", Bd = "#ad7040", Cr = "#f6e2bd", H = "#5a3418";
    [[7, Bd], [9, B], [16, Bd], [18, B]].forEach(([x, c]) => { P.rect(x, 17, 2, 8, c); P.rect(x, 25, 2, 1, H); });
    P.ell(12.5, 15, 7.4, 4.3, B);
    P.ell(12.5, 17.5, 5, 1.6, Cr);
    P.pts([[5, 11], [5, 12], [4, 11]], Cr);
    P.rect(18, 8, 3, 7, B);
    P.ell(21.5, 7.5, 3.8, 3.2, B); PW.poly(P, [[23, 6], [27, 8], [26.5, 10.5], [22, 10]], B);
    P.ell(18.2, 3.5, 1.5, 2.6, B); P.ell(15.8, 4.5, 1.5, 2.4, Bd); P.set(18, 3, "#f3a7b5", 1).set(18, 4, "#f3a7b5", 1);
    P.set(26, 8, C.K, 1).set(27, 8, C.K, 1);
    [[9, 12], [12, 11], [15, 12], [8, 14], [11, 14], [14, 14]].forEach(([x, y]) => P.set(x, y, Cr, 1));
    PW.eye(P, 21, 5);
    PW.blush(P, 22, 10);
    return PX.finish(P, { shine: [[8, 12]] });
} });

// ── PLAŻA, odsłona 2 (siatka 29, styl delfina) ──
RYS.push({ id: "pilka", n: "Piłka plażowa (siatka 29)", v: 6, draw() {
    const P = PX.canvas(29), cx = 14, cy = 14, r = 10, t = -0.6;
    const cols = [C.W, PLZ.red, PLZ.yel, PLZ.blue, C.W, PLZ.red, PLZ.yel, PLZ.blue];
    P.ell(cx, cy, r + 0.3, r + 0.3, C.W);
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        if (!P.g[y][x]) continue;
        const u = (x - cx) / (r + 0.5), v = (y - cy) / (r + 0.5), z = Math.sqrt(Math.max(0, 1 - u * u - v * v));
        const yy = v * Math.cos(t) + z * Math.sin(t), zz = -v * Math.sin(t) + z * Math.cos(t);
        if (yy > 0.84) { P.set(x, y, C.W); continue; }
        const lon = Math.atan2(u, zz) + Math.PI + 0.62;
        P.set(x, y, cols[Math.floor(lon / (Math.PI / 4)) % 8]);
    }
    return PX.finish(P, { shine: [[8, 8], [9, 7], [8, 9]] });
} });
RYS.push({ id: "lopatka", n: "Łopatka (siatka 29)", v: 10, draw() {
    const P = PX.canvas(29), O = "#ff7a2a", Od = "#d95a14";
    P.rect(9, 3, 11, 10, O); P.ell(14, 12, 5.5, 3.5, O, (x, y) => y >= 12);   // szufelka z zaokrąglonym dołem
    P.rect(10, 3, 9, 1, "#ff9d5c");
    P.rect(11, 6, 7, 7, Od);                                                     // wnętrze (wgłębienie)
    P.rect(13, 16, 3, 7, O);                                                     // trzonek
    P.ell(14, 24.5, 3, 2.5, O); P.set(14, 24, null).clear(14, 24).clear(14, 25);  // kółko z dziurką
    return PX.finish(P, { shine: [[10, 4], [10, 5]] });
} });
RYS.push({ id: "wiaderko", n: "Wiaderko (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), R = "#e8483e", Rl = "#ff7a6a", G = "#9aa7b4";
    for (let x = 6; x <= 22; x++) { const y = Math.round(9 - 5 * Math.sin(((x - 6) / 16) * Math.PI)); P.set(x, y, G, 1); }   // pałąk
    PW.poly(P, [[5, 9], [23, 9], [20.5, 24], [7.5, 24]], R);                 // kubełek
    P.rect(4, 9, 21, 3, Rl);                                                     // rant
    P.pts([[14, 14], [13, 16], [14, 16], [15, 16], [11, 17], [12, 17], [13, 17], [14, 17], [15, 17], [16, 17], [17, 17], [12, 18], [13, 18], [14, 18], [15, 18], [16, 18], [13, 19], [14, 19], [15, 19], [12, 20], [13, 20], [15, 20], [16, 20], [14, 15], [13, 15], [15, 15]], PLZ.yel, 1);
    return PX.finish(P, { shine: [[7, 13], [7, 14]] });
} });
RYS.push({ id: "lody", n: "Lody w rożku (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), Pk = "#ff8fb1", Mt = "#8fe3c0", Cn = "#e3a857", Cd = "#b9782f";
    PW.poly(P, [[7.5, 14], [21.5, 14], [14.5, 27]], Cn);                       // rożek
    for (let y = 15; y < 27; y++) for (let x = 0; x < 29; x++) if (P.g[y][x] === Cn && ((x + y) % 4 === 0 || (x - y + 40) % 4 === 0)) P.set(x, y, Cd, 1);
    P.ell(14.5, 12.5, 7.4, 3.6, Mt);                                             // dolna gałka (miętowa)
    [[8, 15], [11, 16], [17, 16], [20, 15]].forEach(([x, y]) => P.set(x, y, Mt));
    P.ell(14.5, 7.5, 5.6, 4.4, Pk);                                              // górna gałka (truskawkowa)
    [[10, 11], [13, 12], [16, 12], [19, 11]].forEach(([x, y]) => P.set(x, y, Pk));
    P.ell(15.5, 2.5, 1.6, 1.6, "#e8483e"); P.set(17, 1, "#4caf50", 1);          // wisienka
    [[11, 7], [17, 6], [14, 9], [10, 13], [18, 13], [14, 14]].forEach(([x, y], i) => P.set(x, y, ["#fff2a0", "#7ad0ff", "#ffffff"][i % 3], 1)); // posypka
    return PX.finish(P, { shine: [[11, 5], [9, 11]] });
} });
RYS.push({ id: "parasol", n: "Parasol (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), R = "#e8483e", W = "#fff6ea";
    P.ell(14, 12, 12, 8, R, (x, y) => y <= 12);
    for (let y = 4; y <= 12; y++) for (let x = 0; x < 29; x++) if (P.g[y][x] && Math.floor(((Math.atan2(x - 14, 12 - y) + 1.6) / 3.2) * 6) % 2) P.set(x, y, W);   // pasy
    for (let x = 2; x <= 26; x++) if (Math.floor((x - 2) / 4) % 2 === 1) P.clear(x, 12);   // falbanka
    P.rect(14, 13, 1, 10, "#7a4a28");                                            // kij
    P.ell(14, 25, 8, 2, PLZ.sand, (x, y) => y <= 25);                            // kopczyk piasku
    P.set(14, 3, "#7a4a28", 1);
    return PX.finish(P, { shine: [[6, 8]] });
} });
RYS.push({ id: "zamek", n: "Zamek z piasku (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), S = PLZ.sand, Sd = "#c9984a";
    P.rect(4, 15, 21, 9, S);                                                     // mury
    P.rect(4, 10, 5, 5, S).rect(20, 10, 5, 5, S).rect(11, 7, 7, 8, S);          // wieże
    [4, 6, 8, 20, 22, 24].forEach((x) => P.set(x, 9, S)); [11, 13, 15, 17].forEach((x) => P.set(x, 6, S));   // blanki
    [5, 9, 13, 17, 21, 24].forEach((x) => P.set(x, 14, S)); P.rect(4, 14, 21, 1, S);
    P.rect(13, 18, 3, 6, "#7a4a28"); P.ell(14, 18, 1.5, 1.5, "#7a4a28");        // brama
    P.pts([[6, 12], [22, 12], [14, 10], [14, 11]], Sd, 1);                     // okienka
    P.rect(14, 1, 1, 5, "#7a4a28"); P.rect(15, 1, 4, 3, "#e8483e");             // chorągiewka
    P.pts([[6, 19], [9, 21], [19, 20], [22, 18], [10, 17]], "#e0b56a", 1);      // ziarenka
    return PX.finish(P, { shine: [[5, 11], [12, 8]] });
} });
RYS.push({ id: "kolo", n: "Koło ratunkowe (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), R = "#e8483e", W = "#fff6ea";
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const d = Math.hypot(x - 14, y - 14);
        if (d <= 10.6 && d >= 5) P.set(x, y, Math.floor(((Math.atan2(y - 14, x - 14) + Math.PI + 0.39) / (Math.PI / 2))) % 2 ? W : R);
    }
    [[14, 3], [25, 14], [14, 25], [3, 14]].forEach(([x, y]) => P.set(x, y, "#c9a06a", 1));   // linka
    return PX.finish(P, { shine: [[8, 7], [7, 8]] });
} });
RYS.push({ id: "skrzynia", n: "Skrzynia skarbów (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), Wd = "#a0643a", Wl = "#c98a55", Gd = PLZ.gold, Gk = "#c9861a";
    P.rect(4, 15, 21, 10, Wd);                                                   // skrzynia
    P.ell(14.5, 13, 10.5, 5, Wl, (x, y) => y <= 13); P.rect(4, 13, 21, 2, Wl);    // wieko
    for (let x = 6; x <= 22; x += 2) P.set(x, 9 - (x % 4 === 2 ? 1 : 0), Gd);    // złoto spod wieka
    P.rect(4, 15, 21, 1, "#6b3d1c");                                             // szczelina
    P.rect(4, 8, 2, 17, Gk).rect(23, 8, 2, 17, Gk);                              // okucia
    P.rect(12, 14, 5, 5, Gd); P.set(14, 16, "#5a3418", 1).set(14, 17, "#5a3418", 1);   // zamek
    P.pts([[7, 20], [10, 21], [19, 19], [21, 22]], "#8a5430", 1);               // słoje
    return PX.finish(P, { shine: [[8, 11], [12, 14]] });
} });
RYS.push({ id: "parasol", n: "Parasol (pasy, falbanka)", v: 3, draw() {
    const P = PX.canvas(29), R = "#e8483e", W = "#fff6ea";
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const dx = x - 14, dy = 13 - y;
        if (dy < 0 || (dx / 12.5) ** 2 + (dy / 9) ** 2 > 1) continue;
        const edge = 13 - 1.6 * Math.abs(Math.sin((Math.PI * (x - 1.5)) / 5));      // falbanka: łuki w górę między szprychami
        if (y > edge) continue;
        const a = Math.atan2(dx, dy * 1.4);
        P.set(x, y, Math.floor((a + Math.PI) / (Math.PI / 5)) % 2 ? W : R);
    }
    P.rect(14, 12, 1, 12, "#7a4a28"); P.set(14, 3, "#7a4a28", 1);
    P.ell(14, 25, 6.5, 1.8, PLZ.sand, (x, y) => y <= 25);
    return PX.finish(P, { shine: [[7, 8]] });
} });
RYS.push({ id: "skrzynia", n: "Skrzynia skarbów (złoto wysypuje się)", v: 3, draw() {
    const P = PX.canvas(29), Wd = "#a0643a", Wl = "#c98a55", Gd = PLZ.gold, Gk = "#c9861a";
    P.ell(14.5, 11, 9, 5.5, Gd, (x, y) => y <= 11);                             // kopczyk złota
    [[8, 9], [11, 7], [15, 6], [19, 8], [21, 10], [13, 9]].forEach(([x, y]) => P.set(x, y, "#fff2a0", 1));
    [[9, 10], [12, 8], [17, 8], [20, 9], [15, 9], [10, 7]].forEach(([x, y]) => P.set(x, y, Gk, 1));
    P.rect(4, 11, 21, 4, Wl);                                                    // wieko (uchylone)
    P.rect(4, 15, 21, 10, Wd);
    P.rect(4, 15, 21, 1, "#6b3d1c");
    P.rect(6, 11, 2, 14, Gk).rect(21, 11, 2, 14, Gk);                           // okucia
    P.rect(12, 14, 5, 5, Gd); P.set(14, 16, "#5a3418", 1).set(14, 17, "#5a3418", 1);
    P.pts([[9, 20], [10, 22], [18, 19], [19, 22]], "#8a5430", 1);
    return PX.finish(P, { shine: [[9, 8], [5, 12]] });
} });

// ── NA WODZIE, odsłona 2 (siatka 29, styl delfina) ──
RYS.push({ id: "lilia", n: "Lilia wodna (siatka 29)", v: 20, draw() {
    const P = PX.canvas(29), G = "#4caf50", Gl = "#8bd06a", Pk = "#ff9fc0", Pl = "#ffd0e0", Pd = "#e0708e";
    P.ell(14, 21, 10, 3.6, G); PW.poly(P, [[14, 21], [11, 25.5], [17, 25.5]], null); for (const [x, y] of [[14, 22], [13, 23], [14, 23], [15, 23], [13, 24], [14, 24], [15, 24], [12, 25], [13, 25], [14, 25], [15, 25], [16, 25]]) P.clear(x, y);   // liść z wcięciem
    P.pts([[7, 20], [8, 19], [20, 19], [21, 20]], Gl, 1);
    const petal = (pts, c) => PW.poly(P, pts, c);
    petal([[14, 20], [5, 15], [9, 20]], Pd); petal([[14, 20], [23, 15], [19, 20]], Pd);          // boczne, ciemniejsze
    petal([[14, 20], [6, 9], [12, 19]], Pk); petal([[14, 20], [22, 9], [16, 19]], Pk);
    petal([[14, 20], [10, 11], [9, 4.5], [13, 14]], Pk); petal([[14, 20], [18, 11], [19, 4.5], [15, 14]], Pk);
    petal([[11.5, 19], [14, 3], [16.5, 19]], Pl);                                // środkowy, jasny
    P.ell(14, 18, 2.4, 1.4, PLZ.yel);
    return PX.finish(P, { shine: [[13, 7]] });
} });
RYS.push({ id: "kaczka", n: "Kaczuszka (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), Y = "#ffd23f", Yd = "#f0b020", O = "#ff8f2a";
    P.ell(14, 18, 10, 6, Y); PW.poly(P, [[4.5, 18], [2.5, 12], [7, 15]], Y);    // tułów i kuperek
    P.ell(18, 8.5, 5.4, 5.2, Y);                                                 // głowa
    PW.poly(P, [[22, 9], [27, 9.5], [26.5, 12], [22, 12]], O); P.line(23, 11, 26, 11, "#d96a10", 1);   // dziób
    PW.poly(P, [[8, 16], [16, 15], [17, 19], [11, 21]], Yd);                     // skrzydło
    P.pts([[10, 17], [12, 18], [14, 17]], "#ffe680", 1);
    PW.eye(P, 18, 6);
    PW.blush(P, 19, 11);
    return PX.finish(P, { shine: [[15, 5], [8, 14]] });
} });
RYS.push({ id: "zabka", n: "Żabka przodem (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), G = "#6cc35a", Gl = "#c8ec9a", Gd = "#3e9a3a";
    P.ell(5.5, 22, 3.5, 2.6, G); P.ell(22.5, 22, 3.5, 2.6, G);                 // łapy
    P.ell(14, 17, 9, 7, G);                                                      // ciało
    P.ell(14, 19.5, 5.4, 4, Gl);                                                 // brzuszek
    P.ell(8.5, 8.5, 4, 3.8, G); P.ell(19.5, 8.5, 4, 3.8, G);                    // wypukłe oczy
    P.ell(8.5, 8.5, 2.6, 2.6, "#ffffff"); P.ell(19.5, 8.5, 2.6, 2.6, "#ffffff");
    PW.eye(P, 7, 7); PW.eye(P, 18, 7);
    P.pts([[9, 14], [10, 15], [11, 15], [12, 15], [13, 15], [14, 15], [15, 15], [16, 15], [17, 15], [18, 15], [19, 14]], Gd, 1);   // szeroki uśmiech
    PW.blush(P, 6, 13); PW.blush(P, 21, 13);
    P.pts([[11, 24], [12, 24], [16, 24], [17, 24]], Gd, 1);
    return PX.finish(P, { shine: [[6, 6]] });
} });
RYS.push({ id: "wazka", n: "Ważka (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), Wn = "#cdeaff", Wd = "#8cc8f4", B = "#2fb39a", Bd = "#1f7f70";
    P.ell(8, 9, 6.5, 2.4, Wn); P.ell(20, 9, 6.5, 2.4, Wn);                      // przednie skrzydła
    P.ell(8.5, 14, 6, 2.2, Wn); P.ell(19.5, 14, 6, 2.2, Wn);                    // tylne
    P.pts([[4, 9], [6, 9], [8, 9], [20, 9], [22, 9], [24, 9], [5, 14], [7, 14], [21, 14], [23, 14]], Wd, 1);
    P.rect(13, 8, 3, 9, B); P.rect(13, 17, 3, 10, B);                           // tułów i ogon
    for (let y = 18; y <= 26; y += 2) P.rect(13, y, 3, 1, Bd);
    P.ell(14, 6, 5.6, 4.4, B);                                                   // główka
    PW.eye(P, 10, 4); PW.eye(P, 16, 4);
    PW.blush(P, 9, 8); PW.blush(P, 18, 8);
    P.pts([[13, 8], [14, 9], [15, 8]], Bd, 1);
    return PX.finish(P, { shine: [[3, 8], [15, 9]] });
} });
RYS.push({ id: "zaglowka", n: "Żaglówka (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), R = "#e8483e", W = "#fff6ea", Wd = "#a0643a", B = "#2f8fe0";
    PW.poly(P, [[13, 3], [13, 18], [4, 18]], R);                                 // duży żagiel
    PW.poly(P, [[15, 6], [15, 18], [23, 18]], W);                                // mały żagiel
    P.pts([[8, 15], [9, 15], [10, 15], [11, 15], [12, 15]], "#ff9a8f", 1);
    P.rect(14, 2, 1, 18, "#6b4a2b");                                             // maszt
    P.rect(14, 1, 3, 2, "#ffd23f");                                              // flaga
    PW.poly(P, [[2, 19], [26, 19], [22, 25], [6, 25]], Wd);                      // kadłub
    P.rect(4, 19, 21, 1, "#d9a066"); P.rect(5, 22, 19, 1, B);
    return PX.finish(P, { shine: [[12, 6], [4, 20]] });
} });
RYS.push({ id: "bobr", n: "Bóbr przodem z ogonem (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), Br = "#a0643a", Bl = "#e8bf86", Tl = "#5a3a22";
    P.ell(22.5, 20, 4.5, 3, Tl);                                                 // płaski ogon
    for (let y = 18; y <= 22; y++) for (let x = 19; x <= 26; x++) if (P.g[y][x] && (x + y) % 3 === 0) P.set(x, y, "#3e2614", 1);
    P.ell(13, 18.5, 7, 6.5, Br);                                                 // tułów
    P.ell(13, 20, 4, 4.4, Bl);                                                   // brzuszek
    P.ell(13, 9.5, 7, 6, Br);                                                    // główka
    P.ell(6.5, 5, 1.8, 1.8, Br); P.ell(19.5, 5, 1.8, 1.8, Br);                  // uszka
    P.ell(13, 12.5, 3.6, 2.4, Bl);                                               // pyszczek
    P.rect(12, 10, 3, 2, C.K);                                                   // nosek
    P.rect(12, 14, 3, 2, C.W); P.set(13, 14, "#d9d9d9", 1).set(13, 15, "#d9d9d9", 1);   // ząbki
    PW.eye(P, 8, 7); PW.eye(P, 15, 7);
    PW.blush(P, 7, 12); PW.blush(P, 18, 12);
    P.rect(8, 24, 3, 2, Tl).rect(15, 24, 3, 2, Tl);
    return PX.finish(P, { shine: [[9, 5]] });
} });
RYS.push({ id: "labedz", n: "Łabędź (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), W = "#ffffff", Wg = "#dfe9f2", O = "#ff8f2a";
    P.ell(14, 19.5, 10.5, 5, W, (x, y) => y >= 16); PW.poly(P, [[4, 19], [3, 13], [9, 16]], W);   // tułów, ogonek
    P.ell(15, 16.5, 6, 3, W);
    PW.poly(P, [[10, 15], [19, 14], [21, 18], [13, 19]], Wg);                    // skrzydło
    P.pts([[13, 16], [16, 16], [18, 17]], "#c3d3e2", 1);
    for (let y = 6; y <= 16; y++) { const x = Math.round(20 + 2.4 * Math.sin((y - 4) / 3.6)); P.rect(x - 1, y, 3, 1, W); }   // szyja „S”
    P.ell(20.5, 5, 3, 2.6, W);                                                   // główka
    PW.poly(P, [[23, 4], [26.5, 6], [23, 7]], O); P.set(23, 5, C.K, 1).set(23, 6, C.K, 1);   // dziób
    P.rect(19, 4, 2, 2, C.K); P.set(19, 4, C.W, 1);                             // oko
    P.set(20, 7, "#ff9fb8", 1);
    return PX.finish(P, { shine: [[8, 17]] });
} });
RYS.push({ id: "statek", n: "Statek (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), N = "#2b4f8a", R = "#e8483e", W = "#fff6ea";
    PW.poly(P, [[2, 16], [27, 16], [23, 23], [5, 23]], N);                       // kadłub
    P.rect(3, 20, 22, 3, R);                                                     // czerwony spód
    P.rect(7, 11, 15, 5, W);                                                     // nadbudówka
    [9, 13, 17].forEach((x) => P.ell(x + 0.5, 13.5, 1.3, 1.3, "#68b6ef"));     // okienka
    P.rect(15, 5, 4, 6, R); P.rect(15, 7, 4, 1, W);                             // komin z paskiem
    P.ell(20.5, 2.5, 1.6, 1.3, "#dfe9f2"); P.ell(23.5, 1.5, 1.3, 1, "#dfe9f2"); // dymek
    P.pts([[5, 18], [8, 18], [11, 18], [14, 18], [17, 18], [20, 18], [23, 18]], "#4f78b8", 1);
    return PX.finish(P, { shine: [[8, 12], [4, 17]] });
} });

// ── Las, poprawki po uwagach Arka (szyszka, jeżyk, lisek, sarenka) ──
RYS.push({ id: "szyszka", n: "Szyszka A: duża, rzędy łusek", v: 8, draw() {
    const P = PX.canvas(29), Br = "#a8642e", Lt = "#dca066", Dk = "#5e3418";
    PW.poly(P, [[14, 3], [21, 10], [22, 17], [18, 25], [14, 27], [10, 25], [6, 17], [7, 10]], Br);
    for (let row = 0; row < 7; row++) {
        const y = 7 + row * 3, off = row % 2 ? 0 : 2;
        for (let x = 5 + off; x <= 23; x += 4) {
            if (!P.g[y] || !P.g[y][x] || !P.g[y][x + 1]) continue;
            P.set(x, y, Lt, 1).set(x + 1, y, Lt, 1);                              // jasny czubek łuski
            [[x - 1, y + 1], [x + 2, y + 1], [x, y + 2], [x + 1, y + 2]].forEach(([a, b]) => { if (P.g[b] && P.g[b][a]) P.set(a, b, Dk, 1); });
        }
    }
    P.rect(13, 1, 2, 3, "#6b4a2b");
    return PX.finish(P, { shine: [[10, 8]] });
} });
RYS.push({ id: "szyszka", n: "Szyszka B: łuski-dachówki z ciemną szczeliną", v: 9, draw() {
    const P = PX.canvas(29), Br = "#b8763a", Lt = "#e6b072", Dk = "#4e2c15";
    P.ell(14, 15, 7.5, 11, Br);
    for (let row = 0; row < 8; row++) {
        const y = 6 + row * 2.6, off = row % 2 ? 2.5 : 0;
        for (let k = -3; k <= 3; k++) {
            const cx = 14 + k * 5 + off;
            for (let yy = Math.floor(y); yy <= y + 2.5; yy++) for (let xx = Math.floor(cx - 2.5); xx <= cx + 2.5; xx++) {
                if (!P.g[yy] || !P.g[yy][xx]) continue;
                const d = ((xx - cx) / 2.6) ** 2 + ((yy - y) / 2.6) ** 2;
                if (d > 0.75 && d <= 1.25 && yy >= y) P.set(xx, yy, Dk, 1); else if (d < 0.35) P.set(xx, yy, Lt, 1);
            }
        }
    }
    P.rect(13, 2, 2, 3, "#6b4a2b");
    return PX.finish(P, { shine: [[10, 8]] });
} });
RYS.push({ id: "jez", n: "Jeżyk A: przodem, kolce dookoła", v: 8, draw() {
    const P = PX.canvas(29), Sp = "#7a4a26", Sl = "#a8703e", F = "#f2cf9b";
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const dx = x - 14, dy = y - 15, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy);
        const tri = 1 - Math.abs((((a + Math.PI) / (Math.PI / 7)) % 1) - 0.5) * 2;
        if (y <= 22 && r <= 9 + 2.6 * tri) P.set(x, y, Sp);
    }
    for (let i = 0; i < 14; i++) { const a = (i / 14) * 2 * Math.PI; const x = Math.round(14 + Math.cos(a) * 8.5), y = Math.round(15 + Math.sin(a) * 8.5); if (y < 21) P.set(x, y, Sl, 1); }
    P.ell(14, 16, 7.4, 6.4, F);                                                  // buzia
    P.ell(14, 19, 3, 2, "#fbe3bf");
    P.pts([[13, 17], [14, 17], [15, 17], [14, 18]], C.K, 1);                   // nosek
    PW.eye(P, 9, 12); PW.eye(P, 17, 12);
    PW.blush(P, 8, 17); PW.blush(P, 19, 17);
    P.rect(8, 22, 4, 2, "#c9a06a").rect(17, 22, 4, 2, "#c9a06a");
    return PX.finish(P, { shine: [[8, 6]] });
} });
RYS.push({ id: "jez", n: "Jeżyk B: z boku, okrągły, kolce gęsto", v: 9, draw() {
    const P = PX.canvas(29), Sp = "#7a4a26", Sl = "#b07a44", F = "#f2cf9b";
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const dx = x - 12, dy = y - 15, a = Math.atan2(dy, dx), r = Math.hypot(dx / 9, dy / 8);
        const tri = 1 - Math.abs((((a + Math.PI) / (Math.PI / 8)) % 1) - 0.5) * 2;
        if (y <= 20 && r <= 1 + (dy < 2 && dx < 6 ? 0.28 * tri : 0)) P.set(x, y, Sp);
    }
    for (let i = 0; i < 12; i++) { const a = Math.PI * (1.0 + i * 0.09); const x = Math.round(12 + Math.cos(a) * 7), y = Math.round(15 + Math.sin(a) * 6); P.set(x, y, Sl, 1).set(x, y + 1, Sl, 1); }
    P.ell(19.5, 15.5, 5.6, 5, F); PW.poly(P, [[22, 13], [27.5, 16.5], [22, 19.5]], F);
    P.pts([[27, 16], [27, 17], [26, 16], [26, 17]], C.K, 1);
    P.rect(6, 20, 15, 2, F); P.rect(8, 22, 3, 2, "#c9a06a").rect(16, 22, 3, 2, "#c9a06a");
    PW.eye(P, 19, 12);
    PW.blush(P, 20, 17);
    return PX.finish(P, { shine: [[6, 9]] });
} });
RYS.push({ id: "lis", n: "Lisek A: duża główka, ogon wokół łapek", v: 7, draw() {
    const P = PX.canvas(29), O = "#f0802a", W = "#fff6ea", D = "#5a3418";
    P.ell(14, 21.5, 5.4, 4.2, O);                                                // tułów (mały)
    P.ell(14, 22, 2.6, 3, W);
    P.ell(18, 24.5, 7, 2.2, O); P.ell(24, 24, 2, 2, W);                         // ogon przed łapkami
    P.rect(10, 24, 3, 2, D).rect(15, 24, 3, 2, D);
    PW.poly(P, [[5, 10], [4, 1.5], [11, 6]], O); PW.poly(P, [[23, 10], [24, 1.5], [17, 6]], O);
    P.pts([[5, 4], [5, 5], [6, 5], [6, 6], [23, 4], [23, 5], [22, 5], [22, 6]], D, 1);
    P.ell(14, 11, 9, 6.5, O);                                                    // duża główka
    PW.poly(P, [[4, 13], [9, 11], [12, 16.5], [14, 17.5], [16, 16.5], [19, 11], [24, 13], [19, 17], [14, 18.5], [9, 17]], W);   // białe policzki
    P.pts([[13, 14], [14, 14], [15, 14], [14, 15]], C.K, 1);
    PW.eye(P, 8, 9); PW.eye(P, 17, 9);
    PW.blush(P, 6, 14, "#ff9fb8"); PW.blush(P, 21, 14);
    return PX.finish(P, { shine: [[8, 6]] });
} });
RYS.push({ id: "lis", n: "Lisek B: z boku, siedzi, wielki ogon", v: 8, draw() {
    const P = PX.canvas(29), O = "#f0802a", Od = "#d96a1c", W = "#fff6ea", D = "#5a3418";
    P.ell(7, 19, 5, 6, O); P.ell(5, 14, 3, 3, W);                                // ogon do góry, biały koniec
    P.ell(14, 19, 5.5, 6, O);                                                    // tułów
    P.ell(17, 18, 2.4, 4, W);                                                    // pierś
    P.rect(15, 23, 2, 3, Od).rect(18, 23, 2, 3, O); P.rect(15, 25, 2, 1, D).rect(18, 25, 2, 1, D);
    P.ell(18, 10, 5, 4.6, O);                                                    // główka
    PW.poly(P, [[20, 10], [27, 12], [26, 14], [20, 14]], O); PW.poly(P, [[20, 12.5], [26.5, 13.5], [24, 15], [19, 14.5]], W);
    P.set(27, 12, C.K, 1).set(26, 12, C.K, 1);
    PW.poly(P, [[14, 8], [14.5, 1.5], [18, 6]], O); PW.poly(P, [[18, 6.5], [20.5, 1], [21.5, 7]], O);
    P.pts([[15, 4], [15, 5], [20, 3], [20, 4]], D, 1);
    PW.eye(P, 18, 8);
    PW.blush(P, 18, 13);
    return PX.finish(P, { shine: [[4, 17]] });
} });
RYS.push({ id: "sarna", n: "Sarenka A: leży, nóżki podwinięte", v: 7, draw() {
    const P = PX.canvas(29), B = "#c98a55", Bd = "#ad7040", Cr = "#f6e2bd";
    P.ell(11.5, 19.5, 8.5, 5, B);                                                // tułów leżący
    P.rect(4, 23, 7, 2, Bd).rect(13, 23, 8, 2, Bd);                              // podwinięte nóżki
    P.rect(4, 24, 2, 1, "#5a3418").rect(19, 24, 2, 1, "#5a3418");
    P.pts([[3, 16], [3, 17], [2, 16]], Cr);
    P.rect(16, 11, 4, 7, B);                                                     // szyja
    P.ell(20, 10, 4.4, 3.8, B); PW.poly(P, [[22, 9], [27, 11], [26.5, 13.5], [21, 13]], B);
    P.ell(15.5, 5.5, 1.8, 3, Bd); P.ell(20, 4.5, 1.8, 3, B); P.set(20, 4, "#f3a7b5", 1).set(20, 5, "#f3a7b5", 1);
    P.set(26, 11, C.K, 1).set(27, 11, C.K, 1);
    [[7, 17], [10, 16], [13, 17], [6, 20], [9, 19], [12, 20], [15, 19]].forEach(([x, y]) => P.set(x, y, Cr, 1));
    PW.eye(P, 19, 8);
    PW.blush(P, 20, 13);
    return PX.finish(P, { shine: [[6, 16]] });
} });
RYS.push({ id: "sarna", n: "Sarenka B: główka przodem z szyjką", v: 8, draw() {
    const P = PX.canvas(29), B = "#c98a55", Bd = "#ad7040", Cr = "#f6e2bd";
    P.ell(14, 22, 6, 4.6, B); P.ell(14, 23, 3, 2.8, Cr);                       // tułów (od przodu)
    P.ell(14, 12.5, 7, 6.4, B);                                                  // główka
    P.ell(4.5, 8.5, 4, 2.2, B); P.ell(23.5, 8.5, 4, 2.2, B);                    // duże uszy na boki
    P.ell(4.5, 8.5, 2.4, 1, "#f3a7b5"); P.ell(23.5, 8.5, 2.4, 1, "#f3a7b5");
    P.ell(14, 16.5, 3.4, 2.6, Cr);                                               // pyszczek
    P.pts([[13, 15], [14, 15], [15, 15], [14, 16]], C.K, 1);
    P.pts([[12, 7], [14, 6], [16, 7], [13, 9], [15, 9]], Cr, 1);                // plamki na czółku
    PW.eye(P, 9, 10); PW.eye(P, 16, 10);
    PW.blush(P, 8, 15); PW.blush(P, 19, 15);
    [[10, 22], [17, 21], [12, 21]].forEach(([x, y]) => P.set(x, y, Cr, 1));
    return PX.finish(P, { shine: [[10, 8]] });
} });

// ── POWIETRZE, odsłona 2 (siatka 29, styl delfina) ──
RYS.push({ id: "chmurka", n: "Chmurka (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), W = "#ffffff", B = "#dcebf7";
    P.ell(14.5, 17, 11, 5, W); P.ell(10, 13, 5, 4.6, W); P.ell(17, 10.5, 5.6, 5.4, W); P.ell(22, 14.5, 3.6, 3.4, W);
    P.ell(14.5, 20.5, 10, 1.6, B, (x, y) => y >= 20);                            // cień od spodu
    PW.eye(P, 11, 13); PW.eye(P, 17, 13);
    PW.blush(P, 9, 18); PW.blush(P, 20, 18);
    P.pts([[14, 18], [15, 19], [16, 18]], "#c8607a", 1);
    return PX.finish(P, { shine: [[14, 7], [15, 6]] });
} });
RYS.push({ id: "biedronka", n: "Biedronka (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), R = "#e8483e", K = "#262626";
    P.pts([[10, 3], [9, 2], [18, 3], [19, 2]], K, 1);                           // czułki
    P.ell(14, 7, 5, 3.6, K);                                                     // główka
    P.ell(14, 16.5, 9.5, 9, R);                                                  // pancerzyk
    P.rect(14, 8, 1, 18, K);                                                     // szczelina skrzydeł
    [[9.5, 13], [18.5, 13], [8.5, 19.5], [19.5, 19.5], [11.5, 23], [16.5, 23]].forEach(([x, y]) => P.ell(x, y, 2.1, 2.1, K));
    P.set(12, 6, C.W, 1).set(12, 7, C.K, 1).set(16, 6, C.W, 1).set(16, 7, C.K, 1);
    P.ell(12, 6.5, 1.2, 1.4, "#ffffff"); P.ell(16, 6.5, 1.2, 1.4, "#ffffff"); P.set(12, 7, K, 1).set(16, 7, K, 1);
    P.set(14, 9, "#ff9fb8", 1);
    return PX.finish(P, { shine: [[8, 11], [9, 10]] });
} });
RYS.push({ id: "motylek", n: "Motylek (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), Pk = "#ff8fb8", Pl = "#ffc7dc", Vi = "#a46be0", Y = "#ffd23f", Bd = "#4a2a6a";
    P.ell(8, 10, 6, 6, Pk); P.ell(20, 10, 6, 6, Pk);                            // górne skrzydła
    P.ell(9, 20, 4.6, 4.4, Vi); P.ell(19, 20, 4.6, 4.4, Vi);                    // dolne
    P.ell(7.5, 9.5, 2.4, 2.4, Pl); P.ell(20.5, 9.5, 2.4, 2.4, Pl);
    P.ell(9, 20.5, 1.6, 1.6, Y); P.ell(19, 20.5, 1.6, 1.6, Y);
    P.rect(13, 7, 3, 18, Bd); P.ell(14, 6, 2.6, 2.4, Bd);                       // tułów i główka
    P.pts([[12, 3], [11, 2], [16, 3], [17, 2]], Bd, 1);
    P.set(13, 6, C.W, 1).set(15, 6, C.W, 1);
    return PX.finish(P, { shine: [[5, 7]] });
} });
RYS.push({ id: "ptaszek", n: "Ptaszek (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), B = "#4fa3e8", Bl = "#e4f3ff", Bd = "#2f7cc4", O = "#ff9f2a";
    PW.poly(P, [[6, 16], [1.5, 12], [2, 18]], Bd);                               // ogonek
    P.ell(14, 15.5, 9, 7.6, B);                                                  // okrągły ptaszek
    P.ell(16, 18.5, 5.4, 4, Bl);                                                 // brzuszek
    PW.poly(P, [[8, 13], [15, 14], [13, 19], [8, 18]], Bd);                      // skrzydełko
    P.pts([[14, 5], [15, 6], [13, 6], [14, 7]], B);                              // czubek
    PW.poly(P, [[22.5, 12], [26.5, 14], [22.5, 16]], O);                         // dzióbek
    P.rect(12, 23, 1, 2, O).rect(16, 23, 1, 2, O);
    PW.eye(P, 18, 10);
    PW.blush(P, 19, 15);
    return PX.finish(P, { shine: [[11, 9], [12, 8]] });
} });
RYS.push({ id: "balon", n: "Balon (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), R = "#e8483e", Y = "#ffd23f", Bl = "#2f8fe0";
    P.ell(14, 10, 8.4, 8.6, R); PW.poly(P, [[7, 14], [21, 14], [17, 20], [11, 20]], R);
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) if (P.g[y][x] === R) { const k = Math.abs(x - 14) / (1 + Math.max(0, 9 - Math.abs(y - 10)) * 0.6); if (Math.abs(x - 14) <= 2 - (y > 15 ? 1 : 0)) P.set(x, y, Bl); else if (Math.abs(x - 14) >= 5 - (y > 14 ? 2 : 0) && Math.abs(x - 14) <= 6 - (y > 14 ? 2 : 0)) P.set(x, y, Y); }
    P.line(11, 20, 11, 22, "#6b4a2b", 1).line(17, 20, 17, 22, "#6b4a2b", 1);   // linki
    P.rect(10, 23, 9, 4, "#a0643a"); P.rect(10, 23, 9, 1, "#c98a55");           // koszyk
    P.pts([[12, 25], [14, 25], [16, 25]], "#7a4a28", 1);
    return PX.finish(P, { shine: [[9, 5], [8, 6]] });
} });
RYS.push({ id: "latawiec", n: "Latawiec (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), cx = 15, cy = 10;
    const q = [["#e8483e", [[cx, 2], [cx, cy], [cx - 7, cy]]], ["#ffd23f", [[cx, 2], [cx + 7, cy], [cx, cy]]], ["#2f8fe0", [[cx - 7, cy], [cx, cy], [cx, 20]]], ["#4caf50", [[cx, cy], [cx + 7, cy], [cx, 20]]]];
    q.forEach(([c, pts]) => PW.poly(P, pts.map(([x, y]) => [x, y]), c));
    P.line(cx, 2, cx, 19, "#6b4a2b", 1).line(cx - 7, cy, cx + 6, cy, "#6b4a2b", 1);
    for (let i = 0; i <= 8; i++) P.set(Math.round(cx - 1 - i * 0.9 + Math.sin(i) * 1.2), 20 + i, "#6b4a2b", 1);   // sznurek
    [[12, 22], [10, 25]].forEach(([x, y], i) => P.pts([[x, y], [x + 1, y - 1], [x + 1, y + 1], [x + 2, y]], ["#ff8fb8", "#a46be0"][i], 1));   // kokardki
    return PX.finish(P, { shine: [[12, 6]] });
} });
RYS.push({ id: "samolot", n: "Samolocik z boku (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), W = "#f4f8fc", R = "#e8483e", Bl = "#68b6ef";
    P.ell(14, 14, 11, 3.8, W); PW.poly(P, [[25, 12], [27.5, 14], [25, 16]], W);   // kadłub z noskiem
    PW.poly(P, [[3, 13], [2.5, 6], [7, 11]], R);                                 // statecznik
    PW.poly(P, [[11, 15], [17, 15], [13, 22], [10, 22]], R);                      // skrzydło
    PW.poly(P, [[3, 14], [7, 14], [4, 16.5]], R);
    [[16, 12], [19, 12], [22, 12]].forEach(([x, y]) => P.rect(x, y, 2, 2, Bl));   // okienka
    P.rect(23, 12, 2, 2, "#2f6fb8");                                             // kabina
    P.pts([[9, 15], [10, 15], [21, 16], [22, 16]], "#c7d6e4", 1);
    return PX.finish(P, { shine: [[9, 11], [10, 11]] });
} });
RYS.push({ id: "tecza", n: "Tęcza z chmurkami (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), cols = ["#e8483e", "#ff9f43", "#ffd23f", "#4caf50", "#2f8fe0", "#a46be0"];
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) { const d = Math.hypot(x - 14, (y - 19) * 1.05); const k = Math.floor(12 - d); if (y <= 19 && k >= 0 && k < 6) P.set(x, y, cols[k]); }
    P.ell(5, 20, 4, 3, "#ffffff"); P.ell(8, 18.5, 2.6, 2.4, "#ffffff");           // chmurki na końcach
    P.ell(23, 20, 4, 3, "#ffffff"); P.ell(20, 18.5, 2.6, 2.4, "#ffffff");
    return PX.finish(P, { shine: [[6, 10]] });
} });

// ── ZIMA, odsłona 2 (siatka 29, styl delfina; projekty z v1.30 zachowane) ──
RYS.push({ id: "platek", n: "Płatek śniegu (siatka 29)", v: 20, draw() {
    const P = PX.canvas(29), B = "#7cc4f5", Bl = "#d6efff", cx = 14, cy = 14;
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3, ex = cx + Math.cos(a) * 11, ey = cy + Math.sin(a) * 11;
        const th = (px, py, qx, qy) => { P.line(Math.round(px), Math.round(py), Math.round(qx), Math.round(qy), B); P.line(Math.round(px + Math.sin(a) * 0.7), Math.round(py - Math.cos(a) * 0.7), Math.round(qx + Math.sin(a) * 0.7), Math.round(qy - Math.cos(a) * 0.7), B); };
        th(cx, cy, ex, ey);
        [0.55, 0.8].forEach((t) => { const bx = cx + Math.cos(a) * 11 * t, by = cy + Math.sin(a) * 11 * t; [0.75, -0.75].forEach((d) => P.line(Math.round(bx), Math.round(by), Math.round(bx + Math.cos(a + d) * 3.2), Math.round(by + Math.sin(a + d) * 3.2), B)); });
    }
    P.ell(cx, cy, 3, 3, Bl); P.set(cx, cy, "#ffffff", 1);
    return PX.finish(P, { shine: [[12, 12]] });
} });
RYS.push({ id: "rekawiczka", n: "Rękawiczka (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), R = "#e8483e", W = "#fff6ea";
    P.ell(15, 11, 6.5, 8, R); P.rect(9, 11, 13, 9, R);                          // dłoń
    P.ell(6.5, 14, 2.8, 3.6, R); PW.poly(P, [[6, 17], [10, 15], [11, 19]], R);   // kciuk
    P.rect(8, 20, 15, 5, W);                                                     // mankiet
    for (let x = 9; x <= 21; x += 2) P.set(x, 22, "#e0d3c0", 1);
    [[12, 7], [17, 6], [14, 11], [19, 12], [11, 15], [16, 16], [20, 17]].forEach(([x, y]) => P.set(x, y, W, 1));
    return PX.finish(P, { shine: [[11, 5], [10, 6]] });
} });
RYS.push({ id: "kakao", n: "Kubek kakao (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), R = "#e8483e", Br = "#8a4a22", W = "#fff6ea";
    P.ell(23, 16, 3.6, 4, R); P.ell(23, 16, 1.8, 2.2, null); for (const [x, y] of [[23, 15], [23, 16], [23, 17], [22, 16], [24, 16]]) P.clear(x, y);   // ucho
    P.rect(5, 10, 16, 15, R); P.ell(13, 24, 8, 2, R);                            // kubek
    P.ell(13, 10, 8, 2, Br); P.ell(11, 9.5, 2.4, 1, W);                          // kakao i pianka
    [[8, 14], [12, 16], [17, 14], [9, 20], [15, 20], [18, 18]].forEach(([x, y]) => P.set(x, y, W, 1));
    [[10, 1], [11, 2], [10, 3], [11, 4], [10, 5], [15, 2], [16, 3], [15, 4], [16, 5], [15, 6]].forEach(([x, y]) => P.set(x, y, "#dfe9f2"));   // para
    return PX.finish(P, { shine: [[7, 12], [7, 13]] });
} });
RYS.push({ id: "balwanek", n: "Bałwanek (siatka 29)", v: 4, draw() {
    const P = PX.canvas(29), W = "#ffffff", Bl = "#3b5bb0", R = "#e8483e", O = "#ff8f2a";
    P.ell(14, 20.5, 8, 6, W);                                                    // brzuch
    P.ell(14, 10.5, 6, 5.4, W);                                                  // głowa
    P.ell(14, 6, 5, 2.6, Bl, (x, y) => y <= 6); P.rect(9, 6, 11, 1, "#6c8fe0"); P.set(14, 2, "#ffd23f", 1);   // czapka
    P.rect(8, 15, 13, 2, R); P.rect(17, 17, 3, 4, R);                           // szalik
    PW.eye(P, 10, 8); PW.eye(P, 15, 8);
    P.pts([[13, 12], [14, 12], [15, 12], [16, 12], [17, 13]], O, 1);            // nos-marchewka
    PW.blush(P, 9, 13);
    [[14, 19], [14, 22], [14, 25]].forEach(([x, y]) => P.set(x, y, "#262626", 1));
    return PX.finish(P, { shine: [[9, 8]] });
} });
RYS.push({ id: "sanki", n: "Sanki (siatka 29)", v: 4, draw() {
    const P = PX.canvas(29), R = "#d8382e", Wd = "#c98a55", Wl = "#e8b77e";
    P.rect(3, 12, 19, 3, Wd); P.rect(3, 12, 19, 1, Wl);                         // siedzisko
    P.pts([[5, 13], [10, 13], [15, 13], [20, 13]], "#a8703e", 1);
    [5, 11, 18].forEach((x) => P.rect(x, 15, 2, 4, R));                          // nóżki
    P.rect(2, 19, 21, 2, R);                                                     // płoza
    for (let a = -1.9; a <= 1.75; a += 0.05) P.set(Math.round(22 + Math.cos(a) * 5.4), Math.round(14.6 + Math.sin(a) * 5.4), R).set(Math.round(22 + Math.cos(a) * 4.6), Math.round(14.6 + Math.sin(a) * 4.6), R);   // zawinięcie
    P.rect(19, 9, 2, 2, R);
    return PX.finish(P, { shine: [[4, 12]] });
} });
RYS.push({ id: "pingwin", n: "Pingwinek (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), N = "#2b3a5a", W = "#ffffff", O = "#ff9f2a";
    P.ell(14, 15, 9, 10.5, N);
    P.ell(4.5, 16, 2.4, 5, N); P.ell(23.5, 16, 2.4, 5, N);                      // skrzydełka
    P.ell(14, 16.5, 6.4, 8, W); P.ell(10.5, 10, 3.6, 3.4, W); P.ell(17.5, 10, 3.6, 3.4, W);   // biała buzia w serduszko
    PW.eye(P, 9, 9); PW.eye(P, 16, 9);
    P.pts([[13, 13], [14, 13], [15, 13], [14, 14]], O, 1);
    PW.blush(P, 8, 13); PW.blush(P, 19, 13);
    P.rect(9, 25, 4, 1, O).rect(16, 25, 4, 1, O);
    return PX.finish(P, { shine: [[8, 7]] });
} });
RYS.push({ id: "foka", n: "Foka z boku (siatka 29)", v: 4, draw() {
    const P = PX.canvas(29), G = "#8d9bb0", Gl = "#c9d3e0", Gd = "#6d7a8e";
    PW.poly(P, [[5, 20], [1, 17], [1.5, 23.5], [6, 23]], Gd);                    // płetwy ogonowe
    for (let x = 4; x <= 22; x++) { const t = (x - 4) / 18, top = Math.round(20 - t * t * 9), bot = 24 - Math.round(t * 2); for (let y = top; y <= bot; y++) P.set(x, y, G); }   // tułów rosnący ku głowie
    P.ell(20.5, 9.5, 5, 4.6, G);                                                 // główka w górze
    PW.poly(P, [[13, 20], [17, 24.5], [11, 24]], Gd);                           // płetwa przednia
    P.ell(15, 22, 5, 1.6, Gl);                                                   // jasny brzuszek
    P.ell(23.5, 11.5, 2.4, 1.7, Gl); P.pts([[25, 10], [26, 10], [25, 11]], C.K, 1);   // pyszczek z noskiem
    [[22, 13], [24, 13]].forEach(([x, y]) => P.set(x, y, "#5a6577", 1));        // wąsiki
    PW.eye(P, 19, 7);
    PW.blush(P, 19, 12);
    return PX.finish(P, { shine: [[17, 6], [9, 19]] });
} });
RYS.push({ id: "mis", n: "Miś polarny (siatka 29)", v: 7, draw() {
    const P = PX.canvas(29), Cr = "#f6ecd6", Cd = "#e2d2b0", K = "#262626";
    P.ell(14, 21, 7.5, 5.4, Cr);                                                 // tułów
    P.ell(8, 25, 3, 1.8, Cr); P.ell(20, 25, 3, 1.8, Cr);                        // łapki
    P.ell(14, 11.5, 8.4, 7, Cr);                                                 // głowa
    P.ell(6.5, 5.5, 2.6, 2.6, Cr); P.ell(21.5, 5.5, 2.6, 2.6, Cr);              // uszka
    P.ell(6.5, 5.5, 1.2, 1.2, Cd); P.ell(21.5, 5.5, 1.2, 1.2, Cd);
    P.ell(14, 14.5, 3.4, 2.4, "#fffaf0");                                        // pyszczek
    P.pts([[13, 13], [14, 13], [15, 13], [14, 14]], K, 1);
    PW.eye(P, 8, 9); PW.eye(P, 17, 9);
    PW.blush(P, 7, 14); PW.blush(P, 20, 14);
    P.ell(14, 22, 3.4, 3.4, "#fffaf0");
    return PX.finish(P, { shine: [[8, 6]] });
} });

// ── Las B, dopracowanie (wybór Arka: szyszka B, jeżyk B, lisek B, sarenka B) ──
RYS.push({ id: "szyszka", n: "Szyszka B2: równe łuski-dachówki", v: 10, draw() {
    const P = PX.canvas(29), Br = "#b8763a", Lt = "#ecb878", Dk = "#4e2c15";
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {                   // jajo: węższe u góry
        const v = (y - 15.5) / 11, rx = 7.6 * Math.sqrt(Math.max(0, 1 - v * v)) * (v < 0 ? 0.82 + 0.18 * (1 + v) : 1);
        if (Math.abs(v) <= 1 && Math.abs(x - 14) <= rx) P.set(x, y, Br);
    }
    for (let row = 0; row < 7; row++) {
        const cy = 6 + row * 3, off = row % 2 ? 2 : 0;
        for (let cx = 10 + off - 4; cx <= 22; cx += 4) {
            const pts = [[cx - 2, cy], [cx - 2, cy + 1], [cx - 1, cy + 2], [cx, cy + 2], [cx + 1, cy + 1], [cx + 1, cy]];   // „U” — dolny brzeg łuski
            pts.forEach(([x, y]) => { if (P.g[y] && P.g[y][x]) P.set(x, y, Dk, 1); });
            [[cx - 1, cy], [cx, cy], [cx - 1, cy + 1], [cx, cy + 1]].forEach(([x, y]) => { if (P.g[y] && P.g[y][x] && P.g[y][x] !== Dk) P.set(x, y, Lt, 1); });
        }
    }
    P.rect(13, 2, 2, 3, "#6b4a2b");
    return PX.finish(P, { shine: [[11, 7]] });
} });
RYS.push({ id: "jez", n: "Jeżyk B2: z boku, kolce paskami", v: 10, draw() {
    const P = PX.canvas(29), Sp = "#6e4222", Sl = "#a8703e", F = "#f2cf9b", Fd = "#d9a868";
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const dx = x - 12, dy = y - 15.5, a = Math.atan2(dy, dx), r = Math.hypot(dx / 9.2, dy / 8);
        const tri = 1 - Math.abs((((a + Math.PI) / (Math.PI / 9)) % 1) - 0.5) * 2;
        if (y <= 21 && r <= 1 + (dy < 3 && dx < 7 ? 0.3 * tri : 0)) P.set(x, y, Sp);
    }
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {                   // jasne pasy kolców od środka
        if (P.g[y][x] !== Sp) continue;
        const a = Math.atan2(y - 16, x - 13);
        if ((((a + Math.PI) / (Math.PI / 9)) % 1) < 0.22 && Math.hypot(x - 13, y - 16) > 3) P.set(x, y, Sl, 1);
    }
    P.ell(20, 16, 5.4, 4.8, F); PW.poly(P, [[22, 13.5], [27.5, 17], [22, 20]], F);   // buzia ze spiczastym noskiem
    P.ell(19, 20, 4, 1.4, Fd);
    P.pts([[27, 16], [27, 17], [26, 16], [26, 17], [28, 17]], C.K, 1);
    P.rect(7, 20, 13, 2, F); P.rect(8, 22, 3, 2, Fd).rect(16, 22, 3, 2, Fd);
    PW.eye(P, 19, 12);
    PW.blush(P, 20, 17);
    P.pts([[23, 19], [24, 19]], "#a0522d", 1);
    return PX.finish(P, { shine: [[6, 10], [7, 9]] });
} });
RYS.push({ id: "lis", n: "Lisek B2: siedzi bokiem, ogon w górę", v: 9, draw() {
    const P = PX.canvas(29), O = "#f0802a", Od = "#d96a1c", W = "#fff6ea", D = "#5a3418";
    for (let t = 0; t <= 1; t += 0.02) {                                          // ogon: łuk od tyłu w górę
        const x = 10 - Math.sin(t * Math.PI * 0.9) * 6, y = 23 - t * 12, r = 2.2 + Math.sin(t * Math.PI) * 1.6;
        P.ell(x, y, r, r, t > 0.82 ? W : O);
    }
    P.ell(14.5, 19.5, 5, 5.8, O);                                                // tułów
    P.ell(17.5, 18.5, 2.2, 4, W);                                                // pierś
    P.rect(15, 23, 2, 3, Od).rect(18, 23, 2, 3, O); P.rect(15, 25, 2, 1, D).rect(18, 25, 2, 1, D);
    P.rect(11, 23, 4, 3, O); P.rect(11, 25, 3, 1, D);                           // tylna łapka
    P.ell(18.5, 10.5, 5, 4.6, O);
    PW.poly(P, [[20.5, 10], [27.5, 12.5], [26.5, 14.5], [20, 14.5]], O); PW.poly(P, [[19.5, 12.5], [27, 13.5], [24, 15.5], [18.5, 15]], W);
    P.set(27, 12, C.K, 1).set(27, 13, C.K, 1);
    PW.poly(P, [[14.5, 9], [15, 1.5], [19, 6.5]], O); PW.poly(P, [[18.5, 7], [21, 1.5], [22.5, 8]], Od);
    P.pts([[16, 4], [16, 5], [16, 6], [21, 4], [21, 5]], D, 1);
    PW.eye(P, 18, 8);
    PW.blush(P, 18, 13);
    return PX.finish(P, { shine: [[5, 15], [16, 7]] });
} });
RYS.push({ id: "sarna", n: "Sarenka B2: główka przodem, z tułowiem i nóżkami", v: 9, draw() {
    const P = PX.canvas(29), B = "#c98a55", Bd = "#ad7040", Cr = "#f6e2bd", H = "#5a3418";
    P.rect(10, 22, 3, 4, B).rect(15, 22, 3, 4, B); P.rect(10, 25, 3, 1, H).rect(15, 25, 3, 1, H);   // nóżki
    P.ell(14, 20, 6, 4.4, B); P.ell(14, 21, 2.8, 3, Cr);                        // tułów
    P.ell(14, 11.5, 6.8, 6.2, B);                                                // główka
    PW.poly(P, [[8, 8], [1.5, 5], [3, 10], [8, 11]], B); PW.poly(P, [[20, 8], [26.5, 5], [25, 10], [20, 11]], B);   // uszy
    PW.poly(P, [[7, 8.5], [3, 6.5], [4, 9.5], [7, 10]], "#f3a7b5"); PW.poly(P, [[21, 8.5], [25, 6.5], [24, 9.5], [21, 10]], "#f3a7b5");
    P.ell(14, 15.5, 3.4, 2.4, Cr);
    P.pts([[13, 14], [14, 14], [15, 14], [14, 15]], C.K, 1);
    P.pts([[12, 6], [14, 5], [16, 6], [14, 7]], Cr, 1);                         // plamki na czółku
    PW.eye(P, 9, 9); PW.eye(P, 16, 9);
    PW.blush(P, 8, 14); PW.blush(P, 19, 14);
    [[10, 19], [18, 19], [11, 21], [17, 21]].forEach(([x, y]) => P.set(x, y, Cr, 1));
    return PX.finish(P, { shine: [[10, 7]] });
} });
RYS.push({ id: "szyszka", n: "Szyszka B3: łuski jak rybie łuski", v: 11, draw() {
    const P = PX.canvas(29), Br = "#b8763a", Lt = "#ecb878", Dk = "#5a3218";
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        const v = (y - 15.5) / 11, rx = 7.6 * Math.sqrt(Math.max(0, 1 - v * v)) * (v < 0 ? 0.82 + 0.18 * (1 + v) : 1);
        if (Math.abs(v) <= 1 && Math.abs(x - 14) <= rx) P.set(x, y, Br);
    }
    for (let y = 6; y < 27; y++) for (let x = 0; x < 29; x++) {
        if (!P.g[y][x]) continue;
        const r = Math.floor((y - 6) / 3), ly = (y - 6) % 3, lx = (x + (r % 2) * 2 + 40) % 4;
        if ((ly === 2 && (lx === 1 || lx === 2)) || (ly === 1 && (lx === 0 || lx === 3))) P.set(x, y, Dk, 1);
        else if (ly === 0 && (lx === 1 || lx === 2)) P.set(x, y, Lt, 1);
    }
    P.rect(13, 2, 2, 3, "#6b4a2b");
    return PX.finish(P, { shine: [[11, 7]] });
} });
RYS.push({ id: "platek", n: "Płatek śniegu (cienkie ramiona z gałązkami)", v: 6, draw() {
    const P = PX.canvas(29), B = "#7cc4f5", Bl = "#d6efff", cx = 14, cy = 14;
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 2, ux = Math.cos(a), uy = Math.sin(a);
        for (let t = 0; t <= 11; t += 0.25) P.set(Math.round(cx + ux * t), Math.round(cy + uy * t), B);
        [[5, 3.4], [8.2, 2.4]].forEach(([d, L]) => [0.85, -0.85].forEach((s) => { for (let t = 0; t <= L; t += 0.25) P.set(Math.round(cx + ux * d + Math.cos(a + s) * t), Math.round(cy + uy * d + Math.sin(a + s) * t), B); }));
    }
    P.ell(cx, cy, 2.2, 2.2, Bl); P.set(cx, cy, "#ffffff", 1);
    return PX.finish(P, { shine: [] });
} });
RYS.push({ id: "platek", n: "Płatek śniegu (grube ramiona, gałązki V)", v: 7, draw() {
    const P = PX.canvas(29), B = "#86c9f6", Bd = "#4f9fe0", Bl = "#d6efff", cx = 14, cy = 14;
    const dot = (x, y, c) => { P.set(Math.round(x), Math.round(y), c); P.set(Math.round(x + 0.5), Math.round(y), c); P.set(Math.round(x), Math.round(y + 0.5), c); };
    for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 + Math.PI / 2, ux = Math.cos(a), uy = Math.sin(a);
        for (let t = 0; t <= 11.5; t += 0.2) dot(cx + ux * t, cy + uy * t, B);
        [0.9, -0.9].forEach((s) => { for (let t = 0; t <= 3.6; t += 0.2) dot(cx + ux * 6.5 + Math.cos(a + s) * t, cy + uy * 6.5 + Math.sin(a + s) * t, B); });
    }
    P.ell(cx, cy, 3.2, 3.2, B); P.ell(cx, cy, 1.6, 1.6, Bl);
    for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3 + Math.PI / 2; P.set(Math.round(cx + Math.cos(a) * 10.5), Math.round(cy + Math.sin(a) * 10.5), Bl, 1); }
    return PX.finish(P, { shine: [[cx, cy]] });
} });

// ── WIEŚ, odsłona 2 (siatka 29; świnka, owca, krowa jako główki — wybór Arka z v1.33) ──
RYS.push({ id: "jajko", n: "Jajko w gniazdku (siatka 29)", v: 3, draw() {
    const P = PX.canvas(29), E = "#fff4e0", N = "#c98a55", Nd = "#8a5430", Nl = "#e2b071";
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) { const v = (y - 12) / 8.5, rx = 6 * Math.sqrt(Math.max(0, 1 - v * v)) * (v < 0 ? 0.8 + 0.2 * (1 + v) : 1); if (Math.abs(v) <= 1 && Math.abs(x - 14) <= rx) P.set(x, y, E); }
    P.ell(14, 20.5, 11, 4.6, N, (x, y) => y >= 17);                              // gniazdko
    P.rect(3, 17, 23, 2, N);
    for (let y = 17; y <= 24; y++) for (let x = 0; x < 29; x++) if (P.g[y][x] === N) { if ((x * 3 + y * 5) % 7 === 0) P.set(x, y, Nd, 1); else if ((x * 5 + y * 3) % 9 === 0) P.set(x, y, Nl, 1); }
    P.pts([[2, 17], [26, 17], [4, 16], [24, 16]], N);
    return PX.finish(P, { shine: [[11, 7], [11, 8]] });
} });
RYS.push({ id: "marchewka", n: "Marchewka (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), O = "#ff8a26", Od = "#d96a14", G = "#4caf50", Gl = "#7cc95a";
    PW.poly(P, [[13, 9], [21, 14], [7, 26], [5, 25.5]], O);                     // korzeń po skosie
    P.ell(17, 11, 4.4, 3.4, O);
    [[11, 15], [14, 17], [10, 20], [13, 21]].forEach(([x, y]) => P.pts([[x, y], [x + 1, y - 1]], Od, 1));
    PW.poly(P, [[17, 9], [17, 2], [20, 6]], G); PW.poly(P, [[18.5, 9.5], [24, 2], [23, 7]], Gl); PW.poly(P, [[19.5, 10.5], [27, 7], [23.5, 11]], G);   // nać
    return PX.finish(P, { shine: [[14, 10]] });
} });
RYS.push({ id: "kurczak", n: "Kurczaczek (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), Y = "#ffd23f", Yd = "#f0b020", O = "#ff9f2a";
    P.ell(14, 15, 9.5, 9, Y);
    P.pts([[13, 5], [14, 4], [15, 5], [14, 5], [12, 4]], Y);                    // czuprynka
    P.ell(5.5, 16, 2, 3.4, Yd); P.ell(22.5, 16, 2, 3.4, Yd);                    // skrzydełka
    PW.eye(P, 9, 11); PW.eye(P, 17, 11);
    P.pts([[13, 15], [14, 15], [15, 15], [14, 16]], O, 1);
    PW.blush(P, 8, 15); PW.blush(P, 19, 15);
    P.pts([[11, 24], [12, 25], [10, 25], [17, 24], [18, 25], [16, 25]], O, 1);
    return PX.finish(P, { shine: [[9, 8], [10, 7]] });
} });
RYS.push({ id: "kura", n: "Kura (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), W = "#ffffff", Wg = "#e6edf3", R = "#e8483e", O = "#ff9f2a";
    P.ell(14, 17, 9.5, 8, W);                                                    // tułów
    P.ell(14, 10, 6, 5.4, W);                                                    // główka
    P.pts([[11, 4], [12, 3], [13, 4], [14, 3], [15, 4], [16, 3], [17, 4], [12, 5], [14, 5], [16, 5]], R);   // grzebień
    P.ell(5.5, 18, 2.4, 4, Wg); P.ell(22.5, 18, 2.4, 4, Wg);
    PW.eye(P, 9, 9); PW.eye(P, 16, 9);
    P.pts([[13, 13], [14, 13], [15, 13], [14, 14]], O, 1); P.pts([[14, 15], [14, 16]], R, 1);   // dziób, korale
    PW.blush(P, 8, 13); PW.blush(P, 19, 13);
    P.pts([[11, 25], [12, 25], [16, 25], [17, 25]], O, 1);
    return PX.finish(P, { shine: [[9, 6]] });
} });
RYS.push({ id: "swinka", n: "Świnka — główka (siatka 29)", v: 20, draw() {
    const P = PX.canvas(29), Pk = "#ffb0c4", Pd = "#e88aa4", Sn = "#ff94b0";
    PW.poly(P, [[5, 10], [3.5, 2.5], [11, 6]], Pk); PW.poly(P, [[23, 10], [24.5, 2.5], [17, 6]], Pk);   // uszy
    P.pts([[5, 5], [5, 6], [6, 6], [23, 5], [23, 6], [22, 6]], Pd, 1);
    P.ell(14, 14.5, 10, 9, Pk);
    P.ell(14, 18, 4.6, 3.2, Sn); P.pts([[12, 18], [12, 17], [16, 18], [16, 17]], "#b8506c", 1);   // ryjek z dziurkami
    PW.eye(P, 8, 10); PW.eye(P, 17, 10);
    PW.blush(P, 6, 15); PW.blush(P, 21, 15);
    return PX.finish(P, { shine: [[8, 8]] });
} });
RYS.push({ id: "owca", n: "Owieczka — główka (siatka 29)", v: 20, draw() {
    const P = PX.canvas(29), W = "#ffffff", F = "#f2dcc0", Fd = "#d9b996";
    [[14, 4], [9, 5], [19, 5], [5.5, 9], [22.5, 9], [4.5, 14], [23.5, 14], [6, 19], [22, 19], [10, 22], [18, 22], [14, 23]].forEach(([x, y]) => P.ell(x, y, 4, 3.6, W));   // wełna
    P.ell(14, 14, 8, 8, W);
    P.ell(3, 12, 3, 1.6, Fd); P.ell(25, 12, 3, 1.6, Fd);                        // uszy na boki
    P.ell(14, 14.5, 6, 6.6, F);                                                  // buzia
    P.ell(13, 7, 2, 1.6, W); P.ell(16, 7.5, 2, 1.6, W);                          // grzywka
    PW.eye(P, 9, 12); PW.eye(P, 16, 12);
    P.pts([[13, 18], [14, 18], [15, 18], [14, 19]], "#8a5a3a", 1);
    PW.blush(P, 8, 17); PW.blush(P, 19, 17);
    return PX.finish(P, { shine: [[8, 4], [9, 3]] });
} });
RYS.push({ id: "krowa", n: "Krówka — główka (siatka 29)", v: 8, draw() {
    const P = PX.canvas(29), W = "#ffffff", K = "#3a3a3a", Pk = "#ffb0c4", H = "#ffe6a8";
    PW.poly(P, [[8, 6], [5.5, 1], [9.5, 4.5]], H); PW.poly(P, [[20, 6], [22.5, 1], [18.5, 4.5]], H);   // rożki
    P.ell(3.5, 10.5, 3.2, 1.8, W); P.ell(24.5, 10.5, 3.2, 1.8, W); P.ell(3.5, 10.5, 1.8, 0.9, Pk); P.ell(24.5, 10.5, 1.8, 0.9, Pk);   // uszy
    P.ell(14, 12, 8.4, 7.4, W);                                                  // głowa
    P.ell(9, 8, 3, 2.6, K); P.ell(20, 14, 2, 1.6, K);                            // łaty
    P.ell(14, 20, 7.4, 4.4, Pk);                                                 // pyszczek
    P.pts([[11, 20], [11, 19], [17, 20], [17, 19]], "#b8506c", 1);
    PW.eye(P, 9, 10); PW.eye(P, 16, 10);
    PW.blush(P, 7, 15); PW.blush(P, 20, 15);
    return PX.finish(P, { shine: [[12, 6]] });
} });
RYS.push({ id: "traktor", n: "Traktor (siatka 29)", v: 2, draw() {
    const P = PX.canvas(29), R = "#e8483e", Rd = "#b8322a", G = "#3a3a3a", Gl = "#9aa7b4", Bl = "#9fd6ff";
    P.rect(4, 3, 10, 2, Rd); P.rect(5, 5, 2, 8, Rd).rect(12, 5, 2, 8, Rd);       // dach i słupki kabiny
    P.rect(7, 5, 5, 6, Bl);                                                      // szyba
    P.rect(4, 12, 21, 8, R);                                                     // nadwozie
    P.rect(19, 7, 2, 5, Gl);                                                     // rura wydechowa
    P.rect(24, 15, 2, 2, "#ffd23f");                                             // lampka
    P.ell(8.5, 21, 5.4, 5.4, G); P.ell(8.5, 21, 2.4, 2.4, Gl);                  // duże koło
    P.ell(21.5, 23, 3.4, 3.4, G); P.ell(21.5, 23, 1.4, 1.4, Gl);                // małe koło
    return PX.finish(P, { shine: [[5, 13], [8, 6]] });
} });
PW.petal = (P, bx, by, ang, dist, rx, ry, col) => {
    const cx = bx + Math.sin(ang) * dist, cy = by - Math.cos(ang) * dist;
    for (let y = 0; y < P.N; y++) for (let x = 0; x < P.N; x++) {
        const dx = x - cx, dy = y - cy, u = dx * Math.cos(ang) + dy * Math.sin(ang), v = -dx * Math.sin(ang) + dy * Math.cos(ang);
        const w = rx * (v < 0 ? Math.max(0, 1 + v / ry) ** 0.6 : 1);               // zwężenie ku czubkowi
        if ((u / Math.max(0.01, w)) ** 2 + (v / ry) ** 2 <= 1 || (v < 0 && Math.abs(u) <= w && -v <= ry)) { if ((v / ry) ** 2 + (u / rx) ** 2 <= 1.15) P.set(x, y, col); }
    }
};
RYS.push({ id: "lilia", n: "Lilia wodna (płatki-łódeczki, siatka 29)", v: 21, draw() {
    const P = PX.canvas(29), G = "#4caf50", Gl = "#8bd06a", Pk = "#ff9fc0", Pl = "#ffd0e0", Pd = "#e57a98";
    P.ell(14, 21, 10.5, 3.6, G);
    for (const [x, y] of [[14, 22], [14, 23], [13, 23], [14, 24], [13, 24], [15, 24]]) P.clear(x, y);
    P.pts([[6, 21], [7, 22], [21, 22], [22, 21]], Gl, 1);
    const bx = 14, by = 19;
    [-1.25, 1.25].forEach((a) => PW.petal(P, bx, by, a, 4.6, 2.2, 4.6, Pd));
    [-0.75, 0.75].forEach((a) => PW.petal(P, bx, by, a, 5.4, 2.4, 5.4, Pk));
    [-0.3, 0.3].forEach((a) => PW.petal(P, bx, by, a, 6, 2.3, 5.8, Pk));
    PW.petal(P, bx, by, 0, 5.2, 2.3, 5.6, Pl);
    P.ell(14, 18.5, 2.6, 1.3, PLZ.yel);
    [[-0.75, 5.4], [0.75, 5.4]].forEach(([a, d]) => P.set(Math.round(bx + Math.sin(a) * (d - 1)), Math.round(by - Math.cos(a) * (d - 1)), Pl, 1));
    return PX.finish(P, { shine: [[13, 9]] });
} });
RYS.push({ id: "lilia", n: "Lilia wodna (płatki z obwódką)", v: 22, draw() {
    const P = PX.canvas(29), G = "#4caf50", Gl = "#8bd06a", Pk = "#ff9fc0", Pl = "#ffd6e4", Pd = "#e57a98", E = "#b8486c";
    P.ell(14, 21.5, 10.5, 3.4, G);
    for (const [x, y] of [[14, 22], [14, 23], [13, 23], [14, 24], [13, 24], [15, 24]]) P.clear(x, y);
    P.pts([[6, 21], [7, 22], [21, 22], [22, 21]], Gl, 1);
    const bx = 14, by = 19.5, pet = (a, d, rx, ry, c) => { PW.petal(P, bx, by, a, d, rx + 0.9, ry + 0.9, E); PW.petal(P, bx, by, a, d, rx, ry, c); };
    pet(-1.3, 4.4, 1.9, 4.2, Pd); pet(1.3, 4.4, 1.9, 4.2, Pd);
    pet(-0.78, 5.2, 2, 5, Pk); pet(0.78, 5.2, 2, 5, Pk);
    pet(-0.32, 5.8, 2, 5.6, Pk); pet(0.32, 5.8, 2, 5.6, Pk);
    pet(0, 5.4, 2, 5.6, Pl);
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) if (P.g[y][x] === E) P.flat.add(y * 29 + x);
    P.ell(14, 19, 2.4, 1.2, PLZ.yel);
    return PX.finish(P, { shine: [[13, 9]] });
} });

// ── BOISKO, odsłona 2 (siatka 29) ──
RYS.push({ id: "pilkan", n: "Piłka nożna (siatka 29)", v: 20, draw() {
    const P = PX.canvas(29), W = "#ffffff", K = "#2a2a2a", cx = 14, cy = 14;
    P.ell(cx, cy, 10.4, 10.4, W);
    const pent = (x, y, r) => PW.poly(P, [0, 1, 2, 3, 4].map((i) => [x + Math.sin((i * 2 * Math.PI) / 5) * r, y - Math.cos((i * 2 * Math.PI) / 5) * r]), K);
    pent(14, 14, 3.4);
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5 + Math.PI / 5; pent(14 + Math.sin(a) * 9.6, 14 - Math.cos(a) * 9.6, 2.6); }
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5; P.line(Math.round(14 + Math.sin(a) * 3.4), Math.round(14 - Math.cos(a) * 3.4), Math.round(14 + Math.sin(a) * 7), Math.round(14 - Math.cos(a) * 7), "#9aa7b4", 1); }
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) if (P.g[y][x] && Math.hypot(x - cx, y - cy) > 10.4) P.clear(x, y);
    return PX.finish(P, { shine: [[9, 8], [8, 9]] });
} });
RYS.push({ id: "gwizdek", n: "Gwizdek (siatka 29)", v: 20, draw() {
    const P = PX.canvas(29), S = "#c9d3df", Sl = "#eef3f8", R = "#e8483e";
    P.ell(12, 17, 7, 6, S);                                                      // okrągła komora
    P.rect(12, 11, 14, 6, S);                                                    // ustnik
    P.rect(12, 11, 14, 1, Sl);
    P.ell(12, 17, 2.4, 2.4, "#5f6b7c"); P.rect(16, 13, 3, 2, "#5f6b7c");        // otworki
    for (let a = 0; a < 6.3; a += 0.1) P.set(Math.round(6 + Math.cos(a) * 3.4), Math.round(8 + Math.sin(a) * 3.4), R);   // czerwony sznurek-kółko
    return PX.finish(P, { shine: [[8, 14], [14, 12]] });
} });
RYS.push({ id: "skakanka", n: "Skakanka (siatka 29)", v: 20, draw() {
    const P = PX.canvas(29), Wd = "#e8b77e", Wl = "#f6d6a8", Bl = "#2f8fe0", Pk = "#ff5f8f";
    for (let a = 0.05; a <= Math.PI - 0.05; a += 0.03) { const x = 14 + Math.cos(a) * 9.5, y = 10 + Math.sin(a) * 13; P.set(Math.round(x), Math.round(y), Pk); P.set(Math.round(x + 0.6), Math.round(y), Pk); }   // pętla sznurka
    const handle = (x) => { P.rect(x, 2, 3, 2, Bl); P.rect(x, 4, 3, 7, Wd); P.rect(x, 4, 1, 7, Wl); };
    handle(3); handle(22);
    return PX.finish(P, { shine: [] });
} });
RYS.push({ id: "kosz", n: "Piłka do kosza (siatka 29)", v: 20, draw() {
    const P = PX.canvas(29), O = "#f0872f", L = "#6b3410", cx = 14, cy = 14;
    P.ell(cx, cy, 10.4, 10.4, O);
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) {
        if (!P.g[y][x]) continue;
        const dx = x - cx, dy = y - cy;
        if (Math.abs(dx) < 0.6 || Math.abs(dy) < 0.6) P.set(x, y, L, 1);
        if (Math.abs(Math.hypot(dx + 15, dy) - 11) < 0.6 || Math.abs(Math.hypot(dx - 15, dy) - 11) < 0.6) P.set(x, y, L, 1);
    }
    return PX.finish(P, { shine: [[9, 7], [8, 8]] });
} });
RYS.push({ id: "hulajnoga", n: "Hulajnoga (siatka 29)", v: 20, draw() {
    const P = PX.canvas(29), B = "#2f8fe0", Bl = "#7cc4f5", G = "#3a3a3a";
    P.rect(4, 19, 17, 2, B); P.rect(4, 19, 17, 1, Bl);                          // deska
    P.line(20, 20, 23, 6, B).line(21, 20, 24, 6, B);                             // kierownica-drążek
    P.rect(19, 4, 9, 2, G);                                                      // rączki
    P.ell(6.5, 23, 2.6, 2.6, G); P.ell(22.5, 23, 2.6, 2.6, G);                  // kółka
    P.set(6, 23, "#9aa7b4", 1).set(22, 23, "#9aa7b4", 1);
    return PX.finish(P, { shine: [[5, 19]] });
} });
RYS.push({ id: "rower", n: "Rowerek (siatka 29)", v: 20, draw() {
    const P = PX.canvas(29), R = "#e8483e", G = "#3a3a3a", Gl = "#9aa7b4";
    const wheel = (cx) => { for (let a = 0; a < 6.3; a += 0.05) { P.set(Math.round(cx + Math.cos(a) * 5), Math.round(19 + Math.sin(a) * 5), G); P.set(Math.round(cx + Math.cos(a) * 4.3), Math.round(19 + Math.sin(a) * 4.3), G); } P.set(cx, 19, Gl, 1); };
    wheel(6); wheel(22);
    P.line(6, 19, 12, 19, R).line(12, 19, 19, 11, R).line(10, 11, 19, 11, R).line(6, 19, 10, 11, R).line(10, 11, 12, 19, R).line(19, 11, 22, 19, R);   // rama
    P.line(6, 18, 12, 18, R).line(12, 18, 19, 10, R).line(10, 10, 19, 10, R);
    P.rect(7, 8, 5, 2, G);                                                       // siodełko
    P.line(19, 10, 18, 6, Gl).rect(16, 5, 5, 2, G);                              // kierownica
    return PX.finish(P, { shine: [] });
} });
RYS.push({ id: "medal", n: "Medal (siatka 29)", v: 20, draw() {
    const P = PX.canvas(29), Gd = "#ffcf3f", Gk = "#c9861a", R = "#e8483e", B = "#2f8fe0";
    PW.poly(P, [[6, 1], [10, 1], [15, 12], [12, 13]], R); PW.poly(P, [[22, 1], [18, 1], [13, 12], [16, 13]], B);   // wstążki
    P.ell(14, 19, 7.2, 7.2, Gd); P.ell(14, 19, 5, 5, "#ffe066");                 // medal
    const st = [[14, 15], [13, 17], [14, 17], [15, 17], [11, 18], [12, 18], [13, 18], [14, 18], [15, 18], [16, 18], [17, 18], [12, 19], [13, 19], [14, 19], [15, 19], [16, 19], [13, 20], [14, 20], [15, 20], [12, 21], [13, 21], [15, 21], [16, 21], [14, 16]];
    P.pts(st, Gk, 1);
    return PX.finish(P, { shine: [[9, 15], [10, 14]] });
} });
RYS.push({ id: "puchar", n: "Puchar (siatka 29)", v: 20, draw() {
    const P = PX.canvas(29), Gd = "#ffcf3f", Gk = "#c9861a", Wd = "#8a5430";
    for (let a = 0; a < 6.3; a += 0.06) { P.set(Math.round(5 + Math.cos(a) * 3.2), Math.round(9 + Math.sin(a) * 3.6), Gd); P.set(Math.round(23 + Math.cos(a) * 3.2), Math.round(9 + Math.sin(a) * 3.6), Gd); }   // ucha
    P.ell(14, 5, 8.5, 9, Gd, (x, y) => y >= 4);                                  // czasza
    P.rect(5, 3, 19, 2, "#ffe066");
    P.rect(12, 14, 5, 4, Gd); P.rect(10, 18, 9, 2, Gd);                         // nóżka
    P.rect(7, 20, 15, 5, Wd); P.rect(10, 22, 9, 1, Gk);                         // podstawka z tabliczką
    P.pts([[14, 6], [13, 8], [14, 8], [15, 8], [14, 7], [12, 8], [16, 8], [13, 9], [14, 9], [15, 9], [13, 10], [15, 10]], Gk, 1);
    return PX.finish(P, { shine: [[8, 6], [8, 7]] });
} });
RYS.push({ id: "skakanka", n: "Skakanka (okrągła pętla, grube rączki)", v: 21, draw() {
    const P = PX.canvas(29), Wd = "#e8b77e", Wl = "#f6d6a8", Bl = "#2f8fe0", Pk = "#ff5f8f";
    for (let a = 0; a < 2 * Math.PI; a += 0.02) {
        const x = 14 + Math.cos(a) * 10.5, y = 17 + Math.sin(a) * 8.5;
        if (y < 12.5 && Math.abs(x - 14) < 8) continue;                           // przerwa u góry między rączkami
        if (y < 11) continue;
        P.set(Math.round(x), Math.round(y), Pk); P.set(Math.round(x + 0.5), Math.round(y + 0.5), Pk);
    }
    const handle = (x) => { P.rect(x, 1, 4, 2, Bl); P.rect(x, 3, 4, 9, Wd); P.rect(x, 3, 1, 9, Wl); P.rect(x + 1, 12, 2, 1, Bl); };
    handle(4); handle(21);
    return PX.finish(P, { shine: [] });
} });

// ── Na wodzie, poprawki po uwagach Arka (kaczuszka, żabka, bóbr, łabędź) ──
RYS.push({ id: "kaczka", n: "Kaczuszka B: gumowa, okrągła, duża główka", v: 20, draw() {
    const P = PX.canvas(29), Y = "#ffd23f", Yd = "#f0b020", O = "#ff8f2a", Od = "#d96a10";
    P.ell(13, 19, 9.5, 6, Y);                                                    // okrągły tułów
    PW.poly(P, [[5, 18], [2, 11.5], [4, 11], [9, 16]], Y);                       // zadarty ogonek
    P.ell(16.5, 9.5, 6.2, 6, Y);                                                 // duża główka
    P.ell(23.5, 12, 3, 1.2, O); P.pts([[21, 13], [22, 13], [23, 13], [24, 13]], Od, 1);   // dziób
    for (let a = 0.3; a <= 2.6; a += 0.06) P.set(Math.round(11 + Math.cos(a) * 5), Math.round(17 + Math.sin(a) * 3.2), Yd, 1);   // łuk skrzydła
    P.pts([[8, 18], [9, 17], [14, 17]], Yd, 1);
    PW.eye(P, 16, 7);
    PW.blush(P, 17, 12);
    return PX.finish(P, { shine: [[13, 5], [12, 6], [7, 16]] });
} });
RYS.push({ id: "zabka", n: "Żabka B: oczka na czubku, szeroki uśmiech", v: 20, draw() {
    const P = PX.canvas(29), G = "#6cc35a", Gl = "#c8ec9a", Gd = "#3e9a3a";
    P.ell(6, 22.5, 4, 2.4, G); P.ell(22, 22.5, 4, 2.4, G);                       // tylne łapy na boki
    P.ell(14, 17, 10, 7.4, G);                                                   // szerokie ciało-główka
    P.ell(14, 20.5, 5.6, 3.6, Gl);
    P.ell(8.5, 10, 4.4, 4, G); P.ell(19.5, 10, 4.4, 4, G);                    // wypukłości oczu
    PW.eye(P, 7, 8); PW.eye(P, 18, 8);
    for (let x = 8; x <= 20; x++) P.set(x, 15 + Math.round(Math.sin(((x - 8) / 12) * Math.PI) * 1.6), Gd, 1);   // szeroki uśmiech
    PW.blush(P, 5, 15); PW.blush(P, 22, 15);
    P.pts([[10, 25], [11, 25], [17, 25], [18, 25]], G); P.pts([[9, 25], [19, 25]], Gd, 1);   // przednie łapki
    return PX.finish(P, { shine: [[6, 14], [7, 8]] });
} });
RYS.push({ id: "bobr", n: "Bóbr B: pucołowaty, ogon z tyłu z kratką", v: 20, draw() {
    const P = PX.canvas(29), Br = "#a0643a", Bl = "#e8bf86", Tl = "#6b4426", Td = "#4a2e18";
    PW.poly(P, [[17, 21], [26, 15], [27.5, 18], [20, 25]], Tl);                  // płaski ogon pod skosem
    for (let y = 14; y <= 25; y++) for (let x = 17; x <= 28; x++) if (P.g[y][x] === Tl && ((x + y) % 3 === 0 || (x - y + 30) % 3 === 0)) P.set(x, y, Td, 1);
    P.ell(12.5, 20, 7.4, 5.6, Br);                                               // pucołowaty tułów
    P.ell(12.5, 21, 4.2, 3.8, Bl);
    P.ell(12.5, 10.5, 8, 7, Br);                                                 // duża główka
    P.ell(6, 4.5, 2, 1.8, Br); P.ell(19, 4.5, 2, 1.8, Br);                      // uszka
    P.ell(12.5, 14, 4.2, 2.8, Bl);                                               // pyszczek
    P.pts([[11, 12], [12, 12], [13, 12], [14, 12], [12, 13], [13, 13]], C.K, 1); // nosek
    P.rect(11, 15, 3, 3, "#ffffff"); P.set(12, 15, "#d9d9d9", 1).set(12, 16, "#d9d9d9", 1).set(12, 17, "#d9d9d9", 1);   // ząbki
    PW.eye(P, 7, 8); PW.eye(P, 15, 8);
    PW.blush(P, 5, 13); PW.blush(P, 18, 13);
    P.rect(7, 24, 3, 2, Tl).rect(15, 24, 3, 2, Tl);
    P.ell(7, 20, 1.6, 1.4, Tl); P.ell(18, 20, 1.6, 1.4, Tl);                    // łapki przy brzuszku
    return PX.finish(P, { shine: [[8, 5]] });
} });
RYS.push({ id: "labedz", n: "Łabędź B: gruba szyja S, skrzydło z piórkami", v: 20, draw() {
    const P = PX.canvas(29), W = "#ffffff", Wg = "#eef4fa", Wd = "#cdd9e6", O = "#ff8f2a";
    P.ell(13, 20, 10, 4.6, W);                                                   // tułów na wodzie
    PW.poly(P, [[5, 19], [2, 13], [7, 16]], W);                                  // uniesiony ogonek
    for (let x = 5; x <= 18; x++) { const top = 16 - Math.round(Math.pow(Math.sin(((x - 5) / 13) * Math.PI * 0.8 + 0.2), 1) * 6.5); for (let y = top; y <= 20; y++) P.set(x, y, Wg); }   // uniesione skrzydło
    [[7, 13], [10, 11], [13, 10], [16, 11], [8, 16], [11, 15], [14, 15]].forEach(([x, y]) => P.pts([[x, y], [x + 1, y + 1], [x - 1, y + 1]], Wd, 1));   // piórka-łuski
    for (let y = 6; y <= 17; y++) { const x = 19.5 + 2.6 * Math.sin((y - 6) / 3.4 + 0.4); P.rect(Math.round(x) - 1, y, 3, 1, W); }   // szyja „S”, 3 px
    P.ell(21, 5.5, 3.4, 3, W);                                                   // główka
    PW.poly(P, [[23.5, 4], [27.5, 6.5], [23.5, 7.5]], O); P.pts([[23, 4], [23, 5], [23, 6]], C.K, 1);   // dziób z czarną nasadą
    P.rect(19, 4, 2, 2, C.K); P.set(19, 4, C.W, 1);                             // oko
    P.set(20, 7, "#ff9fb8", 1).set(21, 7, "#ff9fb8", 1);
    return PX.finish(P, { shine: [[19, 3]] });
} });

// ── Zima, poprawki po uwagach Arka (bliżej zaakceptowanych wzorów z v1.30) ──
RYS.push({ id: "rekawiczka", n: "Rękawiczka B: kciuk w górę, wyraźny mankiet", v: 20, draw() {
    const P = PX.canvas(29), R = "#e8483e", Rd = "#b8322a", W = "#fff6ea", Bl = "#9fd0f8";
    P.ell(16, 10, 6.4, 7.6, R); P.rect(10, 10, 13, 9, R);                       // dłoń
    P.ell(7.5, 11.5, 2.6, 4, R); PW.poly(P, [[7, 14], [11, 12], [11, 18], [9, 18]], R);   // kciuk w górę
    for (let y = 9; y <= 15; y++) P.set(10, y, Rd, 1);                          // szczelina kciuka
    P.rect(8, 19, 16, 5, W); for (let x = 9; x <= 22; x += 3) P.set(x, 21, Bl, 1);   // mankiet z niebieskim wzorkiem
    [[13, 6], [18, 5], [15, 10], [20, 11], [13, 14], [18, 15]].forEach(([x, y]) => P.set(x, y, W, 1));
    return PX.finish(P, { shine: [[12, 4], [11, 5]] });
} });
RYS.push({ id: "balwanek", n: "Bałwanek B: dwie kule, węgielki, wysoka czapka", v: 20, draw() {
    const P = PX.canvas(29), W = "#ffffff", Bl = "#3b5bb0", Bll = "#6c8fe0", R = "#e8483e", O = "#ff8f2a", K = "#262626";
    P.ell(14, 20.5, 8, 5.8, W);                                                  // dolna kula
    P.ell(14, 11, 5.6, 4.8, W);                                                  // główka
    P.rect(9, 1, 10, 6, Bl); P.rect(9, 5, 10, 1, Bll); P.rect(7, 7, 14, 2, Bl);  // wysoka czapka z rondem
    P.rect(9, 15, 11, 2, R); P.rect(16, 17, 3, 4, R);                           // szalik
    P.pts([[11, 10], [12, 10], [11, 11], [12, 11], [16, 10], [17, 10], [16, 11], [17, 11]], K, 1); P.set(11, 10, C.W, 1).set(16, 10, C.W, 1);   // węgielki-oczy
    P.pts([[14, 12], [15, 12], [16, 12], [15, 13]], O, 1);                     // nosek
    P.pts([[10, 13], [18, 13]], "#ff9fb8", 1);
    [[14, 19], [14, 22]].forEach(([x, y]) => P.pts([[x, y], [x, y + 1]], K, 1));   // guziki
    return PX.finish(P, { shine: [[10, 9], [9, 18]] });
} });
RYS.push({ id: "sanki", n: "Sanki B: wysoki zawijas jak w v3", v: 20, draw() {
    const P = PX.canvas(29), R = "#d8382e", Wd = "#c98a55", Wl = "#e8b77e";
    P.rect(2, 14, 18, 3, Wd); P.rect(2, 14, 18, 1, Wl);                         // siedzisko
    P.pts([[5, 15], [10, 15], [15, 15]], "#a8703e", 1);
    [4, 10, 16].forEach((x) => P.rect(x, 17, 2, 3, R));                          // nóżki
    P.rect(1, 20, 21, 2, R);                                                     // płoza
    for (let a = -2.2; a <= 1.6; a += 0.04) {                                    // wysoki zawijas nad siedziskiem
        const x = 21 + Math.cos(a) * 4.6, y = 14.5 + Math.sin(a) * 6.5;
        P.set(Math.round(x), Math.round(y), R); P.set(Math.round(x - 0.7), Math.round(y), R);
    }
    P.rect(20, 20, 2, 2, R);
    return PX.finish(P, { shine: [[3, 14]] });
} });
RYS.push({ id: "pingwin", n: "Pingwinek B: jajowaty, małe skrzydełka", v: 20, draw() {
    const P = PX.canvas(29), N = "#2b3a5a", W = "#ffffff", O = "#ff9f2a";
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) { const v = (y - 14.5) / 11, rx = 8.6 * Math.sqrt(Math.max(0, 1 - v * v)) * (v < 0 ? 0.86 + 0.14 * (1 + v) : 1); if (Math.abs(v) <= 1 && Math.abs(x - 14) <= rx) P.set(x, y, N); }
    PW.poly(P, [[6, 13], [3, 20], [6, 19]], N); PW.poly(P, [[22, 13], [25, 20], [22, 19]], N);   // skrzydełka w dół
    P.ell(14, 17.5, 6, 7.4, W); P.ell(11, 11, 3.4, 3.2, W); P.ell(17, 11, 3.4, 3.2, W);   // biała buzia w serduszko
    PW.eye(P, 10, 9); PW.eye(P, 15, 9);
    P.pts([[13, 13], [14, 13], [15, 13], [14, 14]], O, 1);
    PW.blush(P, 9, 13); PW.blush(P, 18, 13);
    P.rect(9, 25, 4, 1, O).rect(15, 25, 4, 1, O);
    return PX.finish(P, { shine: [[9, 6]] });
} });
RYS.push({ id: "mis", n: "Miś polarny B: łapki na boki jak v6", v: 20, draw() {
    const P = PX.canvas(29), Cr = "#f6ecd6", Cd = "#d9c8a4", K = "#262626";
    P.ell(5, 18, 2.4, 2, Cr); P.ell(23, 18, 2.4, 2, Cr);                        // łapki na boki
    P.ell(8.5, 24.5, 2.6, 1.8, Cr); P.ell(19.5, 24.5, 2.6, 1.8, Cr);            // nóżki
    P.ell(14, 20.5, 7.6, 5.4, Cd); P.ell(14, 20.5, 7, 4.8, Cr);                 // tułów z delikatną krawędzią
    P.ell(14, 10.5, 8.6, 7, Cd); P.ell(14, 10.5, 8, 6.4, Cr);                   // główka
    P.ell(6.5, 4.5, 2.6, 2.6, Cr); P.ell(21.5, 4.5, 2.6, 2.6, Cr);
    P.ell(6.5, 4.5, 1.2, 1.2, "#f3c9c0"); P.ell(21.5, 4.5, 1.2, 1.2, "#f3c9c0");
    P.ell(14, 13.5, 3.4, 2.4, "#fffaf0");
    P.pts([[13, 12], [14, 12], [15, 12], [14, 13]], K, 1);
    PW.eye(P, 8, 8); PW.eye(P, 17, 8);
    PW.blush(P, 7, 13); PW.blush(P, 20, 13);
    return PX.finish(P, { shine: [[8, 5]] });
} });

// ── Foka, Wieś, Boisko — poprawki po uwagach Arka ──
RYS.push({ id: "foka", n: "Foka B: pucołowata, nosek w górę", v: 20, draw() {
    const P = PX.canvas(29), G = "#8d9bb0", Gl = "#d2dae5", Gd = "#6d7a8e";
    PW.poly(P, [[6, 21], [1, 18.5], [2, 25], [6, 24]], Gd);                      // płetwy ogonowe
    P.ell(12, 21, 7.6, 4.4, G);                                                  // tułów
    P.ell(18, 13, 6, 6.4, G);                                                    // duża główka uniesiona
    P.ell(13, 23, 5, 1.8, Gl);
    PW.poly(P, [[14, 21], [19, 25.5], [12.5, 25]], Gd);                          // płetwa przednia
    P.ell(21, 16, 3.2, 2.2, Gl);                                                 // pyszczek
    P.pts([[21, 14], [22, 14], [21, 15], [22, 15]], C.K, 1);                   // nosek
    P.pts([[19, 17], [24, 17], [18, 16], [25, 16]], "#5a6577", 1);              // wąsiki
    PW.eye(P, 15, 10); PW.eye(P, 20, 10);
    PW.blush(P, 15, 15);
    return PX.finish(P, { shine: [[15, 8], [8, 18]] });
} });
RYS.push({ id: "jajko", n: "Jajko B: gładkie gniazdko z gałązkami", v: 20, draw() {
    const P = PX.canvas(29), E = "#fff4e0", N = "#c98a55", Nd = "#9a6236", Nl = "#e2b071";
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) { const v = (y - 11.5) / 8.5, rx = 6.6 * Math.sqrt(Math.max(0, 1 - v * v)) * (v < 0 ? 0.9 + 0.1 * (1 + v) : 1); if (Math.abs(v) <= 1 && Math.abs(x - 14) <= rx) P.set(x, y, E); }
    P.ell(14, 19.5, 10.5, 5, N, (x, y) => y >= 16);
    P.ell(14, 16.5, 10.5, 1.6, N);
    for (let y = 16; y <= 24; y += 2) for (let x = 3; x <= 25; x++) if (P.g[y][x] === N && (x + y) % 5 < 2) P.set(x, y, Nd, 1);   // poziome gałązki
    for (let x = 4; x <= 24; x += 3) if (P.g[17][x]) P.set(x, 17, Nl, 1);
    return PX.finish(P, { shine: [[11, 6], [11, 7]] });
} });
RYS.push({ id: "swinka", n: "Świnka B: okrągła główka, uszy oklapnięte", v: 21, draw() {
    const P = PX.canvas(29), Pk = "#ffb0c4", Pd = "#e88aa4", Sn = "#ff94b0";
    P.ell(14, 14.5, 9.6, 8.8, Pk);
    PW.poly(P, [[5.5, 9], [3, 3.5], [10.5, 5.5]], Pk); PW.poly(P, [[22.5, 9], [25, 3.5], [17.5, 5.5]], Pk);
    P.pts([[5, 5], [6, 6], [5, 6], [23, 5], [22, 6], [23, 6]], Pd, 1);
    P.ell(14, 17.5, 4, 2.8, Sn); P.pts([[12, 17], [12, 18], [16, 17], [16, 18]], "#b8506c", 1);
    PW.eye(P, 8, 10); PW.eye(P, 17, 10);
    PW.blush(P, 6, 15); PW.blush(P, 21, 15);
    P.pts([[13, 21], [14, 22], [15, 21]], "#b8506c", 1);
    return PX.finish(P, { shine: [[8, 7], [9, 6]] });
} });
RYS.push({ id: "owca", n: "Owieczka B: mniej wełny, większa buzia", v: 21, draw() {
    const P = PX.canvas(29), W = "#ffffff", F = "#f2dcc0", Fd = "#d9b996";
    [[14, 6], [9.5, 7], [18.5, 7], [6.5, 11], [21.5, 11], [6.5, 16], [21.5, 16], [10, 20], [18, 20], [14, 21]].forEach(([x, y]) => P.ell(x, y, 3.6, 3.2, W));
    P.ell(14, 14, 7.6, 7.4, W);
    P.ell(4, 13, 2.8, 1.5, Fd); P.ell(24, 13, 2.8, 1.5, Fd);
    P.ell(14, 15, 5.8, 6, F);
    P.ell(12.5, 9, 2.2, 1.6, W); P.ell(15.5, 9.4, 2.2, 1.6, W);
    PW.eye(P, 10, 12); PW.eye(P, 15, 12);
    P.pts([[13, 18], [14, 18], [15, 18], [14, 19]], "#8a5a3a", 1);
    PW.blush(P, 9, 17); PW.blush(P, 18, 17);
    return PX.finish(P, { shine: [[9, 5], [10, 4]] });
} });
RYS.push({ id: "krowa", n: "Krówka B: łaty po bokach głowy, różki", v: 20, draw() {
    const P = PX.canvas(29), W = "#ffffff", K = "#3a3a3a", Pk = "#ffb0c4", H = "#ffe6a8";
    PW.poly(P, [[8.5, 6], [6, 1.5], [10, 4.5]], H); PW.poly(P, [[19.5, 6], [22, 1.5], [18, 4.5]], H);
    P.ell(3.5, 10, 3.2, 1.8, W); P.ell(24.5, 10, 3.2, 1.8, W); P.ell(3.5, 10, 1.8, 0.9, Pk); P.ell(24.5, 10, 1.8, 0.9, Pk);
    P.ell(14, 12, 8.4, 7.4, W);
    P.ell(7.5, 9, 2.6, 3, K, (x, y) => P.g[y][x] === W); P.ell(21, 7.5, 2.4, 2, K, (x, y) => P.g[y][x] === W);   // łaty
    P.ell(14, 6, 2, 1.2, K);                                                      // łatka na czole
    P.ell(14, 19.5, 7.2, 4.4, Pk);
    P.pts([[11, 19], [11, 20], [17, 19], [17, 20]], "#b8506c", 1);
    PW.eye(P, 9, 10); PW.eye(P, 16, 10);
    PW.blush(P, 7, 15); PW.blush(P, 20, 15);
    return PX.finish(P, { shine: [[12, 8]] });
} });
RYS.push({ id: "traktor", n: "Traktor B: jak v1, z kołem z piastą", v: 20, draw() {
    const P = PX.canvas(29), R = "#e8483e", Rd = "#b8322a", G = "#3a3a3a", Gl = "#c9d3df", Bl = "#9fd6ff", Y = "#ffd23f";
    P.rect(3, 4, 11, 2, Rd);                                                     // dach
    P.rect(4, 6, 9, 7, R); P.rect(6, 7, 5, 4, Bl);                               // kabina z oknem
    P.rect(13, 11, 12, 6, R); P.rect(4, 13, 10, 5, R);                           // maska i dół
    P.rect(19, 6, 2, 5, G);                                                      // komin
    P.rect(24, 12, 2, 2, Y);                                                     // lampka
    P.rect(13, 11, 12, 1, "#ff7a6a");
    P.ell(8.5, 20.5, 5.6, 5.6, G); P.ell(8.5, 20.5, 2.6, 2.6, Gl); P.set(8, 20, Rd, 1).set(9, 20, Rd, 1).set(8, 21, Rd, 1).set(9, 21, Rd, 1);   // duże koło z piastą
    P.ell(21.5, 22.5, 3.6, 3.6, G); P.ell(21.5, 22.5, 1.6, 1.6, Gl);
    return PX.finish(P, { shine: [[5, 7], [14, 12]] });
} });
RYS.push({ id: "pilkan", n: "Piłka nożna B: klasyczne łaty", v: 21, draw() {
    const P = PX.canvas(29), W = "#ffffff", K = "#2a2a2a", cx = 14, cy = 14, R = 10.4;
    P.ell(cx, cy, R, R, W);
    const pent = (x, y, r, rot) => PW.poly(P, [0, 1, 2, 3, 4].map((i) => [x + Math.sin((i * 2 * Math.PI) / 5 + rot) * r, y - Math.cos((i * 2 * Math.PI) / 5 + rot) * r]), K);
    pent(14, 14, 3.2, 0);
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5 + Math.PI / 5; pent(14 + Math.sin(a) * 10.6, 14 - Math.cos(a) * 10.6, 4.4, Math.PI / 5); }
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5; P.line(Math.round(14 + Math.sin(a) * 3.2), Math.round(14 - Math.cos(a) * 3.2), Math.round(14 + Math.sin(a) * 7.4), Math.round(14 - Math.cos(a) * 7.4), "#b8c4d2", 1); }
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) if (P.g[y][x] && Math.hypot(x - cx, y - cy) > R) P.clear(x, y);
    return PX.finish(P, { shine: [[8, 8], [9, 7]] });
} });
RYS.push({ id: "gwizdek", n: "Gwizdek B: srebrny, czerwona smycz", v: 21, draw() {
    const P = PX.canvas(29), S = "#c9d3df", Sl = "#eef3f8", Sd = "#8d9bb0", R = "#e8483e";
    P.ell(11, 17, 7.4, 6.4, S);
    PW.poly(P, [[11, 10.6], [27, 12], [27, 16.5], [15, 17]], S);                // ustnik zwężający się
    P.rect(14, 11, 12, 1, Sl);
    P.rect(17, 12, 3, 2, Sd);                                                    // otwór na górze
    P.ell(11, 17, 2.6, 2.6, Sd); P.ell(11, 17, 1.2, 1.2, "#5f6b7c");
    for (let a = 0; a < 6.3; a += 0.08) { P.set(Math.round(4.5 + Math.cos(a) * 3), Math.round(9 + Math.sin(a) * 3), R); }   // kółko smyczy
    P.line(6, 11, 9, 13, R);
    return PX.finish(P, { shine: [[7, 13], [6, 14]] });
} });
RYS.push({ id: "pacholki", n: "Pachołki (dwa, pomarańczowe z białym paskiem)", v: 1, draw() {
    const P = PX.canvas(29), O = "#ff7a1a", W = "#ffffff";
    const cone = (cx, top, h, w) => {
        PW.poly(P, [[cx - 1, top], [cx + 1, top], [cx + w, top + h], [cx - w, top + h]], O);
        const yb = top + Math.round(h * 0.45); for (let x = 0; x < 29; x++) for (const y of [yb, yb + 1]) if (P.g[y][x] === O) P.set(x, y, W);
        P.rect(Math.round(cx - w - 1.5), top + h, Math.round(2 * w + 4), 2, O);  // podstawa
    };
    cone(9, 7, 15, 5); cone(20, 10, 12, 4.2);
    return PX.finish(P, { shine: [[8, 9], [19, 12]] });
} });
RYS.push({ id: "hulajnoga", n: "Hulajnoga B: wyższa kierownica, większe kółka", v: 21, draw() {
    const P = PX.canvas(29), B = "#2f8fe0", Bl = "#7cc4f5", G = "#3a3a3a", Gl = "#9aa7b4";
    P.rect(4, 19, 16, 3, B); P.rect(4, 19, 16, 1, Bl);                          // deska
    P.rect(19, 18, 3, 3, B);
    for (let y = 4; y <= 19; y++) P.rect(21 + Math.round((19 - y) * 0.12), y, 2, 1, B);   // drążek
    P.rect(18, 3, 9, 2, G);                                                      // rączki
    P.ell(6, 23, 3, 3, G); P.ell(22, 23, 3, 3, G); P.ell(6, 23, 1.2, 1.2, Gl); P.ell(22, 23, 1.2, 1.2, Gl);
    return PX.finish(P, { shine: [[5, 19]] });
} });

// ── Żabka wg wzoru Arka (żabka na liściu, z języczkiem) ──
RYS.push({ id: "zabka", n: "Żabka na liściu (wzór Arka)", v: 30, draw() {
    const P = PX.canvas(29), G = "#8fd46a", Gd = "#4e9a3a", Pad = "#3fae78", PadL = "#6fd09a", Pk = "#ff8fa8", Pkd = "#d85a7a";
    P.ell(14, 21.5, 12, 2.8, Pad);                                               // liść
    P.pts([[5, 21], [6, 20], [7, 20]], PadL, 1);
    P.ell(5.5, 16, 3.4, 3, G); P.ell(22.5, 16, 3.4, 3, G);                       // przednie łapki na boki
    P.ell(14, 17, 6.6, 4.6, G);                                                  // tułów
    P.ell(8.5, 20, 3, 1.6, G); P.ell(19.5, 20, 3, 1.6, G);                       // tylne łapki
    P.ell(14, 9.5, 8.2, 4.6, G);                                                 // szeroka główka
    P.ell(10.5, 6, 3, 2.8, G); P.ell(17.5, 6, 3, 2.8, G);                       // wypukłości oczu
    // wewnętrzne kontury jak na wzorze: łapki od tułowia
    [[8, 15], [8, 16], [8, 17], [9, 18], [20, 15], [20, 16], [20, 17], [19, 18], [11, 19], [11, 20], [17, 19], [17, 20], [14, 20], [14, 19]].forEach(([x, y]) => P.set(x, y, Gd, 1));
    PW.eye(P, 9, 5); PW.eye(P, 16, 5);
    for (let x = 10; x <= 18; x++) P.set(x, 11 + (x > 10 && x < 18 ? 1 : 0), Gd, 1);   // uśmiech
    P.rect(13, 12, 3, 3, Pk); P.set(14, 13, Pkd, 1).set(14, 14, Pkd, 1);          // języczek z kreską
    PW.blush(P, 7, 10, "#ff9fb8"); PW.blush(P, 20, 10);
    return PX.finish(P, { shine: [[8, 5], [7, 7]] });
} });
RYS.push({ id: "zabka", n: "Żabka na liściu (wzór Arka, łapki skośnie)", v: 31, draw() {
    const P = PX.canvas(29), G = "#8fd46a", Gd = "#4e9a3a", Pad = "#3fae78", PadL = "#6fd09a", Pk = "#ff8fa8", Pkd = "#d85a7a";
    P.ell(14, 22, 12, 2.8, Pad);
    P.pts([[5, 21], [6, 21], [7, 20]], PadL, 1);
    PW.poly(P, [[9, 12], [3.5, 15], [3, 18.5], [6, 19], [9.5, 16.5]], G); PW.poly(P, [[19, 12], [24.5, 15], [25, 18.5], [22, 19], [18.5, 16.5]], G);   // łapki skośnie w dół
    P.ell(14, 17, 6, 4.6, G);
    P.ell(8.6, 20.2, 2.8, 1.4, G); P.ell(19.4, 20.2, 2.8, 1.4, G);
    P.ell(14, 10, 8.6, 4.8, G);
    P.ell(10, 6.2, 3.4, 3.2, G); P.ell(18, 6.2, 3.4, 3.2, G);
    [[9, 16], [9, 17], [9, 18], [19, 16], [19, 17], [19, 18], [12, 19], [12, 20], [16, 19], [16, 20], [14, 20]].forEach(([x, y]) => P.set(x, y, Gd, 1));
    PW.eye(P, 9, 5); PW.eye(P, 17, 5);
    for (let x = 10; x <= 18; x++) P.set(x, 11 + (x > 10 && x < 18 ? 1 : 0), Gd, 1);
    P.rect(13, 12, 3, 3, Pk); P.set(14, 13, Pkd, 1).set(14, 14, Pkd, 1);
    PW.blush(P, 7, 10); PW.blush(P, 20, 10);
    return PX.finish(P, { shine: [[8, 4], [7, 7]] });
} });
RYS.push({ id: "kaczka", n: "Kaczuszka wg wzoru Arka", v: 30, draw() {
    const P = PX.canvas(29), Y = "#ffd23f", Yl = "#ffe680", O = "#ffa52a", B = "#ff8f2a", Bd = "#d96a10";
    PW.poly(P, [[3, 13], [8, 15], [14, 15], [19, 12], [24, 15], [25, 21], [21, 25], [10, 25.5], [4, 23], [2, 18]], Y);   // tułów z ogonkiem w lewo-górę
    P.ell(16.5, 8.5, 6.4, 6.2, Y);                                               // główka
    P.rect(13, 12, 7, 4, Y);                                                     // szyja
    PW.poly(P, [[22, 7], [26.5, 4.5], [27, 7.5], [25.5, 8.5], [27, 10], [23, 11]], B);   // dziób otwarty w górę
    P.pts([[24, 8], [25, 8]], Bd, 1);
    PW.poly(P, [[6, 19], [12, 16.5], [18, 16], [21, 19], [19, 23], [12, 23.5], [6, 22]], O);   // skrzydło-plama
    P.pts([[9, 18], [10, 17], [14, 16]], "#ffc85a", 1);
    PW.eye(P, 18, 6);
    PW.blush(P, 19, 11);
    return PX.finish(P, { shine: [[13, 4], [12, 5], [4, 16]] });
} });
RYS.push({ id: "bobr", n: "Bóbr wg wzoru Arka", v: 30, draw() {
    const P = PX.canvas(29), Hd = "#d9a07a", Bd = "#c47a45", Bdd = "#a86434", Cr = "#fbe8cc", Y = "#f2cf6a", Tl = "#8796ab";
    P.ell(22, 21.5, 3.2, 4.6, Tl);                                               // ogon szaro-niebieski
    P.ell(13.5, 18.5, 7.6, 7.2, Bd);                                             // tułów
    P.ell(13.5, 19, 4, 5.2, Cr);                                                 // brzuszek
    P.ell(9.5, 25.2, 2.6, 1.6, Y); P.ell(17.5, 25.2, 2.6, 1.6, Y);               // stópki
    P.ell(7.5, 3.5, 2.2, 2, Cr); P.ell(19.5, 3.5, 2.2, 2, Cr);                   // uszka
    PW.poly(P, [[6, 6], [3.5, 11.5], [5.5, 12], [7, 10]], Bd); PW.poly(P, [[21, 6], [23.5, 11.5], [21.5, 12], [20, 10]], Bd);   // puszyste policzki
    P.ell(13.5, 8, 7.4, 6.2, Hd);                                                // główka
    P.ell(10, 8, 1, 1, Hd);
    P.ell(13.5, 10.8, 3.8, 1.9, Y);                                              // pyszczek
    P.pts([[12, 9], [13, 9], [14, 9], [15, 9], [13, 10], [14, 10]], "#3e4652", 1);   // nosek
    P.rect(12, 12, 4, 2, "#ffffff"); P.set(13, 12, "#e2e2e2", 1).set(14, 12, "#e2e2e2", 1).set(13, 13, "#cfcfcf", 1).set(14, 13, "#cfcfcf", 1);   // ząbki
    P.ell(11.2, 17.5, 1.3, 1.6, Y); P.ell(15.8, 17.5, 1.3, 1.6, Y);             // łapki przy brzuszku
    PW.eye(P, 8, 5); PW.eye(P, 17, 5);
    PW.blush(P, 7, 10); PW.blush(P, 19, 10);
    P.pts([[6, 16], [6, 17], [21, 16], [21, 17]], Bdd, 1);
    return PX.finish(P, { shine: [[10, 3], [9, 4]] });
} });

// ── Wzory Arka, partia 2: łabędź, piłka, gwizdek, pachołki, hulajnoga ──
RYS.push({ id: "labedz", n: "Łabędź wg wzoru Arka (skrzydło z piórami)", v: 30, draw() {
    const P = PX.canvas(29), W = "#ffffff", Wg = "#e8eef5", Gr = "#a9b6c6", O = "#ff9f2a";
    // tułów: łódeczka
    for (let x = 2; x <= 23; x++) { const t = (x - 2) / 21, top = 17 - Math.round(Math.sin(t * Math.PI) * 2), bot = 22 + Math.round(Math.sin(t * Math.PI) * 4); for (let y = top; y <= bot; y++) P.set(x, y, W); }
    // skrzydło: pióra-wachlarz w lewo-górę
    [[[16, 17], [3, 8], [1.5, 10], [12, 18.5]], [[16, 18], [2, 12], [1.5, 14.5], [12, 20]], [[16, 19.5], [2.5, 16.5], [3, 18.5], [13, 21.5]]].forEach((pts, i) => PW.poly(P, pts, i === 0 ? Wg : W));
    PW.poly(P, [[16, 16.5], [5, 6.5], [3, 8], [14, 17.5]], Gr);                  // szary brzeg górnego pióra
    [[[5, 11], [12, 17]], [[5, 15], [12, 19]], [[6, 18], [13, 20]]].forEach(([[a, b], [c, d]]) => P.line(a, b, c, d, "#c9d4e1", 1));
    // szyja S i główka
    for (let y = 4; y <= 18; y++) { const x = 19 + 2.4 * Math.sin((y - 3) / 3.6 + 0.2); P.rect(Math.round(x) - 1, y, 3, 1, W); }
    P.ell(19.5, 4, 2.8, 2.4, W);
    PW.poly(P, [[21.5, 3.5], [25, 7], [23.5, 7.5], [21, 5.5]], O); P.pts([[21, 3], [21, 4]], C.K, 1);
    P.set(19, 3, C.K, 1).set(19, 4, C.K, 1);
    P.set(20, 6, "#ff9fb8", 1);
    return PX.finish(P, { shine: [[18, 2]] });
} });
RYS.push({ id: "pilkan", n: "Piłka nożna wg wzoru Arka", v: 30, draw() {
    const P = PX.canvas(29), W = "#ffffff", K = "#262626", L = "#4a4a4a", cx = 14, cy = 14, R = 11.2;
    P.ell(cx, cy, R, R, W);
    const pent = (x, y, r, rot) => PW.poly(P, [0, 1, 2, 3, 4].map((i) => [x + Math.sin((i * 2 * Math.PI) / 5 + rot) * r, y - Math.cos((i * 2 * Math.PI) / 5 + rot) * r]), K);
    const C0 = [15, 15];
    pent(C0[0], C0[1], 3.2, 0.3);
    const outer = [];
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5 + 0.3 + Math.PI / 5; const p = [C0[0] + Math.sin(a) * 9.4, C0[1] - Math.cos(a) * 9.4]; outer.push(p); pent(p[0], p[1], 3.1, 0.3 + Math.PI / 5); }
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5 + 0.3; P.line(Math.round(C0[0] + Math.sin(a) * 3), Math.round(C0[1] - Math.cos(a) * 3), Math.round(C0[0] + Math.sin(a) * 7.2), Math.round(C0[1] - Math.cos(a) * 7.2), L, 1); }
    for (let i = 0; i < 5; i++) { const [x, y] = outer[i], a = Math.atan2(x - C0[0], -(y - C0[1])); P.line(Math.round(C0[0] + Math.sin(a - 0.6) * 7.2), Math.round(C0[1] - Math.cos(a - 0.6) * 7.2), Math.round(x - Math.sin(a) * 2.6), Math.round(y + Math.cos(a) * 2.6), L, 1); P.line(Math.round(C0[0] + Math.sin(a + 0.6) * 7.2), Math.round(C0[1] - Math.cos(a + 0.6) * 7.2), Math.round(x - Math.sin(a) * 2.6), Math.round(y + Math.cos(a) * 2.6), L, 1); }
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) if (P.g[y][x] && Math.hypot(x - cx, y - cy) > R) P.clear(x, y);
    return PX.finish(P, { shine: [[8, 6], [7, 7]] });
} });
RYS.push({ id: "gwizdek", n: "Gwizdek wg wzoru Arka", v: 30, draw() {
    const P = PX.canvas(29), Y = "#f6df98", Yd = "#e5c46a", T = "#3fa7a0", B = "#68b6ef", R = "#ff6b6b";
    P.ell(14.5, 17, 7.6, 7, Y);                                                  // okrągła komora
    PW.poly(P, [[12, 10], [25, 10], [27, 13], [27, 17], [21, 17], [14, 13]], Y); // ustnik
    P.rect(13, 10, 12, 2, T);                                                    // turkusowy pasek
    P.rect(25, 12, 2, 5, B);                                                     // niebieski koniec
    P.ell(14.5, 17.5, 3.2, 3.2, R); P.set(13, 16, "#ff9f9f", 1);                // czerwone kółko
    P.ell(14.5, 21.5, 5, 1.6, Yd, (x, y) => y >= 22);
    P.rect(5, 11, 2, 15, "#ffffff"); P.rect(4, 11, 4, 3, "#8d9bb0");             // smycz i klamerka
    P.pts([[13, 6], [13, 7], [17, 4], [17, 5], [21, 6], [21, 7]], "#4a4a4a", 1); // „fiu!”
    return PX.finish(P, { shine: [[9, 14], [10, 13]] });
} });
RYS.push({ id: "pacholki", n: "Pachołki wg wzoru Arka", v: 30, draw() {
    const P = PX.canvas(29), O = "#ff8a26", R = "#e8483e", S = "#e6f4ff";
    const cone = (cx, top, h, w, c) => {
        PW.poly(P, [[cx - 1.2, top], [cx + 1.2, top], [cx + w, top + h], [cx - w, top + h]], c);
        [0.3, 0.62].forEach((t) => { const yb = top + Math.round(h * t); for (let x = 0; x < 29; x++) for (const y of [yb, yb + 1]) if (P.g[y][x] === c) P.set(x, y, S); });
        P.rect(Math.round(cx - w - 1.5), top + h, Math.round(2 * w + 3), 2, c);
    };
    cone(18, 3, 19, 6, R);                                                       // tylny, czerwony
    cone(10, 6, 17, 6, O);                                                       // przedni, pomarańczowy
    return PX.finish(P, { shine: [[9, 8], [17, 5]] });
} });
RYS.push({ id: "hulajnoga", n: "Hulajnoga wg wzoru Arka (żółta)", v: 30, draw() {
    const P = PX.canvas(29), Y = "#ffd23f", Yd = "#e0a800", O = "#ff9f2a", G = "#3a3a3a", Gl = "#9aa7b4";
    P.rect(9, 3, 3, 21, Y); P.rect(11, 3, 1, 21, Yd);                            // drążek pionowy
    P.rect(8, 9, 1, 12, O);
    P.rect(5, 1, 11, 2, Y); P.ell(4.5, 2, 1.5, 1.5, Y); P.ell(16, 2, 1.5, 1.5, Y);   // kierownica
    P.rect(10, 22, 13, 2, Y); P.rect(10, 22, 13, 1, "#ffe680");                 // deska
    P.line(22, 22, 25, 19, Y).line(23, 22, 26, 19, Y);                           // tylny błotnik
    P.ell(10, 24.5, 2.8, 2.8, G); P.ell(10, 24.5, 1.2, 1.2, Gl);                 // kółka
    P.ell(24, 24.5, 2.8, 2.8, G); P.ell(24, 24.5, 1.2, 1.2, Gl);
    return PX.finish(P, { shine: [[9, 5]] });
} });
RYS.push({ id: "zabka", n: "Żabka wg wzoru Arka v2 (uda po bokach, łapki w środku)", v: 32, draw() {
    const P = PX.canvas(29), G = "#8fd46a", Gd = "#4e9a3a", Pad = "#3fae78", PadL = "#6fd09a", Pk = "#ff8fa8", Pkd = "#d85a7a";
    P.ell(14, 22.5, 12.5, 2.8, Pad); P.pts([[5, 22], [6, 21], [7, 21]], PadL, 1);
    P.ell(5.5, 17.5, 3.6, 3.2, G); P.ell(22.5, 17.5, 3.6, 3.2, G);             // uda po bokach
    P.ell(5, 20.6, 2.6, 1.2, G); P.ell(23, 20.6, 2.6, 1.2, G);                  // stopy
    P.ell(14, 17, 6.8, 4.6, G);                                                  // tułów
    P.ell(14, 9.5, 8.6, 5.4, G);                                                 // główka
    P.ell(9.5, 5.2, 3.2, 3, G); P.ell(18.5, 5.2, 3.2, 3, G);                    // wypukłości oczu
    [[8, 16], [8, 17], [8, 18], [9, 19], [20, 16], [20, 17], [20, 18], [19, 19]].forEach(([x, y]) => P.set(x, y, Gd, 1));   // linie ud
    [[11, 15], [11, 16], [11, 17], [11, 18], [11, 19], [17, 15], [17, 16], [17, 17], [17, 18], [17, 19], [12, 20], [10, 20], [16, 20], [18, 20], [14, 18], [14, 19], [14, 20]].forEach(([x, y]) => P.set(x, y, Gd, 1));   // przednie łapki
    PW.eye(P, 8, 4); PW.eye(P, 17, 4);
    for (let x = 9; x <= 19; x++) P.set(x, 10 + Math.round(Math.sin(((x - 9) / 10) * Math.PI) * 1.5), Gd, 1);   // szeroki uśmiech
    P.rect(13, 12, 3, 3, Pk); P.set(14, 13, Pkd, 1).set(14, 14, Pkd, 1); P.pts([[13, 15], [14, 15], [15, 15]], Pk, 1);
    PW.blush(P, 6, 9); PW.blush(P, 21, 9);
    return PX.finish(P, { shine: [[7, 3], [6, 7]] });
} });
RYS.push({ id: "bobr", n: "Bóbr wg wzoru Arka v2 (policzki-kępki, owalny pyszczek)", v: 31, draw() {
    const P = PX.canvas(29), Hl = "#ddae88", Hd = "#c99368", Bd = "#c47a45", Cr = "#fbe8cc", Y = "#f2cf6a", Tl = "#8796ab", N = "#3e4652";
    P.ell(22.5, 22, 3.4, 4.6, Tl);                                               // ogon
    P.ell(13.5, 19.5, 7.4, 6.6, Bd);                                             // tułów
    P.ell(13.5, 20.5, 4.2, 5, Cr);                                               // brzuszek
    P.ell(9.5, 25.6, 2.8, 1.5, Y); P.ell(17.5, 25.6, 2.8, 1.5, Y);
    P.ell(6.5, 3.2, 2.4, 2.2, Cr); P.ell(20.5, 3.2, 2.4, 2.2, Cr);              // uszka
    PW.poly(P, [[7, 7], [4, 12], [6.5, 11.5], [7, 13.5], [9, 11]], Hd); PW.poly(P, [[20, 7], [23, 12], [20.5, 11.5], [20, 13.5], [18, 11]], Hd);   // kępki policzków
    P.ell(13.5, 8.5, 7.6, 6.4, Hl);                                              // główka
    for (let y = 2; y <= 15; y++) for (let x = 6; x <= 10; x++) if (P.g[y][x] === Hl && x < 13.5 - Math.sqrt(Math.max(0, 1 - ((y - 8.5) / 6.4) ** 2)) * 7.6 + 2.2) P.set(x, y, Hd);   // cień lewej strony
    P.ell(13.5, 11.2, 4.2, 2.2, Y);                                              // owalny pyszczek
    P.ell(13.5, 9.3, 1.6, 1.2, N);                                               // duży nosek
    P.rect(12, 13, 4, 2, "#ffffff"); P.rect(13, 13, 2, 2, "#ffffff"); P.set(13, 13, "#d9d9d9", 1).set(13, 14, "#d9d9d9", 1);   // dwa ząbki
    P.ell(11, 18.5, 1.4, 1.7, Y); P.ell(16, 18.5, 1.4, 1.7, Y);                 // łapki
    PW.eye(P, 8, 5); PW.eye(P, 17, 5);
    PW.blush(P, 8, 10, "#ff9fb8"); PW.blush(P, 18, 10);
    return PX.finish(P, { shine: [[15, 3], [16, 3]] });
} });
RYS.push({ id: "pilkan", n: "Piłka nożna wg wzoru v2 (mniejsza, spokojniejsze szwy)", v: 31, draw() {
    const P = PX.canvas(29), W = "#ffffff", K = "#262626", L = "#6a6a6a", cx = 14, cy = 14, R = 10.4;
    P.ell(cx, cy, R, R, W);
    const pent = (x, y, r, rot) => PW.poly(P, [0, 1, 2, 3, 4].map((i) => [x + Math.sin((i * 2 * Math.PI) / 5 + rot) * r, y - Math.cos((i * 2 * Math.PI) / 5 + rot) * r]), K);
    pent(15, 15, 3, 0.3);
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5 + 0.3 + Math.PI / 5; pent(15 + Math.sin(a) * 9, 15 - Math.cos(a) * 9, 3.2, 0.3 + Math.PI / 5); }
    for (let i = 0; i < 5; i++) { const a = (i * 2 * Math.PI) / 5 + 0.3; P.line(Math.round(15 + Math.sin(a) * 3), Math.round(15 - Math.cos(a) * 3), Math.round(15 + Math.sin(a) * 6.2), Math.round(15 - Math.cos(a) * 6.2), L, 1); }
    for (let y = 0; y < 29; y++) for (let x = 0; x < 29; x++) if (P.g[y][x] && Math.hypot(x - cx, y - cy) > R) P.clear(x, y);
    return PX.finish(P, { shine: [[9, 7], [8, 8]] });
} });
RYS.push({ id: "hulajnoga", n: "Hulajnoga wg wzoru v2 (mniejsza)", v: 31, draw() {
    const P = PX.canvas(29), Y = "#ffd23f", Yd = "#e0a800", O = "#ff9f2a", G = "#3a3a3a", Gl = "#9aa7b4";
    P.rect(9, 5, 2, 18, Y); P.rect(10, 5, 1, 18, Yd); P.rect(8, 10, 1, 10, O);
    P.rect(6, 3, 8, 2, Y); P.ell(5.5, 4, 1.2, 1.2, G); P.ell(14.5, 4, 1.2, 1.2, G);   // kierownica z gripami
    P.rect(9, 21, 12, 2, Y); P.rect(9, 21, 12, 1, "#ffe680");
    P.line(20, 21, 23, 18, Y).line(21, 21, 23, 19, Y);
    P.ell(10, 23.8, 2.4, 2.4, G); P.ell(10, 23.8, 1, 1, Gl);
    P.ell(21.5, 23.8, 2.4, 2.4, G); P.ell(21.5, 23.8, 1, 1, Gl);
    return PX.finish(P, { shine: [[9, 6]] });
} });
