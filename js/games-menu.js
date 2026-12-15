"use strict";
// ═══════════════════════════════════════════════════════════════
// EKRAN "GRY" — wybór mini-gry z menu kołowego (pozycja "Gry" z pucharem).
// Duże kafelki: Kretowisko i Jeżyk i owoce. Kafelek otwiera ten sam tutorial
// co wejście z Łąki (moleTryStart / hedgePeekTap). Nowa gra = nowy wpis w
// GAMES_LIST. Wczytywany na końcu (po wszystkich mini-grach).
// ═══════════════════════════════════════════════════════════════

const GAMES_LIST = [
    {
        id: "mole",
        name: "Kretowisko",
        // kret wychylony z kopca (ostatnia klatka wychodzenia)
        draw: (c, s) => {
            const f = numbers(CFG.kret.presets[1].seq),
                cell = cells.kret[f[f.length - 1] - 1];
            if (cell) c.drawImage(cell, 0, 0, s, s);
        },
        start: () => moleTryStart(),
    },
    {
        id: "mole2",
        name: "Krety na łące",
        // kret na kawałku trawy
        draw: (c, s) => {
            c.fillStyle = "#9fd672";
            c.beginPath();
            c.ellipse(s / 2, s * 0.8, s * 0.46, s * 0.17, 0, 0, Math.PI * 2);
            c.fill();
            const f = numbers(CFG.kret.presets[2].seq),
                cell = cells.kret[f[2] - 1];
            if (cell) c.drawImage(cell, s * 0.06, s * 0.02, s * 0.88, s * 0.88);
        },
        start: () => mole2TryStart(),
    },
    {
        id: "hedge",
        name: "Jeżyk i owoce",
        draw: (c, s) => {
            const cell = cells.hedgehog[0],
                fruit = cells.hedgehogGame[5];
            if (cell) c.drawImage(cell, s * 0.08, s * 0.16, s * 0.84, s * 0.84);
            if (fruit) c.drawImage(fruit, s * 0.32, s * 0.02, s * 0.38, s * 0.38);
        },
        start: () => hedgePeekTap(),
    },
    {
        id: "memo",
        name: "Pamięć motylków",
        draw: (c, s) => {
            [0, 3, 4].forEach((col, i) => {
                const cell = memoCell(col, 0);
                if (cell) c.drawImage(cell, s * (0.02 + i * 0.32), s * (0.3 + (i === 1 ? -0.1 : 0.08)), s * 0.4, s * 0.4);
            });
        },
        start: () => memoTryStart(),
    },
    {
        id: "pairs",
        name: "Znajdź pary",
        // dwie odkryte karty z jabłkiem i jedna zakryta
        draw: (c, s) => {
            const card = (x, y, rot, face) => {
                c.save();
                c.translate(x, y);
                c.rotate(rot);
                c.fillStyle = face ? "#fffdf3" : "#f3a64a";
                c.strokeStyle = face ? "#e2d6bb" : "#fff";
                c.lineWidth = 4;
                c.beginPath();
                c.roundRect(-s * 0.2, -s * 0.25, s * 0.4, s * 0.5, 10);
                c.fill();
                c.stroke();
                const im = face ? cells.hedgehogGame[5] : cells.ui[UI.map.paw - 1];
                if (im) c.drawImage(im, -s * 0.15, -s * 0.15, s * 0.3, s * 0.3);
                c.restore();
            };
            card(s * 0.27, s * 0.52, -0.18, true);
            card(s * 0.73, s * 0.52, 0.18, true);
            card(s * 0.5, s * 0.46, 0, false);
        },
        start: () => pairsTryStart(),
    },
    {
        id: "puzzle",
        name: "Puzzle",
        // 3×3 płytki z obrazka z data/puzzle.json, jedna dziurka (js/minigame-puzzle.js)
        draw: (c, s) => puzzleMenuIcon(c, s),
        start: () => puzzleTryStart(),
    },
    {
        id: "bones",
        name: "Liczymy kostki",
        // piesek z kostką w pysku (arkusz a03)
        draw: (c, s) => {
            const dog = cells.a03[11];
            if (dog) c.drawImage(dog, 0, s * 0.02, s, s);
        },
        start: () => bonesTryStart(),
    },
    {
        id: "liczenie",
        name: "Wesołe liczenie",
        // jabłko + lizak i niebieski znak „+” (osobna gra z liczenie/)
        draw: (c, s) => {
            const apple = cells.hedgehogGame[5],
                lolly = cells.hedgehogGame[0];
            if (apple) c.drawImage(apple, s * 0.02, s * 0.4, s * 0.46, s * 0.46);
            if (lolly) c.drawImage(lolly, s * 0.52, s * 0.4, s * 0.46, s * 0.46);
            c.fillStyle = "#2f8fe0";
            c.strokeStyle = "#fff";
            c.lineWidth = 6;
            c.beginPath();
            c.arc(s / 2, s * 0.26, s * 0.17, 0, Math.PI * 2);
            c.fill();
            c.stroke();
            c.fillStyle = "#fff";
            c.fillRect(s * 0.5 - s * 0.1, s * 0.26 - s * 0.03, s * 0.2, s * 0.06);
            c.fillRect(s * 0.5 - s * 0.03, s * 0.26 - s * 0.1, s * 0.06, s * 0.2);
        },
        start: () => wlTryStart(),
    },
];

