"use strict";
// ═══════════════════════════════════════════════════════════════
// NAPRAWA NACZYNIA — puzzle przesuwane 3×3: osiem pomieszanych płytek i jedna
// dziurka; dotknięcie płytki obok dziurki przesuwa ją (płytki w jednej linii
// z dziurką przesuwają się razem — to też jeden ruch). Ułożone płytki dają
// obrazek naczynia, które piesek stłukł w aporcie (js/minigame-fetch.js).
// Czas liczy się od pierwszego ruchu do ułożenia ostatniej płytki, a ruchy —
// każde dotknięcie, które coś przesunęło. Rekordy (osobno dla każdego obrazka)
// zapisują się w localStorage.
// DWA SPOSOBY WEJŚCIA (ta sama plansza, `puzzleGame.mode`):
//  • "dish" — naprawa naczynia: dotknięcie skorup (js/game-input.js) albo ukryty
//    przycisk .dishAccess → dishRepairStart(); po wygranej dishFixed() sprząta skorupy;
//  • "game" — samodzielna gra „Puzzle” z listy gier (js/games-menu.js → puzzleTryStart()):
//    tutorial → wybór obrazka (miniatury z rekordami) → plansza → karta wygranej.
// OBRAZKI: lista w data/puzzle.json, pliki w assets/puzzle/ (źródła w source/puzzle/).
// Nowy obrazek = jedno polecenie: python3 tools/puzzle-dodaj.py plik.png (tnie też arkusze
// z różowymi liniami) — w kodzie nic się nie zmienia. Obrazek losuje się przy stłuczeniu
// naczynia (puzzlePick) i trafia do dishMess.pic; jego pole `shards` wybiera, jakie skorupy
// leżą na podłodze (numer 40×40 px w assets/sprites/naczynia.webp).
// Wczytywany PO minigame-pairs.js (korzysta z pairsFmt()).
// ═══════════════════════════════════════════════════════════════

let puzzleGame = null,
    puzzleFailT = 0, // licznik karty „Nie udało się” (ucieczka z naprawy naczynia)
    puzzleFailInfo = null; // { waiting, idx } — dopóki karta jest na ekranie
const PUZZLE_FAIL_MS = 5500; // po tylu ms karta sama przechodzi dalej

const PUZZLE_RECORDS = "puzzleRecords",
    PUZZLE_DIR = "assets/puzzle/",
    PUZZLE_N = 3; // plansza N×N; płytek N*N−1, ostatnie pole to dziurka

// ── Lista obrazków (data/puzzle.json) ────────────────────────────
// Wczytuje się od razu przy starcie strony (przed pierwszym rzutem piłką); gdy pliku
// nie ma, naczynie naprawia się jednym dotknięciem (jak dawniej) — gra się nie zacina.
let puzzlePictures = [],
    puzzleLastPic = "";
fetch("data/puzzle.json", { cache: "no-cache" })
    .then((r) => r.json())
    .then((j) => {
        puzzlePictures = (j.pictures || []).filter((p) => p && p.id && p.file);
        if (dishMess?.pic) puzzleLoad(puzzleFind(dishMess.pic)); // zapisane naczynie z poprzedniej sesji
    })
    .catch(() => {});

