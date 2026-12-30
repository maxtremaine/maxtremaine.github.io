# AGENTS.md

Instructions for any AI agent working in this repository.

This is Max Tremaine's personal website. It should be extremely minimal and resource-rich: as little code as possible, and plenty worth reading. The site represents Max, so everything down to the rails should be well thought out, which here means minimal. Your job is to keep it that way.

Minimal describes the code. Articles, quotes, books, and links are the resources, and there is room for more of them.

## Before you add code

Stop at the first of these that works. Config files and dependencies count as code.

1. Leave it out.
2. Use plain HTML.
3. Load it from a CDN. Pick the smallest library that does the job.
4. Write it here, in as few lines as you can. Tell Max why the first three didn't work.

**Argue for less.** When Max asks for a feature, offer the smallest version that does the job, and say so if the site would be better without it. If a page feels flat, suggest better words or type before you add an element. Before you hand work over, reread your diff and delete anything the page works without.

**No build step.** Browsers get the `.html` files exactly as Max sees them here, so nothing is compiled, bundled, or generated. `serve`, for local previews, is the only npm package. Don't add another.

**Pin what you load.** Ask the CDN for an exact version, and give scripts an `integrity` hash. Someone else's release should never change this site.

## Write HTML that Max can read

Max reads the `.html` files themselves. Each one should make sense from top to bottom in a plain text editor.

- **Put the words in the HTML.** Don't insert them with a script. Two pages predate this rule, so don't copy them: `src/index.js` fills the home page from `src/data.json`, and `article.html` loads its text from `html/`.
- **Style the tags.** A classless stylesheet fits this site. A framework that needs `class="mt-4 flex text-lg"` on each element doesn't, even from a CDN.
- **Keep the markup plain.** Leave out minified code, generated markup, and wrapper elements that exist only for styling.

## Run and check

- `npm i`, then `npm test`, starts a web server at `http://localhost:3000`. It doesn't run the tests, and it keeps running until you stop it.
- The tests run in a browser at `http://localhost:3000/test`, which loads Mocha and Chai from unpkg.com. Every test must pass.
- Preview an article at `/article?key=theBatchFramework`. The local server drops the key if you use `/article.html`.
- Look at your change at phone and desktop widths before you call it done.

## Publish with care

- **`main` is the live site.** Nothing checks a push before it's public. Work on a branch, and leave the merge to Max.
- **The words are Max's.** Suggest edits to them, and make those edits only when Max agrees.
- **Everything here is public, this file included.** In `src/data.json`, `"public": false` keeps a quote off the page, but anyone can still read it in the file.
- **`src/data.json` is kept by hand.** When you change it, set `lastUpdated` to today's date. Give a new article `"order": 1`, and move the others down by one.

If your change makes a line in this file wrong, fix that line in the same change.
