# Features — Whispers of the Stars

Updated every time a component is finished. ✅ = done and tested.

## Website

- ✅ **Shared header and navigation** — Flexbox bar with the star logo, three page links and a Play button. The current page is underlined in candle yellow (`aria-current`). Below 720px the links fold into a Menu button that `js/site.js` opens and closes.
- ✅ **Home hero** — Full-width title-screen art from the game with the title, a short pitch, two buttons and three quick facts. On phones the cottage picture sits above the text instead of behind it.
- ✅ **“One night at the cottage”** — CSS Grid of four steps (knock, catch two stars, journal, reaction), each with a real game screenshot. Two columns on desktop, one on phones.
- ✅ **Eight stars** — Grid of buttons, one per star, with its symbol, meaning and musical note. Clicking plays that note with the Web Audio API (same pitches as the game). 4 → 2 → 1 columns as the screen narrows.
- ✅ **Glove + cabinet section** — Two-column split with stats (5 visitors, 8 stars, 320 readings, 0 audio files) and a photo of the finished cabinet with the glove.
- ✅ **Ending call-to-action** — Dawn journal screenshot with a button into the game.
- ✅ **Visitors line-up** — The five villagers drawn in the game, standing in a row; each one links to their section.
- ✅ **Visitor stories** — One article per villager: portrait panel (sticky on desktop), when they knock, name, role and age, their question as a pull quote, story, theme tags and three possible outcomes. Panels alternate sides on desktop.
- ✅ **“One star, five meanings” explorer** — Star buttons built from `js/visitors-data.js` (text exported from the game). Choosing a star lists what that star means for each of the five villagers and plays its note. Uses `aria-pressed` and `aria-live`.
- ✅ **Feedback table** — Six rows of critique → change. On phones each row becomes a stacked card with labels.
- ✅ **Glove wiring diagram** — Inline SVG showing the Nano 33 IoT, D2 and GND wires and the copper tape on two fingers.
- ✅ **Tech cards + expression strip** — Grid of six cards and an image of Mara's six expressions.
- ✅ **Footer** — Brand, one-line credit and page links on every page.
- ✅ **Responsive layout** — Breakpoints at 960px, 720px and 480px; no horizontal scrolling at 390px (checked on all three pages).
- ✅ **Accessibility basics** — Skip link, alt text on every image, visible focus rings, buttons for interactive cards, reduced-motion support.
- ✅ **Playable game included** — `game/` holds the full game; every “Play” link opens it.

## Game (in `game/`)

- ✅ **Game states** — Title, prologue, tutorial, five villager visits, star divination, journal, reaction, ending, restart.
- ✅ **Five villagers** — Elias, Rowan, Iris, Mara and Selene, each with a full story, six expressions, blinking and breathing, all drawn in code.
- ✅ **Eight stars, 320 readings** — Insight star + Guidance star; every ordered pair gives a reading written for that villager.
- ✅ **Reactions** — Each villager reacts differently depending on the Guidance star.
- ✅ **Story memory** — Mara's dialogue changes depending on what you told Elias.
- ✅ **Witch's ending** — Catch one star for yourself; eight different endings.
- ✅ **Arduino glove** — Tilt moves the charm (calibrated, smoothed, clamped); a pinch confirms only on a 0 → 1 change; handles disconnects.
- ✅ **Desktop mode** — Mouse or arrow keys to move, Space or click to confirm, F for fullscreen, S for settings.
- ✅ **Generated sound** — Music, ambience and effects made with the Web Audio API; volume and mute in Settings.
- ✅ **Scales to any screen** — Fixed 1280 × 720 stage scaled to fit at 16:9.
