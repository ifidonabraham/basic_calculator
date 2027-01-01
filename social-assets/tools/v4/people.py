"""Bake realistic people for the v4 videos from public-domain (CC0) MakeHuman data.
Usage: people.py cast.json OUTDIR      cast.json: {"ada": {"sex":"female","race":{"african":1},"age":26,"hair":"braid01","outfit":"female_casualsuit01",...}}
Writes OUTDIR/<name>.js (window.PEOPLE[name] = geometry + morphs). Data: npm package ara3d-data (only its CC0 files are read)."""
import base64, gzip, json, math, os, struct, subprocess, sys
import numpy as np
A = os.path.expanduser("~/bu/people-data/package/assets")
TY = {"Uint32Array": "<u4", "Uint8Array": "u1", "Float32Array": "<f4", "Uint16Array": "<u2", "Int16Array": "<i2"}


def setup():
    if os.path.isdir(A): return
    d = os.path.expanduser("~/bu/people-data"); os.makedirs(d, exist_ok=True)
    f = subprocess.check_output(["npm", "pack", "ara3d-data", "--silent"], cwd=d, text=True).strip().splitlines()[-1]
    subprocess.check_call(["tar", "xzf", f], cwd=d); os.remove(f"{d}/{f}")


def pack(f):
    b = gzip.open(f"{A}/{f}").read(); n = struct.unpack("<I", b[4:8])[0]; h = json.loads(b[8:8 + n]); o = 8 + n
    o = (o + 3) & ~3                                               # arrays start on a 4-byte boundary
    return h["meta"], {a["name"]: np.frombuffer(b, TY[a["type"]], a["length"], o + a["offset"]) for a in h["arrays"]}


class Data:
    def __init__(s):
        setup(); s.bm, s.b = pack("base.pack"); s.tm, s.t = pack("targets.pack"); s.cat = json.load(open(f"{A}/catalog.json")); s.P = s.b["positions"].reshape(-1, 3).astype(float)
    def delta(s, name):
        o, n, k = s.tm["targets"][name]; d = np.zeros_like(s.P); i = np.cumsum(s.t["idx"][o:o + n].astype(np.int64))      # stored as gaps
        for ax, c in enumerate("xyz"): d[i, ax] = np.cumsum(s.t[c + "lo"][o:o + n].astype(np.int64) | (s.t[c + "hi"][o:o + n].astype(np.int64) << 8)).astype(np.uint16).astype(np.int16) * k
        return d


def rot(ax, ay, az):
    ax, ay, az = map(math.radians, (ax, ay, az)); c, s = math.cos, math.sin
    X = np.array([[1, 0, 0], [0, c(ax), -s(ax)], [0, s(ax), c(ax)]]); Y = np.array([[c(ay), 0, s(ay)], [0, 1, 0], [-s(ay), 0, c(ay)]]); Z = np.array([[c(az), -s(az), 0], [s(az), c(az), 0], [0, 0, 1]])
    return Z @ Y @ X


def tris(face, uv, size, keep):
    out = []; o = 0
    for k in map(int, size):
        f, u = face[o:o + k], uv[o:o + k]; o += (4 if len(face) == 4 * len(size) else k)
        if not all(keep[v] for v in f[:k]): continue
        out.append(((f[0], u[0]), (f[1], u[1]), (f[2], u[2])))
        if k == 4 and f[3] != f[2] and f[3] != f[0]: out.append(((f[0], u[0]), (f[2], u[2]), (f[3], u[3])))
    return out


def build(tri, P, uvs, morphs):
    """split verts by uv, keep smooth normals across seams"""
    vi = {}; idx = []
    for t in tri:
        for c in t: idx.append(vi.setdefault((int(c[0]), int(c[1])), len(vi)))
    ks = list(vi); v = np.array([k[0] for k in ks]); u = np.array([k[1] for k in ks]); T = np.array([[c[0] for c in t] for t in tri])
    def nrm(Q):
        n = np.zeros_like(Q); f = np.cross(Q[T[:, 1]] - Q[T[:, 0]], Q[T[:, 2]] - Q[T[:, 0]])
        for i in range(3): np.add.at(n, T[:, i], f)
        return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-9)
    e = lambda a, t="<f4": base64.b64encode(np.asarray(a, t).tobytes()).decode(); N = nrm(P)
    return {"p": e(P[v]), "n": e(N[v]), "uv": e(uvs[u]), "i": e(idx, "<u4"), "m": {k: [e(d[v]), e((nrm(P + d) - N)[v])] for k, d in morphs.items() if np.abs(d[v]).max() > 1e-4}}


