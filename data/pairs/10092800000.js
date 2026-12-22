/* 艾莉絲（冠軍）＆三首惡龍 — 來源：brybry 遊戲資料表（trainerId 10092800000，2026-12-14 取得，首次推出 2021-03-18）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10092800000",
    "releaseDate": "2021-03-18",
    "name": "艾莉絲（冠軍）＆三首惡龍",
    "short": "艾莉絲（冠軍）",
    "mon": "三首惡龍",
    "type": "dragon",
    "weak": "fairy",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "龍",
      "合眾",
      "冠軍",
      "漣漪鎮"
    ],
    "themeSkills": [
      {"tag": "龍", "type": "dragon", "hp": 24, "atk": 24},
      {"tag": "合眾", "hp": 7, "atk": 4},
      {"tag": "冠軍", "hp": 7, "atk": 4},
      {"tag": "漣漪鎮", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        128,
        201,
        270,
        545,
        605,
        665,
        845
      ],
      "atk": [
        11,
        66,
        117,
        326,
        370,
        414,
        546
      ],
      "def": [
        7,
        33,
        57,
        156,
        176,
        196,
        256
      ],
      "spa": [
        11,
        66,
        117,
        326,
        370,
        414,
        546
      ],
      "spd": [
        7,
        33,
        57,
        156,
        176,
        196,
        256
      ],
      "spe": [
        10,
        48,
        84,
        227,
        255,
        283,
        367
      ]
    },
    "moves": [
      {
        "id": 784,
        "name": "廣域破壞",
        "desc": "降低對手的攻擊１階段。",
        "group": "move",
        "type": "dragon",
        "cat": "phys",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          }
        ],
        "notes": "照招式說明填降低１階段；被動「能力下降效果２倍」由引擎加倍，實際降低 2 階段。"
      },
      {
        "id": 555,
        "name": "大聲咆哮",
        "desc": "降低對手的特攻１階段。",
        "group": "move",
        "type": "dark",
        "cat": "spec",
        "power": 39,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1
          }
        ],
        "notes": "照招式說明填降低１階段；被動「能力下降效果２倍」由引擎加倍，實際降低 2 階段。"
      },
      {
        "id": 407,
        "name": "龍之俯衝",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dragon",
        "cat": "phys",
        "power": 130,
        "acc": 75,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "flinch",
            "chance": 0.2
          }
        ],
        "notes": "20% 畏縮：機率依進階設定「有機率的追加效果」處理（預設當作沒發生）。"
      },
      {
        "id": 10928,
        "name": "我要打贏你！",
        "desc": "讓我方場地變成招式計量槽加速狀態。自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊２階段。提高自己的擊中要害率１階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyField",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 83200,
      "name": "全心全力之龍之俯衝",
      "desc": "對手的能力降低得越多，威力就越大。",
      "group": "sync",
      "type": "dragon",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "enemy",
      "notes": "「對手的能力降低得越多，威力就越大」遊戲資料沒有倍率數字，依 Pasionavi 和 ScipocketEX，目標能力降幅合計每階 +120% ÷ 18，18 階達到 ×2.2。"
    },
    "max": null,
    "passives": [
      {
        "id": 13030101,
        "name": "必中化",
        "desc": "招式必定會命中。",
        "sureHit": true
      },
      {
        "id": 13014201,
        "name": "依對手能力降幅威力↑",
        "desc": "對手的能力降低得越多，自己的招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "perTotalStage": 0.025714285714285717,
            "cap": 1.08,
            "target": "enemy"
          }
        ],
        "notes": "「對手的能力降低得越多，自己的招式的威力就提高得越多」遊戲資料沒有倍率數字。依 Pasionavi，對手七項能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）的降幅合計，每階 +108% ÷ 42，最多 +108%；上升的不算。PoMaTools 同一個被動的表是每階 2.6%（捨去小數）、最多 +110%，最多差 1 個百分點。"
      },
      {
        "id": 18092401,
        "name": "能力下降效果２倍",
        "desc": "降低對手的能力時，降低階段會變成２倍。",
        "doublesFoeDrops": true,
        "notes": "說明沒有限定「招式的追加效果」（另一個被動 22010701 才有這個限定），所以招式、石盤被動和幸運技能造成的降低都加倍。"
      }
    ],
    "saPassive": {
      "id": 32012301,
      "name": "了解龍之心的女孩",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。首次使出拍組招式時，會提高自己的下次物理招式威力增強３階段。",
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
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            },
            {
              "op": "upNext",
              "who": "self",
              "cat": "phys",
              "n": 3
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１、17074303 首次拍組招式後物理增強３。"
    },
    "grid": [
      {
        "cell": 1009280000,
        "x": 1,
        "y": 0,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009280001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009280002,
        "x": 0,
        "y": -1,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009280003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009280004,
        "x": -1,
        "y": 1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009280005,
        "x": 0,
        "y": 1,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009280006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009280007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009280008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009280009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009280010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "龍之俯衝：威力+3",
        "kind": "power",
        "moveId": 407,
        "value": 3
      },
      {
        "cell": 1009280011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "龍之俯衝：威力+3",
        "kind": "power",
        "moveId": 407,
        "value": 3
      },
      {
        "cell": 1009280012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "龍之俯衝：威力+3",
        "kind": "power",
        "moveId": 407,
        "value": 3
      },
      {
        "cell": 1009280013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "龍之俯衝：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 407,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 407,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009280014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1009280015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "龍之俯衝：威力+3",
        "kind": "power",
        "moveId": 407,
        "value": 3
      },
      {
        "cell": 1009280016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "龍之俯衝：攻擊時速度下降６",
        "kind": "passive",
        "moveId": 407,
        "effect": {
          "id": 18049706,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 407,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1,
                  "chance": 0.7
                }
              ]
            }
          ],
          "notes": "70% 機率，依「有機率的追加效果」設定。降低的階段會因「能力下降效果２倍」加倍。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有７０％的機率會降低對手的速度１階段。"
      },
      {
        "cell": 1009280017,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009280018,
        "x": -3,
        "y": 1,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "廣域破壞：威力+4",
        "kind": "power",
        "moveId": 784,
        "value": 4
      },
      {
        "cell": 1009280019,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "廣域破壞：威力+4",
        "kind": "power",
        "moveId": 784,
        "value": 4
      },
      {
        "cell": 1009280020,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "廣域破壞：威力+4",
        "kind": "power",
        "moveId": 784,
        "value": 4
      },
      {
        "cell": 1009280021,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "廣域破壞：威力+4",
        "kind": "power",
        "moveId": 784,
        "value": 4
      },
      {
        "cell": 1009280022,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "廣域破壞：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 784,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 784,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009280023,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "廣域破壞：威力+4",
        "kind": "power",
        "moveId": 784,
        "value": 4
      },
      {
        "cell": 1009280024,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1009280025,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手攻擊降幅拍組招式↑",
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
        "cell": 1009280026,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009280027,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "大聲咆哮：威力+4",
        "kind": "power",
        "moveId": 555,
        "value": 4
      },
      {
        "cell": 1009280028,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009280029,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "廣域破壞：威力+4",
        "kind": "power",
        "moveId": 784,
        "value": 4
      },
      {
        "cell": 1009280030,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "大聲咆哮：威力+4",
        "kind": "power",
        "moveId": 555,
        "value": 4
      },
      {
        "cell": 1009280031,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "我要打贏你！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10928,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10928,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10928,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009280032,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "廣域破壞：擊中要害時威力提升１",
        "kind": "passive",
        "moveId": 784,
        "effect": {
          "id": 13010601,
          "power": [
            {
              "scope": "move",
              "moveId": 784,
              "value": 0.1,
              "cond": "crit"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1009280033,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "被攻擊時攻擊提升３",
        "kind": "passive",
        "effect": {
          "id": 18048203,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有４０％的機率會提高自己的攻擊１階段。"
      },
      {
        "cell": 1009280034,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "我要打贏你！：招式後特攻提升Ｇ１",
        "kind": "passive",
        "moveId": 10928,
        "effect": {
          "id": 18048601,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10928,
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
        "cell": 1009280035,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009280036,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009280037,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009280038,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "大聲咆哮：威力+4",
        "kind": "power",
        "moveId": 555,
        "value": 4
      },
      {
        "cell": 1009280039,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "大聲咆哮：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 555,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 555,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009280040,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 4,
        "orbs": 48,
        "name": "大聲咆哮：威力+4",
        "kind": "power",
        "moveId": 555,
        "value": 4
      },
      {
        "cell": 1009280041,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "大聲咆哮：威力+4",
        "kind": "power",
        "moveId": 555,
        "value": 4
      },
      {
        "cell": 1009280042,
        "x": -2,
        "y": 5,
        "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "大聲咆哮：威力+4",
        "kind": "power",
        "moveId": 555,
        "value": 4
      },
      {
        "cell": 1009280043,
        "x": -3,
        "y": 6,
        "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "大聲咆哮：效果絕佳時威力提升２",
        "kind": "passive",
        "moveId": 555,
        "effect": {
          "id": 13010402,
          "power": [
            {
              "scope": "move",
              "moveId": 555,
              "value": 0.2,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1009280044,
        "x": -1,
        "y": 5,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特攻降幅拍組招式威力↑",
        "kind": "passive",
        "effect": {
          "id": 16012801,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16012801），對手特攻 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1009280045,
        "x": -2,
        "y": 6,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "地面屬性防守",
        "kind": "passive",
        "effect": {
          "id": 24010901,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到地面屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1009280046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "全心全力之龍之俯衝：威力+25",
        "kind": "power",
        "moveId": 83200,
        "value": 25
      },
      {
        "cell": 1009280047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "全心全力之龍之俯衝：威力+25",
        "kind": "power",
        "moveId": 83200,
        "value": 25
      },
      {
        "cell": 1009280048,
        "x": 0,
        "y": 2,
        "z": -2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "防禦下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1009280049,
        "x": 0,
        "y": 4,
        "z": -4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "name": "龍之俯衝：妨害機率提升２",
        "kind": "passive",
        "moveId": 407,
        "effect": {
          "id": 22010202,
          "moveId": 407,
          "statusChanceMultiplier": 3,
          "statusFamily": "interference",
          "notes": "妨害機率提升２：資料表沒有給倍率，沿用本專案其他拍組石盤既有的「階級＋1」約定（２階 ×３，龍之俯衝的畏縮 20% 變 60%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1009280050,
        "x": 0,
        "y": 5,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "拍組招式瞄準要害１",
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
        "cell": 1009280051,
        "x": 0,
        "y": -2,
        "z": 2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "特防下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1009280052,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "上場時能力下降Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18112301,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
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
        "desc": "上場時，會降低對手全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1009280053,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "我要打贏你！：招式後攻擊２擊中要害率１↑９",
        "kind": "passive",
        "moveId": 10928,
        "effect": {
          "id": 18103609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10928,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，將會發揮下列所有效果。提高自己的攻擊２階段。提高自己的擊中要害率１階段。"
      }
    ],
    "luckyExclusive": [
      {
        "id": 18116902,
        "name": "首次上場時攻擊下降Ｇ２",
        "desc": "首次上場時，會降低對手全體拍組的攻擊２階段。",
        "key": "ex18116902",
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
        ],
        "notes": "專屬幸運技能（PotentialItem 540000000050，PotentialLot 60066）。降低對手全體拍組的攻擊２階段，因「能力下降效果２倍」變成 4 階段。"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "key": "ex16010305",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運技能（PotentialItem 540000000295，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "key": "ex17085605",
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
        "notes": "專屬幸運技能（PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類：Trainer exclusivity 2，category pokefair（群星）。體系以 PoMaTools 為準：role 3（tech）、exRole 4（sprint）、rarity 5；Trainer 表沒有 EX 欄位。",
      "寶可夢是三首惡龍，單一形態，沒有超級進化、極巨化或太晶化。",
      "被動「能力下降效果２倍」常駐：各效果都照說明填原本的階數，由引擎加倍（招式、石盤被動、幸運技能都算）。",
      "「依對手能力降幅威力↑」（寶可夢招式）依對手七項能力的降幅合計，每階 +108% ÷ 42，最多 +108%；全心全力之龍之俯衝「對手的能力降低得越多，威力就越大」用 syncByTotalStages 表示（每階 +6.67%，最多 ×2.2）。石盤「依對手攻擊降幅拍組招式↑」「依對手特攻降幅拍組招式威力↑」依官方效果資料 16011501、16012801 逐階計算。",
      "被動「必中化」讓招式必定會命中（sureHit）；龍之俯衝命中率 75% 因此視為必中。",
      "石盤「招式後招式計量槽增加」「招式後招式次數回復」「攻擊時速度下降」等機率類被動依進階設定「有機率的追加效果」處理（預設當作沒發生）；妨害機率提升２沿用「階級＋1」約定（×３）。訓練家招式上的石盤被動依規則用 afterTrainer 加 moveId。",
      "專屬幸運技能：PotentialLot 60066（首次上場時攻擊下降Ｇ２）和 707006 三選一（擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５）；擊中要害時威力提升３是通用幸運技能，依其他拍組慣例不列入專屬清單。",
      "未模擬：地面屬性防守（只影響我方受到的傷害）。防禦／特防下降無效用引擎的 statImmune 表示。「上場時能力下降Ｇ１」（隨機一種能力下降）依「隨機抽選的效果」設定（預設當作沒發生）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
