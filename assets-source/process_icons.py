"""
Detect, slice, decontaminate/remove white background, and export 36 glossy 3D icons,
contact sheet preview, brand favicons/PWA icons, OG image, and src/data/icons.js.
"""

from pathlib import Path
import json
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
SHEET_PATH = ROOT / "assets-source" / "icon-sheet.png"
SLICED_DIR = ROOT / "assets-source" / "sliced"
OUT_ICONS_DIR = ROOT / "public" / "icons"
PUBLIC_DIR = ROOT / "public"
CONTACT_SHEET_PATH = ROOT / "assets-source" / "preview-contact-sheet.png"
ICONS_JS_PATH = ROOT / "src" / "data" / "icons.js"

ICON_NAMES = [
    "logo-3d", "logo-flat", "logo-app-tile", "home", "about", "education",
    "skills", "projects", "trainings", "contact-mail", "phone", "location",
    "github", "linkedin", "external-link", "menu", "close", "scroll-down",
    "web-dev", "database", "tools", "iot", "responsive", "testing",
    "cybersecurity", "ai", "data-analytics", "network", "competition", "webinar",
    "project-cyims", "project-esp32", "code-camp", "career-growth", "secure-software", "calendar-check",
]


def find_bands(projection: np.ndarray, expected: int = 6):
    on = np.where(projection > 0)[0]
    if len(on) == 0:
        return []
    splits = np.where(np.diff(on) > 1)[0]
    bands = []
    start = on[0]
    for s in splits:
        bands.append((int(start), int(on[s])))
        start = on[s + 1]
    bands.append((int(start), int(on[-1])))

    # Merge smallest gaps if slight fragments split a row/col
    while len(bands) > expected:
        gaps = [(bands[i + 1][0] - bands[i][1], i) for i in range(len(bands) - 1)]
        _, idx = min(gaps)
        bands[idx] = (bands[idx][0], bands[idx + 1][1])
        bands.pop(idx + 1)
    return bands


def remove_white_bg_clean(rgb: np.ndarray) -> Image.Image:
    """
    Remove pure/near-white background and enclosed background holes while preserving
    all interior glossy highlights, and un-whiten anti-aliased edge pixels using
    nearest solid foreground color decontamination.
    """
    h, w, _ = rgb.shape
    # Pad by 4px white so exterior background is guaranteed connected around border
    pad = 4
    padded = np.full((h + pad * 2, w + pad * 2, 3), 255, dtype=np.uint8)
    padded[pad:-pad, pad:-pad] = rgb

    arr = padded.astype(np.float32)
    min_c = arr.min(axis=2)
    max_c = arr.max(axis=2)
    chroma = max_c - min_c
    dist_white = np.linalg.norm(254.0 - arr, axis=2)

    # Pure/near-white candidate background
    bg_cand = (min_c >= 240) & (chroma <= 14)

    # Label connected components of background candidates
    labeled, num_features = ndimage.label(bg_cand)
    border_labels = set()
    border_labels.update(np.unique(labeled[0, :]))
    border_labels.update(np.unique(labeled[-1, :]))
    border_labels.update(np.unique(labeled[:, 0]))
    border_labels.update(np.unique(labeled[:, -1]))
    border_labels.discard(0)

    # Component areas to distinguish enclosed background holes (>= 25 px) from tiny 1-10px specular highlights
    comp_sizes = np.bincount(labeled.ravel())
    is_bg = np.zeros_like(bg_cand, dtype=bool)
    for lbl in range(1, num_features + 1):
        if lbl in border_labels or comp_sizes[lbl] >= 25:
            is_bg[labeled == lbl] = True

    # Soft gray drop shadow removal: faint neutral gray (chroma <= 18, min_c >= 210) touching exterior
    faint_shadow = (min_c >= 210) & (chroma <= 18) & (~is_bg)
    shadow_touch = ndimage.binary_dilation(is_bg, iterations=6) & faint_shadow
    # Only drop the very faintest outer shadow pixels (min_c >= 224) to avoid eating ice-blue bevels
    outer_faint = shadow_touch & (min_c >= 224)
    is_bg = is_bg | outer_faint

    # Solid foreground interior (not background, and at least ~2px away from background or richly colored)
    dist_to_bg = ndimage.distance_transform_edt(~is_bg)
    solid_fg = (dist_to_bg >= 2.2) & (~is_bg)
    if not np.any(solid_fg):
        solid_fg = ~is_bg

    # Nearest solid foreground pixel indices for edge decontamination
    _, nearest_idx = ndimage.distance_transform_edt(~solid_fg, return_indices=True)
    fg_nearest = arr[nearest_idx[0], nearest_idx[1]]

    # Transition band: non-bg pixels within 2.4px of bg
    transition = (~is_bg) & (dist_to_bg < 2.4)

    alpha = np.where(is_bg, 0.0, 1.0)
    out_rgb = arr.copy()

    # For transition pixels, compute alpha along (fg_nearest -> white) and restore pure foreground color
    fg_vec = fg_nearest - 254.0
    fg_len = np.linalg.norm(fg_vec, axis=2)
    obs_len = dist_white

    safe_len = np.maximum(fg_len, 18.0)
    est_alpha = np.clip(obs_len / safe_len, 0.0, 1.0)
    # Apply smooth power curve slightly to eliminate thin pale halos without eroding edges
    est_alpha = np.clip(est_alpha ** 1.12, 0.0, 1.0)

    alpha = np.where(transition, est_alpha, alpha)
    # Decontaminate RGB in transition band where foreground is noticeably darker/bluer than white
    decontam_mask = transition & (fg_len > 22.0) & (est_alpha > 0.04)
    out_rgb[decontam_mask] = np.clip(
        fg_nearest[decontam_mask] * 0.85 + arr[decontam_mask] * 0.15,
        0,
        255,
    )

    # Trim outer 4px pad back
    out_rgb = out_rgb[pad:-pad, pad:-pad]
    alpha = alpha[pad:-pad, pad:-pad]

    rgba = np.dstack([out_rgb, np.clip(alpha * 255.0, 0, 255)]).astype(np.uint8)
    return Image.fromarray(rgba, mode="RGBA")


