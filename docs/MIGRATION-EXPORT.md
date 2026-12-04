# BFGR website migration export

Export audited: 4 December 2026 (Europe/London). Business: Bedfordshire Fascia, Guttering & Roofline.

## 1. Complete published source and image provenance

The `dist/` directory is the exact tracked production source, retaining all paths, filenames and bytes. This is the entire authored website, not a screenshot recreation or browser save. Seven HTML pages, one CSS file, two JavaScript files, 44 WebP images, four SVG assets, robots.txt and sitemap.xml: 60 public source files. `.openai/hosting.json` is the original Sites hosting manifest and is included for provenance; Pages does not require it.

- Site project ID: `appgprj_6aef71167d1c8191a5a4b2a161540118`.
- Published saved version: 20, `appgprj_6aef71167d1c8191a5a4b2a161540118~appgver_16f6989228a48191955e3657e54dd998`.
- Published commit: `f191e3b3b41355172df054f0be390102ddfc0122`.
- Verified deployment: `appgdep_6aff19c55e2081919bd29f6468f3b878`, succeeded, published 19 November 2026.
- Public domain: https://bedfordshiregutters.co.uk/ . Platform origin: https://bfgr-roofline.suedechair2.chatgpt.site/ .

**Verification:** all 53 non-HTML public files matched the live site's bytes by SHA-256. The seven HTML files also matched after removing a request-specific Cloudflare challenge script injected by the edge. The snapshot preserves the authored files, not ephemeral challenge parameters. The edge script is discussed in section 9.

**Original images:** `originals/BFGR Website pics/` contains all 37 original JPEG files from the uploaded photo archive, unchanged and with their original relative folders and filenames. `originals/BFGR LOGO 7- No BG.png` is the original uploaded 1024×1024 PNG logo. These are supplementary sources; the published WebP versions remain in their exact `dist/assets/` paths so the appearance is unchanged. The original photo pack contains some images that were not selected for publication.

**Outstanding original-image limitation:** the eleven later Google Drive photos listed below exist in `dist/assets/` at their exact published resolutions, but their pre-optimization original files could not be recovered because the existing Drive connection requires reauthentication. A reconnection request was issued. This archive is complete for reproducing the published website, but is not claimed to contain those eleven unavailable camera originals. Do not relabel the WebP versions as camera originals or upscale them and call them originals. The JPEG pack and logo above are actual original uploaded files; their upstream camera history is not otherwise certified.

- `bletchley-conservatory-finished.webp`
- `bletchley-conservatory-guttering-detail.webp`
- `bletchley-conservatory-original-outlet.webp`
- `lewsey-roofline-timber.webp`
- `lewsey-roofline-underlay.webp`
- `newport-pagnell-finished-roofline.webp`
- `newport-pagnell-roof-before-cleaning.webp`
- `newport-pagnell-roof-cleaning-in-progress.webp`
- `stony-stratford-eaves-work.webp`
- `stony-stratford-finished-roofline.webp`
- `stony-stratford-opened-roof-edge.webp`

See `audit/image-inventory.csv` for every published image's dimensions and available original match. Original service-card crops are included at their published sizes; they were created from the available source photographs, but crop recipes were not retained in this static repository. There is no separate favicon, web manifest, ICO, font file, separate JSON data file or image CDN dependency in the published source. Inline phone, email, social and gold-star icons are part of the HTML. No missing favicon has been fabricated (`/favicon.ico` returned 404).

## 2. Build information and Cloudflare Pages deployment

This is buildless HTML/CSS/vanilla JavaScript. There is no framework, framework version, package.json, dependency lock file, node_modules, bundler, generated application bundle, or build-time environment configuration. The authored source and deployable files are the same files. No Node/npm installation is needed to run the site.

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | None; leave blank where supported |
| Output / asset directory | `dist` |
| Root document | `dist/index.html` |
| Server runtime | None for website application code |
| Dependency installation | None |
| Local inspection | `python3 -m http.server 8000 --directory dist` (Python is only an optional local file server) |

For Pages Direct Upload, extract the archive and upload the **contents of `dist/`**, with index.html at the deployed root. Do not upload the export root: README, originals and audit data are handover material, not public-site assets. For Git integration keep `dist` as the output directory. If the Pages UI insists on a build command, `exit 0` is a no-op, not a real build.

`cloudflare-pages/` contains two clearly separated migration adapters, not files claimed to exist in the original deployment:

- `_redirects`: full explicit 307 rules for no-slash and `/index.html` page aliases, matching the audited Sites routes.
- `404.html`: an empty file to preserve the current empty-body 404 behavior and disable Pages' default homepage fallback. Copy it into the deployment directory if matching current missing-route semantics is desired.

Copy these two adapter files into a **deployment copy** of `dist/` before uploading. `dist/` in this archive intentionally remains byte-for-byte unchanged. Cloudflare Pages normally canonicalizes HTML routes automatically, but exact redirect status codes and unknown-route behavior are hosting-layer decisions; test the included URL audit cases after staging. Domain-level redirects must remain zone rules: Pages `_redirects` does not support hostname matching. HTTPS enforcement and Cloudflare challenge policy also need account-side configuration; they are not part of this static source.

