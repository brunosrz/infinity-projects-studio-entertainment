import { readFileSync } from 'node:fs';
import { cwd } from 'node:process';
import { describe, expect, it } from 'vitest';

const styles = readFileSync(`${cwd()}/src/styles.css`, 'utf8');

function colorToken(name: string) {
  const declaration = styles.match(new RegExp(`${name}:\\s*(#[\\da-fA-F]{6})`));
  if (!declaration) throw new Error(`Missing color token ${name}`);
  return declaration[1];
}

function luminance(hex: string) {
  const channels = [1, 3, 5].map(
    (offset) => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255,
  );
  const linear = channels.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}

function contrastRatio(foreground: string, background: string) {
  const values = [luminance(foreground), luminance(background)].sort(
    (a, b) => b - a,
  );
  return (values[0] + 0.05) / (values[1] + 0.05);
}

describe('contrast and text legibility', () => {
  it('keeps the primary button text at WCAG AA contrast in its default state', () => {
    const ratio = contrastRatio(colorToken('--page'), colorToken('--blue'));
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps the primary button text at WCAG AA contrast on hover', () => {
    const ratio = contrastRatio(
      colorToken('--page'),
      colorToken('--blue-hover'),
    );
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps normal text readable on the page and surface backgrounds', () => {
    const foreground = colorToken('--ink');
    const muted = colorToken('--muted');
    const subtle = colorToken('--subtle');

    for (const background of [
      colorToken('--page'),
      colorToken('--surface'),
      colorToken('--surface-raised'),
      colorToken('--card'),
    ]) {
      expect(contrastRatio(foreground, background)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(muted, background)).toBeGreaterThanOrEqual(4.5);
    }

    expect(contrastRatio(subtle, colorToken('--page'))).toBeGreaterThanOrEqual(
      4.5,
    );
    expect(
      contrastRatio(subtle, colorToken('--surface')),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps blue accent text readable on the header surface', () => {
    const accent = colorToken('--blue');
    expect(contrastRatio(accent, colorToken('--page'))).toBeGreaterThanOrEqual(
      4.5,
    );
    expect(
      contrastRatio(accent, colorToken('--surface')),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps the skip-link text readable on its bright focus background', () => {
    expect(
      contrastRatio(colorToken('--page'), colorToken('--blue')),
    ).toBeGreaterThanOrEqual(4.5);
  });
});
