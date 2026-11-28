# Natcor Enterprises — Demo Site (Brickox template, Natcor content)

Demo website for **Natcor Enterprises** (Cape Town contractor), built from the
actual **Brickox — Construction and Industry Template** (XpressBuddy,
ThemeForest item 62282790, $16). The template's real HTML/CSS/JS, layout,
colours (orange-red / cream / black), typography and animations are kept
exactly — only the content was changed to Natcor. This is a **demo only**;
a Brickox licence must be purchased before any final client work.

## Structure — 22 HTML pages

| Page | Notes |
| --- | --- |
| `index.html` | Hero, founder quote, 4-phase history, 4 headline services, process, 3 featured projects, Why Best, 4 real testimonials, FAQ (5), CTA, 3 blog posts |
| `about.html` | Story, stats (20+ years / 15 services / 6 days open), "Natcor at a Glance" (CIDB 10403724, Western Cape) |
| `services.html` | All 15 Natcor services |
| `services/*.html` | 15 service detail pages (build-renovation, painting, roofing-waterproofing, security, carport, garage-automation, electrical, building, tiling, plastering, roof-cleaning, home-alarms, cctv, access-control, fibre) |
| `projects.html` | 6 sample projects, filterable |
| `team.html` | Mario Pinto (Founder & Director) + 5 trade-role team members |
| `blog.html` | 5 Natcor posts (roofing, security, renovation, painting, tiling) |
| `contact.html` | Form with all 15 services, 1 Natcor office, Cape Town map |

## Real Natcor data used

- Phone **+27 72 106 3711**, email **mariopinto003@gmail.com**
- Address **268 2nd Avenue, Lotus River, Grassy Park, Cape Town, 7951, South Africa**
- Hours Mon–Fri 08:30–16:00, Sat 08:30–12:00, Sun Closed · CIDB Reg **10403724** · Area: all Western Cape · 20+ years
- Founder **Mario Pinto** · Testimonials: Senzo Y., Daniel P., Fatima V., Marlene K. (real names only; quote wording is short demo copy)
- Footer also lists **hello@sohaibkhaliq.com** as website contact.

## What was removed vs the template

Shop / Shop Details / Cart / Checkout, Career / Career Details, History,
home-2/3/4, index-2, blog-details, project-details, the "Trusted By"
brand-logo strip, the fake "4.8/5 from 26 reviews" rating, all dollar
pricing, and the San Francisco / Toronto / London offices. FAQ section and
"Get a Free Estimate" buttons added.

## Notes

- All 22 JS files, 11 CSS files and 128 images are local — no hotlinks.
  Google Fonts (Oswald + Plus Jakarta Sans) load from Google's CDN.
- The template shipped a **breadcrumb bug**: `--bs-breadcrumb-divider` was
  set to the demo URL `https://html.xpressbuddy.com/` in both `main.css`
  and `bootstrap.min.css` (breadcrumbs would show a URL). Fixed to `"/"`.
- Text kept short, same length as the template's copy, so the UI/UX is
  unchanged. No ZentaCode, no Sonia, no Brickox name anywhere on the site.
- Logo is a text SVG (NATCOR + CONSTRUCTION) with the template's brick mark.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

All 22 pages + CSS/JS/hero image verified HTTP 200 locally.
