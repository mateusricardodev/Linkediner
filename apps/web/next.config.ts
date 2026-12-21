import type { NextConfig } from 'next';

const apiOrigin = new URL(process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000').origin;
// O navegador envia os documentos direto ao storage, por URL assinada.
const storageOrigin = new URL(process.env.NEXT_PUBLIC_STORAGE_URL ?? 'http://localhost:9000')
  .origin;
const development = process.env.NODE_ENV !== 'production';
/**
 * Deploy na Vercel: as rotas /v1 são repassadas à API no Render. O navegador só vê o domínio do
 * site, e o cookie de sessão fica próprio dele (cookies de outro domínio são bloqueados).
 * Nesse caso, NEXT_PUBLIC_API_URL é o próprio endereço do site. Sem a variável, nada é repassado.
 */
const apiProxyTarget = process.env.API_PROXY_TARGET?.replace(/\/+$/, '');

/**
 * O Next.js precisa de scripts em linha sem nonce nas páginas estáticas. O restante é fechado: a
 * página só fala com a própria origem, com a API e com o storage, e não pode ser aberta dentro de outro site.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self' ${apiOrigin} ${storageOrigin}${development ? ' ws:' : ''}`,
  "object-src 'none'",
  "base-uri 'self'",
  `form-action 'self'`,
  "frame-ancestors 'none'",
].join('; ');

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    return apiProxyTarget
      ? [{ source: '/v1/:path*', destination: `${apiProxyTarget}/v1/:path*` }]
      : [];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: contentSecurityPolicy },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
        ],
      },
    ];
  },
};

export default config;
