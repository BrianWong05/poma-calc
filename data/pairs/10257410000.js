/* 奇巴納（2025新春）＆沙螺蟒 — 來源：brybry 遊戲資料表（trainerId 10257410000，2026-12-14 取得，首次推出 2025-01-03）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10257410000",
    "releaseDate": "2025-01-03",
    "name": "奇巴納（2025新春）＆沙螺蟒",
    "short": "奇巴納（2025新春）",
    "mon": "沙螺蟒",
    "type": "ground",
    "weak": "water",
    "role": "support",
    "exRole": "sprint",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "地面",
      "伽勒爾",
      "道館館主",
      "季節服裝",
      "圍巾"
    ],
    "themeSkills": [
      {"tag": "地面", "hp": 60},
      {"tag": "伽勒爾", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "季節服裝", "hp": 15},
      {"tag": "圍巾", "hp": 15}
    ],
    "stats": {
      "hp": [
        96,
        174,
        249,
        546,
        610,
        674,
        866
      ],
      "atk": [
        19,
        49,
        76,
        186,
        210,
        234,
        306
      ],
      "def": [
        18,
        58,
        97,
        251,
        283,
        315,
        411
      ],
      "spa": [
        13,
        38,
        62,
        150,
        170,
        190,
        250
      ],
      "spd": [
        10,
        49,
        85,
        228,
        260,
        292,
        388
      ],
      "spe": [
        13,
        50,
        86,
        229,
        257,
        285,
        369
      ]
    },
    "moves": [
      {
        "id": 189,
        "name": "擲泥",
        "desc": "降低對手的命中率１階段。",
        "group": "move",
        "type": "ground",
        "cat": "spec",
        "power": 13,
        "acc": 90,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1
          }
        ]
      },
      {
        "id": 157,
        "name": "岩崩",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 105,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ],
        "notes": "畏縮 30% 為機率效果，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 6098,
        "name": "沙縛之大蛇瞪眼",
        "desc": "【開放條件】天氣變成沙暴時【封印條件】沙暴被解除時招式必定會命中。降低對手的防禦、特防和速度１階段。讓對手陷入麻痺狀態。",
        "group": "buddy",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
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
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis"
          }
        ],
        "requires": {
          "k": "weather",
          "key": "sandstorm"
        },
        "requiresLabel": "天氣變成沙暴時",
        "notes": "開放條件「天氣變成沙暴時」、封印條件「沙暴被解除時」以「需要沙暴天氣」表示：場上有沙暴才能使出，使用當下檢查，所以沙暴解除後也會封印。招式必定會命中（引擎本來就當作命中）。遊戲資料沒有麻痺的機率數字，編成必定麻痺。"
      },
      {
        "id": 12578,
        "name": "別小看人了！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的擊中要害率３階段。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 3
          },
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
    "sync": {
      "id": 114100,
      "name": "拍下絕讚瞬間之地面衝擊",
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
      "id": 7012,
      "name": "極巨大地",
      "desc": "提高我方全體拍組的特防２階段。",
      "group": "max",
      "type": "ground",
      "cat": "spec",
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
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「極巨大地」（地面，7012，提高我方全體特防２階段）、moveDynamax2Id 是「極巨岩石」（岩石，7013，物理，把天氣變成沙暴）、moveDynamax3Id 是「極巨防壁」（一般，7039，讓我方變成下次傷害防禦狀態）。max 取與拍組屬性相同的「極巨大地」（沿用其他拍組的取法），極巨岩石（物理）和極巨防壁在 otherMax；極巨防壁的防禦狀態未編碼。"
    },
    "otherMax": [
      {
        "id": 7013,
        "name": "極巨岩石",
        "desc": "會將天氣變成沙暴。",
        "group": "max",
        "type": "rock",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "weather",
            "key": "sandstorm",
            "ex": false
          }
        ]
      },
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
        "id": 99020701,
        "name": "掀起猛烈的沙暴吧！",
        "desc": "受到招式攻擊時，會將天氣變成沙暴。受到招式攻擊時，會提高我方全體拍組的閃避率２階段。我方全體拍組不會受到沙暴所造成的傷害。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "weather",
                "key": "sandstorm",
                "ex": false
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "eva",
                "n": 2
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild 19052209、17014101、18118809。「我方全體拍組不會受到沙暴所造成的傷害」不影響輸出，未編碼。沙縛之大蛇瞪眼和沙暴相關石盤要有沙暴天氣才有作用。"
      },
      {
        "id": 99020801,
        "name": "天翻地覆的紀念自拍",
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會回復自己的ＨＰ。當對手使出以自己為對象的攻擊招式失敗時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。當對手使出以自己為對象的攻擊招式失敗時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "foeMiss",
            "do": [
              {
                "op": "healMaxHp",
                "who": "self",
                "percent": 6.25
              },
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
              },
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「會回復自己的ＨＰ」說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
      },
      {
        "id": 11015009,
        "name": "攻擊麻痺中的對手時ＨＰ回復Ｇ９",
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會回復我方全體拍組的ＨＰ。",
        "notes": "當對手陷入麻痺狀態且使出招式攻擊成功時回復我方全體拍組的 HP，不影響輸出，未編碼。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1025741000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025741001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1025741002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025741003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025741004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025741005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025741006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025741007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025741008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025741009,
        "x": 3, "y": 1, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "擲泥：威力+4",
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1025741010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "擲泥：威力+4",
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1025741011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "擲泥：威力+4",
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1025741012,
        "x": 3, "y": 2, "z": -5,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025741013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "擲泥：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 189,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 189,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025741014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊麻痺中的對手時攻擊特攻↑Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 18119809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「對手陷入麻痺狀態且使出招式攻擊成功時」以 afterAttackHit＋hitTargetIf 編碼：岩崩打到的對手有一隻麻痺就算，不必是選的那一隻（官方效果資料 18119809 的對手條件是每個打到的對手分開看，和打全體時降低對手能力的「攻擊…中的對手時」相同）；打到幾隻麻痺的都只加一次，是推測。階級 9 = 必定發動。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會提高我方全體拍組的攻擊和特攻１階段。"
      },
      {
        "cell": 1025741015,
        "x": 3, "y": 3, "z": -6,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "擲泥：命中率+10",
        "kind": "accuracy",
        "moveId": 189,
        "value": 10
      },
      {
        "cell": 1025741016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "擲泥：招式後招式計量槽增加９",
        "kind": "passive",
        "moveId": 189,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 189,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動，計量槽 +1。"
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025741017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025741018,
        "x": -3, "y": 0, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025741019,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "岩崩：威力+3",
        "kind": "power",
        "moveId": 157,
        "value": 3
      },
      {
        "cell": 1025741020,
        "x": -2, "y": -1, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "岩崩：威力+3",
        "kind": "power",
        "moveId": 157,
        "value": 3
      },
      {
        "cell": 1025741021,
        "x": -3, "y": -1, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "岩崩：威力+3",
        "kind": "power",
        "moveId": 157,
        "value": 3
      },
      {
        "cell": 1025741022,
        "x": -1, "y": -2, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "岩崩：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 157,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 157,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025741023,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "首次陷入畏縮、混亂或束縛時解除；只影響我方受到的妨害狀態。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1025741024,
        "x": -3, "y": -2, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次危機時ＨＰ回復４",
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
        "cell": 1025741025,
        "x": -1, "y": -3, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "岩崩：妨害機率提升１",
        "kind": "passive",
        "moveId": 157,
        "effect": {
          "id": 22010201,
          "moveId": 157,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍（岩崩的畏縮 30% 變 60%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1025741026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025741027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025741028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025741029,
        "x": 3, "y": -4, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "岩崩：威力+3",
        "kind": "power",
        "moveId": 157,
        "value": 3
      },
      {
        "cell": 1025741030,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "岩崩：威力+3",
        "kind": "power",
        "moveId": 157,
        "value": 3
      },
      {
        "cell": 1025741031,
        "x": 1, "y": -4, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "岩崩：命中率+10",
        "kind": "accuracy",
        "moveId": 157,
        "value": 10
      },
      {
        "cell": 1025741032,
        "x": 3, "y": -5, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025741033,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal",
          "notes": "首次陷入異常狀態時解除；只影響我方受到的異常狀態。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1025741034,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組極巨化招式後物理／特殊增強Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 17069901,
          "triggers": [
            {
              "on": "afterMax",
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
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1025741035,
        "x": 3, "y": -6, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "別小看人了！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12578,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12578,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12578,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1025741036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組極巨化招式後計數加速２",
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
        "cell": 1025741037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025741038,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "擲泥：威力+4",
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1025741039,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "擲泥：威力+4",
        "kind": "power",
        "moveId": 189,
        "value": 4
      },
      {
        "cell": 1025741040,
        "x": -2, "y": 3, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "麻痺無效",
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1025741041,
        "x": -1, "y": 3, "z": -2,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "沙暴時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "沙暴時招式計量槽加速２（沿用其他拍組對同類被動的編碼：加速值 = 等級）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1025741042,
        "x": -3, "y": 4, "z": -1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "沙暴時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040901,
          "notes": "沙暴時每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為沙暴時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1025741043,
        "x": -2, "y": 4, "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "麻痺中的對手失敗率提升５",
        "kind": "passive",
        "effect": {
          "id": 17050605,
          "notes": "增加對手因麻痺而行動失敗的機率：引擎不模擬對手的行動失敗，未編碼。"
        },
        "encoded": false,
        "desc": "增加對手因陷入麻痺狀態而導致招式失敗的機率。"
      },
      {
        "cell": 1025741044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手失敗時防禦特防提升Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 18105509,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "def",
                        "n": 1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "spd",
                        "n": 1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "def",
                        "n": 1
                      },
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "spd",
                        "n": 1
                      }
                    ]
                  ],
                  "best": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會提高我方全體拍組的防禦或特防１階段，或是兩種皆會提高１階段。"
      },
      {
        "cell": 1025741045,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手失敗時能力２↑Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 18119909,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1025741046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "拍下絕讚瞬間之地面衝擊：威力+25",
        "kind": "power",
        "moveId": 114100,
        "value": 25
      },
      {
        "cell": 1025741047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "拍下絕讚瞬間之地面衝擊：威力+25",
        "kind": "power",
        "moveId": 114100,
        "value": 25
      },
      {
        "cell": 1025741048,
        "x": 0, "y": 2, "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+20",
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1025741049,
        "x": 0, "y": 4, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "對手失敗時賦予物理／特殊增強(１)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17076209,
          "triggers": [
            {
              "on": "foeMiss",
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
          "notes": "階級 9 = 必定發動。"
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1025741050,
        "x": -2, "y": 5, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "沙暴時間延長５",
        "kind": "passive",
        "effect": {
          "id": 19021905,
          "extends": [
            {
              "field": "weather",
              "key": "sandstorm",
              "sec": 50
            }
          ],
          "notes": "延長５ = 階級 5 × 10 秒。"
        },
        "encoded": true,
        "desc": "天氣變成沙暴的瞬間在場上時，會延長沙暴的持續時間。"
      },
      {
        "cell": 1025741051,
        "x": 0, "y": -2, "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+20",
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1025741052,
        "x": 0, "y": -4, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿時上場會變成挺住狀態：引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1025741053,
        "x": -2, "y": -3, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "沙暴時威力↑Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 13082602,
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "等級 2 → +20%（官方效果資料 13082602）；範圍是我方全體拍組的招式。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，會提高我方全體拍組的招式的威力。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex11012701",
        "id": 11012701,
        "name": "首次拍組招式後ＨＰ中回復Ｇ１",
        "desc": "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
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
        ],
        "notes": "奇巴納（２０２５新春）專用潛能餅乾１（itemId 540000000093，PotentialLot 60109）。"
      },
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000534，PotentialLot 707005，三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000534，三選一之一）。"
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000534，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 2；Trainer 表沒有 exRole／EX 欄位，exRole 採 PoMaTools meta.exRole 4（_exRoleDate 1735884000000，這組拍組在 v2.70 之後才有 EX 體系）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role support、exRole sprint。",
      "分類 seasonal（PoMaTools meta.exclusivity 3）：Trainer 表 exclusivity 是 3、scoutMethod 是 1。首次推出日期 2025-01-03 取自 PoMaTools sync_meta_list 的 meta._startDate（1735884000000，UTC 06:00）。",
      "沒有超級進化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有資料）。有極巨化（MonsterVariation form 4，PoMaTools features.dynamax 為 true）：三個極巨化招式裡引擎只能放一個，取「極巨大地」，詳見 max 的備註。",
      "沙縛之大蛇瞪眼是同步招式（Move.group Buddy，不耗使用次數、必定命中）：開放條件「天氣變成沙暴時」以 requires（沙暴天氣）表示。別小看人了！是訓練家招式（使用次數 1、不耗計量槽）；石盤「招式後招式次數回復２」掛在它上面，因此用 afterTrainer 觸發（30%，依「有機率的追加效果」設定）。",
      "被動「攻擊麻痺中的對手時ＨＰ回復Ｇ９」沒有編碼，不影響輸出。",
      "石盤「攻擊麻痺中的對手時攻擊特攻↑Ｇ９」以 afterAttackHit＋對手麻痺條件編碼（提高我方全體攻擊和特攻 1 階段，階級 9 = 必定發動）。「拍組極巨化招式後物理／特殊增強Ｇ１」「拍組極巨化招式後計數加速２」以 afterMax 觸發。「沙暴時招式計量槽加速２」以 gaugeAccel（沙暴時 ×[1＋2×25%÷拍組數]）表示。",
      "「妨害機率提升１」依官方效果資料成功率 ×２，岩崩的畏縮 30% 變 60%。",
      "「麻痺中的對手失敗率提升５」「沙暴時ＨＰ回復１」都和對手行動失敗或 HP 回復有關，未編碼；「解除妨害狀態」「解除異常狀態」「麻痺無效」只在對手的效果打到我方時才有意義，依既有編碼（cureFirst、immune）。",
      "「招式後招式計量槽增加３」（40%）為機率效果，依「有機率的追加效果」設定（預設當作沒發生）；「招式後招式計量槽增加９」是必定發動。",
      "專屬幸運技能：「首次拍組招式後ＨＰ中回復Ｇ１」為奇巴納（２０２５新春）專用潛能餅乾１（itemId 540000000093，PotentialLot 60109）；「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」為塔專用潛能餅乾１（itemId 540000000534，PotentialLot 707005，三選一；PoMaTools 顯示的塔餅乾 itemId 是 540000000139，這裡以遊戲資料的 PotentialItem 為準）。",
      "石盤 cellId 1025741048–1025741053 這 6 格取自遊戲 2.76（AbilityPanel 的時程 chara_8120_0108_FOREVER，2027-01-08 06:00 UTC 開放）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
