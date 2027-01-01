# Agents, Layer by Layer

Nine visual guides with 147 lessons about building and operating AI agents. Start with [Orchestration](orchestration/) or choose any topic from the [guide catalog](./).

## Try a lesson

Open [Interactive examples](https://jk1224-23.github.io/agents-layer-by-layer/#examples) to search all 25 examples or filter by guide. **Previous** and **Next** follow the filtered list. **Back to examples** restores the filters and returns to the current card. **Open in guide** switches to the full lesson sequence.

In the reader, choose **Browse** to jump to another lesson, guide or example. Interactive lessons carry a **Try it** label. Simulations use fictional data and make no external requests.

- [Tool use](https://jk1224-23.github.io/agents-layer-by-layer/orchestration/#tool-use) follows a request through an ownership check.
- [Prompt injection](https://jk1224-23.github.io/agents-layer-by-layer/safety/#prompt-injection) separates document text from permission to act.
- [Human oversight](https://jk1224-23.github.io/agents-layer-by-layer/safety/#human-oversight) compares five review policies.
- [Memory rings](https://jk1224-23.github.io/agents-layer-by-layer/memory/#memory-rings) explores where a return request belongs.
- [Context window](https://jk1224-23.github.io/agents-layer-by-layer/memory/#context-window) lets you allocate a fixed budget.

## Learning progress

Open a lesson, then choose **Continue learning** on the homepage to return to it. This restores the guide or the filtered example sequence. Use **Mark complete** at the end of a lesson to count it. Select **Completed** to undo. Each lesson counts once across all entry points.

The browser saves the last lesson, any active example filters, and completed lesson keys on this site. There is no login or cross-device sync. **Reset progress** on the All guides tab asks for confirmation and preserves the theme. If browser storage is blocked the reader remains available.

## News

The date above the filters is the newest publication date in the full feed. Categories show their counts and appear only when populated. The weekly review warning appears after seven calendar days without a new story, using New York dates. A quiet week can trigger this indicator even after a successful review.

## Run locally

Serve the repository root with a static HTTP server.

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/. The shared React reader and D3 illustrations are bundled locally. No API key, package install or bundler is needed.

## Project layout

- Each guide has an unchanged route, lesson content in `lessons.js`, interactive examples in `patterns.js`, original diagram code in `scenes.js`, and static diagram previews in `previews.js`.
- `shared/reader/` contains the common reader, catalog, feed and appearance; third-party dependencies include their licenses.
- The [news archive](news-archive.html) retains older research and industry updates.
- The reader regression workflow checks all 147 lessons at five viewport sizes in both themes. It checks the diagrams for overlapping labels and exercises the interactive controls.

The nine guides retain their original sequence. On a lesson, use the directory or previous/next lesson links. The orchestration guide additionally supports browsing the ten orchestration patterns independently.

## Keeping the example directory current

After changing guide names, lesson order or example metadata, run `node scripts/index-examples.js` and commit the updated index. The site serves a lightweight directory without fetching the nine full guides. The regression workflow checks the index against the source lessons.

## Bookmark compatibility

The Orchestration reader accepts numeric links such as `?step=13` on its current path. An explicit fragment such as `#human-review` takes priority. Step IDs follow the original source, including the nonsequential IDs near the end of the guide.

GitHub Pages serves project sites under their current repository name. Only the host that receives the old address can redirect requests from that path. To prepare the eleven forwarding pages for the former site, run the following command with a new output directory outside the repository.

```sh
node scripts/build-redirects.js ../forwarding-pages
```

Publish the generated directory contents at the former path on an account-level host. Each page preserves the query string and fragment and provides a direct fallback link. Keep the existing GitHub repository redirect intact. [GitHub explains how repository renames affect project sites](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository).
