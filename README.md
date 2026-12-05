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

## Photo watermark

Every photo on the live site gets a small BFGR logo stamped bottom-left at 50% opacity.
This happens automatically when Cloudflare Pages publishes (build command
`pip install Pillow && python3 scripts/watermark.py dist`), so the photos in this repo
stay clean originals and any new photo added to `dist/` is watermarked on its next publish.
Only BFGR job photos are stamped: the logo, icons and social share image are skipped, and any non-BFGR image (badge, partner logo, stock picture) can be left unmarked by starting its filename with `nowm-`. Size/opacity live at the top of
`scripts/watermark.py` (WIDTH, OPACITY).

## Phone-sized photos

After the watermark, `scripts/responsive.py` (called by `watermark.py`) makes 800px and 1200px
copies of every large photo and adds `srcset` to the pages, so phones download much smaller files.

## Christmas music

`assets/xmas-music.js` adds YouTube's official embedded player (minimum allowed size, 200x200) bottom-left
on every page, playing Topsify's "UK Christmas Hits" playlist (PLU0GEM8VGq-w, Warner Music), shuffled.
It starts on the visitor's first interaction (browsers block sound before that), with Mute, Skip and Hide
(hide pauses, as YouTube requires the player to stay visible while playing). To remove after Christmas,
delete the `xmas-music.js` script tags.

## Domain

Primary address: **https://bfgr.co.uk**. bedfordshiregutters.co.uk, bedfordshiregutters.com and www.* redirect
to it (Cloudflare redirect rules), keeping the path. Email addresses on @bedfordshiregutters.co.uk still work.
