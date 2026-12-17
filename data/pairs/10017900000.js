/* 葉子（冠軍）＆火焰鳥 — 來源：brybry 遊戲資料表（trainerId 10017900000，2026-12-13 取得，首次推出 2023-08-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10017900000",
    "releaseDate": "2023-08-30",
    "name": "葉子（冠軍）＆火焰鳥",
    "short": "葉子（冠軍）",
    "mon": "火焰鳥",
    "type": "fire",
    "weak": "water",
    "role": "tech",
    "rarity": 5,
    "category": "master",
    "exRole": "support",
    "tags": [
      "火",
      "關都",
      "主角",
      "冠軍",
      "真新鎮"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "hp": 24,
        "type": "fire",
        "atk": 24
      },
      {
        "tag": "關都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "冠軍",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "真新鎮",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        101,
        179,
        254,
        551,
        615,
        679,
        871
      ],
      "atk": [
        20,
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
        20,
        69,
        114,
        290,
        330,
        370,
        490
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
        "id": 43,
        "name": "瞪眼",
        "desc": "降低對手的防禦１階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1
          }
        ]
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ]
      },
      {
        "id": 6027,
        "name": "炎翼之閃焰衝鋒",
        "desc": "【開放條件】對手的場地上有屬性抵抗降低的寶可夢時【封印條件】對手的場地上變為沒有屬性抵抗降低的寶可夢時解除自己的冰凍狀態。當對手的能力處於降低狀態時，還會再讓該能力降低的幅度變成２倍。首次使出此招式攻擊成功時，會將天氣變成日照強烈的狀態。有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "buddy",
        "type": "fire",
        "cat": "phys",
        "power": 150,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "doubleStages",
            "who": "hitTargets"
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ],
        "onFirstHit": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ],
        "requires": {
          "k": "enemyRebuff"
        },
        "requiresLabel": "對手要有屬性抵抗降低",
        "thawsUser": true,
        "notes": "「當對手的能力處於降低狀態時，還會再讓該能力降低的幅度變成２倍」用 doubleStages 表示，在這一招的傷害之後才加倍（最多 −6）。開放條件「對手的場地上有屬性抵抗降低的寶可夢時」用 enemyRebuff 判斷，封印條件（對手的場地上變為沒有屬性抵抗降低的寶可夢時）也是同一個條件，所以每次使用都會檢查。"
      },
      {
        "id": 10179,
        "name": "邁向榮耀的燈火",
        "desc": "提高自己的攻擊和特攻６階段。提高自己的擊中要害率３階段。",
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
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6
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
      "id": 97300,
      "name": "對寶可夢的愛熾熱燃燒之大字爆炎",
      "desc": "對手的能力降低得越多，威力就越大。",
      "group": "sync",
      "type": "fire",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "enemy",
      "notes": "依 Pasionavi，目標能力降幅合計每階 +120% ÷ 18，18 階達到 ×2.2。"
    },
    "max": null,
    "passives": [
      {
        "id": 28012001,
        "name": "關都的鬥志",
        "desc": "提高我方全體拍組的物理招式威力２０％。減輕我方全體拍組受到物理招式攻擊時的傷害２５％。當我方隊伍中擁有關都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "關都",
            "cap": 0.5,
            "cat": "phys"
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 99013001,
        "name": "真新的愛情",
        "desc": "當使出以對手為對象的寶可夢的變化招式時，會降低對手的攻擊、特攻和特防１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "atk",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 99013101,
        "name": "照亮夜空的白炎",
        "desc": "首次使出以對手為對象的寶可夢的變化招式時，會降低對手的火屬性抵抗１階段。首次使出以對手為對象的拍組招式成功時，會降低對手的火屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "fire",
                "n": -1
              }
            ]
          },
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "fire",
                "n": -1
              }
            ]
          }
        ],
        "notes": "降低的是「火屬性抵抗」１階段：說明文字裡的參照訊息 40000231，依相鄰編號（40000230 一般、40000234 草、40000236 格鬥屬性抵抗）推得是火。變化招式那段寫的是使出時（日文「つかったとき」、英文「uses」），拍組招式那段才寫成功時（「成功したとき」），所以變化招式沒命中也會降低；葉子的變化招式只有以對手全體為對象的瞪眼，所以降低對手全體。"
      },
      {
        "id": 17012301,
        "name": "晴天時異常狀態妨害無效Ｇ",
        "desc": "當天氣為日照強烈時，我方全體拍組不會陷入異常狀態、畏縮狀態、混亂狀態或束縛狀態。",
        "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"],
        "immuneIf": "sunny"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1001790000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001790001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001790002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001790003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001790004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001790005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001790006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001790007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001790008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001790009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001790010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "炎翼之閃焰衝鋒：威力+3",
        "kind": "power",
        "moveId": 6027,
        "value": 3
      },
      {
        "cell": 1001790011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "炎翼之閃焰衝鋒：威力+3",
        "kind": "power",
        "moveId": 6027,
        "value": 3
      },
      {
        "cell": 1001790012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "炎翼之閃焰衝鋒：威力+3",
        "kind": "power",
        "moveId": 6027,
        "value": 3
      },
      {
        "cell": 1001790013,
        "x": 2, "y": 3, "z": -5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1001790014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手防禦降幅威力↑",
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
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅／降幅威力提升」既有的編碼：每階 5%、最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1001790015,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "異常機率提升４",
        "kind": "passive",
        "effect": {
          "id": 22010104,
          "statusChanceMultiplier": 5,
          "statusFamily": "abnormal",
          "notes": "異常機率提升４：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（４階 ×５），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：炎翼之閃焰衝鋒的灼傷 10% → 50%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1001790016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後場地招式計量槽加速",
        "kind": "passive",
        "effect": {
          "id": 19023901,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1001790017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001790018,
        "x": -3, "y": 1, "z": 2,
        "energy": 5,
        "orbs": 60,
        "name": "攻擊下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020101,
          "statImmune": [
            "atk"
          ]
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1001790019,
        "x": -2, "y": 0, "z": 2,
        "energy": 7,
        "orbs": 84,
        "name": "邁向榮耀的燈火：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10179,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10179,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10179,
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
        "cell": 1001790020,
        "x": -3, "y": 0, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1001790021,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001790022,
        "x": -2, "y": -1, "z": 3,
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
        "cell": 1001790023,
        "x": -3, "y": -1, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1001790024,
        "x": -1, "y": -2, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1001790025,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "傷藥：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001790026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001790027,
        "x": 3, "y": -2, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "特攻下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1001790028,
        "x": 2, "y": -2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "瞪眼：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 43,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 43,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001790029,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001790030,
        "x": 3, "y": -3, "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "瞪眼：對手中招後賦予混亂４",
        "kind": "passive",
        "moveId": 43,
        "effect": {
          "id": 17040704,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 43,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率讓對手混亂，依「有機率的追加效果」設定（預設當作沒發生）；瞪眼是變化招式，所以用 afterMove 而不是 afterAttackHit。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1001790031,
        "x": 2, "y": -3, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "寶可夢使出變化招式時賦予物理增強(１)２",
        "kind": "passive",
        "effect": {
          "id": 17047902,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這組只有瞪眼一招是寶可夢的變化招式（傷藥是道具）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，有３０％的機率會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1001790032,
        "x": 1, "y": -3, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "瞪眼：寶可夢首次使出變化招式時計數加速１",
        "kind": "passive",
        "moveId": 43,
        "effect": {
          "id": 15012001,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 43,
              "firstMoveUse": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「寶可夢首次使出變化招式時」：這組唯一的寶可夢變化招式是瞪眼，用瞪眼的首次使用判斷。"
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1001790033,
        "x": 3, "y": -4, "z": 1,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "對寶可夢的愛熾熱燃燒之大字爆炎：威力+25",
        "kind": "power",
        "moveId": 97300,
        "value": 25
      },
      {
        "cell": 1001790034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後變成晴天",
        "kind": "passive",
        "effect": {
          "id": 19021101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "sunny",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將天氣變成日照強烈的狀態。"
      },
      {
        "cell": 1001790035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001790036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001790037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001790038,
        "x": -3, "y": 4, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "灼傷無效",
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1001790039,
        "x": -2, "y": 4, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "炎翼之閃焰衝鋒：威力+3",
        "kind": "power",
        "moveId": 6027,
        "value": 3
      },
      {
        "cell": 1001790040,
        "x": -3, "y": 5, "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "炎翼之閃焰衝鋒：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 6027,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6027,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001790041,
        "x": -1, "y": 4, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "炎翼之閃焰衝鋒：威力+3",
        "kind": "power",
        "moveId": 6027,
        "value": 3
      },
      {
        "cell": 1001790042,
        "x": -2, "y": 5, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1001790043,
        "x": -3, "y": 6, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "對寶可夢的愛熾熱燃燒之大字爆炎：威力+25",
        "kind": "power",
        "moveId": 97300,
        "value": 25
      },
      {
        "cell": 1001790044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手能力降幅拍組招式威力提升",
        "kind": "passive",
        "effect": {
          "id": 16014201,
          "power": [{ "scope": "sync", "perTotalStage": 0.06666666666666667, "cap": 1.2, "target": "enemy" }],
          "notes": "遊戲資料沒有倍率數字。每階 +6.67%、上限 +120%（降低 18 階）是兩個來源一致的估值：Bulbapedia 的 Power Play 技能頁摘要（尚未直接核對原頁），和 PoMaTools 網頁程式碼裡拍組招式「所有能力加總」的倍率表。把這個目標對手所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）降低的階數加總，上升的不算。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1001790045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時間延長３",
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
        "cell": 1001790046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "對寶可夢的愛熾熱燃燒之大字爆炎：威力+25",
        "kind": "power",
        "moveId": 97300,
        "value": 25
      },
      {
        "cell": 1001790047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "對寶可夢的愛熾熱燃燒之大字爆炎：威力+25",
        "kind": "power",
        "moveId": 97300,
        "value": 25
      },
      {
        "cell": 1001790048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "燈火山的原始風景",
        "kind": "passive",
        "effect": {
          "id": 99038801,
          "power": [
            {
              "scope": "moveAndSync",
              "who": "allies",
              "value": 0.2,
              "cond": "sunny"
            }
          ],
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "sunny",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch"
                }
              ]
            }
          ],
          "notes": "PassiveSkillChild：13082802（晴天時寶可夢招式及拍組招式↑Ｇ２，等級 2 → +20%）、17092009（晴天時攻擊時賦予畏縮９，說明沒有機率，當作 100%）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高我方全體拍組的招式和拍組招式的威力。當天氣為日照強烈且使出招式攻擊成功時，會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1001790049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "首次拍組招式後計數加速３",
        "kind": "passive",
        "effect": {
          "id": 15010303,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少３次。"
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
        ]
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。"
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
        ]
      }
    ],
    "notes": [
      "關都的鬥志「減輕我方全體拍組受到物理招式攻擊時的傷害」不影響輸出，未編碼。",
      "炎翼之閃焰衝鋒「當對手的能力處於降低狀態時，還會再讓該能力降低的幅度變成２倍」用 doubleStages 表示；開放條件（對手的場地上有屬性抵抗降低的寶可夢）用 enemyRebuff 判斷，可由「照亮夜空的白炎」降低火屬性抵抗來開放。",
      "石盤未編碼「無傷上場時挺住」（引擎沒有追蹤挺住狀態）、「ＨＰ回復招式回復量增加１」（沒有公布提高多少）。「異常機率提升４」依「等級＋1」約定編成 ×５（炎翼之閃焰衝鋒的灼傷 10% → 50%），是推測。",
      "石盤「依對手防禦降幅威力↑」的每階 5%、最多 +30% 是引擎對同類被動既有的編碼，遊戲資料沒有倍率數字。",
      "石盤「燈火山的原始風景」的「提高我方全體拍組的招式和拍組招式的威力」用 PassiveSkillChild 13082802 的等級 2 → +20%；「使出招式攻擊成功時讓對手陷入畏縮狀態」用 17092009，說明沒有機率，當作 100%。",
      "石盤「邁向榮耀的燈火：招式後招式次數回復2」、「傷藥：招式後招式次數回復3」分別是 30%、40% 機率，依「有機率的追加效果」設定。",
      "專屬幸運技能「拍組招式效果絕佳時威力↑５」遊戲資料沒有倍率數字，依通用規則等級 × 10% = +50%。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
