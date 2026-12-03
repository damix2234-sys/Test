"""Builds the playable world of the Malazan strategy game on the canonical map of the Malazan world.

Geography reference: "The World of the Malazan Empire" by Adam Whitehead (2020), drawn from the maps of Steven Erikson,
Ian C. Esslemont and Neil Gower. The reference image is downloaded to data/raw/ (it is not redistributed with the game).
This script reads land, mountains, foothills, deserts, odhans, forests, ice and rivers from the colours of that map,
paints its own terrain texture from them and divides the land into provinces seeded at the canonical cities and
regions listed in tools/world_canon.py.  Writes web/src/data/{map.json, mesh.bin, terrain.jpg}.
usage: python3 tools/build_world.py [--preview]
"""
import json, math, os, struct, subprocess, sys, time
import numpy as np
from scipy import ndimage
from scipy.spatial import cKDTree
from skimage import measure
import shapely
from shapely.geometry import Polygon
from shapely.ops import polylabel
import mapbox_earcut as earcut
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from world_canon import SRC_URL, SRC_SIZE, LEGEND_BOX, CONTINENTS, TARGET, ANCHORS, PLACES, SEA_ROUTES, OTATARAL_TAGS

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'web', 'src', 'data'); os.makedirs(OUT, exist_ok=True)
RAW = os.path.join(ROOT, 'data', 'raw'); SRC = os.path.join(RAW, 'world-of-the-malazan-empire.png')
U = 0.036                                    # world units per pixel of the reference map
WORLD_W, WORLD_H = SRC_SIZE[0] * U, SRC_SIZE[1] * U
W = 4096; S = W / WORLD_W; H = int(round(WORLD_H * S))   # working raster, S pixels per world unit
F = S * U                                    # reference pixel -> raster pixel
TEX_W = 4096
rng = np.random.default_rng(1164)
t0 = time.time()
def log(*a): print(f'[{time.time() - t0:6.1f}s]', *a, flush=True)

# ------------------------------------------------------------------ reference map
Image.MAX_IMAGE_PIXELS = None
if not os.path.exists(SRC):
    os.makedirs(RAW, exist_ok=True)
    log('downloading the reference map', SRC_URL)
    subprocess.run(['curl', '-sSfL', '--retry', '3', '-o', SRC, SRC_URL], check=True)
src = np.asarray(Image.open(SRC).convert('RGB'))
assert src.shape[1] == SRC_SIZE[0] and src.shape[0] == SRC_SIZE[1], src.shape

# ------------------------------------------------------------------ colour classes (through a 6-bit lookup table)
C_SEA, C_ICE, C_PLAINS, C_MTN, C_HILL, C_DESERT, C_ODHAN, C_FOREST, C_INK, C_RIVER = range(10)
NCLS = 8
PALETTE = [((196, 223, 255), C_SEA), ((255, 255, 255), C_ICE), ((201, 229, 178), C_PLAINS),
           ((183, 133, 92), C_MTN), ((187, 140, 102), C_MTN), ((203, 167, 139), C_HILL), ((202, 181, 148), C_HILL),
           ((202, 174, 143), C_HILL), ((227, 183, 110), C_DESERT), ((255, 240, 189), C_ODHAN), ((59, 131, 21), C_FOREST),
           ((0, 0, 0), C_INK), ((20, 23, 27), C_INK), ((45, 51, 59), C_INK), ((95, 95, 95), C_INK), ((127, 127, 127), C_INK),
           ((136, 0, 22), C_INK), ((127, 0, 0), C_INK), ((225, 111, 127), C_INK), ((0, 19, 127), C_RIVER)]
pal = np.array([p[0] for p in PALETTE], np.int32); pcls = np.array([p[1] for p in PALETTE], np.uint8)
q = (np.arange(64) * 4 + 2).astype(np.int32)
cube = np.stack(np.meshgrid(q, q, q, indexing='ij'), -1).reshape(-1, 3)
d2 = ((cube[:, None, :] - pal[None, :, :]) ** 2).sum(-1)
LUT = pcls[np.argmin(d2, 1)]
LUT[d2.min(1) > 44 * 44] = C_INK              # colours far from every map colour (anti-aliasing) are unknown
cr_, cg_, cb_ = cube.T
LUT[(cube.max(1) - cube.min(1) < 18) & (cube.max(1) < 246)] = C_INK          # greys: anti-aliased black lettering
LUT[(cb_ - cr_ > 40) & (cb_ < 190) & (cg_ < cb_)] = C_RIVER                  # blue ink and its blends with the land colours
LUT = LUT.reshape(64, 64, 64)
cls = np.empty(src.shape[:2], np.uint8)
for y0 in range(0, src.shape[0], 512):
    b = src[y0:y0 + 512] >> 2
    cls[y0:y0 + 512] = LUT[b[..., 0], b[..., 1], b[..., 2]]
del src
lx0, ly0, lx1, ly1 = LEGEND_BOX
cls[ly0:ly1, lx0:lx1] = C_SEA
log('classified', {k: round(float((cls == c).mean() * 100), 2) for k, c in
                   [('sea', C_SEA), ('white', C_ICE), ('plains', C_PLAINS), ('mtn', C_MTN), ('hill', C_HILL), ('desert', C_DESERT),
                    ('odhan', C_ODHAN), ('forest', C_FOREST), ('ink', C_INK), ('blue', C_RIVER)]})

