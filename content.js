/* Everything you might want to change is in this file.
   Edit the words between the quotes, save, and upload again. */
const CONTENT = {
  name: "Meghana",
  nickname: "Maggi",
  from: "Aryaman",

  // The sunflower stays asleep until this moment (India time).
  // To look before then, add ?peek to the end of the link.
  opensAt: "2026-12-24T00:00:00+05:30",

  // Put pictures in the "photos" folder named 1.jpg, 2.jpg ... 6.jpg
  // Any that are missing show a painting instead. id.jpg is the picture on her ID card.
  photos: [
    { front: "main character",         back: "Every scene is better once you're in it." },
    { front: "this smile, please",     back: "Exhibit A. The jury has no further questions." },
    { front: "caught being cute",      back: "You weren't even trying. That's the unfair part." },
    { front: "sunshine, human size",   back: "Sunflowers get confused when you walk past." },
    { front: "no notes",               back: "Ten out of ten. Would stare again." },
    { front: "the birthday girl",      back: "Today the whole page belongs to you." }
  ],

  // One appears each time she taps a bud in the bouquet.
  reasons: [
    "Your laugh. It should be available as a ringtone.",
    "You make an ordinary day feel like somebody planned it.",
    "You're kind even when nobody is keeping score.",
    "You notice the small things everyone else walks past.",
    "You're strong on days when nobody claps for it. So here: clap, clap, clap.",
    "You have excellent taste. Harry, roses, matcha. Nothing to correct.",
    "You can be soft and unstoppable in the same afternoon.",
    "You don't have to do anything to be special. You just turn up as you."
  ],

  // Lines printed on the birthday bill.
  food: {
    enchiladas:  ["1 enchiladas",              "extra cheese, obviously"],
    pasta:       ["1 truffle tagliatelle",     "shave until you say stop"],
    burrata:     ["1 burrata",                 "you get the first cut"],
    tiramisu:    ["1 tiramisu",                "one spoon, no sharing"],
    cheesecake:  ["1 burnt Basque cheesecake", "the good kind of burnt"],
    croissant:   ["1 pistachio croissant",     "crumbs are allowed today"],
    strawmatcha: ["1 iced strawberry matcha",  "photo first, then sip"],
    matcha:      ["1 hot matcha latte",        "whisked, never rushed"],
    hojicha:     ["1 iced hojicha latte",      "for the walk after"]
  },

  // YouTube video ids (the part after watch?v=)
  // The song that starts when she wakes the sunflower
  startWith: "Sunflower, Vol. 6",
  songs: {
    hindi: [
      ["Khat",       "Navjot Ahuja",               "LUgpPmj6nR8"],
      ["Alfaaz",     "Hamza Malik, Zain Zohaib",   "cQq6iLF66Gc"],
      ["Gehra Hua",  "Arijit Singh, from Dhurandhar", "GX9x62kFsVU"]
    ],
    harry: [
      ["Sunflower, Vol. 6", "Harry Styles", "tUUElxEGo0U"],
      ["Adore You",         "Harry Styles", "iquhBgM-Qv0"],
      ["Golden",            "Harry Styles", "enuYFtMHgfU"]
    ]
  },

  // The locked gift. The code is only a game, not real security: keep private things out of here.
  gift: {
    passcode: "2412",
    hint: "The day the world got its favourite person.",
    hint2: "Four digits. Day first, then month.",
    wrong: ["Nope. Think birthday cake.", "Close your eyes and think of today.", "It's literally your day, Maggi."],
    star: "There are hundreds of stars in this sky. The brightest one is called Maggi now. Scroll up to the top and find it.",
    id: [["Name", "Meghana"], ["Also known as", "Maggi"], ["Born on", "24 December"], ["Occupation", "Human sunshine"], ["Runs on", "Matcha and tiramisu"], ["Valid until", "Forever"]],
    // title, then the small line under it
    coupons: [
      ["You are always right", "Valid today, tomorrow and forever."],
      ["Queen for the day", "Your plans, your playlist, your rules."],
      ["One extra dessert", "Tiramisu counts. So does matcha."]
    ]
  },

  // Shown once the candles are out
  ending: {
    title: "Happy birthday, Maggi",
    text: "Your wish is on its way. The sunflowers heard it too, and every one of them turned to look at you."
  },

  letter: [
    "Today has one job, and it's you.",
    "I hope someone saves you the last slice. I hope your favourite song comes on at exactly the right second. I hope you catch yourself in a mirror and see what the rest of us see: someone bright and warm and impossible to replace.",
    "You don't need to be useful today, or sensible, or on time. Be loud. Eat the tiramisu. Make a wish so big it's a little embarrassing.",
    "You deserve all of it. Not only on the 24th."
  ]
};