A local HTTP server is useful for content review, but does not reproduce Sites/Pages redirects, TLS, edge challenges or FormSubmit delivery. No Cloudflare Pages deployment or DNS cutover was performed as part of this export.

Documentation consulted:
- https://developers.cloudflare.com/pages/configuration/serving-pages/
- https://developers.cloudflare.com/pages/configuration/redirects/
- https://developers.cloudflare.com/pages/get-started/direct-upload/

## 3. URL map, redirects, rewrites, 404 and trailing slashes

All seven canonical page URLs were checked live and returned HTTP 200:

| Page URL | Exact source file |
| --- | --- |
| https://bedfordshiregutters.co.uk/contact/ | `dist/contact/index.html` |
| https://bedfordshiregutters.co.uk/fascias-soffits-and-guttering/ | `dist/fascias-soffits-and-guttering/index.html` |
| https://bedfordshiregutters.co.uk/gutter-cleaning/ | `dist/gutter-cleaning/index.html` |
| https://bedfordshiregutters.co.uk/gutter-repairs-and-replacement/ | `dist/gutter-repairs-and-replacement/index.html` |
| https://bedfordshiregutters.co.uk/ | `dist/index.html` |
| https://bedfordshiregutters.co.uk/media/ | `dist/media/index.html` |
| https://bedfordshiregutters.co.uk/testimonials/ | `dist/testimonials/index.html` |

Additional public assets are completely enumerated in `audit/SHA256SUMS.txt`: `/assets/*`, `/robots.txt`, `/sitemap.xml`. JavaScript comparisons, filters, season decorations and testimonials are all local files/markup. Testimonials are embedded in the HTML, not a remote JSON feed.

The following redirects were observed live (Location values are preserved as returned):

| Requested URL | Status | Location |
| --- | --- | --- |
| `https://bedfordshiregutters.co.uk/media` | 307 | `/media/` |
| `https://bedfordshiregutters.co.uk/media/index.html` | 307 | `/media/` |
| `https://bedfordshiregutters.co.uk/testimonials` | 307 | `/testimonials/` |
| `https://bedfordshiregutters.co.uk/testimonials/index.html` | 307 | `/testimonials/` |
| `https://bedfordshiregutters.co.uk/contact` | 307 | `/contact/` |
| `https://bedfordshiregutters.co.uk/contact/index.html` | 307 | `/contact/` |
| `https://bedfordshiregutters.co.uk/gutter-cleaning` | 307 | `/gutter-cleaning/` |
| `https://bedfordshiregutters.co.uk/gutter-cleaning/index.html` | 307 | `/gutter-cleaning/` |
| `https://bedfordshiregutters.co.uk/gutter-repairs-and-replacement` | 307 | `/gutter-repairs-and-replacement/` |
| `https://bedfordshiregutters.co.uk/gutter-repairs-and-replacement/index.html` | 307 | `/gutter-repairs-and-replacement/` |
| `https://bedfordshiregutters.co.uk/fascias-soffits-and-guttering` | 307 | `/fascias-soffits-and-guttering/` |
| `https://bedfordshiregutters.co.uk/fascias-soffits-and-guttering/index.html` | 307 | `/fascias-soffits-and-guttering/` |
| `https://bedfordshiregutters.co.uk/index.html` | 307 | `/` |
| `http://www.bedfordshiregutters.co.uk/contact/?reason=drip-felt` | 301 | `https://bedfordshiregutters.co.uk/contact/?reason=drip-felt` |
| `https://www.bedfordshiregutters.co.uk/contact/?reason=drip-felt` | 301 | `https://bedfordshiregutters.co.uk/contact/?reason=drip-felt` |
| `http://bedfordshiregutters.com/contact/?reason=drip-felt` | 301 | `https://bedfordshiregutters.co.uk/contact/?reason=drip-felt` |
| `https://bedfordshiregutters.com/contact/?reason=drip-felt` | 301 | `https://bedfordshiregutters.co.uk/contact/?reason=drip-felt` |
| `http://www.bedfordshiregutters.com/contact/?reason=drip-felt` | 301 | `https://bedfordshiregutters.co.uk/contact/?reason=drip-felt` |
| `https://www.bedfordshiregutters.com/contact/?reason=drip-felt` | 301 | `https://bedfordshiregutters.co.uk/contact/?reason=drip-felt` |

Additionally, bare `http://bedfordshiregutters.co.uk/` returned **302** to `https://bedfordshiregutters.co.uk/`. Canonical HTTPS `.com`, `.com` www and `.co.uk` www homepages returned **301** to the bare HTTPS `.co.uk` homepage. The domain rules preserve path and query string, as demonstrated with `/contact/?reason=drip-felt` above. A redirect rule implementing this existing behavior is documented in section 8. The current root `/index.html` redirects to `/` with 307. Each of the six non-root `/page` and `/page/index.html` aliases redirects to `/page/` with 307.

