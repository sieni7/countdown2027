from __future__ import annotations

import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "assets" / "scenes"
OUT.mkdir(parents=True, exist_ok=True)

SCENES = [
    {"name": "midnight", "sky": ["#080b1b", "#111b38", "#372a48"], "water": ["#11192d", "#28344a"], "city": "#10172a", "light": "#f2c982", "accent": "#ffdb9c", "fireworks": [(0.78, 0.29, 0.13), (0.96, 0.43, 0.09)], "copy": "left"},
    {"name": "city", "sky": ["#100c1b", "#21172b", "#573040"], "water": ["#17111f", "#392230"], "city": "#1b1424", "light": "#f0ae7e", "accent": "#ffce9b", "fireworks": [(0.10, 0.30, 0.10), (0.28, 0.43, 0.07)], "copy": "right"},
    {"name": "still", "sky": ["#06131b", "#0b2634", "#174653"], "water": ["#08232e", "#123743"], "city": "#0a202a", "light": "#74dbe2", "accent": "#b1f3ec", "fireworks": [(0.81, 0.31, 0.12), (0.97, 0.47, 0.08)], "copy": "left"},
    {"name": "new-year", "sky": ["#10091f", "#211338", "#472348"], "water": ["#17122a", "#342246"], "city": "#19132b", "light": "#ffd17e", "accent": "#ff85c8", "fireworks": [(0.12, 0.31, 0.12), (0.89, 0.29, 0.14), (0.98, 0.48, 0.075)], "copy": "center"},
]


def n(value: float) -> str:
    return f"{value:.2f}".rstrip("0").rstrip(".")


def svg_open(w: int, h: int, defs: str = "") -> str:
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" fill="none" role="img"><defs>{defs}</defs>'


def defs_for(i: int, scene: dict, h: int) -> str:
    sky = scene["sky"]
    water = scene["water"]
    return (
        f'<linearGradient id="sky-{i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="{sky[0]}"/><stop offset=".58" stop-color="{sky[1]}"/><stop offset="1" stop-color="{sky[2]}"/></linearGradient>'
        f'<linearGradient id="water-{i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="{water[0]}"/><stop offset="1" stop-color="{water[1]}"/></linearGradient>'
        f'<linearGradient id="shine-{i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="{scene["light"]}" stop-opacity=".46"/><stop offset="1" stop-color="{scene["light"]}" stop-opacity="0"/></linearGradient>'
        f'<radialGradient id="halo-{i}"><stop stop-color="{scene["light"]}" stop-opacity=".29"/><stop offset="1" stop-color="{scene["light"]}" stop-opacity="0"/></radialGradient>'
        f'<filter id="blur-{i}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="{max(5, h * .015):.0f}"/></filter>'
    )