def center_on_square(im: Image.Image, size: int, padding_ratio: float = 0.08) -> Image.Image:
    bbox = im.getbbox()
    if not bbox:
        return Image.new("RGBA", (size, size), (0, 0, 0, 0))
    cropped = im.crop(bbox)
    cw, ch = cropped.size
    target_box = int(round(size * (1.0 - padding_ratio * 2.0)))
    scale = min(target_box / cw, target_box / ch)
    nw = max(1, int(round(cw * scale)))
    nh = max(1, int(round(ch * scale)))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ox = (size - nw) // 2
    oy = (size - nh) // 2
    canvas.paste(resized, (ox, oy), resized)
    return canvas


def load_font(size: int, bold: bool = False):
    candidates = (
        [
            "C:/Windows/Fonts/segoeuib.ttf",
            "C:/Windows/Fonts/arialbd.ttf",
            "C:/Windows/Fonts/calibrib.ttf",
        ]
        if bold
        else [
            "C:/Windows/Fonts/segoeui.ttf",
            "C:/Windows/Fonts/arial.ttf",
            "C:/Windows/Fonts/calibri.ttf",
        ]
    )
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def build_og_image(logo_3d_512: Image.Image):
    w, h = 1200, 630
    # Smooth vertical/radial navy-to-royal gradient
    yy, xx = np.mgrid[0:h, 0:w]
    nx = xx / w
    ny = yy / h
    # Radial glow near logo on right
    dist_glow = np.sqrt(((xx - 920) / 480.0) ** 2 + ((yy - 300) / 380.0) ** 2)
    glow = np.clip(1.0 - dist_glow, 0.0, 1.0) ** 1.7

    r = 15 + 23 * (1 - ny) * 0.4 + 27 * glow
    g = 8 + 56 * (1 - ny) * 0.45 + 36 * glow
    b = 75 + 64 * (1 - ny) * 0.65 + 165 * glow

    bg_arr = np.stack([np.clip(r, 0, 255), np.clip(g, 0, 255), np.clip(b, 0, 255)], axis=2).astype(np.uint8)
    og = Image.fromarray(bg_arr, mode="RGB").convert("RGBA")

    # Subtle grid/accent border
    draw = ImageDraw.Draw(og)
    draw.rounded_rectangle(
        [(28, 28), (w - 29, h - 29)],
        radius=28,
        outline=(160, 210, 231, 68),
        width=2,
    )

    # Paste 3D logo on the right side
    logo_resized = logo_3d_512.resize((350, 350), Image.Resampling.LANCZOS)
    og.paste(logo_resized, (790, 140), logo_resized)

    # Typography on the left
    f_eyebrow = load_font(22, bold=False)
    f_name = load_font(62, bold=True)
    f_role = load_font(30, bold=False)
    f_sub = load_font(22, bold=False)

    draw.text((88, 155), "PORTFOLIO  ·  2026", font=f_eyebrow, fill=(160, 210, 231, 235))
    draw.text((88, 210), "Clint Hazael", font=f_name, fill=(255, 255, 255, 255))
    draw.text((88, 282), "D. Tambacan", font=f_name, fill=(160, 210, 231, 255))
    draw.text((88, 375), "BSIT Student | Aspiring IT Professional", font=f_role, fill=(255, 255, 255, 235))
    draw.text((88, 430), "Northern Bukidnon State College  ·  Bukidnon, PH", font=f_sub, fill=(129, 177, 213, 225))

    og.convert("RGB").save(PUBLIC_DIR / "og-image.png", "PNG", optimize=True)


