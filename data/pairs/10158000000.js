/* 卡露妮＆沙奈朵 — 來源：brybry 遊戲資料表（trainerId 10158000000，2026-12-14 取得，首次推出 2021-03-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10158000000",
    "releaseDate": "2021-03-31",
    "name": "卡露妮＆沙奈朵",
    "short": "卡露妮",
    "mon": "沙奈朵",
    "type": "fairy",
    "weak": "ghost",
    "role": "strikeS",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "妖精",
      "卡洛斯",
      "冠軍",
      "表演家",
      "大姐姐"
    ],
    "themeSkills": [
      {"tag": "妖精", "type": "fairy", "atk": 30},
      {"tag": "卡洛斯", "atk": 8},
      {"tag": "冠軍", "atk": 8},
      {"tag": "表演家", "atk": 9},
      {"tag": "大姐姐", "atk": 9}
    ],
    "stats": {
      "hp": [
        99,
        180,
        258,
        566,
        630,
        694,
        886
      ],
      "atk": [
        9,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        10,
        35,
        59,
        147,
        167,
        187,
        247
      ],
      "spa": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
      ],
      "spd": [
        11,
        29,
        47,
        113,
        125,
        137,
        173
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
    "megaScale": {
      "atk": 100,
      "def": 100,
      "spa": 120,
      "spd": 120,
      "spe": 100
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
        "id": 19082,
        "name": "要害攻擊＋",
        "desc": "提高自己的擊中要害率２階段。",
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
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 585,
        "name": "月亮之力",
        "desc": "有３０％的機率會降低對手的特攻１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 98,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1,
            "chance": 0.3
          }
        ],
        "notes": "30% 機率降低特攻：機率依進階設定「有機率的追加效果」處理（預設當作沒發生）。"
      },
      {
        "id": 11580,
        "name": "耀眼給你看！",
        "desc": "提高自己的特攻和特防２階段。當沙奈朵已經變成超級沙奈朵時，還會再幫自己增加３條招式計量槽。",
        "group": "trainer",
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
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": 2
          },
          {
            "op": "gauge",
            "n": 3,
            "if": {
              "k": "mega"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 61500,
      "name": "打動心弦女演員之月亮之力",
      "desc": "變成超級沙奈朵直到對戰結束。",
      "group": "sync",
      "type": "fairy",
      "cat": "spec",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 13014505,
        "name": "計量槽消耗增加威力提升５",
        "desc": "使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力。",
        "gaugeCostDown": -1,
        "powerMultiplier": {
          "value": 1.5
        },
        "notes": "「使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力」：多用的計量槽以 gaugeCostDown: −1 表示（只算攻擊招式）。威力依官方效果資料（PassiveSkillExtra 的 moveOverrideParams，150）以 powerMultiplier 表示：招式本身的威力 ×1.5（寶可夢招式和同步招式），石盤的「威力+N」之後才加。"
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
        "id": 17044001,
        "name": "中毒灼傷麻痺同步",
        "desc": "當自己陷入中毒、劇毒、麻痺或是灼傷狀態時，會讓賦予自己異常狀態的對手陷入相同的異常狀態。若是因我方而陷入中毒、劇毒、麻痺或是灼傷狀態時則除外。",
        "syncStatus": [
          "poison",
          "toxic",
          "paralysis",
          "burn"
        ],
        "syncStatusIf": "notMega",
        "notes": "以 syncStatus 表示：對手的招式或被動讓自己陷入這 4 種狀態時，出招的對手也陷入同一種（對手免疫、無效化或已經有異常狀態時不會）；我方自己造成的不算（PoMaTools、PasioNavi 線上拍組資料 mirrors_trigger_status、100% 一致，2026-12-20 核對）。陷入後馬上解除（cureFirst）的也算陷入過，兩站都沒寫，是推測。超級進化後換成「妖精屬性威力提升５」（MonsterVariation form 1 的 passive3Id），所以只在超級進化前有效。"
      },
      {
        "id": 13014405,
        "name": "妖精屬性威力提升５",
        "desc": "提高自己的妖精屬性招式威力。",
        "power": [
          {
            "scope": "move",
            "type": "fairy",
            "value": 0.5,
            "cond": "mega"
          }
        ],
        "notes": "超級沙奈朵形態的被動（MonsterVariation form 1 的 passive3Id，只在超級進化後生效，所以加 cond: mega）。「妖精屬性威力提升５」依官方效果資料 13014405，自己的妖精屬性寶可夢招式 +50%。"
      }
    ],
    "saPassive": {
      "id": 32014601,
      "name": "卡洛斯的大明星",
      "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。使出招式攻擊命中時，會提高自己的下次特殊招式威力增強和下次拍組招式威力增強１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會提高自己的下次特殊招式威力增強和下次拍組招式威力增強１階段。",
      "power": [
        {
          "scope": "sync",
          "stat": "spa",
          "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
        }
      ],
      "triggers": [
        {
          "on": "afterAttackHit",
          "do": [
            {
              "op": "upNext",
              "who": "self",
              "cat": "spec",
              "n": 1
            },
            {
              "op": "upNext",
              "who": "self",
              "cat": "sync",
              "n": 1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：16014401 依特攻升幅拍組招式↑（官方效果資料 PassiveSkillElement：特攻 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%）、17076509 命中時賦予特殊增強(１)９、17076609 命中時賦予拍組招式增強(１)９。這兩招沒有連續攻擊，所以每次行動只觸發一次；只在寶可夢招式攻擊命中時觸發。"
    },
    "grid": [
      {
        "cell": 1015800000,
        "x": 1,
        "y": 0,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015800001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1015800002,
        "x": 0,
        "y": -1,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015800003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1015800004,
        "x": -1,
        "y": 1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015800005,
        "x": 0,
        "y": 1,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015800006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015800007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015800008,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015800009,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015800010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "月亮之力：威力+3",
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1015800011,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "月亮之力：威力+3",
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1015800012,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "月亮之力：威力+3",
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1015800013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "月亮之力：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 585,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 585,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1015800014,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "打動心弦女演員之月亮之力：威力+25",
        "kind": "power",
        "moveId": 61500,
        "value": 25
      },
      {
        "cell": 1015800015,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特攻降幅拍組招式威力↑",
        "kind": "passive",
        "effect": {
          "id": 16012801,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16012801），對手特攻 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1015800016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "月亮之力：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 585,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 585,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1015800017,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015800018,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015800019,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015800020,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1015800021,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "name": "要害攻擊＋：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1015800022,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 4,
        "orbs": 48,
        "name": "魔法閃耀：威力+3",
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1015800023,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "魔法閃耀：威力+3",
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1015800024,
        "x": -2,
        "y": -3,
        "z": 5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1015800025,
        "x": -3,
        "y": -3,
        "z": 6,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "打動心弦女演員之月亮之力：威力+25",
        "kind": "power",
        "moveId": 61500,
        "value": 25
      },
      {
        "cell": 1015800026,
        "x": -1,
        "y": -4,
        "z": 5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "拍組招式效果絕佳時威力↑２",
        "kind": "passive",
        "effect": {
          "id": 16010302,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 2 → +20%（官方效果資料 16010302）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組招式的威力。"
      },
      {
        "cell": 1015800027,
        "x": -2,
        "y": -4,
        "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次上場時計數加速１",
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
        "cell": 1015800028,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015800029,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015800030,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 4,
        "orbs": 48,
        "name": "魔法閃耀：威力+3",
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1015800031,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015800032,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "魔法閃耀：威力+3",
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1015800033,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "魔法閃耀：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 605,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 605,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1015800034,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "魔法閃耀：威力+3",
        "kind": "power",
        "moveId": 605,
        "value": 3
      },
      {
        "cell": 1015800035,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "魔法閃耀：效果絕佳時威力提升１",
        "kind": "passive",
        "moveId": 605,
        "effect": {
          "id": 13010401,
          "power": [
            {
              "scope": "move",
              "moveId": 605,
              "value": 0.1,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 1 → +10%（官方效果資料 13010401）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1015800036,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "打動心弦女演員之月亮之力：威力+25",
        "kind": "power",
        "moveId": 61500,
        "value": 25
      },
      {
        "cell": 1015800037,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015800038,
        "x": -3,
        "y": 2,
        "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "特攻下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1015800039,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 7,
        "orbs": 84,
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
        "cell": 1015800040,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1015800041,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1015800042,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "耀眼給你看！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11580,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11580,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11580,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1015800043,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "月亮之力：威力+3",
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1015800044,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "耀眼給你看！：招式後速度提升１",
        "kind": "passive",
        "moveId": 11580,
        "effect": {
          "id": 18046201,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11580,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的速度１階段。"
      },
      {
        "cell": 1015800045,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "打動心弦女演員之月亮之力：威力+25",
        "kind": "power",
        "moveId": 61500,
        "value": 25
      },
      {
        "cell": 1015800046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "打動心弦女演員之月亮之力：威力+25",
        "kind": "power",
        "moveId": 61500,
        "value": 25
      },
      {
        "cell": 1015800047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "打動心弦女演員之月亮之力：威力+25",
        "kind": "power",
        "moveId": 61500,
        "value": 25
      },
      {
        "cell": 1015800048,
        "x": 0,
        "y": 2,
        "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "下降機率提升１",
        "kind": "passive",
        "effect": {
          "id": 22010301,
          "statDropChanceMultiplier": 2,
          "notes": "下降機率提升１：依官方效果資料 22010301，成功率變成 2 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：月亮之力的特攻−1 30% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1015800049,
        "x": 0,
        "y": 4,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "攻擊時特攻下降９",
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
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1015800050,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "耀眼給你看！：招式後計數加速９",
        "kind": "passive",
        "moveId": 11580,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11580,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1015800051,
        "x": 0,
        "y": -2,
        "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "上場時速度提升１",
        "kind": "passive",
        "effect": {
          "id": 18041801,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會提高自己的速度１階段。"
      },
      {
        "cell": 1015800052,
        "x": 0,
        "y": -4,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "命中時招式計量槽增加９",
        "kind": "passive",
        "effect": {
          "id": 12021909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這組寶可夢招式都沒有連續攻擊，每次行動只加 1 條。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1015800053,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "首次拍組招式後ＨＰ中回復Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 11012701,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      },
      {
        "cell": 1800102732,
        "x": -4,
        "y": 2,
        "z": 2,
        "energy": 0,
        "orbs": 5,
        "name": "打動心弦女演員之月亮之力：威力+30",
        "kind": "power",
        "moveId": 61500,
        "value": 30
      },
      {
        "cell": 1800102733,
        "x": -4,
        "y": 1,
        "z": 3,
        "energy": 0,
        "orbs": 5,
        "name": "打動心弦女演員之月亮之力：威力+30",
        "kind": "power",
        "moveId": 61500,
        "value": 30
      },
      {
        "cell": 1800102734,
        "x": -4,
        "y": 0,
        "z": 4,
        "energy": 0,
        "orbs": 5,
        "name": "打動心弦女演員之月亮之力：威力+30",
        "kind": "power",
        "moveId": 61500,
        "value": 30
      }
    ],
    "luckyExclusive": [
      {
        "id": 99032501,
        "name": "卡露妮的全神貫注",
        "desc": "首次使出拍組招式時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）領域變成妖精領域的瞬間在場上時，會延長妖精領域的持續時間。",
        "key": "ex99032501",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "zone",
                "type": "fairy",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "zone",
            "key": "fairy",
            "sec": 50
          }
        ],
        "notes": "專屬幸運技能（PotentialItem 540000000148，PotentialLot 707019）。PassiveSkillChild：19058901 首次拍組招式後變成妖精領域、19023105 妖精領域時間延長５（等級 5 → +50 秒）。"
      },
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "ex13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運技能（PotentialItem 540000000294，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "ex17047302",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（PotentialLot 707004 三選一之一）。"
      },
      {
        "id": 13010403,
        "name": "效果絕佳時威力提升３",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "ex13010403",
        "power": [
          {
            "scope": "move",
            "value": 0.3,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運技能（PotentialItem 540000000672，PotentialLot 806007）。等級 3 → +30%（通用規則：等級 × 10%）。"
      }
    ],
    "notes": [
      "分類：Trainer exclusivity 2，category pokefair（群星）。體系以 PoMaTools 為準：role 1（strikeS）、exRole 3（tech）、rarity 5；Trainer 表沒有 EX 欄位。",
      "沙奈朵可超級進化（MonsterVariation form 1，能力倍率 特攻 ×1.2、特防 ×1.2，megaScale）。拍組招式「打動心弦女演員之月亮之力」使用後變成超級沙奈朵直到對戰結束（op:mega）；耀眼給你看！在超級進化後多增加 3 條計量槽（cond: mega）；超級沙奈朵的被動「妖精屬性威力提升５」用 cond: mega 限定。",
      "被動「計量槽消耗增加威力提升５」：招式本身的威力 ×1.5（官方效果資料）、攻擊招式多用 1 條計量槽（gaugeCostDown −1）。「中毒灼傷麻痺同步」以 syncStatus 讓出招的對手也陷入同一種異常狀態（對手出招時才會發生）。",
      "「招式後計數加速」「招式後招式計量槽增加」「招式後招式次數回復」「攻擊時賦予…」等機率類被動依進階設定「有機率的追加效果」處理（預設當作沒發生）；妖精屬性威力提升５、專屬幸運技能等數值依官方效果資料。",
      "石盤「依對手特攻降幅拍組招式威力↑」和超覺醒被動的「依特攻升幅拍組招式↑」依官方效果資料 16012801、16014401 逐階計算。",
      "要害攻擊＋是道具招式（Move.user 為寶可夢、u3=2，沒有計量槽消耗），耀眼給你看！是訓練家招式；掛在它們上的石盤被動依規則用 afterTrainer 加 moveId。",
      "專屬幸運技能：PotentialLot 707019（卡露妮的全神貫注）、707004 三選一（效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２）、806007（效果絕佳時威力提升３）；擊中要害時威力提升３是通用幸運技能，依其他拍組慣例不列入專屬清單。",
      "下降機率提升１依官方效果資料編成 ×２，套用到所有寶可夢招式（月亮之力降低特攻 30% → 60%）。特攻下降無效和解除妨害狀態用引擎的 statImmune／cureFirst 表示。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
