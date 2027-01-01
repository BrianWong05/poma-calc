/* 克麗絲＆雷伊布 — 來源：brybry 遊戲資料表（trainerId 10018000001，2026-12-14 取得，首次推出 2022-11-21）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10018000001",
    "releaseDate": "2022-11-21",
    "name": "克麗絲＆雷伊布",
    "short": "克麗絲",
    "mon": "雷伊布",
    "type": "electric",
    "weak": "ground",
    "role": "tech",
    "exRole": "support",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "電",
      "城都",
      "主角",
      "雙馬尾",
      "知識豐富"
    ],
    "themeSkills": [
      {
        "tag": "電",
        "hp": 24,
        "type": "electric",
        "atk": 24
      },
      {
        "tag": "城都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "雙馬尾",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "知識豐富",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        88,
        161,
        230,
        505,
        565,
        625,
        805
      ],
      "atk": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "def": [
        15,
        38,
        59,
        147,
        163,
        179,
        227
      ],
      "spa": [
        25,
        75,
        123,
        310,
        350,
        390,
        510
      ],
      "spd": [
        15,
        38,
        59,
        147,
        163,
        179,
        227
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
        "id": 84,
        "name": "電擊",
        "desc": "有１０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 17,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 86,
        "name": "電磁波",
        "desc": "讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 1
          }
        ]
      },
      {
        "id": 435,
        "name": "放電",
        "desc": "有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 92,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 10189,
        "name": "我有好好預習喔！",
        "desc": "提高自己的特攻２階段。提高我方全體拍組的擊中要害率１階段。",
        "group": "trainer",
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
            "who": "self",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 94500,
      "name": "靈光劈哩啪啦閃之電之光線",
      "desc": "當對手陷入麻痺狀態時，威力會提高。",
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
            "k": "targetStatusKind",
            "kind": "paralysis"
          },
          "mult": 2,
          "label": "對手麻痺"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 19023501,
        "name": "拍組招式後變成電氣場地",
        "desc": "使出拍組招式後，會將場地變成電氣場地。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "terrain",
                "type": "electric",
                "ex": false
              }
            ]
          }
        ]
      },
      {
        "id": 18021601,
        "name": "電氣場地時全種類下降無效Ｇ",
        "desc": "當場地為電氣場地時，我方全體拍組所有的能力都不會降低。",
        "teamStatImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
        "immuneIf": { "k": "terrain", "type": "electric" }
      },
      {
        "id": 18104609,
        "name": "對手中寶可夢招式及拍組招式後閃避率↓９",
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的閃避率１階段。在使出以對手為對象的拍組招式後，會降低對手的閃避率１階段。",
        "triggers": [
          {
            "on": "afterMoveAtFoe",
            "do": [
              {
                "op": "stat",
                "who": "moveTargets",
                "stat": "eva",
                "n": -1
              }
            ]
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "eva",
                "n": -1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1001800148, -2, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 20, name: "防禦+20" }),
      tile(1001800149, -3, 0, 3, 36, {
        moveLevel: 2, kind: "passive", name: "攻擊時能力下降９",
        effect: {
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
      tile(1001800150, -3, 1, 5, 60, {
        moveLevel: 3, kind: "passive", name: "首次上場時計數加速１",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "syncCd", n: -1 }] }] }, encoded: true,
        desc: "首次上場時，發動拍組招式所需的行動數會減少１次。"
      }),
      tile(1001800151, 2, -2, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 20, name: "特防+20" }),
      tile(1001800152, 3, -3, 3, 36, {
        moveLevel: 2, kind: "passive", name: "寶可夢首次使出變化招式時物理／特殊增強Ｇ２",
        effect: {
          triggers: [
            {
              on: "afterMove", cat: "status", firstForTrigger: true,
              do: [{ op: "upNext", who: "allies", cat: "phys", n: 2 }, { op: "upNext", who: "allies", cat: "spec", n: 2 }]
            }
          ]
        },
        encoded: true,
        desc: "在寶可夢首次使出變化招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      }),
      tile(1001800153, 3, -2, 5, 60, {
        moveLevel: 3, kind: "passive", name: "首次上場時變成電氣場地",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "terrain", type: "electric", ex: false }] }] },
        encoded: true, desc: "首次上場時，會將場地變成電氣場地。"
      }),
      tile(1001890000, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1001890001, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1001890002, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1001890003, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1001890004, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1001890005, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1001890006, 1, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1001890007, 2, -3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1001890008, 1, -3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1001890009, 3, -4, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1001890010, 2, -4, 3, 36, { moveLevel: 1, moveId: 435, kind: "power", value: 3, name: "放電：威力+3" }),
      tile(1001890011, 1, -4, 7, 84, {
        moveLevel: 2, kind: "passive", moveId: 435, name: "放電：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 435, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1001890012, 3, -5, 3, 36, { moveLevel: 1, moveId: 435, kind: "power", value: 3, name: "放電：威力+3" }),
      tile(1001890013, 2, -5, 3, 36, { moveLevel: 2, moveId: 435, kind: "power", value: 3, name: "放電：威力+3" }),
      tile(1001890014, 1, -5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "對手中寶可夢招式及拍組招式後特攻↓９",
        effect: {
          triggers: [
            { on: "afterMoveAtFoe", do: [{ op: "stat", who: "moveTargets", stat: "spa", n: -1 }] },
            { on: "afterSync", do: [{ op: "stat", who: "hitTargets", stat: "spa", n: -1 }] }
          ]
        },
        encoded: true,
        desc: "當使出以對手為對象的寶可夢招式時，會降低對手的特攻１階段。在使出以對手為對象的拍組招式後，會降低對手的特攻１階段。"
      }),
      tile(1001890015, 3, -6, 4, 48, { moveLevel: 2, kind: "stat", stat: "spa", value: 10, name: "特攻+10" }),
      tile(1001890016, 2, -6, 8, 96, {
        moveLevel: 3, kind: "passive", name: "拍組招式後招式計量槽增加６",
        effect: { triggers: [{ on: "afterSync", do: [{ op: "gauge", n: 6, chance: 1 }] }] }, encoded: true,
        desc: "使出拍組招式後，會幫自己增加６條招式計量槽。"
      }),
      tile(1001890017, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1001890018, -3, 2, 3, 36, { moveLevel: 1, moveId: 84, kind: "power", value: 4, name: "電擊：威力+4" }),
      tile(1001890019, -2, 2, 7, 84, {
        moveLevel: 1, kind: "passive", moveId: 84, name: "電擊：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 84, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1001890020, -3, 3, 3, 36, { moveLevel: 2, moveId: 84, kind: "power", value: 4, name: "電擊：威力+4" }),
      tile(1001890021, -1, 2, 3, 36, { moveLevel: 1, moveId: 84, kind: "power", value: 4, name: "電擊：威力+4" }),
      tile(1001890022, -2, 3, 7, 84, {
        moveLevel: 2, kind: "passive", name: "拍組招式後解除異常狀態",
        effect: {
          triggers: [
            {
              on: "afterSync",
              do: [{ op: "cure", who: "self", kinds: ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"] }]
            }
          ]
        },
        encoded: true, desc: "使出拍組招式後，會解除自己的異常狀態。"
      }),
      tile(1001890023, -3, 4, 10, 120, {
        moveLevel: 2, kind: "passive", name: "拍組招式後閃避率提升Ｇ２",
        effect: { triggers: [{ on: "afterSync", do: [{ op: "stat", who: "allies", stat: "eva", n: 2 }] }] },
        encoded: true, desc: "使出拍組招式後，會提高我方全體拍組的閃避率２階段。"
      }),
      tile(1001890024, -1, 3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後計數加速１",
        effect: { triggers: [{ on: "afterSync", first: true, do: [{ op: "syncCd", n: -1 }] }] }, encoded: true,
        desc: "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1001890025, -2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式後ＨＰ中回復Ｇ１",
        effect: { triggers: [{ on: "afterSync", do: [{ op: "healMaxHp", who: "allies", percent: 20 }] }] },
        encoded: true, desc: "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      }),
      tile(1001890026, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1001890027, 3, -1, 3, 36, { moveLevel: 1, moveId: 84, kind: "power", value: 4, name: "電擊：威力+4" }),
      tile(1001890028, 2, 0, 7, 84, {
        moveLevel: 1, kind: "passive", moveId: 86, name: "電磁波：招式後招式計量槽增加２",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 86, do: [{ op: "gauge", n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1001890029, 1, 1, 5, 60, { moveLevel: 1, kind: "passive", name: "麻痺無效", effect: { immune: ["paralysis"] }, encoded: true, desc: "不會陷入麻痺狀態。" }),
      tile(1001890030, 3, 0, 5, 60, { moveLevel: 2, moveId: 86, kind: "accuracy", value: 10, name: "電磁波：命中率+10" }),
      tile(1001890031, 2, 1, 8, 96, {
        moveLevel: 2, kind: "passive", name: "對手麻痺時威力提升５",
        effect: { power: [{ scope: "move", value: 0.5, cond: { k: "targetStatusKind", kind: "paralysis" } }] },
        encoded: true, desc: "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      }),
      tile(1001890032, 1, 2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "對手麻痺時拍組招式↑５",
        effect: { power: [{ scope: "sync", value: 0.5, cond: { k: "targetStatusKind", kind: "paralysis" } }] },
        encoded: true, desc: "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      }),
      tile(1001890033, 3, 1, 4, 48, { moveLevel: 2, kind: "stat", stat: "def", value: 10, name: "防禦+10" }),
      tile(1001890034, 2, 2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依特攻升幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "spa", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }] },
        encoded: true, desc: "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1001890035, -1, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1001890036, -2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1001890037, -1, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1001890038, -3, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1001890039, -2, -2, 3, 36, { moveLevel: 1, moveId: 435, kind: "power", value: 3, name: "放電：威力+3" }),
      tile(1001890040, -3, -2, 3, 36, { moveLevel: 1, moveId: 435, kind: "power", value: 3, name: "放電：威力+3" }),
      tile(1001890041, -1, -3, 7, 84, {
        moveLevel: 2, kind: "passive", moveId: 10189, name: "我有好好預習喔！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 10189, do: [{ op: "restoreUse", moveId: 10189, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1001890042, -2, -3, 8, 96, {
        moveLevel: 2, kind: "passive", name: "電氣場地時ＨＰ回復１", effect: { notes: "當天氣／場地條件成立時，寶可夢每次行動後回復自己的ＨＰ：不影響輸出，未編碼。" },
        encoded: false, desc: "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1001890043, -3, -3, 8, 96, {
        moveLevel: 2, kind: "passive", name: "電氣場地時威力提升５",
        effect: { power: [{ scope: "move", value: 0.5, cond: { k: "terrain", type: "electric" } }] }, encoded: true,
        desc: "當場地為電氣場地時，會提高招式的威力。"
      }),
      tile(1001890044, -1, -4, 8, 96, {
        moveLevel: 3, kind: "passive", name: "電氣場地時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "terrain", type: "electric" } }] }, encoded: true,
        desc: "當場地為電氣場地時，招式計量槽會累積得較快。"
      }),
      tile(1001890045, -2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "電氣場地時拍組招式威力提升５",
        effect: { power: [{ scope: "sync", value: 0.5, cond: { k: "terrain", type: "electric" } }] }, encoded: true,
        desc: "當場地為電氣場地時，會提高拍組招式的威力。"
      }),
      tile(1001890046, 0, -3, 5, 60, { moveLevel: 3, moveId: 94500, kind: "power", value: 25, name: "靈光劈哩啪啦閃之電之光線：威力+25" }),
      tile(1001890047, 0, 3, 5, 60, { moveLevel: 3, moveId: 94500, kind: "power", value: 25, name: "靈光劈哩啪啦閃之電之光線：威力+25" })
    ],
    "luckyExclusive": [
      {
        "key": "ex16010305",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000394，PotentialLot 707006，三選一之一）。等級 5 → +50%（官方效果資料 16010305）。"
      },
      {
        "key": "ex17085605",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000394，PotentialLot 707006，三選一之一）。"
      },
      {
        "key": "ex17090601",
        "id": 17090601,
        "name": "首次拍組招式後電屬性抵抗↓Ｇ１",
        "desc": "首次使出拍組招式時，會降低對手全體拍組的電屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "type": "electric",
                "who": "opps",
                "n": -1
              }
            ]
          }
        ],
        "notes": "拍組專用潛能餅乾（itemId 540000000615，PotentialLot 710010）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 技術型、EX體系 輔助型（PoMaTools meta.role 3、exRole 2）。首次推出日期 2022-11-21 取自 PoMaTools 的 _startDate（1669010400000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "靈光劈哩啪啦閃之電之光線「當對手陷入麻痺狀態時，威力會提高」的倍率不在遊戲資料裡，依通用規則 ×2。",
      "「我有好好預習喔！」的「提高自己的特攻」與「提高我方全體拍組的擊中要害率」都用官方文本的字面對象。",
      "「依特攻升幅拍組招式↑」依官方效果資料 16014401 逐階計算。",
      "「天氣／場地時威力提升」「對手異常狀態時威力提升」依通用規則：階級 × 10%（尾碼 ５ → +50%）；「計量槽加速」依引擎既有的計量槽加速規則。",
      "石盤「攻擊時能力下降９」（隨機降低對手一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。石盤未編碼的格子：「電氣場地時ＨＰ回復１」只影響我方 HP。「拍組招式後解除異常狀態」用引擎的 cure 表示。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得兩種（三選一的塔專用餅乾、拍組專用餅乾）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
