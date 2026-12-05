"use strict";
// ═══════════════════════════════════════════════════════════════
// PUZZLE — DWA WARIANTY (v0.8.263), jeden stan `puzzleGame` ({kind: "slide" | "jig"}):
//  • ŁATWE ("jig") — klasyczne kawałki z wypustkami 2×2 / 3×3 / 4×4 (4, 9, 16 kawałków), belka z
//    kompletami, przeciąganie na planszę: cały kod w js/minigame-puzzle-easy.js (pzBegin/pzStop);
//    tu zostaje wspólna reszta (obrazki, rekordy, karta wygranej, wybór poziomu i obrazka);
//  • TRUDNE ("slide") — przesuwanka opisana niżej.
// Naprawa naczynia bierze wariant z PUZZLE_DISH (domyślnie łatwe 3×3).
// ─────────────────────────────────────────────────────────────────
// PRZESUWANKA (TRUDNE) — puzzle przesuwane 3×3: osiem pomieszanych płytek i jedna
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
//    tutorial → wybór poziomu (4 / 9 / 16 kawałków albo Przesuwanka) → wybór obrazka (miniatury
//    z rekordami na tym poziomie) → plansza → karta wygranej.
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
    PUZZLE_N = 3, // przesuwanka (wariant TRUDNY): plansza N×N; płytek N*N−1, ostatnie pole to dziurka
    // v0.8.263: jaki wariant jest naprawą stłuczonego naczynia — łatwe klasyczne puzzle 3×3 (9 kawałków,
    // js/minigame-puzzle-easy.js); { kind: "slide", n: 3 } przywraca przesuwankę
    PUZZLE_DISH = { kind: "jig", n: 3 };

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
// Zapis: { [klucz]: { bestT, lastT, bestN, lastN } } — najkrótszy czas i (przesuwanka) najmniej
// ruchów (oba tryby wejścia zapisują do tego samego). Klucz: id obrazka dla przesuwanki (TRUDNE,
// jak dotąd), „id@n” dla łatwych puzzli n×n (w łatwych nie ma ruchów — tylko czas).
// Stary, płaski zapis z v0.8.259–260 ({bestT:…}) jest ignorowany.
const puzzleRecKey = (id, kind, n) => (kind === "jig" ? id + "@" + n : id),
    puzzlePiecesTxt = (n) => n * n + (n === 2 ? " kawałki" : " kawałków");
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

