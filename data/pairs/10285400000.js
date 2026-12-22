/* 珠貝（表演服）＆索羅亞克（洗翠的樣子） — 來源：brybry 遊戲資料表（trainerId 10285400000，2026-12-14 取得，首次推出 2024-03-16）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10285400000",
    "releaseDate": "2024-03-16",
    "name": "珠貝（表演服）＆索羅亞克（洗翠的樣子）",
    "short": "珠貝（表演服）",
    "mon": "索羅亞克（洗翠的樣子）",
    "type": "ghost",
    "weak": "dark",
    "role": "strikeS",
    "exRole": "tech",
    "rarity": 5,
    "category": "special",
    "tags": [
      "幽靈",
      "神奧",
      "特別服裝",
      "愛好自然之人",
      "表演家"
    ],
    "themeSkills": [
      {"tag": "幽靈", "type": "ghost", "atk": 30},
      {"tag": "神奧", "atk": 8},
      {"tag": "特別服裝", "atk": 9},
      {"tag": "愛好自然之人", "atk": 9},
      {"tag": "表演家", "atk": 9}
    ],
    "stats": {
      "hp": [
        95,
        170,
        242,
        528,
        588,
        648,
        828
      ],
      "atk": [
        16,
        71,
        122,
        331,
        375,
        419,
        551
      ],
      "def": [
        9,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "spa": [
        17,
        79,
        136,
        367,
        415,
        463,
        607
      ],
      "spd": [
        9,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "spe": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 841,
        "name": "冤冤相報",
        "desc": "降低對手的攻擊１階段。",
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 170,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          }
        ]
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
        "id": 6052,
        "name": "冤冤相報・幻妖",
        "desc": "【開放條件】我方使出３次招式時【封印條件】使出此招式時當對手陷入異常狀態，或畏縮、混亂、束縛的狀態變化時，威力會變成２倍。降低對手的攻擊４階段。讓對手陷入畏縮狀態。",
        "group": "buddy",
        "type": "ghost",
        "cat": "spec",
        "power": 200,
        "acc": 100,
        "gauge": 0,
        "uses": 2,
        "target": "opp1",
        "powerIf": [
          {
            "cond": "targetStatus",
            "mult": 2,
            "label": "對手陷入異常狀態或妨害狀態"
          }
        ],
        "requires": {
          "k": "teamMoves",
          "n": 3,
          "trainer": true,
          "reseal": true
        },
        "requiresLabel": "我方使出３次招式時",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -4
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch"
          }
        ],
        "notes": "開放條件「我方使出３次招式時」算隊伍使出的招式次數（訓練家招式、沒命中也算）；封印條件「使出此招式時」以 reseal 表示，使出後重新累計３次，這一招自己不算（依據見 FORMAT.md）。「當對手陷入異常狀態，或畏縮、混亂、束縛的狀態變化時，威力會變成２倍」依資料明寫的２倍編碼，以對手有任何異常或妨害狀態判斷（引擎對全體攻擊只看主要目標）；先算威力、再套畏縮效果。Move 標籤 QuickMove（快攻）。"
      },
      {
        "id": 12854,
        "name": "我能真心誠意對戰！",
        "desc": "提高自己的特攻和閃避率４階段。讓自己變成下次計量槽消耗０狀態。",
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
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 4
          },
          {
            "op": "freeNext",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 106600,
      "name": "與笛聲共舞之幽靈光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ghost",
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
        "id": 17068801,
        "name": "攻擊時下次不消耗計量槽或賦予特殊增強(１)",
        "desc": "使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態，或提高自己的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "randomOne",
                "of": [
                  [
                    {
                      "op": "freeNext",
                      "who": "self"
                    }
                  ],
                  [
                    {
                      "op": "upNext",
                      "who": "self",
                      "cat": "spec",
                      "n": 1
                    }
                  ]
                ],
                "best": 1
              }
            ]
          }
        ],
        "notes": "「讓自己變成下次計量槽消耗０狀態，或提高自己的下次特殊招式威力增強１階段」是二選一，依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時取特殊增強，擲骰時各一半（遊戲資料沒有機率，是假設）。"
      },
      {
        "id": 17061709,
        "name": "攻擊時賦予束縛９",
        "desc": "使出招式攻擊成功時，會讓對手陷入束縛狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "trap"
              }
            ]
          }
        ],
        "notes": "等級 9 沒有機率字樣，編成 100%。"
      },
      {
        "id": 16010701,
        "name": "依閃避率升幅拍組招式↑",
        "desc": "自己的閃避率提高得越多，拍組招式的威力就提高得越多。",
        "power": [
          {
            "scope": "sync",
            "stat": "eva",
            "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
          }
        ],
        "notes": "依官方效果資料（PassiveSkillElement 16010701），閃避率 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1028540000,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "x": 1, "y": 0, "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028540001,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "x": 1, "y": -1, "z": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1028540002,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "x": 0, "y": -1, "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028540003,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "x": -1, "y": 0, "z": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1028540004,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "x": -1, "y": 1, "z": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028540005,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "x": 0, "y": 1, "z": -1,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028540006,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": 1, "z": -2,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1028540007,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": 1, "z": -3,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028540008,
        "name": "冤冤相報：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": 3, "y": 1, "z": -4,
        "kind": "power",
        "moveId": 841,
        "value": 2
      },
      {
        "cell": 1028540009,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": 2, "z": -3,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028540010,
        "name": "冤冤相報：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "x": 2, "y": 2, "z": -4,
        "kind": "passive",
        "moveId": 841,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 841,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028540011,
        "name": "冤冤相報：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": 3, "y": 2, "z": -5,
        "kind": "power",
        "moveId": 841,
        "value": 2
      },
      {
        "cell": 1028540012,
        "name": "冤冤相報：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": 1, "y": 3, "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 841,
        "value": 2
      },
      {
        "cell": 1028540013,
        "name": "對手束縛傷害增加２",
        "energy": 7,
        "orbs": 84,
        "x": 2, "y": 3, "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050202,
          "notes": "增加對手受到的束縛傷害：引擎不模擬束縛的持續傷害，未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的束縛傷害。"
      },
      {
        "cell": 1028540014,
        "name": "攻擊妨害狀態對手時下次效果絕佳威力提升２",
        "energy": 8,
        "orbs": 96,
        "x": 3, "y": 3, "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17069402,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "targetInterference",
              "do": [
                {
                  "op": "seNext",
                  "who": "self",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時有 30% 機率（desc 明寫），依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，有３０％的機率會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1028540015,
        "name": "對手束縛時威力提升３",
        "energy": 10,
        "orbs": 120,
        "x": 1, "y": 4, "z": -5,
        "moveLevel": 3,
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
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，資料表沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1028540016,
        "name": "攻擊時賦予特殊增強(１)４",
        "energy": 10,
        "orbs": 120,
        "x": 2, "y": 4, "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17069504,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率（desc 明寫），依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1028540017,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": -1, "z": 2,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028540018,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
        "x": -2, "y": -1, "z": 3,
        "kind": "passive",
        "effect": {
          "id": 17010901,
          "immune": [
            "trap"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1028540019,
        "name": "冤冤相報・幻妖：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": -3, "y": -1, "z": 4,
        "kind": "power",
        "moveId": 6052,
        "value": 3
      },
      {
        "cell": 1028540020,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": -2, "z": 3,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1028540021,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": -2, "y": -2, "z": 4,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028540022,
        "name": "冤冤相報・幻妖：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": -3, "y": -2, "z": 5,
        "kind": "power",
        "moveId": 6052,
        "value": 3
      },
      {
        "cell": 1028540023,
        "name": "冤冤相報・幻妖：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": -1, "y": -3, "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6052,
        "value": 3
      },
      {
        "cell": 1028540024,
        "name": "拍組招式後賦予特殊增強(１)９",
        "energy": 9,
        "orbs": 108,
        "x": -2, "y": -3, "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17048609,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "等級 9 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1028540025,
        "name": "格鬥屬性防守",
        "energy": 8,
        "orbs": 96,
        "x": -3, "y": -3, "z": 6,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010701,
          "notes": "可減輕受到格鬥屬性招式攻擊時的傷害：只影響我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到格鬥屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1028540026,
        "name": "依對手攻擊降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "x": -1, "y": -4, "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011501,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011501），對手攻擊 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的攻擊降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1028540027,
        "name": "上場時攻擊下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "x": -2, "y": -4, "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18040102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的攻擊２階段。"
      },
      {
        "cell": 1028540028,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": -1, "z": -1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028540029,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "x": 3, "y": -2, "z": -1,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028540030,
        "name": "冤冤相報：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": 2, "y": -2, "z": 0,
        "kind": "power",
        "moveId": 841,
        "value": 2
      },
      {
        "cell": 1028540031,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": -2, "z": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028540032,
        "name": "冤冤相報：威力+2",
        "energy": 3,
        "orbs": 36,
        "x": 3, "y": -3, "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 841,
        "value": 2
      },
      {
        "cell": 1028540033,
        "name": "我能真心誠意對戰！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "x": 2, "y": -3, "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12854,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12854,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12854,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級 2 → 30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。這個招式是道具／訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028540034,
        "name": "對手失敗時速度提升Ｇ９",
        "energy": 8,
        "orbs": 96,
        "x": 1, "y": -3, "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18095109,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1028540035,
        "name": "我能真心誠意對戰！：招式後特攻提升２",
        "energy": 9,
        "orbs": 108,
        "x": 3, "y": -4, "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12854,
        "effect": {
          "id": 18044002,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12854,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "我能真心誠意對戰！是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1028540036,
        "name": "我能真心誠意對戰！：招式後閃避率提升２",
        "energy": 9,
        "orbs": 108,
        "x": 2, "y": -4, "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12854,
        "effect": {
          "id": 18046802,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12854,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "我能真心誠意對戰！是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的閃避率２階段。"
      },
      {
        "cell": 1028540037,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": -2, "y": 1, "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028540038,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "x": -3, "y": 2, "z": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028540039,
        "name": "冤冤相報・幻妖：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": -2, "y": 2, "z": 0,
        "kind": "power",
        "moveId": 6052,
        "value": 3
      },
      {
        "cell": 1028540040,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": 2, "z": -1,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1028540041,
        "name": "冤冤相報・幻妖：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": -3, "y": 3, "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6052,
        "value": 3
      },
      {
        "cell": 1028540042,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "x": -2, "y": 3, "z": -1,
        "moveLevel": 2,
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
          "notes": "等級 2 → 30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。這個招式是道具／訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028540043,
        "name": "對手失敗時ＨＰ回復１",
        "energy": 9,
        "orbs": 108,
        "x": -1, "y": 3, "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11010301,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "self",
                  "percent": 20,
                  "chance": 0.2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，有２０％的機率會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1028540044,
        "name": "攻擊妨害狀態對手時特防↓９",
        "energy": 10,
        "orbs": 120,
        "x": -3, "y": 4, "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18098509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "targetInterference",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "等級 9 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1028540045,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "x": -2, "y": 4, "z": -2,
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
        "cell": 1028540046,
        "name": "與笛聲共舞之幽靈光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "x": 0, "y": 3, "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106600,
        "value": 25
      },
      {
        "cell": 1028540047,
        "name": "與笛聲共舞之幽靈光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "x": 0, "y": -3, "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106600,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex16015004",
        "id": 16015004,
        "name": "對手束縛時拍組招式↑４",
        "desc": "當對手陷入束縛狀態時，會提高自己的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "targetStatusKind",
              "kind": "trap"
            }
          }
        ],
        "notes": "專屬潛能餅乾（itemId 540000000030，PotentialLot 60046）。對手束縛時拍組招式↑４ = 階級 4 × 10% = +40%。"
      },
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
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000478，PotentialLot 707004，三選一之一）。效果絕佳時威力提升５ = 階級 5 × 10% = +50%。"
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
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000478，PotentialLot 707004，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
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
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000478，PotentialLot 707004，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 special（Trainer 表 exclusivity 4、scoutMethod 1，特別服裝；PoMaTools meta.exclusivity 4）。體系 攻擊型・特殊（Trainer.role 1）、EX體系 技巧型（PoMaTools meta.exRole 3）；Trainer 表沒有 EX 欄位，EX 體系以 PoMaTools 為準。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2024-03-16 取自 PoMaTools 的 _startDate（1710568800000，UTC 06:00），資料版本 brybry 遊戲資料表（2026-12-14 取得）。",
      "主題技能 tags／themeSkills 依 Trainer.teamSkill1Id～5Id 的 TeamSkill、TeamSkillEffect、TeamSkillGrowth（等級 4）逐筆查得，並與 PoMaTools 的 themes 數值核對一致。",
      "寶可夢是索羅亞克的洗翠的樣子（MonsterBase formId 40004，lsd monster_form「洗翠的樣子」），形態名寫進 name 和 mon。沒有形態切換資料（MonsterVariation 沒有這組拍組）。",
      "這組拍組有 EX 造型（Trainer.exScheduleId 與 PoMaTools features.ex = true）；引擎沒有 EX 造型欄位，不影響數值，只記在這裡。",
      "沒有超級進化、極巨化、太晶化、超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。專屬幸運技能：「對手束縛時拍組招式↑４」為專屬潛能餅乾（PotentialItem 540000000030，PotentialLot 60046）；塔專用潛能餅乾（PotentialItem 540000000478，PotentialLot 707004）三選一。",
      "要害攻擊Ｇ＋在 Move 表是 user=Pokemon、u3=2、不消耗計量槽（類物品），編成 group \"item\"，引擎當訓練家招式（觸發 afterTrainer）；我能真心誠意對戰！是訓練家招式（group trainer）。",
      "冤冤相報・幻妖「威力變成２倍」依資料明寫的２倍編碼（targetStatus：對手有任何異常或妨害狀態）；開放條件算隊伍使出的招式次數，使出後重新累計。",
      "被動「攻擊時下次不消耗計量槽或賦予特殊增強(１)」是二選一，以 randomOne 表示，依「隨機抽選的效果」設定，只會發生其中一個（遊戲資料沒有機率數字，擲骰時各一半是假設）。",
      "依階級 × 10% 估算的數值：石盤「對手束縛時威力提升３」+30%、專屬幸運技能「對手束縛時拍組招式↑４」+40%。「依閃避率升幅拍組招式↑」「依對手攻擊降幅拍組招式↑」依官方效果資料 16010701、16011501 逐階計算。",
      "石盤「招式後招式計量槽增加３」是 40％ 機率、「招式後招式次數回復２」是 30％ 機率，「攻擊妨害狀態對手時下次效果絕佳威力提升２」是 30％、「攻擊時賦予特殊增強(１)４」是 50％ 機率，都屬於有機率的追加效果，引擎依「有機率的追加效果」設定（預設當作沒發生）。",
      "沒有模擬的石盤被動：對手束縛傷害增加（束縛持續傷害不模擬）、格鬥屬性防守，不影響輸出或無法模擬。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
