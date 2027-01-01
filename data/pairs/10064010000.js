/* 梧桐＆鬃岩狼人（黃昏的樣子） — 來源：brybry 遊戲資料表（trainerId 10064010000，2026-12-14 取得，首次推出 2023-09-04）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10064010000",
    "releaseDate": "2023-09-04",
    "name": "梧桐＆鬃岩狼人（黃昏的樣子）",
    "short": "梧桐",
    "mon": "鬃岩狼人（黃昏的樣子）",
    "type": "rock",
    "weak": "ground",
    "role": "sprint",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "岩石",
      "勁敵",
      "知識豐富",
      "帕希歐"
    ],
    "themeSkills": [
      {"tag": "岩石", "type": "rock", "atk": 24, "spe": 24},
      {"tag": "勁敵", "atk": 4, "spe": 7},
      {"tag": "知識豐富", "atk": 5, "spe": 8},
      {"tag": "帕希歐", "atk": 4, "spe": 7}
    ],
    "stats": {
      "hp": [
        96,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        17,
        73,
        127,
        336,
        380,
        424,
        556
      ],
      "def": [
        13,
        38,
        62,
        150,
        170,
        190,
        250
      ],
      "spa": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spd": [
        13,
        38,
        62,
        150,
        170,
        190,
        250
      ],
      "spe": [
        17,
        79,
        136,
        367,
        415,
        463,
        607
      ]
    },
    "moves": [
      {
        "id": 444,
        "name": "尖石攻擊",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 100,
        "acc": 80,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 662,
        "name": "衝岩",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 75,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "notes": "Move 標籤 QuickMove（快攻）：被動和石盤的「快攻招式後…」只對這個招式發動，用 moveId 662 限定（這組唯一的快攻招式）。"
      },
      {
        "id": 6029,
        "name": "決心之長嚎",
        "desc": "【開放條件】自己使出１次拍組招式時【封印條件】無使用最多３條自己的招式計量槽。使用的量越多，我方全體拍組的攻擊、防禦、特防和速度就提高得越多。最多可提高４階段。提高我方全體拍組的下次物理招式威力增強２階段。",
        "group": "buddy",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "offset": 1,
            "who": "allies",
            "stat": "atk",
            "scale": "spentGauge",
            "cap": 4,
            "sign": 1
          },
          {
            "op": "stat",
            "offset": 1,
            "who": "allies",
            "stat": "def",
            "scale": "spentGauge",
            "cap": 4,
            "sign": 1
          },
          {
            "op": "stat",
            "offset": 1,
            "who": "allies",
            "stat": "spd",
            "scale": "spentGauge",
            "cap": 4,
            "sign": 1
          },
          {
            "op": "stat",
            "offset": 1,
            "who": "allies",
            "stat": "spe",
            "scale": "spentGauge",
            "cap": 4,
            "sign": 1
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 2
          }
        ],
        "requires": "ownSyncUsed",
        "requiresLabel": "自己使出１次拍組招式時",
        "variableGauge": 3,
        "notes": "開放條件「自己使出１次拍組招式時」用 requires: ownSyncUsed 表示，封印條件為無。「使用最多３條計量槽，使用的量越多，攻擊、防禦、特防和速度提高得越多，最多可提高４階段」沿用「光的引導！」（10295900000）的編碼（提高階段 = 1 + 使用條數，上限 4）；這是估算。"
      },
      {
        "id": 10640,
        "name": "動腦思考……！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊４階段。提高自己的擊中要害率２階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 100200,
      "name": "共同邁步該走的路途之岩石衝擊",
      "desc": "當天氣為沙暴時，威力會提高。",
      "group": "sync",
      "type": "rock",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "weather",
            "key": "sandstorm"
          },
          "mult": 2,
          "label": "沙暴"
        }
      ],
      "notes": "「當天氣為沙暴時，威力會提高」遊戲資料沒有倍率數字，依先例（未指定的條件式拍組威力 ×２）用 powerIf 沙暴 ×２，是估算值。"
    },
    "max": {
      "id": 7013,
      "name": "極巨岩石",
      "desc": "會將天氣變成沙暴。",
      "group": "max",
      "type": "rock",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "weather",
          "key": "sandstorm",
          "ex": false
        }
      ],
      "notes": "MonsterVariation form 4（極巨化）：moveDynamax1Id 與 moveDynamax2Id 是極巨岩石（岩石、物理，7013，會將天氣變成沙暴）、moveDynamax3Id 是極巨防壁（7039，讓我方變成下次傷害防禦狀態）。max 取極巨岩石，極巨防壁在 otherMax；極巨防壁只影響受到的傷害，效果未編碼。"
    },
    "otherMax": [
      {
        "id": 7039,
        "name": "極巨防壁",
        "desc": "讓我方變成下次傷害防禦狀態。",
        "group": "max",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "ally1",
        "notes": "「讓我方變成下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
      }
    ],
    "passives": [
      {
        "id": 99012501,
        "name": "梧桐的決心",
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少１次。天氣變成沙暴的瞬間在場上時，會延長沙暴的持續時間。我方全體拍組不會受到沙暴所造成的傷害。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "weather",
            "key": "sandstorm",
            "sec": 50
          }
        ],
        "notCounted": "不會受到沙暴的傷害：不計算我方受到的傷害。",
        "notes": "使出拍組極巨化招式後計數 −1（MoveAndPassiveSkillDigit 99012501 的數值 1）。沙暴的持續時間延長 50 秒（官方效果資料 99012501）。"
      },
      {
        "id": 15013109,
        "name": "快攻招式後計數加速９",
        "desc": "當使出有快攻效果的招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 662,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "「快攻招式」是 Move 標籤 QuickMove，這組只有衝岩（662）有，所以用 moveId 662 限定。"
      },
      {
        "id": 17065509,
        "name": "快攻招式後賦予物理增強(１)９",
        "desc": "當使出有快攻效果的招式時，會提高自己的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 662,
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「快攻招式」只有衝岩（662），用 moveId 662 限定。"
      }
    ],
    "saPassive": {
      "id": 32017801,
      "name": "征服邪惡之人",
      "desc": "當天氣為沙暴時，會提高我方全體拍組的招式的威力。當使出「極巨岩石」後，會將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）當使出有快攻效果的招式時，會提高自己的下次物理招式威力增強１階段。",
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "weather",
            "key": "sandstorm"
          }
        }
      ],
      "triggers": [
        {
          "on": "afterMax",
          "moveId": 7013,
          "do": [
            {
              "op": "zone",
              "type": "rock",
              "ex": false
            }
          ]
        },
        {
          "on": "afterMove",
          "moveId": 662,
          "do": [
            {
              "op": "upNext",
              "who": "self",
              "cat": "phys",
              "n": 1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：13082602 沙暴時威力↑Ｇ２（沙暴時我方全體招式威力 +20%，等級 2 × 10%）、19052501 極巨岩石後變成岩石領域（lsd 說明裡的招式名是 MoveId 7013（極巨岩石，原文的招式名標籤未展開，說明已改寫成招式名））、17065509 快攻招式後賦予物理增強(１)９（和被動第三項同 ID，兩項各自獨立、都會觸發，沿用 10133100000 的寫法；用衝岩 662 限定）。"
    },
    "grid": [
      tile(1006401000, -1, 0, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1006401001, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1006401002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1006401003, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1006401004, 1, -1, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1006401005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1006401006, 0, -2, 8, 96, {
        name: "沙暴時威力提升２", moveLevel: 2, kind: "passive",
        effect: {
          id: 13010202, power: [{ scope: "move", value: 0.2, cond: { k: "weather", key: "sandstorm" } }],
          notes: "等級 2 → +20%（官方效果資料 13010202）。"
        },
        encoded: true, desc: "當天氣為沙暴時，會提高招式的威力。"
      }),
      tile(1006401007, 0, -4, 10, 120, {
        name: "首次上場時計數加速１", moveLevel: 4, kind: "passive",
        effect: { id: 15010101, triggers: [{ on: "battleStart", do: [{ op: "syncCd", n: -1 }] }] }, encoded: true,
        desc: "首次上場時，發動拍組招式所需的行動數會減少１次。"
      }),
      tile(1006401008, 1, -4, 10, 120, {
        name: "衝岩：攻擊時防禦下降２階段９", moveLevel: 5, kind: "passive", moveId: 662,
        effect: {
          id: 18100509,
          triggers: [{ on: "afterAttackHit", moveId: 662, do: [{ op: "stat", who: "hitTargets", stat: "def", n: -2 }] }],
          notes: "說明沒有寫機率，編成 100%。"
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的防禦２階段。"
      }),
      tile(1006401009, 0, 2, 5, 60, {
        name: "攻擊下降無效", moveLevel: 2, kind: "passive",
        effect: { id: 18020101, statImmune: ["atk"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true, desc: "攻擊不會降低。"
      }),
      tile(1006401010, 0, 4, 10, 120, {
        name: "衝岩：招式後下次不消耗計量槽９", moveLevel: 4, kind: "passive", moveId: 662,
        effect: {
          id: 17046509,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 662, do: [{ op: "freeNext", who: "self" }] }]
        },
        encoded: true, desc: "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      }),
      tile(1006401011, -1, 4, 10, 120, {
        name: "拍組極巨化招式後下次不消耗計量槽Ｇ", moveLevel: 5, kind: "passive",
        effect: { id: 17066501, triggers: [{ on: "afterMax", do: [{ op: "freeNext", who: "allies" }] }] },
        encoded: true, desc: "使出拍組極巨化招式後，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      }),
      tile(1006401012, 2, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1006401013, 3, -2, 5, 60, { name: "尖石攻擊：命中率+10", kind: "accuracy", moveId: 444, value: 10 }),
      tile(1006401014, 2, -2, 3, 36, { name: "尖石攻擊：威力+3", kind: "power", moveId: 444, value: 3 }),
      tile(1006401015, 1, -2, 3, 36, { name: "尖石攻擊：威力+3", kind: "power", moveId: 444, value: 3 }),
      tile(1006401016, 3, -3, 8, 96, {
        name: "沙暴時ＨＰ回復１", moveLevel: 2, kind: "passive",
        effect: { id: 17040901, notes: "沙暴時每次行動後回復自己的 HP：沒有公布回復量，未編碼。" }, encoded: false,
        desc: "當天氣為沙暴時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1006401017, 2, -3, 5, 60, { name: "尖石攻擊：命中率+10", moveLevel: 2, kind: "accuracy", moveId: 444, value: 10 }),
      tile(1006401018, 1, -3, 9, 108, {
        name: "沙暴時招式計量槽加速２", moveLevel: 2, kind: "passive",
        effect: {
          id: 12010402, gaugeAccel: [{ n: 2, cond: { k: "weather", key: "sandstorm" } }],
          notes: "沙暴時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        encoded: true, desc: "當天氣為沙暴時，招式計量槽會累積得較快。"
      }),
      tile(1006401019, 3, -4, 10, 120, {
        name: "沙暴時威力提升５", moveLevel: 3, kind: "passive",
        effect: {
          id: 13010205, power: [{ scope: "move", value: 0.5, cond: { k: "weather", key: "sandstorm" } }],
          notes: "等級 5 → +50%（官方效果資料 13010205）。"
        },
        encoded: true, desc: "當天氣為沙暴時，會提高招式的威力。"
      }),
      tile(1006401020, 2, -4, 10, 120, {
        name: "上場時擊中要害率提升１", moveLevel: 3, kind: "passive",
        effect: { id: 18041901, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "crit", n: 1 }] }] },
        encoded: true, desc: "上場時，會提高自己的擊中要害率１階段。"
      }),
      tile(1006401021, -2, 1, 5, 60, {
        name: "畏縮無效", kind: "passive", effect: { id: 17010801, immune: ["flinch"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "不會陷入畏縮狀態。"
      }),
      tile(1006401022, -3, 2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1006401023, -2, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1006401024, -1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1006401025, -3, 3, 3, 36, { name: "衝岩：威力+3", moveLevel: 2, kind: "power", moveId: 662, value: 3 }),
      tile(1006401026, -2, 3, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1006401027, -1, 3, 3, 36, { name: "衝岩：威力+3", moveLevel: 2, kind: "power", moveId: 662, value: 3 }),
      tile(1006401028, -3, 4, 10, 120, {
        name: "上場時攻擊提升２", moveLevel: 3, kind: "passive",
        effect: { id: 18045902, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "atk", n: 2 }] }] },
        encoded: true, desc: "上場時，會提高自己的攻擊２階段。"
      }),
      tile(1006401029, -2, 4, 10, 120, {
        name: "攻擊提升時拍組招式威力提升５", moveLevel: 3, kind: "passive",
        effect: {
          id: 16014805, power: [{ scope: "sync", value: 0.5, cond: { k: "selfStatUp", stat: "atk" } }],
          notes: "等級 5 → +50%（官方效果資料 16014805）。"
        },
        encoded: true, desc: "當自己的攻擊提高時，會提高拍組招式的威力。"
      }),
      tile(1006401030, 1, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1006401031, 2, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1006401032, 3, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1006401033, 1, 2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1006401034, 2, 2, 3, 36, { name: "衝岩：威力+3", kind: "power", moveId: 662, value: 3 }),
      tile(1006401035, 3, 2, 3, 36, { name: "衝岩：威力+3", kind: "power", moveId: 662, value: 3 }),
      tile(1006401036, 1, 3, 3, 36, { name: "衝岩：威力+3", moveLevel: 2, kind: "power", moveId: 662, value: 3 }),
      tile(1006401037, 2, 3, 7, 84, {
        name: "動腦思考……！：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 10640,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 10640, do: [{ op: "restoreUse", moveId: 10640, n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1006401038, 3, 3, 10, 120, {
        name: "首次拍組招式後場地招式計量槽加速", moveLevel: 2, kind: "passive",
        effect: { id: 19020501, triggers: [{ on: "afterSync", first: true, do: [{ op: "gaugeAccelField" }] }] },
        encoded: true, desc: "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1006401039, 1, 4, 10, 120, {
        name: "動腦思考……！：招式後速度提升Ｇ２", moveLevel: 3, kind: "passive", moveId: 10640,
        effect: {
          id: 18044102,
          triggers: [{ on: "afterTrainer", moveId: 10640, do: [{ op: "stat", who: "allies", stat: "spe", n: 2 }] }],
          notes: "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的速度２階段。"
      }),
      tile(1006401040, 2, 4, 10, 120, {
        name: "首次拍組招式後快攻次數回復１", moveLevel: 3, kind: "passive",
        effect: {
          id: 16020701,
          triggers: [{ on: "afterSync", first: true, do: [{ op: "restoreUse", moveId: 662, n: 1, who: "self" }] }],
          notes: "「有快攻效果的招式」只有衝岩（662，Move 標籤 QuickMove），所以用 moveId 662 限定。"
        },
        encoded: true, desc: "首次使出拍組招式時，會幫自己有快攻效果的招式的使用次數回復１次。"
      }),
      tile(1006401041, -1, -1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1006401042, -2, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1006401043, -3, -1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1006401044, -1, -2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1006401045, -2, -2, 3, 36, { name: "尖石攻擊：威力+3", kind: "power", moveId: 444, value: 3 }),
      tile(1006401046, -3, -2, 3, 36, { name: "尖石攻擊：威力+3", kind: "power", moveId: 444, value: 3 }),
      tile(1006401047, -1, -3, 3, 36, { name: "尖石攻擊：威力+3", moveLevel: 2, kind: "power", moveId: 444, value: 3 }),
      tile(1006401048, -2, -3, 7, 84, {
        name: "尖石攻擊：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 444,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 444, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1006401049, -3, -3, 4, 48, { name: "攻擊+10", moveLevel: 2, kind: "stat", stat: "atk", value: 10 }),
      tile(1006401050, -1, -4, 8, 96, { name: "極巨岩石：威力+100", moveLevel: 3, kind: "power", moveId: 7013, value: 100 }),
      tile(1006401051, -2, -4, 10, 120, {
        name: "沙暴時拍組招式提升９", moveLevel: 3, kind: "passive",
        effect: {
          id: 16011809, power: [{ scope: "sync", value: 0.9, cond: { k: "weather", key: "sandstorm" } }],
          notes: "等級 9 → +90%（官方效果資料 16011809）。"
        },
        encoded: true, desc: "當天氣為沙暴時，會提高拍組招式的威力。"
      }),
      tile(1006401052, 0, -3, 5, 60, { name: "共同邁步該走的路途之岩石衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 100200, value: 25 }),
      tile(1006401053, 0, 3, 5, 60, { name: "共同邁步該走的路途之岩石衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 100200, value: 25 })
    ],
    "luckyExclusive": [
      {
        "id": 18041609,
        "name": "攻擊時能力下降９",
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
        "key": "ex18041609",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": -1
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000092「梧桐專用潛能餅乾１」，PotentialLot 60108，單一選項 100%）。「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "key": "ex12020109",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000441，PotentialLot 707007 三選一之一）。等級 9 → 100%（官方效果資料 12020109）。"
      },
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
        "notes": "專屬幸運技能（itemId 540000000441，PotentialLot 707007 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "key": "ex15014501",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          },
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000441，PotentialLot 707007 三選一之一）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-09-04 核對 PoMaTools 的 _startDate（2023-09-04T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 sprint、EX 體系 support（與首次推出同日 2023-09-04 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。寶可夢形態：MonsterBase formId 70029 ＝ monster_form_zh-TW「黃昏的樣子」（鬃岩狼人）。",
      "極巨化：拍組極巨化招式取極巨岩石（MonsterVariation form 4 的 moveDynamax1Id／2Id，7013，會將天氣變成沙暴）；moveDynamax3Id 的極巨防壁（7039）在 otherMax，下次傷害防禦未編碼。極巨化沒有能力倍率（scale 皆 100）。石盤「極巨岩石：威力+100」會生效。",
      "「決心之長嚎」開放條件「自己使出１次拍組招式時」用 requires: ownSyncUsed 表示，封印條件為無；使用計量槽越多能力提高越多（最多 ４ 階段）沿用「光的引導！」的 1＋使用條數（上限 4）估算。",
      "拍組招式「當天氣為沙暴時，威力會提高」沒有倍率資料，依先例 ×２（估算）。「梧桐的決心」的沙暴延長 50 秒（官方效果資料 99012501）。",
      "快攻：被動「快攻招式後計數加速９」「快攻招式後賦予物理增強(１)９」和石盤「衝岩：招式後下次不消耗計量槽９」「首次拍組招式後快攻次數回復１」都以衝岩（662，Move 標籤 QuickMove，這組唯一的快攻招式）的 moveId 限定。",
      "超覺醒被動「征服邪惡之人」（TrainerSpecialAwaking 32017801，超覺醒 5 解鎖）：沙暴時我方全體招式威力 +20%、使出極巨岩石後變成岩石領域、快攻招式後下次物理招式威力增強 +1（與被動第三項相同，兩項都編碼）。",
      "石盤「沙暴時威力提升２／５」+20%／+50%（通用規則：等級 × 10%）、「沙暴時拍組招式提升９」+90%（enhancer 規則，族 160118 等級 × 10%）；有機率的效果（招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "未編碼：石盤「沙暴時ＨＰ回復１」只影響我方 HP。「攻擊下降無效」「畏縮無效」「解除異常狀態」用引擎的 statImmune／immune／cureFirst 表示。",
      "專屬幸運技能：PotentialItem 540000000092（PotentialLot 60108，梧桐專用潛能餅乾１）為攻擊時能力下降９（隨機降低一種能力，依「隨機抽選的效果」設定，預設當作沒發生）；PotentialItem 540000000441（PotentialLot 707007）三選一為招式後招式計量槽增加９（100%）、擊中要害時威力提升３、首次上場時＆首次拍組招式後計數加速１。數值依官方效果資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
