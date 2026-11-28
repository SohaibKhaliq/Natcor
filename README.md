# Natcor Enterprises — Demo Website

A demo UI built for Natcor Enterprises, Cape Town, to show in an email:
"we made this UI for you — is it good for you, shall we continue, let's have a
meeting and start work."

## What this is

- **Own original code**, written from scratch for this demo, in the style of
  the reference template the client was shown (look-and-feel reference only).
  No template files were downloaded, scraped or copied.
- 22 HTML pages: home, about, services, projects, team, blog, contact, plus
  15 service detail pages under `services/`.
- 1 shared CSS file (`assets/css/style.css`) + 1 shared JS file
  (`assets/js/main.js`). Bootstrap is loaded from its CDN only — no local
  Bootstrap copy.
- All images are local WebP files in `assets/img/`, downloaded from free
  stock sources (Unsplash). No hotlinked images, no AI-generated imagery.

## Client data

All company details, services, contact details, hours, CIDB registration
(10403724), testimonials and project labels use only the data supplied for
Natcor Enterprises. Testimonials name only Senzo Y., Daniel P., Fatima V.
and Marlene K.; projects are labelled "Sample project"; the team names only
Mario Pinto (Founder), with other roles given by trade only.

## Run locally

```bash
cd Natcor
python3 -m http.server 8000
# open http://localhost:8000/
```

## Status

Demo only — not a live client site. No shop, no cart, no pricing.
