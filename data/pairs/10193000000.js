/* 水梧桐＆蓋歐卡 — 來源：brybry 遊戲資料表（trainerId 10193000000，2026-12-13 取得，首次推出 2021-06-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10193000000",
    "releaseDate": "2021-06-01",
    "name": "水梧桐＆蓋歐卡",
    "short": "水梧桐",
    "mon": "蓋歐卡",
    "type": "water",
    "weak": "grass",
    "role": "strikeS",
    "rarity": 5,
    "category": "master",
    "exRole": "tech",
    "tags": [
      "水",
      "豐緣",
      "邪惡組織",
      "鍛鍊精壯的身體",
      "愛好自然之人"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "type": "water",
        "atk": 30
      },
      {
        "tag": "豐緣",
        "atk": 8
      },
      {
        "tag": "邪惡組織",
        "atk": 8
      },
      {
        "tag": "鍛鍊精壯的身體",
        "atk": 9
      },
      {
        "tag": "愛好自然之人",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        109,
        190,
        268,
        576,
        640,
        704,
        896
      ],
      "atk": [
        21,
        57,
        90,
        222,
        250,
        278,
        362
      ],
      "def": [
        10,
        24,
        36,
        91,
        103,
        115,
        151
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
        15,
        30,
        45,
        100,
        112,
        124,
        160
      ],
      "spe": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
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
        "id": 19030,
        "name": "特攻強化",
        "desc": "提高自己的特攻２階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2
          }
        ]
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
        "id": 11930,
        "name": "回歸始源！",
        "desc": "提高自己的命中率１階段。提高自己的擊中要害率３階段。降低自己的防禦和特防２階段。當天氣為下雨時，還會再提高自己的特攻２階段。當天氣為下雨時，還會再提高自己的命中率１階段。當天氣為下雨時，會讓自己變成附帶回復狀態。",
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
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2,
            "if": "rain"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1,
            "if": "rain"
          }
        ],
        "notes": "「當天氣為下雨時，會讓自己變成附帶回復狀態」只影響我方 HP，未模擬；「當天氣為下雨時」的追加效果用 if: rain 表示。"
      }
    ],
    "sync": {
      "id": 82400,
      "name": "創造理想世界之根源波動",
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
        "id": 19020701,
        "name": "首次上場時變成下雨",
        "desc": "首次上場時，會將天氣變成下雨。",
        "triggers": [
          {
            "on": "battleStart",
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
      {
        "id": 13015303,
        "name": "下雨時招式計量槽加速威力提升３",
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。當天氣為下雨時，會提高招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.3,
            "cond": "rain"
          }
        ],
        "gaugeAccel": [
          {
            "n": 3,
            "cond": "rain"
          }
        ],
        "notes": "「下雨時招式計量槽加速威力提升３」是兩個效果合在一起：下雨時招式計量槽加速３（沿用引擎的「計量槽加速Ｎ」公式）、招式威力提升３（+30%）。倍率依官方效果資料 13015303。"
      },
      {
        "id": 19020905,
        "name": "下雨時間延長５",
        "desc": "天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。",
        "extends": [
          {
            "field": "weather",
            "key": "rain",
            "sec": 50
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1019300000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019300001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019300002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019300003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019300004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019300005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019300006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019300007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019300008,
        "x": 3, "y": 1, "z": -4,
        "energy": 5,
        "orbs": 60,
        "name": "根源波動：命中率+10",
        "kind": "accuracy",
        "moveId": 617,
        "value": 10
      },
      {
        "cell": 1019300009,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019300010,
        "x": 2, "y": 2, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "根源波動：威力+2",
        "kind": "power",
        "moveId": 617,
        "value": 2
      },
      {
        "cell": 1019300011,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "根源波動：威力+2",
        "kind": "power",
        "moveId": 617,
        "value": 2
      },
      {
        "cell": 1019300012,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "根源波動：威力+2",
        "kind": "power",
        "moveId": 617,
        "value": 2
      },
      {
        "cell": 1019300013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "根源波動：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 617,
        "effect": {
          "id": 12020103,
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
          ],
          "notes": "40％機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019300014,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1019300015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時計數加速至多一次１",
        "kind": "passive",
        "effect": {
          "id": 15010501,
          "triggers": [
            {
              "on": "battleStart",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20％ 機率，依「有機率的追加效果」設定；「此效果在對戰中僅會發揮１次」用 firstForTrigger 表示。"
        },
        "encoded": true,
        "desc": "上場時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1019300016,
        "x": 2, "y": 4, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "無傷時威力提升１",
        "kind": "passive",
        "effect": {
          "id": 13015401,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "unscathed"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%）；條件是 HP 全滿。"
        },
        "encoded": true,
        "desc": "在ＨＰ全滿時，會提高招式的威力。"
      },
      {
        "cell": 1019300017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019300018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019300019,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019300020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019300021,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "name": "特攻強化：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19030,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19030,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19030,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1019300022,
        "x": -3, "y": -2, "z": 5,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019300023,
        "x": -1, "y": -3, "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "打雷：威力+3",
        "kind": "power",
        "moveId": 87,
        "value": 3
      },
      {
        "cell": 1019300024,
        "x": -2, "y": -3, "z": 5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "下雨時妨害狀態無效",
        "kind": "passive",
        "effect": {
          "id": 17011301,
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": "rain"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1019300025,
        "x": -3, "y": -3, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "下雨時攻擊招式威力↓２",
        "kind": "passive",
        "effect": {
          "id": 13020302,
          "notes": "下雨時減輕受到招式攻擊的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1019300026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "下雨時拍組招式提升３",
        "kind": "passive",
        "effect": {
          "id": 16011203,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": "rain"
            }
          ],
          "notes": "等級 3 → 拍組招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高拍組招式的威力。"
      },
      {
        "cell": 1019300027,
        "x": -2, "y": -4, "z": 6,
        "energy": 15,
        "orbs": 180,
        "moveLevel": 3,
        "name": "首次拍組招式後變成下雨",
        "kind": "passive",
        "effect": {
          "id": 19021201,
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
        "cell": 1019300028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019300029,
        "x": 3, "y": -2, "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "打雷：威力+3",
        "kind": "power",
        "moveId": 87,
        "value": 3
      },
      {
        "cell": 1019300030,
        "x": 2, "y": -2, "z": 0,
        "energy": 4,
        "orbs": 48,
        "name": "打雷：威力+3",
        "kind": "power",
        "moveId": 87,
        "value": 3
      },
      {
        "cell": 1019300031,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019300032,
        "x": 3, "y": -3, "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "打雷：對手麻痺時威力提升１",
        "kind": "passive",
        "moveId": 87,
        "effect": {
          "id": 13011201,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "moveId": 87
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1019300033,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "打雷：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 87,
        "effect": {
          "id": 12020103,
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
          ],
          "notes": "40％機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019300034,
        "x": 1, "y": -3, "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "打雷：威力+3",
        "kind": "power",
        "moveId": 87,
        "value": 3
      },
      {
        "cell": 1019300035,
        "x": 3, "y": -4, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "打雷：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 87,
        "effect": {
          "id": 12020103,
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
          ],
          "notes": "40％機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019300036,
        "x": 2, "y": -4, "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "打雷：下雨時威力提升５",
        "kind": "passive",
        "moveId": 87,
        "effect": {
          "id": 13011605,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "rain",
              "moveId": 87
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高招式的威力。"
      },
      {
        "cell": 1019300037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019300038,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019300039,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019300040,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019300041,
        "x": -3, "y": 3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "根源波動：威力+2",
        "kind": "power",
        "moveId": 617,
        "value": 2
      },
      {
        "cell": 1019300042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "回歸始源！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11930,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11930,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11930,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1019300043,
        "x": -1, "y": 3, "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "根源波動：威力+2",
        "kind": "power",
        "moveId": 617,
        "value": 2
      },
      {
        "cell": 1019300044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "下雨時招式後計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15011601,
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
              "if": "rain",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當天氣為下雨且招式成功時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1019300045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "下雨時寶可夢出招後下次效果絕佳威力提升４",
        "kind": "passive",
        "effect": {
          "id": 17044404,
          "triggers": [
            {
              "on": "afterMove",
              "if": "rain",
              "do": [
                {
                  "op": "seNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當天氣為下雨且在寶可夢使出招式時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1019300046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "創造理想世界之根源波動：威力+25",
        "kind": "power",
        "moveId": 82400,
        "value": 25
      },
      {
        "cell": 1019300047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "創造理想世界之根源波動：威力+25",
        "kind": "power",
        "moveId": 82400,
        "value": 25
      },
      {
        "cell": 1800100602,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "下雨時攻擊時賦予特殊增強(２)９",
        "kind": "passive",
        "effect": {
          "id": 17081609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "rain",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨且使出招式攻擊成功時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1800100603,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "暢游深邃海洋之人",
        "kind": "passive",
        "effect": {
          "id": 99025001,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 6
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 3
                }
              ]
            }
          ],
          "notes": "PassiveSkillChild：18045106 上場時特攻提升６、18041903 上場時擊中要害率提升３。"
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特攻６階段。上場時，會提高自己的擊中要害率３階段。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex13010405",
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "key": "ex13010603",
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ]
      },
      {
        "key": "ex17047302",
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
        ]
      },
      {
        "key": "ex16011204",
        "id": 16011204,
        "name": "下雨時拍組招式提升４",
        "desc": "當天氣為下雨時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": "rain"
          }
        ]
      }
    ],
    "notes": [
      "Trainer 表 role 1、PoMaTools exRole 3（這張舊版 Trainer 表沒有 EX 體系欄位）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeS、exRole tech。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，ScoutPickup 把這組列為 MasterFair 搜尋的精選（水梧桐），故為大師。首次推出日期取 PoMaTools 的 _startDate（1622527200000）轉成 UTC。",
      "蓋歐卡沒有原始回歸、超級進化、極巨化或超覺醒資料；這組的新版本不在這個批次。",
      "打雷的「下雨時必定命中」以 sureHitIf 表示；麻痺 30% 依「有機率的追加效果」設定。",
      "「豐緣的信念」減輕我方受到的特殊傷害 25%（每增加 1 對豐緣拍組 +3%，最多 31%）不影響輸出，未模擬；威力部分沿用冠軍拍組對這個被動的編碼（20% + 每增加 1 對豐緣拍組 15%，最多 50%）。",
      "「下雨時招式計量槽加速威力提升３」拆成計量槽加速３與威力 +30%，倍率依官方效果資料 13015303。",
      "石盤「下雨時攻擊招式威力↓２」只影響我方受到的傷害，不影響輸出，未編碼。",
      "石盤「無傷時威力提升１」條件是 HP 全滿；「下雨時拍組招式提升３」「下雨時威力提升５」「對手麻痺時威力提升１」「效果絕佳時威力提升１」依等級 × 10% 的通用規則；「上場時計數加速至多一次１」「下雨時招式後計數加速１」「下雨時寶可夢出招後下次效果絕佳威力提升４」的 20%／50% 機率依「有機率的追加效果」設定。",
      "「招式後招式次數回復」掛在道具招式或訓練家招式上，依規則用 afterTrainer 加 moveId；30% 機率依「有機率的追加效果」設定。",
      "石盤「根源波動：命中率+10」是 AbilityPanel 的命中率格（Ability 類型 10），以 kind accuracy 表示。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾（itemId 540000000305，PotentialLot 707004 三選一）；「下雨時拍組招式提升４」為水梧桐專用潛能餅乾（itemId 540000000689，PotentialLot 809007）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
