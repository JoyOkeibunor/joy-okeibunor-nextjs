"""Regenerates every illustration in public/art/. Run: python3 scripts/generate-art.py public/art"""
import math, os, sys, random
OUT = sys.argv[1]

GOLD_TMPL = '''<linearGradient id="gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="{W}" y2="{H}">
  <stop offset="0" stop-color="#f3e2b3"/><stop offset=".45" stop-color="#cdab68"/><stop offset="1" stop-color="#9c7a3a"/>
</linearGradient>
<linearGradient id="vio" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#b79cf0" stop-opacity=".55"/><stop offset="1" stop-color="#5b3896" stop-opacity=".25"/>
</linearGradient>'''
def gold_defs(w, h): return GOLD_TMPL.replace("{W}", str(w)).replace("{H}", str(h))
GOLD_DEFS = gold_defs(120, 120)

def medallion(name, title, glyph):
    """120x120 emblem: violet glow, gold double ring with compass diamonds, glyph inside."""
    diamonds = "".join(
        f'<path d="M{60+56*math.cos(a):.2f} {60+56*math.sin(a)-2.4:.2f}l2.4 2.4-2.4 2.4-2.4-2.4z" fill="url(#gold)"/>'
        for a in [i * math.pi / 2 - math.pi / 2 for i in range(4)])
    ticks = "".join(
        f'<line x1="{60+50*math.cos(a):.2f}" y1="{60+50*math.sin(a):.2f}" x2="{60+52.5*math.cos(a):.2f}" y2="{60+52.5*math.sin(a):.2f}"/>'
        for a in [i * math.pi / 30 for i in range(60)])
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="{title}">
<title>{title}</title>
<defs>
<radialGradient id="glow" cx="50%" cy="40%" r="60%">
  <stop offset="0" stop-color="#5b3896" stop-opacity=".32"/><stop offset=".7" stop-color="#221f28" stop-opacity=".5"/><stop offset="1" stop-color="#19171d" stop-opacity="0"/>