There are **no authored rewrite rules**, no `_redirects`, no `_headers` and no custom 404 file in the original source. Directory URLs resolve to their index.html via hosting. Unknown path `/migration-audit-nonexistent-20261204` returned **404 with an empty response body**. No SPA catch-all is used. Cloudflare's `/cdn-cgi/*` is platform infrastructure, not an application route to recreate from the repository.

Fragment links are client-side targets, not additional pages or server routes. Every HTML element ID is included in `audit/page-fragments.json`, including gallery projects, `#enquiry-heading` and `#enquiry-sent`. Query strings do not introduce new authored pages; see the full `reason` map in section 4.

One audit request to the canonical `/contact/?reason=drip-felt` URL returned HTTP 403, despite the unparameterized Contact page and all its files being retrievable. The export records that response rather than claiming this request passed. No source rule rejects queries and no form handler executes on GET. This single response does not establish whether its cause was edge policy, request context or another hosting restriction. The reason-selection code is included unchanged; verify query URLs again on the migration staging host. Historical Search Console had identified this query variant as an alternate of the Contact page.

## 4. Contact/enquiry form: exact behavior and full code

The complete Contact page is `dist/contact/index.html`. Complete frontend JavaScript is `dist/assets/enquiry.js`; complete styling is `dist/assets/site.css`. There is exactly one form.

The browser sends a native **POST** to `https://formsubmit.co/bedsgutters@gmail.com`. There is no fetch/AJAX call, no Sites form API and no application-side mail server. FormSubmit forwards submissions to **bedsgutters@gmail.com** using its table email template. Reply handling is controlled by the provider using the supplied email field. There is no CC, webhook, file upload, autoresponse field, newsletter integration, localStorage/sessionStorage persistence, database insert or local submissions dashboard in this code.

Submission archival/delivery logs and mail retention are provider/Gmail matters. No FormSubmit or Gmail account administration/export was available for this audit; historical submissions, provider retention and the endpoint's email-confirmation state are not stored in this repository. No test email or real submission was sent during the export. The provider documents email activation on first use; verify an end-to-end test with the owner after migration.

| Field name | Control / type | Required | Limits and purpose |
| --- | --- | --- | --- |
| `_subject` | select | No explicit required; default selected | Sets email subject; exact options below |
| `address` | textarea, rows=2 | Yes | maxlength 250; autocomplete street-address; help asks for house number/name, street and town |
| `name` | input text | Yes | maxlength 100; autocomplete name |
| `email` | input email | Yes | maxlength 254; browser email syntax validation; autocomplete email |
| `phone` | input tel | No | maxlength 35; autocomplete tel; no phone regex |
| `postcode` | input text | No | maxlength 12; autocomplete postal-code; no postcode regex |
| `message` | textarea, rows=5 | Yes | maxlength 2500 |
| `_template` | hidden | Fixed | `table` |
| `_next` | hidden | Fixed | `https://bedfordshiregutters.co.uk/contact/#enquiry-sent` |
| `_honey` | text inside hidden div | No | Empty honeypot; tabindex=-1, autocomplete=off |

Validation is browser-native HTML constraint validation. There are no minlength or pattern constraints, no custom validity messages, no bespoke email/phone/postcode validator and no server-side validation source in the site. Whitespace-only text is not specifically rejected by application code. Invalid form messages are generated by the user's browser and therefore vary by browser and language; there is no single custom error text to export.

**Pre-selection:** on pages loading enquiry.js, JavaScript reads the first `reason` query parameter via `URLSearchParams.get('reason')`, finds a select option whose `data-reason` equals it (case-sensitive), and assigns that option's exact value. The name of the parameter is `reason`, not `_subject`. Missing/unrecognised parameters leave the initial General enquiry option selected. The `#enquiry-heading` fragment in the homepage shortcut links moves focus/scroll to the enquiry section through normal browser fragment behavior; the query determines the selected subject. Other field values are not prefilled.

| `?reason=` value | Visible option label | Exact submitted `_subject` value |
| --- | --- | --- |
| `(absent / unrecognised)` | General enquiry | `New BFGR website enquiry` |
| `leaking-gutter` | Leaking gutter enquiry | `Leaking gutter enquiry` |
| `blocked-gutter` | Blocked gutter enquiry | `Blocked gutter enquiry` |
| `gutter-repair` | Gutter repair enquiry | `Gutter repair enquiry` |
| `gutter-cleaning` | Gutter cleaning enquiry | `Gutter cleaning enquiry` |
| `new-guttering` | New guttering enquiry | `New guttering enquiry` |
| `new-fascias-soffits` | New fascias and soffits enquiry | `New fascias and soffits enquiry` |
| `roof-repair` | Roof repair enquiry | `Roof repair enquiry` |
| `roofline-inspection` | Roofline inspection enquiry | `Roofline inspection enquiry` |
| `drip-felt` | Drip felt replacement enquiry | `Drip felt replacement enquiry` |
| `other` | General BFGR enquiry | `General BFGR enquiry` |