const puzzleUrl = (pic) => artUrl(PUZZLE_DIR + pic.file);
function puzzleFind(id) {
    return puzzlePictures.find((p) => p.id === id) || null;
}
// Obrazek do nowego stłuczenia: losowy, inny niż ostatnio (gdy jest z czego wybierać)
function puzzlePick() {
    const pool = puzzlePictures.length > 1 ? puzzlePictures.filter((p) => p.id !== puzzleLastPic) : puzzlePictures,
        pic = pool[Math.floor(Math.random() * pool.length)] || null;
    if (pic) {
        puzzleLastPic = pic.id;
        puzzleLoad(pic); // pobierz z wyprzedzeniem — do dotknięcia skorup będzie gotowy
    }
    return pic;
}
// Skorupy w naczynia.webp: ile ich jest (40 px na sztukę) — nowe rodzaje dopisuje się z prawej
const puzzleShardCount = () => Math.max(1, Math.floor((images.dish?.width || 160) / 40));
function puzzleShardIdx(pic) {
    return pic && Number.isInteger(pic.shards) && pic.shards >= 0 && pic.shards < puzzleShardCount() ? pic.shards : Math.floor(Math.random() * puzzleShardCount());
}
// Obrazek dla naczynia leżącego na podłodze: ten zapisany, a przy starym zapisie (tylko idx) —
// losowy pasujący do skorup
function puzzleFor(dish) {
    const byId = puzzleFind(dish.pic);
    if (byId) return byId;
    const same = puzzlePictures.filter((p) => p.shards === dish.idx),
        pool = same.length ? same : puzzlePictures;
    return pool[Math.floor(Math.random() * pool.length)] || null;
}
const puzzleLoaded = new Set(),
    puzzleImgs = {}; // id → wczytany obraz (do ikony w menu gier)
function puzzleLoad(pic) {
    if (!pic) return Promise.reject(new Error("brak obrazka"));
    return loadImage(PUZZLE_DIR + pic.file).then((im) => {
        if (!im || !im.naturalWidth) throw new Error("zły obrazek");
        puzzleLoaded.add(pic.id);
        puzzleImgs[pic.id] = im;
        return im;
    });
}

// ── Układ i mieszanie ────────────────────────────────────────────
// tiles[pole] = numer płytki (jej pole docelowe) albo −1 dla dziurki;
// ułożone: tiles[i] === i, a dziurka w ostatnim polu.
function puzzleSolved(t) {
    return t.every((v, i) => (i === t.length - 1 ? v === -1 : v === i));
}
function puzzleDisplaced(t) {
    return t.filter((v, i) => v !== -1 && v !== i).length;
}
function puzzleNeighbors(pos) {
    const r = Math.floor(pos / PUZZLE_N),
        c = pos % PUZZLE_N,
        out = [];
    if (r > 0) out.push(pos - PUZZLE_N);
    if (r < PUZZLE_N - 1) out.push(pos + PUZZLE_N);
    if (c > 0) out.push(pos - 1);
    if (c < PUZZLE_N - 1) out.push(pos + 1);
    return out;
}
// Mieszamy losowym spacerem dziurki od układu docelowego — dzięki temu
// ułożenie jest zawsze możliwe (losowa permutacja bywa nierozwiązywalna).
function puzzleShuffled() {
    const total = PUZZLE_N * PUZZLE_N,
        t = Array.from({ length: total }, (_, i) => (i === total - 1 ? -1 : i));
    let hole = total - 1,
        prev = -1;
    for (let i = 0; i < 400; i++) {
        if (i >= 36 && puzzleDisplaced(t) >= 6 && !puzzleSolved(t)) break; // porządnie pomieszane
        const opts = puzzleNeighbors(hole).filter((p) => p !== prev),
            pick = opts[Math.floor(Math.random() * opts.length)];
        t[hole] = t[pick];
        t[pick] = -1;
        prev = hole;
        hole = pick;
    }
    return t;
}

const puzzleMovesTxt = (n) => n + (n === 1 ? " ruch" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? " ruchy" : " ruchów");

// ── Rekordy ──────────────────────────────────────────────────────
// Zapis: { [id obrazka]: { bestT, lastT, bestN, lastN } } — najkrótszy czas i najmniej
// ruchów (oba tryby wejścia zapisują do tego samego). Stary, płaski zapis z v0.8.259–260
// ({bestT:…}) jest ignorowany.
function puzzleRecords() {
    try {
        const r = JSON.parse(localStorage.getItem(PUZZLE_RECORDS) || "{}");
        return r && typeof r === "object" && typeof r.bestT !== "number" ? r : {};
    } catch (_) {
        return {};
    }
}

