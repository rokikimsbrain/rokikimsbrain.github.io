(() => {
  "use strict";

  const VIEW_W = 960;
  const VIEW_H = 540;
  const GROUND = 458;
  const GRAVITY = 2200;
  const SAVE_KEY = "monju-the-man-v1";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const frame = document.getElementById("frame");
  const stage = document.getElementById("stage");
  const overlay = document.getElementById("overlay");
  const panel = document.getElementById("panel");
  const titleLayer = document.getElementById("titleLayer");
  const muteBtn = document.getElementById("mute");
  const pauseBtn = document.getElementById("pauseBtn");
  const specialBtn = document.getElementById("specialBtn");

  const LEVELS = [
    {
      id: "plains",
      name: "Level 1 · The Plains",
      tool: "paper",
      toolName: "Paper",
      hint: "Le Rock hates paper.",
      weak: "Weakness: paper",
      sky: ["#8ecaf5", "#d7f3c8"],
      ground: "#67a83d",
      dirt: "#d7b06a",
      width: 4000,
      bossAt: 3180,
      hazard: null,
      arrive: "Other worlds are past this grass. Alba is not going to like that.",
      bossTalk: "I am Da Rock. Paper is a rumor I do not believe.",
      heroTalk: "I believe in paper. Hold still.",
      intro: [
        { who: "Alba", text: "Stay in the plains, Monju. I grew this grass for you. Also for kidnapping reasons." },
        { who: "Monju", text: "I have other worlds to walk. You can visit. You cannot keep me." },
        { who: "Alba", text: "Then meet my knights. And Le Rock Jonson. I hired a rock by accident." },
        { who: "Monju", text: "Paper beats rock. I will find some before Da Rock starts talking." },
      ],
      outro: [
        { who: "Alba", text: "I was trying to be a friend. The knights were too much. I see that now." },
        { who: "Monju", text: "Friends do not hire rocks. The grass was nice, though." },
        { who: "Alba", text: "Take Dodgy Samoge. The goat is hired, hungry, and coming with you." },
        { who: "Dodgy Samoge", text: "I accept the job. I also accept snacks." },
      ],
      props: [
        {
          kind: "alba",
          x: 320,
          lines: [
            { name: "Alba", text: "Stay. The grass gets sad if you leave." },
            { name: "Monju", text: "The grass can write. I am walking." },
          ],
        },
        { kind: "sign", x: 640, text: "PLAINS" },
      ],
      pickups: [
        { kind: "paper", x: 700 },
        { kind: "turkey", x: 1280 },
        { kind: "turkey", x: 2200 },
        { kind: "paper", x: 3360 },
      ],
      enemies: [
        { kind: "knight", x: 1180 },
        { kind: "gremlin", x: 1560 },
        { kind: "knight", x: 1980 },
        { kind: "gremlin", x: 2360 },
        { kind: "knight", x: 2680 },
        { kind: "gremlin", x: 2980 },
      ],
      platforms: [
        { x: 1040, y: 360, w: 170 },
        { x: 1960, y: 348, w: 150 },
      ],
      boss: { kind: "lerock", name: "Le Rock Jonson", hp: 140, chip: 3, weakDmg: 28, touch: 14, speed: 78, w: 86, h: 118 },
    },
    {
      id: "backrooms",
      name: "Level 2 · The Backrooms",
      tool: "soccer",
      toolName: "Soccer ball",
      hint: "Bounce a soccer ball off Larry's head.",
      weak: "Weakness: soccer ball",
      sky: ["#e7d98a", "#f4e7a4"],
      ground: "#8d7344",
      dirt: "#cbb98a",
      width: 4000,
      bossAt: 3180,
      hazard: null,
      arrive: "Yellow walls. No doors. A turkey leg where a turkey leg should not be.",
      bossTalk: "I am Larry the Larry. My smile is the whole hallway.",
      heroTalk: "That smile is a goal. I brought a soccer ball.",
      intro: [
        { who: "Monju", text: "Yellow walls. No doors. A turkey leg on the floor, which is a clue and also dinner." },
        { who: "Larry the Larry", text: "I am Larry the Larry. My smile is my whole head." },
        { who: "Wise Lady", text: "Look to your left. No. Your other left. Your dad is tied up." },
        { who: "Monju", text: "Sussy the Snack Bag just fell out of my pocket. Larry, do not eat my friend." },
      ],
      outro: [
        { who: "Larry the Larry", text: "Cough. The bag was crunchy. I am returning it." },
        { who: "Sussy", text: "I am crumpled, and I am proud." },
        { who: "Billy the Blackbeard", text: "Monju! The knots were decorative and also very tight." },
        { who: "Wise Lady", text: "I planned every hallway. You are welcome. The goat may dance." },
      ],
      props: [
        {
          kind: "doctor",
          x: 980,
          lines: [
            { name: "Dr. O'Rapper", text: "Dr. O'Rapper. Also called Dr. Disappear." },
            { name: "Dr. O'Rapper", text: "Gone." },
          ],
        },
        {
          kind: "wise",
          x: 2920,
          lines: [
            { name: "Wise Lady", text: "Look to your left." },
            { name: "Wise Lady", text: "No. Your other left. That is your dad." },
            { name: "Monju", text: "Dad! I am coming. Larry ate my snack bag." },
          ],
        },
        {
          kind: "dad",
          x: 3480,
          lines: [
            { name: "Billy the Blackbeard", text: "Monju! These knots are decorative and also tight." },
            { name: "Monju", text: "Hold on. First I bounce a ball off that smile." },
          ],
        },
      ],
      pickups: [
        { kind: "soccer", x: 640 },
        { kind: "turkey", x: 1180 },
        { kind: "turkey", x: 1860 },
        { kind: "turkey", x: 2500 },
        { kind: "soccer", x: 3340 },
      ],
      enemies: [
        { kind: "gremlin", x: 1100 },
        { kind: "gremlin", x: 1480 },
        { kind: "grin", x: 1900 },
        { kind: "gremlin", x: 2280 },
        { kind: "grin", x: 2620 },
        { kind: "gremlin", x: 2960 },
      ],
      platforms: [{ x: 1500, y: 370, w: 140 }],
      boss: { kind: "larry", name: "Larry the Larry", hp: 130, chip: 3, weakDmg: 26, touch: 13, speed: 125, w: 74, h: 124 },
    },
    {
      id: "city",
      name: "Level 3 · The City",
      tool: "camera",
      toolName: "Free Suue",
      hint: "Flash Free Suue the Crazy Camera at Swogge.",
      weak: "Weakness: camera flash",
      sky: ["#6f8cae", "#f0c9a0"],
      ground: "#5c6168",
      dirt: "#3e434a",
      width: 4000,
      bossAt: 3180,
      hazard: null,
      arrive: "The city is loud. Someone with a long nose got here first.",
      bossTalk: "The newsstand was already crooked. I only helped.",
      heroTalk: "Free Suue, take the picture. The snout is the proof.",
      intro: [
        { who: "Monju", text: "The city is loud. A long-nosed mouse just wrecked a newsstand and kept walking." },
        { who: "Camper", text: "You! Square! The newsstand is ruined and you were nearby. That is evidence." },
        { who: "Monju", text: "I was walking. Walking is not wrecking." },
        { who: "The paper", text: "Printed already: Mr. Swogge Squiggles. Free Suue the Crazy Camera can prove it." },
      ],
      outro: [
        { who: "Camper", text: "Oh. The photo is a guilty snout. Sorry about the chasing." },
        { who: "Mr. Swogge Squiggles", text: "I was storing turkey legs and cheese. For years. It was a hobby." },
        { who: "Monju", text: "I will take a few and leave the rest. That is polite." },
      ],
      props: [
        { kind: "sign", x: 420, text: "NY" },
        {
          kind: "paperstand",
          x: 880,
          text: "SWOGGE",
          lines: [
            { name: "Newsstand", text: "NEW VILLAIN: MR. SWOGGE SQUIGGLES." },
            { name: "Monju", text: "A long nose and a bad hobby. I need the camera." },
          ],
        },
        {
          kind: "scammer",
          x: 1680,
          lines: [
            { name: "Camper", text: "Official turkey leg. Zero dollars. Trust me." },
            { name: "Monju", text: "If it is a napkin, I am leaving it." },
          ],
        },
      ],
      pickups: [
        { kind: "camera", x: 1120 },
        { kind: "fake", x: 1760 },
        { kind: "turkey", x: 2060 },
        { kind: "cheese", x: 2480 },
        { kind: "turkey", x: 2860 },
        { kind: "camera", x: 3360 },
      ],
      enemies: [
        { kind: "camper", x: 1120 },
        { kind: "gremlin", x: 1520 },
        { kind: "camper", x: 1960 },
        { kind: "camper", x: 2360 },
        { kind: "gremlin", x: 2680 },
        { kind: "camper", x: 3000 },
      ],
      platforms: [
        { x: 1260, y: 352, w: 180 },
        { x: 2140, y: 340, w: 160 },
      ],
      boss: { kind: "swogge", name: "Mr. Swogge Squiggles", hp: 120, chip: 4, weakDmg: 30, touch: 12, speed: 90, w: 130, h: 96 },
    },
    {
      id: "island",
      name: "Level 4 · Cool Island",
      tool: "coconut",
      toolName: "Coconut",
      toolAlways: true,
      hint: "Coconuts stun Lucka's bazooka.",
      weak: "Weakness: coconut",
      sky: ["#79d0f2", "#b7ecff"],
      ground: "#efd39a",
      dirt: "#e7c27a",
      width: 4000,
      bossAt: 3180,
      hazard: null,
      chase: true,
      arrive: "Cool Island. Palms, sand, and nobody offering a tour.",
      bossTalk: "Grill Oven said you were small. My bazooka agrees.",
      heroTalk: "Coconuts first. Then we borrow Sally Dally.",
      intro: [
        { who: "Monju", text: "Cool Island. Palms, sand, and the Buhootie Tribe, who are not giving tours." },
        { who: "Bobby the Backpack", text: "I am Bobby. I have a hole. I am embarrassed." },
        { who: "Nurse Lady", text: "The goat flopped over from hunger. Very dramatically. He will live." },
        { who: "Lucka the Booska", text: "Grill Oven said hello by making me mean. I brought a bazooka." },
      ],
      outro: [
        { who: "Monju", text: "Sally Dally is done fishtailing. The campers got a cloud of sand and an apology." },
        { who: "Bobby the Backpack", text: "Tape. I am patched. I can hold snacks again." },
        { who: "Nurse Lady", text: "The goat lives. Lucka is out of bazooka. For now." },
      ],
      props: [
        {
          kind: "backpack",
          x: 640,
          lines: [
            { name: "Bobby the Backpack", text: "Do not look at the hole. It is a design." },
            { name: "Monju", text: "We will tape you after the bazooka." },
          ],
        },
        {
          kind: "nurse",
          x: 2100,
          lines: [
            { name: "Nurse Lady", text: "The goat will live. Drink is for him. Coconuts are for Lucka." },
            { name: "Dodgy Samoge", text: "I was not flopping. I was resting with commitment." },
            { name: "Monju", text: "Rest later. Lucka is up the beach." },
          ],
        },
      ],
      pickups: [
        { kind: "turkey", x: 1000 },
        { kind: "turkey", x: 1680 },
        { kind: "cheese", x: 2400 },
        { kind: "turkey", x: 2900 },
      ],
      enemies: [
        { kind: "tribe", x: 1100 },
        { kind: "tribe", x: 1500 },
        { kind: "camper", x: 1920 },
        { kind: "tribe", x: 2300 },
        { kind: "tribe", x: 2660 },
        { kind: "camper", x: 2980 },
      ],
      platforms: [
        { x: 1200, y: 368, w: 150 },
        { x: 2500, y: 356, w: 140 },
      ],
      boss: { kind: "lucka", name: "Lucka the Booska", hp: 120, chip: 6, weakDmg: 20, touch: 12, speed: 70, w: 78, h: 116 },
    },
    {
      id: "gym",
      name: "Level 5 · The Gym",
      tool: "weak",
      toolName: "WEAK!",
      toolAlways: true,
      hint: "Punches compliment Muscle Guy. Call him weak.",
      weak: "Weakness: call him weak",
      sky: ["#d9d3c8", "#eee8df"],
      ground: "#c4554a",
      dirt: "#8d4038",
      width: 4000,
      bossAt: 3180,
      hazard: "weight",
      arrive: "The gym smells like effort. Everything here outweighs a marshmallow.",
      bossTalk: "Hit me. A punch is how friends say hello.",
      heroTalk: "Hairy was right. I am not punching. I am using the word.",
      intro: [
        { who: "Monju", text: "The gym smells like effort. Everything here outweighs a marshmallow." },
        { who: "Muscle Guy", text: "I am the door to Home Depot. Please punch me. It is a compliment." },
        { who: "Hairy Styles", text: "Do not punch him. Call him weak. He cannot take that word." },
        { who: "Monju", text: "Weak. I can say that. I will save it for the big guy." },
      ],
      outro: [
        { who: "Muscle Guy", text: "One second of being weak was a lot. I will sit on this bench and think." },
        { who: "Hairy Styles", text: "See? The word did the lifting." },
        { who: "Monju", text: "The exit sign is buzzing. Next stop is Home Depot." },
      ],
      props: [
        {
          kind: "hairy",
          x: 520,
          lines: [
            { name: "Hairy Styles", text: "Call him weak. A punch only makes him happier." },
            { name: "Monju", text: "Got it. Fists are compliments. Words are the weapon." },
          ],
        },
        { kind: "sign", x: 980, text: "GYM" },
      ],
      pickups: [
        { kind: "dumbbell", x: 760 },
        { kind: "turkey", x: 1400 },
        { kind: "dumbbell", x: 2000 },
        { kind: "turkey", x: 2600 },
      ],
      enemies: [
        { kind: "lifter", x: 1200 },
        { kind: "lifter", x: 1680 },
        { kind: "gremlin", x: 2100 },
        { kind: "lifter", x: 2520 },
        { kind: "lifter", x: 2940 },
      ],
      platforms: [
        { x: 1100, y: 366, w: 200 },
        { x: 2300, y: 350, w: 180 },
      ],
      boss: { kind: "muscle", name: "Muscle Guy", hp: 130, chip: 0, weakDmg: 26, touch: 16, speed: 68, w: 92, h: 136 },
    },
    {
      id: "depot",
      name: "Level 6 · Home Depot",
      tool: "grenade",
      toolName: "Ariana Grenade",
      hint: "Ariana Grenades put out Grill Oven.",
      weak: "Weakness: Ariana Grenade",
      sky: ["#f3a04a", "#ffd7a8"],
      ground: "#b9b4ae",
      dirt: "#8e8984",
      width: 4000,
      bossAt: 3180,
      hazard: "box",
      arrive: "Home Depot. Tall shelves. One aisle that should not be on fire.",
      bossTalk: "I am Grill Oven. Sharp teeth. Real flames. Aisle six is preheating.",
      heroTalk: "A marshmallow fist is not a fire plan. Ariana Grenades are.",
      intro: [
        { who: "Monju", text: "Home Depot. Tall shelves. One aisle that should not be on fire." },
        { who: "Grill Oven", text: "I am the last villain. Sharp teeth. Real flames. A very bad appliance." },
        { who: "Monju", text: "A marshmallow fist is not a fire plan. I need Ariana Grenades." },
        { who: "Dodgy Samoge", text: "I will wait by the cart. I am a snack, and this aisle knows it." },
      ],
      outro: [
        { who: "Grill Oven", text: "Click. I am off. I hate being off." },
        { who: "Monju", text: "The sprinklers remembered their job. I still fit in a shopping cart." },
        { who: "Dodgy Samoge", text: "And you are still the man. I would like a snack from aisle six." },
      ],
      props: [
        {
          kind: "sign",
          x: 460,
          text: "AISLE 6",
          lines: [{ name: "Monju", text: "Aisle six. If it is glowing, that is Grill Oven." }],
        },
        {
          kind: "sign",
          x: 1600,
          text: "TOOLS",
          lines: [{ name: "Monju", text: "Tools. Grenades count. My fists do not." }],
        },
      ],
      pickups: [
        { kind: "grenade", x: 720 },
        { kind: "turkey", x: 1100 },
        { kind: "grenade", x: 1560 },
        { kind: "turkey", x: 2040 },
        { kind: "grenade", x: 2480 },
        { kind: "cheese", x: 2860 },
        { kind: "grenade", x: 3380 },
      ],
      enemies: [
        { kind: "gremlin", x: 1100 },
        { kind: "camper", x: 1520 },
        { kind: "gremlin", x: 1960 },
        { kind: "camper", x: 2360 },
        { kind: "gremlin", x: 2700 },
        { kind: "camper", x: 3020 },
      ],
      platforms: [
        { x: 900, y: 340, w: 210 },
        { x: 1800, y: 318, w: 190 },
        { x: 2580, y: 348, w: 170 },
      ],
      boss: { kind: "grill", name: "Grill Oven", hp: 150, chip: 4, weakDmg: 28, touch: 15, speed: 62, w: 108, h: 120 },
    },
  ];

  const MINIONS = {
    knight: { hp: 26, touch: 8, speed: 70, w: 46, h: 78, sight: 380, patrol: 90 },
    gremlin: { hp: 16, touch: 7, speed: 115, w: 36, h: 46, sight: 340, patrol: 70 },
    grin: { hp: 20, touch: 8, speed: 100, w: 40, h: 58, sight: 400, patrol: 80 },
    camper: { hp: 28, touch: 9, speed: 85, w: 44, h: 76, sight: 420, patrol: 100 },
    tribe: { hp: 24, touch: 9, speed: 95, w: 44, h: 78, sight: 400, patrol: 80 },
    lifter: { hp: 32, touch: 10, speed: 60, w: 52, h: 88, sight: 360, patrol: 70 },
  };

  const INK = "#241c16";
  let save = loadSave();
  let muted = false;
  let buttonsChoice = null;
  const autoButtons = () => window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 900;
  let buttonsOn = autoButtons();
  let mode = "title";
  let pausedFrom = "play";
  let levelIndex = 0;
  let level = LEVELS[0];
  let time = 0;
  let cam = 0;
  let shake = 0;
  let hitstop = 0;
  let flash = 0;
  let toastText = "";
  let toastT = 0;
  let talk = null;
  let talkQ = [];
  let heard = {};
  let bannerT = 0;
  let winWait = 0;
  let boss = null;
  let bossOn = false;
  let arenaLeft = 0;
  let player = null;
  let goat = null;
  let enemies = [];
  let pickups = [];
  let props = [];
  let hazards = [];
  let puddles = [];
  let shots = [];
  let parts = [];
  let floaters = [];
  let hazardT = 1;
  let toolOn = false;
  let ammo = 0;
  let punchBuff = 0;
  let crateT = 0;
  let didChase = false;
  let chase = null;
  let story = { pages: [], i: 0, then: null, kicker: "" };
  let resetArmed = false;
  let trip = null;
  let pendingArrival = "";
  let musicBeat = 0;
  let musicAcc = 0;

  const held = {};
  const edge = {};

  function loadSave() {
    try {
      const data = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
      if (!data) return { unlocked: 1, goat: false };
      return {
        unlocked: Math.max(1, Math.min(LEVELS.length + 1, data.unlocked || 1)),
        goat: !!data.goat,
      };
    } catch {
      return { unlocked: 1, goat: false };
    }
  }

  function writeSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ unlocked: save.unlocked, goat: save.goat }));
    } catch {
      /* private browsing can block storage; the game still runs */
    }
  }

  function toast(text, seconds) {
    toastText = text;
    toastT = seconds || 2.4;
  }

  function say(name, text, anchor) {
    const line = { name, text, anchor, life: Math.min(5.4, 2.3 + text.length * 0.045) };
    if (!talk) talk = line;
    else talkQ.push(line);
  }

  function sayNow(name, text, anchor) {
    talkQ.length = 0;
    talk = { name, text, anchor, life: Math.min(5.4, 2.3 + text.length * 0.045) };
  }

  function updateTalk(dt) {
    if (!talk) return;
    talk.life -= dt;
    if (talk.life <= 0) talk = talkQ.shift() || null;
  }

  const GOAT_QUIPS = {
    backrooms: [
      "These walls are the color of old cheese.",
      "I am hired, and I am lost.",
      "Your dad is this way. I can smell beard.",
    ],
    city: [
      "I did not wreck the newsstand. Hooves are innocent.",
      "The campers are very confident.",
      "Long nose ahead. I can tell.",
    ],
    island: [
      "Sand is a trap for hooves.",
      "I flopped earlier. It was art.",
      "A bazooka is not a tour.",
    ],
    gym: [
      "Do not call me weak. I am a professional goat.",
      "Everything here is heavier than us.",
      "I could eat a dumbbell. I will not.",
    ],
    depot: [
      "This aisle is warm.",
      "I would like a snack that is not on fire.",
      "You are still the man. I checked.",
    ],
  };

  const PICKUP_LINES = {
    paper: ["Monju", "Paper. Da Rock is going to hate this."],
    soccer: ["Monju", "Soccer ball. Larry's head is the goal."],
    camera: ["Monju", "Free Suue. Hold still, guilty snout."],
    coconut: ["Monju", "Coconut. Lucka's bazooka takes a nap."],
    dumbbell: ["Monju", "Dodo Dumbbells. Muscle Guy is not getting these."],
    grenade: ["Monju", "Ariana Grenade. For an oven with teeth."],
    turkey: ["Monju", "Turkey leg. Even a marshmallow gets hungry."],
    cheese: ["Monju", "Cheese. Pocket sized."],
    fake: ["Monju", "A napkin. The zero-dollar special."],
  };

  let actx;
  let master;
  let musicBus;
  function setMix() {
    if (master) master.gain.value = muted ? 0 : 0.32;
    if (musicBus) musicBus.gain.value = muted ? 0 : 0.72;
  }
  function audio() {
    if (!actx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      actx = new Ctx();
      master = actx.createGain();
      master.connect(actx.destination);
      musicBus = actx.createGain();
      const warm = actx.createBiquadFilter();
      warm.type = "lowpass";
      warm.frequency.value = 2200;
      warm.Q.value = 0.5;
      musicBus.connect(warm);
      warm.connect(actx.destination);
      setMix();
    }
    if (actx.state === "suspended") actx.resume();
    return actx;
  }

  function beep(freq, dur, type, vol, slide) {
    const ac = audio();
    if (!ac || muted) return;
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.type = type || "square";
    o.frequency.setValueAtTime(Math.max(40, freq), ac.currentTime);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, slide), ac.currentTime + dur);
    g.gain.setValueAtTime(vol, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
    o.connect(g);
    g.connect(master);
    o.start();
    o.stop(ac.currentTime + dur + 0.02);
  }

  const SONGS = {
    title: {
      id: "title",
      bpm: 112,
      voices: [
        {
          wave: "triangle",
          vol: 0.34,
          hold: 0.86,
          notes: [72, 76, 79, 76, 79, 81, 79, 76, 69, 72, 76, 72, 74, 76, 74, 71, 65, 69, 72, 69, 67, 71, 74, 71, 72, 67, 76, 74, 72, 0, 0, 0],
        },
        {
          wave: "square",
          vol: 0.1,
          hold: 0.45,
          notes: [48, 0, 55, 0, 48, 0, 55, 0, 57, 0, 52, 0, 57, 0, 52, 0, 53, 0, 48, 0, 55, 0, 50, 0, 48, 0, 55, 0, 48, 0, 0, 0],
        },
      ],
    },
    plains: {
      id: "plains",
      bpm: 92,
      voices: [
        {
          wave: "sine",
          vol: 0.4,
          hold: 0.92,
          notes: [67, 71, 74, 71, 74, 76, 74, 71, 69, 72, 76, 72, 71, 74, 79, 74, 67, 71, 74, 79, 76, 74, 71, 67, 69, 71, 69, 66, 67, 0, 0, 0],
        },
        {
          wave: "triangle",
          vol: 0.16,
          hold: 0.7,
          notes: [43, 0, 50, 0, 43, 0, 50, 0, 48, 0, 43, 0, 50, 0, 45, 0, 43, 0, 50, 0, 40, 0, 47, 0, 43, 0, 50, 0, 43, 0, 0, 0],
        },
      ],
    },
    backrooms: {
      id: "backrooms",
      bpm: 72,
      voices: [
        {
          wave: "square",
          vol: 0.16,
          hold: 1.05,
          notes: [62, 0, 65, 0, 69, 0, 65, 0, 68, 0, 67, 0, 65, 0, 62, 0, 60, 0, 63, 0, 67, 0, 63, 0, 62, 0, 58, 0, 57, 0, 62, 0],
        },
        {
          wave: "sawtooth",
          vol: 0.07,
          hold: 1.1,
          notes: [38, 0, 38, 0, 38, 0, 45, 0, 41, 0, 41, 0, 38, 0, 38, 0, 36, 0, 36, 0, 43, 0, 43, 0, 38, 0, 34, 0, 38, 0, 0, 0],
        },
      ],
    },
    city: {
      id: "city",
      bpm: 124,
      voices: [
        {
          wave: "square",
          vol: 0.18,
          hold: 0.55,
          notes: [72, 0, 75, 77, 0, 79, 0, 77, 75, 0, 72, 75, 77, 0, 0, 72, 70, 0, 72, 74, 75, 0, 74, 72, 70, 72, 0, 67, 65, 0, 0, 0],
        },
        {
          wave: "square",
          vol: 0.1,
          hold: 0.4,
          notes: [53, 0, 57, 0, 60, 0, 57, 0, 58, 0, 55, 0, 53, 0, 48, 0, 46, 0, 53, 0, 55, 0, 43, 0, 41, 0, 48, 0, 53, 0, 0, 0],
        },
      ],
      hat: [0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0],
    },
    island: {
      id: "island",
      bpm: 102,
      voices: [
        {
          wave: "triangle",
          vol: 0.34,
          hold: 0.8,
          notes: [76, 79, 81, 79, 84, 81, 79, 76, 74, 77, 79, 77, 76, 74, 72, 71, 72, 76, 79, 76, 81, 79, 76, 74, 72, 74, 76, 79, 81, 79, 76, 72],
        },
        {
          wave: "sine",
          vol: 0.2,
          hold: 0.55,
          notes: [0, 48, 0, 55, 0, 48, 0, 55, 0, 53, 0, 60, 0, 53, 0, 48, 0, 43, 0, 50, 0, 45, 0, 52, 0, 48, 0, 55, 0, 48, 0, 0],
        },
      ],
      hat: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0],
      hatVol: 0.035,
    },
    gym: {
      id: "gym",
      bpm: 140,
      voices: [
        {
          wave: "sawtooth",
          vol: 0.13,
          hold: 0.42,
          notes: [57, 60, 64, 69, 67, 64, 60, 57, 53, 57, 60, 65, 64, 60, 57, 55, 57, 60, 64, 67, 69, 67, 64, 60, 62, 65, 69, 72, 69, 64, 60, 57],
        },
        {
          wave: "square",
          vol: 0.11,
          hold: 0.35,
          notes: [45, 45, 45, 45, 40, 40, 40, 40, 41, 41, 41, 41, 40, 40, 40, 40, 45, 45, 40, 40, 41, 41, 40, 40, 38, 38, 45, 45, 40, 40, 45, 45],
        },
      ],
      kick: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
    },
    depot: {
      id: "depot",
      bpm: 108,
      voices: [
        {
          wave: "square",
          vol: 0.17,
          hold: 0.28,
          notes: [64, 67, 70, 69, 67, 64, 62, 64, 65, 68, 72, 70, 69, 67, 65, 64, 64, 0, 70, 0, 69, 67, 0, 64, 62, 65, 69, 67, 64, 0, 0, 0],
        },
        {
          wave: "square",
          vol: 0.1,
          hold: 0.3,
          notes: [40, 0, 40, 0, 46, 0, 40, 0, 41, 0, 48, 0, 46, 0, 41, 0, 40, 0, 0, 46, 40, 0, 35, 0, 40, 0, 40, 0, 40, 0, 0, 0],
        },
      ],
      kick: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      hat: [0, 0, 1, 1, 0, 1, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0],
    },
    chase: {
      id: "chase",
      bpm: 164,
      voices: [
        {
          wave: "sawtooth",
          vol: 0.14,
          hold: 0.4,
          notes: [67, 70, 74, 77, 79, 77, 74, 70, 69, 72, 76, 79, 81, 79, 76, 72, 70, 74, 77, 79, 81, 79, 77, 74, 72, 75, 79, 82, 81, 79, 77, 74],
        },
        {
          wave: "square",
          vol: 0.12,
          hold: 0.32,
          notes: [43, 43, 50, 38, 43, 43, 50, 38, 45, 45, 52, 40, 45, 45, 52, 48, 46, 46, 53, 41, 43, 43, 50, 38, 48, 48, 55, 43, 50, 50, 43, 43],
        },
      ],
      kick: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
      hat: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    },
  };

  let musicId = "";

  function currentSong() {
    if (muted) return null;
    if (mode === "chase" || mode === "chaseover") return SONGS.chase;
    if (mode === "play" || mode === "over") return SONGS[level.id] || SONGS.plains;
    if (mode === "pause") return null;
    if (
      mode === "title" ||
      mode === "story" ||
      mode === "ending" ||
      mode === "how" ||
      mode === "levels" ||
      mode === "sketch"
    ) {
      return SONGS.title;
    }
    return null;
  }

  function tone(freq, dur, type, vol) {
    const ac = audio();
    if (!ac || muted || !musicBus) return;
    const o = ac.createOscillator();
    const g = ac.createGain();
    const now = ac.currentTime;
    o.type = type || "triangle";
    o.frequency.setValueAtTime(Math.max(40, freq), now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.05, dur));
    o.connect(g);
    g.connect(musicBus);
    o.start(now);
    o.stop(now + dur + 0.03);
  }

  function kick(vol) {
    const ac = audio();
    if (!ac || muted || !musicBus) return;
    const o = ac.createOscillator();
    const g = ac.createGain();
    const now = ac.currentTime;
    o.type = "sine";
    o.frequency.setValueAtTime(160, now);
    o.frequency.exponentialRampToValueAtTime(46, now + 0.12);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    o.connect(g);
    g.connect(musicBus);
    o.start(now);
    o.stop(now + 0.16);
  }

  function hat(vol) {
    const ac = audio();
    if (!ac || muted || !musicBus) return;
    const len = Math.max(1, Math.floor(ac.sampleRate * 0.045));
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource();
    src.buffer = buf;
    const filter = ac.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 4200;
    const g = ac.createGain();
    const now = ac.currentTime;
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
    src.connect(filter);
    filter.connect(g);
    g.connect(musicBus);
    src.start(now);
  }

  function updateMusic(dt) {
    const song = currentSong();
    if (!song || !actx) {
      musicAcc = 0;
      return;
    }
    if (song.id !== musicId) {
      musicId = song.id;
      musicBeat = 0;
      musicAcc = 0;
    }
    const step = 60 / song.bpm / 2;
    const length = song.voices[0].notes.length;
    musicAcc += dt;
    let guard = 0;
    while (musicAcc >= step && guard < 4) {
      musicAcc -= step;
      guard += 1;
      const i = musicBeat % length;
      musicBeat += 1;
      for (const voice of song.voices) {
        const note = voice.notes[i];
        if (!note) continue;
        tone(440 * 2 ** ((note - 69) / 12), step * (voice.hold || 0.8), voice.wave, voice.vol);
      }
      if (song.kick && song.kick[i]) kick(song.kickVol || 0.24);
      if (song.hat && song.hat[i]) hat(song.hatVol || 0.06);
    }
  }

  function setHeld(code, down) {
    if (down && !held[code]) edge[code] = true;
    held[code] = down;
    if (!down) held[code] = false;
  }

  function downMove() {
    let move = 0;
    if (held.ArrowLeft || held.KeyA || held.left) move -= 1;
    if (held.ArrowRight || held.KeyD || held.right) move += 1;
    return move;
  }

  function pressedJump() {
    return edge.Space || edge.ArrowUp || edge.KeyW || edge.jump;
  }
  function pressedPunch() {
    return edge.KeyZ || edge.KeyJ || edge.punch;
  }
  function pressedSpecial() {
    return edge.KeyX || edge.KeyK || edge.ShiftLeft || edge.special;
  }
  function pressedConfirm() {
    return edge.Enter;
  }
  function pressedPause() {
    return edge.KeyP || edge.Escape;
  }
  function clearEdges() {
    for (const key of Object.keys(edge)) edge[key] = false;
  }

  function syncChrome() {
    stage.dataset.mode = mode;
    frame.classList.toggle("show-pad", buttonsOn && (mode === "play" || mode === "chase"));
    pauseBtn.hidden = !(mode === "play" || mode === "chase");
    muteBtn.textContent = muted ? "×" : "♪";
    muteBtn.setAttribute("aria-label", muted ? "Unmute" : "Mute");
    if (mode === "play" || mode === "chase") {
      const name = level.tool === "grenade" ? `${level.toolName} ${ammo}` : level.toolName;
      specialBtn.textContent = name;
      specialBtn.classList.toggle("ready", toolOn && (level.tool !== "grenade" || ammo > 0));
    }
  }

  function showOverlay(kind) {
    overlay.classList.add("show");
    overlay.classList.toggle("ending", kind === "ending");
    overlay.classList.toggle("how", kind === "how");
    overlay.classList.toggle("levels", kind === "levels");
    overlay.classList.toggle("sketch", kind === "sketch");
  }

  function hideOverlay() {
    overlay.classList.remove("show", "ending", "how", "levels", "sketch", "arrive");
    panel.innerHTML = "";
  }

  function render() {
    syncChrome();
    const arrival = pendingArrival;
    pendingArrival = "";
    if (mode === "play" || mode === "chase") {
      titleLayer.hidden = true;
      hideOverlay();
      if (document.activeElement && panel.contains(document.activeElement)) document.activeElement.blur();
      return;
    }
    if (mode === "title") {
      hideOverlay();
      titleLayer.hidden = false;
      paintTitle();
      const play = titleLayer.querySelector(".door.primary");
      if (play) play.focus();
      return;
    }
    titleLayer.hidden = true;
    titleLayer.classList.remove("leaving");
    showOverlay(mode);
    overlay.dataset.arrived = arrival || "";
    overlay.classList.toggle("arrive", Boolean(arrival));
    resetArmed = mode === "levels" ? resetArmed : false;
    if (mode === "how") panel.innerHTML = howHtml();
    else if (mode === "levels") panel.innerHTML = levelsHtml();
    else if (mode === "sketch") panel.innerHTML = sketchHtml();
    else if (mode === "story") panel.innerHTML = storyHtml();
    else if (mode === "pause") panel.innerHTML = pauseHtml();
    else if (mode === "over") panel.innerHTML = overHtml();
    else if (mode === "chaseover") panel.innerHTML = chaseOverHtml();
    else if (mode === "ending") panel.innerHTML = endingHtml();
    const focus = panel.querySelector("button.primary") || panel.querySelector("button");
    if (focus) focus.focus();
  }

  function wordBounce(text) {
    return [...text].map((ch, i) => {
      const delay = (i * 0.08).toFixed(2);
      if (ch === " ") return `<span class="gap" style="animation-delay:${delay}s"></span>`;
      return `<span style="animation-delay:${delay}s">${ch}</span>`;
    }).join("");
  }

  function paintTitle() {
    const playAct = save.unlocked > 1 ? "continue" : "start";
    const playLabel = save.unlocked > 1 ? "Continue" : "Play";
    titleLayer.innerHTML = `
      <div class="title-copy">
        <h1>${wordBounce("MONJU")}<br />${wordBounce("THE MAN")}</h1>
        <p class="sub">Fighting Evolution</p>
        <p class="worlds">Plains · Backrooms · City · Cool Island · Gym · Home Depot</p>
      </div>
      <div class="doors">
        <button type="button" class="door door-play primary" data-act="${playAct}">
          <span class="door-icon"><span class="marsh"></span></span>
          <span>${playLabel}</span>
        </button>
        <button type="button" class="door" data-act="levels">
          <span class="door-icon"><span class="map-ico"></span></span>
          <span>Levels</span>
        </button>
        <button type="button" class="door" data-act="how">
          <span class="door-icon"><span class="key-ico"></span></span>
          <span>How to play</span>
        </button>
        <button type="button" class="door" data-act="sketch">
          <span class="door-icon"><span class="page-ico"></span></span>
          <span>Sketchbook</span>
        </button>
      </div>`;
  }

  const DOOR_X = { start: 0.14, continue: 0.14, levels: 0.38, how: 0.62, sketch: 0.84 };

  function titleMonjuX() {
    if (trip) {
      const p = Math.min(1, trip.t / trip.dur);
      const ease = 1 - (1 - p) ** 3;
      return trip.from + (trip.to - trip.from) * ease;
    }
    return 210 + Math.sin(time * 0.85) * 48;
  }

  function depart(act, arg) {
    if (trip || mode !== "title") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    trip = {
      act,
      arg,
      t: 0,
      dur: reduce ? 0.05 : 0.82,
      from: titleMonjuX(),
      to: (DOOR_X[act] || 0.5) * VIEW_W,
    };
    titleLayer.classList.add("leaving");
    const chosen = titleLayer.querySelector(`[data-act="${act}"]`);
    if (chosen) chosen.classList.add("chosen");
    beep(520, 0.1, "square", 0.05, 780);
  }

  function updateTitle(dt) {
    if (!trip) return;
    trip.t += dt;
    if (trip.t < trip.dur) return;
    const { act, arg } = trip;
    trip = null;
    pendingArrival = act;
    onAction(act, arg, true);
  }

  function keyCap(label, hint, hot, delay, tilt, extra) {
    const kind = `${hot ? " hot" : ""}${extra ? ` ${extra}` : ""}`;
    return `<span class="key${kind}" style="--tilt:${tilt}deg;--d:${delay}s"><b>${label}</b>${hint ? `<small>${hint}</small>` : ""}</span>`;
  }

  function howHtml() {
    return `
      <h2>How to play</h2>
      <div class="kb-wrap">
        <div class="kb-board" aria-hidden="true">
          <div class="kb-row">
            ${keyCap("Q", "", false, 0, -2)}
            ${keyCap("W", "jump", true, 0.9, 1)}
            ${keyCap("E", "", false, 0, -1)}
            ${keyCap("R", "", false, 0, 2)}
          </div>
          <div class="kb-row">
            ${keyCap("A", "left", true, 0, -2)}
            ${keyCap("S", "", false, 0, 1)}
            ${keyCap("D", "right", true, 0.35, -1)}
            ${keyCap("F", "", false, 0, 2)}
          </div>
          <div class="kb-row">
            ${keyCap("Z", "punch", true, 1.9, -2)}
            ${keyCap("X", "special", true, 2.45, 1)}
            ${keyCap("C", "", false, 0, -1)}
          </div>
          <div class="kb-row">${keyCap("space", "jump", true, 1.35, 0, "space")}</div>
        </div>
        <div class="kb-arrows" aria-hidden="true">
          <div class="arrow-cluster">
            ${keyCap("↑", "jump", true, 0.9, 1)}
            <div class="arrow-row">
              ${keyCap("←", "left", true, 0, -2)}
              ${keyCap("↓", "", false, 0, 1)}
              ${keyCap("→", "right", true, 0.35, 2)}
            </div>
          </div>
        </div>
      </div>
      <p class="story">Yellow keys are the ones Monju listens to. They take turns pressing so you can watch the move.</p>
      <p>Each world hides the thing its boss cannot stand. Paper, a soccer ball, a camera flash, a coconut, the word weak, a grenade.</p>
      <p class="fine">On a phone, Jump, Punch, and Special sit under the picture. Progress saves in this browser.</p>
      <div class="row">
        <button type="button" class="kid" data-act="buttons">${buttonsOn ? "Hide buttons" : "Show buttons"}</button>
        <button type="button" class="kid primary" data-act="back">Back</button>
      </div>`;
  }

  function levelsHtml() {
    const buttons = LEVELS.map((lv, i) => {
      const open = i < save.unlocked;
      return `<button type="button" class="kid${i === 0 ? " primary" : ""}" data-act="level" data-arg="${i}" ${open ? "" : "disabled"}>${open ? lv.name : "Locked"}</button>`;
    }).join("");
    const reset = resetArmed
      ? `<button type="button" class="kid small" data-act="reset-yes">Erase save</button>
         <button type="button" class="kid small" data-act="reset-no">Keep save</button>`
      : `<button type="button" class="kid small" data-act="reset">Reset progress</button>`;
    return `
      <h2>Worlds</h2>
      <div class="grid">${buttons}</div>
      <p class="fine">Cleared worlds stay open on this browser.</p>
      <div class="row">${reset}<button type="button" class="kid" data-act="back">Back</button></div>`;
  }

  function sketchHtml() {
    return `
      <h2>Sketchbook</h2>
      <p>The cast, the bosses, and the map this game is built from.</p>
      <img class="sketch" src="art/title-sketch.jpg" alt="Drawing of the title Monju the Man, fighting evolution" />
      <img class="sketch" src="art/side-characters.jpg" alt="Drawing of side characters, including Wise Lady, Alba, and Da Rock" />
      <img class="sketch" src="art/bosses.jpg" alt="Drawing of bosses and their weaknesses" />
      <img class="sketch" src="art/levels.jpg" alt="Drawing of the level map, from the plains to Home Depot" />
      <div class="row"><button type="button" class="kid primary" data-act="back">Back</button></div>`;
  }

  function storyHtml() {
    const page = story.pages[story.i] || "";
    const who = page.who || "";
    const text = page.text || page;
    return `
      <p class="kicker">${story.kicker || ""}</p>
      ${who ? `<p class="speaker">${who}</p>` : ""}
      <p class="story">${text}</p>
      <p class="fine">${story.i + 1} / ${story.pages.length}</p>
      <div class="row"><button type="button" class="kid primary" data-act="next">${story.i + 1 === story.pages.length ? "Go" : "Next"}</button></div>`;
  }

  function pauseHtml() {
    const which = pausedFrom === "chase" ? "Sally Dally is idling." : level.name;
    return `
      <h2>Paused</h2>
      <p>${which}</p>
      <div class="row">
        <button type="button" class="kid primary" data-act="resume">Resume</button>
        <button type="button" class="kid" data-act="buttons">${buttonsOn ? "Hide buttons" : "Show buttons"}</button>
        <button type="button" class="kid" data-act="retry">${pausedFrom === "chase" ? "Retry chase" : "Retry level"}</button>
        <button type="button" class="kid" data-act="title">Title</button>
      </div>`;
  }

  function overHtml() {
    return `
      <h2>Monju sat down.</h2>
      <p class="story">Turkey legs exist for this exact reason.</p>
      <div class="row">
        <button type="button" class="kid primary" data-act="retry">Retry</button>
        <button type="button" class="kid" data-act="title">Title</button>
      </div>`;
  }

  function chaseOverHtml() {
    return `
      <h2>Sally Dally stalled.</h2>
      <p class="story">The campers are still back there. The car would like another try.</p>
      <div class="row">
        <button type="button" class="kid primary" data-act="retry-chase">Drive again</button>
        <button type="button" class="kid" data-act="title">Title</button>
      </div>`;
  }

  function endingHtml() {
    return `
      <p class="kicker">Parking lot · Home Depot</p>
      <h2>Fighting Evolution complete</h2>
      <p>Monju, Dodgy Samoge, Dad, Alba, the Wise Lady, Sussy, and Sally Dally. The grill is off. The goat is still hungry.</p>
      <div class="row">
        <button type="button" class="kid primary" data-act="again">Play again</button>
        <button type="button" class="kid" data-act="levels">Levels</button>
      </div>`;
  }

  function onAction(act, arg, immediate) {
    audio();
    const fromTitle = mode === "title" && ["start", "continue", "levels", "how", "sketch"].includes(act);
    if (!immediate && fromTitle) {
      depart(act, arg);
      return;
    }
    if (act === "start") beginLevel(0);
    else if (act === "continue") beginLevel(Math.min(LEVELS.length, save.unlocked) - 1);
    else if (act === "level") beginLevel(Number(arg));
    else if (act === "how") { mode = "how"; render(); }
    else if (act === "sketch") { mode = "sketch"; render(); }
    else if (act === "levels") { mode = "levels"; render(); }
    else if (act === "back" || act === "title") { mode = "title"; render(); }
    else if (act === "buttons") {
      buttonsOn = !buttonsOn;
      buttonsChoice = buttonsOn;
      render();
    }
    else if (act === "next") advanceStory();
    else if (act === "resume") { mode = pausedFrom; render(); }
    else if (act === "retry") {
      if (pausedFrom === "chase" && mode === "pause") startChase();
      else startLevel(levelIndex);
    }
    else if (act === "retry-chase") startChase();
    else if (act === "again") beginLevel(0);
    else if (act === "reset") { resetArmed = true; render(); }
    else if (act === "reset-no") { resetArmed = false; render(); }
    else if (act === "reset-yes") {
      save = { unlocked: 1, goat: false };
      writeSave();
      resetArmed = false;
      mode = "title";
      render();
    }
  }

  function beginLevel(index) {
    const lv = LEVELS[index];
    levelIndex = index;
    showStory(lv.intro, () => startLevel(index), lv.name);
  }

  function showStory(pages, then, kicker) {
    mode = "story";
    story = { pages, i: 0, then, kicker: kicker || "" };
    render();
  }

  function advanceStory() {
    story.i += 1;
    if (story.i >= story.pages.length) {
      const then = story.then;
      story.then = null;
      if (then) then();
      else { mode = "title"; render(); }
    } else render();
  }

  function makePlayer() {
    return {
      x: 120,
      y: GROUND,
      vx: 0,
      vy: 0,
      w: 40,
      h: 74,
      facing: 1,
      hp: 100,
      maxHp: 100,
      grounded: true,
      coyote: 0,
      jumpBuf: 0,
      inv: 1.6,
      knock: 0,
      punch: 0,
      punchCd: 0,
      specialCd: 0,
      punchHit: false,
      squash: 0,
      alive: true,
    };
  }

  function startLevel(index) {
    levelIndex = index;
    level = LEVELS[index];
    player = makePlayer();
    goat = { x: 40, y: GROUND, hop: 0, cd: 0, chat: 7, quip: 0 };
    enemies = level.enemies.map((e) => makeEnemy(e));
    pickups = level.pickups.map((p) => makePickup(p));
    props = level.props.map((p) => ({ ...p, said: false, alpha: 1 }));
    hazards = [];
    puddles = [];
    shots = [];
    parts = [];
    floaters = [];
    boss = null;
    bossOn = false;
    arenaLeft = 0;
    winWait = 0;
    hazardT = 1.2;
    toolOn = !!level.toolAlways;
    ammo = 0;
    punchBuff = 0;
    crateT = 0;
    talk = null;
    talkQ = [];
    heard = {};
    didChase = false;
    cam = 0;
    shake = 0;
    bannerT = 0;
    mode = "play";
    pausedFrom = "play";
    if (index === 0) toast("Arrows move. Space jumps. Z punches. X is the special.", 4.2);
    if (level.arrive) say("Monju", level.arrive, { kind: "player" });
    render();
  }

  function makeEnemy(data) {
    const base = MINIONS[data.kind];
    return {
      ...base,
      kind: data.kind,
      x: data.x,
      y: GROUND,
      vx: 0,
      vy: 0,
      facing: -1,
      origin: data.x,
      maxHp: base.hp,
      grounded: true,
      inv: 0,
      stun: 0,
      alive: true,
      boss: false,
      phase: "idle",
      cd: 0.6 + Math.random(),
      t: Math.random() * 5,
    };
  }

  function makePickup(data) {
    return { kind: data.kind, x: data.x, y: GROUND, w: 30, h: 30, got: false, bob: Math.random() * 6 };
  }

  function spawnBoss() {
    const b = level.boss;
    boss = {
      ...b,
      maxHp: b.hp,
      x: level.width - 250,
      y: GROUND,
      vx: 0,
      vy: 0,
      facing: -1,
      grounded: true,
      inv: 0,
      stun: 0,
      alive: true,
      boss: true,
      phase: "idle",
      cd: 1,
      t: 0,
      wind: 0,
    };
    bossOn = true;
    arenaLeft = level.bossAt - 30;
    enemies = [];
    hazards = [];
    bannerT = 2.8;
    beep(180, 0.3, "sawtooth", 0.06, 90);
    if (level.bossTalk) sayNow(level.boss.name, level.bossTalk, { kind: "boss" });
    if (level.heroTalk) say("Monju", level.heroTalk, { kind: "player" });
    if (!toolOn) {
      const kind = level.tool === "weak" || level.tool === "coconut" ? "turkey" : level.tool;
      if (kind !== "turkey" || !pickups.some((item) => !item.got && item.x > arenaLeft)) {
        pickups.push(makePickup({ kind, x: Math.min(player.x + 90, level.width - 360) }));
      }
      toast(level.hint, 3);
    }
  }

  function startChase() {
    mode = "chase";
    pausedFrom = "chase";
    chase = {
      x: 210,
      y: GROUND,
      vy: 0,
      grounded: true,
      t: 0,
      dist: 0,
      hp: 3,
      inv: 1.2,
      obs: [],
      spawn: 0.8,
      speed: 420,
    };
    sayNow("Sally Dally", "Campers ahead. Jump.", { kind: "chase" });
    render();
  }

  function afterBoss() {
    if (level.chase && !didChase) {
      didChase = true;
      startChase();
      return;
    }
    afterLevel();
  }

  function afterLevel() {
    if (levelIndex === 0) save.goat = true;
    save.unlocked = Math.max(save.unlocked, Math.min(LEVELS.length + 1, levelIndex + 2));
    writeSave();
    const last = levelIndex >= LEVELS.length - 1;
    showStory(level.outro, () => {
      if (last) {
        mode = "ending";
        render();
      } else startLevel(levelIndex + 1);
    }, level.name);
  }

  function box(e, xOff, yOff, w, h) {
    return {
      x: e.x + (xOff || 0),
      y: e.y - e.h / 2 + (yOff || 0),
      w: w || e.w,
      h: h || e.h,
    };
  }

  function overlaps(a, b) {
    return Math.abs(a.x - b.x) * 2 < a.w + b.w && Math.abs(a.y - b.y) * 2 < a.h + b.h;
  }

  function physics(body, dt) {
    body.prevY = body.y;
    body.grounded = false;
    body.x += body.vx * dt;
    const minX = bossOn && boss && boss.alive ? arenaLeft + 24 : 28;
    const maxX = level.width - 28;
    if (body.x < minX) body.x = minX;
    if (body.x > maxX) body.x = maxX;
    body.vy += GRAVITY * dt;
    body.y += body.vy * dt;
    for (const plat of level.platforms) {
      const left = body.x - body.w / 2;
      const right = body.x + body.w / 2;
      const onX = right > plat.x + 8 && left < plat.x + plat.w - 8;
      if (onX && body.vy >= 0 && body.prevY <= plat.y && body.y >= plat.y) {
        body.y = plat.y;
        body.vy = 0;
        body.grounded = true;
      }
    }
    if (body.vy >= 0 && body.y >= GROUND) {
      body.y = GROUND;
      body.vy = 0;
      body.grounded = true;
    }
  }

  function floater(x, y, text) {
    floaters.push({ x, y, text, life: 0.8 });
  }

  function burst(x, y, color, n) {
    for (let i = 0; i < n; i += 1) {
      parts.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 320,
        vy: -40 - Math.random() * 260,
        life: 0.35 + Math.random() * 0.35,
        color,
      });
    }
  }

  function hurtActor(actor, amount, special) {
    if (!actor.alive || actor.inv > 0) return false;
    if (actor.boss && actor.kind === "muscle" && !special) {
      actor.hp = Math.min(actor.maxHp, actor.hp + 8);
      actor.inv = 0.35;
      floater(actor.x, actor.y - actor.h - 10, "THANKS");
      if (!actor.thanked) {
        actor.thanked = true;
        say("Muscle Guy", "That punch felt like a hug.", { kind: "boss" });
      }
      beep(300, 0.12, "square", 0.05, 420);
      return true;
    }
    const dmg = actor.boss ? (special ? actor.weakDmg : actor.chip) : amount;
    if (dmg <= 0) {
      floater(actor.x, actor.y - actor.h, "nope");
      actor.inv = 0.2;
      return false;
    }
    actor.hp -= dmg;
    actor.inv = actor.boss ? 0.28 : 0.18;
    actor.vx = player.x < actor.x ? 160 : -160;
    floater(actor.x, actor.y - actor.h - 8, special ? `${dmg}!` : `${dmg}`);
    burst(actor.x, actor.y - actor.h / 2, special ? "#ffd23f" : "#fff", special ? 12 : 6);
    shake = Math.max(shake, special ? 7 : 4);
    hitstop = special ? 0.05 : 0.03;
    beep(special ? 520 : 160, 0.08, "square", 0.05, special ? 220 : 80);
    if (actor.hp <= 0) {
      actor.hp = 0;
      actor.alive = false;
      burst(actor.x, actor.y - 30, "#ffd23f", 16);
      if (actor.boss) {
        winWait = 1.25;
        beep(523, 0.15, "triangle", 0.06);
        setTimeout(() => beep(659, 0.15, "triangle", 0.06), 120);
        setTimeout(() => beep(784, 0.25, "triangle", 0.06), 240);
      }
    }
    return true;
  }

  function hurtPlayer(amount, fromX) {
    if (!player.alive || player.inv > 0) return;
    player.hp -= amount;
    player.inv = 0.85;
    player.knock = 0.18;
    player.vy = -340;
    player.vx = player.x < fromX ? -260 : 260;
    shake = Math.max(shake, 6);
    beep(220, 0.18, "sawtooth", 0.06, 70);
    floater(player.x, player.y - player.h, `-${amount}`);
    if (player.hp <= 0) {
      player.hp = 0;
      player.alive = false;
      mode = "over";
      burst(player.x, player.y - 40, "#fffaf4", 14);
      render();
    }
  }

  function useSpecial() {
    if (player.specialCd > 0 || !player.alive) return;
    if (!toolOn) {
      toast(level.hint, 1.8);
      beep(90, 0.1, "square", 0.04);
      return;
    }
    if (level.tool === "grenade" && ammo <= 0) {
      toast("Find Ariana Grenades.", 1.6);
      beep(90, 0.1, "square", 0.04);
      return;
    }
    player.specialCd = level.tool === "weak" ? 0.85 : 0.55;
    const dir = player.facing;
    beep(640, 0.1, "triangle", 0.05, 880);
    if (level.tool === "paper") shoot("paper", dir * 520, -30, false);
    else if (level.tool === "soccer") shoot("ball", dir * 420, -280, true);
    else if (level.tool === "coconut") shoot("coconut", dir * 460, -80, true);
    else if (level.tool === "camera") {
      flash = 0.16;
      const area = { x: player.x + dir * 78, y: player.y - 48, w: 150, h: 86 };
      strikeArea(area, 12, true);
    } else if (level.tool === "weak") {
      player.shout = 0.7;
      const area = { x: player.x + dir * 64, y: player.y - 56, w: 130, h: 78 };
      strikeArea(area, 8, true);
      floater(player.x + dir * 70, player.y - 90, "WEAK!");
    } else if (level.tool === "grenade") {
      ammo -= 1;
      shoot("grenade", dir * 360, -220, true);
      syncChrome();
    }
  }

  function shoot(kind, vx, vy, grav) {
    shots.push({
      kind,
      team: "player",
      special: true,
      x: player.x + player.facing * 24,
      y: player.y - 52,
      vx,
      vy,
      grav,
      w: 18,
      h: 16,
      life: kind === "grenade" ? 1.5 : 1.1,
      bounces: 0,
    });
  }

  function strikeArea(area, amount, special) {
    for (const enemy of enemies) {
      if (enemy.alive && overlaps(area, box(enemy))) hurtActor(enemy, amount, special);
    }
    if (boss && boss.alive && overlaps(area, box(boss))) hurtActor(boss, amount, special);
  }

  function updatePlayer(dt) {
    const p = player;
    p.inv = Math.max(0, p.inv - dt);
    p.knock = Math.max(0, p.knock - dt);
    p.punchCd = Math.max(0, p.punchCd - dt);
    p.specialCd = Math.max(0, p.specialCd - dt);
    p.squash = Math.max(0, p.squash - dt);
    if (p.shout) p.shout = Math.max(0, p.shout - dt);
    punchBuff = Math.max(0, punchBuff - dt);
    if (!p.alive) return;
    if (pressedJump()) p.jumpBuf = 0.12;
    else p.jumpBuf = Math.max(0, p.jumpBuf - dt);
    const wasGrounded = p.grounded;
    const move = downMove();
    if (p.knock <= 0 && move !== 0) p.facing = move > 0 ? 1 : -1;
    const target = p.knock > 0 ? p.vx : move * 265;
    const blend = p.knock > 0 ? 3 : p.grounded ? 14 : 8;
    p.vx += (target - p.vx) * Math.min(1, dt * blend);
    if (p.grounded) p.coyote = 0.09;
    else p.coyote = Math.max(0, p.coyote - dt);
    if (p.jumpBuf > 0 && (p.grounded || p.coyote > 0)) {
      p.vy = -760;
      p.grounded = false;
      p.coyote = 0;
      p.jumpBuf = 0;
      beep(480, 0.09, "square", 0.04, 240);
    }
    physics(p, dt);
    if (p.grounded && !wasGrounded) p.squash = 0.12;
    if (pressedPunch() && p.punchCd <= 0) {
      p.punch = 0.26;
      p.punchCd = 0.4;
      p.punchHit = false;
      beep(200, 0.07, "square", 0.04, 90);
    }
    if (p.punch > 0) {
      p.punch -= dt;
      const age = 0.26 - p.punch;
      if (!p.punchHit && age > 0.05 && age < 0.18) {
        p.punchHit = true;
        const area = { x: p.x + p.facing * 38, y: p.y - 36, w: 54, h: 40 };
        const dmg = 8 + (punchBuff > 0 ? 6 : 0);
        strikeArea(area, dmg, false);
      }
    }
    if (pressedSpecial()) useSpecial();
    for (const enemy of enemies) {
      if (enemy.alive && enemy.stun <= 0 && overlaps(box(p), box(enemy))) hurtPlayer(enemy.touch, enemy.x);
    }
    if (boss && boss.alive && boss.stun <= 0 && overlaps(box(p), box(boss))) hurtPlayer(boss.touch, boss.x);
  }

  function updateEnemy(e, dt) {
    if (!e.alive) return;
    e.t += dt;
    e.inv = Math.max(0, e.inv - dt);
    e.stun = Math.max(0, e.stun - dt);
    e.cd = Math.max(0, e.cd - dt);
    if (e.stun > 0) {
      e.vx *= 0.9;
      physics(e, dt);
      return;
    }
    const dist = player.x - e.x;
    const see = Math.abs(dist) < e.sight && Math.abs(player.y - e.y) < 120;
    if (see) e.facing = dist >= 0 ? 1 : -1;
    else if (e.x > e.origin + e.patrol) e.facing = -1;
    else if (e.x < e.origin - e.patrol) e.facing = 1;
    e.vx = e.facing * e.speed * (see ? 1.25 : 0.65);
    if (e.kind === "gremlin" && e.grounded && Math.sin(e.t * 6) > 0.95) e.vy = -430;
    if (see && player.y < e.y - 50 && e.grounded) e.vy = -620;
    physics(e, dt);
  }

  function updateBoss(dt) {
    const b = boss;
    if (!b || !b.alive) return;
    b.t += dt;
    b.inv = Math.max(0, b.inv - dt);
    b.stun = Math.max(0, b.stun - dt);
    b.cd = Math.max(0, b.cd - dt);
    b.facing = player.x >= b.x ? 1 : -1;
    if (b.stun > 0) {
      physics(b, dt);
      return;
    }
    const dist = player.x - b.x;
    if (b.phase === "windup") {
      b.vx = 0;
      b.wind -= dt;
      if (b.wind <= 0) {
        b.phase = "go";
        b.wind = b.kind === "lerock" || b.kind === "muscle" ? 0.16 : 0.28;
        if (b.kind === "larry") {
          b.vy = -560;
          b.vx = b.facing * 380;
        } else if (b.kind === "swogge") b.vx = b.facing * 560;
        else if (b.kind === "lucka") fireRocket(b);
        else if (b.kind === "grill") fireBreath(b);
      }
    } else if (b.phase === "go") {
      b.wind -= dt;
      if (b.kind === "lerock" || b.kind === "muscle") {
        b.vx = 0;
        const area = { x: b.x + b.facing * 20, y: b.y - 30, w: b.kind === "lerock" ? 150 : 120, h: 54 };
        if (overlaps(area, box(player))) hurtPlayer(b.kind === "muscle" ? 18 : 16, b.x);
      }
      if (b.wind <= 0) {
        b.phase = "idle";
        b.cd = b.kind === "larry" ? 0.7 : 1.15;
      }
    } else {
      let speed = b.speed;
      if (b.kind === "lucka") {
        const ad = Math.abs(dist);
        if (ad < 160) b.facing = dist >= 0 ? -1 : 1;
        else if (ad < 280) speed = 0;
        else b.facing = dist >= 0 ? 1 : -1;
      }
      b.vx = b.facing * speed;
      const close = Math.abs(dist) < (b.kind === "lucka" ? 460 : 150);
      if (b.cd <= 0 && b.grounded && (close || b.kind === "grill" || b.kind === "lucka")) {
        b.phase = "windup";
        b.wind = 0.42;
        floater(b.x, b.y - b.h - 18, "!");
      }
    }
    physics(b, dt);
    const pocket = arenaLeft + 360;
    if (b.x < pocket) {
      b.x = pocket;
      if (b.vx < 0) b.vx = 0;
    }
  }

  function fireRocket(b) {
    shots.push({
      kind: "rocket",
      team: "enemy",
      special: false,
      x: b.x + b.facing * 40,
      y: b.y - 62,
      vx: b.facing * 340,
      vy: 0,
      grav: false,
      w: 26,
      h: 16,
      life: 3,
      dmg: 14,
    });
    beep(140, 0.12, "sawtooth", 0.05, 70);
  }

  function fireBreath(b) {
    for (let i = 0; i < 3; i += 1) {
      shots.push({
        kind: "fire",
        team: "enemy",
        x: b.x + b.facing * 46,
        y: b.y - 70,
        vx: b.facing * (240 + i * 40),
        vy: -30 - i * 50,
        grav: false,
        w: 18,
        h: 18,
        life: 1.25,
        dmg: 12,
      });
    }
    puddles.push({ x: b.x + b.facing * 30, y: GROUND, w: 64, h: 18, life: 1.7, tick: 0 });
  }

  function updateShots(dt) {
    for (const s of shots) {
      s.life -= dt;
      if (s.grav) s.vy += GRAVITY * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.kind === "grenade") {
        if (s.y >= GROUND - 8) {
          s.y = GROUND - 8;
          s.life = 0;
        }
        for (const enemy of enemies) {
          if (enemy.alive && overlaps(s, box(enemy))) s.life = 0;
        }
        if (boss && boss.alive && overlaps(s, box(boss))) s.life = 0;
      }
      if (s.kind === "ball" && s.y >= GROUND - 10 && s.vy > 0 && s.bounces < 1) {
        s.y = GROUND - 10;
        s.vy *= -0.65;
        s.bounces += 1;
      }
      if (s.team === "player" && s.kind !== "grenade") {
        for (const enemy of enemies) {
          if (enemy.alive && overlaps(s, box(enemy))) {
            hurtActor(enemy, 10, true);
            if (level.tool === "coconut") enemy.stun = 0.45;
            s.life = 0;
          }
        }
        if (boss && boss.alive && overlaps(s, box(boss))) {
          hurtActor(boss, 10, true);
          if (level.tool === "coconut") boss.stun = 0.55;
          s.life = 0;
        }
      }
      if (s.team === "enemy" && player.alive && overlaps(s, box(player))) {
        hurtPlayer(s.dmg || 12, s.x);
        s.life = 0;
      }
    }
    for (const s of shots) {
      if (s.life <= 0 && s.kind === "grenade") explode(s.x, s.y);
    }
    shots = shots.filter((s) => s.life > 0 && s.x > -80 && s.x < level.width + 80);
  }

  function explode(x, y) {
    burst(x, y, "#ff8a3d", 14);
    beep(100, 0.18, "sawtooth", 0.06, 50);
    shake = Math.max(shake, 8);
    const area = { x, y, w: 150, h: 110 };
    strikeArea(area, 12, true);
  }

  function updatePickups() {
    for (const item of pickups) {
      if (item.got) continue;
      const area = { x: item.x, y: item.y - 16, w: 34, h: 34 };
      if (!overlaps(box(player), area)) continue;
      if (item.kind === "turkey" || item.kind === "cheese") {
        if (player.hp >= player.maxHp) continue;
        player.hp = Math.min(player.maxHp, player.hp + (item.kind === "turkey" ? 36 : 22));
      } else if (item.kind === "dumbbell") {
        punchBuff = 8;
      } else if (item.kind === "grenade") {
        toolOn = true;
        ammo = Math.min(8, ammo + 2);
        syncChrome();
      } else if (item.kind !== "fake") {
        toolOn = true;
        syncChrome();
      }
      if (!heard[item.kind] && PICKUP_LINES[item.kind]) {
        heard[item.kind] = true;
        const [who, text] = PICKUP_LINES[item.kind];
        const goatLine = item.kind === "cheese" && save.goat && levelIndex > 0;
        say(goatLine ? "Dodgy Samoge" : who, goatLine ? "Cheese. I saw it first." : text, {
          kind: goatLine ? "goat" : "player",
        });
      }
      item.got = true;
      beep(880, 0.08, "square", 0.04, 1200);
    }
  }

  function updateProps() {
    for (const prop of props) {
      const lines = prop.lines || (prop.line ? [{ name: prop.kind, text: prop.line }] : null);
      if (prop.said || !lines) continue;
      if (Math.abs(player.x - prop.x) < 120) {
        prop.said = true;
        for (const line of lines) say(line.name, line.text, { kind: "prop", prop });
        if (prop.kind === "doctor") prop.alpha = 0;
      }
    }
  }

  function updateGoat(dt) {
    if (!(save.goat && levelIndex > 0)) return;
    const goal = player.x - player.facing * 52;
    goat.x += (goal - goat.x) * Math.min(1, dt * 4);
    if (Math.abs(goal - goat.x) > 280) goat.x = goal;
    goat.y = GROUND;
    goat.hop = Math.max(0, goat.hop - dt);
    goat.cd = Math.max(0, goat.cd - dt);
    if (Math.abs(goal - goat.x) > 40) goat.hop = 0.2;
    goat.chat = Math.max(0, (goat.chat || 0) - dt);
    const quips = GOAT_QUIPS[level.id];
    if (quips && goat.chat <= 0 && !talk && talkQ.length === 0 && !bossOn) {
      say("Dodgy Samoge", quips[goat.quip % quips.length], { kind: "goat" });
      goat.quip += 1;
      goat.chat = 16;
    }
    if (goat.cd > 0) return;
    for (const enemy of enemies) {
      if (!enemy.alive || (enemy.boss && enemy.kind === "muscle")) continue;
      if (Math.abs(goat.x - enemy.x) < 34 && Math.abs(goat.y - enemy.y) < 40) {
        hurtActor(enemy, 5, false);
        goat.cd = 1.15;
        break;
      }
    }
  }

  function updateHazards(dt) {
    if (level.hazard && !bossOn && player.x > 360) {
      hazardT -= dt;
      if (hazardT <= 0) {
        hazardT = level.hazard === "weight" ? 1.45 : 1.8;
        hazards.push({
          kind: level.hazard,
          x: Math.min(level.bossAt - 80, player.x + 160 + Math.random() * 260),
          y: 20,
          vy: 0,
          w: 32,
          h: 28,
        });
      }
    }
    for (const hz of hazards) {
      hz.vy += GRAVITY * dt;
      hz.y += hz.vy * dt;
      if (player.alive && hz.y > player.y - player.h && hz.y < player.y && Math.abs(hz.x - player.x) < 28) {
        hurtPlayer(10, hz.x);
        hz.y = GROUND + 10;
      }
    }
    hazards = hazards.filter((hz) => hz.y < GROUND);
    for (const puddle of puddles) {
      puddle.life -= dt;
      puddle.tick -= dt;
      const area = { x: puddle.x, y: GROUND - 8, w: puddle.w, h: 20 };
      if (puddle.tick <= 0 && player.alive && overlaps(box(player), area)) {
        hurtPlayer(8, puddle.x);
        puddle.tick = 0.45;
      }
    }
    puddles = puddles.filter((puddle) => puddle.life > 0);
  }

  function updatePlay(dt) {
    if (!player || !player.alive || mode !== "play") return;
    updateTalk(dt);
    if (hitstop > 0) {
      hitstop -= dt;
      return;
    }
    time += dt;
    toastT = Math.max(0, toastT - dt);
    bannerT = Math.max(0, bannerT - dt);
    flash = Math.max(0, flash - dt);
    shake = Math.max(0, shake - dt * 16);
    if (!bossOn && player.x >= level.bossAt) spawnBoss();
    updatePlayer(dt);
    if (mode !== "play") return;
    for (const enemy of enemies) updateEnemy(enemy, dt);
    enemies = enemies.filter((e) => e.alive);
    updateBoss(dt);
    updateShots(dt);
    updatePickups();
    updateProps();
    updateGoat(dt);
    updateHazards(dt);
    if (bossOn && level.tool === "grenade" && ammo <= 0 && !pickups.some((item) => !item.got && item.kind === "grenade" && item.x > arenaLeft)) {
      crateT -= dt;
      if (crateT <= 0) {
        crateT = 7;
        pickups.push(makePickup({ kind: "grenade", x: arenaLeft + 180 }));
        say("Monju", "Another Ariana Grenade rolled off a shelf.", { kind: "player" });
      }
    }
    for (const bit of parts) {
      bit.life -= dt;
      bit.vy += GRAVITY * dt * 0.4;
      bit.x += bit.vx * dt;
      bit.y += bit.vy * dt;
    }
    parts = parts.filter((bit) => bit.life > 0);
    for (const flo of floaters) {
      flo.life -= dt;
      flo.y -= 28 * dt;
    }
    floaters = floaters.filter((flo) => flo.life > 0);
    if (winWait > 0) {
      winWait -= dt;
      if (goat) goat.hop = 0.3;
      if (winWait <= 0) afterBoss();
    }
    const look = player.x - 340;
    let minCam = 0;
    let maxCam = Math.max(0, level.width - VIEW_W);
    if (bossOn && boss && boss.alive) minCam = Math.min(maxCam, arenaLeft - 80);
    cam += (Math.max(minCam, Math.min(maxCam, look)) - cam) * Math.min(1, dt * 6);
  }

  function updateChase(dt) {
    const c = chase;
    if (!c || mode !== "chase") return;
    time += dt;
    toastT = Math.max(0, toastT - dt);
    updateTalk(dt);
    c.t += dt;
    c.inv -= dt;
    c.speed = 430 + Math.min(220, c.dist * 0.03);
    c.dist += c.speed * dt;
    if (pressedJump() && c.grounded) {
      c.vy = -780;
      c.grounded = false;
      beep(520, 0.08, "square", 0.04, 280);
    }
    c.vy += GRAVITY * dt;
    c.y += c.vy * dt;
    if (c.y >= GROUND) {
      c.y = GROUND;
      c.vy = 0;
      c.grounded = true;
    }
    c.spawn -= dt;
    if (c.spawn <= 0) {
      const tall = Math.random() < 0.55;
      c.obs.push({ x: VIEW_W + 50, w: tall ? 40 : 34, h: tall ? 48 : 28, kind: tall ? "camper" : "rock" });
      c.spawn = Math.max(0.55, 1.25 - c.dist / 9000);
    }
    for (const o of c.obs) {
      o.x -= c.speed * dt;
      const car = { x: c.x, y: c.y - 28, w: 78, h: 42 };
      const obs = { x: o.x, y: GROUND - o.h / 2, w: o.w, h: o.h };
      if (c.inv <= 0 && overlaps(car, obs)) {
        c.hp -= 1;
        c.inv = 1.05;
        beep(160, 0.15, "sawtooth", 0.06, 60);
        shake = 7;
        if (c.hp <= 0) {
          mode = "chaseover";
          render();
          return;
        }
      }
    }
    c.obs = c.obs.filter((o) => o.x > -60);
    if (c.dist > 7200) afterLevel();
  }

  function fit() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(VIEW_W * dpr);
    canvas.height = Math.round(VIEW_H * dpr);
  }

  function draw() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);
    if (mode === "chase" || pausedFrom === "chase" && mode === "pause" || mode === "chaseover") {
      drawChase();
      return;
    }
    if (mode === "ending") {
      drawEnding();
      return;
    }
    if (!player || (mode !== "play" && mode !== "pause" && mode !== "over" && mode !== "story" && mode !== "title" && mode !== "how" && mode !== "levels" && mode !== "sketch")) {
      drawBackdropTitle();
      return;
    }
    if (mode === "play" || mode === "pause" || mode === "over") drawWorld();
    else drawBackdropTitle();
  }

  function drawCloud(x, y, s) {
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ctx.beginPath();
    ctx.ellipse(x, y, 28 * s, 14 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 22 * s, y + 4 * s, 20 * s, 12 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 20 * s, y + 6 * s, 16 * s, 10 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawBackdropTitle() {
    const sky = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    sky.addColorStop(0, "#8ecaf5");
    sky.addColorStop(1, "#d7f3c8");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    drawSun(780, 78 + Math.sin(time * 0.6) * 6);
    for (let i = 0; i < 4; i += 1) {
      const x = ((time * 22 + i * 280) % (VIEW_W + 180)) - 90;
      drawCloud(x, 54 + (i % 3) * 26, 0.8 + (i % 2) * 0.35);
    }
    for (let i = 0; i < 8; i += 1) hill(80 + i * 130, GROUND - 16, 70 + (i % 3) * 16, "#8ec85a");
    drawGroundStrip("#67a83d", "#d7b06a");
    [0.14, 0.38, 0.62, 0.84].forEach((fx) => {
      const x = fx * VIEW_W;
      ctx.fillStyle = "#6a4630";
      ctx.fillRect(x - 4, 292, 8, GROUND - 292);
    });
    const parade = ["gremlin", "knight", "larry", "camper", "grill"];
    parade.forEach((kind, i) => {
      const x = ((time * 36 + i * 210) % (VIEW_W + 180)) - 80;
      ctx.save();
      ctx.translate(x, GROUND - 2);
      ctx.scale(0.48, 0.48);
      drawCharacter(kind, 0, 0, 1);
      ctx.restore();
    });
    const mx = titleMonjuX();
    const hopping = trip ? Math.abs(Math.sin(trip.t * 16)) * 16 : 0;
    const facing = trip ? (trip.to >= trip.from ? 1 : -1) : Math.cos(time * 0.85) > 0 ? 1 : -1;
    if (trip) {
      ctx.fillStyle = "rgba(40,30,20,.18)";
      ctx.beginPath();
      ctx.ellipse(mx - facing * 10, GROUND, 8, 3, 0, 0, Math.PI * 2);
      ctx.ellipse(mx - facing * 22, GROUND, 5, 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    drawGoat(mx - facing * 52, GROUND, !trip);
    drawMonju(mx, GROUND - hopping, facing, { moving: true, punch: !trip && Math.sin(time * 0.7) > 0.92 });
    drawCharacter("alba", 900, GROUND, -1);
    if (trip && trip.t > trip.dur - 0.18) {
      ctx.fillStyle = `rgba(255,250,244,${(trip.t - (trip.dur - 0.18)) / 0.18})`;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    }
  }

  function drawWorld() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sx = reduce ? 0 : (Math.random() - 0.5) * shake;
    const sy = reduce ? 0 : (Math.random() - 0.5) * shake;
    paintSky(level.sky[0], level.sky[1]);
    ctx.save();
    ctx.translate(-cam + sx, sy);
    drawScenery();
    drawGroundStrip(level.ground, level.dirt);
    for (const plat of level.platforms) drawPlatform(plat);
    if (bossOn && boss && boss.alive) {
      ctx.fillStyle = "#6a4630";
      ctx.fillRect(arenaLeft - 6, GROUND - 120, 14, 120);
      ctx.fillStyle = "#f4efe4";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      roundRect(arenaLeft - 28, GROUND - 156, 58, 28, 6);
      ctx.fill();
      ctx.stroke();
      label(arenaLeft, GROUND - 142, "BOSS", 16);
    }
    for (const prop of props) if (prop.alpha > 0) drawProp(prop);
    for (const item of pickups) if (!item.got) drawPickup(item);
    for (const puddle of puddles) {
      ctx.fillStyle = "rgba(255,90,30,.75)";
      ctx.fillRect(puddle.x - puddle.w / 2, GROUND - 8, puddle.w, 8);
    }
    for (const hz of hazards) drawHazard(hz);
    if (save.goat && levelIndex > 0) drawGoat(goat.x, goat.y, false);
    for (const enemy of enemies) drawActor(enemy);
    if (boss) drawActor(boss);
    for (const s of shots) drawShot(s);
    if (player) drawPlayer();
    for (const bit of parts) {
      ctx.globalAlpha = Math.max(0, bit.life * 2);
      ctx.fillStyle = bit.color;
      ctx.fillRect(bit.x, bit.y, 5, 5);
      ctx.globalAlpha = 1;
    }
    for (const flo of floaters) {
      ctx.globalAlpha = Math.max(0, flo.life);
      label(flo.x, flo.y, flo.text, 22);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    if (flash > 0) {
      ctx.fillStyle = `rgba(255,255,240,${flash * 3})`;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    }
    drawHud();
    drawTalk();
  }

  function talkSpot() {
    if (!talk) return null;
    const a = talk.anchor || {};
    if (a.kind === "player" && player) return { x: player.x - cam, y: player.y - 126 };
    if (a.kind === "goat" && goat) return { x: goat.x - cam, y: goat.y - 102 };
    if (a.kind === "boss" && boss) return { x: boss.x - cam, y: boss.y - (boss.h || 110) - 18 };
    if (a.kind === "prop" && a.prop) return { x: a.prop.x - cam, y: GROUND - 156 };
    if (a.kind === "chase" && chase) return { x: chase.x, y: (chase.y || GROUND) - 100 };
    return null;
  }

  function drawTalk() {
    const spot = talkSpot();
    if (!spot) return;
    ctx.save();
    const words = talk.text.split(" ");
    const lines = [];
    let cur = "";
    ctx.font = `18px "Patrick Hand", "Comic Sans MS", cursive`;
    for (const word of words) {
      const trial = cur ? `${cur} ${word}` : word;
      if (ctx.measureText(trial).width > 230 && cur) {
        lines.push(cur);
        cur = word;
      } else cur = trial;
    }
    if (cur) lines.push(cur);
    ctx.font = `15px "Lilita One", "Trebuchet MS", sans-serif`;
    const nameW = ctx.measureText(talk.name).width;
    ctx.font = `18px "Patrick Hand", "Comic Sans MS", cursive`;
    const textW = Math.max(nameW, ...lines.map((line) => ctx.measureText(line).width));
    const w = textW + 28;
    const h = 28 + lines.length * 20;
    const y = Math.max(64, Math.min(spot.y - h, VIEW_H - h - 28));
    const x = Math.max(w / 2 + 10, Math.min(VIEW_W - w / 2 - 10, spot.x));
    const left = x - w / 2;
    ctx.fillStyle = "#fffaf4";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    roundRect(left, y, w, h, 12);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    const tip = Math.max(left + 18, Math.min(left + w - 18, spot.x));
    ctx.moveTo(tip - 8, y + h - 1);
    ctx.lineTo(tip, y + h + 12);
    ctx.lineTo(tip + 8, y + h - 1);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.font = `15px "Lilita One", "Trebuchet MS", sans-serif`;
    ctx.fillText(talk.name, left + 12, y + 15);
    ctx.font = `18px "Patrick Hand", "Comic Sans MS", cursive`;
    lines.forEach((line, i) => ctx.fillText(line, left + 12, y + 36 + i * 20));
    ctx.restore();
  }

  function paintSky(top, bottom) {
    const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    g.addColorStop(0, top);
    g.addColorStop(1, bottom);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  function drawGroundStrip(grass, dirt) {
    ctx.fillStyle = dirt;
    ctx.fillRect(-200, GROUND, level.width + 400, VIEW_H);
    ctx.fillStyle = grass;
    ctx.fillRect(-200, GROUND - 18, level.width + 400, 18);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-200, GROUND);
    ctx.lineTo(level.width + 200, GROUND);
    ctx.stroke();
  }

  function drawPlatform(plat) {
    ctx.fillStyle = "#c9843d";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    roundRect(plat.x, plat.y, plat.w, 16, 6);
    ctx.fill();
    ctx.stroke();
  }

  function drawScenery() {
    if (level.id === "plains") {
      drawSun(520, 80);
      for (let i = 0; i < 12; i += 1) {
        const x = 180 + i * 330;
        hill(x, GROUND - 16, 90 + (i % 3) * 20, "#7cbc52");
        flower(x + 40, GROUND - 18, i);
      }
    } else if (level.id === "backrooms") {
      for (let x = 0; x < level.width; x += 180) {
        ctx.fillStyle = x % 360 === 0 ? "#efe3a4" : "#e3d48a";
        ctx.fillRect(x, 40, 176, 360);
        ctx.strokeStyle = INK;
        ctx.strokeRect(x + 48, 150, 70, 150);
        ctx.fillStyle = Math.sin(time * 18 + x) > 0.97 ? "#888" : "#fff6c4";
        ctx.fillRect(x + 70, 58, 36, 10);
      }
    } else if (level.id === "city") {
      for (let i = 0; i < 14; i += 1) {
        const x = i * 280;
        const h = 160 + (i % 4) * 36;
        ctx.fillStyle = i % 2 ? "#8d97a6" : "#6d7786";
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        ctx.fillRect(x, GROUND - 16 - h, 180, h);
        ctx.strokeRect(x, GROUND - 16 - h, 180, h);
        ctx.fillStyle = "#f4e2a8";
        for (let wy = GROUND - h + 20; wy < GROUND - 40; wy += 36) {
          for (let wx = x + 16; wx < x + 150; wx += 36) ctx.fillRect(wx, wy, 16, 20);
        }
      }
    } else if (level.id === "island") {
      ctx.fillStyle = "#3aa7cf";
      ctx.fillRect(-100, GROUND - 70, level.width + 200, 60);
      for (let i = 0; i < 9; i += 1) palm(200 + i * 440, GROUND - 16);
    } else if (level.id === "gym") {
      ctx.fillStyle = "#ece7e1";
      ctx.fillRect(0, 0, level.width, GROUND);
      for (let x = 80; x < level.width; x += 420) {
        ctx.strokeStyle = INK;
        ctx.strokeRect(x, 120, 160, 90);
        ctx.fillStyle = "#d7dde6";
        ctx.fillRect(x + 6, 126, 148, 78);
      }
    } else if (level.id === "depot") {
      ctx.fillStyle = "#f28c28";
      ctx.fillRect(0, 0, level.width, 70);
      label(200, 36, "HOME DEPOT", 28, "#fffaf4");
      for (let i = 0; i < 10; i += 1) {
        const x = 120 + i * 390;
        ctx.fillStyle = "#d7d2cc";
        ctx.strokeStyle = INK;
        ctx.lineWidth = 3;
        ctx.fillRect(x, 150, 46, 290);
        ctx.strokeRect(x, 150, 46, 290);
        ctx.fillStyle = i % 2 ? "#e15a3a" : "#3d7ea6";
        ctx.fillRect(x + 6, 180, 34, 22);
        ctx.fillRect(x + 6, 230, 34, 22);
        ctx.fillRect(x + 6, 280, 34, 22);
      }
    }
  }

  function drawSun(x, y) {
    ctx.fillStyle = "#ffe56a";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  function hill(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI, 0);
    ctx.fill();
  }

  function flower(x, y, i) {
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 16);
    ctx.stroke();
    ctx.fillStyle = i % 2 ? "#ef5d5d" : "#ffd23f";
    ctx.beginPath();
    ctx.arc(x, y - 20, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  function palm(x, y) {
    ctx.strokeStyle = "#6a4a2c";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 10, y - 50, x - 6, y - 90);
    ctx.stroke();
    ctx.fillStyle = "#2f9e56";
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.ellipse(x - 6 + Math.cos(i) * 18, y - 96 + Math.sin(i) * 8, 16, 6, i, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawProp(prop) {
    ctx.save();
    ctx.globalAlpha = prop.alpha;
    if (prop.kind === "sign" || prop.kind === "paperstand") {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(prop.x, GROUND);
      ctx.lineTo(prop.x, GROUND - 70);
      ctx.stroke();
      ctx.fillStyle = "#fffaf4";
      roundRect(prop.x - 46, GROUND - 110, 92, 40, 6);
      ctx.fill();
      ctx.stroke();
      label(prop.x, GROUND - 90, prop.text || "NEWS", 14);
    } else drawCharacter(prop.kind, prop.x, GROUND, prop.x > (player ? player.x : 0) ? -1 : 1);
    ctx.restore();
  }

  function drawPickup(item) {
    const y = GROUND - 20 + Math.sin(time * 4 + item.bob) * 4;
    shadow(item.x, GROUND, 12);
    ctx.save();
    ctx.translate(item.x, y);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    if (item.kind === "turkey") {
      ctx.fillStyle = "#d97848";
      ctx.beginPath();
      ctx.ellipse(0, 0, 12, 7, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (item.kind === "cheese") {
      ctx.fillStyle = "#ffd23f";
      ctx.fillRect(-10, -8, 20, 16);
      ctx.strokeRect(-10, -8, 20, 16);
    } else if (item.kind === "paper") {
      ctx.fillStyle = "#fff";
      ctx.fillRect(-10, -12, 20, 22);
      ctx.strokeRect(-10, -12, 20, 22);
    } else if (item.kind === "soccer") {
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (item.kind === "camera") {
      ctx.fillStyle = "#3d3a55";
      roundRect(-12, -9, 24, 16, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#8fd3ff";
      ctx.beginPath();
      ctx.arc(0, -1, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.kind === "grenade") {
      ctx.fillStyle = "#6aa84f";
      ctx.beginPath();
      ctx.arc(0, 2, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (item.kind === "dumbbell") {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-12, 0);
      ctx.lineTo(12, 0);
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.strokeRect(-16, -6, 6, 12);
      ctx.strokeRect(10, -6, 6, 12);
    } else {
      ctx.fillStyle = "#fff";
      ctx.fillRect(-8, -10, 16, 18);
      ctx.strokeRect(-8, -10, 16, 18);
    }
    ctx.restore();
  }

  function drawHazard(hz) {
    ctx.save();
    ctx.translate(hz.x, hz.y);
    ctx.fillStyle = hz.kind === "weight" ? "#333" : "#d08a3a";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    roundRect(-14, -12, 28, 22, 4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawPlayer() {
    const p = player;
    ctx.save();
    if (p.inv > 0 && Math.floor(time * 16) % 2 === 0) ctx.globalAlpha = 0.4;
    drawMonju(p.x, p.y, p.facing, {
      moving: Math.abs(p.vx) > 20 && p.grounded,
      punch: p.punch > 0.08,
      squash: p.squash,
      shout: p.shout > 0,
    });
    ctx.restore();
  }

  function drawActor(e) {
    if (e.inv > 0 && Math.floor(time * 30) % 2 === 0) ctx.globalAlpha = 0.65;
    drawCharacter(e.kind, e.x, e.y, e.facing, e);
    ctx.globalAlpha = 1;
    if (e.boss && bossOn) {
      label(e.x, e.y - e.h - 36, e.name, 16);
      label(e.x, e.y - e.h - 18, level.weak, 13);
    }
  }

  function drawShot(s) {
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    if (s.kind === "paper") {
      ctx.fillStyle = "#fff";
      ctx.rotate(-0.4);
      ctx.fillRect(-8, -6, 16, 12);
      ctx.strokeRect(-8, -6, 16, 12);
    } else if (s.kind === "ball" || s.kind === "coconut") {
      ctx.fillStyle = s.kind === "ball" ? "#fff" : "#6b4423";
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (s.kind === "grenade") {
      ctx.fillStyle = "#6aa84f";
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (s.kind === "rocket") {
      ctx.fillStyle = "#555";
      ctx.fillRect(-12, -5, 24, 10);
      ctx.fillStyle = "#ff8a3d";
      ctx.fillRect(-16, -4, 6, 8);
    } else if (s.kind === "fire") {
      ctx.fillStyle = "#ff5a1f";
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawHud() {
    const p = player;
    if (!p) return;
    ctx.fillStyle = "#fffaf4";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    roundRect(16, 14, 210, 22, 8);
    ctx.fill();
    ctx.stroke();
    const ratio = Math.max(0, p.hp / p.maxHp);
    ctx.fillStyle = ratio > 0.45 ? "#67a83d" : ratio > 0.2 ? "#ffd23f" : "#e23d3d";
    roundRect(19, 17, 204 * ratio, 16, 6);
    ctx.fill();
    label(118, 25, "Monju", 16);
    label(VIEW_W / 2, 28, level.name, 22);
    const tool = !toolOn ? `Need ${level.toolName}` : level.tool === "grenade" ? `${level.toolName} × ${ammo}` : level.toolName;
    ctx.font = `20px "Patrick Hand", "Comic Sans MS", cursive`;
    ctx.fillStyle = INK;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(tool, VIEW_W - 124, 28);
    ctx.textAlign = "center";
    if (boss && bossOn) {
      roundRect(280, 48, 400, 14, 6);
      ctx.fillStyle = "#fffaf4";
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.stroke();
      ctx.fillStyle = "#e23d3d";
      roundRect(283, 51, 394 * Math.max(0, boss.hp / boss.maxHp), 8, 4);
      ctx.fill();
    }
    if (toastT > 0) {
      ctx.fillStyle = "rgba(246,241,228,.94)";
      const width = Math.min(760, toastText.length * 8 + 40);
      roundRect((VIEW_W - width) / 2, VIEW_H - 78, width, 36, 10);
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3;
      ctx.stroke();
      label(VIEW_W / 2, VIEW_H - 60, toastText, 18);
    }
    if (bannerT > 0 && boss) {
      label(VIEW_W / 2, 110, boss.name, 36);
      label(VIEW_W / 2, 142, level.weak, 22);
    }
  }

  function drawChase() {
    const c = chase || { x: 210, y: GROUND, dist: 0, hp: 0, obs: [], t: 0 };
    paintSky("#79d0f2", "#efe0b4");
    const scroll = c.dist || 0;
    ctx.fillStyle = "#3aa7cf";
    ctx.fillRect(0, GROUND - 80, VIEW_W, 70);
    ctx.fillStyle = "#efd39a";
    ctx.fillRect(0, GROUND - 16, VIEW_W, 120);
    for (let i = 0; i < 6; i += 1) {
      const x = ((i * 220 - scroll * 0.4) % (VIEW_W + 200)) - 40;
      palm(x, GROUND - 16);
    }
    shadow(c.x, GROUND + 4, 30);
    drawCar(c.x, c.y);
    for (const o of c.obs || []) {
      if (o.kind === "rock") {
        ctx.fillStyle = "#8d8a84";
        ctx.strokeStyle = INK;
        ctx.beginPath();
        ctx.arc(o.x, GROUND - 12, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else drawCharacter("camper", o.x, GROUND, -1);
    }
    label(VIEW_W / 2, 36, "Sally Dally the Car", 28);
    label(80, 36, `Car × ${c.hp}`, 22);
    ctx.fillStyle = "#fffaf4";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    roundRect(230, 70, 500, 12, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffd23f";
    roundRect(233, 73, 494 * Math.min(1, (c.dist || 0) / 7200), 6, 3);
    ctx.fill();
    if (toastT > 0) label(VIEW_W / 2, 110, toastText, 22);
    drawTalk();
  }

  function drawEnding() {
    paintSky("#f3a04a", "#ffd7a8");
    ctx.fillStyle = "#f28c28";
    ctx.fillRect(0, 0, VIEW_W, 70);
    label(VIEW_W / 2, 36, "HOME DEPOT", 32, "#fffaf4");
    ctx.fillStyle = "#b9b4ae";
    ctx.fillRect(0, GROUND - 16, VIEW_W, 120);
    const row = [
      ["monju", 0],
      ["goat", 70],
      ["dad", 130],
      ["alba", 200],
      ["wise", 270],
      ["sussy", 340],
      ["car", 430],
    ];
    const start = 230;
    for (const [kind, x] of row) {
      if (kind === "monju") drawMonju(start + x, GROUND, 1, { moving: false });
      else if (kind === "goat") drawGoat(start + x, GROUND, true);
      else if (kind === "car") drawCar(start + x, GROUND);
      else drawCharacter(kind, start + x, GROUND, 1);
    }
  }

  function drawCar(x, y) {
    ctx.save();
    ctx.translate(x, y);
    shadow(0, 2, 34);
    ctx.fillStyle = "#e23d3d";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    roundRect(-40, -36, 80, 28, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#b9e6ff";
    ctx.fillRect(-16, -48, 30, 14);
    ctx.strokeRect(-16, -48, 30, 14);
    ctx.fillStyle = "#222";
    ctx.beginPath();
    ctx.arc(-20, -8, 8, 0, Math.PI * 2);
    ctx.arc(20, -8, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fffaf4";
    roundRect(-6, -62, 18, 16, 4);
    ctx.fill();
    ctx.stroke();
    eye(-1, -56, 1);
    ctx.restore();
  }

  function drawMonju(x, y, facing, opt) {
    const o = opt || {};
    ctx.save();
    ctx.translate(x, y + (o.squash || 0) * 8);
    ctx.scale(facing || 1, 1 - (o.squash || 0) * 0.4);
    const step = o.moving ? Math.sin(time * 12) * 8 : 0;
    shadow(0, 2, 18);
    limb(-12, -6, -16 - step, 0);
    limb(12, -6, 16 + step, 0);
    ctx.fillStyle = "#fffaf4";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.fillRect(-24, -72, 48, 52);
    ctx.strokeRect(-24, -72, 48, 52);
    ctx.save();
    ctx.translate(8, -70);
    ctx.rotate(-0.55);
    ctx.fillStyle = "#222";
    ctx.fillRect(-4, -14, 40, 12);
    ctx.strokeRect(-4, -14, 40, 12);
    ctx.restore();
    dots(0, -50, 8);
    smile(0, -36, 7);
    if (o.punch) limb(24, -42, 54, -40);
    else limb(24, -40, 34, -14 + step * 0.25);
    if (o.shout) label(40, -96, "WEAK!", 20);
    ctx.restore();
  }

  function drawGoat(x, y, dance) {
    ctx.save();
    ctx.translate(x, y - (dance ? Math.abs(Math.sin(time * 8)) * 8 : 0));
    shadow(0, 2, 16);
    limb(-10, -6, -14, 0);
    limb(8, -6, 14, 0);
    ctx.fillStyle = "#f4f1ea";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(-4, -22, 16, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(14, -32, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(8, -42);
    ctx.lineTo(4, -56);
    ctx.lineTo(12, -42);
    ctx.moveTo(16, -42);
    ctx.lineTo(20, -56);
    ctx.lineTo(24, -40);
    ctx.stroke();
    dots(16, -34, 0);
    ctx.beginPath();
    ctx.moveTo(-20, -20);
    ctx.lineTo(-28, -28);
    ctx.stroke();
    ctx.restore();
  }

  function drawCharacter(kind, x, y, facing, actor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(facing || 1, 1);
    shadow(0, 2, kind === "grill" || kind === "swogge" ? 28 : 16);
    if (kind === "knight") knight();
    else if (kind === "gremlin") blob("#8dce5a", 16);
    else if (kind === "grin") blob("#f2d16b", 20);
    else if (kind === "camper") camper();
    else if (kind === "tribe") tribe();
    else if (kind === "lifter") lifter();
    else if (kind === "lerock") lerock();
    else if (kind === "larry") larry();
    else if (kind === "swogge") swogge();
    else if (kind === "lucka") lucka();
    else if (kind === "muscle") muscle();
    else if (kind === "grill") grill();
    else if (kind === "alba") alba();
    else if (kind === "wise") wise();
    else if (kind === "dad") dad(actor);
    else if (kind === "nurse") nurse();
    else if (kind === "hairy") hairy();
    else if (kind === "doctor") doctor();
    else if (kind === "scammer") scammer();
    else if (kind === "backpack") backpack();
    else if (kind === "sussy") sussy();
    ctx.restore();
  }

  function limb(x1, y1, x2, y2) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function eye(x, y, s) {
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y, 5 * s, 7 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(x + 1, y + 1, 2.2 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  function dots(x, y, gap) {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(x - gap, y, 2.4, 0, Math.PI * 2);
    if (gap) ctx.arc(x + gap, y, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  function smile(x, y, r) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0.15, Math.PI - 0.15);
    ctx.stroke();
  }

  function frown(x, y, r) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y + r, r, Math.PI + 0.25, -0.25);
    ctx.stroke();
  }

  function blob(color, r) {
    limb(-4, -22, -12, 0);
    limb(4, -22, 12, 0);
    limb(-2, -30, -14, -16);
    limb(2, -30, 14, -18);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(0, -40);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, -40 - r * 0.35, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    dots(0, -40 - r * 0.35, 4);
    smile(0, -34 - r * 0.2, 4);
  }

  function knight() {
    limb(-8, -8, -14, 0);
    limb(8, -8, 14, 0);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(18, -36);
    ctx.lineTo(36, -62);
    ctx.stroke();
    ctx.fillStyle = "#d9d3c7";
    ctx.fillRect(-16, -58, 32, 40);
    ctx.strokeRect(-16, -58, 32, 40);
    ctx.fillStyle = "#c5ccd6";
    ctx.fillRect(-18, -74, 36, 20);
    ctx.strokeRect(-18, -74, 36, 20);
    ctx.fillRect(-8, -66, 16, 4);
    dots(0, -62, 5);
  }

  function camper() {
    limb(-8, -6, -14, 0);
    limb(8, -6, 14, 0);
    ctx.fillStyle = "#f4efe4";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.fillRect(-16, -52, 32, 38);
    ctx.strokeRect(-16, -52, 32, 38);
    ctx.fillStyle = "#6aa84f";
    ctx.beginPath();
    ctx.moveTo(-18, -52);
    ctx.lineTo(0, -76);
    ctx.lineTo(18, -52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    dots(0, -36, 5);
    smile(0, -26, 4);
  }

  function tribe() {
    const step = Math.sin(time * 10) * 6;
    limb(-2, -34, -16 - step, 0);
    limb(2, -34, 14 + step, 0);
    limb(0, -44, -16, -28);
    limb(0, -44, 16, -24);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -36);
    ctx.lineTo(0, -50);
    ctx.stroke();
    ctx.fillStyle = "#f0c9a4";
    ctx.beginPath();
    ctx.arc(0, -60, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    dots(0, -61, 3);
    smile(0, -54, 3);
  }

  function lifter() {
    limb(-8, -6, -16, 0);
    limb(10, -6, 16, 0);
    ctx.fillStyle = "#f0c9a4";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.fillRect(-16, -58, 32, 42);
    ctx.strokeRect(-16, -58, 32, 42);
    ctx.beginPath();
    ctx.arc(0, -70, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.moveTo(-22, -92);
    ctx.lineTo(22, -92);
    ctx.stroke();
    ctx.fillStyle = "#555";
    ctx.beginPath();
    ctx.arc(-24, -92, 6, 0, Math.PI * 2);
    ctx.arc(24, -92, 6, 0, Math.PI * 2);
    ctx.fill();
    limb(-10, -48, -22, -86);
    limb(10, -48, 22, -86);
    dots(0, -72, 3);
  }

  function lerock() {
    limb(-14, -8, -24, 2);
    limb(16, -8, 26, 2);
    limb(-6, -78, -34, -108);
    ctx.fillStyle = "#222";
    ctx.beginPath();
    ctx.arc(-36, -112, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#b7bcc4";
    ctx.beginPath();
    ctx.moveTo(0, -112);
    ctx.lineTo(34, -92);
    ctx.lineTo(34, -42);
    ctx.lineTo(0, -22);
    ctx.lineTo(-34, -42);
    ctx.lineTo(-34, -92);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-22, -86);
    ctx.lineTo(-8, -76);
    ctx.moveTo(22, -86);
    ctx.lineTo(8, -76);
    ctx.moveTo(-12, -48);
    ctx.lineTo(14, -48);
    ctx.stroke();
    dots(0, -70, 10);
  }

  function larry() {
    limb(-20, -28, -40, -6);
    limb(20, -28, 40, -6);
    limb(-10, -6, -16, 0);
    limb(10, -6, 16, 0);
    ctx.fillStyle = "#f7e27a";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-40, -8, 5, 0, Math.PI * 2);
    ctx.arc(40, -8, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    roundRect(-26, -118, 52, 100, 16);
    ctx.fill();
    ctx.stroke();
    dots(0, -98, 9);
    ctx.fillStyle = "#5c2a2a";
    ctx.beginPath();
    ctx.moveTo(-16, -82);
    ctx.quadraticCurveTo(-18, -30, 0, -28);
    ctx.quadraticCurveTo(18, -30, 16, -82);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f28b8b";
    ctx.beginPath();
    ctx.ellipse(0, -44, 7, 14, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function swogge() {
    ctx.strokeStyle = INK;
    ctx.fillStyle = "#d9c7a6";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-8, -6);
    ctx.bezierCurveTo(-28, -28, 4, -36, -10, -58);
    ctx.bezierCurveTo(-26, -86, 6, -96, 10, -72);
    ctx.bezierCurveTo(14, -52, -6, -40, 8, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(16, -84, 16, 13, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(28, -86);
    ctx.lineTo(64, -78);
    ctx.lineTo(28, -72);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    dots(10, -86, 0);
    ctx.beginPath();
    ctx.arc(58, -78, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }

  function lucka() {
    limb(-8, -8, -16, 0);
    limb(10, -8, 16, 0);
    ctx.fillStyle = "#f0c9a4";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -62, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    scribble(0, -78, 26, 36);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-8, -68);
    ctx.lineTo(-2, -62);
    ctx.moveTo(8, -68);
    ctx.lineTo(2, -62);
    ctx.stroke();
    frown(0, -54, 5);
    ctx.fillStyle = "#5a5a5a";
    ctx.fillRect(14, -58, 40, 10);
    ctx.strokeRect(14, -58, 40, 10);
    ctx.beginPath();
    ctx.moveTo(54, -58);
    ctx.lineTo(64, -64);
    ctx.lineTo(54, -48);
    ctx.fill();
    ctx.stroke();
  }

  function dumbbell(x, y) {
    ctx.strokeStyle = INK;
    ctx.fillStyle = "#555";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 10, y);
    ctx.lineTo(x + 10, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x - 12, y, 6, 0, Math.PI * 2);
    ctx.arc(x + 12, y, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  function muscle() {
    limb(-18, -8, -30, 2);
    limb(20, -8, 32, 2);
    ctx.fillStyle = "#f0c9a4";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-42, -8);
    ctx.quadraticCurveTo(-50, -96, 0, -108);
    ctx.quadraticCurveTo(50, -96, 42, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = `26px "Lilita One", "Trebuchet MS", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("M", 0, -48);
    dumbbell(-34, -78);
    dumbbell(36, -86);
    dots(0, -74, 6);
    frown(0, -62, 6);
  }

  function grill() {
    limb(-16, -6, -26, 0);
    limb(16, -6, 26, 0);
    limb(-28, -48, -46, -28);
    limb(28, -48, 46, -28);
    ctx.fillStyle = "#ff8a2a";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    for (let i = -2; i <= 2; i += 1) {
      ctx.beginPath();
      ctx.moveTo(i * 14 - 7, -102);
      ctx.lineTo(i * 14, -128);
      ctx.lineTo(i * 14 + 7, -102);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = "#e7ebef";
    ctx.fillRect(-36, -104, 72, 88);
    ctx.strokeRect(-36, -104, 72, 88);
    eye(-16, -72, 1.25);
    eye(16, -72, 1.25);
    ctx.fillStyle = "#222";
    ctx.fillRect(-24, -46, 48, 22);
    ctx.strokeRect(-24, -46, 48, 22);
    ctx.fillStyle = "#fffaf4";
    for (let i = -18; i <= 14; i += 8) {
      ctx.beginPath();
      ctx.moveTo(i, -44);
      ctx.lineTo(i + 4, -28);
      ctx.lineTo(i + 8, -44);
      ctx.fill();
    }
  }

  function spiral(x, y, r) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, r * 0.5, 0.4, Math.PI * 1.7);
    ctx.stroke();
  }

  function alba() {
    limb(-16, -8, -26, 0);
    limb(16, -8, 26, 0);
    ctx.fillStyle = "#f7f1e4";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, -40, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-16, -68, 12, 0.4, Math.PI * 1.7);
    ctx.stroke();
    spiral(-12, -44, 9);
    spiral(12, -44, 9);
    smile(0, -26, 10);
  }

  function wise() {
    limb(-8, -6, -12, 0);
    limb(8, -6, 12, 0);
    ctx.fillStyle = "#f4efe4";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.fillRect(-14, -52, 28, 40);
    ctx.strokeRect(-14, -52, 28, 40);
    ctx.fillStyle = "#f0c9a4";
    ctx.beginPath();
    ctx.arc(0, -66, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-12, -78);
    ctx.quadraticCurveTo(-30, -60, -16, -36);
    ctx.moveTo(12, -78);
    ctx.quadraticCurveTo(30, -60, 16, -36);
    ctx.moveTo(-12, -78);
    ctx.quadraticCurveTo(0, -98, 14, -76);
    ctx.stroke();
    dots(0, -68, 4);
    smile(0, -58, 4);
  }

  function dad() {
    limb(-8, -6, -14, 0);
    limb(8, -6, 14, 0);
    ctx.fillStyle = "#3a3128";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.fillRect(-14, -46, 28, 34);
    ctx.strokeRect(-14, -46, 28, 34);
    ctx.fillStyle = "#f0c9a4";
    ctx.beginPath();
    ctx.arc(0, -58, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#161616";
    ctx.beginPath();
    ctx.moveTo(-12, -54);
    ctx.quadraticCurveTo(0, -36, 12, -54);
    ctx.lineTo(10, -22);
    ctx.quadraticCurveTo(0, -10, -10, -22);
    ctx.closePath();
    ctx.fill();
    dots(0, -64, 4);
  }

  function nurse() {
    limb(-8, -6, -12, 0);
    limb(8, -6, 12, 0);
    ctx.fillStyle = "#fff";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.fillRect(-16, -52, 32, 40);
    ctx.strokeRect(-16, -52, 32, 40);
    ctx.fillStyle = "#f0c9a4";
    ctx.beginPath();
    ctx.arc(0, -64, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff";
    ctx.fillRect(-16, -84, 32, 12);
    ctx.strokeRect(-16, -84, 32, 12);
    ctx.fillStyle = "#e23d3d";
    ctx.fillRect(-2, -82, 4, 8);
    ctx.fillRect(-5, -80, 10, 3);
    dots(0, -66, 4);
    smile(0, -58, 4);
  }

  function hairy() {
    limb(-6, -4, -12, 0);
    limb(8, -4, 14, 0);
    scribble(0, -40, 30, 48);
    dots(0, -36, 4);
  }

  function doctor() {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -44);
    ctx.lineTo(0, -8);
    ctx.moveTo(0, -32);
    ctx.lineTo(-22, -16);
    ctx.moveTo(0, -32);
    ctx.lineTo(20, -42);
    ctx.moveTo(0, -8);
    ctx.lineTo(-12, 0);
    ctx.moveTo(0, -8);
    ctx.lineTo(12, 0);
    ctx.stroke();
    scribble(0, -58, 16, 28);
  }

  function scammer() {
    camper();
    label(0, -86, "$0", 14);
  }

  function backpack() {
    ctx.fillStyle = "#c4554a";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.fillRect(-18, -52, 36, 42);
    ctx.strokeRect(-18, -52, 36, 42);
    ctx.beginPath();
    ctx.moveTo(-10, -52);
    ctx.quadraticCurveTo(-16, -70, 0, -64);
    ctx.quadraticCurveTo(16, -70, 10, -52);
    ctx.stroke();
    ctx.fillStyle = "#1a1a1a";
    ctx.beginPath();
    ctx.arc(8, -30, 4, 0, Math.PI * 2);
    ctx.fill();
    dots(-2, -36, 4);
    frown(0, -26, 4);
  }

  function sussy() {
    ctx.fillStyle = "#e6c36a";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-14, -44);
    ctx.lineTo(14, -40);
    ctx.lineTo(12, -8);
    ctx.lineTo(-12, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-8, -44);
    ctx.lineTo(-2, -52);
    ctx.lineTo(6, -42);
    ctx.stroke();
    dots(0, -28, 4);
    smile(0, -20, 3);
  }

  function scribble(x, y, r, n) {
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    const count = n || 18;
    for (let i = 0; i < count; i += 1) {
      const a = i * 2.35;
      const rad = r * (0.28 + (i % 5) * 0.15);
      ctx.moveTo(x + Math.cos(a) * rad * 0.25, y + Math.sin(a * 1.2) * rad * 0.25);
      ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a * 1.6) * rad * 0.8);
    }
    ctx.stroke();
    ctx.restore();
  }

  function shadow(x, y, r) {
    ctx.fillStyle = "rgba(40,30,20,.16)";
    ctx.beginPath();
    ctx.ellipse(x, y, r, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function label(x, y, text, size, color) {
    ctx.fillStyle = color || INK;
    ctx.font = `${size}px "Patrick Hand", "Comic Sans MS", cursive`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y);
  }

  function loop(now) {
    const dt = Math.min(0.033, (now - loop.last) / 1000 || 0);
    loop.last = now;
    if (mode === "play") updatePlay(dt);
    else if (mode === "chase") updateChase(dt);
    else {
      time += dt;
      if (mode === "title") updateTitle(dt);
    }
    updateMusic(dt);
    draw();
    clearEdges();
    requestAnimationFrame(loop);
  }
  loop.last = 0;

  window.addEventListener("keydown", (e) => {
    const tag = e.target && e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
    if ((e.code === "Enter" || e.code === "Space") && e.target instanceof HTMLButtonElement) return;
    if (!e.repeat) setHeld(e.code, true);
    audio();
  });
  window.addEventListener("keyup", (e) => setHeld(e.code, false));
  window.addEventListener("blur", () => {
    for (const key of Object.keys(held)) held[key] = false;
  });

  for (const button of document.querySelectorAll("#pad button")) {
    const act = button.dataset.hold;
    button.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      button.setPointerCapture(e.pointerId);
      setHeld(act, true);
      audio();
    });
    const release = () => setHeld(act, false);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
  }

  function onMenuClick(e) {
    const button = e.target.closest("[data-act]");
    if (!button || button.disabled || trip) return;
    audio();
    onAction(button.dataset.act, button.dataset.arg);
  }
  window.addEventListener("pointerdown", () => audio());
  panel.addEventListener("click", onMenuClick);
  titleLayer.addEventListener("click", onMenuClick);
  muteBtn.addEventListener("click", () => {
    audio();
    muted = !muted;
    setMix();
    syncChrome();
  });
  pauseBtn.addEventListener("click", () => {
    if (mode === "play" || mode === "chase") {
      pausedFrom = mode;
      mode = "pause";
      render();
    }
  });

  window.addEventListener("resize", () => {
    if (buttonsChoice === null) buttonsOn = autoButtons();
    fit();
    syncChrome();
  });
  fit();

  function menuKeys() {
    if (pressedPause()) {
      if (mode === "play" || mode === "chase") {
        pausedFrom = mode;
        mode = "pause";
        render();
      } else if (mode === "pause") {
        mode = pausedFrom;
        render();
      }
    } else if (pressedConfirm()) {
      if (mode === "title") onAction(save.unlocked > 1 ? "continue" : "start");
      else if (mode === "story") onAction("next");
      else if (mode === "pause") onAction("resume");
      else if (mode === "over") onAction("retry");
      else if (mode === "chaseover") onAction("retry-chase");
      else if (mode === "ending") onAction("again");
    }
  }

  const originalClear = clearEdges;
  clearEdges = () => {
    menuKeys();
    originalClear();
  };

  render();
  requestAnimationFrame(loop);
})();