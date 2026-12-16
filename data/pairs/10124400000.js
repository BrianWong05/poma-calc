/* 瑪奧（2023春季）＆豐蜜龍 — 來源：brybry 遊戲資料表（trainerId 10124400000，2026-12-14 取得，首次推出 2023-01-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10124400000",
    "releaseDate": "2023-01-31",
    "name": "瑪奧（2023春季）＆豐蜜龍",
    "short": "瑪奧（2023春季）",
    "mon": "豐蜜龍",
    "type": "dragon",
    "weak": "flying",
    "role": "support",
    "exRole": "sprint",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "龍",
      "阿羅拉",
      "季節服裝",
      "雙馬尾",
      "烹飪"
    ],
    "themeSkills": [
      {
        "tag": "龍",
        "hp": 60
      },
      {
        "tag": "阿羅拉",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "雙馬尾",
        "hp": 15
      },
      {
        "tag": "烹飪",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        81,
        147,
        210,
        463,
        515,
        567,
        723
      ],
      "atk": [
        8,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "def": [
        20,
        58,
        94,
        237,
        265,
        293,
        377
      ],
      "spa": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spe": [
        9,
        40,
        70,
        191,
        215,
        239,
        311
      ]
    },
    "moves": [
      {
        "id": 406,
        "name": "龍之波動",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19083,
        "name": "要害攻擊Ｇ＋",
        "desc": "提高我方全體拍組的擊中要害率２階段。",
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
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 787,
        "name": "蘋果酸",
        "desc": "降低對手的特防１階段。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1
          }
        ]
      },
      {
        "id": 11244,
        "name": "久等了！",
        "desc": "場上的我方拍組每１對會幫自己增加２條招式計量槽。（多隊模式時，會幫我方全體玩家增加２條招式計量槽。）提高我方全體拍組的防禦３階段。",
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
            "stat": "def",
            "n": 3
          },
          {
            "op": "note",
            "text": "久等了！：場上的我方拍組每１對增加２條招式計量槽（未模擬）"
          }
        ],
        "notes": "「場上的我方拍組每１對會幫自己增加２條招式計量槽」：引擎的 gauge 只能加固定數量，沒有依場上拍組數計算的選項，且資料沒有給出固定的拍組數，所以只編了「提高我方全體拍組的防禦３階段」，增加計量槽的部分未編碼（對照既有拍組檔對同類石盤 12020609 的處理）。多隊模式的說明也不適用。"
      }
    ],
    "sync": {
      "id": 95800,
      "name": "材料潛力閃閃發光最強之龍之光線",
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
        "id": 11011009,
        "name": "攻擊時ＨＰ回復Ｇ９",
        "desc": "使出招式攻擊成功時，會回復我方全體拍組的ＨＰ。",
        "notes": "使出招式攻擊成功時回復我方全體拍組的 HP：沒有公布回復量，未編碼。"
      },
      {
        "id": 11012605,
        "name": "首次ＨＰ減半時ＨＰ回復５",
        "desc": "在自己的ＨＰ首次剩下一半以下時，會回復自己的ＨＰ，約為自己最大ＨＰ的５０％。",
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
        ],
        "notes": "「在自己的ＨＰ首次剩下一半以下時」以 firstHalfHp 觸發，回復最大 HP 的 50%（MoveAndPassiveSkillDigit）。"
      },
      {
        "id": 11012702,
        "name": "首次拍組招式後ＨＰ中回復Ｇ２",
        "desc": "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的４０％。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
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
        "cell": 1012440000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012440001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012440002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012440003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012440004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012440005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012440006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012440007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012440008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012440009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012440010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "龍之波動：威力+3",
        "kind": "power",
        "moveId": 406,
        "value": 3
      },
      {
        "cell": 1012440011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "龍之波動：威力+3",
        "kind": "power",
        "moveId": 406,
        "value": 3
      },
      {
        "cell": 1012440012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "龍之波動：威力+3",
        "kind": "power",
        "moveId": 406,
        "value": 3
      },
      {
        "cell": 1012440013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "龍之波動：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 406,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 406,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（說明文寫明 40%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012440014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢出招後特攻↑Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 18045209,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "等級 9 的機率依說明文沒有寫機率，當作 100%；「寶可夢使出招式時」編為 afterMove（訓練家招式和道具招式不觸發）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1012440015,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "HP+40",
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1012440016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "龍之波動：攻擊時賦予畏縮４",
        "kind": "passive",
        "moveId": 406,
        "effect": {
          "id": 17041304,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 406,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率（說明文寫明）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1012440017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012440018,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "蘋果酸：威力+3",
        "kind": "power",
        "moveId": 787,
        "value": 3
      },
      {
        "cell": 1012440019,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012440020,
        "x": -2, "y": -1, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "蘋果酸：威力+3",
        "kind": "power",
        "moveId": 787,
        "value": 3
      },
      {
        "cell": 1012440021,
        "x": -3, "y": -1, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "防禦+20",
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1012440022,
        "x": -1, "y": -2, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "減輕物理傷害２",
        "kind": "passive",
        "effect": {
          "id": 13020102,
          "notes": "減輕受到物理招式攻擊時的傷害（等級 2，遊戲資料沒有倍率數字）：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1012440023,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "久等了！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11244,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11244,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11244,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012440024,
        "x": -3, "y": -2, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "久等了！：招式後場地招式計量槽加速９",
        "kind": "passive",
        "moveId": 11244,
        "effect": {
          "id": 19023709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11244,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。等級 9 的「招式成功時」沒有寫機率，當作必定發動。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1012440025,
        "x": -1, "y": -3, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "全種類下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020901,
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
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1012440026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012440027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012440028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012440029,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012440030,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "蘋果酸：威力+3",
        "kind": "power",
        "moveId": 787,
        "value": 3
      },
      {
        "cell": 1012440031,
        "x": 1, "y": -4, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "蘋果酸：威力+3",
        "kind": "power",
        "moveId": 787,
        "value": 3
      },
      {
        "cell": 1012440032,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "蘋果酸：威力+3",
        "kind": "power",
        "moveId": 787,
        "value": 3
      },
      {
        "cell": 1012440033,
        "x": 2, "y": -5, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "蘋果酸：對手中招後賦予混亂４",
        "kind": "passive",
        "moveId": 787,
        "effect": {
          "id": 17040704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 787,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率（說明文寫明）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1012440034,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "蘋果酸：攻擊時速度下降９",
        "kind": "passive",
        "moveId": 787,
        "effect": {
          "id": 18049709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 787,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "等級 9 的「使出招式攻擊成功時」沒有寫機率，當作 100%。對手速度不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1012440035,
        "x": 3, "y": -6, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "被攻擊時ＨＰ回復４",
        "kind": "passive",
        "effect": {
          "id": 11012904,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "self",
                  "percent": 6.25,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會回復自己的ＨＰ。"
      },
      {
        "cell": 1012440036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "蘋果酸：招式後招式計量槽增加９",
        "kind": "passive",
        "moveId": 787,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 787,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動（說明文沒有寫機率；沿用既有拍組檔對「招式後招式計量槽增加９」的寫法）。"
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012440037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012440038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012440039,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "龍之波動：威力+3",
        "kind": "power",
        "moveId": 406,
        "value": 3
      },
      {
        "cell": 1012440040,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "龍之波動：威力+3",
        "kind": "power",
        "moveId": 406,
        "value": 3
      },
      {
        "cell": 1012440041,
        "x": -1, "y": 3, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1012440042,
        "x": -3, "y": 4, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19083,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具招式（要害攻擊Ｇ＋）只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012440043,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "拍組招式後解除異常狀態Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17031009,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "cure",
                  "who": "allies",
                  "kinds": [
                    "paralysis",
                    "poison",
                    "toxic",
                    "burn",
                    "sleep",
                    "freeze"
                  ]
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會解除我方全體拍組的異常狀態。"
      },
      {
        "cell": 1012440044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時招式計量槽增加９",
        "kind": "passive",
        "effect": {
          "id": 12020409,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012440045,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "擊中要害無效",
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1012440046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "材料潛力閃閃發光最強之龍之光線：威力+25",
        "kind": "power",
        "moveId": 95800,
        "value": 25
      },
      {
        "cell": 1012440047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "材料潛力閃閃發光最強之龍之光線：威力+25",
        "kind": "power",
        "moveId": 95800,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 18095409,
        "name": "訓練家出招後特防提升Ｇ９",
        "desc": "在訓練家使出招式時，會提高我方全體拍組的特防１階段。",
        "key": "ex18095409",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 11244,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 1
              }
            ]
          }
        ],
        "notes": "瑪奧（２０２３春季）專用潛能餅乾（PotentialItem 540000000101，PotentialLot 60117）。「在訓練家使出招式時」編為訓練家招式「久等了！」的 afterTrainer；等級 9 的機率說明文沒有寫，當作 100%。"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "ex11011109",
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
        "notes": "塔專用潛能餅乾（PotentialItem 540000000401，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "ex17087201",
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
        ],
        "notes": "塔專用潛能餅乾（PotentialItem 540000000401，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "ex17087303",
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
        ],
        "notes": "塔專用潛能餅乾（PotentialItem 540000000401，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 2（輔助）；exRole：Trainer 表沒有 exRole／EX 欄位，採 PoMaTools 的 exRole 4（這組拍組在 v2.70 之後才有 EX 體系；_exRoleDate 1783404000000）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role support、exRole sprint。",
      "分類 seasonal：Trainer 表 exclusivity 是 3、scoutMethod 是 1，和 PoMaTools meta.exclusivity 3 一致。首次推出日期 2023-01-31 取自 PoMaTools sync_meta_list 的 meta._startDate（1675144800000，UTC 06:00）。",
      "沒有超級進化、極巨化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有這組拍組、MonsterVariation 沒有豐蜜龍的型態；PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false），所以 max、saPassive 為 null。",
      "主題技能「龍」在資料表是 teamSkillEffectId 40010001（我方全體拍組最大 HP 提升，等級 4 = 60），不是屬性限定的攻擊加成，所以填 hp、不帶 type。",
      "要害攻擊Ｇ＋是 Move.user 為寶可夢、u3 為 2 的道具招式（group item），久等了！是訓練家招式：石盤「招式後招式次數回復２」「招式後場地招式計量槽加速９」掛在它們上面，因此用 afterTrainer 加 moveId。",
      "久等了！「場上的我方拍組每１對會幫自己增加２條招式計量槽」：引擎的 gauge 效果沒有依場上拍組數計算的選項，未編碼（只編了防禦＋３）；若要估算，3 對在場時約 +6 條，但資料表沒有給出這個數字，所以沒有放進去。",
      "蘋果酸（787）資料表威力為 30（Move.power），依規則不改。降低特防 100% 機率，編成 onHit。",
      "沒有模擬的被動：攻擊時ＨＰ回復Ｇ９（沒有公布回復量）、減輕物理傷害２、擊中要害無效（引擎不計我方受到的傷害）。拍組招式後解除異常狀態Ｇ９用引擎的 cure 表示。「解除妨害狀態」以 cureFirst 編碼，「全種類下降無效」以 statImmune 編碼（沿用既有拍組檔）。",
      "機率類效果（招式後招式計量槽增加３ 40%、攻擊時賦予畏縮４ 50%、對手中招後賦予混亂４ 50%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定；階級 9 的「招式後招式計量槽增加９」「寶可夢出招後特攻↑Ｇ９」「攻擊時速度下降９」「招式後場地招式計量槽加速９」說明文沒有寫機率，沿用既有拍組檔當作必定發動。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。",
      "專屬幸運技能：瑪奧（２０２３春季）專用潛能餅乾（PotentialItem 540000000101，PotentialLot 60117）：訓練家出招後特防提升Ｇ９；塔專用潛能餅乾（PotentialItem 540000000401，PotentialLot 707005 三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。PoMaTools 顯示的塔餅乾 itemId 是 540000000139，這裡以遊戲資料的 PotentialItem 為準。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
