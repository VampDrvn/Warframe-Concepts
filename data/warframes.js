export const warframes = [
  {
    "id": "vorath",
    "tileColors": [
      "#642b2d",
      "#191b23"
    ],
    "name": "Vorath",
    "epithet": "Relentless Blood-Hunter",
    "complexity": 4,
    "tip": "Hunt and increase your Vitae Meter to evolve Voraths kit and become more powerful",
    "description": "Death's relentless hunter stalks the shadows. Vorath dashes through enemies to deal devastating damage, siphoning blood from his prey.",
    "roles": [
      "Damage",
      "Survival"
    ],
    "rank0Stats": {
      "health": 800,
      "shield": 0,
      "armor": 550,
      "energy": 0
    },
    "stats": {
      "health": 900,
      "shield": 0,
      "armor": 550,
      "energy": 0
    },
    "passive": {
      "name": "Vitae Thirst",
      "description": "Vorath has no energy; instead, his abilities cost a percentage of his max health. Overhealing from hemorrhaged enemies or Transfusion builds Vorath’s Vitae meter, evolving his kit through the mission."
    },
    "abilities": [
      {
        "name": "Lacerate",
        "description": "Vorath dematerializes and dashes forward, slicing through enemies. enemies hit by the slash will have a 25% chance to have hemorrhage applied. Any enemy with a hemorrhage mark will panic for 5-10 seconds, and will glow and be visible through all obstacles. killing a marked enemy will heal Vorath for a percentage of his max health, and grant a speed/parkour velocity boost.",
        "progression": [
          "Stage 2: Damage is doubled and width is increased.",
          "Stage 3: Applies a forced slash proc to each target hit."
        ]
      },
      {
        "name": "Asphyxiate",
        "description": "Vorath dissolves himself into a cloud of smoke, pulling in enemies and dealing continuous slash damage to enemies in range. bullets and melee attacks will pass through Vorath (splash damage like a grenade or toxin eximus will still deal damage).",
        "progression": [
          "Stage 2: Cloud radius is increased.",
          "Stage 3: Pull speed is increased."
        ]
      },
      {
        "name": "Transfusion",
        "description": "Varoth siphons enemy health in a cone in front of him, dealing true damage and applying 3 forced slash procs as he sends them into a panic (uses the same panic mechanism from hemorrhaged enemies).",
        "progression": [
          "Stage 2: Cone range and width increases.",
          "Stage 3: The cone becomes a 360° radial siphon around Vorath."
        ]
      },
      {
        "name": "Pestilence",
        "description": "Vorath dissolves into a smoke vortex, spitting out a swarm of bats from the center of the cloud. Bats will target enemies around Vorath, dealing slash damage and slowing them down, with a 25% chance to apply or refresh hemorrhage.",
        "progression": [
          "Stage 2: Radius increases and each bat hit applies a forced slash proc.",
          "Stage 3: Bats strike one additional enemy."
        ]
      }
    ],
    "notes": [
      {
        "label": "Stage 1 · 0% Vitae",
        "text": "Base abilities."
      },
      {
        "label": "Stage 2 · 50% Vitae",
        "text": "Hemorrhaged enemies take +50% Slash damage from all sources."
      },
      {
        "label": "Stage 3 · 85% Vitae",
        "text": "Hemorrhaged enemies detonate on death, dealing Slash damage to nearby enemies that scales with their max health. They also receive 3 forced Slash procs, with a 25% chance to spread the Hemorrhage mark to a nearby enemy."
      },
      {
        "label": "Stage 3 bonus",
        "text": "+35% max Health and +30% Armor."
      }
    ]
  },
  {
    "id": "sutara",
    "tileColors": [
      "#747782",
      "#1d2029"
    ],
    "name": "Sutara",
    "epithet": "The Silver Seamstress",
    "complexity": 3,
    "tip": "Cast Tapestry in hallways or around defense objections to stop enemies in their tracks with Acupuncture",
    "description": "The Orokins beloved seamstress, Sutara uses her thread & needles to paralyze enemies, unravelling them to the ground.",
    "roles": [
      "Crowd Control",
      "Survival"
    ],
    "rank0Stats": {
      "health": 270,
      "shield": 450,
      "armor": 185,
      "energy": 175
    },
    "stats": {
      "health": 370,
      "shield": 550,
      "armor": 185,
      "energy": 225
    },
    "passive": {
      "name": "Acupuncture",
      "description": "Enemies with 5 puncture procs trigger Acupuncture, paralyzing them in place for 4 seconds. Paralyzed enemies take more critical damage."
    },
    "abilities": [
      {
        "name": "Suture",
        "description": "Sutara lashes her whip through the air, launching a wave of needles in front of her. Each needle deals puncture damage with a guaranteed puncture proc. A paralyzed enemy hit with a needle will cause the needle to split off and ricochet to 3 enemies within 10m.",
        "progression": []
      },
      {
        "name": "Spindle",
        "description": "Sutara throws down a metallic spindle, lasting for 18 seconds. The spindle tethers and pulls up to 10 enemies within 16m,. Tethered enemies will take 1 puncture proc each second. Killing a tethered enemy will trigger the spindle to pull in a new enemy.",
        "progression": []
      },
      {
        "name": "Unravel",
        "description": "Sutara raises her hand, snapping her thread from each enemy within 22m effected by Acupuncture, restoring her shields (overflows into overguard) and granting up to 90% damage reduction. Enemies will get pulled to the ground and lose their puncture procs upon cast.",
        "progression": []
      },
      {
        "name": "Tapestry",
        "description": "Sutara pulls her needles down from the sky, raining down around her, embedding into the ground leaving behind a silver thread. enemies that get hit by the needle or walk into the threads will take continuous damage and have one puncture proc be applied each second they are touching a thread.",
        "progression": []
      }
    ]
  },
  {
    "id": "aevum",
    "tileColors": [
      "#31516a",
      "#171c27"
    ],
    "name": "Aevum",
    "epithet": "Temporal Tinkerer",
    "complexity": 4,
    "tip": "Remember to keep an eye on your energy, keep it maxed out to ensure enemies remain frozen in time.",
    "description": "N/A",
    "roles": [
      "Crowd Control"
    ],
    "rank0Stats": {
      "health": 270,
      "shield": 270,
      "armor": 420,
      "energy": 250
    },
    "stats": {
      "health": 370,
      "shield": 370,
      "armor": 420,
      "energy": 300
    },
    "passive": {
      "name": "Temporal Drag",
      "description": "All enemies within affinity range are slowed by 10%."
    },
    "abilities": [
      {
        "name": "Chronal Decoy",
        "description": "Aevum rewinds backwards 5m, leaving behind an aberration of himself for 5 seconds. the aberration is targeted instead of Aevum, absorbing enemy attacks for those 5 seconds then exploding, dealing 200% of the absorbed damage.",
        "progression": []
      },
      {
        "name": "Stasis Field",
        "description": "Aevum distorts time around him, slowing down enemies, bullets, and projectiles inside of the field. slow percentage scales with aevums current energy, freezing everything in place when near max, slowly speeding back up as energy drains.",
        "progression": []
      },
      {
        "name": "Time Fracture",
        "description": "Aevum fractures himself throughout time, splitting into temporal copies that dash through enemies, slashing through them dealing blast damage with a guaranteed blast proc on hit.",
        "progression": []
      },
      {
        "name": "Breached Core",
        "description": "Aevum's core unleashes a wave of energy, freezing all enemies in place around him. on cast for 20 seconds, Aevum gains a universal speed buff (fite rate, reload speed, attack speed, casting speed, movement sleep, parkour velocity), damage reduction, and ability efficiency.",
        "progression": []
      }
    ],
    "customSections": [
      {
        "title": "Aevum Lore",
        "text": "A work in progress attempt of creating some lore (it is very unpolished and likely not that good, but it's a start)",
        "type": "page",
        "pageTitle": "Aevum Lore:",
        "pageContent": "Aevum was a tinkerer before he became a warframe, always creating, always pushing the limits of whats possible. he knew his work with time manipulation would result in the orokin empire to punish him just to steal his research, so he created a core that would protect his mind, his knowledge, and implanted it into his own body, determined to continue living on, even as a biomechanical suit of his own design. After he became a warframe, the tenno used him just like a very other frame, as a tool, a weapon.. until one day, the core activated, connecting to the tennos mind that was piloting aevums suit through their own transference, and siphoning it into the core, killing the young tenno and allowing him to take full control of his newfound body and abilities. From years on, he continued to tinker, improve himself, his body, until the orokin empire became aware of his doings and sent the entire army of theirs after him, terrified of his capabilities. He fought against that entire army of dax and warframes alike, unwilling to let his work be destroyed....\n\nthe intro cutscene thing i pictured was like- it starts with Aevum tinkering with something off camera, he feels something off and gently looks up at his machine, likely analyzing the multiple foot steps, their intention or something idk, maybe he could blink and shift slightly indicating that he manipulated time even for us watching, and did some scouting then came back and nothing changed for us, but it then pans over to the army of dax soldiers racing towards him. he puts down his tools, stands up and turns around casually, and just walks towards them. he checks something on his arm, then bullets start flying towards him. his body pulses as a wave explodes out from his body, freezing everything in place as he walks past, staring at the dax frozen in place. he passes by a few warframes, Excalibur, mag, rhino, limbo, loki, volt, all completely frozen, except for gauss.. who aevum sees ever so slightly moving towards him. aevum studies gauss and is impressed with a slight bit of worry. aevum continues walking through the crowd after lifting his foot and tripping gauss. he then uses his third ability and slashes through half of the army in a blink of an eye. every dax and warframe drop dead at once, causing the rest of the army to retreat, one dax slipping and falling in front of aevum, grabbing his sword and attempting to slash at aevum. aevum uses his first ability, blinking backwards causing the dax soldier to slice through aevums temporal decoy, in fear seeing aevum standing further away behind the decoy pointing a gun at the dax and pulling the trigger. he comes in close, grabbing the dax by his neck and studying the dead body, throwing him back down the floor and walking off, casting his four, and vanishing in the blink of an eye as you hear a sonic boom"
      }
    ]
  },
  {
    "id": "mycel",
    "tileColors": [
      "#4c684a",
      "#171e1b"
    ],
    "name": "Mycel",
    "epithet": "Spore-Weaver",
    "complexity": 4,
    "tip": "When using Parasitic Shift, search for stronger hosts to deal more damage to enemies",
    "description": "A living hive-mind of mycelium and toxin, Mycel thrives in dense crowds.",
    "roles": [
      "Crowd Control",
      "Damage"
    ],
    "rank0Stats": {
      "health": 900,
      "shield": 0,
      "armor": 350,
      "energy": 350
    },
    "stats": {
      "health": 1000,
      "shield": 0,
      "armor": 350,
      "energy": 400
    },
    "passive": {
      "name": "Mycotoxin",
      "description": "Mycel gains +50% status damage and +50% status duration on Gas procs."
    },
    "abilities": [
      {
        "name": "Inoculate",
        "description": "Mycel fires a barrage of spore-barbs that burrow into enemies applying gas status procs and marks the enemy as an Inoculated host. If an enemy is killed while Inoculated, a spore blossom will spawn in its place. Enemies hit by the spore-barbs are stripped of 40% of their armor (scales with strength).",
        "progression": []
      },
      {
        "name": "Rhizome Web",
        "description": "Casting rhizome web will spread mycelium, linking to all spore blossoms within 20m of Mycel, sharing status procs between all enemies touching the fungal network while granting Mycel and allies health regen & damage reduction.",
        "progression": []
      },
      {
        "name": "Spore Rupture",
        "description": "Mycel triggers all spore blossoms within 30m to explode, releasing a large gas cloud dealing continuous damage and applying gas procs. Enemies hit by the spore blossoms explosion will become inoculated.",
        "progression": []
      },
      {
        "name": "Parasitic Shift",
        "description": "Mycel will leave its current host, taking over control of an inoculated enemy. The enemy host will gain damage reduction scaled off ability strength, with bonus gas damage scaling with enemy level  and a 50% to apply a gas proc.",
        "progression": []
      }
    ]
  },
  {
    "id": "taro",
    "name": "Taro",
    "epithet": "The Guilded Fool",
    "description": "N/A",
    "tip": "N/A",
    "complexity": 4,
    "tileColors": [
      "#7A121C",
      "#141218"
    ],
    "roles": [
      "Damage",
      "Support"
    ],
    "rank0Stats": {
      "health": 250,
      "shield": 450,
      "armor": 185,
      "energy": 200
    },
    "stats": {
      "health": 350,
      "shield": 550,
      "armor": 185,
      "energy": 300
    },
    "passive": {
      "name": "Fateful Draw",
      "description": "When an enemy is hit by one of Taro's cards, they have a 50% chance to be marked with a suit.\n\nSpades: Triggers a 3m aoe area around the enemy, all enemies within that area have increased damage vulnerability\nHearts: Killing an enemy causes them to drop a health and energy orb.\nClubs: Causes cards and bullets to ricochet off the marked enemy to 3 nearby enemies.\nDiamonds: Shooting an enemy will grant overguard per hit."
    },
    "abilities": [
      {
        "name": "Dealer's Cut",
        "description": "On tap cast, Taro flings a wide fan of cards, embeding into enemies and jamming their weapons while stripping their armor\n\nOn hold cast, Taro charges his hand before firing all cards into a straight line, exploding on contact"
      },
      {
        "name": "House's Favor",
        "description": "On tap cast, Taro summons a ring of cards around himself, granting damage reduction and status immunity\n\nOn hold cast, Taro summons a ring of cards around himself, automatically shooting themselves at enemies, exploding on hit",
        "progression": [
          "both rings can orbit Taro simultaneously"
        ]
      },
      {
        "name": "Fortune's Reach",
        "description": "On tap cast, Taro throws down a ring of cards, embedding into the floor, granting Taro and allis inside the ring shield recharge rate/delay, and energy regen\n\nOn hold cast, Taro surrounds himself with the ring, and any enemies that enter will recieve a marked suit and have their weapons jammed"
      },
      {
        "name": "Final Wager",
        "description": "On tap cast, Taro draws his deck of cards, flinging high crit cards that explode on impact.",
        "progression": [
          "Alt-firing will cause cards implode on impact instead, pulling in enemies and staggering them"
        ]
      }
    ]
  },
  {
    "id": "zhulong",
    "name": "Zhulong",
    "epithet": "Chinese Dragon",
    "complexity": 2,
    "roles": [
      "Damage"
    ],
    "rank0Stats": {
      "health": 550,
      "shield": 125,
      "armor": 300,
      "energy": 225
    },
    "stats": {
      "health": 650,
      "shield": 225,
      "armor": 300,
      "energy": 325
    },
    "passive": {
      "name": "Nian's Dread",
      "description": "Heat procs have a small chance to spread to nearby enemies. chance scales with the amount of heat procs that are on an enemy."
    },
    "abilities": [
      {
        "name": "Bianpao",
        "description": "Zhulong tosses out three bundles of firecrackers, bouncing along the floor detonating with each bounce. Each detonation deals blast damage, staggering enemies, and applies a heat proc."
      },
      {
        "name": "Kongming",
        "description": "On cast, Zhulong will send out lanterns in all directions around herself, slowly rising up as fire rains down beneath them. The fire will deal continuous heat damage and apply a heat proc each second enemies are under the lanterns. Each lantern will explode in a small area when it touches an object or after 5 seconds."
      },
      {
        "name": "Hungbao",
        "description": "On cast, Zhulong will siphon all heat procs from nearby enemies, replacing their procs with blast and healing herself for each proc that was siphoned. Healing past her max health will become bonus max health that will decay over time."
      },
      {
        "name": "Wulong",
        "description": "Zhulong turns into a fast moving dragon and is able to fly in any direction. while in this state, Zhulong is given damage evasion.",
        "progression": [
          "Primary fire button will allow Zhulong to breathe fire in the direction she is looking",
          "Holding the aim will cause Zhulong to float in place"
        ]
      }
    ],
    "tileColors": [
      "#bf9b24",
      "#191b23"
    ],
    "description": "N/A",
    "tip": "N/A"
  },
  {
    "id": "kitsune",
    "name": "Kitsune",
    "epithet": "Chinese Dragon",
    "complexity": 2,
    "roles": [
      "Damage"
    ],
    "rank0Stats": {
      "health": 550,
      "shield": 125,
      "armor": 300,
      "energy": 225
    },
    "stats": {
      "health": 650,
      "shield": 225,
      "armor": 300,
      "energy": 325
    },
    "passive": {
      "name": "WIP",
      "description": "Heat procs have a small chance to spread to nearby enemies. chance scales with the amount of heat procs that are on an enemy."
    },
    "abilities": [
      {
        "name": "Firecracker",
        "description": "Zhulong tosses out three bundles of firecrackers, bouncing along the floor detonating with each bounce. Each detonation deals blast damage, staggering enemies, and applies a heat proc."
      }
    ]
  }
];
