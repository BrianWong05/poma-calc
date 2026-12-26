/* 卡蕪＆焚焰蚣 — 來源：brybry 遊戲資料表（trainerId 10252000000，2026-12-14 取得，首次推出 2024-06-16）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10252000000",
    "releaseDate": "2024-06-16",
    "name": "卡蕪＆焚焰蚣",
    "short": "卡蕪（焚焰蚣）",
    "mon": "焚焰蚣",
    "type": "fire",
    "weak": "rock",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "strikeP",
    "tags": [
      "火",
      "伽勒爾",
      "道館館主",
      "鬥志昂揚",
      "老手"
    ],
    "themeSkills": [
      {"tag": "火", "hp": 60},
      {"tag": "伽勒爾", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "鬥志昂揚", "hp": 15},
      {"tag": "老手", "hp": 15}
    ],
    "stats": {
      "hp": [
        101,
        177,
        249,
        535,
        595,
        655,
        835
      ],
      "atk": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        17,
        57,
        93,
        236,
        268,
        300,
        396
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        17,
        57,
        93,
        236,
        268,
        300,
        396
      ],
      "spe": [
        11,
        48,
        84,
        227,
        255,
        283,
        367
      ]
    },
    "moves": [
      {
        "id": 52,
        "name": "火花",
        "desc": "有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 17,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "burn",
            "chance": 0.1
          }
        ],
        "notes": "10% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 182,
        "name": "守住",
        "desc": "讓自己變成下次傷害防禦狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "self",
        "notes": "「讓自己變成下次傷害防禦狀態」只影響我方受到的傷害，引擎沒有追蹤下次傷害防禦狀態，未編碼。"
      },
      {
        "id": 6065,
        "name": "烈火之火焰輪",
        "desc": "【開放條件】對手的場地上有陷入束縛狀態的寶可夢時【封印條件】對手的場地上變為沒有陷入束縛狀態的寶可夢時解除自己的冰凍狀態。有１０％的機率會讓對手陷入灼傷狀態。當對手陷入灼傷狀態時，會回復我方全體拍組的ＨＰ。當對手陷入束縛狀態時，會回復我方全體拍組的ＨＰ。",
        "group": "buddy",
        "type": "fire",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "thawsUser": true,
        "requires": {
          "k": "enemyStatus",
          "kind": "trap"
        },
        "requiresLabel": "對手的場地上有陷入束縛狀態的寶可夢時",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "burn",
            "chance": 0.1
          }
        ],
        "notes": "開放條件「對手的場地上有陷入束縛狀態的寶可夢時」、封印條件「對手的場地上變為沒有陷入束縛狀態的寶可夢時」以 requires（enemyStatus trap）表示：場上有對手陷入束縛才能使出。「解除自己的冰凍狀態」以 thawsUser 表示。10% 機率灼傷依「有機率的追加效果」設定（預設當作沒發生）。「當對手陷入灼傷／束縛狀態時回復我方全體拍組的ＨＰ」只影響我方 HP，不影響輸出，未編碼。"
      },
      {
        "id": 12520,
        "name": "點燃腦細胞！",
        "desc": "提高我方全體拍組的防禦和特防２階段。提高自己的火屬性抵抗１階段。",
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
            "who": "allies",
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          },
          {
            "op": "resistance",
            "type": "fire",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 107700,
      "name": "烈焰不熄的男子漢之火之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fire",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7053,
      "name": "超極巨百火焚野",
      "desc": "讓對手全體拍組陷入束縛狀態。",
      "group": "max",
      "type": "fire",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "status",
          "who": "opps",
          "kind": "trap"
        }
      ],
      "notes": "MonsterVariation form 4（極巨化）：moveDynamax1Id 是「超極巨百火焚野」（火、特殊，7053，讓對手全體拍組陷入束縛狀態）、moveDynamax2Id 是「極巨防壁」（一般、變化，7039，讓我方變成下次傷害防禦狀態）、moveDynamax3Id 是「超極巨百火焚野」（火、物理，7052，效果相同）。max 取第 1 招，第 2、3 招在 otherMax；第 2 招只影響我方生存，效果未編碼。"
    },
    "otherMax": [
      {
        "id": 7039,
        "name": "極巨防壁",
        "desc": "讓我方變成下次傷害防禦狀態。",
        "group": "max",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "ally1",
        "notes": "「讓我方變成下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
      },
      {
        "id": 7052,
        "name": "超極巨百火焚野",
        "desc": "讓對手全體拍組陷入束縛狀態。",
        "group": "max",
        "type": "fire",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "opps",
            "kind": "trap"
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 18115104,
        "name": "拍組極巨化招式後攻擊特攻提升Ｇ４",
        "desc": "使出拍組極巨化招式後，會提高我方全體拍組的攻擊和特攻４階段。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "atk",
                "n": 4
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spa",
                "n": 4
              }
            ]
          }
        ]
      },
      {
        "id": 18115203,
        "name": "寶可夢首次使出變化招式時擊中要害率提升Ｇ３",
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的擊中要害率３階段。",
        "triggers": [
          {
            "on": "afterMove",
            "firstForTrigger": true,
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 3
              }
            ]
          }
        ],
        "notes": "「寶可夢首次使出變化招式時」以 afterMove + cat status + firstForTrigger 表示（只有守住會觸發，點燃腦細胞！是訓練家招式，不觸發 afterMove）。"
      },
      {
        "id": 17049609,
        "name": "被攻擊時賦予對手灼傷９",
        "desc": "受到招式攻擊時，會讓剛才來攻擊自己的對手陷入灼傷狀態。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "burn"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32011501,
      "name": "烈焰不熄的男子漢",
      "desc": "當攻擊對象陷入束縛狀態時，會提高我方全體拍組的拍組招式的威力。使出拍組極巨化招式後，會將天氣變成日照強烈的狀態。天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。",
      "power": [
        {
          "scope": "sync",
          "value": 0.3,
          "cond": {
            "k": "targetStatusKind",
            "kind": "trap"
          },
          "who": "allies"
        }
      ],
      "triggers": [
        {
          "on": "afterMax",
          "do": [
            {
              "op": "weather",
              "key": "sunny",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "weather",
          "key": "sunny",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：16018303 對手束縛時拍組招式↑Ｇ３（等級 3 → 我方全體拍組招式威力 +30%，官方效果資料 16018303，條件「攻擊對象陷入束縛狀態」以 targetStatusKind trap 表示）、19050501 拍組極巨化招式後變成晴天、19020803 晴天時間延長３（延長 3×10 = 30 秒，沿用其他拍組檔的 extends 編碼）。"
    },
    "grid": [
      {
        "cell": 1025200000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025200001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025200002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025200003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025200004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025200005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025200006,
        "x": 0, "y": 2, "z": -2,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010101,
          "immune": [
            "poison",
            "toxic"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1025200007,
        "x": 0, "y": 4, "z": -4,
        "name": "攻擊時攻擊下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
          "notes": "說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1025200008,
        "x": -2, "y": 5, "z": -3,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 11010104,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 40
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1025200009,
        "x": 0, "y": -2, "z": 2,
        "name": "冰凍無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010401,
          "immune": [
            "freeze"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入冰凍狀態。"
      },
      {
        "cell": 1025200010,
        "x": 0, "y": -4, "z": 4,
        "name": "拍組招式及拍組極巨化招式後賦予物理增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17062509,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            },
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式或拍組極巨化招式後，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1025200011,
        "x": -2, "y": -3, "z": 5,
        "name": "拍組極巨化招式後計數加速２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 15011702,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1025200012,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025200013,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025200014,
        "x": 1, "y": 2, "z": -3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025200015,
        "x": 3, "y": 1, "z": -4,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1025200016,
        "x": 2, "y": 2, "z": -4,
        "name": "火花：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 52,
        "value": 4
      },
      {
        "cell": 1025200017,
        "x": 1, "y": 3, "z": -4,
        "name": "火花：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 52,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 52,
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
        "cell": 1025200018,
        "x": 3, "y": 2, "z": -5,
        "name": "火花：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 52,
        "value": 4
      },
      {
        "cell": 1025200019,
        "x": 2, "y": 3, "z": -5,
        "name": "對手灼傷傷害提升２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050102,
          "notes": "增加對手受到的灼傷傷害：灼傷的持續傷害不影響輸出（引擎不計持續傷害），未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的灼傷傷害。"
      },
      {
        "cell": 1025200020,
        "x": 1, "y": 4, "z": -5,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18020901,
          "statImmune": [
            "atk",
            "def",
            "spa",
            "spd",
            "spe",
            "acc",
            "eva",
            "crit"
          ]
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1025200021,
        "x": 3, "y": 3, "z": -6,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1025200022,
        "x": 2, "y": 4, "z": -6,
        "name": "寶可夢出招後攻擊↑Ｇ９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18043009,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「在寶可夢使出招式時」只有寶可夢的招式（含變化招式）會觸發，訓練家招式（點燃腦細胞！）不觸發。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1025200023,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025200024,
        "x": -3, "y": 0, "z": 3,
        "name": "烈火之火焰輪：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6065,
        "value": 3
      },
      {
        "cell": 1025200025,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025200026,
        "x": -2, "y": -1, "z": 3,
        "name": "烈火之火焰輪：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6065,
        "value": 3
      },
      {
        "cell": 1025200027,
        "x": -3, "y": -1, "z": 4,
        "name": "晴天時攻擊招式威力↓２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13021302,
          "notes": "日照強烈時減輕受到招式攻擊時的傷害：只影響我方受傷，未模擬（石盤名稱寫「攻擊招式威力↓２」，說明是減傷）。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1025200028,
        "x": -1, "y": -2, "z": 3,
        "name": "烈火之火焰輪：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6065,
        "value": 3
      },
      {
        "cell": 1025200029,
        "x": -2, "y": -2, "z": 4,
        "name": "點燃腦細胞！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12520,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12520,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12520,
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
        "cell": 1025200030,
        "x": -3, "y": -2, "z": 5,
        "name": "點燃腦細胞！：招式後附帶回復Ｇ",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12520,
        "effect": {
          "id": 17043001,
          "notes": "招式成功時讓我方全體變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1025200031,
        "x": -1, "y": -3, "z": 4,
        "name": "首次上場時物理增強Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17071301,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1025200032,
        "x": 1, "y": -2, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025200033,
        "x": 2, "y": -3, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025200034,
        "x": 1, "y": -3, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025200035,
        "x": 3, "y": -4, "z": 1,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010901,
          "immune": [
            "trap"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1025200036,
        "x": 2, "y": -4, "z": 2,
        "name": "烈火之火焰輪：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6065,
        "value": 3
      },
      {
        "cell": 1025200037,
        "x": 1, "y": -4, "z": 3,
        "name": "烈火之火焰輪：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6065,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6065,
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
        "cell": 1025200038,
        "x": 3, "y": -5, "z": 2,
        "name": "烈火之火焰輪：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6065,
        "value": 3
      },
      {
        "cell": 1025200039,
        "x": 2, "y": -5, "z": 3,
        "name": "對手束縛傷害增加２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050202,
          "notes": "增加對手受到的束縛傷害：束縛的持續傷害不影響輸出（引擎不計持續傷害），未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的束縛傷害。"
      },
      {
        "cell": 1025200040,
        "x": 1, "y": -5, "z": 4,
        "name": "首次拍組招式後下次效果絕佳威力↑Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17062801,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "seNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1025200041,
        "x": 3, "y": -6, "z": 3,
        "name": "拍組極巨化招式效果絕佳時威力提升３",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16014603,
          "power": [
            {
              "scope": "max",
              "value": 0.3,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 3 → 拍組極巨化招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組極巨化招式的威力。"
      },
      {
        "cell": 1025200042,
        "x": 2, "y": -6, "z": 4,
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
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010601），攻擊 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1025200043,
        "x": -2, "y": 2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025200044,
        "x": -1, "y": 2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025200045,
        "x": -3, "y": 3, "z": 0,
        "name": "火花：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 52,
        "value": 4
      },
      {
        "cell": 1025200046,
        "x": -2, "y": 3, "z": -1,
        "name": "火花：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 52,
        "value": 4
      },
      {
        "cell": 1025200047,
        "x": -1, "y": 3, "z": -2,
        "name": "火花：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 52,
        "value": 4
      },
      {
        "cell": 1025200048,
        "x": -3, "y": 4, "z": -1,
        "name": "晴天時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "日照強烈時寶可夢每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1025200049,
        "x": -2, "y": 4, "z": -2,
        "name": "守住：招式後招式計量槽增加９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025200050,
        "x": -1, "y": 4, "z": -3,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "「首次使出拍組招式時，讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1025200051,
        "x": -3, "y": 5, "z": -2,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1025200052,
        "x": 0, "y": 3, "z": -3,
        "name": "烈焰不熄的男子漢之火之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 107700,
        "value": 25
      },
      {
        "cell": 1025200053,
        "x": 0, "y": -3, "z": 3,
        "name": "烈焰不熄的男子漢之火之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 107700,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 24012101,
        "name": "火屬性防守Ｇ",
        "desc": "可減輕我方受到火屬性招式攻擊時的傷害。",
        "key": "ex24012101",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "notes": "卡蕪專用潛能餅乾１（itemId 540000000049）。"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "ex11011109",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000496，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "ex17087201",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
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
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000496，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "ex17087303",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000496，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-06-16 核對 PoMaTools 的 _startDate（2024-06-16T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 strikeP（2024-06-16 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "名稱依 monsterNameId 2008510000 取 lsd monster_name「焚焰蚣」，formId 0 沒有形態名。主題技能數值逐組從 TeamSkillEffect／TeamSkillGrowth 查：火 HP +60、其餘主題 HP +13／+15（沒有攻擊或速度加成），與 PoMaTools 一致。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式「超極巨百火焚野」（moveDynamax1Id 7053，讓對手全體拍組陷入束縛狀態）；引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。第 2 招「極巨防壁」（7039）、第 3 招同名物理版（7052）在 otherMax；極巨防壁的下次傷害防禦未編碼。",
      "烈火之火焰輪（6065）開放條件「對手的場地上有陷入束縛狀態的寶可夢時」以 requires（enemyStatus trap）表示；解除自己的冰凍狀態以 thawsUser 表示；回復我方全體 HP 的效果只影響我方 HP，未編碼。守住的下次傷害防禦未編碼。",
      "點燃腦細胞！的「提高自己的火屬性抵抗１階段」以 resistance 效果表示（引擎只拿它算「依屬性抵抗」類威力，本組沒有這種招式，不影響傷害）。",
      "超覺醒被動「烈焰不熄的男子漢」（TrainerSpecialAwaking 32011501，2024-10-31 開放，超覺醒 5 解鎖）：對手束縛時我方全體拍組招式威力 +30%（依官方效果資料）、拍組極巨化招式後天氣變成晴天並延長 30 秒。",
      "石盤有機率的效果（火花招式計量槽增加３ 40%、招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；「攻擊時攻擊下降９」說明沒有機率，編成 100%。「依攻擊升幅拍組招式↑」依官方效果資料 16010601 逐階計算。",
      "未編碼：石盤「晴天時ＨＰ回復１」「點燃腦細胞！：招式後附帶回復Ｇ」「首次拍組招式後下次傷害防禦」只影響我方 HP 或生存；「晴天時攻擊招式威力↓２」「擊中要害無效」「火屬性防守Ｇ」只影響我方受到的傷害；「對手灼傷傷害提升２」「對手束縛傷害增加２」是持續傷害，引擎不計。「中毒無效／冰凍無效／灼傷無效／束縛無效」用 immune、「全種類下降無效」用 statImmune 表示。",
      "專屬幸運技能：卡蕪專用潛能餅乾１（itemId 540000000049，PotentialLot 60065）「火屬性防守Ｇ」未編碼；塔專用潛能餅乾（itemId 540000000496，PotentialLot 707005）三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
