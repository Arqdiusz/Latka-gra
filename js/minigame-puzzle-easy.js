"use strict";
// ═══════════════════════════════════════════════════════════════
// PUZZLE ŁATWE (v0.8.263, zmiany v0.8.264–265) — klasyczne układanki z wypustkami: 4 (2×2), 9 (3×3) albo 16 (4×4)
// kawałków. Plansza to RÓWNA SIATKA N×N prostych linii (v0.8.265) — bez obrazka i bez kształtów
// kawałków, więc miejsce trzeba rozpoznać samemu; wzór pokazuje przycisk „Podgląd” z lupką nad planszą.
// Wszystkie nieułożone kawałki są w PULI w losowej kolejności (miks z całego obrazka). Na belce
// u dołu (szuflada, bez przewijania) leży RĘKA: do 3 kawałków (przy 4 kawałkach 2). Dziecko łapie
// kawałek palcem i przeciąga na planszę; trafiony wskakuje na miejsce, chybiony wraca na belkę (bez
// kary — liczy się tylko czas). Gdy belka się opróżni, po chwili wjeżdżają następne z puli. Belka
// „Dobierz kawałki” pod szufladą: wolne miejsca dostają nowe kawałki z puli, a pełna belka dostaje
// nową rękę (stare wracają do puli).
// Wczytywany PO minigame-puzzle.js, który woła pzBegin()/pzStop() z puzzleBegin()/puzzleStop();
// ten sam stan (`puzzleGame`, kind "jig"), ten sam zegar, karta wygranej i rekordy.
// Ruchy na belce: pociągnięcie kawałka w dowolną stronę o ≥ 10 px chwyta go (belka się nie przewija).
// Kształt kawałków (pzSigns/pzEdge): wypustki i wcięcia na przemian jak na wzorze od autora gry.
// ═══════════════════════════════════════════════════════════════

const PZ_LEVELS = [2, 3, 4], // N (plansza N×N) dla poziomów łatwych: 4, 9, 16 kawałków
    PZ_M = 0.38, // pole wokół komórki (w jej wielkościach) na wypustki — tyle dodaje się do canvasu kawałka
    PZ_SLOT = 120, // bok kafelka kawałka na belce (px układu gry)
    PZ_LIFT = 0.55, // o ile (w komórkach) kawałek jest uniesiony nad palec, żeby go nie zasłaniał
    PZ_SNAP = 0.62; // promień przyciągania do właściwego miejsca (w komórkach)

// Znaki krawędzi komórki (r, c) planszy N×N: [góra, prawa, dół, lewa]; +1 = wypustka na zewnątrz,
// −1 = wcięcie, 0 = prosta krawędź obrazka. Sąsiedzi mają krawędź przeciwnego znaku (pasują do siebie).
function pzSigns(N, r, c) {
    const v = (rr, cc) => ((rr + cc) & 1 ? -1 : 1), // prawa krawędź komórki
        h = (rr, cc) => ((rr + cc) & 1 ? 1 : -1); // dolna krawędź komórki
    return [r === 0 ? 0 : -h(r - 1, c), c === N - 1 ? 0 : v(r, c), r === N - 1 ? 0 : h(r, c), c === 0 ? 0 : -v(r, c - 1)];
}
// Jedna krawędź od (x0,y0) w kierunku (ux,uy) o długości 1; (nx,ny) = wektor „na zewnątrz” kawałka.
// Wypustka: szyjka + okrągła główka, symetryczna względem środka krawędzi.
function pzEdge(ctx, x0, y0, ux, uy, nx, ny, s) {
    if (!s) return ctx.lineTo(x0 + ux, y0 + uy);
    const P = (u, v) => [x0 + ux * u + nx * s * v, y0 + uy * u + ny * s * v],
        L = (u, v) => ctx.lineTo(...P(u, v)),
        B = (a, b, c, d, e, f) => ctx.bezierCurveTo(...P(a, b), ...P(c, d), ...P(e, f)),
        cy = 0.2,
        rad = 0.13,
        nw = 0.06,
        dy = Math.sqrt(rad * rad - nw * nw),
        a0 = Math.atan2(-dy, -nw),
        a1 = Math.atan2(-dy, nw) - 2 * Math.PI,
        steps = 26;
    L(0.36, 0);
    B(0.42, 0, 0.44, 0.03, 0.5 - nw, cy - dy);
    for (let i = 1; i <= steps; i++) {
        const a = a0 + ((a1 - a0) * i) / steps;
        L(0.5 + rad * Math.cos(a), cy + rad * Math.sin(a));
    }
    B(0.56, 0.03, 0.58, 0, 0.64, 0);
    L(1, 0);
}
// Zarys kawałka w układzie „1 = bok komórki”, komórka w (0,0)–(1,1)
function pzPath(ctx, sg) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    pzEdge(ctx, 0, 0, 1, 0, 0, -1, sg[0]);
    pzEdge(ctx, 1, 0, 0, 1, 1, 0, sg[1]);
    pzEdge(ctx, 1, 1, -1, 0, 0, 1, sg[2]);
    pzEdge(ctx, 0, 1, 0, -1, -1, 0, sg[3]);
    ctx.closePath();
}

