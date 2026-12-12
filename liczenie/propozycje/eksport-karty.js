// Eksport tła kart biomów do assets/karty/<biom><n>.png (96×192, w grze skalowane `pixelated`).
// Wymaga serwera: python3 -m http.server 8793 (w katalogu repo), potem: node liczenie/propozycje/eksport-karty.js
"use strict";
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
    const b = await chromium.launch(), p = await b.newPage();
    await p.goto("http://localhost:8793/liczenie/propozycje/tla.html?b=podwoda,las,plaza,nawodzie,powietrze,boisko,zima,wies,kosmos,safari,slodycze");
    await p.waitForFunction(() => window.READY);
    const out = await p.evaluate(() => window.OUT), dir = path.join(__dirname, "..", "assets", "karty");
    fs.mkdirSync(dir, { recursive: true });
    for (const [k, v] of Object.entries(out)) fs.writeFileSync(path.join(dir, k + ".png"), Buffer.from(v.split(",")[1], "base64"));
    console.log(Object.keys(out).length, "kart →", dir);
    await b.close();
})();
