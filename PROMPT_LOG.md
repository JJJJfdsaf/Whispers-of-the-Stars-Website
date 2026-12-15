# Prompt Log — Whispers of the Stars

This file records every prompt given to the coding agent (Claude Code) and what was achieved.
It is updated after every prompt. Prompts are copied as written (most were written in Chinese);
very long prompts are shortened and marked *(abridged)*.

---

## Part 1 — The game

### 1. Full game brief
> 请你作为一名独立游戏开发者、游戏策划和 UI/UX Designer，帮我完整开发一款具有独特美术风格的叙事类占卜游戏……
> Game Title: Whispers of the Stars … 五位村民 … 八种星星 … Arduino Physical Interaction … Art Direction … Sound Design … *(abridged: a 570-line design brief covering story, five villagers, eight stars, glove controls, art direction, sound, animation, technical requirements and testing)*

**Achieved:** A first playable version in p5.js: title screen, cottage visits, star divination with a tilting crescent charm, the witch's journal, villager reactions and a dawn ending. Synthesized music and sound effects, an Arduino sketch, and a README.

### 2. Eight fixes on my own version of the code
> 1：背景药草的图层要在书上面 2：删掉星星下坠时的拖尾。 3：桌面上的蜡烛的光影改的更自然正常一点 4:补全封面的小房子，现在太ai了。 5: 文案也ai味太重了，写的更日常和正常一点 6: 立绘换成能找到的适合这个主题的卡通立绘 7: 不要改变我其他的ui设计还有场景设计 8: 用我给你发的这串代码改。

**Achieved:** Worked directly in my code. Hanging herbs now draw in front of the books; falling stars have no tails; the candle uses soft radial-gradient light and a contact shadow; the title-screen cottage got a timber frame, shingled roof, stone chimney, shutters, flower box, broom and woodpile; all dialogue and readings were rewritten in plain, everyday English; portraits switched to a cartoon set with one image per emotion. Added a built-in USB helper and tested every reading for text overflow.

### 3. Draw the characters myself
> 你直接帮我画几张立绘出来，不要像这个一样头外面有个圈，直接画整个人然后替换上去。移除切换画风的选项

**Achieved:** All five villagers are now drawn in code as full figures sitting at the table (no circle frame), each with a different silhouette, outfit and props, six facial expressions, blinking and breathing. The online portraits and the art-style option were removed.

### 4. Connect the Arduino
> 很完美！现在帮我链接至arduino还有告诉我每一步要怎么做

**Achieved:** Put the game folder on my Desktop, moved the glove sketch into its own folder for the Arduino IDE, and wrote an 8-step guide (wiring, board package, library, upload, Serial Monitor check, Chrome, connect and calibrate, play).

### 5. Connection error in the p5 Web Editor
> Function "step" on line 662 is being redeclared and conflicts with a p5.js function. … 我为什么链接不上Arduino？我需要在index里输入什么

**Achieved:** Renamed the `step` variable, and built the Web Serial code into `sketch.js` so nothing extra is needed in `index.html`.

### 6. More errors, and the index.html link
> Clear ReferenceError: background is not defined … Function "key" on line 3137 … Serial connection cancelled or failed … 直接给我需要放在index里的链接

**Achieved:** Gave a complete `index.html` with p5.js and p5.webserial in the right order, renamed every `key` variable, and made connection failures show a readable reason in Settings (no port chosen / port busy / browser not supported).

### 7. A cabinet for the laptop
> 我要给我的电脑做个包边，参考这个 13英寸的macbook air。

**Achieved:** Worked out the screen window for a 13-inch MacBook Air (cut to the 16:9 game picture so the bezels and notch are hidden) and the cabinet dimensions, ports and ventilation notes.

### 8. Blueprint
> 给我画个图纸

**Achieved:** A printable blueprint page with a side view, every cardboard part laid flat with dimensions, and assembly steps.

### 9. Screen flush with the cabinet
> 我想要屏幕能贴在外面那个壳上的，不要显示出电脑在这个纸壳里很空的感觉

**Achieved:** Redesigned the cabinet so the laptop screen sits 0.5 cm behind a front panel whose window shows only the game; the inside of the box is no longer visible.

### 10. A slight tilt
> 要稍微有点斜度的·，这样看屏幕更舒服

**Achieved:** Tilted the screen panel back 10° (laptop open to about 100°) and recalculated every part.

---

## Part 2 — The website

### 11. Final project website
> FINAL PROJECT … create a website that aligns with your interests and goals. A minimum of 1 page and a maximum of 3 pages … *(abridged: course brief, required PROMPT_LOG.md / FEATURES.md / README.md, grading rubric, i6 hosting and zip submission)*
> 我要这个游戏的website

**Achieved:** A three-page website for the game, built with HTML, CSS Grid, Flexbox and vanilla JavaScript:
- **Home**: hero with the title-screen cottage, “One night at the cottage” in four steps with real screenshots, the eight stars (tap to hear each star's note), the glove and cabinet, and the ending.
- **The Visitors**: all five villagers with their portrait, question, story, themes and possible outcomes, plus an interactive “One star, five meanings” explorer that uses the game's own text.
- **Making Of**: feedback-to-redesign table, glove wiring diagram, cabinet photo, tech overview and Mara's six expressions.
- The playable game is included in `game/`. Screenshots and character images were rendered straight from the game code.
- Created `PROMPT_LOG.md`, `FEATURES.md` and `README.md`.

### 12. New cabinet photo
> 用这个当照片

**Achieved:** Replaced the prototype photo with a photo of the finished lilac cabinet and the glove (Home and Making Of), and updated the captions, alt text and the Making Of description to match.

### 13. Committing to GitHub
> 怎么committo github

**Achieved:** Step-by-step instructions for putting the project on GitHub, both with GitHub Desktop and with the Terminal. Added a `.gitignore` so macOS `.DS_Store` files stay out of the repository.
