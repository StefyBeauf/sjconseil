# Prépare les images de l'accueil (photos, logos, portrait) à partir de docs/docs/.
# Utilisation : python3 site-src/images.py  puis  node site-src/build.mjs
import json, shutil, subprocess, tempfile, unicodedata
from pathlib import Path
from PIL import Image, ImageChops, ImageOps, ImageFilter, ImageStat

racine = Path(__file__).resolve().parent.parent
donnees = racine / "site-src" / "data"
sources = racine / "docs" / "docs"
sortie = racine / "site" / "assets" / "accueil"
sortie.mkdir(parents=True, exist_ok=True)

def ouvrir(chemin):
    if chemin.suffix.lower() == ".heic":
        with tempfile.TemporaryDirectory() as tmp:
            jpg = Path(tmp) / "photo.jpg"
            subprocess.run(["sips", "-s", "format", "jpeg", str(chemin), "--out", str(jpg)], check=True, capture_output=True)
            return ImageOps.exif_transpose(Image.open(jpg)).convert("RGB")
    return ImageOps.exif_transpose(Image.open(chemin)).convert("RGB")

def declinaisons(image, nom, largeurs):
    tailles = sorted({min(l, image.width) for l in largeurs})
    for l in tailles:
        h = round(image.height * l / image.width)
        reduite = image.resize((l, h), Image.LANCZOS)
        reduite.save(sortie / f"{nom}-{l}.avif", quality=58)
        reduite.save(sortie / f"{nom}-{l}.webp", quality=78, method=6)
    return {"largeurs": tailles, "l": tailles[-1], "h": round(image.height * tailles[-1] / image.width)}

def trouver(dossier, nom):
    """Retrouve un fichier quelle que soit la façon dont ses accents sont encodés (NFC ou NFD)."""
    cle = unicodedata.normalize("NFC", nom)
    return next(p for p in dossier.iterdir() if unicodedata.normalize("NFC", p.name) == cle)

shutil.rmtree(sortie)
sortie.mkdir()
manifeste = {"photos": {}, "logos": {}, "experiences": {}}

for f in sorted((sources / "experiences").glob("*.webp")):
    image = ouvrir(f)
    r, v, b = ImageStat.Stat(image.resize((64, 36))).median
    info = declinaisons(image, f"exp-{f.stem}", [640, 1100, 1672])
    info["teinte"] = "#%02x%02x%02x" % (int(r * 0.7), int(v * 0.7), int(b * 0.7))
    manifeste["experiences"][f.stem] = info

for p in json.loads((donnees / "gallery.json").read_text())["photos"]:
    manifeste["photos"][p["id"]] = declinaisons(ouvrir(trouver(sources / "photos-terrain", p["source"])), p["id"], [480, 800, 1400])

manifeste["portrait"] = declinaisons(ouvrir(sources / "logos" / "Photo Stephanie.png"), "portrait", [480, 800, 1024])

