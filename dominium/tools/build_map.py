"""Dominium map builder.

Natural Earth 1:10m (public domain) admin-1 regions -> game provinces:
  * tiny regions merged inside their country, huge regions split (k-means + Voronoi), so provinces are comparable
  * Miller projection, topology-preserving simplification (shared borders stay shared)
  * land adjacency + sea lanes (straits, islands), every province reachable
  * population (country total spread by cities + area), GDP by population, capitals
  * countries with Polish names, ISO codes (emoji flags) and distinct colours
Output: ../web/src/data/map.json (metadata) and ../web/src/data/mesh.bin (triangles), embedded by tools/embed.mjs.

usage: python3 tools/build_map.py   (from the dominium folder; raw data in data/raw)
"""
import json, math, os, random, struct, sys, time
import numpy as np
import shapely
from shapely.geometry import shape, Point, MultiPolygon, Polygon
from shapely.ops import unary_union, polylabel
from shapely.strtree import STRtree
import mapbox_earcut as earcut

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, 'data', 'raw')
OUT = os.path.join(ROOT, 'web', 'src', 'data')
os.makedirs(OUT, exist_ok=True)
random.seed(7); np.random.seed(7)

MIN_AREA = 9000.0       # km2: smaller regions are merged with a neighbour of the same country
MERGE_CAP = 45000.0     # km2: a merge never creates a province larger than this
MAX_AREA = 210000.0     # km2: larger regions are split
SPLIT_TARGET = 120000.0
LAT_MIN, LAT_MAX = -56.0, 84.0
SIMPLIFY = 0.035        # map units (~degrees) for the rendered coverage

t0 = time.time()
def log(*a): print(f'[{time.time() - t0:6.1f}s]', *a, flush=True)

# ---------------------------------------------------------------- helpers
def km2(g):
    """approximate area in km2 of a lon/lat geometry"""
    if g.is_empty: return 0.0
    polys = g.geoms if hasattr(g, 'geoms') else [g]
    tot = 0.0
    for p in polys:
        lat = p.centroid.y
        tot += p.area * 111.32 * 111.32 * math.cos(math.radians(lat))
    return tot

def miller(lon, lat):
    lat = np.clip(lat, LAT_MIN, LAT_MAX)
    y = 1.25 * np.log(np.tan(np.pi / 4 + 0.4 * np.radians(lat)))
    return lon, np.degrees(y)

def project(g):
    return shapely.transform(g, lambda c: np.column_stack(miller(c[:, 0], c[:, 1])))

def parts(g):
    if g.is_empty: return []
    return list(g.geoms) if hasattr(g, 'geoms') else [g]

def clean(g):
    g = shapely.make_valid(g)
    ps = [p for p in parts(g) if isinstance(p, Polygon) and p.area > 0]
    return MultiPolygon(ps) if len(ps) > 1 else (ps[0] if ps else Polygon())

DIRS = [('Północ', 90), ('Północny Wschód', 45), ('Wschód', 0), ('Południowy Wschód', -45), ('Południe', -90),
        ('Południowy Zachód', -135), ('Zachód', 180), ('Północny Zachód', 135)]
def direction_name(dx, dy):
    if math.hypot(dx, dy) < 1e-9: return 'Centrum'
    a = math.degrees(math.atan2(dy, dx))
    best = min(DIRS, key=lambda d: abs(((a - d[1]) + 180) % 360 - 180))
    return best[0]

# shorter display names: drop generic administrative words when a proper name follows
GENERIC = ('Prowincja ', 'Prefektura ', 'Departament ', 'Ajmak ', 'Wilajet ', 'Komitat ', 'Gmina ', 'Hrabstwo ', 'Okręg ', 'Region ', 'Dystrykt ', 'Stan ')
ADJ_END = ('owa', 'owe', 'ska', 'ski', 'skie', 'cka', 'cki', 'ckie', 'na', 'ny', 'ne', 'nia', 'ego', 'ej', 'ich', 'ych', 'ów', 'ia')
def clean_name(n):
    if n.lower().startswith('województwo '):
        r = n[len('województwo '):]; return r[:1].upper() + r[1:]
    for g in GENERIC:
        if n.startswith(g):
            r = n[len(g):]
            first = r.split()[0] if r.split() else ''
            if first and first[0].isupper() and not first.lower().endswith(ADJ_END): return r
    return n

