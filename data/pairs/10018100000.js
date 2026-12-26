/* 美極套裝克麗絲＆水君 — 來源：brybry 遊戲資料表（trainerId 10018100000，2026-12-13 取得，首次推出 2022-06-03）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10018100000",
    "releaseDate": "2022-06-03",
    "name": "美極套裝克麗絲＆水君",
    "short": "美極套裝克麗絲",
    "mon": "水君",
    "type": "water",
    "weak": "grass",
    "role": "support",
    "rarity": 5,
    "category": "master",
    "exRole": "sprint",
    "tags": [
      "水",
      "城都",
      "主角",
      "美極套裝",
      "知識豐富"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "hp": 60
      },
      {
        "tag": "城都",
        "hp": 13
      },
      {
        "tag": "主角",
        "hp": 13
      },
      {
        "tag": "美極套裝",
        "hp": 15
      },
      {
        "tag": "知識豐富",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        104,
        186,
        264,
        572,
        640,
        708,
        912
      ],
      "atk": [
        10,
        31,
        49,
        126,
        142,
        158,
        206
      ],
      "def": [
        16,
        49,
        79,
        200,
        224,
        248,
        320
      ],
      "spa": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spd": [
        16,
        52,
        85,
        217,
        245,
        273,
        357
      ],
      "spe": [
        12,
        51,
        87,
        230,
        262,
        294,
        390
      ]
    },
    "moves": [
      {
        "id": 362,
        "name": "鹽水",
        "desc": "對手所剩的ＨＰ在一半以下時，威力會變成２倍。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 38,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "powerIf": [
          {
            "cond": "targetHpHalf",
            "mult": 2,
            "label": "對手 HP 一半以下"
          }
        ],
        "notes": "「對手所剩的ＨＰ在一半以下時，威力會變成２倍」以 powerIf targetHpHalf ×2 表示（出招前目標的剩餘 HP）。"
      },
      {
        "id": 19001,
        "name": "迷你傷藥Ｇ",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "group": "item",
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
            "percent": 20
          }
        ]
      },
      {
        "id": 240,
        "name": "求雨",
        "desc": "會將天氣變成下雨。",
        "group": "move",
        "type": "water",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "rain",
            "ex": false
          }
        ]
      },
      {
        "id": 10181,
        "name": "看我的學習成果！",
        "desc": "提高我方全體拍組的特攻２階段。提高我方全體拍組的擊中要害率１階段。當天氣為下雨時，還會再提高我方全體拍組的下次特殊招式威力增強１階段。",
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
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 1
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 1,
            "if": "rain"
          }
        ]
      }
    ],
    "sync": {
      "id": 88600,
      "name": "智慧結晶釋放之衝浪",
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
        "id": 28011101,
        "name": "城都的先驅",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有城都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "城都",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 16020101,
        "name": "首次拍組招式後招式次數回復１",
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "restoreUse",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
      },
      {
        "id": 18099804,
        "name": "寶可夢首次使出變化招式時特防提升Ｇ４",
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的特防４階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 4
              }
            ]
          }
        ],
        "notes": "「寶可夢首次使出變化招式時」只編碼寶可夢招式裡的變化招式（求雨）；迷你傷藥Ｇ在引擎裡是道具招式（afterTrainer），不算在內。"
      },
      {
        "id": 11010104,
        "name": "首次危機時ＨＰ回復４",
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。",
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1001810000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001810001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001810002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001810003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001810004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001810005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001810006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001810007,
        "x": 2, "y": 1, "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "鹽水：威力+4",
        "kind": "power",
        "moveId": 362,
        "value": 4
      },
      {
        "cell": 1001810008,
        "x": 1, "y": 2, "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "鹽水：威力+4",
        "kind": "power",
        "moveId": 362,
        "value": 4
      },
      {
        "cell": 1001810009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001810010,
        "x": 2, "y": 2, "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "鹽水：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 362,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 362,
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
        "cell": 1001810011,
        "x": 1, "y": 3, "z": -4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "攻擊時賦予畏縮２",
        "kind": "passive",
        "effect": {
          "id": 17041302,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有３０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1001810012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "鹽水：威力+4",
        "kind": "power",
        "moveId": 362,
        "value": 4
      },
      {
        "cell": 1001810013,
        "x": 2, "y": 3, "z": -5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "被攻擊時速度提升Ｇ４",
        "kind": "passive",
        "effect": {
          "id": 18096904,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1001810014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "鹽水：寶可夢出招後防禦↑Ｇ４",
        "kind": "passive",
        "moveId": 362,
        "effect": {
          "id": 18100304,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 362,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有５０％的機率會提高我方全體拍組的防禦１階段。"
      },
      {
        "cell": 1001810015,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特防+20",
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1001810016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後賦予至多一次特殊增強(１)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17049009,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「此效果在對戰中僅會發揮１次」以首次拍組招式表示。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高我方全體拍組的下次特殊招式威力增強１階段。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1001810017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001810018,
        "x": -3, "y": 0, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001810019,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001810020,
        "x": -2, "y": -1, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "鹽水：威力+4",
        "kind": "power",
        "moveId": 362,
        "value": 4
      },
      {
        "cell": 1001810021,
        "x": -3, "y": -1, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "迷你傷藥Ｇ：招式後招式計量槽增加Ｇ９",
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 12020609,
          "notes": "「場上的我方拍組每１對增加１條計量槽」：還在場上的我方拍組（自己也算）每 1 對 +1 條。迷你傷藥Ｇ是道具，所以用 afterTrainer 加 moveId。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "gauge",
                  "scale": "allyPairs",
                  "cap": 3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，場上的我方拍組每１對會幫自己增加１條招式計量槽。（多隊模式且招式成功時，會幫我方全體玩家增加１條招式計量槽。）"
      },
      {
        "cell": 1001810022,
        "x": -1, "y": -2, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "鹽水：威力+4",
        "kind": "power",
        "moveId": 362,
        "value": 4
      },
      {
        "cell": 1001810023,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1001810024,
        "x": -3, "y": -2, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1001810025,
        "x": -1, "y": -3, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "迷你傷藥Ｇ：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 19001,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19001,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001810026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001810027,
        "x": 2, "y": -3, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "灼傷無效",
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1001810028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001810029,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001810030,
        "x": 2, "y": -4, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001810031,
        "x": 1, "y": -4, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1001810032,
        "x": 3, "y": -5, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001810033,
        "x": 2, "y": -5, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "下雨時招式計量槽加速１",
        "kind": "passive",
        "effect": {
          "id": 12010101,
          "gaugeAccel": [
            {
              "n": 1,
              "cond": "rain"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1001810034,
        "x": 1, "y": -5, "z": 4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "求雨：寶可夢使出變化招式時場地招式計量槽加速",
        "kind": "passive",
        "moveId": 240,
        "effect": {
          "id": 19022201,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 240,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1001810035,
        "x": 3, "y": -6, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "下雨時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17041501,
          "notes": "下雨時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1001810036,
        "x": 2, "y": -6, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "求雨：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 240,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 240,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 240,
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
        "cell": 1001810037,
        "x": -2, "y": 2, "z": 0,
        "energy": 5,
        "orbs": 60,
        "name": "畏縮無效",
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1001810038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001810039,
        "x": -3, "y": 3, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001810040,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001810041,
        "x": -1, "y": 3, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "看我的學習成果！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10181,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 10181,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10181,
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
        "cell": 1001810042,
        "x": -3, "y": 4, "z": -1,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1001810043,
        "x": -2, "y": 4, "z": -2,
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
        "cell": 1001810044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "看我的學習成果！：招式後特防提升Ｇ１",
        "kind": "passive",
        "moveId": 10181,
        "effect": {
          "id": 18048701,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 10181,
              "do": [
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
        "desc": "招式成功時，會提高我方全體拍組的特防１階段。"
      },
      {
        "cell": 1001810045,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "使出次數限定招式時賦予特殊增強(１)Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 17049102,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 240,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            },
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            },
            {
              "on": "afterTrainer",
              "moveId": 10181,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "「使出有次數限制的招式時」逐一列出這組拍組有使用次數限制的招式：求雨（2 次）、迷你傷藥Ｇ（2 次）、看我的學習成果！（2 次）。30% 機率依「有機率的追加效果」設定表示。"
        },
        "encoded": true,
        "desc": "當使出有次數限制的招式時，有３０％的機率會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1001810046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "智慧結晶釋放之衝浪：威力+25",
        "kind": "power",
        "moveId": 88600,
        "value": 25
      },
      {
        "cell": 1001810047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "智慧結晶釋放之衝浪：威力+25",
        "kind": "power",
        "moveId": 88600,
        "value": 25
      },
      {
        "cell": 1001810048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "北風呼嘯的淨化之雨",
        "kind": "passive",
        "effect": {
          "id": 99045901,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 240,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "weather",
              "key": "rain",
              "sec": 30
            }
          ],
          "notes": "PassiveSkillChild：15016609 使出求雨時計數加速９（拍組倒數 −1）、19020903 下雨時間延長３（階級 ３ × 10 秒 = 30 秒）。"
        },
        "encoded": true,
        "desc": "當使出「求雨」時，會讓發動拍組招式所需的行動數減少１次。天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。"
      },
      {
        "cell": 1001810049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "自身引發下雨時賦予特殊增強(２)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17097409,
          "triggers": [
            {
              "on": "selfSetWeather",
              "if": {
                "k": "setField",
                "key": "rain"
              },
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當自己使天氣變成下雨時，會提高我方全體拍組的下次特殊招式威力增強２階段。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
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
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ]
      },
      {
        "key": "ex11012701",
        "id": 11012701,
        "name": "首次拍組招式後ＨＰ中回復Ｇ１",
        "desc": "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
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
      {
        "key": "ex99046301",
        "id": 99046301,
        "name": "純淨的溫柔",
        "desc": "自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）對手的攻擊不會擊中要害。上場時，會提高我方全體拍組的特防２階段。",
        "power": [
          {
            "scope": "move",
            "perSyncBuff": 0.1,
            "cap": 0.5
          }
        ],
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 2
              }
            ]
          }
        ],
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。",
        "notes": "PassiveSkillChild：13086001 氣魄越多招式威力越高（最多 +50%，每個氣魄 +10%，依官方效果資料）、21010101 擊中要害無效、18101302 首次上場時特防提升Ｇ２。"
      }
    ],
    "notes": [
      "Trainer 表 role 2、PoMaTools exRole 4：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role support、exRole sprint。",
      "拍組分類 master（Trainer 表 exclusivity 2；ScoutPickup 的 Scout 只有 includePairTypes = MasterFair；PoMaTools meta.exclusivity 999）。首次推出日期 2022-06-03 取自 PoMaTools 的 _startDate（1654236000000，UTC 06:00）；資料版本 brybry 2.75。",
      "沒有模擬的石盤被動：HP 回復量、下雨時 HP 回復、無傷上場時挺住。被動「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）。減傷（城都的先驅）不影響輸出，未編碼。「迷你傷藥Ｇ：招式後招式計量槽增加Ｇ９」依場上的我方拍組數加計量槽（scale: allyPairs）。",
      "鹽水「對手所剩的ＨＰ在一半以下時威力變成２倍」以 powerIf targetHpHalf ×2 表示。",
      "「招式後招式計量槽增加３」是 40% 機率、「招式後招式次數回復２／３」是 30%／40% 機率、「攻擊時賦予畏縮２」是 30% 機率、「寶可夢出招後防禦↑Ｇ４」是 50% 機率、「使出次數限定招式時賦予特殊增強(１)Ｇ２」是 30% 機率，都依「有機率的追加效果」設定表示。",
      "迷你傷藥Ｇ（Move.user Pokemon、u3 = 2）是道具招式，編為 group item，石盤上掛在它上面的被動用 afterTrainer 觸發；求雨是一般寶可夢招式（afterMove）。看我的學習成果！是訓練家招式（afterTrainer）。",
      "「下雨時間延長３」＝階級 ３ × 10 秒 = 30 秒（沿用其他拍組檔的寫法）。",
      "專屬幸運技能：「被攻擊時ＨＰ回復Ｇ９／首次上場時物理／特殊增強Ｇ１／首次上場時拍組招式增強Ｇ３」為塔專用潛能餅乾（itemId 540000000363，PotentialLot 707005 三選一）；「首次拍組招式後ＨＰ中回復Ｇ１」為 itemId 540000000661（PotentialLot 805003）；「純淨的溫柔」為道館對戰專用潛能餅乾（itemId 543000000014，PotentialLot 805011）。沒有極巨化、超級進化或超覺醒資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
