/* 美極套裝可爾妮＆瑪夏多 — 來源：brybry 遊戲資料表（trainerId 10012100000，2026-12-14 取得，首次推出 2022-07-16）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10012100000",
    "releaseDate": "2022-07-16",
    "name": "美極套裝可爾妮＆瑪夏多",
    "short": "美極套裝可爾妮",
    "mon": "瑪夏多",
    "type": "ghost",
    "weak": "fairy",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "幽靈",
      "卡洛斯",
      "美極套裝",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "幽靈", "type": "ghost", "hp": 24, "atk": 24},
      {"tag": "卡洛斯", "hp": 7, "atk": 4},
      {"tag": "美極套裝", "hp": 8, "atk": 5},
      {"tag": "鬥志昂揚", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        97,
        173,
        245,
        531,
        591,
        651,
        831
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
        13,
        39,
        63,
        162,
        182,
        202,
        262
      ],
      "spa": [
        14,
        58,
        100,
        265,
        301,
        337,
        445
      ],
      "spd": [
        13,
        39,
        63,
        162,
        182,
        202,
        262
      ],
      "spe": [
        25,
        75,
        123,
        310,
        350,
        390,
        510
      ]
    },
    "moves": [
      {
        "id": 672,
        "name": "暗影偷盜",
        "desc": "當對手的能力處於提高狀態時，會讓自己的能力也同等提高，並讓對手的能力回到初始狀態後攻擊。",
        "group": "move",
        "type": "ghost",
        "cat": "phys",
        "power": 85,
        "acc": 100,
        "gauge": 2,
        "uses": 3,
        "target": "opp1",
        "beforeHit": [
          {
            "op": "stealRaises",
            "who": "hitTargets"
          }
        ],
        "notes": "「…並讓對手的能力回到初始狀態後攻擊」：stealRaises 放在 beforeHit，在傷害之前發揮，奪來的能力這一招就算得到；沒命中的對手不算。"
      },
      {
        "id": 19083,
        "name": "要害攻擊Ｇ＋",
        "desc": "提高我方全體拍組的擊中要害率２階段。",
        "group": "item",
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
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 325,
        "name": "暗影拳",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "ghost",
        "cat": "phys",
        "power": 45,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "notes": "攻擊必定會命中（Move 標籤 SureHit，引擎本來就當作命中）。"
      },
      {
        "id": 10121,
        "name": "追求更高境界！",
        "desc": "提高自己的攻擊４階段。提高自己的速度和閃避率３階段。",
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
            "stat": "spe",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 89900,
      "name": "身心合一之暗影偷盜",
      "desc": "對手的任一能力未提高時，威力會提高。",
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
          "cond": "targetNotRaised",
          "mult": 2,
          "label": "對手沒有提高的能力"
        }
      ],
      "notes": "「對手的任一能力未提高時，威力會提高」遊戲資料沒有倍率數字，依通用規則 ×2（估算）；條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
    },
    "max": null,
    "passives": [
      {
        "id": 13015701,
        "name": "依能力升幅威力提升",
        "desc": "自己的能力提高得越多，招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "perTotalStage": 0.024444444444444446,
            "includeCrit": true,
            "cap": 1.1
          }
        ],
        "notes": "「自己的能力提高得越多，招式的威力就提高得越多」遊戲資料沒有倍率數字。依 Pasionavi，七項能力和要害率的升幅合計，每階 +110% ÷ 45，最多 +110%；降低的不算。和大吾（2021週年慶）的同一個被動用同一個數字。PoMaTools 的表也是全部能力合計，但每階 2.6%（捨去小數）、最多 +110%，所以稍高：18 階 +46%（這裡 +44%），最多差約 6 個百分點。"
      },
      {
        "id": 13017309,
        "name": "對手非能力上昇時威力提升９",
        "desc": "當對手沒有處於提高狀態的能力時，會提高自己的招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.9,
            "cond": "targetNotRaised"
          }
        ],
        "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
      },
      {
        "id": 18040909,
        "name": "攻擊時能力提升９",
        "desc": "使出招式攻擊成功時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": 1
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      }
    ],
    "saPassive": {
      "id": 32012901,
      "name": "潛影戰士",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少３次。首次使出拍組招式時，會讓對手場地變成能力無法提升狀態。當攻擊對象沒有處於提高狀態的能力時，會提高我方全體拍組的招式的威力。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "syncCd",
              "n": -3
            },
            {
              "op": "noRaiseField"
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": "targetNotRaised"
        }
      ],
      "notes": "PassiveSkillChild：15010303 首次拍組招式後計數加速３（編碼）、19026201 首次拍組招式後對手場地變成能力無法提升狀態（noRaiseField）、13081702 對手能力非提升時威力提升Ｇ２（我方全體招式 +20%，通用規則：等級 × 10%，遊戲資料沒有倍率數字）。條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
    },
    "grid": [
      {
        "cell": 1001210000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001210001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001210002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001210003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001210004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001210005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001210006,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001210007,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001210008,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001210009,
        "x": 3, "y": 1, "z": -4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001210010,
        "x": 2, "y": 2, "z": -4,
        "name": "暗影偷盜：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 672,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 672,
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
        "cell": 1001210011,
        "x": 1, "y": 3, "z": -4,
        "name": "暗影偷盜：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 672,
        "value": 4
      },
      {
        "cell": 1001210012,
        "x": 3, "y": 2, "z": -5,
        "name": "暗影偷盜：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 672,
        "value": 4
      },
      {
        "cell": 1001210013,
        "x": 2, "y": 3, "z": -5,
        "name": "暗影偷盜：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 672,
        "value": 4
      },
      {
        "cell": 1001210014,
        "x": 1, "y": 4, "z": -5,
        "name": "攻擊時能力提升９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18040909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1001210015,
        "x": 3, "y": 3, "z": -6,
        "name": "拍組招式後寶可夢招式次數回復９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16020409,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 672,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「使出拍組招式後，會幫自己的寶可夢的招式的使用次數回復１次」：只編碼有使用次數限制的寶可夢招式暗影偷盜（672）；要害攻擊Ｇ＋（19083）在引擎裡是 group item（當訓練家招式處理）。遊戲資料把它歸在訓練家這一側：proto Move 表的 u3 在寶可夢招式都是 1，在訓練家招式和道具招式（包括 19083）都是 2，石盤上掛在 u3=2 招式、有寫使用者的格子都寫「訓練家」（見 FORMAT.md）；ScipocketEX 也把它當訓練家招式。所以它不算「寶可夢的招式」，不回復它的次數。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己的寶可夢的招式的使用次數回復１次。"
      },
      {
        "cell": 1001210016,
        "x": 2, "y": 4, "z": -6,
        "name": "依攻擊升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013401,
          "power": [
            {
              "scope": "move",
              "perStage": 0.05,
              "stat": "atk",
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013401）：自己的攻擊每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1001210017,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001210018,
        "x": -3, "y": 1, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001210019,
        "x": -2, "y": 0, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001210020,
        "x": -3, "y": 0, "z": 3,
        "name": "暗影拳：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 325,
        "value": 4
      },
      {
        "cell": 1001210021,
        "x": -1, "y": -1, "z": 2,
        "name": "暗影拳：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 325,
        "value": 4
      },
      {
        "cell": 1001210022,
        "x": -2, "y": -1, "z": 3,
        "name": "暗影拳：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 325,
        "value": 4
      },
      {
        "cell": 1001210023,
        "x": -3, "y": -1, "z": 4,
        "name": "暗影拳：效果絕佳時威力提升３",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 325,
        "effect": {
          "id": 13010403,
          "power": [
            {
              "scope": "move",
              "moveId": 325,
              "value": 0.3,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1001210024,
        "x": -1, "y": -2, "z": 3,
        "name": "暗影拳：招式後招式計量槽增加９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 325,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 325,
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
        "cell": 1001210025,
        "x": -2, "y": -2, "z": 4,
        "name": "暗影拳：招式後寶可夢招式次數回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 325,
        "effect": {
          "id": 13060804,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 325,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 672,
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率回復自己的寶可夢招式 1 次使用次數，依「有機率的追加效果」設定；只編碼有使用次數限制的暗影偷盜（672），要害攻擊Ｇ＋（group item）未編碼。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己的寶可夢的招式的使用次數回復１次。"
      },
      {
        "cell": 1001210026,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001210027,
        "x": 3, "y": -2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001210028,
        "x": 2, "y": -2, "z": 0,
        "name": "暗影拳：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 325,
        "value": 4
      },
      {
        "cell": 1001210029,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001210030,
        "x": 3, "y": -3, "z": 0,
        "name": "暗影拳：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 325,
        "value": 4
      },
      {
        "cell": 1001210031,
        "x": 2, "y": -3, "z": 1,
        "name": "追求更高境界！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10121,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10121,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10121,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001210032,
        "x": 1, "y": -3, "z": 2,
        "name": "攻擊時能力提升９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18040909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1001210033,
        "x": 3, "y": -4, "z": 1,
        "name": "速度+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1001210034,
        "x": 2, "y": -4, "z": 2,
        "name": "追求更高境界！：招式後閃避率提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10121,
        "effect": {
          "id": 18046802,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10121,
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
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的閃避率２階段。"
      },
      {
        "cell": 1001210035,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001210036,
        "x": -2, "y": 3, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001210037,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001210038,
        "x": -3, "y": 4, "z": -1,
        "name": "暗影偷盜：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 672,
        "value": 4
      },
      {
        "cell": 1001210039,
        "x": -2, "y": 4, "z": -2,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19083,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001210040,
        "x": -3, "y": 5, "z": -2,
        "name": "上場時攻擊提升１",
        "energy": 8,
        "orbs": 96,
        "kind": "passive",
        "effect": {
          "id": 18045901,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊１階段。"
      },
      {
        "cell": 1001210041,
        "x": -1, "y": 4, "z": -3,
        "name": "暗影偷盜：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 672,
        "value": 4
      },
      {
        "cell": 1001210042,
        "x": -2, "y": 5, "z": -3,
        "name": "對手非能力上昇時威力提升３",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13017303,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "targetNotRaised"
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
        },
        "encoded": true,
        "desc": "當對手沒有處於提高狀態的能力時，會提高自己的招式的威力。"
      },
      {
        "cell": 1001210043,
        "x": -3, "y": 6, "z": -3,
        "name": "攻擊+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1001210044,
        "x": -1, "y": 5, "z": -4,
        "name": "依能力升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012401,
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.06666666666666667,
              "includeCrit": true,
              "cap": 1.2
            }
          ],
          "notes": "遊戲資料沒有倍率數字。每階 +6.67%、上限 +120% 是引擎對「依能力升幅拍組招式↑」既有的估值（把自己攻擊、防禦、特攻、特防、速度、命中率、閃避率、要害率升幅加總，降低的不算）。"
        },
        "encoded": true,
        "desc": "自己的能力提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1001210045,
        "x": -2, "y": 6, "z": -4,
        "name": "首次上場時場地招式計量槽加速",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12010801,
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
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1001210046,
        "x": 0, "y": 3, "z": -3,
        "name": "身心合一之暗影偷盜：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 89900,
        "value": 25
      },
      {
        "cell": 1001210047,
        "x": 0, "y": -3, "z": 3,
        "name": "身心合一之暗影偷盜：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 89900,
        "value": 25
      },
      {
        "cell": 1001210048,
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
        "cell": 1001210049,
        "x": 0, "y": 4, "z": -4,
        "name": "首次攻擊時場地能力無法提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 19028601,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "noRaiseField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會讓對手場地變成能力無法提升狀態。"
      },
      {
        "cell": 1001210050,
        "x": 0, "y": 5, "z": -5,
        "name": "攻擊能力非提升的對手時賦予物理增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17071409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "targetNotRaised",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
        },
        "encoded": true,
        "desc": "當對手沒有處於提高狀態的能力且使出招式攻擊成功時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1001210051,
        "x": 0, "y": -2, "z": 2,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1001210052,
        "x": -1, "y": -3, "z": 4,
        "name": "寶可夢出招後閃避率↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18043809,
          "triggers": [
            {
              "on": "afterMove",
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
        "desc": "在寶可夢使出招式時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1001210053,
        "x": 1, "y": -4, "z": 3,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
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
        ],
        "notes": "專屬幸運技能（PotentialItem 540000000368，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（PotentialItem 540000000368，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（PotentialItem 540000000368，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2022-07-16 取自 PoMaTools 的 _startDate（UTC，2022-07-16T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準（體系 tech、EX 體系 support、★5）；PoMaTools 標示有 EX 立繪，立繪不影響計算。石盤 54 格，座標、能量、寶數與 PoMaTools 的 grid 一致。",
      "沒有超級進化、極巨化或太晶化資料（PoMaTools features 的 megaEvolution、dynamax、tera 都是 false）。",
      "暗影偷盜的偷取效果用 stealRaises（beforeHit，傷害之前）。被動／石盤的「對手非能力上昇時威力提升」「攻擊能力非提升的對手時賦予物理增強」與拍組招式「對手的任一能力未提高時威力提高」用條件 targetNotRaised 表示（目標現在沒有任何一項能力階級是正的）；倍率依通用規則（等級 × 10%，拍組招式 ×2），遊戲資料沒有數字，是估算。",
      "被動／石盤「攻擊時能力提升９」是隨機提高七項能力其中一項，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "超覺醒被動「潛影戰士」：首次拍組招式後計數加速３、「對手能力非提升時威力提升Ｇ２」（我方全體招式 +20%）、「對手場地變成能力無法提升狀態」都已編碼。石盤「首次攻擊時場地能力無法提升」也已編碼。",
      "「依能力升幅威力提升」依七項能力和要害率的升幅合計，每階 +110% ÷ 45，最多 +110%；「依能力升幅拍組招式↑」依既有估算每階 +6.67%、最多 +120%（七項能力和要害率升幅加總）。遊戲資料沒有倍率數字。「依攻擊升幅威力提升」依官方效果資料 13013401，招式每階 +5%、最多 +30%。",
      "「拍組招式後寶可夢招式次數回復９」「暗影拳：招式後寶可夢招式次數回復４」：回復的招式只編碼有使用次數限制的暗影偷盜；要害攻擊Ｇ＋在 Move 表是 u3=2（和訓練家招式、道具同一類），不算「寶可夢的招式」，不回復（證據見該被動的 notes）。",
      "暗影拳：效果絕佳時威力提升３依通用規則等級 × 10%（+30%）；「招式後招式計量槽增加９」說明沒有機率，編成 100%；「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30%、「招式後寶可夢招式次數回復４」50% 依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤「首次上場時場地招式計量槽加速」「上場時攻擊提升１」「追求更高境界！：招式後閃避率提升２」「寶可夢出招後閃避率↑９」依引擎既有寫法編碼；訓練家招式和道具的石盤依規則用 afterTrainer 加 moveId。",
      "「中毒無效」「畏縮無效」「全種類下降無效」用 immune／statImmune 表示。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
