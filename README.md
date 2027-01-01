# Agents, Layer by Layer

Nine visual guides with 147 lessons about building and operating AI agents. Start with [Orchestration](orchestration/) or choose any topic from the [guide catalog](./).

## Run locally

Serve the repository root with a static HTTP server:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/. The shared React reader and D3 illustrations are bundled locally; no API key, package install or bundler is needed.

## Project layout

- Each guide has an unchanged route, lesson content in `lessons.js`, interactive examples in `patterns.js`, original diagram code in `scenes.js`, and static diagram previews in `previews.js`.
- `shared/reader/` contains the common reader, catalog, feed and appearance; third-party dependencies include their licenses.
- The [news archive](news-archive.html) retains older research and industry updates.
- The reader regression workflow checks all 147 lessons at five viewport sizes and opens original illustrations.

The nine guides retain their original sequence. On a lesson, use the directory or previous/next lesson links; the orchestration guide additionally supports browsing the ten orchestration patterns independently.