// ── Start ────────────────────────────────────────────────────────
// Wołane z dotknięcia skorup / przycisku dostępności. Gdy piesek siedzi
// smutny przy naczyniu (aport), jego pozę zostawiamy — po wygranej wstaje
// i biegnie po piłkę (dishResume()), po ✕ dalej czeka.
let puzzleLoading = false;
function puzzleCanStart() {
    return !puzzleGame && (casual() || stage === "dish-sad") && !!dishMess?.shown && dishMess.room === room;
}
function dishRepairStart() {
    if (!puzzleCanStart() || puzzleLoading) return;
    const pic = puzzleFor(dishMess);
    if (!pic) return puzzleSkip(); // brak listy obrazków — naprawa od razu
    if (puzzleLoaded.has(pic.id)) return puzzleBegin(pic);
    // obrazek jeszcze się pobiera (rzadko) — poczekaj chwilę i zacznij
    puzzleLoading = true;
    puzzleLoad(pic).then(
        () => {
            puzzleLoading = false;
            if (puzzleCanStart()) puzzleBegin(pic);
        },
        () => {
            puzzleLoading = false;
            if (puzzleCanStart()) puzzleSkip(); // plik nie wczytał się — nie zostawiaj dziecka z naczyniem, którego nie da się naprawić
        }
    );
}
// Awaryjnie, bez puzzli: skorupy znikają od razu (jak w v0.8.258)
function puzzleSkip() {
    const waiting = stage === "dish-sad";
    dishFixed(waiting);
    if (waiting) dishResume();
}

function puzzleBegin(pic, mode = "dish") {
    const dish = mode === "dish",
        waiting = dish && stage === "dish-sad",
        art = puzzleUrl(pic),
        g = (puzzleGame = { mode, idx: dish ? dishMess.idx : -1, pic, art, waiting, tiles: puzzleShuffled(), els: [], moves: 0, ms: 0, t0: 0, tick: 0, over: false });
    $(".puzzleTitle").textContent = dish ? "Naprawiamy naczynie!" : "Puzzle!";
    const grid = $(".puzzleGrid"),
        total = PUZZLE_N * PUZZLE_N;
    grid.innerHTML = "";
    grid.style.backgroundImage = "";
    grid.classList.remove("whole");
    grid.parentElement.classList.remove("solved");
    for (let id = 0; id < total; id++) {
        const b = document.createElement("button"),
            face = document.createElement("i");
        b.className = "puzzleTile";
        b.setAttribute("aria-label", "Płytka " + (id + 1));
        face.style.backgroundImage = `url(${art})`;
        face.style.backgroundSize = `${PUZZLE_N * 100}% ${PUZZLE_N * 100}%`;
        face.style.backgroundPosition = `${((id % PUZZLE_N) * 100) / (PUZZLE_N - 1)}% ${(Math.floor(id / PUZZLE_N) * 100) / (PUZZLE_N - 1)}%`;
        b.appendChild(face);
        if (id === total - 1) {
            // brakujący róg obrazka — pokaże się dopiero po ułożeniu
            b.classList.add("last");
            b.disabled = true;
        } else b.onclick = () => puzzleTap(id);
        g.els[id] = b;
        grid.appendChild(b);
    }
    $(".puzzleRefImg").style.backgroundImage = `url(${art})`;
    puzzlePlace();
    puzzleHud();
    $(".puzzleFull").hidden = false;
    sfx("flip");
    if (!waiting)
        startQueue([
            {
                sheet: "a01",
                anim: 16,
                time: 1800000,
                onStart: () => {
                    phase = "puzzle-game";
                    stage = "puzzle-game";
                    locks();
                },
                onEnd: () => puzzleLeave(),
            },
        ]);
}