The success message is exactly: **“Thanks for your enquiry. We’ll be in touch using the details you provided.”** It is an existing paragraph with id `enquiry-sent`, hidden by default and shown with CSS `:target` when FormSubmit redirects to `_next`. It is not delivery confirmation from a local API: manually opening that fragment also displays it. No form reset, async loading state or inline provider-error handler is implemented. On a provider failure/CAPTCHA the visitor sees FormSubmit's response, not an authored BFGR error panel. Network errors are handled by the browser.

**Spam protection:** the `_honey` honeypot is configured. `_captcha=false` is absent, so the form does not opt out of FormSubmit's default reCAPTCHA. No Turnstile widget/site key, custom rate limiter, CSRF token or custom CAPTCHA code is configured on the BFGR page. FormSubmit's internal validation/filtering/captcha code is an external hosted service and is not owned source that can be exported. Cloudflare edge challenge injection was also observed separately; see section 9.

Full form HTML (verbatim):

```html
<form class="enquiry-form" action="https://formsubmit.co/bedsgutters@gmail.com" method="post">
<input type="hidden" name="_template" value="table">
<input type="hidden" name="_next" value="https://bedfordshiregutters.co.uk/contact/#enquiry-sent">
<div hidden><input type="text" name="_honey" tabindex="-1" autocomplete="off"></div>
<div class="enquiry-field">
<label for="enquiry-subject">Enquiry subject</label>
<select id="enquiry-subject" name="_subject">
<option value="New BFGR website enquiry">General enquiry</option>
<option value="Leaking gutter enquiry" data-reason="leaking-gutter">Leaking gutter enquiry</option>
<option value="Blocked gutter enquiry" data-reason="blocked-gutter">Blocked gutter enquiry</option>
<option value="Gutter repair enquiry" data-reason="gutter-repair">Gutter repair enquiry</option>
<option value="Gutter cleaning enquiry" data-reason="gutter-cleaning">Gutter cleaning enquiry</option>
<option value="New guttering enquiry" data-reason="new-guttering">New guttering enquiry</option>
<option value="New fascias and soffits enquiry" data-reason="new-fascias-soffits">New fascias and soffits enquiry</option>
<option value="Roof repair enquiry" data-reason="roof-repair">Roof repair enquiry</option>
<option value="Roofline inspection enquiry" data-reason="roofline-inspection">Roofline inspection enquiry</option>
<option value="Drip felt replacement enquiry" data-reason="drip-felt">Drip felt replacement enquiry</option>
<option value="General BFGR enquiry" data-reason="other">General BFGR enquiry</option>
</select>
</div>
<div class="enquiry-field">
<label for="enquiry-address">Address where the work is needed</label>
<textarea id="enquiry-address" name="address" rows="2" autocomplete="street-address" maxlength="250" aria-describedby="enquiry-address-help" required></textarea>
<small id="enquiry-address-help">Enter the house number or name, street and town.</small>
</div>
<div class="enquiry-fields">
<div class="enquiry-field">
<label for="enquiry-name">Full name</label>
<input id="enquiry-name" name="name" type="text" autocomplete="name" maxlength="100" required>
</div>
<div class="enquiry-field">
<label for="enquiry-email">Email address</label>
<input id="enquiry-email" name="email" type="email" autocomplete="email" maxlength="254" required>
</div>
<div class="enquiry-field">
<label for="enquiry-phone">Phone number <span>(optional)</span></label>
<input id="enquiry-phone" name="phone" type="tel" autocomplete="tel" maxlength="35">
</div>
<div class="enquiry-field">
<label for="enquiry-postcode">Job postcode <span>(optional)</span></label>
<input id="enquiry-postcode" name="postcode" type="text" autocomplete="postal-code" maxlength="12">
</div>
</div>
<div class="enquiry-field">
<label for="enquiry-message">What work do you need?</label>
<textarea id="enquiry-message" name="message" rows="5" maxlength="2500" required></textarea>
</div>
<p class="enquiry-note">We use FormSubmit to email your enquiry to BFGR so we can reply.</p>
<button class="button" type="submit">Send enquiry <span aria-hidden="true">↗</span></button>
</form>
```

Full enquiry JavaScript, including homepage scrolling and subject pre-selection (verbatim):