def firework(cx: float, cy: float, radius: float, color: str, color2: str, seed: int) -> str:
    rng = random.Random(seed)
    pieces = [f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{radius * .56:.1f}" fill="{color}" opacity=".09" filter="url(#blur-{seed % 4 + 1})"/>']
    rays = 30
    for k in range(rays):
        angle = 2 * math.pi * k / rays + rng.uniform(-.018, .018)
        length = radius * rng.uniform(.60, 1.00)
        start = radius * rng.uniform(.06, .15)
        x1, y1 = cx + math.cos(angle) * start, cy + math.sin(angle) * start
        x2, y2 = cx + math.cos(angle) * length, cy + math.sin(angle) * length
        col = color if k % 4 else color2
        opacity = rng.uniform(.40, .84)
        pieces.append(f'<path d="M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}" stroke="{col}" stroke-width="{max(1, radius * .011):.1f}" stroke-linecap="round" opacity="{opacity:.2f}"/>')
        if k % 3 == 0:
            pieces.append(f'<circle cx="{x2:.1f}" cy="{y2:.1f}" r="{max(1, radius * .014):.1f}" fill="{col}" opacity=".85"/>')
    for _ in range(18):
        angle = rng.random() * math.tau
        distance = radius * rng.uniform(1.02, 1.28)
        x, y = cx + math.cos(angle) * distance, cy + math.sin(angle) * distance
        pieces.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{rng.uniform(1.1, 2.3):.1f}" fill="{color2}" opacity=".6"/>')
    return "".join(pieces)


def skyline(i: int, scene: dict, w: int, h: int) -> str:
    rng = random.Random(81 + i * 777 + w)
    base = h * .80
    building_min, building_max = (30, 100) if w > h else (22, 64)
    x = -5
    blocks = []
    while x < w + 5:
        bw = rng.randint(building_min, building_max)
        bh = rng.uniform(h * .055, h * (.16 if i != 2 else .13))
        y = base - bh
        shade = scene["city"]
        blocks.append(f'<path d="M{x} {base + h*.02:.1f}V{y:.1f}h{bw*.82:.1f}v{h*.008:.1f}h{bw*.18:.1f}V{base+h*.02:.1f}Z" fill="{shade}"/>')
        # Small warm windows give the distant city texture without entering the copy pocket.
        cols = max(1, int(bw / max(12, w * .015)))
        rows = max(1, int(bh / max(13, h * .017)))
        for row in range(rows):
            for col in range(cols):
                if rng.random() > .59:
                    wx = x + bw * .14 + col * (bw * .67 / cols)
                    wy = y + h * .014 + row * (h * .014)
                    blocks.append(f'<rect x="{wx:.1f}" y="{wy:.1f}" width="{max(1.4,bw*.018):.1f}" height="{max(2.0,h*.004):.1f}" rx="1" fill="{scene["light"]}" opacity="{rng.uniform(.12,.42):.2f}"/>')
        x += bw * .78
    return "".join(blocks)


def create_far(i: int, scene: dict, w: int, h: int) -> str:
    defs = defs_for(i, scene, h)
    base = h * .80
    svg = [svg_open(w, h, defs)]
    svg.append(f'<rect width="{w}" height="{h}" fill="url(#sky-{i})"/>')
    svg.append(f'<ellipse cx="{w*.78:.1f}" cy="{h*.53:.1f}" rx="{w*.50:.1f}" ry="{h*.22:.1f}" fill="{scene["light"]}" opacity=".035" filter="url(#blur-{i})"/>')
    # Tiny stars remain quiet inside the typographic breathing room.
    rng = random.Random(700 + i * 44 + w)
    for _ in range(125 if w > h else 95):
        sx, sy = rng.uniform(0, w), rng.uniform(.035*h, .62*h)
        if scene["copy"] == "left" and sx < w * .56 and sy < h * .54 and rng.random() < .83:
            continue
        if scene["copy"] == "right" and sx > w * .48 and sy < h * .56 and rng.random() < .83:
            continue
        if scene["copy"] == "center" and w*.23 < sx < w*.77 and sy < h*.53 and rng.random() < .94:
            continue
        r = rng.uniform(.7, 1.8) if w > h else rng.uniform(.9, 2.1)
        svg.append(f'<circle cx="{sx:.1f}" cy="{sy:.1f}" r="{r:.1f}" fill="#f8f1dd" opacity="{rng.uniform(.16,.57):.2f}"/>')
    # Very distant, softly blurred festive blooms.
    for j, (fx, fy, fr) in enumerate(scene["fireworks"]):
        svg.append(firework(w*fx, h*fy, min(w*fr, h*.14), scene["light"], scene["accent"], i*10+j+1))
    if i == 1:
        moon_x, moon_y, moon_r = w*.84, h*.19, min(w*.024, h*.024)
        svg.append(f'<circle cx="{moon_x:.1f}" cy="{moon_y:.1f}" r="{moon_r*2.8:.1f}" fill="url(#halo-{i})"/><circle cx="{moon_x:.1f}" cy="{moon_y:.1f}" r="{moon_r:.1f}" fill="#fbe5ba" opacity=".76"/>')
    svg.append(f'<path d="M0 {base:.1f}Q{w*.5:.1f} {base-h*.012:.1f} {w} {base:.1f}V{h}H0Z" fill="url(#water-{i})"/>')
    svg.append(skyline(i, scene, w, h))
    rng = random.Random(99 + i * 100 + w)
    for _ in range(64 if w > h else 80):
        rx = rng.uniform(w*.04, w*.96)
        ry = base + rng.uniform(h*.012, h*.17)
        rw = rng.uniform(w*.001, w*.008)
        rh = rng.uniform(h*.015, h*.12)
        svg.append(f'<rect x="{rx:.1f}" y="{ry:.1f}" width="{rw:.1f}" height="{rh:.1f}" rx="{rw:.1f}" fill="url(#shine-{i})" opacity="{rng.uniform(.12,.5):.2f}"/>')
    svg.append(f'<path d="M0 {h*.98:.1f}Q{w*.53:.1f} {h*.92:.1f} {w} {h*.98:.1f}" stroke="{scene["light"]}" stroke-opacity=".12" stroke-width="{max(1,h*.0015):.1f}"/>')
    svg.append("</svg>")
    return "".join(svg)


def create_mid(i: int, scene: dict, w: int, h: int) -> str:
    gold = scene["light"]
    dark = scene["city"]
    svg = [svg_open(w, h, f'<linearGradient id="edge-{i}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="{dark}"/><stop offset="1" stop-color="#060812"/></linearGradient><linearGradient id="rail-{i}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{gold}" stop-opacity=".72"/><stop offset="1" stop-color="{gold}" stop-opacity=".18"/></linearGradient>')]
    base = h * .91
    # Grounded foreground silhouette varies by chapter and stays clear of the upper copy pocket.
    svg.append(f'<path d="M0 {h*.94:.1f}Q{w*.2:.1f} {h*.88:.1f} {w*.4:.1f} {h*.91:.1f}T{w*.72:.1f} {h*.89:.1f}Q{w*.88:.1f} {h*.87:.1f} {w} {h*.92:.1f}V{h}H0Z" fill="url(#edge-{i})" opacity=".93"/>')
    if i == 0:
        # A near rooftop parapet with an anchored stepped silhouette approaching the cover's lower glyphs.
        x = w*(.40 if w > h else .77)
        top = h*(.57 if w > h else .57)
        svg.append(f'<path d="M{x:.1f} {h:.96:.1f}V{top+h*.12:.1f}h{w*.045:.1f}v{-h*.09:.1f}h{w*.025:.1f}v{h*.09:.1f}h{w*.04:.1f}v{-h*.17:.1f}h{w*.024:.1f}v{h*.17:.1f}h{w*.036:.1f}V{h:.96:.1f}Z" fill="url(#edge-{i})" opacity=".96"/>')
        svg.append(f'<path d="M{x:.1f} {top+h*.12:.1f}h{w*.17:.1f}M{x+w*.045:.1f} {top+h*.02:.1f}v{h*.10:.1f}m{w*.025:.1f} {-h*.09:.1f}v{h*.09:.1f}m{w*.024:.1f} {-h*.17:.1f}v{h*.17:.1f}" stroke="url(#rail-{i})" stroke-width="{max(2,h*.003):.1f}" opacity=".65"/>')
    elif i == 1:
        rail_y = h*.77
        svg.append(f'<path d="M0 {rail_y:.1f}Q{w*.5:.1f} {rail_y-h*.06:.1f} {w} {rail_y:.1f}" stroke="url(#rail-{i})" stroke-width="{max(3,h*.004):.1f}" opacity=".65"/>')
        for x in range(0, w+1, max(28, int(w*.045))):
            svg.append(f'<path d="M{x} {rail_y:.1f}v{h*.16:.1f}" stroke="{gold}" stroke-width="{max(1,h*.0018):.1f}" opacity=".42"/>')
        # A small faceted coupe glass at the lower right, cut out on transparency.
        gx, gy = w*.82, h*.70
        svg.append(f'<path d="M{gx-w*.034:.1f} {gy:.1f}h{w*.068:.1f}l{-w*.014:.1f} {h*.085:.1f}l{-w*.02:.1f} {h*.02:.1f}l{-w*.02:.1f} {-h*.02:.1f}Z M{gx:.1f} {gy+h*.105:.1f}v{h*.08:.1f}m{-w*.035:.1f} 0h{w*.07:.1f}" stroke="{gold}" stroke-width="{max(2,h*.0025):.1f}" fill="none" opacity=".72"/>')
        svg.append(f'<path d="M{gx-w*.026:.1f} {gy+h*.027:.1f}h{w*.052:.1f}" stroke="{gold}" stroke-width="{max(2,h*.004):.1f}" opacity=".38"/>')
    elif i == 2:
        # Dock pilings and a low rail carry the eye into the reflective water.
        rail_y = h*.82
        svg.append(f'<path d="M0 {rail_y:.1f}Q{w*.48:.1f} {rail_y-h*.025:.1f} {w} {rail_y:.1f}" stroke="{scene["accent"]}" stroke-width="{max(3,h*.003):.1f}" opacity=".43"/>')
        for fx in (.08, .20, .84, .95):
            x = w*fx
            top = h*(.67 if fx in (.08,.95) else .74)
            svg.append(f'<path d="M{x:.1f} {top:.1f}v{h*.33:.1f}" stroke="url(#rail-{i})" stroke-width="{max(5,w*.009):.1f}" opacity=".58"/><ellipse cx="{x:.1f}" cy="{top:.1f}" rx="{w*.018:.1f}" ry="{h*.009:.1f}" fill="{scene["accent"]}" opacity=".52"/>')
    else:
        # Festive silhouettes and raised arms, kept below the central title pocket.
        for j, fx in enumerate((.04,.12,.22,.32,.43,.56,.68,.78,.88,.97)):
            x = w*fx
            head_r = min(w*.027, h*.026)
            cy = h*(.86 + (j%3)*.013)
            body_y = cy + head_r*.75
            body_w = head_r*2.6
            svg.append(f'<circle cx="{x:.1f}" cy="{cy:.1f}" r="{head_r:.1f}" fill="{dark}" opacity=".96"/>')
            svg.append(f'<path d="M{x-body_w:.1f} {h:.1f}Q{x-body_w*.9:.1f} {body_y:.1f} {x:.1f} {body_y:.1f}Q{x+body_w*.9:.1f} {body_y:.1f} {x+body_w:.1f} {h:.1f}Z" fill="{dark}" opacity=".97"/>')
            if j in (1,4,7,9):
                side = -1 if j % 2 else 1
                hand_x = x + side*head_r*3.3
                hand_y = cy - head_r*3.4
                svg.append(f'<path d="M{x+side*body_w*.5:.1f} {body_y+h*.035:.1f}Q{hand_x:.1f} {cy+h*.005:.1f} {hand_x:.1f} {hand_y:.1f}" stroke="{dark}" stroke-width="{head_r*.52:.1f}" stroke-linecap="round"/><path d="M{hand_x:.1f} {hand_y:.1f}v{-h*.045:.1f}m{-w*.01:.1f} {h*.02:.1f}h{w*.02:.1f}" stroke="{gold}" stroke-width="{max(2,h*.0025):.1f}" stroke-linecap="round" opacity=".66"/>')
    # Crisp contact edge to visually ground each cutout.
    svg.append(f'<path d="M0 {base:.1f}Q{w*.5:.1f} {base-h*.018:.1f} {w} {base:.1f}" stroke="{gold}" stroke-opacity=".21" stroke-width="{max(1,h*.0015):.1f}"/>')
    svg.append("</svg>")
    return "".join(svg)


def create_near(i: int, scene: dict, w: int, h: int) -> str:
    gold = scene["light"]
    accent = scene["accent"]
    svg = [svg_open(w, h, f'<linearGradient id="ribbon-{i}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{accent}" stop-opacity=".74"/><stop offset="1" stop-color="{gold}" stop-opacity=".18"/></linearGradient><filter id="glow-near-{i}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>')]
    # Ribbons and glints kiss the frame rather than forming a box over the scene.
    if i == 0:
        paths = [f'M{-w*.04:.1f} {h*.10:.1f}Q{w*.13:.1f} {h*.01:.1f} {w*.24:.1f} {h*.09:.1f}', f'M{w*.98:.1f} {-h*.03:.1f}Q{w*.90:.1f} {h*.12:.1f} {w*1.04:.1f} {h*.28:.1f}', f'M{-w*.02:.1f} {h*.94:.1f}Q{w*.08:.1f} {h*.81:.1f} {w*.16:.1f} {h*.88:.1f}']
    elif i == 1:
        paths = [f'M{-w*.04:.1f} {h*.05:.1f}Q{w*.10:.1f} {h*.12:.1f} {w*.12:.1f} {-h*.02:.1f}', f'M{w*1.03:.1f} {h*.16:.1f}Q{w*.88:.1f} {h*.21:.1f} {w*.91:.1f} {h*.37:.1f}', f'M{w*1.02:.1f} {h*.94:.1f}Q{w*.90:.1f} {h*.83:.1f} {w*.82:.1f} {h*.94:.1f}']
    elif i == 2:
        paths = [f'M{-w*.03:.1f} {h*.18:.1f}Q{w*.11:.1f} {h*.22:.1f} {w*.09:.1f} {h*.37:.1f}', f'M{w*.98:.1f} {-h*.03:.1f}Q{w*.86:.1f} {h*.08:.1f} {w*.96:.1f} {h*.19:.1f}', f'M{-w*.02:.1f} {h*.98:.1f}Q{w*.18:.1f} {h*.86:.1f} {w*.23:.1f} {h*.96:.1f}']
    else:
        paths = [f'M{-w*.04:.1f} {h*.06:.1f}Q{w*.12:.1f} {h*.01:.1f} {w*.20:.1f} {h*.11:.1f}', f'M{w*1.03:.1f} {h*.06:.1f}Q{w*.87:.1f} {h*.00:.1f} {w*.80:.1f} {h*.12:.1f}', f'M{-w*.02:.1f} {h*.95:.1f}Q{w*.10:.1f} {h*.82:.1f} {w*.19:.1f} {h*.95:.1f}', f'M{w*1.02:.1f} {h*.95:.1f}Q{w*.90:.1f} {h*.84:.1f} {w*.81:.1f} {h*.96:.1f}']
    for path in paths:
        svg.append(f'<path d="{path}" stroke="url(#ribbon-{i})" stroke-width="{max(3,w*.003):.1f}" stroke-linecap="round" opacity=".58"/>')
        svg.append(f'<path d="{path}" stroke="{gold}" stroke-width="{max(1,w*.0008):.1f}" stroke-linecap="round" opacity=".65" transform="translate(3 2)"/>')
    rng = random.Random(500 + i * 911 + w)
    for _ in range(72 if w > h else 62):
        # Keep most motes near the edges and bottom so titles retain strong contrast.
        x = rng.uniform(0, w)
        y = rng.uniform(0, h)
        edge = min(x, w-x) / w < .12 or y / h > .78
        if not edge and rng.random() < .9:
            continue
        r = rng.uniform(1.0, 3.3) if w > h else rng.uniform(1.4, 3.8)
        color = gold if rng.random() < .78 else accent
        svg.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r*2.7:.1f}" fill="{color}" opacity=".13" filter="url(#glow-near-{i})"/>')
        svg.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{color}" opacity="{rng.uniform(.30,.76):.2f}"/>')
    svg.append("</svg>")
    return "".join(svg)


for index, scene in enumerate(SCENES, start=1):
    for viewport, w, h in (("", 1600, 900), ("-mobile", 900, 1600)):
        files = {
            f"scene-{index}-far{viewport}.svg": create_far(index, scene, w, h),
            f"scene-{index}-mid{viewport}.svg": create_mid(index, scene, w, h),
            f"scene-{index}-near{viewport}.svg": create_near(index, scene, w, h),
        }
        for filename, content in files.items():
            (OUT / filename).write_text(content, encoding="utf-8")

print(f"Generated {len(list(OUT.glob('*.svg')))} transparent/layered SVG assets in {OUT}")
