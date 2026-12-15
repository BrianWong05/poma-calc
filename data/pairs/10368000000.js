/* 共熙＆炎武王 — 來源：brybry 遊戲資料表（trainerId 10368000000，初登場 v2.75.0） */
(function (root) {
  const PAIR = {
    "id": "10368000000",
    "releaseDate": "2026-11-28",
    "name": "共熙＆炎武王",
    "short": "共熙",
    "mon": "炎武王",
    "type": "fire",
    "weak": "flying",
    "role": "sprint",
    "exRole": "support",
    "rarity": 5,
    "category": "pokefairEx",
    "tags": [
      "火",
      "卡洛斯",
      "主角",
      "知識豐富"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "atk": 24,
        "type": "fire",
        "spe": 24
      },
      {
        "tag": "卡洛斯",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "主角",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "知識豐富",
        "atk": 5,
        "spe": 8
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
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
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
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        8,
        52,
        94,
        259,
        295,
        331,
        439
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 120
    },
    "moves": [
      {
        "id": 6250,
        "name": "火矛之閃焰衝鋒",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。解除自己的冰凍狀態。降低對手的攻擊和特攻１階段。讓對手陷入灼傷狀態。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "fire",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1,
            "chance": 1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 1
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式",
        "thawsUser": true
      },
      {
        "id": 8215,
        "name": "卡洛斯的熱情",
        "desc": "提高我方全體拍組的下次物理招式威力增強１階段。讓我方場地變成卡洛斯鬥陣（物理）。卡洛斯鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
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
            "n": 1,
            "cat": "phys",
            "who": "allies"
          },
          {
            "op": "circle",
            "key": "kalos_phys",
            "name": "卡洛斯鬥陣（物理）",
            "cat": "phys",
            "tag": "卡洛斯"
          }
        ]
      },
      {
        "id": 241,
        "name": "大晴天",
        "desc": "會將天氣變成日照強烈的狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ]
      },
      {
        "id": 13680,
        "name": "現在就去幫你！",
        "desc": "讓自己變成下次吸引全體招式狀態。讓自己變成挺住後重振旗鼓狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "self",
        "notes": "下次吸引全體招式狀態、挺住後重振旗鼓狀態尚未模擬。"
      }
    ],
    "sync": {
      "id": 65800,
      "name": "超Ｚ隊的王牌使出之閃焰衝鋒",
      "desc": "變成超級炎武王直到對戰結束。當天氣為日照強烈時，威力會提高。",
      "group": "sync",
      "type": "fire",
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
      ],
      "powerIf": [
        {
          "cond": "sunny",
          "mult": 2,
          "label": "晴天"
        }
      ],
      "notes": "「當天氣為日照強烈時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 29030601,
        "name": "卡洛斯的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有卡洛斯標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "kalosRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "卡洛斯",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ]
      },
      {
        "id": 99052901,
        "name": "拯救夥伴的火矛",
        "desc": "上場時，會讓發動拍組招式所需的行動數減少１次。上場時，會提高自己的攻擊４階段。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 4
              }
            ]
          }
        ]
      },
      {
        "id": 99053001,
        "name": "酷酷燃燒的恩情",
        "desc": "在訓練家使出招式時，會提高我方全體拍組的下次物理招式威力增強１階段。在寶可夢使出變化招式時，會提高我方全體拍組的下次物理招式威力增強１階段。",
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
          },
          {
            "on": "afterMove",
            "cat": "status",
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
      {
        "id": 17097101,
        "name": "首次拍組招式後賦予物理爆擊Ｇ",
        "desc": "首次使出拍組招式時，會讓對手全體拍組陷入物理招式爆擊狀態。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "break",
                "who": "opps",
                "cat": "phys"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32023201,
      "name": "ＺＡ登峰戰的霸主",
      "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。在寶可夢首次使出招式時，會讓發動拍組招式所需的行動數減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
      "triggers": [
        {
          "on": "afterTrainer",
          "firstForTrigger": true,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            }
          ]
        },
        {
          "on": "afterMove",
          "firstForTrigger": true,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            }
          ]
        },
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
    "grid": [
      {
        "cell": 1036800000,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1036800001,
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
        "cell": 1036800002,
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
        "cell": 1036800003,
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
        "cell": 1036800004,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1036800005,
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
        "cell": 1036800006,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": 2,
        "z": -2,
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
        "cell": 1036800007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "上場時物理增強Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1036800008,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 5,
        "kind": "passive",
        "name": "晴天＆卡洛斯鬥陣（物理）時間延長３",
        "effect": {
          "extends": [
            {
              "field": "weather",
              "key": "sunny",
              "sec": 30
            },
            {
              "field": "circle",
              "key": "kalos_phys",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。我方場地變成卡洛斯鬥陣（物理）的瞬間在場上時，會延長卡洛斯鬥陣（物理）的持續時間。"
      },
      {
        "cell": 1036800009,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": -2,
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
        "cell": 1036800010,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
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
        "cell": 1036800011,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 5,
        "kind": "passive",
        "name": "鬥陣時寶可夢／拍組招式↑Ｇ２",
        "effect": {
          "power": [
            {
              "scope": "moveAndSync",
              "who": "allies",
              "value": 0.2,
              "cond": "anyCircle"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，會提高我方全體拍組的招式和拍組招式的威力。"
      },
      {
        "cell": 1036800012,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 4,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 65800,
        "value": 30,
        "name": "超Ｚ隊的王牌使出之閃焰衝鋒：威力+30"
      },
      {
        "cell": 1036800013,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 3,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 65800,
        "value": 30,
        "name": "超Ｚ隊的王牌使出之閃焰衝鋒：威力+30"
      },
      {
        "cell": 1036800014,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 65800,
        "value": 30,
        "name": "超Ｚ隊的王牌使出之閃焰衝鋒：威力+30"
      },
      {
        "cell": 1036800015,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1036800016,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036800017,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6250,
        "value": 4,
        "name": "火矛之閃焰衝鋒：威力+4"
      },
      {
        "cell": 1036800018,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6250,
        "value": 4,
        "name": "火矛之閃焰衝鋒：威力+4"
      },
      {
        "cell": 1036800019,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6250,
        "value": 4,
        "name": "火矛之閃焰衝鋒：威力+4"
      },
      {
        "cell": 1036800020,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊灼傷中的對手時能力下降４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "burn"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。50% 機率依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，有５０％的機率會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力１階段。"
      },
      {
        "cell": 1036800021,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時賦予束縛４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1036800022,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "atk",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1036800023,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "atk",
        "value": 20,
        "name": "攻擊+20"
      },
      {
        "cell": 1036800024,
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
        "cell": 1036800025,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1036800026,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1036800027,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1036800028,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1036800029,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "晴天時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1036800030,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "晴天時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "sunny"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1036800031,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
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
        "cell": 1036800032,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "moveId": 241,
        "kind": "passive",
        "name": "大晴天：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 241,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 241,
                  "n": 1,
                  "chance": 1
                }
              ],
              "firstMoveUse": true
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1036800033,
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
        "cell": 1036800034,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "混亂無效",
        "effect": {
          "immune": [
            "confusion"
          ]
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1036800035,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1036800036,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1036800037,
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
        "cell": 1036800038,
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
        "cell": 1036800039,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1036800040,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "effect": {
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
        "cell": 1036800041,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -6,
        "z": 3,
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
        "cell": 1036800042,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1036800043,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "擊中要害無效",
        "effect": {
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1036800044,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036800045,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "灼傷無效",
        "effect": {
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1036800046,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1036800047,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1036800048,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6250,
        "value": 4,
        "name": "火矛之閃焰衝鋒：威力+4"
      },
      {
        "cell": 1036800049,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6250,
        "value": 4,
        "name": "火矛之閃焰衝鋒：威力+4"
      },
      {
        "cell": 1036800050,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "moveId": 6250,
        "kind": "passive",
        "name": "火矛之閃焰衝鋒：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6250,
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
        "cell": 1036800051,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1036800052,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 13680,
        "kind": "passive",
        "name": "現在就去幫你！：招式後附帶回復９",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1036800053,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "moveId": 8215,
        "kind": "passive",
        "name": "卡洛斯的熱情：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 8215,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8215,
                  "n": 1,
                  "chance": 1
                }
              ],
              "firstMoveUse": true
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1036800054,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "全種類下降無效",
        "effect": {
          "statImmune": [
            "atk",
            "def",
            "spa",
            "spd",
            "spe",
            "acc",
            "eva",
            "crit"
          ]
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1036800055,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65800,
        "value": 25,
        "name": "超Ｚ隊的王牌使出之閃焰衝鋒：威力+25"
      },
      {
        "cell": 1036800056,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65800,
        "value": 25,
        "name": "超Ｚ隊的王牌使出之閃焰衝鋒：威力+25"
      }
    ],
    "luckyExclusive": [
      {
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
                "n": -1,
                "chance": 1
              }
            ]
          }
        ],
        "key": "arcLucky18040709"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMove",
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
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          },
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
        ],
        "key": "arcLucky15014501"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
