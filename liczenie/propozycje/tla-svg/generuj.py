#!/usr/bin/env python3
"""Generuje propozycje teł kart (SVG 900x1600) dla biomów bez SVG. Uruchom: python3 generuj.py"""
import random
W, H = 900, 1600

def svg(defs, body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="100%" height="100%">\n<defs>\n{defs}</defs>\n{body}</svg>\n'

def lg(i, stops, x2=0, y2=1):
    s = "".join(f'<stop offset="{o}%" stop-color="{c}"/>' for o, c in stops)
    return f'<linearGradient id="{i}" x1="0" y1="0" x2="{x2}" y2="{y2}">{s}</linearGradient>\n'

def cloud(x, y, s=1.0, c="#fff", op=0.93):
    return (f'<g transform="translate({x},{y}) scale({s})" fill="{c}" opacity="{op}">'
            '<path d="M0 60 h175 a30 30 0 0 0 0-60 a40 40 0 0 0-76-13 a35 35 0 0 0-65 17 a26 26 0 0 0-34 56 z"/></g>\n')

def hill(y, c, a=40, p=0):
    return f'<path d="M0 {y} Q{225+p} {y-a} 450 {y} T900 {y} L900 {H} L0 {H} Z" fill="{c}"/>\n'

def dots(n, y0, y1, cols, seed, r=(3, 7)):
    R = random.Random(seed); o = ""
    for _ in range(n):
        o += f'<circle cx="{R.randint(20,880)}" cy="{R.randint(y0,y1)}" r="{R.uniform(*r):.1f}" fill="{R.choice(cols)}" opacity="0.8"/>'
    return o + "\n"

def flowers(n, y0, y1, seed, cols=("#fff", "#ffd54f", "#ff8fa3", "#fff")):
    R = random.Random(seed); o = ""
    for _ in range(n):
        x, y, c = R.randint(30, 870), R.randint(y0, y1), R.choice(cols)
        o += f'<g transform="translate({x},{y})"><circle cx="-6" cy="0" r="5" fill="{c}"/><circle cx="6" cy="0" r="5" fill="{c}"/><circle cx="0" cy="-6" r="5" fill="{c}"/><circle cx="0" cy="6" r="5" fill="{c}"/><circle r="4" fill="#f5b800"/></g>'
    return o + "\n"

def pine(x, y, s=1.0, c1="#2f7d4a", c2="#3f9a5c", snow=False):
    o = f'<g transform="translate({x},{y}) scale({s})"><rect x="-8" y="0" width="16" height="40" fill="#6b4425"/>'
    for i, (w, yy) in enumerate([(80, -10), (66, -60), (50, -105)]):
        o += f'<path d="M{-w} {yy+50} L0 {yy-40} L{w} {yy+50} Z" fill="{c1 if i%2==0 else c2}"/>'
        if snow: o += f'<path d="M{-w*0.55:.0f} {yy-0} L0 {yy-40} L{w*0.55:.0f} {yy-0} Q0 {yy+14} {-w*0.55:.0f} {yy} Z" fill="#fff"/>'
    return o + '</g>\n'

def roundtree(x, y, s=1.0, c1="#4f9a3c", c2="#68b44d", trunk="#7a4f2b"):
    return (f'<g transform="translate({x},{y}) scale({s})"><rect x="-9" y="-10" width="18" height="70" rx="4" fill="{trunk}"/>'
            f'<circle cx="0" cy="-50" r="62" fill="{c1}"/><circle cx="-30" cy="-30" r="42" fill="{c2}"/><circle cx="34" cy="-36" r="40" fill="{c2}"/></g>\n')

def palm(x, y, s=1.0):
    o = f'<g transform="translate({x},{y}) scale({s})"><path d="M-8 180 Q-2 90 10 0 L24 0 Q12 90 14 180 Z" fill="#8a5a30"/>'
    for a in (-70, -30, 10, 50, 90, 140):
        o += f'<path d="M17 0 Q{17+90*(1 if a<40 else -1)} {-60+abs(a)*0.3} {17+150*(1 if a<40 else -1)*0.9} {20+abs(a)*0.4} Q{17+60*(1 if a<40 else -1)} {-20} 17 8 Z" fill="#3f9a4a" transform="rotate({a*0.3:.0f} 17 0)"/>'
    return o + '<circle cx="12" cy="12" r="9" fill="#6b3f1d"/><circle cx="26" cy="14" r="9" fill="#6b3f1d"/></g>\n'

def sun(x, y, r=80, c="#fff2b2", halo="#ffe680"):
    return f'<circle cx="{x}" cy="{y}" r="{r*1.4:.0f}" fill="{halo}" opacity="0.3"/><circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>\n'

def stars(n, y1, seed, col="#fff"):
    R = random.Random(seed); o = ""
    for _ in range(n):
        o += f'<circle cx="{R.randint(10,890)}" cy="{R.randint(10,y1)}" r="{R.choice([1.5,2,2.5,3.5])}" fill="{col}" opacity="{R.uniform(.5,1):.2f}"/>'
    return o + "\n"

def snowfl(n, y1, seed):
    R = random.Random(seed); o = ""
    for _ in range(n):
        o += f'<circle cx="{R.randint(10,890)}" cy="{R.randint(10,y1)}" r="{R.uniform(3,7):.1f}" fill="#fff" opacity="0.85"/>'
    return o + "\n"

def lolly(x, y, s, c1, c2):
    return (f'<g transform="translate({x},{y}) scale({s})"><rect x="-5" y="0" width="10" height="110" rx="5" fill="#fff"/>'
            f'<circle cx="0" cy="0" r="46" fill="{c1}"/><path d="M0 0 m-30 0 a30 30 0 1 1 60 0 a18 18 0 1 1 -36 0 a8 8 0 1 1 16 0" fill="none" stroke="{c2}" stroke-width="9" stroke-linecap="round"/></g>\n')

def candy_hill(y, c, topc):
    return f'<path d="M0 {y} Q225 {y-60} 450 {y} T900 {y} L900 {H} L0 {H} Z" fill="{c}"/><path d="M0 {y} Q225 {y-60} 450 {y} T900 {y} L900 {y+22} Q675 {y+60} 450 {y+22} T0 {y+22} Z" fill="{topc}"/>\n'

out = {}

# ---------- PODWODA ----------
def podwoda(v):
    P = [("#7fd8f0", "#2f8fcf", "#f2dca0", "#e3c47f"), ("#6bc6e8", "#1f6fb5", "#ecd29a", "#d9b873"), ("#62d2d0", "#237fa8", "#f6e2b0", "#e8cd8c")][v]
    d = lg("w", [(0, P[0]), (100, P[1])]) + lg("s", [(0, P[2]), (100, P[3])])
    b = '<rect width="900" height="1600" fill="url(#w)"/>\n'
    rays = [(150, 90), (400, 120), (680, 80)] if v != 1 else [(250, 110), (560, 100)]
    for x, w in rays:
        b += f'<path d="M{x} 0 L{x+w} 0 L{x+w*2.2:.0f} 900 L{x-w*0.6:.0f} 900 Z" fill="#fff" opacity="0.10"/>'
    b += f'<path d="M0 60 Q120 20 240 60 T480 60 T720 60 T900 60 L900 0 L0 0 Z" fill="#fff" opacity="0.35"/>\n'
    b += dots(26, 130, 700, ["#fff", "#d8f6ff"], 10 + v, (4, 11))
    b += f'<path d="M0 700 Q300 650 600 705 T900 690 L900 1600 L0 1600 Z" fill="#3a9fc8" opacity="0.5"/>'
    b += '<path d="M0 760 Q250 720 520 765 T900 740 L900 1600 L0 1600 Z" fill="url(#s)"/>\n'
    cols = [("#ff7a8a", "#ffb04d"), ("#b57bd6", "#ff8fb0"), ("#ff9a5c", "#ffd24d")][v]
    for i, x in enumerate([70, 780, 850] if v != 1 else [90, 700, 830]):
        yy = 720 + (i % 2) * 20
        b += f'<g transform="translate({x},{yy})"><path d="M0 70 L0 0 M0 40 L-28 12 M0 30 L26 4 M0 55 L26 32" stroke="{cols[i%2]}" stroke-width="14" stroke-linecap="round" fill="none"/></g>'
    for x in ([300, 560] if v != 2 else [230, 620]):
        b += f'<path d="M{x} 780 q-10 -80 8 -150 M{x+14} 780 q14 -70 -4 -130" stroke="#2fa05a" stroke-width="12" stroke-linecap="round" fill="none"/>'
    b += dots(14, 1350, 1560, [P[3], "#fff"], 20 + v, (3, 6))
    return svg(d, b)

# ---------- LAS ----------
def las(v):
    sky = [("#8fd3f4", "#d8f2ff"), ("#f4c27a", "#fde3b0"), ("#b9a7e0", "#f6d6e4")][v]
    g = [("#8fcb5a", "#78b84a"), ("#c8a24a", "#b58a35"), ("#7bb86a", "#64a258")][v]
    t = [("#2f7d4a", "#3f9a5c"), ("#c4631f", "#e08a2e"), ("#2a6a58", "#3a8a6c")][v]
    d = lg("k", [(0, sky[0]), (100, sky[1])]) + lg("g", [(0, g[0]), (100, g[1])])
    b = '<rect width="900" height="1600" fill="url(#k)"/>\n'
    b += (cloud(90, 230, .9) + cloud(560, 330, .8)) if v != 2 else (sun(650, 520, 70, "#fff4d0", "#ffe9b8") + cloud(120, 280, .8, "#fff", .6))
    b += hill(640, "#" + ["a9d98a", "e6c06a", "9fc9a8"][v], 30, 40)
    for x, s in [(60, .9), (170, 1.2), (300, .8), (610, 1.0), (740, 1.3), (850, .9)]:
        b += pine(x, 560 + int(40 * s), s * .95, t[0], t[1]) if v != 1 or x % 3 else roundtree(x, 640, s * .8, "#d9761f", "#f0a53a")
    b += f'<path d="M0 690 Q450 660 900 690 L900 1600 L0 1600 Z" fill="url(#g)"/>\n'
    if v == 0: b += flowers(10, 700, 780, 5) + flowers(10, 1500, 1580, 6)
    if v == 1: b += dots(18, 700, 900, ["#d9761f", "#f0a53a", "#a2501a"], 7, (5, 9))
    if v == 2:
        for x in (180, 700): b += f'<g transform="translate({x},720)"><rect x="-6" y="0" width="12" height="28" fill="#f4e6cf"/><ellipse cx="0" cy="0" rx="32" ry="20" fill="#e0453f"/><circle cx="-10" cy="-4" r="5" fill="#fff"/><circle cx="12" cy="-8" r="5" fill="#fff"/></g>'
    return svg(d, b)

# ---------- PLAZA ----------
def plaza(v):
    sky = [("#6ec6f4", "#cfeeff"), ("#f08a6b", "#fcd89b"), ("#8fd8f0", "#e8f8ff")][v]
    sea = ["#38a6d8", "#d9707a", "#2ebfd0"][v]
    d = lg("k", [(0, sky[0]), (100, sky[1])]) + lg("s", [(0, "#f6e3b0"), (100, "#ecd08c")]) + lg("m", [(0, sea), (100, ["#7cd0f0", "#f0a07c", "#7be4ea"][v])])
    b = '<rect width="900" height="1600" fill="url(#k)"/>\n'
    b += sun(640 if v == 0 else 250, 360 if v != 1 else 560, 80 if v != 1 else 95, ["#fff2b2", "#ffe0a0", "#fff2b2"][v])
    b += cloud(80, 230, .8) + cloud(560, 450 if v != 1 else 300, .7, "#fff", .8)
    b += '<rect x="0" y="560" width="900" height="130" fill="url(#m)"/>\n'
    b += '<path d="M0 600 q40 -14 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#fff" stroke-width="5" fill="none" opacity="0.5"/>'
    if v == 1: b += '<path d="M600 690 L640 640 L700 690 Z" fill="#fff" opacity=".9"/><path d="M630 690 L630 560 L700 690Z" fill="#fff" opacity=".85"/><path d="M0 700 Q80 690 160 700" stroke="#fff" fill="none"/>'
    b += '<path d="M0 680 Q300 650 600 685 T900 670 L900 1600 L0 1600 Z" fill="#fff" opacity="0.55"/>\n'
    b += '<path d="M0 700 Q300 670 600 705 T900 690 L900 1600 L0 1600 Z" fill="url(#s)"/>\n'
    if v == 2: b += palm(90, 560, .8) + palm(780, 600, .65)
    if v == 0: b += palm(780, 540, .8)
    if v == 1: b += palm(100, 570, .75)
    b += dots(30, 1150, 1570, ["#d9b872", "#fff", "#f4a6b8", "#e8c98a"], 30 + v, (3, 8))
    b += f'<g transform="translate({[110,700,420][v]},{[1460,1500,1510][v]})"><path d="M0 0 q26 -48 52 0 q-26 10 -52 0z" fill="#fff"/><path d="M26 -24 v24" stroke="#d9707a" stroke-width="3"/></g>'
    return svg(d, b)

# ---------- NA WODZIE ----------
def nawodzie(v):
    sky = [("#79c6f2", "#d6f0ff"), ("#f7b27a", "#ffe0b0"), ("#9cd9f0", "#e6f7ff")][v]
    wat = [("#4fb6dc", "#3f9cc6"), ("#e69a7c", "#c4788a"), ("#58c4d6", "#3fa6c0")][v]
    d = lg("k", [(0, sky[0]), (100, sky[1])]) + lg("w", [(0, wat[0]), (100, wat[1])])
    b = '<rect width="900" height="1600" fill="url(#k)"/>\n'
    b += sun([600, 230, 650][v], [340, 560, 330][v], 75, ["#fff2b2", "#fff0c0", "#fff2b2"][v]) + cloud(100, 230, .85) + cloud(580, 420, .7, "#fff", .8)
    b += hill(600, ["#9fd17a", "#b7a85a", "#a9d889"][v], 45, -60) + hill(640, ["#82b95a", "#9a8f48", "#8cc46c"][v], 35, 70)
    for x in ([60, 230] if v != 1 else [700, 820]): b += pine(x, 600, .7, "#2f7d4a", "#3f9a5c") if v != 2 else roundtree(x, 640, .6)
    b += '<path d="M0 690 Q450 660 900 690 L900 1600 L0 1600 Z" fill="url(#w)"/>\n'
    for i in range(7): b += f'<path d="M{40+i*120} {730+(i%3)*14} q30 -10 60 0" stroke="#fff" stroke-width="4" fill="none" opacity="0.55" stroke-linecap="round"/>'
    for x in ([70, 800] if v != 1 else [90, 780]):
        b += f'<g stroke="#4f8a30" stroke-width="7" stroke-linecap="round"><line x1="{x}" y1="690" x2="{x-8}" y2="600"/><line x1="{x+14}" y1="690" x2="{x+22}" y2="620"/></g><ellipse cx="{x-8}" cy="598" rx="8" ry="22" fill="#7a4a28"/>'
    b += dots(10, 1400, 1580, ["#fff"], 40 + v, (3, 5))
    return svg(d, b)

# ---------- POWIETRZE ----------
def powietrze(v):
    sky = [("#5bb6f2", "#cdeeff"), ("#7d8fe0", "#ffd0b0"), ("#62b8ee", "#e4f6ff")][v]
    d = lg("k", [(0, sky[0]), (100, sky[1])])
    b = '<rect width="900" height="1600" fill="url(#k)"/>\n'
    if v == 1: b += sun(450, 700, 95, "#fff0c8", "#ffe0a0") + stars(25, 300, 2, "#fff")
    if v == 0: b += sun(720, 260, 70)
    if v == 2:
        for i, c in enumerate(["#ff6b6b", "#ffb34d", "#ffe45e", "#7ed67e", "#5bb6f2", "#a07be0"]):
            b += f'<path d="M80 760 Q450 {120+i*0} 820 760" stroke="{c}" stroke-width="22" fill="none" transform="translate(0,{i*22})" opacity="0.8"/>'
    b += cloud(80, 220, 1.0) + cloud(540, 330, .85) + cloud(250, 560, .7, "#fff", .85) + cloud(600, 700, .9, "#fff", .9)
    b += cloud(-30, 1000, 1.1, "#fff", .35) + cloud(560, 1180, 1.0, "#fff", .3) + cloud(200, 1430, .9, "#fff", .3)
    return svg(d, b)

# ---------- BOISKO ----------
def boisko(v):
    sky = [("#7fcdf4", "#dff3ff"), ("#8fd0f0", "#f0fbff"), ("#8fd0ee", "#e8f8ff")][v]
    gr = [("#7cc65a", "#68b24a"), ("#86cf62", "#70bb52"), ("#86cf62", "#70bb52")][v]
    d = lg("k", [(0, sky[0]), (100, sky[1])]) + lg("g", [(0, gr[0]), (100, gr[1])]) + lg("m", [(0, "#e6cfa0"), (100, "#d8bd88")])
    b = '<rect width="900" height="1600" fill="url(#k)"/>\n'
    b += sun([700, 760, 700][v], 200, 65) + cloud(90, 240, .8) + cloud(500, 380, .7, "#fff", .85)
    b += hill(620, "#a4d886", 30, 50)
    if v == 0:  # bramka
        b += '<g transform="translate(560,560)" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"><path d="M0 100 V0 H210 V100"/><path d="M0 0 L-30 100 M210 0 L240 100" opacity="0.8"/></g>'
        b += '<g stroke="#fff" opacity=".35" stroke-width="2">' + "".join(f'<line x1="{570+i*20}" y1="562" x2="{565+i*20}" y2="660"/>' for i in range(10)) + '</g>'
    if v == 1:  # plac zabaw: huśtawka, zjeżdżalnia, drabinka
        b += roundtree(800, 660, .7)
        b += '<g transform="translate(60,520)"><g stroke="#d9453b" stroke-width="12" stroke-linecap="round" fill="none"><path d="M0 160 L40 0 L140 0 L180 160"/><path d="M40 0 h100"/></g><g stroke="#555" stroke-width="3"><line x1="70" y1="0" x2="66" y2="110"/><line x1="110" y1="0" x2="114" y2="110"/></g><rect x="56" y="108" width="68" height="12" rx="5" fill="#ffc83d"/></g>'
        b += '<g transform="translate(330,500)"><rect x="0" y="40" width="70" height="14" fill="#3f8fe0"/><rect x="6" y="54" width="10" height="106" fill="#8a5a30"/><rect x="54" y="54" width="10" height="106" fill="#8a5a30"/><path d="M70 40 L190 160 L150 160 L70 80Z" fill="#ffc83d"/><path d="M70 40 L190 160" stroke="#d9a000" stroke-width="5"/><path d="M0 40 L35 -20 L70 40Z" fill="#d9453b"/><g stroke="#8a5a30" stroke-width="5"><line x1="-20" y1="160" x2="-20" y2="60"/><line x1="-20" y1="60" x2="0" y2="40"/></g></g>'
        b += '<g transform="translate(580,590)"><circle cx="50" cy="70" r="50" fill="none" stroke="#3fb06a" stroke-width="10"/><path d="M50 20 V120 M0 70 H100" stroke="#3fb06a" stroke-width="8"/><circle cx="50" cy="70" r="9" fill="#3f8fe0"/></g>'
    if v == 2:  # kosz na mączce
        b += roundtree(110, 660, .8) + roundtree(820, 640, .7)
        b += '<g transform="translate(540,470)"><rect x="-8" y="0" width="16" height="210" fill="#667"/><rect x="-60" y="-10" width="150" height="100" rx="8" fill="#fff" stroke="#667" stroke-width="7"/><rect x="-6" y="30" width="46" height="36" fill="none" stroke="#e8553d" stroke-width="5"/><path d="M-10 90 h70" stroke="#e8553d" stroke-width="9" stroke-linecap="round"/><path d="M-10 94 L0 140 M60 94 L50 140 M10 94 L18 140 M30 94 L34 140" stroke="#fff" stroke-width="3"/></g>'
    if v == 2:
        b += '<path d="M0 690 Q450 660 900 690 L900 1600 L0 1600 Z" fill="url(#g)"/>\n'
        b += '<path d="M0 760 Q450 730 900 760 L900 1600 L0 1600 Z" fill="url(#m)"/>\n'
        b += '<path d="M0 760 Q450 730 900 760" stroke="#fff" stroke-width="6" fill="none" opacity=".7"/>'
        b += '<g stroke="#fff" stroke-width="5" fill="none" opacity=".55"><circle cx="450" cy="1300" r="150"/><path d="M0 1200 h900" /></g>'
        b += dots(30, 800, 1580, ["#c9aa72", "#efdcb2"], 77, (2, 5))
        return svg(d, b)
    b += '<path d="M0 690 Q450 660 900 690 L900 1600 L0 1600 Z" fill="url(#g)"/>\n'
    b += '<path d="M0 690 Q450 660 900 690" stroke="#fff" stroke-width="5" fill="none" opacity="0.6"/>'
    b += flowers(12, 1500, 1580, 50 + v)
    return svg(d, b)

# ---------- ZIMA ----------
def zima(v):
    sky = [("#9ed6f2", "#e8f6ff"), ("#10204e", "#3a4a90"), ("#e8a5bd", "#ffe3d4")][v]
    d = lg("k", [(0, sky[0]), (100, sky[1])]) + lg("g", [(0, "#ffffff"), (100, "#dcecf8")])
    b = '<rect width="900" height="1600" fill="url(#k)"/>\n'
    if v == 0:  # słoneczne góry i wioska
        b += sun(660, 260, 65, "#fff7d8", "#fff0c0") + cloud(90, 200, .8, "#fff", .8)
        b += '<path d="M-20 640 L170 330 L260 470 L350 380 L520 640 Z" fill="#b6cde6"/><path d="M170 330 L128 400 L170 380 L205 410Z M350 380 L318 430 L350 420 L385 440Z" fill="#fff"/>'
        b += '<path d="M380 640 L600 300 L820 640 Z" fill="#a4bddb"/><path d="M600 300 L545 385 L600 365 L650 395 Z" fill="#fff"/>'
        b += hill(640, "#d4e6f4", 30, 40)
        for x, s in [(90, 1.0), (200, .75), (760, 1.1), (850, .8)]: b += pine(x, 600 + int(30 * s), s * .9, "#2c6b5a", "#3a8470", True)
        b += '<g transform="translate(440,585)"><rect x="0" y="30" width="110" height="70" fill="#b4733c"/><path d="M-14 36 L55 -20 L124 36Z" fill="#fff" stroke="#c9dff0" stroke-width="3"/><rect x="20" y="52" width="26" height="26" fill="#ffd96a"/><rect x="70" y="52" width="26" height="26" fill="#ffd96a"/><rect x="88" y="-8" width="16" height="30" fill="#8a5a30"/></g>'
    if v == 1:  # noc, zorza, chatka ze światłem
        b += stars(60, 480, 3)
        b += '<path d="M0 330 Q220 150 450 300 T900 220 L900 440 Q700 330 450 420 T0 460Z" fill="#5be3b0" opacity=".28"/><path d="M0 400 Q250 260 480 380 T900 330 L900 470 Q650 400 450 470 T0 520Z" fill="#a07be0" opacity=".22"/>'
        b += '<circle cx="700" cy="170" r="60" fill="#fff6d0"/><circle cx="725" cy="152" r="54" fill="#1c2c68"/>'
        b += hill(620, "#6d7fbc", 35, 50)
        for x, s in [(60, 1.2), (180, .8), (800, 1.0)]: b += pine(x, 590 + int(30 * s), s * .9, "#1f4a50", "#2a6264", True)
        b += '<g transform="translate(560,570)"><rect x="0" y="30" width="120" height="76" fill="#7a4f2b"/><path d="M-14 36 L60 -24 L134 36Z" fill="#f4f8ff"/><rect x="22" y="52" width="28" height="28" fill="#ffd96a"/><rect x="78" y="52" width="28" height="28" fill="#ffd96a"/><rect x="92" y="-10" width="16" height="30" fill="#5a3a1c"/><circle cx="100" cy="-34" r="12" fill="#fff" opacity=".6"/><circle cx="112" cy="-62" r="16" fill="#fff" opacity=".4"/></g>'
    if v == 2:  # zachód, bałwanki, lodowisko, górka
        b += sun(220, 560, 90, "#fff0c0", "#ffd9b0") + cloud(540, 230, .8, "#fff", .7)
        b += hill(610, "#e4c8d8", 35, 50)
        for x, s in [(740, 1.1), (850, .8)]: b += pine(x, 600, s * .9, "#4a6a78", "#5a8090", True)
        for x, sc in [(430, 1.0), (520, .7)]:
            b += f'<g transform="translate({x},580) scale({sc})"><circle cx="0" cy="40" r="42" fill="#fff"/><circle cx="0" cy="-20" r="30" fill="#fff"/><circle cx="-10" cy="-26" r="3" fill="#333"/><circle cx="10" cy="-26" r="3" fill="#333"/><path d="M0 -18 l22 6 l-22 4z" fill="#ff8a3d"/><rect x="-26" y="-58" width="52" height="8" fill="#d9453b"/><rect x="-16" y="-90" width="32" height="34" fill="#d9453b"/></g>'
        b += '<ellipse cx="170" cy="740" rx="130" ry="26" fill="#bfe0f4" stroke="#fff" stroke-width="5"/>'
    b += '<path d="M0 680 Q450 650 900 680 L900 1600 L0 1600 Z" fill="url(#g)"/>\n'
    b += '<path d="M0 760 Q300 735 600 765 T900 750" stroke="#c7ddef" stroke-width="6" fill="none" opacity="0.7"/>'
    b += snowfl(34 if v != 0 else 20, 560, 60 + v) + dots(18, 1400, 1580, ["#c7ddef", "#fff"], 70 + v, (3, 6))
    return svg(d, b)

# ---------- WIEŚ ----------
def wies(v):
    sky = [("#86cff5", "#dff3ff"), ("#8fd0f0", "#f4f9d8"), ("#f4a47a", "#fde0a8")][v]
    gr = [("#9fd66a", "#86c456"), ("#a8d870", "#8cc45a"), ("#c0c460", "#a4aa4c")][v]
    d = lg("k", [(0, sky[0]), (100, sky[1])]) + lg("g", [(0, gr[0]), (100, gr[1])])
    b = '<rect width="900" height="1600" fill="url(#k)"/>\n'
    b += (sun(150, 280, 65) if v != 2 else sun(230, 580, 90, "#fff0c0")) + cloud(520, 230, .85) + cloud(80, 420, .6, "#fff", .8)
    b += hill(640, ["#b7e08a", "#bfe49a", "#d6c870"][v], 40, 40)
    if v == 0:  # stodoła
        b += '<g transform="translate(560,500)"><rect x="0" y="40" width="200" height="130" fill="#c8453b"/><path d="M-12 50 L100 -30 L212 50 Z" fill="#8a2f28"/><rect x="70" y="90" width="60" height="80" fill="#f0e2c0"/><path d="M70 90 L130 170 M130 90 L70 170" stroke="#c8453b" stroke-width="5"/></g>'
    if v == 1:  # wiatrak
        b += '<g transform="translate(600,430)"><path d="M-40 240 L-24 70 L24 70 L40 240 Z" fill="#f0e2c0"/><path d="M-30 70 L0 30 L30 70Z" fill="#c8453b"/><g stroke="#8a5a30" stroke-width="10" stroke-linecap="round"><path d="M0 50 L-70 -50 M0 50 L70 150 M0 50 L-70 150 M0 50 L70 -50"/></g><circle cx="0" cy="50" r="10" fill="#6b4425"/></g>'
    if v == 2:  # stogi siana
        for x in (150, 720): b += f'<g transform="translate({x},610)"><ellipse cx="0" cy="40" rx="60" ry="46" fill="#e0b84a"/><path d="M-50 20 q50 -40 100 0" stroke="#c0952f" stroke-width="5" fill="none"/></g>'
    b += roundtree(110, 650, .8) if v != 2 else ""
    b += '<path d="M0 690 Q450 665 900 690 L900 1600 L0 1600 Z" fill="url(#g)"/>\n'
    b += '<g fill="#c89a5c">' + "".join(f'<rect x="{20+i*70}" y="{700}" width="12" height="46" rx="4"/>' for i in range(13)) + '</g><rect x="0" y="716" width="900" height="8" fill="#b4833f"/><rect x="0" y="736" width="900" height="8" fill="#b4833f"/>'
    b += flowers(12, 1480, 1580, 80 + v)
    return svg(d, b)

# ---------- KOSMOS ----------
def kosmos(v):
    sky = [("#0b1038", "#2a2f7a"), ("#2a0f4e", "#8a3a8a"), ("#101a40", "#4a2a5a")][v]
    gr = [("#9aa0b8", "#7d839d"), ("#4a3a7a", "#38295f"), ("#c0674a", "#a04f3a")][v]
    d = lg("k", [(0, sky[0]), (100, sky[1])]) + lg("g", [(0, gr[0]), (100, gr[1])])
    b = '<rect width="900" height="1600" fill="url(#k)"/>\n' + stars(90, 700, 90 + v)
    if v == 0: b += '<circle cx="640" cy="360" r="95" fill="#3f8fe0"/><path d="M560 340 q40 -40 90 -10 q20 30 -20 50 q-40 10 -70 -40z M650 400 q40 -10 60 30 q-30 40 -60 0z" fill="#58b865"/><circle cx="640" cy="360" r="95" fill="none" stroke="#9fd0ff" stroke-width="4" opacity=".5"/>'
    if v == 1: b += '<circle cx="250" cy="400" r="110" fill="#f0a04a"/><ellipse cx="250" cy="400" rx="190" ry="34" fill="none" stroke="#ffd68a" stroke-width="12" transform="rotate(-18 250 400)"/><circle cx="700" cy="250" r="45" fill="#7ad0e8"/><ellipse cx="450" cy="500" rx="300" ry="90" fill="#d05ac0" opacity=".12"/>'
    if v == 2: b += '<circle cx="600" cy="330" r="85" fill="#e0b090"/><circle cx="570" cy="310" r="14" fill="#c4906a"/><circle cx="625" cy="360" r="20" fill="#c4906a"/><circle cx="200" cy="260" r="40" fill="#f4e8a0"/><ellipse cx="450" cy="520" rx="300" ry="80" fill="#6a8ae0" opacity=".12"/>'
    b += f'<path d="M0 700 Q300 640 600 695 T900 670 L900 1600 L0 1600 Z" fill="url(#g)"/>\n'
    for x, y, r in [(150, 760, 34), (700, 740, 28), (440, 800, 20)]:
        b += f'<ellipse cx="{x}" cy="{y}" rx="{r*1.6:.0f}" ry="{r*0.55:.0f}" fill="#000" opacity="0.14"/>'
    b += dots(22, 1380, 1580, ["#fff", gr[0]], 95 + v, (2, 4))
    return svg(d, b)

# ---------- SŁODYCZE ----------
def slodycze(v):
    sky = [("#ffc4e0", "#fff0f6"), ("#a8e4f4", "#f4fcff"), ("#ffd9a0", "#fff4e0")][v]
    gr = [("#ffe2ee", "#ffd0e4"), ("#fff4d8", "#ffe8b8"), ("#ffe8d0", "#ffd4b0")][v]
    top = ["#ff8fc0", "#7fd4e8", "#f4a050"][v]
    d = lg("k", [(0, sky[0]), (100, sky[1])]) + lg("g", [(0, gr[0]), (100, gr[1])])
    b = '<rect width="900" height="1600" fill="url(#k)"/>\n'
    b += cloud(90, 240, .9, "#fff", .9) + cloud(560, 360, .75, "#fff", .85)
    b += candy_hill(600, "#" + ["ffb4d4", "b4e8f4", "ffc88c"][v], "#fff") 
    cols = [("#ff6fa8", "#fff"), ("#4fc4e0", "#fff"), ("#f08a2e", "#fff")][v]
    b += lolly(120, 440, 1.0, cols[0], cols[1]) + lolly(330, 500, .7, "#ffd23f", "#fff") + lolly(760, 430, 1.1, "#8fd05a", "#fff") + lolly(580, 520, .6, "#a07be0", "#fff")
    b += f'<path d="M0 690 Q450 660 900 690 L900 1600 L0 1600 Z" fill="url(#g)"/>'
    b += f'<path d="M0 690 Q450 660 900 690 L900 715 Q450 685 0 715 Z" fill="{top}"/>\n'
    R = random.Random(120 + v)
    for _ in range(26):
        x, y = R.randint(20, 880), R.choice([R.randint(730, 800), R.randint(1480, 1580)])
        b += f'<rect x="{x}" y="{y}" width="14" height="6" rx="3" fill="{R.choice(["#ff6fa8","#ffd23f","#4fc4e0","#8fd05a"])}" transform="rotate({R.randint(0,150)} {x} {y})"/>'
    return svg(d, b + "")

BIOMY = [("podwoda", podwoda), ("las", las), ("plaza", plaza), ("nawodzie", nawodzie), ("powietrze", powietrze),
         ("boisko", boisko), ("zima", zima), ("wies", wies), ("kosmos", kosmos), ("slodycze", slodycze)]
if __name__ == "__main__":
    for n, f in BIOMY:
        for v in range(3):
            open(f"{n}{v+1}.svg", "w").write(f(v))
    print("ok", len(BIOMY) * 3)
