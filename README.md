# Vinald

This is the personal website of Okiror Samuel Vinald, a computer engineer
building software under the name Vinald ("Ideas to Life"). It is a static
HTML/CSS/JS site, no build step or framework.

## Screenshots

| Home | Projects | About |
|---|---|---|
| ![Home page](assets/screenshots/home.jpg) | ![Projects page](assets/screenshots/projects.jpg) | ![About page](assets/screenshots/about.jpg) |

## Preview it

From this folder, run a local static server and open it in a browser:

```bash
python3 -m http.server 8787
```

Then visit `http://localhost:8787/`.

## Pages

- `index.html`: Home
- `about.html`: About
- `services.html`: Services
- `projects.html`: Projects (overview)
- `project-platform.html`, `project-mobile-app.html`, `project-automation.html`, `project-iot.html`: individual project case studies
- `resources.html`: Notes, case studies, and updates
- `contact.html`: Contact
- `privacy.html`, `terms.html`: legal placeholders

Each page shares the same header, footer, and design system, defined once in
`css/`.

## Structure

```
css/tokens.css         Color, type, spacing, shape, and motion design tokens
css/base.css            Reset and base element styles
css/components.css      Reusable components: nav, buttons, cards, stat band, forms, footer
css/styles.css           Entry stylesheet: imports the above, plus page-specific layout rules
js/main.js              Sticky header, mobile nav, scroll-reveal, animated counters, tabs, back-to-top
assets/logo/            Vinald logo files (navy, white, favicon)
assets/images/          Placeholder photography
```

## What's placeholder

No real project photography exists yet, so every photo slot in
`assets/images/` is a generic stock photo standing in for real project work.
The four case-study pages (`project-platform.html`, `project-mobile-app.html`,
`project-automation.html`, `project-iot.html`) describe plausible, representative
projects rather than real client work, since no real case studies have been
written up yet. Swap in real photography and real project write-ups as they
become available. The stats shown across the site (projects shipped, years of
experience, and so on) are placeholders and should be updated to real numbers.

Social links in the footer point to `#` since no real profiles were provided
yet.

## Known caveats

- Mobile layout (the hamburger nav, off-canvas menu, stacked grids) is
  defined in `css/components.css` media queries; test it in a real browser at
  a narrow width before relying on it.
