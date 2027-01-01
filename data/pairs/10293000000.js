/* 牡丹＆仙子伊布 — 來源：brybry 遊戲資料表（trainerId 10293000000，2026-12-14 取得，首次推出 2023-11-10）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10293000000",
    "releaseDate": "2023-11-10",
    "name": "牡丹＆仙子伊布",
    "short": "牡丹",
    "mon": "仙子伊布",
    "type": "fairy",
    "weak": "steel",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "strikeS",
    "tags": [
      "妖精",
      "帕底亞",
      "眼鏡",
      "機械愛好者",
      "天星隊"
    ],
    "themeSkills": [
      {"tag": "妖精", "hp": 60},
      {"tag": "帕底亞", "hp": 13},
      {"tag": "眼鏡", "hp": 15},
      {"tag": "機械愛好者", "hp": 15},
      {"tag": "天星隊", "hp": 13}
    ],
    "stats": {
      "hp": [
        98,
        171,
        240,
        515,
        575,
        635,
        815
      ],
      "atk": [
        9,
        31,
        52,
        129,
        145,
        161,
        209
      ],
      "def": [
        13,
        50,
        86,
        229,
        257,
        285,
        369
      ],
      "spa": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "spe": [
        13,
        52,
        88,
        231,
        263,
        295,
        391
      ]
    },
    "moves": [
      {
        "id": 574,
        "name": "魅惑之聲",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 45,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 19041,
        "name": "特防強化Ｇ",
        "desc": "提高我方全體拍組的特防２階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          }
        ]
      },
      {
        "id": 6034,
        "name": "天星吸取之吻",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時攻擊必定會命中。當對手的能力處於提高狀態時，會讓自己的能力也同等提高，並讓對手的能力回到初始狀態。回復自己的ＨＰ，約為自己最大ＨＰ的４０％。",
        "group": "buddy",
        "type": "fairy",
        "cat": "spec",
        "power": 120,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "lockedUntilOwnMove": true,
        "notes": "開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示；攻擊必定會命中（引擎本來就當作命中）。「當對手的能力處於提高狀態時，會讓自己的能力也同等提高，並讓對手的能力回到初始狀態」：stealRaises，放在 onHit（說明沒有「後攻擊」，當作打中之後）。",
        "onHit": [
          {
            "op": "stealRaises",
            "who": "hitTargets"
          },
          {
            "op": "healMaxHp",
            "percent": 40
          }
        ]
      },
      {
        "id": 12930,
        "name": "打得你布布叫！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方全體拍組的特攻４階段。提高我方全體拍組的擊中要害率２階段。讓我方全體拍組變成附帶回復狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          },
          {
            "op": "note",
            "text": "我方全體拍組變成附帶回復狀態（未模擬）"
          }
        ],
        "notes": "附帶回復只影響 HP，不影響輸出，只記在紀錄裡。"
      }
    ],
    "sync": {
      "id": 99800,
      "name": "晶光一閃的天才駭客之魅惑之聲",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fairy",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 17066701,
        "name": "首次攻擊時妖精抵抗↓",
        "desc": "首次使出招式攻擊成功時，會降低對手的妖精屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "fairy",
                "n": -1
              }
            ]
          }
        ],
        "notes": "首次使出招式攻擊成功時降低對手的妖精屬性抵抗１階段：用 afterAttackHit + first（自己的第一次攻擊成功），只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
      },
      {
        "id": 18046409,
        "name": "攻擊時特防下降９",
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
      },
      {
        "id": 17046209,
        "name": "訓練家出招後賦予特殊增強(１)Ｇ９",
        "desc": "在訓練家使出招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32011001,
      "name": "天星的光輝",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少３次。當剛才來攻擊自己的對手的屬性抵抗降低時，會減輕我方受到招式攻擊時的傷害。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "syncCd",
              "n": -3
            }
          ]
        }
      ],
      "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
      "notes": "PassiveSkillChild：15010303 首次拍組招式後計數加速３（首次使出拍組招式時，發動拍組招式所需的行動數 −3）、13023202 對手抵抗↓時攻擊招式威力↓Ｇ２。"
    },
    "grid": [
      tile(1029300000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1029300001, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1029300002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1029300003, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1029300004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1029300005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1029300006, 0, -2, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1029300007, 0, -4, 10, 120, {
        name: "攻擊時能力下降９", moveLevel: 4, kind: "passive",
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
      tile(1029300008, -2, -3, 12, 144, {
        name: "對手首次中拍組招式後妖精抵抗↓", moveLevel: 5, kind: "passive",
        effect: {
          id: 17067401,
          triggers: [{ on: "afterSync", first: true, do: [{ op: "rebuff", who: "hitTargets", type: "fairy", n: -1 }] }],
          notes: "首次使出以對手為對象的拍組招式成功時，降低命中對象的妖精屬性抵抗１階段（比照其他拍組檔對「對手首次中拍組招式後…抵抗↓」的編碼）。"
        },
        encoded: true, desc: "首次使出以對手為對象的拍組招式成功時，會降低對手的妖精屬性抵抗１階段。"
      }),
      tile(1029300009, 0, 2, 7, 84, {
        name: "解除妨害狀態", moveLevel: 2, kind: "passive", effect: { id: 17030301, cureFirst: "interference" },
        encoded: true, desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1029300010, 0, 4, 10, 120, {
        name: "打得你布布叫！：招式後場地要害防禦９", moveLevel: 4, kind: "passive", moveId: 12930,
        effect: { id: 19026309, triggers: [{ on: "afterTrainer", moveId: 12930, do: [{ op: "guardField", kind: "crit" }] }] },
        encoded: true, desc: "招式成功時，會讓我方場地變成要害防禦狀態。"
      }),
      tile(1029300011, -2, 5, 10, 120, {
        name: "打得你布布叫！：使出招式後賦予特殊增強(１)Ｇ９", moveLevel: 5, kind: "passive", moveId: 12930,
        effect: {
          id: 17049809,
          triggers: [{ on: "afterTrainer", moveId: 12930, do: [{ op: "upNext", who: "allies", cat: "spec", n: 1 }] }],
          notes: "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      }),
      tile(1029300012, 1, -2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1029300013, 2, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1029300014, 1, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1029300015, 3, -4, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1029300016, 2, -4, 3, 36, { name: "魅惑之聲：威力+3", kind: "power", moveId: 574, value: 3 }),
      tile(1029300017, 1, -4, 7, 84, {
        name: "對手中招後賦予混亂４", moveLevel: 2, kind: "passive",
        effect: {
          id: 17040704,
          triggers: [{ on: "afterAttackHit", do: [{ op: "status", who: "hitTargets", kind: "confusion", chance: 0.5 }] }],
          notes: "50% 機率讓對手混亂，依「有機率的追加效果」設定（預設當作沒發生）。只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        encoded: true, desc: "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      }),
      tile(1029300018, 3, -5, 3, 36, { name: "魅惑之聲：威力+3", kind: "power", moveId: 574, value: 3 }),
      tile(1029300019, 2, -5, 3, 36, { name: "魅惑之聲：威力+3", moveLevel: 2, kind: "power", moveId: 574, value: 3 }),
      tile(1029300020, 1, -5, 10, 120, {
        name: "上場時擊中要害率提升Ｇ１", moveLevel: 3, kind: "passive",
        effect: { id: 18096101, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "allies", stat: "crit", n: 1 }] }] },
        encoded: true, desc: "上場時，會提高我方全體拍組的擊中要害率１階段。"
      }),
      tile(1029300021, 3, -6, 10, 120, {
        name: "依特攻升幅拍組招式↑", moveLevel: 2, kind: "passive",
        effect: {
          id: 16014401, power: [{ scope: "sync", stat: "spa", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }],
          notes: "依官方效果資料（PassiveSkillElement 16014401），特攻 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        encoded: true, desc: "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1029300022, 2, -6, 7, 84, {
        name: "魅惑之聲：招式後招式計量槽增加９", moveLevel: 3, kind: "passive", moveId: 574,
        effect: { id: 12020109, triggers: [{ on: "afterMove", requireHit: true, moveId: 574, do: [{ op: "gauge", n: 1 }] }] },
        encoded: true, desc: "招式成功時，會幫自己增加１條招式計量槽。"
      }),
      tile(1029300023, -2, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1029300024, -3, 3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1029300025, -1, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1029300026, -2, 3, 5, 60, {
        name: "特防下降無效", kind: "passive", effect: { id: 18020401, statImmune: ["spd"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "特防不會降低。"
      }),
      tile(1029300027, -3, 4, 3, 36, { name: "天星吸取之吻：威力+3", moveLevel: 2, kind: "power", moveId: 6034, value: 3 }),
      tile(1029300028, -1, 3, 3, 36, { name: "天星吸取之吻：威力+3", moveLevel: 2, kind: "power", moveId: 6034, value: 3 }),
      tile(1029300029, -2, 4, 7, 84, {
        name: "被攻擊時招式計量槽增加４", moveLevel: 2, kind: "passive",
        effect: { id: 12020404, triggers: [{ on: "hitByMove", do: [{ op: "gauge", n: 1, chance: 0.5 }] }] },
        encoded: true, desc: "受到招式攻擊時，有５０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1029300030, -3, 5, 10, 120, {
        name: "打得你布布叫！：招式後計數加速９", moveLevel: 3, kind: "passive", moveId: 12930,
        effect: {
          id: 15010609, triggers: [{ on: "afterTrainer", moveId: 12930, do: [{ op: "syncCd", n: -1 }] }],
          notes: "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      }),
      tile(1029300031, -1, 4, 10, 120, {
        name: "首次拍組招式後招式次數回復１", moveLevel: 3, kind: "passive",
        effect: {
          id: 16020101, triggers: [{ on: "afterSync", first: true, do: [{ op: "restoreUse", n: 1 }] }],
          notes: "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        encoded: true, desc: "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      }),
      tile(1029300032, 1, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1029300033, 2, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1029300034, 1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1029300035, 3, 1, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1029300036, 2, 2, 3, 36, { name: "天星吸取之吻：威力+3", kind: "power", moveId: 6034, value: 3 }),
      tile(1029300037, 1, 3, 3, 36, { name: "天星吸取之吻：威力+3", moveLevel: 2, kind: "power", moveId: 6034, value: 3 }),
      tile(1029300038, 3, 2, 3, 36, { name: "天星吸取之吻：威力+3", kind: "power", moveId: 6034, value: 3 }),
      tile(1029300039, 2, 3, 7, 84, {
        name: "被攻擊時招式計量槽增加４", moveLevel: 2, kind: "passive",
        effect: { id: 12020404, triggers: [{ on: "hitByMove", do: [{ op: "gauge", n: 1, chance: 0.5 }] }] },
        encoded: true, desc: "受到招式攻擊時，有５０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1029300040, 1, 4, 10, 120, {
        name: "天星吸取之吻：ＨＰ回復招式回復量增加１", moveLevel: 3, kind: "passive", moveId: 6034,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1029300041, 3, 3, 8, 96, {
        name: "龍屬性防守Ｇ", moveLevel: 2, kind: "passive",
        effect: { id: 24012001, notes: "可減輕我方受到龍屬性招式攻擊時的傷害：引擎不計我方受到的傷害，未模擬。" }, encoded: false,
        desc: "可減輕我方受到龍屬性招式攻擊時的傷害。"
      }),
      tile(1029300042, 2, 4, 10, 120, {
        name: "攻擊時ＨＰ回復Ｇ３", moveLevel: 3, kind: "passive", effect: { id: 11011003, notes: "回復我方全體拍組的 HP，沒有公布回復量，未編碼。" },
        encoded: false, desc: "使出招式攻擊成功時，有４０％的機率會回復我方全體拍組的ＨＰ。"
      }),
      tile(1029300043, -2, 0, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1029300044, -1, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1029300045, -3, 0, 3, 36, { name: "魅惑之聲：威力+3", kind: "power", moveId: 574, value: 3 }),
      tile(1029300046, -2, -1, 5, 60, {
        name: "混亂無效", kind: "passive", effect: { id: 17010701, immune: ["confusion"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "不會陷入混亂狀態。"
      }),
      tile(1029300047, -1, -2, 3, 36, { name: "魅惑之聲：威力+3", moveLevel: 2, kind: "power", moveId: 574, value: 3 }),
      tile(1029300048, -3, -1, 4, 48, { name: "特防+10", moveLevel: 2, kind: "stat", stat: "spd", value: 10 }),
      tile(1029300049, -2, -2, 7, 84, {
        name: "特防強化Ｇ：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 19041,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19041, do: [{ op: "restoreUse", moveId: 19041, n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1029300050, -1, -3, 9, 108, {
        name: "攻擊時特攻下降９", moveLevel: 3, kind: "passive",
        effect: {
          id: 18105909,
          triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "spa", n: -1 }] }],
          notes: "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式；對手的特攻不影響我方輸出。"
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特攻１階段。"
      }),
      tile(1029300051, -3, -2, 10, 120, {
        name: "特防強化Ｇ：招式後防禦提升Ｇ１", moveLevel: 3, kind: "passive", moveId: 19041,
        effect: {
          id: 18045801,
          triggers: [{ on: "afterTrainer", moveId: 19041, do: [{ op: "stat", who: "allies", stat: "def", n: 1 }] }],
          notes: "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的防禦１階段。"
      }),
      tile(1029300052, 0, -3, 5, 60, { name: "晶光一閃的天才駭客之魅惑之聲：威力+25", moveLevel: 3, kind: "power", moveId: 99800, value: 25 }),
      tile(1029300053, 0, 3, 5, 60, { name: "晶光一閃的天才駭客之魅惑之聲：威力+25", moveLevel: 3, kind: "power", moveId: 99800, value: 25 })
    ],
    "luckyExclusive": [
      {
        "id": 17046901,
        "name": "首次拍組招式後下次傷害防禦",
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。",
        "key": "ex17046901",
        "notCounted": "下次傷害防禦狀態：不計算我方受到的傷害。",
        "notes": "專屬幸運技能（itemId 540000000074，PotentialLot 60090，單一技能）。"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "ex11011109",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000454，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "ex17087201",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000454，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "ex17087303",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000454，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 99049001,
        "name": "展開吧！布布領域！",
        "desc": "首次上場時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）領域變成妖精領域的瞬間在場上時，會延長妖精領域的持續時間。",
        "key": "ex99049001",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "zone",
                "type": "fairy",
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
        "notes": "專屬幸運技能（itemId 541000000018，PotentialLot 808018，單一技能）。PassiveSkillChild：19023201 首次上場時變成妖精領域、19023103 妖精領域時間延長３（等級 3 → +30 秒，沿用其他拍組檔的寫法）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-11-10 核對 PoMaTools 的 _startDate（2023-11-10T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 strikeS（2023-11-10 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "沒有超級進化、極巨化、太晶化等形態；這組拍組沒有 max 招式。",
      "天星吸取之吻：開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示。偷取對手提高的能力用 stealRaises（打中之後）。",
      "「打得你布布叫！」（訓練家招式，1 次）：讓我方場地變成招式計量槽加速狀態、我方全體特攻 +4、擊中要害率 +2；附帶回復狀態不影響輸出，只記在紀錄裡。「特防強化Ｇ」是道具類招式（2 次），onUse 我方全體特防 +2。",
      "被動「首次攻擊時妖精抵抗↓」「攻擊時特防下降９」只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式；「訓練家出招後賦予特殊增強(１)Ｇ９」在自己的訓練家招式後使我方全體下次特殊招式威力增強 +1。",
      "超覺醒被動「天星的光輝」（TrainerSpecialAwaking 32011001，超覺醒 5 解鎖）：首次使出拍組招式時計數 −3；「對手抵抗↓時攻擊招式威力↓Ｇ２」只影響我方受到的傷害，未編碼。",
      "石盤有機率的效果（魅惑之聲招式後招式計量槽增加９為 100%；對手中招後賦予混亂４ 50%、特防強化Ｇ招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式和道具的石盤依規則用 afterTrainer 加 moveId。「依特攻升幅拍組招式↑」依官方效果資料 16014401 逐階計算。",
      "石盤「攻擊時能力下降９」（隨機降低對手一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。石盤「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）。未編碼：「龍屬性防守Ｇ」只影響我方受到的傷害；「天星吸取之吻：ＨＰ回復招式回復量增加１」「攻擊時ＨＰ回復Ｇ３」只影響 HP。",
      "專屬幸運技能：「牡丹專用潛能餅乾１」（itemId 540000000074，PotentialLot 60090）單一技能 首次拍組招式後下次傷害防禦（未編碼）；itemId 540000000454（PotentialLot 707005）三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３；itemId 541000000018（PotentialLot 808018）單一技能 展開吧！布布領域！（首次上場時變成妖精領域，妖精領域時間延長３ → +30 秒）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
