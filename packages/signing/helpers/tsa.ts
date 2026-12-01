import { NEXT_PRIVATE_SIGNING_TIMESTAMP_AUTHORITY } from '@documenso/lib/constants/app';
import { HttpTimestampAuthority } from '@libpdf/core';
import { once } from 'remeda';

export type ParsedTimestampAuthorityUrl = {
  url: string;
  headers?: Record<string, string>;
};

/**
 * Accepts `https://user:pass@host/path` so authenticated TSAs (e.g. ICP-Brasil ACTs)
 * fit in the same comma-separated env var. `fetch` rejects URLs that carry
 * credentials, so they are moved into a Basic `Authorization` header.
 */
export const parseTimestampAuthorityUrl = (rawUrl: string): ParsedTimestampAuthorityUrl => {
  const trimmedUrl = rawUrl.trim();
  const url = new URL(trimmedUrl);

  if (!url.username && !url.password) {
    return { url: trimmedUrl };
  }

  const username = decodeURIComponent(url.username);
  const password = decodeURIComponent(url.password);

  url.username = '';
  url.password = '';

  const credentials = Buffer.from(`${username}:${password}`, 'utf8').toString('base64');

  return {
    url: url.toString(),
    headers: { Authorization: `Basic ${credentials}` },
  };
};

const setupTimestampAuthorities = once(() => {
  const timestampAuthority = NEXT_PRIVATE_SIGNING_TIMESTAMP_AUTHORITY();

  if (!timestampAuthority) {
    return null;
  }

  const timestampAuthorities = timestampAuthority
    .trim()
    .split(',')
    .map((url) => url.trim())
    .filter(Boolean)
    .map((rawUrl) => {
      const { url, headers } = parseTimestampAuthorityUrl(rawUrl);

      return new HttpTimestampAuthority(url, { headers });
    });

  return timestampAuthorities;
});

export const getTimestampAuthority = () => {
  const authorities = setupTimestampAuthorities();

  if (!authorities) {
    return null;
  }

  // Pick a random authority
  return authorities[Math.floor(Math.random() * authorities.length)];
};
