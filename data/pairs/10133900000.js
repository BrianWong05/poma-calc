/* 小銀（冠軍）＆班基拉斯 — 來源：brybry 遊戲資料表（trainerId 10133900000，初登場 v2.42.0） */
(function (root) {
  const PAIR = {
    "id": "10133900000",
    "releaseDate": "2024-03-01",
    "name": "小銀（冠軍）＆班基拉斯",
    "short": "小銀（冠軍）",
    "mon": "班基拉斯",
    "type": "rock",
    "weak": "fighting",
    "role": "strikeP",
    "exRole": "sprint",
    "rarity": 5,
    "category": "master",
    "tags": [
      "岩石",
      "城都",
      "勁敵",
      "冠軍",
      "組隊對戰"
    ],
    "themeSkills": [
      {
        "tag": "岩石",
        "atk": 30,
        "type": "rock"
      },
      {
        "tag": "城都",
        "atk": 8
      },
      {
        "tag": "勁敵",
        "atk": 8
      },
      {
        "tag": "冠軍",
        "atk": 8
      },
      {
        "tag": "組隊對戰",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        111,
        189,
        264,
        561,
        625,
        689,
        881
      ],
      "atk": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
      ],
      "def": [
        6,
        26,
        44,
        121,
        137,
        153,
        201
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
        6,
        24,
        42,
        108,
        120,
        132,
        168
      ],
      "spe": [
        12,
        49,
        85,
        228,
        256,
        284,
        368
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
        "id": 444,
        "name": "尖石攻擊",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 100,
        "acc": 80,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 8203,
        "name": "城都的熱情",
        "desc": "提高我方全體拍組的下次物理招式威力增強１階段。讓我方場地變成城都鬥陣（物理）。城都鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有城都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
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
            "key": "johto_phys",
            "name": "城都鬥陣（物理）",
            "cat": "phys",
            "tag": "城都"
          }
        ]
      },
      {
        "id": 6050,
        "name": "大岩崩",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時讓對手陷入畏縮狀態。無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。即使對象為複數，招式的威力也不會降低。",
        "ignoreFoePassiveDR": true,
        "group": "buddy",
        "type": "rock",
        "cat": "phys",
        "power": 200,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 1
          }
        ],
        "lockedUntilTeamSync": true,
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。"
      },
      {
        "id": 11338,
        "name": "凝望榮耀的眼神",
        "desc": "提高自己的攻擊６階段。提高自己的擊中要害率３階段。當天氣為沙暴時，還會再發揮下列所有效果。自己發動拍組招式所需的行動數會減少１次。提高自己的命中率１階段。",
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
            "stat": "crit",
            "n": 3
          },
          {
            "op": "syncCd",
            "n": -1,
            "if": {
              "k": "weather",
              "key": "sandstorm"
            }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1,
            "if": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 64100,
      "name": "背負意念挑戰之岩崩",
      "desc": "變成超級班基拉斯直到對戰結束。",
      "group": "sync",
      "type": "rock",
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
        "id": 28011001,
        "name": "城都的鬥志",
        "desc": "提高我方全體拍組的物理招式威力２０％。減輕我方全體拍組受到物理招式攻擊時的傷害２５％。當我方隊伍中擁有城都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "城都",
            "cap": 0.5,
            "cat": "phys"
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 99016201,
        "name": "破壞的本能",
        "desc": "上場時，會將天氣變成沙暴。天氣變成沙暴的瞬間在場上時，會延長沙暴的持續時間。當天氣為沙暴時，會提高自己的招式和拍組招式的威力。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "weather",
                "key": "sandstorm",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "weather",
            "key": "sandstorm",
            "sec": 50
          }
        ],
        "notes": "依官方效果資料 99016201：沙暴時自己的招式和拍組招式威力 +50%，沙暴延長 50 秒。",
        "power": [
          {
            "scope": "moveAndSync",
            "value": 0.5,
            "cond": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ]
      },
      {
        "id": 99016301,
        "name": "紅髮的叛逆心",
        "desc": "當天氣為沙暴時，會提高我方全體拍組的招式的威力。我方全體拍組不會受到沙暴所造成的傷害。",
        "notCounted": "不會受到沙暴的傷害：不計算我方受到的傷害。",
        "notes": "沙暴時我方全體招式威力提升：依官方效果資料 99016301，+20%（PoMaTools 相同）。",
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
        ]
      },
      {
        "id": 13015901,
        "name": "寶可夢招式計量槽消耗量減少１",
        "desc": "使出寶可夢招式時，會減少使用１條招式計量槽。",
        "gaugeCostDown": 1
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1013300100,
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
        "cell": 1013300101,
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
        "cell": 1013300102,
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
        "cell": 1013300103,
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
        "cell": 1013300104,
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
        "cell": 1013300105,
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
        "cell": 1013300106,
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
        "cell": 1013300107,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1013300108,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 444,
        "value": 10,
        "name": "尖石攻擊：命中率+10"
      },
      {
        "cell": 1013300109,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1013300110,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 444,
        "value": 3,
        "name": "尖石攻擊：威力+3"
      },
      {
        "cell": 1013300111,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 444,
        "value": 3,
        "name": "尖石攻擊：威力+3"
      },
      {
        "cell": 1013300112,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 444,
        "value": 3,
        "name": "尖石攻擊：威力+3"
      },
      {
        "cell": 1013300113,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 444,
        "kind": "passive",
        "name": "尖石攻擊：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 444,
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
        "cell": 1013300114,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1013300115,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "必中化",
        "effect": {
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1013300116,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "沙暴時減輕特殊傷害Ｇ３",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為沙暴時，會減輕我方受到特殊招式攻擊時的傷害。"
      },
      {
        "cell": 1013300117,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1013300118,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1013300119,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1013300120,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1013300121,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 444,
        "value": 3,
        "name": "尖石攻擊：威力+3"
      },
      {
        "cell": 1013300122,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 444,
        "value": 3,
        "name": "尖石攻擊：威力+3"
      },
      {
        "cell": 1013300123,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1013300124,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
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
        "cell": 1013300125,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -3,
        "z": 6,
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
        "cell": 1013300126,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "城都鬥陣（物理）時拍組招式威力↑９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "circle",
                "key": "johto_phys"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為城都鬥陣（物理）時，會提高拍組招式的威力。"
      },
      {
        "cell": 1013300127,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "城都鬥陣（物理）時間延長３",
        "effect": {
          "extends": [
            {
              "field": "circle",
              "key": "johto_phys",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成城都鬥陣（物理）的瞬間在場上時，會延長城都鬥陣（物理）的持續時間。"
      },
      {
        "cell": 1013300128,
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
        "cell": 1013300129,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1013300130,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6050,
        "value": 3,
        "name": "大岩崩：威力+3"
      },
      {
        "cell": 1013300131,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6050,
        "value": 3,
        "name": "大岩崩：威力+3"
      },
      {
        "cell": 1013300132,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "沙暴時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為沙暴時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1013300133,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "沙暴時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為沙暴時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1013300134,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6050,
        "value": 3,
        "name": "大岩崩：威力+3"
      },
      {
        "cell": 1013300135,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "沙暴時攻擊時賦予物理增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "weather",
                "key": "sandstorm"
              },
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為沙暴且使出招式攻擊成功時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1013300136,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "沙暴時拍組招式提升９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，會提高拍組招式的威力。"
      },
      {
        "cell": 1013300137,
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
        "cell": 1013300138,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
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
        "cell": 1013300139,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6050,
        "value": 3,
        "name": "大岩崩：威力+3"
      },
      {
        "cell": 1013300140,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6050,
        "value": 3,
        "name": "大岩崩：威力+3"
      },
      {
        "cell": 1013300141,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1013300142,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 11338,
        "kind": "passive",
        "name": "凝望榮耀的眼神：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11338,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11338,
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
        "cell": 1013300143,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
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
        "cell": 1013300144,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時物理招式增強２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1013300145,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "moveId": 11338,
        "kind": "passive",
        "name": "凝望榮耀的眼神：招式後計數加速９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11338,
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
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1013300146,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 64100,
        "value": 25,
        "name": "背負意念挑戰之岩崩：威力+25"
      },
      {
        "cell": 1013300147,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 64100,
        "value": 25,
        "name": "背負意念挑戰之岩崩：威力+25"
      },
      {
        "cell": 1800102783,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 64100,
        "value": 30,
        "name": "背負意念挑戰之岩崩：威力+30"
      },
      {
        "cell": 1800102784,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 64100,
        "value": 30,
        "name": "背負意念挑戰之岩崩：威力+30"
      },
      {
        "cell": 1800102785,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 0,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 64100,
        "value": 30,
        "name": "背負意念挑戰之岩崩：威力+30"
      },
      {
        "cell": 1800103046,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "登場時場地變成城都鬥陣（物理）＆賦予物理增強Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "circle",
                  "key": "johto_phys",
                  "name": "城都鬥陣（物理）",
                  "cat": "phys",
                  "tag": "城都"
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
        "encoded": true,
        "desc": "上場時，會讓我方場地變成城都鬥陣（物理）。上場時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1800103047,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "上場時防禦下降Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "def",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的防禦２階段。"
      }
    ],
    "luckyExclusive": [
      {
        "id": 18051601,
        "name": "沙暴時寶可夢招式及拍組招式瞄準要害１",
        "desc": "當天氣為沙暴且使出招式或拍組招式攻擊時，容易擊中要害。",
        "critStage": [
          {
            "scope": "moveAndSync",
            "n": 1,
            "cond": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ],
        "key": "arcLucky18051601"
      },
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
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "「破壞的本能」（沙暴時自己的招式和拍組招式 +50%）和「紅髮的叛逆心」（沙暴時我方全體的招式 +20%）：前者依官方效果資料 99016201，後者依官方效果資料 99016301（見兩個被動的 notes）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
