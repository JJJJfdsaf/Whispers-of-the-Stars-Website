// ==========================================================================
// Whispers of the Stars — website script
// 1. Mobile navigation toggle
// 2. Star cards play their note (Web Audio API, same pitches as the game)
// 3. "One star, five meanings" explorer on the Visitors page
// ==========================================================================
{
  // ---------- 1. Mobile navigation ----------
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    });
  }

  // ---------- 2. Star notes ----------
  // The browser only allows sound after a click, so the AudioContext is made on the first click.
  let audioCtx = null;
  function playNote(freq) {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      // two sine waves (note + octave) with a soft pluck envelope, like the game's harp
      [1, 2].forEach((mult, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = i === 0 ? "triangle" : "sine";
        osc.frequency.value = freq * mult;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(i === 0 ? 0.18 : 0.06, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 2.3);
      });
    } catch (err) {
      // no sound available: the page still works
    }
  }

  document.querySelectorAll(".star-card").forEach((card) => {
    card.addEventListener("click", () => {
      playNote(Number(card.dataset.freq));
      card.classList.add("is-ringing");
      setTimeout(() => card.classList.remove("is-ringing"), 700);
    });
  });

  // ---------- 3. Star explorer ----------
  const picker = document.getElementById("star-picker");
  const list = document.getElementById("star-readings");
  if (picker && list && typeof GAME_DATA !== "undefined") {
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    picker.innerHTML = GAME_DATA.stars.map((s) =>
      `<button type="button" data-star="${esc(s.id)}" aria-pressed="false">` +
      `<img src="images/stars/${esc(s.id)}.png" alt="" width="32" height="32">${esc(s.name)}</button>`
    ).join("");

    function show(starId) {
      const star = GAME_DATA.stars.find((s) => s.id === starId);
      picker.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.star === starId)));
      list.innerHTML = GAME_DATA.visitors.map((v) =>
        `<li><img src="images/villagers/${esc(v.id)}.png" alt="" width="72" height="72">` +
        `<div><strong>${esc(v.name)}</strong><small>${esc(v.title)}</small></div>` +
        `<p>${esc(v.insights[starId])}</p></li>`
      ).join("");
      const label = document.getElementById("star-current");
      if (label && star) label.textContent = star.name;
    }

    picker.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-star]");
      if (!btn) return;
      show(btn.dataset.star);
      const s = GAME_DATA.stars.find((x) => x.id === btn.dataset.star);
      if (s) playNote(s.freq);
    });

    show("change");
  }
}
