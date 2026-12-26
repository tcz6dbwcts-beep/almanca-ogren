# Adding a lesson

Instructions for Claude. In a new chat, write: "Follow NEW_LESSON.md. Next lesson: <topic>".
Read `README.md` and `REFERENCES.md` first and follow them.

## Setup the owner does
- Use the `almanca-ogren` environment (it has `GEMINI_API_KEY`).
- Its allowed hosts need: `generativelanguage.googleapis.com`, `www.goethe.de`, `de.wiktionary.org`, `www.dwds.de`, `www.duden.de`.

## Unfinished: sound for the first B1 lesson
Delete this section once it is done.
- `lessons-b1.js` (unit `b1-02`, Relativsätze) has no recordings yet. It is on the branch `claude/bold-ptolemy-qwt9dg` until merged into `main`.
- Record it, then add `"b1"` to the list in `loadPack` (`app.js`) and `audio-b1.js` to `HEAVY` (`sw.js`).

## For every lesson
One lesson at a time. If no topic is given, take the next unfinished unit in `course.js`.

1. **Check the facts.**
   - Level and vocabulary: the Goethe-Institut word list for that level.
   - Articles, plurals, verb forms: DWDS or German Wiktionary.
   - Spelling and grammar rules: Duden or another reliable reference.
2. **Write your own** explanations and exercises, in Turkish. Never copy a source's text.
3. **Use the same structure** as the other lessons (top of `lessons-a1.js`). Name the sources at the top of the lesson file.
4. **Draw a picture** in the style of `pictures.js`, easy to recognise and unlike the others. Add it to `UNIT`.
5. **Record the sound** with `make_audio.py`: Google Gemini, voice `Charon`, same settings as the existing packs (see "Audio" in `README.md`). Pass only that level's texts, so only its pack is written. Report any clip marked "please listen".
6. **Test.** Every exercise accepts its right answer. Screenshot phone and desktop and look at the images.

## Finish
- Report briefly: what was added, what was checked against which source, what was not checked.
- Keep the work on a branch and ask before publishing.
- Never show or commit the API key.
