/* 莎莉娜（2026週年慶）＆甲賀忍蛙 — 來源：brybry 遊戲資料表（trainerId 10130410000，初登場 v2.72.0） */
(function (root) {
  const PAIR = {
    "id": "10130410000",
    "releaseDate": "2026-08-28",
    "name": "莎莉娜（2026週年慶）＆甲賀忍蛙",
    "short": "莎莉娜（2026週年慶）",
    "mon": "甲賀忍蛙",
    "type": "dark",
    "weak": "bug",
    "role": "strikeP",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "field",
    "tags": [
      "惡",
      "卡洛斯",
      "主角",
      "季節服裝",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "atk": 30,
        "type": "dark"
      },
      {
        "tag": "卡洛斯",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "鬥志昂揚",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        106,
        183,
        255,
        541,
        605,
        669,
        861
      ],
      "atk": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        11,
        31,
        49,
        115,
        131,
        147,
        195
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        12,
        32,
        50,
        127,
        143,
        159,
        207
      ],
      "spe": [
        18,
        64,
        106,
        282,
        318,
        354,
        462
      ]
    },
    "moves": [
      {
        "id": 6225,
        "name": "月光之暗襲要害",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】自己的攻擊未處於提高狀態時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。降低對手的防禦２階段。即使對象為複數，招式的威力也不會降低。每次攻擊命中時，都會幫自己增加１條招式計量槽。",
        "group": "buddy",
        "type": "dark",
        "cat": "phys",
        "power": 230,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "alwaysCrit": true,
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2
          },
          {
            "op": "gauge",
            "scale": "hitTargets",
            "cap": 3,
            "sign": 1
          }
        ],
        "requiresRaisedStat": "atk"
      },
      {
        "id": 6226,
        "name": "飛水手裡劍・疾風",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時連續攻擊對手２～５次。攻擊必定會命中。每次攻擊命中時，都會提高自己的下次物理招式威力增強１階段。",
        "group": "buddy",
        "type": "water",
        "cat": "spec",
        "power": 40,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "self",
            "perHit": true
          }
        ],
        "lockedUntilOwnMove": true,
        "requires": {
          "k": "notMega"
        },
        "requiresLabel": "超級進化後由同步招式取代",
        "hideWhenUnavailable": true,
        "hitRange": [2, 5]
      },
      {
        "id": 6227,
        "name": "光霞之出奇一擊",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時攻擊必定會命中。自己的氣魄提高得越多，威力就越大。（威力最多可提升１０階段。）即使對象為複數，招式的威力也不會降低。首次使出此招式攻擊成功時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）",
        "group": "buddy",
        "type": "dark",
        "cat": "phys",
        "power": 320,
        "acc": 0,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "lockedUntilTeamSync": true,
        "powerBySyncBuff": 0.1,
        "onFirstHit": [
          {
            "op": "zone",
            "type": "dark",
            "ex": false
          }
        ]
      },
      {
        "id": 11305,
        "name": "我絕對會贏的！",
        "desc": "分別提高自己的下次物理招式威力增強和下次特殊招式威力增強５階段。當甲賀忍蛙已經變成超級甲賀忍蛙時，還會再提高自己的下次拍組招式威力增強１０階段。",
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
            "op": "upNext",
            "n": 5,
            "cat": "phys",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 5,
            "cat": "spec",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 10,
            "cat": "sync",
            "who": "self",
            "if": {
              "k": "mega"
            }
          }
        ]
      },
      {
        "id": 6231,
        "name": "飛水手裡劍・迅雷",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時攻擊必定會命中。提高自己的下次物理招式威力增強５階段。",
        "group": "buddy",
        "type": "water",
        "cat": "spec",
        "power": 300,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "upNext",
            "n": 5,
            "cat": "phys",
            "who": "self"
          }
        ],
        "lockedUntilOwnMove": true,
        "requires": {
          "k": "mega"
        },
        "requiresLabel": "需要超級進化",
        "hideWhenUnavailable": true
      }
    ],
    "sync": {
      "id": 65500,
      "name": "華麗地出其不意之暗襲要害",
      "desc": "變成超級甲賀忍蛙直到對戰結束。",
      "group": "sync",
      "type": "dark",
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
        "id": 28041601,
        "name": "卡洛斯的馭影存在",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）領域變成惡顏領域的瞬間在場上時，會延長惡顏領域的持續時間。",
        "extends": [
          {
            "field": "zone",
            "key": "dark",
            "sec": 30
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "卡洛斯",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 99046801,
        "name": "威風凜凜的忍者",
        "desc": "上場時，會讓發動拍組招式所需的行動數減少３次。上場時，會提高自己的攻擊和特攻６階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -3
              },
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
              }
            ]
          }
        ]
      },
      {
        "id": 99046901,
        "name": "必勝的反射速度",
        "desc": "對手的攻擊不會擊中要害。所有的能力都不會降低。不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。",
        "statImmune": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva",
          "crit"
        ],
        "immune": [
          "burn",
          "confusion",
          "flinch",
          "freeze",
          "paralysis",
          "poison",
          "sleep",
          "toxic",
          "trap"
        ],
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      },
      {
        "id": 99047001,
        "name": "揭開慶典的序幕！",
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。首次使出拍組招式時，會提高我方隊伍的氣魄１階段。",
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncBuff",
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1013041000,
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
        "cell": 1013041001,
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
        "cell": 1013041002,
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
        "cell": 1013041003,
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
        "cell": 1013041004,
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
        "cell": 1013041005,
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
        "cell": 1013041006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "檢查儀容！",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "circle",
                  "key": "kalos_phys",
                  "name": "卡洛斯鬥陣（物理）",
                  "cat": "phys",
                  "tag": "卡洛斯"
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "circle",
              "key": "kalos_phys",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會讓我方場地變成卡洛斯鬥陣（物理）。我方場地變成卡洛斯鬥陣（物理）的瞬間在場上時，會延長卡洛斯鬥陣（物理）的持續時間。"
      },
      {
        "cell": 1013041007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次拍組招式後惡屬性抵抗↓Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "rebuff",
                  "who": "opps",
                  "type": "dark",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會降低對手全體拍組的惡屬性抵抗１階段。"
      },
      {
        "cell": 1013041008,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 65500,
        "value": 30,
        "name": "華麗地出其不意之暗襲要害：威力+30"
      },
      {
        "cell": 1013041009,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 65500,
        "value": 30,
        "name": "華麗地出其不意之暗襲要害：威力+30"
      },
      {
        "cell": 1013041010,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 0,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 65500,
        "value": 30,
        "name": "華麗地出其不意之暗襲要害：威力+30"
      },
      {
        "cell": 1013041011,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1013041012,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1013041013,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "passive",
        "name": "超能力屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到超能力屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1013041014,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1013041015,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6225,
        "value": 3,
        "name": "月光之暗襲要害：威力+3"
      },
      {
        "cell": 1013041016,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6225,
        "value": 3,
        "name": "月光之暗襲要害：威力+3"
      },
      {
        "cell": 1013041017,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6225,
        "value": 3,
        "name": "月光之暗襲要害：威力+3"
      },
      {
        "cell": 1013041018,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 6225,
        "kind": "passive",
        "name": "月光之暗襲要害：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6225,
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
        "cell": 1013041019,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "惡顏領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "dark"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1013041020,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次攻擊時變成惡顏領域",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "dark",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）"
      },
      {
        "cell": 1013041021,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "惡顏領域時寶可夢／拍組招式↑５",
        "effect": {
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.5,
              "cond": {
                "k": "zone",
                "type": "dark"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，會提高自己的招式和拍組招式的威力。"
      },
      {
        "cell": 1013041022,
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
        "cell": 1013041023,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1013041024,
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
        "cell": 1013041025,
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
        "cell": 1013041026,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1013041027,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6226,
        "value": 3,
        "name": "飛水手裡劍・疾風：威力+3"
      },
      {
        "cell": 1013041028,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "moveId": 11305,
        "kind": "passive",
        "name": "我絕對會贏的！：招式後下次效果絕佳威力提升９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11305,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1013041029,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時拍組招式增強３",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 3,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的下次拍組招式威力增強３階段。"
      },
      {
        "cell": 1013041030,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "moveId": 11305,
        "kind": "passive",
        "name": "我絕對會贏的！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11305,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11305,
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
        "cell": 1013041031,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時命中率下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。"
      },
      {
        "cell": 1013041032,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "水屬性攻擊時賦予１種妨害狀態９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveType": "water",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "randomKind": [
                    "flinch",
                    "confusion",
                    "trap"
                  ]
                }
              ]
            }
          ],
          "notes": "「畏縮、混亂或束縛中的任一狀態」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出水屬性的招式攻擊成功時，會讓對手陷入畏縮、混亂或束縛中的任一狀態。"
      },
      {
        "cell": 1013041033,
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
        "cell": 1013041034,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6231,
        "value": 10,
        "name": "飛水手裡劍・迅雷：威力+10"
      },
      {
        "cell": 1013041035,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1013041036,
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
        "cell": 1013041037,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1013041038,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "惡顏領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為惡顏領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1013041039,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "惡顏領域時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為惡顏領域時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1013041040,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時物理／特殊增強５",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 5,
                  "cat": "phys",
                  "who": "self"
                },
                {
                  "op": "upNext",
                  "n": 5,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強５階段。"
      },
      {
        "cell": 1013041041,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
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
        "cell": 1013041042,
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
        "cell": 1013041043,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1013041044,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6227,
        "value": 3,
        "name": "光霞之出奇一擊：威力+3"
      },
      {
        "cell": 1013041045,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6227,
        "value": 3,
        "name": "光霞之出奇一擊：威力+3"
      },
      {
        "cell": 1013041046,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6227,
        "value": 3,
        "name": "光霞之出奇一擊：威力+3"
      },
      {
        "cell": 1013041047,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 6227,
        "kind": "passive",
        "name": "光霞之出奇一擊：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6227,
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
        "cell": 1013041048,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1013041049,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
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
        "cell": 1013041050,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次ＨＰ減半時ＨＰ回復５",
        "effect": {
          "triggers": [
            {
              "on": "firstHalfHp",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 50
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會回復自己的ＨＰ，約為自己最大ＨＰ的５０％。"
      },
      {
        "cell": 1013041051,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65500,
        "value": 25,
        "name": "華麗地出其不意之暗襲要害：威力+25"
      },
      {
        "cell": 1013041052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65500,
        "value": 25,
        "name": "華麗地出其不意之暗襲要害：威力+25"
      }
    ],
    "luckyExclusive": [
      {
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
        "key": "arcLucky13010405"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17047302"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
      }
    ],
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 120,
      "spd": 100,
      "spe": 100
    },
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "飛水手裡劍・疾風連續攻擊 2～5 次，傷害用平均 3.5 次（hitRange）；「每次攻擊命中時」提高下次物理招式威力增強用 perHit，3 次（+3）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
