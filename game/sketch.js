// ============================================================================
// WHISPERS OF THE STARS (星语女巫) — p5.js 1.x & 2.x Compatible Edition
// Features: Hand-Drawn Villagers w/ 6 Expressions (drawn in code, no image files),
//           Detailed Hand-Drawn Cottage Props, Prologue + Interactive Tutorial,
//           5 Villagers, 8 Stars (320 Readings), 8 Dawn Endings, Web Audio & Glove
// Controls: Mouse / Arrow Keys = Move | Click / Space = Confirm
//           F = Fullscreen | S = Settings (Arduino Glove / Audio)
// ============================================================================


// ----------------------------------------------------------------------------
// 1. STORY & STAR DATA (8 Stars, Prologue, 5 Villagers, 320 Combinations)
// ----------------------------------------------------------------------------
const STARS_DATA = [
  { id: "courage",    name: "Courage",    shortMeaning: "Doing the scary thing anyway",            color: "#E09F67", tint: "#F2C69B", glyph: "spear",     freq: 293.66 },
  { id: "hope",       name: "Hope",       shortMeaning: "Believing things can still get better",   color: "#E8D08B", tint: "#F6E7B8", glyph: "lantern",   freq: 349.23 },
  { id: "change",     name: "Change",     shortMeaning: "Letting something new start",             color: "#D98EA5", tint: "#EEB9C9", glyph: "moth",      freq: 392.00 },
  { id: "reflection", name: "Reflection", shortMeaning: "Being honest with yourself",              color: "#9CB4D9", tint: "#C6D7EE", glyph: "mirror",    freq: 440.00 },
  { id: "connection", name: "Connection", shortMeaning: "Reaching out to someone",                 color: "#D4A5C9", tint: "#EAD0E4", glyph: "knot",      freq: 523.25 },
  { id: "balance",    name: "Balance",    shortMeaning: "Caring for others and for yourself",      color: "#9CC2B0", tint: "#C6DFD3", glyph: "scales",    freq: 587.33 },
  { id: "acceptance", name: "Acceptance", shortMeaning: "Making peace with what you can't change", color: "#C9B8DC", tint: "#E3D9EE", glyph: "cradle",    freq: 659.25 },
  { id: "patience",   name: "Patience",   shortMeaning: "Giving it more time",                     color: "#B4A3CF", tint: "#D7CCE9", glyph: "hourglass", freq: 880.00 }
];

const PROLOGUE_PAGES = [
  {
    chapter: "Prologue  •  I of III",
    heading: "The Cottage at the End of the Lane",
    body: [
      "The village lane runs out where the pine woods start. Past the last fence there's a small, crooked cottage, and the candle in its window stays lit all night.",
      "People in the village call you the star witch. You don't do love potions or curses. Mostly you make tea, listen, and read the stars when someone can't decide what to do."
    ],
    note: "Five people will knock on your door tonight."
  },
  {
    chapter: "Prologue  •  II of III",
    heading: "Eight Kinds of Stars",
    body: [
      "On clear nights, eight kinds of stars fall over the woods. None of them is right or wrong. Each one is a different thing a person might need to hear."
    ],
    showStarsGrid: true,
    note: "Have a look at them before your first visitor arrives."
  },
  {
    chapter: "Prologue  •  III of III",
    heading: "How a Reading Works",
    body: [
      "When a visitor tells you what's wrong, you go outside and catch two stars with your crescent charm.",
      "• First star, Insight: what you think is really going on.\n• Second star, Guidance: what you'd tell them to do.",
      "There's no timer and no wrong answer. Let the stars you don't want fall past. What you pick changes how your visitor reacts, and sometimes it changes who knocks later."
    ],
    note: "First, let's practice moving the charm."
  }
];

const VILLAGERS = [
  // VILLAGER 1: ELIAS
  {
    id: "elias", name: "Elias", title: "The Young Traveler", age: 19,
    cloakColor: "#473A5C", scarfColor: "#8A5470",
    journalEntry: "First Visitor — Dusk",
    coreQuestion: "Is it selfish to leave the people I love behind?",
    introDialogue: [
      { speaker: "Elias", expr: "nervous", text: "Sorry about the pine needles. I walked past your gate three times before I knocked." },
      { speaker: "Elias", expr: "calm",    text: "So, a mapmaker down at the harbor wrote back to me last week. He needs an apprentice, and he wants an answer before the autumn ships go out." },
      { speaker: "Elias", expr: "hopeful", text: "I've wanted to see what's past that ridge since I was a kid. This is the first real chance I've ever had." },
      { speaker: "Elias", expr: "sad",     text: "But last night my mom stayed up late fixing my winter coat. She sewed the cuffs extra thick, like I'll be wearing it here for ten more winters." },
      { speaker: "Elias", expr: "nervous", text: "Every night at dinner I try to tell them. Then someone starts laughing about something and I just... don't." },
      { speaker: "Elias", expr: "sad",     text: "So I wanted to ask the stars. Is it selfish to leave the people I love behind?" }
    ],
    insights: {
      courage:    "You've already made up your mind, Elias. What scares you is saying it out loud.",
      hope:       "You're not running away from home. You're excited about where you're going, and that's allowed.",
      change:     "You've changed. Even if you stay, you won't be the same kid who used to watch the wagons from the mill wall.",
      reflection: "You're stuck between two things you love: your family, and the life you want. Neither one is wrong.",
      connection: "You can't say it at dinner because you love them. You're scared that leaving means losing them.",
      balance:    "You're treating this like you have to pick family or freedom. It doesn't have to be one or the other.",
      acceptance: "Someone's going to be sad either way. If you go, your mom misses you. If you stay, you miss the sea.",
      patience:   "The ships leave soon and it feels like you're out of time. But you're not ready to say goodbye yet."
    },
    guidances: {
      courage:    "Tell them, and don't sneak out. Pack in daylight where they can see you. They can handle more than you think.",
      hope:       "Going far away doesn't mean forgetting home. Write letters. Let them see who you turn into.",
      change:     "Write back to the mapmaker before the ships leave. If you stay out of guilt, you'll end up resenting it.",
      reflection: "Before you talk to anyone, work out for yourself why you want to go. Then you can stop apologizing for it.",
      connection: "Put the map on the kitchen table tonight. Tell your mom what the coat means to you, then ask her to hear you out.",
      balance:    "You don't have to leave forever or never leave. Go, write home, and come back to visit.",
      acceptance: "There's no way to leave without it hurting a little. You can still do it kindly and honestly.",
      patience:   "Wait until you can say it without your voice shaking, even if that means missing this year's ships."
    },
    reactions: {
      inspired: {
        tag: "bold", endExpr: "hopeful",
        lines: [
          { speaker: "Elias", expr: "calm",    text: "Huh. I keep thinking of it as sneaking off. When you put it like that, it just sounds like... growing up." },
          { speaker: "Elias", expr: "hopeful", text: "I'm writing to the harbor tonight. And tomorrow I'll tell my family. To their faces." },
          { speaker: "Elias", expr: "hopeful", text: "Thanks. Really. I feel like I can breathe again." }
        ]
      },
      bridge: {
        tag: "talk", endExpr: "relieved",
        lines: [
          { speaker: "Elias", expr: "calm",     text: "I've had that map hidden under my mattress for a month. Like it's something I stole." },
          { speaker: "Elias", expr: "relieved", text: "Maybe she sews so hard because she thinks I'll just disappear one day. She should hear it from me." },
          { speaker: "Elias", expr: "hopeful",  text: "I'll make us some cider tonight and show her where the harbor is. Thanks for listening." }
        ]
      },
      hesitant: {
        tag: "wait", endExpr: "nervous",
        lines: [
          { speaker: "Elias", expr: "nervous", text: "Wait? Okay. I get it. I think." },
          { speaker: "Elias", expr: "sad",     text: "But what if he finds someone else by spring? What if I keep waiting and I'm still here at forty?" },
          { speaker: "Elias", expr: "nervous", text: "...I'll hang on to the letter a bit longer. Goodnight." }
        ]
      },
      tender: {
        tag: "reflective", endExpr: "relieved",
        lines: [
          { speaker: "Elias", expr: "calm",     text: "So it's going to hurt either way." },
          { speaker: "Elias", expr: "relieved", text: "That's weird, but it actually helps. I kept looking for the option where nobody gets upset. There isn't one." },
          { speaker: "Elias", expr: "calm",     text: "I'm going to walk home slowly and think about it. Thanks." }
        ]
      }
    },
    evaluateReaction: function (star1, star2) {
      let g = star2.id, i = star1.id;
      if (g === "patience") return "hesitant";
      if (g === "courage" || g === "change" || (g === "hope" && (i === "courage" || i === "change"))) return "inspired";
      if (g === "connection" || g === "balance") return "bridge";
      if (i === "patience" && g === "reflection") return "hesitant";
      return "tender";
    }
  },

  // VILLAGER 2: ROWAN
  {
    id: "rowan", name: "Rowan", title: "The Old Gardener", age: 68,
    cloakColor: "#513E52", scarfColor: "#6B7C6A",
    journalEntry: "Second Visitor — Moonrise",
    coreQuestion: "If I let myself be happy again, does that mean I've forgotten her?",
    introDialogue: [
      { speaker: "Rowan", expr: "calm",    text: "Evening. I brought you some dried lavender. Rub it between your hands, it still smells nice." },
      { speaker: "Rowan", expr: "sad",     text: "My wife Clara and I kept the garden down by the well for forty-two years. She picked the flowers, I did the digging." },
      { speaker: "Rowan", expr: "sad",     text: "She died three years ago. I haven't touched the garden since. The weeds are up over the fence now." },
      { speaker: "Rowan", expr: "nervous", text: "Yesterday a robin landed right on my boot while I was sweeping the step. And I laughed. Out loud." },
      { speaker: "Rowan", expr: "sad",     text: "Then I felt awful. I went inside and sat in the dark until lunch. It felt like I'd done something wrong to her." },
      { speaker: "Rowan", expr: "sad",     text: "So that's my question, I suppose. If I let myself be happy again, does that mean I've forgotten her?" }
    ],
    insights: {
      courage:    "It took guts to come up here tonight. Part of you is already asking if it's okay to feel better.",
      hope:       "Laughing at that robin wasn't a betrayal, Rowan. It just means you're still alive in there.",
      change:     "It's been three years. Whether you're ready or not, things are slowly starting to move again.",
      reflection: "You're afraid that if it stops hurting so much, you'll start to lose her. So you've been holding on to the hurt.",
      connection: "Clara isn't only in the sad parts. She's in how you notice birds, and how carefully you handle plants.",
      balance:    "You think you can either miss her or be happy. You can do both in the same day.",
      acceptance: "Nothing will bring back the way things were. What you're learning now is how to keep loving her after.",
      patience:   "Grief takes as long as it takes. Nobody expects a frozen garden to bloom in a week."
    },
    guidances: {
      courage:    "Tomorrow morning, go out to the shed and take down one trowel. Just one. That's enough for now.",
      hope:       "Next time you laugh, don't apologize for it. Being happy doesn't erase her.",
      change:     "Clear out the old beds completely and plant something new this spring. Start over fresh.",
      reflection: "Plant one row of her favorite flowers by the well, so the garden is about remembering her, not missing her.",
      connection: "Plant for her, and when things come up, give some to the neighbors. Let her garden keep feeding people.",
      balance:    "Some mornings you'll miss her a lot, and some afternoons a bird will make you smile. Let both happen.",
      acceptance: "Being sad isn't the only way to prove you loved her. You can put some of it down and still carry her with you.",
      patience:   "Don't try to fix the whole garden at once. Pull a few weeds when the weather's nice, and rest when you need to."
    },
    reactions: {
      relieved: {
        tag: "relieved", endExpr: "relieved",
        lines: [
          { speaker: "Rowan", expr: "calm",     text: "Being happy doesn't erase her. ...No. I suppose it doesn't." },
          { speaker: "Rowan", expr: "relieved", text: "She'd have told me off for sitting in the dark over a robin. She always liked the cheeky little birds best." },
          { speaker: "Rowan", expr: "hopeful",  text: "I feel lighter. I think I'll leave the shutters open tomorrow. Thank you." }
        ]
      },
      memorial: {
        tag: "garden", endExpr: "hopeful",
        lines: [
          { speaker: "Rowan", expr: "calm",     text: "Something for her, in the garden. Yes. I'd like that." },
          { speaker: "Rowan", expr: "relieved", text: "I've still got a packet of her bluebell seeds in the pantry. I haven't been able to look at them till tonight." },
          { speaker: "Rowan", expr: "hopeful",  text: "When they come up in May, I'll bring you the first bunch. Goodnight." }
        ]
      },
      unready: {
        tag: "unready", endExpr: "disappointed",
        lines: [
          { speaker: "Rowan", expr: "nervous",      text: "Start over? Oh." },
          { speaker: "Rowan", expr: "sad",          text: "I'm sorry. Digging up her rose beds would feel like wiping away her footprints. I'm not ready for that." },
          { speaker: "Rowan", expr: "disappointed", text: "Maybe I came up the hill a bit too early. Thanks for the tea all the same." }
        ]
      },
      gentle: {
        tag: "gentle", endExpr: "calm",
        lines: [
          { speaker: "Rowan", expr: "calm",     text: "A little at a time. I can manage that." },
          { speaker: "Rowan", expr: "relieved", text: "That's proper gardening advice, that is. You don't yank roots out of frozen ground. You wait for the thaw." },
          { speaker: "Rowan", expr: "calm",     text: "I'll walk home slow and listen to the owls. Thanks for sitting with me." }
        ]
      }
    },
    evaluateReaction: function (star1, star2) {
      let g = star2.id, i = star1.id;
      if (g === "change") return "unready";
      if (g === "acceptance" || g === "hope") return "relieved";
      if (g === "connection" || g === "reflection") return "memorial";
      if (i === "change" && g === "courage") return "unready";
      return "gentle";
    }
  },

  // VILLAGER 3: IRIS
  {
    id: "iris", name: "Iris", title: "The Forest Artist", age: 23,
    cloakColor: "#5E446D", scarfColor: "#C98D9F",
    journalEntry: "Third Visitor — Late Evening",
    coreQuestion: "If nobody likes what I make, should I stop making it?",
    introDialogue: [
      { speaker: "Iris", expr: "nervous", text: "Sorry, my hands are all black. It's charcoal. I was drawing by the creek until it got too dark." },
      { speaker: "Iris", expr: "calm",    text: "Everyone in the square draws the same stuff. Cottages, geese, harvest wreaths. Things you'd hang over the fireplace." },
      { speaker: "Iris", expr: "hopeful", text: "But I draw what I see in the woods. A deer with glowing antlers. A fox with three eyes. Moths shaped like old keys." },
      { speaker: "Iris", expr: "sad",     text: "I pinned four drawings up outside the bakery this morning. The miller's wife asked why I can't draw something normal instead of 'creepy nonsense.'" },
      { speaker: "Iris", expr: "sad",     text: "I took them down before lunch. Half my sketchbook's in the stove box now. I just haven't lit it yet." },
      { speaker: "Iris", expr: "nervous", text: "Don't just be nice about it, okay? If nobody likes what I make, should I stop making it?" }
    ],
    insights: {
      courage:    "You haven't burned the sketchbook yet. Some part of you is refusing to give up on those creatures.",
      hope:       "Your whole face changed when you talked about the three-eyed fox. You still love this.",
      change:     "You're trying to decide whether to make your art more normal so people like it, or let it get even weirder.",
      reflection: "That comment hurt so much because you started judging your drawings by what the village thinks is useful.",
      connection: "You put them up outside the bakery because you hoped someone would stop and say, 'I see it too.'",
      balance:    "You're weighing your art against being practical. You need both, and giving up drawing won't make the rest easier.",
      acceptance: "Not everyone in a small village is going to get strange art. That doesn't make it bad.",
      patience:   "Your style is still figuring itself out, and you're letting other people judge it before it's even finished."
    },
    guidances: {
      courage:    "Take the drawings out of the stove box tonight. Draw that fox even bigger and weirder. You don't need the bakery's permission.",
      hope:       "Keep drawing. The people who'll love your work might not live on the bakery lane, but they're out there.",
      change:     "Maybe put the strange stuff aside for a while and draw things people here understand. It might be easier.",
      reflection: "For one week, draw only for yourself. Notice why you pick up the charcoal when nobody's watching.",
      connection: "Don't show everyone. Show one drawing to one person who loves the woods as much as you do.",
      balance:    "Keep your day job if it pays for paper, and draw in the evenings just for you. It doesn't have to earn its keep.",
      acceptance: "Accept that the square won't get it. Art doesn't have to be useful to be worth making.",
      patience:   "Put the sketchbook on a high shelf instead of in the stove. Take a few weeks off and see if you miss it."
    },
    reactions: {
      rekindled: {
        tag: "rekindled", endExpr: "hopeful",
        lines: [
          { speaker: "Iris", expr: "hopeful",  text: "Ha. I folded the corners really carefully when I put them in the stove box. Just in case." },
          { speaker: "Iris", expr: "hopeful",  text: "You're right. The bakery doesn't own the woods. And a glowing deer is way better than a goose." },
          { speaker: "Iris", expr: "relieved", text: "I'm drawing your owl on the way home. Maybe with four wings. Thanks!" }
        ]
      },
      inward: {
        tag: "inward", endExpr: "calm",
        lines: [
          { speaker: "Iris", expr: "calm",     text: "Drawing just for me... I forgot what that felt like." },
          { speaker: "Iris", expr: "relieved", text: "When I was twelve I used to draw monsters on bits of bark and hide them under rocks. I didn't care who liked them." },
          { speaker: "Iris", expr: "calm",     text: "I think I need to get back to that. Thanks for reminding me." }
        ]
      },
      disappointed: {
        tag: "disappointed", endExpr: "disappointed",
        lines: [
          { speaker: "Iris", expr: "disappointed", text: "Right. So basically what everyone else said. Just nicer." },
          { speaker: "Iris", expr: "sad",          text: "I guess I hoped a witch who lives in the woods would get weird stuff." },
          { speaker: "Iris", expr: "disappointed", text: "Maybe geese are safer. Sorry for using up your candles." }
        ]
      },
      shared: {
        tag: "shared", endExpr: "relieved",
        lines: [
          { speaker: "Iris", expr: "calm",     text: "Just one person. Not the whole bakery wall." },
          { speaker: "Iris", expr: "relieved", text: "Wait, would you want to see the key-moth one? I could leave a page here for your shelf." },
          { speaker: "Iris", expr: "hopeful",  text: "Knowing even one person out here likes weird things helps a lot. Goodnight!" }
        ]
      }
    },
    evaluateReaction: function (star1, star2) {
      let g = star2.id;
      if (g === "change" || g === "patience") return "disappointed";
      if (g === "courage" || g === "hope") return "rekindled";
      if (g === "connection") return "shared";
      if (g === "reflection" || g === "acceptance") return "inward";
      if (star1.id === "change" || star1.id === "patience") return "disappointed";
      return "inward";
    }
  },

  // VILLAGER 4: MARA (her lines change depending on what you told Elias)
  {
    id: "mara", name: "Mara", title: "The Seamstress", age: 46,
    cloakColor: "#3A284A", scarfColor: "#C5A9CE",
    journalEntry: "Fourth Visitor — Midnight",
    coreQuestion: "How do I protect someone who no longer wants my protection?",
    getIntroDialogue: function (gameHistory) {
      let eliasTag = gameHistory.eliasOutcome || "reflective";
      let memoryLine = "";
      let memoryExpr = "sad";
      if (eliasTag === "bold") {
        memoryLine = "Tonight he came in looking excited and scared at once, and pulled his bag down from the loft. Something about a mapmaker on the coast.";
        memoryExpr = "nervous";
      } else if (eliasTag === "talk") {
        memoryLine = "Tonight he made us cider, spread a map across my sewing table, and asked me to just listen. He sounded so grown up.";
      } else if (eliasTag === "wait") {
        memoryLine = "He sat by the window all evening turning a river stone over in his hand, staring at the ridge road. I know he wants to go.";
      } else {
        memoryLine = "He came home quiet tonight, holding a folded map. I didn't have to ask. I could see the goodbye on him.";
      }
      return [
        { speaker: "Mara", expr: "calm",     text: "Sorry it's so late. My hands wouldn't stop shaking at the sewing table, and someone said your light stays on all night." },
        { speaker: "Mara", expr: "calm",     text: "I sew coats for half the valley. Thick wool, double cuffs. Good stitching keeps out almost anything." },
        { speaker: "Mara", expr: "nervous",  text: "Last week I was airing out a quilt and found a map of the harbor under a pillow. Held down with a flat river stone." },
        { speaker: "Mara", expr: memoryExpr, text: "My boy's only nineteen. He still forgets his scarf on the porch. " + memoryLine },
        { speaker: "Mara", expr: "sad",      text: "Yesterday I hid his spare boots behind the flour barrel. Isn't that ridiculous? I keep sewing heavier sleeves, like that'll keep him home." },
        { speaker: "Mara", expr: "sad",      text: "So tell me. How do I protect someone who no longer wants my protection?" }
      ];
    },
    insights: {
      courage:    "Your hands are shaking because you're trying to do the hardest thing a parent does: let go of someone you love.",
      hope:       "You want Elias to be safe. But keeping him safe by keeping him small isn't really safe for him.",
      change:     "The coats you made for a little boy don't fit a grown man. Him leaving isn't the end of your care. It's what it was for.",
      reflection: "Hiding his boots wasn't about controlling him. You're scared of how quiet the house will be when he's gone.",
      connection: "Look at the coat in your lap. Wherever he goes, he'll be wearing something you made.",
      balance:    "You've carried the job of keeping him safe for nineteen years. Holding on tighter now will just push him away.",
      acceptance: "You can't sew someone to the doorstep. Kids aren't ours to keep. That's the hard part.",
      patience:   "You're already worrying about every storm on the coast road, and he's still asleep down the hall tonight."
    },
    guidances: {
      courage:    "Put his boots back by the door tomorrow. Let him see you're brave enough to open the door for him.",
      hope:       "Sew a little mark inside his collar, just for luck. A boy who forgets his scarf will still remember the way home.",
      change:     "Change how you protect him. Stop blocking the road. Send him off with a warm coat, honest words, and your blessing.",
      reflection: "Ask yourself if keeping him here is really keeping him safe, or just keeping you from being scared.",
      connection: "Sit down with him, no sewing in your hands. Tell him you're scared of the empty house. Not to stop him, just so he knows.",
      balance:    "Let him pick his road, and ask him to write from every town he stops in. That way you still hear from him.",
      acceptance: "You can't protect him from everything out there. You already gave him what matters most, and that goes with him.",
      patience:   "Don't make any big speeches tonight. Keep things calm at home and wait a few days before you decide anything."
    },
    reactions: {
      letting_go: {
        tag: "letting_go", endExpr: "relieved",
        lines: [
          { speaker: "Mara", expr: "calm",     text: "...That stings. Because it's true." },
          { speaker: "Mara", expr: "sad",      text: "I used to read him sea charts by the stove when he had a fever. And now I'm punishing him for remembering them." },
          { speaker: "Mara", expr: "relieved", text: "I'll finish his coat tonight and put his boots back before morning. Thank you for being honest with me." }
        ]
      },
      communicate: {
        tag: "communicate", endExpr: "relieved",
        lines: [
          { speaker: "Mara", expr: "calm",     text: "Talk to him. Properly. Without trying to keep him here." },
          { speaker: "Mara", expr: "relieved", text: "I've been acting angry or busy so he wouldn't see me cry. No wonder we can barely look at each other at dinner." },
          { speaker: "Mara", expr: "hopeful",  text: "I'll ask him to show me the harbor on that map. And make him promise to write. Goodnight." }
        ]
      },
      temporary_calm: {
        tag: "temporary_calm", endExpr: "nervous",
        lines: [
          { speaker: "Mara", expr: "calm",    text: "Wait a few days. Yes. Maybe it's just a phase." },
          { speaker: "Mara", expr: "nervous", text: "If I keep things calm, maybe he'll forget about it by winter. Though... you've seen his eyes. You know he won't." },
          { speaker: "Mara", expr: "calm",    text: "Still, I'll sleep a little better tonight. Thank you." }
        ]
      },
      tender_courage: {
        tag: "tender_courage", endExpr: "hopeful",
        lines: [
          { speaker: "Mara", expr: "sad",      text: "You know, my own mother cried for a week when I got married and moved across the valley." },
          { speaker: "Mara", expr: "relieved", text: "And we were both fine. I can't walk ahead of him clearing every stone off the road. I think I've always known that." },
          { speaker: "Mara", expr: "hopeful",  text: "I'll keep a candle in the window for him, however far he goes. Thank you." }
        ]
      }
    },
    evaluateReaction: function (star1, star2) {
      let g = star2.id;
      if (g === "patience") return "temporary_calm";
      if (g === "acceptance" || g === "change") return "letting_go";
      if (g === "connection" || g === "balance") return "communicate";
      return "tender_courage";
    }
  },

  // VILLAGER 5: SELENE (her story mirrors the witch's own)
  {
    id: "selene", name: "Selene", title: "The Village Healer", age: 29,
    cloakColor: "#485060", scarfColor: "#9CC2B0",
    journalEntry: "Fifth Visitor — Before Dawn",
    coreQuestion: "Am I a bad person for being tired of helping everyone?",
    introDialogue: [
      { speaker: "Selene", expr: "calm",    text: "Still up, witch? Looks like we're the last two lights on in the whole valley." },
      { speaker: "Selene", expr: "sad",     text: "This morning I wrapped old Thomas's ankle. Then fever tea for the miller's twins, then two hours with Widow Hettie until her cough settled." },
      { speaker: "Selene", expr: "nervous", text: "Tonight someone knocked with a scraped knee and I didn't answer. I stood behind my woodpile in the cold for ten minutes, hoping they'd go away." },
      { speaker: "Selene", expr: "sad",     text: "I did open the door eventually. I smiled and cleaned the scrape. Then I went inside and cried over a pot of cold soup." },
      { speaker: "Selene", expr: "calm",    text: "You listen to everyone's problems every night too. Does your tea ever go cold before you get to drink it?" },
      { speaker: "Selene", expr: "sad",     text: "Ask the stars for me before it gets light. Am I a bad person for being tired of helping everyone?" }
    ],
    insights: {
      courage:    "Telling me about the woodpile took more honesty than all the smiling you did today. Being worn out isn't being cruel.",
      hope:       "You feel guilty about ten minutes in the cold. A bad person wouldn't. You're just running on empty.",
      change:     "The routine that used to work has turned into a trap. You can't keep giving when nobody gives anything back.",
      reflection: "Somewhere along the way you started believing you only matter in this village when you're useful.",
      connection: "You know how everyone in the valley is sleeping. Hardly anyone has asked how you're sleeping.",
      balance:    "Helping with no limits stops being generous. It's just disappearing. Even the fields rest in winter.",
      acceptance: "You're a person, Selene, not a bottomless well. Being tired doesn't undo a single thing you've done for anyone.",
      patience:   "You've been holding it together for months, telling yourself you'll rest once everyone else is better."
    },
    guidances: {
      courage:    "Put a 'closed' sign on your door tomorrow afternoon. Ask a neighbor to bring in your firewood. Let people see you're human.",
      hope:       "Hang in there a little longer. The busy season will end soon, and things will get easier once the colds pass.",
      change:     "Change your week before exhaustion changes it for you. Keep one morning just for yourself. No herbs, no visits.",
      reflection: "Sit by your own fire tonight with nothing in your hands. Try to remember what you liked doing before everyone needed you.",
      connection: "Go to a friend's door with nothing to give. Ask them to make you soup for once. Let someone take care of you.",
      balance:    "Pick a time each evening when you stop. Real emergencies, yes. Scraped knees can wait till morning.",
      acceptance: "Forgive yourself for the woodpile. You're allowed to rest before you collapse, not just after.",
      patience:   "Just keep going, steady and calm. You've made it this far, and your strength will come back in time."
    },
    reactions: {
      worthy: {
        tag: "worthy", endExpr: "relieved",
        lines: [
          { speaker: "Selene", expr: "calm",     text: "Allowed to stop. Huh." },
          { speaker: "Selene", expr: "relieved", text: "If anyone else showed up at my door this grey and tired, I'd send them straight to bed with honey milk. Why won't I do that for myself?" },
          { speaker: "Selene", expr: "hopeful",  text: "I'm keeping my door shut until noon tomorrow. And witch, drink your tea while it's still hot, okay? Goodnight." }
        ]
      },
      seek_help: {
        tag: "seek_help", endExpr: "hopeful",
        lines: [
          { speaker: "Selene", expr: "nervous",  text: "Ask someone for help... my stomach just flipped thinking about it." },
          { speaker: "Selene", expr: "relieved", text: "Rowan's always trying to give me extra potatoes and I always say no. Maybe letting people help is a kind thing too." },
          { speaker: "Selene", expr: "hopeful",  text: "I'll ask someone tomorrow. Thank you. And look after yourself too, okay?" }
        ]
      },
      weary: {
        tag: "weary", endExpr: "disappointed",
        lines: [
          { speaker: "Selene", expr: "disappointed", text: "Hang in there. Keep going. Ha." },
          { speaker: "Selene", expr: "sad",          text: "That's exactly what I've been telling myself since last November. There's always another cough, another sprain, another winter." },
          { speaker: "Selene", expr: "disappointed", text: "I guess even the stars want the healer to keep standing. I should get back before the morning knocks start. Take care of yourself, witch." }
        ]
      },
      quiet_truth: {
        tag: "quiet_truth", endExpr: "calm",
        lines: [
          { speaker: "Selene", expr: "calm",     text: "What I used to like... I collected river glass. And pressed ferns in old books." },
          { speaker: "Selene", expr: "relieved", text: "It's strange to say out loud that I want a morning that's just mine. Strange, but it feels good." },
          { speaker: "Selene", expr: "calm",     text: "Thanks for sitting with me. And ask the stars about yourself sometime, won't you?" }
        ]
      }
    },
    evaluateReaction: function (star1, star2) {
      let g = star2.id;
      if (g === "hope" || g === "patience") return "weary";
      if (g === "balance" || g === "acceptance") return "worthy";
      if (g === "connection" || g === "courage") return "seek_help";
      return "quiet_truth";
    }
  }
];

