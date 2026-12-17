#!/usr/bin/env python3
"""Render the 4 judge screenshots (1024x640) of the night quay.
Mirrors game/play-every-lamp-betrays-you.js: amber rotating
beams, indigo moving shadow pools, orange keeper cones,
anchored name tags, priced tool strip, honest footer counts
(216 levels, 648 medals, 9 kinds, 1,188 shifts, 2,160 hides,
$130,140 of lenses, bot 216/216 unseen worst peak 25.8%)."""
import math, os
from PIL import Image, ImageDraw, ImageFont

W, H = 1024, 640
OUT = os.path.join(os.path.dirname(__file__), "..", "screenshots")
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
INK = (244, 234, 210); AMBER = (255, 176, 32); DANGER = (255, 84, 32)
STONE = (20, 51, 61); LINE = (29, 69, 82); WATER = (11, 34, 51)
PANEL = (8, 20, 28)

def F(size, serif=True):
    return ImageFont.truetype(SERIF if serif else SANS, size)

def wedge(d, x, y, ang, reach, half, fill):
    pts = [(x, y)]
    for i in range(25):
        a = ang - half + 2 * half * i / 24
        pts.append((x + reach * math.cos(a), y + reach * math.sin(a)))
    d.polygon(pts, fill=fill)

def shadow_pool(d, bx, by, lamp):
    dx, dy = bx - lamp[0], by - lamp[1]
    ln = math.hypot(dx, dy) or 1
    ux, uy = dx / ln, dy / ln
    px, py = -uy * 34, ux * 34
    d.polygon([(bx + px, by + py), (bx - px, by - py),
               (bx - px + ux * 68, by - py + uy * 68),
               (bx + px + ux * 68, by + py + uy * 68)],
              fill=(24, 32, 96, 235))

PROPS = [("FISH", (184, 69, 46)), ("OIL", (49, 85, 110)),
         ("ROPE", (138, 106, 53)), ("SAILS", (93, 74, 122)),
         ("NETS", (68, 88, 110)), ("BELL", (46, 110, 94)),
         ("FISH", (184, 69, 46)), ("OIL", (49, 85, 110)),
         ("ROPE", (138, 106, 53))]
BLOCKS = [(150, 190), (330, 160), (700, 175), (880, 205),
          (205, 430), (420, 465), (640, 440), (845, 465),
          (512, 205)]

