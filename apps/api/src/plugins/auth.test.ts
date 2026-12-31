import type { FastifyRequest } from 'fastify';
import { describe, expect, it } from 'vitest';
import { CLIENT_IP_HEADER } from '@linkediner/core/identity';
import { toFetchHeaders } from './auth';

const request = (headers: Record<string, string | string[]>, ip: string) =>
  ({ headers, ip }) as unknown as FastifyRequest;

describe('toFetchHeaders', () => {
  it('repassa ao better-auth o IP que o Fastify resolveu', () => {
    const headers = toFetchHeaders(
      request({ 'x-forwarded-for': '203.0.113.7, 76.76.21.1, 10.0.0.2' }, '203.0.113.7'),
    );
    expect(headers.get(CLIENT_IP_HEADER)).toBe('203.0.113.7');
  });

  it('ignora o cabeçalho de IP que o navegador tenta mandar', () => {
    const headers = toFetchHeaders(request({ [CLIENT_IP_HEADER]: '198.51.100.1' }, '203.0.113.7'));
    expect(headers.get(CLIENT_IP_HEADER)).toBe('203.0.113.7');
  });

  it('mantém os outros cabeçalhos, inclusive os repetidos', () => {
    const headers = toFetchHeaders(request({ cookie: 'a=1', accept: ['x', 'y'] }, '203.0.113.7'));
    expect(headers.get('cookie')).toBe('a=1');
    expect(headers.get('accept')).toBe('x, y');
  });
});
