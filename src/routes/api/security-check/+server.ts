import { lookup } from 'node:dns/promises';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import {
  evaluateHeaders,
  isPrivateOrReservedIp,
  normalizeAndValidateTarget
} from '$lib/security/header-check';

// Dynamic serverless endpoint: never prerender at build time.
export const prerender = false;

const RATE_LIMIT_MAX = 15;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_KEYS = 1000;
const MAX_REDIRECTS = 3;
const FETCH_TIMEOUT_MS = 6000;
const USER_AGENT = 'DevSafe-HeaderCheck/1.0 (+https://www.devsafe.cm/tools)';

const rateBuckets = new Map<string, number[]>();

function checkRateLimit(key: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (rateBuckets.get(key) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateBuckets.set(key, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  if (rateBuckets.size >= RATE_LIMIT_MAX_KEYS && !rateBuckets.has(key)) {
    const oldestKey = rateBuckets.keys().next().value;
    if (oldestKey !== undefined) rateBuckets.delete(oldestKey);
  }
  rateBuckets.set(key, recent);
  return { allowed: true, retryAfterSec: 0 };
}

function resolveClientKey(request: Request, getClientAddress: () => string): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  try {
    return getClientAddress() || 'unknown';
  } catch {
    return 'unknown';
  }
}

async function assertPublicDns(hostname: string): Promise<'ok' | 'dns_failed' | 'blocked_target'> {
  let addresses: { address: string }[];
  try {
    addresses = await lookup(hostname, { all: true, verbatim: true });
  } catch {
    return 'dns_failed';
  }
  if (!addresses.length) return 'dns_failed';
  for (const record of addresses) {
    if (isPrivateOrReservedIp(record.address)) {
      return 'blocked_target';
    }
  }
  return 'ok';
}

function headersToRecord(headers: Headers): Record<string, string> {
  const out: Record<string, string> = {};
  headers.forEach((value, key) => {
    out[key.toLowerCase()] = value;
  });
  return out;
}

function errorResponse(errorCode: string, status: number, extraHeaders?: Record<string, string>) {
  return json(
    { ok: false, errorCode },
    {
      status,
      headers: {
        'Cache-Control': 'no-store',
        ...extraHeaders
      }
    }
  );
}

export const POST: RequestHandler = async ({ request, getClientAddress }) => {
  const clientKey = resolveClientKey(request, getClientAddress);
  const limit = checkRateLimit(clientKey);
  if (!limit.allowed) {
    return errorResponse('rate_limited', 429, { 'Retry-After': String(limit.retryAfterSec) });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse('invalid_url', 400);
  }

  const rawUrl =
    body && typeof body === 'object' && 'url' in body && typeof (body as { url: unknown }).url === 'string'
      ? (body as { url: string }).url
      : '';

  const initial = normalizeAndValidateTarget(rawUrl);
  if (!initial.ok) {
    return errorResponse(initial.errorCode, 400);
  }

  let currentUrl = initial.url;
  const startedHttp = currentUrl.protocol === 'http:';
  let upgradedToHttps = false;
  let redirectCount = 0;

  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const dnsStatus = await assertPublicDns(currentUrl.hostname);
    if (dnsStatus === 'blocked_target') {
      return errorResponse('blocked_target', 400);
    }
    if (dnsStatus === 'dns_failed') {
      return errorResponse('dns_failed', 502);
    }

    let response: Response;
    try {
      response = await fetch(currentUrl.href, {
        method: 'HEAD',
        redirect: 'manual',
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        headers: { 'User-Agent': USER_AGENT }
      });

      if (response.status === 405 || response.status === 501) {
        response = await fetch(currentUrl.href, {
          method: 'GET',
          redirect: 'manual',
          signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
          headers: { 'User-Agent': USER_AGENT }
        });
        await response.body?.cancel();
      } else {
        await response.body?.cancel();
      }
    } catch (err) {
      const name = err instanceof Error ? err.name : '';
      if (name === 'TimeoutError' || name === 'AbortError') {
        return errorResponse('timeout', 504);
      }
      return errorResponse('unreachable', 502);
    }

    const isRedirect = response.status >= 300 && response.status < 400;
    const location = response.headers.get('location');
    if (isRedirect && location) {
      if (hop >= MAX_REDIRECTS) {
        return errorResponse('too_many_redirects', 502);
      }
      let nextCandidate: string;
      try {
        nextCandidate = new URL(location, currentUrl.href).href;
      } catch {
        return errorResponse('invalid_url', 502);
      }
      const nextValidated = normalizeAndValidateTarget(nextCandidate);
      if (!nextValidated.ok) {
        return errorResponse('blocked_target', 400);
      }
      if (startedHttp && nextValidated.url.protocol === 'https:') {
        upgradedToHttps = true;
      }
      currentUrl = nextValidated.url;
      redirectCount += 1;
      continue;
    }

    const result = evaluateHeaders({
      finalUrl: currentUrl.href,
      statusCode: response.status,
      redirectCount,
      upgradedToHttps,
      headers: headersToRecord(response.headers)
    });

    return json(
      { ok: true, result },
      {
        status: 200,
        headers: { 'Cache-Control': 'no-store' }
      }
    );
  }

  return errorResponse('too_many_redirects', 502);
};
