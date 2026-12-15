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
          }
        ],
        "notes": "招式和被動技能的變化未模擬（見拍組備註）；資料表沒有寫使用次數，當作不限次數。"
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
          }
        ]
      }
    ],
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
        "notes": "對手造成的能力降低由引擎的 reverseStatDrop 改成等量提高。"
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
              "on": "afterMove",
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
      "四種型態的能力值、招式替換及型態被動尚未模擬。"
    ],
    "category": "pokefair"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
