import { readFileSync } from 'node:fs';
import { cwd } from 'node:process';
import { describe, expect, it } from 'vitest';

const publicDirectory = `${cwd()}/public`;

describe('Infinity Projects brand assets', () => {
  it('uses the same 64-unit tile geometry and blue monogram as brunosrz', () => {
    const favicon = readFileSync(`${publicDirectory}/favicon.svg`, 'utf8');

    expect(favicon).toContain('viewBox="0 0 64 64"');
    expect(favicon).toContain('x="7.5" y="7.5" width="49" height="49" rx="13"');
    expect(favicon).toContain('stroke="#174b7e"');
    expect(favicon).toContain('font-family="monospace"');
    expect(favicon).toContain('>IP</text>');
  });

  it.each(['pt', 'en'] as const)(
    'includes the IP mark and brand palette in the %s social card',
    (locale) => {
      const card = readFileSync(
        `${publicDirectory}/social-card-${locale}.svg`,
        'utf8',
      );

      expect(card).toContain('font-family="monospace"');
      expect(card).toContain('>IP</text>');
      expect(card).toContain('#70bdff');
      expect(card).toContain('#3399ff');
    },
  );
});
