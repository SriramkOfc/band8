# AI Engineer Daily

Adaptive AI engineering interview practice. Live at https://sriramkofc.github.io/band8/ai/

- `content/` question bank and checked sources. `python3 content/check.py` runs every code answer, `python3 content/export.py` rebuilds `bank.js`.
- `engine.js` adaptive engine, `simulate.js` simulated learners (`node simulate.js`).
- `store.js` saving: one event per answer, merged by union and replayed. Uses the IELTS page's gist and AI key, and writes only `aieng-progress.json`. Weekly questions are read from `aieng-packs.json` in the same gist: `{"packs":[{"date":"","items":[],"sources":[]}]}`.
