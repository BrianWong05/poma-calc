/* 丹帝（2021冬季）＆蕾冠王（騎白馬的樣子） — 來源：brybry 遊戲資料表（trainerId 10247400000，2026-12-14 取得，首次推出 2021-12-16）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, energy, orbs, ...data });
  const PAIR = {
    "id": "10247400000",
    "releaseDate": "2021-12-16",
    "name": "丹帝（2021冬季）＆蕾冠王（騎白馬的樣子）",
    "short": "丹帝（2021冬季）",
    "mon": "蕾冠王（騎白馬的樣子）",
    "type": "ice",
    "weak": "bug",
    "role": "strikeP",
    "exRole": "tech",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "冰",
      "伽勒爾",
      "季節服裝",
      "對戰設施的強者",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "冰", "type": "ice", "atk": 30},
      {"tag": "伽勒爾", "atk": 8},
      {"tag": "季節服裝", "atk": 9},
      {"tag": "對戰設施的強者", "atk": 8},
      {"tag": "我行我素", "atk": 9}
    ],
    "stats": {
      "hp": [
        92,
        171,
        246,
        543,
        607,
        671,
        863
      ],
      "atk": [
        16,
        82,
        145,
        398,
        450,
        502,
        658
      ],
      "def": [
        13,
        31,
        49,
        115,
        127,
        139,
        175
      ],
      "spa": [
        9,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spd": [
        10,
        25,
        40,
        95,
        107,
        119,
        155
      ],
      "spe": [
        8,
        37,
        64,
        174,
        198,
        222,
        294
      ]
    },
    "moves": [
      {
        "id": 824,
        "name": "雪矛",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ice",
        "cat": "phys",
        "power": 160,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 19082,
        "name": "要害攻擊＋",
        "desc": "提高自己的擊中要害率２階段。",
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
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 19052,
        "name": "速度強化＋",
        "desc": "提高自己的速度３階段。",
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
            "stat": "spe",
            "n": 3
          }
        ]
      },
      {
        "id": 12474,
        "name": "禮物時刻！",
        "desc": "提高自己的攻擊和防禦２階段。",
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
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 87900,
      "name": "王者風範之冰之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 17041902,
        "name": "對手中招後賦予冰凍２",
        "desc": "當以對手為對象的招式成功時，有３０％的機率會讓對手陷入冰凍狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "freeze",
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定。「以對手為對象的招式成功時」編為寶可夢招式命中（afterAttackHit），不含拍組招式。"
      },
      {
        "id": 17045609,
        "name": "訓練家出招後賦予物理增強(１)９",
        "desc": "在訓練家使出招式時，會提高自己的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 18097002,
        "name": "打倒對手時攻擊提升２",
        "desc": "使出招式打倒對手時，會提高自己的攻擊２階段。",
        "triggers": [
          {
            "on": "afterKO",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 2
              }
            ]
          }
        ],
        "notes": "「使出招式打倒對手時」以 afterKO 觸發（這次行動打倒至少一個對手）；拍組招式、拍組極巨化招式打倒的不算：遊戲資料的條件是招式（elementType=67 param4=2；拍組招式是 param4=3，拍組極巨化招式是 param4=4）。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1024740000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1024740001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1024740002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1024740003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1024740004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1024740005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1024740006, 1, -2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1024740007, 2, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1024740008, 3, -4, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1024740009, 1, -3, 3, 36, { name: "雪矛：威力+3", kind: "power", moveId: 824, value: 3 }),
      tile(1024740010, 2, -4, 3, 36, { name: "雪矛：威力+3", kind: "power", moveId: 824, value: 3 }),
      tile(1024740011, 3, -5, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1024740012, 1, -4, 5, 60, {
        moveLevel: 2, name: "攻擊下降無效", kind: "passive",
        effect: { id: 18020101, statImmune: ["atk"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true, desc: "攻擊不會降低。"
      }),
      tile(1024740013, 2, -5, 7, 84, {
        moveLevel: 2, name: "雪矛：招式後招式計量槽增加３", kind: "passive", moveId: 824,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 824, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1024740014, 3, -6, 3, 36, { moveLevel: 2, name: "雪矛：威力+3", kind: "power", moveId: 824, value: 3 }),
      tile(1024740015, 1, -5, 8, 96, {
        moveLevel: 3, name: "拍組招式後下次計量槽消耗０", kind: "passive",
        effect: { id: 17043201, triggers: [{ on: "afterSync", do: [{ op: "freeNext", who: "self" }] }] },
        encoded: true, desc: "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。"
      }),
      tile(1024740016, 2, -6, 10, 120, {
        moveLevel: 3, name: "雪矛：依速度升幅威力提升", kind: "passive", moveId: 824,
        effect: {
          id: 13012301, power: [{ scope: "move", stat: "spe", perStage: 0.05, cap: 0.3, moveId: 824 }],
          notes: "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，雪矛威力 +5%，最多 +30%。"
        },
        encoded: true, desc: "自己的速度提高得越多，招式的威力就提高得越多。"
      }),
      tile(1024740017, -1, 2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1024740018, -2, 3, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1024740019, -3, 4, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1024740020, -1, 3, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1024740021, -2, 4, 5, 60, {
        name: "冰雹無效", kind: "passive", effect: { id: 17010501, notes: "我方不會受到冰雹傷害：只影響我方受傷，不影響輸出，未模擬。" },
        encoded: false, desc: "不會受到冰雹所造成的傷害。"
      }),
      tile(1024740022, -3, 5, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1024740023, -1, 4, 7, 84, {
        moveLevel: 2, name: "要害攻擊＋：招式後招式次數回復３", kind: "passive", moveId: 19082,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 19082, do: [{ op: "restoreUse", moveId: 19082, n: 1, chance: 0.4 }] }],
          notes: "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式或道具，只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1024740024, -2, 5, 4, 48, { moveLevel: 2, name: "防禦+10", kind: "stat", stat: "def", value: 10 }),
      tile(1024740025, -3, 6, 7, 84, {
        moveLevel: 2, name: "冰雹時威力提升１", kind: "passive",
        effect: {
          id: 13011401, power: [{ scope: "move", value: 0.1, cond: { k: "weather", key: "hail" } }],
          notes: "階級 1 × 10% = +10%（官方效果資料 13011401）。範圍編為寶可夢招式（scope move，不含拍組招式），同其他拍組的天氣威力被動。"
        },
        encoded: true, desc: "當天氣為冰雹時，會提高招式的威力。"
      }),
      tile(1024740026, -1, 5, 9, 108, {
        moveLevel: 3, name: "冰雹時拍組招式威力提升５", kind: "passive",
        effect: {
          id: 16010905, power: [{ scope: "sync", value: 0.5, cond: { k: "weather", key: "hail" } }],
          notes: "階級 5 × 10% = +50%（官方效果資料 16010905）。"
        },
        encoded: true, desc: "當天氣為冰雹時，會提高拍組招式的威力。"
      }),
      tile(1024740027, -2, 6, 10, 120, {
        moveLevel: 3, name: "首次危機時招式計量槽增加６", kind: "passive",
        effect: {
          id: 12020306, triggers: [{ on: "firstPinch", do: [{ op: "gauge", n: 6 }] }],
          notes: "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
        },
        encoded: true, desc: "首次陷入危機時，會幫自己增加６條招式計量槽。"
      }),
      tile(1024740028, 2, -1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1024740029, 3, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1024740030, 2, 0, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1024740031, 1, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1024740032, 3, 0, 7, 84, {
        moveLevel: 2, name: "速度強化＋：招式後招式次數回復３", kind: "passive", moveId: 19052,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 19052, do: [{ op: "restoreUse", moveId: 19052, n: 1, chance: 0.4 }] }],
          notes: "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式或道具，只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1024740033, 2, 1, 7, 84, {
        moveLevel: 2, name: "對手冰凍時拍組招式↑２", kind: "passive",
        effect: {
          id: 16012002, power: [{ scope: "sync", value: 0.2, cond: { k: "targetStatusKind", kind: "freeze" } }],
          notes: "階級 2 × 10% = +20%（官方效果資料 16012002）。"
        },
        encoded: true, desc: "當對手陷入冰凍狀態時，會提高自己的拍組招式的威力。"
      }),
      tile(1024740034, 1, 2, 8, 96, {
        moveLevel: 2, name: "對手冰凍時威力提升２", kind: "passive",
        effect: {
          id: 13011502, power: [{ scope: "move", value: 0.2, cond: { k: "targetStatusKind", kind: "freeze" } }],
          notes: "階級 2 × 10% = +20%（官方效果資料 13011502）。"
        },
        encoded: true, desc: "當對手陷入冰凍狀態時，會提高自己的招式的威力。"
      }),
      tile(1024740035, 3, 1, 10, 120, {
        moveLevel: 3, name: "對手冰凍時拍組招式↑５", kind: "passive",
        effect: {
          id: 16012005, power: [{ scope: "sync", value: 0.5, cond: { k: "targetStatusKind", kind: "freeze" } }],
          notes: "階級 5 × 10% = +50%（官方效果資料 16012005）。"
        },
        encoded: true, desc: "當對手陷入冰凍狀態時，會提高自己的拍組招式的威力。"
      }),
      tile(1024740036, 2, 2, 10, 120, {
        moveLevel: 3, name: "對手中招後賦予冰凍１", kind: "passive",
        effect: {
          id: 17041901,
          triggers: [{ on: "afterAttackHit", do: [{ op: "status", who: "hitTargets", kind: "freeze", chance: 0.2 }] }],
          notes: "20% 機率，依「有機率的追加效果」設定。「以對手為對象的招式成功時」編為寶可夢招式命中（afterAttackHit），拍組招式命中時的追加冰凍未編碼。"
        },
        encoded: true, desc: "當以對手為對象的招式成功時，有２０％的機率會讓對手陷入冰凍狀態。"
      }),
      tile(1024740037, -2, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1024740038, -3, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1024740039, -2, 0, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1024740040, -1, -1, 3, 36, { name: "雪矛：威力+3", kind: "power", moveId: 824, value: 3 }),
      tile(1024740041, -3, 0, 3, 36, { moveLevel: 2, name: "雪矛：威力+3", kind: "power", moveId: 824, value: 3 }),
      tile(1024740042, -2, -1, 7, 84, {
        moveLevel: 2, name: "冰雹時拍組招式威力提升２", kind: "passive",
        effect: {
          id: 16010902, power: [{ scope: "sync", value: 0.2, cond: { k: "weather", key: "hail" } }],
          notes: "階級 2 × 10% = +20%（官方效果資料 16010902）。"
        },
        encoded: true, desc: "當天氣為冰雹時，會提高拍組招式的威力。"
      }),
      tile(1024740043, -1, -2, 7, 84, {
        moveLevel: 2, name: "禮物時刻！：招式後招式次數回復３", kind: "passive", moveId: 12474,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 12474, do: [{ op: "restoreUse", moveId: 12474, n: 1, chance: 0.4 }] }],
          notes: "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式或道具，只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1024740044, -3, -1, 10, 120, {
        moveLevel: 3, name: "拍組招式後賦予物理增強(１)９", kind: "passive",
        effect: { id: 17046609, triggers: [{ on: "afterSync", do: [{ op: "upNext", who: "self", cat: "phys", n: 1 }] }] },
        encoded: true, desc: "使出拍組招式後，會提高自己的下次物理招式威力增強１階段。"
      }),
      tile(1024740045, -2, -2, 10, 120, {
        moveLevel: 3, name: "打倒對手時下次效果絕佳威力提升", kind: "passive",
        effect: {
          id: 17045801, triggers: [{ on: "afterKO", do: [{ op: "seNext", who: "self" }] }],
          notes: "「使出招式打倒對手時」以 afterKO 觸發（這次行動打倒至少一個對手）；拍組招式、拍組極巨化招式打倒的不算：遊戲資料的條件是招式（elementType=67 param4=2；拍組招式是 param4=3，拍組極巨化招式是 param4=4）。"
        },
        encoded: true, desc: "使出招式打倒對手時，會讓自己變成下次效果絕佳威力提升狀態。"
      }),
      tile(1024740046, 0, -3, 5, 60, { moveLevel: 3, name: "王者風範之冰之衝擊：威力+25", kind: "power", moveId: 87900, value: 25 }),
      tile(1024740047, 0, 3, 5, 60, { moveLevel: 3, name: "王者風範之冰之衝擊：威力+25", kind: "power", moveId: 87900, value: 25 })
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
        "notes": "塔專用潛能餅乾（itemId 540000000339，PotentialLot 707004 三選一之一）。效果絕佳時威力提升５ = 階級 5 × 10%。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000339，PotentialLot 707004 三選一之一）。擊中要害時威力提升３ = 階級 3 × 10%。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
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
        "notes": "塔專用潛能餅乾（itemId 540000000339，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（季節）：Trainer 表 exclusivity 3、PoMaTools meta.exclusivity 3。首次推出日期 2021-12-16 取自 PoMaTools meta._startDate 1639634400000（UTC 06:00），資料版本 brybry 2.75。",
      "體系 物理攻擊型（Trainer.role 0）／EX體系 tech（exRole 3）：這個版本的 Trainer 表沒有 exRole／EX 欄位（舊拍組在 v2.70 才補上 EX 體系，見 PoMaTools date.exRoleDate 2026/07/07），exRole 取自 PoMaTools（meta.exRole 3）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。",
      "寶可夢是蕾冠王（騎白馬的樣子）（MonsterBase formId 80005）。沒有極巨化、超級進化、太晶化或超覺醒資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組）。",
      "這組沒有自己變天氣的招式：「冰雹時…」的石盤被動要由隊友（例如使出冰雹）造成冰雹才會成立。",
      "雪矛的攻擊對象是對手全體，威力不分攤的規則遊戲沒有另外寫，依引擎對全體攻擊的既有處理。",
      "沒有模擬的效果：「冰雹無效」（只影響我方受傷）。",
      "「冰雹時威力提升１」「冰雹時拍組招式威力提升２／５」「對手冰凍時威力提升２」「對手冰凍時拍組招式↑２／５」依官方效果資料（拍組招式 +20%／+50%）；「雪矛：依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%。",
      "「對手中招後賦予冰凍１／２」（20%／30%）、「招式後招式計量槽增加３」（40%）、「招式後招式次數回復３」（40%）依 MoveAndPassiveSkillDigit 的機率，以「有機率的追加效果」設定表示。「以對手為對象的招式成功時」編為寶可夢招式命中（afterAttackHit），拍組招式命中時的冰凍未編碼。",
      "要害攻擊＋（19082）、速度強化＋（19052）是道具，禮物時刻！（12474）是訓練家招式；石盤上附在它們身上的「招式後招式次數回復３」用 afterTrainer 觸發。",
      "「拍組招式後下次計量槽消耗０」「拍組招式後賦予物理增強(１)９」「訓練家出招後賦予物理增強(１)９」分別編為 afterSync／afterTrainer 觸發。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000339，PotentialLot 707004 三選一）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
