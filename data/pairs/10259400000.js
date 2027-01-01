/* 索妮亞（禮服）＆甜冷美后 — 來源：brybry 遊戲資料表（trainerId 10259400000，2026-12-14 取得，首次推出 2022-04-07）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10259400000",
    "releaseDate": "2022-04-07",
    "name": "索妮亞（禮服）＆甜冷美后",
    "short": "索妮亞（禮服）",
    "mon": "甜冷美后",
    "type": "grass",
    "weak": "bug",
    "role": "strikeP",
    "rarity": 5,
    "category": "special",
    "exRole": null,
    "tags": [
      "草",
      "伽勒爾",
      "特別服裝",
      "知識豐富",
      "大姐姐"
    ],
    "themeSkills": [
      {"tag": "草", "type": "grass", "atk": 30},
      {"tag": "伽勒爾", "atk": 8},
      {"tag": "特別服裝", "atk": 9},
      {"tag": "知識豐富", "atk": 9},
      {"tag": "大姐姐", "atk": 9}
    ],
    "stats": {
      "hp": [
        90,
        169,
        244,
        541,
        605,
        669,
        861
      ],
      "atk": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "def": [
        11,
        30,
        48,
        114,
        130,
        146,
        194
      ],
      "spa": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spd": [
        11,
        30,
        48,
        114,
        130,
        146,
        194
      ],
      "spe": [
        13,
        49,
        82,
        214,
        242,
        270,
        354
      ]
    },
    "moves": [
      {
        "id": 75,
        "name": "飛葉快刀",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 43,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "critStage": 1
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
        "id": 438,
        "name": "強力鞭打",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 118,
        "acc": 85,
        "gauge": 3,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 12594,
        "name": "哦～呵呵呵呵呵呵！",
        "desc": "提高自己的命中率２階段。提高自己的擊中要害率３階段。提高自己的下次物理招式威力增強１階段。",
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
            "stat": "acc",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 89400,
      "name": "大笑著勝利之草之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 13014505,
        "name": "計量槽消耗增加威力提升５",
        "desc": "使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力。",
        "gaugeCostDown": -1,
        "powerMultiplier": {
          "value": 1.5
        },
        "notes": "「使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力」：多用的計量槽以 gaugeCostDown: −1 表示（只算攻擊招式）。威力依官方效果資料（PassiveSkillExtra 的 moveOverrideParams，150）以 powerMultiplier 表示：招式本身的威力 ×1.5（寶可夢招式和同步招式），石盤的「威力+N」之後才加。"
      },
      {
        "id": 13010509,
        "name": "威力隨招式計量槽提升9",
        "desc": "選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "perGauge": 0.09
          }
        ],
        "notes": "「選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多」：選擇招式時每有 1 格計量槽 +9%（等級 ９），6 格 +54%；只算整格，看付出招式消耗前的格數。依據：Bulbapedia（Power Flux：格數 × 等級 ÷ 100）和 brybry-pokemas-enhancer（每級最多 +6%）一致，官方效果資料 13010509 也是每格 +9%。只加寶可夢招式（含同步招式）。"
      },
      {
        "id": 16013701,
        "name": "拍組招式威力隨招式計量槽提升",
        "desc": "選擇拍組招式時，招式計量槽的剩餘量越多，拍組招式的威力就提高得越多。",
        "power": [
          {
            "scope": "sync",
            "syncPowerFlux": true
          }
        ],
        "notes": "「選擇拍組招式時，招式計量槽的剩餘量越多，拍組招式的威力就提高得越多」：官方效果資料 16013701 是選招時 1～6 格 +17%／+33%／+50%／+67%／+84%／+100%；引擎照 Pasionavi 以完整格數 ÷ 6 計算，和官方差不到 1 個百分點。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1025940000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1025940001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1025940002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1025940003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1025940004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1025940005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1025940006, 1, -2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1025940007, 2, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1025940008, 3, -4, 3, 36, { name: "強力鞭打：威力+2", kind: "power", moveId: 438, value: 2 }),
      tile(1025940009, 1, -3, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1025940010, 2, -4, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1025940011, 3, -5, 3, 36, { name: "強力鞭打：命中率+5", kind: "accuracy", moveId: 438, value: 5 }),
      tile(1025940012, 1, -4, 3, 36, { name: "強力鞭打：威力+2", moveLevel: 2, kind: "power", moveId: 438, value: 2 }),
      tile(1025940013, 2, -5, 3, 36, { name: "強力鞭打：威力+2", moveLevel: 2, kind: "power", moveId: 438, value: 2 }),
      tile(1025940014, 3, -6, 7, 84, {
        name: "強力鞭打：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 438,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 438, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1025940015, 1, -5, 10, 120, {
        name: "依攻擊升幅威力提升", moveLevel: 3, kind: "passive",
        effect: {
          id: 13013401, power: [{ scope: "move", perStage: 0.05, stat: "atk", cap: 0.3, value: 0 }],
          notes: "每提高 1 階攻擊，招式威力 +5%，最多 +30%（攻擊 +6 時滿額）。"
        },
        encoded: true, desc: "自己的攻擊提高得越多，招式的威力就提高得越多。"
      }),
      tile(1025940016, 2, -6, 8, 96, {
        name: "寶可夢出招後下次不消耗計量槽2", moveLevel: 3, kind: "passive",
        effect: {
          id: 17044102, triggers: [{ on: "afterMove", do: [{ op: "freeNext", who: "self", chance: 0.3 }] }],
          notes: "30％ 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "在寶可夢使出招式時，有３０％的機率會讓自己變成下次計量槽消耗０狀態。"
      }),
      tile(1025940017, -1, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1025940018, -2, 3, 5, 60, { name: "睡眠無效", kind: "passive", effect: { id: 17010601, immune: ["sleep"] }, encoded: true, desc: "不會陷入睡眠狀態。" }),
      tile(1025940019, -3, 4, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1025940020, -1, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1025940021, -2, 4, 3, 36, { name: "飛葉快刀：命中率+5", kind: "accuracy", moveId: 75, value: 5 }),
      tile(1025940022, -3, 5, 3, 36, { name: "飛葉快刀：威力+3", kind: "power", moveId: 75, value: 3 }),
      tile(1025940023, -1, 4, 7, 84, {
        name: "哦～呵呵呵呵呵呵！：招式後招式次數回復3", moveLevel: 2, kind: "passive", moveId: 12594,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 12594, do: [{ op: "restoreUse", moveId: 12594, n: 1, chance: 0.4 }] }],
          notes: "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1025940024, -2, 5, 3, 36, { name: "飛葉快刀：威力+3", moveLevel: 2, kind: "power", moveId: 75, value: 3 }),
      tile(1025940025, -3, 6, 10, 120, {
        name: "依對手防禦降幅威力↑", moveLevel: 2, kind: "passive",
        effect: {
          id: 13013801, power: [{ scope: "move", stat: "def", perStage: 0.05, cap: 0.3, target: "enemy" }],
          notes: "官方效果資料（PassiveSkillElement 13013801）：對手防禦每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        encoded: true, desc: "對手的防禦降低得越多，自己的招式的威力就提高得越多。"
      }),
      tile(1025940026, -1, 5, 10, 120, {
        name: "攻擊時防禦下降９", moveLevel: 3, kind: "passive",
        effect: { id: 18040709, triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "def", n: -1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的防禦１階段。"
      }),
      tile(1025940027, -2, 6, 10, 120, { name: "攻擊+30", moveLevel: 3, kind: "stat", stat: "atk", value: 30 }),
      tile(1025940028, 2, -1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1025940029, 3, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1025940030, 2, 0, 3, 36, { name: "飛葉快刀：威力+3", kind: "power", moveId: 75, value: 3 }),
      tile(1025940031, 1, 1, 3, 36, { name: "飛葉快刀：威力+3", kind: "power", moveId: 75, value: 3 }),
      tile(1025940032, 3, 0, 3, 36, { name: "飛葉快刀：威力+3", moveLevel: 2, kind: "power", moveId: 75, value: 3 }),
      tile(1025940033, 2, 1, 7, 84, {
        name: "飛葉快刀：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 75,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 75, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1025940034, 1, 2, 8, 96, {
        name: "晴天時招式計量槽加速3", moveLevel: 2, kind: "passive",
        effect: { id: 12010203, gaugeAccel: [{ n: 3, cond: "sunny" }] }, encoded: true, desc: "當天氣為日照強烈時，招式計量槽會累積得較快。"
      }),
      tile(1025940035, 3, 1, 10, 120, {
        name: "晴天時威力提升３", moveLevel: 3, kind: "passive",
        effect: { id: 13011103, power: [{ scope: "move", value: 0.3, cond: "sunny" }], notes: "等級 3 → +30%（通用規則：等級 × 10%）。" },
        encoded: true, desc: "當天氣為日照強烈時，會提高招式的威力。"
      }),
      tile(1025940036, 2, 2, 10, 120, {
        name: "晴天時拍組招式威力提升5", moveLevel: 3, kind: "passive",
        effect: { id: 16010405, power: [{ scope: "sync", value: 0.5, cond: "sunny" }], notes: "等級 5 → 拍組招式威力 +50%（通用規則：等級 × 10%）。" },
        encoded: true, desc: "當天氣為日照強烈時，會提高拍組招式的威力。"
      }),
      tile(1025940037, -2, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1025940038, -3, 1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1025940039, -2, 0, 3, 36, { name: "強力鞭打：威力+2", kind: "power", moveId: 438, value: 2 }),
      tile(1025940040, -1, -1, 3, 36, { name: "強力鞭打：威力+2", kind: "power", moveId: 438, value: 2 }),
      tile(1025940041, -3, 0, 7, 84, {
        name: "力量強化：招式後招式次數回復3", moveLevel: 2, kind: "passive", moveId: 19010,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 19010, do: [{ op: "restoreUse", moveId: 19010, n: 1, chance: 0.4 }] }],
          notes: "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1025940042, -2, -1, 5, 60, { name: "強力鞭打：命中率+10", moveLevel: 2, kind: "accuracy", moveId: 438, value: 10 }),
      tile(1025940043, -1, -2, 7, 84, {
        name: "命中率提升時拍組招式威力提升3", moveLevel: 2, kind: "passive",
        effect: {
          id: 16014703, power: [{ scope: "sync", value: 0.3, cond: { k: "selfStatUp", stat: "acc" } }],
          notes: "等級 3 → 拍組招式威力 +30%（通用規則：等級 × 10%；命中率提高時發動，只看自己命中率階段 > 0）。"
        },
        encoded: true, desc: "當自己的命中率提高時，會提高拍組招式的威力。"
      }),
      tile(1025940044, -3, -1, 10, 120, {
        name: "依攻擊升幅拍組招式↑", moveLevel: 3, kind: "passive",
        effect: {
          id: 16010601, power: [{ scope: "sync", stat: "atk", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }],
          notes: "依官方效果資料（PassiveSkillElement 16010601），攻擊 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        encoded: true, desc: "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1025940045, -2, -2, 8, 96, {
        name: "力量強化：招式後攻擊提升1", moveLevel: 3, kind: "passive", moveId: 19010,
        effect: {
          id: 18045301,
          triggers: [{ on: "afterTrainer", moveId: 19010, do: [{ op: "stat", who: "self", stat: "atk", n: 1 }] }],
          notes: "這格掛在道具類招式（力量強化）上，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會提高自己的攻擊１階段。"
      }),
      tile(1025940046, 0, -3, 5, 60, { name: "大笑著勝利之草之衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 89400, value: 25 }),
      tile(1025940047, 0, 3, 5, 60, { name: "大笑著勝利之草之衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 89400, value: 25 })
    ],
    "luckyExclusive": [
      {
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
        "key": "arcLucky13010405"
      },
      {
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
        "key": "arcLucky17047302"
      }
    ],
    "notes": [
      "力量強化在 Move 表是 Pokémon 招式、u3 = 2、不消耗計量槽，所以歸為道具類招式（group item，只會觸發 afterTrainer）。",
      "被動「計量槽消耗增加威力提升５」：招式本身的威力 ×1.5（官方效果資料）；「威力隨招式計量槽提升９」每格計量槽 +9%（6 格 +54%），「拍組招式威力隨招式計量槽提升」每格加 1/6（6 格 +100%，官方效果資料 16013701）。",
      "石盤「寶可夢出招後下次不消耗計量槽２」30% 機率、「晴天時招式計量槽加速３」「晴天時威力提升３」「晴天時拍組招式威力提升５」「命中率提升時拍組招式威力提升３」依官方效果資料（計量槽加速沿用引擎「計量槽加速Ｎ」公式）；「依攻擊升幅威力提升」「依對手防禦降幅威力↑」依官方效果資料 13013401、13013801，招式每階 +5%、最多 +30%。「依攻擊升幅拍組招式↑」依官方效果資料 16010601 逐階計算。",
      "石盤「命中率提升時拍組招式威力提升３」以自己的命中率階段 > 0 判斷（selfStatUp acc）；使出哦～呵呵呵呵呵呵！（命中率 +2）後即成立。",
      "石盤「攻擊時防禦下降９」會在每次命中後降低對手防禦 1 階。",
      "飛葉快刀「容易擊中要害」以 critStage 1 編碼；強力鞭打和拍組招式「大笑著勝利之草之衝擊」沒有追加效果。遊戲資料沒有這組的超覺醒被動、超級進化或極巨化招式。",
      "專屬幸運技能：「效果絕佳時威力提升５」「首次上場時賦予物理／特殊增強２」（PotentialItem 540000000354，三選一，PotentialLot 707004，另一個「擊中要害時威力提升３」是通用幸運技能，不重複收錄）；「效果絕佳時威力提升５」依官方效果資料是 +50%。",
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10259400000.json）核對：體系 strikeP、EX 體系無（exRole −1）、★5、格子 48 格；PoMaTools 標記有 EX 立繪（hasEX），EX 立繪只記在這裡，沒有 EX 體系。首次推出日期核對 PoMaTools 的 _startDate（1649311200000 = 2022-04-07T06:00:00Z）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
