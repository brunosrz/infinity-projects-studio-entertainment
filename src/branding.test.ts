import { readFileSync } from 'node:fs';
import { cwd } from 'node:process';
import { describe, expect, it } from 'vitest';

const publicDirectory = `${cwd()}/public`;

describe('Infinity Projects brand assets', () => {
  it('uses the same custom tile and vector style as brunosrz with the IP monogram', () => {
    const favicon = readFileSync(`${publicDirectory}/favicon.svg`, 'utf8');

    expect(favicon).toContain('viewBox="0 0 64 64"');
    expect(favicon).toContain('x="7.5" y="7.5" width="49" height="49" rx="13"');
    expect(favicon).toContain('stroke="#174b7e"');
    expect(favicon).toContain('M17.5 17h4v30h-4z');
    expect(favicon).toContain('M27.5 17h4v3c1.7-2.1 4.1-3.2 7-3.2');
    expect(favicon).not.toContain('<text');
  });

  it.each([
    ['pt', 'ESTÚDIO INDEPENDENTE DE JOGOS'],
    ['en', 'INDEPENDENT GAME DEVELOPMENT STUDIO'],
  ] as const)(
    'matches the current home hero in the %s social card',
    (locale, eyebrow) => {
      const card = readFileSync(
        `${publicDirectory}/social-card-${locale}.svg`,
        'utf8',
      );

      expect(card).toContain('IMAGINE.');
      expect(card).toContain('CREATE.');
      expect(card).toContain('EXPERIENCE.');
      expect(card).toContain(eyebrow);
      expect(card).toContain('INFINITY');
      expect(card).toContain('PROJECTS');
      expect(card).toContain("'Barlow Condensed'");
      expect(card).toContain('#00c9ff');
      expect(card).toContain('#3399ff');
      expect(card).not.toContain('CRIE.');
      expect(card).not.toContain('VIVA.');
    },
  );
});
