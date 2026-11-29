# Band 8

A small Duolingo-style trainer for the planning half of IELTS Writing Task 2. One drill a day, about five minutes, built to break the habits that keep good writers at Band 7.5.

## The daily drill

1. **Question type:** agree/disagree, discuss both views, causes and solutions, advantages vs disadvantages, or two-part.
2. **Parts:** select every part the question asks you to cover, and nothing it doesn't.
3. **Relevance filter:** keep or cut five ideas. True but off-topic ideas get cut.
4. **Position:** one exact sentence (or an overview when no opinion is asked), compared with a Band 8 model.
5. **Map one idea:** claim, because-chain, example, compared with two Band 8 maps and the question's trap.
6. **Spelling sprint:** three commonly misspelled words; the ones you miss come back more often.

Steps 1 to 3 and 6 are checked automatically. For steps 4 and 5, **Copy for Claude** puts your answers on the clipboard to paste into a chat with Claude for a proper grade.

## Where progress is stored

Streak, XP, history (including your written positions and idea maps) and spelling misses are saved in the browser's localStorage.

**Cloud sync (optional):** connect a GitHub token that has only the `gist` scope, and progress is also saved to a private (secret) gist named `band8-progress.json` in your GitHub account. The app finds or creates that gist, then merges and saves after every drill, so progress survives a cleared browser and follows you across devices. The token stays in that device's localStorage and is sent only to api.github.com. Disconnecting a device leaves the gist in place.

## Files

- `index.html`, `style.css`, `app.js`: the app (plain HTML, CSS and JavaScript, no build step).
- `drills.js`: the question bank (21 drills) and spelling list. Add drills by appending objects with the same shape.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```
