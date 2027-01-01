/* 美極套裝哈烏＆卡璞・鳴鳴 — 來源：brybry 遊戲資料表（trainerId 10098100000，2026-12-14 取得，首次推出 2023-04-28）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10098100000",
    "releaseDate": "2023-04-28",
    "name": "美極套裝哈烏＆卡璞・鳴鳴",
    "short": "美極套裝哈烏",
    "mon": "卡璞・鳴鳴",
    "type": "electric",
    "weak": "ground",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "strikeS",
    "tags": [
      "電",
      "阿羅拉",
      "美極套裝",
      "我行我素",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "電", "type": "electric", "hp": 24, "atk": 24},
      {"tag": "阿羅拉", "hp": 7, "atk": 4},
      {"tag": "美極套裝", "hp": 8, "atk": 5},
      {"tag": "我行我素", "hp": 8, "atk": 5},
      {"tag": "鬥志昂揚", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        100,
        169,
        235,
        499,
        555,
        611,
        779
      ],
      "atk": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        11,
        36,
        60,
        148,
        168,
        188,
        248
      ],
      "spa": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        10,
        34,
        55,
        143,
        163,
        183,
        243
      ],
      "spe": [
        25,
        77,
        125,
        323,
        363,
        403,
        523
      ]
    },
    "moves": [
      {
        "id": 605,
        "name": "魔法閃耀",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 50,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 19680,
        "name": "妖精祈願",
        "desc": "將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "zone",
            "type": "fairy",
            "ex": false
          }
        ]
      },
      {
        "id": 6015,
        "name": "瘋狂電網",
        "desc": "【開放條件】天氣、場地或領域其中之一生效時【封印條件】天氣、場地和領域全部解除時當領域為妖精領域時，威力會變成２倍。降低對手的速度２階段。提高我方全體拍組的速度２階段。",
        "group": "buddy",
        "type": "electric",
        "cat": "spec",
        "power": 100,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "powerIf": [
          {
            "cond": {
              "k": "zone",
              "type": "fairy"
            },
            "mult": 2,
            "label": "妖精領域"
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 2
          }
        ],
        "requires": {
          "k": "anyField"
        },
        "requiresLabel": "天氣、場地或領域其中之一要生效",
        "notes": "開放條件「天氣、場地或領域其中之一生效時」用 requires（anyField）表示，封印條件即全部解除時。"
      },
      {
        "id": 10981,
        "name": "更加全力以赴！",
        "desc": "提高自己的特攻４階段。提高自己的擊中要害率２階段。當領域為妖精領域時，會讓自己發動拍組招式所需的行動數減少１次。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2
          },
          {
            "op": "syncCd",
            "n": -1,
            "if": {
              "k": "zone",
              "type": "fairy"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 50403,
      "name": "獻給凶悍雷神之終極伏特狂雷閃",
      "desc": "當場地為電氣場地時，威力會提高。",
      "group": "sync",
      "type": "electric",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "terrain",
            "type": "electric"
          },
          "mult": 2,
          "label": "電氣場地"
        }
      ],
      "notes": "「當場地為電氣場地時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 19024205,
        "name": "首次上場時變成電氣場地＆電氣場地時間延長５",
        "desc": "首次上場時，會將場地變成電氣場地。場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "terrain",
                "type": "electric",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "terrain",
            "key": "electric",
            "sec": 50
          }
        ],
        "notes": "PassiveSkillChild：首次上場時變成電氣場地、電氣場地時間延長５（等級 5 → +50 秒）。"
      },
      {
        "id": 13018902,
        "name": "電氣場地時威力提升Ｇ２",
        "desc": "當場地為電氣場地時，會提高我方全體拍組的招式的威力。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "cond": {
              "k": "terrain",
              "type": "electric"
            }
          }
        ],
        "notes": "我方全體拍組的招式威力 +20%（官方效果資料 13018902；文字只寫「招式」，編成 scope move，這是推測）。"
      },
      {
        "id": 17063609,
        "name": "美樂美樂的海風",
        "desc": "當我方使天氣、場地或領域生效時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSetWeather",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          },
          {
            "on": "teamSetTerrain",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          },
          {
            "on": "teamSetZone",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「當我方使天氣、場地或領域生效時」用 teamSetWeather／teamSetTerrain／teamSetZone 三個觸發表示（包含自己首次上場時設的電氣場地）。"
      }
    ],
    "saPassive": {
      "id": 32017501,
      "name": "好戰的守護神",
      "desc": "當領域為妖精領域時，會提高我方全體拍組的招式的威力。首次使出「妖精祈願」時，會將場地變成電氣場地。領域變成妖精領域的瞬間在場上時，會延長妖精領域的持續時間。",
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "zone",
            "type": "fairy"
          }
        }
      ],
      "triggers": [
        {
          "on": "afterTrainer",
          "moveId": 19680,
          "firstMoveUse": true,
          "do": [
            {
              "op": "terrain",
              "type": "electric",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "fairy",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：13082502 妖精領域時威力提升Ｇ2（我方全體拍組的招式 +20%，官方效果資料 13082502；文字只寫「招式」，編成 scope move，這是推測）、19052401 首次使出妖精祈願時變成電氣場地（afterTrainer 加 moveId 19680、firstMoveUse）、19023103 妖精領域時間延長３（等級 3 → +30 秒）。"
    },
    "grid": [
      tile(1009810000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1009810001, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1009810002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1009810003, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1009810004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1009810005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1009810006, 0, -2, 5, 60, {
        name: "速度下降無效", moveLevel: 2, kind: "passive",
        effect: { id: 18020501, statImmune: ["spe"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true, desc: "速度不會降低。"
      }),
      tile(1009810007, 0, -4, 10, 120, {
        name: "首次拍組招式後計數加速１", moveLevel: 4, kind: "passive",
        effect: { id: 15010301, triggers: [{ on: "afterSync", first: true, do: [{ op: "syncCd", n: -1 }] }] },
        encoded: true, desc: "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1009810008, 0, -5, 10, 120, {
        name: "攻擊時能力下降９", moveLevel: 5, kind: "passive",
        effect: {
          id: 18041609,
          triggers: [
            {
              on: "afterAttackHit",
              do: [{ op: "stat", who: "hitTargets", randomStat: ["atk", "def", "spa", "spd", "spe", "acc", "eva"], n: -1 }]
            }
          ],
          notes: "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        encoded: true,
        desc: "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      }),
      tile(1009810009, 0, 2, 7, 84, {
        name: "電氣場地時威力提升１", moveLevel: 2, kind: "passive",
        effect: {
          id: 13013701, power: [{ scope: "move", value: 0.1, cond: { k: "terrain", type: "electric" } }],
          notes: "等級 1 → +10%（官方效果資料 13013701）。"
        },
        encoded: true, desc: "當場地為電氣場地時，會提高招式的威力。"
      }),
      tile(1009810010, -1, 4, 8, 96, {
        name: "首次上場時場地招式計量槽加速", moveLevel: 4, kind: "passive",
        effect: { id: 12010801, triggers: [{ on: "battleStart", do: [{ op: "gaugeAccelField" }] }] }, encoded: true,
        desc: "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1009810011, 1, 3, 10, 120, {
        name: "妖精祈願：使出招式後賦予特殊增強(１)Ｇ９", moveLevel: 5, kind: "passive", moveId: 19680,
        effect: {
          id: 17049809,
          triggers: [{ on: "afterTrainer", moveId: 19680, do: [{ op: "upNext", who: "allies", cat: "spec", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      }),
      tile(1009810012, 1, -2, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1009810013, 2, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1009810014, 1, -3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1009810015, 3, -4, 5, 60, {
        name: "麻痺無效", kind: "passive", effect: { id: 17010301, immune: ["paralysis"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "不會陷入麻痺狀態。"
      }),
      tile(1009810016, 2, -4, 3, 36, { name: "瘋狂電網：威力+4", kind: "power", moveId: 6015, value: 4 }),
      tile(1009810017, 1, -4, 3, 36, { name: "瘋狂電網：威力+4", moveLevel: 2, kind: "power", moveId: 6015, value: 4 }),
      tile(1009810018, 3, -5, 3, 36, { name: "瘋狂電網：威力+4", kind: "power", moveId: 6015, value: 4 }),
      tile(1009810019, 2, -5, 4, 48, { name: "特攻+10", moveLevel: 2, kind: "stat", stat: "spa", value: 10 }),
      tile(1009810020, 1, -5, 10, 120, {
        name: "依對手速度降幅威力提升", moveLevel: 3, kind: "passive",
        effect: {
          id: 13013201, power: [{ scope: "move", stat: "spe", perStage: 0.05, cap: 0.3, target: "enemy" }],
          notes: "官方效果資料（PassiveSkillElement 13013201）：對手速度每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        encoded: true, desc: "對手的速度降低得越多，自己的招式的威力就提高得越多。"
      }),
      tile(1009810021, 3, -6, 7, 84, {
        name: "精神場地時威力提升５", moveLevel: 2, kind: "passive",
        effect: {
          id: 13016105, power: [{ scope: "move", value: 0.5, cond: { k: "terrain", type: "psychic" } }],
          notes: "等級 5 → +50%（官方效果資料 13016105）。"
        },
        encoded: true, desc: "當場地為精神場地時，會提高招式的威力。"
      }),
      tile(1009810022, 2, -6, 12, 144, {
        name: "我方引發天氣／場地／領域時閃避率提升Ｇ９", moveLevel: 3, kind: "passive",
        effect: {
          id: 18107809,
          triggers: [
            { on: "teamSetWeather", do: [{ op: "stat", who: "allies", stat: "eva", n: 1 }] },
            { on: "teamSetTerrain", do: [{ op: "stat", who: "allies", stat: "eva", n: 1 }] },
            { on: "teamSetZone", do: [{ op: "stat", who: "allies", stat: "eva", n: 1 }] }
          ]
        },
        encoded: true, desc: "當我方使天氣、場地或領域生效時，會提高我方全體拍組的閃避率１階段。"
      }),
      tile(1009810023, -2, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1009810024, -3, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1009810025, -2, 2, 3, 36, { name: "魔法閃耀：威力+3", kind: "power", moveId: 605, value: 3 }),
      tile(1009810026, -3, 3, 3, 36, { name: "魔法閃耀：威力+3", moveLevel: 2, kind: "power", moveId: 605, value: 3 }),
      tile(1009810027, -1, 2, 3, 36, { name: "魔法閃耀：威力+3", kind: "power", moveId: 605, value: 3 }),
      tile(1009810028, -2, 3, 8, 96, {
        name: "妖精領域時招式計量槽加速２", moveLevel: 2, kind: "passive",
        effect: {
          id: 12011802, gaugeAccel: [{ n: 2, cond: { k: "zone", type: "fairy" } }],
          notes: "妖精領域時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25%，官方效果資料 12011802 也是 +50%）。"
        },
        encoded: true, desc: "當領域為妖精領域時，招式計量槽會累積得較快。"
      }),
      tile(1009810029, -3, 4, 8, 96, {
        name: "魔法閃耀：妖精領域時威力提升９", moveLevel: 2, kind: "passive", moveId: 605,
        effect: {
          id: 13018009, power: [{ scope: "move", moveId: 605, value: 0.9, cond: { k: "zone", type: "fairy" } }],
          notes: "等級 9 → +90%（官方效果資料 13018009）。"
        },
        encoded: true, desc: "當領域為妖精領域時，會提高招式的威力。"
      }),
      tile(1009810030, -1, 3, 10, 120, {
        name: "妖精領域時拍組招式威力提升５", moveLevel: 3, kind: "passive",
        effect: {
          id: 16016405, power: [{ scope: "sync", value: 0.5, cond: { k: "zone", type: "fairy" } }],
          notes: "等級 5 → +50%（官方效果資料 16016405）。"
        },
        encoded: true, desc: "當領域為妖精領域時，會提高拍組招式的威力。"
      }),
      tile(1009810031, -2, 4, 10, 120, {
        name: "攻擊時特防下降９", moveLevel: 3, kind: "passive",
        effect: { id: 18046409, triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "spd", n: -1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特防１階段。"
      }),
      tile(1009810032, 2, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1009810033, 3, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1009810034, 2, 0, 3, 36, { name: "瘋狂電網：威力+4", kind: "power", moveId: 6015, value: 4 }),
      tile(1009810035, 1, 1, 9, 108, {
        name: "電氣場地時招式計量槽加速２", kind: "passive",
        effect: {
          id: 12010602, gaugeAccel: [{ n: 2, cond: { k: "terrain", type: "electric" } }],
          notes: "電氣場地時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25%，官方效果資料 12010602 也是 +50%）。"
        },
        encoded: true, desc: "當場地為電氣場地時，招式計量槽會累積得較快。"
      }),
      tile(1009810036, 3, 0, 3, 36, { name: "瘋狂電網：威力+4", moveLevel: 2, kind: "power", moveId: 6015, value: 4 }),
      tile(1009810037, 2, 1, 8, 96, {
        name: "電氣場地時ＨＰ回復１", moveLevel: 2, kind: "passive",
        effect: { id: 17042801, notes: "電氣場地時寶可夢每次行動後回復自己的 HP：不影響輸出，未模擬。" }, encoded: false,
        desc: "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1009810038, 1, 2, 10, 120, {
        name: "上場時擊中要害率提升１", moveLevel: 3, kind: "passive",
        effect: { id: 18041901, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "crit", n: 1 }] }] },
        encoded: true, desc: "上場時，會提高自己的擊中要害率１階段。"
      }),
      tile(1009810039, 3, 1, 10, 120, {
        name: "電氣場地時妨害狀態無效", moveLevel: 2, kind: "passive",
        effect: { id: 17012001, immune: ["flinch", "confusion", "trap"], immuneIf: { k: "terrain", type: "electric" } },
        encoded: true, desc: "當場地為電氣場地時，不會陷入畏縮、混亂或束縛狀態。"
      }),
      tile(1009810040, 2, 2, 12, 144, {
        name: "拍組招式後變成電氣場地", moveLevel: 3, kind: "passive",
        effect: { id: 19023501, triggers: [{ on: "afterSync", do: [{ op: "terrain", type: "electric", ex: false }] }] },
        encoded: true, desc: "使出拍組招式後，會將場地變成電氣場地。"
      }),
      tile(1009810041, -1, -1, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1009810042, -2, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1009810043, -1, -2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1009810044, -3, -1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1009810045, -2, -2, 7, 84, {
        name: "魔法閃耀：招式後招式計量槽增加３", kind: "passive", moveId: 605,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 605, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1009810046, -3, -2, 3, 36, { name: "魔法閃耀：威力+3", kind: "power", moveId: 605, value: 3 }),
      tile(1009810047, -1, -3, 3, 36, { name: "魔法閃耀：威力+3", moveLevel: 2, kind: "power", moveId: 605, value: 3 }),
      tile(1009810048, -2, -3, 7, 84, {
        name: "更加全力以赴！：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 10981,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 10981, do: [{ op: "restoreUse", moveId: 10981, n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1009810049, -3, -3, 7, 84, {
        name: "魔法閃耀：效果絕佳時威力提升５", moveLevel: 2, kind: "passive", moveId: 605,
        effect: {
          id: 13010405, power: [{ scope: "move", moveId: 605, value: 0.5, cond: "superEffective" }],
          notes: "等級 5 → +50%（官方效果資料 13010405）。"
        },
        encoded: true, desc: "當效果絕佳時，會提高該招式的威力。"
      }),
      tile(1009810050, -1, -4, 10, 120, {
        name: "依對手速度降幅拍組招式↑", moveLevel: 3, kind: "passive",
        effect: {
          id: 16011301,
          power: [{ scope: "sync", stat: "spe", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1], target: "enemy" }],
          notes: "依官方效果資料（PassiveSkillElement 16011301），對手速度 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        encoded: true, desc: "對手的速度降低得越多，自己的拍組招式的威力就提高得越多。"
      }),
      tile(1009810051, -2, -4, 10, 120, {
        name: "訓練家出招後特攻提升９", moveLevel: 3, kind: "passive",
        effect: {
          id: 18098709, triggers: [{ on: "afterTrainer", do: [{ op: "stat", who: "self", stat: "spa", n: 1 }] }],
          notes: "「在訓練家使出招式時」依自己的訓練家招式解讀（afterTrainer）。"
        },
        encoded: true, desc: "在訓練家使出招式時，會提高自己的特攻１階段。"
      }),
      tile(1009810052, 0, -3, 5, 60, { name: "獻給凶悍雷神之終極伏特狂雷閃：威力+25", moveLevel: 3, kind: "power", moveId: 50403, value: 25 }),
      tile(1009810053, 0, 3, 5, 60, { name: "獻給凶悍雷神之終極伏特狂雷閃：威力+25", moveLevel: 3, kind: "power", moveId: 50403, value: 25 })
    ],
    "luckyExclusive": [
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "ex13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "專屬幸運技能（PotentialItem 540000000415，PotentialLot 707006 三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "key": "ex16010305",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運技能（PotentialItem 540000000415，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "key": "ex17085605",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（PotentialItem 540000000415，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-04-28 核對 PoMaTools 的 _startDate（2023-04-28T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 strikeS、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "妖精祈願（19680）是道具類招式（Move 表 u3=2，group item、target field），消耗計量槽 2 條。",
      "瘋狂電網（buddy）的開放條件用 requires（anyField：天氣、場地或領域其中之一生效）表示；領域為妖精領域時威力變成２倍（資料明寫）；降低對手速度２階段與提高我方全體速度２階段都放在 onHit（攻擊命中才發動）。",
      "拍組招式「獻給凶悍雷神之終極伏特狂雷閃」：場地為電氣場地時威力提高，資料沒有倍率數字，依通用規則（是／否條件 ×2）估算。",
      "更加全力以赴！（訓練家招式）：特攻＋４、要害等級＋２（引擎要害等級最多 3）；妖精領域時自己發動拍組招式所需的行動數再減少１次（syncCd，條件 zone fairy）。",
      "被動「電氣場地時威力提升Ｇ２」、石盤「電氣場地時威力提升１」「精神場地時威力提升５」「妖精領域時（拍組）招式威力提升」的百分比依官方效果資料；超覺醒被動「妖精領域時威力提升Ｇ2」文字只寫「招式」，編成 scope move，這是推測。",
      "有機率的效果（招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "石盤「攻擊時能力下降９」（隨機降低七種能力中的一種）依「隨機抽選的效果」設定（預設當作沒發生）。未編碼：石盤「電氣場地時ＨＰ回復１」（只影響 HP）。「麻痺無效」「速度下降無效」用引擎的 immune／statImmune 表示。",
      "石盤「依對手速度降幅威力提升」依官方效果資料 13013201，招式每階 +5%、最多 +30%。「依對手速度降幅拍組招式↑」依官方效果資料 16011301 逐階計算。",
      "專屬幸運技能（PotentialItem 540000000415，PotentialLot 707006）三選一：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５，皆已編碼。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
