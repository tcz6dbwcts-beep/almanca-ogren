# Design references

Websites to learn from when designing or changing this app. The owner approved the first list. The motion list was chosen for them.

## How to use this file
- The design rules in `README.md` win. If a reference disagrees with them, follow the README.
- Pick one or two references for a task, say which, and say what you are borrowing. Never mix many.
- Borrow the principle: rhythm, restraint, timing, how an idea is explained. Never copy artwork, logos, characters, text or code.
- Sites change. These notes describe December 2026, seen as the home page and a short scroll. Open the site again before relying on a detail.
- Don't add screenshots or recordings of these sites here. This repository is public and the images belong to others.

## Motion
| Site | Borrow | Leave |
|---|---|---|
| [GSAP](https://gsap.com) | Shapes and letters act out the word they sit beside. Closest to this app, where a picture acts when its word is spoken. | Everything moving at once; long pinned scrolling |
| [Lando Norris](https://landonorris.com) | One strong idea: a helmet appears over a portrait. A signature draws itself, then the page rests. | Heavy images and 3D |
| [Lusion](https://lusion.co) | The loading mark opens up into the page, so one thing becomes the next. A line leads the eye down. | Heavy 3D; waiting for a loader |
| [Dennis Snellenberg](https://dennissnellenberg.com) | A big name slides with the scroll. Round buttons drift slightly behind the page, and list items show a preview. | Effects that need a mouse; most learners are on phones |
| [Exo Ape](https://www.exoape.com) | Headings rise from behind an edge. Pictures move at slightly different speeds, which gives depth. | Slowed-down scrolling |
| [Obys](https://obys.agency) | One picture in focus takes colour while the rest stay grey. Fits colour as a reward. | Tiny grey text |
| [Collins](https://wearecollins.com) | The background colour changes between chapters, so each section has its own mood. | Coloured backgrounds here: colour belongs to the articles |
| [Aristide Benoist](https://aristidebenoist.com) | A long strip of thin pictures. Only the active one lights up. | Very dark, low-contrast text |
| [Igloo](https://www.igloo.inc) | An object builds itself from an outline into a solid form, like a lesson picture being painted. | 3D graphics; the size of the download |
| [animations.dev](https://animations.dev) | Small, quick, purposeful interface motion. Best guide for buttons, answers and cards. | The long sales page |

### What this means for the app
- Motion must teach or confirm something: a word's meaning, its article, a right answer, progress, or where a picture went.
- One main movement at a time. Give the big moment to finishing a lesson, not to every tap.
- Learners repeat answers and cards hundreds of times, so keep that motion short and never make them wait for it.
- Animate `transform` and `opacity` where possible, and reuse the `--out` curve in `style.css`.
- Prefer plain CSS and JavaScript. The app has no build step and must work offline.
- Keep everything off under "reduce motion", and check on a real phone.

## Friendly and playful
| Site | Borrow | Leave |
|---|---|---|
| [Duolingo](https://www.duolingo.com) | One drawing style carries the brand. Buttons look pressable. One main action. | Its owl, green and characters |
| [Babbel](https://www.babbel.com) | A warm, grown-up tone; strong serif headings; real objects as pictures | The single italic word in a heading |
| [Family](https://family.co) | Simple shapes with faces make a hard subject easy. Colour stays in the drawings. | The row of three small cards |

## Calm products
| Site | Borrow | Leave |
|---|---|---|
| [Things](https://culturedcode.com/things/) | Restraint: one icon, one paragraph, one link | The centred layout |
| [iA Writer](https://ia.net/writer) | The page behaves like the product: plain, focused, built from type | Its monospaced look |
| [Linear](https://linear.app) | Precise spacing; small, confident type; the real product on show | The much-copied dark theme |
| [Craft](https://www.craft.do) | A handmade, physical world carried through every picture | The see-through floating menu |

## Bold brands
| Site | Borrow | Leave |
|---|---|---|
| [Daylight](https://daylightcomputer.com) | One scene explains the promise before any text | Many floating boxes |
| [Teenage Engineering](https://teenage.engineering) | A strict grid of objects in one style; a drawn menu | Tiny grey text on black |
| [Stripe Press](https://press.stripe.com) | Browsing the objects is the design | Heavy 3D |
| [Apple AirPods Pro](https://www.apple.com/airpods-pro/) | Pictures explain better than a feature list; the main action stays close | Its scale |

## Type and portfolios
| Site | Borrow | Leave |
|---|---|---|
| [Rauno Freiberg](https://rauno.me) | Huge type and one flat shape are enough to be memorable | Sideways scrolling for tasks |
| [Emil Kowalski](https://emilkowal.ski) | One text size and careful spacing | The emptiness, for new visitors |
| [Locomotive](https://locomotive.ca/en) | Sudden, confident changes of scale | The loading animation |
| [Pentagram](https://www.pentagram.com) | A menu written as a sentence you complete | Text over busy images |

## Clear and useful
| Site | Borrow | Leave |
|---|---|---|
| [GOV.UK](https://www.gov.uk) | Links say where they go; large text; strong accessibility | Its crown, logo and typeface |
| [Are.na](https://www.are.na) | Explains itself in a short list of plain words | Very small desktop text |
| [Cosmos](https://www.cosmos.so) | The main tool is the first thing on the page | Moving pictures behind text |
