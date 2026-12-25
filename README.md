# Jesus Espinar - Personal Portfolio

A responsive single-page portfolio adapted by hand from a web-development exercise. Built with semantic HTML, modern CSS and a small amount of vanilla JavaScript. No build step or npm installation is required.

## Visit the portfolio

Follow this link https://jesusespinardelacruz.github.io/PORTFOLIO_JESUS/

## What is included

- Professional profile, practical programming skills, and UI prototyping with Figma and Google Stitch
- Featured IOD CORE application with four real screenshots, an accessible full-size gallery and a link to the published MIT-licensed source
- Real project previews for the Python savings calculator and Hortelano Digital, alongside three published website references
- Work history, education and self-assessed language levels
- Responsive layout, mobile menu, accessible links and reduced-motion support
- Direct links to the user-provided websites: Dar el Pirata, Spirit Alchemy, El Nido de Artistas
- Link to the public Python calculator repository
- Downloadable English CV (`docs/Jesus_Espinar_CV_EN.pdf`)
- Contact by `mailto:`; copy-email control where supported

## File structure

```text
index.html                 Main HTML page
css/style.css              Design tokens and responsive styles
js/app.js                  Menu, scroll indicator, copy email, reveal animation
assets/jesus-portrait.webp Profile image from an earlier CV
assets/site-previews/    Cropped original site screenshots supplied by the user; Wix banner removed where present
assets/project-previews/ Four IOD CORE screenshots, original project logo, Python code screenshot and Hortelano Digital design preview
assets/favicon.svg         Custom favicon
docs/Jesus_Espinar_CV_EN.pdf English CV
LICENSE.txt                Original HTML5 Boilerplate license
```

## Run locally

You can open `index.html` directly in a modern browser. For an HTTP preview, run from the project directory:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`.

## Publish on GitHub Pages

1. Create a repository, e.g. `portfolio`.
2. Upload the contents of this folder to the root of the repository (keep `index.html` at root).
3. In repository Settings > Pages, select **Deploy from a branch**, branch **main**, folder **/(root)**.
4. Save, wait for deployment, then check the URL shown under Pages.
5. Test navigation, links, CV download and mobile layout on the deployed site.

Because all asset URLs are relative, the site also works under a GitHub Pages project subpath.

## Before making it public

- Confirm dates and roles; **Dar el Pirata** dates differ between historical CV versions.
- The downloadable CV and portfolio intentionally omit the personal phone number.
- The IOD CORE gallery uses screenshots from a reproducible local demo with entirely fictional data; the repository contains the code and local demo instructions, but no public hosted application.
- The supplied screenshot for Calculadora de Ahorros shows source code inside Visual Studio Code, not an interactive GUI. The Hortelano Digital asset is a website design preview.
- The website project cards use original supplied screenshot captures; El Nido has two genuine site screenshots.
- Check that the selected public code repositories are ready for recruiters.
- Independently open all three external website links before publication. El Nido de Artistas was confirmed accessible by the portfolio author.
- Confirm the precise CMS/platform used for Spirit Alchemy before describing its technology. A CMS-only label is used for now.
- Verify no private customer, personal, or project information has been committed.

## How to update content

Edit text and links in `index.html`. The main theme is charcoal (#1c1c1f), warm ivory (#f6f3ed) and copper (#c27054). The principal design colors are CSS variables at the top of `css/style.css`. Website previews use the original cropped screenshots stored in `assets/site-previews/`; update or replace them as required. IOD CORE source code is linked directly to `https://github.com/jesusespinardelacruz/iod-core`; no hosted application is claimed. The image gallery uses a native `<dialog>` and works without external JS dependencies.

## Credits and licensing

Adapted from the user's supplied HTML/CSS/Sass portfolio exercise. The original source includes an HTML5 Boilerplate MIT-style license; retained as `LICENSE.txt`. All placeholder Adam Keyes branding, stock project screenshots and original external social links have been removed.

## Final release checks

- The featured IOD CORE project links to its public repository, not a hosted app. It is a local single-user application without authentication.
- Verify portfolio and GitHub URLs and all downloaded documents in an incognito browser.
- Confirm that published HTML, PDF and any public files contain no telephone number or client data.
- Confirm that the real IOD CORE screenshots, Python code preview and Hortelano Digital design image remain available under `assets/project-previews/`.


## Career timeline
The background section names the 2023-2026 hospitality leadership roles at Rosarito Café and MYOGA. The downloadable CV matches this version.
