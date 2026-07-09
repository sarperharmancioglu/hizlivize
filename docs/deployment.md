# hizlivize.net deployment

Recommended hosting: Vercel, because this is a Next.js application.

## Vercel setup

1. Push this repository to GitHub.
2. In Vercel, create a new project from the GitHub repository.
3. Keep the defaults:
   - Framework: Next.js
   - Build command: `npm run build`
   - Output: Next.js default
4. Add the production domain:
   - `hizlivize.net`
   - `www.hizlivize.net`

## DNS records

If the DNS stays at the domain registrar:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | Vercel-provided apex A record |
| CNAME | `www` | Vercel-provided CNAME target |

Vercel shows the exact values after adding the domain in Project Settings -> Domains.

## Production checks

After DNS verifies:

- Open `https://hizlivize.net`
- Open `https://www.hizlivize.net`
- Confirm one redirects to the preferred domain
- Check `https://hizlivize.net/robots.txt`
- Check `https://hizlivize.net/sitemap.xml`
