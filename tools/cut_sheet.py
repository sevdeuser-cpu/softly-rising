"""Cut a 3x3 character pose sheet into separate transparent PNG busts.
Works with transparent sheets (uses alpha) or white ones (keys near-white reachable from the cell edge).
usage: python3 tools/cut_sheet.py <sheet> <outdir> <sign> <first_no>  -> lv_<sign><first_no..first_no+8>.png"""
import sys, numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
src, out, sign, n0 = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
img = Image.open(src).convert('RGBA'); A = np.asarray(img).astype(np.int16)
H, W, _ = A.shape
if (A[..., 3] < 10).mean() > .1: ink = A[..., 3] > 20
else:
    rgb = A[..., :3]; ink = ~((rgb.min(2) > 228) & ((rgb.max(2) - rgb.min(2)) < 22))
def cuts(axis, size):
    p = ink.sum(axis=axis).astype(float); sm = np.convolve(p, np.ones(7)/7, 'same'); res = []
    for f in (1/3, 2/3):
        a, b = int(size*(f-.13)), int(size*(f+.13)); res.append(a + int(np.argmin(sm[a:b])))
    return [0] + res + [size]
ys, xs = cuts(1, H), cuts(0, W); k = n0
for r in range(3):
    for c in range(3):
        y0, y1, x0, x1 = ys[r], ys[r+1], xs[c], xs[c+1]
        m = ink[y0:y1, x0:x1]
        if (A[..., 3] < 10).mean() <= .1:   # white sheet: background = white reachable from edges
            lab, _ = nd.label(~m); e = set(lab[0]) | set(lab[:, 0]) | set(lab[:, -1]); e.discard(0); m = ~np.isin(lab, list(e))
        lab, n = nd.label(m); sizes = nd.sum(m, lab, range(1, n+1)); big = int(np.argmax(sizes)) + 1
        keep = np.zeros_like(m)
        for i, sz in enumerate(sizes, 1):
            ys_, xs_ = np.where(lab == i)
            if i == big or (sz > .02*sizes.max() and ys_.min() > 2 and xs_.min() > 2 and xs_.max() < m.shape[1]-3): keep |= lab == i
        keep = nd.binary_fill_holes(keep) if (A[..., 3] < 10).mean() <= .1 else keep
        cell = Image.fromarray(A[y0:y1, x0:x1].astype(np.uint8), 'RGBA')
        alpha = np.asarray(cell)[..., 3] * keep if (A[..., 3] < 10).mean() > .1 else keep.astype(np.uint8)*255
        a = Image.fromarray(alpha.astype(np.uint8)); cell.putalpha(a)
        bb = a.getbbox(); cell = cell.crop(bb); w, h = cell.size
        Ht = int(h/.91); Wt = int(max(w+20, Ht*1.05)); can = Image.new('RGBA', (Wt, Ht)); can.paste(cell, ((Wt-w)//2, Ht-h), cell)
        can.save(f'{out}/lv_{sign}{k}.png'); k += 1
print(sign, 'rows', ys, 'cols', xs)
