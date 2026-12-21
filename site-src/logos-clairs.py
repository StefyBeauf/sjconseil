# Version monochrome claire des logos de références (fond blanc opaque -> blanc sur transparent).
# Utilisation : python3 site-src/logos-clairs.py  puis  node site-src/build.mjs
import glob, os
from PIL import Image
dossier = os.path.join(os.path.dirname(__file__), "..", "site", "assets", "accueil")
for f in sorted(glob.glob(os.path.join(dossier, "logo-*.webp"))):
    if f.endswith("-clair.webp"):
        continue
    g = Image.open(f).convert("L")
    alpha = g.point(lambda v: max(0, min(255, int((255 - v - 6) * 1.12))))
    out = Image.new("RGBA", g.size, (247, 243, 236, 0))
    out.putalpha(alpha)
    out.save(f.replace(".webp", "-clair.webp"), "WEBP", lossless=True)
    print(os.path.basename(f))