// Kawałek (r, c): canvas z wyciętym obrazkiem, cienką ciemną kreską i jasnym brzegiem od środka
function pzMakePiece(img, N, r, c, cellPx) {
    const size = Math.ceil((1 + 2 * PZ_M) * cellPx),
        cv = document.createElement("canvas"),
        g = cv.getContext("2d"),
        sg = pzSigns(N, r, c);
    cv.width = cv.height = size;
    g.setTransform(cellPx, 0, 0, cellPx, PZ_M * cellPx, PZ_M * cellPx);
    g.lineJoin = "round";
    pzPath(g, sg);
    g.save();
    g.clip();
    g.drawImage(img, -c, -r, N, N);
    pzPath(g, sg);
    g.strokeStyle = "rgba(255,255,255,0.5)";
    g.lineWidth = 7 / cellPx;
    g.stroke();
    g.restore();
    pzPath(g, sg);
    g.strokeStyle = "rgba(70,40,15,0.6)";
    g.lineWidth = 2.4 / cellPx;
    g.stroke();
    return cv;
}
function pzClone(src) {
    const cv = document.createElement("canvas");
    cv.width = src.width;
    cv.height = src.height;
    cv.getContext("2d").drawImage(src, 0, 0);
    return cv;
}
// Plansza: równa siatka N×N prostych linii (bez obrazka i bez kształtów kawałków) — tyle pól,
// ile kawałków; zewnętrzną krawędź robi ramka planszy.
function pzDrawLines(cv, N, px) {
    const g = cv.getContext("2d");
    cv.width = cv.height = px;
    g.strokeStyle = "rgba(110,75,35,0.5)";
    g.lineWidth = Math.max(3, px * 0.008);
    g.lineCap = "round";
    g.beginPath();
    for (let i = 1; i < N; i++) {
        const t = (px * i) / N;
        g.moveTo(t, 0);
        g.lineTo(t, px);
        g.moveTo(0, t);
        g.lineTo(px, t);
    }
    g.stroke();
}
// Ile kawałków mieści belka (bez przewijania): 3, a przy 4 kawałkach 2
const pzHand = (N) => (N === 2 ? 2 : 3);

// Skala układu gry (#game ma transform: scale): piksele ekranu na piksele układu
const pzK = () => {
    const o = $(".puzzleFull");
    return o.offsetWidth ? o.getBoundingClientRect().width / o.offsetWidth : 1;
};
const pzShuffle = (a) => {
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
};