// Ustawia płytki na swoich polach (przejście w CSS robi animację ślizgu)
function puzzlePlace() {
    const g = puzzleGame;
    if (!g) return;
    g.tiles.forEach((id, pos) => {
        if (id < 0) return;
        const el = g.els[id];
        el.style.left = ((pos % PUZZLE_N) * 100) / PUZZLE_N + "%";
        el.style.top = (Math.floor(pos / PUZZLE_N) * 100) / PUZZLE_N + "%";
        el.classList.toggle("ok", pos === id);
    });
}
function puzzleHud() {
    const g = puzzleGame;
    if (!g) return;
    $(".puzzleMoves b").textContent = g.moves;
    $(".puzzleTime b").textContent = pairsFmt(g.ms);
}

// Czas liczony od pierwszego ruchu do ułożenia ostatniej płytki.
function puzzleTimerStart(g) {
    g.t0 = performance.now();
    clearInterval(g.tick);
    g.tick = setInterval(() => {
        if (puzzleGame !== g || g.over) return clearInterval(g.tick);
        g.ms = performance.now() - g.t0;
        $(".puzzleTime b").textContent = pairsFmt(g.ms);
    }, 100);
}

// ── Ruch ─────────────────────────────────────────────────────────
function puzzleTap(id) {
    const g = puzzleGame;
    if (!g || g.over) return;
    const pos = g.tiles.indexOf(id),
        hole = g.tiles.indexOf(-1),
        pr = Math.floor(pos / PUZZLE_N),
        pc = pos % PUZZLE_N,
        hr = Math.floor(hole / PUZZLE_N),
        hc = hole % PUZZLE_N;
    if (pr !== hr && pc !== hc) {
        // płytka nie sąsiaduje z dziurką (ani w linii) — tylko drgnięcie
        const el = g.els[id];
        el.classList.remove("nudge");
        void el.offsetWidth;
        el.classList.add("nudge");
        return;
    }
    // przesuń wszystkie płytki między klikniętą a dziurką o jedno pole
    const step = pr === hr ? (hc > pc ? 1 : -1) : hr > pr ? PUZZLE_N : -PUZZLE_N;
    for (let h = hole; h !== pos; h -= step) {
        g.tiles[h] = g.tiles[h - step];
        g.tiles[h - step] = -1;
    }
    g.moves++;
    if (!g.t0) puzzleTimerStart(g);
    sfx("flip");
    puzzlePlace();
    puzzleHud();
    if (!puzzleSolved(g.tiles)) return;
    // ułożone: czas staje, szczeliny między płytkami znikają, dochodzi ostatni róg
    g.over = true;
    g.ms = performance.now() - g.t0;
    clearInterval(g.tick);
    puzzleHud();
    sfx("pair");
    $(".puzzleBoard").classList.add("solved");
    g.els.forEach((el) => el.classList.add("ok"));
    // gdy szczeliny się zamkną, całość zastępuje jeden obrazek — bez szwów między płytkami
    setTimeout(() => {
        if (puzzleGame !== g) return;
        const grid = $(".puzzleGrid");
        grid.style.backgroundImage = `url(${g.art})`;
        grid.classList.add("whole");
    }, 480);
    setTimeout(() => puzzleGame === g && puzzleWinShow(), 1100);
}

// ── Wyjście ──────────────────────────────────────────────────────
// Sprząta stan puzzli (bez zmiany pieska) — wołane też z idle().
function puzzleStop() {
    if (puzzleGame) clearInterval(puzzleGame.tick);
    puzzleGame = null;
    clearTimeout(puzzleFailT); // karta „Nie udało się” też znika (bez sprzątania — to robi puzzleFailDone)
    puzzleFailInfo = null;
    for (const sel of [".puzzleFull", "#puzzleWinPopup", "#puzzleFailPopup", ".puzzleLevels", "#puzzlePopup"]) {
        const el = $(sel);
        if (!el.hidden) el.hidden = true;
    }
}
// Zwłoka dla zdarzeń w tle po wyjściu z puzzli (jak po parach)
function puzzleGrace() {
    const grace = clock + 4000 + Math.random() * 2500;
    nextMoleSpawn = Math.max(nextMoleSpawn, grace);
    nextAmbientSpawn = Math.max(nextAmbientSpawn, grace);
    nextButterfly = Math.max(nextButterfly, grace);
    nextHedgehogSpawn = Math.max(nextHedgehogSpawn, grace);
}