# ---------------------------------------------------------------- load
adm0 = json.load(open(os.path.join(RAW, 'ne_10m_admin_0_countries.geojson')))['features']
adm1 = json.load(open(os.path.join(RAW, 'ne_10m_admin_1_states_provinces_lakes.geojson')))['features']
places = json.load(open(os.path.join(RAW, 'ne_10m_populated_places.geojson')))['features']
log('loaded', len(adm0), len(adm1), len(places))

# sovereign countries: aggregate admin-0 units by SOV_A3; home part gives names / ISO / colour
sov = {}
for f in adm0:
    p = f['properties']; k = p['SOV_A3']
    s = sov.setdefault(k, dict(code=k, pop=0.0, gdp=0.0, home=None, parts=[]))
    s['pop'] += max(p.get('POP_EST') or 0, 0); s['gdp'] += max(p.get('GDP_MD') or 0, 0)
    s['parts'].append(p)
    if p.get('HOMEPART') == 1 and (s['home'] is None or p['ADM0_A3'] == p['SOV_A3'] or p['TYPE'] == 'Sovereign country'):
        s['home'] = p
for k, s in sov.items():
    if s['home'] is None: s['home'] = max(s['parts'], key=lambda q: q.get('POP_EST') or 0)

# ---------------------------------------------------------------- regions
regs = []
# disputed specks that are not playable states: merge into a real country (None = nearest neighbour)
MERGE_INTO = {'KAS': 'IND', 'PGA': None}
for f in adm1:
    p = f['properties']
    if p['adm0_a3'] == 'ATA' or p['sov_a3'] not in sov: continue
    if p['sov_a3'] in MERGE_INTO and MERGE_INTO[p['sov_a3']]: p['sov_a3'] = MERGE_INTO[p['sov_a3']]
    g = clean(shape(f['geometry']))
    if g.is_empty: continue
    # clip to the playable latitude band
    g = clean(g.intersection(shapely.box(-180, LAT_MIN, 180, LAT_MAX)))
    if g.is_empty: continue
    # drop specks (keep the main body and islands of some size)
    ps = parts(g); big = max(p_.area for p_ in ps)
    ps = [q for q in ps if q.area >= big * 0.004 or km2(q) > 150]
    g = MultiPolygon(ps) if len(ps) > 1 else ps[0]
    name = p.get('name_pl') or p.get('name') or p.get('gn_name') or '?'
    regs.append(dict(geom=g, sov=p['sov_a3'], name=clean_name(name.strip()), area=km2(g)))
log('regions', len(regs))

def neighbours_of(geoms, tol=0.004):
    tree = STRtree(geoms)
    nb = [set() for _ in geoms]
    buf = [g.buffer(tol) for g in geoms]
    for i, g in enumerate(buf):
        for j in tree.query(g, predicate='intersects'):
            j = int(j)
            if j != i: nb[i].add(j); nb[j].add(i)
    return nb

# ---- merge tiny regions within each country
def merge_small(regs):
    geoms = [r['geom'] for r in regs]
    nb = neighbours_of(geoms)
    alive = [True] * len(regs)
    changed = True
    while changed:
        changed = False
        order = sorted((i for i in range(len(regs)) if alive[i]), key=lambda i: regs[i]['area'])
        for i in order:
            if not alive[i] or regs[i]['area'] >= MIN_AREA: continue
            cands = [j for j in nb[i] if alive[j] and regs[j]['sov'] == regs[i]['sov'] and regs[i]['area'] + regs[j]['area'] <= MERGE_CAP]
            if not cands: continue
            j = min(cands, key=lambda j: regs[j]['area'])
            keep, drop = (j, i) if regs[j]['area'] >= regs[i]['area'] else (i, j)
            regs[keep]['geom'] = clean(unary_union([regs[keep]['geom'], regs[drop]['geom']]))
            regs[keep]['area'] += regs[drop]['area']
            alive[drop] = False
            nb[keep] |= nb[drop]; nb[keep].discard(keep); nb[keep].discard(drop)
            for k in nb[drop]:
                nb[k].discard(drop)
                if k != keep: nb[k].add(keep)
            changed = True
    return [r for r, a in zip(regs, alive) if a]

