/* 丹帝＆噴火龍 — 來源：brybry 遊戲資料表（trainerId 10247000000，2026-12-13 取得，首次推出 2021-02-26）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10247000000",
    "releaseDate": "2021-02-26",
    "name": "丹帝＆噴火龍",
    "short": "丹帝",
    "mon": "噴火龍",
    "type": "fire",
    "weak": "electric",
    "role": "strikeS",
    "rarity": 5,
    "category": "master",
    "exRole": "support",
    "tags": [
      "火",
      "伽勒爾",
      "冠軍",
      "對戰設施的強者",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "火", "type": "fire", "atk": 30},
      {"tag": "伽勒爾", "atk": 8},
      {"tag": "冠軍", "atk": 8},
      {"tag": "對戰設施的強者", "atk": 8},
      {"tag": "我行我素", "atk": 9}
    ],
    "stats": {
      "hp": [
        101,
        185,
        263,
        582,
        650,
        718,
        922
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
        16,
        35,
        53,
        119,
        135,
        151,
        199
      ],
      "spa": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
      ],
      "spd": [
        16,
        35,
        53,
        119,
        135,
        151,
        199
      ],
      "spe": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 542,
        "name": "暴風",
        "desc": "當天氣為下雨時，攻擊必定會命中。有３０％的機率會讓對手陷入混亂狀態。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 126,
        "acc": 70,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "sureHitIf": "rain",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 0.3
          }
        ],
        "notes": "「當天氣為下雨時，攻擊必定會命中」以 sureHitIf 表示；３０％混亂依「有機率的追加效果」設定。"
      },
      {
        "id": 89,
        "name": "地震",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 517,
        "name": "煉獄",
        "desc": "讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 183,
        "acc": 50,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 1
          }
        ]
      },
      {
        "id": 12470,
        "name": "見識我們的實力！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊和特攻２階段。提高自己的擊中要害率１階段。讓自己變成下次計量槽消耗０狀態。降低自己的防禦和特防１階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1
          },
          {
            "op": "freeNext",
            "who": "self"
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
      "id": 81800,
      "name": "不敗王者的絕招之大字爆炎",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fire",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7047,
      "name": "超極巨地獄滅焰",
      "desc": "讓對手場地變成火傷害場地。 （火傷害場地：此狀態會讓拍組在每次行動時受到火屬性的傷害。）",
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
          "op": "hazard",
          "type": "fire"
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「極巨飛衝」（飛行、特殊，7008，提高我方全體速度２階段）、moveDynamax2Id 是「極巨大地」（地面、物理，7011，提高我方全體特防２階段）、moveDynamax3Id 是「超極巨地獄滅焰」（火、特殊，7047）。max 取噴火龍的超極巨招式、也是和拍組同屬性的超極巨地獄滅焰，其他兩招（威力同為 400）在 otherMax。「讓對手場地變成火傷害場地」用 hazard: fire，只記種類，持續傷害不模擬。"
    },
    "otherMax": [
      {
        "id": 7008,
        "name": "極巨飛衝",
        "desc": "提高我方全體拍組的速度２階段。",
        "group": "max",
        "type": "flying",
        "cat": "spec",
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
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 28010101,
        "name": "伽勒爾的先驅",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有伽勒爾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "伽勒爾",
            "cap": 0.3
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 13030101,
        "name": "必中化",
        "desc": "招式必定會命中。",
        "sureHit": true
      },
      {
        "id": 13060402,
        "name": "寶可夢出招後招式次數回復２",
        "desc": "在寶可夢使出招式時，有３０％的機率會幫自己的招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "restoreUse",
                "n": 1,
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。這組有次數的只有訓練家招式「見識我們的實力！」。30% 機率依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 17043504,
        "name": "招式後下次效果絕佳威力提升４",
        "desc": "招式成功時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "seNext",
                "who": "self",
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "５０％機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1024700000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024700001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024700002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024700003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024700004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024700005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024700006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024700007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024700008,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024700009,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024700010,
        "x": 2, "y": 2, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "煉獄：威力+2",
        "kind": "power",
        "moveId": 517,
        "value": 2
      },
      {
        "cell": 1024700011,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "煉獄：威力+2",
        "kind": "power",
        "moveId": 517,
        "value": 2
      },
      {
        "cell": 1024700012,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "煉獄：威力+2",
        "kind": "power",
        "moveId": 517,
        "value": 2
      },
      {
        "cell": 1024700013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "煉獄：招式後招式計量槽增加５",
        "kind": "passive",
        "moveId": 517,
        "effect": {
          "id": 12020105,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 517,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.6
                }
              ]
            }
          ],
          "notes": "等級 5 → 60％機率（資料表數字），依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有６０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024700014,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1024700015,
        "x": 1, "y": 4, "z": -5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "name": "煉獄：威力+3",
        "kind": "power",
        "moveId": 517,
        "value": 3
      },
      {
        "cell": 1024700016,
        "x": 2, "y": 4, "z": -6,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 3,
        "name": "無傷上場時下次效果絕佳威力提升",
        "kind": "passive",
        "effect": {
          "id": 13015001,
          "triggers": [
            {
              "on": "battleStart",
              "if": "unscathed",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "「ＨＰ全滿的狀態上場時」：引擎假設拍組 HP 全滿，上場時一律發動。"
        },
        "encoded": true,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1024700017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024700018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024700019,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024700020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024700021,
        "x": -2, "y": -2, "z": 4,
        "energy": 4,
        "orbs": 48,
        "name": "地震：威力+3",
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1024700022,
        "x": -3, "y": -2, "z": 5,
        "energy": 7,
        "orbs": 84,
        "name": "上場時下次必中要害",
        "kind": "passive",
        "effect": {
          "id": 17041201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "critNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會讓自己變成下次必中要害狀態。"
      },
      {
        "cell": 1024700023,
        "x": -1, "y": -3, "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "暴風：威力+3",
        "kind": "power",
        "moveId": 542,
        "value": 3
      },
      {
        "cell": 1024700024,
        "x": -2, "y": -3, "z": 5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1024700025,
        "x": -3, "y": -3, "z": 6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "拍組招式後招式計量槽增加６",
        "kind": "passive",
        "effect": {
          "id": 12020206,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "gauge",
                  "n": 6
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己增加６條招式計量槽。"
      },
      {
        "cell": 1024700026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後招式次數回復１",
        "kind": "passive",
        "effect": {
          "id": 16020101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1024700027,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手灼傷時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13011303,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1024700028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024700029,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024700030,
        "x": 2, "y": -2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "暴風：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 542,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 542,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024700031,
        "x": 1, "y": -2, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "暴風：威力+3",
        "kind": "power",
        "moveId": 542,
        "value": 3
      },
      {
        "cell": 1024700032,
        "x": 3, "y": -3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "暴風：威力+3",
        "kind": "power",
        "moveId": 542,
        "value": 3
      },
      {
        "cell": 1024700033,
        "x": 2, "y": -3, "z": 1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "暴風：威力+3",
        "kind": "power",
        "moveId": 542,
        "value": 3
      },
      {
        "cell": 1024700034,
        "x": 1, "y": -3, "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1024700035,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後解除能力下降３",
        "kind": "passive",
        "effect": {
          "id": 18080303,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "clearDrops",
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，有４０％的機率會讓自己被降低的能力回到初始狀態。"
      },
      {
        "cell": 1024700036,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手灼傷時拍組招式↑５",
        "kind": "passive",
        "effect": {
          "id": 16012905,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1024700037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024700038,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024700039,
        "x": -2, "y": 2, "z": 0,
        "energy": 4,
        "orbs": 48,
        "name": "地震：威力+3",
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1024700040,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024700041,
        "x": -3, "y": 3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "地震：威力+3",
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1024700042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "地震：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 89,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 89,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024700043,
        "x": -1, "y": 3, "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "地震：威力+3",
        "kind": "power",
        "moveId": 89,
        "value": 3
      },
      {
        "cell": 1024700044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "危機時解除能力下降至多一次９",
        "kind": "passive",
        "effect": {
          "id": 18080209,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "clearDrops"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在陷入危機時會讓自己被降低的能力回到初始狀態。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1024700045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢出招後速度↑２",
        "kind": "passive",
        "effect": {
          "id": 18040502,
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
          "notes": "30％機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會提高自己的速度１階段。"
      },
      {
        "cell": 1024700046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "不敗王者的絕招之大字爆炎：威力+25",
        "kind": "power",
        "moveId": 81800,
        "value": 25
      },
      {
        "cell": 1024700047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "不敗王者的絕招之大字爆炎：威力+25",
        "kind": "power",
        "moveId": 81800,
        "value": 25
      },
      {
        "cell": 1800100598,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "對手火傷害場地時攻擊時下次不消耗計量槽９",
        "kind": "passive",
        "effect": {
          "id": 17081409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "hazard",
                "type": "fire"
              },
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "條件「對手場地為火傷害場地」用 hazard: fire；火傷害場地由超極巨地獄滅焰設定。"
        },
        "encoded": true,
        "desc": "當對手場地為火傷害場地且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1800100599,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "寶可夢／拍組／拍組極巨化招式效果絕佳時威力↑５",
        "kind": "passive",
        "effect": {
          "id": 13017105,
          "power": [
            {
              "scope": "all",
              "value": 0.5,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；寶可夢招式、拍組招式、拍組極巨化招式都適用。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。當效果絕佳時，會提高該拍組招式的威力。當效果絕佳時，會提高該拍組極巨化招式的威力。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex16014603",
        "id": 16014603,
        "name": "拍組極巨化招式效果絕佳時威力提升３",
        "desc": "當效果絕佳時，會提高該拍組極巨化招式的威力。",
        "power": [
          {
            "scope": "max",
            "value": 0.3,
            "cond": "superEffective"
          }
        ],
        "notes": "等級 3 → 拍組極巨化招式威力 +30%（通用規則：等級 × 10%）。丹帝專用潛能餅乾１（itemId 540000000087）。"
      },
      {
        "key": "ex99033001",
        "id": 99033001,
        "name": "丹帝的全力以赴",
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少３次。使出拍組極巨化招式後，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "syncCd",
                "n": -3
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 3
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 3
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：15011703 拍組極巨化招式後計數加速３、17087103 拍組極巨化招式後物理／特殊增強３。塔專用的潛能餅乾２（itemId 540000000153）。"
      },
      {
        "key": "ex13010405",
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。丹帝專用潛能餅乾２（itemId 540000000622，只有這一個）；也在塔專用的潛能餅乾１（itemId 540000000292）的三選一裡。"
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
        ],
        "notes": "塔專用的潛能餅乾１（itemId 540000000292，三選一之一）。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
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
        "notes": "塔專用的潛能餅乾１（itemId 540000000292，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 1、PoMaTools exRole 2：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeS、exRole support。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，ScoutPickup 把這組拍組列為精選的搜尋（7 個 scoutId）的 includePairTypes 都是只有 MasterFair 一種。首次推出日期 2021-02-26 取自 PoMaTools 的 _startDate（UTC）。",
      "資料表沒有超覺醒（TrainerSpecialAwaking）資料，saPassive 為 null。",
      "極巨化：遊戲裡極巨化後有三招（極巨飛衝、極巨大地、超極巨地獄滅焰），引擎把極巨化當成每場一次的單一行動，三招都可以選：max 是超極巨地獄滅焰（見該招的 notes），極巨飛衝、極巨大地在 otherMax；火傷害場地的持續傷害未模擬。",
      "「伽勒爾的先驅」減輕我方全體受到招式攻擊時的傷害（含伽勒爾標籤加成）只影響我方受傷，未模擬。",
      "暴風「當天氣為下雨時必定命中」用 sureHitIf: rain；這組另有必中化被動，所有招式必中。暴風的３０％混亂、煉獄的灼傷依既有編碼（灼傷 100%）。",
      "見識我們的實力！：「發動拍組招式所需的行動數減少１次」「提高自己的擊中要害率１階段」「降低自己的防禦和特防１階段」皆以對應效果編碼；使用次數 1。",
      "石盤「首次拍組招式後招式次數回復１」和被動「寶可夢出招後招式次數回復２」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（這組只有訓練家招式），見該格和被動的 notes。",
      "石盤「無傷上場時下次效果絕佳威力提升」以 battleStart 加 unscathed 條件編碼（引擎假設 HP 全滿）；「上場時下次必中要害」以 battleStart 的 critNext 編碼。",
      "石盤「對手灼傷時威力提升３」「對手灼傷時拍組招式↑５」「寶可夢／拍組／拍組極巨化招式效果絕佳時威力↑５」的 +30%／+50%／+50% 依通用規則階級 × 10%（見 FORMAT.md），遊戲資料沒有直接寫百分比。",
      "石盤「招式後招式計量槽增加５」（60％）、「增加３」（40％）、「寶可夢出招後速度↑２」（30％）和被動「招式後下次效果絕佳威力提升４」（50％）都依「有機率的追加效果」設定，預設當作沒發生。",
      "石盤「對手火傷害場地時攻擊時下次不消耗計量槽９」用 hazard: fire 條件，火傷害場地由超極巨地獄滅焰設定。",
      "專屬幸運技能：「拍組極巨化招式效果絕佳時威力提升３」為丹帝專用潛能餅乾１（itemId 540000000087）；「效果絕佳時威力提升５」為丹帝專用潛能餅乾２（itemId 540000000622）；「丹帝的全力以赴」為塔專用的潛能餅乾２（itemId 540000000153）；「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」另為塔專用的潛能餅乾１（itemId 540000000292，PotentialLot 707004 三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