// ✕ / koniec czasu (v0.8.262): w naprawie naczynia pokazuje się karta „Nie udało się”, a po niej
// (przycisk „Dalej” albo samo po kilku sekundach) skorupy same się sprzątają — bez nagrody — i piesek
// wraca do zabawy z piłką (dishResume) albo do swoich spraw. W samodzielnej grze ✕ po prostu wychodzi.
function puzzleLeave() {
    const g = puzzleGame;
    if (!g || g.over) return; // ułożone — za chwilę karta wygranej
    const waiting = g.waiting && stage === "dish-sad",
        idx = g.idx;
    puzzleStop();
    if (g.mode !== "dish" || !dishMess) {
        if (waiting) return;
        puzzleGrace();
        idle(16);
        return;
    }
    puzzleFailShow({ waiting, idx });
}
function puzzleFailShow(info) {
    puzzleFailInfo = info;
    // rozbite naczynie na karcie: ta sama klatka skorup, co leży na podłodze
    const c = $("#puzzleFailPopup .puzzleFailPic").getContext("2d");
    c.clearRect(0, 0, 200, 200);
    c.imageSmoothingEnabled = false;
    if (images.dish) c.drawImage(images.dish, info.idx * 40, 0, 40, 40, 0, -30, 200, 200); // widoczne skorupy są nisko w kadrze — podciągnięte do środka
    sfx("lose");
    $("#puzzleFailPopup").hidden = false;
    clearTimeout(puzzleFailT);
    puzzleFailT = setTimeout(puzzleFailDone, PUZZLE_FAIL_MS);
}
function puzzleFailDone() {
    clearTimeout(puzzleFailT);
    const info = puzzleFailInfo,
        pop = $("#puzzleFailPopup");
    puzzleFailInfo = null;
    if (!info || pop.hidden) return;
    pop.hidden = true;
    const resume = info.waiting && stage === "dish-sad" && !!dishChase && !!fetchGame;
    dishCleared(); // skorupy znikają same (iskierki), potrzeby bez zmian
    if (resume) return dishResume();
    puzzleGrace();
    idle(16);
}
$("#puzzleFailPopup .puzzleFailOk").onclick = () => puzzleFailDone();
$(".puzzleClose").onclick = () => puzzleLeave();