def axis(u, deg):
    """rotation about unit axis u as the (x, y, z) degrees that rot() takes"""
    u = u / np.linalg.norm(u); a = math.radians(deg); K = np.array([[0, -u[2], u[1]], [u[2], 0, -u[0]], [-u[1], u[0], 0]]); R = np.eye(3) + math.sin(a) * K + (1 - math.cos(a)) * K @ K
    return [math.degrees(q) for q in (math.atan2(R[2, 1], R[2, 2]), math.asin(-R[2, 0]), math.atan2(R[1, 0], R[0, 0]))]


def pose_hand(c, by, J):
    """"hand": {"curl": [knuckle, middle, tip], "spread": deg, "thumb": [in, bend, tip]} bends the right hand's fingers about their own axes"""
    h = c["hand"]; k = {i: J[by[f"finger{i}-1.R"]["head"]] for i in range(1, 6)}; w = J[by["wrist.R"]["head"]]; fwd = k[3] - w; across = k[2] - k[5]; n = np.cross(fwd, across); n /= np.linalg.norm(n); ps = c.setdefault("pose", {})
    c["_hand"] = {"wrist": w, "fwd": fwd / np.linalg.norm(fwd), "n": n, "arm": w - J[by["lowerarm01.R"]["head"]]}
    for i in range(2, 6):
        f = J[by[f"finger{i}-2.R"]["head"]] - k[i]; f /= np.linalg.norm(f); ax = np.cross(f, n)
        for j, d in enumerate(h["curl"]): ps[f"finger{i}-{j + 1}.R"] = axis(ax, d)
    t = J[by["finger1-2.R"]["head"]] - k[1]; t /= np.linalg.norm(t); a, b, e = h["thumb"]; ps["finger1-1.R"] = axis(fwd, a); ps["finger1-2.R"] = axis(np.cross(t, across), b); ps["finger1-3.R"] = axis(np.cross(t, across), e)


