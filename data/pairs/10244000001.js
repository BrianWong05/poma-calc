/* 赫普＆轟擂金剛猩 — 來源：brybry 遊戲資料表（trainerId 10244000001，2026-12-14 取得，首次推出 2024-12-10）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10244000001",
    "releaseDate": "2024-12-10",
    "name": "赫普＆轟擂金剛猩",
    "short": "赫普（轟擂金剛猩）",
    "mon": "轟擂金剛猩",
    "type": "grass",
    "weak": "fire",
    "role": "field",
    "exRole": "strikeP",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "草",
      "伽勒爾",
      "勁敵",
      "伽勒爾的冒險",
      "研究者"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "伽勒爾",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "伽勒爾的冒險",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "研究者",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        108,
        181,
        250,
        525,
        585,
        645,
        825
      ],
      "atk": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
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
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spe": [
        12,
        51,
        87,
        230,
        262,
        294,
        390
      ]
    },
    "moves": [
      {
        "id": 778,
        "name": "鼓擊",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 160,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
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
        "id": 6102,
        "name": "亂擂鼓擊",
        "desc": "【開放條件】我方隊伍使出１次拍組極巨化招式時【封印條件】使出此招式時即使對象為複數，招式的威力也不會降低。降低對手的速度１階段。",
        "group": "buddy",
        "type": "grass",
        "cat": "phys",
        "power": 300,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "lockedUntilTeamSync": "max",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          }
        ]
      },
      {
        "id": 12447,
        "name": "展現知識給你看！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。讓我方變成下次效果絕佳威力提升狀態。提高我方的下次物理招式威力增強３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "seNext",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "who": "allyTarget",
            "cat": "phys",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 114700,
      "name": "重視隊伍的和諧之草之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7025,
      "name": "極巨草原",
      "desc": "將場地變成青草場地。",
      "group": "max",
      "type": "grass",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "terrain",
          "type": "grass",
          "ex": false
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 與 moveDynamax3Id 都是此招式；第 2 招位置是「極巨防壁」（7039，在 otherMax；讓我方變成下次傷害防禦狀態，不影響輸出，效果未編碼）。"
    },
    "otherMax": [
      {
        "id": 7039,
        "name": "極巨防壁",
        "desc": "讓我方變成下次傷害防禦狀態。",
        "group": "max",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "ally1",
        "notes": "「讓我方變成下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
      }
    ],
    "passives": [
      {
        "id": 99021101,
        "name": "沉著溫和的默契",
        "desc": "上場時，會提高自己的攻擊６階段。上場時，會提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 3
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：18045906 上場時攻擊提升６、18041903 上場時擊中要害率提升３。"
      },
      {
        "id": 19053701,
        "name": "自身引發青草場地時場地變成伽勒爾鬥陣（物理）",
        "desc": "當自己使場地變成青草場地時，會讓我方場地變成伽勒爾鬥陣（物理）。",
        "triggers": [
          {
            "on": "selfSetTerrain",
            "if": {
              "k": "setField",
              "key": "grass"
            },
            "do": [
              {
                "op": "circle",
                "key": "galar_phys",
                "name": "伽勒爾鬥陣（物理）",
                "cat": "phys",
                "tag": "伽勒爾"
              }
            ]
          }
        ],
        "notes": "鬥陣等級由隊伍的伽勒爾標籤拍組數決定（引擎的 circle op）。"
      },
      {
        "id": 17078109,
        "name": "青草場地時攻擊時下次不消耗計量槽9",
        "desc": "當場地為青草場地且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "terrain",
              "type": "grass"
            },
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
    "saPassive": null,
    "grid": [
      {
        "cell": 1024400100,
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
        "cell": 1024400101,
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
        "cell": 1024400102,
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
        "cell": 1024400103,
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
        "cell": 1024400104,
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
        "cell": 1024400105,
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
        "cell": 1024400106,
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
        "cell": 1024400107,
        "x": 3,
        "y": -1,
        "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024400108,
        "x": 2,
        "y": 0,
        "z": -2,
        "name": "鼓擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 778,
        "value": 3
      },
      {
        "cell": 1024400109,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "鼓擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 778,
        "value": 3
      },
      {
        "cell": 1024400110,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "上場時速度下降Ｇ１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18040201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的速度１階段。"
      },
      {
        "cell": 1024400111,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "鼓擊：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 778,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 778,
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
        "cell": 1024400112,
        "x": 3,
        "y": 0,
        "z": -3,
        "name": "鼓擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 778,
        "value": 3
      },
      {
        "cell": 1024400113,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "對手速度下降時威力提升3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13017403,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatDown",
                "stat": "spe"
              }
            }
          ],
          "notes": "對手速度降低時招式威力 +30%（等級 3，每階 10%；通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手的速度降低時，會提高自己的招式的威力。"
      },
      {
        "cell": 1024400114,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "攻擊+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1024400115,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024400116,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024400117,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024400118,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024400119,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "亂擂鼓擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6102,
        "value": 2
      },
      {
        "cell": 1024400120,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "亂擂鼓擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6102,
        "value": 2
      },
      {
        "cell": 1024400121,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "亂擂鼓擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6102,
        "value": 2
      },
      {
        "cell": 1024400122,
        "x": -2,
        "y": -3,
        "z": 5,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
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
        "cell": 1024400123,
        "x": -1,
        "y": -4,
        "z": 5,
        "name": "拍組極巨化招式後場地招式計量槽加速",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 19029001,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1024400124,
        "x": -3,
        "y": -3,
        "z": 6,
        "name": "拍組極巨化招式後計數加速2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15011702,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1024400125,
        "x": -2,
        "y": -4,
        "z": 6,
        "name": "極巨草原：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7025,
        "value": 100
      },
      {
        "cell": 1024400126,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024400127,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024400128,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024400129,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024400130,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "亂擂鼓擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6102,
        "value": 2
      },
      {
        "cell": 1024400131,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "亂擂鼓擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6102,
        "value": 2
      },
      {
        "cell": 1024400132,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "青草場地時招式計量槽加速2",
        "energy": 8,
        "orbs": 96,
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
        "cell": 1024400133,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "青草場地：招式後招式計量槽增加4",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 580,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 580,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024400134,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "青草場地時攻擊招式威力↓2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13021402,
          "notes": "青草場地時減輕我方受到招式攻擊時的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1024400135,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "青草場地時異常無效",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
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
        "cell": 1024400136,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "青草場地時拍組招式威力提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16016909,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當場地為青草場地時，會提高拍組招式的威力。"
      },
      {
        "cell": 1024400137,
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
        "cell": 1024400138,
        "x": -3,
        "y": 2,
        "z": 1,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1024400139,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "鼓擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 778,
        "value": 3
      },
      {
        "cell": 1024400140,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "鼓擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 778,
        "value": 3
      },
      {
        "cell": 1024400141,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "攻擊時速度下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18049709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1024400142,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1024400143,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "展現知識給你看！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12447,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12447,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12447,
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
        "cell": 1024400144,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "展現知識給你看！：我方中招後賦予拍組招式增強(４)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12447,
        "effect": {
          "id": 17078509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12447,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "sync",
                  "n": 4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次拍組招式威力增強４階段。"
      },
      {
        "cell": 1024400145,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "拍組招式後下次效果絕佳威力提升9",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17048509,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1024400146,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "重視隊伍的和諧之 草之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 114700,
        "value": 25
      },
      {
        "cell": 1024400147,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "重視隊伍的和諧之 草之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 114700,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12012502",
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速2",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000529，PotentialLot 707008，三選一之一）。「只有在天氣、場地或領域變化時」依官方日文「変化しているときだけ」指場上有天氣、場地或領域的期間（anyField）。"
      },
      {
        "key": "ex16030702",
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ2",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000529，PotentialLot 707008，三選一之一）。等級 2 → 我方全體拍組招式威力 +20%（通用規則：等級 × 10%），這是推測；「只有在天氣、場地或領域變化時」依官方日文「変化しているときだけ」指場上有天氣、場地或領域的期間（anyField）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 輔助型（Trainer.role 5＝場地型）、EX體系 物理攻擊型（PoMaTools meta.role 5、exRole 0）。首次推出日期 2024-12-10 取自 PoMaTools 的 _startDate（1733810400000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "極巨化：MonsterVariation form 4（moveDynamax1Id 與 moveDynamax3Id 為「極巨草原」7025，第 2 招為「極巨防壁」7039）；引擎把極巨化當成每場一次的單一行動，兩招都可以選：max 是極巨草原（把場地變成青草場地），極巨防壁在 otherMax；極巨防壁（讓我方變成下次傷害防禦狀態）不影響輸出，效果未編碼。",
      "「亂擂鼓擊」（同步招式）開放條件「我方隊伍使出１次拍組極巨化招式時」、封印條件「使出此招式時」以 lockedUntilTeamSync: 'max' 表示。威力 300 為資料表原始值，說明的「即使對象為複數，威力也不會降低」編成 noSpread。",
      "「展現知識給你看！」的各效果依官方文本字面對象：我方＝被選為對象的拍組（效果絕佳威力提升狀態、下次物理招式威力增強 +3），發動拍組招式所需行動數 −1 套用於我方隊伍。石盤「我方中招後賦予拍組招式增強４」編成使用此招後，被選為對象的拍組下次拍組招式威力增強 +4。",
      "「自身引發青草場地時場地變成伽勒爾鬥陣（物理）」編成 selfSetTerrain 觸發 galar_phys 鬥陣；鬥陣的持續時間沒有延長。「青草場地」招式與極巨草原都會把場地變成青草場地並觸發此被動。",
      "「青草場地時攻擊時下次不消耗計量槽」文字沒有機率，當作 100%（只在寶可夢招式攻擊成功時）。",
      "「對手速度下降時威力提升３」依通用規則等級 × 10%（+30%，只算寶可夢招式）；「青草場地時拍組招式威力提升９」依等級 9 × 10%（+90%）；專屬幸運技能「天氣場地領域變化時…」兩項依官方日文「変化しているときだけ」以 anyField（場上有天氣、場地或領域的期間）表示。",
      "石盤「極巨草原：威力+100」編在極巨化招式上（kind power，moveId 7025）；「拍組極巨化招式後場地招式計量槽加速」「拍組極巨化招式後計數加速２」編成 afterMax 觸發。",
      "「青草場地：招式後招式計量槽增加」機率 50%、「鼓擊：招式後招式計量槽增加」機率 40%、「展現知識給你看！：招式次數回復」機率 30%，依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "石盤未編碼的格子：青草場地時減輕受到招式攻擊時的傷害，不影響輸出或引擎沒有對應效果。",
      "專屬幸運技能：PotentialItem 以 trainerId 只查得一種（三選一的塔專用潛能餅乾，PotentialLot 707008：天氣場地領域變化時計量槽加速２／擊中要害時威力提升３／天氣場地領域變化時拍組招式↑Ｇ２）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。沒有拍組專用潛能餅乾。",
      "沒有超級進化、太晶化或拍組招式後形態轉換。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