```javascript
const track = document.getElementById('visit-topics');

if (track) {
  const previous = document.querySelector('.visit-prev');
  const next = document.querySelector('.visit-next');
  const playback = document.querySelector('.visit-playback');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let autoplay = !reducedMotion.matches;
  let hovered = false;
  let animation = 0;
  let position = track.scrollLeft;
  let direction = 1;
  let lastFrame = 0;

  previous.hidden = false;
  next.hidden = false;
  playback.hidden = false;

  const maxScroll = () => track.scrollWidth - track.clientWidth;

  const updateArrows = () => {
    previous.setAttribute('aria-disabled', String(track.scrollLeft <= 1));
    next.setAttribute('aria-disabled', String(track.scrollLeft >= maxScroll() - 1));
  };

  const animate = time => {
    const end = maxScroll();
    position = Math.max(0, Math.min(end, position + direction * Math.min(50, time - lastFrame) * 0.038));
    if (position === end) direction = -1;
    if (position === 0) direction = 1;
    track.scrollLeft = position;
    lastFrame = time;
    animation = requestAnimationFrame(animate);
  };

  const syncAnimation = () => {
    if (!autoplay || hovered || track.contains(document.activeElement) || document.hidden || maxScroll() <= 1) {
      cancelAnimationFrame(animation);
      animation = 0;
    } else if (!animation) {
      position = track.scrollLeft;
      lastFrame = performance.now();
      animation = requestAnimationFrame(animate);
    }
  };

  const setAutoplay = enabled => {
    autoplay = enabled;
    playback.textContent = enabled ? 'Pause' : 'Play';
    playback.setAttribute('aria-label', enabled ? 'Pause automatic scrolling' : 'Play automatic scrolling');
    syncAnimation();
  };

  const scroll = (button, step) => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    setAutoplay(false);
    track.scrollBy({
      left: step * track.clientWidth * 0.8,
      behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
  };

  previous.addEventListener('click', () => scroll(previous, -1));
  next.addEventListener('click', () => scroll(next, 1));
  playback.addEventListener('click', () => setAutoplay(!autoplay));
  track.addEventListener('scroll', updateArrows, { passive: true });
  track.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    syncAnimation();
  });
  track.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = false;
    syncAnimation();
  });
  track.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse') setAutoplay(false);
  });
  track.addEventListener('focusin', syncAnimation);
  track.addEventListener('focusout', () => queueMicrotask(syncAnimation));
  reducedMotion.addEventListener('change', event => {
    if (event.matches) setAutoplay(false);
  });
  document.addEventListener('visibilitychange', syncAnimation);
  window.addEventListener('resize', () => {
    updateArrows();
    syncAnimation();
  });
  updateArrows();
  setAutoplay(autoplay);
}

const subject = document.getElementById('enquiry-subject');

if (subject) {
  const reason = new URLSearchParams(window.location.search).get('reason');
  const option = Array.from(subject.options).find(item => item.dataset.reason === reason);
  if (option) subject.value = option.value;
}

```

Success-display CSS (the complete stylesheet is also included as a file):

```css
.enquiry-confirmation{display:none;margin:0 0 20px;padding:12px 15px;border-left:3px solid var(--green);background:#edf6eb;border-radius:4px;scroll-margin-top:16px}
.enquiry-confirmation:target{display:block}
```

Provider documentation: https://formsubmit.co/ . Keep the current action and `_next` unchanged when keeping the same `.co.uk` hostname. A preview domain still posts to the real email and redirects to production, so do not assume staging submissions are isolated.

## 5. Server-side parts, APIs, jobs, databases and connected apps

**Authored website backend: none.** `.openai/hosting.json` declares only static.directory=dist. No Worker entrypoint, Pages Functions, server framework, API route, R2 binding, D1 binding, SQL/data store, cron code, server scripts or app integration declaration exists. The Sites account reports no site automations (`[]`) and the last deployment reports has_mcp=false. All 61 tracked files (60 public files plus original hosting manifest) are included.

FormSubmit is the only submission backend and its external source is not available in the repository. Gmail receives the resulting email. Existing Cloudflare DNS Email Routing MX records are a separate domain-mail service, not a website form backend; preserve them during website migration. Google Drive was used at authoring time for project photographs; visitors do not connect to Drive or fetch photos from Drive. No Google Drive/OAuth plugin credentials are required by the running website. Search Console and the associated GA4 property are external admin services, not runtime app connections.

ChatGPT Sites provides the static hosting/dispatch and domain TLS infrastructure. That platform's proprietary implementation and credentials are not website source and are not exported. Pages will replace that layer. Full authored application code is already present as static HTML, CSS and the two complete JavaScript files. There is no omitted authored backend code.

## 6. Secrets and environment settings (names only)

The Sites production environment-variable API returned **zero entries** (revision 0). No `.env` file, env variable reference, client SDK key, application API key or token is referenced in the tracked source. Therefore there are **no site runtime secret names or required application environment variables to recreate**.

The form recipient email and `_template`, `_next`, `_honey`, `_subject` values are public HTML settings, not environment variables. Search Console DNS verification is a public DNS TXT record (section 8), not a secret. `project_id` in the old manifest identifies the Sites project; it is not a credential. The Sites authentication client ID and dispatch bypass tokens are platform administration material and are neither application dependencies nor included. No Git access credentials, account session tokens, Cloudflare API tokens or private keys are exported. Hosting-generated challenge parameters are temporary public per-request values and should not be copied as app configuration.

No deployment secrets for the future Pages account can be inferred or supplied. A future CI workflow may require its own CLOUDFLARE_API_TOKEN/CLOUDFLARE_ACCOUNT_ID settings, but those are **not existing site dependencies** and no CI workflow has been invented here.

