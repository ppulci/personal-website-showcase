# Security headers

Set in `next.config.ts` for every route, and checked by `e2e/security.spec.ts`.

| Header | Value | Why |
| --- | --- | --- |
| Content-Security-Policy | see below | Limits what the page may load, run, and send. |
| Strict-Transport-Security | `max-age=63072000` | HTTPS only, for two years. No `includeSubDomains` until every subdomain of the domain is known to serve HTTPS. |
| X-Content-Type-Options | `nosniff` | Browsers trust the declared content type instead of guessing. |
| X-Frame-Options | `DENY` | No framing (older browsers; CSP `frame-ancestors` covers newer ones). |
| Referrer-Policy | `strict-origin-when-cross-origin` | Other sites see only the origin, never the full URL. |
| Permissions-Policy | camera, microphone, geolocation, payment, usb, topics off | The site uses none of these, so nothing injected can ask for them. |
| Cross-Origin-Opener-Policy | `same-origin` | Other windows can't keep a handle on this one. |

## Content Security Policy

Everything is restricted to the site's own origin (`'self'`): scripts, styles, fonts, images,
network requests (`connect-src`), form posts (`form-action`) and `<base>`. Plugins and frames are off,
and no other site may frame this one.

**The one compromise: `script-src` allows `'unsafe-inline'`.** Statically prerendered Next.js pages include
about 14 inline bootstrap scripts (`self.__next_f.push(...)`), and their contents change with every build.
The two strict alternatives were considered and rejected for now:

- **Nonces** need a fresh value per request, which forces every page to render on demand. That gives up
  static pages, Partial Prerendering and CDN caching, and turns every visit into a serverless invocation.
  (Next.js documents this trade-off in its CSP guide.)
- **Hashes** of every inline script would have to be computed after the build, but the headers are fixed
  before it. Doable with a post-build step, but fragile.

What the policy still guarantees: injected code can't pull a script from another origin, and can't send
data out through `fetch`/XHR, images, fonts, forms or frames. That exfiltration path is the main damage
frontend malware does. Revisit if Next.js ships stable build-time hashing for inline scripts.

In development the policy also allows `'unsafe-eval'` and WebSocket connections, which the dev server needs.
