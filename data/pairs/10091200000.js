/* 美極套裝竹蘭（異裝）＆騎拉帝納（別種形態） — 來源：brybry 遊戲資料表（trainerId 10091200000，2026-12-13 取得，首次推出 2021-12-27）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10091200000",
    "releaseDate": "2021-12-27",
    "name": "美極套裝竹蘭（異裝）＆騎拉帝納（別種形態）",
    "short": "美極套裝竹蘭（異裝）",
    "mon": "騎拉帝納（別種形態）",
    "type": "ghost",
    "weak": "fairy",
    "role": "tech",
    "rarity": 5,
    "category": "master",
    "exRole": "strikeP",
    "tags": [
      "幽靈",
      "神奧",
      "美極套裝",
      "對戰設施的強者",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "type": "ghost",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "神奧",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "美極套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "對戰設施的強者",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "鬥志昂揚",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        98,
        167,
        233,
        497,
        553,
        609,
        777
      ],
      "atk": [
        19,
        68,
        113,
        300,
        340,
        380,
        500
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
        26,
        83,
        137,
        346,
        390,
        434,
        566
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
        16,
        60,
        102,
        267,
        303,
        339,
        447
      ]
    },
    "moves": [
      {
        "id": 247,
        "name": "暗影球",
        "desc": "有２０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.2
          }
        ]
      },
      {
        "id": 19640,
        "name": "妖怪祈願",
        "desc": "將領域變成妖怪領域。（妖怪領域會提高幽靈屬性的攻擊的威力。）",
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
            "type": "ghost",
            "ex": false
          }
        ]
      },
      {
        "id": 467,
        "name": "暗影潛襲",
        "desc": "變成暗影潛襲狀態。變成暗影潛襲狀態一段時間後，將會解除暗影潛襲狀態並且攻擊對手。在暗影潛襲狀態時，無法做出其他行動。在暗影潛襲狀態時，對手的招式不會命中。在暗影潛襲狀態時，若受到拍組招式或拍組極巨化招式攻擊，將會解除暗影潛襲狀態。",
        "group": "move",
        "type": "ghost",
        "cat": "phys",
        "power": 200,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "notes": "暗影潛襲是兩段式招式（先變成暗影潛襲狀態，一段時間後才攻擊），照使用者決定（2026-12-20）維持一個動作：當作一次攻擊、不算等待的時間（引擎有等待攻擊的機制，兩段式招式不用）；暗影潛襲狀態中無法行動、對手招式不會命中等也未模擬。"
      },
      {
        "id": 10912,
        "name": "開始調查！",
        "desc": "提高自己的攻擊和特攻４階段。提高自己的擊中要害率３階段。降低自己的防禦和特防１階段。",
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
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1
          }
        ]
      }
    ],
    "sync": {
      "id": 86500,
      "name": "打破定律的世界之暗影潛襲",
      "desc": "當領域為妖怪領域時，威力會提高。",
      "group": "sync",
      "type": "ghost",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "zone",
            "type": "ghost"
          },
          "mult": 2,
          "label": "妖怪領域"
        }
      ],
      "notes": "「當領域為妖怪領域時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 28020401,
        "name": "神奧的先驅",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "神奧",
            "cap": 0.3
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 18047809,
        "name": "對手中招後防禦特防↓９",
        "desc": "當以對手為對象的招式成功時，會降低對手的防禦或特防１階段，或是兩種皆會降低１階段。",
        "notes": "「防禦或特防，或是兩種皆會降低」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時兩種都降低。「以對手為對象的招式」也包括變化招式，但這組沒有以對手為對象的變化招式，不需要另外加變化招式的觸發。",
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
        ]
      },
      {
        "id": 12021802,
        "name": "暗影潛襲後招式計量槽增加２",
        "desc": "變成暗影潛襲狀態時，會幫自己增加２條招式計量槽。",
        "triggers": [
          {
            "on": "beforeMove",
            "moveId": 467,
            "do": [
              {
                "op": "gauge",
                "n": 2
              }
            ]
          }
        ],
        "notes": "「變成暗影潛襲狀態時」以 beforeMove（暗影潛襲攻擊之前）表示：暗影潛襲照使用者決定（2026-12-20）維持一個動作（不用引擎的等待攻擊機制），進入狀態和攻擊在同一個動作，被動先發動，所以暗影潛襲這一擊就吃得到（PoMaTools：進入狀態時發動，一段時間後才攻擊）。"
      },
      {
        "id": 17046101,
        "name": "暗影潛襲後下次效果絕佳威力提升",
        "desc": "變成暗影潛襲狀態時，會讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "beforeMove",
            "moveId": 467,
            "do": [
              {
                "op": "seNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「變成暗影潛襲狀態時」以 beforeMove（暗影潛襲攻擊之前）表示：暗影潛襲照使用者決定（2026-12-20）維持一個動作（不用引擎的等待攻擊機制），進入狀態和攻擊在同一個動作，被動先發動，所以暗影潛襲這一擊就吃得到（PoMaTools：進入狀態時發動，一段時間後才攻擊）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009120000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009120001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009120002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009120003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009120004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009120005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009120006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009120007,
        "x": 2, "y": 1, "z": -3,
        "energy": 4,
        "orbs": 48,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1009120008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009120009,
        "x": 3, "y": 1, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "暗影球：威力+4",
        "kind": "power",
        "moveId": 247,
        "value": 4
      },
      {
        "cell": 1009120010,
        "x": 2, "y": 2, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009120011,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "暗影球：威力+4",
        "kind": "power",
        "moveId": 247,
        "value": 4
      },
      {
        "cell": 1009120012,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "暗影球：威力+4",
        "kind": "power",
        "moveId": 247,
        "value": 4
      },
      {
        "cell": 1009120013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "暗影球：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 247,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 247,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009120014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "妖怪祈願：訓練家出招後特攻提升Ｇ４",
        "kind": "passive",
        "moveId": 19640,
        "effect": {
          "id": 18096204,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19640,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，有５０％的機率會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1009120015,
        "x": 3, "y": 3, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "暗影球：效果絕佳時威力提升１",
        "kind": "passive",
        "moveId": 247,
        "effect": {
          "id": 13010401,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "superEffective",
              "moveId": 247
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1009120016,
        "x": 2, "y": 4, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "暗影球：下降機率提升２",
        "kind": "passive",
        "moveId": 247,
        "effect": {
          "id": 22010302,
          "statDropChanceMultiplier": 3,
          "notes": "下降機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３），這是推測。只提高暗影球本身的追加效果：暗影球的特防−1 20% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1009120017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009120018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009120019,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009120020,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "暗影潛襲：威力+2",
        "kind": "power",
        "moveId": 467,
        "value": 2
      },
      {
        "cell": 1009120021,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "暗影潛襲：威力+2",
        "kind": "power",
        "moveId": 467,
        "value": 2
      },
      {
        "cell": 1009120022,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "暗影潛襲後招式計量槽增加１",
        "kind": "passive",
        "effect": {
          "id": 12021801,
          "triggers": [
            {
              "on": "beforeMove",
              "moveId": 467,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「變成暗影潛襲狀態時」以 beforeMove（暗影潛襲攻擊之前）表示：暗影潛襲照使用者決定（2026-12-20）維持一個動作（不用引擎的等待攻擊機制），進入狀態和攻擊在同一個動作，被動先發動，所以暗影潛襲這一擊就吃得到（PoMaTools：進入狀態時發動，一段時間後才攻擊）。"
        },
        "encoded": true,
        "desc": "變成暗影潛襲狀態時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009120023,
        "x": -3, "y": -1, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "效果絕佳時威力提升２",
        "kind": "passive",
        "effect": {
          "id": 13010402,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "superEffective"
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1009120024,
        "x": -1, "y": -2, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "特攻提升時拍組招式威力提升５",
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
          "notes": "特攻提升時拍組招式威力提升５：+50%（每階 10%），條件是自己的特攻階段大於 0。"
        },
        "encoded": true,
        "desc": "當自己的特攻提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1009120025,
        "x": -2, "y": -2, "z": 4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "拍組招式後快攻次數回復１",
        "kind": "passive",
        "effect": {
          "id": 16020201,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 467,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「有快攻效果的招式」只有暗影潛襲（467，Move 表 tags 含快攻 bit 4），回復 1 次。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己有快攻效果的招式的使用次數回復１次。"
      },
      {
        "cell": 1009120026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009120027,
        "x": 3, "y": -2, "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1009120028,
        "x": 2, "y": -2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009120029,
        "x": 1, "y": -2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "暗影潛襲：威力+2",
        "kind": "power",
        "moveId": 467,
        "value": 2
      },
      {
        "cell": 1009120030,
        "x": 3, "y": -3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "妖怪祈願：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 19640,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 19640,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009120031,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "妖怪祈願：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 19640,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 19640,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009120032,
        "x": 1, "y": -3, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "妖怪祈願：訓練家出招後攻擊提升Ｇ４",
        "kind": "passive",
        "moveId": 19640,
        "effect": {
          "id": 18098004,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19640,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，有５０％的機率會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1009120033,
        "x": 3, "y": -4, "z": 1,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "暗影潛襲：威力+2",
        "kind": "power",
        "moveId": 467,
        "value": 2
      },
      {
        "cell": 1009120034,
        "x": 2, "y": -4, "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "妖怪祈願：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19640,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 19640,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19640,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009120035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009120036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009120037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009120038,
        "x": -3, "y": 4, "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1009120039,
        "x": -2, "y": 4, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "暗影潛襲：威力+2",
        "kind": "power",
        "moveId": 467,
        "value": 2
      },
      {
        "cell": 1009120040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "暗影潛襲：威力+2",
        "kind": "power",
        "moveId": 467,
        "value": 2
      },
      {
        "cell": 1009120041,
        "x": -1, "y": 4, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "暗影潛襲：威力+2",
        "kind": "power",
        "moveId": 467,
        "value": 2
      },
      {
        "cell": 1009120042,
        "x": -2, "y": 5, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "開始調查！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10912,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 10912,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10912,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009120043,
        "x": -3, "y": 6, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "拍組招式後解除能力下降９",
        "kind": "passive",
        "effect": {
          "id": 18080309,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "clearDrops"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓自己被降低的能力回到初始狀態。"
      },
      {
        "cell": 1009120044,
        "x": -1, "y": 5, "z": -4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "妖怪領域時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17047001,
          "notes": "妖怪領域時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為妖怪領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1009120045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特防降幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16011601,
          "power": [
            {
              "scope": "sync",
              "stat": "spd",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "每降低 1 階對手特防，拍組招式威力 +16.7%，最多 +100%（引擎對這類被動的既有編碼）。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1009120046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "打破定律的世界之暗影潛襲：威力+25",
        "kind": "power",
        "moveId": 86500,
        "value": 25
      },
      {
        "cell": 1009120047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "打破定律的世界之暗影潛襲：威力+25",
        "kind": "power",
        "moveId": 86500,
        "value": 25
      },
      {
        "cell": 1009120048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "兩個世界交錯重疊的地方",
        "kind": "passive",
        "effect": {
          "id": 99035701,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "ghost",
                  "ex": false
                }
              ]
            },
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "ghost",
                  "ex": false
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "zone",
              "key": "ghost",
              "sec": 30
            }
          ],
          "notes": "PassiveSkillChild：19057401 首次攻擊時變成妖怪領域、19060701 首次拍組招式後變成妖怪領域、19029103 妖怪領域時間延長３（階級 ３ × 10 秒 = 30 秒）。"
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成妖怪領域。首次使出拍組招式時，會將領域變成妖怪領域。（妖怪領域會提高幽靈屬性的攻擊的威力。）領域變成妖怪領域的瞬間在場上時，會延長妖怪領域的持續時間。"
      },
      {
        "cell": 1009120049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "我方引發妖怪領域時物理／特殊增強(２)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17089009,
          "triggers": [
            {
              "on": "teamSetZone",
              "zoneType": "ghost",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 2
                },
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當我方使妖怪領域生效時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      }
    ],
    "luckyExclusive": [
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
        ]
      },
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
        "notes": "效果絕佳時拍組招式威力↑５ = 階級 5 × 10% = +50%。"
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
        ]
      },
      {
        "key": "ex18045902",
        "id": 18045902,
        "name": "上場時攻擊提升２",
        "desc": "上場時，會提高自己的攻擊２階段。",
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
      }
    ],
    "notes": [
      "Trainer 表 role 3、PoMaTools exRole 0：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role tech、exRole strikeP（exRole 0 是真實值，不是「沒有」）。",
      "拍組分類 master（Trainer 表 exclusivity 2；ScoutPickup 的 Scout 只有 includePairTypes = MasterFair；PoMaTools meta.exclusivity 999）。首次推出日期 2021-12-27 取自 PoMaTools 的 _startDate（1640584800000，UTC 06:00）；資料版本 brybry 2.75。",
      "暗影潛襲（Move 467，Move.tags 573444）是兩段式招式，照使用者決定（2026-12-20）維持一個動作，不算「暗影潛襲狀態」的等待（引擎有等待攻擊的機制，這裡不用），無法行動和閃避也不模擬，當作一次攻擊（和望羅（馴化師）＆騎拉帝納（起源形態）的暗影潛襲一樣）；「暗影潛襲後計量槽增加」「暗影潛襲後下次效果絕佳威力提升」（說明是「變成暗影潛襲狀態時」）在暗影潛襲攻擊之前發動，這一擊就吃得到效果絕佳威力提升（PoMaTools 的時機；PasioNavi 沒有確認）。",
      "被動「對手中招後防禦特防↓９」會隨機降低一項或兩項能力，依「隨機抽選的效果」設定（預設當作沒發生），當作最有利時兩種都降低。石盤「暗影球：下降機率提升２」依「等級＋1」約定編成 ×３（暗影球降低特防 20% → 60%），是推測。",
      "沒有模擬的石盤：妖怪領域時 HP 回復。「拍組招式後快攻次數回復１」回復暗影潛襲（Move 表 tags 含快攻）1 次。減傷（神奧的先驅）不影響輸出，未編碼。",
      "「依對手特防降幅拍組招式威力提升」每階 16.7%、最多 100% 的數字沿用其他拍組檔對同一格的寫法（赫普（冠軍）），遊戲表沒有直接給；「威力提升／效果絕佳／特攻提升時拍組招式威力提升」的百分比用階級 × 10%（FORMAT.md 的規則）。",
      "「招式後招式計量槽增加２」是 30% 機率、「招式後招式次數回復２」是 30% 機率、「訓練家出招後攻擊／特攻提升Ｇ４」是 50% 機率，都依「有機率的追加效果」設定表示。",
      "妖怪祈願（Move.user Pokemon、u3 = 2）是道具招式，編為 group item，石盤上掛在它上面的被動用 afterTrainer 觸發，使出時消耗 2 條計量槽。開始調查！是訓練家招式（afterTrainer）。",
      "「妖怪領域時間延長３」＝階級 ３ × 10 秒 = 30 秒（沿用其他拍組檔的寫法）。",
      "專屬幸運技能：「擊中要害時威力提升３／拍組招式效果絕佳時威力↑５／首次上場時拍組招式增強５」為塔專用潛能餅乾（itemId 540000000341，PotentialLot 707006 三選一）；「上場時攻擊提升２」為 itemId 540000000583（PotentialLot 708013）。沒有極巨化、超級進化或超覺醒資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