// ── Wesołe liczenie: osobna gra (liczenie/index.html) w nakładce z ramką ──
// ✕ na ekranie startowym gry wysyła „wl-close”, puchar po rundzie „wl-win”
// (nagroda jak w Liczymy kostki). Ramka powstaje przy wejściu i znika przy wyjściu.
function wlTryStart() {
    if (sadBlocks("games")) return sadRefuse(); // smutny piesek nie chce się bawić
    if (!gameEntryOk()) return;
    // gra liczenia startuje w pełnym ekranie (wywołanie prosto ze stuknięcia kafelka)
    const d = document,
        el = d.documentElement;
    if (!(d.fullscreenElement || d.webkitFullscreenElement)) {
        try {
            const p = el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen ? el.webkitRequestFullscreen() : null;
            if (p && p.catch) p.catch(() => {});
        } catch (e) {}
    }
    const box = $(".wlFull");
    box.innerHTML = '<iframe src="liczenie/?embed=1&v=106" title="Wesołe liczenie"></iframe>';
    box.hidden = false;
    startQueue([
        {
            sheet: "a01",
            anim: 16,
            time: 1800000,
            onStart: () => {
                phase = "wl-game";
                stage = "wl-game";
                locks();
            },
        },
    ]);
}
function wlClose() {
    const box = $(".wlFull");
    if (box.hidden) return;
    box.hidden = true;
    box.innerHTML = "";
    idle(16);
}
addEventListener("message", (e) => {
    const fr = $(".wlFull iframe");
    if (!fr || e.source !== fr.contentWindow) return;
    if (e.data === "wl-close") wlClose();
    else if (e.data === "wl-win") {
        changeNeeds(ACTION_EFFECTS.bones);
        save();
    }
});

function gamesBuild() {
    const box = $(".gamesGrid");
    if (box.childElementCount) return;
    box.style.setProperty("--gamesRows", Math.ceil(GAMES_LIST.length / 2));
    for (const g of GAMES_LIST) {
        const b = document.createElement("button");
        b.className = "gamesTile";
        b.innerHTML = '<canvas width="160" height="160"></canvas><span></span>';
        b.querySelector("span").textContent = g.name;
        b.onclick = () => {
            // Dotyk, który otworzył ekran (puchar w menu kołowym leży dokładnie pod
            // kafelkiem na dole), kończy się "kliknięciem" już na kafelku — ignorujemy.
            if (Date.now() - gamesShownAt < 600) return;
            $(".gamesFull").hidden = true;
            idle(16);
            g.start();
        };
        box.appendChild(b);
    }
}

let gamesShownAt = 0;
// Rysuje miniatury wszystkich kafelków (też ponownie, gdy obrazek puzzli dopiero się wczytał)
function gamesDrawAll() {
    $$games(".gamesTile canvas").forEach((cv, i) => {
        const c = cv.getContext("2d");
        c.clearRect(0, 0, 160, 160);
        c.imageSmoothingEnabled = false;
        GAMES_LIST[i].draw(c, 160);
    });
}
function gamesShow() {
    gamesShownAt = Date.now();
    gamesBuild();
    gamesDrawAll();
    $(".gamesFull").hidden = false;
    startQueue([
        {
            sheet: "a01",
            anim: 16,
            time: 1800000,
            onStart: () => {
                phase = "games-menu";
                stage = "games-menu";
                locks();
            },
            onEnd: () => gamesClose(),
        },
    ]);
}

function gamesClose() {
    $(".gamesFull").hidden = true;
    if (phase === "games-menu") idle(16);
}
$(".gamesClose").onclick = gamesClose;

function $$games(sel) {
    return Array.from(document.querySelectorAll(sel));
}
