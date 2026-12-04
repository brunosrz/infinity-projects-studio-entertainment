#!/usr/bin/env python3
"""Generate Infinity Projects social cards and favicon files from SVG sources."""

from __future__ import annotations

from html import escape
from pathlib import Path
import struct
import subprocess
from typing import TypedDict


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"


class SocialCopy(TypedDict):
    locale: str
    title_lines: tuple[str, str]
    subtitle: str
    eyebrow: str
    footer: str


COPY: dict[str, SocialCopy] = {
    "pt": {
        "locale": "PT-BR",
        "title_lines": ("IMAGINE. CRIE.", "VIVA."),
        "subtitle": "Jogos e experiências criados pela Infinity Projects.",
        "eyebrow": "STUDIO ENTERTAINMENT",
        "footer": "JOGOS INDEPENDENTES · IDEIAS SEM LIMITES",
    },
    "en": {
        "locale": "EN",
        "title_lines": ("IMAGINE. CREATE.", "EXPERIENCE."),
        "subtitle": "Games and interactive experiences by Infinity Projects.",
        "eyebrow": "STUDIO ENTERTAINMENT",
        "footer": "INDEPENDENT GAMES · IDEAS WITHOUT LIMITS",
    },
}


def social_card(locale: str, copy: SocialCopy) -> str:
    title_line_one, title_line_two = (escape(line) for line in copy["title_lines"])
    title = f"{title_line_one} {title_line_two}"
    subtitle = escape(copy["subtitle"])
    eyebrow = escape(copy["eyebrow"])
    footer = escape(copy["footer"])
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-labelledby="title desc">
  <title id="title">Infinity Projects Studio Entertainment</title>
  <desc id="desc">{title} {subtitle}</desc>
  <defs>
    <linearGradient id="background" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#111113"/><stop offset="1" stop-color="#18181b"/>
    </linearGradient>
    <linearGradient id="brandBlue" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#70bdff"/><stop offset="1" stop-color="#3399ff"/>
    </linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#3399ff" stop-opacity=".16"/><stop offset="1" stop-color="#3399ff" stop-opacity="0"/></radialGradient>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#fafafa" fill-opacity=".12"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#background)"/>
  <rect width="1200" height="630" fill="url(#dots)"/>
  <circle cx="920" cy="315" r="365" fill="url(#glow)"/>
  <rect x="28" y="28" width="1144" height="574" rx="22" fill="none" stroke="#29292e" stroke-width="2"/>
  <circle cx="940" cy="315" r="205" fill="#111113" fill-opacity=".32" stroke="#3399ff" stroke-opacity=".28" stroke-width="2"/>
  <circle cx="940" cy="315" r="172" fill="none" stroke="#a1a1aa" stroke-opacity=".15" stroke-width="2" stroke-dasharray="3 12"/>
  <rect x="780" y="155" width="320" height="320" rx="65" fill="#111113" stroke="#174b7e" stroke-width="2"/>
  <path transform="translate(780 155) scale(5)" d="M18 16h7.5v3h-2v26h2v3H18v-3h2V19h-2zm11 0h8c7 0 11 4.6 11 11s-4 11-11 11h-3.8v10H29V16zm4.2 4v14h3.5c4.3 0 6.8-2.2 6.8-7s-2.5-7-6.8-7h-3.5z" fill="#70bdff"/>
  <circle cx="940" cy="83" r="6" fill="#3399ff"/><circle cx="1152" cy="315" r="5" fill="#70bdff"/><circle cx="728" cy="315" r="5" fill="#3399ff"/>
  <path d="M940 83v27m212 205h-27M728 315h27" stroke="#3399ff" stroke-opacity=".38" stroke-dasharray="4 7"/>
  <text x="82" y="125" fill="#70bdff" font-family="Inter,Arial,sans-serif" font-size="15" font-weight="700" letter-spacing="4">INFINITY PROJECTS</text>
  <text x="82" y="153" fill="#9a9aa3" font-family="Inter,Arial,sans-serif" font-size="11" letter-spacing="4">{eyebrow}</text>
  <text x="78" y="248" fill="#fafafa" font-family="Inter,Arial,sans-serif" font-size="54" font-weight="800" letter-spacing="-2">{title_line_one}</text>
  <text x="78" y="310" fill="#70bdff" font-family="Inter,Arial,sans-serif" font-size="54" font-weight="800" letter-spacing="-2">{title_line_two}</text>
  <rect x="82" y="342" width="88" height="4" rx="2" fill="#3399ff"/>
  <text x="82" y="398" fill="#a1a1aa" font-family="Inter,Arial,sans-serif" font-size="21">{subtitle}</text>
  <text x="82" y="546" fill="#9a9aa3" font-family="monospace" font-size="12" letter-spacing="2">{footer}</text>
  <text x="1118" y="546" text-anchor="end" fill="#70bdff" font-family="monospace" font-size="12" letter-spacing="2">{copy['locale']}</text>
</svg>
'''


def favicon() -> str:
    return '''<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 64 64" role="img" aria-labelledby="title">
  <title id="title">Infinity Projects</title>
  <rect x="7.5" y="7.5" width="49" height="49" rx="13" fill="#111113" stroke="#174b7e"/>
  <path d="M18 16h7.5v3h-2v26h2v3H18v-3h2V19h-2zm11 0h8c7 0 11 4.6 11 11s-4 11-11 11h-3.8v10H29V16zm4.2 4v14h3.5c4.3 0 6.8-2.2 6.8-7s-2.5-7-6.8-7h-3.5z" fill="#70bdff"/>
</svg>
'''


def render_png(svg_path: Path, output_path: Path, size: int | None = None) -> None:
    command = ["rsvg-convert", "--format=png"]
    if size is None:
        command.extend(["--width=1200", "--height=630"])
    else:
        command.extend([f"--width={size}", f"--height={size}"])
    command.extend([f"--output={output_path}", str(svg_path)])
    subprocess.run(command, check=True)


def make_ico() -> None:
    images = [(size, (PUBLIC / f"favicon-{size}x{size}.png").read_bytes()) for size in (16, 32, 48)]
    offset = 6 + 16 * len(images)
    entries: list[bytes] = []
    for size, data in images:
        entries.append(struct.pack("<BBBBHHII", size, size, 0, 0, 1, 32, len(data), offset))
        offset += len(data)
    content = struct.pack("<HHH", 0, 1, len(images)) + b"".join(entries)
    content += b"".join(data for _, data in images)
    (PUBLIC / "favicon.ico").write_bytes(content)


def main() -> None:
    PUBLIC.mkdir(exist_ok=True)
    for locale, copy in COPY.items():
        source = PUBLIC / f"social-card-{locale}.svg"
        source.write_text(social_card(locale, copy), encoding="utf-8")
        render_png(source, PUBLIC / f"social-card-{locale}.png")

    icon = PUBLIC / "favicon.svg"
    icon.write_text(favicon(), encoding="utf-8")
    for size in (16, 32, 48, 180, 192, 512):
        output = "apple-touch-icon.png" if size == 180 else f"favicon-{size}x{size}.png"
        render_png(icon, PUBLIC / output, size)
    make_ico()


if __name__ == "__main__":
    main()
