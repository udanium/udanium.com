# udanium.com — 2027 redesign

Static HTML/CSS/JS with no build step, ready for GitHub Pages.

```
index.html          Homepage (Figma "MBA - frame", node 2332:3)
about.html / .css    About page
theme.css           Shared tokens, type treatments (T01–T34), header, footer, dark mode
theme.js            Shared header: mobile menu, appearance toggle, selected nav state
home.css / home.js  Homepage layout, hover motion, collapsible case studies
assets/home/        Exported Figma assets
work/               Case study hub + 7 case studies (restyled to the same system)
.nojekyll           Tells GitHub Pages to serve files as-is
```

## Deploy
1. Create a repo (for example `udanium/udanium.com`) and upload everything in this folder to the repo root.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / root.
3. Custom domain: enter `udanium.com` in Pages settings (this creates a CNAME file), then at your registrar add the four GitHub Pages A records for the apex domain and a `www` CNAME to `udanium.github.io`. Turn on *Enforce HTTPS* once the certificate is issued.

## Still to supply
- Resume and playbook link to Google Drive (set the files to "Anyone with the link" so visitors can open them).

## Additions beyond the Figma frame (proposed)
Responsive breakpoints (1211 / 1100 / 980 / 760 / 420), the mobile menu, hover/lift timings, the dark appearance behind the sun icon, and the type-role mapping on case study pages. All are marked `PROPOSED` in the CSS.
