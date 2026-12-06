# Running locally

The site has no build step and no `npm install`. You only need a local web server.

## Steps

1. **Open a terminal in the project folder**
   ```bash
   cd /Users/oreoluwaadeniyi/Oreo236.github.io
   ```

2. **Start the server** (pick one)
   ```bash
   ./run.sh                    # recommended, serves on port 8000
   ./run.sh 3000               # custom port

   python3 -m http.server 8000 # same thing, by hand
   npx serve .                 # if you prefer Node
   ```
   If `./run.sh` says permission denied, run `chmod +x run.sh` once.

3. **Open the site** at <http://localhost:8000>.

4. **Edit and refresh.** Change any file, save, then reload the browser (Cmd+Shift+R for a hard refresh).

5. **Stop the server** with `Ctrl+C`.

## Why not just open index.html?

The page loads its `.jsx` files with separate requests. Browsers block those from `file://`,
so you'd get a blank page. A local server avoids that.

## Troubleshooting

| Problem | Fix |
|---|---|
| Blank page | Open DevTools (Cmd+Option+J) and check the Console. Usually a typo in a `.jsx` file or you opened it via `file://`. |
| `Address already in use` | Another server is on that port. Use `./run.sh 3001`, or free it with `lsof -ti:8000 \| xargs kill`. |
| Old version still showing | Hard refresh (Cmd+Shift+R). |
| No fonts or icons | You're offline. Fonts, React, Babel and Font Awesome all load from CDNs. |
| `X is not defined` in the console | Script order in `index.html` is wrong. Data, then hooks, then components, then `App.jsx` last. |
| Pet cursor or sparkles missing on phone | Expected: they only run with a mouse (fine pointer); touch devices keep their normal behaviour. |
