/* 鬥子（禮服）＆蒂安希 — 來源：brybry 遊戲資料表（trainerId 10004400000，2026-12-14 取得，首次推出 2021-11-04）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10004400000",
    "releaseDate": "2021-11-04",
    "name": "鬥子（禮服）＆蒂安希",
    "short": "鬥子（禮服）",
    "mon": "蒂安希",
    "type": "rock",
    "weak": "steel",
    "role": "strikeP",
    "rarity": 5,
    "category": "special",
    "exRole": "tech",
    "tags": [
      "岩石",
      "合眾",
      "主角",
      "鬥志昂揚",
      "特別服裝"
    ],
    "themeSkills": [
      {"tag": "岩石", "type": "rock", "atk": 30},
      {"tag": "合眾", "atk": 8},
      {"tag": "主角", "atk": 8},
      {"tag": "鬥志昂揚", "atk": 9},
      {"tag": "特別服裝", "atk": 9}
    ],
    "stats": {
      "hp": [
        87,
        156,
        222,
        486,
        542,
        598,
        766
      ],
      "atk": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        15,
        34,
        52,
        118,
        134,
        150,
        198
      ],
      "spa": [
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "spd": [
        15,
        34,
        52,
        118,
        134,
        150,
        198
      ],
      "spe": [
        10,
        50,
        89,
        243,
        275,
        307,
        403
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 120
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
        "critStage": 1,
        "megaGaugeReduction": 1,
        "notes": "超級進化後的被動「寶可夢招式計量槽消耗量減少１」以 megaGaugeReduction 編碼（只在超級蒂安希時少用 1 格）。"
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
        "id": 591,
        "name": "鑽石風暴",
        "desc": "有５０％的機率會提高自己的防禦２階段。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 163,
        "acc": 95,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 2,
            "chance": 0.5
          }
        ],
        "megaGaugeReduction": 1,
        "notes": "「有５０％的機率會提高自己的防禦２階段」：依進階設定「有機率的追加效果」處理（預設當作沒發生）；被動「提升機率↑１」（×２，官方效果資料 22010501）讓它變成 100%（見被動）。超級進化後的被動「寶可夢招式計量槽消耗量減少１」以 megaGaugeReduction 編碼。"
      },
      {
        "id": 10044,
        "name": "散發光彩！",
        "desc": "提高自己的速度和命中率２階段。提高自己的擊中要害率３階段。",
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
            "stat": "spe",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 62800,
      "name": "熱血公主釋放之岩石衝擊",
      "desc": "變成超級蒂安希直到對戰結束。",
      "group": "sync",
      "type": "rock",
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
        "id": 15010101,
        "name": "首次上場時計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 13012401,
        "name": "依防禦升幅威力提升",
        "desc": "自己的防禦提高得越多，招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "stat": "def",
            "perStage": 0.05,
            "cap": 0.3
          }
        ],
        "notes": "官方效果資料（PassiveSkillElement 13012401）：自己的防禦每提高 1 階，招式威力 +5%，最多 +30%。"
      },
      {
        "id": 22010501,
        "name": "提升機率↑1",
        "desc": "當招式的追加效果可提高能力值時，會提高該追加效果的成功率。",
        "statUpChanceMultiplier": 2,
        "notes": "提升機率↑1：依官方效果資料 22010501，成功率變成 2 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：鑽石風暴的防禦+2 50% → 100%。依「有機率的追加效果」設定。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1000440000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1000440001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000440002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000440003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000440004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000440005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1000440006, 1, -2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000440007, 2, -3, 3, 36, { name: "鑽石風暴：命中率+5", kind: "accuracy", moveId: 591, value: 5 }),
      tile(1000440008, 3, -4, 3, 36, { name: "鑽石風暴：威力+2", kind: "power", moveId: 591, value: 2 }),
      tile(1000440009, 1, -3, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000440010, 2, -4, 3, 36, { name: "鑽石風暴：威力+2", kind: "power", moveId: 591, value: 2 }),
      tile(1000440011, 3, -5, 4, 48, { name: "速度+10", kind: "stat", stat: "spe", value: 10 }),
      tile(1000440012, 1, -4, 3, 36, { name: "鑽石風暴：威力+2", moveLevel: 2, kind: "power", moveId: 591, value: 2 }),
      tile(1000440013, 2, -5, 7, 84, {
        name: "鑽石風暴：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 591,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 591, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1000440014, 3, -6, 2, 24, { name: "防禦+5", moveLevel: 2, kind: "stat", stat: "def", value: 5 }),
      tile(1000440015, 1, -5, 9, 108, {
        name: "首次拍組招式後下次效果絕佳威力提升", moveLevel: 3, kind: "passive",
        effect: { id: 17045101, triggers: [{ on: "afterSync", first: true, do: [{ op: "seNext", who: "self" }] }] },
        encoded: true, desc: "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      }),
      tile(1000440016, 2, -6, 10, 120, {
        name: "鑽石風暴：依速度升幅威力提升", moveLevel: 3, kind: "passive", moveId: 591,
        effect: {
          id: 13012301, power: [{ scope: "move", moveId: 591, stat: "spe", perStage: 0.05, cap: 0.3 }],
          notes: "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，鑽石風暴威力 +5%，最多 +30%。"
        },
        encoded: true, desc: "自己的速度提高得越多，招式的威力就提高得越多。"
      }),
      tile(1000440017, -1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1000440018, -2, 3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000440019, -3, 4, 5, 60, {
        name: "沙暴無效", kind: "passive", effect: { id: 20010101, notes: "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。" }, encoded: false,
        desc: "不會受到沙暴所造成的傷害。"
      }),
      tile(1000440020, -1, 3, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000440021, -2, 4, 3, 36, { name: "尖石攻擊：威力+3", kind: "power", moveId: 444, value: 3 }),
      tile(1000440022, -3, 5, 4, 48, { name: "HP+20", kind: "stat", stat: "hp", value: 20 }),
      tile(1000440023, -1, 4, 3, 36, { name: "尖石攻擊：威力+3", moveLevel: 2, kind: "power", moveId: 444, value: 3 }),
      tile(1000440024, -2, 5, 7, 84, {
        name: "尖石攻擊：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 444,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 444, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1000440025, -3, 6, 9, 108, {
        name: "尖石攻擊：擊中要害時威力提升１", moveLevel: 2, kind: "passive", moveId: 444,
        effect: {
          id: 13010601, power: [{ scope: "move", value: 0.1, cond: "crit", moveId: 444 }],
          notes: "等級 1 → +10%（通用規則：等級 × 10%）。"
        },
        encoded: true, desc: "擊中對手要害時，會提高當下該攻擊的威力。"
      }),
      tile(1000440026, -1, 5, 10, 120, {
        name: "依防禦升幅拍組招式↑", moveLevel: 3, kind: "passive",
        effect: {
          id: 16013801, power: [{ scope: "sync", stat: "def", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }],
          notes: "依官方效果資料（PassiveSkillElement 16013801），防禦 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        encoded: true, desc: "自己的防禦提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1000440027, -2, 6, 10, 120, {
        name: "首次拍組招式後計數加速1", moveLevel: 3, kind: "passive",
        effect: { id: 15010301, triggers: [{ on: "afterSync", first: true, do: [{ op: "syncCd", n: -1 }] }] },
        encoded: true, desc: "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1000440028, 2, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1000440029, 3, -1, 3, 36, { name: "鑽石風暴：威力+2", kind: "power", moveId: 591, value: 2 }),
      tile(1000440030, 2, 0, 3, 36, { name: "鑽石風暴：威力+2", kind: "power", moveId: 591, value: 2 }),
      tile(1000440031, 1, 1, 4, 48, { name: "特防+10", kind: "stat", stat: "spd", value: 10 }),
      tile(1000440032, 3, 0, 5, 60, { name: "熱血公主釋放之岩石衝擊：威力+25", moveLevel: 2, kind: "power", moveId: 62800, value: 25 }),
      tile(1000440033, 2, 1, 7, 84, {
        name: "力量強化：招式後招式次數回復3", moveLevel: 2, kind: "passive", moveId: 19010,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 19010, do: [{ op: "restoreUse", moveId: 19010, n: 1, chance: 0.4 }] }],
          notes: "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1000440034, 1, 2, 3, 36, { name: "鑽石風暴：威力+2", moveLevel: 2, kind: "power", moveId: 591, value: 2 }),
      tile(1000440035, 3, 1, 10, 120, {
        name: "拍組招式後附帶回復", moveLevel: 3, kind: "passive", effect: { id: 17045501, notes: "附帶回復的持續 HP 效果不影響輸出，未模擬。" },
        encoded: false, desc: "使出拍組招式後，會讓自己變成附帶回復狀態。"
      }),
      tile(1000440036, 2, 2, 10, 120, {
        name: "全種類下降無效", moveLevel: 3, kind: "passive",
        effect: { id: 18020901, statImmune: ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"] }, encoded: true,
        desc: "所有的能力都不會降低。"
      }),
      tile(1000440037, -2, 1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000440038, -3, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000440039, -2, 0, 7, 84, {
        name: "散發光彩！：招式後招式次數回復2", kind: "passive", moveId: 10044,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 10044, do: [{ op: "restoreUse", moveId: 10044, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1000440040, -1, -1, 3, 36, { name: "尖石攻擊：威力+3", kind: "power", moveId: 444, value: 3 }),
      tile(1000440041, -3, 0, 5, 60, { name: "熱血公主釋放之岩石衝擊：威力+25", moveLevel: 2, kind: "power", moveId: 62800, value: 25 }),
      tile(1000440042, -2, -1, 3, 36, { name: "尖石攻擊：威力+3", moveLevel: 2, kind: "power", moveId: 444, value: 3 }),
      tile(1000440043, -1, -2, 8, 96, {
        name: "拍組招式效果絕佳時威力↑５", moveLevel: 2, kind: "passive",
        effect: {
          id: 16010305, power: [{ scope: "sync", value: 0.5, cond: "superEffective" }],
          notes: "等級 5 → +50%（通用規則：等級 × 10%）。"
        },
        encoded: true, desc: "當效果絕佳時，會提高該拍組招式的威力。"
      }),
      tile(1000440044, -3, -1, 3, 36, { name: "尖石攻擊：威力+3", moveLevel: 3, kind: "power", moveId: 444, value: 3 }),
      tile(1000440045, -2, -2, 8, 96, {
        name: "寶可夢出招後速度↑９", moveLevel: 3, kind: "passive",
        effect: { id: 18040509, triggers: [{ on: "afterMove", do: [{ op: "stat", who: "self", stat: "spe", n: 1 }] }] },
        encoded: true, desc: "在寶可夢使出招式時，會提高自己的速度１階段。"
      }),
      tile(1000440046, 0, -3, 5, 60, { name: "熱血公主釋放之岩石衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 62800, value: 25 }),
      tile(1000440047, 0, 3, 5, 60, { name: "熱血公主釋放之岩石衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 62800, value: 25 }),
      tile(1800102753, -4, 2, 0, 5, { name: "熱血公主釋放之岩石衝擊：威力+30", kind: "power", moveId: 62800, value: 30 }),
      tile(1800102754, -4, 3, 0, 5, { name: "熱血公主釋放之岩石衝擊：威力+30", kind: "power", moveId: 62800, value: 30 }),
      tile(1800102755, -4, 4, 0, 5, { name: "熱血公主釋放之岩石衝擊：威力+30", kind: "power", moveId: 62800, value: 30 })
    ],
    "luckyExclusive": [
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "ex13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運餅乾（itemId 540000000334，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運餅乾（三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強2",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "ex17047302",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "專屬幸運餅乾（三選一之一）。"
      }
    ],
    "notes": [
      "分類：Trainer exclusivity 4（特別服裝），category special。體系以 PoMaTools 為準：role 0（strikeP），exRole 3（tech，PoMaTools 的 EX 體系日期晚於推出日）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪。",
      "超級進化：MonsterVariation form 1（超級蒂安希）攻擊 ×1.2、速度 ×1.2，其他能力 ×1.0，所以 megaScale 為 { atk: 120, def: 100, spa: 100, spd: 100, spe: 120 }。拍組招式「熱血公主釋放之岩石衝擊」變成超級蒂安希直到對戰結束，引擎在算這招傷害前就會超級進化。",
      "超級蒂安希的被動第 1 格由「首次上場時計數加速１」換成「寶可夢招式計量槽消耗量減少１」（13015901）；引擎的被動不會隨超級進化切換，以 megaGaugeReduction: 1 寫在兩個攻擊招式（尖石攻擊、鑽石風暴）上，只在超級進化後生效。「首次上場時計數加速１」是寫「首次上場時」的被動，超級進化後不會再觸發。",
      "鑽石風暴的防禦提升 50% 機率依進階設定「有機率的追加效果」處理（預設當作沒發生）；被動「提升機率↑１」依官方效果資料編成 ×２（50% → 100%）。",
      "「鑽石風暴：依速度升幅威力提升」「依防禦升幅威力提升」依官方效果資料 13012301、13012401，招式每階 +5%、最多 +30%。「依防禦升幅拍組招式↑」依官方效果資料 16013801 逐階計算。",
      "石盤「招式後招式計量槽增加」「招式後招式次數回復」的 30%／40% 機率依進階設定處理（預設當作沒發生）。力量強化是道具招式、散發光彩！是訓練家招式，掛在它們上的石盤被動依規則用 afterTrainer 加 moveId。",
      "石盤「沙暴無效」「拍組招式後附帶回復」只影響我方 HP，不影響輸出，未模擬。",
      "石盤最後三格（cell 1800102753～1800102755，排程 chara_7040_0520）是拍組招式「熱血公主釋放之岩石衝擊」的威力 +30 延伸格，與 PoMaTools 的 51 格一致。",
      "專屬幸運技能的數值依官方效果資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
