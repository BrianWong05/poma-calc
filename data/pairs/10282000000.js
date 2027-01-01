/* 阿球＆敗露球菇 — 來源：brybry 遊戲資料表（trainerId 10282000000，2026-12-14 取得，首次推出 2023-03-21）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10282000000",
    "releaseDate": "2023-03-21",
    "name": "阿球＆敗露球菇",
    "short": "阿球",
    "mon": "敗露球菇",
    "type": "poison",
    "weak": "ice",
    "role": "support",
    "rarity": 5,
    "category": "variety",
    "exRole": null,
    "tags": [
      "毒",
      "伽勒爾"
    ],
    "themeSkills": [
      {
        "tag": "毒",
        "hp": 60
      },
      {
        "tag": "伽勒爾",
        "hp": 13
      }
    ],
    "stats": {
      "hp": [
        101,
        185,
        263,
        582,
        650,
        718,
        922
      ],
      "atk": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        12,
        48,
        81,
        213,
        241,
        269,
        353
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
        21,
        57,
        90,
        222,
        250,
        278,
        362
      ],
      "spe": [
        8,
        32,
        53,
        141,
        161,
        181,
        241
      ]
    },
    "moves": [
      {
        "id": 71,
        "name": "吸取",
        "desc": "給予對手的傷害越多，自己的ＨＰ就回復得越多。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 19,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "notes": "「給予對手的傷害越多，自己的ＨＰ就回復得越多」依傷害回復ＨＰ不影響輸出，未模擬。"
      },
      {
        "id": 19100,
        "name": "招式計量槽填充",
        "desc": "幫自己增加３條招式計量槽。",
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
            "op": "gauge",
            "n": 3
          }
        ]
      },
      {
        "id": 499,
        "name": "清除之煙",
        "desc": "攻擊必定會命中。讓對手提高的能力回到初始狀態。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 63,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "onHit": [
          {
            "op": "resetRaises",
            "who": "hitTargets"
          }
        ],
        "notes": "Move 標籤 SureHit：攻擊必定會命中（引擎本來就當作命中）。「讓對手提高的能力回到初始狀態」：resetRaises，放在 onHit（說明沒有「後攻擊」，當作打中之後）。"
      },
      {
        "id": 12820,
        "name": "加油加油啊球！",
        "desc": "從各種追加效果當中，隨機發動其中一種追加效果。回復自己的ＨＰ，約為自己最大ＨＰ的１０％。解除我方全體拍組的異常狀態。提高我方全體拍組的擊中要害率１階段。",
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
            "op": "healMaxHp",
            "percent": 10
          },
          {
            "op": "cure",
            "who": "allies",
            "kinds": [
              "paralysis",
              "poison",
              "toxic",
              "burn",
              "sleep",
              "freeze"
            ]
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 1
          },
          {
            "op": "randomOne",
            "best": 7,
            "odds": [
              15,
              15,
              15,
              10,
              10,
              10,
              10,
              5,
              10
            ],
            "of": [
              [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ],
              [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                }
              ],
              [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ],
              [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                }
              ],
              [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ],
              [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ],
              [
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
              ],
              [
                {
                  "op": "seNext",
                  "who": "allies"
                }
              ],
              [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 20
                }
              ]
            ]
          }
        ],
        "notes": "說明列出的三個效果（回復自己ＨＰ約１０％、解除我方全體異常狀態、提高我方全體擊中要害率１階段）一定會發動。「從各種追加效果當中，隨機發動其中一種」是另外的一個效果，說明沒有列出：提高攻擊／防禦／特攻／特防／速度、物理和特殊招式威力增強、下次效果絕佳威力提升或回復ＨＰ，種類和機率取自 Serebii 和日文攻略 Wiki，用 randomOne 的 odds 表示。全體回復２０％（１０％）只有 Wiki 有列（Serebii 的清單合計９０％）；特防、速度、兩種都提高合計３０％，各１０％是估算。依「隨機抽選的效果」設定（預設當作沒發生），當作最有利時取下次效果絕佳威力提升（對手弱點符合時最高）。"
      }
    ],
    "sync": {
      "id": 96200,
      "name": "極度深奧之毒之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "poison",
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
        "id": 17062009,
        "name": "被攻擊時賦予對手中毒麻痺睡眠９",
        "desc": "受到招式攻擊時，會讓剛才來攻擊自己的對手陷入中毒狀態、麻痺狀態或睡眠狀態。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "randomKind": [
                  "poison",
                  "paralysis",
                  "sleep"
                ]
              }
            ]
          }
        ]
      },
      {
        "id": 13061009,
        "name": "攻擊異常中的對手時招式次數回復９",
        "desc": "當對手陷入異常狀態且使出招式攻擊成功時，會幫自己的招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetAilment"
            },
            "do": [
              {
                "op": "restoreUse",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。這組是招式計量槽填充、清除之煙、加油加油啊球！各回復 1 次。"
      },
      {
        "id": 18106209,
        "name": "被攻擊時５種能力中提升１種Ｇ９",
        "desc": "受到招式攻擊時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度中的一種能力１階段。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe"
                ],
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1028200000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1028200001, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1028200002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1028200003, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1028200004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1028200005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1028200006, 1, -2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1028200007, 2, -3, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1028200008, 1, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1028200009, 3, -4, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1028200010, 2, -4, 3, 36, { name: "吸取：威力+4", kind: "power", moveId: 71, value: 4 }),
      tile(1028200011, 1, -4, 3, 36, { name: "吸取：威力+4", moveLevel: 2, kind: "power", moveId: 71, value: 4 }),
      tile(1028200012, 3, -5, 3, 36, { name: "吸取：威力+4", kind: "power", moveId: 71, value: 4 }),
      tile(1028200013, 2, -5, 7, 84, {
        name: "吸取：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 71,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", moveId: 71, requireHit: true, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1028200014, 1, -5, 10, 120, {
        name: "全種類下降無效", moveLevel: 3, kind: "passive",
        effect: { id: 18020901, statImmune: ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"] }, encoded: true,
        desc: "所有的能力都不會降低。"
      }),
      tile(1028200015, 3, -6, 4, 48, { name: "特防+10", moveLevel: 2, kind: "stat", stat: "spd", value: 10 }),
      tile(1028200016, 2, -6, 8, 96, {
        name: "吸取：對手中招後賦予中毒４", moveLevel: 3, kind: "passive", moveId: 71,
        effect: {
          id: 17041004,
          triggers: [{ on: "afterAttackHit", moveId: 71, do: [{ op: "status", who: "hitTargets", kind: "poison", chance: 0.5 }] }],
          notes: "50％機率中毒，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入中毒狀態。"
      }),
      tile(1028200017, -2, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1028200018, -3, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1028200019, -1, 2, 3, 36, { name: "清除之煙：威力+4", kind: "power", moveId: 499, value: 4 }),
      tile(1028200020, -2, 3, 3, 36, { name: "清除之煙：威力+4", kind: "power", moveId: 499, value: 4 }),
      tile(1028200021, -3, 4, 3, 36, { name: "清除之煙：威力+4", moveLevel: 2, kind: "power", moveId: 499, value: 4 }),
      tile(1028200022, -1, 3, 7, 84, {
        name: "清除之煙：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 499,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", moveId: 499, requireHit: true, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1028200023, -2, 4, 7, 84, {
        name: "清除之煙：寶可夢出招後特防↑９", moveLevel: 2, kind: "passive", moveId: 499,
        effect: { id: 18090809, triggers: [{ on: "afterMove", moveId: 499, do: [{ op: "stat", who: "self", stat: "spd", n: 1 }] }] },
        encoded: true, desc: "在寶可夢使出招式時，會提高自己的特防１階段。"
      }),
      tile(1028200024, -3, 5, 10, 120, {
        name: "擊中要害無效", moveLevel: 3, kind: "passive", effect: { id: 21010101, notes: "此效果尚未模擬。" }, encoded: false,
        desc: "對手的攻擊不會擊中要害。"
      }),
      tile(1028200025, -1, 4, 10, 120, {
        name: "被攻擊時５種能力中提升１種Ｇ９", moveLevel: 3, kind: "passive",
        effect: {
          id: 18106209,
          triggers: [{ on: "hitByMove", do: [{ op: "stat", who: "allies", randomStat: ["atk", "def", "spa", "spd", "spe"], n: 1 }] }]
        },
        encoded: true,
        desc: "受到招式攻擊時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度中的一種能力１階段。"
      }),
      tile(1028200026, 1, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1028200027, 2, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1028200028, 1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1028200029, 3, 1, 3, 36, { name: "清除之煙：威力+4", kind: "power", moveId: 499, value: 4 }),
      tile(1028200030, 2, 2, 3, 36, { name: "清除之煙：威力+4", kind: "power", moveId: 499, value: 4 }),
      tile(1028200031, 1, 3, 2, 24, { name: "特防+5", moveLevel: 2, kind: "stat", stat: "spd", value: 5 }),
      tile(1028200032, 3, 2, 10, 120, {
        name: "加油加油啊球！：招式後５種能力中提升１種Ｇ９", kind: "passive", moveId: 12820,
        effect: {
          id: 18107109,
          triggers: [
            {
              on: "afterTrainer", moveId: 12820, requireHit: true,
              do: [{ op: "stat", who: "allies", randomStat: ["atk", "def", "spa", "spd", "spe"], n: 1 }]
            }
          ],
          notes: "「攻擊、防禦、特攻、特防、速度中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        encoded: true,
        desc: "招式成功時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度中的一種能力１階段。"
      }),
      tile(1028200033, 2, 3, 8, 96, {
        name: "加油加油啊球！：招式後計數加速１", moveLevel: 2, kind: "passive", moveId: 12820,
        effect: {
          id: 15010601, triggers: [{ on: "afterTrainer", moveId: 12820, do: [{ op: "syncCd", n: -1, chance: 0.2 }] }],
          notes: "20％機率減少 1 次行動數，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      }),
      tile(1028200034, 1, 4, 10, 120, {
        name: "加油加油啊球！：ＨＰ回復招式回復量增加１", moveLevel: 3, kind: "passive", moveId: 12820,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1028200035, 3, 3, 2, 24, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1028200036, 2, 4, 2, 24, { name: "特防+20", moveLevel: 3, kind: "stat", stat: "spd", value: 20 }),
      tile(1028200037, -2, 0, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1028200038, -1, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1028200039, -3, 0, 3, 36, { name: "吸取：威力+4", kind: "power", moveId: 71, value: 4 }),
      tile(1028200040, -2, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1028200041, -1, -2, 3, 36, { name: "吸取：威力+4", moveLevel: 2, kind: "power", moveId: 71, value: 4 }),
      tile(1028200042, -3, -1, 7, 84, {
        name: "招式計量槽填充：招式後招式次數回復３", moveLevel: 2, kind: "passive", moveId: 19100,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 19100, do: [{ op: "restoreUse", moveId: 19100, n: 1, chance: 0.4 }] }],
          notes: "40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1028200043, -2, -2, 7, 84, {
        name: "清除之煙：寶可夢出招後防禦↑９", moveLevel: 2, kind: "passive", moveId: 499,
        effect: { id: 18040809, triggers: [{ on: "afterMove", moveId: 499, do: [{ op: "stat", who: "self", stat: "def", n: 1 }] }] },
        encoded: true, desc: "在寶可夢使出招式時，會提高自己的防禦１階段。"
      }),
      tile(1028200044, -1, -3, 7, 84, {
        name: "招式計量槽填充：招式後招式計量槽增加９", moveLevel: 3, kind: "passive", moveId: 19100,
        effect: { id: 12020109, triggers: [{ on: "afterTrainer", moveId: 19100, do: [{ op: "gauge", n: 1 }] }] },
        encoded: true, desc: "招式成功時，會幫自己增加１條招式計量槽。"
      }),
      tile(1028200045, -3, -2, 9, 108, {
        name: "妨害狀態無效", moveLevel: 3, kind: "passive",
        effect: { id: 17011201, immune: ["flinch", "confusion", "trap"] }, encoded: true, desc: "不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      }),
      tile(1028200046, 0, -3, 5, 60, { name: "極度深奧之毒之光線：威力+25", moveLevel: 3, kind: "power", moveId: 96200, value: 25 }),
      tile(1028200047, 0, 3, 5, 60, { name: "極度深奧之毒之光線：威力+25", moveLevel: 3, kind: "power", moveId: 96200, value: 25 })
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
        ]
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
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
        ]
      }
    ],
    "notes": [
      "加油加油啊球！：回復自己ＨＰ約１０％、解除我方全體異常狀態、提高我方全體擊中要害率１階段一定會發動；「隨機發動其中一種追加效果」是另外的一個效果，種類和機率取自 Serebii 和日文攻略 Wiki，沒有在遊戲裡實測，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "吸取「給予對手的傷害越多，自己的ＨＰ就回復得越多」不影響輸出，未編碼。",
      "被動「被攻擊時賦予對手中毒麻痺睡眠」、「被攻擊時５種能力中提升１種」（含石盤）和「招式後５種能力中提升１種」都是隨機抽一種，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "被動「攻擊異常中的對手時招式次數回復」沒有指明是哪一招：有使用次數限制的招式（招式計量槽填充、清除之煙、加油加油啊球！）各回復 1 次（和 PasioNavi 一樣）。",
      "招式計量槽填充是寶可夢的道具類招式（Move.user 為寶可夢、u3=2），綁在它身上的石盤效果用訓練家／道具的 afterTrainer 觸發。",
      "石盤「擊中要害無效」、「ＨＰ回復招式回復量增加」只影響我方受到的效果或ＨＰ，未編碼；「全種類下降無效」、「妨害狀態無效」用引擎的 statImmune／immune 表示。",
      "石盤有機率的效果（招式後招式計量槽增加３、招式後計數加速１、招式後招式次數回復３、對手中招後賦予中毒４）依設定「有機率的追加效果」當作沒發生或發生。",
      "專屬幸運技能三選一（被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３）依既有格式編碼。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
