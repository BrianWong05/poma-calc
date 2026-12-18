/* 小照＆大劍鬼（洗翠的樣子） — 來源：brybry 遊戲資料表（trainerId 10291000000，2026-12-14 取得，首次推出 2023-09-29）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10291000000",
    "releaseDate": "2023-09-29",
    "name": "小照＆大劍鬼（洗翠的樣子）",
    "short": "小照",
    "mon": "大劍鬼（洗翠的樣子）",
    "type": "dark",
    "weak": "fairy",
    "role": "field",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "strikeP",
    "tags": [
      "惡",
      "神奧",
      "主角",
      "圍巾",
      "洗翠的冒險"
    ],
    "themeSkills": [
      {"tag": "惡", "hp": 24, "spe": 24},
      {"tag": "神奧", "hp": 7, "spe": 7},
      {"tag": "主角", "hp": 7, "spe": 7},
      {"tag": "圍巾", "hp": 8, "spe": 8},
      {"tag": "洗翠的冒險", "hp": 8, "spe": 8}
    ],
    "stats": {
      "hp": [
        102,
        179,
        251,
        537,
        601,
        665,
        857
      ],
      "atk": [
        21,
        68,
        113,
        289,
        325,
        361,
        469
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
        12,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "spd": [
        15,
        37,
        58,
        135,
        151,
        167,
        215
      ],
      "spe": [
        17,
        51,
        84,
        216,
        244,
        272,
        356
      ]
    },
    "moves": [
      {
        "id": 845,
        "name": "秘劍・千重濤",
        "desc": "容易擊中要害。讓對手場地變成惡傷害場地。 （惡傷害場地：此狀態會讓拍組在每次行動時受到惡屬性的傷害。）",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 160,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "critStage": 1,
        "onHit": [
          {
            "op": "hazard",
            "type": "dark"
          }
        ],
        "notes": "「讓對手場地變成惡傷害場地」用 hazard: dark，只記種類，持續傷害和持續時間不模擬，設定後一直存在。容易擊中要害編成 critStage 1。"
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ]
      },
      {
        "id": 6031,
        "name": "真打秘劍・千重濤",
        "desc": "【開放條件】對手場地變成惡傷害場地時【封印條件】對手場地的惡傷害場地被解除時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。此招式連續成功時，威力會提高。（每使出１次威力提升＋２０％）（威力最多可提升６０％）寶可夢使出其他招式時，威力會恢復原狀。",
        "group": "buddy",
        "type": "dark",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "alwaysCrit": true,
        "requires": {
          "k": "hazard",
          "type": "dark"
        },
        "requiresLabel": "對手場地要是惡傷害場地",
        "powerByStreak": {
          "per": 0.2,
          "cap": 0.6
        },
        "notes": "開放條件「對手場地變成惡傷害場地時」、封印條件「對手場地的惡傷害場地被解除時」以 requires: hazard dark 表示（場上有惡傷害場地才能使出）。攻擊必定會命中（accuracy 0，引擎本來就當作命中）。「除了特定情況之外，只要攻擊命中就必定會擊中要害」以 alwaysCrit 表示（特定情況沒有寫明）。「此招式連續成功時，威力會提高（每使出１次＋２０％，最多＋６０％；寶可夢使出其他招式時恢復原狀）」以 powerByStreak 表示：照 PasioNavi，之前連續命中幾次就 +20% 幾次（第 1 次原始威力、第 2 次 ×1.2、第 4 次起 ×1.6）；使出其他寶可夢招式（含同步招式）或這招沒命中就歸零；拍組招式、極巨化招式、訓練家招式、道具不算也不中斷（PasioNavi 連這些也會中斷，這裡照說明「寶可夢使出其他招式時」只算寶可夢招式）。"
      },
      {
        "id": 12910,
        "name": "心意相通！",
        "desc": "將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）提高我方的速度４階段。分別提高我方的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "zone",
            "type": "dark",
            "ex": false
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spe",
            "n": 4
          },
          {
            "op": "upNext",
            "who": "allyTarget",
            "cat": "phys",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allyTarget",
            "cat": "spec",
            "n": 2
          }
        ],
        "notes": "招式對象是我方單體：速度和下次物理／特殊增強都加在被選的隊友身上（allyTarget，沒有選到隊友時加在自己身上）。"
      }
    ],
    "sync": {
      "id": 98100,
      "name": "工藝製作高手之秘劍・千重濤",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dark",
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
        "id": 99013701,
        "name": "調查組須知",
        "desc": "首次上場時，將會發揮下列所有效果。讓發動拍組招式所需的行動數減少１次。提高自己的攻擊４階段。提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 4
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 3
              }
            ]
          }
        ]
      },
      {
        "id": 12010801,
        "name": "首次上場時場地招式計量槽加速",
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ]
      },
      {
        "id": 13010602,
        "name": "擊中要害時威力提升２",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.2,
            "cond": "crit"
          }
        ],
        "notes": "擊中要害時威力提升２：+20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
      }
    ],
    "saPassive": {
      "id": 32010901,
      "name": "殘酷無情的刀路",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。當對手場地為惡傷害場地時，會提高我方全體拍組的招式的威力。當對手場地為惡傷害場地時，會減輕我方受到招式攻擊時的傷害。",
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
      ],
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "hazard",
            "type": "dark"
          }
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、13081202 對手惡傷害場地時威力提升Ｇ２（我方全體拍組的招式 +20%，等級 2 × 10%，條件以 hazard: dark 判斷）、13023102 對手惡傷害場地時攻擊招式威力↓Ｇ２（減輕我方受到的傷害，不影響輸出，未編碼）。"
    },
    "grid": [
      {
        "cell": 1029100000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029100001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029100002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029100003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029100004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029100005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029100006,
        "x": 0, "y": -2, "z": 2,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1029100007,
        "x": 0, "y": -4, "z": 4,
        "name": "上場時下次計量槽消耗０",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17043101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1029100008,
        "x": 0, "y": -5, "z": 5,
        "name": "拍組招式後賦予物理增強(１)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17046609,
          "triggers": [
            {
              "on": "afterSync",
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
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1029100009,
        "x": 0, "y": 2, "z": -2,
        "name": "對手惡傷害場地時攻擊時速度提升9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18111409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ],
              "if": {
                "k": "hazard",
                "type": "dark"
              }
            }
          ],
          "notes": "條件「對手場地為惡傷害場地」以 hazard: dark 判斷，惡傷害場地由秘劍・千重濤設定。"
        },
        "encoded": true,
        "desc": "當對手場地為惡傷害場地且使出招式攻擊成功時，會提高自己的速度１階段。"
      },
      {
        "cell": 1029100010,
        "x": -1, "y": 4, "z": -3,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18050901,
          "critStage": [
            {
              "scope": "sync",
              "n": 1
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1029100011,
        "x": 1, "y": 3, "z": -4,
        "name": "對手惡傷害場地時攻擊時防禦特防下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18111309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ],
              "if": {
                "k": "hazard",
                "type": "dark"
              }
            }
          ],
          "notes": "條件「對手場地為惡傷害場地」以 hazard: dark 判斷，惡傷害場地由秘劍・千重濤設定。"
        },
        "encoded": true,
        "desc": "當對手場地為惡傷害場地且使出招式攻擊成功時，會降低對手的防禦和特防１階段。"
      },
      {
        "cell": 1029100012,
        "x": 2, "y": -1, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029100013,
        "x": 3, "y": -1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029100014,
        "x": 2, "y": 0, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029100015,
        "x": 1, "y": 1, "z": -2,
        "name": "秘劍・千重濤：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 845,
        "value": 3
      },
      {
        "cell": 1029100016,
        "x": 1, "y": 2, "z": -3,
        "name": "秘劍・千重濤：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 845,
        "value": 3
      },
      {
        "cell": 1029100017,
        "x": 2, "y": 1, "z": -3,
        "name": "秘劍・千重濤：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 845,
        "value": 10
      },
      {
        "cell": 1029100018,
        "x": 3, "y": 0, "z": -3,
        "name": "惡顏領域時招式計量槽加速2",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011202,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "dark"
              }
            }
          ],
          "notes": "惡顏領域時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25% 的既有算法，不是遊戲資料裡的百分比）。"
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1029100019,
        "x": 2, "y": 2, "z": -4,
        "name": "對手惡傷害場地時間延長3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19026103,
          "notes": "延長對手惡傷害場地的持續時間：引擎的 hazard 只記種類，不模擬持續時間，未編碼。"
        },
        "encoded": false,
        "desc": "對手場地變成惡傷害場地的瞬間在場上時，會延長惡傷害場地的持續時間。"
      },
      {
        "cell": 1029100020,
        "x": 3, "y": 1, "z": -4,
        "name": "惡顏領域時拍組招式威力提升5",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16016805,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "zone",
                "type": "dark"
              }
            }
          ],
          "notes": "等級 5 → 拍組招式威力 +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，會提高拍組招式的威力。"
      },
      {
        "cell": 1029100021,
        "x": -1, "y": -1, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029100022,
        "x": -2, "y": -1, "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029100023,
        "x": -1, "y": -2, "z": 3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029100024,
        "x": -3, "y": -1, "z": 4,
        "name": "秘劍・千重濤：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 845,
        "value": 3
      },
      {
        "cell": 1029100025,
        "x": -2, "y": -2, "z": 4,
        "name": "秘劍・千重濤：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 845,
        "value": 3
      },
      {
        "cell": 1029100026,
        "x": -1, "y": -3, "z": 4,
        "name": "秘劍・千重濤：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 845,
        "value": 3
      },
      {
        "cell": 1029100027,
        "x": -3, "y": -2, "z": 5,
        "name": "秘劍・千重濤：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 845,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ],
              "requireHit": true,
              "moveId": 845
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1029100028,
        "x": -2, "y": -3, "z": 5,
        "name": "傷藥：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ],
              "moveId": 19000
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029100029,
        "x": -1, "y": -4, "z": 5,
        "name": "傷藥：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1029100030,
        "x": -3, "y": -3, "z": 6,
        "name": "首次拍組招式後招式次數回復1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16020101,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ],
              "first": true
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1029100031,
        "x": -2, "y": -4, "z": 6,
        "name": "上場時攻擊提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18045902,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1029100032,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029100033,
        "x": 2, "y": -3, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029100034,
        "x": 1, "y": -3, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029100035,
        "x": 3, "y": -4, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029100036,
        "x": 2, "y": -4, "z": 2,
        "name": "真打秘劍・千重濤：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6031,
        "value": 3
      },
      {
        "cell": 1029100037,
        "x": 1, "y": -4, "z": 3,
        "name": "真打秘劍・千重濤：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6031,
        "value": 3
      },
      {
        "cell": 1029100038,
        "x": 3, "y": -5, "z": 2,
        "name": "真打秘劍・千重濤：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6031,
        "value": 3
      },
      {
        "cell": 1029100039,
        "x": 2, "y": -5, "z": 3,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1029100040,
        "x": 1, "y": -5, "z": 4,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1029100041,
        "x": 3, "y": -6, "z": 3,
        "name": "對手惡傷害場地時攻擊時下次不消耗計量槽4",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17067104,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ],
              "if": {
                "k": "hazard",
                "type": "dark"
              }
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。條件「對手場地為惡傷害場地」以 hazard: dark 判斷。"
        },
        "encoded": true,
        "desc": "當對手場地為惡傷害場地且使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1029100042,
        "x": 2, "y": -6, "z": 4,
        "name": "心意相通！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12910,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12910,
                  "n": 1,
                  "chance": 0.3
                }
              ],
              "moveId": 12910
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029100043,
        "x": -2, "y": 1, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029100044,
        "x": -3, "y": 2, "z": 1,
        "name": "攻擊下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020101,
          "statImmune": [
            "atk"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1029100045,
        "x": -2, "y": 2, "z": 0,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029100046,
        "x": -1, "y": 2, "z": -1,
        "name": "真打秘劍・千重濤：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6031,
        "value": 3
      },
      {
        "cell": 1029100047,
        "x": -3, "y": 3, "z": 0,
        "name": "真打秘劍・千重濤：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6031,
        "value": 3
      },
      {
        "cell": 1029100048,
        "x": -2, "y": 3, "z": -1,
        "name": "攻擊時賦予混亂4",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17047404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1029100049,
        "x": -1, "y": 3, "z": -2,
        "name": "惡顏領域時攻擊招式威力↓2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13022102,
          "notes": "惡顏領域時減輕受到招式攻擊時的傷害：只影響我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為惡顏領域時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1029100050,
        "x": -3, "y": 4, "z": -1,
        "name": "對手惡傷害場地時威力提升3",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13019903,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "hazard",
                "type": "dark"
              }
            }
          ],
          "notes": "等級 3 → 招式威力 +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件「對手場地為惡傷害場地」以 hazard: dark 判斷。"
        },
        "encoded": true,
        "desc": "當對手場地為惡傷害場地時，會提高招式的威力。"
      },
      {
        "cell": 1029100051,
        "x": -2, "y": 4, "z": -2,
        "name": "依攻擊升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010601,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅拍組招式↑」既有的編碼：每提高 1 階攻擊，拍組招式威力 +16.7%，最多 +100%（攻擊 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1029100052,
        "x": 0, "y": -3, "z": 3,
        "name": "工藝製作高手之秘劍・千重濤：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98100,
        "value": 25
      },
      {
        "cell": 1029100053,
        "x": 0, "y": 3, "z": -3,
        "name": "工藝製作高手之秘劍・千重濤：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98100,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex18040704",
        "id": 18040704,
        "name": "攻擊時防禦下降４ ",
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的防禦１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -1,
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "50％ 機率，依「有機率的追加效果」設定（預設當作沒發生）。小照專用潛能餅乾１（itemId 540000000060，PotentialLot 60076，單一效果）。"
      },
      {
        "key": "ex12012502",
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速2",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。塔專用潛能餅乾１（itemId 540000000448，PotentialLot 707008 三選一之一）。"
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
        "notes": "等級 3 → +30%（通用規則：等級 × 10%）。塔專用潛能餅乾１（itemId 540000000448，PotentialLot 707008 三選一之一）。"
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
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。塔專用潛能餅乾１（itemId 540000000448，PotentialLot 707008 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-09-29 核對 PoMaTools 的 _startDate（2023-09-29T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 field、EX 體系 strikeP（2023-09-29 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "寶可夢名稱：Monster 表的 monsterBaseId 是 2005030041，MonsterBase 的 formId 40004（monster_form：洗翠的樣子），名稱用 monsterNameId 2005030041（大劍鬼）查。",
      "主題技能：「惡」「神奧」「主角」「圍巾」「洗翠的冒險」這組拍組的 TeamSkillEffect 都是最大 HP（40010001）加速度（40040001），沒有攻擊，所以 themeSkills 填 hp 和 spe（等級 4 的數值 24／7／7／8／8，與 PoMaTools 的 themes 相同）。",
      "秘劍・千重濤：讓對手場地變成惡傷害場地，以 onHit 的 hazard: dark 表示（只記種類，持續傷害和持續時間不模擬，設定後一直存在）；容易擊中要害編成 critStage 1。",
      "真打秘劍・千重濤：開放條件「對手場地變成惡傷害場地時」以 requires: hazard dark 表示；「連續成功時威力提高（每次＋２０％，最多＋６０％，使出其他招式時恢復原狀）」以 powerByStreak 表示（見招式 notes；「除了特定情況之外必定會擊中要害」以 alwaysCrit 表示）。",
      "心意相通！：招式對象是我方單體，速度＋４、下次物理增強＋２、下次特殊增強＋２都加在被選的隊友身上（allyTarget，沒選到時加在自己身上）；同時把領域變成惡顏領域。",
      "超覺醒被動「殘酷無情的刀路」（TrainerSpecialAwaking 32010901，超覺醒 5 解鎖）：首次上場時拍組倒數 −1、對手惡傷害場地時我方全體招式威力 +20%（等級 2 × 10%，條件以 hazard: dark 判斷）；減輕我方受到招式攻擊時的傷害不影響輸出，未編碼。",
      "估算值（遊戲資料沒有倍率數字，依專案通用規則）：擊中要害時威力提升２ +20%、對手惡傷害場地時威力提升３ +30%、惡顏領域時拍組招式威力提升５ +50%、依攻擊升幅拍組招式↑ 每階 +16.7%（上限 +100%）；「攻擊時賦予混亂」「攻擊時下次不消耗計量槽」「招式後招式計量槽增加」「招式後招式次數回復」等機率類依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式（傷藥、心意相通！）各回復 1 次（和 PasioNavi 一樣）。",
      "未編碼：石盤「對手惡傷害場地時間延長３」（引擎的 hazard 不模擬持續時間）、「惡顏領域時攻擊招式威力↓２」（只影響我方受到的傷害）、「ＨＰ回復招式回復量增加１」（沒有公布提高多少）。",
      "專屬幸運技能：小照專用潛能餅乾１（攻擊時防禦下降４，itemId 540000000060，PotentialLot 60076）；塔專用潛能餅乾１三選一（天氣場地領域變化時計量槽加速２、擊中要害時威力提升３、天氣場地領域變化時拍組招式↑Ｇ２，itemId 540000000448，PotentialLot 707008）；數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
