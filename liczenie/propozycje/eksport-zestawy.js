// Eksport nowych zestawów ikon do arkuszy PNG sklepu: node liczenie/propozycje/eksport-zestawy.js
// Komórka 64×64, siatka 29 (piksel 2 px, margines 3 px), kolejność = kolejność odkrywania/cen w grze (SKLEP.md, wersja B).
// Wypisuje też gotowy blok SETS do wklejenia w liczenie.js (nazwy i identyfikatory).
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib");
const dir = __dirname;
const load = (f) => fs.readFileSync(path.join(dir, f), "utf8");
let src = load("pixel.js") + load("pixel-rys.js");
for (const f of ["zwierzaki-rys.js", "owoce-rys.js", "kosmos-rys.js", "rybki-rys.js", "ptaki-rys.js", "zima-rys.js", "zabawki-rys.js", "slodycze-rys.js", "zimowe-skarby-rys.js", "instrumenty-rys.js", "boisko2-rys.js"]) src += "\n" + load(f);
(0, eval)(src + ";global.RYS=RYS;global.PX=PX;");
// zestawy: id, nazwa, karta tła, ikona kafelka (nr rzeczy), rzeczy [id rysunku, nazwa] — od najłatwiejszych do najrzadszych
const SETS = [
    ["domowe", "Domowe zwierzątka", "wies", [["z_kot", "Kotek"], ["z_piesA", "Piesek"], ["z_krolik", "Króliczek"], ["z_swinka", "Świnka"], ["z_mysz", "Myszka"], ["z_kura", "Kurka"], ["z_krowa", "Krówka"], ["z_owca", "Owieczka"], ["z_piesB", "Szczeniaczek"], ["z_piesC", "Piesek z kokardką"]]],
    ["rybki", "Rybki", "podwoda", [["r_rybka", "Rybka"], ["r_klaun", "Rybka klaun"], ["r_ziel", "Zielona rybka"], ["r_konik", "Konik morski"], ["r_muszla", "Przegrzebek"], ["r_krewetka", "Krewetka"], ["r_rozgwiazda", "Rozgwiazda"], ["r_orka", "Orka"]]],
    ["slodycze", "Słodycze", "slodycze", [["s_lizak", "Lizak"], ["s_ciastko", "Ciastko"], ["s_cukierek", "Cukierek"], ["s_rozek", "Lody w rożku"], ["s_patyk", "Lody na patyku"], ["s_makaronik", "Makaroniki"], ["s_galaretka", "Galaretka"], ["s_precel", "Precel"], ["s_czekolada", "Czekolada"], ["s_piernik", "Pierniczek"], ["s_arbuz", "Arbuzowy lód"], ["s_puchar", "Puchar lodów"]]],
    ["owoce", "Owoce", "wies", [["n_jablko", "Jabłko"], ["n_banany", "Banany"], ["n_pomarancza", "Pomarańcza"], ["n_gruszka", "Gruszka"], ["n_cytryna", "Cytryna"], ["n_winogrono", "Winogrono"], ["n_brzoskwinia", "Brzoskwinia"], ["n_kiwi", "Kiwi"], ["n_truskawka", "Truskawka"], ["n_wisienki", "Wiśnie"], ["n_arbuzik", "Arbuz"], ["n_ananasek", "Ananas"]]],
    ["safari", "Safari", "safari", [["z_lew", "Lew"], ["z_slon", "Słoń"], ["z_zyrafa", "Żyrafa"], ["z_zebra", "Zebra"], ["z_malpka", "Małpka"], ["z_hipcio", "Hipopotam"], ["z_tygrys", "Tygrys"], ["z_nosorozec", "Nosorożec"]]],
    ["ptaki", "Ptaki", "powietrze", [["p_kaczka", "Kaczka"], ["p_kogut", "Kogut"], ["p_sowa", "Sowa"], ["p_pingwin", "Pingwin"], ["p_labedz", "Łabędź"], ["p_tukan", "Tukan"], ["p_ara", "Papuga ara"], ["p_pelikan", "Pelikan"]]],
    ["zabawki", "Zabawki", "boisko", [["t_klocki", "Klocki"], ["t_piramidka", "Piramidka"], ["t_konik", "Konik na biegunach"], ["t_robot", "Robot"], ["t_samolot", "Samolocik"], ["t_dino", "Dinozaur"], ["t_latawiec", "Latawiec"], ["t_wiatraczek", "Wiatraczek"]]],
    // v1.68: warzywa z arkusza autora (warzywa-arkusz-pixel.py), nie generować tutaj
    // ["warzywa", "Warzywa", "wies", [["n_marchewka", "Marchewka"], ["n_pomidor", "Pomidor"], ["n_ogorek", "Ogórek"], ["n_kukurydza", "Kukurydza"], ["n_papryka", "Papryka"], ["n_brokul", "Brokuł"], ["n_cebula", "Cebula"], ["n_ziemniak", "Ziemniak"]]],
    ["kosmos", "Kosmos", "kosmos", [["k_rakieta", "Rakieta"], ["k_ksiezyc", "Księżyc"], ["k_slonce", "Słońce"], ["k_gwiazda", "Spadająca gwiazda"], ["k_saturn", "Saturn"], ["k_kosmita", "Kosmita"], ["k_ufo", "UFO"], ["k_teleskop", "Teleskop"]]],
    ["zimapupile", "Zimowe pupile", "zima", [["zm_zajac", "Zajączek"], ["zm_mis", "Miś"], ["zm_pingwin", "Pingwinek"], ["zm_jez", "Jeżyk"], ["zm_lis", "Liska"], ["zm_sowa", "Sówka"], ["zm_jelen", "Jelonek"], ["zm_los", "Łoś"]]],
    ["las", "Leśne zwierzątka", "las", [["z_jez", "Jeżyk"], ["z_mis", "Niedźwiadek"], ["z_szop", "Szop"], ["z_sowa", "Sówka"], ["z_bobr", "Bóbr"], ["z_jelen", "Jelonek"], ["z_dzik", "Dzik"], ["z_lis", "Lisek"], ["z_wiewiorka", "Wiewiórka"], ["z_borsuk", "Borsuk"], ["z_wilk", "Wilczek"], ["z_pregowiec", "Pręgowiec"]]],
    ["instrumenty", "Instrumenty", "boisko", [["i_gitara", "Gitara"], ["i_trabka", "Trąbka"], ["i_pianino", "Fortepian"], ["i_akordeon", "Akordeon"], ["i_saksofon", "Saksofon"], ["i_rog", "Róg"], ["i_harfa", "Harfa"], ["i_elektryczna", "Gitara elektryczna"]]],
    ["daleko", "Dalekie kraje", "las", [["z_panda", "Panda"], ["z_koala", "Koala"], ["z_papuga", "Papużka"], ["z_kangur", "Kangur"], ["z_tukan", "Tukan"], ["z_leniwiec", "Leniwiec"], ["z_lama", "Lama"], ["z_krokodyl", "Krokodylek"]]],
    ["woda", "Woda i lód", "nawodzie", [["z_pingwin", "Pingwinek"], ["z_foka", "Foczka"], ["z_kaczka", "Kaczuszka"], ["z_zabka", "Żabka"], ["z_wydra", "Wydra"], ["z_mors", "Mors"], ["z_meduza", "Meduza"], ["z_wieloryb", "Wieloryb"]]],
    ["stworki", "Małe stworki", "las", [["z_biedronka", "Biedronka"], ["z_motylek", "Motylek"], ["z_pszczola", "Pszczółka"], ["z_slimak", "Ślimaczek"], ["z_zuczek", "Żuczek"], ["z_wazka", "Ważka"], ["z_gasienica", "Gąsieniczka"], ["z_nietoperz", "Nietoperek"], ["z_konik", "Konik polny"], ["z_pajak", "Pająk"], ["z_swietlik", "Świetlik"], ["z_mrowka", "Mrówka"]]],
    ["skarby", "Zimowe skarby", "zima", [["z_choinka", "Choinka"], ["z_bombka", "Bombka"], ["z_prezent", "Prezent"], ["z_balwan", "Bałwanek"], ["z_laska", "Cukrowa laska"], ["z_skarpety", "Skarpety"], ["z_dzwonki", "Dzwonki"], ["z_lampki", "Lampki"], ["z_sniezynka", "Śnieżynka"], ["z_sweter", "Sweter"], ["z_ostrokrzew", "Ostrokrzew"], ["z_wieniec", "Wieniec"]]],
    ["ogrod", "Z ogrodu", "wies", [["n_truskawki", "Truskawka"], ["n_arbuz", "Arbuz"], ["n_wisnie", "Wiśnie"], ["n_borowki", "Borówki"], ["n_ananas", "Ananas"], ["n_dynia", "Dynia"], ["n_grzyby", "Grzyb"], ["n_burak", "Burak"]]],
    // Boisko nie jest tu generowane: arkusz z_boisko.png robi narzedzia/boisko-arkusz-gladki.py z gładkich ikon autora.
];
function png(w, h, rgba) {
    const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
    const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
    const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
    const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
    const raw = Buffer.alloc((w * 4 + 1) * h);
    for (let y = 0; y < h; y++) rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}