// kind: "slide" = przesuwanka 3×3 z dziurką (TRUDNE), "jig" = klasyczne puzzle z wypustkami n×n (ŁATWE:
// n = 2, 3, 4 → 4, 9, 16 kawałków; minigame-puzzle-easy.js). Naprawa naczynia bierze PUZZLE_DISH.
function puzzleBegin(pic, mode = "dish", kind, n) {
    const dish = mode === "dish";
    if (!kind) ({ kind, n } = dish ? PUZZLE_DISH : { kind: "slide", n: PUZZLE_N });
    const jig = kind === "jig",
        waiting = dish && stage === "dish-sad",
        art = puzzleUrl(pic),
        g = (puzzleGame = { mode, kind, n: jig ? n : PUZZLE_N, idx: dish ? dishMess.idx : -1, pic, art, waiting, tiles: jig ? [] : puzzleShuffled(), els: [], moves: 0, ms: 0, t0: 0, tick: 0, over: false });
    $(".puzzleTitle").textContent = dish ? "Naprawiamy naczynie!" : "Puzzle!";
    $(".puzzleFull").classList.toggle("easy", jig);
    $(".puzzleMoves").hidden = jig; // łatwe: tylko czas, bez liczenia ruchów
    $(".puzzleStage").hidden = jig;
    $(".pzEasy").hidden = !jig;
    if (!jig) {
        $(".pzDrag").innerHTML = "";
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
    }
    puzzleHud();
    $(".puzzleFull").hidden = false;
    if (jig) pzBegin(g); // po odsłonięciu nakładki — potrzebne rozmiary planszy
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
    if (typeof pzStop === "function") pzStop(); // łatwe: nasłuchy przeciągania, warstwa kawałków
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
    const jig = g.kind === "jig",
        all = puzzleRecords(),
        key = puzzleRecKey(g.pic.id, g.kind, g.n),
        R = (all[key] = { ...all[key] }),
        time = Math.round(g.ms),
        recT = R.bestT !== undefined && time < R.bestT,
        recN = !jig && R.bestN !== undefined && g.moves < R.bestN,
        mv = (n) => (jig ? "" : " · " + puzzleMovesTxt(n)),
        prev = R.lastT !== undefined ? "Poprzednio: " + pairsFmt(R.lastT) + mv(R.lastN) : "";
    if (R.bestT === undefined || time < R.bestT) R.bestT = time;
    R.lastT = time;
    if (!jig) {
        if (R.bestN === undefined || g.moves < R.bestN) R.bestN = g.moves;
        R.lastN = g.moves;
    }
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
    $("#puzzleWinPopup .puzzleRes").textContent = pairsFmt(time) + " · " + (jig ? puzzlePiecesTxt(g.n) : puzzleMovesTxt(g.moves));
    $("#puzzleWinPopup .puzzleRec").textContent = "Rekord: " + pairsFmt(R.bestT) + mv(R.bestN);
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

// Miniatura puzzli (kafelek w menu gier i ikona): 3×3 klasyczne kawałki z wypustkami (v0.8.263;
// wcześniej przesuwanka), jednego brakuje. Z obrazka z listy, a gdy jeszcze się nie wczytał —
// z kolorowych kawałków.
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
    const N = 3,
        k = (s * 0.9) / N,
        off = (s - N * k) / 2;
    c.save();
    c.shadowColor = "#0003";
    c.shadowBlur = s * 0.04;
    c.shadowOffsetY = s * 0.02;
    c.lineJoin = "round";
    for (let r = 0; r < N; r++)
        for (let q = 0; q < N; q++) {
            if (r === N - 1 && q === N - 1) continue; // brakujący kawałek
            c.save();
            c.translate(off + q * k, off + r * k);
            c.scale(k, k);
            pzPath(c, pzSigns(N, r, q));
            if (im) {
                c.save();
                c.clip();
                c.drawImage(im, -q, -r, N, N);
                c.restore();
            } else {
                c.fillStyle = PUZZLE_ICON_COLORS[(r * N + q) % PUZZLE_ICON_COLORS.length];
                c.fill();
            }
            c.shadowColor = "transparent";
            c.strokeStyle = "#fff";
            c.lineWidth = 0.05;
            pzPath(c, pzSigns(N, r, q));
            c.stroke();
            c.restore();
        }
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
    puzzleShowLevels();
};
$("#puzzlePopup .moleCancel").onclick = () => {
    $("#puzzlePopup").hidden = true;
    idle(16);
};

// Poziomy gry z listy: ŁATWE klasyczne puzzle (4, 9, 16 kawałków) i TRUDNE przesuwanka
const PUZZLE_MODES = [
    { kind: "jig", n: 2, stars: 1, sub: "Łatwe" },
    { kind: "jig", n: 3, stars: 2, sub: "Łatwe" },
    { kind: "jig", n: 4, stars: 3, sub: "Łatwe" },
    { kind: "slide", n: PUZZLE_N, stars: 4, sub: "Trudne", name: "Przesuwanka" },
];
let puzzleMode = PUZZLE_MODES[1],
    puzzleStep = "levels", // który ekran wyboru jest otwarty: "levels" | "pic"
    puzzleLevelsShownAt = 0;
