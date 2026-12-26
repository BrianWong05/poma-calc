/* 美極套裝小菊兒（異裝）＆雷電雲 — 來源：brybry 2.75 遊戲資料表（trainerId 10106110000，初登場 v2.56.0） */
(function (root) {
  const PAIR = {
    "id": "10106110000",
    "releaseDate": "2025-04-27",
    "name": "美極套裝小菊兒（異裝）＆雷電雲",
    "short": "美極套裝小菊兒（異裝）",
    "mon": "雷電雲",
    "type": "electric",
    "weak": "ice",
    "role": "field",
    "rarity": 5,
    "exRole": "strikeS",
    "tags": [
      "電",
      "合眾",
      "道館館主",
      "美極套裝",
      "表演家"
    ],
    "themeSkills": [
      {
        "tag": "電",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "合眾",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "道館館主",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "美極套裝",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "表演家",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        98,
        173,
        245,
        531,
        591,
        651,
        831
      ],
      "atk": [
        17,
        57,
        96,
        250,
        282,
        314,
        410
      ],
      "def": [
        14,
        35,
        53,
        130,
        146,
        162,
        210
      ],
      "spa": [
        28,
        93,
        156,
        398,
        450,
        502,
        658
      ],
      "spd": [
        14,
        37,
        58,
        146,
        162,
        178,
        226
      ],
      "spe": [
        18,
        61,
        100,
        265,
        301,
        337,
        445
      ]
    },
    "moves": [
      {
        "id": 847,
        "name": "鳴雷風暴",
        "desc": "當天氣為下雨時，攻擊必定會命中。有２０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 177,
        "acc": 80,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "sureHitIf": "rain",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.2
          }
        ]
      },
      {
        "id": 604,
        "name": "電氣場地",
        "desc": "將場地變成電氣場地。",
        "group": "move",
        "type": "electric",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "electric",
            "ex": false
          }
        ]
      },
      {
        "id": 6124,
        "name": "鳴雷風暴・召雷",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】自己的特攻未處於提高狀態時當天氣為下雨時，攻擊必定會命中。降低對手的特防２階段。首次使出此招式攻擊成功時，會降低對手的電屬性抵抗１階段。讓對手陷入麻痺狀態。即使對象為複數，招式的威力也不會降低。使出此招式攻擊且自己的「電氣場地」的剩餘次數為１以上時，會減少該使用次數１次並發揮下列所有效果。會將天氣變成下雨。將場地變成電氣場地。",
        "group": "buddy",
        "type": "electric",
        "cat": "spec",
        "power": 180,
        "acc": 100,
        "gauge": 2,
        "uses": 3,
        "target": "oppAll",
        "noSpread": true,
        "sureHitIf": "rain",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 1
          },
          {
            "op": "spendUse",
            "moveId": 604,
            "effects": [
              {
                "op": "weather",
                "key": "rain",
                "ex": false
              },
              {
                "op": "terrain",
                "type": "electric",
                "ex": false
              }
            ]
          }
        ],
        "onFirstHit": [
          {
            "op": "rebuff",
            "who": "hitTargets",
            "type": "electric",
            "n": -1
          }
        ],
        "requires": {
          "k": "selfStatUp",
          "stat": "spa"
        },
        "requiresLabel": "需要自身特攻提高"
      },
      {
        "id": 11062,
        "name": "心情讚爆！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。提高我方的特攻４階段。提高我方的擊中要害率３階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 118500,
      "name": "改變沉靜印象之電之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "electric",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7028,
      "name": "極巨閃電",
      "desc": "將場地變成電氣場地。",
      "group": "max",
      "type": "electric",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "oppAll",
      "noSpread": true,
      "onUse": [
        {
          "op": "terrain",
          "type": "electric",
          "ex": false
        }
      ]
    },
    "otherMax": [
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
        "id": 99025401,
        "name": "極巨化・伸展台",
        "desc": "當天氣為下雨時，會提高拍組極巨化招式的威力。拍組極巨化招式的攻擊對象會變成全體。受到此被動技能效果影響的拍組極巨化招式的攻擊，即使對象為複數，威力也不會降低。",
        "maxTargetsAll": true,
        "maxHitsAllNoSpread": true,
        "power": [{ "scope": "max", "value": 0.9, "cond": "rain" }],
        "notes": "「當天氣為下雨時，會提高拍組極巨化招式的威力」：依官方效果資料 16030109（下雨時拍組極巨化招式威力↑9），下雨時拍組極巨化招式 +90%。"
      },
      {
        "id": 99025501,
        "name": "雨中的眩目舞台",
        "desc": "天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。",
        "extends": [
          {
            "field": "weather",
            "key": "rain",
            "sec": 30
          },
          {
            "field": "terrain",
            "key": "electric",
            "sec": 30
          }
        ]
      },
      {
        "id": 17081709,
        "name": "我方引發天氣／場地／領域時賦予特殊增強(１)Ｇ９",
        "desc": "當我方使天氣、場地或領域生效時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSetWeather",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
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
                "cat": "spec",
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
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32020401,
      "name": "必須回應粉絲的期待才行",
      "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。當天氣為下雨時，對手的攻擊不會擊中我方全體拍組的要害。在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。",
      "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。挺住狀態：不計算我方受到的傷害。",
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
    "grid": [
      {
        "cell": 1800101482,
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
        "cell": 1800101483,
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
        "cell": 1800101484,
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
        "cell": 1800101485,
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
        "cell": 1800101486,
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
        "cell": 1800101487,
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
        "cell": 1800101488,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "地面屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到地面屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1800101489,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "我方引發天氣／場地／領域時閃避率提升Ｇ９",
        "effect": {
          "id": 18107809,
          "triggers": [
            {
              "on": "teamSetWeather",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "eva",
                  "n": 1
                }
              ]
            },
            {
              "on": "teamSetTerrain",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "eva",
                  "n": 1
                }
              ]
            },
            {
              "on": "teamSetZone",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當我方使天氣、場地或領域生效時，會提高我方全體拍組的閃避率１階段。"
      },
      {
        "cell": 1800101490,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -5,
        "z": 5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後寶可夢變化招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 604,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這組有使用次數限制的寶可夢變化招式只有電氣場地（604）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的寶可夢的變化招式的使用次數回復１次。"
      },
      {
        "cell": 1800101491,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "電屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到電屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1800101492,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 4,
        "kind": "passive",
        "name": "拍組極巨化招式後拍組招式增強５",
        "effect": {
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "upNext",
                  "n": 5,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會提高自己的下次拍組招式威力增強５階段。"
      },
      {
        "cell": 1800101493,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 5,
        "kind": "passive",
        "name": "下雨時命中時招式計量槽↑９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "rain",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這組沒有連續攻擊的招式，每次攻擊命中加 1 條。"
        },
        "encoded": true,
        "desc": "當天氣為下雨且使出招式攻擊命中時，會幫自己增加１條招式計量槽。若天氣為下雨且使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800101494,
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
        "cell": 1800101495,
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
        "cell": 1800101496,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 847,
        "value": 2,
        "name": "鳴雷風暴：威力+2"
      },
      {
        "cell": 1800101497,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 847,
        "value": 20,
        "name": "鳴雷風暴：命中率+20"
      },
      {
        "cell": 1800101498,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "moveId": 11062,
        "kind": "passive",
        "name": "心情讚爆！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11062,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11062,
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
        "cell": 1800101499,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 847,
        "kind": "passive",
        "name": "鳴雷風暴：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 847,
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
        "cell": 1800101500,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 847,
        "value": 2,
        "name": "鳴雷風暴：威力+2"
      },
      {
        "cell": 1800101501,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7028,
        "value": 100,
        "name": "極巨閃電：威力+100"
      },
      {
        "cell": 1800101502,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1800101503,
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
        "cell": 1800101504,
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
        "cell": 1800101505,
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
        "cell": 1800101506,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": -1,
        "z": 4,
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
        "cell": 1800101507,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 847,
        "value": 2,
        "name": "鳴雷風暴：威力+2"
      },
      {
        "cell": 1800101508,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 847,
        "value": 2,
        "name": "鳴雷風暴：威力+2"
      },
      {
        "cell": 1800101509,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 847,
        "value": 2,
        "name": "鳴雷風暴：威力+2"
      },
      {
        "cell": 1800101510,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 604,
        "kind": "passive",
        "name": "電氣場地：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 604,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 604,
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
        "cell": 1800101511,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "moveId": 847,
        "kind": "passive",
        "name": "鳴雷風暴：攻擊時賦予麻痺４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 847,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "paralysis",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入麻痺狀態。"
      },
      {
        "cell": 1800101512,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊麻痺中的對手時賦予特殊增強(１)４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，有５０％的機率會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800101513,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手特防降幅威力↑",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spd",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ]
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1800101514,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800101515,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800101516,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800101517,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800101518,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800101519,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6124,
        "value": 4,
        "name": "鳴雷風暴・召雷：威力+4"
      },
      {
        "cell": 1800101520,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6124,
        "value": 4,
        "name": "鳴雷風暴・召雷：威力+4"
      },
      {
        "cell": 1800101521,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6124,
        "kind": "passive",
        "name": "鳴雷風暴・召雷：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6124,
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
        "cell": 1800101522,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "電氣場地時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1800101523,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "電氣場地時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，會提高招式的威力。"
      },
      {
        "cell": 1800101524,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後變成下雨",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "首次使出拍組招式時，會將天氣變成下雨。"
      },
      {
        "cell": 1800101525,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800101526,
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
        "cell": 1800101527,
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
        "cell": 1800101528,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6124,
        "value": 4,
        "name": "鳴雷風暴・召雷：威力+4"
      },
      {
        "cell": 1800101529,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6124,
        "value": 4,
        "name": "鳴雷風暴・召雷：威力+4"
      },
      {
        "cell": 1800101530,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1800101531,
        "energy": 9,
        "orbs": 108,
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
        "cell": 1800101532,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "moveId": 11062,
        "kind": "passive",
        "name": "心情讚爆！：我方中招後特攻提升２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11062,
              "do": [
                {
                  "op": "stat",
                  "who": "allyTarget",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的特攻２階段。"
      },
      {
        "cell": 1800101533,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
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
        "cell": 1800101534,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 118500,
        "value": 25,
        "name": "改變沉靜印象之電之光線：威力+25"
      },
      {
        "cell": 1800101535,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 118500,
        "value": 25,
        "name": "改變沉靜印象之電之光線：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 13020602,
        "name": "電氣場地時攻擊招式威力↓２",
        "desc": "當場地為電氣場地時，會減輕受到招式攻擊時的傷害。",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "key": "arcLucky13020602"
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
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。",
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
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。",
        "key": "arcLucky16030702"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ],
    "category": "pokefair"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