</radialGradient>
{GOLD_DEFS}
</defs>
<circle cx="60" cy="60" r="56" fill="url(#glow)"/>
<circle cx="60" cy="60" r="56" fill="none" stroke="url(#gold)" stroke-opacity=".6" stroke-width=".7"/>
<g stroke="#cdab68" stroke-opacity=".28" stroke-width=".5">{ticks}</g>
{diamonds}
<g fill="none" stroke="url(#gold)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
{glyph}
</g>
</svg>
'''
    open(os.path.join(OUT, name), "w").write(svg)

V = 'fill="url(#vio)" stroke="none"'

# ── Expertise ──────────────────────────────────────────────
medallion("expertise-contract.svg", "Contract drafting", f'''
<path d="M40 31h25l12 12v44H40z" {V}/>
<path d="M40 31h25l12 12v44H40z"/><path d="M65 31v12h12"/>
<path d="M46 50h20M46 56h24M46 62h15" stroke-width="1.2" stroke-opacity=".8"/>
<path d="M46 75c2.5-4.5 4.5-4.5 5.5-.5s3.5 4 6.5-1" stroke-width="1.3"/>
<path d="M92 22C79 27 68 41 61 66c8-11 21-26 31-44z" {V}/>
<path d="M92 22C79 27 68 41 61 66c8-11 21-26 31-44zM61 66l-2.5 6M70 49l9-9"/>
<circle cx="74" cy="79" r="7.5" fill="#5b3896" fill-opacity=".7"/><circle cx="74" cy="79" r="7.5"/>
<path d="M74 75.2l1.1 2.4 2.6.3-1.9 1.8.5 2.6-2.3-1.3-2.3 1.3.5-2.6-1.9-1.8 2.6-.3z" stroke-width=".8" fill="url(#gold)"/>''')

medallion("expertise-compliance.svg", "Regulatory compliance", f'''
<path d="M60 28l23 8v21c0 15.5-10 27-23 32-13-5-23-16.5-23-32V36z" {V}/>
<path d="M60 28l23 8v21c0 15.5-10 27-23 32-13-5-23-16.5-23-32V36z"/>
<path d="M60 34.5l17 6v16.5c0 11.6-7.3 20.8-17 25-9.7-4.2-17-13.4-17-25V40.5z" stroke-width=".8" stroke-opacity=".55"/>
<path d="M50 58.5l7 7 14-15" stroke-width="2.2"/>
<path d="M34 72c4 8 11 13 19 15M86 72c-4 8-11 13-19 15" stroke-width="1.1"/>
<path d="M36.5 78.5c-3-.6-4.6-2.8-4.6-2.8s2.6-1 5.2.3M41.5 84c-2.8.4-5-1-5-1s1.9-2 4.7-1.6M80.5 78.5c3-.6 4.6-2.8 4.6-2.8s-2.6-1-5.2.3M75.5 84c2.8.4 5-1 5-1s-1.9-2-4.7-1.6" stroke-width="1"/>''')

medallion("expertise-risk.svg", "Risk assessment", f'''
<path d="M36 34h30v46H36z" stroke-opacity=".35" stroke-width="1"/>
<path d="M41 42h18M41 48h20M41 54h12" stroke-opacity=".35" stroke-width="1"/>
<circle cx="57" cy="57" r="16" {V}/><circle cx="57" cy="57" r="16"/>
<circle cx="57" cy="57" r="12" stroke-width=".7" stroke-opacity=".5"/>
<path d="M69 69l14 14" stroke-width="4.2"/><path d="M69 69l14 14" stroke="#1f1530" stroke-width="1.2"/>
<path d="M57 49v9" stroke-width="2.4"/><circle cx="57" cy="63.5" r="1.4" fill="url(#gold)"/>
<path d="M80 26v20"/><path d="M80 27h12l-3.5 4.5L92 36H80" {V}/><path d="M80 27h12l-3.5 4.5L92 36H80"/>''')

medallion("expertise-research.svg", "Legal research", f'''
<path d="M60 42c-8-6-18-7-28-5v45c10-2 20-1 28 4 8-5 18-6 28-4V37c-10-2-20-1-28 5z" {V}/>
<path d="M60 42c-8-6-18-7-28-5v45c10-2 20-1 28 4 8-5 18-6 28-4V37c-10-2-20-1-28 5zM60 42v44"/>
<path d="M38 47c5-.8 11-.4 16 1.8M38 54c5-.8 11-.4 16 1.8M38 61c5-.8 11-.4 16 1.8M38 68c5-.8 11-.4 16 1.8" stroke-width="1" stroke-opacity=".7"/>
<path d="M66 54.6c5-2.2 11-2.6 16-1.8M66 61.6c5-2.2 11-2.6 16-1.8M66 68.6c5-2.2 11-2.6 16-1.8" stroke-width="1" stroke-opacity=".7"/>
<path d="M71 37.5V54l3.8-3 3.8 3V36.2" fill="#5b3896" fill-opacity=".8"/><path d="M71 37.5V54l3.8-3 3.8 3V36.2"/>''')

medallion("expertise-records.svg", "Records management", f'''
<path d="M43 30v-4h11l2 4M58 30v-6h11l2 6" stroke-width="1.2"/>
<rect x="37" y="30" width="46" height="58" rx="3" {V}/>
<rect x="37" y="30" width="46" height="58" rx="3"/>
<path d="M37 49.5h46M37 69h46"/>
<rect x="52" y="37" width="16" height="6" rx="2" stroke-width="1.2"/>
<rect x="52" y="56.5" width="16" height="6" rx="2" stroke-width="1.2"/>
<rect x="52" y="76" width="16" height="6" rx="2" stroke-width="1.2"/>
<path d="M42 40h6M42 59.5h6M42 79h6" stroke-width="1" stroke-opacity=".6"/>
<path d="M37 88l-3 4h52l-3-4" stroke-width="1.2"/>''')

medallion("expertise-dialogue.svg", "Stakeholder communication", f'''
<path d="M30 36h38a5 5 0 0 1 5 5v20a5 5 0 0 1-5 5H48l-10 9v-9h-8a5 5 0 0 1-5-5V41a5 5 0 0 1 5-5z" {V}/>
<path d="M30 36h38a5 5 0 0 1 5 5v20a5 5 0 0 1-5 5H48l-10 9v-9h-8a5 5 0 0 1-5-5V41a5 5 0 0 1 5-5z"/>
<path d="M40 47.5c0-2.5 2-4 4-4M40 47.5a3 3 0 1 0 3-3M50 47.5c0-2.5 2-4 4-4M50 47.5a3 3 0 1 0 3-3" stroke-width="1.3"/>
<path d="M78 48h11a5 5 0 0 1 5 5v18a5 5 0 0 1-5 5h-4v8l-9-8H63a5 5 0 0 1-5-5v-1" stroke-width="1.4"/>
<path d="M66 64h20M70 70h16" stroke-width="1" stroke-opacity=".7"/>''')

# ── Experience sectors ─────────────────────────────────────
medallion("sector-edtech.svg", "Education technology", f'''
<rect x="36" y="52" width="48" height="32" rx="3" {V}/>
<rect x="36" y="52" width="48" height="32" rx="3"/><path d="M31 88h58" />
<path d="M60 26l26 10-26 10-26-10z" fill="#5b3896" fill-opacity=".75"/><path d="M60 26l26 10-26 10-26-10z"/>
<path d="M45 40.5v7c4 3 11 4.5 15 4.5s11-1.5 15-4.5v-7"/>
<path d="M86 36v12" stroke-width="1.2"/><circle cx="86" cy="50" r="1.8" fill="url(#gold)"/>
<path d="M44 62h18M44 68h26M44 74h12" stroke-width="1" stroke-opacity=".7"/>''')

medallion("sector-telemedicine.svg", "Telemedicine", f'''
<path d="M60 86S31 69 31 49c0-9 7-16 15.5-16 6 0 10.5 3.5 13.5 8 3-4.5 7.5-8 13.5-8C82 33 89 40 89 49c0 20-29 37-29 37z" {V}/>
<path d="M60 86S31 69 31 49c0-9 7-16 15.5-16 6 0 10.5 3.5 13.5 8 3-4.5 7.5-8 13.5-8C82 33 89 40 89 49c0 20-29 37-29 37z"/>
<path d="M34 58h13l4-9 6 18 5-14 3 5h21" stroke-width="2"/>''')

medallion("sector-chambers.svg", "Law chambers", f'''
<path d="M60 26l30 14H30z" {V}/><path d="M60 26l30 14H30zM28 44h64"/>
<circle cx="60" cy="35" r="2.2" stroke-width="1.1"/>
<path d="M36 48v28M47 48v28M58 48v28M62 48v28M73 48v28M84 48v28" stroke-width="1.5"/>
<path d="M33 48h6M44 48h6M55 48h10M70 48h6M81 48h6M33 76h6M44 76h6M55 76h10M70 76h6M81 76h6" stroke-width="1.2"/>
<path d="M30 80h60M26 86h68"/>''')

medallion("sector-intern.svg", "Internship", f'''
<rect x="49" y="26" width="30" height="13" rx="3" transform="rotate(40 64 32.5)" {V}/>
<rect x="49" y="26" width="30" height="13" rx="3" transform="rotate(40 64 32.5)"/>
<path d="M54.5 30.7l6.5 5.5M67 41.2l6.5 5.5" stroke-width="1" transform="rotate(0)"/>
<path d="M60.5 43l-22 26" stroke-width="3.2"/>
<path d="M38 82h44M42 82v-5h36v5" />
<rect x="42" y="77" width="36" height="5" {V}/>''')

# ── Principles ─────────────────────────────────────────────
medallion("principle-precision.svg", "Precision", f'''
<circle cx="60" cy="60" r="24" {V}/><circle cx="60" cy="60" r="24"/>
<circle cx="60" cy="60" r="14" stroke-width="1"/><circle cx="60" cy="60" r="4.5" fill="url(#gold)"/>
<path d="M60 28v14M60 78v14M28 60h14M78 60h14"/>
<path d="M60 36l2 4h-4z M60 84l2-4h-4z M36 60l4 2v-4z M84 60l-4 2v-4z" fill="url(#gold)" stroke-width=".6"/>''')

medallion("principle-discretion.svg", "Discretion", f'''
<path d="M45 52v-8a15 15 0 0 1 30 0v8"/>
<rect x="38" y="52" width="44" height="36" rx="5" {V}/>
<rect x="38" y="52" width="44" height="36" rx="5"/>
<rect x="42" y="56" width="36" height="28" rx="3" stroke-width=".7" stroke-opacity=".5"/>
<circle cx="60" cy="67" r="4.5" fill="#1f1530"/><circle cx="60" cy="67" r="4.5"/>
<path d="M60 71.5v7" stroke-width="2.6"/>''')

medallion("principle-timeliness.svg", "Timeliness", f'''
<path d="M40 28h40M40 92h40" stroke-width="2.4"/>
<path d="M44 28c0 16 12 20 12 32S44 76 44 92M76 28c0 16-12 20-12 32s12 16 12 32"/>
<path d="M49 44c3 6 8.5 9 11 12 2.5-3 8-6 11-12z" fill="url(#gold)" fill-opacity=".85" stroke="none"/>
<path d="M60 62v14" stroke-width="1" stroke-dasharray="1.5 2.5"/>
<path d="M47 90c2-7 7-10 13-10s11 3 13 10z" {V}/><path d="M47 90c2-7 7-10 13-10s11 3 13 10" stroke-width="1"/>''')

# ── Larger illustrations ───────────────────────────────────
scales = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 300" role="img" aria-label="Scales of justice">
<title>Scales of justice</title>
<defs>{gold_defs(320, 300)}
<radialGradient id="halo" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#5b3896" stop-opacity=".2"/><stop offset="1" stop-color="#5b3896" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="160" cy="140" r="140" fill="url(#halo)"/>
<g fill="none" stroke="#cdab68" stroke-opacity=".22" stroke-width=".6">
  <circle cx="160" cy="140" r="118"/><circle cx="160" cy="140" r="128" stroke-dasharray="1 5"/>
</g>
<g fill="none" stroke="url(#gold)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
  <path d="M160 46v196" stroke="#cdab68"/>
  <circle cx="160" cy="38" r="7"/><path d="M160 26v5"/>
  <path d="M154 58h12l-2 6h-8z" fill="url(#vio)"/>
  <path d="M60 78c33-8 67-12 100-12s67 4 100 12" stroke-width="2.6"/>
  <circle cx="60" cy="78" r="4" fill="url(#gold)"/><circle cx="260" cy="78" r="4" fill="url(#gold)"/>
  <path d="M60 82l-32 74M60 82l32 74M260 82l-32 70M260 82l32 70" stroke-width="1" stroke-dasharray="2.5 2.5"/>
  <path d="M22 156h76c-4 18-20 28-38 28s-34-10-38-28z" fill="url(#vio)"/>
  <path d="M222 152h76c-4 18-20 28-38 28s-34-10-38-28z" fill="url(#vio)"/>
  <path d="M120 246c6-10 22-14 40-14s34 4 40 14z" fill="url(#vio)"/>
  <path d="M104 254h112M96 262h128"/>
  <path d="M146 232c2-8 7-12 14-12s12 4 14 12" stroke-width="1.2"/>
</g>
<g fill="none" stroke="url(#gold)" stroke-width="1.1" stroke-linecap="round">
  <path d="M134 250c-26-6-46-24-54-48M186 250c26-6 46-24 54-48"/>
</g>
<g fill="url(#gold)" fill-opacity=".85">
''' + "".join(
    f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="6" ry="2.4" transform="rotate({r:.0f} {x:.1f} {y:.1f})"/>'
    for (x, y, r) in [(128, 247, 10), (113, 240, 28), (100, 230, 42), (90, 218, 56), (83, 206, 68),
                      (192, 247, -10), (207, 240, -28), (220, 230, -42), (230, 218, -56), (237, 206, -68)]) + '''
</g>
</svg>
'''
open(os.path.join(OUT, "scales.svg"), "w").write(scales)

