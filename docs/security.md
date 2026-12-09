# Security

- Security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Permissions-Policy`) are set by Traefik. The image (Caddy in `Dockerfile`, nginx in `Dockerfile.nginx`) only serves static files.
- `index.html` sets the referrer policy `strict-origin-when-cross-origin`.
- Templates rely on Angular's sanitization. Only exception: the TeamSpeak viewer URL in a sandboxed iframe.
- `securityInterceptor` blocks `http://` requests on HTTPS pages.
- External links use `rel="noopener noreferrer"`.
- ESLint forbids `eval`, `new Function` and `javascript:` URLs.
