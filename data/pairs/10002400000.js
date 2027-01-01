/* 琴音（2020夏季）＆胖丁 — 來源：brybry 遊戲資料表（trainerId 10002400000，2026-12-14 取得，首次推出 2020-07-31）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10002400000",
    "releaseDate": "2020-07-31",
    "name": "琴音（2020夏季）＆胖丁",
    "short": "琴音（2020夏季）",
    "mon": "胖丁",
    "type": "fairy",
    "weak": "steel",
    "role": "strikeS",
    "exRole": "sprint",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "妖精",
      "城都",
      "季節服裝",
      "寶可全能競技賽",
      "雙馬尾"
    ],
    "themeSkills": [
      {"tag": "妖精", "type": "fairy", "atk": 30},
      {"tag": "城都", "atk": 8},
      {"tag": "季節服裝", "atk": 9},
      {"tag": "寶可全能競技賽", "atk": 9},
      {"tag": "雙馬尾", "atk": 9}
    ],
    "stats": {
      "hp": [
        99,
        188,
        272,
        613,
        685,
        757,
        973
      ],
      "atk": [
        18,
        73,
        124,
        333,
        377,
        421,
        553
      ],
      "def": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spa": [
        19,
        68,
        113,
        300,
        340,
        380,
        500
      ],
      "spd": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spe": [
        13,
        37,
        58,
        146,
        166,
        186,
        246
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
        "id": 583,
        "name": "嬉鬧",
        "desc": "有１０％的機率會降低對手的攻擊１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "phys",
        "power": 111,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1,
            "chance": 0.1
          }
        ]
      },
      {
        "id": 10024,
        "name": "閃亮登場！",
        "desc": "幫自己增加２條招式計量槽。當自己陷入睡眠狀態時，則增加４條。提高自己的攻擊和特攻１階段。當自己陷入睡眠狀態時，則提高２階段。當自己陷入睡眠狀態時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。當自己陷入睡眠狀態時，會解除自己的睡眠狀態。",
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
            "op": "gauge",
            "n": 2,
            "if": { "k": "not", "of": { "k": "selfStatusKind", "kind": "sleep" } }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 1,
            "if": { "k": "not", "of": { "k": "selfStatusKind", "kind": "sleep" } }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 1,
            "if": { "k": "not", "of": { "k": "selfStatusKind", "kind": "sleep" } }
          },
          {
            "op": "gauge",
            "n": 4,
            "if": {
              "k": "selfStatusKind",
              "kind": "sleep"
            }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 2,
            "if": {
              "k": "selfStatusKind",
              "kind": "sleep"
            }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2,
            "if": {
              "k": "selfStatusKind",
              "kind": "sleep"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "selfStatusKind",
              "kind": "sleep"
            }
          },
          {
            "op": "cure",
            "who": "self",
            "kinds": [
              "sleep"
            ],
            "if": {
              "k": "selfStatusKind",
              "kind": "sleep"
            }
          }
        ],
        "notes": "「當自己陷入睡眠狀態時」的４條計量槽、２階段取代２條、１階段，用相反的條件分開寫，攻擊、特攻各只算一次能力提高（allyStatUp）。解除睡眠放在最後，前面的效果才看得到睡眠。Move 表的 gaugeDrain 是 0。"
      }
    ],
    "sync": {
      "id": 79900,
      "name": "可愛又有力之魅惑之聲",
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
        "id": 17041701,
        "name": "對手中拍組招式後賦予睡眠",
        "desc": "當以對手為對象的拍組招式成功時，會讓對手陷入睡眠狀態。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "sleep"
              }
            ]
          }
        ]
      },
      {
        "id": 18040602,
        "name": "攻擊時攻擊提升２",
        "desc": "使出招式攻擊成功時，有３０％的機率會提高自己的攻擊１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 1,
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定。"
      },
      {
        "id": 18042902,
        "name": "寶可夢出招後特攻↑２",
        "desc": "在寶可夢使出招式時，有３０％的機率會提高自己的特攻１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 1,
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1000240000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1000240001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000240002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000240003, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1000240004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000240005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1000240006, 1, -2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000240007, 2, -3, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000240008, 3, -4, 3, 36, { name: "嬉鬧：威力+2", kind: "power", moveId: 583, value: 2 }),
      tile(1000240009, 1, -3, 3, 36, { name: "嬉鬧：威力+2", kind: "power", moveId: 583, value: 2 }),
      tile(1000240010, 2, -4, 6, 72, {
        name: "嬉鬧：招式後招式計量槽增加３", kind: "passive", moveId: 583,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 583, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1000240011, 3, -5, 4, 48, { name: "嬉鬧：威力+3", kind: "power", moveId: 583, value: 3 }),
      tile(1000240012, 1, -4, 4, 48, { name: "嬉鬧：威力+3", moveLevel: 2, kind: "power", moveId: 583, value: 3 }),
      tile(1000240013, 2, -5, 6, 72, {
        name: "嬉鬧：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 583,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 583, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1000240014, 3, -6, 4, 48, { name: "嬉鬧：威力+3", moveLevel: 2, kind: "power", moveId: 583, value: 3 }),
      tile(1000240015, 1, -5, 8, 96, { name: "嬉鬧：命中率+10", moveLevel: 3, kind: "accuracy", moveId: 583, value: 10 }),
      tile(1000240016, 2, -6, 4, 48, { name: "嬉鬧：威力+3", moveLevel: 3, kind: "power", moveId: 583, value: 3 }),
      tile(1000240017, -1, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1000240018, -2, 3, 3, 36, { name: "魔法閃耀：威力+4", kind: "power", moveId: 605, value: 4 }),
      tile(1000240019, -3, 4, 4, 48, { name: "特攻+10", kind: "stat", stat: "spa", value: 10 }),
      tile(1000240020, -1, 3, 6, 72, {
        name: "魔法閃耀：招式後招式計量槽增加３", kind: "passive", moveId: 605,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 605, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1000240021, -2, 4, 3, 36, { name: "魔法閃耀：威力+4", kind: "power", moveId: 605, value: 4 }),
      tile(1000240022, -3, 5, 3, 36, { name: "魔法閃耀：威力+4", kind: "power", moveId: 605, value: 4 }),
      tile(1000240023, -1, 4, 3, 36, { name: "魔法閃耀：威力+4", moveLevel: 2, kind: "power", moveId: 605, value: 4 }),
      tile(1000240024, -2, 5, 3, 36, { name: "魔法閃耀：威力+4", moveLevel: 2, kind: "power", moveId: 605, value: 4 }),
      tile(1000240025, -3, 6, 7, 84, { name: "特防+20", moveLevel: 2, kind: "stat", stat: "spd", value: 20 }),
      tile(1000240026, -1, 5, 8, 96, {
        name: "危機時計數加速至多一次４", moveLevel: 3, kind: "passive",
        effect: {
          id: 15010804, triggers: [{ on: "firstPinch", do: [{ op: "syncCd", n: -1, chance: 0.5 }] }],
          notes: "「陷入危機時（對戰中僅限１次）」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）；50% 機率，依「有機率的追加效果」設定。沒抽中時之後再陷入危機是否重抽，引擎只在第一次陷入危機時判定一次。"
        },
        encoded: true,
        desc: "對戰中僅限１次，在陷入危機時，有５０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      }),
      tile(1000240027, -2, 6, 10, 120, {
        name: "對手睡眠時威力提升５", moveLevel: 3, kind: "passive",
        effect: {
          id: 13012605, power: [{ scope: "move", value: 0.5, cond: { k: "targetStatusKind", kind: "sleep" } }],
          notes: "威力提升5 = 階級 5 × 10% = +50%（官方效果資料 13012605）。"
        },
        encoded: true, desc: "當對手陷入睡眠狀態時，會提高自己的招式的威力。"
      }),
      tile(1000240028, 2, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000240029, 3, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000240030, 2, 0, 7, 84, {
        name: "閃亮登場！：招式後招式次數回復２", kind: "passive", moveId: 10024,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 10024, do: [{ op: "restoreUse", moveId: 10024, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式或道具，只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1000240031, 1, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000240032, 3, 0, 6, 72, {
        name: "寶可夢出招後速度↑２", moveLevel: 2, kind: "passive",
        effect: {
          id: 18040502,
          triggers: [{ on: "afterMove", do: [{ op: "stat", who: "self", stat: "spe", n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "在寶可夢使出招式時，有３０％的機率會提高自己的速度１階段。"
      }),
      tile(1000240033, 2, 1, 7, 84, { name: "攻擊+20", moveLevel: 2, kind: "stat", stat: "atk", value: 20 }),
      tile(1000240034, 1, 2, 8, 96, {
        name: "對手睡眠時拍組招式↑５", moveLevel: 2, kind: "passive",
        effect: {
          id: 16011705, power: [{ scope: "sync", value: 0.5, cond: { k: "targetStatusKind", kind: "sleep" } }],
          notes: "威力提升5 = 階級 5 × 10% = +50%（官方效果資料 16011705）。"
        },
        encoded: true, desc: "當對手陷入睡眠狀態時，會提高自己的拍組招式的威力。"
      }),
      tile(1000240035, 3, 1, 5, 60, { name: "可愛又有力之魅惑之聲：威力+25", moveLevel: 3, kind: "power", moveId: 79900, value: 25 }),
      tile(1000240036, 2, 2, 10, 120, {
        name: "嬉鬧：下降機率提升４", moveLevel: 3, kind: "passive", moveId: 583,
        effect: {
          id: 22010304, statDropChanceMultiplier: 5,
          notes: "下降機率提升４：依官方效果資料 22010304，成功率變成 5 倍。只提高嬉鬧本身的追加效果：嬉鬧的攻擊−1 10% → 50%。依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      }),
      tile(1000240037, -2, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1000240038, -3, 1, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1000240039, -2, 0, 7, 84, {
        name: "閃亮登場！：招式後招式次數回復２", kind: "passive", moveId: 10024,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 10024, do: [{ op: "restoreUse", moveId: 10024, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式或道具，只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1000240040, -1, -1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000240041, -3, 0, 2, 24, { name: "特防+5", moveLevel: 2, kind: "stat", stat: "spd", value: 5 }),
      tile(1000240042, -2, -1, 7, 84, {
        name: "要害攻擊＋：招式後招式次數回復３", moveLevel: 2, kind: "passive", moveId: 19082,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 19082, do: [{ op: "restoreUse", moveId: 19082, n: 1, chance: 0.4 }] }],
          notes: "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式或道具，只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1000240043, -1, -2, 10, 120, {
        name: "閃亮登場！：ＨＰ回復招式回復量增加６", moveLevel: 2, kind: "passive", moveId: 10024,
        effect: { id: 11010206, notes: "使出會回復 HP 的招式時 HP 回復量增加，只影響我方 HP，不影響輸出，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1000240044, -3, -1, 5, 60, { name: "可愛又有力之魅惑之聲：威力+25", moveLevel: 3, kind: "power", moveId: 79900, value: 25 }),
      tile(1000240045, -2, -2, 7, 84, {
        name: "魔法閃耀：擊中要害時威力提升３", moveLevel: 3, kind: "passive", moveId: 605,
        effect: {
          id: 13010603, power: [{ scope: "move", value: 0.3, cond: "crit", moveId: 605 }],
          notes: "階級 3 × 10% = +30%（官方效果資料 13010603）。"
        },
        encoded: true, desc: "擊中對手要害時，會提高當下該攻擊的威力。"
      }),
      tile(1000240046, 0, -3, 5, 60, { name: "可愛又有力之魅惑之聲：威力+25", moveLevel: 3, kind: "power", moveId: 79900, value: 25 }),
      tile(1000240047, 0, 3, 5, 60, { name: "可愛又有力之魅惑之聲：威力+25", moveLevel: 3, kind: "power", moveId: 79900, value: 25 })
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
        "notes": "塔專用潛能餅乾（itemId 依 PotentialItem 的 540000000264／540000000263，PotentialLot 707004 三選一之一）。效果絕佳時威力提升５ = 階級 5 × 10%。"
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
        "notes": "塔專用潛能餅乾（PotentialLot 707004 三選一之一）。擊中要害時威力提升３ = 階級 3 × 10%。"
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
        "notes": "塔專用潛能餅乾（PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。首次推出日期 2020-07-31 取自 PoMaTools 的 _startDate（1596175200000，UTC 06:00），資料版本 brybry 2.75。",
      "體系 特殊攻擊型（Trainer.role 1）／EX體系 sprint（exRole 4）：這個版本的 Trainer 表沒有 exRole／EX 欄位（舊拍組在 v2.70 才補上 EX 體系，見 PoMaTools date.exRoleDate 2026/07/07），exRole 取自 PoMaTools（meta.exRole 4）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。",
      "石盤「ＨＰ回復招式回復量增加６」只影響我方 HP，未編碼。",
      "「對手睡眠時威力提升５」「對手睡眠時拍組招式↑５」「擊中要害時威力提升３」依官方效果資料。",
      "「招式後招式計量槽增加３」是 40% 機率、「招式後招式次數回復２」是 30% 機率、「招式後招式次數回復３」是 40% 機率、「寶可夢出招後速度↑２」「攻擊時攻擊提升２」「寶可夢出招後特攻↑２」是 30% 機率（MoveAndPassiveSkillDigit），都依「有機率的追加效果」設定表示；嬉鬧降攻擊 10% 同理。「嬉鬧：下降機率提升４」依官方效果資料編成 ×５（嬉鬧降攻擊 10% → 50%）。",
      "要害攻擊＋（19082）、閃亮登場！（10024）屬於道具／訓練家招式，石盤上附在它們身上的被動（招式次數回復）用 afterTrainer 觸發。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000264，PotentialLot 707004 三選一）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２。沒有極巨化、超級進化或超覺醒資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
