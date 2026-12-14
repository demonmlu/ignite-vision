#!/usr/bin/env python3
"""Automated architecture, link, asset, and SEO/GEO verification gate."""
import json
import pathlib
import re
import sys

root_dir = pathlib.Path(__file__).resolve().parent.parent
config = json.loads((root_dir / "site.config.json").read_text(encoding="utf-8"))

errors = []


def check_exists(rel_path: str, context: str) -> None:
    clean = rel_path.split("?")[0].split("#")[0].strip()
    if not clean or re.match(r"^(https?:|mailto:|tel:|javascript:|data:)", clean, re.I):
        return
    target = (root_dir / clean).resolve()
    if not target.exists():
        errors.append(f"[MISSING] {clean} (referenced in {context})")


# 1. Verify root protocol files
for proto in ["robots.txt", "sitemap.xml", "llms.txt", "site.config.json", ".gitignore", "README.md"]:
    if not (root_dir / proto).exists():
        errors.append(f"[MISSING PROTOCOL FILE] {proto}")

# 2. Verify canonical HTML pages
for page in config["pages"]:
    file_path = root_dir / page["file"]
    if not file_path.exists():
        errors.append(f"[MISSING PAGE] {page['file']}")
        continue
    html = file_path.read_text(encoding="utf-8")

    for m in re.finditer(r'(?:href|src)=["\']([^"\']+)["\']', html):
        check_exists(m.group(1), page["file"])
    for m in re.finditer(r'url\(["\']?([^"\')]+)["\']?\)', html):
        check_exists(m.group(1), page["file"])

    if "mcp.figma.com" in html:
        errors.append(f"[DEBUG LEFTOVER] Figma capture script found in {page['file']}")

    if not re.search(r"<title>.+</title>", html, re.S):
        errors.append(f"[SEO] Missing <title> in {page['file']}")
    if not re.search(r'<meta\s+name=["\']description["\']', html, re.I):
        errors.append(f"[SEO] Missing meta description in {page['file']}")
    if not re.search(r'<link\s+rel=["\']canonical["\']', html, re.I):
        errors.append(f"[SEO] Missing canonical link in {page['file']}")
    if not re.search(r'property=["\']og:title["\']', html, re.I):
        errors.append(f"[SEO] Missing og:title in {page['file']}")
    if not re.search(r'name=["\']twitter:card["\']', html, re.I):
        errors.append(f"[SEO] Missing twitter:card in {page['file']}")
    if not re.search(r"<main\b", html, re.I):
        errors.append(f"[A11Y/SEO] Missing <main> landmark in {page['file']}")

    h1_count = len(re.findall(r"<h1\b", html, re.I))
    if h1_count != 1:
        errors.append(f"[SEO] Expected exactly 1 <h1> in {page['file']}, found {h1_count}")

    jsonld_blocks = re.findall(
        r'<script\s+type=["\']application/ld\+json["\'][^>]*>([\s\S]*?)</script>', html, re.I
    )
    if not jsonld_blocks:
        errors.append(f"[GEO] Missing JSON-LD structured data in {page['file']}")
    else:
        for block in jsonld_blocks:
            try:
                json.loads(block)
            except json.JSONDecodeError as exc:
                errors.append(f"[GEO] Invalid JSON-LD in {page['file']}: {exc}")

# 3. Verify CSS relative url() paths
for css_file in sorted((root_dir / "assets/css").rglob("*.css")):
    css = css_file.read_text(encoding="utf-8")
    for m in re.finditer(r'url\(["\']?([^"\')]+)["\']?\)', css):
        ref = m.group(1).strip()
        if re.match(r"^(https?:|data:)", ref, re.I):
            continue
        resolved = (css_file.parent / ref.split("?")[0]).resolve()
        if not resolved.exists():
            errors.append(f"[CSS MISSING ASSET] {ref} in {css_file.relative_to(root_dir)}")

# 4. Verify JS asset string references
for js_file in sorted((root_dir / "assets/js").rglob("*.js")):
    js = js_file.read_text(encoding="utf-8")
    for m in re.finditer(r"assets/[A-Za-z0-9_./-]+", js):
        check_exists(m.group(0), str(js_file.relative_to(root_dir)))

# 5. Verify no orphan files in assets/images, assets/icons, assets/fonts
all_code = "\n".join(
    p.read_text(encoding="utf-8", errors="ignore")
    for p in list(root_dir.glob("*.html"))
    + list((root_dir / "assets/css").rglob("*.css"))
    + list((root_dir / "assets/js").rglob("*.js"))
)
orphans = []
for sub in ["assets/images", "assets/icons", "assets/fonts"]:
    for asset in sorted((root_dir / sub).rglob("*")):
        if asset.is_file() and not asset.name.startswith("."):
            rel = asset.relative_to(root_dir).as_posix()
            if rel not in all_code and asset.name not in all_code:
                orphans.append(rel)
if orphans:
    errors.append(f"[ORPHAN ASSETS] {len(orphans)} unreferenced asset(s): {orphans[:5]}")

if errors:
    print(f"Verification FAILED with {len(errors)} error(s):")
    for err in errors:
        print(f"  - {err}")
    sys.exit(1)

print(
    f"Verification PASSED: {len(config['pages'])} canonical pages, 0 broken links, "
    "0 orphan assets, all SEO/GEO gates and JSON-LD valid."
)
