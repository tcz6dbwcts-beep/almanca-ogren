# Almanca Öğren

A step-by-step German course (A0 → B2) for Turkish speakers. All explanations are in Turkish.
It is a plain static site (HTML, CSS, JavaScript): no build step, no server, no database.

## Features
- **Dersler:** course map from A0 (beginner preparation) to B2 with a recommended next lesson. Each lesson has a picture that is painted as you answer correctly; 70% or higher completes it.
- **Gramer:** every grammar rule from the lessons on one searchable page. The example under each rule is the section's `peek` text; without one it is taken from the section itself.
- **Testler:** a quiz per lesson, an article drill (der/die/das), a mixed review test and a listening drill.
- **Kartlar:** vocabulary flashcards with spaced repetition (Leitner boxes), in sets of 20 at most: started cards that are due come first, then new words in lesson order. An unfinished set is remembered in `sessionStorage` (`almanca-kart-seti`) until the tab is closed. Boxes and dates are saved only in the normal progress record.
- **Pronunciation:** natural recordings of every word and sentence (`audio-a0.js`, `audio-a1.js`, `audio-a2.js`, `audio-b1.js`), made with Google Gemini text-to-speech (voice "Charon", model `gemini-3.8-flash-tts`). Packs load in the background, one after the other, and never hold up a page. Anything without a recording falls back to the browser's German voice; Settings lets you pick that voice.
- Progress is saved in the browser's `localStorage`. Settings has export/import to move progress to another device.
- Light/dark theme; on phones the main links sit in a bar at the bottom of the screen.

## Design rules
- **Idea: you learn German by colouring it in.** The page is white with dark lines. Strong colour comes from the three articles only: der blue, die red, das green. Every drawn noun uses tones of its article's colour, so *der Apfel* is a blue apple.
- **Pictures are progress.** Each lesson has a picture. It starts as an outline, paint rises in it with every correct answer, and it is complete at 70%. The first answer already paints at least a fifth, so it can be seen (`shift` in `pictures.js`). The Gramer tiles follow the same rule: outline until the lesson is passed, then full colour.
- The headings and intros of Dersler, Gramer, Testler, Kartlar and Ayarlar are written in `index.html` (`pageHead`), so they show before the lesson files load. Change them there.
- **Yellow** (the yellow of German town signs) marks the next lesson and correct answers. A level sign gets a red stripe when the level is finished, like the sign at the end of a German town.
- **German is always set in the serif font** (Besley): `[lang="de"]`, `.de`, and `<i>` inside lesson text. Turkish uses Atkinson Hyperlegible Next, which keeps ı, i, l and I easy to tell apart.
- Right and wrong are never shown in green and red, because those colours belong to *das* and *die*. Right is yellow with a tick, wrong is a dashed outline with a cross. In the article drill only a right answer floods the scene with colour.
- Motion shows something: a picture acts when its word is spoken, colour spreads from the right article, a tapped picture travels into its lesson. All of it is off under "reduce motion".
- **Finishing a lesson is the one big moment** (`celebrate` in `app.js`, `.result.pass` in `style.css`). The picture comes from the quiz to the stage and gets its last paint, its colour floods the screen while its word is spoken, then the view pulls back to its place on the street. It lasts about four seconds, plays in full only the first time a lesson is passed, and any tap or key skips it. Later passes and "reduce motion" show the same final screen.
- Every page ends on the street: all lesson pictures on one ground line, painted as far as the learner has got. It is hidden during tests.
- **All German text goes through `german()` in `app.js`.** It does two things:
  - It keeps an article and its noun on one line, with a no-break space added when the text is shown. Don't put no-break spaces in the lesson files.
  - It colours der/die/das only when it is the noun's own article, or *die* before a known plural. *die Wand* is red. *der Wand* (Dativ) stays plain, because blue would teach the wrong gender.
- The noun list is built from the lessons and from `pictures.js`. Nouns that only appear inside sentences are listed by hand in `NOUNS`. A noun in neither place is coloured only in the lessons before the cases are taught, and never after a preposition.
- Wrong examples (after ✗, up to ✓) are never coloured: colour only marks what is right. Questions and answer options are not coloured either, because that would give the answer away.
- German in lesson tables and answer options is recognised automatically (`langOf`, `germanGroup`), using words taken from the lessons. German inside Turkish sentences (mistake boxes, hints, answer explanations) is found by `germanRuns`.
- All tokens (colours, type scale, spacing) are at the top of `style.css`. Text meets WCAG AA in light and dark mode.
- `REFERENCES.md` lists websites to learn from, with what to borrow and what to leave. Read it before design work; the rules here win.

