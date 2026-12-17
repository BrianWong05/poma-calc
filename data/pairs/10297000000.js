/* 望羅＆波克比 — 來源：brybry 遊戲資料表（trainerId 10297000000，2026-12-14 取得，首次推出 2024-03-29）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10297000000",
    "releaseDate": "2024-03-29",
    "name": "望羅＆波克比",
    "short": "望羅",
    "mon": "波克比",
    "type": "fairy",
    "weak": "steel",
    "role": "field",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "妖精",
      "神奧",
      "知識豐富",
      "研究者"
    ],
    "themeSkills": [
      {"tag": "妖精", "hp": 24, "spe": 24},
      {"tag": "神奧", "hp": 7, "spe": 7},
      {"tag": "知識豐富", "hp": 8, "spe": 8},
      {"tag": "研究者", "hp": 8, "spe": 8}
    ],
    "stats": {
      "hp": [
        102,
        177,
        249,
        535,
        595,
        655,
        835
      ],
      "atk": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        11,
        36,
        60,
        148,
        168,
        188,
        248
      ],
      "spa": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        11,
        36,
        60,
        148,
        168,
        188,
        248
      ],
      "spe": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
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
        "id": 8211,
        "name": "神奧的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成神奧鬥陣（防禦）。神奧鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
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
          },
          {
            "op": "circle",
            "key": "sinnoh_def",
            "name": "神奧鬥陣（防禦）",
            "cat": "def",
            "tag": "神奧"
          }
        ]
      },
      {
        "id": 6053,
        "name": "妙技・揮指",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時從各種招式當中，使用其中一種招式。（使用與「揮指」不同的其他招式，但部份招式除外。）從各種追加效果當中，隨機發動其中一種追加效果。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "lockedUntilOwnMove": true,
        "onUse": [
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
          },
          {
            "op": "randomOne",
            "best": 0,
            "odds": [
              1,
              1,
              1,
              1,
              1,
              1
            ],
            "of": [
              [
                {
                  "op": "gaugeAccelField"
                }
              ],
              [
                {
                  "op": "note",
                  "text": "我方場地變成減輕物理傷害狀態（未模擬）"
                }
              ],
              [
                {
                  "op": "note",
                  "text": "我方場地變成減輕特殊傷害狀態（未模擬）"
                }
              ],
              [
                {
                  "op": "note",
                  "text": "我方場地變成要害防禦狀態（未模擬）"
                }
              ],
              [
                {
                  "op": "statGuardField"
                }
              ],
              [
                {
                  "op": "note",
                  "text": "我方場地變成異常狀態防禦狀態（未模擬）"
                }
              ]
            ]
          }
        ],
        "notes": "每次隨機使出 10 種招式之一（引擎的 METRONOME），依「隨機抽選的效果」設定：當作沒發生時不造成傷害，最有利時取傷害最高的那一招。清單依 Serebii，威力和命中率依遊戲表。「從各種追加效果當中，隨機發動其中一種追加效果」是另外的一個效果，說明沒有列出：種類和機率取自 Serebii（招式計量槽加速、減輕物理傷害、減輕特殊傷害、要害防禦、能力下降防禦、異常狀態防禦，各 16.667%），沒有在遊戲裡實測，用 randomOne 的 odds 表示。也依「隨機抽選的效果」設定；當作最有利時取招式計量槽加速，這是判斷：抽的時候還不知道對手之後會做什麼，對手之後降低我方能力時（例如莉佳的霸王花使出月亮之力降低特攻），能力下降防禦會比較好。減輕物理傷害、減輕特殊傷害等狀態在部分拍組的條件裡會提高傷害（例如蓋伊＆大竺葵的日光束・四式），引擎沒有模擬這些條件。「分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段」在攻擊之後。開放條件「自己使出１次招式時」用 lockedUntilOwnMove 表示，封印條件「使出此招式時」。抽到的終極衝擊和破壞光線因為被動「深受刺激的好奇心」變成妖精屬性。"
      },
      {
        "id": 12970,
        "name": "這是在投資未來",
        "desc": "提高我方的攻擊和特攻４階段。提高我方的擊中要害率３階段。",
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
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "目標是我方單體（可選自己或隊友），用 who: allyTarget。"
      }
    ],
    "sync": {
      "id": 102900,
      "name": "遺跡迷商人之魔法閃耀",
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
        "id": 99015601,
        "name": "深受刺激的好奇心",
        "desc": "招式必定會命中。使出一般屬性的招式攻擊時，該招式會變成妖精屬性。在寶可夢首次使出變化招式時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）",
        "sureHit": true,
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "zone",
                "type": "fairy",
                "ex": false
              }
            ]
          }
        ],
        "notes": "「招式必定會命中」用 sureHit。「寶可夢首次使出變化招式時，將領域變成妖精領域」用 afterMove＋cat status＋firstForTrigger（妙技・揮指；神奧的團結是道具類招式，不算）。「使出一般屬性的招式攻擊時，該招式會變成妖精屬性」：這組的攻擊招式魔法閃耀本來就是妖精屬性，妙技・揮指會抽到的一般屬性招式直接寫成妖精屬性（引擎的 METRONOME）。"
      },
      {
        "id": 99016501,
        "name": "做生意的機會",
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。使出招式攻擊命中時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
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
              },
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「使出招式攻擊命中時，幫自己增加１條招式計量槽」用 afterAttackHit＋gauge。「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 16017303,
        "name": "鬥陣時拍組招式↑Ｇ３",
        "desc": "當我方場地為任一鬥陣時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.3,
            "cond": "anyCircle",
            "who": "allies"
          }
        ],
        "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。條件是我方場地為任一鬥陣。"
      }
    ],
    "saPassive": {
      "id": 32011301,
      "name": "洗翠的商業笑容",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "syncCd",
              "n": -2
            },
            {
              "op": "restoreUse",
              "moveId": 12970,
              "n": 1
            }
          ]
        },
        {
          "on": "afterSync",
          "do": [
            {
              "op": "healMaxHp",
              "who": "allies",
              "percent": 20
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010302 首次拍組招式後計數加速２、16020601 首次拍組招式後訓練家招式次數回復１、11010701 拍組招式後ＨＰ中回復Ｇ１。"
    },
    "grid": [
      {
        "cell": 1029700000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029700001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029700002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029700003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029700004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029700005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029700006,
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
        "cell": 1029700007,
        "x": 0, "y": -4, "z": 4,
        "name": "這是在投資未來：我方中招後賦予物理／特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 12970,
        "effect": {
          "id": 17070409,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12970,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "phys",
                  "n": 1
                },
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會分別提高受到該招式效果影響的我方拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1029700008,
        "x": 0, "y": -5, "z": 5,
        "name": "對手中招後防禦特防↓９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18047809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "spd",
                        "n": -1
                      }
                    ],
                    [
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
                    ]
                  ],
                  "best": 2
                }
              ]
            },
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "spd",
                        "n": -1
                      }
                    ],
                    [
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
                    ]
                  ],
                  "best": 2
                }
              ]
            },
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "spd",
                        "n": -1
                      }
                    ],
                    [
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
                    ]
                  ],
                  "best": 2
                }
              ]
            }
          ],
          "notes": "「防禦或特防，或是兩種皆會降低」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時兩種都降低。妙技・揮指在抽到的招式命中時發動。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，會降低對手的防禦或特防１階段，或是兩種皆會降低１階段。"
      },
      {
        "cell": 1029700009,
        "x": 0, "y": 2, "z": -2,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1029700010,
        "x": -1, "y": 4, "z": -3,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 15010101,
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
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1029700011,
        "x": 1, "y": 3, "z": -4,
        "name": "妖精領域時攻擊招式威力↓Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 13022602,
          "notes": "妖精領域時減輕我方受到招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當領域為妖精領域時，會減輕我方受到招式攻擊時的傷害。"
      },
      {
        "cell": 1029700012,
        "x": 2, "y": -1, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029700013,
        "x": 3, "y": -1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029700014,
        "x": 2, "y": 0, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029700015,
        "x": 1, "y": 1, "z": -2,
        "name": "魔法閃耀：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1029700016,
        "x": 1, "y": 2, "z": -3,
        "name": "魔法閃耀：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1029700017,
        "x": 2, "y": 1, "z": -3,
        "name": "魔法閃耀：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1029700018,
        "x": 3, "y": 0, "z": -3,
        "name": "魔法閃耀：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 605,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 605,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1029700019,
        "x": 2, "y": 2, "z": -4,
        "name": "首次拍組招式後下次不消耗計量槽Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17047201,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "freeNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1029700020,
        "x": 3, "y": 1, "z": -4,
        "name": "攻擊時攻擊下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18048309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "對手的攻擊不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1029700021,
        "x": -1, "y": -1, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029700022,
        "x": -2, "y": -1, "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029700023,
        "x": -1, "y": -2, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029700024,
        "x": -3, "y": -1, "z": 4,
        "name": "魔法閃耀：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1029700025,
        "x": -2, "y": -2, "z": 4,
        "name": "魔法閃耀：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1029700026,
        "x": -1, "y": -3, "z": 4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029700027,
        "x": -3, "y": -2, "z": 5,
        "name": "鬥陣時招式計量槽加速２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12012402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ],
          "notes": "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1029700028,
        "x": -2, "y": -3, "z": 5,
        "name": "鬥陣時攻擊招式威力↓２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "減輕我方受到招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1029700029,
        "x": -1, "y": -4, "z": 5,
        "name": "這是在投資未來：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12970,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12970,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12970,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029700030,
        "x": -3, "y": -3, "z": 6,
        "name": "攻擊時特攻下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18105909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "對手的特攻不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1029700031,
        "x": -2, "y": -4, "z": 6,
        "name": "神奧鬥陣（防禦）時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19027903,
          "extends": [
            {
              "field": "circle",
              "key": "sinnoh_def",
              "sec": 30
            }
          ],
          "notes": "等級 3 → 延長 30 秒（延長 N 級 = N×10 秒，引擎既有算法）。"
        },
        "encoded": true,
        "desc": "我方場地變成神奧鬥陣（防禦）的瞬間在場上時，會延長神奧鬥陣（防禦）的持續時間。"
      },
      {
        "cell": 1029700032,
        "x": 1, "y": -2, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029700033,
        "x": 2, "y": -3, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1029700034,
        "x": 1, "y": -3, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029700035,
        "x": 3, "y": -4, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029700036,
        "x": 2, "y": -4, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029700037,
        "x": 1, "y": -4, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029700038,
        "x": 3, "y": -5, "z": 2,
        "name": "妖精領域時招式計量槽加速２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011802,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "fairy"
              }
            }
          ],
          "notes": "妖精領域時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當領域為妖精領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1029700039,
        "x": 2, "y": -5, "z": 3,
        "name": "妙技・揮指：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6053,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6053,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1029700040,
        "x": 1, "y": -5, "z": 4,
        "name": "非效果絕佳時威力提升２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13080602,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "not",
                "of": "superEffective"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當不是效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1029700041,
        "x": 3, "y": -6, "z": 3,
        "name": "訓練家招式後攻擊特攻提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18115009,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「在訓練家使出招式時」不限定招式，用 afterTrainer（不帶 moveId）表示；這組只有一個訓練家招式。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的攻擊和特攻１階段。"
      },
      {
        "cell": 1029700042,
        "x": 2, "y": -6, "z": 4,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1029700043,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029700044,
        "x": -3, "y": 2, "z": 1,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1029700045,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029700046,
        "x": -1, "y": 2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029700047,
        "x": -3, "y": 3, "z": 0,
        "name": "特攻+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1029700048,
        "x": -2, "y": 3, "z": -1,
        "name": "拍組招式後附帶回復",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17045501,
          "notes": "拍組招式後變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1029700049,
        "x": -1, "y": 3, "z": -2,
        "name": "攻擊時賦予混亂４",
        "energy": 7,
        "orbs": 84,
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
          "notes": "等級 4 → 50% 機率，引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1029700050,
        "x": -3, "y": 4, "z": -1,
        "name": "特攻提升時拍組招式威力提升５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16013305,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "selfStatUp",
                "stat": "spa"
              }
            }
          ],
          "notes": "等級 5 → +50%（每階 10% 的既有編碼，條件是自己的特攻階段大於 0）。"
        },
        "encoded": true,
        "desc": "當自己的特攻提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1029700051,
        "x": -2, "y": 4, "z": -2,
        "name": "效果絕佳時威力提升５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13010405,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1029700052,
        "x": 0, "y": -3, "z": 3,
        "name": "遺跡迷商人之魔法閃耀：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 102900,
        "value": 25
      },
      {
        "cell": 1029700053,
        "x": 0, "y": 3, "z": -3,
        "name": "遺跡迷商人之魔法閃耀：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 102900,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 18041604,
        "name": "攻擊時能力下降４",
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
        "key": "ex18041604",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": -1,
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000032「望羅專用潛能餅乾１」，PotentialLot 60048，單一選項 100%）。「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。50% 機率依「有機率的追加效果」設定。"
      },
      {
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "key": "ex12012502",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000482，PotentialLot 707008 三選一之一）。場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。"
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
        "notes": "專屬幸運技能（itemId 540000000482，PotentialLot 707008 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "key": "ex16030702",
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
        "notes": "專屬幸運技能（itemId 540000000482，PotentialLot 707008 三選一之一）。場上有天氣、場地或領域時成立（anyField），等級 2 → +20%（通用規則）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-03-29 核對 PoMaTools 的 _startDate（2024-03-29T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 field、EX 體系 tech（與首次推出同日 2024-03-29 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。這組沒有形態變化。",
      "神奧的團結：lsd 說明裡「威力」「傷害減輕」的數字沒有展開成數字，已改寫成「５％」（比照 10162900000.js 的同一招）。鬥陣用既有的 sinnoh_def（神奧鬥陣（防禦），tag 神奧）。",
      "妙技・揮指（拍組同步招式）：會抽到的招式寫在引擎的 METRONOME（清單依 Serebii，數值依遊戲表 Move）；「隨機發動追加效果」用 randomOne（候選和機率依 Serebii，見招式備註）；下次物理／特殊招式威力增強各 +1 照常編碼。說明裡的招式名標籤（MoveId 118）已改寫成「揮指」。開放條件「自己使出１次招式時」用 lockedUntilOwnMove 表示。",
      "被動「深受刺激的好奇心」：必中用 sureHit；首次寶可夢變化招式後設妖精領域用 afterMove（cat status）＋firstForTrigger，是對「寶可夢首次使出變化招式時」的直接編碼。一般屬性變妖精屬性直接寫在 METRONOME 的終極衝擊和破壞光線上。「做生意的機會」的隨機降低一項能力依「隨機抽選的效果」設定（預設當作沒發生）。",
      "拍組招式與估算值：鬥陣時拍組招式↑Ｇ３ 編成 +30%（等級 × 10%，估算）；石盤「天氣場地領域變化時」類幸運技能用 anyField。拍組招式「遺跡迷商人之魔法閃耀」沒有追加效果。",
      "超覺醒被動「洗翠的商業笑容」（TrainerSpecialAwaking 32011301，超覺醒 5 解鎖）：首次拍組招式後計數 −2、訓練家招式次數回復 +1，拍組招式後回復我方全體 20% HP。",
      "石盤：有機率的效果（招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%、攻擊時賦予混亂４ 50%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式（這是在投資未來）上的石盤依規則用 afterTrainer 加 moveId；「非效果絕佳時威力提升２」以 not＋superEffective 表示（等級 × 10% = +20%，估算）；對手中招後防禦特防↓９（隨機降低防禦、特防或兩者）依「隨機抽選的效果」設定（預設當作沒發生）。",
      "未編碼：妖精領域時攻擊招式威力↓Ｇ２、鬥陣時攻擊招式威力↓２（減輕受到的傷害）、拍組招式後附帶回復（只影響我方 HP）。解除異常／妨害狀態與畏縮無效用引擎的 cureFirst／immune 表示。",
      "專屬幸運技能：PotentialItem 540000000032（PotentialLot 60048，望羅專用潛能餅乾１）為攻擊時能力下降４（隨機降低一種能力，依「隨機抽選的效果」設定，預設當作沒發生）；PotentialItem 540000000482（PotentialLot 707008）三選一為天氣場地領域變化時計量槽加速２、擊中要害時威力提升３、天氣場地領域變化時拍組招式↑Ｇ２。數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
