/* 大吾＆巨金怪 — 來源：brybry 遊戲資料表（trainerId 10090000000，2026-12-14 取得，首次推出 2020-02-14）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10090000000",
    "releaseDate": "2020-02-14",
    "name": "大吾＆巨金怪",
    "short": "大吾",
    "mon": "巨金怪",
    "type": "steel",
    "weak": "ghost",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "鋼",
      "豐緣",
      "冠軍",
      "石頭愛好者",
      "宇宙中心"
    ],
    "themeSkills": [
      {"tag": "鋼", "type": "steel", "atk": 30},
      {"tag": "豐緣", "atk": 8},
      {"tag": "冠軍", "atk": 8},
      {"tag": "石頭愛好者", "atk": 9},
      {"tag": "宇宙中心", "atk": 9}
    ],
    "stats": {
      "hp": [
        80,
        136,
        190,
        399,
        443,
        487,
        619
      ],
      "atk": [
        25,
        80,
        131,
        340,
        384,
        428,
        560
      ],
      "def": [
        17,
        41,
        62,
        150,
        170,
        190,
        250
      ],
      "spa": [
        10,
        29,
        47,
        113,
        125,
        137,
        173
      ],
      "spd": [
        13,
        37,
        58,
        146,
        166,
        186,
        246
      ],
      "spe": [
        14,
        47,
        77,
        198,
        222,
        246,
        318
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 110,
      "spa": 100,
      "spd": 110,
      "spe": 100
    },
    "moves": [
      {
        "id": 309,
        "name": "彗星拳",
        "desc": "有２０％的機率會提高自己的攻擊１階段。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 55,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 1,
            "chance": 0.2
          }
        ],
        "requires": {
          "k": "notMega"
        },
        "requiresLabel": "超級進化後換成鐵頭",
        "hideWhenUnavailable": true,
        "notes": "20% 機率提高自己的攻擊，依「有機率的追加效果」設定（預設當作沒發生）。超級進化後第 1 招換成鐵頭（MonsterVariation form 1 的 move1Id 是 442）。"
      },
      {
        "id": 19010,
        "name": "力量強化",
        "desc": "提高自己的攻擊２階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 2
          }
        ]
      },
      {
        "id": 442,
        "name": "鐵頭",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 92,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 10900,
        "name": "誰叫我是第一呢",
        "desc": "提高自己的防禦１階段。讓自己變成下次必中要害狀態。當巨金怪已經變成超級巨金怪時，還會讓自己變成挺住狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 1
          },
          {
            "op": "critNext",
            "who": "self"
          },
          {
            "op": "note",
            "text": "超級巨金怪：自己變成挺住狀態（未模擬）",
            "if": {
              "k": "mega"
            }
          }
        ],
        "notes": "「當巨金怪已經變成超級巨金怪時，還會讓自己變成挺住狀態」挺住狀態引擎沒有追蹤，只在記錄裡提示。"
      },
      {
        "id": 418,
        "name": "子彈拳",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 75,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "requires": {
          "k": "mega"
        },
        "requiresLabel": "需要超級進化",
        "hideWhenUnavailable": true,
        "notes": "超級進化後第 3 招由鐵頭換成子彈拳（MonsterVariation form 1 的 move3Id 是 418）；鐵頭在兩個形態都有，所以編成鐵頭常駐、彗星拳限超級進化前、子彈拳限超級進化後。子彈拳是快攻招式（Move.tags QuickMove），計量槽消耗 0、使用次數 3。"
      }
    ],
    "sync": {
      "id": 60700,
      "name": "漂泊藏石家之彗星拳",
      "desc": "變成超級巨金怪直到對戰結束。",
      "group": "sync",
      "type": "steel",
      "cat": "phys",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "notes": "變成超級巨金怪：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。"
    },
    "max": null,
    "passives": [
      {
        "id": 13010703,
        "name": "一齊機會時威力提升３",
        "desc": "一齊機會時，會提高招式的威力。",
        "notCounted": "「一齊機會時」的威力提升：模擬器沒有一齊機會。",
        "notes": "「一齊機會時」（英文 Power Chain，unity bonus）的觸發條件引擎沒有對應機制，所以沒有編威力加成（官方效果資料 13010703：+30%）。PoMaTools 把它當成無條件招式 +30%，但觸發條件不明，照做可能高估，使用者決定維持不編碼（2026-12-19）。"
      },
      {
        "id": 18020901,
        "name": "全種類下降無效",
        "desc": "所有的能力都不會降低。",
        "statImmune": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva",
          "crit"
        ]
      }
    ],
    "saPassive": {
      "id": 32011801,
      "name": "最強最厲害的自信",
      "desc": "當自己的防禦提高時，會提高招式和拍組招式的威力。首次使出拍組招式時，會讓我方全體拍組變成挺住狀態。當使出有快攻效果的招式時，會提高我方全體拍組的下次物理招式威力增強１階段。",
      "power": [
        {
          "scope": "moveAndSync",
          "value": 0.5,
          "cond": {
            "k": "selfStatUp",
            "stat": "def"
          }
        }
      ],
      "triggers": [
        {
          "on": "afterMove",
          "moveId": 418,
          "do": [
            {
              "op": "upNext",
              "who": "allies",
              "cat": "phys",
              "n": 1
            }
          ]
        }
      ],
      "notCounted": "挺住狀態：不計算我方受到的傷害。",
      "notes": "PassiveSkillChild：13081305 防禦提升時寶可夢招式及拍組招式↑５（+50%，依通用規則等級 × 10%，條件是自己的防禦階段大於 0）、17042101 首次拍組招式後賦予挺住Ｇ、17073909 快攻招式後賦予物理增強(１)Ｇ（快攻招式只有子彈拳 418）。"
    },
    "grid": [
      tile(1009000000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1009000001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1009000002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1009000003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1009000004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1009000005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1009000006, 1, -2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1009000007, 2, -3, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1009000008, 3, -4, 2, 24, { name: "彗星拳：威力+4", kind: "power", moveId: 309, value: 4 }),
      tile(1009000009, 1, -3, 2, 24, { name: "彗星拳：威力+4", kind: "power", moveId: 309, value: 4 }),
      tile(1009000010, 2, -4, 6, 72, {
        name: "彗星拳：招式後招式計量槽增加2", kind: "passive", moveId: 309,
        effect: {
          id: 12020102,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 309, do: [{ op: "gauge", n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1009000011, 3, -5, 2, 24, { name: "彗星拳：威力+4", kind: "power", moveId: 309, value: 4 }),
      tile(1009000012, 1, -4, 2, 24, { name: "彗星拳：威力+4", moveLevel: 2, kind: "power", moveId: 309, value: 4 }),
      tile(1009000013, 2, -5, 6, 72, {
        name: "彗星拳：招式後招式計量槽增加2", moveLevel: 2, kind: "passive", moveId: 309,
        effect: {
          id: 12020102,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 309, do: [{ op: "gauge", n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1009000014, 3, -6, 3, 36, { name: "彗星拳：威力+4", moveLevel: 2, kind: "power", moveId: 309, value: 4 }),
      tile(1009000015, 1, -5, 3, 36, { name: "彗星拳：威力+4", moveLevel: 3, kind: "power", moveId: 309, value: 4 }),
      tile(1009000016, 2, -6, 10, 120, {
        name: "彗星拳：提升機率↑1", moveLevel: 3, kind: "passive", moveId: 309,
        effect: {
          statUpChanceMultiplier: 2,
          notes: "提升機率↑1：依官方效果資料 22010501，成功率變成 2 倍。只提高彗星拳本身的追加效果：彗星拳的攻擊+1 20% → 40%。依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "當招式的追加效果可提高能力值時，會提高該追加效果的成功率。"
      }),
      tile(1009000017, -1, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1009000018, -2, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1009000019, -3, 4, 7, 84, {
        name: "力量強化：招式後招式次數回復3", kind: "passive", moveId: 19010,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 19010, do: [{ op: "restoreUse", moveId: 19010, n: 1, chance: 0.4 }] }],
          notes: "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1009000020, -1, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1009000021, -2, 4, 4, 48, { name: "防禦+10", kind: "stat", stat: "def", value: 10 }),
      tile(1009000022, -3, 5, 5, 60, { name: "攻擊+10", kind: "stat", stat: "atk", value: 10 }),
      tile(1009000023, -1, 4, 7, 84, {
        name: "誰叫我是第一呢：招式後招式次數回復3", moveLevel: 2, kind: "passive", moveId: 10900,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 10900, do: [{ op: "restoreUse", moveId: 10900, n: 1, chance: 0.4 }] }],
          notes: "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1009000024, -2, 5, 4, 48, { name: "特防+10", moveLevel: 2, kind: "stat", stat: "spd", value: 10 }),
      tile(1009000025, -3, 6, 8, 96, {
        name: "寶可夢出招後特防↑Ｇ１", moveLevel: 2, kind: "passive",
        effect: {
          id: 18043701,
          triggers: [{ on: "afterMove", do: [{ op: "stat", who: "allies", stat: "spd", n: 1, chance: 0.2 }] }],
          notes: "20% 機率，依「有機率的追加效果」設定（預設當作沒發生）。算一次能力提高（allyStatUp）。"
        },
        encoded: true, desc: "在寶可夢使出招式時，有２０％的機率會提高我方全體拍組的特防１階段。"
      }),
      tile(1009000026, -1, 5, 4, 48, {
        name: "解除異常狀態", moveLevel: 3, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1009000027, -2, 6, 8, 96, {
        name: "寶可夢出招後防禦↑２", moveLevel: 3, kind: "passive",
        effect: {
          id: 18040802,
          triggers: [{ on: "afterMove", do: [{ op: "stat", who: "self", stat: "def", n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "在寶可夢使出招式時，有３０％的機率會提高自己的防禦１階段。"
      }),
      tile(1009000028, 2, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1009000029, 3, -1, 5, 60, { name: "鐵頭：威力+5", kind: "power", moveId: 442, value: 5 }),
      tile(1009000030, 2, 0, 3, 36, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1009000031, 3, 0, 5, 60, { name: "鐵頭：威力+5", moveLevel: 2, kind: "power", moveId: 442, value: 5 }),
      tile(1009000032, 1, 1, 3, 36, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1009000033, 2, 1, 6, 72, {
        name: "鐵頭：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 442,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 442, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1009000034, 3, 1, 10, 120, {
        name: "鐵頭：妨害機率提升１", moveLevel: 3, kind: "passive", moveId: 442,
        effect: {
          id: 22010201, statusChanceMultiplier: 2, statusFamily: "interference",
          notes: "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍。只作用在「狀態」類追加效果（畏縮）。", moveId: 442
        },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1009000035, 1, 2, 5, 60, { name: "鐵頭：威力+5", moveLevel: 2, kind: "power", moveId: 442, value: 5 }),
      tile(1009000036, 2, 2, 5, 60, { name: "鐵頭：威力+5", moveLevel: 3, kind: "power", moveId: 442, value: 5 }),
      tile(1009000037, -2, 1, 3, 36, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1009000038, -3, 1, 5, 60, { name: "攻擊+10", kind: "stat", stat: "atk", value: 10 }),
      tile(1009000039, -2, 0, 10, 120, {
        name: "依攻擊升幅拍組招式↑", kind: "passive",
        effect: {
          id: 16010601, power: [{ scope: "sync", stat: "atk", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }],
          notes: "依官方效果資料（PassiveSkillElement 16010601），攻擊 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        encoded: true, desc: "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1009000040, -3, 0, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1009000041, -1, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1009000042, -2, -1, 8, 96, {
        name: "拍組招式後ＨＰ中回復2", moveLevel: 2, kind: "passive",
        effect: {
          id: 11010602, triggers: [{ on: "afterSync", do: [{ op: "healMaxHp", percent: 40 }] }],
          notes: "回復自己最大 HP 的 40%，以 healMaxHp 表示。"
        },
        encoded: true, desc: "使出拍組招式後，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      }),
      tile(1009000043, -3, -1, 10, 120, {
        name: "再次挺住２", moveLevel: 3, kind: "passive", effect: null, encoded: false,
        desc: "除了特定情況之外，當挺住的效果使ＨＰ剩下１時，有３０％的機率會讓自己再次變成挺住狀態。"
      }),
      tile(1009000044, -1, -2, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1009000045, -2, -2, 10, 120, {
        name: "子彈拳：寶可夢出招後要害率↑９", moveLevel: 3, kind: "passive", moveId: 418,
        effect: { id: 18043609, triggers: [{ on: "afterMove", moveId: 418, do: [{ op: "stat", who: "self", stat: "crit", n: 1 }] }] },
        encoded: true, desc: "在寶可夢使出招式時，會提高自己的擊中要害率１階段。"
      }),
      tile(1009000046, 0, -3, 5, 60, { name: "漂泊藏石家之彗星拳：威力+25", moveLevel: 3, kind: "power", moveId: 60700, value: 25 }),
      tile(1009000047, 0, 3, 5, 60, { name: "漂泊藏石家之彗星拳：威力+25", moveLevel: 3, kind: "power", moveId: 60700, value: 25 }),
      tile(1009000048, 0, -2, 5, 60, {
        name: "畏縮無效", moveLevel: 2, kind: "passive", effect: { id: 17010801, immune: ["flinch"] }, encoded: true,
        desc: "不會陷入畏縮狀態。"
      }),
      tile(1009000049, 0, -4, 10, 120, {
        name: "拍組招式後防禦下降Ｇ2", moveLevel: 4, kind: "passive",
        effect: { id: 18107702, triggers: [{ on: "afterSync", do: [{ op: "stat", who: "opps", stat: "def", n: -2 }] }] },
        encoded: true, desc: "使出拍組招式後，會降低對手全體拍組的防禦２階段。"
      }),
      tile(1009000050, -1, -3, 10, 120, {
        name: "子彈拳：攻擊時賦予畏縮９", moveLevel: 5, kind: "passive", moveId: 418,
        effect: {
          id: 17041309,
          triggers: [{ on: "afterAttackHit", moveId: 418, do: [{ op: "status", who: "hitTargets", kind: "flinch" }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，會讓對手陷入畏縮狀態。"
      }),
      tile(1009000051, 0, 2, 7, 84, {
        name: "防禦提升時拍組招式威力提升3", moveLevel: 2, kind: "passive",
        effect: {
          id: 16014903, power: [{ scope: "sync", value: 0.3, cond: { k: "selfStatUp", stat: "def" } }],
          notes: "防禦提升時拍組招式威力提升３：+30%（每階 10%），條件是自己的防禦階段大於 0。"
        },
        encoded: true, desc: "當自己的防禦提高時，會提高拍組招式的威力。"
      }),
      tile(1009000052, 0, 4, 10, 120, {
        name: "首次拍組招式後下次傷害防禦", moveLevel: 4, kind: "passive", effect: null, encoded: false,
        desc: "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      }),
      tile(1009000053, 1, 3, 10, 120, { name: "擊中要害無效", moveLevel: 5, kind: "passive", effect: null, encoded: false, desc: "對手的攻擊不會擊中要害。" }),
      tile(1800102702, -4, 2, 0, 5, { name: "漂泊藏石家之彗星拳：威力+30", kind: "power", moveId: 60700, value: 30 }),
      tile(1800102703, -4, 3, 0, 5, { name: "漂泊藏石家之彗星拳：威力+30", kind: "power", moveId: 60700, value: 30 }),
      tile(1800102704, -4, 4, 0, 5, { name: "漂泊藏石家之彗星拳：威力+30", kind: "power", moveId: 60700, value: 30 })
    ],
    "luckyExclusive": [
      {
        "key": "ex13010405",
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000248，PotentialLot 707004 三選一之一）。"
      },
      {
        "key": "ex13010603",
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000248，PotentialLot 707004 三選一之一）。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強2",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000248，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 0；這是舊拍組，Trainer 表沒有 EX 體系欄位，exRole 取 PoMaTools 的 2（hasEX true）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeP、exRole support。",
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2020-02-14 取自 PoMaTools 的 _startDate（UTC，2020-02-14T06:00:00Z）。",
      "超級進化：拍組招式「漂泊藏石家之彗星拳」讓巨金怪超級進化，引擎在第一次拍組招式之前套用 megaScale（MonsterVariation form 1：攻擊 ×1.2、防禦和特防 ×1.1，其餘 ×1）；超級進化後「上場時」類的石盤會再觸發一次，「首次上場時」類不會。",
      "超級進化後的招式：第 1 招彗星拳→鐵頭、第 3 招鐵頭→子彈拳（MonsterVariation form 1 的 move1Id 442、move3Id 418）。鐵頭編成常駐、彗星拳和子彈拳用 requires（notMega／mega）區分。",
      "被動「一齊機會時威力提升３」（13010703）：觸發條件引擎沒有對應機制，未編碼（這是這組的主要威力被動，輸出會偏低）。",
      "石盤「彗星拳：提升機率↑1」（22010501）依官方效果資料編成 ×２（彗星拳的攻擊+1 20% → 40%）。未編碼：「再次挺住２」「首次拍組招式後下次傷害防禦」「擊中要害無效」（只影響我方受到的傷害）、超覺醒「首次拍組招式後賦予挺住Ｇ」（挺住狀態不追蹤）。",
      "石盤「鐵頭：妨害機率提升１」依官方效果資料成功率 ×２（statusChanceMultiplier），只作用於鐵頭的畏縮。",
      "石盤「拍組招式後ＨＰ中回復２」以 healMaxHp 40%（最大 HP 的 40%）表示。",
      "石盤／被動的機率效果（招式後招式計量槽增加 30%／40%、寶可夢出招後特防↑Ｇ１ 20%、寶可夢出招後防禦↑２ 30%、招式後招式次數回復 40%、彗星拳 20% 提高攻擊）依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具的石盤依規則用 afterTrainer 加 moveId。",
      "「防禦提升時拍組招式威力提升３」「防禦提升時寶可夢招式及拍組招式↑５」依通用規則等級 × 10%（+30%、+50%）。「依攻擊升幅拍組招式↑」依官方效果資料 16010601 逐階計算。",
      "子彈拳「快攻」效果：快攻招式後的超覺醒效果以 afterMove 加 moveId 418 編碼；快攻本身（搶先行動等）引擎不模擬。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾（itemId 540000000248，PotentialLot 707004 三選一）。",
      "沒有極巨化或太晶化資料（PoMaTools features 的 dynamax、tera 都是 false）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