def build_brand_assets(logo_app_tile: Image.Image, logo_flat: Image.Image, logo_3d: Image.Image):
    # Favicon sizes from logo-app-tile
    tile_512 = center_on_square(logo_app_tile, 512, padding_ratio=0.04)
    tile_512.save(PUBLIC_DIR / "icon-512.png", "PNG", optimize=True)
    tile_192 = center_on_square(logo_app_tile, 192, padding_ratio=0.04)
    tile_192.save(PUBLIC_DIR / "icon-192.png", "PNG", optimize=True)
    tile_32 = center_on_square(logo_app_tile, 32, padding_ratio=0.02)
    tile_32.save(PUBLIC_DIR / "favicon-32.png", "PNG", optimize=True)

    # Multi-size favicon.ico (16, 32, 48)
    tile_512.save(
        PUBLIC_DIR / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
    )

    # apple-touch-icon.png (180x180, solid #0F084B background, no transparency)
    apple_bg = Image.new("RGBA", (180, 180), (15, 8, 75, 255))
    tile_apple = center_on_square(logo_app_tile, 180, padding_ratio=0.10)
    apple_bg.paste(tile_apple, (0, 0), tile_apple)
    apple_bg.convert("RGB").save(PUBLIC_DIR / "apple-touch-icon.png", "PNG", optimize=True)

    # site.webmanifest
    manifest = {
        "name": "Clint Hazael D. Tambacan | Portfolio",
        "short_name": "Clint Tambacan",
        "icons": [
            {"src": "/icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png"},
        ],
        "theme_color": "#0F084B",
        "background_color": "#0F084B",
        "display": "standalone",
    }
    (PUBLIC_DIR / "site.webmanifest").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    # 1200x630 Open Graph image
    logo_3d_512 = center_on_square(logo_3d, 512, padding_ratio=0.06)
    build_og_image(logo_3d_512)


