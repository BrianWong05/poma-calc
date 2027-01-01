/* 美月（英雄）＆巨鉗螳螂 — 來源：brybry 遊戲資料表（trainerId 10123400000，2026-12-14 取得，首次推出 2024-04-14）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10123400000",
    "releaseDate": "2024-04-14",
    "name": "美月（英雄）＆巨鉗螳螂",
    "short": "美月（英雄）",
    "mon": "巨鉗螳螂",
    "type": "steel",
    "weak": "fire",
    "role": "field",
    "rarity": 5,
    "category": "special",
    "exRole": "strikeP",
    "tags": [
      "鋼",
      "阿羅拉",
      "主角",
      "特別服裝",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "鋼", "hp": 24, "spe": 24},
      {"tag": "阿羅拉", "hp": 7, "spe": 7},
      {"tag": "主角", "hp": 7, "spe": 7},
      {"tag": "特別服裝", "hp": 8, "spe": 8},
      {"tag": "鬥志昂揚", "hp": 8, "spe": 8}
    ],
    "stats": {
      "hp": [
        92,
        170,
        245,
        542,
        606,
        670,
        862
      ],
      "atk": [
        14,
        67,
        118,
        316,
        360,
        404,
        536
      ],
      "def": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spa": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        8,
        31,
        52,
        140,
        156,
        172,
        220
      ],
      "spe": [
        12,
        46,
        79,
        211,
        239,
        267,
        351
      ]
    },
    "megaScale": {
      "atk": 100,
      "def": 120,
      "spa": 100,
      "spd": 120,
      "spe": 100
    },
    "moves": [
      {
        "id": 232,
        "name": "金屬爪",
        "desc": "有１０％的機率會提高自己的攻擊１階段。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 21,
        "acc": 95,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 1,
            "chance": 0.1
          }
        ],
        "notes": "「有１０％的機率會提高自己的攻擊１階段」依進階設定「有機率的追加效果」處理（預設當作沒發生）。"
      },
      {
        "id": 19670,
        "name": "鋼鐵祈願",
        "desc": "將領域變成鋼鐵領域。（鋼鐵領域會提高鋼屬性的攻擊的威力。）",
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
            "type": "steel",
            "ex": false
          }
        ]
      },
      {
        "id": 6056,
        "name": "金屬子彈拳",
        "desc": "【開放條件】領域變成鋼鐵領域時【封印條件】鋼鐵領域被解除時攻擊必定會命中。讓對手陷入畏縮狀態。當巨鉗螳螂已經變成超級巨鉗螳螂時，還會再幫自己的同步招式的使用次數回復１次。",
        "group": "buddy",
        "type": "steel",
        "cat": "phys",
        "power": 100,
        "acc": 0,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "requires": {
          "k": "zone",
          "type": "steel"
        },
        "requiresLabel": "領域變成鋼鐵領域時",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch"
          }
        ],
        "restoreUseIf": "mega",
        "notes": "開放條件「領域變成鋼鐵領域時」、封印條件「鋼鐵領域被解除時」：引擎在使用當下檢查領域是否為鋼鐵領域。攻擊必定會命中（acc 0，引擎本來就當作命中）。「當巨鉗螳螂已經變成超級巨鉗螳螂時，還會再幫自己的同步招式的使用次數回復１次」以 restoreUseIf: mega 表示（同步招式 = 這個 buddy 招式本身）。"
      },
      {
        "id": 11234,
        "name": "全力填充！",
        "desc": "提高我方的攻擊和擊中要害率２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 64300,
      "name": "由赤鋼正義來粉碎之鋼之衝擊",
      "desc": "變成超級巨鉗螳螂直到對戰結束。",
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
      "notes": "遊戲裡是在使出拍組招式「之前」超級進化。引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以這招已用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。"
    },
    "max": null,
    "passives": [
      {
        "id": 18094609,
        "name": "攻擊時防禦提升Ｇ9",
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的防禦１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "def",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 12011302,
        "name": "鋼鐵領域時招式計量槽加速2",
        "desc": "當領域為鋼鐵領域時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "zone",
              "type": "steel"
            }
          },
          {
            "n": 1,
            "cond": {
              "k": "and",
              "of": [
                {
                  "k": "zone",
                  "type": "steel"
                },
                "mega"
              ]
            }
          }
        ],
        "notes": "鋼鐵領域時招式計量槽加速２；超級進化後變成「鋼鐵領域時招式計量槽加速３」（資料表 MonsterVariation form 1 的被動 12011303），引擎的被動不會隨超級進化切換，以超級進化後另加 1 的第二筆 gaugeAccel 表示。數值沿用引擎既有的 N × 25% 算法。"
      },
      {
        "id": 13017702,
        "name": "鋼鐵領域時威力提升2",
        "desc": "當領域為鋼鐵領域時，會提高招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.2,
            "cond": {
              "k": "zone",
              "type": "steel"
            }
          },
          {
            "scope": "move",
            "value": 0.3,
            "cond": {
              "k": "and",
              "of": [
                {
                  "k": "zone",
                  "type": "steel"
                },
                "mega"
              ]
            }
          }
        ],
        "notes": "鋼鐵領域時招式威力提升２ = +20%（官方效果資料 13017702）；超級進化後變成「鋼鐵領域時威力提升５」= +50%（資料表 MonsterVariation form 1 的被動 13017705），以超級進化後另加 +30% 的第二筆表示。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1012340000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012340001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1012340002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012340003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1012340004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012340005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012340006, 2, -1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1012340007, 3, -2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012340008, 2, -2, 3, 36, { name: "金屬爪：命中率+5", kind: "accuracy", moveId: 232, value: 5 }),
      tile(1012340009, 1, -2, 3, 36, { name: "金屬爪：威力+4", kind: "power", moveId: 232, value: 4 }),
      tile(1012340010, 1, -3, 7, 84, {
        name: "金屬爪：攻擊時賦予混亂4", moveLevel: 2, kind: "passive", moveId: 232,
        effect: {
          id: 17047404,
          triggers: [{ on: "afterAttackHit", moveId: 232, do: [{ op: "status", who: "hitTargets", kind: "confusion", chance: 0.5 }] }],
          notes: "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      }),
      tile(1012340011, 2, -3, 7, 84, {
        name: "金屬爪：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 232,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 232, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1012340012, 3, -3, 5, 60, { name: "由赤鋼正義來粉碎之鋼之衝擊：威力+25", moveLevel: 2, kind: "power", moveId: 64300, value: 25 }),
      tile(1012340013, 2, -4, 10, 120, {
        name: "金屬爪：攻擊時特防提升Ｇ9", moveLevel: 3, kind: "passive", moveId: 232,
        effect: {
          id: 18094709,
          triggers: [{ on: "afterAttackHit", moveId: 232, do: [{ op: "stat", who: "allies", stat: "spd", n: 1 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，會提高我方全體拍組的特防１階段。"
      }),
      tile(1012340014, 3, -4, 10, 120, {
        name: "依攻擊升幅拍組招式↑", moveLevel: 3, kind: "passive",
        effect: {
          id: 16010601, power: [{ scope: "sync", stat: "atk", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }],
          notes: "依官方效果資料（PassiveSkillElement 16010601），攻擊 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        encoded: true, desc: "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1012340015, -1, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012340016, -2, 3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012340017, -1, 3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012340018, -3, 4, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1012340019, -2, 4, 3, 36, { name: "金屬子彈拳：威力+4", kind: "power", moveId: 6056, value: 4 }),
      tile(1012340020, -1, 4, 3, 36, { name: "金屬子彈拳：威力+4", kind: "power", moveId: 6056, value: 4 }),
      tile(1012340021, -3, 5, 5, 60, { name: "由赤鋼正義來粉碎之鋼之衝擊：威力+25", moveLevel: 2, kind: "power", moveId: 64300, value: 25 }),
      tile(1012340022, -2, 5, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1012340023, -1, 5, 7, 84, {
        name: "鋼鐵祈願：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 19670,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19670, do: [{ op: "restoreUse", moveId: 19670, n: 1, chance: 0.3 }] }],
          notes: "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012340024, -3, 6, 10, 120, {
        name: "首次上場時計數加速１", moveLevel: 3, kind: "passive",
        effect: { id: 15010101, triggers: [{ on: "battleStart", do: [{ op: "syncCd", n: -1 }] }] }, encoded: true,
        desc: "首次上場時，發動拍組招式所需的行動數會減少１次。"
      }),
      tile(1012340025, -2, 6, 10, 120, {
        name: "鋼鐵領域時拍組招式威力提升9", moveLevel: 3, kind: "passive",
        effect: {
          id: 16014309, power: [{ scope: "sync", value: 0.9, cond: { k: "zone", type: "steel" } }],
          notes: "等級 9 → +90%（官方效果資料 16014309）。"
        },
        encoded: true, desc: "當領域為鋼鐵領域時，會提高拍組招式的威力。"
      }),
      tile(1012340026, 1, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012340027, 2, 1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1012340028, 1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012340029, 3, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012340030, 2, 2, 3, 36, { name: "金屬子彈拳：威力+4", kind: "power", moveId: 6056, value: 4 }),
      tile(1012340031, 1, 3, 3, 36, { name: "金屬子彈拳：威力+4", kind: "power", moveId: 6056, value: 4 }),
      tile(1012340032, 3, 2, 3, 36, { name: "金屬子彈拳：威力+4", moveLevel: 2, kind: "power", moveId: 6056, value: 4 }),
      tile(1012340033, 2, 3, 7, 84, {
        name: "金屬子彈拳：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 6056,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 6056, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1012340034, 1, 4, 7, 84, {
        name: "效果絕佳時威力提升２", moveLevel: 2, kind: "passive",
        effect: {
          id: 13010402, power: [{ scope: "move", value: 0.2, cond: "superEffective" }],
          notes: "等級 2 → +20%（官方效果資料 13010402）。"
        },
        encoded: true, desc: "當效果絕佳時，會提高該招式的威力。"
      }),
      tile(1012340035, 3, 3, 10, 120, {
        name: "攻擊時防禦下降９", moveLevel: 3, kind: "passive",
        effect: { id: 18040709, triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "def", n: -1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的防禦１階段。"
      }),
      tile(1012340036, 2, 4, 10, 120, {
        name: "上場時下次傷害防禦", moveLevel: 3, kind: "passive",
        effect: { id: 17049501, notes: "上場時讓自己變成下次傷害防禦狀態：只影響我方受到的傷害，未模擬。" }, encoded: false,
        desc: "上場時，會讓自己變成下次傷害防禦狀態。"
      }),
      tile(1012340037, -2, 1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1012340038, -3, 1, 5, 60, { name: "畏縮無效", kind: "passive", effect: { id: 17010801, immune: ["flinch"] }, encoded: true, desc: "不會陷入畏縮狀態。" }),
      tile(1012340039, -2, 0, 3, 36, { name: "金屬爪：威力+4", kind: "power", moveId: 232, value: 4 }),
      tile(1012340040, -1, -1, 3, 36, { name: "金屬爪：威力+4", kind: "power", moveId: 232, value: 4 }),
      tile(1012340041, -3, 0, 7, 84, {
        name: "上場時攻擊提升１", moveLevel: 2, kind: "passive",
        effect: { id: 18045901, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "atk", n: 1 }] }] },
        encoded: true, desc: "上場時，會提高自己的攻擊１階段。"
      }),
      tile(1012340042, -2, -1, 8, 96, {
        name: "鋼鐵領域時ＨＰ回復1", moveLevel: 2, kind: "passive",
        effect: { id: 17060801, notes: "鋼鐵領域時寶可夢每次行動後回復自己的 HP：沒有公布回復量，未編碼。" }, encoded: false,
        desc: "當領域為鋼鐵領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1012340043, -1, -2, 7, 84, {
        name: "全力填充！：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 11234,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 11234, do: [{ op: "restoreUse", moveId: 11234, n: 1, chance: 0.3 }] }],
          notes: "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具類招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012340044, -3, -1, 10, 120, {
        name: "鋼鐵領域時異常狀態妨害無效Ｇ", moveLevel: 3, kind: "passive",
        effect: {
          id: 17013701,
          teamImmune: ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"],
          immuneIf: { k: "zone", type: "steel" }
        },
        encoded: true,
        desc: "當領域為鋼鐵領域時，我方全體拍組不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。"
      }),
      tile(1012340045, -2, -2, 10, 120, {
        name: "鋼鐵領域時間延長3", moveLevel: 3, kind: "passive",
        effect: { id: 19027803, extends: [{ field: "zone", key: "steel", sec: 30 }], notes: "等級 3 → 延長 30 秒（延長 N = N×10 秒）。" },
        encoded: true, desc: "領域變成鋼鐵領域的瞬間在場上時，會延長鋼鐵領域的持續時間。"
      }),
      tile(1012340046, 0, 3, 5, 60, { name: "由赤鋼正義來粉碎之鋼之衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 64300, value: 25 }),
      tile(1012340047, 0, -3, 5, 60, { name: "由赤鋼正義來粉碎之鋼之衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 64300, value: 25 }),
      tile(1800102789, -4, 2, 0, 5, { name: "由赤鋼正義來粉碎之鋼之衝擊：威力+30", kind: "power", moveId: 64300, value: 30 }),
      tile(1800102790, -4, 3, 0, 5, { name: "由赤鋼正義來粉碎之鋼之衝擊：威力+30", kind: "power", moveId: 64300, value: 30 }),
      tile(1800102791, -4, 4, 0, 5, { name: "由赤鋼正義來粉碎之鋼之衝擊：威力+30", kind: "power", moveId: 64300, value: 30 })
    ],
    "luckyExclusive": [
      {
        "key": "ex18049103",
        "id": 18049103,
        "name": "攻擊時命中率下降3",
        "desc": "使出招式攻擊成功時，有４０％的機率會降低對手的命中率１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "acc",
                "n": -1,
                "chance": 0.4
              }
            ]
          }
        ],
        "notes": "美月（英雄）專用潛能餅乾（itemId 540000000036，PotentialLot 60052）。40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "key": "ex12012502",
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速2",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": "anyField"
          }
        ],
        "notes": "專屬幸運餅乾（itemId 540000000485，PotentialLot 707008 三選一之一）。「天氣、場地或領域變化時」以 anyField（場上有天氣、場地或領域）表示；加速 N × 25% 沿用引擎既有算法。"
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
        "notes": "專屬幸運餅乾（itemId 540000000485，PotentialLot 707008 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "key": "ex16030702",
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ2",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": "anyField",
            "who": "allies"
          }
        ],
        "notes": "專屬幸運餅乾（itemId 540000000485，PotentialLot 707008 三選一之一）。等級 2 → +20%（通用規則：等級 × 10%）；「天氣、場地或領域變化時」以 anyField 表示。"
      }
    ],
    "notes": [
      "分類 special（Trainer 表 exclusivity 4、scoutMethod 1；PoMaTools meta.exclusivity 4）。體系以 PoMaTools 為準：role 5（field），exRole 0（strikeP）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪。首次推出日期 2024-04-14 取自 PoMaTools 的 _startDate（UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "超級進化：MonsterVariation form 1（超級巨鉗螳螂）防禦 ×1.2、特防 ×1.2，其他能力 ×1.0，所以 megaScale 為 { atk: 100, def: 120, spa: 100, spd: 120, spe: 100 }。拍組招式「由赤鋼正義來粉碎之鋼之衝擊」變成超級巨鉗螳螂直到對戰結束，引擎在算這招傷害前就會超級進化。超級進化後被動第 2、3 格換成「鋼鐵領域時招式計量槽加速３」「鋼鐵領域時威力提升５」，以超級進化後另加的第二筆數值表示（見被動 notes）。",
      "被動「鋼鐵領域時威力提升」的 +20%／+50% 依官方效果資料，「鋼鐵領域時招式計量槽加速」沿用引擎的 N × 25% 算法。金屬爪的「有１０％的機率提高自己的攻擊１階段」及有機率的石盤效果（攻擊時賦予混亂４ 50%、招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%）依進階設定「有機率的追加效果」處理（預設當作沒發生）。",
      "石盤「鋼鐵領域時拍組招式威力提升９」依官方效果資料是 +90%；「鋼鐵領域時間延長３」以 extends 表示（延長 30 秒）。「依攻擊升幅拍組招式↑」依官方效果資料 16010601 逐階計算。",
      "沒有模擬的效果：「上場時下次傷害防禦」「鋼鐵領域時ＨＰ回復」只影響我方受到的傷害或 HP；解除異常狀態（石盤）以 cureFirst 表示。全力填充！是訓練家招式，綁在它上面的石盤依規則用 afterTrainer 加 moveId。",
      "石盤最後三格（cell 1800102789～1800102791，排程 chara_6030_0414）是拍組招式「由赤鋼正義來粉碎之鋼之衝擊」的威力 +30 延伸格，與 PoMaTools 的 51 格一致。",
      "專屬幸運技能：攻擊時命中率下降３（專用潛能餅乾，itemId 540000000036）、專屬幸運餅乾（itemId 540000000485，PotentialLot 707008 三選一）：天氣場地領域變化時計量槽加速２、擊中要害時威力提升３、天氣場地領域變化時拍組招式↑Ｇ２。數值依官方效果資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
