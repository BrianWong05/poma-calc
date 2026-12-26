/* 鎯琊＆胡帕 — 來源：brybry 2.75 遊戲資料表（trainerId 10066010000，初登場 v2.11.0） */
(function (root) {
  const PAIR = {
    "id": "10066010000",
    "releaseDate": "2021-07-30",
    "name": "鎯琊＆胡帕",
    "short": "鎯琊",
    "mon": "胡帕",
    "type": "psychic",
    "weak": "dark",
    "role": "tech",
    "rarity": 5,
    "exRole": "strikeS",
    "tags": [
      "超能力",
      "勁敵",
      "太陽眼鏡",
      "帕希歐"
    ],
    "themeSkills": [
      {
        "tag": "超能力",
        "hp": 24,
        "atk": 24,
        "type": "psychic"
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "太陽眼鏡",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "帕希歐",
        "hp": 7,
        "atk": 4
      }
    ],
    "stats": {
      "hp": [
        92,
        157,
        217,
        459,
        511,
        563,
        719
      ],
      "atk": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        8,
        25,
        40,
        106,
        118,
        130,
        166
      ],
      "spa": [
        29,
        89,
        146,
        377,
        425,
        473,
        617
      ],
      "spd": [
        14,
        38,
        59,
        147,
        167,
        187,
        247
      ],
      "spe": [
        12,
        49,
        85,
        228,
        256,
        284,
        368
      ]
    },
    "moves": [
      {
        "id": 289,
        "name": "搶奪",
        "desc": "當對手的能力處於提高狀態時，會讓自己的能力也同等提高，並讓對手的能力回到初始狀態。",
        "group": "move",
        "type": "dark",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "onUse": [
          {
            "op": "stealRaises",
            "who": "hitTargets"
          }
        ]
      },
      {
        "id": 19030,
        "name": "特攻強化",
        "desc": "提高自己的特攻２階段。",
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
            "stat": "spa",
            "n": 2,
            "chance": 1
          }
        ]
      },
      {
        "id": 593,
        "name": "異次元洞",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 144,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 10660,
        "name": "交給本大爺！",
        "desc": "讓我方場地變成能力下降防禦狀態。自己發動拍組招式所需的行動數會減少１次。提高自己的擊中要害率３階段。讓我方全體拍組變成附帶回復狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyField",
        "onUse": [
          {
            "op": "statGuardField"
          },
          {
            "op": "syncCd",
            "n": -1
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
    "sync": {
      "id": 80100,
      "name": "獨一無二之異次元洞",
      "desc": "對手的任一能力未提高時，威力會提高。",
      "group": "sync",
      "type": "psychic",
      "cat": "spec",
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
        "id": 15010102,
        "name": "首次上場時計數加速２",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          }
        ]
      },
      {
        "id": 15010601,
        "name": "招式後計數加速１",
        "desc": "招式成功時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "chance": 0.2
              }
            ]
          }
        ],
        "notes": "20% 機率，依「有機率的追加效果」設定（預設當作沒發生）。寶可夢招式、訓練家招式和道具招式成功時皆可觸發。"
      },
      {
        "id": 15010302,
        "name": "首次拍組招式後計數加速２",
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32016401,
      "name": "重視牽絆的王",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。當對手沒有處於提高狀態的能力時，會提高自己的招式的威力。當攻擊對象沒有處於提高狀態的能力時，會提高我方全體拍組的招式的威力。",
      "power": [
        {
          "scope": "move",
          "value": 0.3,
          "cond": "targetNotRaised"
        },
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": "targetNotRaised"
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、13017303 對手非能力上昇時威力提升３（自己的招式 +30%）、13081702 對手能力非提升時威力提升Ｇ２（我方全體招式 +20%）；倍率依官方效果資料。條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。",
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
    "grid": [
      {
        "cell": 1006601000,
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
        "cell": 1006601001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1006601002,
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
        "cell": 1006601003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1006601004,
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
        "cell": 1006601005,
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
        "cell": 1006601006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1006601007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1006601008,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1006601009,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1006601010,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "moveId": 289,
        "kind": "passive",
        "name": "搶奪：招式後招式計量槽增加５",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 289,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.6
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有６０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1006601011,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1006601012,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 10,
        "name": "特防+10"
      },
      {
        "cell": 1006601013,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 289,
        "kind": "passive",
        "name": "搶奪：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 289,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 289,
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
        "cell": 1006601014,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 80100,
        "value": 25,
        "name": "獨一無二之異次元洞：威力+25"
      },
      {
        "cell": 1006601015,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "moveId": 289,
        "kind": "passive",
        "name": "搶奪：招式後ＨＰ回復４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 289,
              "requireHit": true,
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 20,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1006601016,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後招式計量槽增加６",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "gauge",
                  "n": 6,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己增加６條招式計量槽。"
      },
      {
        "cell": 1006601017,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1006601018,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1006601019,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "moveId": 10660,
        "kind": "passive",
        "name": "交給本大爺！：招式後招式計量槽增加４",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10660,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1006601020,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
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
        "cell": 1006601021,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1006601022,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "moveId": 10660,
        "kind": "passive",
        "name": "交給本大爺！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10660,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10660,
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
        "cell": 1006601023,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "寶可夢出招後速度↑２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會提高自己的速度１階段。"
      },
      {
        "cell": 1006601024,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "moveId": 19030,
        "kind": "passive",
        "name": "特攻強化：招式後特攻提升１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19030,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1006601025,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依能力升幅拍組招式↑",
        "effect": {
          "power": [{ "scope": "sync", "perTotalStage": 0.067, "includeCrit": true, "cap": 1.2 }],
          "notes": "依官方效果資料 16012401：把自己所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率、要害率）提升的階數加總，每階 +6.7%，最多 +120%；降低的不算。"
        },
        "encoded": true,
        "desc": "自己的能力提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1006601026,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1006601027,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1006601028,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "moveId": 593,
        "kind": "passive",
        "name": "異次元洞：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 593,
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
        "cell": 1006601029,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 593,
        "value": 2,
        "name": "異次元洞：威力+2"
      },
      {
        "cell": 1006601030,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 593,
        "value": 2,
        "name": "異次元洞：威力+2"
      },
      {
        "cell": 1006601031,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "moveId": 593,
        "kind": "passive",
        "name": "異次元洞：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 593,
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
        "cell": 1006601032,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 3,
        "moveId": 593,
        "kind": "passive",
        "name": "異次元洞：效果絕佳時威力提升１",
        "effect": {
          "power": [{ "scope": "move", "value": 0.1, "cond": "superEffective", "moveId": 593 }]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1006601033,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 593,
        "value": 2,
        "name": "異次元洞：威力+2"
      },
      {
        "cell": 1006601034,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "moveId": 593,
        "kind": "passive",
        "name": "異次元洞：依特攻升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "moveId": 593,
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1006601035,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1006601036,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1006601037,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1006601038,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 593,
        "value": 2,
        "name": "異次元洞：威力+2"
      },
      {
        "cell": 1006601039,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 593,
        "value": 2,
        "name": "異次元洞：威力+2"
      },
      {
        "cell": 1006601040,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "moveId": 19030,
        "kind": "passive",
        "name": "特攻強化：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19030,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19030,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1006601041,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 593,
        "value": 2,
        "name": "異次元洞：威力+2"
      },
      {
        "cell": 1006601042,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 289,
        "kind": "passive",
        "name": "搶奪：招式後招式計量槽增加５",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 289,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.6
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有６０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1006601043,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 20,
        "name": "速度+20"
      },
      {
        "cell": 1006601044,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 80100,
        "value": 25,
        "name": "獨一無二之異次元洞：威力+25"
      },
      {
        "cell": 1006601045,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "moveId": 289,
        "kind": "passive",
        "name": "搶奪：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 289,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 289,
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
        "cell": 1006601046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 80100,
        "value": 25,
        "name": "獨一無二之異次元洞：威力+25"
      },
      {
        "cell": 1006601047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 80100,
        "value": 25,
        "name": "獨一無二之異次元洞：威力+25"
      },
      {
        "cell": 1006601048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "特攻下降無效",
        "effect": {
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1006601049,
        "energy": 9,
        "orbs": 108,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "moveId": 289,
        "kind": "passive",
        "name": "搶奪：招式後場地能力無法提升９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 289,
              "do": [
                {
                  "op": "noRaiseField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓對手場地變成能力無法提升狀態。"
      },
      {
        "cell": 1006601050,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "攻擊能力非提升的對手時下次不消耗計量槽９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "targetNotRaised",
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
        "desc": "當對手沒有處於提高狀態的能力且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1006601051,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "中毒無效",
        "effect": {
          "immune": [
            "poison",
            "toxic"
          ]
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1006601052,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "攻擊時能力下降９",
        "effect": {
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
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1006601053,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "拍組招式後７種能力提升１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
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
                  "stat": "def",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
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
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率１階段。"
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
      },
      {
        "id": 16013304,
        "name": "特攻提升時拍組招式威力提升４",
        "desc": "當自己的特攻提高時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "selfStatUp",
              "stat": "spa"
            }
          }
        ],
        "key": "arcLucky16013304"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "專屬幸運技能「特攻提升時拍組招式威力提升４」取自遊戲 2.76：專用潛能餅乾（itemId 540000000707，PotentialLot 812004），等級 4 → +40%（官方效果資料 16013304）。"
    ],
    "category": "pokefair"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
