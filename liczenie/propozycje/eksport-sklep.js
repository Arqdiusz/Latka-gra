// Eksport pixel artu sklepu do arkusza PNG dla gry: node liczenie/propozycje/eksport-sklep.js
// Komórka 64×64 (piksel rysunku = 3 px, siatka 21 → 63 px), przedmioty w kolejności z SKLEP (liczenie.js).
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib");
const dir = __dirname;
eval(fs.readFileSync(path.join(dir, "pixel.js"), "utf8") + fs.readFileSync(path.join(dir, "pixel-rys.js"), "utf8") + ";global.RYS=RYS;global.PX=PX;");
const SHEETS = {
    podwoda: ["rybka4", "rozgwiazda8", "muszelka6", "krab18", "konik10", "zolw10", "osmiornica3", "delfin10"],
    las: ["jagody2", "grzyb2", "szyszka4", "jez3", "wiewiorka6", "sowa3", "lis5", "sarna4"],
    plaza: ["pilka5", "lopatka8", "wiaderko2", "lody2", "parasol1", "zamek2", "kolo1", "skrzynia1"],
    nawodzie: ["lilia2", "kaczka1", "zabka1", "wazka2", "zaglowka1", "bobr2", "labedz1", "statek1"],
    powietrze: ["chmurka1", "biedronka1", "motylek1", "ptaszek1", "balon1", "latawiec1", "samolot2", "tecza1"],
    zima: ["platek4", "rekawiczka1", "kakao1", "balwanek3", "sanki3", "pingwin1", "foka3", "mis6"],
    wies: ["jajko2", "marchewka1", "kurczak1", "kura1", "swinka3", "owca5", "krowa3", "traktor1"],
    boisko: ["pilkan2", "gwizdek1", "skakanka3", "kosz1", "hulajnoga2", "rower1", "medal2", "puchar1"],
};
function png(w, h, rgba) {
    const crcT = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
    const crc = (b) => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
    const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
    const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
    const raw = Buffer.alloc((w * 4 + 1) * h);
    for (let y = 0; y < h; y++) rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]);
}
for (const [name, ids] of Object.entries(SHEETS)) {
    const W = ids.length * 64, H = 64, buf = Buffer.alloc(W * H * 4);
    ids.forEach((key, i) => {
        const [, id, v] = key.match(/^(\D+)(\d+)$/);
        const r = RYS.find((q) => q.id === id && q.v === +v);
        if (!r) throw new Error("brak rysunku " + key);
        const grid = r.draw(), S = grid.length > 21 ? Math.floor(64 / grid.length) : 3, O = grid.length > 21 ? Math.floor((64 - S * grid.length) / 2) : 0;
        grid.forEach((row, y) => row.forEach((c, x) => {
            if (!c) return;
            const [R, G, B] = [1, 3, 5].map((k) => parseInt(c.slice(k, k + 2), 16));
            for (let yy = 0; yy < S; yy++) for (let xx = 0; xx < S; xx++) {
                const p = ((O + y * S + yy) * W + i * 64 + O + x * S + xx) * 4;
                buf[p] = R; buf[p + 1] = G; buf[p + 2] = B; buf[p + 3] = 255;
            }
        }));
    });
    const out = path.join(dir, "..", "assets", "sklep", name + ".png");
    fs.writeFileSync(out, png(W, H, buf));
    console.log(out, W + "×" + H);
}
