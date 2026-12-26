/* 小遙（冠軍）＆蓋歐卡 — 來源：brybry 遊戲資料表（trainerId 10126900000，初登場 v2.54.0） */
(function (root) {
  const PAIR = {
    "id": "10126900000",
    "releaseDate": "2025-02-28",
    "name": "小遙（冠軍）＆蓋歐卡",
    "short": "小遙（冠軍）",
    "mon": "蓋歐卡",
    "type": "water",
    "weak": "grass",
    "role": "field",
    "exRole": "strikeS",
    "rarity": 5,
    "category": "master",
    "tags": [
      "水",
      "豐緣",
      "主角",
      "冠軍",
      "宇宙中心"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "豐緣",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "主角",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "冠軍",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "宇宙中心",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        106,
        182,
        254,
        540,
        600,
        660,
        840
      ],
      "atk": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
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
        21,
        69,
        114,
        290,
        330,
        370,
        490
      ],
      "spd": [
        13,
        38,
        62,
        150,
        170,
        190,
        250
      ],
      "spe": [
        11,
        48,
        84,
        227,
        255,
        283,
        367
      ]
    },
    "moves": [
      {
        "id": 617,
        "name": "根源波動",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 189,
        "acc": 85,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 87,
        "name": "打雷",
        "desc": "當天氣為下雨時，攻擊必定會命中。有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 124,
        "acc": 70,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.3
          }
        ],
        "sureHitIf": {
          "k": "weather",
          "key": "rain"
        }
      },
      {
        "id": 6110,
        "name": "根源波動・藍",
        "desc": "【開放條件】天氣變成ＥＸ下雨時【封印條件】ＥＸ下雨被解除時讓對手陷入畏縮狀態。",
        "group": "buddy",
        "type": "water",
        "cat": "spec",
        "power": 600,
        "acc": 100,
        "gauge": 4,
        "uses": 1,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 1
          }
        ],
        "requires": {
          "k": "weather",
          "key": "rain",
          "ex": true
        },
        "requiresLabel": "天氣要是ＥＸ下雨"
      },
      {
        "id": 11267,
        "name": "閃耀於星空的榮耀",
        "desc": "提高我方的下次拍組招式威力增強４階段。提高自己的下次拍組招式威力增強４階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "upNext",
            "n": 4,
            "cat": "sync",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "n": 4,
            "cat": "sync",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 111600,
      "name": "呼風喚雨的大海化身之根源波動",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "water",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 28010301,
        "name": "豐緣的信念",
        "desc": "提高我方全體拍組的特殊招式威力２０％。減輕我方全體拍組受到特殊招式攻擊時的傷害２５％。當我方隊伍中擁有豐緣標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "豐緣",
            "cap": 0.5,
            "cat": "spec"
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 99022701,
        "name": "藍色力量的覺醒",
        "desc": "首次上場時，變成原始蓋歐卡直到對戰結束。",
        "notes": "原始回歸的效果見「名留神話的始源之海」；原始蓋歐卡的能力值倍率都是 100%。"
      },
      {
        "id": 99022901,
        "name": "豐緣的恩惠",
        "desc": "當天氣為下雨且使出招式攻擊命中時，會幫自己增加１條招式計量槽。當天氣為下雨且使出招式攻擊命中時，會提高自己的下次拍組招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "weather",
              "key": "rain"
            },
            "do": [
              {
                "op": "gauge",
                "n": 1
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 13030501,
        "name": "必中化＆寶可夢招式及拍組招式擊中要害化",
        "desc": "招式必定會命中。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "sureHit": true,
        "alwaysCritScope": "moveAndSync"
      },
      {
        "id": 99022801,
        "name": "名留神話的始源之海",
        "desc": "變成原始蓋歐卡時，將會發揮下列所有效果。讓發動拍組招式所需的行動數減少３次。會將天氣變成ＥＸ下雨。提高自己的特攻６階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -3
              },
              {
                "op": "weather",
                "key": "rain",
                "ex": true
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800100100,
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
        "cell": 1800100101,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800100102,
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
        "cell": 1800100103,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800100104,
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
        "cell": 1800100105,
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
        "cell": 1800100106,
        "energy": 0,
        "orbs": 0,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後計數加速２",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1800100107,
        "energy": 0,
        "orbs": 0,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "下雨時間延長３",
        "effect": {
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
        "cell": 1800100108,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800100109,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800100110,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 617,
        "value": 4,
        "name": "根源波動：威力+4"
      },
      {
        "cell": 1800100111,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 617,
        "value": 4,
        "name": "根源波動：威力+4"
      },
      {
        "cell": 1800100112,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1800100113,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 617,
        "kind": "passive",
        "name": "根源波動：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 617,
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
        "cell": 1800100114,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 617,
        "value": 4,
        "name": "根源波動：威力+4"
      },
      {
        "cell": 1800100115,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "天氣變化時寶可夢招式及拍組招式↑３",
        "effect": {
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.3,
              "cond": {
                "k": "weather"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "只有在天氣變化時，會提高招式的威力。只有在天氣變化時，會提高拍組招式的威力。"
      },
      {
        "cell": 1800100116,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "下雨時寶可夢出招後下次效果絕佳威力提升４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "if": {
                "k": "weather",
                "key": "rain"
              },
              "do": [
                {
                  "op": "seNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨且在寶可夢使出招式時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1800100117,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800100118,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800100119,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800100120,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 87,
        "value": 4,
        "name": "打雷：威力+4"
      },
      {
        "cell": 1800100121,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 87,
        "value": 4,
        "name": "打雷：威力+4"
      },
      {
        "cell": 1800100122,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 87,
        "value": 4,
        "name": "打雷：威力+4"
      },
      {
        "cell": 1800100123,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "moveId": 87,
        "kind": "passive",
        "name": "打雷：異常機率提升３",
        "effect": {
          "statusChanceMultiplier": 4,
          "statusFamily": "abnormal",
          "notes": "依官方效果資料 22010103，成功率變成 4 倍。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800100124,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 87,
        "kind": "passive",
        "name": "打雷：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 87,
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
        "cell": 1800100125,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "moveId": 87,
        "kind": "passive",
        "name": "打雷：效果絕佳時威力提升９",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.9,
              "cond": "superEffective",
              "moveId": 87
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1800100126,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "無傷上場時挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1800100127,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "moveId": 87,
        "kind": "passive",
        "name": "打雷：寶可夢出招後下次不消耗計量槽９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ],
              "moveId": 87
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1800100128,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800100129,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800100130,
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
        "cell": 1800100131,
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
        "cell": 1800100132,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6110,
        "value": 4,
        "name": "根源波動・藍：威力+4"
      },
      {
        "cell": 1800100133,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6110,
        "value": 4,
        "name": "根源波動・藍：威力+4"
      },
      {
        "cell": 1800100134,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6110,
        "value": 4,
        "name": "根源波動・藍：威力+4"
      },
      {
        "cell": 1800100135,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "水屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到水屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1800100136,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "moveId": 11267,
        "kind": "passive",
        "name": "閃耀於星空的榮耀：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11267,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11267,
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
        "cell": 1800100137,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時特防下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1800100138,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1800100139,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800100140,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800100141,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800100142,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "特攻下降無效",
        "effect": {
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1800100143,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "ＥＸ下雨時寶可夢／拍組／拍組極巨化招式火屬性傷害↓５",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為ＥＸ下雨時，會減輕火屬性的・招式・拍組招式・拍組極巨化招式所造成的傷害。"
      },
      {
        "cell": 1800100144,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 3,
        "z": -1,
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
        "cell": 1800100145,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "下雨時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "rain"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1800100146,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後特殊增強２",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1800100147,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "下雨時拍組招式威力↑Ｇ３",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "weather",
                "key": "rain"
              },
              "who": "allies"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1800100148,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 111600,
        "value": 25,
        "name": "呼風喚雨的大海化身之根源波動：威力+25"
      },
      {
        "cell": 1800100149,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 111600,
        "value": 25,
        "name": "呼風喚雨的大海化身之根源波動：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16011204,
        "name": "下雨時拍組招式提升４",
        "desc": "當天氣為下雨時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "weather",
              "key": "rain"
            }
          }
        ],
        "key": "arcLucky16011204"
      },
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
      },
      {
        "id": 99047801,
        "name": "洶湧大海的化身",
        "desc": "首次上場時，會提高自己的下次特殊招式威力增強２階段。在訓練家使出招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          },
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ],
        "notes": "「在訓練家使出招式時」解讀為自己的訓練家招式（afterTrainer），和彩豆的超覺醒被動同一種讀法。",
        "key": "arcLucky99047801"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "首次上場時變成原始蓋歐卡：減拍３次、ＥＸ下雨、特攻提高６階段已在開場套用。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