// ── Karta końcowa ────────────────────────────────────────────────
function puzzleWinShow() {
    const g = puzzleGame;
    if (!g) return;
    const all = puzzleRecords(),
        R = (all[g.pic.id] = { ...all[g.pic.id] }),
        time = Math.round(g.ms),
        recT = R.bestT !== undefined && time < R.bestT,
        recN = R.bestN !== undefined && g.moves < R.bestN,
        prev = R.lastT !== undefined ? "Poprzednio: " + pairsFmt(R.lastT) + " · " + puzzleMovesTxt(R.lastN) : "";
    if (R.bestT === undefined || time < R.bestT) R.bestT = time;
    if (R.bestN === undefined || g.moves < R.bestN) R.bestN = g.moves;
    R.lastT = time;
    R.lastN = g.moves;
    try {
        localStorage.setItem(PUZZLE_RECORDS, JSON.stringify(all));
    } catch (_) {}
    const game = g.mode === "game",
        win = $("#puzzleWinPopup");
    win.querySelector(".puzzleWinTxt").textContent = game ? "Obrazek jest gotowy!" : "Naczynie jest jak nowe!";
    win.querySelector(".puzzleWinOk").hidden = game; // naprawa: jeden przycisk „Dalej”
    win.querySelector(".puzzleAgain").hidden = !game; // gra: „Zagraj ponownie” + „Powrót”
    win.querySelector(".puzzleBack").hidden = !game;
    $("#puzzleWinPopup .puzzleWinImg").src = g.art;
    $("#puzzleWinPopup .puzzleRes").textContent = pairsFmt(time) + " · " + puzzleMovesTxt(g.moves);
    $("#puzzleWinPopup .puzzleRec").textContent = "Rekord: " + pairsFmt(R.bestT) + " · " + puzzleMovesTxt(R.bestN);
    $("#puzzleWinPopup .puzzlePrev").textContent = prev;
    const st = $("#puzzleWinPopup .puzzleSticker");
    st.hidden = !(recT || recN);
    st.innerHTML = recT && recN ? "NOWE<br />REKORDY!" : recT ? "REKORD<br />CZASU!" : "REKORD<br />RUCHÓW!";
    moleWinSpawnConfetti("#puzzleWinPopup .moleWinConfetti");
    if (!g.waiting) {
        startQueue([{ sheet: "a01", anim: 13, time: 600000 }]);
        phase = "puzzle-end";
        stage = "puzzle-end";
        locks();
    }
    $("#puzzleWinPopup").hidden = false;
}
$("#puzzleWinPopup .puzzleWinOk").onclick = () => {
    const g = puzzleGame;
    puzzleStop();
    if (!g) return;
    if (!g.waiting || stage !== "dish-sad") {
        // zwykłe sprzątanie: piesek wraca do swoich spraw, skorupy znikają
        puzzleGrace();
        idle(16);
        dishFixed(false);
        return;
    }
    // aport: naczynie naprawione — piesek wstaje, łapie piłkę i wraca
    dishFixed(true);
    dishResume();
};

// ═══ Samodzielna gra „Puzzle” (kafelek na liście gier) ═══════════════
// tutorial → wybór obrazka → plansza (puzzleBegin(pic, "game")) → karta wygranej.
// Obrazki to cała lista z data/puzzle.json — nowy wpis pojawia się tu sam.
const PUZZLE_ICON_COLORS = ["#f6a93b", "#7cc16a", "#5aa9e6", "#f08fb0", "#b58be0", "#f2d14b", "#ee7a5a", "#5cc6b8"];

// Miniatura puzzli (kafelek w menu gier i ikona): 3×3, jedna dziurka, dwie płytki zamienione.
// Z obrazka z listy, a gdy jeszcze się nie wczytał — z kolorowych płytek.
function puzzleMenuIcon(c, s) {
    const pic = puzzlePictures[0],
        im = pic && puzzleImgs[pic.id];
    if (pic && !im)
        puzzleLoad(pic).then(
            () => {
                if (typeof gamesDrawAll === "function" && !$(".gamesFull").hidden) gamesDrawAll();
            },
            () => {}
        );
    const gap = s * 0.035,
        cell = (s * 0.9 - gap * 2) / 3,
        order = [1, 0, 2, 3, 4, 5, 6, -1, 7];
    c.save();
    c.shadowColor = "#0003";
    c.shadowBlur = s * 0.04;
    c.shadowOffsetY = s * 0.02;
    order.forEach((id, pos) => {
        if (id < 0) return;
        const x = s * 0.05 + (pos % 3) * (cell + gap),
            y = s * 0.05 + Math.floor(pos / 3) * (cell + gap);
        c.save();
        c.beginPath();
        c.roundRect(x, y, cell, cell, s * 0.05);
        c.clip();
        if (im) {
            const sw = im.naturalWidth / 3,
                sh = im.naturalHeight / 3;
            c.drawImage(im, (id % 3) * sw, Math.floor(id / 3) * sh, sw, sh, x, y, cell, cell);
        } else {
            c.fillStyle = PUZZLE_ICON_COLORS[id % PUZZLE_ICON_COLORS.length];
            c.fillRect(x, y, cell, cell);
        }
        c.restore();
        c.strokeStyle = "#fff";
        c.lineWidth = s * 0.025;
        c.beginPath();
        c.roundRect(x, y, cell, cell, s * 0.05);
        c.stroke();
    });
    c.restore();
}
function puzzleIconUrl() {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 96;
    puzzleMenuIcon(cv.getContext("2d"), 96);
    return cv.toDataURL("image/png");
}