def ajuster(decor, banniere, ligne=684, portee=260):
    """Recale le décor sur le bas de la bannière : cadrage global, puis bloc par bloc, pour que les courbes se rejoignent."""
    l, h = decor.size
    haut = banniere.height - ligne
    cible = banniere.crop((0, ligne, l, banniere.height)).convert("L")

    def ecart(a, b):
        return ImageStat.Stat(ImageChops.difference(a, b)).mean[0]

    def cadrer(img, s, dx, dy):
        return img.transform((l, h), Image.AFFINE, (1 / s, 0, -dx / s, 0, 1 / s, -dy / s), Image.BICUBIC)

    def border(img, m):
        """Prolonge les bords : la déformation ne fait jamais apparaître de vide."""
        grand = Image.new(img.mode, (l + 2 * m, h + 2 * m))
        for bx, x, lx in ((0, 0, m), (None, m, l), (l - 1, m + l, m)):
            for by, y, ly in ((0, 0, m), (None, m, h), (h - 1, m + h, m)):
                boite = (0 if bx is None else bx, 0 if by is None else by, l if bx is None else bx + 1, h if by is None else by + 1)
                grand.paste(img.crop(boite).resize((lx, ly)), (x, y))
        return grand

    gris = decor.convert("L")
    zone = (24, 30, l - 24, haut)
    reduite = cible.crop(zone).reduce(2)
    _, s, dx, dy = min(
        (ecart(cadrer(gris, s, dx, dy).crop(zone).reduce(2), reduite), s, dx, dy)
        for s in (0.985, 0.99, 0.995, 1.0, 1.005, 1.01)
        for dx in range(-12, 13, 3)
        for dy in range(-12, 13, 3)
    )
    marge = 48
    grand = border(decor, marge)
    grand = grand.transform(grand.size, Image.AFFINE, (1 / s, 0, marge - (marge + dx) / s, 0, 1 / s, marge - (marge + dy) / s), Image.BICUBIC)
    decor = grand.crop((marge, marge, marge + l, marge + h))
    gris = decor.convert("L")

    contours = lambda im: im.filter(ImageFilter.FIND_EDGES)
    ce, ge = contours(cible), contours(gris)
    pas_x, pas_y, bl, bh = 44, 32, 110, 70
    xs = list(range(0, l, pas_x)) + [l]
    ys = list(range(0, h, pas_y)) + [h]
    lignes_fit = [y for y in ys if y <= haut]
    champ = {}
    for y in lignes_fit:
        for x in xs:
            x0, x1 = max(x - bl // 2, 2), min(x + bl // 2, l - 2)
            y0, y1 = max(min(y, haut - 12) - bh // 2, 2), min(min(y, haut - 12) + bh // 2, haut - 2)
            ref, refe = cible.crop((x0, y0, x1, y1)), ce.crop((x0, y0, x1, y1))
            poids = ImageStat.Stat(refe).mean[0]

            def cout(u, v):
                boite = (x0 + u, y0 + v, x1 + u, y1 + v)
                return ecart(ge.crop(boite), refe) * 2 + ecart(gris.crop(boite), ref) + 0.12 * (abs(u) + abs(v))

            _, u, v = min((cout(u, v), u, v) for u in range(-21, 22, 3) for v in range(-9, 10, 3))
            _, u, v = min((cout(u + a, v + b), u + a, v + b) for a in (-2, -1, 0, 1, 2) for b in (-2, -1, 0, 1, 2))
            champ[x, y] = (u, v, max(poids - 1.5, 0.05))

    for _ in range(3):
        lisse = {}
        for i, x in enumerate(xs):
            for j, y in enumerate(lignes_fit):
                vois = [champ[xs[a], lignes_fit[b]] for a in range(max(i - 1, 0), min(i + 2, len(xs))) for b in range(max(j - 1, 0), min(j + 2, len(lignes_fit)))]
                somme = sum(p for _, _, p in vois)
                lisse[x, y] = (sum(u * p for u, _, p in vois) / somme, sum(v * p for _, v, p in vois) / somme, champ[x, y][2])
        champ = lisse

    def decalage(x, y):
        u, v, _ = champ[x, min(y, lignes_fit[-1]) if y <= haut else lignes_fit[-1]]
        t = min(max((y - haut) / portee, 0), 1)
        k = 1 - t * t * (3 - 2 * t)
        return u * k, v * k

    maille = []
    for i in range(len(xs) - 1):
        for j in range(len(ys) - 1):
            x0, x1, y0, y1 = xs[i], xs[i + 1], ys[j], ys[j + 1]
            quad = []
            for x, y in ((x0, y0), (x0, y1), (x1, y1), (x1, y0)):
                u, v = decalage(x, y)
                quad += [x + u + marge, y + v + marge]
            maille.append(((x0, y0, x1, y1), quad))
    return border(decor, marge).transform((l, h), Image.MESH, maille, Image.BICUBIC)


galerie = ajuster(
    ouvrir(sources / "decors" / "galerie-3.webp").convert("RGB").resize((1672, 836), Image.LANCZOS),
    ouvrir(racine / "site" / "assets" / "fond-accueil.webp").convert("RGB"),
)
manifeste["decors"] = {
    "final": declinaisons(ouvrir(sources / "decors" / "final.webp"), "decor-final", [900, 1774]),
    "galerie": declinaisons(galerie, "decor-galerie", [900, 1672]),
}

for logo in json.loads((donnees / "references.json").read_text())["logos"]:
    src = sources / "logos" / logo["source"]
    nom = "logo-" + "".join(c for c in src.stem.lower().replace("logo", "") if c.isalnum())
    if src.suffix.lower() == ".svg":
        shutil.copyfile(src, sortie / f"{nom}.svg")
        manifeste["logos"][logo["source"]] = {"fichier": f"{nom}.svg", "l": 72, "h": 72}
        continue
    brut = Image.open(src).convert("RGBA")
    fond = Image.new("RGBA", brut.size, "white")
    fond.alpha_composite(brut)
    image = fond.convert("RGB")
    coin = Image.new("RGB", image.size, image.getpixel((0, 0)))
    zone = ImageChops.difference(image, coin).point(lambda v: 255 if v > 18 else 0).getbbox()
    if zone and image.getpixel((0, 0)) > (240, 240, 240):
        image = image.crop(zone)
    elif zone:
        marge = 18
        image = image.crop((zone[0] - marge, zone[1] - marge, zone[2] + marge, zone[3] + marge))
    image.thumbnail((440, 200), Image.LANCZOS)
    image.save(sortie / f"{nom}.webp", quality=90, method=6)
    manifeste["logos"][logo["source"]] = {"fichier": f"{nom}.webp", "l": image.width, "h": image.height}

(donnees / "images.json").write_text(json.dumps(manifeste, indent=2, ensure_ascii=False) + "\n")

# Même visuel que le premier écran, en plus léger.
ouvrir(racine / "site" / "assets" / "fond-accueil.webp").convert("RGB").save(racine / "site" / "assets" / "fond-accueil.avif", quality=78, speed=4)
