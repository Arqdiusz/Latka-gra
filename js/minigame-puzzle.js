"use strict";
// ═══════════════════════════════════════════════════════════════
// NAPRAWA NACZYNIA — puzzle przesuwane 3×3: osiem pomieszanych płytek i jedna
// dziurka; dotknięcie płytki obok dziurki przesuwa ją (płytki w jednej linii
// z dziurką przesuwają się razem — to też jeden ruch). Ułożone płytki dają
// obrazek naczynia, które piesek stłukł w aporcie (js/minigame-fetch.js).
// Czas liczy się od pierwszego ruchu do ułożenia ostatniej płytki, a ruchy —
// każde dotknięcie, które coś przesunęło. Rekord zapisuje się w localStorage.
// Uruchamia je dotknięcie skorup (js/game-input.js) albo ukryty przycisk
// .dishAccess → dishRepairStart(); po wygranej dishFixed() sprząta skorupy.
// Obrazki: assets/sprites/naczynia-cale.webp (4 × 48×48; tools/rysuj-naczynia.py).
// Wczytywany PO minigame-pairs.js (korzysta z pairsFmt()).
// ═══════════════════════════════════════════════════════════════

let puzzleGame = null;

const PUZZLE_RECORDS = "puzzleRecords",
    PUZZLE_N = 3, // plansza N×N; płytek N*N−1, ostatnie pole to dziurka
    PUZZLE_PIC = 48; // bok obrazka w arkuszu naczynia-cale.webp

const puzzleArtCache = [];
// Obrazek całego naczynia (idx 0–3 jak w naczynia.webp) jako data URL
function puzzleArt(idx) {
    if (puzzleArtCache[idx]) return puzzleArtCache[idx];
    const im = images.dishWhole;
    if (!im) return "";
    const c = document.createElement("canvas");
    c.width = c.height = PUZZLE_PIC;
    c.getContext("2d").drawImage(im, idx * PUZZLE_PIC, 0, PUZZLE_PIC, PUZZLE_PIC, 0, 0, PUZZLE_PIC, PUZZLE_PIC);
    return (puzzleArtCache[idx] = c.toDataURL("image/png"));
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
// Zapis: { bestT, lastT, bestN, lastN } — najkrótszy czas i najmniej ruchów.
function puzzleRecords() {
    try {
        const r = JSON.parse(localStorage.getItem(PUZZLE_RECORDS) || "{}");
        return { bestT: r.bestT, lastT: r.lastT, bestN: r.bestN, lastN: r.lastN };
    } catch (_) {
        return {};
    }
}

// ── Start ────────────────────────────────────────────────────────
// Wołane z dotknięcia skorup / przycisku dostępności. Gdy piesek siedzi
// smutny przy naczyniu (aport), jego pozę zostawiamy — po wygranej wstaje
// i biegnie po piłkę (dishResume()), po ✕ dalej czeka.
function dishRepairStart() {
    const waiting = stage === "dish-sad";
    if (puzzleGame || !(casual() || waiting) || !dishMess?.shown || dishMess.room !== room) return;
    const art = puzzleArt(dishMess.idx),
        g = (puzzleGame = { idx: dishMess.idx, art, waiting, tiles: puzzleShuffled(), els: [], moves: 0, ms: 0, t0: 0, tick: 0, over: false });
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
    $(".puzzleFull").hidden = true;
    $("#puzzleWinPopup").hidden = true;
}

// ✕ / koniec czasu: naczynie zostaje rozbite. Smutny piesek dalej czeka.
function puzzleLeave() {
    const g = puzzleGame;
    if (!g) return;
    puzzleStop();
    if (g.waiting && stage === "dish-sad") return;
    const grace = clock + 4000 + Math.random() * 2500;
    nextMoleSpawn = Math.max(nextMoleSpawn, grace);
    nextAmbientSpawn = Math.max(nextAmbientSpawn, grace);
    nextButterfly = Math.max(nextButterfly, grace);
    nextHedgehogSpawn = Math.max(nextHedgehogSpawn, grace);
    idle(16);
}
$(".puzzleClose").onclick = () => puzzleLeave();

// ── Karta końcowa ────────────────────────────────────────────────
function puzzleWinShow() {
    const g = puzzleGame;
    if (!g) return;
    const R = puzzleRecords(),
        time = Math.round(g.ms),
        recT = R.bestT !== undefined && time < R.bestT,
        recN = R.bestN !== undefined && g.moves < R.bestN,
        prev = R.lastT !== undefined ? "Poprzednio: " + pairsFmt(R.lastT) + " · " + puzzleMovesTxt(R.lastN) : "";
    if (R.bestT === undefined || time < R.bestT) R.bestT = time;
    if (R.bestN === undefined || g.moves < R.bestN) R.bestN = g.moves;
    R.lastT = time;
    R.lastN = g.moves;
    try {
        localStorage.setItem(PUZZLE_RECORDS, JSON.stringify(R));
    } catch (_) {}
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
        const grace = clock + 4000 + Math.random() * 2500;
        nextMoleSpawn = Math.max(nextMoleSpawn, grace);
        nextAmbientSpawn = Math.max(nextAmbientSpawn, grace);
        nextButterfly = Math.max(nextButterfly, grace);
        nextHedgehogSpawn = Math.max(nextHedgehogSpawn, grace);
        idle(16);
        dishFixed(false);
        return;
    }
    // aport: naczynie naprawione — piesek wstaje, łapie piłkę i wraca
    dishFixed(true);
    dishResume();
};