// ── Start planszy ────────────────────────────────────────────────
// Wołane z puzzleBegin() PO odsłonięciu nakładki (potrzebne są rozmiary planszy).
function pzBegin(g) {
    const N = g.n,
        img = puzzleImgs[g.pic.id],
        grid = $(".pzGrid"),
        gw = grid.clientWidth || 334,
        cellPx = Math.max(32, Math.min(Math.round((gw * 2) / N), Math.floor(img.naturalWidth / N)));
    $(".puzzleFull").classList.add("easy");
    $(".pzEasy").hidden = false;
    $(".pzBoard").classList.remove("solved");
    $(".pzWhole").classList.remove("on");
    $(".pzWhole").style.backgroundImage = `url(${g.art})`;
    $(".pzPeek").style.backgroundImage = `url(${g.art})`; // miniatura przycisku „Podgląd”
    $(".pzPreviewImg").src = g.art;
    $(".pzPreview").hidden = true;
    grid.querySelectorAll(".pzPiece").forEach((e) => e.remove());
    pzDrawLines($(".pzLines"), N, Math.round(gw * 2));
    $(".pzBeltIn").innerHTML = "";
    $(".pzDrag").innerHTML = "";
    // rozmiar kafelków na belce: H kawałków mieści się bez przewijania (belka ma stałą szerokość)
    const H = pzHand(N),
        bw = $(".pzBelt").clientWidth || 280,
        slot = Math.max(54, Math.min(120, Math.floor((bw - 12 - 4 * (H - 1)) / H)));
    $(".pzEasy").style.setProperty("--pzs", slot + "px");
    $(".pzEasy").style.setProperty("--pzt", Math.min(120, slot + 30) + "px");
    g.cv = [];
    for (let id = 0; id < N * N; id++) g.cv[id] = pzMakePiece(img, N, Math.floor(id / N), id % N, cellPx);
    // pula = wszystkie nieułożone kawałki, które nie leżą na belce (losowa kolejność = miks z całego obrazka)
    g.pile = pzShuffle(Array.from({ length: N * N }, (_, i) => i));
    g.hand = [];
    g.placed = 0;
    g.left = 0;
    g.drag = null;
    g.press = null;
    pzSetBelt(g, g.pile.splice(0, H), true);
}
function pzMakeSlot(g, id) {
    const slot = document.createElement("div"),
        th = pzClone(g.cv[id]);
    slot.className = "pzSlot";
    th.className = "pzThumb";
    th.dataset.id = id;
    slot.appendChild(th);
    return slot;
}
// Belka: ręka = kawałki leżące na belce (do 3); nowa ręka „wjeżdża” z prawej
function pzSetBelt(g, ids, slide) {
    const inner = $(".pzBeltIn");
    inner.innerHTML = "";
    for (const id of ids) inner.appendChild(pzMakeSlot(g, id));
    g.hand = ids.slice();
    g.left = ids.length;
    if (slide) {
        inner.classList.remove("in");
        void inner.offsetWidth;
        inner.classList.add("in");
    }
    pzDealUi(g);
}
// Przycisk „Dobierz”: aktywny, gdy w puli są jeszcze kawałki; świeci się, gdy na belce są wolne miejsca
function pzDealUi(g) {
    const b = $(".pzDeal");
    b.disabled = !!g.over || !g.pile.length;
    b.classList.toggle("ready", !b.disabled && g.hand.length < pzHand(g.n));
}
// „Dobierz”: wolne miejsca na belce dostają nowe losowe kawałki z puli; gdy belka jest pełna,
// dostaje całkiem nową rękę (stare kawałki wracają do puli, więc jeszcze się pojawią).
function pzDealTap() {
    const g = puzzleGame;
    if (!g || g.kind !== "jig" || g.over || g.drag || g.press || !$(".pzPreview").hidden || !g.pile.length) return;
    const H = pzHand(g.n);
    if (g.hand.length < H) {
        const add = g.pile.splice(0, H - g.hand.length);
        for (const id of add) {
            const slot = pzMakeSlot(g, id);
            slot.classList.add("pop");
            $(".pzBeltIn").appendChild(slot);
        }
        g.hand.push(...add);
        g.left = g.hand.length;
    } else {
        const old = pzShuffle(g.hand.slice()),
            ids = g.pile.splice(0, H);
        while (ids.length < H) ids.push(old.shift());
        g.pile.push(...old);
        pzSetBelt(g, ids, true);
    }
    sfx("flip");
    pzDealUi(g);
}
$(".pzDeal").onclick = pzDealTap;

// ── Chwytanie i przeciąganie ─────────────────────────────────────
function pzBeltDown(e) {
    const g = puzzleGame;
    if (!g || g.kind !== "jig" || g.over || g.drag || g.press || !$(".pzPreview").hidden) return;
    const slot = e.target.closest?.(".pzSlot"),
        th = slot && !slot.classList.contains("gone") ? slot.querySelector(".pzThumb") : null;
    g.press = { id: th ? +th.dataset.id : -1, th, x0: e.clientX, y0: e.clientY, mode: "", pid: e.pointerId };
    window.addEventListener("pointermove", pzMove);
    window.addEventListener("pointerup", pzUp);
    window.addEventListener("pointercancel", pzUp);
}
function pzMove(e) {
    const g = puzzleGame,
        p = g?.press;
    if (!p || e.pointerId !== p.pid) return;
    if (g.drag) return pzDragMove(g, e);
    // belka się nie przewija: kawałek można chwycić i pociągnąć w dowolną stronę
    if (!p.mode && p.id >= 0 && Math.hypot(e.clientX - p.x0, e.clientY - p.y0) > 10 * pzK()) {
        p.mode = "drag";
        pzDragStart(g, e);
    }
}
function pzUp(e) {
    const g = puzzleGame,
        p = g?.press;
    if (p && e && e.pointerId !== p.pid) return;
    window.removeEventListener("pointermove", pzMove);
    window.removeEventListener("pointerup", pzUp);
    window.removeEventListener("pointercancel", pzUp);
    if (!g) return;
    g.press = null;
    if (g.drag) pzDrop(g, e && e.type === "pointercancel");
}
// Rozmiary w układzie gry: bok komórki planszy i bok canvasu kawałka (z polem na wypustki)
const pzCell = (g) => $(".pzGrid").clientWidth / g.n,
    pzBox = (g) => (1 + 2 * PZ_M) * pzCell(g);

