/* 丹瑜（輕便和服）＆大狼犬 — 來源：brybry 遊戲資料表（trainerId 10356800000，初登場 v2.71.0） */
(function (root) {
  const PAIR = {
    "id": "10356800000",
    "releaseDate": "2026-07-31",
    "name": "丹瑜（輕便和服）＆大狼犬",
    "short": "丹瑜（輕便和服）",
    "mon": "大狼犬",
    "type": "dark",
    "weak": "fairy",
    "role": "support",
    "exRole": "field",
    "rarity": 5,
    "category": "pokefairEx",
    "tags": [
      "惡",
      "帕底亞",
      "勁敵",
      "組隊對戰",
      "藍莓學園"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "hp": 60
      },
      {
        "tag": "帕底亞",
        "hp": 13
      },
      {
        "tag": "勁敵",
        "hp": 13
      },
      {
        "tag": "組隊對戰",
        "hp": 15
      },
      {
        "tag": "藍莓學園",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        109,
        187,
        262,
        559,
        623,
        687,
        879
      ],
      "atk": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "def": [
        19,
        59,
        98,
        252,
        284,
        316,
        412
      ],
      "spa": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spd": [
        20,
        62,
        101,
        255,
        287,
        319,
        415
      ],
      "spe": [
        9,
        52,
        91,
        256,
        292,
        328,
        436
      ]
    },
    "moves": [
      {
        "id": 44,
        "name": "咬住",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 42,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 8224,
        "name": "帕底亞的熱情",
        "desc": "提高我方全體拍組的下次物理招式威力增強１階段。讓我方場地變成帕底亞鬥陣（物理）。帕底亞鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "item",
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
            "n": 1,
            "cat": "phys",
            "who": "allies"
          },
          {
            "op": "circle",
            "key": "paldea_phys",
            "name": "帕底亞鬥陣（物理）",
            "cat": "phys",
            "tag": "帕底亞"
          }
        ]
      },
      {
        "id": 6213,
        "name": "利牙之咬碎",
        "desc": "【開放條件】我方場地變成任一鬥陣時【封印條件】我方場地的所有鬥陣都被解除時攻擊必定會命中。降低對手的防禦３階段。首次使出此招式攻擊成功時，會讓對手陷入物理招式爆擊狀態。首次使出此招式攻擊成功時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）提高我方全體拍組的下次物理招式威力增強２階段。",
        "group": "buddy",
        "type": "dark",
        "cat": "phys",
        "power": 150,
        "acc": 0,
        "gauge": 1,
        "uses": 2,
        "target": "opp1",
        "onUse": [
          {
            "op": "upNext",
            "n": 2,
            "cat": "phys",
            "who": "allies"
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -3,
            "chance": 1
          }
        ],
        "requires": "anyCircle",
        "requiresLabel": "我方場地要有任一鬥陣",
        "onFirstHit": [
          {
            "op": "break",
            "who": "hitTargets",
            "cat": "phys"
          },
          {
            "op": "zone",
            "type": "dark",
            "ex": false
          }
        ]
      },
      {
        "id": 13568,
        "name": "先搶先贏～！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的攻擊３階段。提高我方全體拍組的下次物理招式威力增強１階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 3,
            "chance": 1
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "allies"
          }
        ]
      }
    ],
    "sync": {
      "id": 124700,
      "name": "全村第一鬼氣球破壞王之咬碎",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dark",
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
        "id": 29030901,
        "name": "帕底亞的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有帕底亞標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "paldeaRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "帕底亞",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ]
      },
      {
        "id": 99044901,
        "name": "令人著迷的輕便和服打扮",
        "desc": "首次上場時，會讓我方場地變成帕底亞鬥陣（物理）。首次上場時，會讓自己變成挺住後重振旗鼓狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "circle",
                "key": "paldea_phys",
                "name": "帕底亞鬥陣（物理）",
                "cat": "phys",
                "tag": "帕底亞"
              }
            ]
          }
        ],
        "notCounted": "挺住後重振旗鼓狀態：不計算我方受到的傷害。"
      },
      {
        "id": 99045001,
        "name": "打鬼的才能",
        "desc": "當自己將我方場地變成帕底亞鬥陣（物理）時，會讓發動拍組招式所需的行動數減少１次。當自己將我方場地變成帕底亞鬥陣（物理）時，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "selfSetCircle",
            "if": {
              "k": "setField",
              "key": "paldea_phys"
            },
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              }
            ]
          }
        ]
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": {
      "id": 32022601,
      "name": "鬼氣球破壞王",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。在訓練家首次使出招式時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）領域變成惡顏領域的瞬間在場上時，會延長惡顏領域的持續時間。",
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
        },
        {
          "on": "afterTrainer",
          "firstForTrigger": true,
          "do": [
            {
              "op": "zone",
              "type": "dark",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "dark",
          "sec": 30
        }
      ]
    },
    "grid": [
      {
        "cell": 1035680000,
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
        "cell": 1035680001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1035680002,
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
        "cell": 1035680003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1035680004,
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
        "cell": 1035680005,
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
        "cell": 1035680006,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1035680007,
        "energy": 9,
        "orbs": 108,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "攻擊時防禦提升Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的防禦１階段。"
      },
      {
        "cell": 1035680008,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後訓練家招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13568,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "moveId": 8224,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      },
      {
        "cell": 1035680009,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1035680010,
        "energy": 9,
        "orbs": 108,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "攻擊時特防提升Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的特防１階段。"
      },
      {
        "cell": 1035680011,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "鬥陣時異常狀態妨害無效Ｇ",
        "effect": {
          "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"],
          "immuneIf": "anyCircle"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，我方全體拍組不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。"
      },
      {
        "cell": 1035680012,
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
        "cell": 1035680013,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1035680014,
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
        "cell": 1035680015,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1035680016,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 44,
        "value": 4,
        "name": "咬住：威力+4"
      },
      {
        "cell": 1035680017,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 44,
        "value": 4,
        "name": "咬住：威力+4"
      },
      {
        "cell": 1035680018,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 44,
        "value": 4,
        "name": "咬住：威力+4"
      },
      {
        "cell": 1035680019,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 44,
        "kind": "passive",
        "name": "咬住：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 44,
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
        "cell": 1035680020,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時攻擊下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1035680021,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1035680022,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "moveId": 44,
        "kind": "passive",
        "name": "咬住：妨害機率提升１",
        "effect": {
          "moveId": 44,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "依官方效果資料 22010201，成功率變成 2 倍。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1035680023,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1035680024,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1035680025,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6213,
        "value": 3,
        "name": "利牙之咬碎：威力+3"
      },
      {
        "cell": 1035680026,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6213,
        "value": 3,
        "name": "利牙之咬碎：威力+3"
      },
      {
        "cell": 1035680027,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6213,
        "value": 3,
        "name": "利牙之咬碎：威力+3"
      },
      {
        "cell": 1035680028,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10,
        "name": "特防+10"
      },
      {
        "cell": 1035680029,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1035680030,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時特攻下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1035680031,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "訓練家出招後賦予物理增強(１)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1035680032,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1035680033,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1035680034,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "passive",
        "name": "畏縮無效",
        "effect": {
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1035680035,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6213,
        "value": 3,
        "name": "利牙之咬碎：威力+3"
      },
      {
        "cell": 1035680036,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6213,
        "value": 3,
        "name": "利牙之咬碎：威力+3"
      },
      {
        "cell": 1035680037,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6213,
        "kind": "passive",
        "name": "利牙之咬碎：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6213,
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
        "cell": 1035680038,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1035680039,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時速度提升Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1035680040,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "帕底亞鬥陣（物理）時間延長３",
        "effect": {
          "extends": [
            {
              "field": "circle",
              "key": "paldea_phys",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成帕底亞鬥陣（物理）的瞬間在場上時，會延長帕底亞鬥陣（物理）的持續時間。"
      },
      {
        "cell": 1035680041,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1035680042,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後計數加速１",
        "effect": {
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
        "cell": 1035680043,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1035680044,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1035680045,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 44,
        "value": 4,
        "name": "咬住：威力+4"
      },
      {
        "cell": 1035680046,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 44,
        "value": 4,
        "name": "咬住：威力+4"
      },
      {
        "cell": 1035680047,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1035680048,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時賦予混亂４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1035680049,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次危機時閃避率提升１",
        "effect": {
          "id": 18042601,
          "triggers": [
            {
              "on": "firstPinch",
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
        "desc": "首次陷入危機時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1035680050,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時ＨＰ回復Ｇ９",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "使出招式攻擊成功時，會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1035680051,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次ＨＰ減半時下次傷害防禦",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1035680052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 124700,
        "value": 25,
        "name": "全村第一鬼氣球破壞王之咬碎：威力+25"
      },
      {
        "cell": 1035680053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 124700,
        "value": 25,
        "name": "全村第一鬼氣球破壞王之咬碎：威力+25"
      }
    ],
    "luckyExclusive": [
      {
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。",
        "key": "arcLucky11011109"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087201"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "sync",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
