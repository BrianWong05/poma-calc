/* 美極套裝大吾＆代歐奇希斯 — 來源：brybry 2.75 遊戲資料表（trainerId 10090100000，初登場 v2.23.5） */
(function (root) {
  const PAIR = {
    "id": "10090100000",
    "releaseDate": "2022-08-10",
    "name": "美極套裝大吾＆代歐奇希斯",
    "short": "美極套裝大吾",
    "mon": "代歐奇希斯",
    "type": "psychic",
    "weak": "dark",
    "role": "tech",
    "rarity": 5,
    "exRole": "support",
    "tags": [
      "超能力",
      "豐緣",
      "冠軍",
      "美極套裝",
      "宇宙中心"
    ],
    "themeSkills": [
      {
        "tag": "超能力",
        "hp": 24,
        "atk": 24,
        "type": "psychic"
      },
      {
        "tag": "豐緣",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "冠軍",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "美極套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "宇宙中心",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        101,
        178,
        250,
        536,
        600,
        664,
        856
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
        9,
        29,
        47,
        124,
        140,
        156,
        204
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
        9,
        29,
        47,
        124,
        140,
        156,
        204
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
        "id": 10901,
        "name": "試試看吧！",
        "desc": "將場地變成精神場地。提高自己的防禦、特攻、特防和速度２階段。讓自己的招式變化成其他招式。讓自己的部分被動技能變化成其他被動技能。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "psychic",
            "ex": false
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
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
            "stat": "spd",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 2
          },
          {
            "op": "form",
            "form": "normal"
          }
        ]
      },
      {
        "id": 10907,
        "name": "著重攻擊！",
        "desc": "提高自己的特攻６階段。提高自己的擊中要害率３階段。變成攻擊形態直到對戰結束。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3,
            "chance": 1
          },
          {
            "op": "form",
            "form": "attack"
          }
        ]
      },
      {
        "id": 10908,
        "name": "速戰速決！",
        "desc": "自己發動拍組招式所需的行動數會減少２次。提高自己的速度６階段。提高自己的閃避率３階段。變成速度形態直到對戰結束。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "self",
        "onUse": [
          {
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 6,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 3,
            "chance": 1
          },
          {
            "op": "form",
            "form": "speed"
          }
        ]
      },
      {
        "id": 10909,
        "name": "徹底防禦！",
        "desc": "提高我方全體拍組的攻擊和特攻４階段。讓自己變成下次傷害防禦狀態。變成防禦形態直到對戰結束。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 4,
            "chance": 1
          },
          {
            "op": "form",
            "form": "defense"
          }
        ]
      }
    ],
    "formMoves": [
      {
        "id": 354,
        "name": "精神突進",
        "desc": "降低自己的特攻２階段。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 200,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": -2
          }
        ]
      },
      {
        "id": 105,
        "name": "自我再生",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的５０％。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "healMaxHp",
            "percent": 50
          }
        ]
      },
      {
        "id": 428,
        "name": "意念頭錘",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "phys",
        "power": 51,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
          }
        ]
      },
      {
        "id": 322,
        "name": "宇宙力量",
        "desc": "提高自己的防禦和特防１階段。",
        "group": "move",
        "type": "psychic",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": 1
          }
        ]
      },
      {
        "id": 182,
        "name": "守住",
        "desc": "讓自己變成下次傷害防禦狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "self",
        "notes": "下次傷害防禦狀態只影響我方受到的傷害，未模擬。"
      },
      {
        "id": 104,
        "name": "影子分身",
        "desc": "提高自己的閃避率１階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 0,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 1
          }
        ]
      },
      {
        "id": 334,
        "name": "鐵壁",
        "desc": "提高自己的防禦２階段。",
        "group": "move",
        "type": "steel",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          }
        ],
        "notes": "只有防禦形態有這一招；被動「寶可夢使出變化招式時能力提升全體化９」會把對象變成我方全體，直接寫在效果上。"
      }
    ],
    "forms": {
      "normal": {
        "moves": [
          354,
          105,
          428,
          322
        ],
        "passives": {
          "17043101": {
            "id": 22010202,
            "name": "妨害機率提升２",
            "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。",
            "statusChanceMultiplier": 3,
            "statusFamily": "interference",
            "notes": "妨害機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３，意念頭錘的畏縮 20% 變 60%）；這是推測。"
          },
          "18090101": {
            "id": 13015901,
            "name": "寶可夢招式計量槽消耗量減少１",
            "desc": "使出寶可夢招式時，會減少使用１條招式計量槽。",
            "gaugeCostDown": 1
          }
        }
      },
      "attack": {
        "name": "攻擊形態",
        "scale": {
          "hp": 100,
          "atk": 200,
          "def": 70,
          "spa": 200,
          "spd": 70,
          "spe": 100
        },
        "moves": [
          354,
          182,
          428,
          322
        ],
        "passives": {
          "17043101": {
            "id": 17049202,
            "name": "招式後賦予物理／特殊增強(１)２",
            "desc": "招式成功時，有３０％的機率會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
            "triggers": [
              {
                "on": "afterMoveOrTrainer",
                "requireHit": true,
                "if": {
                  "k": "form",
                  "form": "attack"
                },
                "do": [
                  {
                    "op": "upNext",
                    "who": "self",
                    "cat": "phys",
                    "n": 1,
                    "chance": 0.3
                  },
                  {
                    "op": "upNext",
                    "who": "self",
                    "cat": "spec",
                    "n": 1,
                    "chance": 0.3
                  }
                ]
              }
            ],
            "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。「招式成功時」訓練家招式也算（afterMoveOrTrainer），但攻擊形態沒有訓練家招式；條件「攻擊形態」讓變成攻擊形態的那一招（著重攻擊！）不發動：一個動作的效果看使出時的形態，和 FORMAT 的 form 條件一致（推測，遊戲沒實測）。"
          },
          "18090101": {
            "id": 23011301,
            "name": "拍組招式全體化",
            "desc": "拍組招式的攻擊對象會變成全體。受到此被動技能效果影響的拍組招式的攻擊，即使對象為複數，威力也不會降低。",
            "targetsAllScope": "sync"
          }
        }
      },
      "speed": {
        "name": "速度形態",
        "scale": {
          "hp": 100,
          "atk": 100,
          "def": 130,
          "spa": 100,
          "spd": 130,
          "spe": 160
        },
        "moves": [
          354,
          105,
          428,
          104
        ],
        "passives": {
          "17043101": {
            "id": 19022101,
            "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
            "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。",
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
          "18090101": {
            "id": 15012002,
            "name": "寶可夢首次使出變化招式時計數加速２",
            "desc": "在寶可夢首次使出變化招式時，會讓發動拍組招式所需的行動數減少２次。",
            "triggers": [
              {
                "on": "afterMove",
                "cat": "status",
                "firstForTrigger": true,
                "do": [
                  {
                    "op": "syncCd",
                    "n": -2
                  }
                ]
              }
            ]
          }
        }
      },
      "defense": {
        "name": "防禦形態",
        "scale": {
          "hp": 100,
          "atk": 50,
          "def": 200,
          "spa": 50,
          "spd": 200,
          "spe": 50
        },
        "moves": [
          354,
          105,
          428,
          334
        ],
        "passives": {
          "17043101": {
            "id": 18100409,
            "name": "寶可夢使出變化招式時特防提升２階段Ｇ９",
            "desc": "在寶可夢使出變化招式時，會提高我方全體拍組的特防２階段。",
            "triggers": [
              {
                "on": "afterMove",
                "cat": "status",
                "do": [
                  {
                    "op": "stat",
                    "who": "allies",
                    "stat": "spd",
                    "n": 2
                  }
                ]
              }
            ]
          },
          "18090101": {
            "id": 23011209,
            "name": "寶可夢使出變化招式時能力提升全體化９",
            "desc": "當寶可夢使出的變化招式只提高自己的能力時，會讓提高能力的對象變成我方全體拍組。",
            "notes": "防禦形態只有鐵壁是「只提高自己能力」的變化招式，已直接編成提高我方全體防禦２階段。"
          }
        }
      }
    },
    "sync": {
      "id": 89700,
      "name": "探求宇宙的石頭之精神突進",
      "desc": "自己的能力提高得越多，威力就越大。",
      "group": "sync",
      "type": "psychic",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "self",
      "notes": "依 Pasionavi，自己能力升幅（含要害率）合計每階 +120% ÷ 18，18 階達到 ×2.2。"
    },
    "max": null,
    "passives": [
      {
        "id": 18095201,
        "name": "能力下降反轉",
        "desc": "當自己的能力降低時，不但不會降低反而等量提高該能力。",
        "reverseStatDrop": true,
        "notes": "對手和自己的招式（精神突進的特攻降低）造成的能力降低，都由引擎的 reverseStatDrop 改成等量提高。"
      },
      {
        "id": 18090101,
        "name": "上場時命中率提升１",
        "desc": "上場時，會提高自己的命中率１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "acc",
                "n": 1,
                "chance": 1
              }
            ]
          }
        ]
      },
      {
        "id": 17043101,
        "name": "上場時下次計量槽消耗０",
        "desc": "上場時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32017101,
      "name": "突變之石",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。使出招式攻擊成功時，會降低對手的特防１階段。",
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
          "on": "afterAttackHit",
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
    "grid": [
      {
        "cell": 1009010000,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1009010001,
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
        "cell": 1009010002,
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
        "cell": 1009010003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1009010004,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1009010005,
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
        "cell": 1009010006,
        "energy": 2,
        "orbs": 24,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1009010007,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 354,
        "value": 2,
        "name": "精神突進：威力+2"
      },
      {
        "cell": 1009010008,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 89700,
        "value": 25,
        "name": "探求宇宙的石頭之精神突進：威力+25"
      },
      {
        "cell": 1009010009,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 89700,
        "value": 25,
        "name": "探求宇宙的石頭之精神突進：威力+25"
      },
      {
        "cell": 1009010010,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 89700,
        "value": 25,
        "name": "探求宇宙的石頭之精神突進：威力+25"
      },
      {
        "cell": 1009010011,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 354,
        "value": 2,
        "name": "精神突進：威力+2"
      },
      {
        "cell": 1009010012,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 354,
        "value": 10,
        "name": "精神突進：命中率+10"
      },
      {
        "cell": 1009010013,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1009010014,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 354,
        "value": 2,
        "name": "精神突進：威力+2"
      },
      {
        "cell": 1009010015,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1009010016,
        "energy": 10,
        "orbs": 120,
        "x": 4,
        "y": 0,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式瞄準要害１",
        "effect": {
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
        "cell": 1009010017,
        "energy": 10,
        "orbs": 120,
        "x": 4,
        "y": -1,
        "z": -3,
        "moveLevel": 3,
        "moveId": 354,
        "kind": "passive",
        "name": "精神突進：招式後下次不消耗計量槽４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 354,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1009010018,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 354,
        "value": 2,
        "name": "精神突進：威力+2"
      },
      {
        "cell": 1009010019,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 1,
        "moveId": 354,
        "kind": "passive",
        "name": "精神突進：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 354,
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
        "cell": 1009010020,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1009010021,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 354,
        "value": 2,
        "name": "精神突進：威力+2"
      },
      {
        "cell": 1009010022,
        "energy": 7,
        "orbs": 84,
        "x": 4,
        "y": -3,
        "z": -1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 20,
        "name": "特防+20"
      },
      {
        "cell": 1009010023,
        "energy": 7,
        "orbs": 84,
        "x": 4,
        "y": -4,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009010024,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 20,
        "name": "防禦+20"
      },
      {
        "cell": 1009010025,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 428,
        "value": 2,
        "name": "意念頭錘：威力+2"
      },
      {
        "cell": 1009010026,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 1,
        "moveId": 322,
        "kind": "passive",
        "name": "宇宙力量：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 322,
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
        "cell": 1009010027,
        "energy": 2,
        "orbs": 24,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1009010028,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1009010029,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 3,
        "moveId": 105,
        "kind": "passive",
        "name": "自我再生：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 105,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 105,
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
        "cell": 1009010030,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 3,
        "moveId": 334,
        "kind": "passive",
        "name": "鐵壁：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 334,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009010031,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "moveId": 105,
        "kind": "passive",
        "name": "自我再生：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1009010032,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1009010033,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 1,
        "moveId": 105,
        "kind": "passive",
        "name": "自我再生：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 105,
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
        "cell": 1009010034,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1009010035,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 428,
        "value": 3,
        "name": "意念頭錘：威力+3"
      },
      {
        "cell": 1009010036,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "moveId": 104,
        "kind": "passive",
        "name": "影子分身：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 104,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009010037,
        "energy": 10,
        "orbs": 120,
        "x": -4,
        "y": 0,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "訓練家出招後特攻提升２階段９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1009010038,
        "energy": 10,
        "orbs": 120,
        "x": -4,
        "y": 1,
        "z": 3,
        "moveLevel": 2,
        "moveId": 104,
        "kind": "passive",
        "name": "影子分身：招式後速度提升Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 104,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1009010039,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 428,
        "value": 3,
        "name": "意念頭錘：威力+3"
      },
      {
        "cell": 1009010040,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 428,
        "value": 10,
        "name": "意念頭錘：命中率+10"
      },
      {
        "cell": 1009010041,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1009010042,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 428,
        "value": 3,
        "name": "意念頭錘：威力+3"
      },
      {
        "cell": 1009010043,
        "energy": 10,
        "orbs": 120,
        "x": -4,
        "y": 3,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "訓練家出招後擊中要害率提升２階段９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的擊中要害率２階段。"
      },
      {
        "cell": 1009010044,
        "energy": 5,
        "orbs": 60,
        "x": -4,
        "y": 4,
        "z": 0,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 89700,
        "value": 25,
        "name": "探求宇宙的石頭之精神突進：威力+25"
      },
      {
        "cell": 1009010045,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊妨害狀態對手時攻擊特攻↓９",
        "effect": {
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
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1009010046,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 428,
        "value": 3,
        "name": "意念頭錘：威力+3"
      },
      {
        "cell": 1009010047,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "moveId": 428,
        "kind": "passive",
        "name": "意念頭錘：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 428,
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
        "cell": 1009010048,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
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
        "cell": 1009010049,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "必中化",
        "effect": {
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1009010050,
        "energy": 10,
        "orbs": 120,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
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
        "cell": 1009010051,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -4,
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
        "cell": 1009010052,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "擊中要害無效",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1009010053,
        "energy": 10,
        "orbs": 120,
        "x": 4,
        "y": -2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "攻擊時特防下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      }
    ],
    "luckyExclusive": [
      {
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。",
        "key": "arcLucky16010305"
      },
      {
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
        ],
        "key": "arcLucky17085605"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "四個訓練家招式各會換成一種型態（遊戲表 MonsterVariation）：四個招式全部換掉，所以每場只能選一種；被動「上場時命中率提升１」「上場時下次計量槽消耗０」換成該型態的兩個被動，能力下降反轉、超覺醒被動和石盤照舊。型態的能力值倍率（例如攻擊形態攻擊和特攻 200%）乘在等級能力值＋潛力＋EX 體系＋裝備上，跟超級進化同一個位置；遊戲內沒有實測過。"
    ],
    "category": "pokefair"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