function pzDragStart(g, e) {
    const id = g.press.id,
        el = pzClone(g.cv[id]),
        box = pzBox(g);
    el.className = "pzPiece drag";
    el.style.width = el.style.height = box + "px";
    $(".pzDrag").appendChild(el);
    g.press.th.classList.add("lifted");
    g.drag = { id, el, th: g.press.th, cx: 0, cy: 0 };
    if (!g.t0) puzzleTimerStart(g);
    sfx("flip");
    pzDragMove(g, e);
}
function pzDragMove(g, e) {
    const d = g.drag,
        k = pzK(),
        o = $(".puzzleFull").getBoundingClientRect(),
        box = pzBox(g),
        cell = pzCell(g);
    d.cx = (e.clientX - o.left) / k;
    d.cy = (e.clientY - o.top) / k - PZ_LIFT * cell;
    d.el.style.left = d.cx - box / 2 + "px";
    d.el.style.top = d.cy - box / 2 + "px";
    d.el.classList.toggle("near", pzDist(g, d) < cell * PZ_SNAP * k);
}
// Odległość środka kawałka od środka jego miejsca (w pikselach ekranu)
function pzDist(g, d) {
    const k = pzK(),
        o = $(".puzzleFull").getBoundingClientRect(),
        gr = $(".pzGrid").getBoundingClientRect(),
        cell = gr.width / g.n,
        r = Math.floor(d.id / g.n),
        c = d.id % g.n;
    return Math.hypot(o.left + d.cx * k - (gr.left + (c + 0.5) * cell), o.top + d.cy * k - (gr.top + (r + 0.5) * cell));
}
function pzDrop(g, cancelled) {
    const d = g.drag,
        k = pzK(),
        cell = pzCell(g),
        box = pzBox(g),
        o = $(".puzzleFull").getBoundingClientRect(),
        gr = $(".pzGrid").getBoundingClientRect();
    g.drag = null;
    const N = g.n,
        r = Math.floor(d.id / N),
        c = d.id % N,
        hit = !cancelled && pzDist(g, { ...d }) < cell * PZ_SNAP * k;
    d.el.classList.remove("near");
    d.el.style.transition = "left .12s ease-out, top .12s ease-out, transform .22s ease-out, opacity .22s";
    if (hit) {
        // wskakuje na swoje miejsce
        d.el.style.left = (gr.left - o.left) / k + (c + 0.5) * cell - box / 2 + "px";
        d.el.style.top = (gr.top - o.top) / k + (r + 0.5) * cell - box / 2 + "px";
        sfx("good");
        g.placed++;
        g.hand = g.hand.filter((x) => x !== d.id);
        g.left = g.hand.length;
        const slot = d.th.parentElement;
        slot.classList.add("gone");
        setTimeout(() => slot.remove(), 320);
        setTimeout(() => {
            if (puzzleGame !== g) return;
            // z warstwy przeciągania na planszę: pozycja i rozmiar w % planszy (skaluje się razem z nią)
            const el = d.el;
            el.style.transition = "none";
            el.className = "pzPiece placed";
            el.style.width = el.style.height = ((1 + 2 * PZ_M) / N) * 100 + "%";
            el.style.left = ((c - PZ_M) / N) * 100 + "%";
            el.style.top = ((r - PZ_M) / N) * 100 + "%";
            $(".pzGrid").appendChild(el);
        }, 130);
        if (g.placed === N * N) return pzFinish(g);
        pzDealUi(g);
        if (g.left === 0) {
            // pusta belka: po chwili wjeżdżają następne kawałki (chyba że gracz już sam je dobrał)
            sfx("pair");
            setTimeout(() => {
                if (puzzleGame !== g || g.over || g.hand.length) return;
                pzSetBelt(g, g.pile.splice(0, pzHand(g.n)), true);
            }, 650);
        }
    } else {
        // chybiony: wraca na belkę (mała kara dźwiękiem, żadnych punktów karnych)
        const tr = d.th.getBoundingClientRect(),
            s = tr.width / k / box;
        d.el.style.left = (tr.left - o.left) / k + tr.width / k / 2 - box / 2 + "px";
        d.el.style.top = (tr.top - o.top) / k + tr.height / k / 2 - box / 2 + "px";
        d.el.style.transform = `scale(${s})`;
        if (!cancelled) sfx("miss");
        setTimeout(() => {
            d.el.remove();
            d.th.classList.remove("lifted");
        }, 230);
    }
}
function pzFinish(g) {
    g.over = true;
    pzDealUi(g);
    g.ms = performance.now() - g.t0;
    clearInterval(g.tick);
    puzzleHud();
    sfx("pair");
    // szwy znikają: cały obrazek „zrasta się” nad kawałkami
    setTimeout(() => {
        if (puzzleGame !== g) return;
        $(".pzBoard").classList.add("solved");
        $(".pzWhole").classList.add("on");
    }, 350);
    setTimeout(() => puzzleGame === g && puzzleWinShow(), 1300);
}

