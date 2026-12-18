/* 美極套裝琴音＆時拉比 — 來源：brybry 遊戲資料表（trainerId 10002100000，2026-12-13 取得，首次推出 2022-06-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10002100000",
    "releaseDate": "2022-06-01",
    "name": "美極套裝琴音＆時拉比",
    "short": "美極套裝琴音",
    "mon": "時拉比",
    "type": "grass",
    "weak": "bug",
    "role": "tech",
    "rarity": 5,
    "category": "master",
    "exRole": "field",
    "tags": [
      "草",
      "城都",
      "主角",
      "美極套裝",
      "雙馬尾"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "type": "grass",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "城都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "美極套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "雙馬尾",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        100,
        172,
        241,
        516,
        576,
        636,
        816
      ],
      "atk": [
        13,
        56,
        95,
        260,
        296,
        332,
        440
      ],
      "def": [
        13,
        38,
        62,
        150,
        170,
        190,
        250
      ],
      "spa": [
        13,
        69,
        123,
        332,
        376,
        420,
        552
      ],
      "spd": [
        13,
        38,
        62,
        150,
        170,
        190,
        250
      ],
      "spe": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 803,
        "name": "青草滑梯",
        "desc": "當場地為青草場地時，不會消耗招式計量槽。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "freeIf": {
          "k": "terrain",
          "type": "grass"
        },
        "notes": "「當場地為青草場地時，不會消耗招式計量槽」：用 freeIf 表示，青草場地時消耗 0 格，其他時候 3 格。"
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
        "id": 580,
        "name": "青草場地",
        "desc": "將場地變成青草場地。",
        "group": "move",
        "type": "grass",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "grass",
            "ex": false
          }
        ]
      },
      {
        "id": 10021,
        "name": "森林之力！",
        "desc": "提高我方的攻擊和特攻２階段。讓我方變成附帶回復狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 2
          }
        ],
        "notes": "「讓我方變成附帶回復狀態」是持續回復 HP，引擎沒有這個狀態，未編碼。"
      }
    ],
    "sync": {
      "id": 88400,
      "name": "穿越時光萌生新芽之魔法葉",
      "desc": "當場地為青草場地時，威力會提高。",
      "group": "sync",
      "type": "grass",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "terrain",
            "type": "grass"
          },
          "mult": 2,
          "label": "青草場地"
        }
      ],
      "notes": "「當場地為青草場地時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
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
            "cat": "phys",
            "cap": 0.5
          }
        ],
        "notes": "我方受物理招式攻擊時的減傷尚未模擬。"
      },
      {
        "id": 17048109,
        "name": "攻擊時賦予妨害狀態９",
        "desc": "使出招式攻擊成功時，會讓對手陷入畏縮、混亂和束縛狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "flinch"
              },
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "confusion"
              },
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "trap"
              }
            ]
          }
        ],
        "notes": "說明沒有寫機率，當作 100%。"
      },
      {
        "id": 18099509,
        "name": "攻擊妨害狀態對手時能力下降２階段９",
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetInterference"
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
                "n": -2
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 12011602,
        "name": "青草場地時招式計量槽加速２",
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "terrain",
              "type": "grass"
            }
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000210000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000210001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000210002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000210003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000210004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000210005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000210006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000210007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000210008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000210009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000210010,
        "x": 2, "y": 2, "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "青草滑梯：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 803,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 803,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000210011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "青草滑梯：威力+3",
        "kind": "power",
        "moveId": 803,
        "value": 3
      },
      {
        "cell": 1000210012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "青草滑梯：威力+3",
        "kind": "power",
        "moveId": 803,
        "value": 3
      },
      {
        "cell": 1000210013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1000210014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手束縛時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13012803,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1000210015,
        "x": 3, "y": 3, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "上場時攻擊提升２",
        "kind": "passive",
        "effect": {
          "id": 18045902,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1000210016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後計數加速１",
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
        "cell": 1000210017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000210018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000210019,
        "x": -2, "y": 0, "z": 2,
        "energy": 7,
        "orbs": 84,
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
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000210020,
        "x": -3, "y": 0, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1000210021,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000210022,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1000210023,
        "x": -3, "y": -1, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "森林之力！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10021,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10021,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10021,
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
        "cell": 1000210024,
        "x": -1, "y": -2, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "森林之力！：我方中招後賦予物理增強(１)９",
        "kind": "passive",
        "moveId": 10021,
        "effect": {
          "id": 17048809,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10021,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1000210025,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時防禦下降４",
        "kind": "passive",
        "effect": {
          "id": 18040704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的防禦１階段。"
      },
      {
        "cell": 1000210026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000210027,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000210028,
        "x": 2, "y": -2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "青草場地：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 580,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 580,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000210029,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000210030,
        "x": 3, "y": -3, "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "青草場地時異常無效",
        "kind": "passive",
        "effect": {
          "id": 17011901,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": { "k": "terrain", "type": "grass" }
        },
        "encoded": true,
        "desc": "當場地為青草場地時，不會陷入異常狀態。"
      },
      {
        "cell": 1000210031,
        "x": 2, "y": -3, "z": 1,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "HP+30",
        "kind": "stat",
        "stat": "hp",
        "value": 30
      },
      {
        "cell": 1000210032,
        "x": 1, "y": -3, "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "青草場地：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 580,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 580,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 580,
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
        "cell": 1000210033,
        "x": 3, "y": -4, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "青草場地時ＨＰ回復１",
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當場地為青草場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1000210034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時特防下降４",
        "kind": "passive",
        "effect": {
          "id": 18046404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50％ 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的特防１階段。"
      },
      {
        "cell": 1000210035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000210036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000210037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000210038,
        "x": -3, "y": 4, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000210039,
        "x": -2, "y": 4, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "青草滑梯：威力+3",
        "kind": "power",
        "moveId": 803,
        "value": 3
      },
      {
        "cell": 1000210040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "青草滑梯：威力+3",
        "kind": "power",
        "moveId": 803,
        "value": 3
      },
      {
        "cell": 1000210041,
        "x": -1, "y": 4, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "青草滑梯：威力+3",
        "kind": "power",
        "moveId": 803,
        "value": 3
      },
      {
        "cell": 1000210042,
        "x": -2, "y": 5, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1000210043,
        "x": -3, "y": 6, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "上場時特攻提升２",
        "kind": "passive",
        "effect": {
          "id": 18045102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1000210044,
        "x": -1, "y": 5, "z": -4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "對手混亂時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13011803,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "targetConfused"
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1000210045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手能力降幅拍組招式威力提升",
        "kind": "passive",
        "effect": {
          "id": 16014201,
          "power": [{ "scope": "sync", "perTotalStage": 0.06666666666666667, "cap": 1.2, "target": "enemy" }],
          "notes": "遊戲資料沒有倍率數字。每階 +6.67%、上限 +120%（降低 18 階）是兩個來源一致的估值：Bulbapedia 的 Power Play 技能頁摘要（尚未直接核對原頁），和 PoMaTools 網頁程式碼裡拍組招式「所有能力加總」的倍率表。把這個目標對手所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）降低的階數加總，上升的不算。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1000210046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "穿越時光萌生新芽之魔法葉：威力+25",
        "kind": "power",
        "moveId": 88400,
        "value": 25
      },
      {
        "cell": 1000210047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "穿越時光萌生新芽之魔法葉：威力+25",
        "kind": "power",
        "moveId": 88400,
        "value": 25
      },
      {
        "cell": 1000210048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "首次攻擊時變成青草場地＆青草場地時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19068603,
          "extends": [
            {
              "field": "terrain",
              "key": "grass",
              "sec": 30
            }
          ],
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "terrain",
                  "type": "grass",
                  "ex": false
                }
              ]
            }
          ],
          "notes": "青草場地時間延長３以 30 秒表示（階級 ３ × 10 秒）。"
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將場地變成青草場地。場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。"
      },
      {
        "cell": 1000210049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "青草場地時攻擊時賦予物理增強(１)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17095409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "terrain",
                "type": "grass"
              },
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
        "desc": "當場地為青草場地且使出招式攻擊成功時，會提高我方全體拍組的下次物理招式威力增強１階段。"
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
        ]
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
        ]
      },
      {
        "key": "ex17085605",
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 5,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "key": "ex99031801",
        "id": 99031801,
        "name": "美極套裝琴音的全力以赴",
        "desc": "首次上場時，會將場地變成青草場地。場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "terrain",
                "type": "grass",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "terrain",
            "key": "grass",
            "sec": 30
          }
        ],
        "notes": "PassiveSkillChild：19029801 首次上場時變成青草場地、19027403 青草場地時間延長３（以 30 秒表示，階級 ３ × 10 秒）。"
      }
    ],
    "notes": [
      "Trainer 表 role 3、PoMaTools exRole 5：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role tech、exRole field。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，這組拍組在 ScoutPickup 裡只出現在 includePairTypes 只有 MasterFair 的搜尋（美極套裝精選），所以歸類為大師；首次推出日期 2022-06-01 取自 PoMaTools 的 _startDate（UTC）。",
      "「城都的鬥志」減輕我方全體受到物理招式攻擊時的傷害（含城都標籤加成）只影響我方受傷，未模擬。",
      "穿越時光萌生新芽之魔法葉「當場地為青草場地時，威力會提高」遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）。",
      "青草滑梯「當場地為青草場地時，不會消耗招式計量槽」用招式的 freeIf 編碼。",
      "森林之力！的「附帶回復狀態」是持續回復 HP，未模擬；石盤「青草場地時ＨＰ回復１」同樣未編碼。",
      "被動「攻擊妨害狀態對手時能力下降２階段９」降低哪一種能力由遊戲抽選，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "石盤「解除妨害狀態」用 cureFirst: interference（首次陷入畏縮、混亂或束縛時解除）；青草場地時異常無效用 immune 加 immuneIf（只擋異常狀態，不擋畏縮、混亂、束縛，和石盤文字一致）。",
      "石盤「招式後招式計量槽增加３」40％、「招式後招式次數回復２」30％、「攻擊時防禦下降４」「攻擊時特防下降４」50％，都依「有機率的追加效果」設定。",
      "石盤「首次攻擊時變成青草場地＆青草場地時間延長３」的時間延長以 30 秒表示（階級 ３ × 10 秒）。",
      "專屬幸運技能：「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」為塔專用的潛能餅乾１（itemId 540000000364，三選一）；「美極套裝琴音的全力以赴」為塔專用的潛能餅乾２（itemId 540000000141）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
