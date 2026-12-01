import { describe, expect, it } from 'vitest';

import { extractLocaleData } from './i18n';

const detect = (acceptLanguage: string) =>
  extractLocaleData({ headers: new Headers({ 'accept-language': acceptLanguage }) }).lang;

describe('extractLocaleData', () => {
  it('detects pt-BR from a typical Brazilian browser header', () => {
    expect(detect('pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7')).toBe('pt-BR');
  });

  it('maps a bare language to its region-tagged supported code', () => {
    expect(detect('pt')).toBe('pt-BR');
  });

  it('ignores whitespace and q-factors when picking the first supported language', () => {
    expect(detect('xx-YY, fr-CA;q=0.9, en;q=0.5')).toBe('fr');
  });

  it('falls back to English when nothing is supported', () => {
    expect(detect('xx-YY')).toBe('en');
  });
});
