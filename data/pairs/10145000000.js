/* 伯特＆爆香猿 — 來源：brybry 遊戲資料表（trainerId 10145000000，2026-12-14 取得，首次推出 2025-10-23）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10145000000",
    "releaseDate": "2025-10-23",
    "name": "伯特＆爆香猿",
    "short": "伯特",
    "mon": "爆香猿",
    "type": "fire",
    "weak": "rock",
    "role": "strikeP",
    "exRole": "sprint",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "火",
      "合眾",
      "道館館主",
      "烹飪"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "type": "fire",
        "atk": 30
      },
      {
        "tag": "合眾",
        "atk": 8
      },
      {
        "tag": "道館館主",
        "atk": 8
      },
      {
        "tag": "烹飪",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        92,
        168,
        240,
        526,
        586,
        646,
        826
      ],
      "atk": [
        20,
        66,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        12,
        33,
        51,
        128,
        144,
        160,
        208
      ],
      "spa": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spd": [
        12,
        33,
        51,
        128,
        144,
        160,
        208
      ],
      "spe": [
        9,
        53,
        95,
        260,
        296,
        332,
        440
      ]
    },
    "moves": [
      {
        "id": 6156,
        "name": "舞火之閃焰衝鋒",
        "desc": "【開放條件】我方場地變成任一鬥陣時【封印條件】無解除自己的冰凍狀態。攻擊必定會命中。降低對手的防禦１階段。有１０％的機率會讓對手陷入灼傷狀態。即使對象為複數，招式的威力與追加效果的成功率也不會降低。",
        "group": "buddy",
        "type": "fire",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ],
        "requires": "anyCircle",
        "requiresLabel": "需要任一鬥陣",
        "notes": "開放條件「我方場地變成任一鬥陣時」、封印條件「無」，以「需要任一鬥陣」表示：場上有任一鬥陣才能使出。「解除自己的冰凍狀態」不影響輸出，未模擬。灼傷 10% 是機率效果，依「有機率的追加效果」設定。"
      },
      {
        "id": 8212,
        "name": "合眾的熱情",
        "desc": "提高我方全體拍組的下次物理招式威力增強１階段。讓我方場地變成合眾鬥陣（物理）。合眾鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "move",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 1
          },
          {
            "op": "circle",
            "key": "unova_phys",
            "name": "合眾鬥陣（物理）",
            "cat": "phys",
            "tag": "合眾"
          }
        ],
        "notes": "合眾鬥陣（物理）的「減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依合眾標籤數量計算（基本 10%，我方每有 1 對合眾標籤拍組再 +10%，最多 40%；爆香猿自己也算 1 對，所以只有他 1 對時是 +20%）。"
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
        "target": "self"
      },
      {
        "id": 11450,
        "name": "狠狠燃燒！",
        "desc": "讓自己變成下次效果絕佳威力提升狀態。讓自己變成下次計量槽消耗０狀態。提高自己的下次拍組招式威力增強４階段。",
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
            "op": "seNext",
            "who": "self"
          },
          {
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "sync",
            "n": 4
          }
        ]
      }
    ],
    "sync": {
      "id": 122500,
      "name": "燃燒的紅色試煉之火之衝擊",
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
    "max": null,
    "passives": [
      {
        "id": 99034701,
        "name": "沸、騰、起、來、了！",
        "desc": "當我方將我方場地變成任一鬥陣時，會提高自己的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "teamSetCircle",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              }
            ]
          }
        ]
      },
      {
        "id": 99034501,
        "name": "絕妙溫度",
        "desc": "首次使出「合眾的熱情」時，將會發揮下列所有效果。提高自己的攻擊４階段。提高自己的擊中要害率３階段。讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 8212,
            "firstMoveUse": true,
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 4
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 3
              },
              {
                "op": "seNext",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 18022101,
        "name": "鬥陣時全種類↓無效Ｇ",
        "desc": "當我方場地為任一鬥陣時，我方全體拍組所有的能力都不會降低。",
        "teamStatImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
        "immuneIf": "anyCircle"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1014500000,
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
        "cell": 1014500001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014500002,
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
        "cell": 1014500003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014500004,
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
        "cell": 1014500005,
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
        "cell": 1014500006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014500007,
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
        "cell": 1014500008,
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
        "cell": 1014500009,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "舞火之閃焰衝鋒：威力+2",
        "kind": "power",
        "moveId": 6156,
        "value": 2
      },
      {
        "cell": 1014500010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "舞火之閃焰衝鋒：威力+2",
        "kind": "power",
        "moveId": 6156,
        "value": 2
      },
      {
        "cell": 1014500011,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "舞火之閃焰衝鋒：威力+2",
        "kind": "power",
        "moveId": 6156,
        "value": 2
      },
      {
        "cell": 1014500012,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "舞火之閃焰衝鋒：招式後招式計量槽增加3",
        "kind": "passive",
        "moveId": 6156,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6156,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 說明寫 40%，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1014500013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "moveLevel": 2
      },
      {
        "cell": 1014500014,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "拍組招式後附帶回復",
        "kind": "passive",
        "effect": {
          "id": 17045501,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1014500015,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依攻擊升幅威力提升",
        "kind": "passive",
        "effect": {
          "id": 13013401,
          "power": [
            {
              "scope": "move",
              "perStage": 0.05,
              "stat": "atk",
              "cap": 0.3,
              "value": 0
            }
          ],
          "notes": "每提高 1 階攻擊，招式威力 +5%，最多 +30%（攻擊 +6 時滿額）。遊戲資料沒有倍率數字，依引擎既有編碼。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1014500016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時防禦下降９",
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
        "cell": 1014500017,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014500018,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "name": "速度下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ]
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1014500019,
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
        "cell": 1014500020,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014500021,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014500022,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014500023,
        "x": -1,
        "y": -3,
        "z": 4,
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
        "cell": 1014500024,
        "x": -2,
        "y": -3,
        "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "上場時速度提升２",
        "kind": "passive",
        "effect": {
          "id": 18041802,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的速度２階段。"
      },
      {
        "cell": 1014500025,
        "x": -3,
        "y": -3,
        "z": 6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "鬥陣時ＨＰ回復1",
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "回復自己的ＨＰ不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1014500026,
        "x": -1,
        "y": -4,
        "z": 5,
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
        "cell": 1014500027,
        "x": -2,
        "y": -4,
        "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "合眾鬥陣（物理）時拍組招式威力↑9",
        "kind": "passive",
        "effect": {
          "id": 16017109,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "circle",
                "key": "unova_phys"
              }
            }
          ],
          "notes": "等級 9 → +90%（段位×10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當我方場地為合眾鬥陣（物理）時，會提高拍組招式的威力。"
      },
      {
        "cell": 1014500028,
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
        "cell": 1014500029,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014500030,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014500031,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014500032,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "合眾的熱情：招式後招式次數回復2",
        "kind": "passive",
        "moveId": 8212,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 8212,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8212,
                  "n": 1,
                  "chance": 0.3
                }
              ],
              "requireHit": true
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014500033,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "狠狠燃燒！：招式後賦予拍組招式增強(３)9",
        "kind": "passive",
        "moveId": 11450,
        "effect": {
          "id": 17073509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11450,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "sync",
                  "n": 3
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次拍組招式威力增強３階段。"
      },
      {
        "cell": 1014500034,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "狠狠燃燒！：招式後招式次數回復2",
        "kind": "passive",
        "moveId": 11450,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11450,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11450,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014500035,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後場地變成合眾鬥陣（物理）",
        "kind": "passive",
        "effect": {
          "id": 19060901,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "circle",
                  "key": "unova_phys",
                  "name": "合眾鬥陣（物理）",
                  "cat": "phys",
                  "tag": "合眾"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成合眾鬥陣（物理）。"
      },
      {
        "cell": 1014500036,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "訓練家出招後賦予物理增強(１)9",
        "kind": "passive",
        "effect": {
          "id": 17045609,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1014500037,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014500038,
        "x": -3,
        "y": 2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014500039,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "舞火之閃焰衝鋒：威力+2",
        "kind": "power",
        "moveId": 6156,
        "value": 2
      },
      {
        "cell": 1014500040,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "舞火之閃焰衝鋒：威力+2",
        "kind": "power",
        "moveId": 6156,
        "value": 2
      },
      {
        "cell": 1014500041,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 4,
        "orbs": 48,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "moveLevel": 2
      },
      {
        "cell": 1014500042,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "守住：招式後攻擊提升2",
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 18045302,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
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
        "desc": "招式成功時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1014500043,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "異常機率提升４",
        "kind": "passive",
        "effect": {
          "id": 22010104,
          "statusChanceMultiplier": 5,
          "statusFamily": "abnormal",
          "notes": "異常機率提升４：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（４階 ×５），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：舞火之閃焰衝鋒的灼傷 10% → 50%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1014500044,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "效果絕佳時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13010403,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 3 → +30%（段位×10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1014500045,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "合眾鬥陣（物理）時間延長3",
        "kind": "passive",
        "effect": {
          "id": 19026803,
          "extends": [
            {
              "field": "circle",
              "key": "unova_phys",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成合眾鬥陣（物理）的瞬間在場上時，會延長合眾鬥陣（物理）的持續時間。"
      },
      {
        "cell": 1014500046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "name": "燃燒的紅色試煉之 火之衝擊：威力+25",
        "kind": "power",
        "moveId": 122500,
        "value": 25,
        "moveLevel": 3
      },
      {
        "cell": 1014500047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "name": "燃燒的紅色試煉之 火之衝擊：威力+25",
        "kind": "power",
        "moveId": 122500,
        "value": 25,
        "moveLevel": 3
      }
    ],
    "luckyExclusive": [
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
        "notes": "等級 5 → +50%（段位×10%，遊戲資料沒有倍率數字）。"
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
        "notes": "等級 3 → +30%（段位×10%，遊戲資料沒有倍率數字）。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強2",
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
        ]
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 攻擊型（物理）、EX體系 速戰型（PoMaTools meta.role 0、exRole 4）。首次推出日期 2025-10-23 取自 PoMaTools 的 _startDate（1761199200000，UTC）。EX 立繪只有圖片，不影響計算。",
      "合眾的熱情與既有的共平（冠軍）相同，合眾鬥陣（物理）的「減輕傷害」不影響輸出，未編碼。",
      "舞火之閃焰衝鋒（拍組同步招式）的開放條件以「需要任一鬥陣」表示；招式本身的灼傷 10%、石盤「異常機率提升４」（估算 ×5 = 50%）與其他機率效果依「有機率的追加效果」設定。",
      "絕妙溫度：首次使出合眾的熱情時，攻擊 +４、擊中要害率 +３、下次效果絕佳威力提升狀態（以 firstMoveUse + moveId 8212 表示）。",
      "沸、騰、起、來、了！：「當我方將我方場地變成任一鬥陣時」以 teamSetCircle 表示（隊伍中任何拍組設定鬥陣時都會觸發，含自己）。",
      "附帶回復、鬥陣時ＨＰ回復只影響我方 HP，不影響輸出，未編碼。",
      "石盤「合眾鬥陣（物理）時間延長３」依 PassiveSkillChild 等級 3 以延長 30 秒計；「合眾鬥陣（物理）時拍組招式威力↑９」依段位×10% = +90%（遊戲資料沒有倍率數字）；「依攻擊升幅威力提升」依引擎既有編碼（每階 +5%，最多 +30%）。",
      "石盤「首次拍組招式後場地變成合眾鬥陣（物理）」以 afterSync first 設定合眾鬥陣（物理）。",
      "石盤「守住：招式後攻擊提升２」「合眾的熱情：招式後招式次數回復２」是 30% 機率效果、「舞火之閃焰衝鋒：招式後招式計量槽增加３」40%，依「有機率的追加效果」設定；「狠狠燃燒！」為訓練家招式，用 afterTrainer 加 moveId。",
      "專屬幸運技能：「效果絕佳時威力提升５」（+50%）、「擊中要害時威力提升３」（+30%）依段位×10%，遊戲資料沒有倍率數字。",
      "拍組招式「燃燒的紅色試煉之火之衝擊」沒有追加效果；這組拍組沒有超級進化、極巨化、太晶化或超覺醒被動技能（TrainerSpecialAwaking 沒有資料）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