# rivers: long thin strokes of blue ink (letters of names are short, compact components)
rl, rn = ndimage.label(cls == C_RIVER, structure=np.ones((3, 3), bool))
rcnt = np.bincount(rl.ravel(), minlength=rn + 1)
near_landc = ndimage.binary_dilation(np.isin(cls, [C_PLAINS, C_MTN, C_HILL, C_DESERT, C_ODHAN, C_FOREST]), iterations=3)
on_land = np.bincount(rl.ravel(), weights=near_landc.ravel(), minlength=rn + 1) / np.maximum(rcnt, 1)
del near_landc
keep = np.zeros(rn + 1, bool)
for i, sl in enumerate(ndimage.find_objects(rl), 1):
    if sl is None: continue
    D = math.hypot(sl[0].stop - sl[0].start, sl[1].stop - sl[1].start)
    if D >= 50 and rcnt[i] / D <= 11.0 and on_land[i] > 0.75: keep[i] = True
river_full = keep[rl]; del rl
log('river strokes', int(keep.sum()))

def frac(mask):
    return np.asarray(Image.fromarray(mask.astype(np.uint8) * 255).resize((W, H), Image.BOX), np.float32) / 255.0
stack = np.stack([frac(cls == c) for c in range(NCLS)], 0)
riv = frac(river_full); del river_full, cls
known = stack.sum(0)
unk = known < 0.03
norm = stack / np.maximum(known, 1e-6)[None]
iy, ix = ndimage.distance_transform_edt(unk, return_distances=False, return_indices=True)
norm = norm[:, iy, ix]; del stack, iy, ix
cr = np.argmax(norm, 0).astype(np.uint8)
log('raster', W, 'x', H)

def refill(mask, arr):
    """values under mask are replaced by the value of the nearest pixel outside the mask"""
    iy, ix = ndimage.distance_transform_edt(mask, return_distances=False, return_indices=True)
    return arr[iy, ix]

# white specks (rings of city symbols, gaps in lettering) take the class around them
LANDC = [C_PLAINS, C_MTN, C_HILL, C_DESERT, C_ODHAN, C_FOREST]
ice = cr == C_ICE
lab, n = ndimage.label(ice)
isz = np.bincount(lab.ravel(), minlength=n + 1); isz[0] = 0
cr = refill(ice & (isz[lab] < 160), cr)
# ice touching land is land ice (Jaghut ice fields on the continents); ice surrounded by sea is pack ice / polar cap
land_cls = np.isin(cr, LANDC)
lab, n = ndimage.label(cr == C_ICE)
lab_d = ndimage.grey_dilation(lab, size=(7, 7))
ring = (lab == 0) & (lab_d > 0)
nl = np.bincount(lab_d[ring & land_cls], minlength=n + 1); ns = np.bincount(lab_d[ring & ~land_cls], minlength=n + 1)
fl = nl / np.maximum(nl + ns, 1); fl[0] = 0
land_ice = np.isin(lab, np.nonzero(fl > 0.08)[0]) & (lab > 0)
sea_ice = (lab > 0) & ~land_ice
log('ice fields on land', int((fl > 0.08).sum()), 'pixels', int(land_ice.sum()), '; pack ice pixels', int(sea_ice.sum()))
land = land_cls | land_ice
# specks of land go, small lakes are filled
lab, n = ndimage.label(land)
sz = np.bincount(lab.ravel(), minlength=n + 1); sz[0] = 0
land &= sz[lab] >= 25
wl, wn = ndimage.label(~land)
wsz = np.bincount(wl.ravel(), minlength=wn + 1)
lakes = ~land & (wsz[wl] < 520) & ~sea_ice
land |= lakes
cr = refill(lakes | ~land, np.where(land, cr, 255).astype(np.uint8)) if lakes.any() else cr
cr = np.where(land, cr, np.where(sea_ice, C_ICE, C_SEA)).astype(np.uint8)
land_ice &= land
log('land', round(float(land.mean() * 100), 1), '% of the world; filled lakes', int(lakes.sum()))

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
X = xx / S; Y = yy / S; del xx, yy
dist_in = ndimage.distance_transform_edt(land) / S
dist_out = ndimage.distance_transform_edt(~land) / S

# ------------------------------------------------------------------ noise
def fbm(octaves=6, base=8, persistence=0.5, seed=0):
    r = np.random.default_rng(seed); out = np.zeros((H, W), np.float32); amp = 1.0; tot = 0.0
    for o in range(octaves):
        n = base * 2 ** o
        g = r.standard_normal((max(2, int(round(n * H / W))) + 2, n + 2)).astype(np.float32)
        z = ndimage.zoom(g, (H / (g.shape[0] - 1), W / (g.shape[1] - 1)), order=1)[:H, :W]
        out += z * amp; tot += amp; amp *= persistence
    return out / tot

# ------------------------------------------------------------------ terrain classes
TER = {'sea': 0, 'plains': 1, 'forest': 2, 'hills': 3, 'mountains': 4, 'desert': 5, 'steppe': 6, 'swamp': 7, 'jungle': 8, 'tundra': 9, 'ice': 10}
TNAME = {v: k for k, v in TER.items()}
CMAP = np.zeros(256, np.uint8)
CMAP[[C_PLAINS, C_MTN, C_HILL, C_DESERT, C_ODHAN, C_FOREST, C_ICE]] = [TER['plains'], TER['mountains'], TER['hills'], TER['desert'],
                                                                      TER['steppe'], TER['forest'], TER['ice']]