// Combines the two stars into one reading: Insight text + Guidance text + a short summary line.
function buildDivinationReading(villager, star1, star2) {
  let insightText = villager.insights[star1.id];
  let guidanceText = villager.guidances[star2.id];
  let synthesis = "";
  let n = villager.name;

  if (star1.id === star2.id) {
    const echoes = {
      courage:    "Courage twice. The stars are telling " + n + " not to do this halfway.",
      hope:       "Hope twice. Things really can get better for " + n + ".",
      change:     "Change twice. For " + n + ", things have already started to move.",
      reflection: "Reflection twice. Deep down, " + n + " already knows the answer.",
      connection: "Connection twice. " + n + " can't sort this out alone.",
      balance:    "Balance twice. Neither extreme is going to work for " + n + ".",
      acceptance: "Acceptance twice. Some things you put down instead of fixing.",
      patience:   "Patience twice. Nothing important will be lost if " + n + " waits a little."
    };
    synthesis = echoes[star1.id];
  } else {
    let pairKey = star1.id + "+" + star2.id;
    const specialPairs = {
      "courage+patience":      "Courage, then Patience: be brave, but don't rush.",
      "patience+courage":      "Patience, then Courage: the waiting is done. Time to act.",
      "change+acceptance":     "Change, then Acceptance: the new thing and the loss can both be true.",
      "acceptance+change":     "Acceptance, then Change: once the past is settled, the next step gets easier.",
      "reflection+connection": "Reflection, then Connection: work out what you feel, then say it to someone.",
      "connection+balance":    "Connection, then Balance: stay close, but leave each other room.",
      "hope+courage":          "Hope, then Courage: wanting it isn't enough. Take the first step.",
      "balance+acceptance":    "Balance, then Acceptance: you don't have to do everything perfectly.",
      "hope+patience":         "Hope, then Patience: wait it out. Kind advice, but heavy for someone already tired."
    };
    synthesis = specialPairs[pairKey] || (
      star1.name + ", then " + star2.name + ": from what " + n + " is carrying now, to what " + n + " could do next."
    );
  }

  let reactionKey = villager.evaluateReaction(star1, star2);
  let reactionObj = villager.reactions[reactionKey];
  return {
    star1: star1, star2: star2, insight: insightText, guidance: guidanceText,
    synthesis: synthesis, reactionKey: reactionKey, reactionTag: reactionObj.tag,
    reactionLines: reactionObj.lines, endExpr: reactionObj.endExpr
  };
}

const ENDING_INTRO_LINES = [
  { speaker: "The Witch", text: "The door clicks shut. The footsteps fade into the pines, and for the first time tonight the cottage is quiet." },
  { speaker: "The Witch", text: "Five visitors, five cold cups of tea. Your journal is full of names, questions, and stars you picked for other people." },
  { speaker: "The Witch", text: "Outside the window, the sky is starting to turn from purple to grey. You think about what Selene said." },
  { speaker: "The Witch", text: "Before the sun comes up, go out once more and catch one star. This one's for you." }
];

const WITCH_ENDING_READINGS = {
  courage:    { title: "Go Outside",              lines: ["You picked Courage. All night you helped other people be brave, while you stayed tucked away in the trees.", "Maybe tomorrow you'll walk down to the village yourself. Not as the witch. Just as a neighbor, out in the daylight."] },
  hope:       { title: "Something Good Coming",   lines: ["You picked Hope. A whole night of other people's sadness can make everything feel heavy.", "But down in the valley, a map is being unfolded, old seeds are being found, and drawings are coming out of a stove box. Small good things are starting. One of them can be yours."] },
  change:     { title: "Open the Shutters",       lines: ["You picked Change. Your cottage doesn't have to stay the same forever either.", "You blow out the candle and open the shutters. Cold pine air comes in and flips your journal to a fresh, empty page."] },
  reflection: { title: "Listening to Yourself",   lines: ["You picked Reflection. You're good at hearing what other people aren't saying. You almost never do that for yourself.", "Make a fresh pot of tea and sit with the morning for a while. You don't have to explain anything to anyone."] },
  connection: { title: "Two Cups",                lines: ["You picked Connection. Keeping watch at the edge of the woods is quiet work, and it can get lonely.", "Next time Rowan brings flowers or Iris brings a drawing, ask them to stay for a while. No reading. Just company."] },
  balance:    { title: "The Candle Can Go Out",   lines: ["You picked Balance. A candle that burns all night and all day doesn't last long.", "You close the journal and let the cottage rest. The woods will still be here tonight, and so will you."] },
  acceptance: { title: "You Did Enough",          lines: ["You picked Acceptance. You can't walk Elias's road for him, or stop Mara from crying, or fix Selene's exhaustion in one sentence.", "That was never your job. You just kept a light on while they worked it out. Tonight, that was enough."] },
  patience:   { title: "No Rush",                 lines: ["You picked Patience. Some of what got said tonight won't make a difference for months.", "You rest your chin on your hand and watch the mist come off the pines. You don't need to know how every story ends yet."] }
};


// ----------------------------------------------------------------------------
// 2. PROCEDURAL WEB AUDIO ENGINE
// ----------------------------------------------------------------------------
class AudioEngine {
  constructor() {
    this.ctx = null; this.unlocked = false;
    this.masterVol = 0.78; this.musicVol = 0.65; this.sfxVol = 0.85; this.muted = false;
    this.currentMood = "title"; this.musicStep = 0;
    this.chordProg = [
      { root: 146.83, pad: [220.00, 261.63, 329.63], arp: [293.66, 349.23, 440.00, 523.25, 659.25] },
      { root: 116.54, pad: [174.61, 220.00, 293.66], arp: [233.08, 293.66, 349.23, 440.00, 587.33] },
      { root: 130.81, pad: [196.00, 246.94, 329.63], arp: [261.63, 329.63, 392.00, 493.88, 587.33] },
      { root: 110.00, pad: [164.81, 220.00, 261.63], arp: [220.00, 261.63, 329.63, 392.00, 523.25] },
      { root: 174.61, pad: [220.00, 261.63, 329.63], arp: [261.63, 349.23, 440.00, 523.25, 659.25] },
      { root: 146.83, pad: [196.00, 261.63, 329.63], arp: [293.66, 392.00, 440.00, 523.25, 659.25] }
    ];
    this.celestaNotes = [587.33, 659.25, 698.46, 783.99, 880.00, 1046.50, 1174.66];
  }

  unlock() {
    if (this.unlocked && this.ctx) { if (this.ctx.state === "suspended") this.ctx.resume(); return; }
    try {
      let AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.ambienceGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.warmFilter = this.ctx.createBiquadFilter();
      this.warmFilter.type = "lowpass"; this.warmFilter.frequency.value = 5400;
      this.musicGain.connect(this.warmFilter);
      this.ambienceGain.connect(this.warmFilter);
      this.sfxGain.connect(this.masterGain);
      this.warmFilter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.unlocked = true;
      this.applyVolumes();
      this.startAmbience();
      this.startMusicLoop();
    } catch (e) {}
  }

  applyVolumes() {
    if (!this.unlocked || !this.ctx) return;
    let now = this.ctx.currentTime, m = this.muted ? 0.0001 : this.masterVol;
    this.masterGain.gain.setTargetAtTime(m, now, 0.08);
    this.musicGain.gain.setTargetAtTime(this.musicVol * 0.55, now, 0.12);
    this.ambienceGain.gain.setTargetAtTime(this.sfxVol * 0.45, now, 0.15);
    this.sfxGain.gain.setTargetAtTime(this.sfxVol * 0.85, now, 0.08);
  }

  setMasterVolume(v) { this.masterVol = constrain(v, 0, 1); this.applyVolumes(); }
  setMusicVolume(v)  { this.musicVol = constrain(v, 0, 1); this.applyVolumes(); }
  setSfxVolume(v)    { this.sfxVol = constrain(v, 0, 1); this.applyVolumes(); }
  toggleMute()       { this.muted = !this.muted; this.applyVolumes(); }

  setMood(mood) {
    this.currentMood = mood;
    if (!this.unlocked || !this.ctx || !this.windGain || !this.fireGain) return;
    let now = this.ctx.currentTime;
    if (mood === "title" || mood === "prologue") {
      this.windGain.gain.setTargetAtTime(0.22, now, 0.8); this.fireGain.gain.setTargetAtTime(0.05, now, 0.8);
    } else if (mood === "cottage" || mood === "journal") {
      this.windGain.gain.setTargetAtTime(0.08, now, 0.8); this.fireGain.gain.setTargetAtTime(0.24, now, 0.8);
    } else if (mood === "divination") {
      this.windGain.gain.setTargetAtTime(0.22, now, 0.8); this.fireGain.gain.setTargetAtTime(0.01, now, 0.8);
    } else if (mood === "dawn") {
      this.windGain.gain.setTargetAtTime(0.11, now, 1.2); this.fireGain.gain.setTargetAtTime(0.09, now, 1.2);
    }
  }

  createNoiseBuffer(seconds) {
    let sampleCount = Math.floor(this.ctx.sampleRate * seconds);
    let buffer = this.ctx.createBuffer(1, sampleCount, this.ctx.sampleRate);
    let data = buffer.getChannelData(0), b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < sampleCount; i++) {
      let w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029; b1 = 0.985 * b1 + w * 0.032; b2 = 0.950 * b2 + w * 0.048;
      data[i] = (b0 + b1 + b2 + w * 0.018) * 1.6;
    }
    return buffer;
  }

  startAmbience() {
    let noiseBuf = this.createNoiseBuffer(4.0);
    let windSrc = this.ctx.createBufferSource(); windSrc.buffer = noiseBuf; windSrc.loop = true;
    let windFilter = this.ctx.createBiquadFilter(); windFilter.type = "bandpass"; windFilter.frequency.value = 340; windFilter.Q.value = 1.4;
    let windLfo = this.ctx.createOscillator(), windLfoGain = this.ctx.createGain();
    windLfo.frequency.value = 0.11; windLfoGain.gain.value = 140;
    windLfo.connect(windLfoGain); windLfoGain.connect(windFilter.frequency); windLfo.start();
    this.windGain = this.ctx.createGain(); this.windGain.gain.value = 0.20;
    windSrc.connect(windFilter); windFilter.connect(this.windGain); this.windGain.connect(this.ambienceGain); windSrc.start();

    let fireSrc = this.ctx.createBufferSource(); fireSrc.buffer = noiseBuf; fireSrc.loop = true;
    let fireFilter = this.ctx.createBiquadFilter(); fireFilter.type = "lowpass"; fireFilter.frequency.value = 190;
    this.fireGain = this.ctx.createGain(); this.fireGain.gain.value = 0.04;
    fireSrc.connect(fireFilter); fireFilter.connect(this.fireGain); this.fireGain.connect(this.ambienceGain); fireSrc.start();

    setInterval(() => {
      if (!this.unlocked || this.muted) return;
      if ((this.currentMood === "cottage" || this.currentMood === "journal") && Math.random() < 0.50) this.playFireCrackle();
    }, 540);
    setInterval(() => {
      if (!this.unlocked || this.muted || this.currentMood === "dawn") return;
      let chance = (this.currentMood === "title" || this.currentMood === "divination") ? 0.45 : 0.16;
      if (Math.random() < chance) this.playCricketChirp();
    }, 1750);
  }

  playFireCrackle() {
    let now = this.ctx.currentTime, buf = this.ctx.createBuffer(1, 900, this.ctx.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / 140);
    let src = this.ctx.createBufferSource(); src.buffer = buf;
    let bp = this.ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1800 + Math.random() * 2000;
    let g = this.ctx.createGain(); g.gain.setValueAtTime(0.06 + Math.random() * 0.07, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    src.connect(bp); bp.connect(g); g.connect(this.ambienceGain); src.start(now);
  }

  playCricketChirp() {
    let now = this.ctx.currentTime, baseFreq = 3950 + Math.random() * 420;
    let vol = (this.currentMood === "cottage" || this.currentMood === "journal") ? 0.011 : 0.025;
    for (let p = 0; p < 3; p++) {
      let t = now + p * 0.065, osc = this.ctx.createOscillator(), g = this.ctx.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(baseFreq, t);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.048);
      osc.connect(g); g.connect(this.ambienceGain); osc.start(t); osc.stop(t + 0.055);
    }
  }

  startMusicLoop() {
    this.playMusicBeat();
    setInterval(() => { if (this.unlocked && this.ctx && this.ctx.state === "running") this.playMusicBeat(); }, 1050);
  }

  playMusicBeat() {
    let beatIdx = this.musicStep, chord = this.chordProg[Math.floor(beatIdx / 6) % this.chordProg.length], beatInBar = beatIdx % 6;
    if (beatInBar === 0) {
      this.playStringPad(chord.pad, 6.4, 0.075); this.playSoftPiano(chord.root, 3.8, 0.16);
      if (this.currentMood === "dawn") this.playSoftPiano(chord.root * 1.5, 4.0, 0.09);
    }
    if (beatInBar === 0 || beatInBar === 2 || beatInBar === 3 || beatInBar === 5) {
      let arpIdx = (beatInBar + Math.floor(Math.random() * 2)) % chord.arp.length;
      if (Math.random() < 0.82) this.playHarpNote(chord.arp[arpIdx], 2.9, this.currentMood === "divination" ? 0.11 : 0.09);
    }
    let cChance = (this.currentMood === "divination" || this.currentMood === "dawn") ? 0.55 : 0.28;
    if ((beatInBar === 1 || beatInBar === 4) && Math.random() < cChance) {
      this.playCelestaNote(this.celestaNotes[Math.floor(Math.random() * this.celestaNotes.length)], 2.4, 0.075);
    }
    if (beatInBar === 3 && Math.random() < 0.65) this.playSoftPiano(chord.pad[Math.floor(Math.random() * chord.pad.length)], 2.8, 0.085);
    this.musicStep++;
  }

  playSoftPiano(freq, dur, vol) {
    let now = this.ctx.currentTime, o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator();
    o1.type = "sine"; o2.type = "triangle"; o1.frequency.setValueAtTime(freq, now); o2.frequency.setValueAtTime(freq * 2, now);
    let flt = this.ctx.createBiquadFilter(); flt.type = "lowpass";
    flt.frequency.setValueAtTime(freq * 3.2, now); flt.frequency.exponentialRampToValueAtTime(Math.max(220, freq * 1.4), now + dur);
    let g1 = this.ctx.createGain(), g2 = this.ctx.createGain(); g2.gain.value = 0.14;
    g1.gain.setValueAtTime(0.0001, now); g1.gain.linearRampToValueAtTime(vol, now + 0.035); g1.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    o1.connect(flt); o2.connect(g2); g2.connect(flt); flt.connect(g1); g1.connect(this.musicGain);
    o1.start(now); o2.start(now); o1.stop(now + dur + 0.05); o2.stop(now + dur + 0.05);
  }

  playHarpNote(freq, dur, vol) {
    let now = this.ctx.currentTime, osc = this.ctx.createOscillator(); osc.type = "triangle"; osc.frequency.setValueAtTime(freq, now);
    let flt = this.ctx.createBiquadFilter(); flt.type = "lowpass"; flt.frequency.setValueAtTime(freq * 5.0, now); flt.frequency.exponentialRampToValueAtTime(freq * 1.1, now + dur * 0.7);
    let g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, now); g.gain.linearRampToValueAtTime(vol, now + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(flt); flt.connect(g); g.connect(this.musicGain); osc.start(now); osc.stop(now + dur + 0.05);
  }

  playCelestaNote(freq, dur, vol, destNode) {
    let now = this.ctx.currentTime, target = destNode || this.musicGain;
    let fOsc = this.ctx.createOscillator(), oOsc = this.ctx.createOscillator();
    fOsc.type = "sine"; oOsc.type = "sine"; fOsc.frequency.setValueAtTime(freq, now); oOsc.frequency.setValueAtTime(freq * 3.005, now);
    let gM = this.ctx.createGain(), gO = this.ctx.createGain();
    gM.gain.setValueAtTime(0.0001, now); gM.gain.linearRampToValueAtTime(vol, now + 0.008); gM.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    gO.gain.setValueAtTime(0.0001, now); gO.gain.linearRampToValueAtTime(vol * 0.28, now + 0.005); gO.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.35);
    fOsc.connect(gM); oOsc.connect(gO); gM.connect(target); gO.connect(target);
    fOsc.start(now); oOsc.start(now); fOsc.stop(now + dur + 0.06); oOsc.stop(now + dur + 0.06);
  }

  playStringPad(freqs, dur, vol) {
    let now = this.ctx.currentTime, flt = this.ctx.createBiquadFilter(); flt.type = "lowpass"; flt.frequency.value = 780;
    let pg = this.ctx.createGain(); pg.gain.setValueAtTime(0.0001, now); pg.gain.linearRampToValueAtTime(vol, now + 1.8);
    pg.gain.linearRampToValueAtTime(vol * 0.75, now + dur - 1.6); pg.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    flt.connect(pg); pg.connect(this.musicGain);
    for (let i = 0; i < freqs.length; i++) {
      let o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator(); o1.type = "triangle"; o2.type = "sine";
      o1.frequency.setValueAtTime(freqs[i] * 0.998, now); o2.frequency.setValueAtTime(freqs[i] * 1.002, now);
      o1.connect(flt); o2.connect(flt); o1.start(now); o2.start(now); o1.stop(now + dur + 0.1); o2.stop(now + dur + 0.1);
    }
  }

  playDoorKnock() {
    if (!this.unlocked || !this.ctx) return;
    let now = this.ctx.currentTime;
    [0, 0.24, 0.50].forEach((dt, i) => {
      let t = now + dt, osc = this.ctx.createOscillator(), g = this.ctx.createGain();
      osc.type = "triangle"; osc.frequency.setValueAtTime(165 - i * 8, t); osc.frequency.exponentialRampToValueAtTime(62, t + 0.085);
      g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.36, t + 0.006); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      osc.connect(g); g.connect(this.sfxGain); osc.start(t); osc.stop(t + 0.13);
    });
  }

  playDoorOpen() {
    if (!this.unlocked || !this.ctx) return;
    let now = this.ctx.currentTime, osc = this.ctx.createOscillator(), flt = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
    osc.type = "sawtooth"; osc.frequency.setValueAtTime(195, now); osc.frequency.linearRampToValueAtTime(265, now + 0.22); osc.frequency.linearRampToValueAtTime(215, now + 0.42);
    flt.type = "bandpass"; flt.frequency.value = 520; flt.Q.value = 5;
    g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(0.075, now + 0.12); g.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
    osc.connect(flt); flt.connect(g); g.connect(this.sfxGain); osc.start(now); osc.stop(now + 0.48);
  }

  playDoorClose() {
    if (!this.unlocked || !this.ctx) return;
    let now = this.ctx.currentTime, osc = this.ctx.createOscillator(), g = this.ctx.createGain();
    osc.type = "sine"; osc.frequency.setValueAtTime(120, now); osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
    g.gain.setValueAtTime(0.24, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g); g.connect(this.sfxGain); osc.start(now); osc.stop(now + 0.18);
  }

  playFootsteps(count, fadingOut) {
    if (!this.unlocked || !this.ctx) return;
    let now = this.ctx.currentTime;
    for (let i = 0; i < (count || 4); i++) {
      let t = now + i * 0.29, osc = this.ctx.createOscillator(), g = this.ctx.createGain();
      osc.type = "sine"; osc.frequency.setValueAtTime(98 + (i % 2) * 14, t); osc.frequency.exponentialRampToValueAtTime(44, t + 0.09);
      let amp = fadingOut ? (0.17 * (1 - i / ((count || 4) + 1))) : (0.10 + i * 0.025);
      g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(amp, t + 0.01); g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      osc.connect(g); g.connect(this.sfxGain); osc.start(t); osc.stop(t + 0.13);
    }
  }

  playDialogueAdvance() {
    if (!this.unlocked || !this.ctx) return;
    let now = this.ctx.currentTime;
    this.playCelestaNote(523.25, 0.35, 0.055, this.sfxGain);
    let src = this.ctx.createBufferSource(); src.buffer = this.createNoiseBuffer(0.09);
    let bp = this.ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1400;
    let g = this.ctx.createGain(); g.gain.setValueAtTime(0.08, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    src.connect(bp); bp.connect(g); g.connect(this.sfxGain); src.start(now);
  }

  playPageTurn() {
    if (!this.unlocked || !this.ctx) return;
    let now = this.ctx.currentTime, src = this.ctx.createBufferSource(); src.buffer = this.createNoiseBuffer(0.45);
    let bp = this.ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 1.2;
    bp.frequency.setValueAtTime(950, now); bp.frequency.linearRampToValueAtTime(2200, now + 0.18); bp.frequency.linearRampToValueAtTime(850, now + 0.38);
    let g = this.ctx.createGain(); g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(0.24, now + 0.09); g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    src.connect(bp); bp.connect(g); g.connect(this.sfxGain); src.start(now);
  }

  playPinchConfirm() {
    if (!this.unlocked || !this.ctx) return;
    this.playCelestaNote(440.0, 0.85, 0.09, this.sfxGain);
    setTimeout(() => { if (this.unlocked && this.ctx) this.playCelestaNote(659.25, 1.1, 0.08, this.sfxGain); }, 75);
  }

  playStarCatch(starObj) {
    if (!this.unlocked || !this.ctx || !starObj) return;
    let f = starObj.freq || 440;
    this.playCelestaNote(f, 2.2, 0.22, this.sfxGain);
    this.playCelestaNote(f * 2.0, 1.4, 0.09, this.sfxGain);
    setTimeout(() => { if (this.unlocked && this.ctx) this.playCelestaNote(f * 1.5, 1.2, 0.065, this.sfxGain); }, 95);
  }

  playDivinationComplete(star1, star2) {
    if (!this.unlocked || !this.ctx) return;
    let f1 = star1 ? star1.freq : 349.23, f2 = star2 ? star2.freq : 523.25;
    this.playCelestaNote(f1, 2.6, 0.16, this.sfxGain);
    setTimeout(() => { if (this.unlocked) this.playCelestaNote(f2, 2.8, 0.17, this.sfxGain); }, 240);
    setTimeout(() => {
      if (!this.unlocked) return;
      this.playCelestaNote(f1, 3.6, 0.16, this.sfxGain);
      this.playCelestaNote(f2, 3.6, 0.16, this.sfxGain);
      this.playCelestaNote(f1 * 0.5, 3.8, 0.12, this.sfxGain);
      this.playCelestaNote(f2 * 2.0, 2.4, 0.06, this.sfxGain);
    }, 520);
  }

  playVillagerLeave() {
    if (!this.unlocked || !this.ctx) return;
    this.playFootsteps(4, true);
    setTimeout(() => this.playDoorOpen(), 650);
    setTimeout(() => this.playDoorClose(), 1250);
  }
}