## 7. SEO, social previews, structured data, sitemap, robots and tracking

The exact title and description from every published page are:

| Canonical page | Title | Meta description |
| --- | --- | --- |
| https://bedfordshiregutters.co.uk/contact/ | Get a Free Guttering or Roofline Quote \| BFGR | Contact BFGR for a free guttering, fascia, soffit or small roof repair quote in Houghton Regis, Dunstable and nearby areas. |
| https://bedfordshiregutters.co.uk/fascias-soffits-and-guttering/ | Fascia, Soffit & Gutter Installation in Houghton Regis \| BFGR | BFGR supplies and fits fascias, soffits and guttering in Houghton Regis, Dunstable and nearby areas. See completed roofline work and get a free quote. |
| https://bedfordshiregutters.co.uk/gutter-cleaning/ | Gutter Cleaning in Houghton Regis & Dunstable \| BFGR | BFGR clears blocked gutters and built-up debris in Houghton Regis, Dunstable and nearby areas. Ask for a free, no-obligation gutter cleaning quote. |
| https://bedfordshiregutters.co.uk/gutter-repairs-and-replacement/ | Gutter Repairs & Replacement in Houghton Regis \| BFGR | Leaking or damaged guttering in Houghton Regis or Dunstable? BFGR repairs gutters, outlets and downpipes and replaces worn sections. Get a free quote. |
| https://bedfordshiregutters.co.uk/ | Fascias, Soffits & Guttering in Houghton Regis \| BFGR | BFGR cleans, repairs and replaces gutters and installs fascias and soffits in Houghton Regis, Dunstable and nearby areas. Get a free quote. |
| https://bedfordshiregutters.co.uk/media/ | Before & After Guttering and Roofline Projects \| BFGR | See real before-and-after photos of BFGR gutter cleaning, repairs, replacement and fascia and soffit installations. |
| https://bedfordshiregutters.co.uk/testimonials/ | Customer Reviews & Testimonials \| BFGR Bedfordshire | Read customer reviews of Bedfordshire Fascia, Guttering & Roofline, covering gutter cleaning, repairs, fascia replacement and conservatory guttering. |

Every page has one self-referencing canonical link:

- `https://bedfordshiregutters.co.uk/contact/`
- `https://bedfordshiregutters.co.uk/fascias-soffits-and-guttering/`
- `https://bedfordshiregutters.co.uk/gutter-cleaning/`
- `https://bedfordshiregutters.co.uk/gutter-repairs-and-replacement/`
- `https://bedfordshiregutters.co.uk/`
- `https://bedfordshiregutters.co.uk/media/`
- `https://bedfordshiregutters.co.uk/testimonials/`

All canonical links intentionally remain on bare HTTPS `.co.uk`. Contact enquiry query variants canonicalize to `/contact/`. The source language is en-GB, viewport is width=device-width, initial-scale=1 and theme-color is #074681.

**Open Graph/social cards:** no `og:*`, `twitter:*`, explicit social-preview image tag, hreflang or per-page robots meta is configured. Platforms may choose previews automatically, but no image URL should be invented for export. The logo and all image assets are included. No favicon declaration or separate favicon file exists.

**Structured data:** only the homepage has JSON-LD, an Organization block. There is no LocalBusiness schema, aggregateRating, Review schema or FAQ schema. Gold stars and testimonials are visible static HTML; they are not structured review markup or a live Google review feed. Full JSON-LD:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://bedfordshiregutters.co.uk/#bfgr",
  "name": "Bedfordshire Fascia, Guttering & Roofline",
  "alternateName": "BFGR",
  "url": "https://bedfordshiregutters.co.uk/",
  "logo": "https://bedfordshiregutters.co.uk/assets/bfgr-logo.webp",
  "telephone": "+447446658953",
  "email": "bedsgutters@gmail.com",
  "sameAs": [
    "https://www.facebook.com/bedfordshiregutters",
    "https://www.instagram.com/bedfordshirefasciaguttering"
  ]
}
```

**Tracking:** no Google Analytics/GA4 tag, gtag.js, Google Tag Manager container, Facebook/Meta pixel, tracking consent script or authored Cloudflare Web Analytics beacon appears in the source. The historical Search Console–GA4 association does not itself install a tracking script. No Google verification HTML file/meta tag exists in source. Search Console ownership is evidenced by the public Google verification TXT record shown in section 8. Do not remove that DNS verification record simply because hosting moves. A Cloudflare challenge-platform script was injected in live HTML; it is edge infrastructure, not an authored analytics tag.

Full `dist/sitemap.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://bedfordshiregutters.co.uk/</loc></url>
  <url><loc>https://bedfordshiregutters.co.uk/media/</loc></url>
  <url><loc>https://bedfordshiregutters.co.uk/contact/</loc></url>
  <url><loc>https://bedfordshiregutters.co.uk/gutter-cleaning/</loc></url>
  <url><loc>https://bedfordshiregutters.co.uk/gutter-repairs-and-replacement/</loc></url>
  <url><loc>https://bedfordshiregutters.co.uk/fascias-soffits-and-guttering/</loc></url>
  <url><loc>https://bedfordshiregutters.co.uk/testimonials/</loc></url>
