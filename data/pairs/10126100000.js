/* 美極套裝小遙＆火焰雞 — 來源：brybry 遊戲資料表（trainerId 10126100000，2026-12-14 取得，首次推出 2022-07-29）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10126100000",
    "releaseDate": "2022-07-29",
    "name": "美極套裝小遙＆火焰雞",
    "short": "美極套裝小遙",
    "mon": "火焰雞",
    "type": "fire",
    "weak": "flying",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "火",
      "豐緣",
      "主角",
      "美極套裝",
      "雙馬尾"
    ],
    "themeSkills": [
      {"tag": "火", "type": "fire", "hp": 24, "atk": 24},
      {"tag": "豐緣", "hp": 7, "atk": 4},
      {"tag": "主角", "hp": 7, "atk": 4},
      {"tag": "美極套裝", "hp": 8, "atk": 5},
      {"tag": "雙馬尾", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        95,
        170,
        242,
        528,
        588,
        648,
        828
      ],
      "atk": [
        21,
        76,
        127,
        336,
        380,
        424,
        556
      ],
      "def": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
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
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        22,
        68,
        110,
        286,
        322,
        358,
        466
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 120
    },
    "moves": [
      {
        "id": 299,
        "name": "火焰踢",
        "desc": "容易擊中要害。有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 140,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "critStage": 1,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ],
        "megaGaugeReduction": 1,
        "notes": "10% 灼傷依「有機率的追加效果」設定。超級火焰雞的被動「寶可夢招式計量槽消耗量減少１」（13015901）以 megaGaugeReduction 編在每個攻擊招式上（超級進化後才少 1 條）。"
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
        "id": 490,
        "name": "下盤踢",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          }
        ],
        "megaGaugeReduction": 1
      },
      {
        "id": 11261,
        "name": "都準備好囉！",
        "desc": "讓我方場地變成招式計量槽加速狀態。自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊４階段。提高自己的命中率１階段。",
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
            "op": "gaugeAccelField"
          },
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
            "stat": "acc",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 63200,
      "name": "訴說我們的一切之火焰踢",
      "desc": "變成超級火焰雞直到對戰結束。對手的防禦降低得越多，威力就越大。",
      "group": "sync",
      "type": "fire",
      "cat": "phys",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "powerByTargetDrops": [
        "def"
      ],
      "notes": "變成超級火焰雞：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。「對手的防禦降低得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops（只算防禦降低的階數）計算。"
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
        "id": 18101102,
        "name": "首次上場時速度提升Ｇ２",
        "desc": "首次上場時，會提高我方全體拍組的速度２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 2
              }
            ]
          }
        ]
      },
      {
        "id": 18040709,
        "name": "攻擊時防禦下降９",
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "notMega",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -1
              }
            ]
          }
        ],
        "notes": "等級 9 的「攻擊時…」說明沒有寫機率，編成 100%。超級進化後被形態自己的「攻擊時防禦下降２階段９」（18100509）取代，所以限定 notMega（PoMaTools 顯示超級火焰雞的被動只有 13015901、15010601、18100509）。"
      },
      {
        "id": 13015901,
        "name": "寶可夢招式計量槽消耗量減少１",
        "desc": "使出寶可夢招式時，會減少使用１條招式計量槽。",
        "notes": "只有超級進化後才有（MonsterVariation form 1 的 passive1Id）：使出寶可夢招式時少用 1 條招式計量槽。引擎的 gaugeCostDown 沒有超級進化條件，改以招式的 megaGaugeReduction: 1 編在火焰踢、下盤踢上（變化招式不減）。"
      },
      {
        "id": 15010601,
        "name": "招式後計數加速１",
        "desc": "招式成功時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "if": "mega",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "chance": 0.2
              }
            ]
          }
        ],
        "notes": "只有超級進化後才有（MonsterVariation form 1 的 passive2Id）。20% 機率，依「有機率的追加效果」設定（預設當作沒發生）。寶可夢招式、訓練家招式和道具招式成功時皆可觸發。"
      },
      {
        "id": 18100509,
        "name": "攻擊時防禦下降２階段９",
        "desc": "使出招式攻擊成功時，會降低對手的防禦２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "mega",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -2
              }
            ]
          }
        ],
        "notes": "只有超級進化後才有（MonsterVariation form 1 的 passive3Id），說明沒有寫機率，編成 100%。"
      }
    ],
    "saPassive": {
      "id": 32013001,
      "name": "在豐緣體驗到的一切",
      "desc": "招式必定會命中。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。在訓練家使出招式時，會提高我方全體拍組的下次物理招式威力增強１階段。",
      "sureHit": true,
      "alwaysCritScope": "moveAndSync",
      "triggers": [
        {
          "on": "afterTrainer",
          "do": [
            {
              "op": "upNext",
              "who": "allies",
              "cat": "phys",
              "n": 1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：13030101 必中化（sureHit）、18051501 寶可夢招式及拍組招式擊中要害化（alwaysCritScope moveAndSync）、17073709 訓練家出招後賦予物理增強(１)Ｇ９（我方全體下次物理招式威力增強 +1）。"
    },
    "grid": [
      {
        "cell": 1012610000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012610001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012610002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012610003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012610004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012610005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012610006,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012610007,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012610008,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012610009,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012610010,
        "x": 2, "y": 2, "z": -4,
        "name": "火焰踢：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 299,
        "value": 2
      },
      {
        "cell": 1012610011,
        "x": 1, "y": 3, "z": -4,
        "name": "火焰踢：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 299,
        "value": 2
      },
      {
        "cell": 1012610012,
        "x": 3, "y": 2, "z": -5,
        "name": "火焰踢：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 299,
        "value": 2
      },
      {
        "cell": 1012610013,
        "x": 2, "y": 3, "z": -5,
        "name": "火焰踢：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 299,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 299,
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
        "cell": 1012610014,
        "x": 1, "y": 4, "z": -5,
        "name": "依對手防禦降幅威力↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013801,
          "power": [
            {
              "scope": "move",
              "stat": "def",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013801）：對手防禦每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1012610015,
        "x": 3, "y": 3, "z": -6,
        "name": "攻擊+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1012610016,
        "x": 2, "y": 4, "z": -6,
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
        "cell": 1012610017,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012610018,
        "x": -3, "y": 1, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012610019,
        "x": -2, "y": 0, "z": 2,
        "name": "下盤踢：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 490,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 490,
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
        "cell": 1012610020,
        "x": -3, "y": 0, "z": 3,
        "name": "下盤踢：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 490,
        "value": 3
      },
      {
        "cell": 1012610021,
        "x": -1, "y": -1, "z": 2,
        "name": "下盤踢：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 490,
        "value": 3
      },
      {
        "cell": 1012610022,
        "x": -2, "y": -1, "z": 3,
        "name": "下盤踢：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 490,
        "value": 3
      },
      {
        "cell": 1012610023,
        "x": -3, "y": -1, "z": 4,
        "name": "速度+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1012610024,
        "x": -1, "y": -2, "z": 3,
        "name": "攻擊時速度下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18049709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1012610025,
        "x": -2, "y": -2, "z": 4,
        "name": "依對手速度降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011301,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011301），對手速度 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1012610026,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012610027,
        "x": 3, "y": -2, "z": -1,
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
        "cell": 1012610028,
        "x": 2, "y": -2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012610029,
        "x": 1, "y": -2, "z": 1,
        "name": "下盤踢：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 490,
        "value": 3
      },
      {
        "cell": 1012610030,
        "x": 3, "y": -3, "z": 0,
        "name": "下盤踢：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 490,
        "value": 3
      },
      {
        "cell": 1012610031,
        "x": 2, "y": -3, "z": 1,
        "name": "都準備好囉！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11261,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11261,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11261,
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
        "cell": 1012610032,
        "x": 1, "y": -3, "z": 2,
        "name": "首次拍組招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010301,
          "triggers": [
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
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1012610033,
        "x": 3, "y": -4, "z": 1,
        "name": "都準備好囉！：招式後閃避率提升２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11261,
        "effect": {
          "id": 18046802,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11261,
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
        "cell": 1012610034,
        "x": 2, "y": -4, "z": 2,
        "name": "訴說我們的一切之火焰踢：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 63200,
        "value": 25
      },
      {
        "cell": 1012610035,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012610036,
        "x": -2, "y": 3, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012610037,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012610038,
        "x": -3, "y": 4, "z": -1,
        "name": "火焰踢：命中率+10",
        "energy": 5,
        "orbs": 60,
        "kind": "accuracy",
        "moveId": 299,
        "value": 10
      },
      {
        "cell": 1012610039,
        "x": -2, "y": 4, "z": -2,
        "name": "火焰踢：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 299,
        "value": 2
      },
      {
        "cell": 1012610040,
        "x": -3, "y": 5, "z": -2,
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
        "cell": 1012610041,
        "x": -1, "y": 4, "z": -3,
        "name": "火焰踢：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 299,
        "value": 2
      },
      {
        "cell": 1012610042,
        "x": -2, "y": 5, "z": -3,
        "name": "寶可夢出招後速度↑９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18040509,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的速度１階段。"
      },
      {
        "cell": 1012610043,
        "x": -3, "y": 6, "z": -3,
        "name": "晴天時招式計量槽加速２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010202,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1012610044,
        "x": -1, "y": 5, "z": -4,
        "name": "依速度升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010501,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010501），速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1012610045,
        "x": -2, "y": 6, "z": -4,
        "name": "訴說我們的一切之火焰踢：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 63200,
        "value": 25
      },
      {
        "cell": 1012610046,
        "x": 0, "y": 3, "z": -3,
        "name": "訴說我們的一切之火焰踢：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 63200,
        "value": 25
      },
      {
        "cell": 1012610047,
        "x": 0, "y": -3, "z": 3,
        "name": "訴說我們的一切之火焰踢：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 63200,
        "value": 25
      },
      {
        "cell": 1012610048,
        "x": 0, "y": 2, "z": -2,
        "name": "上場時速度下降Ｇ１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18040201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的速度１階段。"
      },
      {
        "cell": 1012610049,
        "x": 0, "y": 4, "z": -4,
        "name": "依對手速度降幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 13013201,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013201）：對手速度每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1012610050,
        "x": 0, "y": 5, "z": -5,
        "name": "攻擊時賦予畏縮２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17041302,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有３０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1012610051,
        "x": 0, "y": -2, "z": 2,
        "name": "對手灼傷時威力提升２",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13011302,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1012610052,
        "x": -1, "y": -3, "z": 4,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1012610053,
        "x": 1, "y": -4, "z": 3,
        "name": "異常機率提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 22010109,
          "statusChanceMultiplier": 10,
          "statusFamily": "abnormal",
          "notes": "異常機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：火焰踢的灼傷 10% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800102765,
        "x": -4, "y": 4, "z": 0,
        "name": "訴說我們的一切之火焰踢：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 63200,
        "value": 30
      },
      {
        "cell": 1800102766,
        "x": -4, "y": 3, "z": 1,
        "name": "訴說我們的一切之火焰踢：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 63200,
        "value": 30
      },
      {
        "cell": 1800102767,
        "x": -4, "y": 2, "z": 2,
        "name": "訴說我們的一切之火焰踢：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 63200,
        "value": 30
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
        "notes": "專屬幸運技能（PotentialItem 540000000371，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（PotentialItem 540000000371，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運技能（PotentialItem 540000000371，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2022-07-29 取自 PoMaTools 的 _startDate（UTC，2022-07-29T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準（體系 tech、EX 體系 sprint、★5）；PoMaTools 標示有 EX 立繪，立繪不影響計算。石盤 57 格（含 2025-05-20 追加的 3 格「訴說我們的一切之火焰踢：威力+30」，cell 1800102765–1800102767），座標、能量、寶數與 PoMaTools 的 grid 一致。",
      "超級進化：拍組招式「訴說我們的一切之火焰踢」讓火焰雞超級進化，引擎在第一次拍組招式之前套用 megaScale（MonsterVariation form 1：攻擊、速度 ×1.2，其餘 ×1）；超級進化後「上場時」類的被動（上場時攻擊提升２等石盤）會再觸發一次，「首次上場時」類不會。MonsterVariation 沒有換招（move1–4Id 都是 −1）。",
      "超級火焰雞的被動（MonsterVariation form 1，PoMaTools 顯示形態自己的被動清單）：寶可夢招式計量槽消耗量減少１（13015901，以招式的 megaGaugeReduction 編碼）、招式後計數加速１（15010601，20% 機率，限 mega）、攻擊時防禦下降２階段９（18100509，限 mega）。原本的「攻擊時防禦下降９」（18040709）是同系列的低階版本，推測超級進化後被取代，所以限定 notMega；這個「取代」的讀法是依 PoMaTools 的形態被動清單推測，遊戲資料沒有直接寫。「首次上場時…」兩個被動只在開場生效。",
      "拍組招式「對手的防禦降低得越多，威力就越大」沒有倍率數字，依引擎的 powerByTargetDrops 計算。",
      "「依對手速度降幅威力提升」「依對手防禦降幅威力↑」依官方效果資料 13013201、13013801，招式每階 +5%、最多 +30%。「對手灼傷時威力提升２」「攻擊時賦予畏縮２」依通用規則等級 × 10%／30% 機率。「依速度升幅拍組招式↑」「依對手速度降幅拍組招式↑」依官方效果資料 16010501、16011301 逐階計算。",
      "機率效果（火焰踢 10% 灼傷、招式後招式計量槽增加３ 40%、都準備好囉！招式後招式次數回復２ 30%、招式後計數加速１ 20%、攻擊時賦予畏縮２ 30%）依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤「異常機率提升９」沒有掛在特定招式上，依「等級＋1」約定編成 ×１０，套用到所有寶可夢招式（火焰踢的灼傷 10% → 100%），是推測。未編碼：「擊中要害無效」只影響我方受到的傷害。「灼傷無效」用引擎的 immune 表示。",
      "「都準備好囉！」只能使用 1 次，招式後次數回復的石盤是 30% 機率回復 1 次。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
