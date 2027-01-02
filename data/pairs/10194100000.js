/* 美極套裝赤日＆達克萊伊 — 來源：brybry 遊戲資料表（trainerId 10194100000，2026-12-14 取得，首次推出 2022-02-10）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10194100000",
    "releaseDate": "2022-02-10",
    "name": "美極套裝赤日＆達克萊伊",
    "short": "美極套裝赤日",
    "mon": "達克萊伊",
    "type": "dark",
    "weak": "fairy",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "field",
    "tags": [
      "惡",
      "神奧",
      "美極套裝",
      "圍巾",
      "邪惡組織"
    ],
    "themeSkills": [
      {"tag": "惡", "hp": 24, "type": "dark", "atk": 24},
      {"tag": "神奧", "hp": 7, "atk": 4},
      {"tag": "美極套裝", "hp": 8, "atk": 5},
      {"tag": "圍巾", "hp": 8, "atk": 5},
      {"tag": "邪惡組織", "hp": 7, "atk": 4}
    ],
    "stats": {
      "hp": [
        87,
        162,
        234,
        520,
        580,
        640,
        820
      ],
      "atk": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        7,
        30,
        51,
        139,
        155,
        171,
        219
      ],
      "spa": [
        16,
        75,
        132,
        352,
        400,
        448,
        592
      ],
      "spd": [
        7,
        30,
        51,
        139,
        155,
        171,
        219
      ],
      "spe": [
        9,
        58,
        103,
        290,
        330,
        370,
        490
      ]
    },
    "moves": [
      {
        "id": 464,
        "name": "暗黑洞",
        "desc": "讓對手陷入睡眠狀態。",
        "group": "move",
        "type": "dark",
        "cat": "status",
        "power": 0,
        "acc": 80,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "sleep"
          }
        ],
        "notes": "睡眠沒有額外機率（命中率 80% 為招式命中率，引擎以招式命中處理）。"
      },
      {
        "id": 19660,
        "name": "惡顏祈願",
        "desc": "將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）",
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
            "type": "dark",
            "ex": false
          }
        ]
      },
      {
        "id": 399,
        "name": "惡之波動",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dark",
        "cat": "spec",
        "power": 95,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
          }
        ]
      },
      {
        "id": 11941,
        "name": "陷入永無止境的惡夢",
        "desc": "提高自己的特攻２階段。提高自己的命中率和擊中要害率１階段。",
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
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 87500,
      "name": "追求完美世界之惡之波動",
      "desc": "當領域為惡顏領域時，威力會提高。",
      "group": "sync",
      "type": "dark",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "zone",
            "type": "dark"
          },
          "mult": 2,
          "label": "惡顏領域"
        }
      ],
      "notes": "「當領域為惡顏領域時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 17046701,
        "name": "拍組招式後賦予睡眠Ｇ",
        "desc": "使出拍組招式後，會讓對手全體拍組陷入睡眠狀態。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "status",
                "who": "opps",
                "kind": "sleep"
              }
            ]
          }
        ]
      },
      {
        "id": 18097709,
        "name": "寶可夢使出變化招式時能力下降Ｇ９",
        "desc": "在寶可夢使出變化招式時，會降低對手全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "opps",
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
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 14010201,
        "name": "寶可夢出招後對睡眠中對手追加傷害",
        "desc": "在寶可夢使出招式時，會給予陷入睡眠狀態的對手全體拍組追加傷害。（屬性：惡　分類：特殊）此傷害不受一部分狀態變化的效果影響。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "extraDamage",
                "who": "opps",
                "foeIf": {
                  "k": "targetStatusKind",
                  "kind": "sleep"
                },
                "type": "dark",
                "cat": "spec",
                "power": 20
              }
            ]
          }
        ],
        "notes": "每使出一次寶可夢招式（有沒有命中都算；道具「惡顏祈願」、訓練家招式和拍組招式不算，和 PasioNavi 的「Ｐ技」一樣），在招式的效果之後對每一隻陷入睡眠狀態的對手給予惡屬性特殊追加傷害，所以暗黑洞讓對手睡著的那一次就打得到（推測）。打到幾隻就照多目標招式分攤（２隻 ×2/3、３隻 ×1/2；PasioNavi 一律依場上對手的數量分攤）；小光（2023新春）的同類追加傷害已用遊戲錄影確認打３隻時各 ×1/2（2027-01-02），這一組未實測。招式等級 1 的威力 20 依官方效果資料 14010201（Move 9392，惡屬性、特殊）；招式等級 5 的 24 取自 PasioNavi，中間照小光（2023新春）、小楓（2023夏季）逐級驗證過的公式（每級 +5% 取整）推算為 21／22／23。被動的威力加成照算，和 PoMaTools 在小光（2023新春）、小楓（2023夏季）實測的一樣（PoMaTools 沒顯示赤日的追加傷害，沒能直接核對）：打的都是睡著的對手，所以石盤「對手睡眠時威力提升５」一定算，「惡顏領域時威力提升３」和超覺醒的「在黑暗裡沉眠的世界」條件符合也算；綁定惡之波動的兩格不算。其餘「不受一部分狀態變化的效果影響」照 PasioNavi 的算法（見 engine.js 的 extraDamage），遊戲未實測。"
      }
    ],
    "saPassive": {
      "id": 32014901,
      "name": "在黑暗裡沉眠的世界",
      "desc": "當使出「惡顏祈願」時，會讓發動拍組招式所需的行動數減少１次。當攻擊對象陷入睡眠狀態時，會提高我方全體拍組的招式的威力。在寶可夢使出變化招式時，會降低對手全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
      "triggers": [
        {
          "on": "afterTrainer",
          "moveId": 19660,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            }
          ]
        },
        {
          "on": "afterMove",
          "cat": "status",
          "do": [
            {
              "op": "stat",
              "who": "opps",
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
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.4,
          "cond": {
            "k": "targetStatusKind",
            "kind": "sleep"
          }
        }
      ],
      "notes": "PassiveSkillChild：15013709 使出惡顏祈願時計數加速９（afterTrainer 加 moveId 19660）、13082204 對手睡眠時威力↑Ｇ４（我方全體拍組的招式威力 +40%，官方效果資料 13082204；文字只寫「招式」，編成 scope move，這是推測）、18097709 寶可夢使出變化招式時能力下降Ｇ９（「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生））。"
    },
    "grid": [
      tile(1019410000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1019410001, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1019410002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1019410003, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1019410004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1019410005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1019410006, 1, -2, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1019410007, 2, -3, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1019410008, 1, -3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1019410009, 3, -4, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1019410010, 2, -4, 3, 36, { name: "惡之波動：威力+3", kind: "power", moveId: 399, value: 3 }),
      tile(1019410011, 1, -4, 3, 36, { name: "惡之波動：威力+3", moveLevel: 2, kind: "power", moveId: 399, value: 3 }),
      tile(1019410012, 3, -5, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1019410013, 2, -5, 7, 84, {
        name: "暗黑洞：寶可夢出招後速度↑４", moveLevel: 2, kind: "passive", moveId: 464,
        effect: {
          id: 18040504,
          triggers: [{ on: "afterMove", moveId: 464, do: [{ op: "stat", who: "self", stat: "spe", n: 1, chance: 0.5 }] }],
          notes: "50％機率提高自己速度 1 階段，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "在寶可夢使出招式時，有５０％的機率會提高自己的速度１階段。"
      }),
      tile(1019410014, 1, -5, 10, 120, {
        name: "招式後下次效果絕佳威力提升１", moveLevel: 3, kind: "passive",
        effect: {
          id: 17043501,
          triggers: [{ on: "afterMoveOrTrainer", requireHit: true, do: [{ op: "seNext", who: "self", chance: 0.2 }] }],
          notes: "20％機率變成下次效果絕佳威力提升狀態，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有２０％的機率會讓自己變成下次效果絕佳威力提升狀態。"
      }),
      tile(1019410015, 3, -6, 8, 96, {
        name: "暗黑洞：招式後招式計量槽增加４", moveLevel: 2, kind: "passive", moveId: 464,
        effect: {
          id: 12020104,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 464, do: [{ op: "gauge", n: 1, chance: 0.5 }] }],
          notes: "50％機率增加 1 條招式計量槽，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1019410016, 2, -6, 10, 120, {
        name: "對手睡眠時威力提升５", moveLevel: 3, kind: "passive",
        effect: {
          id: 13012605, power: [{ scope: "move", value: 0.5, cond: { k: "targetStatusKind", kind: "sleep" } }],
          notes: "等級 5 → +50%（官方效果資料 13012605）。"
        },
        encoded: true, desc: "當對手陷入睡眠狀態時，會提高自己的招式的威力。"
      }),
      tile(1019410017, -2, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1019410018, -3, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1019410019, -2, 2, 7, 84, {
        name: "惡顏祈願：招式後招式計量槽增加２", kind: "passive", moveId: 19660,
        effect: {
          id: 12020102, triggers: [{ on: "afterTrainer", moveId: 19660, do: [{ op: "gauge", n: 1, chance: 0.3 }] }],
          notes: "30％機率增加 1 條招式計量槽，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1019410020, -3, 3, 7, 84, {
        name: "上場時命中率提升１", moveLevel: 2, kind: "passive",
        effect: { id: 18090101, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "acc", n: 1 }] }] },
        encoded: true, desc: "上場時，會提高自己的命中率１階段。"
      }),
      tile(1019410021, -1, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1019410022, -2, 3, 7, 84, { name: "特攻+20", moveLevel: 2, kind: "stat", stat: "spa", value: 20 }),
      tile(1019410023, -3, 4, 10, 120, {
        name: "惡顏領域時招式計量槽加速２", moveLevel: 2, kind: "passive",
        effect: {
          id: 12011202, gaugeAccel: [{ n: 2, cond: { k: "zone", type: "dark" } }],
          notes: "惡顏領域時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        encoded: true, desc: "當領域為惡顏領域時，招式計量槽會累積得較快。"
      }),
      tile(1019410024, -1, 3, 7, 84, {
        name: "惡顏祈願：招式後招式次數回復２", moveLevel: 3, kind: "passive", moveId: 19660,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19660, do: [{ op: "restoreUse", moveId: 19660, n: 1, chance: 0.3 }] }],
          notes: "30％機率回復該招式的使用次數 1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1019410025, -2, 4, 10, 120, {
        name: "惡顏領域時威力提升３", moveLevel: 3, kind: "passive",
        effect: {
          id: 13016803, power: [{ scope: "move", value: 0.3, cond: { k: "zone", type: "dark" } }],
          notes: "等級 3 → +30%（官方效果資料 13016803）；文字只寫「招式」，編成 scope move（含同步招式、不含拍組招式與極巨化招式），這是推測。"
        },
        encoded: true, desc: "當領域為惡顏領域時，會提高招式的威力。"
      }),
      tile(1019410026, 2, -1, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1019410027, 3, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1019410028, 2, 0, 3, 36, { name: "惡之波動：威力+3", kind: "power", moveId: 399, value: 3 }),
      tile(1019410029, 1, 1, 3, 36, { name: "惡之波動：威力+3", kind: "power", moveId: 399, value: 3 }),
      tile(1019410030, 3, 0, 7, 84, {
        name: "惡之波動：妨害機率提升１", moveLevel: 2, kind: "passive", moveId: 399,
        effect: {
          id: 22010201, moveId: 399, statusChanceMultiplier: 2, statusFamily: "interference",
          notes: "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍（惡之波動的畏縮 20% 變 40%）。"
        },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1019410031, 2, 1, 7, 84, {
        name: "惡之波動：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 399,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 399, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40％機率增加 1 條招式計量槽，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1019410032, 1, 2, 10, 120, {
        name: "惡之波動：對手睡眠時威力提升５", moveLevel: 3, kind: "passive", moveId: 399,
        effect: {
          id: 13012605,
          power: [{ scope: "move", value: 0.5, cond: { k: "targetStatusKind", kind: "sleep" }, moveId: 399 }],
          notes: "等級 5 → +50%（官方效果資料 13012605）。"
        },
        encoded: true, desc: "當對手陷入睡眠狀態時，會提高自己的招式的威力。"
      }),
      tile(1019410033, 3, 1, 3, 36, { name: "惡之波動：威力+3", moveLevel: 2, kind: "power", moveId: 399, value: 3 }),
      tile(1019410034, 2, 2, 10, 120, {
        name: "惡之波動：擊中要害時威力提升２", moveLevel: 3, kind: "passive", moveId: 399,
        effect: {
          id: 13010602, power: [{ scope: "move", value: 0.2, cond: "crit", moveId: 399 }],
          notes: "等級 2 → +20%（官方效果資料 13010602）。"
        },
        encoded: true, desc: "擊中對手要害時，會提高當下該攻擊的威力。"
      }),
      tile(1019410035, -1, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1019410036, -2, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1019410037, -1, -2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1019410038, -3, -1, 5, 60, { name: "睡眠無效", kind: "passive", effect: { id: 17010601, immune: ["sleep"] }, encoded: true, desc: "不會陷入睡眠狀態。" }),
      tile(1019410039, -2, -2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1019410040, -3, -2, 4, 48, { name: "速度+10", kind: "stat", stat: "spe", value: 10 }),
      tile(1019410041, -1, -3, 10, 120, {
        name: "上場時特攻提升２", moveLevel: 2, kind: "passive",
        effect: { id: 18045102, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "spa", n: 2 }] }] },
        encoded: true, desc: "上場時，會提高自己的特攻２階段。"
      }),
      tile(1019410042, -2, -3, 7, 84, {
        name: "陷入永無止境的惡夢：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 11941,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 11941, do: [{ op: "restoreUse", moveId: 11941, n: 1, chance: 0.3 }] }],
          notes: "30％機率回復該招式的使用次數 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家／道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1019410043, -3, -3, 7, 84, {
        name: "命中率下降無效", moveLevel: 2, kind: "passive",
        effect: { id: 18020601, statImmune: ["acc"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true, desc: "命中率不會降低。"
      }),
      tile(1019410044, -1, -4, 10, 120, {
        name: "依對手能力降幅拍組招式威力提升", moveLevel: 3, kind: "passive",
        effect: {
          id: 16014201, power: [{ scope: "sync", perTotalStage: 0.067, cap: 1.2, target: "enemy" }],
          notes: "依官方效果資料 16014201：把這個目標對手所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）降低的階數加總，每階 +6.7%，最多 +120%；上升的不算。"
        },
        encoded: true, desc: "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      }),
      tile(1019410045, -2, -4, 10, 120, {
        name: "寶可夢使出變化招式時能力下降Ｇ１", moveLevel: 3, kind: "passive",
        effect: {
          id: 18097701,
          triggers: [
            {
              on: "afterMove", cat: "status",
              do: [
                {
                  op: "stat", who: "opps", randomStat: ["atk", "def", "spa", "spd", "spe", "acc", "eva"], n: -1,
                  chance: 0.2
                }
              ]
            }
          ],
          notes: "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。20% 機率依「有機率的追加效果」設定。"
        },
        encoded: true,
        desc: "在寶可夢使出變化招式時，有２０％的機率會降低對手全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      }),
      tile(1019410046, 0, -3, 5, 60, { name: "追求完美世界之惡之波動：威力+25", moveLevel: 3, kind: "power", moveId: 87500, value: 25 }),
      tile(1019410047, 0, 3, 5, 60, { name: "追求完美世界之惡之波動：威力+25", moveLevel: 3, kind: "power", moveId: 87500, value: 25 }),
      tile(1019410048, 0, -2, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1019410049, 0, -4, 10, 120, {
        name: "拍組招式瞄準要害１", moveLevel: 4, kind: "passive",
        effect: { id: 18050901, critStage: [{ scope: "sync", n: 1 }] }, encoded: true, desc: "使出拍組招式攻擊時，容易擊中要害。"
      }),
      tile(1019410050, 0, -5, 10, 120, {
        name: "寶可夢使出變化招式時賦予特殊增強(１)９", moveLevel: 5, kind: "passive",
        effect: {
          id: 17071709,
          triggers: [{ on: "afterMove", cat: "status", do: [{ op: "upNext", who: "self", cat: "spec", n: 1 }] }],
          notes: "「寶可夢使出變化招式時」依 afterMove cat status 編碼（訓練家招式不算）。"
        },
        encoded: true, desc: "在寶可夢使出變化招式時，會提高自己的下次特殊招式威力增強１階段。"
      }),
      tile(1019410051, 0, 2, 7, 84, {
        name: "惡顏領域時ＨＰ回復１", moveLevel: 2, kind: "passive",
        effect: { id: 17060901, notes: "惡顏領域時每次行動後回復自己的 HP，不影響輸出，未編碼。" }, encoded: false,
        desc: "當領域為惡顏領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1019410052, -1, 4, 10, 120, {
        name: "首次上場時賦予睡眠Ｇ", moveLevel: 4, kind: "passive",
        effect: { id: 17072201, triggers: [{ on: "battleStart", do: [{ op: "status", who: "opps", kind: "sleep" }] }] },
        encoded: true, desc: "首次上場時，會讓對手全體拍組陷入睡眠狀態。"
      }),
      tile(1019410053, 1, 3, 10, 120, {
        name: "惡顏領域時間延長３", moveLevel: 5, kind: "passive",
        effect: { id: 19029203, extends: [{ field: "zone", key: "dark", sec: 30 }] }, encoded: true,
        desc: "領域變成惡顏領域的瞬間在場上時，會延長惡顏領域的持續時間。"
      })
    ],
    "luckyExclusive": [
      {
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
        "key": "arcLucky13010603",
        "notes": "專用的塔潛能餅乾１（itemId 540000000345，PotentialLot 707006 三選一之一）。"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky16010305",
        "notes": "等級 5 → +50%（官方效果資料 16010305）。專用的塔潛能餅乾１（itemId 540000000345，PotentialLot 707006 三選一之一）。"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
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
        "key": "arcLucky17085605",
        "notes": "專用的塔潛能餅乾１（itemId 540000000345，PotentialLot 707006 三選一之一）。"
      },
      {
        "id": 99032201,
        "name": "美極套裝赤日的全神貫注",
        "desc": "首次上場時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）在寶可夢使出變化招式時，會提高自己的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "zone",
                "type": "dark",
                "ex": false
              }
            ]
          },
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "key": "arcLucky99032201",
        "notes": "PassiveSkillChild：19028701 首次上場時變成惡顏領域、17071709 寶可夢使出變化招式時賦予特殊增強(１)９（afterMove cat status，訓練家招式不算）。拍組專屬幸運技能（PotentialItem 540000000145，PotentialLot 707016，專用的塔潛能餅乾２，必得）。"
      }
    ],
    "notes": [
      "拍組分類 pokefair（群星）：Trainer 表 exclusivity 2、PoMaTools meta.exclusivity 2；體系 技術型、EX體系 場地型（PoMaTools meta.role 3、exRole 5）、★5。role／exRole／rarity 以 PoMaTools 為準（與 Trainer 表的 role、rarity 一致，Trainer 表沒有 EX 欄位）。首次推出日期 2022-02-10 取自 PoMaTools 的 _startDate（1644472800000，UTC）。PoMaTools 標示有 EX 立繪，立繪不影響計算。資料取自 brybry 遊戲資料表（2026-12-14 取得）。",
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "惡顏祈願（Move 表 u3 = 2，user = Pokemon，要消耗 2 條計量槽）編成 group \"item\"，陷入永無止境的惡夢（user = Trainer）編成 group \"trainer\"，都只觸發 afterTrainer。",
      "暗黑洞讓對手全體陷入睡眠（招式命中率 80%，睡眠本身沒有額外機率）；拍組招式後賦予睡眠Ｇ、石盤「首次上場時賦予睡眠Ｇ」編為對手全體陷入睡眠（100%）。「對手睡眠時威力提升」「當攻擊對象陷入睡眠狀態時…」條件編為攻擊目標有睡眠狀態（targetStatusKind sleep）。",
      "追求完美世界之惡之波動的「當領域為惡顏領域時，威力會提高」遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。",
      "「對手睡眠時威力提升５／惡之波動：擊中要害時威力提升２／惡顏領域時威力提升３」及超覺醒的「對手睡眠時威力↑Ｇ４」依官方效果資料（+50%、+20%、+30%、我方全體 +40%）；「依對手能力降幅拍組招式威力提升」依官方效果資料 16014201（對手所有能力降低的階數加總，每階 +6.7%，最多 +120%）；「惡顏領域時間延長３」依延長 N×10 秒編為 30 秒；「惡顏領域時招式計量槽加速２」依引擎既有 gaugeAccel 規則。文字只寫「招式」的威力提升編成 scope move（含同步招式、不含拍組招式與極巨化招式），這是推測。",
      "「妨害機率提升１」依官方效果資料編為惡之波動畏縮 ×2（20% 變 40%）。",
      "被動「寶可夢出招後對睡眠中對手追加傷害」（惡屬性、特殊的追加傷害）用 extraDamage 編碼，招式等級 1 的威力依官方效果資料 14010201（Move 9392），隨招式等級的提升取自 PasioNavi。「寶可夢使出變化招式時能力下降Ｇ９」和石盤的 Ｇ１ 版本降低的是隨機一種能力，依「隨機抽選的效果」設定（預設當作沒發生）；超覺醒也包含 18097709，同樣依這個設定。",
      "石盤有機率的效果（暗黑洞：寶可夢出招後速度↑４ 50%、暗黑洞：招式後招式計量槽增加４ 50%、招式後下次效果絕佳威力提升１ 20%、惡之波動：招式後招式計量槽增加３ 40%、惡顏祈願：招式後招式計量槽增加２ 30%、各招式的招式次數回復 30%）依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "石盤未編碼的格子：惡顏領域時ＨＰ回復（不影響輸出）；解除異常狀態編為 cureFirst、睡眠無效編為 immune、命中率下降無效編為 statImmune。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得兩種——專用的塔潛能餅乾１（PotentialLot 707006 三選一：擊中要害時威力提升３、效果絕佳時拍組招式威力提升５、首次上場時賦予拍組招式增強５）和專用的塔潛能餅乾２（PotentialLot 707016，只有一個「美極套裝赤日的全神貫注」）。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