ter = np.where(land, CMAP[cr], 0).astype(np.uint8)
edge_noise = fbm(5, 20, 0.55, 31)
def circle(px, py, rpx):
    return np.hypot(X - px * U, Y - py * U) < rpx * U * (1 + edge_noise * 0.6)
tundra = np.zeros((H, W), bool)
for c in [(6838, 790, 125), (6990, 815, 120), (6795, 712, 95), (6905, 760, 90), (9420, 600, 160), (9650, 700, 140)]:
    tundra |= circle(*c)
ter[land & tundra & np.isin(ter, [TER['plains'], TER['steppe']])] = TER['tundra']

# ------------------------------------------------------------------ continents (nearest anchor on the same landmass)
CK = list(CONTINENTS.keys()); CI = {k: i for i, k in enumerate(CK)}
comp, ncomp = ndimage.label(land)
csz = np.bincount(comp.ravel(), minlength=ncomp + 1)
near_land = ndimage.distance_transform_edt(~land, return_distances=False, return_indices=True)
def snap(px, py, max_px=40):
    x, y = int(round(px * F)), int(round(py * F))
    x = min(max(x, 0), W - 1); y = min(max(y, 0), H - 1)
    if land[y, x]: return x, y
    ly, lx = near_land[0][y, x], near_land[1][y, x]
    return (int(lx), int(ly)) if math.hypot(lx - x, ly - y) <= max_px else None
anc = []
for k, px, py in ANCHORS:
    s = snap(px, py)
    if s is None: print('anchor in the sea', k, px, py); continue
    anc.append((CI[k], s[0], s[1], comp[s[1], s[0]]))
anc = np.array(anc)
cwx = X + fbm(5, 8, 0.55, 41) * 6.0; cwy = Y + fbm(5, 8, 0.55, 42) * 6.0
cont = np.full((H, W), -1, np.int16)
comp_objs = ndimage.find_objects(comp)
REACH = 6.0                                     # islands farther than this from anchored land stay outside the game
for c in range(1, ncomp + 1):
    sl = comp_objs[c - 1]; m = comp[sl] == c
    a = anc[anc[:, 3] == c]
    if len(a):
        tree = cKDTree(a[:, 1:3] / S)
        _, j = tree.query(np.column_stack([cwx[sl][m], cwy[sl][m]]))
        sub = cont[sl]; sub[m] = a[j, 0]
del cwx, cwy
# landmasses without an anchor belong to the continent of the nearest anchored land (if it is within reach)
anchored = cont >= 0
dist_anc, near_anc = ndimage.distance_transform_edt(~anchored, return_indices=True)
for c in range(1, ncomp + 1):
    sl = comp_objs[c - 1]; m = comp[sl] == c
    if anchored[sl][m].any(): continue
    dd = dist_anc[sl][m]; j = int(np.argmin(dd))
    if dd[j] / S > REACH: continue
    ys, xs = np.nonzero(m)
    k = cont[near_anc[0][ys[j] + sl[0].start, xs[j] + sl[1].start], near_anc[1][ys[j] + sl[0].start, xs[j] + sl[1].start]]
    sub = cont[sl]; sub[m] = k
del dist_anc, near_anc
ter[land & (cont == CI['jacuruku']) & (ter == TER['forest'])] = TER['jungle']
area_k = {k: float(np.count_nonzero(cont == i)) / S ** 2 for i, k in enumerate(CK)}
R = {k: math.sqrt(0.70 * area_k[k] / TARGET[k]) for k in CK}
log('continents', {k: (round(area_k[k]), round(R[k], 2)) for k in CK})

# ------------------------------------------------------------------ places and province seeds
KIND_ORDER = {'city': 0, 'town': 1, 'island': 2, 'region': 3}
DMIN = {1: 0.55, 2: 0.8, 3: 0.95}            # minimum distance to an accepted seed, in units of the continent spacing
FILL = 1.3                                   # generated provinces are larger than the ones around canonical places
SPREAD = {TER['ice']: 2.4, TER['desert']: 1.35, TER['steppe']: 1.3, TER['tundra']: 1.4, TER['mountains']: 1.15}
places = []
for nm, px, py, kind, tag, imp in PLACES:
    s = snap(px, py, 30)
    if s is None: print('place in the sea, skipped:', nm); continue
    ci = int(cont[s[1], s[0]])
    if ci < 0: print('place outside the playable land, skipped:', nm); continue
    places.append(dict(name=nm, x=s[0] / S, y=s[1] / S, kind=kind, tag=tag, imp=imp, ci=ci, comp=int(comp[s[1], s[0]])))
