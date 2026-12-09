// Przedmioty sklepu: wektorowe szkice (viewBox 0–100), z których powstaje pixel art (pixel.js).
// Rysuj grubo i prosto: siatka ma ok. 20×20 pikseli, więc szczegół węższy niż 5 jednostek znika.
"use strict";
const SK = (() => {
    const s = (tag, a, c) => `<${tag} ${a} fill="${c}"/>`;
    const ln = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 5}" fill="#111111"/>`;
    const ring = (cx, cy, R, r, c) => `<path fill-rule="evenodd" fill="${c}" d="M${cx - R} ${cy} a${R} ${R} 0 1 0 ${2 * R} 0 a${R} ${R} 0 1 0 ${-2 * R} 0 Z M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z"/>`;
    const starPath = (cx, cy, R, r) => Array.from({ length: 10 }, (_, i) => { const a = ((-90 + i * 36) * Math.PI) / 180, q = i % 2 ? r : R; return (cx + Math.cos(a) * q).toFixed(1) + "," + (cy + Math.sin(a) * q).toFixed(1); }).join(" ");
    const fish = (b, f, st) => s("path", 'd="M66 52 L92 30 Q84 52 92 74 Z"', f) + s("path", 'd="M30 36 Q46 14 62 34 Z"', f) + s("ellipse", 'cx="44" cy="52" rx="30" ry="23"', b) +
        s("path", 'd="M48 31 Q56 52 48 73 L58 72 Q66 52 58 32 Z"', st) + eye(28, 46, 5.5);

    const B = [
        { id: "podwoda", n: "Pod wodą", items: [
            ["Rybka", 2, () => fish("#ff9a3c", "#ff7a1a", "#fff3e0")],
            ["Rozgwiazda", 2, () => s("polygon", `points="${starPath(50, 54, 46, 22)}"`, "#ff7f6b") + eye(43, 50) + eye(57, 50)],
            ["Muszelka", 4, () => s("path", 'd="M38 78 L62 78 L57 92 L43 92 Z"', "#f590ad") + s("path", 'd="M50 84 Q22 80 12 54 Q10 24 50 12 Q90 24 88 54 Q78 80 50 84 Z"', "#ffb6c8") +
                [[26, 40], [38, 22], [62, 22], [74, 40]].map(([x, y]) => ln(`M50 80 L${x} ${y}`, "#e0708e", 6)).join("")],
            ["Krab", 4, () => ln("M28 66 L10 70 M30 74 L12 82 M34 80 L20 92 M72 66 L90 70 M70 74 L88 82 M66 80 L80 92", "#c8352c", 7) +
                ln("M32 58 L22 44 M68 58 L78 44", "#e8483e", 9) + s("path", 'd="M6 34 Q4 14 20 10 Q30 10 34 18 L22 24 L34 30 Q30 44 18 44 Q8 42 6 34 Z"', "#e8483e") + `<g transform="translate(100 0) scale(-1 1)">` + s("path", 'd="M6 34 Q4 14 20 10 Q30 10 34 18 L22 24 L34 30 Q30 44 18 44 Q8 42 6 34 Z"', "#e8483e") + "</g>" +
                ln("M40 52 L38 34 M60 52 L62 34", "#c8352c", 6) + s("ellipse", 'cx="50" cy="64" rx="34" ry="21"', "#e8483e") + s("ellipse", 'cx="42" cy="56" rx="12" ry="5"', "#ff7a6a") +
                s("circle", 'cx="38" cy="28" r="9"', "#ffffff") + s("circle", 'cx="62" cy="28" r="9"', "#ffffff") + eye(40, 30, 5) + eye(60, 30, 5) + ln("M42 70 Q50 76 58 70", "#8a1f18", 4)],
            ["Konik morski", 4, () => s("path", 'd="M36 38 Q18 44 30 60 Z"', "#ff9f43") +
                s("path", 'd="M40 12 Q52 4 60 12 L84 14 Q90 20 84 26 L62 28 Q72 40 68 54 Q64 68 54 74 Q54 84 62 84 Q68 82 66 76 L74 74 Q78 88 62 94 Q46 96 42 80 Q40 72 44 66 Q32 58 32 44 Q32 30 38 22 Q34 16 40 12 Z"', "#ffc93c") +
                s("path", 'd="M58 32 Q68 44 64 58 Q60 66 54 68 Q58 52 54 36 Z"', "#ffe9a0") + s("path", 'd="M38 12 L40 2 L46 9 L50 0 L54 9 Z"', "#ff9f43") +
                s("circle", 'cx="52" cy="17" r="6"', "#ffffff") + eye(53, 18, 3.5)],
            ["Żółw", 6, () => s("path", 'd="M8 62 L0 58 L6 68 Z"', "#7cbf4a") + s("rect", 'x="16" y="64" width="16" height="22" rx="7"', "#8bcf5a") + s("rect", 'x="62" y="64" width="16" height="22" rx="7"', "#8bcf5a") +
                s("path", 'd="M74 56 Q76 40 86 36 Q99 34 99 48 Q98 60 84 60 Z"', "#8bcf5a") + s("circle", 'cx="90" cy="44" r="4.5"', "#111111") + ln("M88 54 Q93 55 96 52", "#3e7a2a", 3) +
                s("path", 'd="M8 66 Q8 22 46 20 Q84 22 84 66 Z"', "#4caf50") + s("path", 'd="M36 32 L56 32 L62 46 L56 58 L36 58 L30 46 Z"', "#2e7d34") +
                s("path", 'd="M14 50 L26 40 L30 46 L26 58 L14 60 Z M78 50 L66 40 L62 46 L66 58 L78 60 Z"', "#2e7d34") + s("rect", 'x="4" y="60" width="84" height="10" rx="5"', "#a5d86b")],
            ["Ośmiornica", 6, () => ["M26 58 Q12 74 22 92", "M40 62 Q32 80 40 94", "M60 62 Q68 80 60 94", "M74 58 Q88 74 78 92"].map((d) => ln(d, "#a46be0", 13)).join("") +
                s("path", 'd="M18 62 Q14 12 50 10 Q86 12 82 62 Q50 72 18 62 Z"', "#a46be0") + s("circle", 'cx="70" cy="26" r="6"', "#c9a0ff") + eye(40, 42, 6) + eye(60, 42, 6)],
            ["Delfin", "p", () => s("path", 'd="M22 52 L2 34 Q8 52 2 72 Z"', "#4f9ad6") + s("path", 'd="M42 36 Q48 10 66 32 Z"', "#4f9ad6") +
                s("path", 'd="M12 52 Q28 30 62 30 Q84 32 90 46 L99 48 Q99 56 86 56 Q70 68 40 66 Q20 64 12 52 Z"', "#5aa7e0") + s("path", 'd="M36 62 Q66 66 86 56 Q68 52 46 54 Z"', "#d6ecff") +
                s("path", 'd="M50 58 Q46 76 34 80 Q40 66 42 58 Z"', "#4f9ad6") + eye(72, 42, 6.5)],
        ] },
        { id: "nawodzie", n: "Na wodzie", items: [
            ["Kaczka", 2, () => s("path", 'd="M12 60 Q12 42 42 46 L58 46 Q86 46 86 62 Q84 82 50 82 Q14 82 12 60 Z"', "#ffd23f") + s("path", 'd="M28 58 Q44 50 58 62 Q44 72 28 58 Z"', "#f2b60e") +
                s("path", 'd="M78 30 L98 36 L78 44 Z"', "#ff8a3d") + s("circle", 'cx="66" cy="32" r="17"', "#ffd23f") + eye(70, 28)],
            ["Żabka na liściu", 2, () => s("path", 'd="M8 76 Q8 60 50 60 Q92 60 92 76 Q92 92 50 92 Q8 92 8 76 Z"', "#3e9e44") + s("path", 'd="M50 76 L66 62 L74 64 Z"', "#2e7d34") +
                s("ellipse", 'cx="50" cy="60" rx="26" ry="18"', "#7bd14a") + s("circle", 'cx="36" cy="40" r="11"', "#7bd14a") + s("circle", 'cx="64" cy="40" r="11"', "#7bd14a") +
                s("circle", 'cx="36" cy="38" r="6"', "#ffffff") + s("circle", 'cx="64" cy="38" r="6"', "#ffffff") + eye(37, 39, 3.5) + eye(65, 39, 3.5) + ln("M38 62 Q50 70 62 62", "#2e7d34", 5)],
            ["Lilia wodna", 4, () => s("ellipse", 'cx="50" cy="78" rx="44" ry="14"', "#3e9e44") +
                [-60, 60, -30, 30, 0].map((a, i) => `<ellipse cx="50" cy="40" rx="11" ry="24" fill="${i < 2 ? "#ffc0dc" : "#ff9fcb"}" transform="rotate(${a} 50 66)"/>`).join("") + s("circle", 'cx="50" cy="64" r="9"', "#ffd23f")],
            ["Łódka", 4, () => ln("M18 34 L84 76", "#a8783c", 7) + s("path", 'd="M6 52 L94 52 Q86 80 62 82 L38 82 Q14 80 6 52 Z"', "#c0763a") + s("rect", 'x="10" y="54" width="80" height="8"', "#8a4f20")],
            ["Żaglówka", 4, () => s("path", 'd="M10 66 L90 66 Q80 88 50 88 Q20 88 10 66 Z"', "#e8483e") + ln("M50 64 L50 8", "#8a5a2b", 6) +
                s("path", 'd="M55 10 L55 60 L90 60 Z"', "#fff8ea") + s("path", 'd="M45 18 L45 60 L14 60 Z"', "#ffd23f")],
            ["Łabędź", 4, () => s("path", 'd="M14 62 Q16 44 44 50 L66 54 Q86 56 88 66 Q84 84 52 84 Q18 84 14 62 Z"', "#ffffff") + ln("M72 58 Q56 38 62 22 Q66 10 78 14", "#ffffff", 13) +
                s("path", 'd="M80 10 L98 18 L80 24 Z"', "#ff8a3d") + s("path", 'd="M30 58 Q48 52 64 64 Q46 74 30 58 Z"', "#dfe8ef") + eye(76, 15, 4)],
            ["Statek", 6, () => s("rect", 'x="56" y="16" width="16" height="28"', "#e8483e") + s("rect", 'x="56" y="14" width="16" height="7"', "#333333") +
                s("rect", 'x="24" y="38" width="54" height="24"', "#fff8ea") + s("path", 'd="M4 58 L96 58 L84 86 L16 86 Z"', "#2f6fb8") + s("rect", 'x="10" y="62" width="80" height="7"', "#ffffff") +
                [36, 52, 66].map((x) => s("circle", `cx="${x}" cy="49" r="5"`, "#68b6ef")).join("")],
            ["Ryba skacząca", "p", () => `<g transform="rotate(-35 50 50) translate(4 -6)">${fish("#ffd23f", "#ff9f1a", "#ff6f91")}</g>` +
                s("circle", 'cx="22" cy="86" r="6"', "#68b6ef") + s("circle", 'cx="38" cy="90" r="5"', "#68b6ef") + s("circle", 'cx="12" cy="74" r="4"', "#68b6ef")],
        ] },
        { id: "las", n: "Las", items: [
            ["Jagody", 2, () => s("path", 'd="M30 44 Q34 20 50 22 Q66 20 70 44 L50 52 Z"', "#4caf50") +
                s("circle", 'cx="30" cy="54" r="16"', "#4a5fc8") + s("circle", 'cx="68" cy="54" r="16"', "#4a5fc8") + s("circle", 'cx="49" cy="80" r="16"', "#4a5fc8") +
                ln("M30 54 L30 54 M68 54 L68 54 M49 80 L49 80", "#2a3478", 6)],
            ["Grzyb", 2, () => s("path", 'd="M38 52 L62 52 L66 90 Q50 96 34 90 Z"', "#fff3dc") + s("path", 'd="M8 58 Q10 14 50 12 Q90 14 92 58 Q50 68 8 58 Z"', "#e8483e") +
                s("circle", 'cx="32" cy="36" r="7"', "#ffffff") + s("circle", 'cx="62" cy="26" r="6"', "#ffffff") + s("circle", 'cx="70" cy="48" r="6"', "#ffffff")],
            ["Szyszka", 4, () => s("rect", 'x="46" y="6" width="8" height="12"', "#6a4a2b") + s("ellipse", 'cx="50" cy="54" rx="26" ry="38"', "#a8683a") +
                ln("M26 36 Q38 44 50 36 Q62 44 74 36 M24 54 Q37 62 50 54 Q63 62 76 54 M28 72 Q39 80 50 72 Q61 80 72 72", "#6e3f1c", 6)],
            ["Jeż", 4, () => s("path", 'd="M8 72 L10 50 L20 54 L22 32 L34 42 L40 20 L50 36 L60 20 L64 40 L74 30 L74 50 L80 70 Z"', "#8a5a2b") +
                s("path", 'd="M62 44 Q90 48 98 64 Q90 78 66 76 Z"', "#f2d3a8") + s("ellipse", 'cx="40" cy="74" rx="32" ry="10"', "#f2d3a8") + s("circle", 'cx="97" cy="64" r="4.5"', "#111111") + eye(78, 56)],
            ["Wiewiórka", 4, () => ln("M46 80 Q20 80 22 52 Q24 26 44 28", "#d9772e", 22) +
                s("ellipse", 'cx="60" cy="66" rx="18" ry="22"', "#e8893a") + s("ellipse", 'cx="66" cy="70" rx="9" ry="13"', "#ffe3c0") + s("path", 'd="M56 30 L58 12 L70 26 Z"', "#d9772e") +
                s("circle", 'cx="68" cy="38" r="15"', "#e8893a") + eye(72, 35) + s("ellipse", 'cx="82" cy="82" rx="8" ry="9"', "#a8683a") + s("path", 'd="M73 76 Q82 68 91 76 Z"', "#6a4a2b")],
            ["Sowa", 6, () => s("path", 'd="M22 30 L26 8 L40 22 Z M78 30 L74 8 L60 22 Z"', "#8a5a2b") + s("ellipse", 'cx="50" cy="56" rx="32" ry="38"', "#a8683a") +
                s("ellipse", 'cx="50" cy="70" rx="20" ry="20"', "#f2d3a8") + s("circle", 'cx="36" cy="42" r="12"', "#ffffff") + s("circle", 'cx="64" cy="42" r="12"', "#ffffff") +
                eye(37, 43, 6) + eye(63, 43, 6) + s("path", 'd="M44 52 L56 52 L50 62 Z"', "#ff9f1a") + s("path", 'd="M34 92 L42 86 L46 94 Z M66 92 L58 86 L54 94 Z"', "#ff9f1a")],
            ["Lis", 6, () => s("path", 'd="M30 66 Q0 64 4 36 Q20 46 32 56 Z"', "#f07a2a") + s("path", 'd="M4 36 Q4 46 12 50 Q10 40 4 36 Z"', "#ffffff") +
                s("ellipse", 'cx="44" cy="66" rx="26" ry="18"', "#f07a2a") + ln("M30 80 L30 92 M56 80 L56 92", "#6a3a1a", 7) +
                s("path", 'd="M54 38 L58 12 L72 28 L82 28 L94 12 L96 38 Q98 56 76 62 Q54 56 54 38 Z"', "#f07a2a") + s("path", 'd="M60 46 Q76 54 92 46 Q88 62 76 64 Q64 62 60 46 Z"', "#ffffff") +
                eye(68, 40) + eye(84, 40) + s("circle", 'cx="76" cy="54" r="4"', "#111111")],
            ["Sarna", "p", () => ln("M30 60 L28 92 M40 62 L40 92 M58 60 L58 92 M68 60 L70 92", "#9a6232", 7) + s("ellipse", 'cx="48" cy="54" rx="30" ry="15"', "#c98a4a") +
                ln("M70 50 L78 26", "#c98a4a", 14) + s("ellipse", 'cx="66" cy="16" rx="6" ry="11"', "#b07438") + s("ellipse", 'cx="82" cy="22" rx="15" ry="10"', "#c98a4a") +
                s("circle", 'cx="96" cy="24" r="4"', "#111111") + eye(82, 19, 4) + [[36, 50], [48, 46], [56, 54]].map(([x, y]) => s("circle", `cx="${x}" cy="${y}" r="4"`, "#fff3dc")).join("") + s("circle", 'cx="18" cy="48" r="6"', "#fff3dc")],
        ] },
        { id: "plaza", n: "Plaża", items: [
            ["Łopatka", 2, () => `<g transform="rotate(18 50 50)">` + s("rect", 'x="34" y="4" width="32" height="12" rx="6"', "#ffd23f") + s("rect", 'x="44" y="12" width="12" height="40"', "#ffd23f") +
                s("path", 'd="M26 48 L74 48 L74 70 Q74 94 50 96 Q26 94 26 70 Z"', "#2f8fe0") + s("path", 'd="M34 54 L66 54 L66 70 Q66 86 50 88 Q34 86 34 70 Z"', "#2368b8") + "</g>"],
            ["Wiaderko", 2, () => ln("M22 38 Q50 0 78 38", "#6a4a2b", 5) + s("path", 'd="M20 36 L80 36 L72 90 L28 90 Z"', "#e8483e") + s("rect", 'x="16" y="30" width="68" height="12" rx="3"', "#ff6f5f") +
                s("polygon", `points="${starPath(50, 64, 14, 6)}"`, "#ffd23f")],
            ["Lody", 4, () => s("path", 'd="M32 52 L68 52 L50 96 Z"', "#e0a050") + ln("M40 60 L56 78 M60 60 L46 82", "#b8742a", 4) +
                s("circle", 'cx="38" cy="46" r="15"', "#ff9fcb") + s("circle", 'cx="62" cy="46" r="15"', "#fff3dc") + s("circle", 'cx="50" cy="28" r="15"', "#8a5a2b") + s("circle", 'cx="54" cy="10" r="6"', "#e8483e")],
            ["Piłka plażowa", 4, () => s("circle", 'cx="50" cy="52" r="40"', "#ffffff") + s("path", 'd="M50 12 Q26 52 50 92 Q10 86 10 52 Q10 18 50 12 Z"', "#e8483e") +
                s("path", 'd="M50 12 Q74 52 50 92 Q90 86 90 52 Q90 18 50 12 Z"', "#2f8fe0") + s("path", 'd="M50 12 Q38 52 50 92 Q62 52 50 12 Z"', "#ffd23f")],
            ["Parasol", 4, () => s("ellipse", 'cx="50" cy="90" rx="40" ry="8"', "#f5d98c") + ln("M50 40 L50 88", "#a8783c", 6) +
                s("path", 'd="M6 46 Q50 -4 94 46 Z"', "#ff5f6b") + s("path", 'd="M36 46 Q40 18 50 8 Q60 18 64 46 Z"', "#ffffff")],
            ["Zamek z piasku", 4, () => s("ellipse", 'cx="50" cy="90" rx="48" ry="8"', "#e9c46e") +
                s("rect", 'x="6" y="40" width="28" height="50"', "#f2cf7a") + s("rect", 'x="66" y="40" width="28" height="50"', "#f2cf7a") +
                s("path", 'd="M6 32 L12 32 L12 40 L17 40 L17 32 L23 32 L23 40 L28 40 L28 32 L34 32 L34 42 L6 42 Z M66 32 L72 32 L72 40 L77 40 L77 32 L83 32 L83 40 L88 40 L88 32 L94 32 L94 42 L66 42 Z"', "#f2cf7a") +
                s("rect", 'x="32" y="24" width="36" height="66"', "#f8de96") + s("path", 'd="M32 14 L39 14 L39 22 L46 22 L46 14 L54 14 L54 22 L61 22 L61 14 L68 14 L68 26 L32 26 Z"', "#f8de96") +
                s("path", 'd="M40 90 L40 70 Q50 58 60 70 L60 90 Z"', "#8a5a2b") + s("rect", 'x="16" y="54" width="8" height="10" rx="3"', "#8a5a2b") + s("rect", 'x="76" y="54" width="8" height="10" rx="3"', "#8a5a2b") +
                s("rect", 'x="45" y="34" width="10" height="12" rx="4"', "#8a5a2b") + ln("M50 14 L50 0", "#6a4a2b", 3) + s("path", 'd="M51 0 L66 5 L51 10 Z"', "#e8483e")],
            ["Koło ratunkowe", 6, () => ring(50, 52, 40, 18, "#e8483e") + `<circle cx="50" cy="52" r="29" fill="none" stroke="#ffffff" stroke-width="22" stroke-dasharray="22.5 23"/>`],
            ["Skrzynia skarbów", "p", () => s("circle", 'cx="34" cy="26" r="9"', "#ffd23f") + s("circle", 'cx="56" cy="22" r="9"', "#ffcf3f") + s("circle", 'cx="68" cy="30" r="8"', "#ffd23f") +
                s("rect", 'x="10" y="42" width="80" height="46" rx="4"', "#a8683a") + s("rect", 'x="6" y="34" width="88" height="16" rx="4"', "#c07a3a") +
                s("rect", 'x="20" y="34" width="9" height="54"', "#ffcf3f") + s("rect", 'x="71" y="34" width="9" height="54"', "#ffcf3f") + s("rect", 'x="42" y="48" width="16" height="16"', "#ffcf3f")],
        ] },
        { id: "powietrze", n: "Powietrze", items: [
            ["Chmurka", 2, () => s("circle", 'cx="28" cy="60" r="20"', "#ffffff") + s("circle", 'cx="52" cy="44" r="26"', "#ffffff") + s("circle", 'cx="74" cy="60" r="18"', "#ffffff") +
                s("rect", 'x="28" y="58" width="48" height="22"', "#ffffff") + eye(44, 56, 4) + eye(62, 56, 4)],
            ["Motylek", 2, () => s("ellipse", 'cx="30" cy="34" rx="22" ry="20"', "#ffc93c") + s("ellipse", 'cx="70" cy="34" rx="22" ry="20"', "#ffc93c") +
                s("ellipse", 'cx="32" cy="68" rx="16" ry="15"', "#ffb020") + s("ellipse", 'cx="68" cy="68" rx="16" ry="15"', "#ffb020") +
                s("circle", 'cx="28" cy="32" r="6"', "#8a5a2b") + s("circle", 'cx="72" cy="32" r="6"', "#8a5a2b") +
                ln("M46 16 L38 4 M54 16 L62 4", "#6a4a2b", 3) + s("rect", 'x="44" y="16" width="12" height="64" rx="6"', "#8a5a2b"), "bf"],
            ["Biedronka", 4, () => ln("M42 22 L32 8 M58 22 L68 8", "#111111", 4) + s("circle", 'cx="50" cy="30" r="15"', "#222222") + s("circle", 'cx="50" cy="60" r="34"', "#e8483e") +
                ln("M50 28 L50 94", "#222222", 5) + [[34, 50], [66, 50], [30, 72], [70, 72], [50, 76]].map(([x, y]) => s("circle", `cx="${x}" cy="${y}" r="6.5"`, "#222222")).join("") +
                s("circle", 'cx="43" cy="26" r="4"', "#ffffff") + s("circle", 'cx="57" cy="26" r="4"', "#ffffff")],
            ["Ptaszek", 4, () => s("path", 'd="M24 50 L2 40 L8 62 Z"', "#2368b8") + s("ellipse", 'cx="48" cy="56" rx="30" ry="24"', "#2f8fe0") + s("ellipse", 'cx="56" cy="66" rx="18" ry="13"', "#ffe3a0") +
                s("path", 'd="M26 50 Q44 40 56 54 Q42 66 26 50 Z"', "#2368b8") + s("path", 'd="M76 46 L96 52 L76 58 Z"', "#ff9f1a") + eye(66, 46) + ln("M44 80 L42 92 M56 80 L58 92", "#ff9f1a", 4)],
            ["Balon", 4, () => ln("M50 72 Q42 82 52 92", "#6a4a2b", 4) + s("path", 'd="M45 68 L55 68 L53 76 L47 76 Z"', "#c23d35") + s("ellipse", 'cx="50" cy="38" rx="28" ry="32"', "#ff5f6b")],
            ["Latawiec", 4, () => ln("M50 78 Q38 86 48 92 Q58 98 42 100", "#6a4a2b", 3) + s("path", 'd="M50 6 L82 40 L50 80 L18 40 Z"', "#ffd23f") + s("path", 'd="M50 6 L82 40 L50 40 Z M50 40 L50 80 L18 40 Z"', "#e8483e") +
                s("path", 'd="M38 86 L46 90 L38 94 Z M54 92 L60 98 L52 100 Z"', "#2f8fe0")],
            ["Samolot", 6, () => s("path", 'd="M38 50 L58 50 L46 86 L34 86 Z"', "#c23d35") + s("path", 'd="M14 48 L6 26 L22 42 Z"', "#c23d35") + s("ellipse", 'cx="50" cy="48" rx="42" ry="12"', "#e8483e") +
                s("path", 'd="M38 46 L58 46 L46 14 L34 14 Z"', "#c23d35") + s("rect", 'x="90" y="32" width="6" height="32" rx="3"', "#9aa4ae") + [60, 72].map((x) => s("circle", `cx="${x}" cy="45" r="4"`, "#d8f0ff")).join("")],
            ["Tęcza", "p", () => ["#e8483e", "#ff8a3d", "#ffd23f", "#4caf50", "#2f8fe0", "#8a5bd8"].map((c, i) => `<path d="M${8 + i * 7} 78 A${42 - i * 7} ${42 - i * 7} 0 0 1 ${92 - i * 7} 78" fill="none" stroke="${c}" stroke-width="7.4"/>`).join("") +
                s("circle", 'cx="12" cy="80" r="11"', "#ffffff") + s("circle", 'cx="24" cy="84" r="9"', "#ffffff") + s("circle", 'cx="88" cy="80" r="11"', "#ffffff") + s("circle", 'cx="76" cy="84" r="9"', "#ffffff")],
        ] },
        { id: "boisko", n: "Boisko", items: [
            ["Piłka", 2, () => s("circle", 'cx="50" cy="50" r="42"', "#ffffff") + s("polygon", 'points="50,34 65,45 59,62 41,62 35,45"', "#222222") +
                s("path", 'd="M50 8 L60 12 L50 20 L40 12 Z M92 46 L84 36 L90 56 Z M8 46 L16 36 L10 56 Z M28 84 L36 76 L42 90 Z M72 84 L64 76 L58 90 Z"', "#222222")],
            ["Gwizdek", 2, () => ln("M24 46 Q10 70 36 88 Q60 96 70 74", "#e8483e", 4) + s("path", 'd="M14 50 Q14 32 32 32 L88 32 L88 46 L60 46 Q64 70 38 70 Q14 70 14 50 Z"', "#c8d0d8") +
                s("rect", 'x="80" y="32" width="8" height="14"', "#9aa4ae") + s("circle", 'cx="40" cy="44" r="6"', "#4a5560")],
            ["Rękawice", 4, () => [["translate(6 2)", "#ff5f6b", "#e8483e"], ["translate(94 2) scale(-1 1)", "#2f8fe0", "#2368b8"]].map(([t, c, d]) => `<g transform="${t}">` +
                s("ellipse", 'cx="4" cy="56" rx="7" ry="14" transform="rotate(-25 4 56)"', c) + [4, 13.5, 23, 32.5].map((x, k) => s("rect", `x="${x}" y="${k === 1 || k === 2 ? 8 : 16}" width="9" height="42" rx="4.5"`, c)).join("") +
                s("rect", 'x="4" y="34" width="38" height="44" rx="10"', c) + s("rect", 'x="2" y="74" width="42" height="20" rx="4"', "#ffffff") + s("rect", 'x="2" y="80" width="42" height="6"', d) + "</g>").join("")],
            ["Bramka", 4, () => s("ellipse", 'cx="50" cy="90" rx="46" ry="7"', "#5cb85c") + s("rect", 'x="16" y="28" width="68" height="60"', "#eef4f7") + ln("M33 28 L33 88 M50 28 L50 88 M67 28 L67 88 M16 48 L84 48 M16 68 L84 68", "#9fb2c0", 6) +
                ln("M12 90 L12 22 L88 22 L88 90", "#ffffff", 9)],
            ["Kosz", 4, () => s("rect", 'x="16" y="6" width="68" height="44"', "#ffffff") + ln("M38 22 L62 22 L62 40 L38 40 Z", "#e8483e", 5) +
                s("path", 'd="M30 52 L70 52 L62 84 L38 84 Z"', "#eef4f7") + ln("M40 56 L46 82 M60 56 L54 82 M34 68 L66 68", "#9fb2c0", 6) + ln("M28 52 L72 52", "#ff8a3d", 9)],
            ["Hulajnoga", 4, () => ln("M74 76 L62 18 M50 18 L76 18", "#7a8590", 7) + s("rect", 'x="16" y="70" width="62" height="10" rx="4"', "#2f8fe0") +
                s("circle", 'cx="22" cy="84" r="11"', "#333333") + s("circle", 'cx="76" cy="84" r="11"', "#333333") + s("circle", 'cx="22" cy="84" r="4"', "#c8d0d8") + s("circle", 'cx="76" cy="84" r="4"', "#c8d0d8")],
            ["Rower", 6, () => ring(24, 68, 19, 12, "#333333") + ring(76, 68, 19, 12, "#333333") + ln("M24 68 L42 42 L70 42 L76 68 M42 42 L50 68 L24 68 M50 68 L70 42 M70 42 L66 26 L78 24", "#e8483e", 6) +
                ln("M36 34 L48 34", "#333333", 6)],
            ["Puchar", "p", () => ln("M30 26 Q8 26 14 44 Q18 54 32 50 M70 26 Q92 26 86 44 Q82 54 68 50", "#e0a800", 7) + s("path", 'd="M26 14 L74 14 Q74 58 50 62 Q26 58 26 14 Z"', "#ffcf3f") +
                s("rect", 'x="43" y="60" width="14" height="14"', "#e0a800") + s("rect", 'x="28" y="74" width="44" height="16" rx="3"', "#a8683a") + s("polygon", `points="${starPath(50, 34, 12, 5)}"`, "#fff6b8")],
        ] },
    ];
    return { B };
})();
