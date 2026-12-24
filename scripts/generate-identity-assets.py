"""Génère les visuels d'identité technique (carte sociale et icône Apple).

Dépendance de génération uniquement : Pillow. Les fichiers produits sont statiques
et versionnés ; l'application n'a besoin d'aucune dépendance à l'exécution.
"""
from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
ASSETS.mkdir(parents=True, exist_ok=True)


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        Path("C:/Windows/Fonts/segoeuib.ttf" if bold else "C:/Windows/Fonts/segoeui.ttf"),
        Path("C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf"),
        Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"),
    ]
    for candidate in candidates:
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size)
    return ImageFont.load_default()


def make_social_card() -> None:
    width, height = 1200, 630
    image = Image.new("RGB", (width, height), "#080b18")
    pixels = image.load()
    for y in range(height):
        ratio = y / (height - 1)
        for x in range(width):
            glow = max(0.0, 1.0 - (((x - 820) / 520) ** 2 + ((y - 230) / 300) ** 2))
            warm = max(0.0, 1.0 - (((x - 210) / 460) ** 2 + ((y - 520) / 240) ** 2))
            pixels[x, y] = (
                int(8 + 18 * ratio + 40 * glow + 16 * warm),
                int(11 + 22 * ratio + 27 * glow + 10 * warm),
                int(24 + 36 * ratio + 44 * glow + 20 * warm),
            )

    garland = Image.new("RGBA", (width, height), (0, 0, 0, 0))
    draw = ImageDraw.Draw(garland)
    for cx, cy, radius, color in [
        (830, 230, 130, (242, 201, 130, 95)),
        (1010, 160, 80, (255, 228, 169, 80)),
        (180, 505, 150, (255, 133, 200, 60)),
    ]:
        for step in range(24, 0, -1):
            alpha = int(color[3] * (step / 24) ** 2)
            r = int(radius * step / 24)
            draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(*color[:3], alpha))
    garland = garland.filter(ImageFilter.GaussianBlur(14))
    image = Image.alpha_composite(image.convert("RGBA"), garland)

    draw = ImageDraw.Draw(image)
    draw.rectangle((72, 72, 78, 558), fill=(242, 201, 130, 255))
    draw.text((112, 86), "COUNTDOWN 2027", font=font(26, True), fill=(255, 228, 169, 255))
    draw.text((108, 150), "Happy New", font=font(108, True), fill=(248, 244, 237, 255))
    draw.text((104, 264), "Year", font=font(128, True), fill=(248, 244, 237, 255))
    draw.text((470, 264), "2027 !", font=font(128, True), fill=(255, 228, 169, 255))
    draw.text((112, 442), "Quatre scènes nocturnes, un compte à rebours.", font=font(30), fill=(230, 224, 214, 255))
    draw.text((112, 492), "Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00).", font=font(24), fill=(210, 205, 198, 255))

    image.convert("RGB").save(ASSETS / "social-card.png", optimize=True)


def make_apple_icon() -> None:
    size = 180
    image = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    draw.rounded_rectangle((0, 0, size - 1, size - 1), radius=38, fill=(8, 11, 24, 255))
    draw.rounded_rectangle((6, 6, size - 7, size - 7), radius=33, outline=(242, 201, 130, 180), width=2)
    draw.text((24, 40), "NY", font=font(64, True), fill=(248, 244, 237, 255))
    draw.text((24, 104), "2027", font=font(40, True), fill=(255, 228, 169, 255))
    image.save(ROOT / "apple-touch-icon.png", optimize=True)


if __name__ == "__main__":
    make_social_card()
    make_apple_icon()
    print("Generated assets/social-card.png and apple-touch-icon.png")