// ----------------------------------------------------------------------------
// 3. ARDUINO GLOVE + DESKTOP CONTROLLER
// ----------------------------------------------------------------------------
class GloveController {
  constructor(onConfirmCallback) {
    this.onConfirm = onConfirmCallback;
    this.port = null; this.webSerialAvailable = false;
    this.inputMode = "auto";
    this.rawTilt = 0; this.centerTilt = 0; this.direction = 1;
    this.sensitivity = 0.62; this.deadzone = 0.03;
    this.touchState = 0; this.touchArmed = false; this.lastConfirmMs = 0;
    this.lastSensorTime = -10000; this.everConnected = false; this.wasReady = false;
    this.disconnectedNotice = false;
    this.statusMessage = "Desktop Test Mode (Arduino not connected)";
    this.sigilX = 640; this.sigilVelocity = 0; this.desktopInputType = "mouse";
  }

  setup() {
    // Uses the p5.webserial library if index.html loads it; otherwise uses
    // makeWebSerialPort() at the bottom of this file. So nothing extra is needed in index.html.
    try {
      this.port = (typeof createSerial === "function") ? createSerial() : makeWebSerialPort();
      this.webSerialAvailable = ("serial" in navigator);
    } catch (e) { this.webSerialAvailable = false; }
  }

  connect() {
    if (!this.webSerialAvailable || !this.port) {
      this.statusMessage = "This browser can't use USB. Open the game in Chrome or Edge."; return;
    }
    try {
      this.inputMode = "auto"; this.touchArmed = false; this.disconnectedNotice = false;
      if (!this.port.opened()) { this.port.open(9600); this.statusMessage = "Opening USB Serial at 9600 baud..."; }
    } catch (err) { this.statusMessage = "Connection cancelled — Desktop Mode active"; }
  }

  disconnect() {
    if (this.port && this.port.opened()) { try { this.port.close(); } catch (e) {} }
    this.touchArmed = false; this.wasReady = false;
    this.statusMessage = "Glove disconnected — Desktop Mode active";
  }

  calibrateFlatHand() {
    if (this.isSensorReady()) { this.centerTilt = this.rawTilt; this.statusMessage = "Calibrated flat hand at " + this.centerTilt.toFixed(3); }
    else { this.centerTilt = 0; this.statusMessage = "Connect glove first to calibrate flat hand"; }
  }

  toggleReverse()    { this.direction = this.direction * -1; }
  setSensitivity(v)  { this.sensitivity = constrain(v, 0.35, 0.95); }
  toggleInputMode()  { this.inputMode = (this.inputMode === "auto") ? "desktop" : "auto"; }
  onMouseMoved()     { this.desktopInputType = "mouse"; }

  isSensorReady() { return this.port && typeof this.port.opened === "function" && this.port.opened() && (millis() - this.lastSensorTime < 1200); }
  isUsingGlove()  { return this.inputMode === "auto" && this.isSensorReady(); }
  getNormalizedTilt() { return this.isSensorReady() ? constrain(((this.rawTilt - this.centerTilt) * this.direction) / this.sensitivity, -1, 1) : 0; }

  update(virtualMouseX, settingsOpen) {
    if (this.port && typeof this.port.opened === "function" && this.port.opened()) {
      for (let i = 0; i < 24; i++) {
        let serialRow = "";
        try { serialRow = this.port.readUntil("\n"); } catch (e) { break; }
        if (!serialRow || serialRow.length === 0) break;
        let parts = serialRow.trim().split(",");
        if (parts.length === 2) {
          let pTilt = Number(parts[0]), pTouch = Number(parts[1]);
          if (Number.isFinite(pTilt) && (pTouch === 0 || pTouch === 1)) {
            this.rawTilt = pTilt; this.touchState = pTouch;
            this.lastSensorTime = millis(); this.everConnected = true; this.disconnectedNotice = false;
            if (this.inputMode === "auto" && !settingsOpen) {
              if (this.touchState === 0) this.touchArmed = true;
              else if (this.touchState === 1 && this.touchArmed) {
                this.touchArmed = false;
                if (millis() - this.lastConfirmMs > 240) {
                  this.lastConfirmMs = millis();
                  if (typeof this.onConfirm === "function") this.onConfirm("glove");
                }
              }
            }
          }
        }
      }
    }

    let readyNow = this.isSensorReady();
    if (this.wasReady && !readyNow) {
      this.touchArmed = false;
      if (this.everConnected && this.inputMode === "auto") {
        this.disconnectedNotice = true; this.statusMessage = "Glove signal lost — Keyboard/Mouse fallback active";
      }
    } else if (readyNow) {
      this.statusMessage = "Glove Active | Tilt: " + this.rawTilt.toFixed(2) + " | Pinch: " + (this.touchState === 1 ? "TOUCHED" : "OPEN");
    } else if (serialErrorText) {
      this.statusMessage = serialErrorText;
    } else if (!this.everConnected) {
      this.statusMessage = "Desktop Test Mode (Connect Glove in Settings)";
    }
    this.wasReady = readyNow;

    let minX = 115, maxX = 1165, prevX = this.sigilX;
    if (this.isUsingGlove()) {
      let adj = (this.rawTilt - this.centerTilt) * this.direction;
      if (abs(adj) < this.deadzone) adj = 0;
      else adj = adj > 0 ? (adj - this.deadzone) : (adj + this.deadzone);
      this.sigilX = lerp(this.sigilX, constrain(map(adj, -this.sensitivity, this.sensitivity, minX, maxX), minX, maxX), 0.14);
    } else {
      let moveKey = 0;
      if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) moveKey -= 1;
      if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) moveKey += 1;
      if (moveKey !== 0) {
        this.desktopInputType = "keys";
        this.sigilX = constrain(this.sigilX + moveKey * 9.5, minX, maxX);
      } else if (this.desktopInputType === "mouse" && virtualMouseX >= 0 && virtualMouseX <= 1280) {
        this.sigilX = lerp(this.sigilX, constrain(virtualMouseX, minX, maxX), 0.22);
      }
    }
    this.sigilVelocity = this.sigilX - prevX;
  }
}

// ----------------------------------------------------------------------------
// 4. HAND-DRAWN STORYBOOK ART RENDERER (Cottage Props + Hand-Drawn Villagers)
// ----------------------------------------------------------------------------
class StorybookArt {
  constructor() {
    this.paperTex = null;
    this.bgStars = [];
    this.forestTrees = [];
    this.settingsHitboxes = {};
    this.skipBtnRect = { x: 42, y: 658, w: 170, h: 38 };
    this.charInk = "#22172E";
    this.fontSerif = "Cormorant Garamond, Georgia, serif";
    this.fontBody = "Crimson Pro, Georgia, serif";
    this._vx = 0; this._vy = 0;
  }

  v(x, y) { this._vx = x; this._vy = y; vertex(x, y); }
  bv(cx1, cy1, cx2, cy2, x1, y1, steps) {
    let n = steps || 12, x0 = this._vx, y0 = this._vy;
    for (let i = 1; i <= n; i++) {
      let u = i / n, mu = 1 - u;
      vertex(
        mu * mu * mu * x0 + 3 * mu * mu * u * cx1 + 3 * mu * u * u * cx2 + u * u * u * x1,
        mu * mu * mu * y0 + 3 * mu * mu * u * cy1 + 3 * mu * u * u * cy2 + u * u * u * y1
      );
    }
    this._vx = x1; this._vy = y1;
  }
  drawBezierCurve(x0, y0, cx1, cy1, cx2, cy2, x1, y1) {
    beginShape(); this.v(x0, y0); this.bv(cx1, cy1, cx2, cy2, x1, y1, 14); endShape();
  }

  init() {
    this.paperTex = createGraphics(1280, 720);
    this.paperTex.clear(); this.paperTex.noStroke();
    for (let i = 0; i < 4200; i++) {
      let x = (i * 197 + (i % 13) * 41) % 1280, y = (i * 313 + (i % 17) * 29) % 720;
      let light = (i % 3 === 0);
      this.paperTex.fill(light ? 227 : 29, light ? 213 : 23, light ? 190 : 43, light ? 8 : 11);
      this.paperTex.rect(x, y, (i % 5 === 0) ? 2 : 1, (i % 7 === 0) ? 2 : 1);
    }
    this.paperTex.stroke(227, 213, 190, 7);
    for (let i = 0; i < 85; i++) {
      let fx = (i * 173) % 1280, fy = (i * 89) % 720;
      this.paperTex.line(fx, fy, fx + 18 + (i % 24), fy + ((i % 3) - 1) * 2);
    }
    for (let i = 0; i < 110; i++) {
      this.bgStars.push({
        x: (i * 131 + 47) % 1280, y: (i * 83 + 23) % 480,
        size: (i % 9 === 0) ? 3.2 : ((i % 4 === 0) ? 2.1 : 1.3),
        phase: i * 0.73, speed: 0.9 + (i % 5) * 0.35
      });
    }
    this.forestTrees = [
      { x: 65,   h: 470, lean: 14,  layer: 0, width: 72 }, { x: 185,  h: 520, lean: -12, layer: 0, width: 85 },
      { x: 320,  h: 420, lean: 9,   layer: 0, width: 66 }, { x: 470,  h: 360, lean: -8,  layer: 0, width: 60 },
      { x: 650,  h: 330, lean: 6,   layer: 0, width: 55 }, { x: 1095, h: 460, lean: -14, layer: 0, width: 74 },
      { x: 1215, h: 510, lean: -18, layer: 0, width: 88 }, { x: 115,  h: 560, lean: 22,  layer: 1, width: 96 },
      { x: 265,  h: 495, lean: -15, layer: 1, width: 82 }, { x: 1170, h: 540, lean: -24, layer: 1, width: 94 }
    ];
  }

  drawHandLine(x1, y1, x2, y2, seed, wobble) {
    let w = wobble || 2.0;
    beginShape();
    for (let i = 0; i <= 7; i++) {
      let p = i / 7, px = lerp(x1, x2, p), py = lerp(y1, y2, p);
      if (i > 0 && i < 7) {
        let ang = seed * 3.1 + i * 2.4;
        px += sin(ang) * w; py += cos(ang * 1.3) * w;
      }
      vertex(px, py);
    }
    endShape();
  }

  drawDecklePaper(x, y, w, h, seed, fillCol, strokeCol) {
    push();
    fill(fillCol || "#E3D5BE"); stroke(strokeCol || "#6A536C"); strokeWeight(1.5);
    beginShape();
    for (let i = 0; i <= 12; i++) vertex(x + (w * i) / 12, y + sin(seed + i * 1.9) * 2.1);
    for (let j = 1; j <= 7; j++)  vertex(x + w + cos(seed + j * 2.3) * 2.1, y + (h * j) / 7);
    for (let i = 11; i >= 0; i--) vertex(x + (w * i) / 12, y + h + sin(seed * 1.7 + i * 2.1) * 2.1);
    for (let j = 6; j >= 1; j--)  vertex(x + cos(seed * 2.1 + j * 1.8) * 2.1, y + (h * j) / 7);
    endShape(CLOSE);
    noStroke(); fill(89, 67, 103, 18); triangle(x + w - 26, y + h, x + w, y + h - 22, x + w, y + h);
    pop();
  }

  drawSkyBands(topHex, botHex, heightLimit) {
    let c1 = color(topHex), c2 = color(botHex), h = heightLimit || 720, bh = h / 24;
    noStroke();
    for (let i = 0; i < 24; i++) { fill(lerpColor(c1, c2, i / 23)); rect(0, i * bh, 1280, bh + 1); }
  }

  drawPaperOverlay() { if (this.paperTex) image(this.paperTex, 0, 0, 1280, 720); }

  drawStoryPine(x, baseY, h, w, lean, t, col) {
    let sway = sin(t * 0.85 + x * 0.02) * 6;
    push();
    fill(col); noStroke();
    quad(x - 7, baseY, x + 7, baseY, x + lean * 0.35 + sway * 0.3 + 4, baseY - h * 0.5, x + lean * 0.35 + sway * 0.3 - 4, baseY - h * 0.5);
    for (let i = 0; i < 5; i++) {
      let frac = i / 5, ty = baseY - h * (0.28 + frac * 0.72), by = ty + h * 0.26, tw = w * (1.05 - frac * 0.72);
      let cx = x + lean * (frac + 0.15) + sway * (frac + 0.2);
      triangle(cx, ty, cx - tw, by + sin(x + i) * 6, cx + tw, by + cos(x + i) * 6);
    }
    pop();
  }

  // --- TITLE SCENE ---
  drawTitleScene(t, doorHover, isUsingGlove) {
    this.drawSkyBands("#1D172B", "#3B294B", 560);
    noStroke();
    fill(197, 169, 206, 22); ellipse(915, 225, 420, 290);
    fill(145, 121, 165, 28); ellipse(915, 225, 210, 195);
    fill("#E3D5BE"); circle(925, 152, 66); fill("#261D38"); circle(941, 144, 58);
    for (let s of this.bgStars) { fill(227, 213, 190, 110 + sin(t * s.speed + s.phase) * 95); circle(s.x, s.y, s.size); }

    fill("#2B1F3A");
    beginShape(); this.v(0, 720); this.v(0, 470); this.v(240, 430); this.v(520, 468); this.v(820, 412); this.v(1110, 452); this.v(1280, 425); this.v(1280, 720); endShape(CLOSE);
    for (let tr of this.forestTrees) if (tr.layer === 0) this.drawStoryPine(tr.x, 585, tr.h, tr.width, tr.lean, t, "#241932");
    fill("#20172E");
    beginShape(); this.v(0, 720); this.v(0, 545); this.bv(340, 520, 760, 558, 1280, 525); this.v(1280, 720); endShape(CLOSE);
    fill(89, 67, 103, 95);
    beginShape(); this.v(650, 720); this.bv(740, 660, 815, 620, 855, 578); this.v(915, 578); this.bv(895, 635, 830, 675, 760, 720); endShape(CLOSE);

    let cx = 740, cy = 355, flicker = sin(t * 7.2) * 0.5 + sin(t * 13.1) * 0.35;
    fill(232, 184, 116, (doorHover ? 52 : 28) + flicker * 8); ellipse(882, 585, doorHover ? 260 : 185, 72);
    noStroke();
    for (let s = 0; s < 5; s++) {
      let age = ((t * 0.35 + s * 0.2) % 1);
      fill(197, 169, 206, (1 - age) * 70); ellipse(797 + sin(t * 1.1 + s * 1.6) * (10 + age * 26) + age * 28, 290 - age * 115, 22 + age * 38, 16 + age * 26);
    }
    this.drawTitleCottage(cx, cy, t, doorHover, flicker);

    let lanX = cx + 224, lanY = cy + 128 + sin(t * 2.1) * 1.8;
    noStroke(); this.softGlow(lanX, lanY + 12, 40, 40, 240, 192, 118, 0.30 + flicker * 0.05);
    stroke("#1B1328"); strokeWeight(2); line(cx + 214, cy + 112, lanX, lanY);
    fill("#F4D193"); rect(lanX - 6, lanY + 3, 12, 16, 2);

    let doorX = cx + 140, doorY = cy + 114, doorW = 62, doorH = 112;

    for (let tr of this.forestTrees) if (tr.layer === 1) this.drawStoryPine(tr.x, 735, tr.h, tr.width, tr.lean, t, "#181124");

    push();
    noFill(); stroke(197, 169, 206, 170); strokeWeight(1.4); arc(146, 132, 46, 46, 0.3, PI * 1.55); line(176, 132, 340, 132);
    this.drawStarGlyph(146, 132, "lantern", 9, "#E3D5BE");
    noStroke(); textAlign(LEFT, TOP); textFont(this.fontSerif);
    fill("#E3D5BE"); textSize(66); textStyle(NORMAL); text("Whispers", 118, 152);
    textStyle(ITALIC); fill("#C5A9CE"); textSize(56); text("of the Stars", 156, 214);
    textStyle(NORMAL); textFont(this.fontBody); fill(227, 213, 190, 185); textSize(19);
    text("Five visitors. Eight kinds of stars.", 122, 294);
    text("What you tell them changes how they leave.", 122, 320);
    pop();

    push();
    textAlign(CENTER, CENTER); textFont(this.fontSerif); textStyle(ITALIC);
    fill(227, 213, 190, doorHover ? 255 : (175 + sin(t * 2.6) * 55)); textSize(22);
    text("Open the cottage door", doorX + 32, doorY + doorH + 34);
    textStyle(NORMAL); textFont(this.fontBody); fill(197, 169, 206, 195); textSize(15);
    text(isUsingGlove ? "Pinch thumb & index finger to step inside" : "Click the door or press Space  •  F Fullscreen  •  S Settings", doorX + 32, doorY + doorH + 60);
    pop();

    return { x: doorX - 24, y: doorY - 12, w: doorW + 48, h: doorH + 45 };
  }

  // --- PROLOGUE STORYBOOK INTRO (3 Pages + 8-Star Atlas) ---
  drawPrologueScene(t, pageIdx, vmx, vmy, isUsingGlove) {
    this.drawSkyBands("#191227", "#342446", 720);
    noStroke();
    for (let s of this.bgStars) {
      fill(227, 213, 190, 90 + sin(t * s.speed + s.phase) * 65);
      circle(s.x, s.y * 1.25, s.size);
    }
    fill(232, 184, 116, 20 + sin(t * 4) * 5); ellipse(640, 360, 940, 580);

    let pg = PROLOGUE_PAGES[pageIdx];
    let px = 175, py = 74, pw = 930, ph = 548;
    this.drawDecklePaper(px, py, pw, ph, 6.2 + pageIdx * 2.1, "#E6D9C3", "#5B4368");

    // Ornamental corner brackets
    noFill(); stroke(106, 83, 108, 120); strokeWeight(1.4);
    rect(px + 18, py + 18, pw - 36, ph - 36, 4);

    // Chapter eyebrow
    noStroke(); textAlign(CENTER, TOP); textFont(this.fontBody); fill("#755E7F"); textSize(16);
    text(pg.chapter, 640, py + 34);

    // Heading
    textFont(this.fontSerif); textStyle(BOLD); fill("#2B1C38"); textSize(40);
    text(pg.heading, 640, py + 58);

    // Divider with crescent glyph
    stroke(106, 83, 108, 110); strokeWeight(1.2);
    this.drawHandLine(px + 140, py + 116, 595, py + 116, 1.4, 0.8);
    this.drawHandLine(685, py + 116, px + pw - 140, py + 116, 3.8, 0.8);
    this.drawStarGlyph(640, py + 116, pageIdx === 0 ? "lantern" : (pageIdx === 1 ? "spear" : "cradle"), 11, "#6B527A");

    // Body text
    noStroke(); textAlign(LEFT, TOP); textFont(this.fontBody); textStyle(NORMAL); fill("#261930"); textSize(21); textLeading(30);
    let curY = py + 142;
    for (let para of pg.body) {
      text(para, px + 68, curY, pw - 136, 160);
      curY += para.length > 140 ? 110 : 78;
    }

    // Special 8-Star Atlas Grid on Page 2
    if (pg.showStarsGrid) {
      let gx = px + 66, gy = py + 226, cw = (pw - 132) / 2, rh = 62;
      for (let i = 0; i < STARS_DATA.length; i++) {
        let st = STARS_DATA[i];
        let col = i % 2, row = Math.floor(i / 2);
        let ix = gx + col * cw, iy = gy + row * rh;
        fill("#2C1E3A"); stroke(st.color); strokeWeight(1.8); circle(ix + 24, iy + 24, 42);
        this.drawStarGlyph(ix + 24, iy + 24, st.glyph, 12.5, st.color);
        noStroke(); textAlign(LEFT, TOP); textFont(this.fontSerif); textStyle(BOLD); fill("#2B1C38"); textSize(21);
        text(st.name, ix + 56, iy + 3);
        textStyle(NORMAL); textFont(this.fontBody); fill("#554063"); textSize(14.5);
        text(st.shortMeaning, ix + 56, iy + 27, cw - 66, 34);
      }
    }

    // Bottom poetic note
    noStroke(); textAlign(CENTER, BOTTOM); textFont(this.fontSerif); textStyle(ITALIC); fill("#594367"); textSize(20.5);
    text(pg.note, 640, py + ph - 52);

    // Page dots
    for (let d = 0; d < PROLOGUE_PAGES.length; d++) {
      fill(d === pageIdx ? "#4A2F5C" : "rgba(106,83,108,0.35)");
      circle(620 + d * 20, py + ph - 26, d === pageIdx ? 9 : 6);
    }

    // Continue hint
    textAlign(RIGHT, BOTTOM); textFont(this.fontBody); textStyle(NORMAL); fill(74, 47, 92, 185 + sin(t * 3.5) * 55); textSize(15.5);
    let nextPrompt = (pageIdx === PROLOGUE_PAGES.length - 1)
      ? (isUsingGlove ? "Pinch fingers to enter Practice Sky" : "Space / Click to begin Practice Tutorial")
      : (isUsingGlove ? "Pinch fingers for next page" : "Space / Click to turn page");
    text(nextPrompt, px + pw - 36, py + ph - 20);

    this.drawSkipButton(vmx, vmy, "Skip Intro & Tutorial");
  }

  // --- INTERACTIVE TUTORIAL SCENE (Move Sigil -> Catch 1 Practice Star) ---
  drawTutorialScene(t, tutState, practiceStars, sigilX, sigilVel, catchBursts, vmx, vmy, isUsingGlove) {
    this.drawSkyBands("#161125", "#352647", 720);
    noStroke();
    for (let s of this.bgStars) {
      fill(227, 213, 190, 110 + sin(t * s.speed + s.phase) * 70);
      circle(s.x, s.y * 1.25, s.size);
    }

    // Astrolabe background rings
    push();
    translate(640, 345); noFill(); stroke(145, 121, 165, 42); strokeWeight(1.2);
    circle(0, 0, 560); circle(0, 0, 410);
    pop();

    // Treetop horizon
    noStroke(); fill("#171024");
    beginShape(); vertex(0, 720);
    for (let x = 0; x <= 1280; x += 32) vertex(x, 668 + sin(x * 0.045) * 18 + cos(x * 0.13) * 14);
    vertex(1280, 720); endShape(CLOSE);

    // Step 1 guide arrows around the sigil
    if (tutState.step === 0) {
      let bounce = sin(t * 4.2) * 10;
      noStroke(); fill(232, 208, 139, 190); textAlign(CENTER, CENTER); textFont(this.fontSerif); textSize(26);
      text("◀", sigilX - 110 - bounce, 588);
      text("▶", sigilX + 110 + bounce, 588);
    }

    // Dotted vertical guide line for the practice star during Step 1
    if (tutState.step === 1 && practiceStars.length > 0) {
      let ps = practiceStars[0];
      stroke(232, 208, 139, 75); strokeWeight(1.5);
      for (let y = ps.y + 30; y < 565; y += 16) line(ps.x, y, ps.x, y + 7);
    }

    for (let st of practiceStars) this.drawFallingStar(st);

    for (let b of catchBursts) {
      let p = b.progress, c = color(b.color);
      noFill(); stroke(red(c), green(c), blue(c), (1 - p) * 220); strokeWeight(2.5 * (1 - p) + 0.5);
      circle(b.x, b.y, 30 + p * 170);
      noStroke(); fill(227, 213, 190, (1 - p) * 255); textAlign(CENTER, CENTER);
      textFont(this.fontSerif); textStyle(ITALIC); textSize(24);
      text(b.label, b.x, b.y - 26 - p * 48);
    }

    this.drawCrescentSigil(sigilX, 588, sigilVel, t);

    // Top Tutorial Parchment Banner
    this.drawDecklePaper(220, 24, 840, 128, 9.1, color(230, 217, 195, 244), "#5B4368");
    noStroke(); textAlign(LEFT, TOP); textFont(this.fontBody); fill("#755E7F"); textSize(14.5);
    text("PRACTICE RITUAL  •  TUTORIAL", 248, 36);

    // Step checklist pills on right
    let s1Done = tutState.step >= 1, s2Done = tutState.step >= 2;
    textAlign(RIGHT, TOP); textSize(14.5);
    fill(s1Done ? "#437356" : "#594367");
    text((s1Done ? "✓ " : "1. ") + "Move Charm", 895, 36);
    fill(s2Done ? "#437356" : "#594367");
    text((s2Done ? "✓ " : "2. ") + "Catch Star", 1030, 36);

    textAlign(LEFT, TOP); textFont(this.fontSerif); textStyle(BOLD); fill("#2B1C38"); textSize(26);
    let titleStr = "", bodyStr = "";
    if (tutState.step === 0) {
      titleStr = "Step 1: Move Your Crescent Charm";
      bodyStr = isUsingGlove
        ? "Tilt your hand left and right to move the crescent charm."
        : "Move the mouse (or use the Left / Right arrow keys) to slide the crescent charm.";
    } else if (tutState.step === 1) {
      titleStr = "Step 2: Catch the Star of Hope";
      bodyStr = "Get the crescent right under the falling star to catch it. In real readings you can let stars go by until the one you want comes along.";
    } else {
      titleStr = "You're Ready";
      bodyStr = isUsingGlove
        ? "Someone's knocking. Pinch your thumb and finger to let them in."
        : "Someone's knocking. Press Space or click to let them in.";
    }
    text(titleStr, 248, 56);
    textStyle(NORMAL); textFont(this.fontBody); fill("#352442"); textSize(18); textLeading(23);
    text(bodyStr, 248, 88, 785, 56);

    // Step 1 progress bar
    if (tutState.step === 0) {
      let pct = constrain(tutState.travelDist / 260, 0, 1);
      fill("#D2C2A8"); stroke("#6B527A"); strokeWeight(1.2); rect(248, 134, 240, 8, 4);
      fill("#6B527A"); noStroke(); rect(248, 134, 240 * pct, 8, 4);
    }

    if (tutState.step < 2) this.drawSkipButton(vmx, vmy, "Skip Tutorial");
  }

  drawSkipButton(vmx, vmy, label) {
    let b = this.skipBtnRect;
    let hov = vmx >= b.x && vmx <= b.x + b.w && vmy >= b.y && vmy <= b.y + b.h;
    push();
    fill(hov ? "rgba(74,54,90,0.92)" : "rgba(38,27,54,0.82)");
    stroke(hov ? "#E3D5BE" : "#8F77A5"); strokeWeight(1.4);
    rect(b.x, b.y, b.w, b.h, 5);
    noStroke(); fill("#E3D5BE"); textAlign(CENTER, CENTER); textFont(this.fontBody); textSize(14.5);
    text(label, b.x + b.w / 2, b.y + b.h / 2);
    pop();
  }

