# DNS records before the Cloudflare Pages migration (4 December 2026)

Cloudflare account: bedsgutters@gmail.com. Both zones on the Free plan.

## bedfordshiregutters.co.uk

| Type | Name | Value | Proxy | Notes |
|---|---|---|---|---|
| A | @ | 172.66.3.26 | DNS only | ChatGPT Sites (old host) |
| A | @ | 162.159.143.30 | DNS only | ChatGPT Sites (old host) |
| A | www | 192.0.2.1 | Proxied | Placeholder; redirect rule sends www to bare domain |
| MX | @ | route3.mx.cloudflare.net (80) | DNS only | Email Routing |
| MX | @ | route2.mx.cloudflare.net (98) | DNS only | Email Routing |
| MX | @ | route1.mx.cloudflare.net (99) | DNS only | Email Routing |
| TXT | @ | google-site-verification=JGOLLz41ygYUUICcjDglhWhGeFfMnMS6G50yAkLqkes | DNS only | Search Console, keep |
| TXT | cf2024-1._domainkey | v=DKIM1; h=sha256; k=rsa; p=MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAiweykoi+o48IOGuP7GR3X0MOExCUDY/BCRHoWBnh3rChl7WhdyCxW3jgq1daEjPPqoi7sJvdg5hEQVsgVRQP4DcnQDVjGMbASQtrY4WmB1VebF+RPJB2ECPsEDTpeiI5ZyUAwJaVX7r6bznU67g7LvFq35yIo4sdlmtZGV+i0H4cpYH9+3JJ78km4KXwaf9xUJCWF6nxeD+qG6Fyruw1Qlbds2r85U9dkNDVAS3gioCvELryh1TxKGiVTkg4wqHTyHfWsp7KD3WQHYJn0RyfJJu6YEmL77zonn7p2SRMvTMP3ZEXibnC9gz3nnhR6wcYL8Q7zXypKTMD58bTixDSJwIDAQAB | DNS only | Email Routing DKIM, keep |
| TXT | _cf-custom-hostname | 16f80356-2f33-49bc-ae96-5a33b3a554fb | DNS only | ChatGPT Sites custom hostname; remove after cutover |
| TXT | _openai-site-verification | openai-site-verification=dy5hXrGyf_fNG4QyAWUAfHRhQ08RTWKODsXOwdBmMzw | DNS only | ChatGPT Sites; remove after cutover |

## bedfordshiregutters.com

| Type | Name | Value | Proxy | Notes |
|---|---|---|---|---|
| A | @ | 192.0.2.1 | Proxied | Placeholder; redirect rule sends .com to .co.uk |
| A | panel | 80.2.121.128 | DNS only | Old ChatGPT homelab record pointing at home IP; not needed |
| A | www | 192.0.2.1 | Proxied | Placeholder; redirect rule |
| MX | @ | route3.mx.cloudflare.net (9) | DNS only | Email Routing |
| MX | @ | route2.mx.cloudflare.net (100) | DNS only | Email Routing |
| MX | @ | route1.mx.cloudflare.net (22) | DNS only | Email Routing |
| TXT | cf2024-1._domainkey | (same DKIM key as .co.uk) | DNS only | Email Routing DKIM, keep |

Redirect rules (unchanged by the migration): www.co.uk, .com and www.com all 301 to https://bedfordshiregutters.co.uk with path and query preserved. See MIGRATION-EXPORT.md section 8.
