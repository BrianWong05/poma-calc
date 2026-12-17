/* 也慈＆晶光花 — 來源：brybry 遊戲資料表（trainerId 10295000000，2026-12-13 取得，首次推出 2024-02-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10295000000",
    "releaseDate": "2024-02-28",
    "name": "也慈＆晶光花",
    "short": "也慈",
    "mon": "晶光花",
    "type": "poison",
    "weak": "ground",
    "role": "field",
    "rarity": 5,
    "category": "master",
    "exRole": "strikeP",
    "tags": [
      "毒",
      "帕底亞",
      "冠軍",
      "鬥志昂揚",
      "老手"
    ],
    "themeSkills": [
      {
        "tag": "毒",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "冠軍",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "鬥志昂揚",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "老手",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        101,
        177,
        249,
        535,
        595,
        655,
        835
      ],
      "atk": [
        14,
        77,
        137,
        368,
        420,
        472,
        628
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
        14,
        77,
        137,
        368,
        420,
        472,
        628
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
        13,
        52,
        88,
        231,
        263,
        295,
        391
      ]
    },
    "moves": [
      {
        "id": 866,
        "name": "晶光轉轉",
        "desc": "讓對手陷入中毒狀態。解除我方場地的傷害場地。解除自己的束縛狀態。",
        "group": "move",
        "type": "poison",
        "cat": "phys",
        "power": 60,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "cure",
            "who": "self",
            "kinds": [
              "trap"
            ]
          }
        ],
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "poison",
            "chance": 1
          }
        ],
        "notes": "「解除我方場地的傷害場地」尚未模擬；「解除自己的束縛狀態」以 cure 記錄。"
      },
      {
        "id": 157,
        "name": "岩崩",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 105,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 6049,
        "name": "百花怒放晶光轉轉",
        "desc": "【開放條件】對手的場地上有陷入中毒或劇毒狀態的寶可夢時【封印條件】對手的場地上變為沒有陷入中毒或劇毒狀態的寶可夢時攻擊必定會命中。降低對手的防禦３階段。讓對手陷入中毒狀態。將領域變成劇毒領域。（劇毒領域會提高毒屬性的攻擊的威力。）解除我方場地的傷害場地。解除自己的束縛狀態。",
        "group": "buddy",
        "type": "poison",
        "cat": "phys",
        "power": 110,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "oppAll",
        "onUse": [
          {
            "op": "cure",
            "who": "self",
            "kinds": [
              "trap"
            ]
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -3
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "poison",
            "chance": 1
          },
          {
            "op": "zone",
            "type": "poison",
            "ex": false
          }
        ],
        "requires": {
          "k": "enemyStatus",
          "kind": "poison"
        },
        "requiresLabel": "對手要陷入中毒或劇毒",
        "notes": "開放條件「對手的場地上有陷入中毒或劇毒狀態的寶可夢」以 requires enemyStatus poison 表示（引擎把劇毒也算成中毒），使用當下檢查，所以對手解除中毒後也會封印。「解除我方場地的傷害場地」尚未模擬；「解除自己的束縛狀態」以 cure 記錄。"
      },
      {
        "id": 12950,
        "name": "來引導大家吧",
        "desc": "讓我方變成下次效果絕佳威力提升狀態。提高我方的下次物理招式威力增強３階段。",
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
      "id": 102700,
      "name": "首席冠軍引領之晶光轉轉",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "poison",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 28012201,
        "name": "帕底亞的先驅",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "帕底亞",
            "cap": 0.3
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 99016001,
        "name": "首席冠軍的氣魄",
        "desc": "首次上場時，會將領域變成劇毒領域。（劇毒領域會提高毒屬性的攻擊的威力。）首次上場時，會提高自己的攻擊６階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "zone",
                "type": "poison",
                "ex": false
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6
              }
            ]
          }
        ]
      },
      {
        "id": 99016101,
        "name": "首席冠軍的光芒",
        "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。使出招式攻擊命中時，會提高自己的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "gauge",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 99016401,
        "name": "首席冠軍的才華",
        "desc": "使出「[Name:MoveId Idx=\"866\" ]」和「[Name:MoveId Idx=\"6049\" ]」時，會多使用２條招式計量槽，並分別提高招式的威力。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "notes": "「使出晶光轉轉和百花怒放晶光轉轉時多使用２條招式計量槽，並分別提高招式的威力」：引擎的 gaugeCostDown 不能限定招式，PassiveSkillChild 沒有這個被動的子技能、資料表也沒有威力倍率，不編造數值，未編碼（這兩招的 gauge 保留 Move 表的值 2 和 0，遊戲裡實際消耗 4 和 2 條）。必定擊中要害以 alwaysCritScope moveAndSync 編碼。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1029500000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029500001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029500002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029500003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029500004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029500005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029500006,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029500007,
        "x": 3, "y": -1, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "晶光轉轉：威力+2",
        "kind": "power",
        "moveId": 866,
        "value": 2
      },
      {
        "cell": 1029500008,
        "x": 2, "y": 0, "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "晶光轉轉：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 866,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 866,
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
        "cell": 1029500009,
        "x": 1, "y": 1, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "晶光轉轉：威力+2",
        "kind": "power",
        "moveId": 866,
        "value": 2
      },
      {
        "cell": 1029500010,
        "x": 1, "y": 2, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "晶光轉轉：威力+2",
        "kind": "power",
        "moveId": 866,
        "value": 2
      },
      {
        "cell": 1029500011,
        "x": 2, "y": 1, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "對手中毒時拍組招式↑３",
        "kind": "passive",
        "effect": {
          "id": 16013503,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "等級 3 → 拍組招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1029500012,
        "x": 3, "y": 0, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "對手中毒傷害增加２",
        "kind": "passive",
        "effect": {
          "id": 17050302,
          "notes": "增加對手受到的中毒及劇毒傷害：引擎不模擬中毒的持續傷害，未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的中毒及劇毒傷害。"
      },
      {
        "cell": 1029500013,
        "x": 2, "y": 2, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手中毒時威力↑５",
        "kind": "passive",
        "effect": {
          "id": 13012705,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "等級 5 → 招式威力 +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1029500014,
        "x": 3, "y": 1, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "我方引發天氣／場地／領域時賦予物理增強(１)９",
        "kind": "passive",
        "effect": {
          "id": 17069209,
          "triggers": [
            {
              "on": "teamSetWeather",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            },
            {
              "on": "teamSetTerrain",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            },
            {
              "on": "teamSetZone",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當我方使天氣、場地或領域生效時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1029500015,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029500016,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029500017,
        "x": -1, "y": -2, "z": 3,
        "energy": 5,
        "orbs": 60,
        "name": "中毒無效",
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
        "cell": 1029500018,
        "x": -3, "y": -1, "z": 4,
        "energy": 5,
        "orbs": 60,
        "name": "沙暴無效",
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1029500019,
        "x": -2, "y": -2, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029500020,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "晶光轉轉：威力+2",
        "kind": "power",
        "moveId": 866,
        "value": 2
      },
      {
        "cell": 1029500021,
        "x": -3, "y": -2, "z": 5,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "岩崩：威力+3",
        "kind": "power",
        "moveId": 157,
        "value": 3
      },
      {
        "cell": 1029500022,
        "x": -2, "y": -3, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "劇毒領域時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12011902,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "poison"
              }
            }
          ],
          "notes": "劇毒領域時計量槽累積 ×[1＋2×25%÷拍組數]。"
        },
        "encoded": true,
        "desc": "當領域為劇毒領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1029500023,
        "x": -1, "y": -4, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "劇毒領域時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 11014101,
          "notes": "劇毒領域時寶可夢每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為劇毒領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1029500024,
        "x": -3, "y": -3, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊中毒中的對手時能力下降２階段９",
        "kind": "passive",
        "effect": {
          "id": 18106609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "poison"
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
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。"
      },
      {
        "cell": 1029500025,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "百花怒放晶光轉轉：招式後計數加速９",
        "kind": "passive",
        "moveId": 6049,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6049,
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
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1029500026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029500027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029500028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029500029,
        "x": 3, "y": -4, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "岩崩：威力+3",
        "kind": "power",
        "moveId": 157,
        "value": 3
      },
      {
        "cell": 1029500030,
        "x": 2, "y": -4, "z": 2,
        "energy": 7,
        "orbs": 84,
        "name": "岩崩：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 157,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 157,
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
        "cell": 1029500031,
        "x": 1, "y": -4, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "岩崩：威力+3",
        "kind": "power",
        "moveId": 157,
        "value": 3
      },
      {
        "cell": 1029500032,
        "x": 3, "y": -5, "z": 2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "岩崩：命中率+10",
        "kind": "accuracy",
        "moveId": 157,
        "value": 10
      },
      {
        "cell": 1029500033,
        "x": 2, "y": -5, "z": 3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "岩崩：妨害機率提升１",
        "kind": "passive",
        "moveId": 157,
        "effect": {
          "id": 22010201,
          "moveId": 157,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２，岩崩的畏縮 30% 變 60%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1029500034,
        "x": 1, "y": -5, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "岩崩：威力+3",
        "kind": "power",
        "moveId": 157,
        "value": 3
      },
      {
        "cell": 1029500035,
        "x": 3, "y": -6, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "岩崩：效果絕佳時威力提升９",
        "kind": "passive",
        "moveId": 157,
        "effect": {
          "id": 13010409,
          "power": [
            {
              "scope": "move",
              "value": 0.9,
              "cond": "superEffective",
              "moveId": 157
            }
          ],
          "notes": "效果絕佳時威力提升９ = 階級 9 × 10% = +90%。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1029500036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "全種類下降無效",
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
        "cell": 1029500037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029500038,
        "x": -3, "y": 2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "百花怒放晶光轉轉：威力+3",
        "kind": "power",
        "moveId": 6049,
        "value": 3
      },
      {
        "cell": 1029500039,
        "x": -2, "y": 2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "百花怒放晶光轉轉：威力+3",
        "kind": "power",
        "moveId": 6049,
        "value": 3
      },
      {
        "cell": 1029500040,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029500041,
        "x": -3, "y": 3, "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "毒屬性防守",
        "kind": "passive",
        "effect": {
          "id": 24010801,
          "notes": "減輕受到毒屬性招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到毒屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1029500042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "來引導大家吧：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12950,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12950,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12950,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029500043,
        "x": -1, "y": 3, "z": -2,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "百花怒放晶光轉轉：威力+3",
        "kind": "power",
        "moveId": 6049,
        "value": 3
      },
      {
        "cell": 1029500044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "來引導大家吧：我方中招後賦予物理增強(１)９",
        "kind": "passive",
        "moveId": 12950,
        "effect": {
          "id": 17048809,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12950,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1029500045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依攻擊升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16010601,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅拍組招式↑」既有的編碼：每提高 1 階攻擊，拍組招式威力 +16.7%，最多 +100%（攻擊 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1029500046,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "首席冠軍引領之晶光轉轉：威力+25",
        "kind": "power",
        "moveId": 102700,
        "value": 25
      },
      {
        "cell": 1029500047,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "首席冠軍引領之晶光轉轉：威力+25",
        "kind": "power",
        "moveId": 102700,
        "value": 25
      },
      {
        "cell": 1800102550,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "首次拍組招式後招式次數回復１",
        "kind": "passive",
        "effect": {
          "id": 16020101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1800102551,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "拍組招式後賦予物理增強(２)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17067309,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高我方全體拍組的下次物理招式威力增強２階段。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex18114009",
        "id": 18114009,
        "name": "劇毒領域時攻擊時能力下降９",
        "desc": "當領域為劇毒領域且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "zone",
              "type": "poison"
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
                "n": -1
              }
            ]
          }
        ],
        "notes": "也慈專用潛能餅乾１（itemId 540000000026，PotentialLot 60042）。「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "key": "ex12012502",
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000475，PotentialLot 707008 三選一之一）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000475，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
      },
      {
        "key": "ex16030702",
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000475，三選一之一）。等級 2 → 我方全體拍組招式威力 +20%（通用規則：等級 × 10%）。"
      }
    ],
    "notes": [
      "Trainer 表 role 5、PoMaTools meta.exRole 0：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role field、exRole strikeP。",
      "分類 master（PoMaTools meta.exclusivity 999）：Trainer 表 exclusivity 是 2，ScoutPickup 把這組拍組列為精選的搜尋（6 個 scoutId）的 includePairTypes 都只有 MasterFair 一種。 首次推出日期 2024-02-28 取自 PoMaTools sync_meta_list 的 meta._startDate（1709100000000，UTC 06:00），資料版本 brybry（2026-12-13 取得）。",
      "沒有極巨化、超級進化、太晶化或超覺醒資料（PoMaTools features 都是 false）。",
      "百花怒放晶光轉轉的開放條件「對手的場地上有陷入中毒或劇毒狀態的寶可夢」以 requires enemyStatus poison 表示（劇毒也算），使用當下檢查；「解除我方場地的傷害場地」「解除自己的束縛狀態」只用 cure 記錄束縛，傷害場地尚未模擬。",
      "被動「首席冠軍的才華」的「多使用２條計量槽並提高威力」不編碼（沒有威力倍率，引擎也不能限定單一招式），晶光轉轉與百花怒放晶光轉轉的 gauge 保留 Move 表的值；必定擊中要害以 alwaysCritScope 編碼。",
      "來引導大家吧的「下次效果絕佳威力提升」「下次物理招式威力增強３階段」以 seNext／upNext 作用在被選的隊友（allyTarget）。",
      "石盤「對手中毒時拍組招式↑３」「對手中毒時威力↑５」「效果絕佳時威力提升９」依通用規則階級 × 10%（+30%／+50%／+90%）；「依攻擊升幅拍組招式↑」資料表沒有倍率數字，依引擎既有的估值（每階 +16.7%，上限 +100%）。",
      "石盤「妨害機率提升１」依既有編碼把成功率倍率當作 階級＋１（×２），岩崩的畏縮 30% 變 60%；遊戲資料沒有直接寫倍率，這是推測。「招式後招式計量槽增加３」（40％）、「招式後招式次數回復２」（30％）等機率效果依「有機率的追加效果」設定（預設當作沒發生）。",
      "劇毒領域時 HP 回復、中毒傷害增加、沙暴無效、毒屬性防守不影響輸出，未模擬；中毒無效、全種類下降無效用引擎的 immune／statImmune 表示；「攻擊中毒中的對手時能力下降２階段９」隨機降低一項能力，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "石盤「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）；沒有綁定招式的「我方引發天氣／場地／領域時賦予物理增強(１)９」以 teamSetWeather／teamSetTerrain／teamSetZone 編碼；「拍組招式後賦予物理增強(２)Ｇ９」以 afterSync 編碼（我方全體下次物理招式威力增強 +2）。",
      "專屬幸運技能：「天氣場地領域變化時計量槽加速２」「擊中要害時威力提升３」「天氣場地領域變化時拍組招式↑Ｇ２」為塔專用潛能餅乾１（itemId 540000000475，三選一）；「劇毒領域時攻擊時能力下降９」為也慈專用潛能餅乾１（itemId 540000000026）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