def person(D, name, c, out):
    P = D.P.copy(); age = c.get("age", 26); race = c.get("race", {"african": 1}); sex = c.get("sex", "female")
    aw = {"child": max(0, min(1, (25 - age) / 13.5))} if age < 25 else {"old": min(1, (age - 25) / 65)}; aw["young"] = 1 - sum(aw.values())
    for a, w in aw.items():
        if w <= 0: continue
        for r, q in race.items(): P += D.delta(f"macrodetails/{r}-{sex}-{a}") * w * q
        P += D.delta(f"macrodetails/universal-{sex}-{a}-averagemuscle-{c.get('build','average')}weight") * w
    for k, w in c.get("face", {}).items(): P += D.delta(k) * w
    ex = max(race, key=race.get); U = lambda k: D.delta(f"expression/units/{ex}/{k}")
    M = {"blinkL": U("eye-left-closure"), "blinkR": U("eye-right-closure"), "wideL": U("eye-left-opened-up"), "wideR": U("eye-right-opened-up"), "smile": U("mouth-corner-puller"), "open": U("mouth-open"),
         "browUp": U("eyebrows-left-up") + U("eyebrows-right-up"), "browDown": U("eyebrows-left-down") + U("eyebrows-right-down"), "browL": U("eyebrows-left-up"), "browIn": U("eyebrows-left-inner-up") + U("eyebrows-right-inner-up"), "sad": U("mouth-depression")}
    # pose the skeleton (rotations in degrees about world axes, parents first)
    J = {k: P[v].mean(0) for k, v in D.bm["joints"].items()}; mats = {}
    by = {b["name"]: b for b in D.bm["bones"]}
    if "hand" in c: pose_hand(c, by, J)
    def bone(n):
        if n not in by: return np.eye(4)
        if n not in mats:
            m = bone(by[n].get("parent")); r = c.get("pose", {}).get(n)
            if r: h = J[by[n]["head"]]; R = np.eye(4); R[:3, :3] = rot(*r); R[:3, 3] = h - R[:3, :3] @ h; m = m @ R
            mats[n] = m
        return mats[n]
    for n in by: bone(n)
    if c.get("pose"):
        S = np.array([mats[b["name"]] for b in D.bm["bones"]]); o = D.b["wOff"]; vid = np.repeat(np.arange(len(P)), np.diff(o)); B = np.zeros((len(P), 4, 4)); np.add.at(B, vid, S[D.b["wBone"]] * D.b["wVal"][:, None, None])
        B[B[:, 3, 3] < .01] = np.eye(4); B /= B[:, 3, 3][:, None, None]; P = np.einsum("nij,nj->ni", B[:, :3, :3], P) + B[:, :3, 3]; M = {k: np.einsum("nij,nj->ni", B[:, :3, :3], d) for k, d in M.items()}
    mats = {k: v.round(5).tolist() for k, v in mats.items() if k in ("wrist.R", "head", "wrist.L")}
    os.makedirs(out, exist_ok=True); parts = []; keep = np.ones(len(P), bool)
    def tex(f): return f"data:image/{'png' if f.endswith('png') else 'jpeg'};base64," + base64.b64encode(open(f"{A}/textures/{f}", "rb").read()).decode()   # inline: file:// images are blocked in WebGL
    def fit(f):
        m, a = pack(f); r = a["refs"].reshape(-1, 3); w = a["weights"].reshape(-1, 3); s = np.array([abs(P0[q[0], i] - P0[q[1], i]) / q[2] if q else 1. for i, q in enumerate(m.get("scale") or [None] * 3)])
        return m, a, (P[r] * w[..., None]).sum(1) + a["offsets"].reshape(-1, 3) * s, {k: (d[r] * w[..., None]).sum(1) for k, d in M.items()}
    P0 = P; todo = []
    def cat(k, i): return next(x for x in D.cat[k] if x["id"] == i)
    for kind, key in (("outfit", "outfits"), ("hair", "hair"), ("eyebrows", "eyebrows"), ("eyelashes", "eyelashes"), ("teeth", "teeth")):
        i = c.get(kind, {"eyebrows": "eyebrow001", "eyelashes": "eyelashes01", "teeth": "teeth_base"}.get(kind))
        if not i or i == "none": continue
        x = cat(key, i); m, a, Q, dm = fit(x["file"]); mt = x["material"]
        if kind == "hair": dm = {}                                  # the fringe must not move with the eyebrows
        if kind == "outfit": keep[a["deleteVerts"]] = False
        g = build(tris(a["faceVerts"], a["faceUVs"], a["faceSizes"], np.ones(len(Q), bool)), Q, a["uvs"].reshape(-1, 2), dm)
        t = mt.get("dye") if c.get(kind + "Dye") and mt.get("dye") else mt.get("solid") if c.get(kind + "Solid") and mt.get("solid") else mt["diffuse"]
        parts.append({"kind": kind, **g, "map": tex(t), "normal": tex(mt["normal"]) if mt.get("normal") else None, "color": c.get(kind + "Color", mt["color"]), "alpha": mt["alpha"]})
    nv = 13380                                                     # body only; the rest of the base mesh is helper geometry
    fv = D.b["faceVerts"].reshape(-1, 4); keep[nv:] = False; ok = keep.copy()
    lo = c.get("cropY"); ok &= (P[:, 1] > lo) if lo is not None else True
    if "_hand" in c:                                               # keep only the hand and forearm
        q = c.pop("_hand"); ln = np.linalg.norm(q["arm"]); ok &= ((P - q["wrist"]) @ (q["arm"] / ln) > -.62 * ln) & (P[:, 0] < 0) & (np.linalg.norm(P - q["wrist"], axis=1) < 3.2); parts = []; hand = {k: np.asarray(v).tolist() for k, v in q.items()}
    else: hand = None
    parts.insert(0, {"kind": "skin", **build(tris(D.b["faceVerts"], D.b["faceUVs"], np.full(len(fv), 4), ok), P, D.b["uvs"].reshape(-1, 2), M), "map": tex("skin_" + c["skin"] + ".jpg"), "color": c.get("skinTint", "#ffffff"), "alpha": "opaque"})
    m, a, Q, _ = fit("proxies/eyes_high-poly.pack"); T = tris(a["faceVerts"], a["faceUVs"], a["faceSizes"], np.ones(len(Q), bool)); eyes = []
    for s in (1, -1):
        tt = [t for t in T if Q[t[0][0], 0] * s > 0]; vs = np.unique([[x[0] for x in t] for t in tt]); ce = (Q[vs].max(0) + Q[vs].min(0)) / 2; eyes.append({"c": ce.tolist(), "r": float(np.ptp(Q[vs][:, 1]) / 2), **build(tt, Q - ce, a["uvs"].reshape(-1, 2), {})})
    d = {"parts": parts, "eyes": eyes, "hand": hand, "eyeMap": tex(f"eyes_{c.get('eyes','darkbrown')}.png"), "bones": mats, "wristR": J["wrist.R____head"].tolist(), "top": float(P[:nv][:, 1].max()), "size": P[:nv].min(0).tolist() + P[:nv].max(0).tolist()}
    open(f"{out}/{name}.js", "w").write(f"(window.PEOPLE??={{}})[{json.dumps(name)}]={json.dumps(d)};"); print(name, "tris", sum(len(p["i"]) * 3 // 4 // 12 for p in parts), "eyes", [np.round(e["c"], 2).tolist() for e in eyes], "size", np.round(d["size"], 2))


if __name__ == "__main__":
    D = Data(); cast = json.load(open(sys.argv[1]))
    for n in (sys.argv[3:] or cast): person(D, n, cast[n], sys.argv[2])
