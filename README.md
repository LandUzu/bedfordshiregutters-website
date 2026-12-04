# Bedfordshire Fascia, Guttering & Roofline website

Live site: https://bedfordshiregutters.co.uk/ (the .com and www addresses redirect here).

## How it works
- `dist/` is the whole website: plain HTML, CSS, JavaScript and images. No build step.
- Cloudflare Pages publishes `dist/` automatically whenever this repository changes.
  - Framework preset: None. Build command: none (or `exit 0`). Output directory: `dist`.
- Changes are made on a branch first, which gives a preview link; merging to `main` publishes.

## Contact form
The enquiry form on `/contact/` posts to FormSubmit, which emails bedsgutters@gmail.com.
Keep the form's `_next` address pointing at the live .co.uk domain.

## Other files
- `dist/404.html` keeps unknown addresses as a proper "not found" page (instead of showing the homepage).
- `dist/_headers` stops search engines indexing the bedfordshiregutters.pages.dev test addresses.
- `docs/` holds the migration export notes and audit data from ChatGPT Sites (December 2026). Not published.
- Original full-size photos are kept in the homelab backups, not in this repository.
