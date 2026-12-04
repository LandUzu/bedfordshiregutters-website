# DNS and hosting after the migration (4 December 2026, ~23:10)

- Site hosted on Cloudflare Pages project `bedfordshiregutters` (account bedsgutters@gmail.com), auto-deployed from GitHub `LandUzu/bedfordshiregutters-website`, branch `main`, output `dist/`.
- bedfordshiregutters.co.uk: CNAME @ -> bedfordshiregutters.pages.dev (proxied). Custom domain Active, SSL enabled.
- Removed: old ChatGPT Sites A records (172.66.3.26, 162.159.143.30), `_cf-custom-hostname` and `_openai-site-verification` TXT records, and `panel.bedfordshiregutters.com` (pointed at the home IP).
- Unchanged: www and .com redirect rules and placeholder records, Email Routing MX + DKIM, Google Search Console TXT.
- Domain detached from ChatGPT Sites; the old site still exists at its chatgpt.site address.
- Contact form: FormSubmit -> bedsgutters@gmail.com, verified with a live test enquiry (arrived in Gmail spam; filter recommended). FormSubmit reCAPTCHA currently on (default).
- If the site ever shows Cloudflare error 1034 on one device only, that device is holding an old DNS answer: `ipconfig /flushdns`.