  // --- WITCH'S COTTAGE SCENE (Hand-Drawn Interior + Villager) ---
  drawCottageScene(t, villager, expr, enterProgress, dawnAmount, dialogueState, isUsingGlove) {
    background("#241931");

    // Timber wall paneling + subtle plank depth
    for (let px = 0; px < 1280; px += 86) {
      noStroke(); fill((px / 86) % 2 === 0 ? "rgba(44,30,60,0.45)" : "rgba(26,18,38,0.35)");
      rect(px, 0, 86, 470);
      stroke(18, 12, 28, 145); strokeWeight(2);
      this.drawHandLine(px, 0, px, 470, px * 0.1, 1.5);
    }

    // Horizontal dark wood ceiling beam + corbels + wainscoting trim
    fill("#1D132A"); stroke("#120C1B"); strokeWeight(2);
    rect(0, 0, 1280, 32);
    stroke("#3F2E52"); strokeWeight(1.5); this.drawHandLine(0, 32, 1280, 31, 4.1, 1.1);
    fill("#1F152D"); noStroke(); rect(0, 386, 1280, 86);
    stroke("#463358"); strokeWeight(2.2); this.drawHandLine(0, 386, 1280, 384, 7.3, 1.2);
    stroke("#140D20"); strokeWeight(1.6); this.drawHandLine(0, 392, 1280, 390, 5.2, 1.0);

    // Forest Window (strictly clipped inside frame!)
    let wx = 92, wy = 64, ww = 248, wh = 264;
    let skyTop = lerpColor(color("#1A1429"), color("#6A587E"), dawnAmount);
    let skyBot = lerpColor(color("#3B2B50"), color("#E6B89C"), dawnAmount);
    push();
    drawingContext.save();
    drawingContext.beginPath(); drawingContext.rect(wx, wy, ww, wh); drawingContext.clip();
    noStroke();
    for (let i = 0; i < 16; i++) {
      fill(lerpColor(skyTop, skyBot, i / 15));
      rect(wx, wy + (wh / 16) * i, ww, wh / 16 + 1);
    }
    let starFade = constrain(1 - dawnAmount * 1.15, 0, 1);
    if (starFade > 0.05) {
      for (let i = 0; i < 20; i++) {
        fill(227, 213, 190, (120 + sin(t * 2 + i) * 70) * starFade);
        circle(wx + 18 + (i * 47) % (ww - 36), wy + 18 + (i * 31) % 140, (i % 4 === 0) ? 2.6 : 1.5);
      }
      // Tiny distant crescent moon in window
      fill(227, 213, 190, 185 * starFade); circle(wx + 195, wy + 52, 24);
      fill(lerpColor(skyTop, skyBot, 0.2)); circle(wx + 202, wy + 49, 21);
    }
    let treeCol = lerpColor(color("#1C142B"), color("#4B3A5E"), dawnAmount);
    this.drawStoryPine(wx + 48,  wy + wh, 155, 36, 5,  t, treeCol);
    this.drawStoryPine(wx + 145, wy + wh, 175, 42, -6, t, treeCol);
    this.drawStoryPine(wx + 215, wy + wh, 145, 34, 4,  t, treeCol);
    // Subtle frost/glass reflection diagonal streaks
    stroke(227, 213, 190, 18); strokeWeight(3);
    line(wx + 24, wy + 12, wx + 84, wy + 72); line(wx + 152, wy + 148, wx + 224, wy + 220);
    drawingContext.restore();

    // Window wooden frame & sill
    noFill(); stroke("#1B1328"); strokeWeight(10); rect(wx, wy, ww, wh, 5);
    stroke("#3E2C52"); strokeWeight(4);
    line(wx + ww / 2, wy, wx + ww / 2, wy + wh); line(wx, wy + wh * 0.48, wx + ww, wy + wh * 0.48);
    fill("#322242"); stroke("#171022"); strokeWeight(2); rect(wx - 16, wy + wh - 2, ww + 32, 16, 3);

    // Curtain rod + draped purple curtains with fold shadows
    stroke("#5C4663"); strokeWeight(4); line(wx - 28, wy - 10, wx + ww + 28, wy - 10);
    fill("#C9A57C"); noStroke(); circle(wx - 28, wy - 10, 10); circle(wx + ww + 28, wy - 10, 10);
    fill("#483459"); stroke("#221631"); strokeWeight(1.5);
    beginShape(); this.v(wx - 18, wy - 8); this.v(wx + 44, wy - 8); this.bv(wx + 24, wy + 112, wx + 12, wy + 198, wx + 28, wy + wh + 18); this.v(wx - 20, wy + wh + 18); endShape(CLOSE);
    beginShape(); this.v(wx + ww + 18, wy - 8); this.v(wx + ww - 38, wy - 8); this.bv(wx + ww - 18, wy + 112, wx + ww - 10, wy + 198, wx + ww - 24, wy + wh + 18); this.v(wx + ww + 20, wy + wh + 18); endShape(CLOSE);
    // Curtain fold highlights
    stroke(120, 92, 145, 95); strokeWeight(1.4); noFill();
    this.drawBezierCurve(wx + 4, wy - 4, wx - 2, wy + 100, wx - 6, wy + 190, wx + 6, wy + wh + 12);
    this.drawBezierCurve(wx + ww - 4, wy - 4, wx + ww + 2, wy + 100, wx + ww + 6, wy + 190, wx + ww - 6, wy + wh + 12);
    // Little potted herb on window sill
    fill("#7D504E"); stroke("#22162E"); strokeWeight(1.4); quad(wx + 184, wy + wh - 2, wx + 216, wy + wh - 2, wx + 212, wy + wh - 26, wx + 188, wy + wh - 26);
    stroke("#6D8572"); strokeWeight(2); line(wx + 200, wy + wh - 26, wx + 192, wy + wh - 46); line(wx + 200, wy + wh - 26, wx + 208, wy + wh - 48); line(wx + 200, wy + wh - 26, wx + 200, wy + wh - 54);
    noStroke(); fill("#8EA895"); circle(wx + 191, wy + wh - 46, 8); circle(wx + 209, wy + wh - 48, 8); circle(wx + 200, wy + wh - 54, 9);
    pop();

    // Pinned Star-Chart Parchment on Back Wall (between window and shelves)
    this.drawPinnedStarChart(396, 86, t);

    // Hearth warm ambient wash from left
    let fireFlicker = sin(t * 8.4) * 0.5 + sin(t * 14.3) * 0.35;
    noStroke(); this.softGlow(40, 420, 250, 250, 232, 160, 92, 0.10 + fireFlicker * 0.025);

    // Richly Detailed Apothecary Shelves, Potion Bottles, Books & Herb Bundles!
    this.drawDetailedWitchShelves(t);

    // Visitor, drawn in code (see drawVillagerFigure)
    if (villager && enterProgress > 0.01) {
      this.drawVillagerPortrait(villager, expr || "calm", enterProgress, t);
    }

    // Oak Table Foreground with Wood Planks & Linen Runner
    noStroke(); fill("#2C1E38");
    beginShape(); this.v(0, 468); this.v(1280, 464); this.v(1280, 720); this.v(0, 720); endShape(CLOSE);
    fill("#392848"); rect(0, 464, 1280, 12);
    stroke("#59426C"); strokeWeight(2.5); this.drawHandLine(0, 466, 1280, 464, 9.4, 1.2);
    stroke(20, 13, 30, 140); strokeWeight(1.5);
    this.drawHandLine(0, 502, 1280, 499, 2.2, 1.3); this.drawHandLine(0, 548, 1280, 546, 4.7, 1.3);
    // Woven embroidered table mat under candle
    fill("#473256"); stroke("#251932"); strokeWeight(1.4); quad(68, 480, 246, 478, 258, 524, 52, 526);
    stroke("#9E80A8"); strokeWeight(1); this.drawHandLine(74, 486, 240, 484, 3.3, 0.8); this.drawHandLine(60, 518, 250, 516, 4.4, 0.8);

    this.drawBeeswaxCandle(154, 492, t);
    this.drawDetailedTeaSet(1108, 504, t, dawnAmount);
    this.drawDetailedQuillAndInk(962, 516);
    if (villager && enterProgress > 0.65) {
      this.drawVillagerProp(villager.id, 304, 504, constrain((enterProgress - 0.65) / 0.35, 0, 1));
    }

    if (dawnAmount > 0.1) {
      noStroke(); fill(246, 214, 176, dawnAmount * 38);
      quad(wx + 20, wy + 20, wx + ww, wy + 20, 760, 720, 280, 720);
    }

    if (dialogueState && dialogueState.visible) this.drawDialogueParchment(dialogueState, t, isUsingGlove);
  }

  drawPinnedStarChart(x, y, t) {
    push();
    translate(x, y); rotate(-0.04);
    fill(18, 12, 28, 110); noStroke(); rect(5, 6, 134, 168, 3);
    fill("#D6C6AD"); stroke("#5C4663"); strokeWeight(1.5); rect(0, 0, 134, 168, 2);
    // Aged edges
    noStroke(); fill(116, 91, 118, 28); rect(0, 0, 134, 18); rect(0, 150, 134, 18);
    // Brass push-pins
    fill("#D4AA68"); stroke("#3B283C"); strokeWeight(1.2); circle(14, 12, 7); circle(120, 14, 7);
    // Astrolabe chart diagram
    noFill(); stroke("#4E395E"); strokeWeight(1.1);
    circle(67, 78, 86); circle(67, 78, 62);
    line(20, 78, 114, 78); line(67, 30, 67, 126);
    // Constellation dots & connecting thread
    stroke("#7A527A"); line(44, 58, 64, 68); line(64, 68, 86, 54); line(64, 68, 76, 94);
    fill("#4A2F5C"); noStroke(); circle(44, 58, 4); circle(64, 68, 5); circle(86, 54, 4); circle(76, 94, 4);
    // Tiny calligraphic caption lines
    stroke("#6B527A"); strokeWeight(1); line(24, 138, 110, 138); line(36, 148, 96, 148);
    pop();
  }

  // --- DETAILED HAND-DRAWN SHELVES, POTION BOTTLES, GRIMOIRES & HERBS ---
  drawDetailedWitchShelves(t) {
    push();
    // Shelf cast shadows against wall
    noStroke(); fill(14, 9, 22, 115);
    rect(908, 180, 326, 22); rect(932, 314, 308, 22);

    // Wrought-iron curved brackets under both shelves
    const drawBracket = (bx, by) => {
      stroke("#181124"); strokeWeight(4); noFill();
      line(bx, by, bx, by + 34); line(bx, by, bx + 26, by);
      this.drawBezierCurve(bx, by + 26, bx + 6, by + 10, bx + 14, by + 6, bx + 24, by + 2);
      stroke("#4A3A5C"); strokeWeight(1.2);
      this.drawBezierCurve(bx + 1, by + 24, bx + 7, by + 10, bx + 14, by + 7, bx + 22, by + 3);
    };
    drawBracket(940, 180); drawBracket(1194, 178);
    drawBracket(962, 312); drawBracket(1204, 310);

    // Top & Bottom Wooden Shelves with beveled edge + wood grain
    const drawShelfPlank = (x1, y1, x2, y2) => {
      fill("#473256"); stroke("#171022"); strokeWeight(2);
      quad(x1, y1, x2, y2, x2 + 4, y2 + 16, x1 - 4, y1 + 16);
      fill("#2B1D39"); noStroke(); quad(x1 - 3, y1 + 10, x2 + 3, y2 + 10, x2 + 4, y2 + 16, x1 - 4, y1 + 16);
      stroke("#694E7D"); strokeWeight(1.1); line(x1 + 8, y1 + 4, x2 - 14, y2 + 4);
      stroke(22, 14, 32, 110); line(x1 + 36, y1 + 8, x1 + 142, y1 + 7); line(x2 - 120, y2 + 8, x2 - 22, y2 + 8);
    };
    drawShelfPlank(904, 166, 1236, 162);
    drawShelfPlank(928, 300, 1244, 297);

    // === TOP SHELF: 6 DISTINCT DETAILED GLASS BOTTLES & SPECIMEN JARS ===

    // 1) Round-Bottom Florence Potion Flask (Violet-Plum Elixir + tag + bubbles)
    this._drawFlorenceFlask(944, 165, t, "#7A4C8E", "#C695DC");

    // 2) Wide Firefly / Star-Spore Specimen Jar (Glowing golden motes inside glass)
    this._drawFireflyJar(996, 164, t);

    // 3) Slender Wax-Sealed Elixir Bottle (Deep Rose Tincture + dripping wax)
    this._drawSlenderBottle(1048, 164, "#A65371", "#DF9BB3");

    // 4) Bulbous Emerald-Mint Apothecary Decanter (Twine collar + parchment label)
    this._drawBulbousDecanter(1098, 163, t, "#568B7D", "#9ED1C2");

    // 5) Hexagonal Midnight-Indigo Vial (Crescent label + gold stopper)
    this._drawHexBottle(1152, 163, "#4A598C", "#8EA4DF");

    // 6) Tiny Corked Amber Essence Phial (Leaning gently)
    push();
    translate(1198, 162); rotate(0.14);
    fill(232, 178, 96, 175); stroke("#1A1226"); strokeWeight(1.5); rect(-8, -30, 16, 28, 4);
    fill(255, 232, 178, 130); noStroke(); rect(-5, -24, 3, 18, 2);
    fill("#B8916A"); stroke("#1A1226"); strokeWeight(1.3); rect(-5, -37, 10, 8, 2);
    pop();

    // === BOTTOM SHELF: LEATHER-BOUND GRIMOIRES + BRASS ASTROLABE + CANDLESTICK ===
    // Horizontal stacked grimoires
    this._drawFlatBook(948, 266, 98, 32, "#573766", "#D9B37C");
    this._drawFlatBook(956, 240, 86, 26, "#7A475C", "#E3D5BE");
    // Tiny crystal cluster resting atop the stacked books
    push();
    translate(998, 240);
    fill("#B99CD4"); stroke("#221632"); strokeWeight(1.4);
    quad(-12, 0, -6, -24, 2, -22, 4, 0);
    fill("#DEC9F0"); quad(0, 0, 4, -30, 12, -26, 10, 0);
    fill("#8F73B0"); quad(-20, 0, -16, -15, -10, -14, -10, 0);
    pop();

    // Upright leaning spellbooks with spine ribs & gold-leaf bands
    this._drawUprightBook(1062, 299, 26, 78, "#3B3259", "#D4AC72", 0);
    this._drawUprightBook(1090, 299, 22, 68, "#6A466D", "#E3D5BE", 0);
    this._drawUprightBook(1114, 299, 28, 84, "#4C5E5A", "#D4AC72", 0);
    this._drawUprightBook(1148, 298, 22, 72, "#7C4C5B", "#E6C792", 0.14);

    // Miniature brass mortar & pestle on far right of lower shelf
    push();
    translate(1204, 298);
    fill("#9C7B5C"); stroke("#1D1329"); strokeWeight(1.6);
    arc(0, -18, 40, 36, 0, PI, CHORD);
    rect(-12, -4, 24, 5, 2);
    fill("#C5A47E"); ellipse(0, -18, 40, 9);
    stroke("#B3926D"); strokeWeight(4.5); line(4, -18, 18, -38);
    pop();

    // === HANGING DRIED HERBS & BRASS STAR-CHIME UNDER TOP SHELF (drawn last so they hang in front of the books) ===
    this._drawHerbBundle(1038, 178, t, "#8C6CA8", "lavender");
    this._drawHerbBundle(1106, 177, t + 1.2, "#6B8A76", "eucalyptus");
    this._drawHerbBundle(1172, 176, t + 2.3, "#C99A64", "marigold");
    this._drawMoonChime(980, 179, t);
    pop();
  }

  _drawFlorenceFlask(x, baseY, t, darkCol, lightCol) {
    push();
    translate(x, baseY);
    // Glass outer body
    fill(198, 178, 222, 42); stroke("#1A1127"); strokeWeight(1.8);
    circle(0, -21, 42);
    rect(-7, -56, 14, 22, 2);
    // Swirling potion liquid inside lower two-thirds
    noStroke(); fill(darkCol); arc(0, -21, 36, 36, -0.15, PI + 0.15, CHORD);
    fill(lightCol); ellipse(0, -24, 34, 7);
    // Animated tiny bubbles rising in liquid
    fill(245, 232, 255, 165);
    circle(-6, -12 - ((t * 14) % 12), 3.2);
    circle(5, -8 - ((t * 10 + 5) % 14), 2.5);
    // Rim + Cork stopper
    fill("#C49D78"); stroke("#1A1127"); strokeWeight(1.4); rect(-5, -64, 10, 10, 2);
    fill(230, 218, 244, 120); noStroke(); rect(-9, -56, 18, 4, 2);
    // Specular glass highlight arc
    noFill(); stroke(245, 238, 255, 165); strokeWeight(2); arc(0, -21, 31, 31, PI + 0.4, PI + 1.25);
    // Tied parchment potion tag
    stroke("#D1B68E"); strokeWeight(1.3); line(-7, -44, 7, -44); line(5, -44, 12, -32);
    fill("#E3D5BE"); stroke("#4A355A"); strokeWeight(1.1); quad(6, -34, 20, -31, 18, -19, 4, -22);
    stroke("#594367"); line(8, -28, 16, -26); line(8, -24, 14, -23);
    pop();
  }

  _drawFireflyJar(x, baseY, t) {
    push();
    translate(x, baseY);
    // Soft golden aura spilling around jar
    noStroke(); fill(242, 206, 124, 34 + sin(t * 3.2) * 10); circle(0, -28, 66);
    // Jar glass silhouette
    fill(185, 204, 224, 38); stroke("#1A1127"); strokeWeight(1.8);
    rect(-18, -50, 36, 50, 8, 8, 5, 5);
    // Dried moss bed inside bottom of jar
    noStroke(); fill("#4A5D52"); rect(-15, -10, 30, 8, 3);
    // Floating glowing star-spores inside jar
    for (let i = 0; i < 4; i++) {
      let fx = sin(t * (1.2 + i * 0.4) + i * 2.1) * 10;
      let fy = -26 + cos(t * (1.4 + i * 0.3) + i * 1.7) * 12;
      fill(245, 218, 134, 180 + sin(t * 5 + i) * 65); circle(fx, fy, 4.2);
      fill(255, 245, 210, 230); circle(fx, fy, 2);
    }
    // Glass highlight streaks
    stroke(240, 244, 255, 130); strokeWeight(2); line(-12, -43, -12, -16);
    strokeWeight(1.2); line(12, -38, 12, -26);
    // Threaded brass lid
    fill("#B08C5F"); stroke("#1A1127"); strokeWeight(1.5); rect(-15, -58, 30, 9, 2);
    stroke("#6B5034"); line(-14, -53, 14, -53);
    pop();
  }

  _drawSlenderBottle(x, baseY, darkCol, lightCol) {
    push();
    translate(x, baseY);
    // Tall bottle outline
    fill(210, 184, 214, 38); stroke("#1A1127"); strokeWeight(1.7);
    beginShape();
    this.v(-12, 0); this.v(-12, -40); this.bv(-12, -52, -5, -56, -5, -66);
    this.v(5, -66); this.bv(5, -56, 12, -52, 12, -40); this.v(12, 0);
    endShape(CLOSE);
    // Rose liquid inside
    noStroke(); fill(darkCol); rect(-10, -38, 20, 36, 2);
    fill(lightCol); ellipse(0, -38, 20, 5);
    // Cream apothecary label with tiny star
    fill("#E3D5BE"); stroke("#4A355A"); strokeWeight(1); rect(-9, -28, 18, 18, 1);
    fill("#6B4268"); noStroke(); circle(0, -19, 5);
    // Melting burgundy sealing wax over cork
    fill("#7D314B"); stroke("#1D1226"); strokeWeight(1.3);
    rect(-6, -73, 12, 10, 3);
    noStroke(); ellipse(-3, -61, 4, 9); ellipse(3, -63, 3.5, 6);
    // Glass gleam
    stroke(255, 240, 248, 150); strokeWeight(1.8); line(-8, -44, -8, -8);
    pop();
  }

  _drawBulbousDecanter(x, baseY, t, darkCol, lightCol) {
    push();
    translate(x, baseY);
    fill(188, 224, 214, 38); stroke("#1A1127"); strokeWeight(1.8);
    ellipse(0, -19, 38, 36);
    rect(-6, -48, 12, 16, 2);
    // Mint liquid + subtle shimmer
    noStroke(); fill(darkCol); arc(0, -19, 33, 31, 0.05, PI - 0.05, CHORD);
    fill(lightCol); ellipse(0, -19, 32, 6);
    fill(230, 255, 246, 120 + sin(t * 3) * 40); circle(-4, -12, 4);
    // Twine wrapped around neck
    stroke("#C7A782"); strokeWeight(2); line(-7, -38, 7, -37); line(-7, -35, 7, -34);
    // Glass stopper orb
    fill("#B9DDD2"); stroke("#1A1127"); strokeWeight(1.4); circle(0, -54, 11);
    // Curved highlight
    noFill(); stroke(240, 255, 250, 155); strokeWeight(1.8); arc(0, -19, 27, 25, PI + 0.35, PI + 1.2);
    pop();
  }

  _drawHexBottle(x, baseY, darkCol, lightCol) {
    push();
    translate(x, baseY);
    fill(175, 192, 232, 40); stroke("#1A1127"); strokeWeight(1.7);
    beginShape();
    this.v(-13, 0); this.v(-15, -36); this.v(-7, -48); this.v(-6, -58);
    this.v(6, -58); this.v(7, -48); this.v(15, -36); this.v(13, 0);
    endShape(CLOSE);
    noStroke(); fill(darkCol); quad(-11, -2, -13, -32, 13, -32, 11, -2);
    fill(lightCol); ellipse(0, -32, 25, 5);
    // Facet crease + highlight
    stroke(226, 236, 255, 120); strokeWeight(1.5); line(-7, -45, -6, -4);
    // Gold stopper
    fill("#CFA66B"); stroke("#1A1127"); strokeWeight(1.4); rect(-5, -66, 10, 9, 2);
    // Label with crescent
    fill("#E3D5BE"); stroke("#3B2C4A"); strokeWeight(1); rect(-9, -24, 18, 15, 1);
    fill("#3D4B78"); noStroke(); circle(0, -16.5, 7); fill("#E3D5BE"); circle(2.2, -17, 6);
    pop();
  }

  _drawHerbBundle(x, y, t, bloomCol, kind) {
    let sway = sin(t * 1.45 + x * 0.05) * 0.07;
    push();
    translate(x, y); rotate(sway);
    // Twine string + bow
    stroke("#C7A782"); strokeWeight(1.6); line(0, 0, 0, 16);
    noFill(); ellipse(-5, 16, 8, 5); ellipse(5, 16, 8, 5);
    // Multiple curved botanical stems
    for (let s = -2; s <= 2; s++) {
      let sx = s * 5.5, len = 44 + (2 - abs(s)) * 9;
      stroke("#5B6E5C"); strokeWeight(1.6);
      this.drawBezierCurve(0, 16, sx * 0.6, 30, sx * 1.1, 42, sx * 1.4, 16 + len);
      // Leaf / flower clusters along each stem
      noStroke();
      if (kind === "lavender") {
        fill(bloomCol);
        for (let k = 0; k < 4; k++) ellipse(sx * (0.7 + k * 0.2), 34 + k * 7, 5.5, 4);
      } else if (kind === "eucalyptus") {
        fill(bloomCol);
        for (let k = 0; k < 4; k++) {
          ellipse(sx * (0.7 + k * 0.18) - 4, 30 + k * 8, 7, 5);
          ellipse(sx * (0.7 + k * 0.18) + 4, 33 + k * 8, 7, 5);
        }
      } else {
        fill(bloomCol); circle(sx * 1.35, 16 + len, 8.5);
        fill("#E8D08B"); circle(sx * 1.35, 16 + len, 4);
      }
    }
    pop();
  }

  _drawMoonChime(x, y, t) {
    let sway = sin(t * 1.8) * 0.08;
    push();
    translate(x, y); rotate(sway);
    stroke("#D4AA68"); strokeWeight(1.4); line(0, 0, 0, 26);
    fill("#E2BE7E"); noStroke(); circle(0, 34, 18); fill("#241931"); circle(5, 32, 15);
    stroke("#D4AA68"); strokeWeight(1.1); line(0, 44, 0, 62);
    this.drawStarGlyph(0, 68, "spear", 6.5, "#E8D08B");
    pop();
  }

  _drawFlatBook(x, y, w, h, coverCol, goldCol) {
    push();
    // Cover + recessed cream pages
    fill(coverCol); stroke("#171022"); strokeWeight(1.8); rect(x, y, w, h, 3);
    fill("#E3D5BE"); noStroke(); rect(x + 8, y + 4, w - 12, h - 8, 1);
    stroke("#B5A287"); strokeWeight(1); line(x + 10, y + h * 0.42, x + w - 8, y + h * 0.42); line(x + 10, y + h * 0.62, x + w - 8, y + h * 0.62);
    // Spine cap on left with gold bands
    fill(coverCol); stroke("#171022"); strokeWeight(1.6); rect(x, y, 16, h, 3, 1, 1, 3);
    stroke(goldCol); strokeWeight(1.6); line(x + 2, y + 7, x + 14, y + 7); line(x + 2, y + h - 7, x + 14, y + h - 7);
    pop();
  }

  _drawUprightBook(x, baseY, w, h, col, goldCol, tilt) {
    push();
    translate(x, baseY); rotate(tilt);
    fill(col); stroke("#171022"); strokeWeight(1.8); rect(0, -h, w, h, 3);
    // Highlight along left bevel of spine
    noStroke(); fill(255, 240, 255, 24); rect(2, -h + 2, 5, h - 4);
    // Gold spine ribs + emblem
    stroke(goldCol); strokeWeight(1.8);
    line(3, -h + 12, w - 3, -h + 12); line(3, -h + 17, w - 3, -h + 17);
    line(3, -14, w - 3, -14);
    fill(goldCol); noStroke(); circle(w / 2, -h * 0.52, 6);
    pop();
  }

