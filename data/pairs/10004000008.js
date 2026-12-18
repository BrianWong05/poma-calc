/* 鬥子＆葉伊布 — 來源：brybry 遊戲資料表（trainerId 10004000008，2026-12-14 取得，首次推出 2024-11-21）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10004000008",
    "releaseDate": "2024-11-21",
    "name": "鬥子＆葉伊布",
    "short": "鬥子（葉伊布）",
    "mon": "葉伊布",
    "type": "grass",
    "weak": "fire",
    "role": "tech",
    "exRole": "support",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "草",
      "合眾",
      "主角",
      "合眾的冒險",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 24,
        "type": "grass",
        "atk": 24
      },
      {
        "tag": "合眾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "合眾的冒險",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "鬥志昂揚",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        94,
        168,
        240,
        515,
        575,
        635,
        815
      ],
      "atk": [
        23,
        75,
        123,
        310,
        350,
        390,
        510
      ],
      "def": [
        14,
        36,
        57,
        134,
        150,
        166,
        214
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
        12,
        32,
        50,
        127,
        143,
        159,
        207
      ],
      "spe": [
        14,
        58,
        100,
        265,
        301,
        337,
        445
      ]
    },
    "moves": [
      {
        "id": 75,
        "name": "飛葉快刀",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 43,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "critStage": 1
      },
      {
        "id": 235,
        "name": "光合作用",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的５０％。當天氣為日照強烈時，回復約６０％。當天氣為下雨、冰雹或沙暴時，回復約４０％。",
        "group": "move",
        "type": "grass",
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
        "notes": "回復約 50％（日照強烈 60％、下雨／冰雹／沙暴 40％）的 HP，用 healMaxHp 加天氣條件表示。"
      },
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
        "id": 10047,
        "name": "越來越熱血囉！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的擊中要害率３階段。提高我方全體拍組的攻擊２階段。提高我方全體拍組的下次物理招式威力增強２階段。降低自己的速度２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": -2
          }
        ]
      }
    ],
    "sync": {
      "id": 112600,
      "name": "沐浴陽光茁壯鬥志之草之衝擊",
      "desc": "對手的防禦降低得越多，威力就越大。",
      "group": "sync",
      "type": "grass",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "def"
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 19020201,
        "name": "拍組招式後變成青草場地",
        "desc": "使出拍組招式後，會將場地變成青草場地。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "terrain",
                "type": "grass",
                "ex": false
              }
            ]
          }
        ]
      },
      {
        "id": 17014201,
        "name": "青草場地時異常狀態妨害無效Ｇ",
        "desc": "當場地為青草場地時，我方全體拍組不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。",
        "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"],
        "immuneIf": { "k": "terrain", "type": "grass" }
      },
      {
        "id": 18117909,
        "name": "對手中寶可夢招式及拍組招式後防禦下降9",
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的防禦１階段。在使出以對手為對象的拍組招式後，會降低對手的防禦１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -1
              }
            ]
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000400800,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000400801,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000400802,
        "x": 0,
        "y": -1,
        "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000400803,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000400804,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000400805,
        "x": 0,
        "y": 1,
        "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000400806,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000400807,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000400808,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000400809,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1000400810,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1000400811,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "飛葉快刀：命中率+5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 75,
        "value": 5
      },
      {
        "cell": 1000400812,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1000400813,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "光合作用：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 235,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 235,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 2 → 40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000400814,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "寶可夢使出變化招式時賦予物理增強(２)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17065009,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "寶可夢每次使出變化招式（光合作用）都會發動；「首次使出變化招式」的另一格是 17100502，兩者分開計算。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1000400815,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "光合作用：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 235,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 235,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 235,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000400816,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "光合作用：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 235,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1000400817,
        "x": -2,
        "y": 1,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000400818,
        "x": -3,
        "y": 1,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000400819,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000400820,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1000400821,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1000400822,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "飛葉快刀：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 75,
        "value": 4
      },
      {
        "cell": 1000400823,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "飛葉快刀：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 75,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 75,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 2 → 40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000400824,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "對手中寶可夢招式及拍組招式後防禦下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18117909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            },
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的防禦１階段。在使出以對手為對象的拍組招式後，會降低對手的防禦１階段。"
      },
      {
        "cell": 1000400825,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "上場時攻擊提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1000400826,
        "x": 2,
        "y": -1,
        "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000400827,
        "x": 3,
        "y": -2,
        "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000400828,
        "x": 2,
        "y": -2,
        "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000400829,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "青草滑梯：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 803,
        "value": 3
      },
      {
        "cell": 1000400830,
        "x": 3,
        "y": -3,
        "z": 0,
        "name": "青草滑梯：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 803,
        "value": 3
      },
      {
        "cell": 1000400831,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "青草場地時ＨＰ回復1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17048901,
          "notes": "青草場地時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1000400832,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "青草場地時威力提升5",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13018505,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；文字只寫「招式」，只算寶可夢招式。"
        },
        "encoded": true,
        "desc": "當場地為青草場地時，會提高招式的威力。"
      },
      {
        "cell": 1000400833,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "青草場地時招式計量槽加速2",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ],
          "notes": "青草場地時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1000400834,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "對手中寶可夢招式及拍組招式後攻擊↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18104209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            },
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的攻擊１階段。在使出以對手為對象的拍組招式後，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1000400835,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000400836,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000400837,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000400838,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000400839,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "青草滑梯：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 803,
        "value": 3
      },
      {
        "cell": 1000400840,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "青草滑梯：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 803,
        "value": 3
      },
      {
        "cell": 1000400841,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "青草滑梯：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 803,
        "value": 3
      },
      {
        "cell": 1000400842,
        "x": -2,
        "y": 5,
        "z": -3,
        "name": "青草滑梯：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
          "notes": "等級 2 → 40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000400843,
        "x": -3,
        "y": 6,
        "z": -3,
        "name": "越來越熱血囉！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10047,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10047,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10047,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000400844,
        "x": -1,
        "y": 5,
        "z": -4,
        "name": "首次拍組招式後計數加速1",
        "energy": 10,
        "orbs": 120,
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
        "cell": 1000400845,
        "x": -2,
        "y": 6,
        "z": -4,
        "name": "依對手防禦降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012201,
          "power": [
            {
              "scope": "sync",
              "stat": "def",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對這類被動既有的編碼：每降低 1 階對手防禦，拍組招式威力 +16.7%，最多 +100%。"
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1000400846,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "沐浴陽光茁壯鬥志之 草之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112600,
        "value": 25
      },
      {
        "cell": 1000400847,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "沐浴陽光茁壯鬥志之 草之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112600,
        "value": 25
      },
      {
        "cell": 1000400848,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1000400849,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "攻擊時能力下降９",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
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
        "cell": 1000400850,
        "x": -3,
        "y": 2,
        "z": 1,
        "name": "首次上場時計數加速１",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010101,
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
        "cell": 1000400851,
        "x": 2,
        "y": 0,
        "z": -2,
        "name": "特防+20",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1000400852,
        "x": 3,
        "y": 0,
        "z": -3,
        "name": "寶可夢首次使出變化招式時物理／特殊增強Ｇ2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17100502,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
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
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1000400853,
        "x": 3,
        "y": -1,
        "z": -2,
        "name": "首次上場時變成青草場地",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19029801,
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
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會將場地變成青草場地。"
      }
    ],
    "luckyExclusive": [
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
        "notes": "塔專用潛能餅乾１（itemId 540000000522，PotentialLot 707006，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000522，PotentialLot 707006，三選一之一）。"
      },
      {
        "key": "ex17090701",
        "id": 17090701,
        "name": "首次拍組招式後草屬性抵抗↓Ｇ1",
        "desc": "首次使出拍組招式時，會降低對手全體拍組的草屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "type": "grass",
                "who": "opps",
                "n": -1
              }
            ]
          }
        ],
        "notes": "拍組專用潛能餅乾（itemId 540000000612，PotentialLot 710007）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 技術型、EX體系 輔助型（PoMaTools meta.role 3、exRole 2）。首次推出日期 2024-11-21 取自 PoMaTools 的 _startDate（1732168800000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "拍組招式「沐浴陽光茁壯鬥志之草之衝擊」的「對手的防禦降低得越多，威力就越大」依引擎既有的 powerByTargetDrops 計算（降滿 6 階 ×2）。",
      "「越來越熱血囉！」的各效果依官方文本字面對象：自己＝使用此招的拍組（發動拍組招式所需行動數 −1、擊中要害率 +3、速度 −2），我方全體拍組＝攻擊 +2、下次物理招式威力增強 +2。",
      "「拍組招式後變成青草場地」「首次上場時變成青草場地」編成 terrain grass（引擎 terrain op）；青草場地延長時間沒有寫在文字裡，未編碼。",
      "「依對手防禦降幅拍組招式↑」「青草場地時威力提升５」遊戲資料沒有倍率數字：前者依引擎對這類被動既有的估算（每階 +16.7%、最多 +100%），後者依通用規則階級 × 10%（+50%，只算寶可夢招式）。",
      "「對手中寶可夢招式及拍組招式後防禦／攻擊下降９」：這組拍組沒有以對手為對象的變化招式，所以只編 afterAttackHit（攻擊招式）與 afterSync（拍組招式）。",
      "青草場地時每次行動後回復 HP、光合作用的 HP 回復量增加不影響輸出，未編碼，石盤保留原始說明。「青草滑梯」的「青草場地時不消耗計量槽」用招式的 freeIf 編碼。",
      "石盤「光合作用／飛葉快刀／青草滑梯：招式後招式計量槽增加」機率 40%、「招式次數回復」機率 30%，依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得兩種（三選一的塔專用潛能餅乾，PotentialLot 707006：擊中要害時威力提升３／拍組招式效果絕佳時威力↑５／首次上場時拍組招式增強５；拍組專用潛能餅乾，PotentialLot 710007：首次拍組招式後草屬性抵抗↓Ｇ１）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
