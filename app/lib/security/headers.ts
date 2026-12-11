const isDev = process.env.NODE_ENV === 'development';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseOrigin = supabaseUrl ? new URL(supabaseUrl).origin : '';
const supabaseSocket = supabaseOrigin.replace(/^https:/, 'wss:');

const turnstileOrigin = 'https://challenges.cloudflare.com';

const directives = {
  'default-src': ["'self'"],
  'script-src': [
    "'self'",
    "'unsafe-inline'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    turnstileOrigin,
  ],
  'style-src': ["'self'", "'unsafe-inline'"],
  'img-src': ["'self'", 'data:', 'blob:', supabaseOrigin],
  'font-src': ["'self'", 'data:'],
  'connect-src': [
    "'self'",
    supabaseOrigin,
    supabaseSocket,
    turnstileOrigin,
    ...(isDev ? ['ws://localhost:*', 'ws://127.0.0.1:*'] : []),
  ],
  'frame-src': [turnstileOrigin],
  'frame-ancestors': ["'none'"],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'self'"],
  'worker-src': ["'self'", 'blob:'],
  'manifest-src': ["'self'"],
};

const contentSecurityPolicy = Object.entries(directives)
  .map(
    ([directive, sources]) =>
      `${directive} ${sources.filter(Boolean).join(' ')}`
  )
  .join('; ');

export const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: contentSecurityPolicy,
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
  ...(!isDev
    ? [
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=31536000',
        },
      ]
    : []),
];