function puzzleIntroQueue() {
    startQueue([
        {
            sheet: "a01",
            anim: 16,
            time: 1800000,
            onStart: () => {
                phase = "puzzle-intro";
                stage = "puzzle-intro";
                locks();
            },
        },
    ]);
}

function puzzleTryStart() {
    if (sadBlocks("games")) return sadRefuse(); // smutny piesek nie chce się bawić
    if (!gameEntryOk() || !puzzlePictures.length) return;
    icons.puzzle = puzzleIconUrl(); // z obrazka, gdy już się wczytał (menu gier), inaczej z kolorowych płytek
    $("#puzzlePopup .moleIntroIcon").src = icons.puzzle;
    $("#puzzlePopup").hidden = false;
    puzzleIntroQueue();
}
$("#puzzlePopup .moleOk").onclick = () => {
    $("#puzzlePopup").hidden = true;
    puzzleShowPicker();
};
$("#puzzlePopup .moleCancel").onclick = () => {
    $("#puzzlePopup").hidden = true;
    idle(16);
};

// Wybór obrazka: miniatury z rekordem (albo „Jeszcze bez wyniku”) i pucharkiem przy ułożonych
let puzzleLevelsShownAt = 0;
function puzzleShowPicker() {
    const box = $(".puzzlePickGrid"),
        R = puzzleRecords();
    box.innerHTML = "";
    for (const pic of puzzlePictures) {
        const rec = R[pic.id],
            b = document.createElement("button");
        b.className = "memoTile puzzlePick";
        b.setAttribute("aria-label", "Ułóż obrazek: " + (pic.title || pic.id));
        b.innerHTML =
            '<span class="puzzleThumb"><img alt="" src="' + puzzleUrl(pic) + '">' + (rec?.bestT !== undefined ? '<img class="memoTileCup" alt="Ułożony" src="' + icons.cup + '" />' : "") + "</span>" +
            (rec?.bestT !== undefined
                ? '<span class="memoTileStats col"><span class="memoTileStat"><i>Rekord</i><b>' + pairsFmt(rec.bestT) + " · " + puzzleMovesTxt(rec.bestN) + "</b></span></span>"
                : '<span class="memoTileStats memoTileNew">Jeszcze bez wyniku</span>');
        b.onclick = () => {
            if (Date.now() - puzzleLevelsShownAt < 700) return; // „przelot” kliknięcia z poprzedniego ekranu
            puzzlePickStart(pic);
        };
        box.appendChild(b);
    }
    puzzleLevelsShownAt = Date.now();
    $(".puzzleLevels").hidden = false;
    levelPickOpen($(".puzzleLevels"), "puzzle", "puzzle");
}
$(".puzzleLevelsClose").onclick = () => {
    $(".puzzleLevels").hidden = true;
    if (phase === "puzzle-intro") idle(16);
};
function puzzlePickStart(pic) {
    $(".puzzleLevels").hidden = true;
    puzzleLoad(pic).then(
        () => phase === "puzzle-intro" && puzzleBegin(pic, "game"),
        () => phase === "puzzle-intro" && idle(16) // plik się nie wczytał — wracamy do pieska
    );
}

// Koniec gry z listy: nagroda za ułożony obrazek, powrót do pieska
function puzzleFinish(rewarded) {
    puzzleStop();
    puzzleGrace();
    if (rewarded) {
        changeNeeds(ACTION_EFFECTS.puzzle);
        save();
    }
    idle(16);
}
$("#puzzleWinPopup .puzzleBack").onclick = () => puzzleFinish(true);
$("#puzzleWinPopup .puzzleAgain").onclick = () => {
    // „Zagraj ponownie” → wybór obrazka (jednakowo we wszystkich grach z wyborem)
    puzzleFinish(true);
    puzzleIntroQueue();
    puzzleShowPicker();
};
