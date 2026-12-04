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
    eyebrow: str
    subtitle_lines: tuple[str, str]


COPY: dict[str, SocialCopy] = {
    "pt": {
        "locale": "PT-BR",
        "eyebrow": "ESTÚDIO INDEPENDENTE DE JOGOS",
        "subtitle_lines": (
            "Transformamos ideias em mundos, experiências e histórias que",
            "merecem ser exploradas.",
        ),
    },
    "en": {
        "locale": "EN",
        "eyebrow": "INDEPENDENT GAME DEVELOPMENT STUDIO",
        "subtitle_lines": (
            "We turn ideas into worlds, experiences and stories",
            "worth exploring.",
        ),
    },
}


def ip_glyph() -> str:
    return '''<path d="M17.5 17h4v30h-4z" fill="#70bdff"/>
  <path d="M27.5 17h4v3c1.7-2.1 4.1-3.2 7-3.2 5.7 0 9.4 4.4 9.4 10.1 0 5.8-3.8 10.1-9.5 10.1-3 0-5.4-1.2-7-3.5V47h-4V17Zm10.1 16.4c3.8 0 6.2-2.7 6.2-6.4s-2.4-6.4-6.2-6.4c-3.9 0-6.3 2.7-6.3 6.4s2.4 6.4 6.3 6.4Z" fill="#70bdff"/>'''


def social_card(locale: str, copy: SocialCopy) -> str:
    title = "IMAGINE. CREATE. EXPERIENCE."
    eyebrow = escape(copy["eyebrow"])
    subtitle_line_one, subtitle_line_two = (
        escape(line) for line in copy["subtitle_lines"]
    )
    description = escape(" ".join(copy["subtitle_lines"]))
    locale_label = escape(copy["locale"])
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-labelledby="title desc">
  <title id="title">Infinity Projects Studio Entertainment</title>
  <desc id="desc">{title} — {description}</desc>
  <defs>
    <linearGradient id="background" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#111113"/><stop offset=".58" stop-color="#121720"/><stop offset="1" stop-color="#111113"/>
    </linearGradient>
    <linearGradient id="titleBlue" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#00c9ff"/><stop offset="1" stop-color="#3399ff"/>
    </linearGradient>
    <radialGradient id="blue-haze"><stop offset="0" stop-color="#3399ff" stop-opacity=".1"/><stop offset="1" stop-color="#3399ff" stop-opacity="0"/></radialGradient>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#dbeafe" fill-opacity=".07"/></pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#background)"/>
  <rect width="1200" height="630" fill="url(#dots)"/>
  <circle cx="990" cy="312" r="365" fill="url(#blue-haze)"/>
  <rect x="24" y="24" width="1152" height="582" rx="24" fill="none" stroke="#29292e" stroke-width="2"/>
  <circle cx="947" cy="316" r="267" fill="none" stroke="#3399ff" stroke-opacity=".14" stroke-width="2"/>
  <circle cx="947" cy="316" r="207" fill="none" stroke="#3399ff" stroke-opacity=".18" stroke-width="2"/>
  <circle cx="947" cy="316" r="147" fill="none" stroke="#dbeafe" stroke-opacity=".09" stroke-width="2" stroke-dasharray="3 13"/>
  <circle cx="947" cy="316" r="106" fill="none" stroke="#3399ff" stroke-opacity=".22" stroke-width="2"/>
  <text x="947" y="371" text-anchor="middle" fill="#3399ff" fill-opacity=".11" font-family="Inter,Arial,sans-serif" font-size="164" font-weight="800" letter-spacing="8">IP</text>
  <circle cx="947" cy="49" r="4" fill="#3399ff"/><circle cx="1196" cy="316" r="4" fill="#70bdff"/><circle cx="698" cy="316" r="3" fill="#00c9ff"/>
  <path d="M947 49v38m249 229h-38M698 316h38" stroke="#3399ff" stroke-opacity=".26" stroke-dasharray="4 8"/>
  <text x="76" y="68" fill="#fafafa" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="800" letter-spacing="-.4">INFINITY</text>
  <text x="76" y="91" fill="#00c9ff" font-family="Inter,Arial,sans-serif" font-size="23" font-weight="800" letter-spacing="-.4">PROJECTS</text>
  <text x="77" y="108" fill="#9a9aa3" font-family="Inter,Arial,sans-serif" font-size="7" font-weight="600" letter-spacing="2.8">STUDIO ENTERTAINMENT</text>
  <circle cx="82" cy="155" r="4" fill="#00c9ff"/>
  <text x="96" y="159" fill="#70bdff" font-family="'DM Mono',monospace" font-size="11" letter-spacing="2.6">{eyebrow}</text>
  <text x="76" y="273" fill="#fafafa" font-family="'Barlow Condensed ExtraBold','Barlow Condensed',Impact,'Arial Narrow',sans-serif" font-size="93" font-weight="800" letter-spacing="-1.2">IMAGINE.</text>
  <text x="76" y="357" fill="url(#titleBlue)" font-family="'Barlow Condensed ExtraBold','Barlow Condensed',Impact,'Arial Narrow',sans-serif" font-size="93" font-weight="800" letter-spacing="-1.2">CREATE.</text>
  <text x="76" y="441" fill="#fafafa" font-family="'Barlow Condensed ExtraBold','Barlow Condensed',Impact,'Arial Narrow',sans-serif" font-size="93" font-weight="800" letter-spacing="-1.2">EXPERIENCE.</text>
  <text x="78" y="498" fill="#b2b2bc" font-family="Inter,Arial,sans-serif" font-size="17">{subtitle_line_one}</text>
  <text x="78" y="524" fill="#b2b2bc" font-family="Inter,Arial,sans-serif" font-size="17">{subtitle_line_two}</text>
  <path d="M78 558h78" stroke="#3399ff" stroke-width="3" stroke-linecap="round"/>
  <text x="1122" y="565" text-anchor="end" fill="#9a9aa3" font-family="'DM Mono',monospace" font-size="10" letter-spacing="2">{locale_label}</text>
</svg>
'''


def favicon() -> str:
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect x="7.5" y="7.5" width="49" height="49" rx="13" fill="#111113" stroke="#174b7e" />
  {ip_glyph()}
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