regs = merge_small(regs)
log('after merge', len(regs))

# ---- split huge regions
def split_region(r):
    g = r['geom']; n = max(2, int(round(r['area'] / SPLIT_TARGET)))
    minx, miny, maxx, maxy = g.bounds
    pts = []
    tries = 0
    while len(pts) < 900 and tries < 40:
        xs = np.random.uniform(minx, maxx, 4000); ys = np.random.uniform(miny, maxy, 4000)
        ok = shapely.contains_xy(g, xs, ys)
        pts += list(zip(xs[ok], ys[ok])); tries += 1
    P = np.array(pts[:1500])
    W = np.column_stack([P[:, 0] * np.cos(np.radians(P[:, 1])), P[:, 1]])     # equal-area-ish for clustering
    C = W[np.random.choice(len(W), n, replace=False)]
    for _ in range(40):
        lab = np.argmin(((W[:, None, :] - C[None]) ** 2).sum(-1), 1)
        for k in range(n):
            if (lab == k).any(): C[k] = W[lab == k].mean(0)
    seeds = [Point(P[lab == k][:, 0].mean(), P[lab == k][:, 1].mean()) for k in range(n) if (lab == k).any()]
    vor = shapely.voronoi_polygons(shapely.MultiPoint(seeds), extend_to=shapely.box(minx - 5, miny - 5, maxx + 5, maxy + 5))
    out = []
    cx, cy = g.centroid.x, g.centroid.y
    used = set()
    for cell in vor.geoms:
        piece = clean(g.intersection(cell))
        if piece.is_empty or km2(piece) < 500: continue
        c = piece.centroid
        nm = direction_name((c.x - cx) * math.cos(math.radians(cy)), c.y - cy)
        base = f"{r['name']} – {nm}"
        k = 2
        while base in used: base = f"{r['name']} – {nm} {k}"; k += 1
        used.add(base)
        out.append(dict(geom=piece, sov=r['sov'], name=base, area=km2(piece)))
    return out

new = []
for r in regs:
    if r['area'] > MAX_AREA: new += split_region(r)
    else: new.append(r)
regs = new
log('after split', len(regs))
# regions of removed pseudo-states go to the country of the nearest other region
for r in regs:
    if r['sov'] in MERGE_INTO:
        c = r['geom'].representative_point()
        best = min((q for q in regs if q['sov'] not in MERGE_INTO), key=lambda q: q['geom'].distance(c))
        r['sov'] = best['sov']

# a region split into disconnected far pieces (e.g. a country's overseas islands) stays one province; fine.

# ---------------------------------------------------------------- countries
code_list = sorted({r['sov'] for r in regs}, key=lambda k: -sov[k]['pop'])
cid = {k: i for i, k in enumerate(code_list)}
countries = []
for k in code_list:
    h = sov[k]['home']
    name = h.get('NAME_PL') or h.get('NAME') or k
    iso = h.get('ISO_A2_EH') if h.get('ISO_A2_EH') not in (None, '-99') else h.get('ISO_A2')
    if iso in (None, '-99'): iso = ''
    countries.append(dict(code=k, name=name, iso=iso, pop=sov[k]['pop'], gdp=sov[k]['gdp'],
                          mc=[h.get('MAPCOLOR7', 1), h.get('MAPCOLOR9', 1), h.get('MAPCOLOR13', 1)]))

