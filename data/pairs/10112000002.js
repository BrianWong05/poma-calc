/* 阿響＆暴鯉龍 — 來源：brybry 遊戲資料表（trainerId 10112000002，初登場 v2.72.0） */
(function (root) {
  const PAIR = {
    "id": "10112000002",
    "releaseDate": "2026-09-01",
    "name": "阿響＆暴鯉龍",
    "short": "阿響",
    "mon": "暴鯉龍",
    "type": "water",
    "weak": "electric",
    "role": "field",
    "exRole": "sprint",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "水",
      "城都",
      "主角",
      "寶可全能競技賽"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "城都",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "主角",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "寶可全能競技賽",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        98,
        175,
        247,
        533,
        597,
        661,
        853
      ],
      "atk": [
        27,
        83,
        137,
        346,
        390,
        434,
        566
      ],
      "def": [
        11,
        33,
        54,
        131,
        147,
        163,
        211
      ],
      "spa": [
        10,
        56,
        98,
        274,
        310,
        346,
        454
      ],
      "spd": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spe": [
        14,
        57,
        96,
        250,
        282,
        314,
        410
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 120,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "moves": [
      {
        "id": 127,
        "name": "攀瀑",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "water",
        "cat": "phys",
        "power": 45,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
          }
        ]
      },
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
            "n": -1,
            "chance": 1
          }
        ]
      },
      {
        "id": 6238,
        "name": "龍淚之求雨",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無會將天氣變成ＥＸ下雨。自己發動拍組招式所需的行動數會減少２次。提高我方全體拍組的下次物理招式威力增強３階段。",
        "group": "buddy",
        "type": "water",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "weather",
            "key": "rain",
            "ex": true
          },
          {
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "upNext",
            "n": 3,
            "cat": "phys",
            "who": "allies"
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式"
      },
      {
        "id": 11127,
        "name": "信任的證明！",
        "desc": "提高我方的攻擊４階段。提高我方的速度３階段。提高我方的下次物理招式威力增強２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spe",
            "n": 3,
            "chance": 1
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "phys",
            "who": "allyTarget"
          }
        ]
      }
    ],
    "sync": {
      "id": 66500,
      "name": "紅色憤怒之水之衝擊",
      "desc": "變成超級暴鯉龍直到對戰結束。",
      "group": "sync",
      "type": "water",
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
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 99050301,
        "name": "席捲的狂風怒雨",
        "desc": "當天氣為下雨時，會提高我方全體拍組的拍組招式的威力。天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。當天氣為下雨時，招式計量槽會累積得較快。",
        "power": [
          {
            "scope": "sync",
            "who": "allies",
            "value": 0.2,
            "cond": "rain"
          }
        ],
        "extends": [
          {
            "field": "weather",
            "key": "rain",
            "sec": 30
          }
        ],
        "gaugeAccel": [
          {
            "n": 3,
            "cond": "rain"
          }
        ]
      },
      {
        "id": 18130709,
        "name": "對手中寶可夢招式後攻擊特攻↓９",
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的攻擊和特攻１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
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
              }
            ]
          },
          {
            "on": "afterMove",
            "moveId": 43,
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
              }
            ]
          }
        ]
      },
      {
        "id": 22010201,
        "name": "妨害機率提升１",
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 2,
        "statusFamily": "interference",
        "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：攀瀑的畏縮 20% → 40%。依「有機率的追加效果」設定。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011200200,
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
        "cell": 1011200201,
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
        "cell": 1011200202,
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
        "cell": 1011200203,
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
        "cell": 1011200204,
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
        "cell": 1011200205,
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
        "cell": 1011200206,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 66500,
        "value": 30,
        "name": "紅色憤怒之水之衝擊：威力+30"
      },
      {
        "cell": 1011200207,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 66500,
        "value": 30,
        "name": "紅色憤怒之水之衝擊：威力+30"
      },
      {
        "cell": 1011200208,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 0,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 66500,
        "value": 30,
        "name": "紅色憤怒之水之衝擊：威力+30"
      },
      {
        "cell": 1011200209,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011200210,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1011200211,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 127,
        "value": 4,
        "name": "攀瀑：威力+4"
      },
      {
        "cell": 1011200212,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 127,
        "value": 4,
        "name": "攀瀑：威力+4"
      },
      {
        "cell": 1011200213,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "moveId": 127,
        "kind": "passive",
        "name": "攀瀑：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 127,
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
        "cell": 1011200214,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 127,
        "value": 4,
        "name": "攀瀑：威力+4"
      },
      {
        "cell": 1011200215,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 0,
        "z": -3,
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
        "cell": 1011200216,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "妨害機率提升１",
        "effect": {
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：攀瀑的畏縮 20% → 40%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1011200217,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時防禦下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1011200218,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011200219,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011200220,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1011200221,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011200222,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011200223,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011200224,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1011200225,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 6238,
        "kind": "passive",
        "name": "龍淚之求雨：招式後招式計量槽增加４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6238,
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
        "cell": 1011200226,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "下雨時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1011200227,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次攻擊時變成下雨",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "rain",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將天氣變成下雨。"
      },
      {
        "cell": 1011200228,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手防禦降幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "def",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1011200229,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011200230,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "攻擊下降無效",
        "effect": {
          "statImmune": [
            "atk"
          ]
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1011200231,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011200232,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011200233,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1011200234,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1011200235,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -5,
        "z": 2,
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
        "cell": 1011200236,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊提升時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "atk"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當自己的攻擊提高時，會提高招式的威力。"
      },
      {
        "cell": 1011200237,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "moveId": 11127,
        "kind": "passive",
        "name": "信任的證明！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11127,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11127,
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
        "cell": 1011200238,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "下雨時拍組招式提升９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "weather",
                "key": "rain"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高拍組招式的威力。"
      },
      {
        "cell": 1011200239,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "我方引發天氣／場地／領域時賦予物理增強(１)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "teamSetWeather",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "allies"
                }
              ]
            },
            {
              "on": "teamSetTerrain",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "allies"
                }
              ]
            },
            {
              "on": "teamSetZone",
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
        "desc": "當我方使天氣、場地或領域生效時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1011200240,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1011200241,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011200242,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 127,
        "value": 4,
        "name": "攀瀑：威力+4"
      },
      {
        "cell": 1011200243,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 127,
        "value": 4,
        "name": "攀瀑：威力+4"
      },
      {
        "cell": 1011200244,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "寶可夢出招後要害率↑９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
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
        "desc": "在寶可夢使出招式時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1011200245,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 43,
        "kind": "passive",
        "name": "瞪眼：招式後招式計量槽增加３",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011200246,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "下雨時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1011200247,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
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
        "cell": 1011200248,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手中寶可夢變化招式時防禦下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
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
        "desc": "當使出以對手為對象的寶可夢的變化招式時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1011200249,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 66500,
        "value": 25,
        "name": "紅色憤怒之水之衝擊：威力+25"
      },
      {
        "cell": 1011200250,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 66500,
        "value": 25,
        "name": "紅色憤怒之水之衝擊：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "key": "arcLucky12012502"
      },
      {
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "key": "arcLucky16030702"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