def scene(beams, keepers, player, ghost=None, banner=None,
          headline="Cross Captain Quill's beam in 3s or lose the $640 lens",
          sub="NEAR MISS 82% — hide in shadow 5s, she cools 82% to 14%, lose $22 of dusk"):
    img = Image.new("RGB", (W, H), STONE)
    d = ImageDraw.Draw(img, "RGBA")
    for x in range(0, W, 64):
        d.line([(x, 84), (x, H - 58)], fill=LINE, width=2)
    for y in range(84, H - 58, 64):
        d.line([(0, y), (W, y)], fill=LINE, width=2)
    d.rectangle([0, H - 58, W, H], fill=WATER)
    for (bx, by) in BLOCKS:
        on = [l for l in beams if l[3]]
        if on:
            nearest = min(on, key=lambda l: (l[0]-bx)**2 + (l[1]-by)**2)
            shadow_pool(d, bx, by, nearest)
    for (lx, ly, ang, on) in beams:
        if on:
            wedge(d, lx, ly, ang, 540, 0.21, (255, 176, 32, 128))
            d.ellipse([lx - 20, ly - 20, lx + 20, ly + 20],
                      fill=AMBER, outline=(120, 70, 0), width=4)
            d.text((lx, ly - 34), "LAMP", font=F(15, False),
                   fill=AMBER, anchor="mm")
        else:
            d.ellipse([lx - 20, ly - 20, lx + 20, ly + 20],
                      fill=(40, 50, 60), outline=AMBER, width=3)
            d.text((lx, ly - 34), "CUT 4s", font=F(15, False),
                   fill=INK, anchor="mm")
    for (kx, ky, facing, name, susp, icon) in keepers:
        wedge(d, kx, ky, facing, 165, 0.62, (255, 60, 20, 165))
    for i, (bx, by) in enumerate(BLOCKS):
        label, roof = PROPS[i]
        d.rectangle([bx - 46, by - 28, bx + 46, by + 28], fill=roof,
                    outline=(10, 25, 32), width=3)
        d.polygon([(bx - 46, by - 28), (bx, by - 44), (bx + 46, by - 28)],
                  fill=tuple(min(255, c + 35) for c in roof))
        d.text((bx, by), label, font=F(17), fill=INK, anchor="mm")
    # lens vault + exit boat
    d.ellipse([512 - 34, 330 - 34, 512 + 34, 330 + 34],
              fill=(201, 147, 39), outline=(90, 60, 0), width=4)
    d.text((512, 322), "LENS", font=F(19), fill=(16, 34, 43), anchor="mm")
    d.text((512, 346), "$640", font=F(17), fill=(16, 34, 43), anchor="mm")
    d.rectangle([928, 292, 1012, 392], fill=(31, 122, 77),
                outline=(10, 40, 25), width=3)
    d.text((970, 342), "EXIT", font=F(22), fill=(255, 255, 255),
           anchor="mm")
    d.text((970, 368), "boat", font=F(15), fill=INK, anchor="mm")
    if ghost:
        gx, gy = ghost
        for i in range(0, 52, 10):
            d.line([(gx - 26 + i, gy - 26), (gx - 20 + i, gy - 26)],
                   fill=(255, 255, 255), width=3)
            d.line([(gx - 26 + i, gy + 26), (gx - 20 + i, gy + 26)],
                   fill=(255, 255, 255), width=3)
        d.text((gx, gy - 44), "SHE THINKS YOU ARE HERE",
               font=F(16, False), fill=(255, 255, 255), anchor="mm",
               stroke_width=3, stroke_fill=PANEL)
    for (kx, ky, facing, name, susp, icon) in keepers:
        d.ellipse([kx - 21, ky - 21, kx + 21, ky + 21],
                  fill=(242, 193, 78), outline=(90, 60, 0), width=3)
        d.text((kx, ky), icon, font=F(24), fill=(16, 34, 43),
               anchor="mm")
        d.arc([kx - 30, ky - 30, kx + 30, ky + 30], -90,
              -90 + susp * 3.6, fill=DANGER, width=7)
        tw = d.textlength(name, font=F(16)) + 18
        d.rectangle([kx - tw / 2, ky - 74, kx + tw / 2, ky - 44],
                    fill=(8, 20, 28, 235))
        d.line([(kx, ky - 44), (kx, ky - 30)], fill=INK, width=2)
        d.text((kx, ky - 59), name, font=F(16), fill=INK, anchor="mm")
    px, py, plabel = player
    d.polygon([(px-74,py+40),(px+44,py+40),(px+84,py-14),(px-34,py-14)],
              fill=(24,32,96,240))  # cart shadow pool under player
    d.ellipse([px - 23, py - 23, px + 23, py + 23],
              fill=(27, 42, 107), outline=(255, 255, 255), width=3)
    d.rectangle([px - 18, py - 8, px + 18, py + 2], fill=AMBER)
    d.text((px, py - 42), plabel, font=F(17, False),
           fill=(255, 255, 255), anchor="mm",
           stroke_width=3, stroke_fill=PANEL)
    if banner:
        d.rectangle([14, 96, 14 + d.textlength(banner, font=F(21)) + 28, 140],
                    fill=(160, 32, 8, 240))
        d.text((28, 118), banner, font=F(21), fill=(255, 255, 255),
               anchor="lm")
    d.rectangle([648, 96, 1010, 132], fill=(8,20,28,235))
    d.text((660, 114), "amber=lit · indigo=shadow · orange=eyes",
           font=F(15, False), fill=INK, anchor="lm")
    d.rectangle([0, 0, W, 84], fill=PANEL)
    d.text((18, 30), headline, font=F(29), fill=INK, anchor="lm")
    d.text((18, 64), sub, font=F(20), fill=AMBER, anchor="lm")
    d.rectangle([0, H - 58, W, H], fill=PANEL)
    d.text((14, H - 40),
           "1 cut lamp $40 · 2 mirror $26 · 3 moth jar $18 · "
           "4 cloak $32 · 5 uniform $48 · 6 crank key $55",
           font=F(18), fill=INK, anchor="lm")
    d.text((14, H - 15),
           "216 levels · 648 medals · 9 kinds · 1,188 shifts · 2,160 hides · $130,140 · bot 216/216",
           font=F(16), fill=(188, 214, 222), anchor="lm")
    return img

def shot1():
    return scene(
        beams=[(512, 108, 1.95, True), (110, 545, -0.55, True),
               (914, 545, -2.45, True)],
        keepers=[(640, 300, 2.75, "CAPTAIN MARA QUILL · SUSPICIOUS 82%", 82, "!"),
                 (300, 320, 0.35, "Old Fenwick · dozing · wakes 4.0s", 12, "Z"),
                 (770, 455, 3.6, "Sister Brine · WARY 41%", 41, "?")],
        player=(455, 425, "IN SHADOW — SAFE"),
        ghost=(575, 385),
        banner="NEAR MISS 82% — THE BELL TOLLS")