seeds = []
for ci, k in enumerate(CK):
    r = R[k]
    own = sorted([p for p in places if p['ci'] == ci], key=lambda p: (p['imp'], KIND_ORDER[p['kind']]))
    acc = []
    for p in own:
        dm = DMIN[p['imp']] * r
        if all((p['x'] - s['x']) ** 2 + (p['y'] - s['y']) ** 2 >= dm * dm for s in acc):
            acc.append(dict(x=p['x'], y=p['y'], ci=ci, place=p, comp=p['comp']))
        elif p['imp'] == 1:
            close = min(acc, key=lambda s: (p['x'] - s['x']) ** 2 + (p['y'] - s['y']) ** 2)
            print(f'  [{k}] "{p["name"]}" too close to "{close["place"]["name"]}" - joins that province')
    # poisson-disk fillers on landmasses large enough to hold a province
    rf = r * FILL
    grid = {}
    def gkey(x, y): return int(x // rf), int(y // rf)
    for s in acc: grid.setdefault(gkey(s['x'], s['y']), []).append((s['x'], s['y']))
    ys, xs = np.nonzero((cont == ci) & (dist_in > 0.35))
    big = csz[comp[ys, xs]] / S ** 2 >= 0.6 * r * r
    ys, xs = ys[big], xs[big]
    for j in rng.permutation(len(xs))[:60000]:
        x, y = xs[j] / S, ys[j] / S; gx, gy = gkey(x, y)
        rr = rf * SPREAD.get(int(ter[ys[j], xs[j]]), 1.0); nc = int(math.ceil(rr / rf))
        ok = True
        for ddx in range(-nc, nc + 1):
            for ddy in range(-nc, nc + 1):
                for (a_, b_) in grid.get((gx + ddx, gy + ddy), ()):
                    if (x - a_) ** 2 + (y - b_) ** 2 < rr * rr: ok = False; break
                if not ok: break
            if not ok: break
        if ok:
            grid.setdefault((gx, gy), []).append((x, y))
            acc.append(dict(x=x, y=y, ci=ci, place=None, comp=int(comp[ys[j], xs[j]])))
    seeds += acc
# landmasses without a seed: small islands join the nearest province, bigger ones become island provinces
seeded = set(s['comp'] for s in seeds)
seed_land = np.isin(comp, list(seeded))
dist_seed = ndimage.distance_transform_edt(~seed_land)
ATTACH = 3.2
attach = []
for c in range(1, ncomp + 1):
    if c in seeded: continue
    sl = comp_objs[c - 1]; m = comp[sl] == c
    ci = int(cont[sl][m][0])
    if ci < 0: continue
    dd = dist_seed[sl][m] / S; j = int(np.argmin(dd))
    area = csz[c] / S ** 2
    if dd[j] <= ATTACH and area < 0.6 * R[CK[ci]] ** 2: attach.append(c)
    elif area >= 1.0:
        ys, xs = np.nonzero(m); cxp, cyp = xs.mean(), ys.mean(); jj = int(np.argmin((xs - cxp) ** 2 + (ys - cyp) ** 2))
        seeds.append(dict(x=(xs[jj] + sl[1].start) / S, y=(ys[jj] + sl[0].start) / S, ci=ci, place=None, comp=c, island=True))
    else:
        sub = cont[sl]; sub[m] = -1                 # stays land in the texture, outside the game
log('seeds', len(seeds), 'named', sum(1 for s in seeds if s['place']), 'islands attached', len(attach))

# ------------------------------------------------------------------ provinces: warped nearest seed per landmass, relaxed
wx = X + fbm(5, 18, 0.55, 9) * 1.6; wy = Y + fbm(5, 18, 0.55, 10) * 1.6
def assign():
    pr = np.full((H, W), -1, np.int32)
    sx = np.array([s['x'] for s in seeds]); sy = np.array([s['y'] for s in seeds]); scomp = np.array([s['comp'] for s in seeds])
    for c in sorted(set(scomp.tolist())):
        sl = comp_objs[c - 1]; m = comp[sl] == c
        ids = np.nonzero(scomp == c)[0]
        tree = cKDTree(np.column_stack([sx[ids], sy[ids]]))
        _, j = tree.query(np.column_stack([wx[sl][m], wy[sl][m]]))
        sub = pr[sl]; sub[m] = ids[j]
    return pr
for it in range(3):
    prov = assign()
    if it == 2: break
    m = prov >= 0; pv_ = prov[m]
    cnt = np.bincount(pv_, minlength=len(seeds)).astype(np.float64)
    mx = np.bincount(pv_, weights=X[m], minlength=len(seeds)) / np.maximum(cnt, 1)
    my = np.bincount(pv_, weights=Y[m], minlength=len(seeds)) / np.maximum(cnt, 1)
    moved = 0
    for i, s in enumerate(seeds):
        if s['place'] or s.get('island') or cnt[i] == 0: continue
        px_, py_ = int(mx[i] * S), int(my[i] * S)
        if land[py_, px_] and comp[py_, px_] == s['comp']: s['x'], s['y'] = float(mx[i]), float(my[i]); moved += 1
    log('relax', it, 'moved', moved)
del wx, wy
# named places must lie inside their own province
fixed = 0
for i, s in enumerate(seeds):
    if not s['place']: continue
    x, y = int(round(s['x'] * S)), int(round(s['y'] * S))
    if prov[y, x] != i:
        y0, y1, x0, x1 = max(y - 3, 0), y + 4, max(x - 3, 0), x + 4
        sub = prov[y0:y1, x0:x1]; c = comp[y0:y1, x0:x1] == s['comp']
        sub[c] = i; fixed += 1
# islands that join their nearest province
_, near_prov = ndimage.distance_transform_edt(prov < 0, return_indices=True)
for c in attach:
    sl = comp_objs[c - 1]; m = comp[sl] == c
    ys, xs = np.nonzero(m); ys = ys + sl[0].start; xs = xs + sl[1].start
    j = int(np.argmin(dist_seed[ys, xs]))
    py_, px_ = near_prov[0][ys[j], xs[j]], near_prov[1][ys[j], xs[j]]
    prov[ys, xs] = prov[py_, px_]
del near_prov, dist_seed
# tiny provinces merge into the neighbour they share most border with
def pair_counts(a, b):
    m = (a >= 0) & (b >= 0) & (a != b)
    lo = np.minimum(a[m], b[m]).astype(np.int64); hi = np.maximum(a[m], b[m]).astype(np.int64)
    return np.unique(lo * 100000 + hi, return_counts=True)
for it in range(2):
    N = len(seeds)
    cnt = np.bincount(prov[prov >= 0], minlength=N)
    keys, kc = pair_counts(prov[:, :-1], prov[:, 1:]); keys2, kc2 = pair_counts(prov[:-1, :], prov[1:, :])
    border = {}
    for kk, cc in zip(np.concatenate([keys, keys2]).tolist(), np.concatenate([kc, kc2]).tolist()): border[kk] = border.get(kk, 0) + cc
    nbmap = {}
    for kk, cc in border.items():
        a_, b_ = divmod(kk, 100000); nbmap.setdefault(a_, []).append((cc, b_)); nbmap.setdefault(b_, []).append((cc, a_))
    remap = np.arange(N)
    merged = 0
    for i in np.argsort(cnt):
        s = seeds[i]; r = R[CK[s['ci']]]
        if cnt[i] == 0 or cnt[i] / S ** 2 >= 0.24 * r * r: continue
        if s['place'] and s['place']['imp'] == 1: continue
        if s.get('island'): continue
        cand = [(cc, b_) for cc, b_ in nbmap.get(i, []) if remap[b_] == b_ and remap[i] == i and b_ != i]
        if not cand: continue
        _, b_ = max(cand); remap[i] = b_; merged += 1
    for i in range(N):
        j = i
        while remap[j] != j: j = remap[j]
        remap[i] = j
    prov[prov >= 0] = remap[prov[prov >= 0]]
    used = np.unique(prov[prov >= 0])
    idx = -np.ones(N, np.int64); idx[used] = np.arange(len(used))
    seeds = [seeds[i] for i in used]; prov[prov >= 0] = idx[prov[prov >= 0]]
    log('merge pass', it, 'merged', merged, '->', len(seeds), 'provinces')
N = len(seeds)
log('provinces', N, '; named places repaired', fixed)

# ------------------------------------------------------------------ adjacency (land) and sea lanes
def pairs(a, b):
    m = (a >= 0) & (b >= 0) & (a != b)
    return set(zip(np.minimum(a[m], b[m]).tolist(), np.maximum(a[m], b[m]).tolist()))
adj = pairs(prov[:, :-1], prov[:, 1:]) | pairs(prov[:-1, :], prov[1:, :])
nb = [set() for _ in range(N)]
for a_, b_ in adj: nb[a_].add(b_); nb[b_].add(a_)
coast = land & ndimage.binary_dilation(~land, iterations=1) & (prov >= 0)
cy_, cx_ = np.nonzero(coast)
cp = prov[cy_, cx_]; cc = comp[cy_, cx_]
sub = np.arange(0, len(cy_), 3)
tree = cKDTree(np.column_stack([cx_[sub], cy_[sub]]) / S)
sea = [set() for _ in range(N)]
pp = tree.query_pairs(3.6, output_type='ndarray')
pp = pp[cc[sub[pp[:, 0]]] != cc[sub[pp[:, 1]]]]
pa, pb = cp[sub[pp[:, 0]]], cp[sub[pp[:, 1]]]
for a_, b_ in set(zip(np.minimum(pa, pb).tolist(), np.maximum(pa, pb).tolist())):
    if a_ != b_ and b_ not in nb[a_]: sea[a_].add(b_); sea[b_].add(a_)

# ------------------------------------------------------------------ province terrain
counts = np.bincount(prov[prov >= 0], minlength=N)
tc = np.zeros((len(TER), N))
for t in range(1, len(TER)):
    m = (ter == t) & (prov >= 0)
    tc[t] = np.bincount(prov[m], minlength=N)
tf = tc / np.maximum(counts, 1)
coastal = np.zeros(N, np.int8); coastal[np.unique(prov[coast])] = 1
def province_terrain(f):
    g = lambda k: f[TER[k]]
    if g('ice') >= 0.4: return 'ice'
    if g('mountains') >= 0.24 or g('mountains') + 0.5 * g('hills') >= 0.36: return 'mountains'
    if g('mountains') + g('hills') >= 0.28: return 'hills'
    if g('desert') >= 0.38: return 'desert'
    if g('jungle') >= 0.35: return 'jungle'
    if g('forest') >= 0.34: return 'forest'
    if g('tundra') >= 0.4: return 'tundra'
    if g('steppe') >= 0.4: return 'steppe'
    return TNAME[int(np.argmax(f[1:]) + 1)]
pterr = [province_terrain(tf[:, i]) for i in range(N)]
TERRAIN_VALUE = {'plains': 1.0, 'forest': 0.7, 'hills': 0.75, 'mountains': 0.35, 'desert': 0.3, 'steppe': 0.6, 'swamp': 0.45,
                 'jungle': 0.5, 'tundra': 0.3, 'ice': 0.12}

# ------------------------------------------------------------------ names, tags, places per province
for p in places:
    x, y = int(round(p['x'] * S)), int(round(p['y'] * S))
    p['prov'] = int(prov[y, x])
inside = [[] for _ in range(N)]
for p in places:
    if p['prov'] >= 0: inside[p['prov']].append(p)
DIR = [('północ', 90), ('północny wschód', 45), ('wschód', 0), ('południowy wschód', -45), ('południe', -90),
       ('południowy zachód', -135), ('zachód', 180), ('północny zachód', 135)]
def dir_name(dx, dy):
    a = math.degrees(math.atan2(-dy, dx))
    return min(DIR, key=lambda d: abs(((a - d[1]) + 180) % 360 - 180))[0]
PREFIX = {'plains': 'Pola', 'forest': 'Lasy', 'hills': 'Wzgórza', 'mountains': 'Góry', 'desert': 'Piaski', 'steppe': 'Stepy',
          'swamp': 'Mokradła', 'jungle': 'Dżungla', 'tundra': 'Tundra', 'ice': 'Lody'}
used_names = set()
def unique(base):
    if base not in used_names: used_names.add(base); return base
    for suf in ['II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']:
        if f'{base} {suf}' not in used_names: used_names.add(f'{base} {suf}'); return f'{base} {suf}'
    return base
order = sorted(range(N), key=lambda i: (0 if seeds[i]['place'] else 1 if inside[i] else 2, i))
for i in order:
    s = seeds[i]; p = s['place']
    best = min(inside[i], key=lambda q: (q['imp'], KIND_ORDER[q['kind']])) if inside[i] else None
    s['main'] = p or best
    if s['main'] and s['main']['name'] not in used_names:
        s['name'] = unique(s['main']['name']); continue
    near = lambda q: (q['x'] - s['x']) ** 2 + (q['y'] - s['y']) ** 2
    same = [q for q in places if q['comp'] == s['comp']] or [q for q in places if q['ci'] == s['ci']]
    r = R[CK[s['ci']]]
    regs = sorted([q for q in same if q['kind'] in ('region', 'island')], key=near)
    towns = sorted([q for q in same if q['kind'] in ('city', 'town') and near(q) < (3.4 * r) ** 2], key=near)
    name = None
    if regs and near(regs[0]) < (0.9 * r) ** 2 and regs[0]['name'] not in used_names: name = regs[0]['name']
    if not name:
        pre = 'Wybrzeże' if coastal[i] and pterr[i] in ('plains', 'steppe', 'desert') else PREFIX[pterr[i]]
        for q in towns:
            cand = f'{pre} {q["name"]}'
            if cand not in used_names: name = cand; break
    if not name and regs and near(regs[0]) < 12 ** 2:
        q = regs[0]; name = f'{q["name"]} ({dir_name(s["x"] - q["x"], s["y"] - q["y"])})'
    if not name: name = f'{PREFIX[pterr[i]]} {CONTINENTS[CK[s["ci"]]]}'
    s['name'] = unique(name)
for i, s in enumerate(seeds):
    if s['main']: s['tag'] = s['main']['tag']
    else:
        same = [q for q in places if q['comp'] == s['comp']] or [q for q in places if q['ci'] == s['ci']]
        s['tag'] = min(same, key=lambda q: (q['x'] - s['x']) ** 2 + (q['y'] - s['y']) ** 2)['tag'] if same else CK[s['ci']]
    s['tg'] = sorted(set(q['tag'] for q in inside[i]) - {s['tag']})

# ------------------------------------------------------------------ connectivity: every province reachable
cent = np.array([[s['x'], s['y']] for s in seeds])
name_idx = {}
for i, s in enumerate(seeds):
    if s['main']: name_idx.setdefault(s['main']['name'], i)
for p in places:
    if p['prov'] >= 0: name_idx.setdefault(p['name'], p['prov'])
for a, b in SEA_ROUTES:
    if a in name_idx and b in name_idx:
        i, j = name_idx[a], name_idx[b]
        if i != j and j not in nb[i]: sea[i].add(j); sea[j].add(i)
    else: print('missing sea route', a, b)
def components():
    seen = np.full(N, -1); groups = []
    for s0 in range(N):
        if seen[s0] >= 0: continue
        st = [s0]; seen[s0] = len(groups); g = [s0]
        while st:
            a = st.pop()
            for b in nb[a] | sea[a]:
                if seen[b] < 0: seen[b] = seen[s0]; st.append(b); g.append(b)
        groups.append(g)
    return groups
groups = components()
while len(groups) > 1:
    groups.sort(key=len); g = np.array(groups[0]); mask = np.ones(N, bool); mask[g] = False
    others = np.nonzero(mask)[0]
    d = np.hypot(cent[g][:, None, 0] - cent[others][None, :, 0], cent[g][:, None, 1] - cent[others][None, :, 1])
    ia, ib = np.unravel_index(np.argmin(d), d.shape); a, b = int(g[ia]), int(others[ib])
    sea[a].add(b); sea[b].add(a); groups = components()
log('adjacency land', len(adj), 'sea', sum(len(s) for s in sea) // 2)

# ------------------------------------------------------------------ vectorize + triangulate
verts, vprov, idxs, labels = [], [], [], []
objs = ndimage.find_objects(prov + 1)
for i in range(N):
    sl = objs[i]
    if sl is None: labels.append((seeds[i]['x'], seeds[i]['y'])); continue
    y0, y1 = max(sl[0].start - 1, 0), min(sl[0].stop + 1, H); x0, x1 = max(sl[1].start - 1, 0), min(sl[1].stop + 1, W)
    m = np.pad((prov[y0:y1, x0:x1] == i).astype(np.float32), 1)
    polys = []
    for cnt in measure.find_contours(m, 0.5):
        if len(cnt) < 4: continue
        p = Polygon([((c[1] - 1 + x0) / S, (c[0] - 1 + y0) / S) for c in cnt])
        if p.is_valid and p.area > 0: polys.append(p)
        elif p.area > 0: polys.append(shapely.make_valid(p))
    if not polys: labels.append((seeds[i]['x'], seeds[i]['y'])); continue
    geom = None
    for p in sorted(polys, key=lambda q: -q.area):
        geom = p if geom is None else (geom.difference(p) if geom.contains(p) else geom.union(p))
    geom = shapely.make_valid(geom.buffer(0.35 / S).simplify(0.5 / S, preserve_topology=True))
    parts = [g for g in (geom.geoms if hasattr(geom, 'geoms') else [geom]) if isinstance(g, Polygon) and g.area > 0]
    main = max(parts, key=lambda q: q.area)
    lp = polylabel(main, tolerance=0.05) if main.area > 0.2 else main.representative_point()
    labels.append((round(lp.x, 2), round(lp.y, 2)))
    for poly in parts:
        rings = [np.asarray(poly.exterior.coords)[:-1]] + [np.asarray(r.coords)[:-1] for r in poly.interiors]
        rings = [r for r in rings if len(r) >= 3]
        if not rings: continue
        allv = np.concatenate(rings).astype(np.float64); ends = np.cumsum([len(r) for r in rings]).astype(np.uint32)
        tri = earcut.triangulate_float64(allv, ends)
        if len(tri) == 0: continue
        base = len(verts); verts.extend(allv.tolist()); vprov.extend([i] * len(allv)); idxs.extend((tri + base).tolist())
V = np.array(verts); log('mesh', len(V), 'verts', len(idxs) // 3, 'tris')
qx = np.round(V[:, 0] / WORLD_W * 65535).clip(0, 65535).astype('<u2'); qy = np.round(V[:, 1] / WORLD_H * 65535).clip(0, 65535).astype('<u2')
with open(os.path.join(OUT, 'mesh.bin'), 'wb') as fo:
    fo.write(struct.pack('<III', len(V), len(idxs), N))
    fo.write(np.column_stack([qx, qy]).astype('<u2').tobytes()); fo.write(np.array(vprov, dtype='<u2').tobytes())
    fo.write(np.array(idxs, dtype='<u4' if len(V) > 65535 else '<u2').tobytes())

# ------------------------------------------------------------------ metadata
provinces = []
for i, s in enumerate(seeds):
    tm = pterr[i]
    area = float(counts[i]) / (S * S)
    kind = s['place']['kind'] if s['place'] else ('island' if s.get('island') else 'land')
    if kind == 'land' and s['main'] and s['main']['kind'] in ('city', 'town'): kind = 'town'
    val = TERRAIN_VALUE[tm] * (1.15 if coastal[i] else 1.0)
    pop = int((area ** 0.6) * val * 12000 * (5 if kind == 'city' else 2.0 if kind == 'town' else 1))
    wealth = round(pop / 1000 * (1.6 if kind == 'city' else 1.0) * (1.2 if coastal[i] else 1), 1)
    c = [round(s['main']['x'], 2), round(s['main']['y'], 2)] if s['main'] and s['main']['kind'] in ('city', 'town') else list(labels[i])
    provinces.append(dict(n=s['name'], k=CK[s['ci']], t=tm, kind=kind, tag=s['tag'], tg=s['tg'], a=round(area, 1), p=pop, w=wealth, l=labels[i],
                          c=c, coast=int(coastal[i]), ot=int(s['tag'] in OTATARAL_TAGS), nb=sorted(nb[i]), sea=sorted(sea[i])))
place_list = [[p['name'], round(p['x'], 2), round(p['y'], 2), p['kind'], p['imp'], p['prov']] for p in places if p['prov'] >= 0]
meta = dict(version=2, bounds=[0, 0, round(WORLD_W, 3), round(WORLD_H, 3)], continents={k: CONTINENTS[k] for k in CK},
            provinces=provinces, places=place_list,
            credit='Geografia: mapa "The World of the Malazan Empire" Adama Whiteheada (na podstawie map S. Eriksona, I.C. Esslemonta i N. Gowera)')
json.dump(meta, open(os.path.join(OUT, 'map.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
log('wrote', N, 'provinces; map.json', os.path.getsize(os.path.join(OUT, 'map.json')) // 1024, 'KB; mesh.bin',
    os.path.getsize(os.path.join(OUT, 'mesh.bin')) // 1024, 'KB')
per = {}
for p in provinces: per[p['k']] = per.get(p['k'], 0) + 1
log('per continent', per)
tt = {}
for p in provinces: tt[p['t']] = tt.get(p['t'], 0) + 1
log('terrain', tt)

# ------------------------------------------------------------------ painted terrain texture
PAL = {C_PLAINS: (166, 162, 106), C_FOREST: (76, 102, 56), C_HILL: (156, 134, 92), C_MTN: (128, 112, 96), C_DESERT: (212, 178, 114),
       C_ODHAN: (194, 172, 112), C_ICE: (226, 232, 236)}
col = np.zeros((H, W, 3), np.float32)
lw = np.zeros((H, W), np.float32)
for c, rgb in PAL.items():
    w = norm[c] if c != C_ICE else norm[c] * land_ice
    col += w[..., None] * np.array(rgb, np.float32); lw += w
col = col / np.maximum(lw, 1e-4)[..., None]
fill = np.array([PAL.get(int(c), (166, 162, 106)) for c in range(256)], np.float32)
col = np.where((lw < 0.05)[..., None], fill[cr], col)
# special terrain colours painted from the derived classes
for t, rgb in [('tundra', (178, 182, 170)), ('jungle', (48, 90, 46))]:
    m = ndimage.gaussian_filter((ter == TER[t]).astype(np.float32), 2.0)[..., None]
    col = col * (1 - m) + np.array(rgb, np.float32) * m
blur = np.stack([ndimage.gaussian_filter(col[..., k] * land, 1.4) for k in range(3)], -1)
wgt = ndimage.gaussian_filter(land.astype(np.float32), 1.4)[..., None]
col = np.where(land[..., None], blur / np.maximum(wgt, 1e-3), col)
col += (fbm(6, 70, 0.62, 7)[..., None] * 22 + fbm(3, 300, 0.6, 17)[..., None] * 8)
# relief from the drawn mountain ranges
hgt = ndimage.gaussian_filter(norm[C_MTN] * land, 2.2) * 1.0 + ndimage.gaussian_filter(norm[C_HILL] * land, 2.6) * 0.45
hgt += np.clip(dist_in / 5.0, 0, 1) * 0.08 + fbm(6, 40, 0.55, 3) * 0.05 * land
gy, gx = np.gradient(hgt * 9)
shade = np.clip(1.0 + (-gx * 0.75 - gy * 0.75), 0.74, 1.24)[..., None]
col = np.where(land[..., None], col * shade, col)
peaks = ndimage.gaussian_filter(norm[C_MTN] * land, 3.5)
snow = np.clip((peaks - 0.72) / 0.25, 0, 0.35)[..., None]
col = col * (1 - snow) + np.array([214, 214, 218], np.float32) * snow
# rivers
rw = np.clip(riv * 1.7, 0, 0.85)[..., None] * land[..., None]
col = col * (1 - rw) + np.array([62, 98, 118], np.float32) * rw
# sea: shallow near the coasts, deep in open water; pack ice
deep = np.clip(dist_out / 3.2, 0, 1) ** 0.8
seacol = np.array([70, 112, 126], np.float32) * (1 - deep[..., None]) + np.array([30, 58, 76], np.float32) * deep[..., None]
seacol += fbm(5, 50, 0.55, 8)[..., None] * 7
icecol = np.array([214, 224, 230], np.float32) + fbm(5, 60, 0.6, 18)[..., None] * 10
sea_ice_s = ndimage.gaussian_filter(sea_ice.astype(np.float32), 0.8)[..., None]
seacol = seacol * (1 - sea_ice_s) + icecol * sea_ice_s
col = np.where(land[..., None], col, seacol)
shore = land & ~ndimage.binary_erosion(land, iterations=1)
col[shore] *= 0.72
img = Image.fromarray(np.clip(col, 0, 255).astype(np.uint8))
TEX_H = int(round(TEX_W * H / W))
img.resize((TEX_W, TEX_H), Image.LANCZOS).save(os.path.join(OUT, 'terrain.jpg'), quality=82, optimize=True)
log('terrain texture', TEX_W, 'x', TEX_H, os.path.getsize(os.path.join(OUT, 'terrain.jpg')) // 1024, 'KB')

if '--preview' in sys.argv:
    PW = W; PH = H; sx_ = PW / WORLD_W
    pv = img.resize((PW, PH), Image.LANCZOS)
    small = np.array(Image.fromarray(prov.astype(np.int32)).resize((PW, PH), Image.NEAREST))
    edge = np.zeros_like(small, bool)
    edge[:, 1:] |= small[:, 1:] != small[:, :-1]; edge[1:, :] |= small[1:, :] != small[:-1, :]
    arr = np.array(pv); arr[edge & (small >= 0)] = (40, 30, 24)
    pv = Image.fromarray(arr); d = ImageDraw.Draw(pv)
    try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 9)
    except Exception: font = None
    for p in provinces:
        x, y = p['c'][0] * sx_, p['c'][1] * sx_
        if p['kind'] in ('city', 'town'): d.ellipse([x - 2, y - 2, x + 2, y + 2], fill=(220, 40, 30))
        d.text((x + 3, y - 5), p['n'], fill=(255, 250, 230), font=font, stroke_width=1, stroke_fill=(20, 15, 10))
    os.makedirs(os.path.join(ROOT, 'data'), exist_ok=True)
    pv.save(os.path.join(ROOT, 'data', 'preview.png'))
    log('preview written')
