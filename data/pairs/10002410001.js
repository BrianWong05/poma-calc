/* 琴音（隊員）＆瑪力露 — 來源：brybry 2.75 遊戲資料表（trainerId 10002410001）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10002410001",
    "releaseDate": "2026-09-27",
    "name": "琴音（隊員）＆瑪力露",
    "short": "琴音（隊員）",
    "mon": "瑪力露",
    "type": "water",
    "weak": "poison",
    "role": "support",
    "rarity": 5,
    "category": "bpMaster",
    "exRole": "sprint",
    "tags": [
      "水",
      "城都",
      "特別服裝",
      "雙馬尾",
      "寶可全能競技賽"
    ],
    "themeSkills": [
      {"tag": "水", "hp": 60},
      {"tag": "城都", "hp": 13},
      {"tag": "特別服裝", "hp": 15},
      {"tag": "雙馬尾", "hp": 15},
      {"tag": "寶可全能競技賽", "hp": 15}
    ],
    "stats": {
      "hp": [
        110,
        191,
        269,
        577,
        641,
        705,
        897
      ],
      "atk": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        10,
        44,
        77,
        209,
        237,
        265,
        349
      ],
      "spa": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        10,
        44,
        77,
        209,
        237,
        265,
        349
      ],
      "spe": [
        14,
        50,
        83,
        215,
        243,
        271,
        355
      ]
    },
    "moves": [
      {
        "id": 55,
        "name": "水槍",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 20,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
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
        "id": 204,
        "name": "撒嬌",
        "desc": "降低對手的攻擊２階段。",
        "group": "move",
        "type": "fairy",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -2
          }
        ]
      },
      {
        "id": 10026,
        "name": "充滿活力地出發！",
        "desc": "提高我方全體拍組的攻擊和特攻２階段。提高我方全體拍組的擊中要害率１階段。",
        "group": "trainer",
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
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 131100,
      "name": "最最最可愛之水之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "water",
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
        "id": 28021501,
        "name": "水之領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有水標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "水",
            "cap": 0.2
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 18099902,
        "name": "寶可夢首次使出變化招式時防禦特防提升Ｇ２",
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的防禦和特防２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "def",
                "n": 2
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 2
              }
            ]
          }
        ]
      },
      {
        "id": 17040201,
        "name": "無傷上場時挺住",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。",
        "notCounted": "挺住狀態：不計算我方受到的傷害。"
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000241100,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000241101,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000241102,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000241103,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000241104,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000241105,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000241106,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000241107,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000241108,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000241109,
        "x": 3, "y": 1, "z": -4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000241110,
        "x": 2, "y": 2, "z": -4,
        "name": "水槍：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 55,
        "value": 4
      },
      {
        "cell": 1000241111,
        "x": 1, "y": 3, "z": -4,
        "name": "水槍：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 55,
        "value": 4
      },
      {
        "cell": 1000241112,
        "x": 3, "y": 2, "z": -5,
        "name": "水槍：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 55,
        "value": 4
      },
      {
        "cell": 1000241113,
        "x": 2, "y": 3, "z": -5,
        "name": "水槍：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 55,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 55,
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
        "cell": 1000241114,
        "x": 1, "y": 4, "z": -5,
        "name": "攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18040709,
          "name": "攻擊時防禦下降９",
          "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。",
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
        "cell": 1000241115,
        "x": 3, "y": 3, "z": -6,
        "name": "上場時速度提升２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18041802,
          "name": "上場時速度提升２",
          "desc": "上場時，會提高自己的速度２階段。",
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
        "cell": 1000241116,
        "x": 2, "y": 4, "z": -6,
        "name": "攻擊時賦予混亂９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17047409,
          "name": "攻擊時賦予混亂９",
          "desc": "使出招式攻擊成功時，會讓對手陷入混亂狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "target",
                  "kind": "confusion"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1000241117,
        "x": -2, "y": 0, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000241118,
        "x": -3, "y": 0, "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000241119,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000241120,
        "x": -2, "y": -1, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000241121,
        "x": -3, "y": -1, "z": 4,
        "name": "首次危機時閃避率提升２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18042602,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會提高自己的閃避率２階段。"
      },
      {
        "cell": 1000241122,
        "x": -1, "y": -2, "z": 3,
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 19022101,
          "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
          "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。",
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1000241123,
        "x": -2, "y": -2, "z": 4,
        "name": "撒嬌：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 204,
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
        "cell": 1000241124,
        "x": -3, "y": -2, "z": 5,
        "name": "寶可夢首次使出變化招式時防禦特防提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18099901,
          "name": "寶可夢首次使出變化招式時防禦特防提升Ｇ１",
          "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的防禦和特防１階段。",
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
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
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的防禦和特防１階段。"
      },
      {
        "cell": 1000241125,
        "x": -1, "y": -3, "z": 4,
        "name": "攻擊時特防下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18046409,
          "name": "攻擊時特防下降９",
          "desc": "使出招式攻擊成功時，會降低對手的特防１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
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
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1000241126,
        "x": 1, "y": -2, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000241127,
        "x": 2, "y": -3, "z": 1,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "name": "畏縮無效",
          "desc": "不會陷入畏縮狀態。",
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1000241128,
        "x": 1, "y": -3, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000241129,
        "x": 3, "y": -4, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000241130,
        "x": 2, "y": -4, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000241131,
        "x": 1, "y": -4, "z": 3,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1000241132,
        "x": 3, "y": -5, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000241133,
        "x": 2, "y": -5, "z": 3,
        "name": "草屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到草屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1000241134,
        "x": 1, "y": -5, "z": 4,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1000241135,
        "x": 3, "y": -6, "z": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1000241136,
        "x": 2, "y": -6, "z": 4,
        "name": "傷藥：招式後招式次數回復３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": null,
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
          "notes": "40% 機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000241137,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000241138,
        "x": -1, "y": 2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000241139,
        "x": -3, "y": 3, "z": 0,
        "name": "水槍：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 55,
        "value": 4
      },
      {
        "cell": 1000241140,
        "x": -2, "y": 3, "z": -1,
        "name": "水槍：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 55,
        "value": 4
      },
      {
        "cell": 1000241141,
        "x": -1, "y": 3, "z": -2,
        "name": "充滿活力地出發！：招式後速度提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10026,
        "effect": {
          "id": 18046201,
          "name": "招式後速度提升１",
          "desc": "招式成功時，會提高自己的速度１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10026,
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
        "desc": "招式成功時，會提高自己的速度１階段。"
      },
      {
        "cell": 1000241142,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1000241143,
        "x": -2, "y": 4, "z": -2,
        "name": "充滿活力地出發！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10026,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10026,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10026,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000241144,
        "x": -1, "y": 4, "z": -3,
        "name": "上場時附帶回復Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "notes": "附帶回復的持續 HP 效果尚未模擬。"
        },
        "encoded": false,
        "desc": "上場時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1000241145,
        "x": -3, "y": 5, "z": -2,
        "name": "拍組招式後ＨＰ中回復Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      },
      {
        "cell": 1000241146,
        "x": 0, "y": 3, "z": -3,
        "name": "最最最可愛之水之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 131100,
        "value": 25
      },
      {
        "cell": 1000241147,
        "x": 0, "y": -3, "z": 3,
        "name": "最最最可愛之水之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 131100,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 bpMaster（PoMaTools meta.exclusivity 994；Trainer 表 exclusivity 1、scoutMethod 2）。體系 輔助型／EX體系 速戰型（Trainer.role 2、PoMaTools meta.role 2、meta.exRole 4；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi）。首次推出日期 2026-09-27 取自 PoMaTools 的 _startDate（1790488800000），資料版本 brybry 2.75。",
      "傷藥在 Move 表是 user=Pokemon、u3=2（和訓練家招式同一類），編成 group \"item\"，引擎當訓練家招式（觸發 afterTrainer）。回復量約最大ＨＰ的４０％，用 healMaxHp 表示。",
      "「寶可夢首次使出變化招式時」的被動（防禦特防提升、場地招式計量槽加速）以 afterMove＋cat status 表示：只在寶可夢招式（撒嬌）使出時發動；傷藥歸類為道具、充滿活力地出發！是訓練家招式，不算「寶可夢使出變化招式」。",
      "水之領袖：威力 +10%，每增加 1 對擁有水標籤的拍組 +5%，最多 +20%（數值來自 MoveAndPassiveSkillDigit）；「減輕我方全體拍組受到招式攻擊時的傷害」尚未模擬。",
      "沒有模擬的石盤被動：草屬性防守、ＨＰ回復招式回復量增加１（傷藥，兩格）、上場時附帶回復Ｇ。引擎不模擬屬性受傷減輕、持續回復和回復量增加。",
      "「招式後招式計量槽增加３」的機率是 40%，「招式後招式次數回復」依階級為 30%／40%（傷藥為３：40%、充滿活力地出發！為２：30%），都依「有機率的追加效果」設定表示。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。這對拍組沒有專屬幸運技能（PotentialItem 沒有 trainerId=10002410001 的列），也沒有極巨化、超級進化或超覺醒資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