</urlset>
```

Full `dist/robots.txt`:

```text
User-agent: *
Allow: /

Sitemap: https://bedfordshiregutters.co.uk/sitemap.xml
```

The production sitemap has all seven canonical pages. Keeping page paths and hostname unchanged avoids a URL migration; retain the existing Search Console domain property and sitemap URL. No Search Console change-of-address action is needed merely to move hosting while keeping the same domain. Any new staging/Pages default hostname should be handled separately to avoid duplicate indexing; the source canonical remains production. This export does not change Search Console, Analytics, DNS or any live site configuration.

## 8. Domains, DNS records and the relationship between .com and .co.uk

**Current relationship:** the `.co.uk` apex is the only hostname attached directly to this Sites project; its certificate and custom-domain status are active. `.com` and both www hostnames issue permanent 301 redirects to the bare HTTPS `.co.uk` address, preserving path and query. They are not duplicate published sites. The `.com` is managed as a separate Cloudflare zone with different nameservers.

### Website records previously used for this setup

| Zone | Type | Name | Value | Proxy / certainty |
| --- | --- | --- | --- | --- |
| bedfordshiregutters.co.uk | A | @ | 162.159.143.30 | DNS-only; Sites target confirmed by Sites API and public DNS |
| bedfordshiregutters.co.uk | A | @ | 172.66.3.26 | DNS-only; Sites target confirmed by Sites API and public DNS |
| bedfordshiregutters.co.uk | TXT | _openai-site-verification | openai-site-verification=dy5hXrGyf_fNG4QyAWUAfHRhQ08RTWKODsXOwdBmMzw | Public verification record confirmed by Sites API and DNS |
| bedfordshiregutters.co.uk | A | www | 192.0.2.1 | Proxied redirect-only placeholder from prior setup; raw current zone record not accessible |
| bedfordshiregutters.com | A | @ | 192.0.2.1 | Proxied redirect-only placeholder from prior setup; raw current zone record not accessible |
| bedfordshiregutters.com | A | www | 192.0.2.1 | Proxied redirect-only placeholder from prior setup; raw current zone record not accessible |

192.0.2.1 is a documentation-range placeholder for Cloudflare edge-only redirect records, not the web server address. Public DNS for proxied names reveals Cloudflare edge IPs, not the configured origin value, so the current raw placeholder values and dashboard rule definitions cannot be certified without a Cloudflare account export. The old 80.2.121.128 address seen in early screenshots was the previous hosting target and is not the current `.co.uk` website target.

Sites also advertises `custom-domains.chatgpt.site.` as its subdomain CNAME target, but no such CNAME was required for the active apex in this setup. Do not copy the old Sites A targets as the new Pages destination. Add the custom hostname in the Pages project and use the DNS target Cloudflare supplies. Keep mail and Google verification records intact. Retain/verify the existing redirect rules before changing redirect-only records; no account-side export was available to enumerate unrelated rules.

### Existing redirect logic to preserve

For the `.co.uk` zone:

```text
Match expression: http.host eq "www.bedfordshiregutters.co.uk"
Target type: Dynamic
Target expression: concat("https://bedfordshiregutters.co.uk", http.request.uri.path)
Status: 301
Preserve query string: enabled
```

For the `.com` zone:

```text
Match expression: http.host in {"bedfordshiregutters.com" "www.bedfordshiregutters.com"}
Target type: Dynamic
Target expression: concat("https://bedfordshiregutters.co.uk", http.request.uri.path)
Status: 301
Preserve query string: enabled
```

These expressions reproduce the discussed setup and observed behavior; they are not claimed to be a fresh JSON export of your Cloudflare dashboard. Rule IDs, dashboard rule names/order, any unrelated zone rules, full WAF/bot policies, email-routing configuration, TLS settings and origin DNS values behind orange clouds cannot be read with the Sites tools. Root HTTP→HTTPS was observed as 302, provided by the old hosting layer; Pages may provide a different redirect status. Preserve the destination and select the required policy during cutover.

### Public DNS observed on 4 December 2026

Public verification TXT values below are intentionally shown because DNS values are public configuration, not API secrets. MX rows show the priority followed by the mail server. Cloudflare edge A answers are time-specific and must **not** be copied as new origin records.

| Name | Type | Public answer | TTL (seconds) |
| --- | --- | --- | --- |
| `bedfordshiregutters.co.uk` | A | `172.66.3.26` | 300 |
| `bedfordshiregutters.co.uk` | A | `162.159.143.30` | 300 |
| `bedfordshiregutters.co.uk` | TXT | `google-site-verification=JGOLLz41ygYUUICcjDglhWhGeFfMnMS6G50yAkLqkes` | 3600 |
| `bedfordshiregutters.co.uk` | NS | `pat.ns.cloudflare.com.` | 21600 |
| `bedfordshiregutters.co.uk` | NS | `kenneth.ns.cloudflare.com.` | 21600 |
| `bedfordshiregutters.co.uk` | MX | `99 route1.mx.cloudflare.net.` | 300 |
| `bedfordshiregutters.co.uk` | MX | `98 route2.mx.cloudflare.net.` | 300 |
| `bedfordshiregutters.co.uk` | MX | `80 route3.mx.cloudflare.net.` | 300 |
| `www.bedfordshiregutters.co.uk` | A | `104.21.70.19` | 300 |
| `www.bedfordshiregutters.co.uk` | A | `172.67.217.238` | 300 |
| `bedfordshiregutters.com` | A | `104.21.77.218` | 300 |
| `bedfordshiregutters.com` | A | `172.67.211.233` | 300 |
| `bedfordshiregutters.com` | NS | `joan.ns.cloudflare.com.` | 21600 |
| `bedfordshiregutters.com` | NS | `aaden.ns.cloudflare.com.` | 21600 |
| `bedfordshiregutters.com` | MX | `22 route1.mx.cloudflare.net.` | 300 |
| `bedfordshiregutters.com` | MX | `9 route3.mx.cloudflare.net.` | 300 |
| `bedfordshiregutters.com` | MX | `100 route2.mx.cloudflare.net.` | 300 |
| `www.bedfordshiregutters.com` | A | `172.67.211.233` | 300 |
| `www.bedfordshiregutters.com` | A | `104.21.77.218` | 300 |
| `_openai-site-verification.bedfordshiregutters.co.uk` | TXT | `openai-site-verification=dy5hXrGyf_fNG4QyAWUAfHRhQ08RTWKODsXOwdBmMzw` | 300 |

Original screenshots also showed Cloudflare Email Routing DKIM TXT `cf2024-1._domainkey` (value truncated in the screenshot). Its full value was not available from that evidence, so none is invented. Export/preserve all mail TXT/SPF/DKIM/DMARC/MX records from each zone before any DNS changes. This section fully records recoverable setup and public answers; it is not a complete privileged Cloudflare zone backup.

## 9. Third-party embeds, fonts, external services and scripts

| Dependency | How it is used | Included code / migration consequence |
| --- | --- | --- |
| FormSubmit, https://formsubmit.co/ | Native POST destination after enquiry submission; forwards email to Gmail; may show provider reCAPTCHA | Full integration HTML and JS included; external provider's private service implementation is not exportable |
| Facebook, https://www.facebook.com/bedfordshiregutters | Normal outbound anchor link with inline SVG icon | No SDK, iframe, tracking pixel or embed |
| Instagram, https://www.instagram.com/bedfordshirefasciaguttering | Normal outbound anchor link with inline SVG icon | No SDK or embed |
| Google Search, https://www.google.com/search?q=Bedfordshire+Fascia%2C+Guttering+%26+Roofline | Outbound Testimonials-page business lookup link | No Maps embed, Places API, review widget or automatic review refresh |
| System fonts | `system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif` | No font download/CDN; font rendering depends on visitor's device |
| Cloudflare edge challenge platform | Live HTML injected a short script which creates a hidden iframe and loads `/cdn-cgi/challenge-platform/scripts/jsd/main.js?ray=...` | Runtime infrastructure outside authored repository; emitted parameters vary by request; not a portable static asset or a site analytics tag |
| schema.org / W3C SVG / sitemap namespaces | JSON-LD or XML identifiers | Identifiers, not scripts or runtime API calls |

All loaded site CSS, JavaScript, SVG background decorations, logo, project photos and before/after comparison images are self-hosted under `/assets/`. SVG icon code is inline in each page. No iframe map, video embed, remote image, Google Fonts import, cookie widget, paid review plugin or external JavaScript library is referenced in the authored files. There is no service worker.

### Handover checks and limits

1. Deploy only the public website files, optionally with the two provided Pages adapters. Keep originals/audit/provenance files private.
2. Check the seven pages and all local assets. `audit/SHA256SUMS.txt` gives original tracked file hashes. Check gallery sliders/filtering, homepage enquiry scrolling, navigation bubbles, reduced-motion behavior, all reason pre-selections and contact success fragment.
3. Verify a single owner-authorized test enquiry reaches bedsgutters@gmail.com after the FormSubmit provider flow. This export did not submit one or inspect customer mail.
4. Before DNS cutover preserve each zone's complete DNS/rules settings. Keep Google verification and email-routing records. Match the current `.com` and www redirect semantics and query preservation.
5. Verify unknown URLs return 404 rather than a duplicate homepage; review redirect status differences and canonical links on the Pages staging host.
6. Eleven later pre-optimization photo originals remain pending the Drive reconnection. All published versions are already present, so this limitation affects the source-photo archive rather than visual site reproduction.

No site source was modified or republished and no domain was detached during export. This package contains no passwords, repository tokens or private keys. The old project manifest and public identifiers are provenance only.
