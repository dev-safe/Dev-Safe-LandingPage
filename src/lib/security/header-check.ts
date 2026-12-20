export type CheckId =
  | 'https'
  | 'hsts'
  | 'csp'
  | 'clickjacking'
  | 'nosniff'
  | 'referrer'
  | 'permissions'
  | 'fingerprint';

export type CheckStatus = 'pass' | 'warn' | 'fail';
export type Grade = 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';

export type HeaderCheckItem = {
  id: CheckId;
  status: CheckStatus;
  score: number;
  maxScore: number;
  value: string | null;
  detailCode: string;
};

export type EvaluationInput = {
  finalUrl: string;
  statusCode: number;
  redirectCount: number;
  upgradedToHttps: boolean;
  headers: Record<string, string>;
};

export type EvaluationResult = {
  finalUrl: string;
  hostname: string;
  statusCode: number;
  redirectCount: number;
  upgradedToHttps: boolean;
  score: number;
  maxScore: number;
  grade: Grade;
  checks: HeaderCheckItem[];
};

const MAX_URL_LENGTH = 512;
const MAX_HEADER_VALUE_LENGTH = 240;

const BLOCKED_HOSTNAMES = new Set(['localhost', 'ip6-localhost', 'ip6-loopback']);
const BLOCKED_SUFFIXES = ['.localhost', '.local', '.internal', '.home.arpa', '.localdomain'];
const IPV4_LITERAL_RE = /^(\d{1,3}\.){3}\d{1,3}$/;
const DNS_LABEL_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

export function truncateHeader(value: string | undefined | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.length > MAX_HEADER_VALUE_LENGTH
    ? `${trimmed.slice(0, MAX_HEADER_VALUE_LENGTH - 1)}…`
    : trimmed;
}

function parseIpv4Octets(ip: string): number[] | null {
  if (!IPV4_LITERAL_RE.test(ip)) return null;
  const parts = ip.split('.').map((p) => Number.parseInt(p, 10));
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return null;
  }
  return parts;
}

function expandIpv6(ip: string): number[] | null {
  const clean = ip.split('%')[0]?.toLowerCase();
  if (!clean || !clean.includes(':')) return null;

  // Handle trailing dotted-quad IPv4 (e.g. ::ffff:127.0.0.1)
  let working = clean;
  const lastColon = working.lastIndexOf(':');
  const tail = working.slice(lastColon + 1);
  if (tail.includes('.')) {
    const octets = parseIpv4Octets(tail);
    if (!octets) return null;
    const hi = ((octets[0] << 8) | octets[1]).toString(16);
    const lo = ((octets[2] << 8) | octets[3]).toString(16);
    working = `${working.slice(0, lastColon)}:${hi}:${lo}`;
  }

  const sides = working.split('::');
  if (sides.length > 2) return null;

  const parseGroups = (segment: string) => (segment ? segment.split(':') : []);
  const left = parseGroups(sides[0] ?? '');
  const right = sides.length === 2 ? parseGroups(sides[1] ?? '') : [];

  const total = left.length + right.length;
  if (sides.length === 1 && total !== 8) return null;
  if (sides.length === 2 && total >= 8) return null;

  const zeros = sides.length === 2 ? new Array<string>(8 - total).fill('0') : [];
  const groups = [...left, ...zeros, ...right];
  if (groups.length !== 8) return null;

  const parsed: number[] = [];
  for (const g of groups) {
    if (!/^[0-9a-f]{1,4}$/.test(g)) return null;
    parsed.push(Number.parseInt(g, 16));
  }
  return parsed;
}

