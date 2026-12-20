import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateHeaders,
  isPrivateOrReservedIp,
  normalizeAndValidateTarget
} from './header-check.ts';

describe('normalizeAndValidateTarget', () => {
  it('auto-prefixes bare domains with https://', () => {
    const res = normalizeAndValidateTarget('devsafe.cm');
    assert.equal(res.ok, true);
    if (res.ok) assert.equal(res.url.href, 'https://devsafe.cm/');
  });

  it('rejects non-http(s) schemes', () => {
    assert.deepEqual(normalizeAndValidateTarget('file:///etc/passwd'), {
      ok: false,
      errorCode: 'invalid_url'
    });
    assert.deepEqual(normalizeAndValidateTarget('javascript:alert(1)'), {
      ok: false,
      errorCode: 'invalid_url'
    });
  });

  it('rejects embedded credentials and non-standard ports', () => {
    assert.equal(normalizeAndValidateTarget('https://user:pass@example.com').ok, false);
    assert.equal(normalizeAndValidateTarget('https://example.com:8080').ok, false);
    assert.equal(normalizeAndValidateTarget('https://example.com:443').ok, true);
  });

  it('blocks localhost, internal suffixes, and IP literals', () => {
    assert.deepEqual(normalizeAndValidateTarget('http://localhost'), {
      ok: false,
      errorCode: 'blocked_target'
    });
    assert.deepEqual(normalizeAndValidateTarget('http://127.0.0.1'), {
      ok: false,
      errorCode: 'blocked_target'
    });
    assert.deepEqual(normalizeAndValidateTarget('http://[::1]'), {
      ok: false,
      errorCode: 'blocked_target'
    });
    assert.deepEqual(normalizeAndValidateTarget('https://api.internal'), {
      ok: false,
      errorCode: 'blocked_target'
    });
    assert.deepEqual(normalizeAndValidateTarget('http://169.254.169.254/latest/meta-data'), {
      ok: false,
      errorCode: 'blocked_target'
    });
  });
});

describe('isPrivateOrReservedIp', () => {
  it('blocks private, loopback, link-local, CGNAT, and metadata IPv4 ranges', () => {
    for (const ip of [
      '0.0.0.0',
      '10.0.0.1',
      '100.64.0.1',
      '127.0.0.1',
      '169.254.169.254',
      '172.16.0.1',
      '192.168.1.1',
      '224.0.0.1'
    ]) {
      assert.equal(isPrivateOrReservedIp(ip), true, `expected ${ip} to be blocked`);
    }
  });

  it('blocks loopback, link-local, ULA, and IPv4-mapped private IPv6', () => {
    for (const ip of [
      '::',
      '::1',
      'fe80::1',
      'fc00::1',
      'fd12:3456::1',
      '::ffff:127.0.0.1',
      '::ffff:169.254.169.254',
      '::ffff:7f00:1'
    ]) {
      assert.equal(isPrivateOrReservedIp(ip), true, `expected ${ip} to be blocked`);
    }
  });

  it('allows public IPv4 and IPv6 addresses', () => {
    for (const ip of ['1.1.1.1', '8.8.8.8', '151.101.1.69', '2606:4700::1111']) {
      assert.equal(isPrivateOrReservedIp(ip), false, `expected ${ip} to be allowed`);
    }
  });
});

describe('evaluateHeaders', () => {
  it('awards A+ for a fully hardened HTTPS site', () => {
    const res = evaluateHeaders({
      finalUrl: 'https://www.devsafe.cm/',
      statusCode: 200,
      redirectCount: 0,
      upgradedToHttps: false,
      headers: {
        'strict-transport-security': 'max-age=31536000; includeSubDomains; preload',
        'content-security-policy': "default-src 'self'; frame-ancestors 'none'",
        'x-frame-options': 'DENY',
        'x-content-type-options': 'nosniff',
        'referrer-policy': 'strict-origin-when-cross-origin',
        'permissions-policy': 'camera=(), microphone=()',
        server: 'Vercel'
      }
    });
    assert.equal(res.grade, 'A+');
    assert.equal(res.score, 100);
    assert.equal(
      res.checks.every((c) => c.status === 'pass'),
      true
    );
  });

  it('grades plaintext HTTP without security headers as F', () => {
    const res = evaluateHeaders({
      finalUrl: 'http://example.org/',
      statusCode: 200,
      redirectCount: 0,
      upgradedToHttps: false,
      headers: {}
    });
    assert.equal(res.grade, 'F');
    assert.equal(res.checks.find((c) => c.id === 'https')?.status, 'fail');
  });

  it('flags unsafe-inline, unsafe-eval, and X-Powered-By as warn', () => {
    const res = evaluateHeaders({
      finalUrl: 'https://example.org/',
      statusCode: 200,
      redirectCount: 0,
      upgradedToHttps: false,
      headers: {
        'content-security-policy': "default-src 'self' 'unsafe-inline' 'unsafe-eval'",
        'x-powered-by': 'Express'
      }
    });
    assert.equal(res.checks.find((c) => c.id === 'csp')?.status, 'warn');
    assert.equal(res.checks.find((c) => c.id === 'fingerprint')?.status, 'warn');
  });
});