## Pictures
- `pictures.js` holds the drawings in a short notation, explained at the top of the file. Keys are nouns with their article (`"der Tisch"`).
- List every noun with its article (`"der Käse"`, not `"Käse"`), otherwise it gets no colour, picture or place in the article drill.
- To draw a new noun, add a line. Word lists, flashcards and the article drill pick it up on their own.
- `TOP` in the same file holds the upper edge of low drawings, so paint rises evenly. A new drawing works without an entry.
- The `UNIT` table links each lesson to its picture. A new lesson needs an entry there.

## Run locally
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000. Opening `index.html` directly in a browser also works.

## Use it like an app, also offline
- `manifest.webmanifest`, `icon-*.png` and `sw.js` let the site be added to a phone's Home Screen and work without internet. Lessons and sound are stored on the device shortly after the first visit.
- With internet, the newest version is always loaded, so nothing needs a version number. If you add a new file, also list it in `sw.js`.
- **iPhone and iPad:** Safari can delete a site's saved progress after seven days without a visit. Sites opened from the Home Screen are exempt, so add it there before the first lesson. The home page reminds the learner.

## Deploy (free)
**GitHub Pages:** put all files in a public GitHub repository, then **Settings → Pages → Deploy from a branch → main, / (root) → Save**.
The site appears at `https://<user>.github.io/<repository>/` after a minute or two.

Any other static host works too (Cloudflare Pages, Netlify: no build command, publish directory `.`).
`render.yaml` is only used by Render and can be deleted if you don't use Render.

## Audio
- `audio-*.js` files hold the recordings (MP3, base64) keyed by the exact text the page speaks.
- `make_audio.py` regenerates them with Gemini (needs `numpy` and `ffmpeg`): export the list of texts from the running site with `copy(JSON.stringify(window.__speechTexts()))` (browser console) into `texts.json`, set `GEMINI_API_KEY` in the environment, then run
  `python make_audio.py texts.json Charon .`. Never commit the key.
- **Only new or changed texts are recorded.** Other clips are reused from the committed `audio-*.js` files; `.audio-cache/` keeps the audio of a run that stopped halfway. Another voice or model records everything again. To redo one bad clip, delete it from its pack and from `.audio-cache/`.
- Many texts go into each request (the free plan allows few a day). The script cuts the audio at the pauses, has another Gemini model transcribe the pieces and matches them to the texts; listen to the clips it lists as "please listen".
- New lessons work without regenerating: their texts simply use the browser voice until the packs are rebuilt.

## Files
All files sit in one folder (no subfolders), so they can be uploaded from an iPad or phone.

## Adding lessons
- `sw.js`, `manifest.webmanifest`, `icon-*.png`: Home Screen app and offline use.
- `pictures.js`: the drawings and which lesson uses which.
- `font-*.woff2`: the two typefaces, open licence in `fonts-license.txt`.
- `og.png`: the preview picture for shared links (WhatsApp and others). It and the site address are set in the head of `index.html`: change the address there if the site moves.
- `course.js`: the course map (levels and units).
- `lessons-a0.js`: A0 beginner lessons (5 units) — how German works, words you know, spelling, survival phrases, grammar terms.
- `lessons-a1.js`: A1 lessons (all 12 units complete).
- `lessons-a2.js`: A2 lessons (all 10 units complete).
- `lessons-b1.js`: B1 lessons (so far units 1–5).
- When a new level opens, also update the words "A0'dan B1'e" on the first page (`welcome` in `app.js`).
- To add a lesson, add `window.LESSONS["<unit id>"] = { ... }` in the same format; the unit becomes available automatically. Add its picture to `UNIT` in `pictures.js`.
- For B2, create `lessons-b2.js`, add a `<script>` tag in `index.html` and list it in `sw.js`.

The format of sections and exercise types is documented at the top of `lessons-a1.js`. Each lesson can also have `summary` (the recap shown at the end) and each question an `ex` (the explanation shown after answering).
