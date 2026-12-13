/* 赤焰松＆固拉多 — 來源：brybry 遊戲資料表（trainerId 10192000000，2026-12-13 取得，首次推出 2021-05-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10192000000",
    "releaseDate": "2021-05-31",
    "name": "赤焰松＆固拉多",
    "short": "赤焰松",
    "mon": "固拉多",
    "type": "ground",
    "weak": "ice",
    "role": "strikeP",
    "rarity": 5,
    "category": "master",
    "exRole": "tech",
    "tags": [
      "地面",
      "豐緣",
      "邪惡組織",
      "眼鏡",
      "研究者"
    ],
    "themeSkills": [
      {
        "tag": "地面",
        "type": "ground",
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
        "tag": "眼鏡",
        "atk": 9
      },
      {
        "tag": "研究者",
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
        24,
        77,
        128,
        326,
        370,
        414,
        546
      ],
      "def": [
        15,
        30,
        45,
        100,
        112,
        124,
        160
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
        10,
        24,
        36,
        91,
        103,
        115,
        151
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
        "id": 618,
        "name": "斷崖之劍",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 189,
        "acc": 85,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 19082,
        "name": "要害攻擊＋",
        "desc": "提高自己的擊中要害率２階段。",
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
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 76,
        "name": "日光束",
        "desc": "變成等待攻擊狀態。再次使用此招式時，將會解除等待攻擊狀態並且攻擊對手。在等待攻擊狀態時，無法做出其他行動。當天氣為日照強烈時，會跳過等待攻擊狀態直接使出攻擊。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 125,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "chargeUnless": "sunny",
        "notes": "天氣不是日照強烈時，第一次使用會進入等待攻擊狀態，再次使用才攻擊（引擎的 chargeUnless）；日照強烈時直接攻擊。"
      },
      {
        "id": 11920,
        "name": "拓展新的大地！",
        "desc": "提高自己的攻擊和特攻２階段。降低自己的防禦和特防１階段。當天氣為日照強烈時，還會再提高自己的攻擊和命中率１階段。當天氣為日照強烈時，會讓自己變成下次效果絕佳威力提升狀態。",
        "group": "trainer",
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
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 1,
            "if": "sunny"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1,
            "if": "sunny"
          },
          {
            "op": "seNext",
            "who": "self",
            "if": "sunny"
          }
        ],
        "notes": "「當天氣為日照強烈時」的追加效果用 if: sunny 表示。"
      }
    ],
    "sync": {
      "id": 82300,
      "name": "為了人類而進化之斷崖之劍",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ground",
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
        "id": 28010201,
        "name": "豐緣的鬥志",
        "desc": "提高我方全體拍組的物理招式威力２０％。減輕我方全體拍組受到物理招式攻擊時的傷害２５％。當我方隊伍中擁有豐緣標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "豐緣",
            "cap": 0.5,
            "cat": "phys"
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 19020601,
        "name": "首次上場時變成晴天",
        "desc": "首次上場時，會將天氣變成日照強烈的狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "weather",
                "key": "sunny",
                "ex": false
              }
            ]
          }
        ]
      },
      {
        "id": 13015203,
        "name": "晴天時招式計量槽加速威力提升３",
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。當天氣為日照強烈時，會提高招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.3,
            "cond": "sunny"
          }
        ],
        "gaugeAccel": [
          {
            "n": 3,
            "cond": "sunny"
          }
        ],
        "notes": "「晴天時招式計量槽加速威力提升３」是兩個效果合在一起：日照強烈時招式計量槽加速３（沿用引擎的「計量槽加速Ｎ」公式）、招式威力提升３（階級 × 10% = +30%）。遊戲資料沒有直接寫倍率，這是照既有編碼的推測。"
      },
      {
        "id": 19020805,
        "name": "晴天時間延長５",
        "desc": "天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。",
        "extends": [
          {
            "field": "weather",
            "key": "sunny",
            "sec": 50
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1019200000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019200001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1019200002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019200003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019200004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019200005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019200006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019200007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019200008,
        "x": 3, "y": 1, "z": -4,
        "energy": 5,
        "orbs": 60,
        "name": "斷崖之劍：命中率+10",
        "kind": "accuracy",
        "moveId": 618,
        "value": 10
      },
      {
        "cell": 1019200009,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019200010,
        "x": 2, "y": 2, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "斷崖之劍：威力+2",
        "kind": "power",
        "moveId": 618,
        "value": 2
      },
      {
        "cell": 1019200011,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "斷崖之劍：威力+2",
        "kind": "power",
        "moveId": 618,
        "value": 2
      },
      {
        "cell": 1019200012,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "斷崖之劍：威力+2",
        "kind": "power",
        "moveId": 618,
        "value": 2
      },
      {
        "cell": 1019200013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "斷崖之劍：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 618,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 618,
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
        "cell": 1019200014,
        "x": 3, "y": 3, "z": -6,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1019200015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "「ＨＰ全滿上場時變成挺住狀態」只影響我方 HP，引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1019200016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "效果絕佳時威力提升１",
        "kind": "passive",
        "effect": {
          "id": 13010401,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1019200017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019200018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019200019,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019200020,
        "x": -1, "y": -2, "z": 3,
        "energy": 4,
        "orbs": 48,
        "name": "日光束：威力+3",
        "kind": "power",
        "moveId": 76,
        "value": 3
      },
      {
        "cell": 1019200021,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "name": "要害攻擊＋：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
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
        "cell": 1019200022,
        "x": -3, "y": -2, "z": 5,
        "energy": 4,
        "orbs": 48,
        "name": "日光束：威力+3",
        "kind": "power",
        "moveId": 76,
        "value": 3
      },
      {
        "cell": 1019200023,
        "x": -1, "y": -3, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "要害攻擊＋：招式後要害率提升１",
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 18094401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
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
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1019200024,
        "x": -2, "y": -3, "z": 5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時妨害狀態無效",
        "kind": "passive",
        "effect": {
          "id": 17011501,
          "notes": "「晴天時不會陷入畏縮、混亂、束縛」是有條件的免疫，引擎只有無條件的 immune，未編碼（只影響我方受到的狀態，不影響輸出）。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1019200025,
        "x": -3, "y": -3, "z": 6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "晴天時回復自己的 HP 只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1019200026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時拍組招式威力提升５",
        "kind": "passive",
        "effect": {
          "id": 16010405,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "sunny"
            }
          ],
          "notes": "等級 5 → 拍組招式威力 +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高拍組招式的威力。"
      },
      {
        "cell": 1019200027,
        "x": -2, "y": -4, "z": 6,
        "energy": 15,
        "orbs": 180,
        "moveLevel": 3,
        "name": "首次拍組招式後變成晴天",
        "kind": "passive",
        "effect": {
          "id": 19021101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "sunny",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將天氣變成日照強烈的狀態。"
      },
      {
        "cell": 1019200028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019200029,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1019200030,
        "x": 2, "y": -2, "z": 0,
        "energy": 4,
        "orbs": 48,
        "name": "日光束：威力+3",
        "kind": "power",
        "moveId": 76,
        "value": 3
      },
      {
        "cell": 1019200031,
        "x": 1, "y": -2, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "日光束：威力+3",
        "kind": "power",
        "moveId": 76,
        "value": 3
      },
      {
        "cell": 1019200032,
        "x": 3, "y": -3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "日光束：擊中要害時威力提升１",
        "kind": "passive",
        "moveId": 76,
        "effect": {
          "id": 13010601,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "crit",
              "moveId": 76
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1019200033,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "日光束：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 76,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 76,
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
        "cell": 1019200034,
        "x": 1, "y": -3, "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "日光束：威力+3",
        "kind": "power",
        "moveId": 76,
        "value": 3
      },
      {
        "cell": 1019200035,
        "x": 3, "y": -4, "z": 1,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "日光束：攻擊時特防下降９",
        "kind": "passive",
        "moveId": 76,
        "effect": {
          "id": 18046409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 76,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1019200036,
        "x": 2, "y": -4, "z": 2,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "日光束：晴天時威力提升５",
        "kind": "passive",
        "moveId": 76,
        "effect": {
          "id": 13011105,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "sunny",
              "moveId": 76
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高招式的威力。"
      },
      {
        "cell": 1019200037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019200038,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019200039,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019200040,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019200041,
        "x": -3, "y": 3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "斷崖之劍：威力+2",
        "kind": "power",
        "moveId": 618,
        "value": 2
      },
      {
        "cell": 1019200042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "拓展新的大地！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11920,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11920,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11920,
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
        "cell": 1019200043,
        "x": -1, "y": 3, "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "斷崖之劍：威力+2",
        "kind": "power",
        "moveId": 618,
        "value": 2
      },
      {
        "cell": 1019200044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時招式後計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15011501,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "if": "sunny",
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
        "desc": "當天氣為日照強烈且招式成功時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1019200045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時寶可夢出招後下次效果絕佳威力提升４",
        "kind": "passive",
        "effect": {
          "id": 17044304,
          "triggers": [
            {
              "on": "afterMove",
              "if": "sunny",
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
        "desc": "當天氣為日照強烈且在寶可夢使出招式時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1019200046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "為了人類而進化之斷崖之劍：威力+25",
        "kind": "power",
        "moveId": 82300,
        "value": 25
      },
      {
        "cell": 1019200047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "為了人類而進化之斷崖之劍：威力+25",
        "kind": "power",
        "moveId": 82300,
        "value": 25
      },
      {
        "cell": 1800100600,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "命中時招式計量槽增加９",
        "kind": "passive",
        "effect": {
          "id": 12021909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "連續攻擊招式每次命中都增加；這組沒有連續攻擊招式，所以每次行動只算 1 條。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800100601,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "馳騁熾熱大地之人",
        "kind": "passive",
        "effect": {
          "id": 99025101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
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
                }
              ]
            }
          ],
          "notes": "PassiveSkillChild：18045906 上場時攻擊提升６、18041903 上場時擊中要害率提升３。"
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊６階段。上場時，會提高自己的擊中要害率３階段。"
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
        "key": "ex16010404",
        "id": 16010404,
        "name": "晴天時拍組招式威力提升４",
        "desc": "當天氣為日照強烈時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": "sunny"
          }
        ]
      }
    ],
    "notes": [
      "Trainer 表 role 0、PoMaTools exRole 3（這張舊版 Trainer 表沒有 EX 體系欄位）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeP、exRole tech。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，ScoutPickup 把這組列為 MasterFair 搜尋的精選（赤焰松），故為大師。首次推出日期取 PoMaTools 的 _startDate（1622440800000）轉成 UTC。",
      "固拉多沒有原始回歸、超級進化、極巨化或超覺醒資料；這組的新版本（赤焰松（2026秋季）＆古鼎鹿）是另一個拍組。",
      "日光束的「等待攻擊」以 chargeUnless: sunny 表示（日照強烈時跳過等待）。",
      "「豐緣的鬥志」減輕我方受到的物理傷害 25%（每增加 1 對豐緣拍組 +3%，最多 31%）不影響輸出，未模擬；威力部分沿用冠軍拍組對這個被動的編碼（20% + 每增加 1 對豐緣拍組 15%，最多 50%）。",
      "「晴天時招式計量槽加速威力提升３」拆成計量槽加速３與威力 +30%（階級 × 10%），遊戲資料沒有倍率數字，是推測。",
      "石盤「無傷上場時挺住」「晴天時ＨＰ回復１」「晴天時妨害狀態無效」只影響我方 HP 或我方受到的狀態，不影響輸出，未編碼。",
      "石盤「晴天時拍組招式威力提升５」「晴天時威力提升５」「擊中要害時威力提升１」「效果絕佳時威力提升１」依等級 × 10% 的通用規則；「晴天時招式後計數加速１」「晴天時寶可夢出招後下次效果絕佳威力提升４」的 20%／50% 機率依「有機率的追加效果」設定。",
      "「招式後招式次數回復」掛在道具招式或訓練家招式上，依規則用 afterTrainer 加 moveId；30% 機率依「有機率的追加效果」設定。「要害攻擊＋」「招式後要害率提升１」同樣用 afterTrainer。",
      "石盤「斷崖之劍：命中率+10」是 AbilityPanel 的命中率格（Ability 類型 10），以 kind accuracy 表示。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾（itemId 540000000304，PotentialLot 707004 三選一）；「晴天時拍組招式威力提升４」為赤焰松專用潛能餅乾（itemId 540000000691，PotentialLot 809009）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
