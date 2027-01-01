/* 布爾美麗＆耿鬼 — 來源：brybry 遊戲資料表（trainerId 10121000001，2026-12-14 取得，首次推出 2024-05-11）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10121000001",
    "releaseDate": "2024-05-11",
    "name": "布爾美麗＆耿鬼",
    "short": "布爾美麗",
    "mon": "耿鬼",
    "type": "poison",
    "weak": "ground",
    "role": "sprint",
    "exRole": "tech",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "毒",
      "阿羅拉",
      "邪惡組織",
      "大姐姐"
    ],
    "themeSkills": [
      {
        "tag": "毒",
        "type": "poison",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "阿羅拉",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "邪惡組織",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "大姐姐",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        90,
        162,
        231,
        506,
        566,
        626,
        806
      ],
      "atk": [
        15,
        61,
        103,
        279,
        315,
        351,
        459
      ],
      "def": [
        10,
        31,
        52,
        129,
        145,
        161,
        209
      ],
      "spa": [
        27,
        83,
        137,
        346,
        390,
        434,
        566
      ],
      "spd": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        17,
        69,
        117,
        315,
        355,
        395,
        515
      ]
    },
    "moves": [
      {
        "id": 188,
        "name": "污泥炸彈",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 92,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "poison",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 92,
        "name": "劇毒",
        "desc": "讓對手陷入劇毒狀態。",
        "group": "move",
        "type": "poison",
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
            "kind": "toxic"
          }
        ]
      },
      {
        "id": 6061,
        "name": "誘惑之奇異之光",
        "desc": "【開放條件】對手的場地上有陷入中毒或劇毒狀態的寶可夢時【封印條件】對手的場地上變為沒有陷入中毒或劇毒狀態的寶可夢時讓對手全體拍組陷入混亂狀態。降低對手全體拍組的命中率１階段。讓我方場地變成招式計量槽加速狀態。自己發動拍組招式所需的行動數會減少１次。",
        "group": "buddy",
        "type": "ghost",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "onUse": [
          {
            "op": "status",
            "who": "opps",
            "kind": "confusion"
          },
          {
            "op": "stat",
            "who": "opps",
            "stat": "acc",
            "n": -1
          },
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "syncCd",
            "n": -1
          }
        ],
        "requires": {
          "k": "enemyStatus",
          "kind": "poison"
        },
        "requiresLabel": "對手的場地上有陷入中毒或劇毒狀態的寶可夢時"
      },
      {
        "id": 11218,
        "name": "讓我瞧瞧你的骨氣",
        "desc": "提高自己的速度６階段。提高我方全體拍組的閃避率２階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 6
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "eva",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 50802,
      "name": "做出覺悟之強酸劇毒滅絕雨",
      "desc": "自己的速度提高得越多，威力就越大。",
      "group": "sync",
      "type": "poison",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerBySpeedStage": true,
      "notes": "「自己的速度提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎既有的 powerBySpeedStage 計算（速度每提高 1 階約 +16.7%，最多 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 18045104,
        "name": "上場時特攻提升４",
        "desc": "上場時，會提高自己的特攻４階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 4
              }
            ]
          }
        ]
      },
      {
        "id": 17061409,
        "name": "攻擊中毒中的對手時下次不消耗計量槽9",
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "poison"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「對手陷入中毒或劇毒狀態」以 targetStatusKind poison 判斷（引擎把劇毒也算中毒）。"
      },
      {
        "id": 13030101,
        "name": "必中化",
        "desc": "招式必定會命中。",
        "sureHit": true
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1012100100, -1, 0, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012100101, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1012100102, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012100103, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1012100104, 1, -1, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012100105, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012100106, 2, -1, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1012100107, 3, -2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012100108, 2, -2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012100109, 1, -2, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1012100110, 3, -3, 7, 84, {
        name: "劇毒：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 92,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 92, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 2 → 40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1012100111, 2, -3, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1012100112, 1, -3, 4, 48, { name: "特攻+10", moveLevel: 2, kind: "stat", stat: "spa", value: 10 }),
      tile(1012100113, 3, -4, 10, 120, {
        name: "攻擊中毒中的對手時賦予特殊增強(１)4", moveLevel: 3, kind: "passive",
        effect: {
          id: 17067604,
          triggers: [
            {
              on: "afterAttackHit", if: { k: "targetStatusKind", kind: "poison" },
              do: [{ op: "upNext", who: "self", cat: "spec", n: 1, chance: 0.5 }]
            }
          ],
          notes: "說明寫 50% 機率：以 chance 0.5 表示，依「有機率的追加效果」設定（預設當作沒發生）；「對手中毒或劇毒」以 targetStatusKind poison 判斷（引擎把劇毒也算中毒）。"
        },
        encoded: true,
        desc: "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，有５０％的機率會提高自己的下次特殊招式威力增強１階段。"
      }),
      tile(1012100114, 2, -4, 10, 120, {
        name: "對手中毒時拍組招式↑5", moveLevel: 3, kind: "passive",
        effect: {
          id: 16013505, power: [{ scope: "sync", value: 0.5, cond: { k: "targetStatusKind", kind: "poison" } }],
          notes: "等級 5 → 拍組招式威力 +50%（官方效果資料 16013505）。"
        },
        encoded: true, desc: "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。"
      }),
      tile(1012100115, -2, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012100116, -3, 2, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1012100117, -2, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012100118, -1, 2, 5, 60, { name: "特攻下降無效", kind: "passive", effect: { id: 18020301, statImmune: ["spa"] }, encoded: true, desc: "特攻不會降低。" }),
      tile(1012100119, -3, 3, 7, 84, {
        name: "污泥炸彈：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 188,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 188, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 2 → 40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1012100120, -2, 3, 7, 84, {
        name: "首次上場時附帶回復", moveLevel: 2, kind: "passive",
        effect: { id: 17049901, notes: "首次上場時讓自己變成附帶回復狀態（持續回復 HP）不影響輸出，未編碼。" }, encoded: false,
        desc: "首次上場時，會讓自己變成附帶回復狀態。"
      }),
      tile(1012100121, -1, 3, 9, 108, {
        name: "劇毒：招式後特攻提升1", moveLevel: 2, kind: "passive", moveId: 92,
        effect: {
          id: 18044001,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 92, do: [{ op: "stat", who: "self", stat: "spa", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高自己的特攻１階段。"
      }),
      tile(1012100122, -3, 4, 10, 120, {
        name: "攻擊混亂中的對手時能力下降9", moveLevel: 3, kind: "passive",
        effect: {
          id: 18100209,
          triggers: [
            {
              on: "afterAttackHit", if: { k: "targetConfused" },
              do: [{ op: "stat", who: "hitTargets", randomStat: ["atk", "def", "spa", "spd", "spe", "acc", "eva"], n: -1 }]
            }
          ],
          notes: "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        encoded: true,
        desc: "當對手陷入混亂狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      }),
      tile(1012100123, -2, 4, 10, 120, {
        name: "對手妨害狀態時威力↑3", moveLevel: 3, kind: "passive",
        effect: {
          id: 13012203, power: [{ scope: "move", value: 0.3, cond: "targetInterference" }],
          notes: "對手陷入畏縮、混亂或束縛時招式威力 +30%（官方效果資料 13012203）。"
        },
        encoded: true, desc: "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。"
      }),
      tile(1012100124, 1, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012100125, 2, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012100126, 3, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012100127, 1, 2, 3, 36, { name: "污泥炸彈：威力+3", kind: "power", moveId: 188, value: 3 }),
      tile(1012100128, 2, 2, 3, 36, { name: "污泥炸彈：威力+3", kind: "power", moveId: 188, value: 3 }),
      tile(1012100129, 3, 2, 3, 36, { name: "污泥炸彈：威力+3", kind: "power", moveId: 188, value: 3 }),
      tile(1012100130, 1, 3, 5, 60, {
        name: "畏縮無效", moveLevel: 2, kind: "passive", effect: { id: 17010801, immune: ["flinch"] }, encoded: true,
        desc: "不會陷入畏縮狀態。"
      }),
      tile(1012100131, 2, 3, 7, 84, {
        name: "讓我瞧瞧你的骨氣：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 11218,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 11218, do: [{ op: "restoreUse", moveId: 11218, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012100132, 3, 3, 5, 60, {
        name: "速度下降無效", moveLevel: 2, kind: "passive", effect: { id: 18020501, statImmune: ["spe"] }, encoded: true,
        desc: "速度不會降低。"
      }),
      tile(1012100133, 1, 4, 10, 120, {
        name: "讓我瞧瞧你的骨氣：招式後要害率提升2", moveLevel: 3, kind: "passive", moveId: 11218,
        effect: {
          id: 18094402,
          triggers: [{ on: "afterTrainer", moveId: 11218, do: [{ op: "stat", who: "self", stat: "crit", n: 2 }] }],
          notes: "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會提高自己的擊中要害率２階段。"
      }),
      tile(1012100134, 2, 4, 10, 120, {
        name: "依速度升幅拍組招式↑", moveLevel: 3, kind: "passive",
        effect: {
          id: 16010501,
          power: [{ scope: "sync", stat: "spe", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1], value: 0 }],
          notes: "依官方效果資料（PassiveSkillElement 16010501），速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        encoded: true, desc: "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1012100135, -1, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012100136, -2, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012100137, -3, -1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012100138, -1, -2, 5, 60, { name: "閃避率下降無效", kind: "passive", effect: { id: 18020701, statImmune: ["eva"] }, encoded: true, desc: "閃避率不會降低。" }),
      tile(1012100139, -2, -2, 3, 36, { name: "污泥炸彈：威力+3", kind: "power", moveId: 188, value: 3 }),
      tile(1012100140, -3, -2, 3, 36, { name: "污泥炸彈：威力+3", kind: "power", moveId: 188, value: 3 }),
      tile(1012100141, -1, -3, 8, 96, {
        name: "污泥炸彈：寶可夢出招後閃避率↑４", moveLevel: 2, kind: "passive", moveId: 188,
        effect: {
          id: 18043804,
          triggers: [{ on: "afterMove", moveId: 188, do: [{ op: "stat", who: "self", stat: "eva", n: 1, chance: 0.5 }] }],
          notes: "50% 機率。閃避率本身不影響傷害，但算一次能力提高（allyStatUp）。"
        },
        encoded: true, desc: "在寶可夢使出招式時，有５０％的機率會提高自己的閃避率１階段。"
      }),
      tile(1012100142, -2, -3, 7, 84, {
        name: "混亂中的對手攻擊自身的機率↑5", moveLevel: 2, kind: "passive",
        effect: { id: 17050405, notes: "增加對手因混亂而攻擊自身的機率，不在引擎模擬範圍內，未編碼。" }, encoded: false,
        desc: "增加對手因陷入混亂狀態而攻擊自身的機率。"
      }),
      tile(1012100143, -3, -3, 10, 120, {
        name: "攻擊混亂中的對手時ＨＰ回復1", moveLevel: 2, kind: "passive",
        effect: { id: 11013101, notes: "對手陷入混亂時使出招式攻擊成功會回復自己的 HP，不影響輸出，未編碼。" }, encoded: false,
        desc: "當對手陷入混亂狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      }),
      tile(1012100144, -1, -4, 10, 120, {
        name: "對手中毒時威力↑5", moveLevel: 3, kind: "passive",
        effect: {
          id: 13012705, power: [{ scope: "move", value: 0.5, cond: { k: "targetStatusKind", kind: "poison" } }],
          notes: "等級 5 → 招式威力 +50%（通用規則：等級 × 10%）。"
        },
        encoded: true, desc: "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      }),
      tile(1012100145, -2, -4, 10, 120, {
        name: "讓我瞧瞧你的骨氣：招式後計數加速9", moveLevel: 3, kind: "passive", moveId: 11218,
        effect: {
          id: 15010609, triggers: [{ on: "afterTrainer", moveId: 11218, do: [{ op: "syncCd", n: -1 }] }],
          notes: "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      }),
      tile(1012100146, 0, -3, 5, 60, { name: "做出覺悟之強酸劇毒滅絕雨：威力+25", moveLevel: 3, kind: "power", moveId: 50802, value: 25 }),
      tile(1012100147, 0, 3, 5, 60, { name: "做出覺悟之強酸劇毒滅絕雨：威力+25", moveLevel: 3, kind: "power", moveId: 50802, value: 25 })
    ],
    "luckyExclusive": [
      {
        "key": "ex18041702",
        "id": 18041702,
        "name": "上場時閃避率提升２",
        "desc": "上場時，會提高自己的閃避率２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "eva",
                "n": 2
              }
            ]
          }
        ],
        "notes": "布爾美麗專用潛能餅乾１（itemId 540000000044，PotentialLot 60060）。閃避率本身不影響傷害，但算一次能力提高（allyStatUp）。"
      },
      {
        "key": "ex12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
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
        "notes": "三選一的塔專用潛能餅乾（itemId 540000000492，PotentialLot 707007）。"
      },
      {
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
        "notes": "三選一的塔專用潛能餅乾（PotentialLot 707007）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 衝刺型、EX體系 技術型（PoMaTools meta.role 4、exRole 3）。首次推出日期 2024-05-11 取自 PoMaTools 的 _startDate（1715407200000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "誘惑之奇異之光（同步招式）的開放條件「對手的場地上有陷入中毒或劇毒狀態的寶可夢」以 enemyStatus 指定 poison，包含劇毒。效果：對手全體混亂、命中率 −1、我方場地招式計量槽加速、自己的拍組招式所需行動數 −1。",
      "拍組招式「做出覺悟之強酸劇毒滅絕雨」的「自己的速度提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎既有的 powerBySpeedStage 計算。",
      "「對手中毒時拍組招式↑５」（+50%）、「對手中毒時威力↑５」（+50%）、「對手妨害狀態時威力↑３」（+30%）依通用規則：階級 × 10%。「攻擊中毒中的對手時賦予特殊增強(１)４」說明寫 50%，依「有機率的追加效果」設定（預設當作沒發生）。「依速度升幅拍組招式↑」依官方效果資料 16010501 逐階計算。",
      "被動「攻擊中毒中的對手時下次不消耗計量槽９」以 afterAttackHit＋targetStatusKind poison 編碼；「必中化」以 sureHit 編碼。",
      "石盤 18100209（隨機降低一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。石盤 11013101、17050405（混亂相關）、17049901（首次上場時附帶回復）不影響輸出或引擎無法表示，未編碼；「X 下降無效」以 statImmune 記錄、「畏縮無效」以 immune 記錄、「解除異常狀態」以 cureFirst 記錄。",
      "「劇毒：招式後招式計量槽增加３」「污泥炸彈：招式後招式計量槽增加３」（各 40%）、「讓我瞧瞧你的骨氣：招式後招式次數回復２」（30%）、「污泥炸彈：寶可夢出招後閃避率↑４」（50%）依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得兩種（布爾美麗專用潛能餅乾１，以及三選一的塔專用潛能餅乾 PotentialLot 707007）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "無超級進化、極巨化、太晶化或形態轉換；道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