  // Soft light/shadow blob. Uses a canvas radial gradient so the edge fades out
  // naturally instead of ending in a hard circle. (drawingContext = the raw 2D canvas)
  softGlow(x, y, rx, ry, r, g, b, alpha) {
    if (alpha <= 0.002) return;
    let ctx = drawingContext;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    let grad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    grad.addColorStop(0,    "rgba(" + r + "," + g + "," + b + "," + alpha + ")");
    grad.addColorStop(0.35, "rgba(" + r + "," + g + "," + b + "," + (alpha * 0.55) + ")");
    grad.addColorStop(0.7,  "rgba(" + r + "," + g + "," + b + "," + (alpha * 0.16) + ")");
    grad.addColorStop(1,    "rgba(" + r + "," + g + "," + b + ",0)");
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Candle on the table. The light comes from the flame, so:
  // a faint warm glow in the air, a brighter pool on the tabletop, a dark contact shadow
  // under the saucer, and the wax lit from the top. Flicker changes brightness, not size.
  drawBeeswaxCandle(x, y, t) {
    let n1 = noise(t * 1.7), n2 = noise(t * 4.3 + 20);
    let glow = 0.82 + n1 * 0.22 + (n2 - 0.5) * 0.08;       // brightness 0.78 .. 1.08
    let sway = (noise(t * 1.3 + 50) - 0.5) * 5;             // flame leans a little
    let flameH = 30 + (n2 - 0.5) * 5;
    let fx = x + sway * 0.5, baseY = y - 64;
    let ctx = drawingContext;

    push();
    // 1) Light in the air around the flame (big, very faint)
    this.softGlow(fx, baseY - 14, 270, 230, 255, 186, 110, 0.11 * glow);
    // 2) Light pool on the table, squashed because the table is seen at an angle
    this.softGlow(x + 8, y + 10, 230, 64, 248, 192, 122, 0.30 * glow);
    this.softGlow(x + 4, y + 8, 110, 30, 255, 214, 150, 0.22 * glow);
    // 3) Contact shadow right under the saucer
    this.softGlow(x + 2, y + 13, 46, 9, 14, 8, 22, 0.75);

    // Brass saucer (top edge catches the light)
    fill("#6E5352"); stroke("#1A1125"); strokeWeight(1.8); ellipse(x, y + 7, 72, 20);
    noFill(); stroke("#8A6C5C"); strokeWeight(2.5); arc(x + 36, y + 4, 22, 16, -HALF_PI, HALF_PI + 0.5);
    noStroke(); fill("#8C6E5A"); ellipse(x, y + 5, 58, 12);
    stroke(255, 214, 150, 120 * glow); strokeWeight(1.4); noFill(); arc(x, y + 5, 58, 12, PI + 0.3, TWO_PI - 0.3);

    // Wax pillar: rounded side shading + warm glow near the top
    noStroke();
    let side = ctx.createLinearGradient(x - 14, 0, x + 14, 0);
    side.addColorStop(0, "#B9A88E"); side.addColorStop(0.3, "#EADCC4"); side.addColorStop(0.55, "#E4D4BA"); side.addColorStop(1, "#A8977F");
    ctx.fillStyle = side;
    ctx.beginPath(); ctx.rect(x - 14, y - 58, 28, 62); ctx.fill();
    let top = ctx.createLinearGradient(0, y - 58, 0, y - 22);
    top.addColorStop(0, "rgba(255,206,140," + (0.55 * glow) + ")"); top.addColorStop(1, "rgba(255,206,140,0)");
    ctx.fillStyle = top;
    ctx.beginPath(); ctx.rect(x - 14, y - 58, 28, 36); ctx.fill();
    noFill(); stroke("#241930"); strokeWeight(1.6); rect(x - 14, y - 58, 28, 62, 4);
    // Drips
    noStroke(); fill(222, 205, 176);
    ellipse(x - 8, y - 46, 5, 20); ellipse(x + 9, y - 50, 4.5, 13); circle(x - 8, y - 37, 6);
    // Melted pool on top, lit from the flame
    fill(250, 230, 196); ellipse(x, y - 57, 26, 7);
    fill(255, 222, 160, 150 * glow); ellipse(x, y - 57, 12, 3.5);

    // Wick (slightly bent, glowing tip)
    stroke("#2B1E35"); strokeWeight(2); noFill();
    line(x, y - 57, x + sway * 0.12, y - 63);
    stroke(255, 140, 70, 200); strokeWeight(1.6); point(x + sway * 0.12, y - 63.5);

    // 4) Small bright halo right around the flame
    this.softGlow(fx, baseY - flameH * 0.45, 30, 40, 255, 214, 140, 0.42 * glow);

    // Flame body: orange edge -> yellow -> white core (radial gradient from the base)
    let fg = ctx.createRadialGradient(x + sway * 0.2, baseY - 6, 1, x + sway * 0.3, baseY - 10, flameH * 0.95);
    fg.addColorStop(0, "rgba(255,250,232,1)");
    fg.addColorStop(0.35, "rgba(255,226,150,0.98)");
    fg.addColorStop(0.75, "rgba(244,160,78,0.9)");
    fg.addColorStop(1, "rgba(226,112,52,0.0)");
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(x, baseY + 1);
    ctx.bezierCurveTo(x - 10, baseY - 6, x - 6 + sway * 0.3, baseY - flameH * 0.6, x + sway, baseY - flameH);
    ctx.bezierCurveTo(x + 6 + sway * 0.3, baseY - flameH * 0.6, x + 10, baseY - 6, x, baseY + 1);
    ctx.fill();
    // Faint blue at the bottom of the flame, like a real wick
    noStroke(); fill(130, 150, 230, 90); ellipse(x + sway * 0.05, baseY - 2, 7, 6);
    // Bright core
    fill(255, 252, 238, 235); ellipse(x + sway * 0.3, baseY - 9, 4.5, 10);
    pop();
  }

  // --- Title screen cottage: crooked storybook house with timber frame, stone base,
  // shingled roof, stone chimney, shutters, flower box, round attic window, woodpile.
  drawTitleCottage(cx, cy, t, doorHover, flicker) {
    let ink = "#191226", timber = "#241830";
    push();

    // Chimney (behind the roof). Smoke is drawn from (797, 290) by drawTitleScene.
    noStroke();
    for (let row = 0; row < 8; row++) {
      let ry = 292 + row * 13, shift = (row % 2) * 9, lean = row * 0.4;
      for (let k = 0; k < 3; k++) {
        let sx = 781 + lean + shift + k * 15 - (k === 2 ? 4 : 0), sw = (k === 2) ? 11 : 14;
        fill(row % 3 === 0 ? "#3A2C47" : (k % 2 ? "#33263F" : "#403150"));
        stroke(ink); strokeWeight(1.3); rect(sx, ry, sw, 12, 3);
      }
    }
    fill("#2A1E37"); stroke(ink); strokeWeight(2); rect(776, 283, 46, 10, 2);

    // Gable wall (the triangle under the roof)
    fill("#3C2C4B"); stroke(ink); strokeWeight(2);
    beginShape(); this.v(762, 436); this.v(890, 330); this.v(1026, 430); endShape(CLOSE);

    // Main walls, a little crooked
    fill("#3C2C4B"); stroke(ink); strokeWeight(2.5);
    beginShape(); this.v(758, 434); this.v(1030, 428); this.v(1034, 566); this.v(752, 568); endShape(CLOSE);
    // Plaster texture
    noStroke(); fill(89, 67, 103, 60);
    ellipse(812, 556, 40, 9); ellipse(990, 448, 30, 8); ellipse(1000, 540, 22, 6); ellipse(858, 448, 26, 7);

    // Timber frame
    stroke(timber); strokeWeight(7); strokeCap(SQUARE);
    this.drawHandLine(758, 437, 1030, 431, 1.2, 0.9);          // top beam
    this.drawHandLine(755, 557, 1033, 555, 2.4, 0.9);          // sill beam
    this.drawHandLine(761, 434, 755, 566, 3.1, 0.7);           // left post
    this.drawHandLine(1028, 429, 1032, 566, 4.2, 0.7);         // right post
    this.drawHandLine(870, 436, 869, 557, 5.3, 0.6);           // post left of door
    this.drawHandLine(954, 434, 956, 557, 6.4, 0.6);           // post right of door
    strokeWeight(6);
    this.drawHandLine(958, 552, 1024, 440, 7.5, 0.8);          // brace
    this.drawHandLine(765, 552, 785, 520, 8.1, 0.5);           // little brace under window
    strokeCap(ROUND);
    // gable king post + collar
    strokeWeight(6); this.drawHandLine(890, 336, 890, 431, 9.2, 0.6);
    this.drawHandLine(830, 384, 952, 382, 9.9, 0.6);

    // Round attic window
    noStroke(); this.softGlow(890, 405, 30, 30, 245, 200, 130, 0.25 + flicker * 0.04);
    fill(240, 196, 124, 200 + flicker * 20); stroke("#221730"); strokeWeight(3.5); circle(890, 405, 30);
    stroke("#2B1F3A"); strokeWeight(2); line(890, 391, 890, 419); line(876, 405, 904, 405);

    // Stone foundation
    let sx = 748, i = 0;
    while (sx < 1036) {
      let sw = 20 + ((i * 7) % 13);
      for (let r = 0; r < 2; r++) {
        let off = r ? 9 : 0;
        fill((i + r) % 3 === 0 ? "#3F304D" : ((i + r) % 3 === 1 ? "#352842" : "#2F233B"));
        stroke("#17101F"); strokeWeight(1.4);
        rect(sx + off, 559 + r * 12, min(sw, 1038 - sx - off), 11, 4);
      }
      sx += sw + 1; i++;
    }

    // Shadow under the eaves (clipped to the walls so it never spills into the sky)
    drawingContext.save();
    drawingContext.beginPath();
    drawingContext.moveTo(758, 434); drawingContext.lineTo(890, 330); drawingContext.lineTo(1030, 428);
    drawingContext.lineTo(1034, 566); drawingContext.lineTo(752, 568); drawingContext.closePath(); drawingContext.clip();
    noFill(); stroke(14, 9, 22, 120); strokeWeight(16);
    this.drawBezierCurve(712, 492, 774, 442, 835, 392, 890, 350);
    this.drawBezierCurve(890, 350, 945, 392, 1006, 440, 1068, 488);
    drawingContext.restore();

    // Roof: thick, sagging a little, wide overhang
    let roofPts = () => {
      beginShape();
      this.v(694, 458); this.bv(756, 406, 828, 350, 890, 298);
      this.bv(952, 350, 1024, 402, 1088, 452);
      this.v(1062, 474); this.bv(1006, 428, 945, 380, 890, 338);
      this.bv(835, 380, 774, 430, 718, 478);
      endShape(CLOSE);
    };
    fill("#281C36"); stroke(ink); strokeWeight(2.5); roofPts();
    // Shingle rows, clipped inside the roof shape
    drawingContext.save();
    drawingContext.beginPath();
    drawingContext.moveTo(694, 458); drawingContext.bezierCurveTo(756, 406, 828, 350, 890, 298);
    drawingContext.bezierCurveTo(952, 350, 1024, 402, 1088, 452); drawingContext.lineTo(1062, 474);
    drawingContext.bezierCurveTo(1006, 428, 945, 380, 890, 338); drawingContext.bezierCurveTo(835, 380, 774, 430, 718, 478);
    drawingContext.closePath(); drawingContext.clip();
    // Shingle courses: rows parallel to each slope, with staggered joints
    for (let side = 0; side < 2; side++) {
      let ex = side === 0 ? 694 : 1088, ey = side === 0 ? 458 : 452;
      for (let k = 0; k < 4; k++) {
        let d = 9 + k * 9;
        stroke(64, 47, 80, 200); strokeWeight(1.4);
        this.drawHandLine(890, 298 + d, ex, ey + d, k * 1.7 + side, 0.8);
        stroke("#17101F"); strokeWeight(1.2);
        for (let s = 1; s < 15; s++) {
          let u = (s + (k % 2) * 0.5) / 15;
          let px = lerp(890, ex, u), py = lerp(298, ey, u) + d;
          line(px, py, px + (side === 0 ? 1.5 : -1.5), py - 8);
        }
      }
    }
    drawingContext.restore();
    // Moonlight on the right roof edge, and the dark underside of the eaves
    noFill(); stroke(197, 169, 206, 95); strokeWeight(2);
    this.drawBezierCurve(892, 300, 952, 350, 1024, 402, 1086, 451);
    stroke("#120C1B"); strokeWeight(3);
    this.drawBezierCurve(718, 478, 774, 430, 835, 380, 890, 338);
    this.drawBezierCurve(890, 338, 945, 380, 1006, 428, 1062, 474);
    // Moss
    noStroke(); fill(84, 98, 88, 150);
    ellipse(724, 452, 24, 8); ellipse(1052, 444, 20, 7); ellipse(806, 384, 16, 6); ellipse(972, 376, 14, 5); ellipse(862, 324, 10, 4);

    // Window light falling on the ground
    this.softGlow(820, 590, 70, 14, 245, 200, 130, 0.22 + flicker * 0.03);

    // Shutters (left one hangs open a bit further)
    fill("#33243F"); stroke(ink); strokeWeight(2);
    quad(788, 469, 768, 474, 768, 530, 788, 533);
    quad(850, 469, 867, 473, 867, 529, 850, 533);
    stroke("#241830"); strokeWeight(1.2);
    line(778, 474, 778, 530); line(859, 473, 859, 530);
    fill("#E8B874"); noStroke(); circle(772, 502, 3); circle(863, 501, 3);

    // Lit window (four panes)
    fill(245, 208, 138, 215 + flicker * 20); stroke("#221730"); strokeWeight(3); rect(cx + 48, cy + 114, 62, 64, 4);
    stroke("#2B1F3A"); strokeWeight(2); line(cx + 79, cy + 114, cx + 79, cy + 178); line(cx + 48, cy + 146, cx + 110, cy + 146);
    // Sill + flower box
    fill("#2A1E37"); stroke(ink); strokeWeight(1.6); rect(783, 533, 72, 6, 2);
    fill("#4B355B"); stroke(ink); strokeWeight(1.6); rect(788, 539, 62, 13, 2);
    noStroke(); fill("#56685A");
    for (let k = 0; k < 6; k++) ellipse(794 + k * 10, 538 + (k % 2) * 2, 13, 8);
    fill("#C98D9F"); circle(798, 533, 5); circle(822, 532, 5); circle(842, 534, 5);
    fill("#E8D08B"); circle(810, 534, 4); circle(834, 533, 4);

    // Door frame (stone arch around the door)
    let doorX = cx + 140, doorY = cy + 114, doorW = 62, doorH = 112;
    noFill(); stroke("#2E2240"); strokeWeight(9);
    beginShape(); this.v(doorX - 5, doorY + doorH); this.v(doorX - 5, doorY + 24);
    this.bv(doorX - 5, doorY - 10, doorX + doorW + 5, doorY - 10, doorX + doorW + 5, doorY + 24); this.v(doorX + doorW + 5, doorY + doorH); endShape();
    stroke(ink); strokeWeight(1.5);
    beginShape(); this.v(doorX - 10, doorY + doorH); this.v(doorX - 10, doorY + 24);
    this.bv(doorX - 10, doorY - 16, doorX + doorW + 10, doorY - 16, doorX + doorW + 10, doorY + 24); this.v(doorX + doorW + 10, doorY + doorH); endShape();

    // Door (opens a little when hovered) + planks and iron hinges
    fill(244, 200, 126, doorHover ? 235 : 95); noStroke();
    beginShape(); this.v(doorX, doorY + doorH); this.v(doorX, doorY + 24); this.bv(doorX, doorY - 4, doorX + doorW, doorY - 4, doorX + doorW, doorY + 24); this.v(doorX + doorW, doorY + doorH); endShape(CLOSE);
    let swing = doorHover ? 16 : 2, dw = doorW - swing;
    fill("#4B355B"); stroke("#1B1328"); strokeWeight(2.5);
    beginShape(); this.v(doorX, doorY + doorH); this.v(doorX, doorY + 24); this.bv(doorX, doorY - 2, doorX + dw, doorY - 2, doorX + dw, doorY + 24); this.v(doorX + dw, doorY + doorH - swing * 0.25); endShape(CLOSE);
    stroke("#33243F"); strokeWeight(1.4);
    for (let k = 1; k < 4; k++) line(doorX + (dw * k) / 4, doorY + 6 + (k === 2 ? -4 : 0), doorX + (dw * k) / 4, doorY + doorH - 2);
    stroke("#1B1328"); strokeWeight(3.5);
    line(doorX + 2, doorY + 36, doorX + dw * 0.55, doorY + 36); line(doorX + 2, doorY + 88, doorX + dw * 0.55, doorY + 88);
    fill("#E8B874"); noStroke(); circle(doorX + doorW - swing - 11, doorY + 66, 7);

    // Doorstep stones
    fill("#3E304C"); stroke("#17101F"); strokeWeight(1.4);
    ellipse(doorX + 31, doorY + doorH + 5, 86, 11); ellipse(doorX + 26, doorY + doorH + 15, 100, 12);

    // Broom leaning by the door
    stroke("#6B5040"); strokeWeight(3); line(1006, 584, 1020, 506);
    fill("#A88A5C"); stroke("#3B2C2A"); strokeWeight(1.3);
    beginShape(); this.v(1000, 586); this.v(1003, 560); this.v(1012, 562); this.v(1016, 588); endShape(CLOSE);
    stroke("#6B5040"); line(1002, 566, 1013, 568);

    // Woodpile against the right wall
    for (let r = 0; r < 3; r++) {
      for (let k = 0; k < 4 - r; k++) {
        let lx = 1044 + k * 13 + r * 6.5, ly = 576 - r * 12;
        fill("#4A3A3E"); stroke("#1B1328"); strokeWeight(1.4); circle(lx, ly, 13);
        noFill(); stroke("#7A6058"); strokeWeight(1); circle(lx, ly, 6);
      }
    }
    pop();
  }

  drawDetailedTeaSet(x, y, t, dawnAmount) {
    push();
    // Ceramic Teapot with S-spout + star glaze band
    fill("#533D66"); stroke("#1A1226"); strokeWeight(2);
    // S-curved pouring spout on left
    beginShape(); this.v(x + 18, y - 16); this.bv(x + 2, y - 20, x + 2, y - 38, x - 4, y - 42); this.v(x + 4, y - 44); this.bv(x + 10, y - 36, x + 14, y - 28, x + 22, y - 26); endShape(CLOSE);
    // Handle on right
    noFill(); stroke("#1A1226"); strokeWeight(6.5); arc(x + 80, y - 24, 34, 36, -HALF_PI, HALF_PI);
    stroke("#6B5180"); strokeWeight(3); arc(x + 80, y - 24, 34, 36, -HALF_PI, HALF_PI);
    // Belly
    fill("#533D66"); stroke("#1A1226"); strokeWeight(2); ellipse(x + 48, y - 24, 72, 56);
    // Decorative starlight glaze band
    noFill(); stroke("#C9B0D6"); strokeWeight(1.5); arc(x + 48, y - 24, 68, 18, 0.1, PI - 0.1);
    fill("#E8D08B"); noStroke(); circle(x + 34, y - 20, 4); circle(x + 48, y - 18, 4.5); circle(x + 62, y - 20, 4);
    // Lid & finial knob
    fill("#3C2B4A"); stroke("#1A1226"); strokeWeight(1.8); ellipse(x + 48, y - 49, 36, 13);
    fill("#D4AA68"); circle(x + 48, y - 57, 10);

    // Saucer + Teacup + tiny brass spoon
    fill("#BFA98E"); stroke("#1A1226"); strokeWeight(1.6); ellipse(x - 16, y - 2, 62, 16);
    stroke("#D4AA68"); strokeWeight(2.4); line(x - 2, y - 2, x + 16, y + 3);
    fill("#D9C8B0"); stroke("#1A1226"); strokeWeight(1.8);
    arc(x - 16, y - 18, 44, 34, 0, PI, CHORD); ellipse(x - 16, y - 18, 44, 12);
    fill("#754E6E"); noStroke(); ellipse(x - 16, y - 18, 34, 7);
    // Warm rising tea steam
    noFill(); stroke(227, 213, 190, 80 - dawnAmount * 30); strokeWeight(2);
    for (let s = 0; s < 2; s++) {
      beginShape();
      for (let k = 0; k < 5; k++) vertex(x - 22 + s * 12 + sin(t * 2.1 + k * 1.1 + s) * 6, y - 28 - k * 12);
      endShape();
    }
    pop();
  }

  drawDetailedQuillAndInk(x, y) {
    push();
    // Faceted inkwell + brass neck + glass shine
    fill("#241933"); stroke("#120C1C"); strokeWeight(1.8);
    quad(x - 14, y, x - 11, y - 26, x + 11, y - 26, x + 14, y);
    fill("#B89162"); rect(x - 7, y - 34, 14, 8, 2);
    stroke(180, 160, 210, 110); strokeWeight(1.5); line(x - 7, y - 22, x - 9, y - 4);
    // Feather quill with notched plume barbs
    stroke("#E3D5BE"); strokeWeight(2.2); line(x, y - 32, x + 38, y - 96);
    fill("#C5A9CE"); stroke("#4A355A"); strokeWeight(1.1);
    beginShape();
    this.v(x + 8, y - 46); this.bv(x + 12, y - 76, x + 28, y - 90, x + 42, y - 98);
    this.bv(x + 36, y - 74, x + 26, y - 54, x + 8, y - 46);
    endShape(CLOSE);
    stroke("#8C6FA3"); line(x + 18, y - 66, x + 26, y - 62); line(x + 25, y - 78, x + 33, y - 74);
    pop();
  }

  drawVillagerProp(id, x, y, alphaFrac) {
    push();
    translate(x, y); scale(0.85 + alphaFrac * 0.15);
    if (id === "elias") {
      fill("#E3D5BE"); stroke("#382842"); strokeWeight(1.6); quad(-48, -16, 36, -24, 48, 12, -36, 18);
      stroke(106, 83, 108, 130); line(-12, -18, -2, 14); line(14, -20, 22, 12);
      noFill(); stroke("#5B4368"); this.drawBezierCurve(-30, -4, -10, -12, 8, 6, 30, -6);
      fill("#7E768E"); stroke("#231930"); ellipse(18, -4, 24, 16);
    } else if (id === "rowan") {
      fill("#D8C6AA"); stroke("#3D2C44"); strokeWeight(1.5); quad(-42, -14, 8, -18, 14, 14, -36, 18);
      stroke("#8C6A58"); line(-40, 2, 11, -2);
      stroke("#5D6B5D"); strokeWeight(2); line(6, 10, 44, -18); line(10, 14, 52, -8);
      noStroke(); fill("#9D7EB5");
      for (let k = 0; k < 5; k++) { ellipse(30 + k * 4, -8 - k * 2.5, 7, 5); ellipse(34 + k * 4, -2 - k * 1.5, 7, 5); }
    } else if (id === "iris") {
      fill("#4E3556"); stroke("#1C1327"); strokeWeight(1.8); quad(-46, -18, 36, -24, 48, 14, -34, 20);
      fill("#E3D5BE"); quad(-36, -14, 30, -20, 40, 10, -26, 15);
      stroke("#2C2033"); strokeWeight(1.3); noFill(); triangle(-6, 4, 4, -10, 14, 4); line(1, -10, -4, -16); line(7, -10, 12, -16);
      fill("#211A29"); noStroke(); quad(44, -2, 74, -8, 76, -1, 46, 5);
    } else if (id === "mara") {
      fill("#4B365A"); stroke("#1D142B"); strokeWeight(1.6); quad(-48, -8, 10, -16, 18, 14, -40, 20);
      stroke("#E3D5BE"); strokeWeight(1.4); for (let s = -34; s <= 4; s += 10) line(s, 4, s + 5, 3);
      fill("#A3836B"); stroke("#231930"); rect(24, -18, 22, 26, 2);
      fill("#4E4B7C"); noStroke(); rect(26, -12, 18, 14);
      fill("#D6AA6B"); stroke("#2B1E35"); arc(62, 6, 16, 20, PI, TWO_PI, CHORD);
    } else if (id === "selene") {
      stroke("#5B6E5C"); strokeWeight(2.5); for (let s = -2; s <= 2; s++) line(-38, 8 + s * 2, 42, -10 + s * 4);
      stroke("#C5A9CE"); strokeWeight(4); line(-6, -8, 2, 12);
      noStroke();
      for (let f = 0; f < 4; f++) { fill("#E3D5BE"); circle(26 + f * 7, -12 + (f % 2) * 10, 9); fill("#D6AA6B"); circle(26 + f * 7, -12 + (f % 2) * 10, 4); }
    }
    pop();
  }

  // --- VILLAGER AT THE TABLE: slides in, breathes, leans with their mood ---
  drawVillagerPortrait(villager, expr, enterProgress, t) {
    let ease = 1 - pow(1 - constrain(enterProgress, 0, 1), 3);
    let breath = sin(t * 2.0 + villager.id.charCodeAt(0) * 0.5) * 2.2;
    let moodY = (expr === "sad" || expr === "disappointed") ? 8 : (expr === "hopeful" ? -5 : 0);
    let moodTilt = (expr === "sad") ? -0.025 : (expr === "hopeful" ? 0.02 : (expr === "nervous" ? sin(t * 4.5) * 0.015 : 0));
    let cx = 635 + lerp(-120, 0, ease);
    let tableY = 466;

    push();
    translate(cx, tableY + moodY);
    // Soft shadow on the wall behind them (the candle is on the left, so it falls right)
    this.softGlow(46, -170, 170, 200, 12, 8, 20, 0.42 * ease);
    drawingContext.globalAlpha = ease;
    rotate(moodTilt);
    translate(0, breath);
    this.drawVillagerFigure(villager.id, expr, t);
    // Warm candle light on the left edge of the figure
    this.softGlow(-110, -160, 90, 160, 255, 190, 120, 0.10);
    this._drawEmotionCue(118, -318, expr, t);
    pop();
  }

  // ==========================================================================
  // HAND-DRAWN VILLAGERS
  // Each villager is drawn with p5 shapes, sitting behind the table.
  // (0, 0) = the table edge under the middle of the villager; negative y = up.
  // drawCartoonFace() draws the eyes, brows and mouth for each emotion,
  // so the same face code gives calm / nervous / hopeful / sad / relieved / disappointed.
  // ==========================================================================
  drawVillagerFigure(id, expr, t) {
    push();
    if (id === "elias") this._charElias(expr, t);
    else if (id === "rowan") this._charRowan(expr, t);
    else if (id === "iris") this._charIris(expr, t);
    else if (id === "mara") this._charMara(expr, t);
    else if (id === "selene") this._charSelene(expr, t);
    pop();
  }

  // Darker shape on the right side of a body = the side facing away from the candle
  _shadeRight(x1, yTop, x2) {
    noStroke(); fill(14, 9, 24, 70);
    beginShape(); this.v(x1, yTop); this.bv(x2 - 20, yTop + 14, x2 - 4, yTop + 50, x2, yTop + 90); this.v(x2 + 2, 20); this.v(x1 + 16, 20); this.bv(x1 + 22, yTop + 110, x1 + 18, yTop + 50, x1, yTop); endShape(CLOSE);
  }

  drawCartoonFace(fx, fy, expr, o, t) {
    const ink = "#22172E", s = 1;
    let gap = o.gap || 17;
    let blink = ((t * 1000 + (o.seed || 0) * 913) % 4300) < 140;
    let lookX = expr === "nervous" ? 3 : (expr === "disappointed" ? -3 : 0);
    let lookY = (expr === "sad" || expr === "disappointed") ? 2 : 0;
    push();
    // Cheeks
    noStroke();
    let blushA = (expr === "hopeful" || expr === "relieved") ? 95 : (o.blush ? 60 : 0);
    if (blushA > 0) { fill(214, 118, 130, blushA); ellipse(fx - gap - 7, fy + 15, 17, 9); ellipse(fx + gap + 7, fy + 15, 17, 9); }
    // Tired lines under the eyes
    if (o.bags) { noFill(); stroke(90, 55, 60, 120); strokeWeight(1.4); arc(fx - gap, fy + 7, 14, 7, 0.3, PI - 0.3); arc(fx + gap, fy + 7, 14, 7, 0.3, PI - 0.3); }
    if (o.lines) { noFill(); stroke(120, 80, 70, 110); strokeWeight(1.2); line(fx - gap - 11, fy + 2, fx - gap - 14, fy + 6); line(fx + gap + 11, fy + 2, fx + gap + 14, fy + 6); }

    // Eyes
    for (let side = -1; side <= 1; side += 2) {
      let ex = fx + side * gap, ey = fy;
      if (expr === "relieved") {
        noFill(); stroke(ink); strokeWeight(2.6); arc(ex, ey + 3, 15, 11, PI + 0.35, TWO_PI - 0.35);
      } else if (blink) {
        noFill(); stroke(ink); strokeWeight(2.4); line(ex - 6, ey + 1, ex + 6, ey + 1);
      } else {
        let big = expr === "hopeful" ? 1.15 : 1;
        noStroke(); fill(ink); ellipse(ex + lookX, ey + lookY, 8.5 * big, 11 * big);
        fill(255, 250, 238); circle(ex + lookX + 2, ey + lookY - 2.6, 3.2);
        if (expr === "sad" || expr === "disappointed") {
          // heavy eyelid
          fill(o.skin); rect(ex - 7, ey - 8, 14, expr === "sad" ? 6.5 : 7.5);
          stroke(ink); strokeWeight(2);
          if (expr === "sad") line(ex - side * 6, ey - 3.5, ex + side * 6, ey - 0.5);
          else line(ex - 6, ey - 1, ex + 6, ey - 1);
        }
      }
      if (o.lashes && expr !== "relieved" && !blink) { stroke(ink); strokeWeight(1.8); line(ex + side * 4.5, ey - 4, ex + side * 8.5, ey - 7); }
    }

    // Eyebrows: [inner offset, outer offset, overall lift] (negative = higher)
    const BROW = { calm: [0, 0, 0], nervous: [-5, 1, -2], hopeful: [-3, -3, -3], sad: [-6, 2, 0], relieved: [-2, -1, -2], disappointed: [2, -1, 1] };
    let b = BROW[expr] || BROW.calm, by = fy - (o.browY || 17) + b[2];
    stroke(o.browCol || ink); strokeWeight(o.browW || 3); strokeCap(ROUND);
    for (let side = -1; side <= 1; side += 2) {
      let ix = fx + side * (gap - 8), ox = fx + side * (gap + 9);
      line(ix, by + b[0], ox, by + b[1]);
    }
    strokeCap(ROUND);

    // Nose
    noFill(); stroke(ink); strokeWeight(1.8);
    if (o.nose === "button") arc(fx + 1, fy + 12, 8, 6, 0.2, PI - 0.4);
    else if (o.nose === "long") { line(fx - 1, fy + 1, fx + 3, fy + 13); arc(fx, fy + 13, 8, 5, 0.1, PI - 0.6); }
    else if (o.nose === "small") arc(fx + 1, fy + 11, 6, 4, 0.2, PI - 0.4);

    // Mouth
    let mx = fx, my = fy + (o.mouthY || 26);
    stroke(ink); strokeWeight(2.2); noFill();
    if (expr === "calm") arc(mx, my - 3, 17, 9, 0.3, PI - 0.3);
    else if (expr === "nervous") { beginShape(); for (let k = 0; k <= 8; k++) vertex(mx - 9 + k * 2.25, my + sin(k * 1.6) * 1.8); endShape(); }
    else if (expr === "hopeful") {
      fill("#5A2A3A"); arc(mx, my - 4, 22, 18, 0, PI, CHORD);
      noStroke(); fill("#C8707A"); ellipse(mx, my + 2.5, 9, 4);
    }
    else if (expr === "sad") arc(mx, my + 4, 15, 9, PI + 0.35, TWO_PI - 0.35);
    else if (expr === "relieved") arc(mx, my - 4, 20, 12, 0.2, PI - 0.2);
    else if (expr === "disappointed") line(mx - 8, my + 1, mx + 7, my + 3);

    // Nervous sweat drop
    if (expr === "nervous") {
      noStroke(); fill(170, 200, 236, 210);
      let dx = fx + gap + 30, dy = fy - 14;
      beginShape(); this.v(dx, dy - 8); this.bv(dx + 5, dy - 1, dx + 5, dy + 5, dx, dy + 5); this.bv(dx - 5, dy + 5, dx - 5, dy - 1, dx, dy - 8); endShape(CLOSE);
    }
    pop();
  }

  _head(cx, top, bottom, w, chin, skin) {
    let mid = (top + bottom) / 2, hw = w / 2;
    fill(skin); stroke(this.charInk); strokeWeight(2.4);
    beginShape();
    this.v(cx, top);
    this.bv(cx + hw * 0.62, top, cx + hw, mid - (bottom - top) * 0.3, cx + hw, mid);
    this.bv(cx + hw, mid + (bottom - top) * 0.28, cx + hw * chin, bottom, cx, bottom);
    this.bv(cx - hw * chin, bottom, cx - hw, mid + (bottom - top) * 0.28, cx - hw, mid);
    this.bv(cx - hw, mid - (bottom - top) * 0.3, cx - hw * 0.62, top, cx, top);
    endShape(CLOSE);
    // soft shadow along the right of the face
    noStroke(); fill(80, 40, 50, 28);
    beginShape(); this.v(cx + hw * 0.35, top + 8); this.bv(cx + hw * 0.95, mid - 20, cx + hw * 0.95, mid + 20, cx + hw * 0.3, bottom - 3);
    this.bv(cx + hw * 0.7, mid + 10, cx + hw * 0.72, mid - 10, cx + hw * 0.35, top + 8); endShape(CLOSE);
  }

  // ---------------- ELIAS: 19, slim traveler, messy hair, cloak, satchel, scarf
  _charElias(expr, t) {
    const ink = this.charInk, skin = "#E9C3A0";
    // Cloak
    fill("#473A5C"); stroke(ink); strokeWeight(2.4);
    beginShape(); this.v(-98, 20); this.v(-96, -70); this.bv(-94, -122, -70, -152, -34, -160); this.v(34, -160); this.bv(70, -152, 94, -122, 96, -70); this.v(98, 20); endShape(CLOSE);
    this._shadeRight(40, -152, 96);
    // Shirt
    fill("#CDBB9E"); stroke(ink); strokeWeight(2);
    beginShape(); this.v(-30, -160); this.v(30, -160); this.v(12, -92); this.v(0, -80); this.v(-12, -92); endShape(CLOSE);
    // Lapels
    fill("#56466D");
    beginShape(); this.v(-36, -160); this.v(-14, -150); this.v(-5, -50); this.v(-12, 20); this.v(-42, 20); this.bv(-48, -60, -50, -124, -36, -160); endShape(CLOSE);
    beginShape(); this.v(36, -160); this.v(14, -150); this.v(5, -50); this.v(12, 20); this.v(42, 20); this.bv(48, -60, 50, -124, 36, -160); endShape(CLOSE);
    // Cloak clasp
    fill("#D4AA68"); stroke(ink); strokeWeight(1.5); circle(-24, -118, 9); circle(24, -118, 9); line(-20, -118, 20, -118);
    // Satchel strap with buckle
    stroke(ink); strokeWeight(12); line(-74, -142, 62, 20);
    stroke("#7A5440"); strokeWeight(9); line(-74, -142, 62, 20);
    stroke("#A27A5A"); strokeWeight(1.2); line(-72, -146, 66, 16);
    fill("#C9A46A"); stroke(ink); strokeWeight(1.6); push(); translate(-22, -80); rotate(0.87); rect(-8, -7, 16, 14, 2); pop();
    // Neck
    fill(skin); stroke(ink); strokeWeight(2); rect(-12, -196, 24, 40);
    noStroke(); fill(80, 40, 50, 45); rect(-11, -195, 22, 12);
    // Scarf
    fill("#8A5470"); stroke(ink); strokeWeight(2);
    beginShape(); this.v(-38, -174); this.bv(-20, -152, 20, -152, 38, -174); this.v(36, -152); this.bv(16, -136, -16, -136, -36, -152); endShape(CLOSE);
    beginShape(); this.v(16, -150); this.v(34, -152); this.v(42, -98); this.v(24, -96); endShape(CLOSE);
    stroke("#E3D5BE"); strokeWeight(1.2); for (let k = 0; k < 4; k++) line(26 + k * 4.5, -97, 26 + k * 4.5, -90);
    stroke(110, 60, 85); line(-30, -162, 30, -162);
    // Ears + head
    fill(skin); stroke(ink); strokeWeight(2.2); ellipse(-41, -242, 12, 20); ellipse(41, -242, 12, 20);
    this._head(0, -296, -188, 84, 0.42, skin);
    // Messy hair
    fill("#4A3328"); stroke(ink); strokeWeight(2.4);
    beginShape();
    this.v(-44, -236); this.v(-47, -252); this.bv(-52, -292, -22, -314, 6, -306);
    this.v(12, -320); this.v(18, -306); this.bv(42, -302, 54, -282, 46, -248);
    this.v(44, -236); this.v(37, -258); this.v(28, -248); this.v(18, -264); this.v(6, -252); this.v(-6, -268); this.v(-18, -255); this.v(-30, -266); this.v(-38, -248);
    endShape(CLOSE);
    noFill(); stroke("#6A4C3A"); strokeWeight(1.4);
    this.drawBezierCurve(-30, -290, -18, -300, -4, -302, 10, -296);
    this.drawBezierCurve(20, -294, 30, -290, 38, -280, 40, -266);
    // Face
    this.drawCartoonFace(0, -238, expr, { gap: 17, skin: skin, seed: 1, mouthY: 27, nose: "small" }, t);
    // Freckles
    noStroke(); fill(160, 100, 80, 150);
    for (let k = 0; k < 3; k++) { circle(-24 + k * 4, -224 + (k % 2) * 3, 2.2); circle(18 + k * 4, -224 + (k % 2) * 3, 2.2); }
  }

  // ---------------- ROWAN: 68, broad old gardener, flat cap, white beard, round glasses
  _charRowan(expr, t) {
    const ink = this.charInk, skin = "#E8C0A4";
    // Cardigan (wide, rounded, a little hunched)
    fill("#513E52"); stroke(ink); strokeWeight(2.4);
    beginShape(); this.v(-130, 20); this.v(-128, -56); this.bv(-126, -116, -92, -150, -40, -160); this.v(40, -160); this.bv(92, -150, 126, -116, 128, -56); this.v(130, 20); endShape(CLOSE);
    this._shadeRight(54, -150, 126);
    // Shirt
    fill("#D8CDB8"); stroke(ink); strokeWeight(2);
    beginShape(); this.v(-30, -162); this.v(30, -162); this.v(0, -110); endShape(CLOSE);
    // Vest
    fill("#6B7C6A");
    beginShape(); this.v(-46, -156); this.v(-3, -106); this.v(-3, 20); this.v(-58, 20); this.bv(-62, -40, -60, -112, -46, -156); endShape(CLOSE);
    beginShape(); this.v(46, -156); this.v(3, -106); this.v(3, 20); this.v(58, 20); this.bv(62, -40, 60, -112, 46, -156); endShape(CLOSE);
    fill("#D4AA68"); stroke(ink); strokeWeight(1.3); circle(0, -86, 7); circle(0, -58, 7); circle(0, -30, 7);
    // Pocket with a lavender sprig
    stroke(ink); strokeWeight(1.6); noFill(); line(-46, -62, -20, -62);
    stroke("#5B6E5C"); strokeWeight(1.6); line(-36, -62, -40, -92); line(-31, -62, -28, -96);
    noStroke(); fill("#9D7EB5"); for (let k = 0; k < 4; k++) { ellipse(-40 - k * 0.6, -80 - k * 4, 5, 4); ellipse(-28 + k * 0.3, -84 - k * 4, 5, 4); }
    // Neck (short)
    fill(skin); stroke(ink); strokeWeight(2); rect(-17, -186, 34, 30);
    // Ears, side hair, head
    fill(skin); stroke(ink); strokeWeight(2.2); ellipse(-55, -228, 15, 24); ellipse(55, -228, 15, 24);
    this._head(0, -284, -176, 108, 0.55, skin);
    fill("#E6E1EC"); stroke(ink); strokeWeight(2);
    beginShape(); this.v(-52, -250); this.bv(-60, -240, -58, -214, -48, -206); this.v(-44, -240); endShape(CLOSE);
    beginShape(); this.v(52, -250); this.bv(60, -240, 58, -214, 48, -206); this.v(44, -240); endShape(CLOSE);
    // Beard
    fill("#E6E1EC"); stroke(ink); strokeWeight(2.2);
    beginShape(); this.v(-50, -222); this.bv(-54, -180, -30, -150, 0, -148); this.bv(30, -150, 54, -180, 50, -222); this.v(40, -212); this.bv(28, -194, -28, -194, -40, -212); endShape(CLOSE);
    noFill(); stroke(180, 172, 192); strokeWeight(1.2);
    this.drawBezierCurve(-30, -186, -24, -172, -14, -164, -4, -160); this.drawBezierCurve(28, -186, 22, -172, 12, -164, 4, -160);
    // Face (mouth sits under the moustache)
    this.drawCartoonFace(0, -232, expr, { gap: 21, skin: skin, seed: 2, mouthY: 36, blush: true, browCol: "#E6E1EC", browW: 6, browY: 20, lines: true, nose: "none" }, t);
    // Moustache + big round nose
    fill("#E6E1EC"); stroke(ink); strokeWeight(2);
    ellipse(-14, -204, 30, 13); ellipse(14, -204, 30, 13);
    fill("#DDA58C"); ellipse(0, -214, 20, 18);
    noStroke(); fill(255, 235, 220, 120); circle(-3, -218, 5);
    // Round glasses
    noFill(); stroke("#4A355A"); strokeWeight(2.3); circle(-21, -232, 28); circle(21, -232, 28);
    arc(0, -232, 14, 10, PI + 0.4, TWO_PI - 0.4); line(-35, -234, -50, -238); line(35, -234, 50, -238);
    stroke(255, 255, 255, 90); strokeWeight(1.6); arc(-21, -232, 20, 20, PI + 0.6, PI + 1.3); arc(21, -232, 20, 20, PI + 0.6, PI + 1.3);
    // Flat cap
    fill("#6A5A52"); stroke(ink); strokeWeight(2.4);
    beginShape(); this.v(-58, -254); this.bv(-64, -290, -30, -304, 4, -302); this.bv(42, -302, 66, -286, 58, -254); endShape(CLOSE);
    fill("#574842");
    beginShape(); this.v(-58, -262); this.bv(-30, -276, 30, -276, 62, -260); this.v(64, -250); this.bv(30, -264, -30, -264, -60, -252); endShape(CLOSE);
    stroke(120, 104, 96); strokeWeight(1.2); line(-30, -286, 30, -290); line(-40, -276, 44, -280);
  }

  // ---------------- IRIS: 23, small artist, choppy bob, bandana, pencil, big sweater, sketchbook
  _charIris(expr, t) {
    const ink = this.charInk, skin = "#F0D2BC", hair = "#2A1B36";
    // Back hair (the bob, behind the head)
    fill(hair); stroke(ink); strokeWeight(2.4);
    beginShape(); this.v(-50, -232); this.bv(-56, -284, -26, -300, 0, -300); this.bv(26, -300, 56, -284, 50, -232);
    this.v(54, -176); this.v(42, -184); this.v(34, -172); this.v(24, -182); this.v(-24, -182); this.v(-34, -172); this.v(-42, -184); this.v(-54, -176); endShape(CLOSE);
    // Oversized sweater
    fill("#5E446D"); stroke(ink); strokeWeight(2.4);
    beginShape(); this.v(-94, 20); this.v(-92, -58); this.bv(-90, -110, -66, -136, -30, -146); this.v(30, -146); this.bv(66, -136, 90, -110, 92, -58); this.v(94, 20); endShape(CLOSE);
    this._shadeRight(36, -140, 92);
    // Neck + rolled collar
    fill(skin); stroke(ink); strokeWeight(2); rect(-10, -184, 20, 30);
    fill("#6E5280"); stroke(ink); strokeWeight(2.2); ellipse(0, -150, 70, 26);
    stroke(90, 66, 106); strokeWeight(1.2); for (let k = -3; k <= 3; k++) line(k * 9, -160, k * 9.6, -140);
    // Charcoal smudges on the sweater
    noStroke(); fill(30, 24, 36, 110); ellipse(-56, -92, 16, 7); ellipse(62, -70, 12, 6); ellipse(-40, -118, 8, 5);
    // Sketchbook held against the chest
    push(); translate(-4, -44); rotate(-0.07);
    fill("#4E3556"); stroke(ink); strokeWeight(2.2); rect(-54, -48, 108, 80, 3);
    fill("#E3D5BE"); noStroke(); rect(-48, -46, 98, 4);
    fill("#E3D5BE"); stroke(ink); strokeWeight(1.4); rect(-22, -30, 44, 30, 2);
    noFill(); stroke("#2C2033"); strokeWeight(1.3); triangle(-10, -8, 0, -24, 10, -8); circle(-4, -14, 3); circle(4, -14, 3); circle(0, -19, 3);
    // Hands + cuffs
    fill("#5E446D"); stroke(ink); strokeWeight(2); rect(-76, -14, 30, 34, 10); rect(48, -20, 30, 36, 10);
    fill(skin); stroke(ink); strokeWeight(2); ellipse(-54, -12, 22, 26); ellipse(54, -16, 22, 26);
    noStroke(); fill(40, 32, 44, 120); ellipse(-56, -6, 10, 6);
    pop();
    // Head
    this._head(0, -272, -180, 86, 0.5, skin);
    // Bangs
    fill(hair); stroke(ink); strokeWeight(2.4);
    beginShape(); this.v(-46, -236); this.bv(-48, -276, -22, -290, 0, -290); this.bv(22, -290, 48, -276, 46, -236);
    this.v(38, -246); this.v(31, -238); this.v(22, -250); this.v(10, -242); this.v(-2, -252); this.v(-14, -243); this.v(-26, -251); this.v(-36, -241); endShape(CLOSE);
    // Bandana with a knot
    fill("#C98D9F"); stroke(ink); strokeWeight(2);
    beginShape(); this.v(-50, -262); this.bv(-30, -288, 30, -288, 50, -262); this.v(48, -252); this.bv(30, -274, -30, -274, -48, -252); endShape(CLOSE);
    triangle(44, -262, 70, -280, 64, -256); triangle(44, -256, 72, -248, 58, -238);
    noStroke(); fill("#E3D5BE"); circle(-26, -270, 3.5); circle(-6, -276, 3.5); circle(16, -274, 3.5); circle(34, -266, 3.5);
    // Pencil behind the ear
    push(); translate(50, -226); rotate(-0.95);
    fill("#E8C46A"); stroke(ink); strokeWeight(1.6); rect(-3.5, -28, 7, 42, 1);
    fill("#F0D9B5"); triangle(-3.5, 14, 3.5, 14, 0, 22); fill("#2A1B36"); triangle(-1, 19.5, 1, 19.5, 0, 22);
    pop();
    // Face
    this.drawCartoonFace(0, -226, expr, { gap: 16, skin: skin, seed: 3, mouthY: 25, lashes: true, nose: "button", browY: 16 }, t);
    // Charcoal smudge on the cheek
    noStroke(); fill(50, 42, 56, 90); push(); translate(-26, -208); rotate(-0.3); ellipse(0, 0, 15, 5); pop();
  }

  // ---------------- MARA: 46, tall seamstress, bun with needle, apron, tape measure, reading glasses
  _charMara(expr, t) {
    const ink = this.charInk, skin = "#E2B897", hair = "#4A3328";
    // Bun (behind the head)
    fill(hair); stroke(ink); strokeWeight(2.4); circle(4, -326, 48);
    stroke("#D4AA68"); strokeWeight(2); line(-22, -340, 30, -318); noFill(); stroke(ink); strokeWeight(1.2); circle(-20, -339, 4);
    // Dress (straight, upright shoulders)
    fill("#3A284A"); stroke(ink); strokeWeight(2.4);
    beginShape(); this.v(-102, 20); this.v(-102, -96); this.bv(-100, -142, -74, -166, -30, -172); this.v(30, -172); this.bv(74, -166, 100, -142, 102, -96); this.v(102, 20); endShape(CLOSE);
    this._shadeRight(44, -166, 100);
    // Apron straps + bib
    fill("#CFC2AE"); stroke(ink); strokeWeight(2);
    quad(-46, -120, -36, -120, -54, -166, -66, -162); quad(46, -120, 36, -120, 54, -166, 66, -162);
    beginShape(); this.v(-46, -122); this.v(46, -122); this.v(52, 20); this.v(-52, 20); endShape(CLOSE);
    // Pocket with scissors
    noFill(); stroke(ink); strokeWeight(1.8); circle(22, -78, 10); circle(32, -76, 10);
    fill("#CFC2AE"); rect(8, -72, 36, 28, 2);
    // Pins in the bib
    stroke("#8A7A6A"); strokeWeight(1.2); line(-34, -110, -24, -96); line(-26, -112, -18, -98); line(-18, -108, -14, -94);
    noStroke(); fill("#A65371"); circle(-34, -110, 5); fill("#4A598C"); circle(-26, -112, 5); fill("#E8D08B"); circle(-18, -108, 5);
    // Neck + high collar with lace edge
    fill(skin); stroke(ink); strokeWeight(2); rect(-11, -214, 22, 30);
    fill("#4A355A"); stroke(ink); strokeWeight(2); beginShape(); this.v(-22, -198); this.v(22, -198); this.v(30, -168); this.v(-30, -168); endShape(CLOSE);
    noStroke(); fill("#E3D5BE"); for (let k = -3; k <= 3; k++) circle(k * 6, -198, 5);
    // Tape measure around the neck
    for (let side = -1; side <= 1; side += 2) {
      stroke(ink); strokeWeight(13); noFill(); this.drawBezierCurve(side * 26, -176, side * 34, -140, side * 40, -90, side * 34, -40);
      stroke("#C5A9CE"); strokeWeight(10); this.drawBezierCurve(side * 26, -176, side * 34, -140, side * 40, -90, side * 34, -40);
      stroke(74, 53, 90); strokeWeight(1);
      for (let k = 1; k < 9; k++) { let u = k / 9, px = side * lerp(28, 36, u) + side * sin(u * PI) * 6, py = lerp(-172, -44, u); line(px - 3, py, px + 3, py); }
      fill("#B8B0BE"); stroke(ink); strokeWeight(1.4); rect(side * 34 - 6, -42, 12, 8, 1);
    }
    // Ears + long face
    fill(skin); stroke(ink); strokeWeight(2.2); ellipse(-39, -262, 11, 18); ellipse(39, -262, 11, 18);
    this._head(0, -316, -208, 80, 0.38, skin);
    // Hair (centre part, grey streak)
    fill(hair); stroke(ink); strokeWeight(2.4);
    beginShape(); this.v(-42, -256); this.bv(-46, -300, -22, -322, 0, -322); this.bv(22, -322, 46, -300, 42, -256);
    this.v(36, -268); this.bv(30, -296, 10, -304, 2, -298); this.v(-2, -298); this.bv(-10, -304, -30, -296, -36, -268); endShape(CLOSE);
    noStroke(); fill("#9A8FA0");
    beginShape(); this.v(-6, -318); this.bv(-20, -314, -32, -300, -38, -270); this.v(-34, -272); this.bv(-28, -296, -18, -306, -4, -310); endShape(CLOSE);
    // Face
    this.drawCartoonFace(0, -258, expr, { gap: 16, skin: skin, seed: 4, mouthY: 31, lashes: true, lines: true, nose: "long", browY: 17 }, t);
    // Half-moon reading glasses, low on the nose
    noFill(); stroke("#6B527A"); strokeWeight(2);
    arc(-14, -246, 22, 16, 0, PI); arc(14, -246, 22, 16, 0, PI);
    line(-25, -246, -3, -246); line(3, -246, 25, -246); line(-3, -246, 3, -246);
    line(-25, -246, -38, -256); line(25, -246, 38, -256);
  }

  // ---------------- SELENE: 29, tired healer, long braid, hood down, mint shawl, herb pouch
  _charSelene(expr, t) {
    const ink = this.charInk, skin = "#B9825F", hair = "#241933";
    // Hood bunched behind the neck
    fill("#3C4352"); stroke(ink); strokeWeight(2.4);
    beginShape(); this.v(-80, -146); this.bv(-88, -196, -50, -216, 0, -216); this.bv(50, -216, 88, -196, 80, -146); endShape(CLOSE);
    // Back hair
    fill(hair); stroke(ink); strokeWeight(2.4);
    beginShape(); this.v(-46, -224); this.bv(-50, -274, -24, -288, 0, -288); this.bv(24, -288, 50, -274, 46, -224); this.bv(50, -200, 44, -180, 30, -176); this.v(-30, -176); this.bv(-44, -180, -50, -200, -46, -224); endShape(CLOSE);
    // Cloak (shoulders sag a little)
    fill("#485060"); stroke(ink); strokeWeight(2.4);
    beginShape(); this.v(-106, 20); this.v(-104, -64); this.bv(-102, -108, -76, -132, -34, -144); this.v(34, -144); this.bv(76, -132, 102, -108, 104, -64); this.v(106, 20); endShape(CLOSE);
    this._shadeRight(40, -138, 104);
    // Dress neckline
    fill("#6F5A6E"); stroke(ink); strokeWeight(2); beginShape(); this.v(-28, -146); this.v(28, -146); this.v(0, -100); endShape(CLOSE);
    // Neck
    fill(skin); stroke(ink); strokeWeight(2); rect(-11, -182, 22, 38);
    noStroke(); fill(60, 30, 30, 50); rect(-10, -181, 20, 12);
    // Mint shawl crossing the chest
    fill("#9CC2B0"); stroke(ink); strokeWeight(2);
    beginShape(); this.v(-78, -128); this.bv(-44, -112, -10, -88, 24, -54); this.v(44, -70); this.bv(12, -104, -30, -132, -56, -146); endShape(CLOSE);
    beginShape(); this.v(78, -128); this.bv(52, -112, 30, -96, 14, -80); this.v(-2, -92); this.bv(20, -114, 40, -132, 56, -146); endShape(CLOSE);
    stroke("#6F9A88"); strokeWeight(1.2); for (let k = 0; k < 5; k++) line(26 + k * 4, -58 - k * 3, 28 + k * 4, -50 - k * 3);
    // Herb pouch on a strap
    stroke("#6B5040"); strokeWeight(5); line(-60, -130, 58, -40);
    fill("#7A5A48"); stroke(ink); strokeWeight(2); rect(44, -46, 36, 32, 4);
    stroke("#9CC2B0"); strokeWeight(2.4); line(62, -38, 62, -22); line(54, -30, 70, -30);
    stroke("#5B6E5C"); strokeWeight(1.8); line(52, -46, 46, -64); line(58, -46, 60, -68); line(66, -46, 72, -62);
    noStroke(); fill("#7E9C84"); ellipse(46, -64, 6, 9); ellipse(60, -68, 6, 9); ellipse(72, -62, 6, 9);
    // Head (everything from here down sits 16px lower)
    push(); translate(0, 16);
    this._head(0, -290, -192, 84, 0.3, skin);
    // Front hair, centre part
    fill(hair); stroke(ink); strokeWeight(2.2);
    beginShape(); this.v(0, -294); this.bv(-26, -294, -48, -276, -46, -236); this.v(-40, -218); this.bv(-40, -252, -24, -276, -2, -284); endShape(CLOSE);
    beginShape(); this.v(0, -294); this.bv(26, -294, 48, -276, 46, -236); this.v(40, -224); this.bv(40, -256, 24, -276, 2, -284); endShape(CLOSE);
    // Rosemary sprig behind the ear
    stroke("#5B6E5C"); strokeWeight(1.6); line(44, -252, 60, -278);
    for (let k = 0; k < 5; k++) { let px = 46 + k * 3.2, py = -256 - k * 5; line(px, py, px - 5, py - 3); line(px, py, px + 5, py - 1); }
    // Braid over the shoulder
    for (let k = 0; k < 8; k++) {
      let px = -44 - k * 2.6 + sin(k * 0.9) * 2, py = -214 + k * 17;
      fill(hair); stroke(ink); strokeWeight(2); ellipse(px, py, 26 - k * 0.8, 22);
      noFill(); stroke(70, 56, 86); strokeWeight(1.2); arc(px, py, 16, 12, 0.3, PI - 0.3);
    }
    fill("#9CC2B0"); stroke(ink); strokeWeight(1.8); rect(-72, -82, 18, 8, 3);
    fill(hair); stroke(ink); strokeWeight(2);
    beginShape(); this.v(-70, -74); this.v(-56, -74); this.v(-52, -54); this.v(-60, -58); this.v(-66, -52); this.v(-74, -56); endShape(CLOSE);
    // Face
    this.drawCartoonFace(0, -240, expr, { gap: 16, skin: skin, seed: 5, mouthY: 27, lashes: true, bags: true, nose: "small", browW: 2.4 }, t);
    pop();
  }

  _drawEmotionCue(x, y, expr, t) {
    let bob = sin(t * 3.2) * 4;
    push();
    translate(x, y + bob);
    if (expr === "hopeful" || expr === "relieved") {
      this.drawStarGlyph(0, 0, "spear", 11, "#E8D08B");
      this.drawStarGlyph(18, -14, "spear", 6.5, "#F6E7B8");
    } else if (expr === "sad" || expr === "disappointed") {
      noStroke(); fill(156, 180, 217, 170);
      beginShape(); this.v(0, -10); this.bv(8, 2, 7, 10, 0, 12); this.bv(-7, 10, -8, 2, 0, -10); endShape(CLOSE);
    } else if (expr === "nervous") {
      noFill(); stroke(224, 159, 103, 185); strokeWeight(2);
      this.drawBezierCurve(-6, -8, 2, -2, -4, 4, 4, 10);
      this.drawBezierCurve(4, -10, 12, -4, 6, 2, 14, 8);
    }
    pop();
  }

  drawDialogueParchment(state, t, isUsingGlove) {
    let px = 195, py = 532, pw = 890, ph = 166;
    this.drawDecklePaper(px, py, pw, ph, 14.2, "#E3D5BE", "#5B4368");
    stroke(106, 83, 108, 70); strokeWeight(1.2);
    this.drawHandLine(px + 28, py + 43, px + 380, py + 43, 5.1, 0.9);

    noStroke(); textAlign(LEFT, TOP); textFont(this.fontSerif); textStyle(ITALIC);
    fill("#4A2F5C"); textSize(26); text(state.speaker, px + 30, py + 11);
    let spW = textWidth(state.speaker);

    if (state.subtitle) {
      textStyle(NORMAL); textFont(this.fontBody); fill("#786182"); textSize(16);
      text("—  " + state.subtitle, px + 44 + spW, py + 17);
    }

    textStyle(NORMAL); textFont(this.fontBody); fill("#24182D"); textSize(20.5); textLeading(26);
    text(state.displayedText, px + 30, py + 51, pw - 74, ph - 78);

    if (state.finished) {
      let pulse = 0.65 + sin(t * 4.0) * 0.35;
      push(); translate(px + pw - 36, py + ph - 22);
      noFill(); stroke(91, 67, 104, 210 * pulse); strokeWeight(1.8); arc(0, 0, 18, 18, 0.4, PI * 1.6);
      fill(91, 67, 104, 220 * pulse); noStroke(); circle(3, 0, 4); pop();
      textAlign(RIGHT, BOTTOM); textFont(this.fontBody); fill(91, 67, 104, 185); textSize(14);
      text(state.customHint || (isUsingGlove ? "Pinch fingers to continue" : "Space / Click to continue"), px + pw - 54, py + ph - 12);
    }
  }

  // --- DIVINATION SKY SCENE ---
  drawDivinationScene(t, villager, stars, caughtStars, sigilX, sigilVel, catchBursts, isDawnEnding, isUsingGlove) {
    if (isDawnEnding) {
      this.drawSkyBands("#231A38", "#8A6D8F", 640);
      noStroke(); fill(232, 184, 140, 55); ellipse(640, 690, 1280, 260);
    } else {
      this.drawSkyBands("#140F21", "#33243F", 720);
    }
    noStroke();
    for (let s of this.bgStars) {
      fill(227, 213, 190, (isDawnEnding ? 75 : 130) + sin(t * s.speed + s.phase) * 70);
      circle(s.x, s.y * 1.25, s.size);
    }
    push(); translate(640, 345); noFill(); stroke(145, 121, 165, 42); strokeWeight(1.2);
    circle(0, 0, 560); circle(0, 0, 410); stroke(197, 169, 206, 26); circle(0, 0, 740);
    rotate(t * 0.025);
    for (let d = 0; d < 24; d++) { let a = (TWO_PI / 24) * d; line(cos(a) * 270, sin(a) * 270, cos(a) * 288, sin(a) * 288); }
    pop();

    stroke(197, 169, 206, 48); strokeWeight(1.1);
    line(110, 190, 185, 225); line(185, 225, 230, 175); line(230, 175, 285, 210);
    line(1010, 180, 1085, 220); line(1085, 220, 1145, 165); line(1085, 220, 1110, 290);

    noStroke(); fill("#171024");
    beginShape(); vertex(0, 720);
    for (let x = 0; x <= 1280; x += 32) vertex(x, 668 + sin(x * 0.045) * 18 + cos(x * 0.13) * 14);
    vertex(1280, 720); endShape(CLOSE);

    for (let st of stars) this.drawFallingStar(st);

    for (let b of catchBursts) {
      let p = b.progress, c = color(b.color);
      noFill(); stroke(red(c), green(c), blue(c), (1 - p) * 220); strokeWeight(2.5 * (1 - p) + 0.5);
      circle(b.x, b.y, 30 + p * 170);
      stroke(227, 213, 190, (1 - p) * 180); circle(b.x, b.y, 18 + p * 105);
      noStroke(); fill(227, 213, 190, (1 - p) * 255); textAlign(CENTER, CENTER);
      textFont(this.fontSerif); textStyle(ITALIC); textSize(24); text(b.label, b.x, b.y - 26 - p * 48);
    }

    this.drawCrescentSigil(sigilX, 588, sigilVel, t);

    let qTitle = isDawnEnding ? "Your own question" : (villager.name + " asks:");
    let qText = isDawnEnding ? "\"And what about me?\"" : ("\"" + villager.coreQuestion + "\"");
    this.drawDecklePaper(32, 24, 650, 88, 3.7, color(227, 213, 190, 240), "#5B4368");
    noStroke(); textAlign(LEFT, TOP); textFont(this.fontSerif); textStyle(ITALIC);
    fill("#594367"); textSize(18); text(qTitle, 52, 34);
    textStyle(NORMAL); textFont(this.fontBody); fill("#24182D"); textSize(20.5); text(qText, 52, 58, 610, 48);

    let totalNeeded = isDawnEnding ? 1 : 2;
    let slotLabels = isDawnEnding ? ["Morning Star"] : ["I. Insight", "II. Guidance"];
    let startSlotX = isDawnEnding ? 1055 : 910;
    for (let s = 0; s < totalNeeded; s++) {
      let sx = startSlotX + s * 155, sy = 68, star = caughtStars[s] || null, isActive = (s === caughtStars.length);
      push(); noFill(); stroke(star ? star.color : (isActive ? "#E3D5BE" : "#77628A")); strokeWeight(isActive ? 2.2 : 1.5); circle(sx, sy, 52);
      if (isActive) { stroke(227, 213, 190, 90 + sin(t * 4) * 55); circle(sx, sy, 64); }
      if (star) this.drawStarGlyph(sx, sy, star.glyph, 16, star.color);
      noStroke(); textAlign(CENTER, TOP); textFont(this.fontBody); fill(star ? star.tint : "#C5A9CE"); textSize(14);
      text(star ? star.name : slotLabels[s], sx, sy + 33); pop();
    }

    noStroke(); textAlign(CENTER, BOTTOM); textFont(this.fontBody); fill(227, 213, 190, 175); textSize(15);
    text(isUsingGlove
      ? "Tilt your hand to move the charm  •  No timer, wait for the star you want"
      : "Mouse or Left / Right arrows to move the charm  •  No timer, wait for the star you want", 640, 706);
  }

  drawFallingStar(st) {
    let col = color(st.data.color);
    noStroke();
    fill(red(col), green(col), blue(col), 34); circle(st.x, st.y, 58);
    this.drawStarGlyph(st.x, st.y, st.data.glyph, 17, st.data.color);
    push();
    textAlign(CENTER, TOP); textFont(this.fontSerif); textStyle(BOLD); textSize(18);
    fill(20, 14, 32, 215); text(st.data.name, st.x + 1, st.y + 24);
    fill("#E3D5BE"); text(st.data.name, st.x, st.y + 23); pop();
  }

  drawStarGlyph(x, y, glyph, r, hexCol) {
    push(); translate(x, y); stroke(hexCol); fill(hexCol); strokeWeight(2);
    if (glyph === "spear") {
      beginShape(); vertex(0, -r * 1.25); vertex(r * 0.28, -r * 0.28); vertex(r * 1.05, 0); vertex(r * 0.28, r * 0.28);
      vertex(0, r * 1.25); vertex(-r * 0.28, r * 0.28); vertex(-r * 1.05, 0); vertex(-r * 0.28, -r * 0.28); endShape(CLOSE);
    } else if (glyph === "lantern") {
      circle(0, 0, r * 0.72);
      for (let i = 0; i < 8; i++) { let a = (TWO_PI / 8) * i, len = (i % 2 === 0) ? r * 1.2 : r * 0.82; line(cos(a) * r * 0.45, sin(a) * r * 0.45, cos(a) * len, sin(a) * len); }
    } else if (glyph === "moth") {
      noFill(); arc(-r * 0.42, 0, r * 1.05, r * 1.25, -HALF_PI, HALF_PI); arc(r * 0.42, 0, r * 1.05, r * 1.25, HALF_PI, PI * 1.5);
      fill(hexCol); circle(0, 0, r * 0.38); line(0, -r * 0.85, 0, r * 0.85);
    } else if (glyph === "mirror") {
      noFill(); quad(0, -r * 1.15, r * 0.85, 0, 0, r * 1.15, -r * 0.85, 0); fill(hexCol); circle(0, 0, r * 0.45);
    } else if (glyph === "knot") {
      noFill(); circle(-r * 0.38, 0, r * 0.95); circle(r * 0.38, 0, r * 0.95); fill(hexCol); circle(0, 0, r * 0.26);
    } else if (glyph === "scales") {
      noFill(); line(-r * 1.05, 0, r * 1.05, 0); line(0, -r * 0.85, 0, r * 0.85);
      circle(-r * 0.85, 0, r * 0.38); circle(r * 0.85, 0, r * 0.38); fill(hexCol); circle(0, -r * 0.85, r * 0.3);
    } else if (glyph === "cradle") {
      noFill(); arc(0, r * 0.1, r * 1.65, r * 1.45, 0.15, PI - 0.15); fill(hexCol); circle(0, -r * 0.18, r * 0.72);
    } else {
      noFill(); triangle(-r * 0.72, -r * 0.95, r * 0.72, -r * 0.95, 0, 0); triangle(-r * 0.72, r * 0.95, r * 0.72, r * 0.95, 0, 0);
      fill(hexCol); circle(-r * 0.98, 0, r * 0.24); circle(r * 0.98, 0, r * 0.24);
    }
    pop();
  }

  drawCrescentSigil(x, y, vel, t) {
    push(); translate(x, y); rotate(constrain(vel * 0.018, -0.26, 0.26));
    noStroke(); fill(197, 169, 206, 26); ellipse(0, -4, 152, 62);
    push(); rotate(t * 0.65); noFill(); stroke(197, 169, 206, 130); strokeWeight(1.4);
    arc(0, 0, 108, 108, 0.2, PI - 0.2); arc(0, 0, 108, 108, PI + 0.4, TWO_PI - 0.4); pop();
    fill("#E3D5BE"); stroke("#594367"); strokeWeight(2);
    beginShape(); this.v(-54, -18); this.bv(-44, 34, 44, 34, 54, -18); this.bv(34, 14, -34, 14, -54, -18); endShape(CLOSE);
    noFill(); stroke("#E8B874"); strokeWeight(1.6); arc(0, -4, 78, 42, 0.28, PI - 0.28); line(0, 22, 0, 44);
    fill("#E8B874"); noStroke(); quad(0, 38, 6, 48, 0, 58, -6, 48);
    fill(245, 224, 178, 180 + sin(t * 5) * 60); circle(sin(t * 2.4) * 24, -12 + cos(t * 3.1) * 6, 4); circle(cos(t * 2.1) * 18, -18 + sin(t * 2.8) * 5, 3);
    pop();
  }

  // --- WITCH'S JOURNAL ---
  drawJournalScene(t, villager, reading, pageTurnProgress, isUsingGlove) {
    background("#241931");
    noStroke(); this.softGlow(180, 150, 300, 240, 232, 184, 116, 0.16 + sin(t * 8.1) * 0.03);
    let bx = 132, by = 68, bw = 1016, bh = 584, spineX = bx + bw / 2;
    fill("#160F21"); rect(bx - 10, by + 12, bw + 20, bh + 12, 6);
    fill("#3C2747"); stroke("#1D1329"); strokeWeight(2.5); rect(bx - 14, by - 10, bw + 28, bh + 20, 6);
    this.drawDecklePaper(bx, by, bw / 2 - 4, bh, 7.1, "#E3D5BE", "#8F7A82");
    this.drawDecklePaper(spineX + 4, by, bw / 2 - 4, bh, 9.8, "#E6D9C3", "#8F7A82");
    noStroke(); fill(44, 32, 51, 55); rect(spineX - 18, by, 36, bh); fill(44, 32, 51, 90); rect(spineX - 4, by, 8, bh);
    fill("#7A496A"); quad(spineX - 8, by + bh - 4, spineX + 10, by + bh - 4, spineX + 16, by + bh + 38, spineX - 2, by + bh + 28);

    let lx = bx + 42, lw = bw / 2 - 84;
    textAlign(LEFT, TOP); textFont(this.fontBody); fill("#755E7F"); textSize(16); text(villager.journalEntry, lx, by + 34);
    textFont(this.fontSerif); textStyle(BOLD); fill("#2C1D38"); textSize(42); text(villager.name, lx, by + 58);
    textStyle(ITALIC); fill("#6B527A"); textSize(20); text(villager.title + "  •  Age " + villager.age, lx, by + 108);
    stroke(106, 83, 108, 120); strokeWeight(1.3); this.drawHandLine(lx, by + 144, lx + lw, by + 144, 2.3, 1.0);
    noStroke(); textFont(this.fontSerif); textStyle(ITALIC); fill("#3B2748"); textSize(23.5); textLeading(30);
    text("\"" + villager.coreQuestion + "\"", lx, by + 162, lw, 95);

    let pair = [{ label: "I. INSIGHT", star: reading.star1, cy: by + 334 }, { label: "II. GUIDANCE", star: reading.star2, cy: by + 462 }];
    for (let item of pair) {
      let mx = lx + 46;
      fill("#2C1E3A"); stroke(item.star.color); strokeWeight(2); circle(mx, item.cy, 68);
      this.drawStarGlyph(mx, item.cy, item.star.glyph, 19, item.star.color);
      noStroke(); textAlign(LEFT, TOP); textFont(this.fontBody); fill("#755E7F"); textSize(14); text(item.label, lx + 98, item.cy - 28);
      textFont(this.fontSerif); textStyle(BOLD); fill("#2C1D38"); textSize(26); text(item.star.name, lx + 98, item.cy - 10);
      textStyle(ITALIC); textFont(this.fontBody); fill("#594367"); textSize(15.5); text(item.star.shortMeaning, lx + 98, item.cy + 18, lw - 100, 44);
    }

    let rx = spineX + 44, rw = bw / 2 - 84;
    noStroke(); textAlign(LEFT, TOP); textFont(this.fontSerif); textStyle(ITALIC); fill("#594367"); textSize(20); text("I. What I think is going on", rx, by + 36);
    textStyle(NORMAL); textFont(this.fontBody); fill("#24182D"); textSize(18.5); textLeading(24.5); text(reading.insight, rx, by + 66, rw, 148);
    stroke(106, 83, 108, 90); strokeWeight(1.1); this.drawHandLine(rx, by + 222, rx + rw * 0.75, by + 222, 6.2, 0.9);
    noStroke(); textFont(this.fontSerif); textStyle(ITALIC); fill("#594367"); textSize(20); text("II. What I'd tell " + villager.name, rx, by + 236);
    textStyle(NORMAL); textFont(this.fontBody); fill("#24182D"); textSize(18.5); textLeading(24.5); text(reading.guidance, rx, by + 266, rw, 152);
    stroke(106, 83, 108, 90); this.drawHandLine(rx, by + 428, rx + rw, by + 428, 8.8, 0.9);
    noStroke(); textFont(this.fontSerif); textStyle(ITALIC); fill("#4A2F5C"); textSize(18); textLeading(23.5); text(reading.synthesis, rx, by + 442, rw, 88);

    textAlign(RIGHT, BOTTOM); textFont(this.fontBody); textStyle(NORMAL); fill(74, 47, 92, 170 + sin(t * 3.5) * 65); textSize(15.5);
    text(isUsingGlove ? "Pinch to tell " + villager.name : "Press Space or click to tell " + villager.name, rx + rw, by + bh - 18);

    if (pageTurnProgress < 1) {
      let sweepX = lerp(bx + bw, bx, 1 - pow(1 - pageTurnProgress, 3));
      noStroke(); fill(236, 224, 204, 235 * (1 - pageTurnProgress));
      quad(spineX, by, sweepX, by - 14 * sin(pageTurnProgress * PI), sweepX, by + bh + 14 * sin(pageTurnProgress * PI), spineX, by + bh);
    }
  }

  // --- DAWN ENDING JOURNAL ---
  drawDawnEndingScene(t, chosenStar, endingData, nightLog, pageTurnProgress, isUsingGlove) {
    this.drawSkyBands("#3A2B4C", "#785F82", 720);
    noStroke(); fill(245, 212, 168, 48); quad(0, 0, 560, 0, 1020, 720, 260, 720);
    let bx = 132, by = 68, bw = 1016, bh = 584, spineX = bx + bw / 2;
    fill("#241931"); rect(bx - 14, by - 10, bw + 28, bh + 20, 6);
    this.drawDecklePaper(bx, by, bw / 2 - 4, bh, 4.4, "#EBE0CE", "#8F7A82");
    this.drawDecklePaper(spineX + 4, by, bw / 2 - 4, bh, 8.2, "#EFE5D5", "#8F7A82");
    noStroke(); fill(60, 44, 68, 45); rect(spineX - 16, by, 32, bh);

    let lx = bx + 42, lw = bw / 2 - 84;
    textAlign(LEFT, TOP); textFont(this.fontSerif); textStyle(ITALIC); fill("#6B527A"); textSize(20); text("Notes from a long night", lx, by + 36);
    textStyle(BOLD); fill("#2C1D38"); textSize(34); text("Five Knocks", lx, by + 64);
    stroke(106, 83, 108, 110); this.drawHandLine(lx, by + 112, lx + lw, by + 112, 1.5, 1.0);
    for (let i = 0; i < nightLog.length; i++) {
      let entry = nightLog[i], ey = by + 130 + i * 84;
      noStroke(); textFont(this.fontSerif); textStyle(BOLD); fill("#2C1D38"); textSize(21); text(entry.name, lx, ey);
      textStyle(ITALIC); textFont(this.fontBody); fill("#5B4368"); textSize(15.5); text(entry.star1.name + "  &  " + entry.star2.name, lx + 90, ey + 4);
      textStyle(NORMAL); fill("#4C3B58"); textSize(15); textLeading(19); text("\"" + entry.question + "\"", lx, ey + 27, lw, 46);
    }

    let rx = spineX + 44, rw = bw / 2 - 84;
    fill("#2C1E3A"); stroke(chosenStar.color); strokeWeight(2.2); circle(rx + 42, by + 78, 68);
    this.drawStarGlyph(rx + 42, by + 78, chosenStar.glyph, 20, chosenStar.color);
    noStroke(); textAlign(LEFT, TOP); textFont(this.fontBody); fill("#755E7F"); textSize(14.5); text("YOUR MORNING STAR  •  " + chosenStar.name.toUpperCase(), rx + 92, by + 44);
    textFont(this.fontSerif); textStyle(BOLD); fill("#2C1D38"); textSize(26.5); textLeading(30); text(endingData.title, rx + 92, by + 68, rw - 92, 68);
    stroke(106, 83, 108, 100); this.drawHandLine(rx, by + 146, rx + rw, by + 146, 5.5, 0.9);
    noStroke(); textFont(this.fontBody); textStyle(NORMAL); fill("#24182D"); textSize(19.5); textLeading(27);
    text(endingData.lines[0], rx, by + 166, rw, 155); text(endingData.lines[1], rx, by + 332, rw, 165);
    textAlign(RIGHT, BOTTOM); textFont(this.fontSerif); textStyle(ITALIC); fill(74, 47, 92, 175 + sin(t * 3.0) * 60); textSize(20.5);
    text(isUsingGlove ? "Pinch fingers to begin another night" : "Press Space or Click to begin another night", rx + rw, by + bh - 22);
  }

  // --- SETTINGS KEY & WORKBENCH FOLIO ---
  drawSettingsIcon(hovered) {
    push(); translate(1228, 42);
    fill(hovered ? "#4A365A" : "#2A1E38"); stroke(hovered ? "#E3D5BE" : "#9179A5"); strokeWeight(1.8); circle(0, 0, 40);
    noFill(); stroke("#E3D5BE"); strokeWeight(1.8); circle(-5, 0, 10); line(0, 0, 11, 0); line(7, 0, 7, 5); line(11, 0, 11, 4);
    pop();
  }

  drawDisconnectBanner(glove) {
    if (!glove.disconnectedNotice) return;
    this.drawDecklePaper(748, 22, 446, 54, 11.4, color(227, 213, 190, 242), "#8C4A5E");
    noStroke(); textAlign(LEFT, CENTER); textFont(this.fontBody); fill("#4A1E2D"); textSize(15);
    text("Glove signal paused — Keyboard/Mouse active. Press S to reconnect.", 766, 49);
  }

  drawSettingsDrawer(glove, audio, isFull, vmx, vmy) {
    noStroke(); fill(14, 10, 22, 185); rect(0, 0, 1280, 720);
    let x = 290, y = 107, w = 700, h = 506;
    this.drawDecklePaper(x, y, w, h, 22.7, "#E3D5BE", "#4A355A");
    this.settingsHitboxes = {};

    noStroke(); textAlign(LEFT, TOP); textFont(this.fontSerif); textStyle(BOLD); fill("#2C1D38"); textSize(33);
    text("Witch's Workbench — Glove & Sound", x + 36, y + 24);
    this.drawPaperButton("close", x + w - 122, y + 28, 88, 34, "Close (S)", vmx, vmy, false);
    stroke(106, 83, 108, 120); this.drawHandLine(x + 36, y + 72, x + w - 36, y + 72, 3.1, 0.8);

    // (the rows below were laid out 90px lower before; shift them up)
    y -= 90;

    // Arduino Glove Section
    noStroke(); textFont(this.fontSerif); textStyle(ITALIC); fill("#594367"); textSize(21);
    text("Arduino Nano 33 IoT Glove (9600 baud)", x + 36, y + 174);
    textStyle(NORMAL); textFont(this.fontBody); fill("#2E1F3B"); textSize(15.5);
    text("Status: " + glove.statusMessage, x + 36, y + 202);

    let connected = glove.isSensorReady();
    this.drawPaperButton("connect",   x + 36,  y + 230, 195, 36, connected ? "Disconnect Glove" : "Connect Arduino", vmx, vmy, connected);
    this.drawPaperButton("calibrate", x + 245, y + 230, 185, 36, "Calibrate Flat Hand", vmx, vmy, false);
    this.drawPaperButton("reverse",   x + 444, y + 230, 220, 36, "Direction: " + (glove.direction === 1 ? "Normal" : "Reversed"), vmx, vmy, glove.direction === -1);

    let mx = x + 36, my = y + 280, mw = 460;
    fill("#D1C1A9"); stroke("#6B527A"); strokeWeight(1.4); rect(mx, my, mw, 18, 3);
    line(mx + mw / 2, my - 4, mx + mw / 2, my + 22);
    fill(connected ? "#4A2F5C" : "#8F7B9A"); noStroke(); circle(mx + mw / 2 + glove.getNormalizedTilt() * (mw / 2 - 12), my + 9, 13);
    fill(glove.touchState === 1 ? "#7D4464" : "#C9B79C"); stroke("#4A355A"); circle(x + 540, my + 9, 16);
    noStroke(); fill("#2C1D38"); textSize(14.5); textAlign(LEFT, CENTER); text(glove.touchState === 1 ? "Pinched (1)" : "Open (0)", x + 558, my + 9);

    this.drawPaperSlider("sensitivity", x + 36, y + 314, 340, "Tilt Range (Left = More Sensitive)", map(glove.sensitivity, 0.35, 0.95, 0, 1));
    this.drawPaperButton("inputMode", x + 410, y + 316, 254, 36, "Mode: " + (glove.inputMode === "auto" ? "Auto (Glove / Desktop)" : "Desktop Test Only"), vmx, vmy, glove.inputMode === "desktop");

    stroke(106, 83, 108, 100); this.drawHandLine(x + 36, y + 370, x + w - 36, y + 370, 7.2, 0.8);
    noStroke(); textAlign(LEFT, TOP); textFont(this.fontSerif); textStyle(ITALIC); fill("#594367"); textSize(21);
    text("Music, Soundscape & Fullscreen", x + 36, y + 382);

    this.drawPaperSlider("masterVol", x + 36, y + 416, 290, "Master Volume", audio.masterVol);
    this.drawPaperSlider("musicVol",  x + 36, y + 468, 290, "Music Volume",  audio.musicVol);
    this.drawPaperSlider("sfxVol",    x + 36, y + 520, 290, "Ambience & SFX", audio.sfxVol);

    this.drawPaperButton("mute",       x + 380, y + 420, 284, 38, audio.muted ? "Sound: MUTED (Unmute)" : "Sound: ON (Mute All)", vmx, vmy, audio.muted);
    this.drawPaperButton("fullscreen", x + 380, y + 472, 284, 38, isFull ? "Exit Fullscreen (F)" : "Enter Fullscreen (F)", vmx, vmy, isFull);
    this.drawPaperButton("restart",    x + 380, y + 524, 284, 38, "Restart From Title", vmx, vmy, false);
  }

  drawPaperButton(id, x, y, w, h, label, vmx, vmy, active) {
    let hovered = vmx >= x && vmx <= x + w && vmy >= y && vmy <= y + h;
    this.settingsHitboxes[id] = { type: "button", x: x, y: y, w: w, h: h };
    push();
    fill(active ? "#4A335C" : (hovered ? "#D4C2A6" : "#DACBB2")); stroke("#4A355A"); strokeWeight(1.6); rect(x, y, w, h, 3);
    noStroke(); fill(active ? "#E3D5BE" : "#24182D"); textAlign(CENTER, CENTER); textFont(this.fontBody); textSize(15);
    text(label, x + w / 2, y + h / 2); pop();
  }

  drawPaperSlider(id, x, y, w, label, normVal) {
    let val = constrain(normVal, 0, 1);
    this.settingsHitboxes[id] = { type: "slider", x: x, y: y + 18, w: w, h: 24 };
    push();
    noStroke(); textAlign(LEFT, TOP); textFont(this.fontBody); fill("#2C1D38"); textSize(14.5);
    text(label + " (" + Math.round(val * 100) + "%)", x, y);
    stroke("#6B527A"); strokeWeight(3); line(x, y + 28, x + w, y + 28);
    fill("#4A2F5C"); noStroke(); circle(x + val * w, y + 28, 13); pop();
  }
}

// ----------------------------------------------------------------------------
// 5. MAIN GAME ENGINE, PROLOGUE + TUTORIAL FLOW & p5.js LIFECYCLE
// ----------------------------------------------------------------------------
const VIRTUAL_W = 1280, VIRTUAL_H = 720;
let canvasScale = 1, offsetX = 0, offsetY = 0;

let art, audio, glove;
let gameState = "title";
let settingsOpen = false;

let prologuePage = 0;
let tutState = { step: 0, travelDist: 0, lastSigilX: 640 };
let practiceStars = [];

let villagerIndex = 0, currentVillager = null;
let dialogueLines = [], dialogueIdx = 0, charRevealCount = 0, lastTypeMs = 0;
let gameHistory = { eliasOutcome: null };
let nightLog = [];
let currentReading = null, witchEndingStar = null;

let stateStartMs = 0, enterProgress = 0, pageTurnProgress = 0, dawnAmount = 0;
let titleDoorRect = { x: 856, y: 457, w: 110, h: 157 };

let fadeAlpha = 0, fadeDir = 0, pendingTransitionFn = null;
let fallingStars = [], caughtStars = [], starDeck = [], catchBursts = [], divinationFinishDelay = 0;

class FallingStar {
  constructor(startAboveY, forcedData, slowPractice) {
    this.slowPractice = !!slowPractice;
    this.forcedData = forcedData || null;
    this.reset(startAboveY);
  }
  reset(customY) {
    this.data = this.forcedData || nextStarFromDeck();
    this.x = this.slowPractice ? random(320, VIRTUAL_W - 320) : random(135, VIRTUAL_W - 135);
    this.baseX = this.x;
    this.y = (typeof customY === "number") ? customY : random(-240, -45);
    this.speed = this.slowPractice ? 1.15 : random(1.15, 1.85);
    this.swayAmp = this.slowPractice ? 14 : random(18, 42);
    this.swayFreq = random(0.006, 0.011);
    this.phase = random(TWO_PI);
  }
  update() {
    this.y += this.speed;
    this.x = constrain(this.baseX + sin(this.y * this.swayFreq + this.phase) * this.swayAmp, 95, VIRTUAL_W - 95);
    if (this.y > VIRTUAL_H + 55) this.reset(this.slowPractice ? -60 : random(-220, -40));
  }
}

function nextStarFromDeck() {
  if (starDeck.length === 0) {
    for (let i = 0; i < STARS_DATA.length; i++) starDeck.push(STARS_DATA[i]);
    for (let i = starDeck.length - 1; i > 0; i--) {
      let j = Math.floor(random(i + 1));
      let tmp = starDeck[i]; starDeck[i] = starDeck[j]; starDeck[j] = tmp;
    }
  }
  return starDeck.pop();
}

function setup() {
  document.body.style.margin = "0";
  document.body.style.padding = "0";
  document.body.style.overflow = "hidden";
  document.body.style.backgroundColor = "#120d1b";

  let fontLink = document.createElement("link");
  fontLink.rel = "stylesheet";
  fontLink.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500;1,600&family=Crimson+Pro:ital,wght@0,400;0,600;1,400&display=swap";
  document.head.appendChild(fontLink);

  createCanvas(windowWidth, windowHeight);
  computeViewportScale();

  art = new StorybookArt(); art.init();
  audio = new AudioEngine();
  glove = new GloveController(handleConfirmAction); glove.setup();

  restartGame();
}

function computeViewportScale() {
  canvasScale = min(width / VIRTUAL_W, height / VIRTUAL_H);
  offsetX = (width - VIRTUAL_W * canvasScale) / 2;
  offsetY = (height - VIRTUAL_H * canvasScale) / 2;
}

function windowResized() { resizeCanvas(windowWidth, windowHeight); computeViewportScale(); }
function toVirtualX(mx) { return (mx - offsetX) / canvasScale; }
function toVirtualY(my) { return (my - offsetY) / canvasScale; }

function draw() {
  background("#120D1B");
  let vmx = toVirtualX(mouseX), vmy = toVirtualY(mouseY), t = millis() / 1000.0;

  glove.update(vmx, settingsOpen);
  if (!settingsOpen) updateGameLogic();

  push();
  translate(offsetX, offsetY); scale(canvasScale);
  drawingContext.save(); drawingContext.beginPath(); drawingContext.rect(0, 0, VIRTUAL_W, VIRTUAL_H); drawingContext.clip();

  renderCurrentScene(t, vmx, vmy);
  art.drawSettingsIcon(dist(vmx, vmy, 1228, 42) < 24);
  art.drawDisconnectBanner(glove);
  if (settingsOpen) art.drawSettingsDrawer(glove, audio, fullscreen(), vmx, vmy);
  art.drawPaperOverlay();

  if (fadeAlpha > 1) { noStroke(); fill(18, 13, 27, fadeAlpha); rect(0, 0, VIRTUAL_W, VIRTUAL_H); }

  drawingContext.restore(); pop();
  updateFadeTransition();
}

function startTransition(nextAction) {
  if (fadeDir !== 0) return;
  pendingTransitionFn = nextAction; fadeDir = 1;
}

function updateFadeTransition() {
  if (fadeDir === 1) {
    fadeAlpha += 14;
    if (fadeAlpha >= 255) {
      fadeAlpha = 255;
      if (typeof pendingTransitionFn === "function") { pendingTransitionFn(); pendingTransitionFn = null; }
      fadeDir = -1;
    }
  } else if (fadeDir === -1) {
    fadeAlpha -= 12;
    if (fadeAlpha <= 0) { fadeAlpha = 0; fadeDir = 0; }
  }
}

function restartGame() {
  prologuePage = 0;
  tutState = { step: 0, travelDist: 0, lastSigilX: 640 };
  practiceStars = [];
  villagerIndex = 0; currentVillager = null; dialogueLines = []; dialogueIdx = 0; charRevealCount = 0;
  gameHistory = { eliasOutcome: null }; nightLog = []; currentReading = null; witchEndingStar = null;
  enterProgress = 0; dawnAmount = 0; fallingStars = []; caughtStars = []; catchBursts = [];
  gameState = "title"; stateStartMs = millis(); audio.setMood("title");
}

function beginPrologue() {
  prologuePage = 0; gameState = "prologue"; stateStartMs = millis(); audio.setMood("prologue"); audio.playPageTurn();
}

function beginTutorial() {
  tutState = { step: 0, travelDist: 0, lastSigilX: glove.sigilX };
  practiceStars = []; catchBursts = [];
  gameState = "tutorial"; stateStartMs = millis(); audio.setMood("divination");
}

function beginVillagerVisit(index) {
  villagerIndex = index; currentVillager = VILLAGERS[index]; currentReading = null;
  enterProgress = 0; dawnAmount = map(index, 0, VILLAGERS.length, 0, 0.14);
  gameState = "knock"; stateStartMs = millis();
  audio.setMood("cottage"); audio.playDoorKnock();
  setTimeout(() => { if (gameState === "knock") { audio.playDoorOpen(); audio.playFootsteps(4, false); } }, 950);
}

function startDialogue(lines) { dialogueLines = lines; dialogueIdx = 0; charRevealCount = 0; lastTypeMs = millis(); }

function beginDivination(isDawn) {
  caughtStars = []; catchBursts = []; fallingStars = []; divinationFinishDelay = 0;
  let count = isDawn ? 4 : 5;
  for (let i = 0; i < count; i++) fallingStars.push(new FallingStar(-70 - i * 165));
  gameState = isDawn ? "ending_divination" : "divination";
  stateStartMs = millis(); audio.setMood(isDawn ? "dawn" : "divination");
}

function updateGameLogic() {
  let elapsed = millis() - stateStartMs;

  if (gameState === "tutorial") {
    for (let i = catchBursts.length - 1; i >= 0; i--) {
      catchBursts[i].progress += 0.024;
      if (catchBursts[i].progress >= 1) catchBursts.splice(i, 1);
    }
    if (tutState.step === 0) {
      tutState.travelDist += abs(glove.sigilX - tutState.lastSigilX);
      tutState.lastSigilX = glove.sigilX;
      if (tutState.travelDist >= 260) {
        tutState.step = 1;
        practiceStars = [new FallingStar(-40, STARS_DATA[1], true)];
        audio.playPinchConfirm();
      }
    } else if (tutState.step === 1) {
      for (let st of practiceStars) {
        st.update();
        if (dist(st.x, st.y, glove.sigilX, 580) < 62) {
          catchBursts.push({ x: st.x, y: st.y, color: st.data.color, label: "Hope", progress: 0 });
          audio.playStarCatch(st.data);
          practiceStars = [];
          tutState.step = 2;
        }
      }
    }
  } else if (gameState === "knock") {
    if (elapsed > 1100) enterProgress = constrain((elapsed - 1100) / 1150, 0, 1);
    if (elapsed >= 2300) {
      enterProgress = 1;
      let lines = (typeof currentVillager.getIntroDialogue === "function")
        ? currentVillager.getIntroDialogue(gameHistory) : currentVillager.introDialogue;
      startDialogue(lines); gameState = "intro_dialogue"; stateStartMs = millis();
    }
  } else if (gameState === "intro_dialogue" || gameState === "reaction_dialogue" || gameState === "ending_intro") {
    let curLine = dialogueLines[dialogueIdx];
    if (curLine && charRevealCount < curLine.text.length && millis() - lastTypeMs >= 20) {
      charRevealCount = min(curLine.text.length, charRevealCount + 1); lastTypeMs = millis();
    }
    if (gameState === "ending_intro") dawnAmount = lerp(dawnAmount, 0.72, 0.008);
  } else if (gameState === "divination" || gameState === "ending_divination") {
    let needed = (gameState === "ending_divination") ? 1 : 2;
    for (let i = catchBursts.length - 1; i >= 0; i--) {
      catchBursts[i].progress += 0.025;
      if (catchBursts[i].progress >= 1) catchBursts.splice(i, 1);
    }
    for (let st of fallingStars) {
      st.update();
      if (caughtStars.length < needed && divinationFinishDelay === 0 && dist(st.x, st.y, glove.sigilX, 580) < 56) {
        caughtStars.push(st.data);
        catchBursts.push({ x: st.x, y: st.y, color: st.data.color, label: st.data.name, progress: 0 });
        audio.playStarCatch(st.data);
        st.reset(random(-260, -80));
        if (caughtStars.length >= needed) {
          divinationFinishDelay = millis();
          if (gameState === "divination") {
            currentReading = buildDivinationReading(currentVillager, caughtStars[0], caughtStars[1]);
            setTimeout(() => audio.playDivinationComplete(caughtStars[0], caughtStars[1]), 220);
          } else {
            witchEndingStar = caughtStars[0];
            setTimeout(() => audio.playDivinationComplete(caughtStars[0], caughtStars[0]), 220);
          }
        }
      }
    }
    if (divinationFinishDelay > 0 && millis() - divinationFinishDelay > 1350) {
      divinationFinishDelay = 0;
      if (gameState === "divination") {
        startTransition(() => { gameState = "journal"; pageTurnProgress = 0; stateStartMs = millis(); audio.setMood("journal"); audio.playPageTurn(); });
      } else {
        startTransition(() => { gameState = "ending_journal"; pageTurnProgress = 0; dawnAmount = 1.0; stateStartMs = millis(); audio.setMood("dawn"); audio.playPageTurn(); });
      }
    }
  } else if (gameState === "journal" || gameState === "ending_journal") {
    pageTurnProgress = min(1, pageTurnProgress + 0.032);
  } else if (gameState === "villager_leave") {
    enterProgress = max(0, 1 - elapsed / 1350);
    if (elapsed >= 1550) {
      if (currentVillager.id === "elias" && currentReading) gameHistory.eliasOutcome = currentReading.reactionTag;
      nightLog.push({ name: currentVillager.name, question: currentVillager.coreQuestion, star1: currentReading.star1, star2: currentReading.star2 });
      if (villagerIndex + 1 < VILLAGERS.length) beginVillagerVisit(villagerIndex + 1);
      else { currentVillager = null; startDialogue(ENDING_INTRO_LINES); gameState = "ending_intro"; stateStartMs = millis(); audio.setMood("dawn"); }
    }
  }
}

function renderCurrentScene(t, vmx, vmy) {
  let usingGlove = glove.isUsingGlove();
  if (gameState === "title") {
    let hover = vmx >= titleDoorRect.x && vmx <= titleDoorRect.x + titleDoorRect.w && vmy >= titleDoorRect.y && vmy <= titleDoorRect.y + titleDoorRect.h;
    titleDoorRect = art.drawTitleScene(t, hover, usingGlove);
  } else if (gameState === "prologue") {
    art.drawPrologueScene(t, prologuePage, vmx, vmy, usingGlove);
  } else if (gameState === "tutorial") {
    art.drawTutorialScene(t, tutState, practiceStars, glove.sigilX, glove.sigilVelocity, catchBursts, vmx, vmy, usingGlove);
  } else if (gameState === "knock" || gameState === "intro_dialogue" || gameState === "reaction_dialogue" || gameState === "villager_leave" || gameState === "ending_intro") {
    let activeLine = dialogueLines[dialogueIdx], expr = "calm", dlgState = null;
    if (gameState === "intro_dialogue" || gameState === "reaction_dialogue") {
      expr = activeLine ? activeLine.expr : "calm";
      let isLastIntro = (gameState === "intro_dialogue" && dialogueIdx === dialogueLines.length - 1);
      dlgState = {
        visible: true, speaker: activeLine.speaker, subtitle: currentVillager ? currentVillager.title : "",
        displayedText: activeLine.text.substring(0, charRevealCount), finished: charRevealCount >= activeLine.text.length,
        customHint: isLastIntro ? (usingGlove ? "Pinch to go read the stars" : "Space / Click to go read the stars") : null
      };
    } else if (gameState === "ending_intro") {
      let isLastEnd = (dialogueIdx === dialogueLines.length - 1);
      dlgState = {
        visible: true, speaker: activeLine.speaker, subtitle: "First Light of Dawn",
        displayedText: activeLine.text.substring(0, charRevealCount), finished: charRevealCount >= activeLine.text.length,
        customHint: isLastEnd ? (usingGlove ? "Pinch to catch one last star" : "Space / Click to catch your own star") : null
      };
    } else if (gameState === "villager_leave" && currentReading) {
      expr = currentReading.endExpr;
    }
    art.drawCottageScene(t, currentVillager, expr, enterProgress, dawnAmount, dlgState, usingGlove);
  } else if (gameState === "divination" || gameState === "ending_divination") {
    art.drawDivinationScene(t, currentVillager, fallingStars, caughtStars, glove.sigilX, glove.sigilVelocity, catchBursts, gameState === "ending_divination", usingGlove);
  } else if (gameState === "journal") {
    art.drawJournalScene(t, currentVillager, currentReading, pageTurnProgress, usingGlove);
  } else if (gameState === "ending_journal") {
    art.drawDawnEndingScene(t, witchEndingStar, WITCH_ENDING_READINGS[witchEndingStar.id], nightLog, pageTurnProgress, usingGlove);
  }
}

function handleConfirmAction() {
  audio.unlock();
  if (settingsOpen || fadeDir !== 0) return;

  if (gameState === "title") {
    audio.playDoorOpen(); audio.playPinchConfirm();
    startTransition(() => beginPrologue());
  } else if (gameState === "prologue") {
    if (prologuePage + 1 < PROLOGUE_PAGES.length) {
      prologuePage++; audio.playPageTurn();
    } else {
      audio.playPinchConfirm(); startTransition(() => beginTutorial());
    }
  } else if (gameState === "tutorial") {
    if (tutState.step >= 2) {
      audio.playPinchConfirm(); startTransition(() => beginVillagerVisit(0));
    }
  } else if (gameState === "intro_dialogue" || gameState === "reaction_dialogue" || gameState === "ending_intro") {
    let curLine = dialogueLines[dialogueIdx];
    if (!curLine) return;
    if (charRevealCount < curLine.text.length) { charRevealCount = curLine.text.length; return; }
    if (dialogueIdx + 1 < dialogueLines.length) {
      dialogueIdx++; charRevealCount = 0; lastTypeMs = millis(); audio.playDialogueAdvance();
    } else if (gameState === "intro_dialogue") {
      audio.playPinchConfirm(); startTransition(() => beginDivination(false));
    } else if (gameState === "reaction_dialogue") {
      audio.playVillagerLeave(); gameState = "villager_leave"; stateStartMs = millis();
    } else if (gameState === "ending_intro") {
      audio.playPinchConfirm(); startTransition(() => beginDivination(true));
    }
  } else if (gameState === "journal") {
    audio.playPageTurn();
    startTransition(() => {
      startDialogue(currentReading.reactionLines); enterProgress = 1;
      gameState = "reaction_dialogue"; stateStartMs = millis(); audio.setMood("cottage");
    });
  } else if (gameState === "ending_journal") {
    audio.playPinchConfirm(); startTransition(() => restartGame());
  }
}

function mouseMoved() { glove.onMouseMoved(); }

function mousePressed() {
  audio.unlock();
  let vmx = toVirtualX(mouseX), vmy = toVirtualY(mouseY);

  if (dist(vmx, vmy, 1228, 42) < 24) {
    settingsOpen = !settingsOpen; audio.playDialogueAdvance(); return;
  }
  if (settingsOpen) {
    if (vmx < 290 || vmx > 990 || vmy < 107 || vmy > 613) { settingsOpen = false; return; }
    handleSettingsClick(vmx, vmy); return;
  }

  // Skip Intro / Tutorial button check
  if ((gameState === "prologue" || (gameState === "tutorial" && tutState.step < 2))) {
    let b = art.skipBtnRect;
    if (vmx >= b.x && vmx <= b.x + b.w && vmy >= b.y && vmy <= b.y + b.h) {
      audio.playDialogueAdvance();
      startTransition(() => beginVillagerVisit(0));
      return;
    }
  }

  if (gameState !== "divination" && gameState !== "ending_divination" && gameState !== "knock" && gameState !== "villager_leave") {
    if (gameState === "tutorial" && tutState.step < 2) return;
    handleConfirmAction("mouse");
  }
}

function mouseDragged() {
  if (!settingsOpen) return;
  handleSettingsSliderDrag(toVirtualX(mouseX), toVirtualY(mouseY));
}

function handleSettingsClick(vmx, vmy) {
  let boxes = art.settingsHitboxes;
  for (let boxKey in boxes) {
    let b = boxes[boxKey];
    if (vmx >= b.x && vmx <= b.x + b.w && vmy >= b.y && vmy <= b.y + b.h) {
      if (b.type === "slider") { handleSettingsSliderDrag(vmx, vmy); return; }
      if (boxKey === "close") settingsOpen = false;
      else if (boxKey === "connect") glove.isSensorReady() ? glove.disconnect() : glove.connect();
      else if (boxKey === "calibrate") glove.calibrateFlatHand();
      else if (boxKey === "reverse") glove.toggleReverse();
      else if (boxKey === "inputMode") glove.toggleInputMode();
      else if (boxKey === "mute") audio.toggleMute();
      else if (boxKey === "fullscreen") fullscreen(!fullscreen());
      else if (boxKey === "restart") { settingsOpen = false; startTransition(() => restartGame()); }
      audio.playDialogueAdvance();
      return;
    }
  }
}

function handleSettingsSliderDrag(vmx, vmy) {
  let boxes = art.settingsHitboxes;
  for (let boxKey in boxes) {
    let b = boxes[boxKey];
    if (b.type === "slider" && vmy >= b.y - 10 && vmy <= b.y + b.h + 10 && vmx >= b.x - 10 && vmx <= b.x + b.w + 10) {
      let norm = constrain((vmx - b.x) / b.w, 0, 1);
      if (boxKey === "sensitivity") glove.setSensitivity(map(norm, 0, 1, 0.35, 0.95));
      else if (boxKey === "masterVol") audio.setMasterVolume(norm);
      else if (boxKey === "musicVol") audio.setMusicVolume(norm);
      else if (boxKey === "sfxVol") audio.setSfxVolume(norm);
    }
  }
}

function keyPressed() {
  audio.unlock();
  if (key === "f" || key === "F") { fullscreen(!fullscreen()); return false; }
  if (key === "s" || key === "S" || keyCode === ESCAPE) { settingsOpen = !settingsOpen; audio.playDialogueAdvance(); return false; }
  if (key === " " && !settingsOpen) { handleConfirmAction("keyboard"); return false; }
}

// ----------------------------------------------------------------------------
// WEB SERIAL (USB) CONNECTION
// Same functions as the p5.webserial library: open(), opened(), readUntil(), close().
// Web Serial = Chrome's way for a web page to read a USB device. Chrome shows a
// port picker, so open() must be called from a click (Settings > Connect Arduino).
// async / await = wait for USB data in the background without freezing the game.
// ----------------------------------------------------------------------------
let serialErrorText = "";   // shown in Settings when the USB connection fails

function makeWebSerialPort() {
  return {
    port: null, reader: null, isOpen: false, buffer: "",

    opened() { return this.isOpen; },

    open(baudRate) {
      if (!("serial" in navigator)) { console.warn("Web Serial needs Chrome or Edge."); return; }
      serialErrorText = "";
      this._openAsync(baudRate).catch((err) => {
        let name = (err && err.name) ? err.name : "Error", msg = (err && err.message) ? err.message : String(err);
        console.warn("Serial connection failed: " + name + " - " + msg);
        if (name === "NotFoundError") serialErrorText = "No port chosen. Click Connect Arduino and pick the usbmodem port.";
        else if (name === "SecurityError") serialErrorText = "This page isn't allowed to use USB. Open index.html directly in Chrome.";
        else if (/open/i.test(msg) || name === "NetworkError" || name === "InvalidStateError") serialErrorText = "Port is busy. Close Arduino IDE's Serial Monitor, then Connect again.";
        else serialErrorText = "USB error: " + msg;
        this.isOpen = false;
      });
    },

    async _openAsync(baudRate) {
      this.port = await navigator.serial.requestPort();      // Chrome's port picker
      await this.port.open({ baudRate: baudRate || 9600 });
      this.isOpen = true;
      this.buffer = "";
      this._readLoop();
    },

    async _readLoop() {
      const decoder = new TextDecoder();
      try {
        while (this.port && this.port.readable && this.isOpen) {
          this.reader = this.port.readable.getReader();
          while (true) {
            const { value, done } = await this.reader.read();  // next chunk of USB data
            if (done) break;
            this.buffer += decoder.decode(value);
            if (this.buffer.length > 4000) this.buffer = this.buffer.slice(-1000);
          }
          this.reader.releaseLock();
        }
      } catch (err) {
        // cable unplugged or board reset
      }
      this.isOpen = false;
    },

    // One full line ("0.325,0\n") if one has arrived, otherwise "".
    readUntil(delim) {
      const i = this.buffer.indexOf(delim);
      if (i === -1) return "";
      const line = this.buffer.slice(0, i + delim.length);
      this.buffer = this.buffer.slice(i + delim.length);
      return line;
    },

    async close() {
      this.isOpen = false;
      try { if (this.reader) await this.reader.cancel(); } catch (e) {}
      try { if (this.port) await this.port.close(); } catch (e) {}
    }
  };
}