def main():
    SLICED_DIR.mkdir(parents=True, exist_ok=True)
    OUT_ICONS_DIR.mkdir(parents=True, exist_ok=True)

    sheet = Image.open(SHEET_PATH).convert("RGB")
    arr = np.array(sheet)
    fg = (255 - arr).max(axis=2) > 12

    row_bands = find_bands(fg.sum(axis=1), expected=6)
    col_bands = find_bands(fg.sum(axis=0), expected=6)

    if len(row_bands) != 6 or len(col_bands) != 6:
        raise RuntimeError(f"Expected 6x6 bands, found {len(row_bands)}x{len(col_bands)}")

    detected_boxes = []
    for r_idx, (r0, r1) in enumerate(row_bands):
        for c_idx, (c0, c1) in enumerate(col_bands):
            cell_fg = fg[r0 : r1 + 1, c0 : c1 + 1]
            labeled, count = ndimage.label(cell_fg)
            if count == 0:
                raise RuntimeError(f"Empty cell at ({r_idx}, {c_idx})")
            sizes = np.bincount(labeled.ravel())
            valid_mask = np.zeros_like(cell_fg, dtype=bool)
            for lbl in range(1, count + 1):
                if sizes[lbl] >= 12:
                    valid_mask[labeled == lbl] = True
            if not np.any(valid_mask):
                raise RuntimeError(f"No valid components in cell ({r_idx}, {c_idx})")

            ys, xs = np.where(valid_mask)
            pad = 6
            y0 = max(0, r0 + int(ys.min()) - pad)
            y1 = min(arr.shape[0], r0 + int(ys.max()) + 1 + pad)
            x0 = max(0, c0 + int(xs.min()) - pad)
            x1 = min(arr.shape[1], c0 + int(xs.max()) + 1 + pad)
            detected_boxes.append((x0, y0, x1, y1))

    assert len(detected_boxes) == 36, f"Expected 36 icons, got {len(detected_boxes)}"

    cleaned_icons = {}
    for idx, (name, box) in enumerate(zip(ICON_NAMES, detected_boxes), start=1):
        crop_rgb = arr[box[1]:box[3], box[0]:box[2]]
        Image.fromarray(crop_rgb).save(SLICED_DIR / f"{name}.png", "PNG")

        clean_rgba = remove_white_bg_clean(crop_rgb)
        cleaned_icons[name] = clean_rgba

        img_512 = center_on_square(clean_rgba, 512, padding_ratio=0.08)
        img_128 = center_on_square(clean_rgba, 128, padding_ratio=0.08)

        img_512.save(OUT_ICONS_DIR / f"{name}-512.png", "PNG", optimize=True)
        img_128.save(OUT_ICONS_DIR / f"{name}-128.png", "PNG", optimize=True)
        img_512.save(OUT_ICONS_DIR / f"{name}-512.webp", "WEBP", quality=92, method=6)
        img_128.save(OUT_ICONS_DIR / f"{name}-128.webp", "WEBP", quality=92, method=6)

    # Contact sheet preview on deep navy cards so halo/edges are immediately obvious
    cols, rows = 6, 6
    cell_w, cell_h = 220, 235
    margin = 24
    sheet_w = cols * cell_w + margin * 2
    sheet_h = rows * cell_h + margin * 2
    preview = Image.new("RGB", (sheet_w, sheet_h), (15, 8, 75))
    draw = ImageDraw.Draw(preview)
    f_lbl = load_font(14, bold=True)

    for idx, name in enumerate(ICON_NAMES):
        r = idx // cols
        c = idx % cols
        x = margin + c * cell_w
        y = margin + r * cell_h
        draw.rounded_rectangle(
            [(x + 6, y + 6), (x + cell_w - 6, y + cell_h - 6)],
            radius=16,
            fill=(24, 38, 96),
            outline=(129, 177, 213),
            width=1,
        )
        icon_thumb = center_on_square(cleaned_icons[name], 150, padding_ratio=0.06)
        preview.paste(icon_thumb, (x + (cell_w - 150) // 2, y + 18), icon_thumb)
        label = f"{idx + 1}. {name}"
        draw.text((x + 14, y + cell_h - 32), label, font=f_lbl, fill=(225, 240, 255))

    preview.save(CONTACT_SHEET_PATH, "PNG", optimize=True)

    # Brand & site assets
    build_brand_assets(
        cleaned_icons["logo-app-tile"],
        cleaned_icons["logo-flat"],
        cleaned_icons["logo-3d"],
    )

    # Generate src/data/icons.js
    lines = [
        "/**",
        " * Auto-generated 3D icon registry (public/icons/).",
        " * Each entry provides 128px (small UI) and 512px (large display) WebP + PNG URLs.",
        " */",
        "",
        "export const ICONS = {",
    ]
    for name in ICON_NAMES:
        lines.append(f"  '{name}': {{")
        lines.append(f"    webp128: '/icons/{name}-128.webp',")
        lines.append(f"    png128: '/icons/{name}-128.png',")
        lines.append(f"    webp512: '/icons/{name}-512.webp',")
        lines.append(f"    png512: '/icons/{name}-512.png',")
        lines.append("  },")
    lines.append("};")
    lines.append("")
    lines.append("export function getIcon(name) {")
    lines.append("  return ICONS[name] || null;")
    lines.append("}")
    lines.append("")
    ICONS_JS_PATH.write_text("\n".join(lines), encoding="utf-8")

    print(f"SUCCESS: Sliced and exported {len(ICON_NAMES)} icons, contact sheet, brand assets, and icons.js.")


if __name__ == "__main__":
    main()
