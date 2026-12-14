#!/usr/bin/env python3
"""Generates robots.txt and sitemap.xml from site.config.json."""
import datetime
import json
import pathlib

root_dir = pathlib.Path(__file__).resolve().parent.parent
config = json.loads((root_dir / "site.config.json").read_text(encoding="utf-8"))

domain = config["site"]["domain"].rstrip("/")
locales = config["site"]["locales"]
default_locale = config["site"]["defaultLocale"]
lastmod = datetime.date.today().isoformat()

# 1. Generate robots.txt
robots_lines = [
    "# Search & AI Crawler Policy — generated from site.config.json",
    "User-agent: *",
    "Allow: /",
    "Disallow: /scripts/",
    "",
]
for bot in config["seo"].get("allowAiCrawlers", []):
    robots_lines.extend([f"User-agent: {bot}", "Allow: /", ""])
robots_lines.extend([f"Sitemap: {domain}/sitemap.xml", ""])
(root_dir / "robots.txt").write_text("\n".join(robots_lines), encoding="utf-8")

# 2. Generate sitemap.xml with xhtml:link hreflang alternates
url_entries = []
for page in config["pages"]:
    loc = f"{domain}{page['path']}"
    alternates = []
    for lang in locales:
        href = loc if lang == default_locale else f"{loc}?lang={lang}"
        alternates.append(f'    <xhtml:link rel="alternate" hreflang="{lang}" href="{href}" />')
    alternates.append(f'    <xhtml:link rel="alternate" hreflang="x-default" href="{loc}" />')
    url_entries.append(
        "\n".join([
            "  <url>",
            f"    <loc>{loc}</loc>",
            f"    <lastmod>{lastmod}</lastmod>",
            f"    <changefreq>{page['changefreq']}</changefreq>",
            f"    <priority>{page['priority']}</priority>",
            *alternates,
            "  </url>",
        ])
    )

sitemap_xml = "\n".join([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    *url_entries,
    "</urlset>",
    "",
])
(root_dir / "sitemap.xml").write_text(sitemap_xml, encoding="utf-8")
print(f"Generated robots.txt and sitemap.xml ({len(config['pages'])} canonical URLs, {len(locales)} locales).")