function isPrivateIpv4Octets(o: number[]): boolean {
  const [a, b, c] = o;
  if (a === 0) return true; // 0.0.0.0/8
  if (a === 10) return true; // 10.0.0.0/8
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 CGNAT
  if (a === 127) return true; // 127.0.0.0/8 loopback
  if (a === 169 && b === 254) return true; // 169.254.0.0/16 link-local / cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
  if (a === 192 && b === 0 && (c === 0 || c === 2)) return true; // 192.0.0.0/24 & TEST-NET-1
  if (a === 192 && b === 168) return true; // 192.168.0.0/16
  if (a === 198 && (b === 18 || b === 19)) return true; // 198.18.0.0/15 benchmark
  if (a === 198 && b === 51 && c === 100) return true; // TEST-NET-2
  if (a === 203 && b === 0 && c === 113) return true; // TEST-NET-3
  if (a >= 224) return true; // multicast & reserved/broadcast
  return false;
}

export function isPrivateOrReservedIp(ip: string): boolean {
  const trimmed = ip.trim().toLowerCase();
  if (!trimmed) return true;

  const v4 = parseIpv4Octets(trimmed);
  if (v4) return isPrivateIpv4Octets(v4);

  const v6 = expandIpv6(trimmed);
  if (!v6) return true; // Fail closed on unparseable addresses

  const isAllZero = v6.every((g) => g === 0);
  if (isAllZero) return true; // ::
  if (v6.slice(0, 7).every((g) => g === 0) && v6[7] === 1) return true; // ::1

  const g0 = v6[0];
  const g1 = v6[1];
  if ((g0 & 0xfe00) === 0xfc00) return true; // fc00::/7 ULA
  if ((g0 & 0xffc0) === 0xfe80) return true; // fe80::/10 link-local
  if ((g0 & 0xff00) === 0xff00) return true; // ff00::/8 multicast
  if (g0 === 0x2001 && g1 === 0x0db8) return true; // 2001:db8::/32 documentation

  // IPv4-mapped IPv6 (::ffff:0:0/96)
  if (v6.slice(0, 5).every((g) => g === 0) && v6[5] === 0xffff) {
    const hi = v6[6];
    const lo = v6[7];
    return isPrivateIpv4Octets([hi >> 8, hi & 0xff, lo >> 8, lo & 0xff]);
  }

  return false;
}

export function normalizeAndValidateTarget(
  raw: string
): { ok: true; url: URL } | { ok: false; errorCode: 'invalid_url' | 'blocked_target' } {
  if (typeof raw !== 'string') return { ok: false, errorCode: 'invalid_url' };
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > MAX_URL_LENGTH) {
    return { ok: false, errorCode: 'invalid_url' };
  }

  // Reject whitespace or control characters
  if (/[\s\x00-\x1f\x7f]/.test(trimmed)) {
    return { ok: false, errorCode: 'invalid_url' };
  }

  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed)
    ? trimmed
    : trimmed.includes(':') && !trimmed.includes('.')
      ? trimmed
      : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(withScheme);
  } catch {
    return { ok: false, errorCode: 'invalid_url' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { ok: false, errorCode: 'invalid_url' };
  }

  if (parsed.username || parsed.password) {
    return { ok: false, errorCode: 'invalid_url' };
  }

  if (parsed.port !== '' && parsed.port !== '80' && parsed.port !== '443') {
    return { ok: false, errorCode: 'invalid_url' };
  }

  const hostname = parsed.hostname.toLowerCase().replace(/\.$/, '');
  if (!hostname || hostname.length > 253) {
    return { ok: false, errorCode: 'invalid_url' };
  }

  if (hostname.startsWith('[') || hostname.includes(':') || IPV4_LITERAL_RE.test(hostname)) {
    return { ok: false, errorCode: 'blocked_target' };
  }

  if (BLOCKED_HOSTNAMES.has(hostname) || BLOCKED_SUFFIXES.some((s) => hostname.endsWith(s))) {
    return { ok: false, errorCode: 'blocked_target' };
  }

  const labels = hostname.split('.');
  if (labels.length < 2 || labels.some((label) => !DNS_LABEL_RE.test(label))) {
    return { ok: false, errorCode: 'invalid_url' };
  }

  parsed.hash = '';
  return { ok: true, url: parsed };
}

function getHeader(headers: Record<string, string>, name: string): string | null {
  const target = name.toLowerCase();
  for (const [k, v] of Object.entries(headers)) {
    if (k.toLowerCase() === target) return v;
  }
  return null;
}

