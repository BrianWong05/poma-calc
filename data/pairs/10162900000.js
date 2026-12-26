/* 明輝（冠軍）＆帝牙盧卡（起源形態） — 來源：brybry 遊戲資料表（trainerId 10162900000，初登場 v2.72.0） */
(function (root) {
  const PAIR = {
    "id": "10162900000",
    "releaseDate": "2026-09-14",
    "name": "明輝（冠軍）＆帝牙盧卡（起源形態）",
    "short": "明輝（冠軍）",
    "mon": "帝牙盧卡（起源形態）",
    "type": "dragon",
    "weak": "ground",
    "role": "support",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "field",
    "tags": [
      "龍",
      "神奧",
      "主角",
      "冠軍",
      "知識豐富"
    ],
    "themeSkills": [
      {
        "tag": "龍",
        "hp": 60
      },
      {
        "tag": "神奧",
        "hp": 13
      },
      {
        "tag": "主角",
        "hp": 13
      },
      {
        "tag": "冠軍",
        "hp": 13
      },
      {
        "tag": "知識豐富",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        105,
        183,
        258,
        555,
        619,
        683,
        875
      ],
      "atk": [
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "def": [
        16,
        59,
        98,
        263,
        299,
        335,
        443
      ],
      "spa": [
        21,
        57,
        90,
        222,
        250,
        278,
        362
      ],
      "spd": [
        16,
        59,
        98,
        263,
        299,
        335,
        443
      ],
      "spe": [
        13,
        56,
        95,
        249,
        281,
        313,
        409
      ]
    },
    "moves": [
      {
        "id": 6223,
        "name": "龍息・破鑽",
        "desc": "【開放條件】自己的防禦處於提高狀態時【封印條件】無降低對手的攻擊和特攻２階段。讓對手陷入畏縮、混亂或束縛中的任一狀態。讓對手陷入麻痺狀態。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "dragon",
        "cat": "spec",
        "power": 120,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -2
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -2
          },
          {
            "op": "status",
            "who": "hitTargets",
            "randomKind": [
              "flinch",
              "confusion",
              "trap"
            ]
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 1
          }
        ],
        "opensOnceStatRaised": "def",
        "notes": "「讓對手陷入畏縮、混亂或束縛中的任一狀態」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 8211,
        "name": "神奧的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成神奧鬥陣（防禦）。神奧鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "allies"
          },
          {
            "op": "circle",
            "key": "sinnoh_def",
            "name": "神奧鬥陣（防禦）",
            "cat": "def",
            "tag": "神奧"
          }
        ]
      },
      {
        "id": 6224,
        "name": "時光咆哮・耀石",
        "desc": "【開放條件】自己使出１次拍組招式時【封印條件】使出此招式時攻擊必定會命中。首次使出此招式攻擊成功時，會讓自己發動拍組招式所需的行動數減少９次。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強４階段。",
        "group": "buddy",
        "type": "dragon",
        "cat": "spec",
        "power": 250,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "opp1",
        "onHit": [
          {
            "op": "upNext",
            "n": 4,
            "cat": "phys",
            "who": "allies"
          },
          {
            "op": "upNext",
            "n": 4,
            "cat": "spec",
            "who": "allies"
          }
        ],
        "lockedUntilOwnSync": true,
        "onFirstHit": [
          {
            "op": "syncCd",
            "n": -9
          }
        ]
      },
      {
        "id": 11627,
        "name": "掌管時間的榮耀",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的４０％。解除我方全體拍組的異常狀態與畏縮、混亂和束縛狀態。",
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
            "op": "healMaxHp",
            "who": "allies",
            "percent": 40
          },
          {
            "op": "cure",
            "who": "allies"
          }
        ]
      }
    ],
    "sync": {
      "id": 124900,
      "name": "創造真正時間之時光咆哮",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dragon",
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
        "id": 28041501,
        "name": "神奧的不屈光輝",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）我方場地變成神奧鬥陣（防禦）的瞬間在場上時，會延長神奧鬥陣（防禦）的持續時間。",
        "extends": [
          {
            "field": "circle",
            "key": "sinnoh_def",
            "sec": 50
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "神奧",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 99047201,
        "name": "自由操縱時間的力量",
        "desc": "首次上場時，將會發揮下列所有效果。將領域變成ＥＸ龍之領域。（ＥＸ龍之領域會提高龍屬性的攻擊的威力。）讓我方場地變成神奧鬥陣（防禦）。提高我方全體拍組的防禦和特防４階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "zone",
                "type": "dragon",
                "ex": true
              },
              {
                "op": "circle",
                "key": "sinnoh_def",
                "name": "神奧鬥陣（防禦）",
                "cat": "def",
                "tag": "神奧"
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "def",
                "n": 4
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 4
              }
            ]
          }
        ]
      },
      {
        "id": 17075709,
        "name": "我方引發鬥陣時賦予物理／特殊增強(１)Ｇ９",
        "desc": "當我方將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSetCircle",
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
      {
        "id": 17085009,
        "name": "我方引發天氣／場地／領域時賦予物理／特殊增強(１)Ｇ９",
        "desc": "當我方使天氣、場地或領域生效時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSetZone",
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
          },
          {
            "on": "teamSetTerrain",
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
          },
          {
            "on": "teamSetWeather",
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1016291000,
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
        "cell": 1016291001,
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
        "cell": 1016291002,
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
        "cell": 1016291003,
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
        "cell": 1016291004,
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
        "cell": 1016291005,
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
        "cell": 1016291006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "現世時間的流動",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 2,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2,
                  "chance": 1
                },
                {
                  "op": "syncCd",
                  "n": -3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少３次。首次上場時，會提高我方全體拍組的防禦和特防２階段。"
      },
      {
        "cell": 1016291007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次神奧的團結次數為０時招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 8211,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8211,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當「神奧的團結」的使用次數首次變成０時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1016291008,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1016291009,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1016291010,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1016291011,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "passive",
        "name": "中毒無效",
        "effect": {
          "immune": [
            "poison",
            "toxic"
          ]
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1016291012,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6223,
        "value": 3,
        "name": "龍息・破鑽：威力+3"
      },
      {
        "cell": 1016291013,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6223,
        "value": 3,
        "name": "龍息・破鑽：威力+3"
      },
      {
        "cell": 1016291014,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6223,
        "value": 3,
        "name": "龍息・破鑽：威力+3"
      },
      {
        "cell": 1016291015,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 6223,
        "kind": "passive",
        "name": "龍息・破鑽：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6223,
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
        "cell": 1016291016,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時攻擊特攻↑Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 2,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的攻擊和特攻２階段。"
      },
      {
        "cell": 1016291017,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "moveId": 6223,
        "kind": "passive",
        "name": "龍息・破鑽：攻擊時特防下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 6223,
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
        "cell": 1016291018,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時挺住Ｇ",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "首次上場時，會讓我方全體拍組變成挺住狀態。"
      },
      {
        "cell": 1016291019,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1016291020,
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
        "cell": 1016291021,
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
        "cell": 1016291022,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6224,
        "value": 3,
        "name": "時光咆哮・耀石：威力+3"
      },
      {
        "cell": 1016291023,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6224,
        "value": 3,
        "name": "時光咆哮・耀石：威力+3"
      },
      {
        "cell": 1016291024,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -2,
        "z": 3,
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
        "cell": 1016291025,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -2,
        "z": 4,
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
        "cell": 1016291026,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "鬥陣時拍組招式↑Ｇ３",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": "anyCircle",
              "who": "allies"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1016291027,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "鬥陣時擊中要害無效Ｇ",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，對手的攻擊不會擊中我方全體拍組的要害。"
      },
      {
        "cell": 1016291028,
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
        "cell": 1016291029,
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
        "cell": 1016291030,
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
        "cell": 1016291031,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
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
        "cell": 1016291032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6224,
        "value": 3,
        "name": "時光咆哮・耀石：威力+3"
      },
      {
        "cell": 1016291033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6224,
        "value": 3,
        "name": "時光咆哮・耀石：威力+3"
      },
      {
        "cell": 1016291034,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6224,
        "value": 3,
        "name": "時光咆哮・耀石：威力+3"
      },
      {
        "cell": 1016291035,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6223,
        "kind": "passive",
        "name": "龍息・破鑽：攻擊時防禦下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 6223,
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
        "cell": 1016291036,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時擊中要害率提升Ｇ３",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 3,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的擊中要害率３階段。"
      },
      {
        "cell": 1016291037,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "moveId": 11627,
        "kind": "passive",
        "name": "掌管時間的榮耀：回復招式後附帶回復Ｇ",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當使出有回復效果的招式時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1016291038,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次危機時ＨＰ回復４",
        "effect": {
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
        "cell": 1016291039,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1016291040,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1016291041,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1016291042,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6223,
        "value": 3,
        "name": "龍息・破鑽：威力+3"
      },
      {
        "cell": 1016291043,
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
        "cell": 1016291044,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6223,
        "value": 3,
        "name": "龍息・破鑽：威力+3"
      },
      {
        "cell": 1016291045,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "dragon"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1016291046,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "龍之領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "dragon",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成龍之領域的瞬間在場上時，會延長龍之領域的持續時間。"
      },
      {
        "cell": 1016291047,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "moveId": 11627,
        "kind": "passive",
        "name": "掌管時間的榮耀：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "firstMoveUse": true,
              "moveId": 11627,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11627,
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1016291048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 124900,
        "value": 25,
        "name": "創造真正時間之時光咆哮：威力+25"
      },
      {
        "cell": 1016291049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 124900,
        "value": 25,
        "name": "創造真正時間之時光咆哮：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 18020901,
        "name": "全種類下降無效",
        "desc": "所有的能力都不會降低。",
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
        "key": "arcLucky18020901"
      },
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
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "龍息・破鑽的隨機妨害依「隨機抽選的效果」設定（預設當作沒發生）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