# ---------------------------------------------------------------- adjacency (land + sea lanes)
geoms = [r['geom'] for r in regs]
land = neighbours_of(geoms, tol=0.01)
log('land adjacency', sum(len(s) for s in land) // 2)
tree = STRtree(geoms)
sea = [set() for _ in regs]
def seadist_deg(i, j): return shapely.distance(geoms[i], geoms[j])
for i, g in enumerate(geoms):
    near = [int(j) for j in tree.query(g.buffer(2.2)) if int(j) != i and int(j) not in land[i]]
    ds = sorted((seadist_deg(i, j), j) for j in near)
    for d, j in ds[:4]:
        if d < 2.0: sea[i].add(j); sea[j].add(i)
# connect isolated components to their nearest province
def components():
    comp = [-1] * len(regs); cs = []
    for s in range(len(regs)):
        if comp[s] >= 0: continue
        stack = [s]; comp[s] = len(cs); members = [s]
        while stack:
            a = stack.pop()
            for b in land[a] | sea[a]:
                if comp[b] < 0: comp[b] = comp[s]; stack.append(b); members.append(b)
        cs.append(members)
    return comp, cs
comp, cs = components()
log('components', len(cs))
cent = np.array([[g.representative_point().x, g.representative_point().y] for g in geoms])
while len(cs) > 1:
    cs.sort(key=len)
    small = cs[0]; others = [i for i in range(len(regs)) if i not in set(small)]
    best = None
    for a in small:
        d = np.hypot(cent[others, 0] - cent[a, 0], cent[others, 1] - cent[a, 1])
        k = int(np.argmin(d))
        if best is None or d[k] < best[0]: best = (d[k], a, others[k])
    _, a, b = best; sea[a].add(b); sea[b].add(a)
    comp, cs = components()
log('sea lanes', sum(len(s) for s in sea) // 2, 'components', len(cs))

# ---------------------------------------------------------------- population / economy / capitals
pts = []
for f in places:
    p = f['properties']; c = f['geometry']['coordinates']
    pts.append((c[0], c[1], max(p.get('POP_MAX') or 0, 0), p.get('ADM0CAP') == 1, p.get('NAME_PL') or p.get('NAME'), p.get('SOV_A3') or p.get('ADM0_A3')))
px = np.array([q[0] for q in pts]); py = np.array([q[1] for q in pts])
city_pop = np.zeros(len(regs)); capital_of = {}
for i, g in enumerate(geoms):
    ins = np.nonzero(shapely.contains_xy(g, px, py))[0]
    for k in ins:
        city_pop[i] += pts[k][2] ** 0.92
        if pts[k][3]: capital_of.setdefault(regs[i]['sov'], []).append((pts[k][2], i, pts[k][4]))
area = np.array([r['area'] for r in regs])
pop = np.zeros(len(regs)); gdp = np.zeros(len(regs))
for k in code_list:
    idx = [i for i, r in enumerate(regs) if r['sov'] == k]
    w = city_pop[idx] + area[idx] * 4.0 + 1.0
    w = w / w.sum()
    P = max(sov[k]['pop'], 2000.0)
    pop[idx] = w * P
    gdp[idx] = w * max(sov[k]['gdp'], P * 0.0005)
for c in countries:
    k = c['code']; idx = [i for i, r in enumerate(regs) if r['sov'] == k]
    caps = sorted(capital_of.get(k, []), reverse=True)
    c['capital'] = caps[0][1] if caps else max(idx, key=lambda i: pop[i])
    c['capitalCity'] = caps[0][2] if caps else ''

# ---------------------------------------------------------------- render geometry: project + coverage simplify
proj = [project(g) for g in geoms]
cov = shapely.coverage_simplify(np.array(proj, dtype=object), SIMPLIFY)
cov = [clean(g) if not g.is_valid else g for g in cov]
log('simplified')

# label point & bbox per province (projected)
label = []
for g in cov:
    if g.is_empty: label.append((0, 0)); continue
    main = max(parts(g), key=lambda q: q.area)
    lp = polylabel(main, tolerance=0.05) if main.area > 0.05 else main.representative_point()
    label.append((round(lp.x, 3), round(lp.y, 3)))

# triangulate
X0, X1 = -180.0, 180.0
_, Ymin = miller(np.array([0.0]), np.array([LAT_MIN])); _, Ymax = miller(np.array([0.0]), np.array([LAT_MAX]))
Y0, Y1 = float(Ymin[0]), float(Ymax[0])
verts = []; vprov = []; idxs = []
for pi, g in enumerate(cov):
    for poly in parts(g):
        rings = [np.asarray(poly.exterior.coords)[:-1]] + [np.asarray(r.coords)[:-1] for r in poly.interiors]
        rings = [r for r in rings if len(r) >= 3]
        if not rings: continue
        allv = np.concatenate(rings).astype(np.float64)
        ends = np.cumsum([len(r) for r in rings]).astype(np.uint32)
        tri = earcut.triangulate_float64(allv, ends)
        if len(tri) == 0: continue
        base = len(verts)
        verts.extend(allv.tolist()); vprov.extend([pi] * len(allv)); idxs.extend((tri + base).tolist())
V = np.array(verts); log('mesh', len(V), 'verts', len(idxs) // 3, 'tris')
qx = np.round((V[:, 0] - X0) / (X1 - X0) * 65535).clip(0, 65535).astype(np.uint16)
qy = np.round((V[:, 1] - Y0) / (Y1 - Y0) * 65535).clip(0, 65535).astype(np.uint16)
with open(os.path.join(OUT, 'mesh.bin'), 'wb') as fo:
    fo.write(struct.pack('<III', len(V), len(idxs), len(regs)))
    fo.write(np.column_stack([qx, qy]).astype('<u2').tobytes())
    fo.write(np.array(vprov, dtype='<u2').tobytes())
    if len(V) > 65535: fo.write(np.array(idxs, dtype='<u4').tobytes())
    else: fo.write(np.array(idxs, dtype='<u2').tobytes())

# ---------------------------------------------------------------- colours
PAL = ['#c0504d', '#4f81bd', '#9bbb59', '#8064a2', '#f79646', '#4bacc6', '#d4a017', '#a5523a', '#5c8a5a', '#b5698c',
       '#6a7fb5', '#c9a66b', '#7aa37a', '#b07040', '#5f9ea0', '#9c6b9e', '#c76b5f', '#8f9b3a', '#4e6d8c', '#d08c60']
cadj = [set() for _ in countries]
for i in range(len(regs)):
    for j in land[i]:
        a, b = cid[regs[i]['sov']], cid[regs[j]['sov']]
        if a != b: cadj[a].add(b); cadj[b].add(a)
colour = [-1] * len(countries)
for ci in sorted(range(len(countries)), key=lambda c: -len(cadj[c])):
    used = {colour[n] for n in cadj[ci]}
    opts = [k for k in range(len(PAL)) if k not in used]
    pref = (countries[ci]['mc'][2] * 3 + ci) % len(PAL)
    colour[ci] = pref if pref in opts else (opts[(ci * 7) % len(opts)] if opts else ci % len(PAL))
for c, k in zip(countries, colour): c['color'] = PAL[k]; del c['mc']

# ---------------------------------------------------------------- write
prov = []
for i, r in enumerate(regs):
    prov.append(dict(n=r['name'], c=cid[r['sov']], a=int(round(r['area'])), p=int(round(pop[i])), g=round(float(gdp[i]), 1),
                     l=label[i], nb=sorted(land[i]), sea=sorted(sea[i])))
meta = dict(version=1, bounds=[X0, Y0, X1, Y1], provinces=prov,
            countries=[dict(code=c['code'], name=c['name'], iso=c['iso'], color=c['color'], capital=c['capital'],
                            capitalCity=c['capitalCity'], pop=int(c['pop']), gdp=c['gdp']) for c in countries])
json.dump(meta, open(os.path.join(OUT, 'map.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
log('wrote', len(prov), 'provinces,', len(countries), 'countries; map.json', os.path.getsize(os.path.join(OUT, 'map.json')) // 1024, 'KB,',
    'mesh.bin', os.path.getsize(os.path.join(OUT, 'mesh.bin')) // 1024, 'KB')

# preview
if '--preview' in sys.argv:
    from PIL import Image, ImageDraw
    W_, H_ = 2400, int(2400 * (Y1 - Y0) / (X1 - X0))
    im = Image.new('RGB', (W_, H_), (28, 52, 78)); dr = ImageDraw.Draw(im)
    def tp(c): return [((x - X0) / (X1 - X0) * W_, (Y1 - y) / (Y1 - Y0) * H_) for x, y in c]
    for i, g in enumerate(cov):
        col = countries[cid[regs[i]['sov']]]['color']
        for poly in parts(g):
            dr.polygon(tp(poly.exterior.coords), fill=col, outline=(40, 40, 40))
    im.save(os.path.join(ROOT, 'data', 'preview.png'))
    log('preview written')