// Sprzątanie (puzzleStop / nowa gra): nasłuchy okna, warstwa przeciągania, belka
function pzStop() {
    window.removeEventListener("pointermove", pzMove);
    window.removeEventListener("pointerup", pzUp);
    window.removeEventListener("pointercancel", pzUp);
    const g = puzzleGame;
    if (g) {
        g.press = null;
        g.drag = null;
    }
    $(".pzDrag").innerHTML = "";
    $(".pzPreview").hidden = true;
    $(".pzEasy").hidden = true;
    $(".puzzleFull").classList.remove("easy");
}
// „Podgląd”: miniatura oryginału z lupką obok czasu; dotknięcie pokazuje wzór w dużym formacie
// (czas płynie dalej), dotknięcie gdziekolwiek zamyka. Nie otwiera się w trakcie przeciągania.
$(".pzPeek").onclick = () => {
    const g = puzzleGame;
    if (!g || g.kind !== "jig" || g.over || g.drag) return;
    $(".pzPreview").hidden = false;
    sfx("flip");
};
$(".pzPreview").onclick = () => {
    $(".pzPreview").hidden = true;
    sfx("flip");
};
$(".pzBelt").addEventListener("pointerdown", pzBeltDown);
$(".pzBelt").addEventListener("dragstart", (e) => e.preventDefault());

// ── Ikony poziomów (wybór poziomu) ───────────────────────────────
// Mała plansza N×N z kolorowymi kawałkami o tych samych kształtach (n = "s" → przesuwanka 3×3)
function pzLevelIcon(cv, n) {
    const g = cv.getContext("2d"),
        S = cv.width;
    g.clearRect(0, 0, S, S);
    if (n === "s") {
        const gap = S * 0.04,
            cell = (S * 0.92 - gap * 2) / 3;
        for (let i = 0; i < 9; i++) {
            if (i === 8) continue;
            const x = S * 0.04 + (i % 3) * (cell + gap),
                y = S * 0.04 + Math.floor(i / 3) * (cell + gap);
            g.fillStyle = PUZZLE_ICON_COLORS[i % PUZZLE_ICON_COLORS.length];
            g.beginPath();
            g.roundRect(x, y, cell, cell, S * 0.05);
            g.fill();
            g.strokeStyle = "#fff";
            g.lineWidth = S * 0.025;
            g.stroke();
        }
        return;
    }
    // wypustki wchodzą w sąsiednie komórki, więc całość mieści się w kwadracie N×N
    const k = (S * 0.92) / n,
        off = (S - n * k) / 2;
    for (let r = 0; r < n; r++)
        for (let c = 0; c < n; c++) {
            g.save();
            g.setTransform(k, 0, 0, k, off + c * k, off + r * k);
            pzPath(g, pzSigns(n, r, c));
            g.fillStyle = PUZZLE_ICON_COLORS[(r * n + c) % PUZZLE_ICON_COLORS.length];
            g.fill();
            g.lineJoin = "round";
            g.strokeStyle = "#fff";
            g.lineWidth = 2.2 / k;
            g.stroke();
            g.restore();
        }
}
