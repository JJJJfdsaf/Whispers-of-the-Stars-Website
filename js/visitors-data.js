// Text copied from the game (sketch.js): star meanings and each villager's Insight for every star.
const GAME_DATA = {
  "stars": [
    {
      "id": "courage",
      "name": "Courage",
      "meaning": "Doing the scary thing anyway",
      "color": "#E09F67",
      "freq": 293.66
    },
    {
      "id": "hope",
      "name": "Hope",
      "meaning": "Believing things can still get better",
      "color": "#E8D08B",
      "freq": 349.23
    },
    {
      "id": "change",
      "name": "Change",
      "meaning": "Letting something new start",
      "color": "#D98EA5",
      "freq": 392
    },
    {
      "id": "reflection",
      "name": "Reflection",
      "meaning": "Being honest with yourself",
      "color": "#9CB4D9",
      "freq": 440
    },
    {
      "id": "connection",
      "name": "Connection",
      "meaning": "Reaching out to someone",
      "color": "#D4A5C9",
      "freq": 523.25
    },
    {
      "id": "balance",
      "name": "Balance",
      "meaning": "Caring for others and for yourself",
      "color": "#9CC2B0",
      "freq": 587.33
    },
    {
      "id": "acceptance",
      "name": "Acceptance",
      "meaning": "Making peace with what you can't change",
      "color": "#C9B8DC",
      "freq": 659.25
    },
    {
      "id": "patience",
      "name": "Patience",
      "meaning": "Giving it more time",
      "color": "#B4A3CF",
      "freq": 880
    }
  ],
  "visitors": [
    {
      "id": "elias",
      "name": "Elias",
      "title": "The Young Traveler",
      "age": 19,
      "question": "Is it selfish to leave the people I love behind?",
      "insights": {
        "courage": "You've already made up your mind, Elias. What scares you is saying it out loud.",
        "hope": "You're not running away from home. You're excited about where you're going, and that's allowed.",
        "change": "You've changed. Even if you stay, you won't be the same kid who used to watch the wagons from the mill wall.",
        "reflection": "You're stuck between two things you love: your family, and the life you want. Neither one is wrong.",
        "connection": "You can't say it at dinner because you love them. You're scared that leaving means losing them.",
        "balance": "You're treating this like you have to pick family or freedom. It doesn't have to be one or the other.",
        "acceptance": "Someone's going to be sad either way. If you go, your mom misses you. If you stay, you miss the sea.",
        "patience": "The ships leave soon and it feels like you're out of time. But you're not ready to say goodbye yet."
      }
    },
    {
      "id": "rowan",
      "name": "Rowan",
      "title": "The Old Gardener",
      "age": 68,
      "question": "If I let myself be happy again, does that mean I've forgotten her?",
      "insights": {
        "courage": "It took guts to come up here tonight. Part of you is already asking if it's okay to feel better.",
        "hope": "Laughing at that robin wasn't a betrayal, Rowan. It just means you're still alive in there.",
        "change": "It's been three years. Whether you're ready or not, things are slowly starting to move again.",
        "reflection": "You're afraid that if it stops hurting so much, you'll start to lose her. So you've been holding on to the hurt.",
        "connection": "Clara isn't only in the sad parts. She's in how you notice birds, and how carefully you handle plants.",
        "balance": "You think you can either miss her or be happy. You can do both in the same day.",
        "acceptance": "Nothing will bring back the way things were. What you're learning now is how to keep loving her after.",
        "patience": "Grief takes as long as it takes. Nobody expects a frozen garden to bloom in a week."
      }
    },
    {
      "id": "iris",
      "name": "Iris",
      "title": "The Forest Artist",
      "age": 23,
      "question": "If nobody likes what I make, should I stop making it?",
      "insights": {
        "courage": "You haven't burned the sketchbook yet. Some part of you is refusing to give up on those creatures.",
        "hope": "Your whole face changed when you talked about the three-eyed fox. You still love this.",
        "change": "You're trying to decide whether to make your art more normal so people like it, or let it get even weirder.",
        "reflection": "That comment hurt so much because you started judging your drawings by what the village thinks is useful.",
        "connection": "You put them up outside the bakery because you hoped someone would stop and say, 'I see it too.'",
        "balance": "You're weighing your art against being practical. You need both, and giving up drawing won't make the rest easier.",
        "acceptance": "Not everyone in a small village is going to get strange art. That doesn't make it bad.",
        "patience": "Your style is still figuring itself out, and you're letting other people judge it before it's even finished."
      }
    },
    {
      "id": "mara",
      "name": "Mara",
      "title": "The Seamstress",
      "age": 46,
      "question": "How do I protect someone who no longer wants my protection?",
      "insights": {
        "courage": "Your hands are shaking because you're trying to do the hardest thing a parent does: let go of someone you love.",
        "hope": "You want Elias to be safe. But keeping him safe by keeping him small isn't really safe for him.",
        "change": "The coats you made for a little boy don't fit a grown man. Him leaving isn't the end of your care. It's what it was for.",
        "reflection": "Hiding his boots wasn't about controlling him. You're scared of how quiet the house will be when he's gone.",
        "connection": "Look at the coat in your lap. Wherever he goes, he'll be wearing something you made.",
        "balance": "You've carried the job of keeping him safe for nineteen years. Holding on tighter now will just push him away.",
        "acceptance": "You can't sew someone to the doorstep. Kids aren't ours to keep. That's the hard part.",
        "patience": "You're already worrying about every storm on the coast road, and he's still asleep down the hall tonight."
      }
    },
    {
      "id": "selene",
      "name": "Selene",
      "title": "The Village Healer",
      "age": 29,
      "question": "Am I a bad person for being tired of helping everyone?",
      "insights": {
        "courage": "Telling me about the woodpile took more honesty than all the smiling you did today. Being worn out isn't being cruel.",
        "hope": "You feel guilty about ten minutes in the cold. A bad person wouldn't. You're just running on empty.",
        "change": "The routine that used to work has turned into a trap. You can't keep giving when nobody gives anything back.",
        "reflection": "Somewhere along the way you started believing you only matter in this village when you're useful.",
        "connection": "You know how everyone in the valley is sleeping. Hardly anyone has asked how you're sleeping.",
        "balance": "Helping with no limits stops being generous. It's just disappearing. Even the fields rest in winter.",
        "acceptance": "You're a person, Selene, not a bottomless well. Being tired doesn't undo a single thing you've done for anyone.",
        "patience": "You've been holding it together for months, telling yourself you'll rest once everyone else is better."
      }
    }
  ]
};