const seen = new Set(), snippet = [];
for (const [sid, name, card, items] of SETS) {
    const W = items.length * 64, H = 64, buf = Buffer.alloc(W * H * 4);
    items.forEach(([id], i) => {
        if (seen.has(id)) throw new Error("powtórzony " + id);
        seen.add(id);
        const rs = RYS.filter((q) => q.id === id);
        if (!rs.length) throw new Error("brak rysunku " + id);
        const r = rs.reduce((a, b) => (b.v > a.v ? b : a));
        const grid = r.draw(), S = Math.floor(64 / grid.length), O = Math.floor((64 - S * grid.length) / 2);
        grid.forEach((row, y) => row.forEach((c, x) => {
            if (!c) return;
            const [R, G, B] = [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16));
            for (let yy = 0; yy < S; yy++) for (let xx = 0; xx < S; xx++) {
                const p = ((O + y * S + yy) * W + i * 64 + O + x * S + xx) * 4;
                buf[p] = R; buf[p + 1] = G; buf[p + 2] = B; buf[p + 3] = 255;
            }
        }));
    });
    fs.writeFileSync(path.join(dir, "..", "assets", "sklep", "z_" + sid + ".png"), png(W, H, buf));
    snippet.push(`        ["${sid}", "${name}", "${card}", ${JSON.stringify(items.map(([id, n]) => [id, n]))}],`);
}
fs.writeFileSync("/tmp/sets-snippet.js", snippet.join("\n") + "\n");
console.log(SETS.length, "zestawów,", seen.size, "ikon");
