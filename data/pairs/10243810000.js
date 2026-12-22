/* 小優（競技服）＆閃焰王牌 — 來源：brybry 2.75 遊戲資料表（trainerId 10243810000，初登場 v2.35.0） */
(function (root) {
  const PAIR = {
    "id": "10243810000",
    "releaseDate": "2023-08-02",
    "name": "小優（競技服）＆閃焰王牌",
    "short": "小優（競技服）",
    "mon": "閃焰王牌",
    "type": "fire",
    "weak": "ground",
    "role": "tech",
    "rarity": 5,
    "exRole": "support",
    "tags": [
      "火",
      "伽勒爾",
      "主角",
      "鬥志昂揚",
      "伽勒爾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "hp": 24,
        "atk": 24,
        "type": "fire"
      },
      {
        "tag": "伽勒爾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "鬥志昂揚",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "伽勒爾的冒險",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        96,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        21,
        69,
        114,
        290,
        330,
        370,
        490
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
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spe": [
        14,
        57,
        96,
        261,
        297,
        333,
        441
      ]
    },
    "moves": [
      {
        "id": 780,
        "name": "火焰球",
        "desc": "解除自己的冰凍狀態。有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 172,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "thawsUser": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 340,
        "name": "彈跳",
        "desc": "變成彈跳狀態。變成彈跳狀態一段時間後，將會解除彈跳狀態並且攻擊對手。有３０％的機率會讓對手陷入麻痺狀態。在彈跳狀態時，無法做出其他行動。在彈跳狀態時，對手絕大多數的招式不會命中。在彈跳狀態時，若受到拍組招式或拍組極巨化招式攻擊，將會解除彈跳狀態。",
        "group": "move",
        "type": "flying",
        "cat": "phys",
        "power": 182,
        "acc": 85,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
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
        "id": 136,
        "name": "飛膝踢",
        "desc": "在攻擊失敗時，會受到自己最大ＨＰ的５０％的傷害。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 135,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onMiss": [
          {
            "op": "loseMaxHp",
            "percent": 50
          }
        ]
      },
      {
        "id": 12437,
        "name": "比賽開始！",
        "desc": "提高自己的攻擊４階段。提高自己的閃避率１階段。提高自己的擊中要害率３階段。",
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
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 1,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3,
            "chance": 1
          }
        ]
      }
    ],
    "forms": {
      "fire": {},
      "flying": {
        "sync": {
          "id": 98900,
          "name": "用華麗招式進攻之飛行衝擊",
          "desc": "當對手的屬性抵抗降低時，威力會提高。",
          "group": "sync",
          "type": "flying",
          "cat": "phys",
          "power": 200,
          "acc": 0,
          "gauge": 0,
          "uses": 0,
          "target": "opp1",
          "powerIf": [
            {
              "cond": {
                "k": "targetRebuff"
              },
              "mult": 2,
              "label": "對手屬性抵抗降低"
            }
          ]
        },
        "passives": {
          "13015902": {
            "id": 99010501,
            "name": "傷害貫通攻擊",
            "desc": "攻擊時將會發揮下列所有效果。無視對手可減輕傷害的被動技能。無視對手可避免被攻擊擊中要害的被動技能。無視對手的挺住狀態。",
            "ignoreFoePassiveDR": true,
            "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR 表示：引擎裡對手的減傷被動只有道館夏伯第 3 輪起的「晴天時攻擊招式威力↓５」（只影響寶可夢招式），這個型態的寶可夢招式不受它影響。對手場地的減輕物理／特殊傷害是場地效果、不是被動，照算。對手避免被擊中要害的被動、挺住狀態引擎不模擬，這兩部分未編碼。"
          },
          "16014805": {
            "id": 15013009,
            "name": "快攻招式後計數加速２次９",
            "desc": "當使出有快攻效果的招式時，會讓發動拍組招式所需的行動數減少２次。",
            "triggers": [
              {
                "on": "afterMove",
                "moveId": 340,
                "do": [
                  {
                    "op": "syncCd",
                    "n": -2
                  }
                ]
              }
            ],
            "notes": "「快攻招式」是 Move 標籤 QuickMove，這組只有彈跳（340），所以用 moveId 340 限定。減少次數 2 取自 MoveAndPassiveSkillDigit 15013009。"
          }
        }
      },
      "fighting": {
        "sync": {
          "id": 99000,
          "name": "奪下勝利之格鬥衝擊",
          "desc": "當對手的屬性抵抗降低時，威力會提高。",
          "group": "sync",
          "type": "fighting",
          "cat": "phys",
          "power": 200,
          "acc": 0,
          "gauge": 0,
          "uses": 0,
          "target": "opp1",
          "powerIf": [
            {
              "cond": {
                "k": "targetRebuff"
              },
              "mult": 2,
              "label": "對手屬性抵抗降低"
            }
          ]
        },
        "passives": {
          "13015902": {
            "id": 13030101,
            "name": "必中化",
            "desc": "招式必定會命中。",
            "sureHit": true
          },
          "16014805": {
            "id": 11013609,
            "name": "攻擊時ＨＰ中回復９",
            "desc": "使出招式攻擊成功時，會回復自己的ＨＰ。",
            "notes": "遊戲資料沒有給回復量，未編碼。"
          }
        }
      }
    },
    "sync": {
      "id": 98800,
      "name": "立志成為隊上王牌之火之衝擊",
      "desc": "當對手的屬性抵抗降低時，威力會提高。",
      "group": "sync",
      "type": "fire",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "targetRebuff"
          },
          "mult": 2,
          "label": "對手屬性抵抗降低"
        }
      ]
    },
    "max": {
      "id": 7050,
      "name": "超極巨破陣火球",
      "desc": "無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。",
      "ignoreFoePassiveDR": true,
      "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（極巨化招式本來就不受道館夏伯「晴天時攻擊招式威力↓５」影響，目前沒有作用，只為資料一致）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。",
      "group": "max",
      "type": "fire",
      "cat": "phys",
      "power": 450,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "otherMax": [
      {
        "id": 7007,
        "name": "極巨飛衝",
        "desc": "提高我方全體拍組的速度２階段。",
        "group": "max",
        "type": "flying",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 2
          }
        ]
      },
      {
        "id": 7005,
        "name": "極巨拳鬥",
        "desc": "提高我方全體拍組的攻擊２階段。",
        "group": "max",
        "type": "fighting",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 99012401,
        "name": "帕希歐的王牌",
        "desc": "使出拍組極巨化招式後，會降低對手的屬性抵抗２階段。降低的屬性抵抗與使出的拍組極巨化招式的屬性相同。當使出「極巨飛衝」後，會讓自己的拍組招式和部分被動技能變化成其他內容。當使出「極巨拳鬥」後，會讓自己的拍組招式和部分被動技能變化成其他內容。",
        "triggers": [
          {
            "on": "afterMax",
            "moveId": 7050,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "fire",
                "n": -2
              }
            ]
          },
          {
            "on": "afterMax",
            "moveId": 7007,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "flying",
                "n": -2
              }
            ]
          },
          {
            "on": "afterMax",
            "moveId": 7005,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "fighting",
                "n": -2
              }
            ]
          },
          {
            "on": "afterMax",
            "moveId": 7007,
            "do": [
              {
                "op": "form",
                "form": "flying"
              }
            ]
          },
          {
            "on": "afterMax",
            "moveId": 7005,
            "do": [
              {
                "op": "form",
                "form": "fighting"
              }
            ]
          }
        ],
        "notes": "「使出拍組極巨化招式後，降低對手和該招式同屬性的屬性抵抗２階段」：三個極巨化招式各一個 trigger（超極巨破陣火球火、極巨飛衝飛行、極巨拳鬥格鬥），降低被打中的對手該屬性的抵抗。使出極巨飛衝後換成飛行型態、極巨拳鬥後換成格鬥型態（見 forms 和拍組備註）。"
      },
      {
        "id": 13015902,
        "name": "寶可夢招式計量槽消耗量減少２",
        "desc": "使出寶可夢招式時，會減少使用２條招式計量槽。",
        "gaugeCostDown": 2
      },
      {
        "id": 16014805,
        "name": "攻擊提升時拍組招式威力提升５",
        "desc": "當自己的攻擊提高時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": {
              "k": "selfStatUp",
              "stat": "atk"
            }
          }
        ],
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。"
      }
    ],
    "saPassive": {
      "id": 32010701,
      "name": "滿溢迸發的火辣熱情",
      "desc": "當自己的攻擊提高時，會提高拍組極巨化招式的威力。當使出「超極巨破陣火球」後，會將天氣變成日照強烈的狀態。當使出「極巨飛衝」後，會將領域變成藍天領域。（藍天領域會提高飛行屬性的攻擊的威力。）當使出「極巨拳鬥」後，會將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）",
      "power": [
        {
          "scope": "max",
          "value": 0.5,
          "cond": {
            "k": "selfStatUp",
            "stat": "atk"
          }
        }
      ],
      "triggers": [
        {
          "on": "afterMax",
          "moveId": 7050,
          "do": [
            {
              "op": "weather",
              "key": "sunny",
              "ex": false
            }
          ]
        },
        {
          "on": "afterMax",
          "moveId": 7007,
          "do": [
            {
              "op": "zone",
              "type": "flying",
              "ex": false
            }
          ]
        },
        {
          "on": "afterMax",
          "moveId": 7005,
          "do": [
            {
              "op": "zone",
              "type": "fighting",
              "ex": false
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：16015405 攻擊提升時拍組極巨化招式威力提升５（等級 × 10% = +50%）、19050201 超極巨破陣火球後變成晴天。19050401 極巨飛衝後變成藍天領域、19050301 極巨拳鬥後變成拳頭領域：各用 afterMax 加 moveId。"
    },
    "grid": [
      {
        "cell": 1024381000,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1024381001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024381002,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1024381003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024381004,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1024381005,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1024381006,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "效果絕佳時威力提升１",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "superEffective"
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1024381007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "拍組招式瞄準要害１",
        "effect": {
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
        "cell": 1024381008,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "攻擊時防禦下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1024381009,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時命中率提升１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的命中率１階段。"
      },
      {
        "cell": 1024381010,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "攻擊時速度提升Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1024381011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "無傷時寶可夢招式及拍組招式傷害↓５",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿時，會減輕受到招式或拍組招式攻擊時的傷害。"
      },
      {
        "cell": 1024381012,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1024381013,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1024381014,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 780,
        "value": 3,
        "name": "火焰球：威力+3"
      },
      {
        "cell": 1024381015,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 780,
        "value": 3,
        "name": "火焰球：威力+3"
      },
      {
        "cell": 1024381016,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 780,
        "value": 3,
        "name": "火焰球：威力+3"
      },
      {
        "cell": 1024381017,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "moveId": 780,
        "kind": "passive",
        "name": "火焰球：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 780,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024381018,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 780,
        "value": 5,
        "name": "火焰球：命中率+5"
      },
      {
        "cell": 1024381019,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 780,
        "kind": "passive",
        "name": "火焰球：異常機率提升２",
        "effect": {
          "statusChanceMultiplier": 3,
          "statusFamily": "abnormal",
          "notes": "異常機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×3，火焰球的灼傷 10% 變 30%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1024381020,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024381021,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手灼傷時威力提升１",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1024381022,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組極巨化招式後下次效果絕佳威力↑",
        "effect": {
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1024381023,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024381024,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 340,
        "value": 3,
        "name": "彈跳：威力+3"
      },
      {
        "cell": 1024381025,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 340,
        "value": 3,
        "name": "彈跳：威力+3"
      },
      {
        "cell": 1024381026,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 340,
        "value": 10,
        "name": "彈跳：命中率+10"
      },
      {
        "cell": 1024381027,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 340,
        "value": 3,
        "name": "彈跳：威力+3"
      },
      {
        "cell": 1024381028,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "moveId": 340,
        "kind": "passive",
        "name": "彈跳：效果絕佳時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "superEffective",
              "moveId": 340
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1024381029,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手失敗時閃避率提升９",
        "effect": {
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1024381030,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後快攻次數回復３",
        "effect": {
          "id": 16020203,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 340,
                  "n": 3
                }
              ]
            }
          ],
          "notes": "「有快攻效果的招式」只有彈跳（340，Move 表 tags 含快攻 bit 4），回復 3 次。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己有快攻效果的招式的使用次數回復３次。"
      },
      {
        "cell": 1024381031,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98900,
        "value": 50,
        "name": "用華麗招式進攻之飛行衝擊：威力+50"
      },
      {
        "cell": 1024381032,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1024381033,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 136,
        "value": 3,
        "name": "飛膝踢：威力+3"
      },
      {
        "cell": 1024381034,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 136,
        "value": 3,
        "name": "飛膝踢：威力+3"
      },
      {
        "cell": 1024381035,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 136,
        "value": 3,
        "name": "飛膝踢：威力+3"
      },
      {
        "cell": 1024381036,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 136,
        "kind": "passive",
        "name": "飛膝踢：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 136,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024381037,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1024381038,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後下次傷害防禦",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1024381039,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "危機時威力提升３",
        "effect": {
          "power": [{ "scope": "move", "value": 0.3, "cond": "pinch" }]
        },
        "encoded": true,
        "desc": "在陷入危機時，會提高招式的威力。"
      },
      {
        "cell": 1024381040,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 99000,
        "value": 50,
        "name": "奪下勝利之格鬥衝擊：威力+50"
      },
      {
        "cell": 1024381041,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1024381042,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "速度下降無效",
        "effect": {
          "statImmune": [
            "spe"
          ]
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1024381043,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1024381044,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024381045,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1024381046,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024381047,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "moveId": 12437,
        "kind": "passive",
        "name": "比賽開始！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12437,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12437,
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
        "cell": 1024381048,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "拍組極巨化招式後附帶回復",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組極巨化招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1024381049,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 12437,
        "kind": "passive",
        "name": "比賽開始！：招式後命中率提升１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12437,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的命中率１階段。"
      },
      {
        "cell": 1024381050,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組極巨化招式後攻擊提升２",
        "effect": {
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1024381051,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手失敗時賦予物理增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1024381052,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98800,
        "value": 50,
        "name": "立志成為隊上王牌之火之衝擊：威力+50"
      },
      {
        "cell": 1024381053,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組極巨化招式效果絕佳時威力提升５",
        "effect": {
          "power": [{ "scope": "max", "value": 0.5, "cond": "superEffective" }]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組極巨化招式的威力。"
      }
    ],
    "luckyExclusive": [
      {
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。",
        "key": "arcLucky16010305"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 5,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17085605"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "極巨化：max 是超極巨破陣火球，極巨飛衝、極巨拳鬥在 otherMax。",
      "型態（遊戲表 MonsterVariation form 2，說明沒有寫型態名稱）：開場是火屬性。使出極巨飛衝後換成飛行型態（formId 80010）：拍組招式變成 98900「用華麗招式進攻之飛行衝擊」，被動「寶可夢招式計量槽消耗量減少２」「攻擊提升時拍組招式威力提升５」換成「傷害貫通攻擊」「快攻招式後計數加速２次９」。使出極巨拳鬥後換成格鬥型態（formId 80011）：拍組招式變成 99000「奪下勝利之格鬥衝擊」，同兩個被動換成「必中化」「攻擊時ＨＰ中回復９」（回復量沒有資料，未編碼）。兩招拍組招式都是物理、威力 200、對手屬性抵抗降低時威力 ×2，和火屬性的一樣。遊戲裡極巨化期間能不能接著用另一個極巨化招式、型態會不會再換，沒有確認；計算頁硬排第二次極巨化時，引擎會警告「這對拍組本場已經極巨化過了」但照樣執行，所以極巨飛衝之後再排極巨拳鬥會換成格鬥型態。能力值倍率都是 100%。寶可夢自己的屬性也會變，引擎只在太晶化和 6★EX 複合型用到拍組屬性，這組都沒有，未模擬。"
    ],
    "category": "pokefair"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
