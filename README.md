# Oreoluwa Adeniyi · Portfolio ♡

A soft, chibi-inspired portfolio built with React (loaded from a CDN, no build step).
It features an animated hero, a sparkle cursor trail, scroll-reveal sections, searchable and filterable
project cards with Loom video demos, and animated bunny / tabby-cat mouse cursors that nap when you stop.

## Quick start

```bash
./run.sh            # serves the site at http://localhost:8000
./run.sh 3000       # or pick another port
```

Then open the printed URL. See [RUNNING.md](RUNNING.md) for the full steps and troubleshooting.

> Open it through a local server, not by double-clicking `index.html`. Browsers block
> the separate `.jsx` files when a page is opened straight from disk (`file://`).

## Project structure

```
index.html              Entry point: loads fonts, React, Babel, then every script in order
styles.css              All styling, colour variables and animations
assets/ore-hero.png     Painted hero (Ore + bunny, one image; the bunny is clipped out in code)
assets/ore-walk-sheet.png  4-frame walk cycle used by the loading screen
assets/Oreoluwa_Adeniyi_Resume.pdf  Downloadable resume
assets/bunny.png        Bunny sprite used by the loading screen
assets/cursors/         Awake + sleeping art for the animated bunny / Joa cursors
design-source/          Original exported art pages (git-ignored, kept as sources)
data/data.js            Projects, skills and tags: edit this to update content
components/
  hooks.jsx             Reveal-on-scroll, typing effect, active-section helpers
  Nav.jsx               Sticky navigation
  Header.jsx            Hero section
  About.jsx             About, pillars and skills
  Resume.jsx            Expandable resume timeline + PDF download
  Projects.jsx          Search, tag filters, category tabs, grid
  ProjectCard.jsx       A single project card (tilt effect, video trigger)
  VideoModal.jsx        Loom demo popup (Esc closes it)
  Contact.jsx           Contact section
  Footer.jsx            Footer
  ChibiOre.jsx          Painted hero: idle float, blink, pearl barrette, hoppable bunny
  PetCursor.jsx         Animated cursor: bunny, Joa over clickables, sleeps after 5s
  SparkleTrail.jsx      Cursor sparkle trail
  App.jsx               Wires everything together
```

Script order in `index.html` matters: data first, then hooks, then components, then `App.jsx` last.

## Common edits

**Add a project**: add an object to `projectsData` in [data/data.js](data/data.js):

```js
{
    id: 7,
    title: "My New App",
    description: "What it does.",
    emoji: "✨",
    cover: "linear-gradient(135deg,#ffd9c7,#ffb3c6)",
    demoLink: "https://...",   // use "#" to hide the Live Demo button
    githubLink: "https://github.com/...",
    isPublic: true,            // true shows the GitHub button
    loomEmbed: '',             // paste a Loom embed to enable "Watch Video"
    category: "frontend",
    tags: ["React", "CSS"]
}
```

Tags and category tabs update automatically.

**Update your resume**: edit `resumeData` in [data/data.js](data/data.js) (the timeline) and replace `assets/Oreoluwa_Adeniyi_Resume.pdf` (the download button).

**Change colours**: edit the variables at the top of `styles.css`.
**Change the typing lines**: edit the array in `components/Header.jsx`.
**Change the cursor size**: edit `SIZE` in `components/PetCursor.jsx`.

## Deploying

This repo is a GitHub Pages user site (`Oreo236.github.io`). Pushing to `main` publishes it.

```bash
git add -A && git commit -m "Update portfolio" && git push
```

## Notes

- React and Babel are loaded from a CDN, so you need an internet connection to run it locally.
- Babel compiles the JSX in the browser. That's fine for a portfolio, but moving to Vite
  would give faster loads if you ever want to optimise.
