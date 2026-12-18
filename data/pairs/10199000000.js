/* 黃瓜香＆斗笠菇 — 來源：brybry 遊戲資料表（trainerId 10199000000，2026-12-14 取得，首次推出 2024-07-16）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10199000000",
    "releaseDate": "2024-07-16",
    "name": "黃瓜香＆斗笠菇",
    "short": "黃瓜香",
    "mon": "斗笠菇",
    "type": "grass",
    "weak": "flying",
    "role": "sprint",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "field",
    "tags": [
      "草",
      "豐緣",
      "對戰設施的強者",
      "鍛鍊精壯的身體",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "草", "type": "grass", "atk": 24, "spe": 24},
      {"tag": "豐緣", "atk": 4, "spe": 7},
      {"tag": "對戰設施的強者", "atk": 4, "spe": 7},
      {"tag": "鍛鍊精壯的身體", "atk": 5, "spe": 8},
      {"tag": "鬥志昂揚", "atk": 5, "spe": 8}
    ],
    "stats": {
      "hp": [
        98,
        173,
        245,
        531,
        591,
        651,
        831
      ],
      "atk": [
        14,
        74,
        131,
        362,
        410,
        458,
        602
      ],
      "def": [
        8,
        31,
        52,
        140,
        156,
        172,
        220
      ],
      "spa": [
        10,
        49,
        85,
        228,
        260,
        292,
        388
      ],
      "spd": [
        8,
        31,
        52,
        140,
        156,
        172,
        220
      ],
      "spe": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ]
    },
    "moves": [
      {
        "id": 331,
        "name": "種子機關槍",
        "desc": "連續攻擊對手２～５次。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 15,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hitRange": [2, 5],
        "notes": "連續攻擊對手２～５次（隨機），以 hitRange 表示：傷害用平均 3.5 次（PasioNavi 在 2～5 次之間平均抽）；開了石盤「連續招式次數３次以上化」時是 3～5 次，平均 4 次。"
      },
      {
        "id": 147,
        "name": "蘑菇孢子",
        "desc": "讓對手陷入睡眠狀態。",
        "group": "move",
        "type": "grass",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "sleep"
          }
        ],
        "notes": "睡眠沒有額外機率（命中率 100%）。變化招式的效果放 onUse。"
      },
      {
        "id": 6068,
        "name": "昏睡蘑菇孢子",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時招式必定會命中。降低對手全體拍組的速度３階段。讓對手全體拍組陷入睡眠狀態。自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的速度３階段。",
        "group": "buddy",
        "type": "grass",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "lockedUntilOwnMove": true,
        "onUse": [
          {
            "op": "stat",
            "who": "opps",
            "stat": "spe",
            "n": -3
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "sleep"
          },
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 3
          }
        ],
        "notes": "開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示（訓練家招式也算）。"
      },
      {
        "id": 11990,
        "name": "做好覺悟吧！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊４階段。提高自己的擊中要害率３階段。",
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
    ],
    "sync": {
      "id": 108100,
      "name": "將心技體鍛鍊到極致的大將之草之衝擊",
      "desc": "自己的速度提高得越多，威力就越大。",
      "group": "sync",
      "type": "grass",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerBySpeedStage": true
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
      "onUse": [
        {
          "op": "terrain",
          "type": "grass",
          "ex": false
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「極巨草原」（草、物理，7025，將場地變成青草場地）、moveDynamax2Id 和 moveDynamax3Id 都是「極巨防壁」（一般、變化，7039，讓我方變成下次傷害防禦狀態），第 4 招沒有對應的極巨化招式。max 取第 1 招、和拍組同屬性的極巨草原，極巨防壁在 otherMax；極巨防壁的效果未編碼（只影響我方生存）。"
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
        "id": 17066501,
        "name": "拍組極巨化招式後下次不消耗計量槽Ｇ",
        "desc": "使出拍組極巨化招式後，會讓我方全體拍組變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterMax",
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
        "id": 18109409,
        "name": "寶可夢使出變化招式時能力提升９",
        "desc": "在寶可夢使出變化招式時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": 1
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
        ],
        "notes": "青草場地時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
      }
    ],
    "saPassive": {
      "id": 32018601,
      "name": "競技場主將的裁定",
      "desc": "當攻擊對象陷入睡眠狀態時，會提高我方全體拍組的招式的威力。當場地為青草場地時，會減輕我方受到招式攻擊時的傷害。在訓練家首次使出招式時，會將場地變成青草場地。",
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "targetStatusKind",
            "kind": "sleep"
          }
        }
      ],
      "triggers": [
        {
          "on": "afterTrainer",
          "firstForTrigger": true,
          "do": [
            {
              "op": "terrain",
              "type": "grass",
              "ex": false
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：13082202 對手睡眠時威力↑Ｇ２（遊戲資料沒有倍率數字，依通用規則等級 × 10% ＝ 我方全體拍組的招式 +20%，估算值）、13023902 青草場地時攻擊招式↓Ｇ２（減輕我方受到的傷害，不影響輸出，未編碼）、19053301 首次訓練家招式後變成青草場地。"
    },
    "grid": [
      {
        "cell": 1019900000,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019900001,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1019900002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019900003,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1019900004,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019900005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019900006,
        "x": 0, "y": 2, "z": -2,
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
        "cell": 1019900007,
        "x": 0, "y": 4, "z": -4,
        "name": "青草場地時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 19027403,
          "extends": [
            {
              "field": "terrain",
              "key": "grass",
              "sec": 30
            }
          ],
          "notes": "青草場地的持續時間延長 ３ × 10 秒 = 30 秒（沿用其他拍組檔的寫法）。"
        },
        "encoded": true,
        "desc": "場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。"
      },
      {
        "cell": 1019900008,
        "x": 1, "y": 3, "z": -4,
        "name": "命中時能力下降４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18102204,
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
                  "n": -1,
                  "chance": 0.5
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 331,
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
                  "n": -1,
                  "chance": 0.5,
                  "times": 2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。50% 機率依「有機率的追加效果」設定。連續攻擊的招式（種子機關槍）每次命中都會發動，另外加一個觸發補上多出來的次數。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有５０％的機率會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有５０％的機率會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1019900009,
        "x": 0, "y": -2, "z": 2,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1019900010,
        "x": 0, "y": -4, "z": 4,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
        "cell": 1019900011,
        "x": -1, "y": -3, "z": 4,
        "name": "連續招式次數３次以上化",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 13030401,
          "minHits": { "moveId": 331, "n": 3 },
          "notes": "連續招式次數３次以上化：以 minHits 表示，種子機關槍從 2～5 次變成 3～5 次，傷害改用平均 4 次。"
        },
        "encoded": true,
        "desc": "當自己使出有連續效果的招式且招式成功時，連續攻擊的次數會達到３次以上。"
      },
      {
        "cell": 1019900012,
        "x": 2, "y": -1, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1019900013,
        "x": 3, "y": -1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019900014,
        "x": 2, "y": 0, "z": -2,
        "name": "種子機關槍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1019900015,
        "x": 1, "y": 1, "z": -2,
        "name": "種子機關槍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1019900016,
        "x": 3, "y": 0, "z": -3,
        "name": "種子機關槍：威力+1",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1019900017,
        "x": 2, "y": 1, "z": -3,
        "name": "對手睡眠時威力提升３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13012603,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "sleep"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入睡眠狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1019900018,
        "x": 1, "y": 2, "z": -3,
        "name": "蘑菇孢子：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 147,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 147,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019900019,
        "x": 3, "y": 1, "z": -4,
        "name": "命中時招式計量槽增加４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12021904,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 331,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                },
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。種子機關槍每次命中各擲一次，固定以 3 次命中計（一般觸發 1 次，另加 moveId 觸發重複 2 次）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有５０％的機率會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019900020,
        "x": 2, "y": 2, "z": -4,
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
        "cell": 1019900021,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019900022,
        "x": -3, "y": 1, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019900023,
        "x": -2, "y": 0, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019900024,
        "x": -1, "y": -1, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1019900025,
        "x": -3, "y": 0, "z": 3,
        "name": "做好覺悟吧！：招式後附帶回復９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11990,
        "effect": {
          "id": 17042609,
          "notes": "招式成功時自己變成附帶回復狀態：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1019900026,
        "x": -2, "y": -1, "z": 3,
        "name": "做好覺悟吧！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11990,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11990,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11990,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1019900027,
        "x": -1, "y": -2, "z": 3,
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 19022101,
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
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1019900028,
        "x": -3, "y": -1, "z": 4,
        "name": "極巨草原：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7025,
        "value": 100
      },
      {
        "cell": 1019900029,
        "x": -2, "y": -2, "z": 4,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在 HP 全滿狀態上場時變成挺住狀態：只影響我方生存，引擎沒有追蹤挺住狀態，未編碼。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1019900030,
        "x": 1, "y": -2, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019900031,
        "x": 2, "y": -3, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019900032,
        "x": 3, "y": -4, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019900033,
        "x": 1, "y": -3, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1019900034,
        "x": 2, "y": -4, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019900035,
        "x": 3, "y": -5, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019900036,
        "x": 1, "y": -4, "z": 3,
        "name": "青草場地時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17048901,
          "notes": "青草場地時每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1019900037,
        "x": 2, "y": -5, "z": 3,
        "name": "青草場地時攻擊招式威力↓２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13021402,
          "notes": "青草場地時減輕受到招式攻擊的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1019900038,
        "x": 3, "y": -6, "z": 3,
        "name": "昏睡蘑菇孢子：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6068,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6068,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019900039,
        "x": 1, "y": -5, "z": 4,
        "name": "蘑菇孢子：對手中寶可夢變化招式時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 147,
        "effect": {
          "id": 18116109,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 147,
              "requireHit": true,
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
        "desc": "當使出以對手為對象的寶可夢的變化招式時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1019900040,
        "x": 2, "y": -6, "z": 4,
        "name": "依對手速度降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011301,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…降幅拍組招式↑」既有的編碼：每降低 1 階對手速度，拍組招式威力 +16.7%，最多 +100%（估算值）。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1019900041,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1019900042,
        "x": -2, "y": 3, "z": -1,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010101,
          "immune": [
            "poison",
            "toxic"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1019900043,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1019900044,
        "x": -1, "y": 3, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1019900045,
        "x": -2, "y": 4, "z": -2,
        "name": "種子機關槍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1019900046,
        "x": -3, "y": 5, "z": -2,
        "name": "種子機關槍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1019900047,
        "x": -1, "y": 4, "z": -3,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1019900048,
        "x": -2, "y": 5, "z": -3,
        "name": "效果絕佳時威力提升３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13010403,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1019900049,
        "x": -3, "y": 6, "z": -3,
        "name": "種子機關槍：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 331,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 331,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1019900050,
        "x": -1, "y": 5, "z": -4,
        "name": "種子機關槍：速度提升時威力提升５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 331,
        "effect": {
          "id": 13019405,
          "power": [
            {
              "scope": "move",
              "moveId": 331,
              "value": 0.5,
              "cond": {
                "k": "selfStatUp",
                "stat": "spe"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當自己的速度提高時，會提高招式的威力。"
      },
      {
        "cell": 1019900051,
        "x": -2, "y": 6, "z": -4,
        "name": "命中時防禦下降２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18044202,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 331,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.3
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。種子機關槍每次命中各擲一次，固定以 3 次命中計（一般觸發 1 次，另加 moveId 觸發重複 2 次）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有３０％的機率會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會降低對手的防禦１階段。"
      },
      {
        "cell": 1019900052,
        "x": 0, "y": 3, "z": -3,
        "name": "將心技體鍛鍊到極致的大將之草之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 108100,
        "value": 25
      },
      {
        "cell": 1019900053,
        "x": 0, "y": -3, "z": 3,
        "name": "將心技體鍛鍊到極致的大將之草之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 108100,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 18112702,
        "name": "命中時攻擊下降２",
        "desc": "使出招式攻擊命中時，有３０％的機率會降低對手的攻擊１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會降低對手的攻擊１階段。",
        "key": "ex18112702",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "atk",
                "n": -1,
                "chance": 0.3
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 331,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "atk",
                "n": -1,
                "chance": 0.3
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "atk",
                "n": -1,
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "黃瓜香專用潛能餅乾１（itemId 540000000057，PotentialLot 60073，單一選項 100%）。30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。種子機關槍每次命中各擲一次，固定以 3 次命中計（一般觸發 1 次，另加 moveId 觸發重複 2 次）。"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "key": "ex12020109",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000499，PotentialLot 707007 三選一之一）。等級 9 → 100%（招式後招式計量槽增加1–9 = 20%–100%，沿用既有編碼）。"
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "ex13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000499，PotentialLot 707007 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "key": "ex15014501",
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
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000499，PotentialLot 707007 三選一之一）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-07-16 核對 PoMaTools 的 _startDate（2024-07-16T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 sprint、EX 體系 field（2024-07-16 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "斗笠菇的 MonsterBase.monsterBaseId 是 20028601，名稱依 monsterNameId 20028600 取 lsd monster_name。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式取第 1 招「極巨草原」（moveDynamax1Id 7025，將場地變成青草場地）；極巨防壁（7039）在 otherMax，效果未編碼。引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。",
      "種子機關槍連續攻擊 2～5 次，傷害用平均 3.5 次（開了「連續招式次數３次以上化」是平均 4 次）；「有連續效果時每次命中都擲」的石盤與幸運技能（命中時招式計量槽增加４、命中時防禦下降２、命中時攻擊下降２）固定對種子機關槍擲 3 次，其餘招式擲 1 次。",
      "超覺醒被動「競技場主將的裁定」（TrainerSpecialAwaking 32018601，2025-01-01 開放，超覺醒 5 解鎖）：攻擊對象睡眠時我方全體拍組的招式威力提高（+20% 為估算值）、青草場地時減輕我方受到的傷害（未編碼）、訓練家首次使出招式時變成青草場地。",
      "蘑菇孢子、昏睡蘑菇孢子的睡眠編成 100%（說明沒有機率）；昏睡蘑菇孢子的開放條件「自己使出１次招式時」以 lockedUntilOwnMove 表示。",
      "被動「寶可夢使出變化招式時能力提升９」與石盤「命中時能力下降４」（隨機一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。未編碼：「無傷上場時挺住」「青草場地時ＨＰ回復１」「做好覺悟吧！：招式後附帶回復９」只影響我方 HP 或生存；「青草場地時攻擊招式威力↓２」只影響我方受到的傷害。「解除異常狀態」「解除妨害狀態」「中毒無效」用引擎的 cureFirst／immune 表示。",
      "石盤有機率的效果（招式後招式計量槽增加３ 40%、命中時招式計量槽增加４ 50%、命中時防禦下降２ 30%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）。數值估算依通用規則（等級 × 10%）：效果絕佳時威力提升３ +30%、對手睡眠時威力提升３ +30%、速度提升時威力提升５ +50%（掛在種子機關槍）；「依對手速度降幅拍組招式↑」遊戲資料沒有倍率，沿用既有編碼每階 +16.7%、最多 +100%。",
      "專屬幸運技能：黃瓜香專用潛能餅乾１（itemId 540000000057，PotentialLot 60073）為命中時攻擊下降２（30%）；塔專用潛能餅乾（itemId 540000000499，PotentialLot 707007）三選一為招式後招式計量槽增加９、擊中要害時威力提升３、首次上場時＆首次拍組招式後計數加速１。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
