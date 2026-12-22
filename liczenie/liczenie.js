"use strict";
// ═══════════════════════════════════════════════════════════════
// WESOŁE LICZENIE — osobna gra: dodawanie, odejmowanie, „czego brakuje”.
// • Zadania dobiera gra (jak „Liczymy kostki” w Łatce): każda umiejętność ma
//   własny poziom, rośnie po 4 dobrych z rzędu, spada po 2 złych w ostatnich 3,
//   ~20% wyzwań o stopień wyżej, ~25% powtórek pomyłek. Odejmowanie i „czego
//   brakuje” odblokowują się same (okienko „Nowość”).
// • Uczymy się razem: stuknięcie owocka liczy go na głos; po 2 pomyłkach gra
//   liczy razem z dzieckiem, po 3 podpowiada cyfrę. Bez kar.
// • Każde zadanie w innym świecie (sad, cukiernia, lodziarnia, piknik, łąka
//   z motylkami). Za zadanie gwiazdki: niebieskie (słabsze) i złote.
//   5 niebieskich = złota, 10 złotych = różowa (zamiana sama, z animacją).
// • Stopniowe zasłanianie (działania do 10, osobno + i −). Dziecko zawsze
//   wpisuje wszystkie 3 liczby. Etap 1 — wszystko widać; 2 — po wpisaniu a i b
//   „Popatrz i zapamiętaj”, potem chmurka nad wszystkim. Awans po 3 dobrych
//   z rzędu, cofnięcie po 2 słabszych z ostatnich 3.
// • Rodzic (kłódka na ekranie startowym → mnożenie): działania, poziom,
//   zakres do 20, długość rundy, głos, dźwięki, postępy, reset.
// ═══════════════════════════════════════════════════════════════
(() => {
    const EMBED = window.parent !== window && /[?&]embed=1/.test(location.search),
        PARENT_ORIGIN = location.origin && location.origin !== "null" ? location.origin : "*";
    const $ = (s, r = document) => r.querySelector(s),
        $$ = (s, r = document) => [...r.querySelectorAll(s)],
        rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
        pick = (a) => a[Math.floor(Math.random() * a.length)],
        wait = (ms) => new Promise((r) => setTimeout(r, ms)),
        shuffle = (a) => {
            a = a.slice();
            for (let i = a.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [a[i], a[j]] = [a[j], a[i]];
            }
            return a;
        };

    // ── Grafiki (wyłącznie zasoby z katalogu liczenie/ + inline SVG) ──
    const ICON_SVG = {
        lock: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="#ffd23f" stroke="#7a4300"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="#7a4300"/><circle cx="12" cy="16" r="1.4" fill="#7a4300" stroke="none"/></svg>',
        home: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="#6a4a2b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11.2 12 4l8.5 7.2" fill="#e86a4a"/><path d="M6 10.5V19a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19v-8.5" fill="#fff3d6"/><path d="M10 20.5v-5a2 2 0 0 1 4 0v5" fill="#b97a45"/></svg>',
        sound: '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="#2f6fb8" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h4l5-4v13l-5-4H4z" fill="#86c8ff"/><path d="M16.5 9a4.5 4.5 0 0 1 0 6"/><path d="M19.2 6.5a8 8 0 0 1 0 11"/></svg>',
    };
    function icon(name, size, el) {
        el = el || document.createElement("i");
        el.classList.add("spr");
        el.style.width = el.style.height = size + "px";
        el.innerHTML = ICON_SVG[name] || "";
        return el;
    }
    // Gwiazdki: pucołowate, błyszczące (SVG z gradientem i połyskiem). b — niebieska, g — złota, p — różowa
    const STAR_PAL = {
        b: ["#e6f4ff", "#86c8ff", "#3d8ef0", "#1f5fc0", "#123a7a"],
        g: ["#fff6b8", "#ffd94a", "#f5b400", "#c97f00", "#7a4300"],
        p: ["#ffe6f2", "#ff9fcb", "#ff5fa2", "#cf3577", "#7e1846"],
    };
    const starPts = (R, r) =>
        Array.from({ length: 10 }, (_, i) => {
            const a = ((-90 + i * 36) * Math.PI) / 180,
                q = i % 2 ? r : R;
            return (50 + Math.cos(a) * q).toFixed(1) + "," + (54 + Math.sin(a) * q).toFixed(1);
        }).join(" ");
    const STAR_O = starPts(44, 21),
        STAR_I = starPts(30, 14);
    let starUid = 0;
    function starSvg(c) {
        const [hi, li, ba, da, rim] = STAR_PAL[c],
            id = "st" + ++starUid;
        return (
            '<svg viewBox="0 0 100 100" width="100%" height="100%" style="overflow:visible">' +
            '<defs><radialGradient id="' + id + '" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="' + hi + '"/><stop offset=".28" stop-color="' + li + '"/><stop offset=".68" stop-color="' + ba + '"/><stop offset="1" stop-color="' + da + '"/></radialGradient>' +
            '<linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
            '<polygon points="' + STAR_O + '" fill="' + rim + '" stroke="' + rim + '" stroke-width="14" stroke-linejoin="round" transform="translate(0 4)" opacity=".35"/>' +
            '<polygon points="' + STAR_O + '" fill="' + rim + '" stroke="' + rim + '" stroke-width="14" stroke-linejoin="round"/>' +
            '<polygon points="' + STAR_O + '" fill="url(#' + id + ')" stroke="url(#' + id + ')" stroke-width="7" stroke-linejoin="round"/>' +
            '<polygon points="' + STAR_I + '" fill="none" stroke="' + da + '" stroke-opacity=".35" stroke-width="3" stroke-linejoin="round"/>' +
            '<ellipse cx="38" cy="37" rx="15" ry="9" fill="url(#' + id + 's)" transform="rotate(-28 38 37)"/>' +
            '<circle cx="62" cy="31" r="3.2" fill="#fff" opacity=".9"/></svg>'
        );
    }
    function mkStar(c, size) {
        const e = document.createElement("i");
        e.className = "gst gst-" + c;
        e.style.width = e.style.height = size + "px";
        e.innerHTML = starSvg(c);
        return e;
    }
    const goldStar = (size) => mkStar("g", size),
        pinkStar = (size) => mkStar("p", size),
        blueStar = (size) => mkStar("b", size);
    // element planszy: wyłącznie lokalne arkusze ze sklepu (liczenie/assets/sklep)
    const shopById = (id) => SHOP_ALL.find((it) => it.id === id);
    function thing(t, size) {
        return shopSpr(t.sh, size);
    }
    // przedmiot ze sklepu jako kafelek planszy (arkusz: 1 rząd komórek 64 px)
    function shopSpr(it, size) {
        const e = document.createElement("i");
        e.className = "spr";
        e.style.width = e.style.height = size + "px";
        e.style.backgroundImage = "url(" + it.b.sheet + ")";
        e.style.backgroundSize = (it.b.sheetLength || it.b.items.length) * size + "px " + size + "px";
        e.style.backgroundPosition = -it.i * size + "px 0";
        return e;
    }
    // Kupione w sklepie rzeczy na planszach: świeżo kupione częściej.
    // D.own[id].at = numer zadania przy zakupie, .n = ile razy już było na planszy.
    // Nowy przedmiot (n = 0) trafia na najbliższą planszę; potem waga maleje o połowę co 8 zadań (min. 1).
    const NO_COUNT = new Set(["klapki"]); // klapki wycofane; pomijamy też ich wpisy w starych zapisach
    function ownItems() {
        return SHOP_ALL.filter((it) => !it.kbd && !it.b.old && !NO_COUNT.has(it.id) && D.own[it.id]); // stare biomy (64 rzeczy) nie wracają na plansze
    }
    function ownWeight(it) {
        const o = D.own[it.id],
            age = o.at === undefined ? 99 : Math.max(0, D.tasks - o.at);
        return 1 + 8 * Math.pow(0.5, age / 8);
    }
    function ownPick(list, avoid) {
        list = list.filter((it) => !avoid.includes(it.id));
        if (!list.length) return null;
        const fresh = list.filter((it) => !D.own[it.id].n);
        if (fresh.length) return fresh.sort((a, b) => (D.own[b.id].at || 0) - (D.own[a.id].at || 0))[0];
        let sum = 0;
        const w = list.map((it) => (sum += ownWeight(it)));
        const r = Math.random() * sum;
        return list[w.findIndex((x) => x > r)];
    }
    function mixOwn(pair, t) {
        const own = ownItems();
        if (!own.length) return pair;
        const fresh = own.some((it) => !D.own[it.id].n),
            recent = own.some((it) => ownWeight(it) > 3);
        // szansa na kupioną rzecz: nowa — zawsze, świeża — 75%, potem 35–60% (rośnie z kolekcją)
        const p = fresh ? 1 : recent ? 0.75 : Math.min(0.6, 0.3 + 0.04 * own.length);
        if (Math.random() >= p) return pair;
        const avoid = G.lastOwn || [],
            a = ownPick(own, avoid) || ownPick(own, []);
        const out = pair.slice();
        if (t.op === "-") {
            // Przy odejmowaniu jest jedna ikona: pokaż kupiony przedmiot po lewej.
            out[0] = { sh: a };
        } else {
            // v1.117: obie ikony są kupione. Pierwsza wyznacza tło; druga to inna kupiona rzecz
            // (pomijamy świeże zakupy, które jeszcze nie miały swojej planszy); gdy nie ma innej, druga = ta sama.
            const companions = own.filter((it) => it.id !== a.id && D.own[it.id].n);
            out[0] = { sh: a };
            out[1] = { sh: companions.length ? pick(companions) : a };
        }
        const used = [a.id];
        used.forEach((id) => (D.own[id].n = (D.own[id].n || 0) + 1));
        G.lastOwn = used;
        store();
        return out;
    }

    // ── Karty biomów (v1.26): przedmiot trzyma swój biom, tło to losowa z 3 kart tego biomu ──
    const CARD_N = 3;
    const CARD_JPG = {}; // (gospodarstwo na SVG od v1.96)
    const CARD_SVG = { podwoda: 1, las: 1, plaza: 1, nawodzie: 1, powietrze: 1, boisko: 1, zima: 1, wies: 1, kosmos: 1, slodycze: 1, safari: 1, pupile: 1, gospodarstwo: 1, dinozaury: 1, ptaki: 1, woda: 1 }; // tła w SVG
    const cardExt = (b) => (CARD_SVG[b] ? ".svg?v=2" : CARD_JPG[b] ? ".jpg?v=2" : ".png?v=1");
    function cardFor(things) {
        const s = things.find((x) => x && x.sh);
        if (!s) return null;
        const b = s.sh.b.card || s.sh.b.id;
        let n = 1 + Math.floor(Math.random() * CARD_N);
        if (G.lastCard === b + n) n = (n % CARD_N) + 1;
        G.lastCard = b + n;
        return { b, n };
    }

    // ── Światy (każde zadanie w innym, grafiki z liczenie/assets/sklep) ──
    const WORLDS = [
        { id: "sad", items: () => [{ sh: shopById("n_jablko") }, { sh: shopById("n_gruszka") }] },
        { id: "cuk", items: () => [{ sh: shopById("s_lizak") }, { sh: shopById("s_cukierek") }] },
        { id: "lody", items: () => [{ sh: shopById("s_rozek") }, { sh: shopById("s_ciastko") }] },
        { id: "piknik", items: () => [{ sh: shopById("n_arbuzik") }, { sh: shopById("n_winogrono") }] },
        {
            id: "laka",
            items: () => {
                const [a, b] = shuffle(["z_motylek", "z_biedronka", "z_pszczola", "z_wazka"]);
                return [{ sh: shopById(a) }, { sh: shopById(b) }];
            },
        },
    ];

    // ── Dźwięki (syntezator, bez plików) ────────────────────────────
    let AC = null;
    function tone(freq, dur, type = "sine", vol = 0.14, delay = 0, slide = 0) {
        if (!cfg.sound) return;
        try {
            AC = AC || new (window.AudioContext || window.webkitAudioContext)();
            if (AC.state === "suspended") AC.resume();
            const t = AC.currentTime + delay,
                o = AC.createOscillator(),
                g = AC.createGain();
            o.type = type;
            o.frequency.setValueAtTime(freq, t);
            if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o.connect(g).connect(AC.destination);
            o.start(t);
            o.stop(t + dur + 0.05);
        } catch (e) {}
    }
    const sfx = {
        key: () => tone(660, 0.07, "triangle", 0.08),
        tick: (n) => tone(392 * Math.pow(2, Math.min(n, 20) / 12), 0.16, "triangle", 0.13),
        good: () => [523, 659, 784].forEach((f, i) => tone(f, 0.18, "triangle", 0.12, i * 0.08)),
        miss: () => tone(300, 0.28, "sine", 0.1, 0, 0.7),
        poof: () => tone(900, 0.22, "sine", 0.08, 0, 0.4),
        fly: () => tone(500, 0.35, "triangle", 0.07, 0, 2),
        magic: () => [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, 0.12, "sine", 0.06, i * 0.05)),
        win: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i === 5 ? 0.5 : 0.16, "triangle", 0.13, i * 0.11)),
    };

    // ── Głos (synteza mowy, po polsku) ──────────────────────────────
    // v1.21: lista polskich głosów, wybór u rodzica (cfg.vpick = voiceURI, "" = sam).
    // Sam wybiera najpierw ładne głosy „sieciowe” (Android/Chrome ma ten sam głos też
    // w wersji lokalnej, która brzmi robotycznie), potem znane żeńskie, na końcu lokalne.
    let plVoice = null,
        plVoices = [],
        vPick = "";
    const vScore = (v) =>
        (v.localService === false ? 40 : 0) +
        (/network|online|natural|neural|enhanced|premium|wavenet/i.test(v.name + " " + v.voiceURI) ? 30 : 0) +
        (/zosia|ewa|paulina|agnieszka|maja|female|google/i.test(v.name) ? 10 : 0) +
        (/-local|compact|espeak/i.test(v.name + " " + v.voiceURI) ? -30 : 0) +
        (v.default ? 2 : 0);
    function voices() {
        const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
        plVoices = vs.filter((v) => /^pl/i.test(v.lang)).sort((a, b) => vScore(b) - vScore(a));
        plVoice = (vPick && plVoices.find((v) => v.voiceURI === vPick)) || plVoices[0] || null;
    }
    // płeć z nazwy (Android: afb/oda — pani, bmg/jmk/zfg — pan; iPhone: Zosia/Krzysztof; Windows: Paulina/Adam)
    const vMale = (v) => !/female|kobie|zosia|ewa|paulina|agnieszka|maja|afb|oda/i.test(v.name + " " + v.voiceURI) && /\bmale|mężczy|krzysztof|adam|marek|jacek|jan\b|bmg|jmk|zfg/i.test(v.name + " " + v.voiceURI);
    const vLabel = (v) => (vMale(v) ? "♂ " : "") + v.name + (v.localService === false ? " · z internetu" : "");
    // v1.23: na zmianę pani i pan (zmiana przy każdym zadaniu); bez męskiego głosu — ten sam niżej
    let vTurn = 0;
    function vNow() {
        const base = plVoice;
        if (!cfg.vmix || !vTurn || !base) return { v: base, p: 1.15 };
        const male = vMale(base) ? null : plVoices.find(vMale);
        if (vMale(base)) return { v: plVoices.find((v) => !vMale(v)) || base, p: 1.15 };
        return male ? { v: male, p: 1.0 } : { v: base, p: 0.75 };
    }
    const RATE = { slow: 0.95, norm: 1.1, fast: 1.25 };
    if (window.speechSynthesis) {
        voices();
        speechSynthesis.onvoiceschanged = () => {
            voices();
            const p = document.querySelector(".parent");
            if (p && !p.hidden && typeof renderParent === "function") renderParent();
        };
    }
    // Liczby czytane zawsze słownie, w formie „jeden, dwa, trzy…” (syntezatory czytały
    // czasem „jedna”, „raz”, „pierwszy” albo cyframi po angielsku)
    const NUM_PL = ["zero", "jeden", "dwa", "trzy", "cztery", "pięć", "sześć", "siedem", "osiem", "dziewięć", "dziesięć", "jedenaście", "dwanaście", "trzynaście", "czternaście", "piętnaście", "szesnaście", "siedemnaście", "osiemnaście", "dziewiętnaście", "dwadzieścia"];
    const spoken = (text) => String(text).replace(/\d+/g, (n) => NUM_PL[+n] || n);
    // Własna kolejka lektora: przeglądarka dostaje zawsze tylko JEDNĄ wypowiedź naraz.
    // (Kolejka Chrome na Androidzie potrafi się zaciąć i lektor milknie na dobre;
    // speak() tuż po cancel() bywa gubione; po pełnym ekranie mowa bywa wstrzymana.)
    const SS = () => window.speechSynthesis;
    let sq = [], // teksty czekające w kolejce
        curU = null, // wypowiedź, którą teraz czyta przeglądarka
        curT = 0, // zabezpieczenie, gdyby przeglądarka nie zgłosiła końca
        cutWait = false, // krótka przerwa po cancel()
        gen = 0;
    const VS = { start: 0, err: "", ok: 0 }; // do „Testu głosu” u rodzica
    function speakNow(text, onEv) {
        const ss = SS(),
            my = ++gen,
            u = new SpeechSynthesisUtterance(text);
        u.lang = "pl-PL";
        const vn = vNow();
        if (vn.v) u.voice = vn.v;
        u.rate = RATE[cfg.vrate] || 1.1; // v1.23: szybciej (było 0,92)
        u.pitch = vn.p;
        curU = u;
        const next = () => {
            if (my !== gen || curU !== u) return;
            curU = null;
            clearTimeout(curT);
            if (sq.length) speakNow(sq.shift());
        };
        u.onstart = () => {
            VS.ok++;
            onEv && onEv("start");
        };
        u.onend = () => {
            onEv && onEv("end");
            next();
        };
        u.onerror = (e) => {
            VS.err = e.error || "?";
            onEv && onEv("error", e.error);
            next();
        };
        clearTimeout(curT);
        curT = setTimeout(() => {
            if (curU !== u) return;
            try {
                ss.cancel();
            } catch (e) {}
            next();
        }, 1500 + text.length * 90);
        try {
            if (ss.paused) ss.resume();
            ss.speak(u);
            ss.resume();
        } catch (e) {
            next();
        }
    }
    // v1.56: losowy wariant tekstu lektora, bez dwóch takich samych z rzędu dla tej samej listy
    const _vlast = new Map();
    function vary(list) {
        if (list.length < 2) return list[0];
        let t;
        do t = pick(list);
        while (t === _vlast.get(list));
        _vlast.set(list, t);
        return t;
    }
    const V_BRAK = (g) => [
        "Brakuje ci jeszcze " + g + ".",
        "Potrzebujesz jeszcze " + g + ".",
        "Do tej rzeczy brakuje " + g + ".",
        "Jeszcze trochę! Brakuje " + g + ".",
    ];
    const V_ZACH = {
        p: ["Za dziesięć złotych gwiazdek dostaniesz różową. Liczymy dalej!", "Różową dostaniesz za dziesięć złotych gwiazdek. Zbieramy dalej!", "Złote zbieraj w zadaniach, a będzie różowa. Do dzieła!"],
        b: ["Niebieskie dostajesz za zadania. Liczymy dalej!", "Rozwiąż jeszcze kilka zadań, a niebieskich będzie więcej!", "Za każde zadanie wpadnie niebieska gwiazdka. Do dzieła!"],
        g: ["Rozwiązuj zadania, a je zdobędziesz!", "Zdobywaj złote w zadaniach. Dasz radę!", "Jeszcze kilka zadań i będą złote gwiazdki!"],
    };
    const V_WYMIANA = ["Masz złotą gwiazdkę? Zapłać nią, a reszta wróci do ciebie!", "Stuknij złotą gwiazdkę, a pęknie na pięć niebieskich."];
    const V_WYM_PORTFEL = "Jedna złota gwiazdka to pięć niebieskich.";
    const V_WYM_POKAZ = "Patrz! Jedna złota gwiazdka to pięć niebieskich!";
    const V_PREZ_KUP = ["Kup te rzeczy, a prezenty się otworzą!", "Kupuj dalej, a prezenty się otworzą!", "Prezenty czekają. Kup kilka rzeczy, a się otworzą!"];
    const V_PREZ_JEDNA = ["Kup jeszcze jedną rzecz, a prezenty się otworzą!", "Już prawie! Jedna rzecz i prezenty się otworzą!", "Został ci jeden krok do prezentów!"];
    const V_PREZ_OTW = ["Hura, prezenty się otworzyły!", "Prezenty otwarte! Zobacz, co w nich jest!", "Ale niespodzianki! Prezenty się otworzyły!"];
    const V_PREZ_POZN = ["Ten prezent otworzy się później!", "Ten prezent jeszcze czeka. Otworzy się później!", "Cierpliwości, ten prezent otworzy się później!"];
    const V_LICZYMY = ["Liczymy!", "Do liczenia!", "Zaczynamy liczyć!", "Gotowi? Liczymy!"];
    const V_KONIEC = ["Brawo! Wszystko policzone!", "Wszystko policzone. Świetna robota!", "Hura! Zadania skończone!", "Super! Policzyłeś wszystko!"];
    function say(text, cut = true, fast = false) {
        if (!cfg.voice) return;
        if (clipSay(text, cut, fast)) return; // v1.32: nagrany lektor
        if (!SS()) return;
        clipStop();
        text = spoken(text);
        if (!cut) {
            if (curU || cutWait) sq.push(text);
            else speakNow(text);
            return;
        }
        sq = [];
        const busy = curU || cutWait || SS().speaking || SS().pending;
        if (!busy) return speakNow(text); // od razu (iPhone: pierwsze zdanie musi paść w dotyku)
        // przerwij i zacznij po chwili — speak() tuż po cancel() Chrome potrafi zgubić
        gen++;
        curU = null;
        clearTimeout(curT);
        try {
            SS().cancel();
        } catch (e) {}
        sq = [text];
        if (!cutWait) {
            cutWait = true;
            setTimeout(() => {
                cutWait = false;
                if (!curU && sq.length) speakNow(sq.shift());
            }, 80);
        }
    }
    // czeka, aż lektor skończy mówić (najdłużej maxMs)
    async function sayDone(maxMs = 7000) {
        if (!cfg.voice) return;
        const t0 = Date.now();
        await wait(250);
        while ((curU || cutWait || sq.length || clipBusy()) && Date.now() - t0 < maxMs) await wait(150);
    }

    // ── Nagrany lektor (v1.32) ──────────────────────────────────────
    // Nagrania z liczenie/lektor/<zestaw>/<id>.mp3, teksty w lektor/teksty.txt („id | tekst”).
    // say() rozkłada zdanie na znane kawałki (najdłuższe dopasowanie), np.
    // „7 dodać 5. Ile jest razem?” → n07 + dodac + n05 + q_razem, i gra je jeden po drugim
    // przez Web Audio (bez czekania). Gdy czegoś brakuje — całe zdanie czyta głos telefonu.
    // Zestawy: "pani" (jest), "pan" (dopisać tutaj, gdy będą nagrania) — „na zmianę” bierze pana.
    // PRZEŁĄCZNIK: false = cały lektor idzie głosem urządzenia (speechSynthesis); true = wraca nagrany (pliki i kod zostają).
    const CLIPS_ENABLED = false;
    const lekOn = () => CLIPS_ENABLED && cfg.lek !== "telefon";
    const CLIP_SETS = ["pani"],
        CLIP_RATE = { slow: 0.94, norm: 1, fast: 1.1 },
        CLIP_V = 14,
        // v1.36: przyspieszone (×1,5, ta sama wysokość) liczby i słowa działania — lektor/<zestaw>/f_<id>.mp3
        FAST_IDS = [...Array(21).keys()].map((i) => "n" + String(i).padStart(2, "0")).concat(["dodac", "odjac", "rowna"]); // podbij przy podmianie nagrań (pamięć przeglądarki)
    const CL = { phr: new Map(), maxW: 1, buf: {}, want: 0, got: 0, err: 0, src: [], end: 0, started: false };
    const normW = (w) => w.toLowerCase().replace(/[^a-ząćęłńóśźż0-9-]/g, "").replace(/^-+|-+$/g, "");
    function clipAC() {
        try {
            AC = AC || new (window.AudioContext || window.webkitAudioContext)();
            if (AC.state === "suspended") AC.resume();
        } catch (e) {}
        return AC;
    }
    // iPhone: Web Audio milknie przy wyciszonym telefonie — „playback” gra jak lektor systemowy
    try {
        if (navigator.audioSession) navigator.audioSession.type = "playback";
    } catch (e) {}
    const clipSet = () => (cfg.vmix && vTurn && CLIP_SETS.includes("pan") ? "pan" : "pani");
    const clipOn = () => lekOn() && CL.phr.size > 0;
    async function clipLoad(set) {
        if (CL.buf[set]) return;
        CL.buf[set] = {};
        const ac = clipAC();
        if (!ac) return;
        const ids = [...new Set(CL.phr.values()), ...FAST_IDS.map((x) => "f_" + x)];
        CL.want += ids.length;
        let i = 0;
        const one = async () => {
            while (i < ids.length) {
                const id = ids[i++];
                try {
                    const r = await fetch("lektor/" + set + "/" + id + ".mp3?v=" + CLIP_V);
                    if (!r.ok) throw 0;
                    const ab = await r.arrayBuffer();
                    CL.buf[set][id] = await new Promise((ok, no) => ac.decodeAudioData(ab, ok, no));
                    CL.got++;
                } catch (e) {
                    CL.err++;
                }
            }
        };
        await Promise.all([one(), one(), one(), one()]);
    }
    function clipStart() {
        if (CL.started || !lekOn()) return;
        CL.started = true;
        fetch("lektor/teksty.txt?v=" + CLIP_V)
            .then((r) => (r.ok ? r.text() : ""))
            .then((t) => {
                t.split(/\r?\n/).forEach((l) => {
                    const m = l.match(/^\s*([a-z0-9_]+)\s*\|\s*(.+)$/);
                    if (!m) return;
                    const key = m[2].split(/\s+/).map(normW).filter(Boolean);
                    CL.phr.set(key.join(" "), m[1]);
                    CL.maxW = Math.max(CL.maxW, key.length);
                });
                CL.phr.forEach((id, k) => {
                    // liczby także cyframi („7”)
                    const n = /^n(\d\d)$/.exec(id);
                    if (n) CL.phr.set(String(+n[1]), id);
                });
                clipLoad("pani");
                if (cfg.vmix && CLIP_SETS.includes("pan")) clipLoad("pan");
            })
            .catch(() => {});
    }
    // zdanie → [{id, gap}] albo null, gdy czegoś nie ma w nagraniach
    function clipPlan(text, set, fast = false) {
        const ws = String(text).split(/\s+/).filter(Boolean),
            nw = ws.map(normW),
            buf = CL.buf[set] || {},
            out = [];
        let i = 0;
        while (i < ws.length) {
            if (!nw[i]) {
                i++;
                continue;
            }
            let hit = 0;
            for (let n = Math.min(CL.maxW, ws.length - i); n > 0 && !hit; n--) {
                const id = CL.phr.get(nw.slice(i, i + n).join(" "));
                if (id && buf[id]) {
                    const last = ws[i + n - 1];
                    out.push({ id: fast && buf["f_" + id] ? "f_" + id : id, gap: /[.?!:]$/.test(last) ? 0.14 : /,$/.test(last) ? 0.06 : 0 });
                    i += n;
                    hit = 1;
                }
            }
            if (!hit) return null;
        }
        return out.length ? out : null;
    }
    const clipBusy = () => !!AC && AC.currentTime < CL.end - 0.02;
    function clipStop() {
        const t = AC ? AC.currentTime : 0;
        CL.src.forEach((x) => {
            try {
                x.g.gain.setValueAtTime(x.g.gain.value, t);
                x.g.gain.linearRampToValueAtTime(0, t + 0.03);
                x.s.stop(t + 0.04);
            } catch (e) {}
        });
        CL.src = [];
        CL.end = 0;
    }
    // długość zdania z nagrań w sekundach (0, gdy czyta telefon)
    function clipLen(text) {
        if (!cfg.voice || !clipOn()) return 0;
        const set = clipSet(),
            plan = clipPlan(spoken(text), set),
            r = CLIP_RATE[cfg.vrate] || 1;
        return plan ? plan.reduce((a, p) => a + CL.buf[set][p.id].duration / r + p.gap, 0) : 0;
    }
    function clipSay(text, cut, fast = false) {
        if (!clipOn()) return false;
        const set = clipSet(),
            plan = clipPlan(spoken(text), set, fast),
            ac = clipAC();
        if (!plan || !ac) return false;
        // telefon milknie
        if (curU || sq.length || cutWait || (SS() && (SS().speaking || SS().pending))) {
            sq = [];
            gen++;
            curU = null;
            clearTimeout(curT);
            try {
                SS().cancel();
            } catch (e) {}
        }
        if (cut) clipStop();
        const r = CLIP_RATE[cfg.vrate] || 1;
        let t = Math.max(ac.currentTime + 0.02, CL.end);
        CL.src = CL.src.filter((x) => x.e > ac.currentTime);
        for (const p of plan) {
            const b = CL.buf[set][p.id],
                s = ac.createBufferSource(),
                g = ac.createGain();
            s.buffer = b;
            s.playbackRate.value = r;
            s.connect(g).connect(ac.destination);
            s.start(t);
            const e = t + b.duration / r;
            CL.src.push({ s, g, e });
            t = e + p.gap;
        }
        CL.end = t;
        VS.ok++;
        return true;
    }

    // ── Zapis: ustawienia rodzica, poziomy, statystyki ──────────────
    const KEY = "wesole-liczenie-v1",
        GOOD_MS = 25000,
        // jedna drabinka zakresów dla wszystkich działań
        LV = [
            { min: 2, max: 4, t: "do 4", ex: "2 + 1" },
            { min: 2, max: 6, t: "do 6", ex: "4 + 2" },
            { min: 4, max: 8, t: "od 4 do 8", ex: "5 + 3" },
            { min: 6, max: 10, t: "do 10", ex: "6 + 4" },
            { min: 7, max: 10, t: "od 7 do 10", ex: "8 + 2" },
            { min: 10, max: 15, t: "do 15", ex: "9 + 5" },
            { min: 10, max: 20, t: "do 20", ex: "12 + 7" },
            { min: 12, max: 20, hide: 1, t: "do 20, w głowie", ex: "14 + 5" },
        ],
        NAMES = { add: "Dodawanie", sub: "Odejmowanie", miss: "Czego brakuje" };
    // start: poziom startowy (indeks LV), hold: trzymaj ten poziom
    const CFG0 = { ops: "auto", start: 0, hold: false, r20: false, tasks: 5, voice: true, vrate: "norm", vmix: false, lek: "nagrany", po: "dzialanie", sound: true, full: true, frame: "swiat", shop: true, cheap: false };
    const fresh = () => ({
        v: 1,
        cfg: { ...CFG0 },
        // st: etap zasłaniania 0–1 (działania do 10), sh: historia do etapów
        add: { lvl: 0, hist: [], n: 0, ok: 0, ms: 0, on: true, st: 0, sh: [] },
        sub: { lvl: 0, hist: [], n: 0, ok: 0, ms: 0, on: false, st: 0, sh: [] },
        miss: { lvl: 0, hist: [], n: 0, ok: 0, ms: 0, on: false, st: 0, sh: [] },
        seen: { sub: false, miss: false },
        err: {},
        tasks: 0,
        rounds: 0,
        cups: 0, // puchary na później: nie pokazujemy ani nie przyznajemy, zapisane zostają
        stars: 0, // wszystkie złote gwiazdki (razem z tymi z zamiany)
        bar: 0, // złote w pasku (0–9), 10 = różowa
        blue: 0, // niebieskie w pasku (0–4), 5 = złota
        blues: 0, // wszystkie niebieskie
        pink: 0, // różowe gwiazdy
        tot: { start: 0, finish: 0, home: 0 },
        days: {},
        last: null,
        stv: 2, // wersja etapów (2 = dwa etapy od v1.8)
        kb: "kb-tecza", // motyw klawiatury
        own: {}, // kupione przedmioty: id → zapłacone { g, p }
        wv: 2, // wersja sklepu (2 = wydaje się z licznika)
        part: {}, // v1.51: raty — id rzeczy → ile gwiazdek już odłożone
        sets: [], // v1.40: odblokowane nowe zestawy (poza startowymi)
        setDay: "", // dzień ostatniego odblokowania zestawu (jeden na dzień)
    });
    let D = fresh();
    try {
        const s = JSON.parse(localStorage.getItem(KEY) || "null");
        if (s && s.v === 1) {
            const f = fresh();
            D = Object.assign(f, s, { cfg: { ...CFG0, ...(s.cfg || {}) } });
            // v1.11: dawny „Poziom” (Gra dobiera / stały) → poziom startowy + „Trzymaj ten poziom”
            if ("level" in D.cfg) {
                if (D.cfg.level !== "auto") {
                    D.cfg.start = Math.min(+D.cfg.level || 0, 7);
                    D.cfg.hold = true;
                }
                delete D.cfg.level;
            }
            if (D.cfg.ops === "all") D.cfg.ops = "both";
            // sklep (v1.13): dziecko dostaje do portfela wszystko, co już zdobyło
            // v1.14: portfel to licznik (D.bar złote, D.pink różowe) — bez osobnego portfela
            if (!s.wv) D.own = {};
            delete D.wallet;
            while (D.blue >= 5) (D.blue -= 5), (D.bar += 1);
            while (D.bar >= 10) (D.bar -= 10), (D.pink += 1);
            D.wv = 2;
            // v1.29: łódka zastąpiona ważką (kupiona łódka → ważka)
            if (D.own && D.own.lodka) (D.own.wazka = D.own.wazka || D.own.lodka), delete D.own.lodka;
            for (const k of ["add", "sub", "miss"]) D[k] = { ...fresh()[k], ...(s[k] || {}) };
            // v1.6–1.7 miały 4 etapy: dawny 4 → nowy 2, dawne 1–3 → nowy 1
            if (s.stv !== 2) {
                for (const k of ["add", "sub", "miss"]) {
                    D[k].st = (s[k] && s[k].st) >= 3 ? 1 : 0;
                    D[k].sh = [];
                }
                D.stv = 2;
            }
        }
    } catch (e) {}
    // do testów: ?portfel=ZŁOTE,RÓŻOWE ustawia portfel (postępy bez zmian)
    const fakeWallet = location.search.match(/[?&]portfel=(\d+),(\d+)(?:,(\d+))?/);
    if (fakeWallet) fakeWallet[3] !== undefined ? ((D.blue = Math.min(+fakeWallet[1], 4)), (D.bar = Math.min(+fakeWallet[2], 9)), (D.pink = +fakeWallet[3])) : ((D.bar = Math.min(+fakeWallet[1], 9)), (D.pink = +fakeWallet[2]));
    if (!Array.isArray(D.sets)) D.sets = [];
    if (!D.part) D.part = {};
    // v1.40a: pierwsza rzecz każdego nowego zestawu jest od razu dziecka (za darmo), reszta do kupienia
    function grantFree() {
        for (const b of NEWSETS) if (!D.own[b.items[0].id]) D.own[b.items[0].id] = { b: 0, g: 0, p: 0, at: D.tasks, n: 0, free: 1 };
        store();
    }
    const cfg = D.cfg;
    vPick = cfg.vpick || "";
    voices();
    clipStart();
    function store() {
        try {
            localStorage.setItem(KEY, JSON.stringify(D));
        } catch (e) {}
    }
    const today = () => new Date().toISOString().slice(0, 10);

    // ── Dobór zadań ─────────────────────────────────────────────────
    const autoMax = () => Math.max(cfg.r20 ? LV.length - 1 : 4, cfg.start || 0);
    // poziom startowy: wszystkie działania zaczynają od niego (od razu i po resecie)
    function applyStart() {
        for (const k of ["add", "sub", "miss"]) {
            D[k].lvl = Math.min(cfg.start || 0, LV.length - 1);
            D[k].hist = [];
        }
    }
    function cap(sk) {
        if (cfg.ops !== "auto" || sk === "add") return autoMax();
        if (D.add.lvl >= autoMax()) return autoMax();
        return Math.max(0, D.add.lvl - 1);
    }
    function unlockNews() {
        if (cfg.ops !== "auto" && cfg.ops !== "both") return null;
        if (cfg.ops === "auto" && !D.sub.on && D.add.lvl >= 2) D.sub.on = true;
        // „czego brakuje” (3 + ? = 7) wcześnie: po 5 rozwiązanych zadaniach
        if (!D.miss.on && D.tasks >= 5) D.miss.on = true;
        if (cfg.ops === "auto" && D.sub.on && !D.seen.sub) return "sub";
        if (D.miss.on && !D.seen.miss) return "miss";
        return null;
    }
    function skills() {
        switch (cfg.ops) {
            case "add": return ["add"];
            case "sub": return ["sub"];
            case "both": return D.miss.on ? ["add", "sub", "miss"] : ["add", "sub"];
            default: return ["add", "sub", "miss"].filter((k) => D[k].on);
        }
    }
    // bez powtórek w rundzie: losuje, aż trafi działanie spoza „avoid” (gdy zakres za mały — trudno)
    function makeNums(op, def, avoid) {
        let A, B;
        for (let i = 0; i < 60; i++) {
            if (op === "+") {
                const s = rnd(def.min, def.max);
                A = rnd(1, s - 1);
                B = s - A;
            } else {
                A = rnd(def.min, def.max);
                B = rnd(1, A - 1);
            }
            if (!avoid.has((op === "+" ? "+" : "−") + A + "," + B)) break;
        }
        return { A, B };
    }
    function pickTask(index) {
        const news = unlockNews(),
            sks = skills(),
            w = { add: 1, sub: 0.5 + 0.12 * D.sub.lvl, miss: 0.3 + 0.1 * D.miss.lvl };
        if (cfg.ops !== "auto") {
            w.sub = 1;
            w.miss = 0.4;
        }
        let r = Math.random() * sks.reduce((s, k) => s + w[k], 0),
            sk = sks[0];
        for (const k of sks) if ((r -= w[k]) <= 0) { sk = k; break; }
        // co najmniej jedno „czego brakuje” w rundzie (ostatnie zadanie, jeśli wcześniej nie było)
        if (sks.includes("miss") && G && !G.hadMiss && index === G.total - 1) sk = "miss";
        if (index === 0 && news) sk = news;
        const fixed = !!cfg.hold,
            used = G && G.used ? G.used : new Set();
        let lvl = fixed ? Math.min(cfg.start || 0, LV.length - 1) : Math.min(D[sk].lvl, autoMax()),
            challenge = false,
            review = null;
        // powtórki pomyłek: tylko z poprzednich rund i nie to, co już było w tej
        const keys = Object.keys(D.err).filter((k) => D.err[k] > 0 && !used.has(k) && (sk === "add" ? k[0] === "+" : sk === "sub" ? k[0] === "−" : true));
        if (!fixed && keys.length && index > 0 && Math.random() < 0.25) review = pick(keys);
        else if (!fixed && index > 0 && lvl < autoMax() && lvl <= cap(sk) && Math.random() < 0.2) {
            lvl++;
            challenge = true;
        }
        const def = LV[lvl];
        // „czego brakuje” z odejmowaniem (8 − ? = 5) dopiero, gdy dziecko zna odejmowanie
        const subOk = sks.includes("sub");
        let op = sk === "add" ? "+" : sk === "sub" ? "-" : subOk && Math.random() < 0.5 ? "-" : "+",
            A, B;
        if (review) {
            const m = review.match(/^(.)(\d+),(\d+)$/);
            op = m[1] === "+" ? "+" : "-";
            A = +m[2];
            B = +m[3];
        } else ({ A, B } = makeNums(op, def, new Set([...used, D.last])));
        const key = (op === "+" ? "+" : "−") + A + "," + B;
        D.last = key;
        used.add(key);
        // etap zasłaniania: tylko działania do 10 (nie „czego brakuje”)
        const top = op === "+" ? A + B : A,
            stage = sk !== "miss" && top <= 10 ? D[sk].st || 0 : -1;
        return {
            skill: sk, op, A, B, C: op === "+" ? A + B : A - B, lvl, challenge, review: !!review,
            hide: stage < 0 && !!def.hide && sk !== "miss",
            stage,
            miss: sk === "miss",
            unk: sk === "miss" ? (Math.random() < 0.5 ? "a" : "b") : "c",
            news: index === 0 && news ? news : sk === "miss" && !D.seen.miss && (cfg.ops === "auto" || cfg.ops === "both") ? "miss" : null,
            key,
        };
    }
    function record(t, mistakes, ms) {
        const s = D[t.skill],
            good = mistakes <= 1 && ms <= GOOD_MS;
        D.tasks++;
        D.days[today()] = (D.days[today()] || 0) + 1;
        s.n++;
        s.ms += Math.min(ms, 60000);
        if (!mistakes) s.ok++;
        if (mistakes) D.err[t.key] = Math.min(4, (D.err[t.key] || 0) + 1);
        else if (D.err[t.key] && --D.err[t.key] <= 0) delete D.err[t.key];
        if (!cfg.hold && !(t.challenge && !good)) {
            s.hist.push(good ? 1 : 0);
            if (s.hist.length > 6) s.hist.shift();
            const l4 = s.hist.slice(-4),
                l3 = s.hist.slice(-3);
            if (l4.length === 4 && l4.every((x) => x) && s.lvl < cap(t.skill)) {
                s.lvl++;
                s.hist = [];
            } else if (l3.length === 3 && l3.filter((x) => !x).length >= 2 && s.lvl > 0) {
                s.lvl--;
                s.hist = [];
            }
        }
        // etapy zasłaniania: awans po 3 dobrych z rzędu, cofnięcie po 2 słabszych z ostatnich 3
        if (t.stage >= 0 && t.stage === s.st && !(t.challenge && !good)) {
            s.sh.push(good ? 1 : 0);
            if (s.sh.length > 6) s.sh.shift();
            const l3 = s.sh.slice(-3);
            if (l3.length === 3 && l3.every((x) => x) && s.st < 1) {
                s.st++;
                s.sh = [];
            } else if (l3.length === 3 && l3.filter((x) => !x).length >= 2 && s.st > 0) {
                s.st--;
                s.sh = [];
            }
        }
        store();
    }
    const BLUE_N = 5; // tyle niebieskich = złota (v1.16: z powrotem 5)
    const ROUND_GOLD = 2; // złote za skończoną rundę (v1.14)
    // gwiazdki za zadanie (pierwsza pasująca reguła): b = niebieskie, g = złote
    function starsFor(t, helped) {
        const top = t.op === "+" ? t.C : t.A;
        if (helped) return { b: 1, g: 0 };
        if (top <= 5 || t.B === 1 || (t.op === "+" && t.A === 1)) return { b: 2, g: 0 };
        if (top > 10 || t.miss || (t.op === "-" && t.A >= 6 && t.B >= 4) || t.stage === 1) return { b: 0, g: 2 };
        return { b: 0, g: 1 };
    }
    // v1.38 (prośba autora): w rundzie nagroda rośnie — początek jak w starsFor, środek niebieska + złota,
    // ostatnie zadanie same złote (niebieskie zamienione na złote). Przy 5 zadaniach: 1–2 / 3–4 / 5.
    function roundStars(base, i, total) {
        if (i >= total - 1) return { b: 0, g: base.g + base.b };
        if (i >= Math.floor(total * 0.4)) return { b: Math.max(base.b, 1), g: Math.max(base.g, 1) };
        return base;
    }

    // ── Skalowanie ekranu ───────────────────────────────────────────
    const app = $("#app");
    let SC = 1;
    // Gra w ramce: u góry kamera i pasek stanu, na dole pasek gestów, z boku gest „wstecz”.
    // Margines = większy z: wcięcia systemu (env safe-area) i stałego odsetka ekranu.
    // ?safe=GÓRA,DÓŁ udaje wcięcie (do testów).
    const probe = document.createElement("div");
    probe.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";
    document.body.appendChild(probe);
    const fakeSafe = (location.search.match(/[?&]safe=(\d+),(\d+)/) || []).slice(1).map(Number);
    function insets() {
        const c = getComputedStyle(probe),
            v = (k) => parseFloat(c[k]) || 0;
        return { t: fakeSafe[0] || v("paddingTop"), b: fakeSafe[1] || v("paddingBottom"), s: Math.max(v("paddingLeft"), v("paddingRight")) };
    }
    function fit() {
        const W = innerWidth,
            H = innerHeight,
            ins = insets(),
            mt = Math.max(ins.t, Math.round(H * 0.07)),
            mb = Math.max(ins.b, Math.round(H * 0.05)),
            ms = Math.max(ins.s, Math.round(W * 0.03)),
            aw = W - 2 * ms,
            ah = H - mt - mb;
        SC = Math.min(aw / 384, ah / 670); // min. 670 px logicznych: gra (pasek, żetony, tace, działanie, klawiatura) potrzebuje ~666
        app.style.top = mt + "px";
        app.style.height = ah / SC + "px";
        app.style.transform = "translateX(-50%) scale(" + SC + ")";
        if (G && G.t && !$(".play").hidden) layout(false);
    }
    addEventListener("resize", fit);
    addEventListener("orientationchange", () => setTimeout(fit, 300));
    document.addEventListener("fullscreenchange", () => setTimeout(fit, 100));
    // tło wokół ramki: kolor świata / jak system / czarne / białe (?ramka=… zapamiętuje wybór)
    const FRAMES = { swiat: "Kolor świata", system: "Jak w telefonie", czarne: "Czarne", biale: "Białe" };
    {
        const q = (location.search.match(/[?&]ramka=(\w+)/) || [])[1];
        if (q && FRAMES[q] && cfg.frame !== q) {
            cfg.frame = q;
            store();
        }
    }
    function applyFrame() {
        const f = FRAMES[cfg.frame] ? cfg.frame : "swiat";
        document.documentElement.className = "f-" + f;
        // pasek stanu telefonu w kolorze tła
        const m = document.querySelector('meta[name="theme-color"]');
        if (m) setTimeout(() => (m.content = getComputedStyle(document.body).backgroundColor), 650);
    }

    // ── Efekty: konfetti, gwiazdki, naklejki ────────────────────────
    const fx = $(".fx"),
        COLORS = ["#ff5d8f", "#ffd23f", "#4caf50", "#2f8fe0", "#ff8a3d", "#8a5bd8", "#3fd0c9"];
    function center(el) {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }
    // gwiazdki równo dookoła (4 ramiona, biały środek)
    function stars(x, y, n = 8, dist = 70) {
        for (let i = 0; i < n; i++) {
            const s = document.createElement("i"),
                a = (i / n) * Math.PI * 2 + Math.random() * 0.2,
                d = dist * SC * (i % 2 ? 0.75 : 1),
                k = (i % 2 ? 0.7 : 1) * SC;
            s.className = "star4";
            s.style.left = x - 11 + "px";
            s.style.top = y - 11 + "px";
            fx.appendChild(s);
            s.animate(
                [
                    { transform: `translate(${Math.cos(a) * 14 * SC}px,${Math.sin(a) * 14 * SC}px) scale(${k * 0.4})`, opacity: 1 },
                    { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(${k}) rotate(90deg)`, opacity: 1, offset: 0.7 },
                    { transform: `translate(${Math.cos(a) * d * 1.1}px,${Math.sin(a) * d * 1.1}px) scale(0)`, opacity: 0 },
                ],
                { duration: 750, easing: "ease-out" }
            ).onfinish = () => s.remove();
        }
    }
    function confetti(x, y, n = 36, power = 1) {
        for (let i = 0; i < n; i++) {
            const c = document.createElement("i"),
                a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2,
                v = (180 + Math.random() * 260) * SC * power;
            c.className = "conf";
            c.style.background = pick(COLORS);
            c.style.left = x + "px";
            c.style.top = y + "px";
            c.style.width = 8 * SC + "px";
            c.style.height = 12 * SC + "px";
            fx.appendChild(c);
            const dx = Math.cos(a) * v,
                dy = Math.sin(a) * v;
            c.animate(
                [
                    { transform: "translate(0,0) rotate(0)", opacity: 1 },
                    { transform: `translate(${dx}px,${dy}px) rotate(${rnd(180, 540)}deg)`, opacity: 1, offset: 0.45 },
                    { transform: `translate(${dx * 1.3}px,${dy + 420 * SC}px) rotate(${rnd(540, 900)}deg)`, opacity: 0 },
                ],
                { duration: 1500 + Math.random() * 700, easing: "cubic-bezier(.2,.7,.4,1)" }
            ).onfinish = () => c.remove();
        }
    }

    // ── Klawiatura (dziecko: 2 rzędy po 6) ──────────────────────────
    function buildPad(box, keys, onKey) {
        box.innerHTML = "";
        for (const k of keys) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "key" + (k === "OK" ? " ok" : k === "⌫" ? " del" : "");
            b.textContent = k;
            b.dataset.k = k;
            b.setAttribute("aria-label", k === "⌫" ? "Usuń" : k === "OK" ? "Sprawdź" : k);
            b.onclick = () => onKey(k);
            box.appendChild(b);
        }
    }
    buildPad($(".pad"), ["1", "2", "3", "4", "5", "⌫", "6", "7", "8", "9", "0", "OK"], press);
    addEventListener("keydown", (e) => {
        const k = e.key === "Backspace" ? "⌫" : e.key === "Enter" ? "OK" : /^\d$/.test(e.key) ? e.key : "";
        if (!k) return;
        if (!$(".parent").hidden && !$(".pGate").hidden) return pPress(k);
        if (!$(".play").hidden && !$(".pad").hidden && $(".news").hidden) {
            const b = $(".pad .key[data-k='" + k + "']");
            if (b) {
                b.classList.add("press");
                setTimeout(() => b.classList.remove("press"), 120);
            }
            press(k);
        } else if (k === "OK" && !$(".nextBtn").hidden) $(".nextBtn").click();
    });

    // ── Stan gry ────────────────────────────────────────────────────
    // G: runda; G.t: zadanie; G.steps: kolejne pola do wpisania
    let G = null;
    const signTxt = (op) => (op === "+" ? "+" : "−");

    function startRound() {
        D.tot.start++;
        store();
        G = { i: 0, total: cfg.tasks, got: [], worlds: [], cnt: { b: 0, g: 0, p: 0 }, hadMiss: false, used: new Set() };
        $(".start").hidden = true;
        $(".win").hidden = true;
        $(".play").hidden = false;
        drawProg();
        nextTask();
    }
    function nextWorld() {
        if (!G.worlds.length) {
            let order = shuffle(WORLDS);
            if (G.world && order[0].id === G.world.id) order.push(order.shift());
            G.worlds = order;
        }
        return G.worlds.shift();
    }
    // kropki postępu rundy (pod paskiem gwiazdek)
    function drawProg() {
        const p = $(".rdots");
        p.innerHTML = "";
        for (let i = 0; i < G.total; i++) {
            const s = document.createElement("i");
            s.className = i < G.i ? "on" : i === G.i ? "now" : "";
            p.appendChild(s);
        }
    }
    // ── Licznik gwiazdek (żetony między poleceniem a tacami) ────────
    // VIS: to, co widać (dogania zapis D po animacji lotu)
    const VIS = { b: D.blue, g: D.bar, p: D.pink };
    const syncVis = () => { VIS.b = D.blue; VIS.g = D.bar; VIS.p = D.pink; drawCount(); };
    let starChain = Promise.resolve();
    const chip = (c) => $(".scount .chip[data-c='" + c + "']");
    function drawCount() {
        chip("b").querySelector(".n").textContent = VIS.b;
        chip("g").querySelector(".n").textContent = VIS.g;
        chip("p").querySelector(".n").textContent = VIS.p;
    }
    function bump(el) {
        el.classList.remove("bump");
        void el.offsetWidth;
        el.classList.add("bump");
    }
    // gwiazdka w warstwie efektów: środek (x, y), rozmiar w px ekranu
    function fxStar(c, x, y, size) {
        const e = mkStar(c, 100);
        e.classList.add("flyS");
        e.style.left = x - 50 + "px";
        e.style.top = y - 50 + "px";
        e.style.transform = "scale(" + size / 100 + ")";
        fx.appendChild(e);
        return e;
    }
    function moveStar(e, a, b, s0, s1, dur, arc) {
        return e
            .animate(
                [
                    { transform: `translate(0,0) scale(${s0 / 100})` },
                    { transform: `translate(${(b.x - a.x) * 0.45}px,${(b.y - a.y) * 0.45 - arc}px) scale(${((s0 + s1) / 2) / 100})`, offset: 0.45 },
                    { transform: `translate(${b.x - a.x}px,${b.y - a.y}px) scale(${s1 / 100})` },
                ],
                { duration: dur, easing: "ease-in-out", fill: "forwards" }
            )
            .finished.catch(() => {});
    }
    const chipStar = (c) => center(chip(c).querySelector(".gst"));
    // jedna gwiazdka: pojawia się duża nad działaniem, błysk, leci do żetonu
    async function starToChip(c, from, j) {
        const a = { x: from.x, y: from.y - 110 * SC },
            big = 104 * SC,
            e = fxStar(c, a.x, a.y, big);
        e.animate([{ transform: "scale(0) rotate(-60deg)" }, { transform: `scale(${(big / 100) * 1.15}) rotate(8deg)`, offset: 0.7 }, { transform: `scale(${big / 100})` }], { duration: 300, easing: "ease-out" });
        stars(a.x, a.y, 8, 70);
        sfx.tick(c === "b" ? 5 + j * 3 : 9 + j * 3);
        await wait(320);
        const b = chipStar(c);
        await moveStar(e, a, b, big, 34 * SC, 480, 40 * SC);
        e.remove();
        VIS[c]++;
        drawCount();
        bump(chip(c));
        stars(b.x, b.y, 6, 30);
        sfx.good();
    }
    // zamiana: 5 niebieskich → złota, 10 złotych → różowa (w tym samym miejscu)
    async function convert(from, to) {
        const ch = chip(from);
        await wait(150);
        ch.classList.add("glow");
        sfx.magic();
        if (to === "p") say("Różowa gwiazda!", false); // v1.37: o niebieskich i złotych lektor nie mówi
        await wait(450);
        ch.classList.remove("glow");
        VIS[from] = 0;
        drawCount();
        const a = chipStar(from),
            b = chipStar(to),
            e = fxStar(to, a.x, a.y, 40 * SC);
        stars(a.x, a.y, 8, 40);
        await moveStar(e, a, b, 40 * SC, 34 * SC, 600, (to === "p" ? 90 : 60) * SC);
        e.remove();
        VIS[to]++;
        drawCount();
        bump(chip(to));
        stars(b.x, b.y, 10, 44);
        if (to === "p") confetti(b.x, b.y, 30);
        sfx.good();
    }
    // gwiazdki za zadanie lecą z działania; zapis od razu, animacja dogania (~2 s)
    function addGold(n, cnt) {
        D.stars += n;
        D.bar += n;
        if (cnt) cnt.g += n;
        while (D.bar >= 10) {
            D.bar -= 10;
            D.pink++;
            if (cnt) cnt.p++;
        }
    }
    function giveStars(o, src) {
        const cnt = G && G.cnt;
        D.blues += o.b;
        D.blue += o.b;
        if (cnt) cnt.b += o.b;
        while (D.blue >= BLUE_N) {
            D.blue -= BLUE_N;
            addGold(1, cnt);
        }
        addGold(o.g, cnt);
        store();
        const from = center(src);
        starChain = starChain.then(async () => {
            for (let j = 0; j < o.b; j++) {
                await starToChip("b", from, j);
                if (VIS.b >= BLUE_N) {
                    await convert("b", "g");
                    if (VIS.g >= 10) await convert("g", "p");
                }
            }
            for (let j = 0; j < o.g; j++) {
                await starToChip("g", from, j);
                if (VIS.g >= 10) await convert("g", "p");
            }
        });
        return starChain;
    }
    function nextTask() {
        const t = pickTask(G.i);
        if (t.news) {
            try {
                showNews(t.news, () => G && beginTask(t));
            } catch (e) {
                // v1.118: błąd w ekranie „Nowość” nie może zawiesić gry
                $(".news").hidden = true;
                beginTask(t);
            }
        } else beginTask(t);
    }

    function beginTask(t) {
        vTurn ^= 1;
        G.world = nextWorld();
        const [ta, tb] = mixOwn(G.world.items(), t);
        // karta biomu: kupiona rzecz na planszy → tło z jej biomu (jedna z 3 kart, losowo)
        const card = cardFor([ta, tb]);
        document.body.className = "w-" + G.world.id + (card ? " karta k-" + card.b : "");
        $(".play").style.setProperty("--karta", card ? "url(assets/karty/" + card.b + card.n + cardExt(card.b) + ")" : "none");
        applyFrame();
        G.t = t;
        if (t.miss) G.hadMiss = true;
        drawOpName(t);
        G.things = { A: ta, B: t.op === "-" ? ta : tb };
        G.mist = 0; // pomyłki w całym zadaniu
        G.step = -1;
        G.busy = true;
        G.buf = "";
        G.t0 = 0;
        G.covered = false;
        G.coverPart = false;
        G.helped = false;
        G.flown = false;
        G.revealed = false;
        // pola do wpisania po kolei
        // dziecko zawsze wpisuje wszystkie liczby (w „czego brakuje” — jedną niewiadomą)
        G.steps = t.miss ? [t.unk] : ["a", "b", "c"];
        $(".nextBtn").hidden = true;
        $(".pad").hidden = false;
        $(".pad").classList.add("idle");
        buildEq();
        buildScene(true);
        hint(t.miss ? "Czego brakuje?" : "Patrz!", false);
        setTimeout(() => {
            if (!G || G.t !== t) return;
            G.busy = false;
            G.t0 = performance.now();
            goStep(0);
        }, t.miss ? 700 : 600 + Math.max(t.A, t.B) * 70);
    }

    // ── Nagłówek: co jest w rundzie, bieżące działanie wyróżnione, „?” przy „czego brakuje” ──
    function drawOpName(t) {
        const sks = skills(),
            hasAdd = sks.includes("add") || (sks.includes("miss") && !sks.includes("sub")),
            hasSub = sks.includes("sub"),
            cur = t.op === "+" ? "add" : "sub",
            q = t.miss ? '<i class="qb" aria-label="czego brakuje">?</i>' : "",
            part = (k, txt) => '<span class="op ' + k + (k === cur ? " on" : "") + '">' + txt + (k === cur ? q : "") + "</span>";
        const el = $(".opName");
        el.classList.toggle("mix", hasAdd && hasSub);
        el.innerHTML = hasAdd && hasSub ? part("add", "Dodawanie") + '<span class="and">i</span>' + part("sub", "odejmowanie") : part(cur, cur === "add" ? "Dodawanie" : "Odejmowanie");
    }

    // ── Działanie na dole ───────────────────────────────────────────
    function buildEq() {
        const t = G.t,
            eq = $(".eq"),
            v = { a: t.A, b: t.B, c: t.C };
        eq.innerHTML = "";
        const slot = (k) => {
            const s = document.createElement("div");
            s.className = "sl";
            s.dataset.k = k;
            const shown = t.miss ? k !== t.unk : false;
            s.textContent = shown ? v[k] : "?";
            if (!shown) s.classList.add("todo");
            s.onclick = () => {
                // stuknięcie pola, które jest teraz do wpisania — powtórz polecenie
                if (G && G.steps[G.step] === k) speakHint();
            };
            return s;
        };
        const sg = (txt, cls) => {
            const s = document.createElement("span");
            s.className = "sg " + (cls || "");
            s.textContent = txt;
            return s;
        };
        eq.append(slot("a"), sg(signTxt(t.op), t.op === "+" ? "add" : "sub"), slot("b"), sg("="), slot("c"));
    }
    const slotEl = (k) => $(".eq .sl[data-k='" + k + "']");

    // ── Scena: tace z owocami / motylkami ───────────────────────────
    // L: { mode: 'two'|'one', trays: [{key, x,y,w,h}] }
    function trayRects(W, H, two) {
        const t = G.t;
        if (!two) {
            // przy małej liczbie przedmiotów taca nie musi zajmować całej wysokości
            const h = Math.min(H - 12, t.A <= 6 ? 250 : 400);
            return [{ x: 12, y: (H - h) / 2, w: W - 24, h }];
        }
        const side = Math.max(t.A, t.B) <= 6;
        if (side) {
            const w = (W - 24 - 40) / 2,
                h = Math.min(H - 20, w * 1.35);
            return [
                { x: 12, y: (H - h) / 2, w, h },
                { x: 12 + w + 40, y: (H - h) / 2, w, h },
            ];
        }
        const h = (H - 12 - 34) / 2;
        return [
            { x: 12, y: 6, w: W - 24, h },
            { x: 12, y: 6 + h + 34, w: W - 24, h },
        ];
    }
    // siatka przedmiotów w tacy: największy rozmiar, przy >5 wolimy rzędy po 5
    function grid(n, w, h) {
        let best = null;
        for (let cols = 1; cols <= Math.min(n, 10); cols++) {
            const rows = Math.ceil(n / cols),
                s = Math.min((w - 16) / cols, (h - 16) / rows),
                score = s - (n > 5 && cols % 5 ? 8 : 0) - (rows > cols + 1 ? 4 : 0);
            if (!best || score > best.score) best = { cols, rows, s, score };
        }
        const size = Math.floor(Math.min(best.s * 0.9, 84)),
            pos = [];
        const gw = best.cols * best.s,
            gh = best.rows * best.s;
        for (let i = 0; i < n; i++) {
            const c = i % best.cols,
                r = Math.floor(i / best.cols),
                inRow = Math.min(best.cols, n - r * best.cols),
                off = ((best.cols - inRow) * best.s) / 2;
            pos.push({ x: (w - gw) / 2 + off + c * best.s + (best.s - size) / 2, y: (h - gh) / 2 + r * best.s + (best.s - size) / 2 });
        }
        return { size, pos };
    }
    // two = dwie tace (dodawanie), jedna taca (odejmowanie)
    function buildScene(animate) {
        const t = G.t,
            box = $(".sceneIn");
        box.innerHTML = "";
        G.items = { A: [], B: [] };
        G.trays = {};
        const W = box.clientWidth,
            H = box.clientHeight,
            two = t.op === "+",
            rects = trayRects(W, H, two);
        const mk = (key, r) => {
            const tr = document.createElement("div");
            tr.className = "tray";
            Object.assign(tr.style, { left: r.x + "px", top: r.y + "px", width: r.w + "px", height: r.h + "px" });
            tr.onclick = (e) => tapItem(e);
            box.appendChild(tr);
            G.trays[key] = tr;
            return tr;
        };
        if (two) {
            const [ra, rb] = rects;
            fillTray(mk("A", ra), "A", t.A, ra, animate, 0);
            fillTray(mk("B", rb), "B", t.B, rb, animate, t.A);
            const sg = document.createElement("div");
            sg.className = "opSign";
            sg.textContent = "+";
            const side = ra.y === rb.y;
            sg.style.left = (side ? (ra.x + ra.w + rb.x) / 2 : W / 2) + "px";
            sg.style.top = (side ? ra.y + ra.h / 2 : (ra.y + ra.h + rb.y) / 2) + "px";
            box.appendChild(sg);
        } else {
            const r = rects[0],
                tr = mk("A", r);
            G.trays.B = tr;
            fillTray(tr, "A", t.A, r, animate, 0);
            // A przedmiotów; B ostatnich „ucieknie” (staną się duszkami)
            G.items.B = G.items.A.slice(t.A - t.B);
        }
        // czego brakuje: niewiadoma schowana w prezencie
        if (t.miss) {
            if (t.op === "+") cover(t.unk === "a" ? "A" : "B");
            else if (t.unk === "a") cover("A");
        }
        if (G.covered) drawCover(false);
    }
    function fillTray(tr, key, n, r, animate, delayIdx, split) {
        let { size, pos } = grid(n, r.w, r.h);
        if (split) {
            const h1 = Math.round(r.h * Math.min(0.68, Math.max(0.42, split / n))),
                g1 = grid(split, r.w, h1),
                g2 = grid(n - split, r.w, r.h - h1);
            size = Math.min(g1.size, g2.size);
            const fix = (g, dy) => g.pos.map((p) => ({ x: p.x + (g.size - size) / 2, y: p.y + dy + (g.size - size) / 2 }));
            pos = fix(g1, 0).concat(fix(g2, h1));
            G.splitH = h1;
        }
        const th = G.things[key];
        for (let i = 0; i < n; i++) {
            const it = document.createElement("div");
            it.className = "it" + (th.bf !== undefined ? " bf" : "") + (animate ? " drop" : "");
            Object.assign(it.style, { left: pos[i].x + "px", top: pos[i].y + "px", width: size + "px", height: size + "px" });
            it.style.setProperty("--dd", ((delayIdx + i) * 0.07).toFixed(2) + "s");
            const s = thing(th, size);
            s.style.setProperty("--d", (-Math.random() * 2.4).toFixed(2) + "s");
            s.style.setProperty("--r", rnd(-8, 8) + "deg");
            it.appendChild(s);
            it.onclick = (e) => {
                e.stopPropagation();
                tapItem(e, it);
            };
            tr.appendChild(it);
            G.items[key].push(it);
        }
        if (animate && n) setTimeout(() => G && sfx.poof(), delayIdx * 70);
    }
    // prezent zasłania tacę (czego brakuje)
    function cover(key) {
        const tr = G.trays[key];
        tr.querySelectorAll(".it").forEach((i) => (i.style.visibility = "hidden"));
        const g = document.createElement("div"),
            s = Math.min(tr.clientWidth, tr.clientHeight) * 0.62;
        g.className = "gift";
        Object.assign(g.style, { width: s + "px", height: s + "px", left: (tr.clientWidth - s) / 2 + "px", top: (tr.clientHeight - s) / 2 + "px" });
        g.innerHTML = "<b>?</b>";
        tr.appendChild(g);
        tr.dataset.gift = 1;
    }
    function uncover() {
        $$(".gift").forEach((g) => {
            const tr = g.parentNode;
            g.animate([{ transform: "scale(1)", opacity: 1 }, { transform: "scale(1.4) rotate(20deg)", opacity: 0 }], { duration: 400 }).onfinish = () => g.remove();
            stars(center(g).x, center(g).y, 8, 80);
            tr.querySelectorAll(".it").forEach((i) => (i.style.visibility = ""));
            delete tr.dataset.gift;
        });
        sfx.magic();
    }
    function addCloud(anim, rect) {
        const c = document.createElement("div");
        c.className = "cloud" + (rect ? " part" : "");
        if (!anim) c.style.animation = "none";
        if (rect) Object.assign(c.style, { left: rect.x + "px", top: rect.y + "px", width: rect.w + "px", height: rect.h + "px" });
        c.innerHTML = "<b>?</b>";
        $(".sceneIn").appendChild(c);
    }
    // chmurka nad jedną grupą (etap 3): w dodawaniu cała taca, w odejmowaniu to, co zostało
    function partRect() {
        const t = G.t;
        if (t.op === "+") {
            const tr = G.trays[t.coverKey];
            return { x: tr.offsetLeft - 4, y: tr.offsetTop - 4, w: tr.offsetWidth + 8, h: tr.offsetHeight + 8 };
        }
        const tr = G.trays.A;
        return { x: tr.offsetLeft - 4, y: tr.offsetTop - 4, w: tr.offsetWidth + 8, h: (G.splitH || tr.offsetHeight / 2) + 6 };
    }
    function drawCover(anim) {
        addCloud(anim, G.coverPart ? partRect() : null);
    }
    function removeCloud() {
        $$(".cloud").forEach((c) => {
            c.classList.add("out");
            setTimeout(() => c.remove(), 700);
        });
        G.covered = false;
        G.coverPart = false;
    }
    // przy zmianie rozmiaru okna: przebuduj (bez animacji) i odtwórz stan
    function layout() {
        const t = G.t,
            nums = countState();
        buildScene(false);
        if (G.flown) G.items.B.forEach((i) => i.classList.add("ghost"));
        if (G.revealed) $$(".gift").forEach((g) => g.remove()), $$(".it").forEach((i) => (i.style.visibility = ""));
        markActive();
        restoreCount(nums);
        void t;
    }

    // ── Kroki zadania ───────────────────────────────────────────────
    // jakie przedmioty liczymy przy danym polu
    function groupFor(k) {
        const t = G.t,
            all = [...new Set([...G.items.A, ...G.items.B])];
        if (t.op === "+") return k === "a" ? G.items.A : k === "b" ? G.items.B : all;
        if (k === "a") return G.items.A;
        if (k === "b") return G.items.B;
        return G.items.A.filter((i) => !G.items.B.includes(i));
    }
    function trayFor(k) {
        const t = G.t;
        if (t.op === "+") return k === "a" ? [G.trays.A] : k === "b" ? [G.trays.B] : [G.trays.A, G.trays.B];
        return [G.trays.A];
    }
    function markActive() {
        $$(".tray").forEach((tr) => tr.classList.remove("active"));
        $$(".eq .sl").forEach((s) => s.classList.remove("active"));
        const k = G.steps[G.step];
        if (!k) return;
        slotEl(k).classList.add("active");
        if (!G.covered && !$(".gift")) trayFor(k).forEach((tr) => tr.classList.add("active"));
    }
    function hintText() {
        const t = G.t,
            k = G.steps[G.step],
            bf = G.things.A.bf !== undefined;
        if (t.miss) return "Czego brakuje? Pomyśl!";
        if (G.coverPart) return t.op === "+" ? "Ile jest razem?" : "Ile zostało?";
        if (G.covered) return "Schowały się! Policz samodzielnie.";
        if (t.op === "+") return k === "a" ? (G.trays.A.offsetTop === G.trays.B.offsetTop ? "Ile jest tutaj?" : "Ile jest na górze?") : k === "b" ? (G.trays.A.offsetTop === G.trays.B.offsetTop ? "Ile jest tutaj?" : "Ile jest na dole?") : "Ile jest razem?";
        return k === "a" ? "Ile jest wszystkich?" : k === "b" ? (bf ? "Ile odleciało?" : "Ile zniknęło?") : "Ile zostało?";
    }
    // speak: true = przeczytaj napis, tekst = przeczytaj ten tekst; cut = przerwij poprzednią wypowiedź
    function hint(txt, speak = true, cut = true) {
        const h = $(".hintTxt");
        h.textContent = txt;
        h.classList.remove("flash");
        void h.offsetWidth;
        h.classList.add("flash");
        if (speak) say(typeof speak === "string" ? speak : txt, cut);
    }
    const eqWords = (t) => t.A + (t.op === "+" ? " dodać " : " odjąć ") + t.B;
    // co mówi lektor przy bieżącym polu: przed wynikiem najpierw działanie („7 odjąć 5. Ile zostało?”)
    function hintSpeech() {
        const t = G.t,
            k = G.steps[G.step];
        if (t.miss) {
            const v = { a: t.A, b: t.B, c: t.C },
                part = (x) => (x === t.unk ? "ile" : v[x]);
            return "Czego brakuje? " + part("a") + (t.op === "+" ? " dodać " : " odjąć ") + part("b") + " To jest " + t.C + "?";
        }
        if (k === "c") {
            const q = t.op === "+" ? "Ile jest razem?" : "Ile zostało?";
            if (G.coverPart) return (t.op === "+" ? "Niektóre schowały się pod chmurką! " : "A teraz schowały się pod chmurką! ") + eqWords(t) + ". " + q;
            return (G.covered ? "Schowały się! " : "") + eqWords(t) + ". " + q + (G.covered ? " Policz samodzielnie." : "");
        }
        return hintText();
    }
    function speakHint() {
        if (!G || !G.t || G.step < 0) return;
        say(hintSpeech());
    }
    // zaklęcia przy znikaniu (odejmowanie), bez powtórki dwa razy z rzędu
    const MAGIC = ["Hokus-pokus!", "Czary-mary!", "Ciach-mach!", "Abrakadabra!", "Simsalabim!", "Fiku-miku!", "Bęc-myk!"];
    let lastMagic = "";
    function magicWord() {
        let m;
        do m = pick(MAGIC);
        while (m === lastMagic);
        return (lastMagic = m);
    }
    $(".speakBtn").onclick = speakHint;

    async function goStep(i) {
        const t = G.t,
            myT = t;
        G.step = i;
        G.slotMist = 0;
        G.buf = "";
        const k = G.steps[i];
        // odejmowanie: przed „ile zniknęło” część przedmiotów odlatuje
        if (t.op === "-" && (k === "b" || (k === "c" && G.steps.length === 1)) && !t.miss && !G.flown) {
            G.busy = true;
            $(".pad").classList.add("idle");
            {
                const m = magicWord();
                hint(G.things.A.sh && G.things.A.sh.id === "z_motylek" ? m + " Motylki odlatują!" : m, true, false);
            }
            await wait(500);
            if (!G || G.t !== myT) return;
            await flyAway();
            if (!G || G.t !== myT) return;
            G.busy = false;
        }
        // trudny poziom / etap 2: zaraz po wpisaniu drugiej liczby chmurka zasłania wszystko
        // (wjazd ok. 0,3 s), polecenie o wyniku dopiero, gdy owoce są już schowane
        if ((t.hide || t.stage === 1) && k === "c" && !G.covered) {
            G.covered = true;
            G.coverPart = false;
            G.busy = true;
            clearCount();
            drawCover(true);
            sfx.fly();
            await wait(320);
            if (!G || G.t !== myT) return;
            G.busy = false;
        }
        $(".pad").classList.remove("idle");
        clearCount();
        markActive();
        // po dobrej odpowiedzi nie przerywamy lektora (dokończy liczbę), tylko czekamy w kolejce
        hint(hintText(), hintSpeech(), i === 0);
    }
    async function flyAway() {
        const its = G.items.B,
            bf = G.things.A.bf !== undefined;
        G.flown = true;
        for (let j = 0; j < its.length; j++) {
            const it = its[j],
                ghost = it.cloneNode(true),
                c = center(it);
            ghost.className = "it" + (bf ? " bf" : "");
            ghost.style.position = "fixed";
            ghost.style.left = c.x - it.offsetWidth / 2 + "px";
            ghost.style.top = c.y - it.offsetHeight / 2 + "px";
            ghost.style.transform = "scale(" + SC + ")";
            fx.appendChild(ghost);
            it.classList.add("ghost");
            const dx = (Math.random() - 0.5) * 260 * SC;
            if (bf) {
                sfx.fly();
                ghost.animate(
                    [
                        { transform: `translate(0,0) scale(${SC})`, opacity: 1 },
                        { transform: `translate(${dx * 0.5}px,${-120 * SC}px) scale(${SC})`, opacity: 1, offset: 0.5 },
                        { transform: `translate(${dx}px,${-innerHeight * 0.6}px) scale(${SC * 0.6})`, opacity: 0 },
                    ],
                    { duration: 1100, easing: "ease-in" }
                ).onfinish = () => ghost.remove();
            } else {
                sfx.poof();
                stars(c.x, c.y, 6, 44);
                ghost.animate(
                    [
                        { transform: `scale(${SC})`, opacity: 1 },
                        { transform: `scale(${SC * 1.35}) rotate(15deg)`, opacity: 0.8, offset: 0.4 },
                        { transform: `translateY(${-40 * SC}px) scale(0)`, opacity: 0 },
                    ],
                    { duration: 550, easing: "ease-in" }
                ).onfinish = () => ghost.remove();
            }
            await wait(330);
        }
        await wait(500);
    }

    // ── Liczenie palcem (stuknięcie = numerek i głos) ──────────────
    function clearCount() {
        G.counted = [];
        $$(".it .num").forEach((n) => n.remove());
    }
    function countState() {
        return (G.counted || []).map((it) => [...$$(".sceneIn .it")].indexOf(it));
    }
    function restoreCount(idx) {
        const all = $$(".sceneIn .it");
        G.counted = [];
        idx.forEach((i) => all[i] && numberIt(all[i], false));
    }
    function numberIt(it, speak = true) {
        G.counted.push(it);
        const n = document.createElement("b");
        n.className = "num";
        n.textContent = G.counted.length;
        it.appendChild(n);
        if (speak) {
            sfx.tick(G.counted.length);
            say(String(G.counted.length));
        }
    }
    function tapItem(e, it) {
        if (!G || G.busy || G.covered || !it) return;
        const k = G.steps[G.step];
        if (!k || it.style.visibility === "hidden") return;
        // „czego brakuje”: można liczyć wszystko, co widać; inaczej tylko liczoną grupę
        if (G.t.miss ? it.classList.contains("ghost") && !G.revealed : !groupFor(k).includes(it)) return;
        if (G.counted.includes(it)) return;
        numberIt(it);
        it.classList.remove("jump");
        void it.offsetWidth;
        it.classList.add("jump");
    }
    // liczymy razem: gra numeruje po kolei i mówi liczby
    async function countTogether(k) {
        const myT = G.t,
            grp = groupFor(k);
        G.busy = true;
        $(".pad").classList.add("idle");
        clearCount();
        hint("Policzmy razem!", true);
        await wait(Math.max(1100, clipLen("Policzmy razem!") * 1000 + 100));
        for (const it of grp) {
            if (!G || G.t !== myT) return;
            numberIt(it);
            it.classList.remove("jump");
            void it.offsetWidth;
            it.classList.add("jump");
            await wait(Math.max(620, clipLen(String(G.counted.length)) * 1000 + 40));
        }
        if (!G || G.t !== myT) return;
        G.busy = false;
        $(".pad").classList.remove("idle");
        hint("Wybierz: " + grp.length, false);
        say("Razem " + grp.length + ". Wybierz " + grp.length + ".");
    }
    // pomoc przy „czego brakuje” / chmurce: odsłoń to, co było schowane
    async function reveal() {
        const t = G.t,
            k = G.steps[G.step];
        if (G.covered) removeCloud();
        if ($(".gift")) {
            uncover();
            G.revealed = true;
        }
        if (t.miss && t.op === "-" && k === "b" && !G.flown) {
            G.busy = true;
            await wait(300);
            await flyAway();
            G.busy = false;
        }
        if (t.miss && t.op === "-" && k === "a" && !G.flown) {
            G.flown = true;
            G.items.B.forEach((i) => i.classList.add("ghost"));
        }
        await wait(500);
        markActive();
    }

    // ── Wpisywanie ──────────────────────────────────────────────────
    function press(k) {
        if (!G || G.busy || G.step < 0 || $(".pad").hidden) return;
        const key = G.steps[G.step],
            s = slotEl(key);
        if (!s) return;
        sfx.key();
        if (k === "⌫") G.buf = G.buf.slice(0, -1);
        else if (k === "OK") return check();
        else if (G.buf.length < 2) G.buf = G.buf === "0" ? k : G.buf + k;
        showBuf();
    }
    function showBuf() {
        const s = slotEl(G.steps[G.step]),
            gh = s.querySelector(".ghostAns");
        s.textContent = G.buf || "?";
        s.classList.toggle("typed", !!G.buf);
        s.classList.toggle("todo", !G.buf);
        if (gh && !G.buf) s.appendChild(gh);
    }
    function answerFor(k) {
        return { a: G.t.A, b: G.t.B, c: G.t.C }[k];
    }
    function check() {
        const k = G.steps[G.step],
            s = slotEl(k);
        if (G.buf === "") {
            speakHint();
            return;
        }
        const want = answerFor(k);
        if (+G.buf === want) return correct(k, s);
        // pomyłka: delikatnie, bez kary
        G.mist++;
        G.slotMist++;
        sfx.miss();
        s.classList.remove("bad");
        void s.offsetWidth;
        s.classList.add("bad");
        G.buf = "";
        setTimeout(() => {
            s.classList.remove("bad");
            showBuf();
        }, 500);
        if (G.slotMist === 1) hint("Prawie! Spróbuj jeszcze raz.", true);
        else if (G.slotMist === 2) {
            G.helped = true;
            (async () => {
                const myT = G.t;
                if (G.covered || $(".gift") || (G.t.miss && G.t.op === "-" && !G.flown)) await reveal();
                if (G && G.t === myT) countTogether(k);
            })();
        } else {
            // od trzeciej pomyłki podpowiedź w kratce
            let gh = s.querySelector(".ghostAns");
            if (!gh) {
                gh = document.createElement("span");
                gh.className = "ghostAns";
                gh.textContent = want;
            }
            setTimeout(() => s.appendChild(gh), 520);
            hint("Wybierz: " + want, true);
        }
    }
    function correct(k, s) {
        s.textContent = answerFor(k);
        s.classList.remove("active", "typed", "todo");
        s.classList.add("ok");
        const c = center(s);
        stars(c.x, c.y, 8, 60);
        sfx.good();
        groupFor(k).forEach((it) => {
            it.classList.remove("jump");
            void it.offsetWidth;
            it.classList.add("jump");
        });
        if (G.step + 1 < G.steps.length) {
            say(String(answerFor(k)));
            G.busy = true;
            // przed chmurką bez czekania — dziecko nie zdąży policzyć wyniku
            const coverNext = G.steps[G.step + 1] === "c" && (G.t.hide || G.t.stage === 1) && !G.covered;
            setTimeout(() => {
                if (!G || !G.t) return;
                G.busy = false;
                goStep(G.step + 1);
            }, coverNext ? 0 : 650);
        } else taskDone();
    }
    function taskDone() {
        const t = G.t;
        G.busy = true;
        record(t, G.mist, performance.now() - G.t0);
        $$(".eq .sl").forEach((x) => {
            x.textContent = answerFor(x.dataset.k);
            x.className = "sl ok";
        });
        if (G.covered) removeCloud();
        if ($(".gift")) uncover();
        $$(".tray").forEach((tr) => tr.classList.remove("active"));
        $$(".sceneIn .it").forEach((it) => (it.style.visibility = ""));
        clearCount();
        const eq = center($(".eq"));
        confetti(eq.x, eq.y, 40);
        setTimeout(() => sfx.win(), 150);
        const praise = pick(["Brawo!", "Super!", "Świetnie!", "Ekstra!", "Mistrz!", "Świetnie!", "Tak jest!", "Świetnie!"]);
        hint(praise, false);
        // gwiazdki lecą do paska
        const n = roundStars(starsFor(t, G.helped || G.mist >= 2), G.i, G.total);
        G.got[G.i] = n;
        // v1.36 (autor: czytanie całego działania trwało za długo): tylko pochwała i gwiazdki;
        // pochwała z nagrań tylko, gdy jest nagrana — bez mieszania z głosem telefonu
        // v1.37 (autor): bez zdań o gwiazdkach — tylko działanie albo sama pochwała (gdy nagrana)
        if (cfg.po === "dzialanie") say(eqWords(t) + " To jest " + t.C + ".", true, true);
        else if (!clipOn() || clipPlan(praise, clipSet())) say(praise);
        const anim = giveStars(n, $(".eq"));
        G.i++;
        drawProg();
        setTimeout(() => {
            if (!G || G.t !== t) return;
            if (G.i >= G.total) {
                // koniec rundy dopiero, gdy lektor przeczyta całe działanie i pochwałę
                return Promise.all([sayDone(8000), anim]).then(() => G && G.t === t && roundWin());
            }
            $(".pad").hidden = true;
            $(".nextBtn").hidden = false;
        }, 1300);
    }
    $(".nextBtn").onclick = () => {
        if (!G) return;
        sfx.key();
        $(".nextBtn").hidden = true;
        nextTask();
    };

    // ── Koniec rundy ────────────────────────────────────────────────
    function roundWin() {
        D.rounds++;
        D.tot.finish++;
        addGold(ROUND_GOLD, G.cnt); // premia za całą rundę (v1.14)
        syncVis();
        store();
        if (EMBED) parent.postMessage("wl-win", PARENT_ORIGIN); // w Łatce: nagroda dla pieska
        $(".win").hidden = false;
        // podsumowanie: ile gwiazdek każdego koloru w tej rundzie (złote razem z zamianą)
        const cnt = G.cnt,
            box = $(".winSum");
        box.innerHTML = "";
        [
            [cnt.p, pinkStar],
            [cnt.g, goldStar],
            [cnt.b, blueStar],
        ].forEach(([n, mk], i) => {
            const row = document.createElement("div");
            row.className = "wsRow" + (n ? "" : " zero");
            row.style.animationDelay = 0.3 + i * 0.2 + "s";
            row.appendChild(mk(54));
            const b = document.createElement("b");
            b.textContent = "× " + n;
            row.appendChild(b);
            box.appendChild(row);
        });
        const wc = $(".winCup");
        wc.innerHTML = "";
        wc.appendChild(cnt.p ? pinkStar(130) : cnt.g ? goldStar(130) : blueStar(130));
        sfx.win();
        say(vary(V_KONIEC) + (cnt.p ? " Masz różową gwiazdę!" : ""), false);
        const burst = () => {
            if ($(".win").hidden) return;
            confetti(innerWidth * (0.2 + Math.random() * 0.6), innerHeight * 0.45, 30, 1.2);
        };
        burst();
        setTimeout(burst, 600);
        setTimeout(burst, 1300);
        G.t = null;
    }
    // „Dalej” na ekranie końca rundy: następna runda
    $(".againBtn").onclick = () => {
        goFull();
        sfx.key();
        startRound();
    };
    // v1.45 (prośba autora): przycisk sklepu po zakończeniu rundy
    $(".winShop").onclick = () => {
        sfx.key();
        goHome();
        openShop();
    };
    $(".homeBtn").onclick = () => {
        if (G && G.t) D.tot.home++;
        store();
        goHome();
    };
    function randStartBg() {
        const n = 1 + Math.floor(Math.random() * 3);
        // v1.100: tło 2 (wiatrak i stodoła) to JPEG z poprawionej grafiki Arka; 1 i 3 zostają SVG
        const ext = n === 2 ? "jpg" : "svg";
        $(".startBg").style.backgroundImage = "url(assets/start/start" + n + "." + ext + "?v=100)";
    }
    function goHome() {
        G = null;
        randStartBg();
        if (window.speechSynthesis) speechSynthesis.cancel();
        $(".play").hidden = true;
        $(".win").hidden = true;
        $(".news").hidden = true;
        $(".start").hidden = false;
        document.body.className = "w-sad";
        applyFrame();
        drawCounter();
    }
    // licznik gwiazdek na ekranie startowym: niebieskie /5, złote /10, różowe wszystkie
    function drawCounter() {
        $(".cntB").textContent = D.blue + "/" + BLUE_N;
        $(".cntG").textContent = D.bar + "/10";
        $(".cntP").textContent = D.pink;
    }
    // działanie na ekranie startowym zmienia się co chwilę, „?” w różnych miejscach
    let demoT = 0;
    function demoTick() {
        clearTimeout(demoT);
        const box = $(".demo");
        if (!$(".start").hidden && box) {
            const add = Math.random() < 0.5,
                A = add ? rnd(1, 6) : rnd(3, 9),
                B = add ? rnd(1, 9 - A) : rnd(1, A - 1),
                C = add ? A + B : A - B,
                q = pick(["a", "b", "c"]),
                v = { a: A, b: B, c: C },
                cell = (k) => '<span class="dn' + (k === q ? " q" : "") + '" data-k="' + k + '">' + (k === q ? "?" : v[k]) + "</span>";
            box.innerHTML = cell("a") + '<span class="ds ' + (add ? "add" : "sub") + '">' + (add ? "+" : "−") + "</span>" + cell("b") + '<span class="ds">=</span>' + cell("c");
            box.classList.remove("swap");
            void box.offsetWidth;
            box.classList.add("swap");
            // po chwili „?” zamienia się w odpowiedź
            setTimeout(() => {
                const el = box.querySelector(".q");
                if (!el) return;
                el.textContent = v[q];
                el.className = "dn res pop";
            }, 1900);
        }
        demoT = setTimeout(demoTick, 3600);
    }
    // ── Nowość: nowe działanie ──────────────────────────────────────
    function showNews(kind, onOk) {
        const el = $(".news"),
            sign = $(".newsSign"),
            ex = $(".newsEx");
        sign.className = "newsSign " + kind;
        sign.textContent = kind === "sub" ? "−" : "?";
        $(".newsName").textContent = kind === "sub" ? "Odejmowanie" : "Czego brakuje?";
        ex.innerHTML = "";
        const row = document.createElement("div"),
            eqs = document.createElement("div");
        row.className = "row";
        eqs.className = "eqs";
        if (kind === "sub") {
            const its = [];
            for (let i = 0; i < 5; i++) row.appendChild((its[i] = thing({ sh: shopById("n_jablko") }, 44)));
            eqs.innerHTML = "<span>5</span><span style='color:#ff8a3d'>−</span><span>2</span><span>=</span><span class='r'>3</span>";
            eqs.style.visibility = "hidden";
            setTimeout(() => {
                [its[3], its[4]].forEach((s, j) =>
                    setTimeout(() => {
                        s.style.transition = "opacity .4s, filter .4s";
                        s.style.opacity = 0.25;
                        s.style.filter = "grayscale(1)";
                        sfx.poof();
                    }, j * 400)
                );
                setTimeout(() => (eqs.style.visibility = ""), 1000);
            }, 900);
            say("Teraz odejmujemy! Było pięć. Dwa zniknęły. Zostały trzy.");
        } else {
            for (let i = 0; i < 3; i++) row.appendChild(thing({ sh: shopById("n_gruszka") }, 40));
            const plus = document.createElement("b");
            plus.textContent = "+";
            plus.style.cssText = "font-size:34px;color:#2f8fe0;margin:0 4px";
            row.appendChild(plus);
            const gift = document.createElement("div");
            gift.className = "gift";
            gift.style.cssText = "position:relative;width:48px;height:48px;border-width:3px";
            gift.innerHTML = "<b style='font-size:26px'>?</b>";
            row.appendChild(gift);
            eqs.innerHTML = "<span>3</span><span style='color:#2f8fe0'>+</span><span class='q'>?</span><span>=</span><span>5</span>";
            say("Czego brakuje? Mamy trzy. Ile trzeba dodać, żeby było pięć?");
        }
        ex.append(row, eqs);
        sfx.magic();
        el.hidden = false;
        $(".bigOk").onclick = () => {
            el.hidden = true;
            D.seen[kind] = true;
            store();
            sfx.key();
            onOk();
        };
    }

    // ── Rodzic ──────────────────────────────────────────────────────
    let pQ = null,
        pBuf = "",
        resetArmed = false;
    function pNewQ() {
        pQ = { a: rnd(6, 9), b: rnd(6, 9) };
        $(".pQ").textContent = pQ.a + " × " + pQ.b + " = ?";
        pBuf = "";
        $(".pIn").innerHTML = "&nbsp;";
    }
    buildPad($(".pPad"), ["1", "2", "3", "4", "5", "6", "7", "8", "9", "⌫", "0", "OK"], pPress);
    function pPress(k) {
        if (k === "⌫") pBuf = pBuf.slice(0, -1);
        else if (k === "OK") {
            if (pQ && +pBuf === pQ.a * pQ.b) {
                $(".pGate").hidden = true;
                $(".pBody").hidden = false;
                renderParent();
                return;
            }
            const f = $(".pGate");
            f.classList.remove("bad");
            void f.offsetWidth;
            f.classList.add("bad");
            return pNewQ();
        } else if (pBuf.length < 3) pBuf += k;
        $(".pIn").innerHTML = pBuf || "&nbsp;";
    }
    $(".pGate").onsubmit = (e) => e.preventDefault();
    $(".lockBtn").onclick = () => {
        pNewQ();
        $(".pGate").hidden = false;
        $(".pBody").hidden = true;
        $(".parent").hidden = false;
    };
    $(".pClose").onclick = () => {
        $(".parent").hidden = true;
        resetArmed = false;
        shopResetArmed = false;
    };
    function seg(label, key, opts, note) {
        return (
            '<div class="pOpt"><b>' + label + '</b><div class="seg" data-key="' + key + '">' +
            opts.map(([v, t]) => '<button data-v="' + v + '" class="' + (String(cfg[key]) === String(v) ? "on" : "") + '">' + t + "</button>").join("") +
            "</div>" + (note ? '<p class="pNote">' + note + "</p>" : "") + "</div>"
        );
    }
    function renderParent() {
        const lvOpts = LV.map((l, i) => [i, i + 1 + ". " + l.ex + " <small>(" + l.t + ")</small>"]);
        const week = [];
        for (let d = 6; d >= 0; d--) {
            const k = new Date(Date.now() - d * 86400000).toISOString().slice(0, 10);
            week.push(D.days[k] || 0);
        }
        const dots = (lvl, max) => Array.from({ length: max + 1 }, (_, i) => '<i class="' + (i <= lvl ? "on" : "") + '"></i>').join("");
        const rows = ["add", "sub", "miss"]
            .map((k) => {
                const s = D[k],
                    on = s.on || cfg.ops !== "auto";
                if (!on) return '<div class="pRow off"><b>' + NAMES[k] + "</b><small>jeszcze zablokowane — odblokuje się samo, gdy łatwiejsze działanie pójdzie pewnie</small></div>";
                return (
                    '<div class="pRow"><b>' + NAMES[k] + '</b><span class="pDots">' + dots(s.lvl, autoMax()) + "</span><small>poziom " + (s.lvl + 1) + " (" + LV[s.lvl].t + ")" +
                    (s.n ? " · bez pomyłek " + Math.round((s.ok / s.n) * 100) + "% · średnio " + String(Math.round(s.ms / s.n / 100) / 10).replace(".", ",") + " s · " + s.n + " zadań" : " · jeszcze bez zadań") +
                    (k !== "miss" ? " · zasłanianie: etap " + ((s.st || 0) + 1) + "/2" : "") + "</small></div>"
                );
            })
            .join("");
        const mist = Object.entries(D.err)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 6)
            .map(([k, n]) => k.replace(/^(.)(\d+),(\d+)$/, "$2 $1 $3") + " (" + n + "×)")
            .join(", ");
        $(".pBody").innerHTML =
            '<div class="pTtl">Ustawienia</div>' +
            '<div class="pSec">Trudność</div>' +
            seg("Działania w rundzie", "ops", [["add", "Tylko +"], ["sub", "Tylko −"], ["both", "+ i −"], ["auto", "Gra dobiera"]], "„Gra dobiera”: zaczyna od dodawania, odejmowanie odblokowuje się samo. Zadania z „?” (czego brakuje) dochodzą po 5 zadaniach przy „+ i −” i „Gra dobiera”.") +
            seg("Poziom startowy", "start", lvOpts, "Gra zaczyna od tego poziomu i dalej sama dobiera trudność w górę i w dół. Zmiana działa od razu (i po resecie).") +
            seg("Trzymaj ten poziom", "hold", [[true, "Tak"], [false, "Nie"]], "„Tak”: zawsze poziom startowy, bez zmian trudności.") +
            seg("Gra dobiera do", "r20", [[false, "10"], [true, "20"]], "Zasłanianie (do 10) gra dobiera sama, osobno dla + i −: 1 — wszystko widać, 2 — po wpisaniu dwóch liczb chmurka zasłania owoce przed wynikiem. „W głowie” (do 20): chmurka zasłania owoce.") +
            '<div class="pSec">Ustawienia</div>' +
            seg("Zadań w rundzie", "tasks", [[3, "3"], [5, "5"], [8, "8"], [10, "10"]]) +
            seg("Czytanie na głos", "voice", [[true, "Tak"], [false, "Nie"]], window.speechSynthesis ? (plVoice ? "Głos: " + plVoice.name : "Brak polskiego głosu w tym urządzeniu — może czytać obcym akcentem.") : "To urządzenie nie umie czytać na głos.") +
            (CLIPS_ENABLED ? seg("Lektor", "lek", [["nagrany", "Nagrany"], ["telefon", "Głos telefonu"]], "„Nagrany”: prawdziwe nagrania pani, gra czyta od razu. Czego nie ma w nagraniach, przeczyta głos telefonu.") : "") +
            '<button type="button" class="pTest">▶ Test głosu</button><p class="pNote pVT"></p>' +
            (!lekOn() && plVoices.length > 1
                ? '<div class="pOpt"><b>Głos lektora</b><div class="pVoices">' +
                  '<button type="button" data-u="" class="' + (vPick ? "" : "on") + '">▶ Sam wybierz <small>(' + (plVoices[0] ? vLabel(plVoices[0]) : "") + ")</small></button>" +
                  plVoices.map((v, i) => '<button type="button" data-i="' + i + '" class="' + (vPick === v.voiceURI ? "on" : "") + '">▶ ' + vLabel(v) + "</button>").join("") +
                  '</div><p class="pNote">Dotknij, żeby posłuchać i wybrać. Głosy „z internetu” brzmią zwykle najładniej, ale bez internetu telefon czyta lokalnym.</p></div>'
                : "") +
            seg("Po dobrym wyniku", "po", [["krotko", "Sama pochwała"], ["dzialanie", "Całe działanie, szybko"]], "„Całe działanie”: lektor szybko powtarza np. „7 dodać 5 To jest 12”. O gwiazdkach mówi tylko przy różowej.") +
            seg("Tempo lektora", "vrate", [["slow", "Wolniej"], ["norm", "Zwykle"], ["fast", "Szybciej"]]) +
            seg("Głosy", "vmix", [[false, "Jeden głos"], [true, "Na zmianę: pani i pan"]], lekOn() && !CLIP_SETS.includes("pan") ? "Nagrań pana jeszcze nie ma — nagrany lektor czyta głosem pani." : "Głos zmienia się przy każdym zadaniu. Gdy telefon nie ma męskiego polskiego głosu, ten sam głos czyta niżej.") +
            seg("Dźwięki", "sound", [[true, "Tak"], [false, "Nie"]]) +
            seg("Tło wokół gry", "frame", Object.entries(FRAMES), "Pas na górze i na dole zostawia miejsce na kamerę i gesty telefonu.") +
            seg("Pełny ekran po „Gramy”", "full", [[true, "Tak"], [false, "Nie"]], "Na iPhonie przeglądarki nie pozwalają stronom na pełny ekran — tam warto dodać grę do ekranu początkowego.") +
            '<div class="pSec">Postępy</div>' + rows +
            '<div class="pSec">Do powtórki</div><p class="pNote" style="font-size:15px">' + (mist || "brak — nic nie wymaga powtórki") + "</p>" +
            '<div class="pSec">Ostatnie 7 dni (zadania)</div><p class="pNote" style="font-size:15px">' + week.join(" · ") + "</p>" +
            '<table class="pTab"><tr><td>Rundy rozpoczęte</td><td>' + D.tot.start + "</td></tr><tr><td>Rundy dokończone</td><td>" + D.tot.finish + "</td></tr><tr><td>Niebieskie gwiazdki</td><td>" + D.blues + "</td></tr><tr><td>Złote gwiazdki</td><td>" + D.stars + "</td></tr><tr><td>Różowe gwiazdy</td><td>" + D.pink + "</td></tr><tr><td>Wyjścia w trakcie</td><td>" + D.tot.home + "</td></tr><tr><td>Zadania razem</td><td>" + D.tasks + "</td></tr></table>" +
            '<button class="pReset">' + (resetArmed ? "Na pewno? Dotknij jeszcze raz" : "Zacznij naukę od nowa") + "</button>" +
            '<p class="pNote">Zeruje poziomy, etapy, postępy i gwiazdki. Ustawienia i kupione rzeczy zostają.</p>' +
            '<div class="pSec">Sklep</div>' +
            seg("Sklep z gwiazdkami", "shop", [[true, "Pokaż"], [false, "Ukryj"]], "Dziecko wydaje niebieskie, złote i różowe gwiazdki z licznika na zwierzątka i klawiatury. Wydawanie nie cofa poziomów.") +
            seg("Ceny", "cheap", [[false, "Zwykłe"], [true, "Tańsze (o połowę)"]], "Ceny od 1 do 3 gwiazdek (niebieskie, złote albo różowe); tańsze: wszystko 1–2. Klawiatury też w sklepie.") +
            '<p class="pNote" style="font-size:15px">Do wydania: ' + D.blue + " niebieskich, " + D.bar + " złotych, " + D.pink + " różowych · kupione: " + Object.keys(D.own).filter((id) => !NO_COUNT.has(id)).length + " z " + SHOP_ALL.length + "</p>" +
            '<button class="pShopReset">' + (shopResetArmed ? "Na pewno? Dotknij jeszcze raz" : "Oddaj gwiazdki i wyzeruj zakupy") + "</button>" +
            '<p class="pNote">Kupione rzeczy znikają, a wydane gwiazdki wracają do portfela.</p>';
        $$(".pBody .seg").forEach((sg) =>
            sg.querySelectorAll("button").forEach(
                (b) =>
                    (b.onclick = () => {
                        const key = sg.dataset.key,
                            v = b.dataset.v;
                        cfg[key] = v === "true" ? true : v === "false" ? false : /^\d+$/.test(v) ? +v : v;
                        if (key === "start") applyStart();
                        store();
                        renderParent();
                        if (key === "sound" && cfg.sound) sfx.good();
                        if (key === "frame") applyFrame();
                        if (key === "lek" && lekOn()) clipStart();
                        if ((key === "voice" && cfg.voice) || key === "lek") say("Cześć! Liczymy razem.");
                        if (key === "vrate") say("Jeden, dwa, trzy, cztery, pięć.");
                        if (key === "po") cfg.po === "dzialanie" ? say("7 dodać 5 To jest 12.", true, true) : say("Super!");
                        if (key === "vmix" && cfg.vmix) (vTurn = 1), say("Cześć! Dziś raz ty, raz ja!");
                        if (key === "shop") $(".shopBtn").hidden = !cfg.shop;
                    })
            )
        );
        $$(".pVoices button").forEach(
            (b) =>
                (b.onclick = () => {
                    const v = b.dataset.i !== undefined ? plVoices[+b.dataset.i] : null;
                    vPick = cfg.vpick = v ? v.voiceURI : "";
                    voices();
                    store();
                    renderParent();
                    sq = [];
                    gen++;
                    curU = null;
                    try {
                        SS().cancel();
                    } catch (e) {}
                    setTimeout(() => speakNow("Cześć! Jeden, dwa, trzy. Liczymy razem."), 120);
                })
        );
        // Test głosu: czyta zdanie i pokazuje, co odpowiedziało urządzenie
        $(".pTest").onclick = () => {
            if (lekOn() && cfg.voice) {
                const ok = clipSay("Cześć! Liczymy razem.", true);
                $(".pVT").textContent = "Nagrany lektor: " + CL.got + " z " + CL.want + " nagrań" + (CL.err ? ", błędy: " + CL.err : "") + (ok ? " · czyta ✓" : " · nagrania jeszcze się wczytują albo ich brak — czyta głos telefonu");
                if (ok) return;
            }
            const out = $(".pVT"),
                ss = SS(),
                vs = ss ? ss.getVoices() : [],
                pl = vs.filter((v) => /^pl/i.test(v.lang)).length;
            if (!ss) return (out.textContent = "Ta przeglądarka nie ma lektora.");
            voices();
            const info = "Głosów: " + vs.length + " (polskich: " + pl + ")" + (plVoice ? ", wybrany: " + plVoice.name : "") + (cfg.voice ? "" : " · Czytanie na głos jest wyłączone!");
            out.textContent = info + " · czytam…";
            sq = [];
            gen++;
            curU = null;
            try {
                ss.cancel();
            } catch (e) {}
            let started = false;
            speakNow("Jeden, dwa, trzy. Czary-mary! Liczymy razem.", (ev, err) => {
                if (ev === "start") started = true;
                out.textContent = info + (ev === "start" ? " · czyta ✓" : ev === "end" ? (started ? " · przeczytane ✓" : " · koniec bez czytania ✗") : " · błąd: " + err + " ✗");
            });
            setTimeout(() => {
                if (!started && out.textContent.endsWith("czytam…")) out.textContent = info + " · brak odpowiedzi lektora ✗ (sprawdź głośność i silnik mowy w ustawieniach telefonu)";
            }, 4000);
        };
        const sr = $(".pShopReset");
        sr.classList.toggle("armed", shopResetArmed);
        sr.onclick = () => {
            if (!shopResetArmed) {
                shopResetArmed = true;
                return renderParent();
            }
            shopResetArmed = false;
            for (const k in D.own) {
                D.blue += D.own[k].b || 0;
                D.bar += D.own[k].g || 0;
                D.pink += D.own[k].p || 0;
            }
            for (const id in D.part) {
                const x = SHOP_ALL.find((y) => y.id === id);
                if (!x) continue;
                const col = costCol(cost(x));
                if (col === "p") D.pink += D.part[id];
                else if (col === "b") D.blue += D.part[id];
                else D.bar += D.part[id];
            }
            D.part = {};
            while (D.blue >= BLUE_N) (D.blue -= BLUE_N), D.bar++;
            while (D.bar >= 10) (D.bar -= 10), D.pink++;
            D.kb = "kb-tecza";
            applyKb();
            syncVis();
            D.own = {};
            grantFree();
            renderParent();
        };
        const rb = $(".pReset");
        rb.classList.toggle("armed", resetArmed);
        rb.onclick = () => {
            if (!resetArmed) {
                resetArmed = true;
                return renderParent();
            }
            resetArmed = false;
            const keep = { ...cfg },
                cups = D.cups,
                own = D.own;
            D = fresh();
            D.cfg = keep;
            D.own = own; // zakupy zostają (osobny przycisk w sekcji „Sklep”)
            D.cups = cups; // puchary na później — nie kasujemy
            applyStart();
            store();
            location.reload();
        };
    }

    // ── Sklep: gwiazdki z portfela na przedmioty (pixel art, assets/sklep) ──
    // ceny: nb = niebieskie (1–4), g = złote (1–5), pk = różowe (droższe); portfel = licznik (D.blue, D.bar, D.pink)
    const SHOP = [
        {
            id: "podwoda", n: "Pod wodą", sheet: "assets/sklep/podwoda.png?v=6", icon: 0,
            items: [
                { id: "rybka", n: "Rybka", nb: 1 },
                { id: "rozgwiazda", n: "Rozgwiazda", nb: 2 },
                { id: "muszelka", n: "Muszelka", g: 1 },
                { id: "krab", n: "Krab", g: 2 },
                { id: "konik", n: "Konik morski", g: 2 },
                { id: "zolw", n: "Żółw", g: 3 },
                { id: "osmiornica", n: "Ośmiornica", pk: 1 },
                { id: "delfin", n: "Delfin", pk: 2 },
            ],
        },
        {
            id: "las", n: "Las", sheet: "assets/sklep/las.png?v=4", icon: 3,
            items: [
                { id: "jagody", n: "Jagody", nb: 1 },
                { id: "grzyb", n: "Grzybek", nb: 2 },
                { id: "szyszka", n: "Szyszka", g: 1 },
                { id: "jez", n: "Jeżyk", g: 2 },
                { id: "wiewiorka", n: "Wiewiórka", g: 2 },
                { id: "sowa", n: "Sowa", g: 3 },
                { id: "lis", n: "Lisek", pk: 1 },
                { id: "sarna", n: "Sarenka", pk: 2 },
            ],
        },
        {
            id: "plaza", n: "Plaża", sheet: "assets/sklep/plaza.png?v=3", icon: 3,
            items: [
                { id: "pilka", n: "Piłka plażowa", nb: 1 },
                { id: "lopatka", n: "Łopatka", nb: 2 },
                { id: "wiaderko", n: "Wiaderko", g: 1 },
                { id: "lody", n: "Lody", g: 2 },
                { id: "parasol", n: "Parasol", g: 2 },
                { id: "zamek", n: "Zamek z piasku", g: 3 },
                { id: "kolo", n: "Koło ratunkowe", pk: 1 },
                { id: "skrzynia", n: "Skrzynia skarbów", pk: 2 },
            ],
        },
        {
            id: "nawodzie", n: "Na wodzie", sheet: "assets/sklep/nawodzie.png?v=3", icon: 1,
            items: [
                { id: "lilia", n: "Lilia wodna", nb: 1 },
                { id: "kaczka", n: "Kaczuszka", nb: 2 },
                { id: "zabka", n: "Żabka", g: 1 },
                { id: "wazka", n: "Ważka", g: 2 },
                { id: "zaglowka", n: "Żaglówka", g: 2 },
                { id: "bobr", n: "Bóbr", g: 3 },
                { id: "labedz", n: "Łabędź", pk: 1 },
                { id: "statek", n: "Statek", pk: 2 },
            ],
        },
        {
            id: "powietrze", n: "Powietrze", sheet: "assets/sklep/powietrze.png?v=1", icon: 4,
            items: [
                { id: "chmurka", n: "Chmurka", nb: 1 },
                { id: "biedronka", n: "Biedronka", nb: 2 },
                { id: "motylek", n: "Motylek", g: 1 },
                { id: "ptaszek", n: "Ptaszek", g: 2 },
                { id: "balon", n: "Balon", g: 2 },
                { id: "latawiec", n: "Latawiec", g: 3 },
                { id: "samolot", n: "Samolot", pk: 1 },
                { id: "tecza", n: "Tęcza", pk: 2 },
            ],
        },
        {
            id: "boisko", n: "Boisko", sheet: "assets/sklep/boisko.png?v=2", icon: 0,
            items: [
                { id: "pilkan", n: "Piłka", nb: 1 },
                { id: "gwizdek", n: "Gwizdek", nb: 2 },
                { id: "skakanka", n: "Skakanka", g: 1 },
                { id: "kosz", n: "Piłka do kosza", g: 2 },
                { id: "hulajnoga", n: "Hulajnoga", g: 2 },
                { id: "rower", n: "Rower", g: 3 },
                { id: "medal", n: "Medal", pk: 1 },
                { id: "puchar", n: "Puchar", pk: 2 },
            ],
        },
        {
            id: "zima", n: "Zima", sheet: "assets/sklep/zima.png?v=1", icon: 5,
            items: [
                { id: "platek", n: "Płatek śniegu", nb: 1 },
                { id: "rekawiczka", n: "Rękawiczka", nb: 2 },
                { id: "kakao", n: "Kubek kakao", g: 1 },
                { id: "balwanek", n: "Bałwanek", g: 2 },
                { id: "sanki", n: "Sanki", g: 2 },
                { id: "pingwin", n: "Pingwin", g: 3 },
                { id: "foka", n: "Foka", pk: 1 },
                { id: "misp", n: "Miś polarny", pk: 2 },
            ],
        },
        {
            id: "wies", n: "Wieś", sheet: "assets/sklep/wies.png?v=1", icon: 4,
            items: [
                { id: "jajko", n: "Jajko", nb: 1 },
                { id: "marchewka", n: "Marchewka", nb: 2 },
                { id: "kurczak", n: "Kurczaczek", g: 1 },
                { id: "kura", n: "Kura", g: 2 },
                { id: "swinka", n: "Świnka", g: 2 },
                { id: "owca", n: "Owieczka", g: 3 },
                { id: "krowa", n: "Krówka", pk: 1 },
                { id: "traktor", n: "Traktor", pk: 2 },
            ],
        },
    ];
    // ── v1.40: nowe zestawy ikon (pixel art w stylu delfina, siatka 29), stare 8 biomów (64 rzeczy) schowane ze sklepu ──
    // Kupione rzeczy ze starych biomów zostają (plansze, kolekcja), ale sklep ich nie pokazuje.
    // Zestaw = strona: [id, nazwa, karta tła, [[id rysunku, nazwa] …]] od najłatwiejszych do najrzadszych (arkusz assets/sklep/z_<id>.png,
    // generuje propozycje/eksport-zestawy.js). Ceny rosną w kolejności odkrywania (SKLEP.md, wersja B): 1–2 niebieskie, 1–3 złote, różowe.
    SHOP.forEach((b) => (b.old = 1));
    const SETS = [
        // Domowe zwierzątka (v1.62): arkusz z gładkich główek autora — generuje propozycje/narzedzia/domowe-arkusz-gladki.py
        ["domowe", "Domowe zwierzątka", "wies", [["z_kot","Kotek"],["z_piesA","Piesek"],["z_krolik","Króliczek"],["z_swinka","Świnka"],["z_mysz","Myszka"],["z_kura","Kurka"],["z_krowa","Krówka"],["z_owca","Owieczka"],["z_piesB","Szczeniaczek"],["z_piesC","Piesek z kokardką"],["z_konik","Konik"],["z_kaczuszka","Kaczuszka"]]],
        // Rybki (v1.63): arkusz pixel art autora — generuje propozycje/narzedzia/rybki-arkusz-gladki.py
        ["rybki", "Rybki", "podwoda", [["r_rybka","Rybka"],["r_klaun","Rybka klaun"],["r_ziel","Zielona rybka"],["r_konik","Konik morski"],["r_muszla","Przegrzebek"],["r_krewetka","Krewetka"],["r_rozgwiazda","Rozgwiazda"],["r_orka","Orka"]]],
        ["slodycze", "Słodycze", "slodycze", [["s_lizak","Lizak"],["s_ciastko","Ciastko"],["s_cukierek","Cukierek"],["s_rozek","Lody w rożku"],["s_patyk","Lody na patyku"],["s_makaronik","Makaroniki"],["s_galaretka","Galaretka"],["s_precel","Precel"],["s_czekolada","Czekolada"],["s_piernik","Pierniczek"],["s_arbuz","Arbuzowy lód"],["s_puchar","Puchar lodów"]]],
        ["owoce", "Owoce", "wies", [["n_jablko","Jabłko"],["n_banany","Banany"],["n_pomarancza","Pomarańcza"],["n_gruszka","Gruszka"],["n_cytryna","Cytryna"],["n_winogrono","Winogrono"],["n_brzoskwinia","Brzoskwinia"],["n_kiwi","Kiwi"],["n_truskawka","Truskawka"],["n_wisienki","Wiśnie"],["n_arbuzik","Arbuz"],["n_ananasek","Ananas"]]],
        ["safari", "Safari", "safari", [["z_lew","Lew"],["z_slon","Słoń"],["z_zyrafa","Żyrafa"],["z_zebra","Zebra"],["z_malpka","Małpka"],["z_hipcio","Hipopotam"],["z_tygrys","Tygrys"],["z_nosorozec","Nosorożec"],["z_gepard","Gepard"],["z_lampart","Lampart"],["z_flaming","Flaming"],["z_wielblad","Wielbłąd"]]],
        // v1.81: Ptaki rosną z 8 do 12; arkusz Arka (pixel art 3×4, ptaki-arkusz-pixel.py -> assets/sklep/z_ptaki.png); id dawnych 8 zostają
        ["ptaki", "Ptaki", "ptaki", [["p_kaczka","Kaczuszka"],["p_kogut","Kura"],["p_sowa","Sowa"],["p_pingwin","Pingwin"],["p_labedz","Łabędź"],["p_tukan","Tukan"],["p_ara","Papuga ara"],["p_pelikan","Pelikan"],["p_flaming","Flaming"],["p_paw","Paw"],["p_dzieciol","Dzięcioł"],["p_rudzik","Rudzik"]]],
        ["zabawki", "Zabawki", "boisko", [["t_klocki","Klocki"],["t_piramidka","Piramidka"],["t_konik","Konik na biegunach"],["t_robot","Robot"],["t_samolot","Samolocik"],["t_dino","Dinozaur"],["t_latawiec","Latawiec"],["t_wiatraczek","Wiatraczek"],["t_misio","Miś"],["t_pociag","Pociąg"],["t_autko","Autko"],["t_baczek","Bączek"]]],
        // Warzywa (v1.68): 12 ikon od autora (pixel art, siatka 3x4) — propozycje/narzedzia/warzywa-arkusz-pixel.py -> assets/sklep/z_warzywa.png; id dawnych 8 zostają
        ["warzywa", "Warzywa", "wies", [["n_marchewka","Marchewka"],["n_pomidor","Pomidor"],["n_ogorek","Ogórek"],["n_kukurydza","Kukurydza"],["n_papryka","Papryka"],["n_brokul","Brokuł"],["n_cebula","Cebula"],["n_ziemniak","Ziemniak"],["n_bakazan","Bakłażan"],["n_rzodkiewka","Rzodkiewka"],["w_dynia","Dynia"],["n_groszek","Groszek"]]],
        ["kosmos", "Kosmos", "kosmos", [["k_rakieta","Rakieta"],["k_ksiezyc","Księżyc"],["k_slonce","Słońce"],["k_gwiazda","Spadająca gwiazda"],["k_saturn","Saturn"],["k_kosmita","Kosmita"],["k_ufo","UFO"],["k_teleskop","Teleskop"],["k_astronauta","Astronauta"],["k_ziemia","Ziemia"],["k_satelita","Satelita"],["k_lazik","Łazik"]]],
        // v1.83: Zimowe pupile rosną z 8 do 12 (arkusz od autora)
        ["zimapupile", "Zimowe pupile", "zima", [["zm_zajac","Zajączek"],["zm_mis","Miś"],["zm_pingwin","Pingwinek"],["zm_jez","Jeżyk"],["zm_lis","Liska"],["zm_sowa","Sówka"],["zm_jelen","Jelonek"],["zm_los","Łoś"],["zm_niedzwiedz","Miś polarny"],["zm_husky","Husky"],["zm_foka","Foczka"],["zm_wiewiorka","Wiewiórka"]]],
        ["las", "Leśne zwierzątka", "las", [["z_jez","Jeżyk"],["z_mis","Niedźwiadek"],["z_szop","Szop"],["z_sowa","Sówka"],["z_bobr","Bóbr"],["z_jelen","Jelonek"],["z_dzik","Dzik"],["z_lis","Lisek"],["z_wiewiorka","Wiewiórka"],["z_borsuk","Borsuk"],["z_wilk","Wilczek"],["z_pregowiec","Pręgowiec"]]],
        ["instrumenty", "Instrumenty", "boisko", [["i_gitara","Gitara"],["i_trabka","Trąbka"],["i_pianino","Fortepian"],["i_akordeon","Akordeon"],["i_saksofon","Saksofon"],["i_rog","Waltornia"],["i_harfa","Harfa"],["i_elektryczna","Gitara elektryczna"],["i_beben","Bęben"],["i_ksylofon","Ksylofon"],["i_marakasy","Marakasy"],["i_tamburyn","Tamburyn"]]],
        ["daleko", "Dalekie kraje", "las", [["z_panda","Panda"],["z_koala","Koala"],["z_papuga","Papużka"],["z_kangur","Kangur"],["z_tukan","Tukan"],["z_leniwiec","Leniwiec"],["z_lama","Lama"],["z_krokodyl","Krokodylek"]]],
        ["woda", "Woda i lód", "woda", [["z_pingwin","Pingwinek"],["z_foka","Foczka"],["z_kaczka","Kaczuszka"],["z_zabka","Żabka"],["z_wydra","Wydra"],["z_mors","Mors"],["z_meduza","Meduza"],["z_wieloryb","Wieloryb"],["z_zolw","Żółwik"],["z_krab","Krab"],["z_delfin","Delfin"],["z_osmiornica","Ośmiornica"]]],
        ["stworki", "Małe stworki", "las", [["z_biedronka","Biedronka"],["z_motylek","Motylek"],["z_pszczola","Pszczółka"],["z_slimak","Ślimaczek"],["z_zuczek","Żuczek"],["z_wazka","Ważka"],["z_gasienica","Gąsieniczka"],["z_nietoperz","Nietoperek"],["z_konik","Konik polny"],["z_pajak","Pająk"],["z_swietlik","Świetlik"],["z_mrowka","Mrówka"]]],
        ["skarby", "Zimowe skarby", "zima", [["z_choinka","Choinka"],["z_bombka","Bombka"],["z_prezent","Prezent"],["z_balwan","Bałwanek"],["z_laska","Cukrowa laska"],["z_skarpety","Skarpety"],["z_dzwonki","Dzwonki"],["z_lampki","Lampki"],["z_sniezynka","Śnieżynka"],["z_sweter","Sweter"],["z_ostrokrzew","Ostrokrzew"],["z_wieniec","Czapka Mikołaja"]]],
        // Boisko (v1.59): arkusz z gładkich ikon autora, nie z rysunków pixel art — generuje propozycje/narzedzia/boisko-arkusz-gladki.py
        ["boisko", "Boisko", "boisko", [["bo_pilka","Piłka"],["bo_pacholek","Pachołek"],["bo_getry","Getry"],["bo_koszulka","Strój"],["bo_korek","Korki z piłką"],["bo_rekawica","Rękawica bramkarska"],["bo_bramka","Bramka"],["bo_megafon","Megafon"],["bo_reka","Ręka kibica"],["bo_stoper","Stoper"],["bo_medal","Medal"],["bo_puchar","Puchar"]]],
        // Fast food (v1.60, od v1.61 dwa zestawy po 8) — arkusze robi propozycje/narzedzia/fastfood-arkusz-gladki.py
        ["fastfood", "Na mieście", "slodycze", [["ff_napoj","Napój"],["ff_frytki","Frytki"],["ff_hotdog","Hot dog"],["ff_pizza","Pizza"],["ff_kanapka","Kanapka"],["ff_bulka","Hot dog w bułce"],["ff_kebab","Kebab"],["ff_burger","Burger"]]],
        ["wypieki", "Smakołyki", "slodycze", [["ff_rogalik","Rogalik"],["ff_precel","Precel"],["ff_paczek","Pączek"],["ff_babeczka","Babeczka"],["ff_pierozki","Pierożki"],["ff_sushi","Sushi"],["ff_udko","Udko"],["ff_burrito","Burrito"]]],
        // Plaża (v1.64): arkusz pixel art autora, pierwsze 8 ikon z sheetu 4x4 — generuje propozycje/narzedzia/plaza-arkusz-pixel.py 1
        ["plazaset", "Plaża", "plaza", [["pilka","Piłka plażowa"],["lopatka","Łopatka"],["wiaderko","Wiaderko"],["lody","Lody"],["parasol","Parasol"],["zamek","Zamek z piasku"],["kolo","Koło ratunkowe"],["skrzynia","Skrzynia skarbów"]]],
        // Letnie skarby (v1.64): druga połowa arkusza plażowego autora — propozycje/narzedzia/plaza-arkusz-pixel.py 2
        ["letnie", "Letnie skarby", "plaza", [null,["okulary","Okulary przeciwsłoneczne"],["krem","Krem z filtrem"],["palma","Palma"],["krab","Krab"],["deska","Deska surfingowa"],["muszla","Muszla"],["kokos","Kokos z parasolką"]]],
        // Zima (v1.66): 12 ikon zimowych od autora (gładka grafika, siatka 3x4) — propozycje/narzedzia/zima-arkusz-gladki.py -> assets/sklep/z_zimanowe.png
        ["zimanowe", "Zima", "zima", [["zn_platek","Płatek śniegu"],["zn_rekawiczka","Rękawiczka"],["zn_kakao","Kubek kakao"],["zn_balwan","Bałwanek"],["zn_sanki","Sanki"],["zn_pingwin","Pingwinek"],["zn_foka","Foczka"],["zn_misp","Miś polarny"],["zn_lyzwa","Łyżwa"],["zn_czapka","Czapka z pomponem"],["zn_choinka","Choinka"],["zn_kula","Śnieżna kula"]]],
        // W powietrzu (v1.67): 12 ikon od autora (pixel art, siatka 3x4) — propozycje/narzedzia/powietrze-arkusz-pixel.py -> assets/sklep/z_wpowietrzu.png; id dawnych rzeczy zostają
        ["wpowietrzu", "W powietrzu", "powietrze", [["chmurka","Chmurka"],["biedronka","Biedronka"],["motylek","Motylek"],["ptaszek","Ptaszek"],["balon","Balon"],["latawiec","Latawiec"],["helikopter","Helikopter"],["tecza","Tęcza"],["sloneczko","Słoneczko"],["ksiezyc","Księżyc"],["samolot","Samolot"],["samolocik","Samolocik"]]],
        // W ogrodzie (v1.76): 12 ikon od autora (pixel art, PNG, siatka 3x4) — propozycje/narzedzia/wogrodzie-arkusz-gladki.py -> assets/sklep/z_wogrodzie.png; nowe id (stary zestaw „Z ogrodu” zostaje schowany)
        ["wogrodzie", "W ogrodzie", "wies", [["og_konewka","Konewka"],["og_waz","Wąż ogrodowy"],["og_narzedzia","Łopatka i widły"],["og_kwiatek","Kwiat w doniczce"],["og_taczka","Taczka"],["og_kalosze","Kalosze"],["og_slonecznik","Słonecznik"],["og_sekator","Sekator"],["og_kapelusz","Słomkowy kapelusz"],["og_nasiona","Torebka nasion"],["og_budka","Budka lęgowa"],["og_kosz","Kosz warzyw"]]],
        // Domowe gospodarstwo (v1.88): 12 ikon od autora (pixel art, PNG, siatka 3x4) + 3 tła JPEG (sad, łąka z wiatrakiem, podwórko) — propozycje/narzedzia/gospodarstwo-arkusz-gladki.py -> assets/sklep/z_gospodarstwo.png
        ["gospodarstwo", "Domowe gospodarstwo", "gospodarstwo", [["dg_krowa","Krowa"],["dg_swinia","Świnia"],["dg_owca","Owca"],["dg_kon","Koń"],["dg_koza","Koza"],["dg_osiol","Osioł"],["dg_kogut","Kogut"],["dg_kura","Kura"],["dg_ges","Gęś"],["dg_kurczaczek","Kurczaczek"],["dg_pies","Pies pasterski"],["dg_indyk","Indyk"]]],
        // Domowe pupile (v1.85): 12 ikon od autora (pixel art, PNG, siatka 3x4) + 3 własne karty tła (pokój, ogródek, taras) — propozycje/narzedzia/pupile-arkusz-gladki.py -> assets/sklep/z_pupile.png
        // Dinozaury (v1.122): 12 ikon od autora (pixel art, PNG 4x3, propozycje/narzedzia/dinozaury-arkusz-gladki.py -> assets/sklep/z_dinozaury.png) + 3 tła SVG (dżungla, zachód z wulkanem, bagno)
        ["dinozaury", "Dinozaury", "dinozaury", [["di_tyranozaur","Tyranozaur"],["di_triceratops","Triceratops"],["di_diplodok","Diplodok"],["di_stegozaur","Stegozaur"],["di_pterodaktyl","Pterodaktyl"],["di_jajo","Jajo dinozaura"],["di_kosc","Kość"],["di_wulkan","Wulkan"],["di_paproc","Paproć"],["di_zab","Ząb"],["di_slad","Ślad łapy"],["di_raptor","Raptor w skorupce"]]],
        ["pupile", "Domowe pupile", "pupile", [["dp_pies","Piesek"],["dp_kot","Kotek"],["dp_krolik","Króliczek"],["dp_chomik","Chomik"],["dp_swinka","Świnka morska"],["dp_papuzka","Papużka"],["dp_rybka","Złota rybka"],["dp_zolw","Żółwik"],["dp_fretka","Fretka"],["dp_jez","Jeżyk"],["dp_mysz","Myszka"],["dp_kanarek","Kanarek"]]],
    ];
    const PRICE = {
        8: [{ nb: 1 }, { nb: 2 }, { g: 1 }, { g: 2 }, { g: 2 }, { g: 3 }, { pk: 1 }, { g: 5 }],
        10: [{ nb: 1 }, { nb: 2 }, { g: 1 }, { g: 2 }, { g: 2 }, { g: 3 }, { g: 2 }, { g: 3 }, { pk: 1 }, { pk: 2 }],
        12: [{ nb: 1 }, { nb: 2 }, { g: 1 }, { g: 2 }, { g: 2 }, { g: 3 }, { g: 2 }, { g: 3 }, { pk: 1 }, { pk: 2 }, { g: 3 }, { g: 5 }],
    };
    // v1.70: ceny zamrożone (zasada z SKLEP.md): rzecz, którą dziecko już zobaczyło, zachowuje swoją cenę, gdy zestaw się rozszerza.
    // Zestawy Warzywa i Leśne zwierzątka rosły z 8 do 12; pozycje 6–7 (indeks) w tabeli 12 to złote, a były różowe w tabeli 8.
    const FROZEN = { n_cebula: { pk: 1 }, n_ziemniak: { pk: 2 }, z_dzik: { pk: 1 }, z_lis: { pk: 2 },
        // v1.72: Małe stworki rosną z 8 do 12; stare 8 zachowuje swoje ceny z tabeli 8
        z_biedronka: { nb: 1 }, z_motylek: { nb: 2 }, z_pszczola: { g: 1 }, z_slimak: { g: 2 }, z_zuczek: { g: 2 }, z_wazka: { g: 3 }, z_gasienica: { pk: 1 }, z_nietoperz: { pk: 2 },
        // v1.73: Owoce rosną z 8 do 12; stare 8 zachowuje ceny z tabeli 8
        // v1.78: Safari rośnie z 8 do 12; stare 8 zachowuje ceny z tabeli 8
        z_lew: { nb: 1 }, z_slon: { nb: 2 }, z_zyrafa: { g: 1 }, z_zebra: { g: 2 }, z_malpka: { g: 2 }, z_hipcio: { g: 3 }, z_tygrys: { pk: 1 }, z_nosorozec: { pk: 2 },
        // v1.79: Zabawki rosną z 8 do 12; stare 8 zachowuje ceny z tabeli 8
        t_klocki: { nb: 1 }, t_piramidka: { nb: 2 }, t_konik: { g: 1 }, t_robot: { g: 2 }, t_samolot: { g: 2 }, t_dino: { g: 3 }, t_latawiec: { pk: 1 }, t_wiatraczek: { pk: 2 },
        // v1.81: Ptaki rosną z 8 do 12; stare 8 zachowuje ceny z tabeli 8
        p_kaczka: { nb: 1 }, p_kogut: { nb: 2 }, p_sowa: { g: 1 }, p_pingwin: { g: 2 }, p_labedz: { g: 2 }, p_tukan: { g: 3 }, p_ara: { pk: 1 }, p_pelikan: { pk: 2 },
        // v1.82: Instrumenty rosną z 8 do 12; stare 8 zachowuje ceny z tabeli 8
        i_gitara: { nb: 1 }, i_trabka: { nb: 2 }, i_pianino: { g: 1 }, i_akordeon: { g: 2 }, i_saksofon: { g: 2 }, i_rog: { g: 3 }, i_harfa: { pk: 1 }, i_elektryczna: { pk: 2 },
        n_jablko: { nb: 1 }, n_banany: { nb: 2 }, n_pomarancza: { g: 1 }, n_gruszka: { g: 2 }, n_cytryna: { g: 2 }, n_winogrono: { g: 3 }, n_brzoskwinia: { pk: 1 }, n_kiwi: { pk: 2 },
        // v1.83: Zimowe pupile rosną z 8 do 12; stare 8 zachowuje ceny z tabeli 8
        zm_zajac: { nb: 1 }, zm_mis: { nb: 2 }, zm_pingwin: { g: 1 }, zm_jez: { g: 2 }, zm_lis: { g: 2 }, zm_sowa: { g: 3 }, zm_jelen: { pk: 1 }, zm_los: { pk: 2 },
        // v1.84: Woda i lód rośnie z 8 do 12; stare 8 zachowuje ceny z tabeli 8
        z_pingwin: { nb: 1 }, z_foka: { nb: 2 }, z_kaczka: { g: 1 }, z_zabka: { g: 2 }, z_wydra: { g: 2 }, z_mors: { g: 3 }, z_meduza: { pk: 1 }, z_wieloryb: { pk: 2 },
        // v1.84: Kosmos rośnie z 8 do 12; stare 8 zachowuje ceny z tabeli 8
        k_rakieta: { nb: 1 }, k_ksiezyc: { nb: 2 }, k_slonce: { g: 1 }, k_gwiazda: { g: 2 }, k_saturn: { g: 2 }, k_kosmita: { g: 3 }, k_ufo: { pk: 1 }, k_teleskop: { pk: 2 } };
    // v1.114: jednolity schemat cen (ceny/projekt-schematu-cen.md). Drabinka 1,2,2,3 w każdym kolorze, tylko obniżki (46 rzeczy).
    // Zestaw 8 (i Letnie skarby): pozycja 5 (2 zł) -> 2 nb. Zestaw 12 „typ B”: pozycje 7–8 (2 zł, 3 zł) -> 2 nb, 3 nb. Zestaw 12 „typ A”: pozycje 9–10 (1 ró, 2 ró) -> 2 nb, 3 nb.
    const TYPE_B = new Set(["domowe", "slodycze", "skarby", "boisko", "zimanowe", "wpowietrzu", "wogrodzie", "gospodarstwo", "pupile", "dinozaury"]);
    // v1.119: w paczce (zestawie) ok. 12 rzeczy: 4 różowe (pozycje 3 i 5 za 1 różową, 9 i 11 za 2 różowe). Zestawy krótsze niż 12: 3 różowe (pozycje 3 i 5 za 1, ostatnia za 2).
    // Pozycje dobrane do odkrywania po 2 (visCount): widać zawsze najwyżej 2 różowe. Pozostałe, dawniej różowe, to 3 złote.
    function pinkSlots(p, len, i, setId) {
        const map = len >= 12 ? { 3: 1, 5: 1, 9: 2, 11: 2 } : { 3: 1, 5: 1, [len - 1]: 2 };
        if (map[i]) return { pk: map[i] };
        return p.pk ? { g: 3 } : p;
    }
    function priceOf(setId, len, i) {
        const base = PRICE[len][i];
        if (len === 8 && i === 4) return { nb: 2 };
        if (len === 12) {
            const lo = TYPE_B.has(setId) ? 6 : 8;
            if (i === lo) return { nb: 2 };
            if (i === lo + 1) return { nb: 3 };
        }
        return base;
    }
    SETS.forEach(([id, n, card, its]) => SHOP.push({ id, n, card, sheet: "assets/sklep/z_" + id + ".png?v=17", icon: id === "letnie" ? 1 : 0, sheetLength: its.length, items: its.map((entry, i) => entry && ({ id: entry[0], n: entry[1], i, ...pinkSlots(FROZEN[entry[0]] || priceOf(id, its.length, i), its.length, i, id) })).filter((it) => it && !NO_COUNT.has(it.id)).map((it, pos) => ({ ...it, pos })) }));
    const NEWSETS = SHOP.filter((b) => !b.old);
    // zestawy dostępne od początku; kolejne odblokowuje zagadka (po kupieniu 6 rzeczy z jakiegoś zestawu, najwyżej jeden zestaw dziennie)
    const START_SETS = ["domowe", "rybki", "slodycze", "owoce"];
    const UNLOCK_ALL = !/[?&]zestawy=zagadka/.test(location.search); // v1.40a (prośba autora): wszystkie zestawy od razu; zagadka (`?zestawy=zagadka`) uśpiona
    grantFree();
    // motywy klawiatury (kb: tło klawisza, kr: ramka, dg: kolory cyfr po kolei); tęczowa za darmo
    const KBS = [
        { id: "kb-tecza", n: "Tęczowa", free: 1 },
        { id: "kb-morska", n: "Morska", nb: 2, fx: "bubble", kb: "#e3f4ff", kr: "#4a90c8", dg: ["#1f6fb8", "#1597a8", "#3d6bd8", "#0f7f8f"] },
        { id: "kb-lesna", n: "Leśna", nb: 3, fx: "leaf", kb: "#eef7e0", kr: "#6f9a3e", dg: ["#3e8e41", "#8a5a2b", "#5aa02a", "#b0602a"] },
        { id: "kb-piasek", n: "Piaskowa", g: 1, fx: "sand", kb: "#fff3d6", kr: "#d0a560", dg: ["#e0703a", "#c9861a", "#e8566a", "#d08a20"] },
        { id: "kb-niebo", n: "Niebo", g: 2, fx: "cloud", kb: "linear-gradient(#ffffff, #dff0ff)", kr: "#8fb6e6", dg: ["#3d8ef0", "#8a5bd8", "#2fa6d8", "#6a6ae0"] },
        { id: "kb-boisko", n: "Boisko", g: 3, fx: "grass", kb: "repeating-linear-gradient(90deg, #c9eeb8 0 10px, #b6e6a2 10px 20px)", kr: "#3f8a3f", dg: ["#1f5f1f", "#2b6fb8", "#1f5f1f", "#c0402a"] },
        { id: "kb-cukier", n: "Cukierkowa", pk: 1, fx: "heart", kb: "#fff0f7", kr: "#f29bbd", dg: ["#ff5fa2", "#2fbf9a", "#c06ad8", "#ff8a6a"] },
        { id: "kb-zlota", n: "Złota", pk: 2, fx: "gold", kb: "linear-gradient(#fff8d0, #ffe27a)", kr: "#c9861a", dg: ["#a0620a", "#b8740f", "#8a5208", "#c07a10"] },
        // v1.40: 6 nowych klawiatur (klawiatury-2.html); cls = klasa na .pad (dekoracje klawiszy w CSS), bgk = kolor tła z dg
        { id: "kb-kwiat", n: "Kwiatkowa", nb: 2, cls: "t-kwiat", fx: "petal", kb: "radial-gradient(circle at 50% 50%, #fff6b0 0 32%, transparent 34%), #fff", kr: "#f08ab0", dg: ["#e8457a", "#8a5bd8", "#ff8a3d", "#2f8fe0", "#e8457a", "#8a5bd8", "#ff8a3d", "#2f8fe0", "#e8457a", "#8a5bd8"] },
        { id: "kb-arbuz", n: "Arbuzowa", nb: 3, cls: "t-arbuz", fx: "seed", kb: "radial-gradient(ellipse 6% 10% at 25% 35%, #2a1a12 95%, transparent), radial-gradient(ellipse 6% 10% at 72% 30%, #2a1a12 95%, transparent), radial-gradient(ellipse 6% 10% at 50% 72%, #2a1a12 95%, transparent), linear-gradient(#ff7a8a 0 72%, #f4ffe0 72% 80%, #3aa84a 80%)", kr: "#237a33", dg: ["#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff"] },
        { id: "kb-miod", n: "Miodowa", g: 1, cls: "t-miod", fx: "bee", kb: "linear-gradient(#ffd86a, #f5b52a)", kr: "#9a5a10", dg: ["#6a3a08", "#6a3a08", "#6a3a08", "#6a3a08"] },
        { id: "kb-lody", n: "Lodowa", g: 2, cls: "t-lody", fx: "sprinkle", bgk: 1, kr: "#e0a868", dg: ["#ff9ec4", "#9be0c0", "#c9a0f0", "#ffd36a", "#8ac8ff", "#a8704a", "#ff9ec4", "#9be0c0", "#c9a0f0", "#ffd36a"] },
        { id: "kb-muzyka", n: "Muzyczna", g: 3, cls: "t-muzyka", fx: "note", kb: "#fff", kr: "#2a2a3a", dg: ["#2a2a3a", "#2a2a3a", "#2a2a3a", "#2a2a3a", "#2a2a3a", "#2a2a3a", "#2a2a3a", "#2a2a3a", "#2a2a3a", "#2a2a3a"] },
        { id: "kb-dino", n: "Dinozaurowa", pk: 1, cls: "t-dino", fx: "dino", kb: "radial-gradient(circle at 30% 30%, #8ad86a 0 4px, transparent 5px), radial-gradient(circle at 70% 60%, #8ad86a 0 5px, transparent 6px), radial-gradient(circle at 35% 75%, #8ad86a 0 3px, transparent 4px), #5ab83a", kr: "#2f6f1f", dg: ["#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff", "#fff"] },
    ];
    const RAINBOW = ["#e8457a", "#ff8a3d", "#e0a800", "#3aa84a", "#2f8fe0", "#8a5bd8", "#e8457a", "#ff8a3d", "#3aa84a", "#2f8fe0"];
    const SHOP_ALL = SHOP.flatMap((b) => b.items.map((it, i) => ({ ...it, i: it.i === undefined ? i : it.i, b }))).concat(KBS.map((k) => ({ ...k, kbd: 1 })));
    // sklep (v1.25, pomysł autora): najpierw dwa duże przyciski, potem strony (biom = strona, klawiatury po 4) ze strzałkami i numerami
    const KB_PER = 4;
    let bioPg = 0,
        shopView = "home",
        shopPage = { things: 0, kbs: 0 },
        shopResetArmed = false,
        shopBusy = false;
    const half = (n) => (cfg.cheap ? Math.ceil(n / 2) : n);
    // v1.119: gdy nie ma widocznej niekupionej różowej, ostatnia widoczna niekupiona staje się różową za 1.
    function pinkInfo() {
        const left = SHOP_ALL.filter((x) => !(x.b && x.b.old) && !NO_COUNT.has(x.id) && !x.free && !isOwn(x));
        const vis = left.filter((x) => !x.kbd && shown(x));
        const pick = vis.some((x) => x.pk) || !vis.length ? null : vis[vis.length - 1].id;
        return { pick };
    }
    const cost = (it) => {
        if (it.free) return { b: 0, g: 0, p: 0 };
        const own = isOwn(it) || (it.b && it.b.old);
        const pi = own ? { pick: null } : pinkInfo();
        const pk = it.pk || (pi.pick === it.id ? 1 : 0);
        if (pk) return { b: 0, g: 0, p: cfg.cheap ? 1 : pk };
        return it.nb ? { b: half(it.nb), g: 0, p: 0 } : { b: 0, g: half(it.g), p: 0 };
    };
    const costCol = (c) => (c.p ? "p" : c.b ? "b" : "g");
    const has = (col) => (col === "p" ? D.pink : col === "b" ? D.blue : D.bar);
    const isOwn = (it) => !!(it.free || D.own[it.id]);
    // v1.51 (prośba autora): raty — dziecko odkłada tyle gwiazdek, ile ma; odłożone to pełne gwiazdki na karcie, brakujące to puste kontury
    const nOf = (c) => c.b + c.g + c.p;
    const paidOf = (it) => Math.min(D.part[it.id] || 0, nOf(cost(it)));
    const canBuy = (it) => { const c = cost(it); return has(costCol(c)) >= nOf(c) - paidOf(it); };
    // ── v1.40: zestawy (strony), odkrywanie rzeczy i odblokowywanie kolejnych zestawów ──
    const setOpen = (b) => UNLOCK_ALL || START_SETS.includes(b.id) || D.sets.includes(b.id);
    const SETLIST = () => NEWSETS.filter(setOpen);
    // ile rzeczy zestawu widać: 4 od razu, gdy z widocznych zostaje 1 niekupiona — odkrywają się 2 kolejne (reszta to prezenty „?”)
    function visCount(b) {
        const its = b.items;
        let v = Math.min(4, its.length);
        while (v < its.length && its.slice(0, v).filter((it) => !isOwn({ id: it.id })).length <= 1) v += 2;
        return Math.min(v, its.length);
    }
    const shown = (it) => it.kbd || (!it.b.old && setOpen(it.b) && it.pos < visCount(it.b));
    // zagadka otwiera następny zestaw: potrzebny zestaw z co najmniej 6 kupionymi rzeczami (każdy „zasługuje” na jedno odblokowanie), najwyżej jeden na dzień
    const SET_RIDDLE_MIN = 6;
    const nextLocked = () => NEWSETS.find((b) => !setOpen(b));
    const canRiddle = () => !!nextLocked() && NEWSETS.filter((b) => b.items.filter((it) => D.own[it.id]).length >= SET_RIDDLE_MIN).length > D.sets.length && D.setDay !== today();
    const GEN = {
        b: ["", "jednej niebieskiej gwiazdki", "dwóch niebieskich gwiazdek", "trzech niebieskich gwiazdek", "czterech niebieskich gwiazdek"],
        g: ["", "jednej złotej gwiazdki", "dwóch złotych gwiazdek", "trzech złotych gwiazdek", "czterech złotych gwiazdek", "pięciu złotych gwiazdek"],
        p: ["", "jednej różowej gwiazdy", "dwóch różowych gwiazd", "trzech różowych gwiazd"],
    };
    // obrazek przedmiotu z arkusza (komórka 64 px) albo podgląd klawiatury
    function itemImg(it, size) {
        if (it.kbd) return kbMini(it, size);
        const e = document.createElement("i");
        e.className = "itm";
        e.style.width = e.style.height = size + "px";
        e.style.backgroundImage = "url(" + it.b.sheet + ")";
        e.style.backgroundSize = (it.b.sheetLength || it.b.items.length) * size + "px " + size + "px";
        e.style.backgroundPosition = -it.i * size + "px 0";
        return e;
    }
    // mała klawiatura: 2 rzędy po 3 klawisze w kolorach motywu
    function kbMini(T, size) {
        const e = document.createElement("div");
        e.className = "kbMini" + (T.cls ? " " + T.cls : "");
        e.style.width = size + "px";
        e.style.height = Math.round(size * 0.72) + "px";
        e.style.fontSize = Math.round(size * 0.2) + "px";
        ["1", "2", "3", "4", "5", "OK"].forEach((k, i) => {
            const s = document.createElement("span");
            s.textContent = k;
            if (k === "OK") s.className = "kok";
            else styleKey(s, T, i);
            e.appendChild(s);
        });
        return e;
    }
    function styleKey(el, T, i) {
        const col = (T.dg || RAINBOW)[i % (T.dg || RAINBOW).length];
        el.style.color = col;
        el.style.background = T.bgk ? col : T.kb || "";
        el.style.borderColor = T.kr || "";
        el.style.boxShadow = T.kr ? "0 4px 0 " + T.kr : "";
    }
    // motyw na klawiaturze w grze (D.kb); cyfry po kolei, OK i ⌫ zawsze takie same
    function applyKb() {
        const T = KBS.find((k) => k.id === D.kb && isOwn(k)) || KBS[0];
        let i = 0;
        const pad = $(".pad");
        [...pad.classList].filter((c) => c.startsWith("t-")).forEach((c) => pad.classList.remove(c));
        if (T.cls) pad.classList.add(T.cls);
        $$(".pad .key").forEach((k) => {
            if (k.classList.contains("ok") || k.classList.contains("del")) return;
            if (T.free) k.removeAttribute("style");
            else styleKey(k, T, i);
            i++;
        });
    }
    function drawWallet() {
        $(".wal[data-c='b'] b").textContent = D.blue;
        $(".wal[data-c='g'] b").textContent = D.bar;
        $(".wal[data-c='p'] b").textContent = D.pink;
    }
    // efekt po wciśnięciu klawisza (droższe klawiatury): piasek, chmurki, trawa, serduszka, złote gwiazdki
    const KFX = {
        sand: { n: 10, cls: "kfx sand", col: ["#e8c27a", "#d9a84e", "#f3d9a0"], sz: [5, 8], up: 40, fall: 70, t: 650 },
        cloud: { n: 5, cls: "kfx cloud", sz: [16, 26], up: 46, fall: -20, t: 800 },
        grass: { n: 8, cls: "kfx grass", col: ["#4caf50", "#7fd062", "#2f8a3a"], sz: [5, 12], up: 55, fall: 60, t: 700 },
        heart: { n: 4, cls: "kfx heart", col: ["#ff5fa2", "#ff8fbf", "#ff3d8a"], sz: [14, 20], up: 70, fall: -30, t: 900 },
        // v1.40: efekty z emotkami (e = lista znaków)
        petal: { n: 5, cls: "kfx emo", e: ["🌸", "🌼"], sz: [14, 20], up: 55, fall: -10, t: 900 },
        seed: { n: 4, cls: "kfx seed", col: ["#2a1a12"], sz: [5, 8], up: 14, fall: 70, t: 700 },
        bee: { n: 1, cls: "kfx emo", e: ["🐝"], sz: [26, 26], up: 90, fall: -20, t: 1100 },
        sprinkle: { n: 8, cls: "kfx", col: ["#ff5f7a", "#ffd23f", "#4aa0ff", "#4cc860"], sz: [3, 6], up: 25, fall: 60, t: 700 },
        note: { n: 2, cls: "kfx emo", e: ["🎵", "🎶"], sz: [22, 28], up: 70, fall: -20, t: 1000 },
        dino: { n: 1, cls: "kfx emo", e: ["🦕"], sz: [30, 30], up: 60, fall: -20, t: 900 },
        // v1.101: efekty tematyczne: morska = bąbelki w górę, leśna = listki
        bubble: { n: 6, cls: "kfx bubble", col: ["#d6f1ff", "#9fd6ff", "#ffffff"], sz: [6, 13], up: 50, fall: -35, t: 1000 },
        leaf: { n: 5, cls: "kfx emo", e: ["🍃", "🌿"], sz: [14, 20], up: 50, fall: 35, t: 1000 },
    };
    function keyFx(el, kind) {
        if (!kind || !el) return;
        const c = center(el);
        if (kind === "gold") return stars(c.x, c.y, 6, 48);
        const K = KFX[kind];
        for (let i = 0; i < K.n; i++) {
            const e = document.createElement("i"),
                sz = rnd(K.sz[0], K.sz[1]) * SC,
                a = -Math.PI / 2 + (Math.random() - 0.5) * 2.4,
                d = (K.up * (0.6 + Math.random() * 0.6)) * SC;
            e.className = K.cls;
            e.style.width = e.style.height = sz + "px";
            if (kind === "grass") e.style.height = sz * 2.2 + "px";
            if (K.col) e.style.background = pick(K.col);
            if (K.e) (e.textContent = pick(K.e)), (e.style.fontSize = sz * 0.9 + "px");
            e.style.left = c.x - sz / 2 + "px";
            e.style.top = c.y - sz / 2 + "px";
            fx.appendChild(e);
            const dx = Math.cos(a) * d,
                dy = Math.sin(a) * d,
                r = kind === "grass" ? rnd(-60, 60) : 0;
            e.animate(
                [
                    { transform: `translate(0,0) rotate(${r}deg) scale(.5)`, opacity: 1 },
                    { transform: `translate(${dx}px,${dy}px) rotate(${r * 2}deg) scale(1)`, opacity: 1, offset: 0.45 },
                    { transform: `translate(${dx * 1.2}px,${dy + K.fall * SC}px) rotate(${r * 3}deg) scale(${kind === "cloud" ? 1.4 : 0.8})`, opacity: 0 },
                ],
                { duration: K.t + Math.random() * 200, easing: "cubic-bezier(.2,.7,.4,1)" }
            ).onfinish = () => e.remove();
        }
    }
    // w grze: klawiatura z efektem błyska przy każdym dotknięciu
    $(".pad").addEventListener("pointerdown", (e) => {
        const k = e.target.closest(".key");
        if (!k || k.classList.contains("ok") || k.classList.contains("del")) return;
        const T = KBS.find((t) => t.id === D.kb && isOwn(t));
        if (T && T.fx) keyFx(k, T.fx);
    });
    // 3 rzeczy, których dziecko jeszcze nie ma (po jednej z biomu, najtańsze najpierw); gdy wszystko kupione — ostatnie
    function teaser() {
        const out = [];
        for (const b of SETLIST()) {
            const x = SHOP_ALL.find((it) => it.b === b && shown(it) && !isOwn(it) && !out.includes(it));
            if (x) out.push(x);
        }
        for (const it of SHOP_ALL) if (out.length < 3 && !it.kbd && !out.includes(it) && shown(it) && !isOwn(it)) out.push(it);
        for (const it of SHOP_ALL.filter((x) => !x.kbd && shown(x)).reverse()) if (out.length < 3 && !out.includes(it)) out.push(it);
        return out.slice(0, 3);
    }
    function fan(box, els) {
        const f = document.createElement("div");
        f.className = "fan";
        els.forEach((e, i) => {
            e.style.transform = `translate(-50%, -50%) translate(${[-100, 0, 100][i]}px, ${[12, -6, 12][i]}px) rotate(${[-10, 0, 10][i]}deg)`;
            e.style.zIndex = i === 1 ? 2 : 1;
            f.appendChild(e);
        });
        box.appendChild(f);
    }
    function drawHome(v) {
        v.className = "shopView sHome";
        const a = document.createElement("button");
        a.className = "bigShop things";
        a.setAttribute("aria-label", "Zwierzątka i rzeczy");
        a.innerHTML = '<i class="ray"></i>';
        fan(a, teaser().map((it, i) => itemImg(it, i === 1 ? 96 : 64)));
        a.insertAdjacentHTML("beforeend", "<small>Zwierzątka i rzeczy</small>");
        a.onclick = () => go("bios");
        const k = document.createElement("button");
        k.className = "bigShop kbs";
        k.setAttribute("aria-label", "Klawiatury");
        k.innerHTML = '<i class="ray"></i>';
        const ks = KBS.filter((t) => !isOwn(t));
        fan(k, (ks.length >= 3 ? ks : KBS.slice(-3)).slice(0, 3).map((t, i) => kbMini(t, i === 1 ? 124 : 92)));
        k.insertAdjacentHTML("beforeend", "<small>Klawiatury</small>");
        k.onclick = () => go("kbs");
        v.append(a, k);
    }
    // v1.31 (prośba autora): po „Zwierzątka i rzeczy” kafelki biomów (z SHOP, nowe biomy dochodzą same).
    // Kafelek = karta 1 biomu + jego ikona, kropki = ile kupione, migająca gwiazdka = coś do kupienia teraz.
    function drawBios(v) {
        v.className = "shopView sBios";
        const g = document.createElement("div");
        const list = SETLIST();
        g.className = "bioGrid" + (list.length > 9 ? " many" : "");
        // v1.43 (prośba autora): strony po 9 kafelków, duże strzałki i numery zamiast przewijania
        const PER = 9, npg = Math.max(1, Math.ceil(list.length / PER));
        bioPg = Math.min(bioPg, npg - 1);
        list.forEach((b, pg) => {
            if (Math.floor(pg / PER) !== bioPg) return;
            const its = SHOP_ALL.filter((it) => it.b === b),
                got = its.filter(isOwn).length,
                t = document.createElement("button");
            t.className = "bioTile" + (got === its.length ? " full" : "");
            t.dataset.bio = b.id;
            t.setAttribute("aria-label", b.n);
            t.style.backgroundImage = "url(assets/karty/" + (b.card || b.id) + "1" + cardExt(b.card || b.id) + ")";
            const ic = document.createElement("span");
            ic.className = "bioIco";
            // v1.92: mała ikona niekupionej rzeczy, którą już można kupić (inaczej pierwszej widocznej niekupionej)
            const nb = its.find((it) => shown(it) && !isOwn(it) && canBuy(it)) || its.find((it) => shown(it) && !isOwn(it)) || its.find((it) => it.i === b.icon);
            ic.appendChild(itemImg(nb, 40));
            t.appendChild(ic);
            const dots = document.createElement("span");
            dots.className = "bioDots";
            dots.style.gridTemplateColumns = "repeat(" + (its.length <= 8 ? 4 : its.length <= 10 ? 5 : its.length <= 12 ? 6 : 8) + ", 10px)";
            its.forEach((it) => dots.insertAdjacentHTML("beforeend", "<i" + (isOwn(it) ? ' class="on"' : "") + "></i>"));
            t.appendChild(dots);
            if (got === its.length) t.insertAdjacentHTML("beforeend", '<span class="ok">✓</span>');
            else if (its.some((it) => shown(it) && !isOwn(it) && canBuy(it))) t.insertAdjacentHTML("beforeend", '<i class="fxMark"></i>');
            t.onclick = () => {
                if (shopBusy) return;
                shopPage.things = pg;
                go("things");
                giftHint(b);
            };
            g.appendChild(t);
        });
        // zagadka: prezent „?” otwiera następny zestaw (raz dziennie)
        if (canRiddle()) {
            const t = document.createElement("button");
            t.className = "bioTile giftTile";
            t.setAttribute("aria-label", "Zagadka");
            t.innerHTML = giftSvg(72) + '<span class="giftQ">?</span><i class="fxMark"></i>';
            t.onclick = () => openRiddle();
            g.appendChild(t);
        }
        v.appendChild(g);
        if (npg > 1) {
            const nav = document.createElement("nav");
            nav.className = "pgNav bioNav";
            const arr = (d) => {
                const b = document.createElement("button");
                b.className = "pgArr";
                b.disabled = d < 0 ? bioPg === 0 : bioPg === npg - 1;
                b.setAttribute("aria-label", d < 0 ? "Poprzednia strona" : "Następna strona");
                b.innerHTML = '<svg viewBox="0 0 40 40"><path d="' + (d > 0 ? "M13 6 L31 20 L13 34 Z" : "M27 6 L9 20 L27 34 Z") + '" fill="#fff" stroke="#c9861a" stroke-width="3" stroke-linejoin="round"/></svg>';
                b.onclick = () => { if (shopBusy) return; sfx.key(); bioPg += d; drawShop(d); };
                return b;
            };
            const nums = document.createElement("div");
            nums.className = "pgNums";
            for (let i = 0; i < npg; i++) {
                const b = document.createElement("button");
                b.className = "pgNum" + (i === bioPg ? " on" : "");
                b.textContent = i + 1;
                b.onclick = () => { if (shopBusy || i === bioPg) return; sfx.key(); const d = i - bioPg; bioPg = i; drawShop(d); };
                nums.appendChild(b);
            }
            nav.append(arr(-1), nums, arr(1));
            v.appendChild(nav);
        }
    }
    // v1.42: lektor w sklepie mówi, kiedy otworzą się prezenty „?” (klipy sk_prez_* w lektor/teksty.txt)
    function giftHint(b) {
        const vc = visCount(b);
        if (vc >= b.items.length) return;
        const left = b.items.slice(0, vc).filter((x) => !D.own[x.id]).length;
        say(vary(left <= 2 ? V_PREZ_JEDNA : V_PREZ_KUP));
    }
    // prezent (pudełko z kokardą) jako SVG
    function giftSvg(size) {
        return '<svg class="gift" width="' + size + '" height="' + size + '" viewBox="0 0 100 100"><rect x="14" y="42" width="72" height="48" rx="6" fill="#ff6fa8" stroke="#a02a5f" stroke-width="5"/><rect x="8" y="30" width="84" height="18" rx="6" fill="#ff8fbf" stroke="#a02a5f" stroke-width="5"/><rect x="44" y="30" width="12" height="60" fill="#ffd23f" stroke="#c9861a" stroke-width="3"/><path d="M50 30 C34 6 14 16 30 28 Z M50 30 C66 6 86 16 70 28 Z" fill="#ffd23f" stroke="#c9861a" stroke-width="4" stroke-linejoin="round"/></svg>';
    }
    const pageCount = (kind) => (kind === "things" ? SETLIST().length : Math.ceil(KBS.length / KB_PER));
    function shelfItems() {
        const pg = shopPage[shopView];
        return shopView === "kbs" ? SHOP_ALL.filter((it) => it.kbd).slice(pg * KB_PER, pg * KB_PER + KB_PER) : SHOP_ALL.filter((it) => it.b === SETLIST()[pg]);
    }
    function drawPage(v, dir) {
        const kind = shopView,
            n = pageCount(kind),
            pg = shopPage[kind];
        v.className = "shopView sPage";
        const head = document.createElement("div");
        head.className = "pgHead";
        if (kind === "things") {
            const b = SETLIST()[pg];
            head.appendChild(itemImg(SHOP_ALL.find((it) => it.b === b && it.i === b.icon), 48));
            head.insertAdjacentHTML("beforeend", "<span>" + b.n + "</span>");
            $(".shop").dataset.bio = b.card || b.id;
        } else {
            head.appendChild(kbMini(KBS[0], 44));
            head.insertAdjacentHTML("beforeend", "<span>Klawiatury</span>");
            $(".shop").dataset.bio = "kb";
        }
        const sh = document.createElement("div");
        sh.className = "shopShelf" + (kind === "kbs" ? " k4" : kind === "things" && SETLIST()[pg].items.length > 8 ? " s12" : "") + (dir ? (dir > 0 ? " slideL" : " slideR") : "");
        const nav = document.createElement("nav");
        nav.className = "pgNav";
        const step = (d) => {
            if (shopBusy) return;
            const to = Math.max(0, Math.min(n - 1, pg + d));
            if (to === pg) return;
            sfx.key();
            shopPage[kind] = to;
            drawShop(d);
        };
        const arr = (d) => {
            const b = document.createElement("button");
            b.className = "pgArr";
            b.disabled = d < 0 ? pg === 0 : pg === n - 1;
            b.setAttribute("aria-label", d < 0 ? "Poprzednia strona" : "Następna strona");
            b.innerHTML = '<svg viewBox="0 0 40 40"><path d="' + (d > 0 ? "M13 6 L31 20 L13 34 Z" : "M27 6 L9 20 L27 34 Z") + '" fill="#fff" stroke="#c9861a" stroke-width="3" stroke-linejoin="round"/></svg>';
            b.onclick = () => step(d);
            return b;
        };
        const nums = document.createElement("div");
        nums.className = "pgNums";
        // v1.30: przy wielu stronach widać 5 numerów wokół bieżącej (7 biomów nie mieściło się na 360 px)
        const NV = 5, i0 = n <= NV ? 0 : Math.max(0, Math.min(pg - 2, n - NV));
        for (let i = i0; i < Math.min(n, i0 + NV); i++) {
            const b = document.createElement("button");
            b.className = "pgNum" + (i === pg ? " on" : "");
            b.textContent = i + 1;
            b.onclick = () => step(i - pg);
            nums.appendChild(b);
        }
        // v1.38 (prośba autora): strona biomu = tylko jego rzeczy i duży przycisk „Powrót” do kafelków (bez strzałek)
        if (kind === "things") {
            nav.className = "pgNav pgBack";
            const bk = document.createElement("button");
            bk.className = "backBig";
            bk.setAttribute("aria-label", "Powrót");
            bk.innerHTML = '<svg viewBox="0 0 40 40"><path d="M27 6 L9 20 L27 34 Z" fill="#fff" stroke="#c9861a" stroke-width="3" stroke-linejoin="round"/></svg><span>Powrót</span>';
            bk.onclick = () => go("bios");
            nav.appendChild(bk);
        } else nav.append(arr(-1), nums, arr(1));
        v.append(head, sh, nav);
        fillShelf(sh);
        if (kind === "things") return;
        // przesunięcie palcem też zmienia stronę
        let x0 = null;
        sh.onpointerdown = (e) => (x0 = e.clientX);
        sh.onpointerup = (e) => {
            if (x0 === null) return;
            const dx = e.clientX - x0;
            x0 = null;
            if (Math.abs(dx) > 50 * SC) step(dx < 0 ? 1 : -1);
        };
    }
    function fillShelf(box) {
        shelfItems().forEach((it) => {
            if (!shown(it)) {
                // prezent: rzecz jeszcze ukryta, odkryje się po kupieniu kolejnych
                const g = document.createElement("button");
                g.className = "shopCard gift";
                g.setAttribute("aria-label", "Prezent");
                g.innerHTML = giftSvg(64) + '<span class="giftQ">?</span>';
                g.onclick = () => {
                    sfx.key();
                    say(vary(V_PREZ_POZN));
                    g.animate([{ rotate: "0deg" }, { rotate: "-8deg" }, { rotate: "8deg" }, { rotate: "0deg" }], { duration: 380 });
                };
                return box.appendChild(g);
            }
            const c = cost(it),
                own = isOwn(it),
                on = it.kbd && (D.kb || KBS[0].id) === it.id,
                col = costCol(c),
                card = document.createElement("button");
            card.className = "shopCard" + (c.p ? " rare" : c.b ? " blue" : "") + (own ? " own" : canBuy(it) ? "" : " dear") + (on ? " on" : "");
            card.setAttribute("aria-label", it.n);
            card.appendChild(itemImg(it, it.kbd ? 128 : 64));
            if (it.fx) card.insertAdjacentHTML("beforeend", '<i class="fxMark"></i>');
            // klawiatury: wybrana = złota ramka i zielony znaczek ✓; kupiona = pusty kółeczko „można wybrać”
            if (on) card.insertAdjacentHTML("beforeend", '<span class="ok">✓</span>');
            else if (own && it.kbd) card.insertAdjacentHTML("beforeend", '<span class="ok pick"></span>');
            else if (own) card.insertAdjacentHTML("beforeend", '<span class="ok">✓</span>');
            const tag = document.createElement("div");
            tag.className = "tag";
            if (!own) {
                const pd = paidOf(it);
                for (let k = 0; k < nOf(c); k++) {
                    if (k < pd) tag.appendChild(mkStar(col, 22));
                    else { const e = mkStar(col, 22); e.classList.add("dim"); tag.appendChild(e); }
                }
            }
            card.appendChild(tag);
            card.onclick = () => openBuy(it);
            box.appendChild(card);
        });
    }
    function drawShop(dir = 0) {
        const v = $(".shopView");
        v.innerHTML = "";
        $(".shop").classList.toggle("inPage", shopView !== "home");
        if (shopView === "home" || shopView === "bios") {
            delete $(".shop").dataset.bio;
            (shopView === "home" ? drawHome : drawBios)(v);
        } else drawPage(v, dir);
        drawWallet();
    }
    const drawShelf = () => drawShop();
    function go(view) {
        if (shopBusy) return;
        sfx.key();
        shopView = view;
        drawShop();
    }
    function openShop() {
        sfx.good();
        $(".start").hidden = true;
        $(".shop").hidden = false;
        $(".buy").hidden = true;
        shopView = "home";
        drawShop();
    }
    function closeShop() {
        if (shopBusy) return;
        $(".shop").hidden = true;
        randStartBg();
        $(".start").hidden = false;
        syncVis();
        drawCounter();
    }
    let buyIt = null;
    // w sklepie lektor milczy; mówi tylko, gdy brakuje gwiazdek
    function openBuy(it) {
        if (shopBusy) return;
        buyIt = it;
        sfx.key();
        const c = cost(it),
            own = isOwn(it),
            ok = canBuy(it),
            col = costCol(c),
            n = c.b + c.g + c.p,
            hv = has(col),
            img = $(".buyImg"),
            pr = $(".buyPrice"),
            btn = $(".buyBtn");
        img.innerHTML = "";
        showXchg(it);
        img.appendChild(itemImg(it, it.kbd ? 200 : 128));
        if (it.fx) img.querySelectorAll(".kbMini span:not(.kok)").forEach((k) => (k.onpointerdown = () => keyFx(k, it.fx)));
        $(".buyName").textContent = it.n;
        pr.innerHTML = "";
        btn.disabled = false;
        btn.hidden = false;
        btn.className = "buyBtn";
        if (own && it.kbd) {
            const on = (D.kb || KBS[0].id) === it.id;
            if (on) btn.classList.add("mine");
            btn.textContent = on ? "Mam ją!" : "Wybieram!";
        } else if (own) {
            btn.classList.add("mine");
            btn.textContent = "Masz już!";
        } else {
            // stać: same obrysy, przy zakupie gwiazdki wlatują po kolei; brakuje: tyle pełnych, ile masz
            // wypełnione = już odłożone na tę rzecz, puste kontury = jeszcze brakuje (nigdy „to, co masz w portfelu”)
            const pd = paidOf(it);
            for (let k = 0; k < n; k++) {
                const e = mkStar(col, 46); // kolor gwiazdki = jakiej brakuje; przygaszona = jeszcze nie ma, świeci = odłożona
                if (k >= pd) e.classList.add("dim");
                else e.classList.add("lit");
                pr.appendChild(e);
            }
            if (ok) btn.textContent = "Kupuję!";
            else if (hv > 0) {
                btn.classList.add("later");
                btn.textContent = "Odkładam!";
                const miss = n - pd - hv;
                say(vary(V_BRAK(GEN[col][miss])) + (col === "b" && !$(".buyXchg").hidden ? " " + wymTxt() : ""));
            } else {
                btn.classList.add("later");
                btn.textContent = "Zbieram dalej!";
                const miss = n - pd;
                say(vary(V_BRAK(GEN[col][miss])) + " " + (col === "b" && !$(".buyXchg").hidden ? wymTxt() : vary(V_ZACH[col])));
            }
        }
        $(".buy").hidden = false;
    }
    // v1.113 (prośba autora): jeden kurs 5 niebieskich = 1 złota w obie strony. Wymiana to „dopłata w locie”: złota pęka na 5 niebieskich,
    // brakująca liczba idzie na cenę, reszta wraca do portfela (b < cena ≤ 5, więc portfel zostaje ≤ 4 i nic nie przepada)
    const wymTxt = () => (D.xchgSeen ? vary(V_WYMIANA) : V_WYM_POKAZ);
    const xchgNeed = (it) => { const c = cost(it); return nOf(c) - paidOf(it) - D.blue; };
    function showXchg(it) {
        const xb = $(".buyXchg"), c = cost(it);
        const on = !isOwn(it) && !it.kbd && costCol(c) === "b" && !canBuy(it) && D.bar >= 1 && xchgNeed(it) <= BLUE_N;
        xb.hidden = !on;
        xb.disabled = false;
        xb.innerHTML = "";
        if (!on) return;
        xb.appendChild(mkStar("g", 38));
        const ar = document.createElement("span");
        ar.className = "arr";
        ar.textContent = "➜";
        xb.appendChild(ar);
        for (let k = 0; k < BLUE_N; k++) xb.appendChild(mkStar("b", 30));
    }
    async function exchange() {
        const it = buyIt, xb = $(".buyXchg");
        if (!it || shopBusy || D.bar < 1 || isOwn(it)) return;
        const c = cost(it), n = nOf(c), pd = paidOf(it), b0 = D.blue, miss = n - pd - b0;
        if (miss < 1 || miss > BLUE_N) return;
        shopBusy = true;
        xb.disabled = true;
        $(".buyBtn").disabled = true;
        const gEl = $(".wal[data-c='g']"), bEl = $(".wal[data-c='b']"), mid = center(xb);
        const slots = [...document.querySelectorAll(".buyPrice > *")];
        const a = center(gEl.querySelector(".ws")), e = fxStar("g", a.x, a.y, 30 * SC);
        D.bar--;
        drawWallet();
        bump(gEl);
        D.xchgSeen = 1;
        say(V_WYM_POKAZ);
        sfx.tick(9);
        await moveStar(e, a, mid, 30 * SC, 60 * SC, 520, 50 * SC);
        e.remove();
        sfx.magic();
        stars(mid.x, mid.y, 10, 70);
        await wait(200);
        // pierwsze „miss” niebieskich leci na cenę, reszta do portfela
        for (let k = 0; k < BLUE_N; k++) {
            const toPrice = k < miss, f = fxStar("b", mid.x, mid.y, 36 * SC);
            sfx.tick(5 + k * 3);
            if (toPrice) {
                const slot = slots[pd + k], t = center(slot);
                await moveStar(f, mid, t, 36 * SC, 46 * SC, 380, 60 * SC);
                f.remove();
                slot.replaceWith(mkStar("b", 46));
                stars(t.x, t.y, 3, 22);
                D.part[it.id] = (D.part[it.id] || 0) + 1;
            } else {
                const t = center(bEl.querySelector(".ws"));
                await moveStar(f, mid, t, 36 * SC, 30 * SC, 400, 70 * SC);
                f.remove();
                D.blue++;
                drawWallet();
                bump(bEl);
            }
            await wait(70);
        }
        store();
        say(vary(["Reszta niebieskich wraca do ciebie!"]));
        await wait(350);
        shopBusy = false;
        openBuy(it);
        doBuy(); // portfel ma teraz dokładnie tyle niebieskich, ile jeszcze brakowało do ceny
    }
    // zagadka: sylwetka rzeczy z następnego zestawu — dziecko wskazuje tę samą, kolorową; pomyłka nic nie kosztuje
    function openRiddle() {
        const b = nextLocked();
        if (shopBusy || !b || !canRiddle()) return;
        sfx.good();
        buyIt = null;
        const its = SHOP_ALL.filter((it) => it.b === b),
            ans = its[0],
            opts = shuffle([ans, its[1], its[2]]),
            img = $(".buyImg"),
            pr = $(".buyPrice"),
            btn = $(".buyBtn");
        img.innerHTML = "";
        const sil = itemImg(ans, 128);
        sil.style.filter = "brightness(0) opacity(.8)";
        img.appendChild(sil);
        $(".buyName").textContent = "Co to?";
        btn.hidden = true;
        pr.innerHTML = "";
        pr.classList.add("riddle");
        opts.forEach((it) => {
            const o = document.createElement("button");
            o.className = "riddleOpt";
            o.setAttribute("aria-label", it.n);
            o.appendChild(itemImg(it, 64));
            o.onclick = async () => {
                if (shopBusy) return;
                if (it !== ans) {
                    sfx.key();
                    return o.animate([{ translate: "0" }, { translate: "-8px" }, { translate: "8px" }, { translate: "0" }], { duration: 300 });
                }
                shopBusy = true;
                D.sets.push(b.id);
                D.setDay = today();
                store();
                sil.style.filter = "";
                o.classList.add("right");
                sfx.magic();
                const m = center(img);
                stars(m.x, m.y, 12, 110);
                confetti(m.x, m.y, 24, 0.8);
                await wait(1400);
                shopBusy = false;
                closeBuy();
                drawShop();
            };
            pr.appendChild(o);
        });
        $(".buy").hidden = false;
    }
    function closeBuy() {
        $(".buyPrice").classList.remove("riddle");
        $(".buyXchg").hidden = true;
        $(".buyBtn").hidden = false;
        if (shopBusy) return;
        $(".buy").hidden = true;
        buyIt = null;
    }
    function chooseKb(it) {
        D.kb = it.id;
        store();
        applyKb();
        sfx.magic();
        const m = center($(".buyImg"));
        stars(m.x, m.y, 10, 90);
        drawShelf();
        closeBuy();
    }
    // rata: gwiazdki z portfela lecą na kartę rzeczy i zostają tam „odłożone” (odjęte od salda)
    async function deposit() {
        const it = buyIt;
        if (!it || shopBusy || isOwn(it) || canBuy(it)) return;
        const c = cost(it), col = costCol(c), n = nOf(c), pd = paidOf(it), put = Math.min(has(col), n - pd);
        if (put <= 0) return;
        shopBusy = true;
        const btn = $(".buyBtn"), slots = [...document.querySelectorAll(".buyPrice > *")], walEl = $(".wal[data-c='" + col + "']");
        btn.disabled = true;
        for (let k = pd; k < pd + put; k++) {
            const a = center(walEl.querySelector(".ws")), b = center(slots[k]), e = fxStar(col, a.x, a.y, 30 * SC);
            if (col === "p") D.pink--;
            else if (col === "b") D.blue--;
            else D.bar--;
            D.part[it.id] = (D.part[it.id] || 0) + 1;
            drawWallet();
            bump(walEl);
            sfx.tick(5 + k * 2);
            await moveStar(e, a, b, 30 * SC, 46 * SC, 520, 60 * SC);
            e.remove();
            const fs = mkStar(col, 46);
            slots[k].replaceWith(fs);
            fs.classList.add("lit");
            fs.animate([{ scale: 0.4 }, { scale: 1.35 }, { scale: 1 }], { duration: 320, easing: "ease-out" }); // gwiazdka „wpada” w miejsce raty
            stars(b.x, b.y, 4, 26);
            await wait(200);
        }
        store();
        sfx.good();
        await wait(900);
        shopBusy = false;
        drawShelf();
        closeBuy();
    }
    // zakup: gwiazdki lecą z portfela po jednej, potem czary-mary (bez lektora)
    async function doBuy() {
        const it = buyIt;
        if (!it || shopBusy || isOwn(it) || !canBuy(it)) return;
        shopBusy = true;
        const c = cost(it),
            col = costCol(c),
            n = c.b + c.g + c.p,
            btn = $(".buyBtn"),
            slots = [...document.querySelectorAll(".buyPrice > *")],
            walEl = $(".wal[data-c='" + col + "']");
        btn.disabled = true;
        for (let k = paidOf(it); k < n; k++) {
            const a = center(walEl.querySelector(".ws")),
                b = center(slots[k]),
                e = fxStar(col, a.x, a.y, 30 * SC);
            if (col === "p") D.pink--;
            else if (col === "b") D.blue--;
            else D.bar--;
            drawWallet();
            bump(walEl);
            sfx.tick(5 + k * 2);
            await moveStar(e, a, b, 30 * SC, 46 * SC, 520, 60 * SC);
            e.remove();
            slots[k].replaceWith(mkStar(col, 46));
            stars(b.x, b.y, 4, 26);
            await wait(160);
        }
        const vc0 = it.kbd ? 0 : visCount(it.b);
        delete D.part[it.id];
        D.own[it.id] = Object.assign(c, { at: D.tasks, n: 0 }); // at, n — częściej na planszach (mixOwn)
        if (it.kbd) D.kb = it.id; // nowa klawiatura od razu włączona
        store();
        applyKb();
        await wait(250);
        const big = $(".buyImg > *"),
            m = center(big);
        sfx.magic();
        stars(m.x, m.y, 12, 110);
        confetti(m.x, m.y, 24, 0.8);
        big.animate([{ transform: "scale(1) rotate(0)" }, { transform: "scale(1.2) rotate(-8deg)" }, { transform: "scale(1) rotate(0)" }], { duration: 650, easing: "ease-out" });
        btn.className = "buyBtn mine";
        btn.textContent = it.kbd ? "Mam ją!" : "Masz już!";
        await wait(1600);
        const vc1 = it.kbd ? 0 : visCount(it.b);
        if (vc1 > vc0 && shopView === "things") {
            // v1.41: kupienie odkrywa prezenty — zamknij okienko, prezenty się trzęsą, otwierają z gwiazdkami i rzecz wyskakuje na swoje miejsce
            shopBusy = false;
            closeBuy();
            shopBusy = true;
            const cards = [...document.querySelectorAll(".shopShelf .shopCard")];
            const gifts = cards.slice(vc0, vc1);
            await wait(250);
            sfx.magic();
            say(vary(V_PREZ_OTW));
            await Promise.all(gifts.map((g) => g.animate([{ rotate: "0deg", scale: 1 }, { rotate: "-10deg", scale: 1.08 }, { rotate: "10deg", scale: 1.08 }, { rotate: "-10deg", scale: 1.15 }, { rotate: "0deg", scale: 0.2, opacity: 0 }], { duration: 800, easing: "ease-in-out", fill: "forwards" }).finished));
            shopBusy = false;
            drawShelf();
            const fresh = [...document.querySelectorAll(".shopShelf .shopCard")].slice(vc0, vc1);
            fresh.forEach((c) => {
                const m = center(c);
                stars(m.x, m.y, 8, 70);
                c.animate([{ scale: 0.1, translate: "0 30px" }, { scale: 1.25, translate: "0 -14px", offset: 0.6 }, { scale: 1, translate: "0 0" }], { duration: 650, easing: "ease-out" });
            });
            return;
        }
        shopBusy = false;
        drawShelf();
        closeBuy();
    }
    $(".shopBtn").onclick = openShop;
    $(".shopHome").onclick = () => (shopView === "home" ? closeShop() : go(shopView === "things" ? "bios" : "home"));
    $(".buyX").onclick = closeBuy;
    $(".buy").onclick = (e) => { if (e.target === $(".buy")) closeBuy(); };
    $(".buyXchg").onclick = exchange;
    $(".buyBtn").onclick = () => {
        if (!buyIt) return;
        if (buyIt.kbd && isOwn(buyIt)) return (D.kb || KBS[0].id) === buyIt.id ? closeBuy() : chooseKb(buyIt);
        if (isOwn(buyIt)) return closeBuy();
        if (!canBuy(buyIt)) return has(costCol(cost(buyIt))) > 0 ? deposit() : closeBuy();
        doBuy();
    };

    // ── Ekran startowy ──────────────────────────────────────────────
    function startScreen() {
        const l2 = $(".logo .l2"),
            cols = ["#e8457a", "#ff8a3d", "#e0a800", "#3aa84a", "#2f8fe0", "#8a5bd8", "#e8457a", "#ff8a3d"];
        l2.innerHTML = [..."liczenie"].map((ch, i) => '<i style="color:' + cols[i] + ";animation-delay:" + i * 0.12 + 's">' + ch + "</i>").join("");
        $$("[data-icon]").forEach((el) => icon(el.dataset.icon, +el.dataset.size, el));
        $$(".cs").forEach((el) => el.appendChild(mkStar(el.dataset.c, el.closest(".counter") ? 32 : 48)));
        $$(".ws").forEach((el) => el.appendChild(mkStar(el.dataset.c, 26)));
        $(".shopBtn").hidden = !cfg.shop;
        $(".winShop").hidden = !cfg.shop;
        applyKb();
        drawCounter();
        drawCount();
        demoTick();
        randStartBg();
        // v1.92: bez motylków; fruwają losowe ikony ze sklepu (5), najchętniej jeszcze niekupione
        const fl = $(".floaters");
        const pool = SHOP_ALL.filter((it) => !it.kbd && !it.b.old);
        const fresh = pool.filter((it) => !isOwn(it)),
            rest = pool.filter((it) => isOwn(it));
        const shuf = (a) => { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
        const pick = shuf(fresh).slice(0, 4).concat(shuf(rest).slice(0, 1));
        shuf(pick).slice(0, 5).forEach((it, i) => {
            const s = itemImg(it, 52);
            s.style.position = "absolute";
            s.style.left = 30 + ((i * 67) % 280) + "px";
            s.style.top = 300 + ((i * 53) % 160) + "px";
            fl.appendChild(s);
            const path = [];
            for (let p = 0; p <= 4; p++) path.push({ transform: `translate(${Math.sin(i + p * 1.7) * 30}px,${Math.cos(i * 2 + p * 1.3) * 26}px) rotate(${Math.sin(i + p) * 12}deg)` });
            path[4] = path[0];
            s.animate(path, { duration: 5000 + i * 450, iterations: Infinity, easing: "ease-in-out" });
        });
    }
    // Pełny ekran: przeglądarka pozwala tylko po dotknięciu, więc przy „Gramy” i „Jeszcze raz”.
    // W Łatce (ramka) pełny ekran włącza sama Łatka przy stuknięciu kafelka.
    function goFull() {
        if (!cfg.full || EMBED) return;
        const d = document,
            el = d.documentElement;
        if (d.fullscreenElement || d.webkitFullscreenElement) return;
        try {
            const p = el.requestFullscreen ? el.requestFullscreen({ navigationUI: "hide" }) : el.webkitRequestFullscreen ? el.webkitRequestFullscreen() : null;
            if (p && p.then)
                p.then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock("portrait").catch(() => {})).catch(() => {});
        } catch (e) {}
    }
    // v1.46 (prośba autora): pierwsze stuknięcie w cokolwiek (sklep, kłódka, „Gramy”) włącza pełny ekran — przeglądarka wymaga gestu;
    // tam, gdzie pełny ekran nie istnieje (iPhone Safari), nic się nie dzieje i gra działa dalej. Raz na wejście, ✕ ze świata pełnego ekranu nie wraca sam.
    // na „click”, nie „pointerdown”: zmiana rozmiaru przy wejściu w pełny ekran przesuwała układ pod palcem i stuknięcie trafiało w inny przycisk (np. sklep → gra)
    document.addEventListener("click", () => goFull(), { capture: true });
    $(".playBtn").onclick = () => {
        goFull();
        sfx.good();
        // pierwsze stuknięcie odblokowuje dźwięk i mowę w przeglądarce
        say(vary(V_LICZYMY));
        startRound();
    };

    // W Łatce (iframe z ?embed=1): ✕ na ekranie startowym wraca do pieska
    if (EMBED) {
        const x = $(".exitBtn");
        x.hidden = false;
        x.onclick = () => {
            if (window.speechSynthesis) speechSynthesis.cancel();
            parent.postMessage("wl-close", PARENT_ORIGIN);
        };
    }
    // ── v1.47 (prośba autora): systemowe „Cofnij” cofa grę o jedną kartę, a na ekranie głównym pyta „Zamknąć grę?” ──
    // Jeden strażnik w historii: każde „Cofnij” wraca na niego (stoimy w miejscu) i wykonuje cofnięcie w grze.
    let leaving = false;
    history.replaceState({ wl: 0 }, "");
    history.pushState({ wl: 1 }, "");
    function quitAsk() {
        let q = $(".quit");
        if (!q) {
            q = document.createElement("div");
            q.className = "quit";
            q.innerHTML = '<div class="quitCard"><div class="quitTxt">Zamknąć grę?</div><div class="quitBtns"><button class="quitNo" aria-label="Nie">✕<small>Nie</small></button><button class="quitYes" aria-label="Tak">✓<small>Tak</small></button></div></div>';
            $("#app") ? $("#app").appendChild(q) : document.body.appendChild(q);
            q.querySelector(".quitNo").onclick = () => (q.hidden = true);
            q.querySelector(".quitYes").onclick = () => {
                q.hidden = true;
                if (EMBED) return parent.postMessage("wl-close", PARENT_ORIGIN);
                leaving = true;
                try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
                history.go(-2); // poza grę (jeśli nie ma dokąd, zostajemy na ekranie głównym)
                setTimeout(() => (leaving = false), 800);
            };
        }
        q.hidden = !q.hidden;
    }
    function goBack() {
        const q = $(".quit");
        if (q && !q.hidden) return (q.hidden = true);
        if (!$(".buy").hidden) return closeBuy();
        if (!$(".parent").hidden) return ($(".parent").hidden = true);
        if (!$(".news").hidden) return ($(".news").hidden = true);
        if (!$(".shop").hidden) {
            if (shopBusy) return;
            if (shopView === "home") return closeShop();
            return go(shopView === "things" ? "bios" : "home");
        }
        if (!$(".play").hidden) return $(".homeBtn").click();
        if (!$(".win").hidden) return goHome();
        quitAsk();
    }
    // Chrome pomija wpisy historii dodane bez dotknięcia użytkownika — więc strażnika dokładamy też przy dotknięciu
    document.addEventListener("pointerdown", () => { if (!history.state || history.state.wl !== 1) history.pushState({ wl: 1 }, ""); }, { capture: true });
    window.addEventListener("popstate", () => {
        if (leaving) return;
        history.pushState({ wl: 1 }, "");
        goBack();
    });
    startScreen();
    applyFrame();
    fit();
    // do testów
    window.WL = { get G() { return G; }, get D() { return D; }, cfg, CL, clipPlan, clipLen, say, pickTask, LV, startRound, goHome, showNews, starsFor, roundStars, VIS, begin: (t) => beginTask(t), SHOP, openShop, openBuy, SHOP_ALL, cost };
})();
