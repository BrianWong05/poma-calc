/* 風露（2022週年慶）＆龍捲雲（靈獸形態） — 來源：brybry 遊戲資料表（trainerId 10016500000，2026-12-14 取得，首次推出 2022-03-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10016500000",
    "releaseDate": "2022-03-02",
    "name": "風露（2022週年慶）＆龍捲雲（靈獸形態）",
    "short": "風露（2022週年慶）",
    "mon": "龍捲雲（靈獸形態）",
    "type": "flying",
    "weak": "rock",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "strikeS",
    "tags": [
      "飛行",
      "合眾",
      "季節服裝",
      "漣漪鎮"
    ],
    "themeSkills": [
      {"tag": "飛行", "type": "flying", "hp": 24, "atk": 24},
      {"tag": "合眾", "hp": 7, "atk": 4},
      {"tag": "季節服裝", "hp": 8, "atk": 5},
      {"tag": "漣漪鎮", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        98,
        171,
        240,
        515,
        575,
        635,
        815
      ],
      "atk": [
        19,
        71,
        119,
        317,
        357,
        397,
        517
      ],
      "def": [
        13,
        37,
        58,
        146,
        166,
        186,
        246
      ],
      "spa": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
      ],
      "spd": [
        14,
        39,
        63,
        151,
        171,
        191,
        251
      ],
      "spe": [
        15,
        65,
        113,
        300,
        340,
        380,
        500
      ]
    },
    "moves": [
      {
        "id": 314,
        "name": "空氣利刃",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 43,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "critStage": 1
      },
      {
        "id": 19600,
        "name": "藍天祈願",
        "desc": "將領域變成藍天領域。（藍天領域會提高飛行屬性的攻擊的威力。）",
        "group": "move",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "zone",
            "type": "flying",
            "ex": false
          }
        ]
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
        ],
        "notes": "迷你傷藥Ｇ約回復最大 HP 的 20%；編成讓我方全體回復（healMaxHp）。"
      },
      {
        "id": 10169,
        "name": "加速猛攻！",
        "desc": "提高自己的特攻和擊中要害率１階段。提高我方全體拍組的速度２階段。",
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
            "who": "self",
            "stat": "spa",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 88000,
      "name": "好玩到心兒怦怦跳之暴風",
      "desc": "當領域為藍天領域時，威力會提高。",
      "group": "sync",
      "type": "flying",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "zone",
            "type": "flying"
          },
          "mult": 2,
          "label": "藍天領域"
        }
      ],
      "notes": "「當領域為藍天領域時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 17041302,
        "name": "攻擊時賦予畏縮２",
        "desc": "使出招式攻擊成功時，有３０％的機率會讓對手陷入畏縮狀態。",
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
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 17047402,
        "name": "攻擊時賦予混亂2",
        "desc": "使出招式攻擊成功時，有３０％的機率會讓對手陷入混亂狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "confusion",
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 12011003,
        "name": "藍天領域時招式計量槽加速3",
        "desc": "當領域為藍天領域時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 3,
            "cond": {
              "k": "zone",
              "type": "flying"
            }
          }
        ],
        "notes": "藍天領域時招式計量槽加速３：依引擎的 gaugeAccel（Σ N × 25% ÷ 我方拍組數）。"
      }
    ],
    "saPassive": {
      "id": 32015001,
      "name": "翱翔藍天的飛行員",
      "desc": "當使出「藍天祈願」時，會讓發動拍組招式所需的行動數減少１次。首次上場時，會將領域變成藍天領域。（藍天領域會提高飛行屬性的攻擊的威力。）當自己使藍天領域生效時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
      "triggers": [
        {
          "on": "afterMove",
          "moveId": 19600,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            }
          ]
        },
        {
          "on": "battleStart",
          "do": [
            {
              "op": "zone",
              "type": "flying",
              "ex": false
            }
          ]
        },
        {
          "on": "selfSetZone",
          "zoneType": "flying",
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
      "notes": "PassiveSkillChild：15013809 使出藍天祈願時計數加速９（afterMove 加 moveId 19600，不要求命中）、19023601 首次上場時變成藍天領域、17076709 自身引發藍天領域時賦予特殊增強(１)Ｇ９（selfSetZone：自己使藍天領域生效時，包含首次上場時自己設的領域；９ → 100%）。"
    },
    "grid": [
      {
        "cell": 1001650000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001650001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001650002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001650003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001650004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001650005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001650006,
        "x": 1, "y": 1, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001650007,
        "x": 2, "y": 1, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001650008,
        "x": 1, "y": 2, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001650009,
        "x": 3, "y": 1, "z": -4,
        "name": "空氣利刃：命中率+5",
        "energy": 3,
        "orbs": 36,
        "kind": "accuracy",
        "moveId": 314,
        "value": 5
      },
      {
        "cell": 1001650010,
        "x": 2, "y": 2, "z": -4,
        "name": "空氣利刃：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 314,
        "value": 3
      },
      {
        "cell": 1001650011,
        "x": 1, "y": 3, "z": -4,
        "name": "空氣利刃：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 314,
        "value": 3
      },
      {
        "cell": 1001650012,
        "x": 3, "y": 2, "z": -5,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001650013,
        "x": 2, "y": 3, "z": -5,
        "name": "空氣利刃：招式後招式計量槽增加9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 314,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 314,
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
        "cell": 1001650014,
        "x": 1, "y": 4, "z": -5,
        "name": "依速度升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010501,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，沿用引擎既有編碼：每提高自己 1 階速度，拍組招式威力 +16.7%，最多 +100%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1001650015,
        "x": 3, "y": 3, "z": -6,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1001650016,
        "x": 2, "y": 4, "z": -6,
        "name": "空氣利刃：攻擊時賦予畏縮１",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 314,
        "effect": {
          "id": 17041301,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 314,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率畏縮，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有２０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1001650017,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001650018,
        "x": -3, "y": 1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001650019,
        "x": -2, "y": 0, "z": 2,
        "name": "空氣利刃：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 314,
        "value": 3
      },
      {
        "cell": 1001650020,
        "x": -3, "y": 0, "z": 3,
        "name": "加速猛攻！：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10169,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10169,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10169,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。 訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001650021,
        "x": -1, "y": -1, "z": 2,
        "name": "空氣利刃：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 314,
        "value": 3
      },
      {
        "cell": 1001650022,
        "x": -2, "y": -1, "z": 3,
        "name": "空氣利刃：攻擊時賦予混亂2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 314,
        "effect": {
          "id": 17047402,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 314,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率混亂，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有３０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1001650023,
        "x": -3, "y": -1, "z": 4,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1001650024,
        "x": -1, "y": -2, "z": 3,
        "name": "對手妨害狀態時拍組招式提升5",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014505,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "targetInterference"
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛時拍組招式威力 +50%（階級 5 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1001650025,
        "x": -2, "y": -2, "z": 4,
        "name": "空氣利刃：攻擊妨害狀態對手時攻擊特攻↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 314,
        "effect": {
          "id": 18098609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 314,
              "hitTargetIf": {
                "k": "targetInterference"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛（targetInterference）且空氣利刃攻擊成功時，降低命中對象的攻擊和特攻各 1 階；條件看的是目標對手，空氣利刃打全體時降低所有命中對象。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1001650026,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001650027,
        "x": 3, "y": -2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001650028,
        "x": 2, "y": -2, "z": 0,
        "name": "空氣利刃：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 314,
        "value": 3
      },
      {
        "cell": 1001650029,
        "x": 1, "y": -2, "z": 1,
        "name": "空氣利刃：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 314,
        "value": 3
      },
      {
        "cell": 1001650030,
        "x": 3, "y": -3, "z": 0,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1001650031,
        "x": 2, "y": -3, "z": 1,
        "name": "解除異常狀態",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1001650032,
        "x": 1, "y": -3, "z": 2,
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 11010201,
          "notes": "HP 回復量不影響輸出（引擎不計 HP 回復量），未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1001650033,
        "x": 3, "y": -4, "z": 1,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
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
          ]
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1001650034,
        "x": 2, "y": -4, "z": 2,
        "name": "迷你傷藥Ｇ：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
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
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。 訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001650035,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001650036,
        "x": -2, "y": 3, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001650037,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001650038,
        "x": -3, "y": 4, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001650039,
        "x": -2, "y": 4, "z": -2,
        "name": "空氣利刃：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 314,
        "value": 3
      },
      {
        "cell": 1001650040,
        "x": -3, "y": 5, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001650041,
        "x": -1, "y": 4, "z": -3,
        "name": "空氣利刃：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 314,
        "value": 3
      },
      {
        "cell": 1001650042,
        "x": -2, "y": 5, "z": -3,
        "name": "藍天領域時攻擊招式威力↓2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13021102,
          "notes": "「當領域為藍天領域時，會減輕受到招式攻擊時的傷害」只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當領域為藍天領域時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1001650043,
        "x": -3, "y": 6, "z": -3,
        "name": "上場時擊中要害率提升Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18096101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1001650044,
        "x": -1, "y": 5, "z": -4,
        "name": "藍天祈願：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19600,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19600,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19600,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001650045,
        "x": -2, "y": 6, "z": -4,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18050901,
          "critStage": [
            {
              "scope": "sync",
              "n": 1
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1001650046,
        "x": 0, "y": 3, "z": -3,
        "name": "好玩到心兒怦怦跳之暴風：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 88000,
        "value": 25
      },
      {
        "cell": 1001650047,
        "x": 0, "y": -3, "z": 3,
        "name": "好玩到心兒怦怦跳之暴風：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 88000,
        "value": 25
      },
      {
        "cell": 1001650048,
        "x": 0, "y": 2, "z": -2,
        "name": "速度下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ]
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1001650049,
        "x": 0, "y": 4, "z": -4,
        "name": "寶可夢出招後閃避率↑Ｇ４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18047204,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "eva",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有５０％的機率會提高我方全體拍組的閃避率１階段。"
      },
      {
        "cell": 1001650050,
        "x": 0, "y": 5, "z": -5,
        "name": "攻擊時能力下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18041609,
          "triggers": [
            {
              "on": "afterAttackHit",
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
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1001650051,
        "x": 0, "y": -2, "z": 2,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1001650052,
        "x": -1, "y": -3, "z": 4,
        "name": "妨害狀態無效",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17011201,
          "immune": [
            "flinch",
            "confusion",
            "trap"
          ],
          "notes": "對手的招式或被動造成這些狀態時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1001650053,
        "x": 1, "y": -4, "z": 3,
        "name": "藍天領域時間延長3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 19027003,
          "extends": [
            {
              "field": "zone",
              "key": "flying",
              "sec": 30
            }
          ],
          "notes": "藍天領域時間延長３（階級 × 10 秒＝30 秒）。"
        },
        "encoded": true,
        "desc": "領域變成藍天領域的瞬間在場上時，會延長藍天領域的持續時間。"
      }
    ],
    "luckyExclusive": [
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
        ],
        "notes": "專屬幸運技能：塔專用潛能餅乾（itemId 540000000349，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
      },
      {
        "key": "ex16010305",
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運技能：塔專用潛能餅乾（itemId 540000000349，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
      },
      {
        "key": "ex17085605",
        "id": 17085605,
        "name": "首次上場時拍組招式增強5",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ],
        "notes": "專屬幸運技能：塔專用潛能餅乾（itemId 540000000349，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2022-03-02 取自 PoMaTools 的 _startDate（UTC，2022-03-02T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 strikeS（2024-04-27 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。",
      "寶可夢形態：MonsterBase formId 50002（monster_form_zh-TW：靈獸形態），名稱為「龍捲雲（靈獸形態）」。",
      "藍天祈願編成 zone flying（將領域變成藍天領域）；「當領域為藍天領域時，威力會提高」（暴風）：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。",
      "「加速猛攻！」自己特攻和擊中要害率 +1、我方全體速度 +2。迷你傷藥Ｇ只回復 HP，編成 healMaxHp。",
      "空氣利刃「容易擊中要害」編成 critStage 1；攻擊目標是對手全體（oppAll）。",
      "機率類被動／石盤依「有機率的追加效果」設定（預設當作沒發生）：攻擊時賦予畏縮２（30%）、攻擊時賦予混亂２（30%）、石盤攻擊時賦予畏縮１（20%）、攻擊時賦予混亂２（30%）、招式後招式次數回復２／３（30%／40%）、寶可夢出招後閃避率↑Ｇ４（50%）。訓練家招式和道具招式的石盤依規則用 afterTrainer 加 moveId。",
      "估算值：石盤「對手妨害狀態時拍組招式提升５」+50%（階級 × 10%）、「依速度升幅拍組招式↑」每階 +16.7%（最多 +100%），遊戲資料沒有直接寫倍率，沿用引擎既有編碼。",
      "超覺醒被動「翱翔藍天的飛行員」（TrainerSpecialAwaking 32015001，超覺醒 5 解鎖）：使出藍天祈願時計數 −1、首次上場時變成藍天領域、自己使藍天領域生效時我方全體下次特殊招式威力增強 +1。",
      "未編碼：石盤「藍天領域時攻擊招式威力↓２」（只影響我方受到的傷害）、「ＨＰ回復招式回復量增加１」（HP 回復量不影響輸出）。石盤「攻擊時能力下降９」（降低對手隨機一種能力）依「隨機抽選的效果」設定（預設當作沒發生）；「速度下降無效」「全種類下降無效」「麻痺無效」「妨害狀態無效」編成免疫，「解除異常狀態」編成 cureFirst。",
      "專屬幸運技能：「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」（itemId 540000000349，PotentialLot 707006 三選一）；數值依通用規則（等級 × 10%）估算。",
      "沒有超級進化、極巨化、太晶化等形態資料（PoMaTools features 全為 false）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
