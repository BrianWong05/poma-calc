/* 阿泉＆巨牙鯊 — 來源：brybry 遊戲資料表（trainerId 10224000000，首次推出 2026-10-21）；格式見 ADDING-A-PAIR.md */
(function (root) {
  const PAIR = {
    "id": "10224000000",
    "releaseDate": "2026-10-21",
    "name": "阿泉＆巨牙鯊",
    "short": "阿泉",
    "mon": "巨牙鯊",
    "type": "water",
    "weak": "bug",
    "role": "sprint",
    "rarity": 5,
    "category": "regular",
    "exRole": "tech",
    "tags": [
      "水",
      "豐緣",
      "邪惡組織",
      "組隊對戰"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "type": "water",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "豐緣",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "邪惡組織",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "組隊對戰",
        "atk": 5,
        "spe": 8
      }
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
        16,
        75,
        132,
        352,
        400,
        448,
        592
      ],
      "def": [
        4,
        27,
        48,
        136,
        152,
        168,
        216
      ],
      "spa": [
        16,
        73,
        127,
        336,
        380,
        424,
        556
      ],
      "spd": [
        4,
        27,
        48,
        136,
        152,
        168,
        216
      ],
      "spe": [
        17,
        64,
        109,
        285,
        321,
        357,
        465
      ]
    },
    "moves": [
      {
        "id": 57,
        "name": "衝浪",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 240,
        "name": "求雨",
        "desc": "會將天氣變成下雨。",
        "group": "move",
        "type": "water",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "rain",
            "ex": false
          }
        ]
      },
      {
        "id": 453,
        "name": "水流噴射",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "water",
        "cat": "phys",
        "power": 75,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "notes": "Move 標籤 QuickMove（快攻）：石盤和被動的「快攻招式後…」只對這個招式發動，在這些被動上用 moveId 453 限定。"
      },
      {
        "id": 12249,
        "name": "做好覺悟吧！",
        "desc": "提高自己的攻擊和特攻４階段。提高自己的擊中要害率２階段。",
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
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 130600,
      "name": "海洋隊的智囊釋放之水之衝擊",
      "desc": "當天氣為下雨時，威力會提高。",
      "group": "sync",
      "type": "water",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": "rain",
          "mult": 2,
          "label": "下雨"
        }
      ],
      "notes": "「當天氣為下雨時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 15013109,
        "name": "快攻招式後計數加速9",
        "desc": "當使出有快攻效果的招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 453,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "「快攻招式」是 Move 標籤 QuickMove，這組只有水流噴射（453）有，所以用 moveId 453 限定。"
      },
      {
        "id": 12010102,
        "name": "下雨時招式計量槽加速2",
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": "rain"
          }
        ]
      },
      {
        "id": 18041609,
        "name": "攻擊時能力下降９",
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1022400000,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022400001,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1022400002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022400003,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022400004,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022400005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022400006,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1022400007,
        "x": 3, "y": -1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022400008,
        "x": 2, "y": 0, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "衝浪：威力+2",
        "kind": "power",
        "moveId": 57,
        "value": 2
      },
      {
        "cell": 1022400009,
        "x": 1, "y": 1, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "衝浪：威力+2",
        "kind": "power",
        "moveId": 57,
        "value": 2
      },
      {
        "cell": 1022400010,
        "x": 3, "y": 0, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "衝浪：威力+2",
        "kind": "power",
        "moveId": 57,
        "value": 2
      },
      {
        "cell": 1022400011,
        "x": 2, "y": 1, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "衝浪：招式後招式計量槽增加3",
        "kind": "passive",
        "moveId": 57,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 57,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → ４０％ 機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1022400012,
        "x": 1, "y": 2, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1022400013,
        "x": 3, "y": 1, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時擊中要害率提升１",
        "kind": "passive",
        "effect": {
          "id": 18041901,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1022400014,
        "x": 2, "y": 2, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "下雨時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13011603,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "rain"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高招式的威力。"
      },
      {
        "cell": 1022400015,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022400016,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022400017,
        "x": -2, "y": 0, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "水流噴射：威力+4",
        "kind": "power",
        "moveId": 453,
        "value": 4
      },
      {
        "cell": 1022400018,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "水流噴射：威力+4",
        "kind": "power",
        "moveId": 453,
        "value": 4
      },
      {
        "cell": 1022400019,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "水流噴射：威力+4",
        "kind": "power",
        "moveId": 453,
        "value": 4
      },
      {
        "cell": 1022400020,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "水流噴射：招式後招式計量槽增加3",
        "kind": "passive",
        "moveId": 453,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 453,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → ４０％ 機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1022400021,
        "x": -1, "y": -2, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "做好覺悟吧！：招式後招式次數回復2",
        "kind": "passive",
        "moveId": 12249,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12249,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12249,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1022400022,
        "x": -3, "y": -1, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "快攻招式後賦予物理增強(１)Ｇ9",
        "kind": "passive",
        "effect": {
          "id": 17073909,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 453,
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
          "notes": "「快攻招式」只有水流噴射（453）。"
        },
        "encoded": true,
        "desc": "當使出有快攻效果的招式時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1022400023,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "快攻招式後能力下降２階段9",
        "kind": "passive",
        "effect": {
          "id": 18117409,
          "triggers": [
            {
              "on": "afterMoveAtFoe",
              "moveId": 453,
              "do": [
                {
                  "op": "stat",
                  "who": "moveTargets",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「快攻招式」只有水流噴射（453）。「攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當使出有快攻效果的招式時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。"
      },
      {
        "cell": 1022400024,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1022400025,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022400026,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1022400027,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1022400028,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "水流噴射：威力+4",
        "kind": "power",
        "moveId": 453,
        "value": 4
      },
      {
        "cell": 1022400029,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "水流噴射：威力+4",
        "kind": "power",
        "moveId": 453,
        "value": 4
      },
      {
        "cell": 1022400030,
        "x": 1, "y": -4, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1022400031,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "水流噴射：寶可夢出招後速度↑９",
        "kind": "passive",
        "moveId": 453,
        "effect": {
          "id": 18040509,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 453,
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
        "cell": 1022400032,
        "x": 3, "y": -6, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1022400033,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依攻擊升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16010601,
          "power": [
            {
              "scope": "sync",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "stat": "atk",
              "value": 0
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010601），攻擊 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1022400034,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式瞄準要害１",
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
        "cell": 1022400035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1022400036,
        "x": -2, "y": 3, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "畏縮無效",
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
        "cell": 1022400037,
        "x": -3, "y": 4, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1022400038,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1022400039,
        "x": -2, "y": 4, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "衝浪：威力+2",
        "kind": "power",
        "moveId": 57,
        "value": 2
      },
      {
        "cell": 1022400040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "衝浪：威力+2",
        "kind": "power",
        "moveId": 57,
        "value": 2
      },
      {
        "cell": 1022400041,
        "x": -1, "y": 4, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1022400042,
        "x": -2, "y": 5, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "求雨：招式後招式次數回復1",
        "kind": "passive",
        "moveId": 240,
        "effect": {
          "id": 13060201,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 240,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 240,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1022400043,
        "x": -3, "y": 6, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "下雨時ＨＰ回復１",
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1022400044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "下雨時攻擊時下次不消耗計量槽9",
        "kind": "passive",
        "effect": {
          "id": 17078009,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "rain",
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
        "desc": "當天氣為下雨且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1022400045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "下雨時間延長3",
        "kind": "passive",
        "effect": {
          "id": 19020903,
          "extends": [
            {
              "field": "weather",
              "key": "rain",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。"
      },
      {
        "cell": 1022400046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "海洋隊的智囊釋放之水之衝擊：威力+25",
        "kind": "power",
        "moveId": 130600,
        "value": 25
      },
      {
        "cell": 1022400047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "海洋隊的智囊釋放之水之衝擊：威力+25",
        "kind": "power",
        "moveId": 130600,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加9",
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
        ]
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
        ]
      },
      {
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速1",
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
            "on": "teamSync",
            "first": true,
            "moveId": 130600,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速1。第二段用 teamSync（拍組倒數重設之後才觸發）並限定自己的拍組招式 130600，這樣 −1 才不會被倒數重設蓋掉。"
      }
    ],
    "notes": [
      "快攻：被動「快攻招式後計數加速9」和石盤「快攻招式後賦予物理增強(１)Ｇ9」、「寶可夢出招後速度↑９」都以水流噴射（453，Move 標籤 QuickMove，這組唯一的快攻招式）的 moveId 限定。",
      "被動「攻擊時能力下降９」是隨機降低對手一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。石盤「快攻招式後能力下降２階段9」（水流噴射後）也是隨機降低一種能力，同樣依這個設定。",
      "石盤「下雨時ＨＰ回復１」回復 HP，不影響輸出，未模擬。",
      "海洋隊的智囊釋放之水之衝擊「當天氣為下雨時，威力會提高」的倍率不在遊戲資料裡，依通用規則 ×2。",
      "石盤「求雨：招式後招式次數回復1」是 20% 機率、「做好覺悟吧！：招式後招式次數回復2」是 30% 機率，依「有機率的追加效果」設定。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
