/* 美極套裝小光＆克雷色利亞 — 來源：brybry 遊戲資料表（trainerId 10116100000，2026-12-14 取得，首次推出 2022-02-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10116100000",
    "releaseDate": "2022-02-14",
    "name": "美極套裝小光＆克雷色利亞",
    "short": "美極套裝小光",
    "mon": "克雷色利亞",
    "type": "psychic",
    "weak": "dark",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "超能力",
      "神奧",
      "主角",
      "美極套裝"
    ],
    "themeSkills": [
      {"tag": "超能力", "hp": 60},
      {"tag": "神奧", "hp": 13},
      {"tag": "主角", "hp": 13},
      {"tag": "美極套裝", "hp": 15}
    ],
    "stats": {
      "hp": [
        100,
        179,
        254,
        551,
        615,
        679,
        871
      ],
      "atk": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spa": [
        7,
        30,
        51,
        139,
        155,
        171,
        219
      ],
      "spd": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spe": [
        10,
        50,
        89,
        243,
        275,
        307,
        403
      ]
    },
    "moves": [
      {
        "id": 93,
        "name": "念力",
        "desc": "有１０％的機率會讓對手陷入混亂狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 18,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 236,
        "name": "月光",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的５０％。當天氣為日照強烈時，回復約６０％。當天氣為下雨、冰雹或沙暴時，回復約４０％。",
        "group": "move",
        "type": "fairy",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "healMaxHp",
            "percent": 50,
            "if": "noWeather"
          },
          {
            "op": "healMaxHp",
            "percent": 60,
            "if": {
              "k": "sunny"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "weather",
              "key": "rain"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "weather",
              "key": "hail"
            }
          },
          {
            "op": "healMaxHp",
            "percent": 40,
            "if": {
              "k": "weather",
              "key": "sandstorm"
            }
          }
        ],
        "notes": "回復量依天氣：正常 50%、日照強烈 60%、下雨／冰雹／沙暴 40%，以 healMaxHp 加天氣條件表示（只改變 HP%，會影響「ＨＰ減半時」的效果會不會發動）。"
      },
      {
        "id": 585,
        "name": "月亮之力",
        "desc": "有３０％的機率會降低對手的特攻１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 98,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1,
            "chance": 0.3
          }
        ]
      },
      {
        "id": 11161,
        "name": "做個快樂的夢！",
        "desc": "提高我方全體拍組的防禦、特防和擊中要害率２階段。受到自己最大ＨＰ的３０％的傷害。",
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
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          },
          {
            "op": "loseMaxHp",
            "percent": 30
          }
        ],
        "notes": "「受到自己最大ＨＰ的３０％的傷害」用 loseMaxHp 表示：用兩次後 HP 剩 40%，會發動「ＨＰ減半時」的被動和石盤。"
      }
    ],
    "sync": {
      "id": 87400,
      "name": "用笑容驅除惡夢之新月舞",
      "desc": "回復自己以外的我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。當自己的招式等級越高，此效果還會提升得越多。（每提高１招式等級，ＨＰ回復量＋５％。）（最多約為最大ＨＰ的４０％。）解除我方全體拍組的異常狀態。解除我方全體拍組的畏縮、混亂和束縛狀態。幫自己增加６條招式計量槽。",
      "group": "sync",
      "type": "psychic",
      "cat": "status",
      "power": 0,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "allyAll",
      "onUse": [
        {
          "op": "healMaxHp",
          "who": "otherAllies",
          "percent": 20,
          "perMoveLevel": 5
        },
        {
          "op": "cure",
          "who": "allies"
        },
        {
          "op": "gauge",
          "n": 6
        }
      ],
      "notes": "解除我方全體拍組的異常、畏縮、混亂、束縛狀態編為 cure；幫自己增加６條招式計量槽編為 gauge 6。「回復自己以外的我方全體拍組的ＨＰ（20%，每提高１招式等級＋5%，最多 40%）」用 perMoveLevel 表示。"
    },
    "max": null,
    "passives": [
      {
        "id": 23010903,
        "name": "ＨＰ減半時防禦特防提升３",
        "desc": "在自己的ＨＰ剩下一半以下時，防禦和特防會變成１．３倍。",
        "notCounted": "防禦和特防變成１．３倍：不計算我方受到的傷害。"
      },
      {
        "id": 17046809,
        "name": "ＨＰ減半時寶可夢使出變化招式時賦予特殊增強(１)Ｇ９",
        "desc": "在自己的ＨＰ剩下一半以下且在寶可夢使出變化招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "if": {
              "k": "hpAtMost",
              "n": 50
            },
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
        "notes": "看使出招式時的 HP：這組唯一的變化招式月光會回復 40% 以上，照回復後的 HP 看幾乎不會發動（推測）。"
      },
      {
        "id": 17046901,
        "name": "首次拍組招式後下次傷害防禦",
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。",
        "notCounted": "下次傷害防禦狀態：不計算我方受到的傷害。"
      }
    ],
    "saPassive": {
      "id": 32016701,
      "name": "新月的庇護",
      "desc": "首次上場時，會讓自己變成下次傷害防禦狀態。在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。在自己的ＨＰ首次剩下一半以下時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。",
      "triggers": [
        {
          "on": "afterTrainer",
          "moveId": 11161,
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
          "on": "firstHalfHp",
          "do": [
            {
              "op": "upNext",
              "who": "allies",
              "cat": "phys",
              "n": 2
            },
            {
              "op": "upNext",
              "who": "allies",
              "cat": "spec",
              "n": 2
            }
          ]
        }
      ],
      "notCounted": "下次傷害防禦狀態：不計算我方受到的傷害。",
      "notes": "PassiveSkillChild：17077101 首次上場時下次傷害防禦、17077209 訓練家出招後賦予物理／特殊增強(１)Ｇ９（afterTrainer，訓練家招式 做個快樂的夢！）、17077309 ＨＰ減半時賦予至多一次物理／特殊增強(２)Ｇ９（以首次 HP 降到 50% 以下 firstHalfHp 觸發一次表示）。"
    },
    "grid": [
      {
        "cell": 1011610000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011610001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011610002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011610003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011610004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011610005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011610006,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011610007,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011610008,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011610009,
        "x": 3, "y": 1, "z": -4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011610010,
        "x": 2, "y": 2, "z": -4,
        "name": "念力：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1011610011,
        "x": 1, "y": 3, "z": -4,
        "name": "念力：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1011610012,
        "x": 3, "y": 2, "z": -5,
        "name": "念力：妨害機率提升２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 93,
        "effect": {
          "id": 22010202,
          "moveId": 93,
          "statusChanceMultiplier": 3,
          "statusFamily": "interference",
          "notes": "妨害機率提升２：依官方效果資料 22010202，成功率變成 3 倍（念力的混亂 10% 變 30%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1011610013,
        "x": 2, "y": 3, "z": -5,
        "name": "月光：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 236,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 236,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率增加 1 條招式計量槽，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011610014,
        "x": 1, "y": 4, "z": -5,
        "name": "月光：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 236,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1011610015,
        "x": 3, "y": 3, "z": -6,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1011610016,
        "x": 2, "y": 4, "z": -6,
        "name": "月光：回復招式後場地招式計量槽加速",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 236,
        "effect": {
          "id": 19021701,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 236,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ],
          "notes": "綁在月光（本組唯一會回復自己 HP 的寶可夢招式）上，編成月光使用後我方場地變成招式計量槽加速狀態。"
        },
        "encoded": true,
        "desc": "當使出有回復效果的招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1011610017,
        "x": -2, "y": 0, "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011610018,
        "x": -3, "y": 0, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011610019,
        "x": -1, "y": -1, "z": 2,
        "name": "月亮之力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1011610020,
        "x": -2, "y": -1, "z": 3,
        "name": "月亮之力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1011610021,
        "x": -3, "y": -1, "z": 4,
        "name": "做個快樂的夢！：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11161,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11161,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率增加 1 條招式計量槽，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011610022,
        "x": -1, "y": -2, "z": 3,
        "name": "月亮之力：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1011610023,
        "x": -2, "y": -2, "z": 4,
        "name": "做個快樂的夢！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11161,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11161,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11161,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率回復該招式的使用次數 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家／道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011610024,
        "x": -3, "y": -2, "z": 5,
        "name": "做個快樂的夢！：招式後特攻提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11161,
        "effect": {
          "id": 18048601,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11161,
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
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1011610025,
        "x": -1, "y": -3, "z": 4,
        "name": "首次ＨＰ減半時下次傷害防禦",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17045001,
          "notes": "下次傷害防禦狀態只影響我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1011610026,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011610027,
        "x": 2, "y": -3, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011610028,
        "x": 1, "y": -3, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011610029,
        "x": 3, "y": -4, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011610030,
        "x": 2, "y": -4, "z": 2,
        "name": "月亮之力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1011610031,
        "x": 1, "y": -4, "z": 3,
        "name": "月亮之力：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 585,
        "value": 3
      },
      {
        "cell": 1011610032,
        "x": 3, "y": -5, "z": 2,
        "name": "月亮之力：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 585,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 585,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率增加 1 條招式計量槽，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011610033,
        "x": 2, "y": -5, "z": 3,
        "name": "月亮之力：下降機率提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 585,
        "effect": {
          "id": 22010301,
          "statDropChanceMultiplier": 2,
          "notes": "下降機率提升１：依官方效果資料 22010301，成功率變成 2 倍。只提高月亮之力本身的追加效果：月亮之力的特攻−1 30% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1011610034,
        "x": 1, "y": -5, "z": 4,
        "name": "ＨＰ減半時下次不消耗計量槽至多一次Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17047709,
          "triggers": [
            {
              "on": "firstHalfHp",
              "do": [
                {
                  "op": "freeNext",
                  "who": "allies"
                }
              ]
            }
          ],
          "notes": "「ＨＰ剩下一半以下時…此效果在對戰中僅會發揮１次」以首次 HP 降到 50% 以下（firstHalfHp，包含計算機設定的開場 HP）觸發一次表示。"
        },
        "encoded": true,
        "desc": "在自己的ＨＰ剩下一半以下時，會讓我方全體拍組變成下次計量槽消耗０狀態。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1011610035,
        "x": 3, "y": -6, "z": 3,
        "name": "ＨＰ減半時計數加速至多一次９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 15011909,
          "triggers": [
            {
              "on": "firstHalfHp",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「ＨＰ剩下一半以下時…此效果在對戰中僅會發揮１次」以首次 HP 降到 50% 以下（firstHalfHp，包含計算機設定的開場 HP）觸發一次表示。"
        },
        "encoded": true,
        "desc": "在自己的ＨＰ剩下一半以下時，會讓發動拍組招式所需的行動數減少１次。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1011610036,
        "x": 2, "y": -6, "z": 4,
        "name": "ＨＰ減半時計數加速至多一次９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15011909,
          "triggers": [
            {
              "on": "firstHalfHp",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「ＨＰ剩下一半以下時…此效果在對戰中僅會發揮１次」以首次 HP 降到 50% 以下（firstHalfHp，包含計算機設定的開場 HP）觸發一次表示。"
        },
        "encoded": true,
        "desc": "在自己的ＨＰ剩下一半以下時，會讓發動拍組招式所需的行動數減少１次。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1011610037,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011610038,
        "x": -1, "y": 2, "z": -1,
        "name": "念力：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1011610039,
        "x": -3, "y": 3, "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011610040,
        "x": -2, "y": 3, "z": -1,
        "name": "念力：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1011610041,
        "x": -1, "y": 3, "z": -2,
        "name": "念力：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 93,
        "value": 4
      },
      {
        "cell": 1011610042,
        "x": -3, "y": 4, "z": -1,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1011610043,
        "x": -2, "y": 4, "z": -2,
        "name": "念力：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 93,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 93,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率增加 1 條招式計量槽，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011610044,
        "x": -1, "y": 4, "z": -3,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿時上場會變成挺住狀態：只影響我方 HP，引擎沒有追蹤挺住狀態，未編碼。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1011610045,
        "x": -3, "y": 5, "z": -2,
        "name": "首次拍組招式後回復次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16020301,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 236,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己有回復效果的招式」只有月光（236），所以編成月光回復 1 次使用次數。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己有回復效果的招式的使用次數回復１次。"
      },
      {
        "cell": 1011610046,
        "x": 0, "y": 3, "z": -3,
        "name": "首次拍組招式後計數加速１",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010301,
          "triggers": [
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
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1011610047,
        "x": 0, "y": -3, "z": 3,
        "name": "拍組招式後附帶回復",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17045501,
          "notes": "附帶回復的持續 HP 效果不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1011610048,
        "x": 0, "y": 2, "z": -2,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1011610049,
        "x": 0, "y": 4, "z": -4,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
        "cell": 1011610050,
        "x": -2, "y": 5, "z": -3,
        "name": "首次ＨＰ減半時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 11012604,
          "triggers": [
            {
              "on": "firstHalfHp",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 40
                }
              ]
            }
          ],
          "notes": "首次 HP 降到 50% 以下時回復最大 HP 的 40%（firstHalfHp 觸發）。"
        },
        "encoded": true,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1011610051,
        "x": 0, "y": -2, "z": 2,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1011610052,
        "x": 0, "y": -4, "z": 4,
        "name": "上場時特攻提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18093202,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的特攻２階段。"
      },
      {
        "cell": 1011610053,
        "x": -2, "y": -3, "z": 5,
        "name": "做個快樂的夢！：訓練家出招後賦予特殊增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 11161,
        "effect": {
          "id": 17046209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11161,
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
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      }
    ],
    "luckyExclusive": [
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "arcLucky11011109",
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000346，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "key": "arcLucky17087201",
        "notes": "專用的塔潛能餅乾１（itemId 540000000346，PotentialLot 707005 三選一之一）。"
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
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ],
        "key": "arcLucky17087303",
        "notes": "專用的塔潛能餅乾１（itemId 540000000346，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 pokefair（群星）：Trainer 表 exclusivity 2、PoMaTools meta.exclusivity 2；體系 輔助型、EX體系 速戰型（PoMaTools meta.role 2、exRole 4）、★5。role／exRole／rarity 以 PoMaTools 為準（與 Trainer 表的 role、rarity 一致，Trainer 表沒有 EX 欄位）。首次推出日期 2022-02-14 取自 PoMaTools 的 _startDate（1644818400000，UTC）。PoMaTools 標示有 EX 立繪，立繪不影響計算。資料取自 brybry 遊戲資料表（2026-12-14 取得）。",
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "做個快樂的夢！（user = Trainer）編成 group \"trainer\"，只觸發 afterTrainer；月光（Move 表 u3 = 1）編成 group \"move\"。",
      "月光的回復量依天氣（正常 50%、日照強烈 60%、下雨／冰雹／沙暴 40%）以 healMaxHp 加天氣條件表示，只改變計算機的 HP%；兩次做個快樂的夢！之間使出月光，HP 可能不會降到一半以下，「ＨＰ減半時」的效果就不會發動；「HP 回復招式回復量增加１」引擎沒有這個加成，未編碼。做個快樂的夢！每用一次扣自己最大 HP 的 30%（loseMaxHp），用兩次就會發動「ＨＰ減半時」的效果。",
      "用笑容驅除惡夢之新月舞（同步招式）編為解除我方全體拍組的所有異常和妨害狀態（cure）、幫自己增加６條計量槽（gauge）。",
      "未編碼：被動「ＨＰ減半時防禦特防提升３」（只影響受到的傷害）。「ＨＰ減半時…此效果在對戰中僅會發揮１次」（下次不消耗計量槽Ｇ９、計數加速９，各兩個格子的計數加速）以及「首次ＨＰ減半時ＨＰ回復４」、超覺醒的「ＨＰ減半時賦予至多一次物理／特殊增強(２)Ｇ９」，因為只發揮一次或寫「首次」，編為 firstHalfHp 觸發一次（包含計算機設定的開場 HP）。",
      "「妨害機率提升２」依官方效果資料編為念力混亂 ×3（10% 變 30%）；「月亮之力：下降機率提升１」同樣依官方效果資料編成 ×２（月亮之力降低特攻 30% → 60%）。",
      "「月光：回復招式後場地招式計量槽加速」綁在月光上，編為使用月光後我方場地變成招式計量槽加速；「首次拍組招式後回復次數回復１」的「有回復效果的招式」只有月光，編為月光回復 1 次。下次傷害防禦、挺住、附帶回復這類只影響我方受到的傷害或 HP 的效果未編碼；灼傷無效、麻痺無效編為 immune，全種類下降無效編為 statImmune。",
      "石盤有機率的效果（月光／做個快樂的夢！／月亮之力／念力：招式後招式計量槽增加３ 40%、做個快樂的夢！：招式後招式次數回復２ 30%）依「有機率的追加效果」設定決定當作沒發生（預設）或發生。念力的混亂機率 10%、月亮之力的特攻下降機率 30% 同理。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得一種——專用的塔潛能餅乾１（itemId 540000000346，PotentialLot 707005 三選一：受到招式攻擊時回復我方全體ＨＰ、首次上場時賦予物理／特殊增強１、首次上場時賦予拍組招式增強３）。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
