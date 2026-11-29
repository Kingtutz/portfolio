# Portfolio

Charlie Thörnberg's developer portfolio: https://charliethörnberg.se/

A static site with no build step and no dependencies. It is hosted on GitHub Pages
from the `main` branch.

## Structure

```
index.html          All page content: home view and one <article> per project
favicon.svg         CT monogram logo (favicon.ico is the fallback for older browsers)
site.webmanifest    App name and icons for "Add to home screen"
icons/              PNG versions of the logo for phones and app icons
css/
  tokens.css        Colours, fonts and sizes, with the dark theme
  base.css          Reset, typography, header, footer and shared components
  home.css          Hero, dartboard, about, project list, toolbox, contact
  project.css       The in-depth project pages
js/
  dartboard.js      Draws the dartboard illustration in the hero
  projects.js       Opens a project page from the URL hash, e.g. #darteye
  contact.js        Copy button for the email address
img/                Project screenshots
CNAME               Custom domain for GitHub Pages
```

## Run locally

Open `index.html` in a browser. Everything works straight from the file.

## Add a project

1. Add a summary to the project list in `index.html` (an `<article class="project">`),
   with its title linking to `#your-project-id`.
2. Add the full page inside `<div id="projects">` as
   `<article class="case" id="case-your-project-id" data-case="your-project-id" data-title="Name" hidden>`.
   Copy an existing project's markup to get the same sections.
3. Put screenshots in `img/`.

The Previous / Next links between projects are generated from the order of the
articles, so no other changes are needed.