# laurel wreath (education): leaves sampled along each stem, alternating sides
def bez(p0, p1, p2, p3, t):
    mt = 1 - t
    x = mt**3*p0[0] + 3*mt*mt*t*p1[0] + 3*mt*t*t*p2[0] + t**3*p3[0]
    y = mt**3*p0[1] + 3*mt*mt*t*p1[1] + 3*mt*t*t*p2[1] + t**3*p3[1]
    dx = 3*mt*mt*(p1[0]-p0[0]) + 6*mt*t*(p2[0]-p1[0]) + 3*t*t*(p3[0]-p2[0])
    dy = 3*mt*mt*(p1[1]-p0[1]) + 6*mt*t*(p2[1]-p1[1]) + 3*t*t*(p3[1]-p2[1])
    return x, y, math.degrees(math.atan2(dy, dx))
def laurel_side(stem):
    out = []
    n = 11
    for i in range(n):
        t = 0.1 + 0.86 * i / (n - 1)
        x, y, ang = bez(*stem, t)
        size = 1 - 0.45 * t
        for side in (-1, 1):
            a = math.radians(ang + side * 90)
            off = 5.5 * size
            cx, cy = x + math.cos(a) * off, y + math.sin(a) * off
            rot = ang + side * 38
            out.append(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{9*size:.1f}" ry="{3.4*size:.1f}" transform="rotate({rot:.0f} {cx:.1f} {cy:.1f})"/>')
    x, y, ang = bez(*stem, 1.0)
    out.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="5" ry="2.2" transform="rotate({ang:.0f} {x:.1f} {y:.1f})"/>')
    return "".join(out)
L = ((138, 128), (78, 122), (34, 88), (36, 30))
R = ((162, 128), (222, 122), (266, 88), (264, 30))
laurel = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 140" role="img" aria-label="Laurel wreath">
<title>Laurel wreath</title>
<defs>{gold_defs(300, 140)}</defs>
<g fill="none" stroke="url(#gold)" stroke-width="1.3" stroke-linecap="round">
  <path d="M138 128C78 122 34 88 36 30M162 128c60-6 104-40 102-98"/>
  <path d="M136 128c8 3 20 3 28 0M150 129l-9 9M150 129l9 9" stroke-width="1.1"/>
</g>
<g fill="url(#gold)" fill-opacity=".8" stroke="#f3e2b3" stroke-opacity=".45" stroke-width=".4">{laurel_side(L)}{laurel_side(R)}</g>
</svg>
'''
open(os.path.join(OUT, "laurel.svg"), "w").write(laurel)

envelope = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 170" role="img" aria-label="Sealed letter">
<title>Sealed letter</title>
<defs>{gold_defs(240, 170)}
<radialGradient id="wax" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#8d63d6"/><stop offset="1" stop-color="#3a2163"/></radialGradient>
</defs>
<g fill="none" stroke="url(#gold)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
  <path d="M62 64V18h116v46" fill="#1f1530" fill-opacity=".6"/>
  <path d="M76 34h88M76 44h88M76 54h60" stroke-width="1" stroke-opacity=".6"/>
  <path d="M30 60l90 58 90-58v96H30z" fill="url(#vio)"/>
  <path d="M30 156l70-50M210 156l-70-50" stroke-width="1.1" stroke-opacity=".7"/>
  <path d="M30 60l18-14M210 60l-18-14"/>
</g>
<g transform="translate(120 112)">
  <path d="M0-21c4 0 6 3 9 3s6 3 7 6 4 6 4 10-3 6-4 9-4 6-7 7-5 3-9 3-6-3-9-3-6-3-7-6-4-6-4-10 3-6 4-9 4-6 7-7 5-3 9-3z" fill="url(#wax)"/>
  <circle r="13" fill="none" stroke="#e1d4fb" stroke-opacity=".45" stroke-width=".8"/>
  <text y="5.5" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="15" fill="#f3e2b3">JO</text>
</g>
</svg>
'''
open(os.path.join(OUT, "envelope.svg"), "w").write(envelope)

ornament = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 24" aria-hidden="true">
<defs>{gold_defs(260, 24)}
<linearGradient id="fadeL" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="96" y2="0"><stop offset="0" stop-color="#cdab68" stop-opacity="0"/><stop offset="1" stop-color="#cdab68"/></linearGradient>
<linearGradient id="fadeR" gradientUnits="userSpaceOnUse" x1="260" y1="0" x2="164" y2="0"><stop offset="0" stop-color="#cdab68" stop-opacity="0"/><stop offset="1" stop-color="#cdab68"/></linearGradient>
</defs>
<path d="M0 12h96" stroke="url(#fadeL)"/><path d="M164 12h96" stroke="url(#fadeR)"/>
<g fill="none" stroke="url(#gold)" stroke-width="1.1" stroke-linecap="round">
  <path d="M100 12c6-7 14-7 18 0-4 7-12 7-18 0zM160 12c-6-7-14-7-18 0 4 7 12 7 18 0z"/>
</g>
<path d="M130 4l8 8-8 8-8-8z" fill="url(#gold)"/><path d="M130 8l4 4-4 4-4-4z" fill="#1f1530"/>
</svg>
'''
open(os.path.join(OUT, "ornament.svg"), "w").write(ornament)

# ── Hero background: silk ribbons + gold orbits + dust ─────
random.seed(7)
W, H = 1600, 1000
ribbons = []
for i in range(26):
    t = i / 25
    y0 = 1040 - 120 * t
    c1 = (380 + 60 * t, 760 - 380 * t)
    c2 = (980 - 120 * t, 900 - 560 * t + 50 * math.sin(t * 4))
    end = (1640, 40 + 620 * t * t)
    op = 0.035 + 0.11 * math.sin(math.pi * t)
    col = "#cdab68" if i % 4 == 0 else ("#a79fb3" if i % 2 else "#9a7bd2")
    if col == "#cdab68": op *= 0.9
    ribbons.append(f'<path d="M-40 {y0:.0f}C{c1[0]:.0f} {c1[1]:.0f} {c2[0]:.0f} {c2[1]:.0f} {end[0]} {end[1]:.0f}" stroke="{col}" stroke-opacity="{op:.3f}"/>')
dust = "".join(
    f'<circle cx="{random.uniform(560, 1580):.0f}" cy="{random.uniform(40, 960):.0f}" r="{random.choice([0.8,1,1.2,1.6]):.1f}" fill="#e7d6aa" fill-opacity="{random.uniform(.15,.5):.2f}"/>'
    for _ in range(46))
sparkles = "".join(
    f'<path transform="translate({x} {y}) scale({s})" d="M0-8C.6-2 2-.6 8 0 2 .6.6 2 0 8-.6 2-2 .6-8 0-2-.6-.6-2 0-8z" fill="#f3e2b3" fill-opacity=".55"/>'
    for (x, y, s) in [(1490, 150, 1), (840, 120, .6), (1540, 820, .8), (690, 880, .5), (1260, 70, .5)])
hero = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="a" cx="78%" cy="38%" r="48%"><stop offset="0" stop-color="#5b3896" stop-opacity=".2"/><stop offset="1" stop-color="#5b3896" stop-opacity="0"/></radialGradient>
<radialGradient id="b" cx="12%" cy="92%" r="45%"><stop offset="0" stop-color="#2a2433" stop-opacity=".45"/><stop offset="1" stop-color="#3a2163" stop-opacity="0"/></radialGradient>
<radialGradient id="c" cx="40%" cy="12%" r="35%"><stop offset="0" stop-color="#cdab68" stop-opacity=".07"/><stop offset="1" stop-color="#cdab68" stop-opacity="0"/></radialGradient>
</defs>
<rect width="{W}" height="{H}" fill="url(#a)"/><rect width="{W}" height="{H}" fill="url(#b)"/><rect width="{W}" height="{H}" fill="url(#c)"/>
<g fill="none" stroke-width="1">{"".join(ribbons)}</g>
<g fill="none" stroke="#cdab68" stroke-width=".8">
  <circle cx="1180" cy="470" r="330" stroke-opacity=".12"/>
  <circle cx="1180" cy="470" r="410" stroke-opacity=".08" stroke-dasharray="2 9"/>
  <path d="M850 470a330 330 0 0 1 330-330" stroke-opacity=".35"/>
</g>
<circle cx="1180" cy="140" r="3" fill="#f3e2b3" fill-opacity=".8"/>
{dust}{sparkles}
</svg>
'''
open(os.path.join(OUT, "hero-art.svg"), "w").write(hero)
print("ok", len(os.listdir(OUT)))