function scoreToGrade(score: number, isHttps: boolean): Grade {
  if (!isHttps) return 'F';
  if (score >= 95) return 'A+';
  if (score >= 85) return 'A';
  if (score >= 70) return 'B';
  if (score >= 55) return 'C';
  if (score >= 35) return 'D';
  return 'F';
}

export function evaluateHeaders(input: EvaluationInput): EvaluationResult {
  const finalUrlObj = new URL(input.finalUrl);
  const isHttps = finalUrlObj.protocol === 'https:';
  const checks: HeaderCheckItem[] = [];

  // 1. HTTPS transport (20 pts)
  checks.push({
    id: 'https',
    status: isHttps ? 'pass' : 'fail',
    score: isHttps ? 20 : 0,
    maxScore: 20,
    value: finalUrlObj.protocol.replace(':', '').toUpperCase(),
    detailCode: isHttps ? (input.upgradedToHttps ? 'https_upgraded' : 'https_ok') : 'https_missing'
  });

  // 2. HSTS (20 pts)
  const hsts = getHeader(input.headers, 'strict-transport-security');
  if (!isHttps || !hsts) {
    checks.push({
      id: 'hsts',
      status: 'fail',
      score: 0,
      maxScore: 20,
      value: truncateHeader(hsts),
      detailCode: isHttps ? 'hsts_missing' : 'hsts_requires_https'
    });
  } else {
    const maxAgeMatch = /max-age=(\d+)/i.exec(hsts);
    const maxAge = maxAgeMatch ? Number.parseInt(maxAgeMatch[1], 10) : 0;
    const hasSubDomains = /includesubdomains/i.test(hsts);
    if (maxAge >= 31536000 && hasSubDomains) {
      checks.push({
        id: 'hsts',
        status: 'pass',
        score: 20,
        maxScore: 20,
        value: truncateHeader(hsts),
        detailCode: 'hsts_strong'
      });
    } else if (maxAge >= 15768000) {
      checks.push({
        id: 'hsts',
        status: 'warn',
        score: 14,
        maxScore: 20,
        value: truncateHeader(hsts),
        detailCode: 'hsts_partial'
      });
    } else {
      checks.push({
        id: 'hsts',
        status: 'warn',
        score: 8,
        maxScore: 20,
        value: truncateHeader(hsts),
        detailCode: 'hsts_short'
      });
    }
  }

  // 3. Content-Security-Policy (20 pts)
  const csp = getHeader(input.headers, 'content-security-policy');
  if (!csp) {
    checks.push({
      id: 'csp',
      status: 'fail',
      score: 0,
      maxScore: 20,
      value: null,
      detailCode: 'csp_missing'
    });
  } else {
    const lowerCsp = csp.toLowerCase();
    const hasUnsafeEval = lowerCsp.includes("'unsafe-eval'");
    const hasUnsafeInline = lowerCsp.includes("'unsafe-inline'");
    if (hasUnsafeEval) {
      checks.push({
        id: 'csp',
        status: 'warn',
        score: 10,
        maxScore: 20,
        value: truncateHeader(csp),
        detailCode: 'csp_unsafe_eval'
      });
    } else if (hasUnsafeInline) {
      checks.push({
        id: 'csp',
        status: 'warn',
        score: 15,
        maxScore: 20,
        value: truncateHeader(csp),
        detailCode: 'csp_unsafe_inline'
      });
    } else {
      checks.push({
        id: 'csp',
        status: 'pass',
        score: 20,
        maxScore: 20,
        value: truncateHeader(csp),
        detailCode: 'csp_strong'
      });
    }
  }

  // 4. Clickjacking protection: X-Frame-Options or CSP frame-ancestors (10 pts)
  const xfo = getHeader(input.headers, 'x-frame-options');
  const hasFrameAncestors = Boolean(csp && /frame-ancestors\s+/i.test(csp));
  const xfoStrong = Boolean(xfo && /^(deny|sameorigin)$/i.test(xfo.trim()));
  if (hasFrameAncestors || xfoStrong) {
    checks.push({
      id: 'clickjacking',
      status: 'pass',
      score: 10,
      maxScore: 10,
      value: truncateHeader(xfo ?? (csp ? 'frame-ancestors' : null)),
      detailCode: 'clickjacking_ok'
    });
  } else {
    checks.push({
      id: 'clickjacking',
      status: 'fail',
      score: 0,
      maxScore: 10,
      value: truncateHeader(xfo),
      detailCode: 'clickjacking_missing'
    });
  }

  // 5. X-Content-Type-Options (10 pts)
  const xcto = getHeader(input.headers, 'x-content-type-options');
  const nosniffOk = Boolean(xcto && xcto.trim().toLowerCase() === 'nosniff');
  checks.push({
    id: 'nosniff',
    status: nosniffOk ? 'pass' : 'fail',
    score: nosniffOk ? 10 : 0,
    maxScore: 10,
    value: truncateHeader(xcto),
    detailCode: nosniffOk ? 'nosniff_ok' : 'nosniff_missing'
  });

  // 6. Referrer-Policy (10 pts)
  const referrer = getHeader(input.headers, 'referrer-policy');
  const strongReferrer = new Set([
    'no-referrer',
    'strict-origin',
    'strict-origin-when-cross-origin',
    'same-origin'
  ]);
  const refVal = referrer?.trim().toLowerCase() ?? '';
  if (strongReferrer.has(refVal)) {
    checks.push({
      id: 'referrer',
      status: 'pass',
      score: 10,
      maxScore: 10,
      value: truncateHeader(referrer),
      detailCode: 'referrer_ok'
    });
  } else if (referrer) {
    checks.push({
      id: 'referrer',
      status: 'warn',
      score: 5,
      maxScore: 10,
      value: truncateHeader(referrer),
      detailCode: 'referrer_weak'
    });
  } else {
    checks.push({
      id: 'referrer',
      status: 'fail',
      score: 0,
      maxScore: 10,
      value: null,
      detailCode: 'referrer_missing'
    });
  }

  // 7. Permissions-Policy (5 pts)
  const permissions = getHeader(input.headers, 'permissions-policy');
  checks.push({
    id: 'permissions',
    status: permissions ? 'pass' : 'fail',
    score: permissions ? 5 : 0,
    maxScore: 5,
    value: truncateHeader(permissions),
    detailCode: permissions ? 'permissions_ok' : 'permissions_missing'
  });

  // 8. Server / X-Powered-By fingerprinting (5 pts)
  const poweredBy = getHeader(input.headers, 'x-powered-by');
  const server = getHeader(input.headers, 'server');
  const serverHasVersion = Boolean(server && /\d+\.\d+/.test(server));
  if (poweredBy || serverHasVersion) {
    checks.push({
      id: 'fingerprint',
      status: 'warn',
      score: 0,
      maxScore: 5,
      value: truncateHeader(poweredBy ? `X-Powered-By: ${poweredBy}` : `Server: ${server}`),
      detailCode: poweredBy ? 'fingerprint_powered_by' : 'fingerprint_server_version'
    });
  } else {
    checks.push({
      id: 'fingerprint',
      status: 'pass',
      score: 5,
      maxScore: 5,
      value: truncateHeader(server),
      detailCode: 'fingerprint_ok'
    });
  }

  const maxScore = checks.reduce((sum, c) => sum + c.maxScore, 0);
  const rawScore = checks.reduce((sum, c) => sum + c.score, 0);
  const score = Math.round((rawScore / maxScore) * 100);

  return {
    finalUrl: input.finalUrl,
    hostname: finalUrlObj.hostname,
    statusCode: input.statusCode,
    redirectCount: input.redirectCount,
    upgradedToHttps: input.upgradedToHttps,
    score,
    maxScore: 100,
    grade: scoreToGrade(score, isHttps),
    checks
  };
}
