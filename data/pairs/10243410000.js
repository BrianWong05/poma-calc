/* 小優（2025週年慶）＆閃焰王牌 — 來源：brybry 遊戲資料表（trainerId 10243410000，初登場 v2.60.0） */
(function (root) {
  const PAIR = {
    "id": "10243410000",
    "releaseDate": "2025-08-28",
    "name": "小優（2025週年慶）＆閃焰王牌",
    "short": "小優（2025週年慶）",
    "mon": "閃焰王牌",
    "type": "rock",
    "weak": "water",
    "role": "support",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "sprint",
    "tags": [
      "岩石",
      "伽勒爾",
      "主角",
      "季節服裝",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "岩石", "hp": 60},
      {"tag": "伽勒爾", "hp": 13},
      {"tag": "主角", "hp": 13},
      {"tag": "季節服裝", "hp": 15},
      {"tag": "鬥志昂揚", "hp": 15}
    ],
    "stats": {
      "hp": [
        101,
        179,
        254,
        551,
        615,
        679,
        871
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
        20,
        60,
        99,
        253,
        285,
        317,
        413
      ],
      "spa": [
        7,
        31,
        52,
        140,
        160,
        180,
        240
      ],
      "spd": [
        20,
        60,
        99,
        253,
        285,
        317,
        413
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
        "id": 780,
        "name": "火焰球",
        "desc": "解除自己的冰凍狀態。有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 172,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "thawsUser": true,
        "onUse": [
          {
            "op": "cure",
            "who": "self",
            "kinds": [
              "freeze"
            ]
          }
        ],
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "burn",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 12435,
        "name": "盡情享受吧！",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的２０％。回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。解除我方全體拍組的異常狀態與畏縮、混亂和束縛狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "healMaxHp",
            "percent": 20
          },
          {
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          },
          {
            "op": "cure",
            "who": "allies"
          }
        ]
      },
      {
        "id": 6144,
        "name": "流星之電光一閃",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時讓對手陷入物理招式爆擊狀態和特殊招式爆擊狀態。自己發動拍組招式所需的行動數會減少３次。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "group": "buddy",
        "type": "normal",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 0,
        "uses": 1,
        "target": "opp1",
        "lockedUntilOwnMove": true,
        "onUse": [
          {
            "op": "syncCd",
            "n": -3
          },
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
        ],
        "onHit": [
          {
            "op": "break",
            "who": "target",
            "cat": "phys"
          },
          {
            "op": "break",
            "who": "target",
            "cat": "spec"
          }
        ]
      },
      {
        "id": 12436,
        "name": "火熱起來吧～！",
        "desc": "提高我方全體拍組的攻擊和特攻６階段。使用最多３條自己的招式計量槽。使用的量越多，我方全體拍組的擊中要害率就提高得越多。可提高０～３階段。",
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
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 6
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 6
          },
          {
            "op": "gaugeToCrit",
            "max": 3
          }
        ]
      }
    ],
    "teraMove": {
      "id": 4044,
      "name": "太晶爆發・金紅",
      "desc": "降低對手的攻擊、防禦、特攻、特防、速度１階段。有５０％的機率會讓對手陷入畏縮狀態。",
      "group": "move",
      "type": "rock",
      "cat": "phys",
      "power": 150,
      "acc": 100,
      "gauge": 3,
      "uses": 0,
      "target": "opp1",
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "onHit": [
        {
          "op": "stat",
          "who": "target",
          "stat": "atk",
          "n": -1
        },
        {
          "op": "stat",
          "who": "target",
          "stat": "def",
          "n": -1
        },
        {
          "op": "stat",
          "who": "target",
          "stat": "spa",
          "n": -1
        },
        {
          "op": "stat",
          "who": "target",
          "stat": "spd",
          "n": -1
        },
        {
          "op": "stat",
          "who": "target",
          "stat": "spe",
          "n": -1
        },
        {
          "op": "status",
          "who": "target",
          "kind": "flinch",
          "chance": 0.5
        }
      ]
    },
    "sync": {
      "id": 201301,
      "name": "樂趣閃耀極致光輝之太晶爆發",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "rock",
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
        "id": 28040101,
        "name": "伽勒爾的耀眼王牌",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有伽勒爾的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）首次上場時，會讓我方全體拍組變成挺住狀態。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "伽勒爾",
            "cap": 0.5
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。挺住狀態：不計算我方受到的傷害。"
      },
      {
        "id": 33011301,
        "name": "首次上場時拍組岩石太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為岩石屬性。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "tera"
              }
            ]
          }
        ]
      },
      {
        "id": 99029901,
        "name": "充滿活力的笑容之光輝",
        "desc": "使出招式攻擊成功時，會發揮下列所有效果。回復我方全體拍組的ＨＰ。提高我方全體拍組的防禦和特防２階段。讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "tera"
            },
            "do": [
              {"op": "note", "text": "回復我方全體的 HP：沒有公布回復量，沒有加進 HP"},
              {"op": "stat", "who": "allies", "stat": "def", "n": 2},
              {"op": "stat", "who": "allies", "stat": "spd", "n": 2},
              {"op": "freeNext", "who": "self"}
            ]
          }
        ],
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。",
        "notes": "拍組太晶化後取代「首次上場時拍組岩石太晶化」的被動；開場即太晶化，所以一直有效。"
      },
      {
        "id": 99030001,
        "name": "與岩石屬性並肩作戰的記憶",
        "desc": "首次使出招式攻擊成功時，會將領域變成岩石領域。首次使出拍組招式時，會將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）領域變成岩石領域的瞬間在場上時，會延長岩石領域的持續時間。",
        "extends": [
          {
            "field": "zone",
            "key": "rock",
            "sec": 50
          }
        ],
        "triggers": [
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "zone",
                "type": "rock"
              }
            ]
          },
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "zone",
                "type": "rock"
              }
            ]
          }
        ]
      },
      {
        "id": 99030101,
        "name": "伽勒爾王牌的致勝絕招",
        "desc": "首次使出拍組招式時，會讓我方場地變成伽勒爾鬥陣（防禦）。首次使出拍組招式時，會提高我方隊伍的氣魄１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "circle",
                "key": "galar_def",
                "name": "伽勒爾鬥陣（防禦）",
                "cat": "def",
                "tag": "伽勒爾"
              },
              {
                "op": "syncBuff",
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1024341000,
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
        "cell": 1024341001,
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
        "cell": 1024341002,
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
        "cell": 1024341003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024341004,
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
        "cell": 1024341005,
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
        "cell": 1024341006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後同步招式回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 6144,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。"
      },
      {
        "cell": 1024341007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次上場時場地變成伽勒爾鬥陣（防禦）＆時間延長５",
        "effect": {
          "extends": [
            {
              "field": "circle",
              "key": "galar_def",
              "sec": 50
            }
          ],
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "circle",
                  "key": "galar_def",
                  "name": "伽勒爾鬥陣（防禦）",
                  "cat": "def",
                  "tag": "伽勒爾"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成伽勒爾鬥陣（防禦）。我方場地變成伽勒爾鬥陣（防禦）的瞬間在場上時，會延長伽勒爾鬥陣（防禦）的持續時間。"
      },
      {
        "cell": 1024341008,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024341009,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1024341010,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1024341011,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4044,
        "value": 5,
        "name": "太晶爆發・金紅：威力+5"
      },
      {
        "cell": 1024341012,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4044,
        "value": 5,
        "name": "太晶爆發・金紅：威力+5"
      },
      {
        "cell": 1024341013,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "岩石領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "rock"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為岩石領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1024341014,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4044,
        "value": 5,
        "name": "太晶爆發・金紅：威力+5"
      },
      {
        "cell": 1024341015,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "岩石領域時ＨＰ回復１",
        "effect": {
          "notes": "岩石領域時的個人週期回復尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為岩石領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1024341016,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後下次傷害防禦Ｇ",
        "effect": {
          "notes": "下次傷害防禦尚未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次傷害防禦狀態。"
      },
      {
        "cell": 1024341017,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10,
        "name": "特防+10"
      },
      {
        "cell": 1024341018,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "岩石領域時擊中要害無效Ｇ",
        "effect": {
          "notes": "岩石領域時的隊伍要害免疫尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為岩石領域時，對手的攻擊不會擊中我方全體拍組的要害。"
      },
      {
        "cell": 1024341019,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1024341020,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024341021,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1024341022,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 780,
        "value": 2,
        "name": "火焰球：威力+2"
      },
      {
        "cell": 1024341023,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "火焰球：異常機率提升９",
        "effect": {
          "statusChanceMultiplier": 10,
          "statusFamily": "abnormal",
          "notes": "依官方效果資料 22010109，成功率變成 10 倍。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。",
        "moveId": 780
      },
      {
        "cell": 1024341024,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 780,
        "value": 2,
        "name": "火焰球：威力+2"
      },
      {
        "cell": 1024341025,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "火焰球：攻擊時速度提升Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 780,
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
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。",
        "moveId": 780
      },
      {
        "cell": 1024341026,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "火焰球：攻擊灼傷中的對手時攻擊防禦２↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 780,
              "if": {
                "k": "targetStatusKind",
                "kind": "burn"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "target",
                  "stat": "atk",
                  "n": -2
                },
                {
                  "op": "stat",
                  "who": "target",
                  "stat": "def",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的攻擊和防禦２階段。",
        "moveId": 780
      },
      {
        "cell": 1024341027,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "火熱起來吧～！：訓練家招式後下次不消耗計量槽Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12436,
              "do": [
                {
                  "op": "freeNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會讓我方全體拍組變成下次計量槽消耗０狀態。",
        "moveId": 12436
      },
      {
        "cell": 1024341028,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1024341029,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1024341030,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1024341031,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "沙暴無效",
        "effect": {
          "notes": "沙暴持續傷害尚未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1024341032,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6144,
        "value": 5,
        "name": "流星之電光一閃：威力+5"
      },
      {
        "cell": 1024341033,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6144,
        "value": 5,
        "name": "流星之電光一閃：威力+5"
      },
      {
        "cell": 1024341034,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6144,
        "value": 5,
        "name": "流星之電光一閃：威力+5"
      },
      {
        "cell": 1024341035,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1024341036,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次危機時ＨＰ回復４",
        "effect": {
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 40
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1024341037,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024341038,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後賦予物理／特殊增強(２)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1024341039,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1024341040,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1024341041,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 780,
        "value": 10,
        "name": "火焰球：命中率+10"
      },
      {
        "cell": 1024341042,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 780,
        "value": 2,
        "name": "火焰球：威力+2"
      },
      {
        "cell": 1024341043,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 780,
        "value": 2,
        "name": "火焰球：威力+2"
      },
      {
        "cell": 1024341044,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10,
        "name": "防禦+10"
      },
      {
        "cell": 1024341045,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "火熱起來吧～！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12436,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12436,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
        "moveId": 12436
      },
      {
        "cell": 1024341046,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "盡情享受吧！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12435,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12435,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
        "moveId": 12435
      },
      {
        "cell": 1024341047,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "盡情享受吧！：回復招式後ＨＰ中回復Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12435,
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當使出有回復效果的招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "moveId": 12435
      },
      {
        "cell": 1024341048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 201301,
        "value": 25,
        "name": "樂趣閃耀極致光輝之太晶爆發：威力+25"
      },
      {
        "cell": 1024341049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 201301,
        "value": 25,
        "name": "樂趣閃耀極致光輝之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 18020901,
        "name": "全種類下降無效",
        "desc": "所有的能力都不會降低。",
        "key": "gloriaImpervious",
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
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "gloriaTeamTriage",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "gloriaDebutMoveBoost",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "gloriaDebutSyncBoost",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ]
      }
    ],
    "notes": [
      "開場立即太晶化，可使用太晶爆發・金紅。",
      "精確生命值、挺住、隊伍被動減傷和部分防禦石盤效果未模擬。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
