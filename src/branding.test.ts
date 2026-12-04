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

  it.each(['pt', 'en'] as const)(
    'includes the IP mark and brand palette in the %s social card',
    (locale) => {
      const card = readFileSync(
        `${publicDirectory}/social-card-${locale}.svg`,
        'utf8',
      );

      expect(card).toContain('translate(780 155) scale(5)');
      expect(card).toContain('M17.5 17h4v30h-4z');
      expect(card).not.toContain('>IP</text>');
      expect(card).toContain('#70bdff');
      expect(card).toContain('#3399ff');
    },
  );
});
