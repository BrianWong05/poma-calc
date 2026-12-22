/* 美極套裝霍米加＆顫弦蠑螈（高調的樣子） — 來源：brybry 遊戲資料表（trainerId 10011100000，2026-12-14 取得，首次推出 2023-10-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10011100000",
    "releaseDate": "2023-10-31",
    "name": "美極套裝霍米加＆顫弦蠑螈（高調的樣子）",
    "short": "美極套裝霍米加",
    "mon": "顫弦蠑螈（高調的樣子）",
    "type": "poison",
    "weak": "ground",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "strikeS",
    "tags": [
      "毒",
      "合眾",
      "道館館主",
      "美極套裝",
      "表演家"
    ],
    "themeSkills": [
      {"tag": "毒", "hp": 24, "atk": 24, "type": "poison"},
      {"tag": "合眾", "hp": 7, "atk": 4},
      {"tag": "道館館主", "hp": 7, "atk": 4},
      {"tag": "美極套裝", "hp": 8, "atk": 5},
      {"tag": "表演家", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        96,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        11,
        58,
        103,
        279,
        315,
        351,
        459
      ],
      "def": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spa": [
        16,
        71,
        122,
        331,
        375,
        419,
        551
      ],
      "spd": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        15,
        61,
        103,
        279,
        315,
        351,
        459
      ]
    },
    "moves": [
      {
        "id": 6035,
        "name": "狂熱污泥波",
        "desc": "【開放條件】對手的場地上有陷入異常狀態的寶可夢時【封印條件】對手的場地上變為沒有陷入異常狀態的寶可夢時降低對手的特防２階段。有１０％的機率會讓對手陷入中毒狀態。當場地為電氣場地時，威力會變成１．５倍。",
        "group": "buddy",
        "type": "poison",
        "cat": "spec",
        "power": 200,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "poison",
            "chance": 0.1
          }
        ],
        "powerIf": [
          {
            "cond": {
              "k": "terrain",
              "type": "electric"
            },
            "mult": 1.5,
            "label": "電氣場地"
          }
        ],
        "requires": {
          "k": "enemyStatus"
        },
        "requiresLabel": "對手要陷入異常狀態",
        "notes": "開放條件「對手的場地上有陷入異常狀態的寶可夢時」、封印條件「對手的場地上變為沒有陷入異常狀態的寶可夢時」以 requires: enemyStatus 表示（使用當下檢查有沒有對手陷入異常狀態）。「有１０％的機率會讓對手陷入中毒狀態」依「有機率的追加效果」設定（預設當作沒發生）。「當場地為電氣場地時，威力會變成１．５倍」以 powerIf terrain electric ×1.5 表示。"
      },
      {
        "id": 604,
        "name": "電氣場地",
        "desc": "將場地變成電氣場地。",
        "group": "move",
        "type": "electric",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "electric",
            "ex": false
          }
        ]
      },
      {
        "id": 786,
        "name": "破音",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 160,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 10111,
        "name": "毒奏舞台！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的特攻４階段。提高自己的擊中要害率３階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "spa",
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
      "id": 103300,
      "name": "打爆理性之毒之光線",
      "desc": "對手的特防降低得越多，威力就越大。",
      "group": "sync",
      "type": "poison",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "spd"
      ],
      "notes": "「對手的特防降低得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops（只算特防降低的階數）計算。"
    },
    "max": {
      "id": 7010,
      "name": "極巨酸毒",
      "desc": "提高我方全體拍組的特攻２階段。",
      "group": "max",
      "type": "poison",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "stat",
          "who": "allies",
          "stat": "spa",
          "n": 2
        }
      ],
      "notes": "MonsterVariation form 4（極巨化）：moveDynamax1Id 是「極巨酸毒」（毒、特殊，7010，提高我方全體特攻２階段）、moveDynamax2Id 是「極巨防壁」（一般、變化，7039，讓我方變成下次傷害防禦狀態）、moveDynamax3Id 是「超極巨異毒電場」（電、特殊，7051，讓對手全體拍組陷入中毒狀態或麻痺狀態），攻擊招式威力同為 400。max 取第 1 招、和拍組同屬性的極巨酸毒，其他兩招在 otherMax；石盤「超極巨異毒電場：威力+100」套用在超極巨異毒電場上。"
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
      },
      {
        "id": 7051,
        "name": "超極巨異毒電場",
        "desc": "讓對手全體拍組陷入中毒狀態或麻痺狀態。",
        "group": "max",
        "type": "electric",
        "cat": "spec",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "opps",
            "randomKind": [
              "poison",
              "paralysis"
            ]
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 99014001,
        "name": "痛快高調的歌聲",
        "desc": "首次使出拍組極巨化招式時，會將領域變成劇毒領域。（劇毒領域會提高毒屬性的攻擊的威力。）領域變成劇毒領域的瞬間在場上時，會延長劇毒領域的持續時間。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "zone",
                "type": "poison",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "zone",
            "key": "poison",
            "sec": 30
          }
        ],
        "notes": "「首次使出拍組極巨化招式時，會將領域變成劇毒領域」以 afterMax 觸發的 zone poison 表示（極巨化每場只會有一次）。「領域變成劇毒領域的瞬間在場上時，會延長劇毒領域的持續時間」：延長 30 秒（官方效果資料 99014001）。"
      },
      {
        "id": 12010603,
        "name": "電氣場地時招式計量槽加速3",
        "desc": "當場地為電氣場地時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 3,
            "cond": {
              "k": "terrain",
              "type": "electric"
            }
          }
        ],
        "notes": "電氣場地時計量槽累積 ×[1＋3×25%÷拍組數]（等級 N × 25% 的既有算法，不是遊戲資料裡的百分比）。"
      },
      {
        "id": 18111109,
        "name": "攻擊中毒中的對手時攻擊↓＆攻擊麻痺中的對手時特攻↓9",
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊１階段。當對手陷入麻痺狀態且使出招式攻擊成功時，會降低對手的特攻１階段。",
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
            ],
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "poison"
            }
          },
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1
              }
            ],
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "paralysis"
            }
          }
        ],
        "notes": "等級 9 的「攻擊時…」說明沒有寫機率，編成 100%。「對手陷入中毒或劇毒狀態」以 targetStatusKind poison 判斷（引擎把劇毒也算中毒）。"
      }
    ],
    "saPassive": {
      "id": 32018001,
      "name": "打爆理性的音樂",
      "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。當使出「電氣場地」時，會將領域變成劇毒領域。（劇毒領域會提高毒屬性的攻擊的威力。）",
      "triggers": [
        {
          "on": "afterMax",
          "do": [
            {
              "op": "syncCd",
              "n": -2
            }
          ]
        },
        {
          "on": "afterMove",
          "moveId": 604,
          "do": [
            {
              "op": "zone",
              "type": "poison",
              "ex": false
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15011702 拍組極巨化招式後計數加速２、19053001 使出電氣場地時變成劇毒領域（以 afterMove 加 moveId 604 表示，使出電氣場地時變成劇毒領域）。"
    },
    "grid": [
      {
        "cell": 1001110000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001110001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001110002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001110003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001110004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001110005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001110006,
        "x": 0, "y": 2, "z": -2,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1001110007,
        "x": 0, "y": 4, "z": -4,
        "name": "拍組招式後賦予劇毒Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17062309,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "toxic"
                }
              ]
            }
          ],
          "notes": "使出拍組招式後讓對手全體拍組陷入劇毒狀態。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓對手全體拍組陷入劇毒狀態。"
      },
      {
        "cell": 1001110008,
        "x": 0, "y": 5, "z": -5,
        "name": "拍組招式及拍組極巨化招式後賦予特殊增強(２)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17067909,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            },
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式或拍組極巨化招式後，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1001110009,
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
        "cell": 1001110010,
        "x": -1, "y": -3, "z": 4,
        "name": "我方引發天氣／場地／領域時速度提升Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18112409,
          "triggers": [
            {
              "on": "teamSetWeather",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            },
            {
              "on": "teamSetTerrain",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            },
            {
              "on": "teamSetZone",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「當我方使天氣、場地或領域生效時」用 teamSetWeather／teamSetTerrain／teamSetZone 三個觸發表示（比照 10098100000）。"
        },
        "encoded": true,
        "desc": "當我方使天氣、場地或領域生效時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1001110011,
        "x": 1, "y": -4, "z": 3,
        "name": "電氣場地：招式後計數加速9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 604,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ],
              "requireHit": true,
              "moveId": 604
            }
          ],
          "notes": "招式成功時讓拍組倒數 −1。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1001110012,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001110013,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001110014,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001110015,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001110016,
        "x": 2, "y": 2, "z": -4,
        "name": "狂熱污泥波：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 6035,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ],
              "requireHit": true,
              "moveId": 6035
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001110017,
        "x": 1, "y": 3, "z": -4,
        "name": "狂熱污泥波：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6035,
        "value": 3
      },
      {
        "cell": 1001110018,
        "x": 3, "y": 2, "z": -5,
        "name": "狂熱污泥波：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6035,
        "value": 3
      },
      {
        "cell": 1001110019,
        "x": 2, "y": 3, "z": -5,
        "name": "電氣場地時威力提升1",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13013701,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，會提高招式的威力。"
      },
      {
        "cell": 1001110020,
        "x": 1, "y": 4, "z": -5,
        "name": "劇毒領域時間延長2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19026402,
          "extends": [
            {
              "field": "zone",
              "key": "poison",
              "sec": 20
            }
          ],
          "notes": "劇毒領域時間延長２：以 20 秒表示（階級 ２ × 10 秒，比照既有檔）。"
        },
        "encoded": true,
        "desc": "領域變成劇毒領域的瞬間在場上時，會延長劇毒領域的持續時間。"
      },
      {
        "cell": 1001110021,
        "x": 3, "y": 3, "z": -6,
        "name": "電氣場地時妨害狀態無效",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17012001,
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": { "k": "terrain", "type": "electric" }
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，不會陷入畏縮、混亂或束縛狀態。"
      },
      {
        "cell": 1001110022,
        "x": 2, "y": 4, "z": -6,
        "name": "極巨酸毒：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7010,
        "value": 100
      },
      {
        "cell": 1001110023,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001110024,
        "x": -3, "y": 1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001110025,
        "x": -2, "y": 0, "z": 2,
        "name": "破音：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 786,
        "value": 2
      },
      {
        "cell": 1001110026,
        "x": -3, "y": 0, "z": 3,
        "name": "破音：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 786,
        "value": 2
      },
      {
        "cell": 1001110027,
        "x": -1, "y": -1, "z": 2,
        "name": "破音：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 786,
        "value": 2
      },
      {
        "cell": 1001110028,
        "x": -2, "y": -1, "z": 3,
        "name": "破音：攻擊時賦予束縛3",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 786,
        "effect": {
          "id": 17061703,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap",
                  "chance": 0.4
                }
              ],
              "moveId": 786
            }
          ],
          "notes": "40% 機率（說明寫「有４０％的機率」），依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1001110029,
        "x": -3, "y": -1, "z": 4,
        "name": "破音：劇毒領域時威力提升3",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 786,
        "effect": {
          "id": 13080103,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "zone",
                "type": "poison"
              },
              "moveId": 786
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當領域為劇毒領域時，會提高招式的威力。"
      },
      {
        "cell": 1001110030,
        "x": -1, "y": -2, "z": 3,
        "name": "攻擊麻痺中的對手時下次不消耗計量槽4",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17064004,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ],
              "if": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1001110031,
        "x": -2, "y": -2, "z": 4,
        "name": "超極巨異毒電場：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7051,
        "value": 100
      },
      {
        "cell": 1001110032,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001110033,
        "x": 3, "y": -2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001110034,
        "x": 2, "y": -2, "z": 0,
        "name": "破音：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 786,
        "value": 2
      },
      {
        "cell": 1001110035,
        "x": 1, "y": -2, "z": 1,
        "name": "破音：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 786,
        "value": 2
      },
      {
        "cell": 1001110036,
        "x": 3, "y": -3, "z": 0,
        "name": "電氣場地：招式後特攻提升1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 604,
        "effect": {
          "id": 18044001,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ],
              "requireHit": true,
              "moveId": 604
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1001110037,
        "x": 2, "y": -3, "z": 1,
        "name": "破音：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 786,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ],
              "requireHit": true,
              "moveId": 786
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001110038,
        "x": 1, "y": -3, "z": 2,
        "name": "依對手特防降幅威力↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013901,
          "power": [
            {
              "scope": "move",
              "stat": "spd",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013901）：對手特防每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1001110039,
        "x": 3, "y": -4, "z": 1,
        "name": "電氣場地：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 604,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 604,
                  "n": 1,
                  "chance": 0.3
                }
              ],
              "requireHit": true,
              "moveId": 604
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001110040,
        "x": 2, "y": -4, "z": 2,
        "name": "電氣場地時拍組招式威力提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012309,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ],
          "notes": "等級 9 → 拍組招式威力 +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，會提高拍組招式的威力。"
      },
      {
        "cell": 1001110041,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001110042,
        "x": -2, "y": 3, "z": -1,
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
        "cell": 1001110043,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001110044,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001110045,
        "x": -2, "y": 4, "z": -2,
        "name": "狂熱污泥波：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6035,
        "value": 3
      },
      {
        "cell": 1001110046,
        "x": -3, "y": 5, "z": -2,
        "name": "狂熱污泥波：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6035,
        "value": 3
      },
      {
        "cell": 1001110047,
        "x": -1, "y": 4, "z": -3,
        "name": "狂熱污泥波：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6035,
        "value": 3
      },
      {
        "cell": 1001110048,
        "x": -2, "y": 5, "z": -3,
        "name": "劇毒領域時ＨＰ回復1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014101,
          "notes": "劇毒領域時寶可夢每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為劇毒領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1001110049,
        "x": -3, "y": 6, "z": -3,
        "name": "毒奏舞台！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10111,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10111,
                  "n": 1,
                  "chance": 0.3
                }
              ],
              "moveId": 10111
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001110050,
        "x": -1, "y": 5, "z": -4,
        "name": "攻擊中毒中的對手時賦予特殊增強(１)3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17067603,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1,
                  "chance": 0.4
                }
              ],
              "if": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。「對手陷入中毒或劇毒狀態」以 targetStatusKind poison 判斷（引擎把劇毒也算中毒）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，有４０％的機率會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1001110051,
        "x": -2, "y": 6, "z": -4,
        "name": "首次拍組招式後變成劇毒領域",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19026501,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "zone",
                  "type": "poison",
                  "ex": false
                }
              ],
              "first": true
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將領域變成劇毒領域。（劇毒領域會提高毒屬性的攻擊的威力。）"
      },
      {
        "cell": 1001110052,
        "x": 0, "y": 3, "z": -3,
        "name": "打爆理性之毒之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 103300,
        "value": 25
      },
      {
        "cell": 1001110053,
        "x": 0, "y": -3, "z": 3,
        "name": "打爆理性之毒之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 103300,
        "value": 25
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
        "notes": "等級 3 → +30%（通用規則：等級 × 10%）。塔專用潛能餅乾１（itemId 540000000455，PotentialLot 707006 三選一之一）。"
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。塔專用潛能餅乾１（itemId 540000000455，PotentialLot 707006 三選一之一）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000455，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-10-31 核對 PoMaTools 的 _startDate（2023-10-31T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 strikeS（2023-10-31 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "寶可夢名稱：Monster 表的 monsterBaseId 是 2008491101，MonsterBase 的 formId 80012（monster_form：高調的樣子），名稱用 monsterNameId 2008491100（顫弦蠑螈）查。訓練家名稱用 trainer_verbose_name（美極套裝霍米加）。",
      "主題技能：「毒」是毒屬性攻擊主題（40020008，最大 HP 24 加毒屬性攻擊的攻擊／特攻 24），其餘四個主題是最大 HP 加攻擊／特攻（40010001＋40030001）；等級 4 的數值與 PoMaTools 的 themes 相同。",
      "極巨化：MonsterVariation form 4（極巨化形態，能力倍率 scale 全部 100，不需 megaScale），max 是第 1 招「極巨酸毒」（moveDynamax1Id 7010，毒、特殊，威力 400），其他兩招（極巨防壁 7039、超極巨異毒電場 7051）在 otherMax；極巨防壁的下次傷害防禦未模擬。",
      "狂熱污泥波：開放條件「對手的場地上有陷入異常狀態的寶可夢時」以 requires: enemyStatus 表示；「當場地為電氣場地時，威力會變成１．５倍」以 powerIf terrain electric ×1.5 表示；特防 −２（100%）、中毒 10%（依「有機率的追加效果」設定）。",
      "毒奏舞台！：我方場地變成招式計量槽加速狀態（gaugeAccelField）、自己特攻＋４、擊中要害率＋３。",
      "被動「痛快高調的歌聲」：首次使出拍組極巨化招式時把領域變成劇毒領域，以 afterMax 觸發的 zone poison 表示；劇毒領域延長 30 秒（官方效果資料 99014001）。",
      "超覺醒被動「打爆理性的音樂」（TrainerSpecialAwaking 32018001，超覺醒 5 解鎖）：使出拍組極巨化招式後拍組倒數 −２（afterMax）、使出電氣場地時把領域變成劇毒領域（afterMove 加 moveId 604）。",
      "被動「攻擊中毒中的對手時攻擊↓＆攻擊麻痺中的對手時特攻↓」：等級 9 的說明沒有寫機率，編成 100%；「對手中毒」以 targetStatusKind poison 判斷（引擎把劇毒也算中毒）。",
      "估算值（遊戲資料沒有倍率數字，依專案通用規則）：電氣場地時威力提升１ +10%、劇毒領域時威力提升３ +30%、電氣場地時拍組招式威力提升９ +90%；「攻擊時賦予束縛」40%、「攻擊中毒中的對手時賦予特殊增強」40%、「攻擊麻痺中的對手時下次不消耗計量槽」50%、「招式後招式計量槽增加」40%、「招式後招式次數回復」30% 依「有機率的追加效果」設定（預設當作沒發生）；劇毒領域時間延長２以 20 秒表示（階級 × 10 秒）。「依對手特防降幅威力↑」依官方效果資料 13013901，招式每階 +5%、最多 +30%。",
      "拍組招式的「對手的特防降低得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops（只算特防降低的階數）計算。",
      "未編碼：石盤「劇毒領域時ＨＰ回復１」（沒有公布回復量）。",
      "專屬幸運技能：塔專用潛能餅乾１三選一（擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５，itemId 540000000455，PotentialLot 707006）；數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
