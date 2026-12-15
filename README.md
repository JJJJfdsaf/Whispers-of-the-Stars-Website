# Whispers of the Stars — Game Website

A three-page website for **Whispers of the Stars (星语女巫)**, a narrative fortune-telling game made with p5.js and an Arduino glove.
You play a witch in a cottage at the edge of the woods. Five villagers knock on your door, each with a question they can't answer alone.
You catch two falling stars, read them a fortune written just for them, and see how they leave.

The website introduces the game, tells the story of each villager, explains how the glove and cabinet were made, and lets visitors play the game in the browser.

- **Live site:** add your i6 link here after uploading
- **Course:** Web Design — Final Project
- **Built with:** HTML, CSS Grid, Flexbox and vanilla JavaScript (no frameworks)

---

## Getting Started

### Requirements
- Any modern browser to view the website.
- Chrome or Edge on a computer to play with the Arduino glove (Web Serial). Without the glove, any desktop browser works with mouse and keyboard.
- An internet connection the first time (Google Fonts, and p5.js for the game).

### Run it on your computer
1. Download or clone this folder.
2. Open `index.html` in your browser.

Some browsers limit pages opened straight from a file. If something doesn't load, start a small local server in the project folder and open the address it prints:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

### Publish it (i6)
Upload the **whole folder** to your web space and keep the folder structure exactly as it is (`css/`, `js/`, `images/`, `game/`). The home page is `index.html`.

### Put it on GitHub
```bash
git init
git add .
git commit -m "Whispers of the Stars website"
git branch -M main
git remote add origin https://github.com/<your-username>/whispers-of-the-stars.git
git push -u origin main
```

---

## Full Feature List

### Website
| Page | What's on it |
|---|---|
| **Home** (`index.html`) | Hero with the game's title-screen art · “One night at the cottage” in four illustrated steps · the eight stars (click to hear each note) · the glove and cabinet with key numbers · the dawn ending and a Play button |
| **The Visitors** (`villagers.html`) | Line-up of the five villagers · a full story for each (question, background, themes, three possible outcomes) · the “One star, five meanings” explorer that compares how one star reads for every villager |
| **Making Of** (`making.html`) | How the critique shaped version two · glove wiring diagram and data format · the cardboard cabinet · tech overview · Mara's six expressions · tools and credits |

Also on every page: responsive navigation with a mobile menu, a skip link, alt text, visible focus states and a shared footer.

### Game (`game/`)
- Five villagers with full stories, six expressions, blinking and breathing, all drawn in code
- Eight stars and 320 readings (Insight × Guidance) written for each villager
- Reactions that depend on your advice; Mara remembers what you told her son Elias
- A final star for the witch herself, with eight endings
- Arduino glove: tilt to move the crescent charm, pinch to confirm
- Desktop mode: mouse or arrow keys, Space or click, F for fullscreen, S for settings
- Music and sound effects generated with the Web Audio API — no audio files

See `FEATURES.md` for how each component works.

---

## Project Structure

```
├── index.html            Home
├── villagers.html        The Visitors
├── making.html           Making Of
├── css/
│   └── style.css         All styles (design tokens, Grid/Flex layouts, breakpoints)
├── js/
│   ├── site.js           Mobile menu, star notes, star explorer
│   └── visitors-data.js  Star meanings and villager readings exported from the game
├── images/               Screenshots, villagers and star symbols rendered from the game; photo of the finished cabinet
├── game/                 The playable game (index.html, sketch.js, style.css)
├── PROMPT_LOG.md         Every prompt given to the coding agent
├── FEATURES.md           Finished components and how they work
└── README.md
```

## Design Notes
- **Colours** come straight from the game: midnight purple `#1D172B`, blackberry `#33243F`, smoky purple `#594367`, pale mauve `#C5A9CE`, old paper `#EBE0CB` and candle yellow `#F2C278`. Night bands hold the pictures; paper bands hold the reading.
- **Type:** Cormorant Garamond for headings (the game's title face) and Crimson Pro for body text at 19px with a 1.6 line height.
- **Layout:** CSS Grid for sections, cards and the visitor articles; Flexbox for the header, buttons, tags and star picker. Breakpoints at 960, 720 and 480px.

## Credits
- Game and website: Creative Coding / Web Design final project, 2026.
- Libraries: p5.js 1.9.4, p5.webserial, Arduino_LSM6DS3.
- Fonts: Cormorant Garamond and Crimson Pro (Google Fonts, SIL Open Font License).
- Coding agent: Claude Code. All prompts are in `PROMPT_LOG.md`.
