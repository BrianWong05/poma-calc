/* 明耀＆狙射樹梟 — 來源：brybry 2.75 遊戲資料表（trainerId 10290000000）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10290000000",
    "releaseDate": "2023-10-01",
    "name": "明耀＆狙射樹梟",
    "short": "明耀",
    "mon": "狙射樹梟",
    "type": "fighting",
    "weak": "flying",
    "role": "sprint",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "strikeP",
    "tags": [
      "格鬥",
      "神奧",
      "主角",
      "圍巾",
      "洗翠的冒險"
    ],
    "themeSkills": [
      {"tag": "格鬥", "type": "fighting", "atk": 24, "spe": 24},
      {"tag": "神奧", "atk": 4, "spe": 7},
      {"tag": "主角", "atk": 4, "spe": 7},
      {"tag": "圍巾", "atk": 5, "spe": 8},
      {"tag": "洗翠的冒險", "atk": 5, "spe": 8}
    ],
    "stats": {
      "hp": [
        98,
        174,
        246,
        532,
        592,
        652,
        832
      ],
      "atk": [
        24,
        84,
        141,
        372,
        420,
        468,
        612
      ],
      "def": [
        12,
        34,
        55,
        132,
        148,
        164,
        212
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
        15,
        39,
        60,
        148,
        168,
        188,
        248
      ],
      "spe": [
        12,
        65,
        116,
        314,
        358,
        402,
        534
      ]
    },
    "moves": [
      {
        "id": 843,
        "name": "三連箭",
        "desc": "容易擊中要害。有５０％的機率會降低對手的防禦１階段。有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 150,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "critStage": 1,
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "flinch",
            "chance": 0.3
          }
        ],
        "notes": "「有５０％的機率會降低對手的防禦１階段」沒有放進 onHit：stat 效果不支援機率（引擎的 chance 只用在 status，放了會變成每次都降防禦）。拿了石盤「下降機率提升１」後成功率×2＝100%，由該石盤的觸發效果在三連箭命中時降低對手防禦１階段。"
      },
      {
        "id": 19100,
        "name": "招式計量槽填充",
        "desc": "幫自己增加３條招式計量槽。",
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
            "op": "gauge",
            "n": 3
          }
        ],
        "anim": 2.5,
        "animTotal": 3.1
      },
      {
        "id": 6032,
        "name": "三連箭・五月雨",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時除了特定情況之外，只要攻擊命中就必定會擊中要害。降低對手的防禦２階段。讓對手陷入畏縮狀態。即使對象為複數，招式的威力與追加效果的成功率也不會降低。",
        "group": "buddy",
        "type": "fighting",
        "cat": "phys",
        "power": 250,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "alwaysCrit": true,
        "noSpread": true,
        "lockedUntilTeamSync": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch"
          }
        ],
        "notes": "「除了特定情況之外」的例外沒有寫明，模擬一律當作擊中要害。",
        "anim": 6.13,
        "animTotal": [
          13.1,
          9.6
        ]
      },
      {
        "id": 12900,
        "name": "團結一心！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的速度６階段。讓自己變成下次效果絕佳威力提升狀態。提高自己的下次物理招式威力增強２階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 6
          },
          {
            "op": "seNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "n": 2
          }
        ],
        "anim": 1.27,
        "animTotal": [
          8.1,
          7.5
        ]
      }
    ],
    "sync": {
      "id": 98000,
      "name": "時空流浪者之三連箭",
      "desc": "自己的速度提高得越多，威力就越大。",
      "group": "sync",
      "type": "fighting",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerBySpeedStage": true,
      "animTotal": [
        2.4,
        0.5
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 99013701,
        "name": "調查組須知",
        "desc": "首次上場時，將會發揮下列所有效果。讓發動拍組招式所需的行動數減少１次。提高自己的攻擊４階段。提高自己的擊中要害率３階段。",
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
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 3
              }
            ]
          }
        ]
      },
      {
        "id": 17066009,
        "name": "拍組招式後下次不消耗計量槽Ｇ9",
        "desc": "使出拍組招式後，會讓我方全體拍組變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "freeNext",
                "who": "allies"
              }
            ]
          }
        ]
      },
      {
        "id": 18050901,
        "name": "拍組招式瞄準要害１",
        "desc": "使出拍組招式攻擊時，容易擊中要害。",
        "critStage": [
          {
            "scope": "sync",
            "n": 1
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32013501,
      "name": "從洗翠生存下來的方法",
      "desc": "在寶可夢首次使出招式時，會將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。",
      "triggers": [
        {
          "on": "afterMove",
          "first": true,
          "do": [
            {
              "op": "zone",
              "type": "fighting"
            }
          ]
        },
        {
          "on": "firstPinch",
          "do": [
            {
              "op": "healMaxHp",
              "percent": 40
            }
          ]
        }
      ],
      "teamOnce": "rei_hisuianSurvival_firstMove",
      "notes": "子技能：寶可夢首次出招後變成拳頭領域（已編碼；名稱寫「出招後」，所以在第一招的傷害之後才變成拳頭領域）、首次危機時ＨＰ回復4（firstPinch 觸發，回復最大 HP 的 40%，和冠軍瑪俐「尖釘的好勝」的回復量相同）、無傷上場時挺住（未模擬）。引擎的 first 是「每個招式各自第一次」，所以另外用 teamOnce 讓拳頭領域整場只設一次。"
    },
    "grid": [
      {
        "cell": 1029000000,
        "x": -1, "y": 1, "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029000001,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029000002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029000003,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029000004,
        "x": 1, "y": 0, "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029000005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029000006,
        "x": 0, "y": 2, "z": -2,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1029000007,
        "x": 0, "y": 4, "z": -4,
        "name": "三連箭：妨害機率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 843,
        "effect": {
          "id": 22010201,
          "name": "妨害機率提升１",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 843,
              "do": [
                {
                  "op": "status",
                  "who": "target",
                  "kind": "flinch",
                  "chance": 0.6
                }
              ]
            }
          ],
          "notes": "妨害機率提升１＝三連箭原本 30% 的畏縮機率 ×(1+1)＝60%。以「三連箭命中時 60% 畏縮」表示；和三連箭本身的 30% 同時存在，在「當作沒發生／當作發生」兩種設定下結果都和遊戲一致。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1029000008,
        "x": 1, "y": 3, "z": -4,
        "name": "攻擊時速度下降２階段9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18102909,
          "name": "攻擊時速度下降２階段9",
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -2
                }
              ]
            }
          ],
          "notes": "等級 9 的「攻擊時…」機率為 100%（說明文也沒有寫機率）。對手速度不影響傷害。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度２階段。"
      },
      {
        "cell": 1029000009,
        "x": 0, "y": -2, "z": 2,
        "name": "首次拍組招式後場地招式計量槽加速",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ],
          "notes": "首次拍組招式後我方場地變成招式計量槽加速狀態（×1.5，持續時間同場地效果）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1029000010,
        "x": 0, "y": -4, "z": 4,
        "name": "團結一心！：招式後閃避率提升Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 12900,
        "effect": {
          "id": 18047302,
          "name": "招式後閃避率提升Ｇ2",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12900,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "eva",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的閃避率２階段。"
      },
      {
        "cell": 1029000011,
        "x": -1, "y": -3, "z": 4,
        "name": "訓練家出招後賦予物理增強(１)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17045609,
          "name": "訓練家出招後賦予物理增強(１)9",
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1029000012,
        "x": 2, "y": -1, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029000013,
        "x": 3, "y": -1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029000014,
        "x": 2, "y": 0, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029000015,
        "x": 1, "y": 1, "z": -2,
        "name": "三連箭：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 843,
        "value": 3
      },
      {
        "cell": 1029000016,
        "x": 3, "y": 0, "z": -3,
        "name": "三連箭：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 843,
        "value": 3
      },
      {
        "cell": 1029000017,
        "x": 2, "y": 1, "z": -3,
        "name": "三連箭：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 843,
        "value": 3
      },
      {
        "cell": 1029000018,
        "x": 1, "y": 2, "z": -3,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1029000019,
        "x": 3, "y": 1, "z": -4,
        "name": "三連箭：招式後招式計量槽增加9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 843,
        "effect": {
          "id": 12020109,
          "name": "招式後招式計量槽增加9",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 843,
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
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1029000020,
        "x": 2, "y": 2, "z": -4,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010101,
          "name": "首次上場時計數加速１",
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1029000021,
        "x": -2, "y": 1, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029000022,
        "x": -3, "y": 1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029000023,
        "x": -2, "y": 0, "z": 2,
        "name": "三連箭：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 843,
        "value": 3
      },
      {
        "cell": 1029000024,
        "x": -1, "y": -1, "z": 2,
        "name": "三連箭：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 843,
        "value": 3
      },
      {
        "cell": 1029000025,
        "x": -3, "y": 0, "z": 3,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1029000026,
        "x": -2, "y": -1, "z": 3,
        "name": "拳頭領域時ＨＰ回復1",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "notes": "拳頭領域時每次行動後回復ＨＰ；引擎只追蹤「ＨＰ全滿」。",
        "desc": "當領域為拳頭領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1029000027,
        "x": -1, "y": -2, "z": 3,
        "name": "拳頭領域時招式計量槽加速2",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "fighting"
              }
            }
          ],
          "notes": "拳頭領域時計量槽累積 ×[1＋2×25%÷拍組數]。"
        },
        "encoded": true,
        "desc": "當領域為拳頭領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1029000028,
        "x": -3, "y": -1, "z": 4,
        "name": "招式計量槽填充：招式後ＨＰ回復9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19100,
        "effect": null,
        "encoded": false,
        "notes": "招式計量槽填充成功時回復約２０％ＨＰ；引擎只追蹤「ＨＰ全滿」。",
        "desc": "招式成功時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1029000029,
        "x": -2, "y": -2, "z": 4,
        "name": "團結一心！：招式後攻擊提升2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12900,
        "effect": {
          "id": 18045302,
          "name": "招式後攻擊提升2",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12900,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1029000030,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029000031,
        "x": 2, "y": -3, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029000032,
        "x": 3, "y": -4, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029000033,
        "x": 1, "y": -3, "z": 2,
        "name": "三連箭・五月雨：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6032,
        "value": 3
      },
      {
        "cell": 1029000034,
        "x": 2, "y": -4, "z": 2,
        "name": "三連箭・五月雨：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6032,
        "value": 3
      },
      {
        "cell": 1029000035,
        "x": 3, "y": -5, "z": 2,
        "name": "三連箭・五月雨：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6032,
        "value": 3
      },
      {
        "cell": 1029000036,
        "x": 1, "y": -4, "z": 3,
        "name": "招式計量槽填充：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19100,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率回復招式計量槽填充的使用次數 1 次。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029000037,
        "x": 2, "y": -5, "z": 3,
        "name": "首次危機時下次效果絕佳威力提升",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到 25% 以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時， 會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1029000038,
        "x": 3, "y": -6, "z": 3,
        "name": "下降機率提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 22010301,
          "name": "下降機率提升１",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 843,
              "do": [
                {
                  "op": "stat",
                  "who": "target",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "下降機率提升１＝招式原本的降能力機率×(1+1)。這對拍組只有三連箭的「50% 防禦－1」受影響，變成 100%，所以用「三連箭命中時對手防禦－1」表示。三連箭・五月雨的防禦－2 本來就是 100%；「攻擊時速度下降２階段9」是被動技能，不是招式的追加效果。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1029000039,
        "x": 1, "y": -5, "z": 4,
        "name": "時空流浪者之三連箭：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98000,
        "value": 25
      },
      {
        "cell": 1029000040,
        "x": 2, "y": -6, "z": 4,
        "name": "依對手防禦降幅威力↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013801,
          "power": [
            {
              "scope": "move",
              "perStage": 0.05,
              "stat": "def",
              "target": "enemy",
              "cap": 0.3,
              "value": 0
            }
          ],
          "notes": "對手防禦每降低１階段，招式（不含拍組招式）威力＋5%，最多＋30%。"
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1029000041,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029000042,
        "x": -2, "y": 3, "z": -1,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": null,
          "immune": [
            "paralysis"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1029000043,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029000044,
        "x": -1, "y": 3, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029000045,
        "x": -2, "y": 4, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029000046,
        "x": -3, "y": 5, "z": -2,
        "name": "三連箭・五月雨：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6032,
        "value": 3
      },
      {
        "cell": 1029000047,
        "x": -1, "y": 4, "z": -3,
        "name": "三連箭・五月雨：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6032,
        "value": 3
      },
      {
        "cell": 1029000048,
        "x": -2, "y": 5, "z": -3,
        "name": "速度下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "statImmune": [
            "spe"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1029000049,
        "x": -3, "y": 6, "z": -3,
        "name": "團結一心！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12900,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12900,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12900,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率回復團結一心！的使用次數 1 次。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029000050,
        "x": -1, "y": 5, "z": -4,
        "name": "時空流浪者之三連箭：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98000,
        "value": 25
      },
      {
        "cell": 1029000051,
        "x": -2, "y": 6, "z": -4,
        "name": "攻擊提升時拍組招式威力提升5",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014805,
          "name": "攻擊提升時拍組招式威力提升5",
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "selfStatUp",
                "stat": "atk"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當自己的攻擊提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1029000052,
        "x": 0, "y": 3, "z": -3,
        "name": "時空流浪者之三連箭：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98000,
        "value": 25
      },
      {
        "cell": 1029000053,
        "x": 0, "y": -3, "z": 3,
        "name": "時空流浪者之三連箭：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98000,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "10290000000:12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加9",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「招式成功時」當作寶可夢的任何招式（含變化招式），不含訓練家招式和拍組招式。"
      },
      {
        "key": "10290000000:13010603",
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
        "key": "10290000000:15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速1",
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
            "on": "teamSync",
            "first": true,
            "moveId": 98000,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速1。第二段用 teamSync（拍組倒數重設之後才觸發）並限定自己的拍組招式 98000，這樣 −1 才不會被倒數重設蓋掉。"
      },
      {
        "key": "10290000000:17045101",
        "id": 17045101,
        "name": "首次拍組招式後下次效果絕佳威力提升",
        "desc": "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "seNext",
                "who": "self"
              }
            ]
          }
        ]
      }
    ],
    "notes": [
      "三連箭的「有５０％的機率會降低對手的防禦１階段」：stat 效果不支援機率，沒有放進招式；拿了石盤「下降機率提升１」（成功率×2＝100%）時，由石盤效果在三連箭命中時降低對手防禦１階段。沒拿石盤時，這 50% 一律當作沒發生（「當作發生」設定也不會套用）。",
      "超覺醒被動「從洗翠生存下來的方法」：只編碼「寶可夢首次出招後變成拳頭領域」（子技能名稱寫「出招後」，所以第一招本身不吃拳頭領域）；首次危機時回復最大 HP 的 40% 以 firstPinch 觸發；無傷上場時挺住引擎沒有挺住狀態，未模擬。",
      "石盤「首次危機時下次效果絕佳威力提升」以 firstPinch 觸發（HP 第一次降到 25% 以下）。",
      "ＨＰ回復、異常／妨害無效、速度下降無效等防守類石盤不影響傷害，未模擬。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
