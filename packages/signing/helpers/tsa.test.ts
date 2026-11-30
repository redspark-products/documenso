import { describe, expect, it } from 'vitest';

import { parseTimestampAuthorityUrl } from './tsa';

describe('parseTimestampAuthorityUrl', () => {
  it('leaves a URL without credentials untouched and sends no headers', () => {
    expect(parseTimestampAuthorityUrl(' http://timestamp.digicert.com ')).toEqual({
      url: 'http://timestamp.digicert.com',
    });
  });

  it('moves URL credentials into a Basic Authorization header', () => {
    const result = parseTimestampAuthorityUrl('https://user%40corp:p%3Ass%2Cw@act.example.com.br/tsa?x=1');

    expect(result.url).toBe('https://act.example.com.br/tsa?x=1');
    expect(result.headers).toEqual({
      Authorization: `Basic ${Buffer.from('user@corp:p:ss,w').toString('base64')}`,
    });
  });
});
