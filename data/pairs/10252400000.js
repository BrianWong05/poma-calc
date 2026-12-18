/* 卡蕪（學院）＆噴火駝 — 來源：brybry 遊戲資料表（trainerId 10252400000，2026-12-14 取得，首次推出 2025-11-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10252400000",
    "releaseDate": "2025-11-14",
    "name": "卡蕪（學院）＆噴火駝",
    "short": "卡蕪（學院）",
    "mon": "噴火駝",
    "type": "ground",
    "weak": "water",
    "role": "strikeP",
    "rarity": 5,
    "category": "special",
    "exRole": "field",
    "tags": [
      "地面",
      "伽勒爾",
      "道館館主",
      "特別服裝",
      "帕希歐學院"
    ],
    "themeSkills": [
      {"tag": "地面", "type": "ground", "atk": 30},
      {"tag": "伽勒爾", "atk": 8},
      {"tag": "道館館主", "atk": 8},
      {"tag": "特別服裝", "atk": 9},
      {"tag": "帕希歐學院", "atk": 9}
    ],
    "stats": {
      "hp": [
        92,
        167,
        239,
        525,
        585,
        645,
        825
      ],
      "atk": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
      ],
      "def": [
        11,
        28,
        43,
        109,
        121,
        133,
        169
      ],
      "spa": [
        16,
        49,
        79,
        200,
        224,
        248,
        320
      ],
      "spd": [
        12,
        31,
        49,
        115,
        131,
        147,
        195
      ],
      "spe": [
        10,
        47,
        83,
        226,
        254,
        282,
        366
      ]
    },
    "moves": [
      {
        "id": 629,
        "name": "十萬馬力",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 106,
        "acc": 95,
        "gauge": 3,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 241,
        "name": "大晴天",
        "desc": "會將天氣變成日照強烈的狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ]
      },
      {
        "id": 6161,
        "name": "熱血沸騰之十萬馬力",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】自己的攻擊未處於提高狀態時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。使出此招式攻擊且自己的「大晴天」的剩餘次數為１以上時，會減少該使用次數１次並發揮下列所有效果。會將天氣變成日照強烈的狀態。提高自己的下次拍組招式威力增強２階段。",
        "group": "buddy",
        "type": "ground",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "alwaysCrit": true,
        "requiresRaisedStat": "atk",
        "onHit": [
          {
            "op": "spendUse",
            "moveId": 241,
            "effects": [
              {
                "op": "weather",
                "key": "sunny",
                "ex": false
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 2
              }
            ]
          }
        ],
        "notes": "開放條件「自己的攻擊處於提高狀態」、封印條件「未處於提高狀態」編碼為 requiresRaisedStat: atk；Move 標籤 SureHit：攻擊必定命中（引擎本來就當作命中）；「只要攻擊命中就必定會擊中要害」用 alwaysCrit 表示（對手有擊中要害無效被動時除外，未模擬）。「大晴天剩餘次數為１以上時，減少該使用次數１次並發揮效果」用 spendUse。"
      },
      {
        "id": 12524,
        "name": "勝負的關鍵！",
        "desc": "提高自己的攻擊４階段。提高自己的命中率１階段。提高自己的擊中要害率３階段。",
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
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 123500,
      "name": "傳授如何努力不懈之地面衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ground",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7011,
      "name": "極巨大地",
      "desc": "提高我方全體拍組的特防２階段。",
      "group": "max",
      "type": "ground",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "stat",
          "who": "allies",
          "stat": "spd",
          "n": 2
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「極巨大地」（物理，7011）、moveDynamax2Id 是「極巨防壁」（7039）、moveDynamax3Id 是「極巨大地」（7011）。max 取第 1 招，極巨防壁在 otherMax；極巨防壁（下次傷害防禦）效果未模擬。"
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
      }
    ],
    "passives": [
      {
        "id": 99035401,
        "name": "適合訓練的好天氣",
        "desc": "當天氣為日照強烈時，會讓自己的「十萬馬力」的威力變成２倍。當我方使天氣變成日照強烈時，會將領域變成大地領域。（大地領域會提高地面屬性的攻擊的威力。）",
        "power": [
          {
            "scope": "move",
            "value": 1,
            "moveId": 629,
            "cond": "sunny"
          }
        ],
        "triggers": [
          {
            "on": "teamSetWeather",
            "if": {
              "k": "setField",
              "key": "sunny"
            },
            "do": [
              {
                "op": "zone",
                "type": "ground",
                "ex": false
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：13084401、19060601。「日照強烈時十萬馬力威力變成２倍」依規則編成 +100%（value: 1，綁招式 629）；「當我方使天氣變成日照強烈時將領域變成大地領域」用 teamSetWeather＋setField（sunny）。"
      },
      {
        "id": 99035501,
        "name": "資深訓練家的用心",
        "desc": "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。使出拍組極巨化招式後，會幫自己的同步招式的使用次數回復１次。",
        "restoreFirstBuddy": true,
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 6161,
                "n": 1
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：13061101、16021001。「首次使出拍組招式時同步招式使用次數回復１次」用 restoreFirstBuddy（本組只有熱血沸騰之十萬馬力一個同步招式）；「使出拍組極巨化招式後同步招式使用次數回復１次」用 afterMax 回復 6161。"
      },
      {
        "id": 99035601,
        "name": "熾熱的豐緣太陽",
        "desc": "當天氣為日照強烈時，會提高拍組招式和拍組極巨化招式的威力。拍組極巨化招式的攻擊對象會變成全體。受到此被動技能效果影響的拍組極巨化招式的攻擊，即使對象為複數，威力也不會降低。使出拍組極巨化招式後，會幫自己的寶可夢的變化招式的使用次數回復２次。",
        "power": [
          {
            "scope": "syncAndMax",
            "value": 0.9,
            "cond": "sunny"
          }
        ],
        "maxTargetsAll": true,
        "maxHitsAllNoSpread": true,
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 241,
                "n": 2
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：16030909、23011401、16021102。「日照強烈時拍組招式和拍組極巨化招式威力提高」等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字，是估算）；極巨化招式變成全體且不分攤；「使出拍組極巨化招式後寶可夢的變化招式使用次數回復２次」只有大晴天，回復 2 次。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1025240000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025240001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025240002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025240003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025240004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025240005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025240006,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025240007,
        "x": 2, "y": 1, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025240008,
        "x": 3, "y": 1, "z": -4,
        "name": "冰凍無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1025240009,
        "x": 1, "y": 2, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025240010,
        "x": 2, "y": 2, "z": -4,
        "name": "十萬馬力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 629,
        "value": 3
      },
      {
        "cell": 1025240011,
        "x": 3, "y": 2, "z": -5,
        "name": "十萬馬力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 629,
        "value": 3
      },
      {
        "cell": 1025240012,
        "x": 1, "y": 3, "z": -4,
        "name": "十萬馬力：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 629,
        "value": 3
      },
      {
        "cell": 1025240013,
        "x": 2, "y": 3, "z": -5,
        "name": "十萬馬力：命中率+5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 629,
        "value": 5
      },
      {
        "cell": 1025240014,
        "x": 3, "y": 3, "z": -6,
        "name": "大地領域時ＨＰ回復1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17079301,
          "notes": "大地領域時寶可夢每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為大地領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1025240015,
        "x": 1, "y": 4, "z": -5,
        "name": "我方引發天氣／場地／領域時賦予物理增強(１)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17069209,
          "triggers": [
            {
              "on": "teamSetWeather",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            },
            {
              "on": "teamSetTerrain",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            },
            {
              "on": "teamSetZone",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當我方使天氣、場地或領域生效時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1025240016,
        "x": 2, "y": 4, "z": -6,
        "name": "大地領域時間延長3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19028203,
          "extends": [
            {
              "field": "zone",
              "key": "ground",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成大地領域的瞬間在場上時，會延長大地領域的持續時間。"
      },
      {
        "cell": 1025240017,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025240018,
        "x": -2, "y": -1, "z": 3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025240019,
        "x": -3, "y": -1, "z": 4,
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
        "cell": 1025240020,
        "x": -1, "y": -2, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025240021,
        "x": -2, "y": -2, "z": 4,
        "name": "十萬馬力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 629,
        "value": 3
      },
      {
        "cell": 1025240022,
        "x": -3, "y": -2, "z": 5,
        "name": "十萬馬力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 629,
        "value": 3
      },
      {
        "cell": 1025240023,
        "x": -1, "y": -3, "z": 4,
        "name": "十萬馬力：攻擊時賦予束縛4",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 629,
        "effect": {
          "id": 17061704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 629,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1025240024,
        "x": -2, "y": -3, "z": 5,
        "name": "十萬馬力：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 629,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 629,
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
        "cell": 1025240025,
        "x": -3, "y": -3, "z": 6,
        "name": "勝負的關鍵！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12524,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12524,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12524,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1025240026,
        "x": -1, "y": -4, "z": 5,
        "name": "勝負的關鍵！：招式後攻擊提升2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12524,
        "effect": {
          "id": 18045302,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12524,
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
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1025240027,
        "x": -2, "y": -4, "z": 6,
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
        "cell": 1025240028,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025240029,
        "x": 3, "y": -2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025240030,
        "x": 2, "y": -2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025240031,
        "x": 1, "y": -2, "z": 1,
        "name": "熱血沸騰之十萬馬力：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6161,
        "value": 4
      },
      {
        "cell": 1025240032,
        "x": 3, "y": -3, "z": 0,
        "name": "大晴天：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 241,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 241,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 241,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1025240033,
        "x": 2, "y": -3, "z": 1,
        "name": "熱血沸騰之十萬馬力：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6161,
        "value": 4
      },
      {
        "cell": 1025240034,
        "x": 1, "y": -3, "z": 2,
        "name": "晴天時招式計量槽加速2",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010202,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "sunny"
            }
          ],
          "notes": "晴天時招式計量槽累積 ×[1＋2×25%÷拍組數]（沿用其他拍組對同類被動的編碼：加速值 = 等級）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1025240035,
        "x": 3, "y": -4, "z": 1,
        "name": "極巨大地：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7011,
        "value": 100
      },
      {
        "cell": 1025240036,
        "x": 2, "y": -4, "z": 2,
        "name": "晴天時間延長3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19020803,
          "extends": [
            {
              "field": "weather",
              "key": "sunny",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。"
      },
      {
        "cell": 1025240037,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025240038,
        "x": -3, "y": 2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025240039,
        "x": -2, "y": 2, "z": 0,
        "name": "熱血沸騰之十萬馬力：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6161,
        "value": 4
      },
      {
        "cell": 1025240040,
        "x": -1, "y": 2, "z": -1,
        "name": "熱血沸騰之十萬馬力：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6161,
        "value": 4
      },
      {
        "cell": 1025240041,
        "x": -3, "y": 3, "z": 0,
        "name": "熱血沸騰之十萬馬力：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6161,
        "value": 4
      },
      {
        "cell": 1025240042,
        "x": -2, "y": 3, "z": -1,
        "name": "熱血沸騰之十萬馬力：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6161,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6161,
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
        "cell": 1025240043,
        "x": -1, "y": 3, "z": -2,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1025240044,
        "x": -3, "y": 4, "z": -1,
        "name": "攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18040709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1025240045,
        "x": -2, "y": 4, "z": -2,
        "name": "晴天時威力提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13011103,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "sunny"
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高招式的威力。"
      },
      {
        "cell": 1025240046,
        "x": 0, "y": 3, "z": -3,
        "name": "傳授如何努力不懈之地面衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 123500,
        "value": 25
      },
      {
        "cell": 1025240047,
        "x": 0, "y": -3, "z": 3,
        "name": "傳授如何努力不懈之地面衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 123500,
        "value": 25
      }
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
        "key": "arcLucky13010603"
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
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10252400000.json）核對：體系 strikeP、EX 體系 field、★5、格子 48 格；PoMaTools 標記有 EX 立繪（hasEX），EX 立繪只記在這裡。首次推出日期核對 PoMaTools 的 _startDate（1763100000000 = 2025-11-14T06:00:00Z）。",
      "遊戲資料沒有這組的超覺醒被動或超級進化；Move 表的 Trainer 沒有 EX 體系欄位，EX 體系以 PoMaTools 為準。有極巨化形態（MonsterVariation form 4），極巨化招式取「極巨大地」（提高我方全體拍組特防２階段），極巨防壁未模擬。拍組招式「傳授如何努力不懈之地面衝擊」沒有追加效果。",
      "「熱血沸騰之十萬馬力」開放條件（自己的攻擊提高）用 requiresRaisedStat: atk、必定擊中要害用 alwaysCrit；大晴天剩餘次數為１以上時才消耗次數並變成日照強烈、拍組招式增強２階段（spendUse）。這個招式說明裡的「提高自己的下次拍組招式威力增強２階段」編為 upNext sync。",
      "被動「適合訓練的好天氣」：日照強烈時十萬馬力威力變成２倍編成 +100%（綁招式 629）；我方使天氣變成日照強烈時變成大地領域。被動「熾熱的豐緣太陽」的 +90%（日照強烈時拍組／拍組極巨化招式）依通用規則階級 × 10%，遊戲資料沒有倍率數字，是估算。",
      "石盤「依攻擊升幅拍組招式↑」每階 +16.7%、上限 +100% 沿用其他拍組檔的寫法，是估算；「晴天時威力提升３」+30% 依通用規則階級 × 10%；「晴天時招式計量槽加速２」沿用其他拍組的編碼（加速值 = 等級）。「攻擊時賦予束縛４」（十萬馬力）「招式後招式計量槽增加３」「招式次數回復２」依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤未編碼：「大地領域時ＨＰ回復１」沒有公布回復量。「極巨大地：威力+100」已編碼為極巨大地的威力加成。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」（PotentialItem itemId 542000000022，名稱 540000000139，PotentialLot 707004，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
