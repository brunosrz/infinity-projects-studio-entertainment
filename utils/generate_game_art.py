#!/usr/bin/env python3
"""Generate SVG game artwork by composing the original game art with vectors."""

from __future__ import annotations

from base64 import b64encode
from html import escape
from pathlib import Path
import subprocess
from typing import TypedDict


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
OUTPUT = PUBLIC / "game-art"


class Artwork(TypedDict):
    title: str
    eyebrow_pt: str
    eyebrow_en: str
    source: str
    mime: str
    accent: str
    detail_pt: str
    detail_en: str


ARTWORKS: dict[str, Artwork] = {
    "leave-this-place": {
        "title": "LEAVE THIS PLACE",
        "eyebrow_pt": "INFINITY PROJECTS / JOGO 001",
        "eyebrow_en": "INFINITY PROJECTS / GAME 001",
        "source": "images/leave-this-place-original.jpg",
        "mime": "image/jpeg",
        "accent": "#3399ff",
        "detail_pt": "ROTA DE FUGA",
        "detail_en": "ESCAPE ROUTE",
    },
    "tank": {
        "title": "TANK",
        "eyebrow_pt": "INFINITY PROJECTS ORIGINAL",
        "eyebrow_en": "INFINITY PROJECTS ORIGINAL",
        "source": "images/tank-title-screen.png",
        "mime": "image/png",
        "accent": "#00c9ff",
        "detail_pt": "ALVO DO NÚCLEO",
        "detail_en": "CORE TARGET",
    },
}


def game_art(name: str, config: Artwork, locale: str) -> str:
    title = escape(config["title"])
    eyebrow = escape(config[f"eyebrow_{locale}"])
    detail = escape(config[f"detail_{locale}"])
    accent = config["accent"]
    image_path = PUBLIC / config["source"]
    encoded_image = b64encode(image_path.read_bytes()).decode("ascii")
    image_uri = f"data:{config['mime']};base64,{encoded_image}"

    if name == "leave-this-place":
        mission_marks = '''<path d="M168 500h172l42-42h123" fill="none" stroke="#3399ff" stroke-opacity=".68" stroke-width="2" stroke-dasharray="5 8"/>
  <circle cx="168" cy="500" r="7" fill="#00c9ff"/><circle cx="505" cy="458" r="7" fill="#3399ff"/>
  <path d="M505 446v24m-12-12h24" stroke="#fafafa" stroke-width="2" stroke-linecap="round"/>'''
    else:
        mission_marks = '''<circle cx="600" cy="320" r="78" fill="none" stroke="#00c9ff" stroke-opacity=".82" stroke-width="2" stroke-dasharray="4 8"/>
  <circle cx="600" cy="320" r="48" fill="none" stroke="#70bdff" stroke-opacity=".8" stroke-width="2"/>
  <path d="M600 224v32m0 128v32m-96-96h32m128 0h32" stroke="#00c9ff" stroke-width="2" stroke-linecap="round"/>
  <circle cx="600" cy="320" r="5" fill="#00c9ff"/>'''

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="900" height="640" viewBox="0 0 900 640" role="img" aria-labelledby="title description">
  <title id="title">{title} — Infinity Projects</title>
  <desc id="description">{escape('Arte original do jogo em uma composição visual da Infinity Projects.' if locale == 'pt' else 'Original game artwork in a visual composition by Infinity Projects.')}</desc>
  <defs>
    <linearGradient id="backdrop" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#10151e"/><stop offset="1" stop-color="#17181e"/></linearGradient>
    <radialGradient id="halo"><stop stop-color="{accent}" stop-opacity=".17"/><stop offset="1" stop-color="{accent}" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" fill="none" stroke="#dbeafe" stroke-opacity=".045"/></pattern>
    <clipPath id="art-frame"><rect x="120" y="116" width="660" height="372" rx="18"/></clipPath>
    <linearGradient id="image-shade" x1="0" y1="0" x2="0" y2="1"><stop offset=".52" stop-color="#0b0c10" stop-opacity="0"/><stop offset="1" stop-color="#0b0c10" stop-opacity=".9"/></linearGradient>
  </defs>
  <rect width="900" height="640" rx="30" fill="url(#backdrop)"/>
  <rect width="900" height="640" rx="30" fill="url(#grid)"/>
  <circle cx="640" cy="305" r="310" fill="url(#halo)"/>
  <circle cx="450" cy="320" r="274" fill="none" stroke="{accent}" stroke-opacity=".22" stroke-width="2"/>
  <circle cx="450" cy="320" r="238" fill="none" stroke="#dbeafe" stroke-opacity=".12" stroke-dasharray="3 12"/>
  <rect x="100" y="96" width="700" height="412" rx="24" fill="#101115" stroke="#333842" stroke-width="2"/>
  <g clip-path="url(#art-frame)">
    <image href="{image_uri}" x="120" y="116" width="660" height="372" preserveAspectRatio="xMidYMid meet"/>
    <rect x="120" y="116" width="660" height="372" fill="url(#image-shade)"/>
    {mission_marks}
  </g>
  <rect x="120" y="116" width="660" height="372" rx="18" fill="none" stroke="#ffffff" stroke-opacity=".12" stroke-width="2"/>
  <text x="142" y="70" fill="{accent}" font-family="Inter,Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="3">{eyebrow}</text>
  <text x="145" y="455" fill="#fafafa" font-family="Inter,Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">{detail}</text>
  <text x="120" y="564" fill="#fafafa" font-family="Inter,Arial,sans-serif" font-size="25" font-weight="800" letter-spacing="1">{title}</text>
  <path d="M120 588h128" stroke="{accent}" stroke-width="3" stroke-linecap="round"/>
  <circle cx="782" cy="84" r="5" fill="{accent}"/><circle cx="825" cy="320" r="4" fill="#70bdff"/>
  <path d="M782 84v38m43 198h-34" stroke="{accent}" stroke-opacity=".4" stroke-dasharray="4 7"/>
</svg>
'''


def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for name, config in ARTWORKS.items():
        for locale in ("pt", "en"):
            source = OUTPUT / f"{name}-{locale}.svg"
            source.write_text(game_art(name, config, locale), encoding="utf-8")
            subprocess.run(
                [
                    "rsvg-convert",
                    "--format=png",
                    "--width=1800",
                    "--height=1280",
                    f"--output={OUTPUT / f'{name}-{locale}.png'}",
                    str(source),
                ],
                check=True,
            )


if __name__ == "__main__":
    main()