function puzzleOpenPicker(step, title) {
    puzzleStep = step;
    $(".puzzleLevels h3").textContent = title;
    puzzleLevelsShownAt = Date.now();
    $(".puzzleLevels").hidden = false;
    $(".puzzlePickGrid").scrollTop = 0;
    levelPickOpen($(".puzzleLevels"), "puzzle", "puzzle");
}
// Krok 1: wybór poziomu — cztery kafelki (miniatura z kształtem kawałków, gwiazdki, nazwa)
function puzzleShowLevels() {
    const box = $(".puzzlePickGrid"),
        R = puzzleRecords();
    box.innerHTML = "";
    box.classList.add("levels");
    for (const m of PUZZLE_MODES) {
        const done = puzzlePictures.filter((p) => R[puzzleRecKey(p.id, m.kind, m.n)]?.bestT !== undefined).length,
            b = document.createElement("button"),
            cv = document.createElement("canvas");
        cv.width = cv.height = 120;
        pzLevelIcon(cv, m.kind === "jig" ? m.n : "s");
        b.className = "memoTile puzzleLevel";
        b.setAttribute("aria-label", (m.name || puzzlePiecesTxt(m.n)) + ", " + m.sub);
        b.innerHTML = '<span class="memoStars">' + "★".repeat(m.stars) + "</span>";
        b.appendChild(cv);
        b.insertAdjacentHTML(
            "beforeend",
            '<span class="memoTileTxt">' + (m.name || puzzlePiecesTxt(m.n)) + "</span>" + '<span class="memoTileStats memoTileNew">' + m.sub + (done ? " · " + done + "/" + puzzlePictures.length : "") + "</span>" +
                (done && done === puzzlePictures.length ? '<img class="memoTileCup" alt="Ukończony" src="' + icons.cup + '" />' : "")
        );
        b.onclick = () => {
            if (Date.now() - puzzleLevelsShownAt < 700) return; // „przelot” kliknięcia z poprzedniego ekranu
            puzzleMode = m;
            puzzleShowPicker();
        };
        box.appendChild(b);
    }
    puzzleOpenPicker("levels", "Wybierz poziom");
}
// Krok 2: wybór obrazka — miniatury z rekordem na wybranym poziomie (albo „Jeszcze bez wyniku”)
function puzzleShowPicker() {
    const box = $(".puzzlePickGrid"),
        R = puzzleRecords(),
        m = puzzleMode,
        jig = m.kind === "jig";
    box.innerHTML = "";
    box.classList.remove("levels");
    for (const pic of puzzlePictures) {
        const rec = R[puzzleRecKey(pic.id, m.kind, m.n)],
            b = document.createElement("button");
        b.className = "memoTile puzzlePick";
        b.setAttribute("aria-label", "Ułóż obrazek: " + (pic.title || pic.id));
        b.innerHTML =
            '<span class="puzzleThumb"><img alt="" src="' + puzzleUrl(pic) + '">' + (rec?.bestT !== undefined ? '<img class="memoTileCup" alt="Ułożony" src="' + icons.cup + '" />' : "") + "</span>" +
            (rec?.bestT !== undefined
                ? '<span class="memoTileStats col"><span class="memoTileStat"><i>Rekord</i><b>' + pairsFmt(rec.bestT) + (jig ? "" : " · " + puzzleMovesTxt(rec.bestN)) + "</b></span></span>"
                : '<span class="memoTileStats memoTileNew">Jeszcze bez wyniku</span>');
        b.onclick = () => {
            if (Date.now() - puzzleLevelsShownAt < 700) return; // „przelot” kliknięcia z poprzedniego ekranu
            puzzlePickStart(pic);
        };
        box.appendChild(b);
    }
    puzzleOpenPicker("pic", "Wybierz obrazek · " + (m.name || puzzlePiecesTxt(m.n)));
}
// „Wróć”: z obrazków do poziomów, z poziomów do pieska
$(".puzzleLevelsClose").onclick = () => {
    if (puzzleStep === "pic") return puzzleShowLevels();
    $(".puzzleLevels").hidden = true;
    if (phase === "puzzle-intro") idle(16);
};
function puzzlePickStart(pic) {
    $(".puzzleLevels").hidden = true;
    const m = puzzleMode;
    puzzleLoad(pic).then(
        () => phase === "puzzle-intro" && puzzleBegin(pic, "game", m.kind, m.n),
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
    // „Zagraj ponownie” → wybór poziomu (jednakowo we wszystkich grach z wyborem)
    puzzleFinish(true);
    puzzleIntroQueue();
    puzzleShowLevels();
};