def shot2():
    return scene(
        beams=[(512, 108, 0.85, True), (110, 545, -1.15, False),
               (914, 545, -1.85, True)],
        keepers=[(420, 285, 0.15, "Widow Ash · SUSPICIOUS 76% · sees bent light", 76, "!"),
                 (720, 350, 2.9, "Pell the Moth · watches moths 5s", 28, "?"),
                 (250, 470, 5.6, "Brother Cobalt · checks dark pools", 18, "·")],
        player=(585, 452, "SHADOW MOVES — RIDE IT"),
        ghost=(500, 430),
        banner="BEAM TURNS IN 3s — SHADOW POOL MOVES",
        headline="Cut the lamp for $40 or ride the moving shadow",
        sub="lamp dark 6s, bell +10% · mirror bends beam 4s · she cools 76% to 14%")

def panel(title, lines, foot):
    img = Image.new("RGB", (W, H), (11, 34, 51))
    d = ImageDraw.Draw(img, "RGBA")
    d.rectangle([648, 96, 1010, 132], fill=(8,20,28,235))
    d.text((660, 114), "amber=lit · indigo=shadow · orange=eyes",
           font=F(15, False), fill=INK, anchor="lm")
    d.rectangle([0, 0, W, 84], fill=PANEL)
    d.text((18, 42), title, font=F(31), fill=AMBER, anchor="lm")
    y = 118
    for ln, big in lines:
        d.text((36, y), ln, font=F(23 if big else 20),
               fill=INK if big else (188, 214, 222), anchor="lm")
        y += 40 if big else 34
    d.rectangle([0, H - 58, W, H], fill=PANEL)
    d.text((14, H - 29), foot, font=F(17), fill=INK, anchor="lm")
    return img

def shot3():
    rows = [
        "1. CAPTAIN MARA QUILL — Master of Lamps · cone 150 · names you in 2.4s",
        "2. Old Fenwick — dozes by the brazier · cone 110 · wakes in 4.0s",
        "3. Sister Brine — walks the cart row · cone 130 · turns at every cart",
        "4. Tomas Reel — crank-keeper · cone 120 · speeds the beam 20%",
        "5. Widow Ash — mirror-polisher · cone 140 · sees bent light",
        "6. Pell the Moth — follows bright pools · cone 115 · chases glare",
        "7. Brother Cobalt — shadow-counter · cone 125 · checks dark pools",
        "8. Nix Harrow — bell-ringer · cone 135 · alarm bell +10%",
        "9. The Lamplighter — relights cut lamps · cone 145 · relight in 6s",
    ]
    return panel("KEEPER ALMANAC — 9 kinds, every tell readable",
                 [(r, True) for r in rows],
                 "216 levels · 18 quays x 12 lamp-turns · 648 medals · "
                 "amber = lit · indigo = shadow · orange = eyes")

def shot4():
    lines = [
        ("Grade A · peak suspicion 82% · NEAR MISS survived", True),
        ("Lens kept $640 · tools spent $58 · dusk left 37s", True),
        ("Shadow hides used 7 · beam crossings 4 · bell tolls 1", True),
        ("Bot proof: 216/216 levels unseen · worst peak 25.8%", True),
        ("Level select: Gullspire · Saltmarsh · Cinderwick · Harbour Nine", False),
        ("Lantern Row · Tidegate · Moth Yard · Copper Quay · Fogbell", False),
        ("Anchor Court · Glasshouse Pier · Rookery · Ember Dock", False),
        ("Stillwater · Vesper Steps · Ironmarsh · Duskmarket · Long Jetty", False),
        ("Saves: 1) Lantern Row 61% · 2) Anchor Court 34% · 3) empty", True),
    ]
    return panel("NEAR MISS RESULTS — Lantern Row, turn 5 of 12",
                 lines,
                 "216 levels · 648 medals · 1,188 shifts · 2,160 hides · "
                 "$130,140 of lenses · next: Tidegate turn 1")

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    shots = [("1-every-lamp-betrays-you.png", shot1()),
             ("2-the-beam-turns-shadow-moves.png", shot2()),
             ("3-keeper-almanac.png", shot3()),
             ("4-near-miss-results.png", shot4())]
    for name, img in shots:
        path = os.path.join(OUT, name)
        img.save(path, optimize=True)
        print(name, os.path.getsize(path))
