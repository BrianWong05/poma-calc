/* 大吾（偵探）＆長毛狗 — 來源：brybry 遊戲資料表（trainerId 10090410000，2026-12-14 取得，首次推出 2023-03-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10090410000",
    "releaseDate": "2023-03-31",
    "name": "大吾（偵探）＆長毛狗",
    "short": "大吾（偵探）",
    "mon": "長毛狗",
    "type": "normal",
    "weak": "fighting",
    "role": "tech",
    "rarity": 5,
    "category": "special",
    "exRole": null,
    "tags": [
      "一般",
      "豐緣",
      "特別服裝",
      "石頭愛好者",
      "宇宙中心"
    ],
    "themeSkills": [
      {
        "tag": "一般",
        "type": "normal",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "豐緣",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "特別服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "石頭愛好者",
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
        102,
        181,
        256,
        553,
        617,
        681,
        873
      ],
      "atk": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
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
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        18,
        55,
        91,
        234,
        262,
        290,
        374
      ]
    },
    "moves": [
      {
        "id": 33,
        "name": "撞擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 25,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19160,
        "name": "絕佳強化",
        "desc": "讓我方變成下次效果絕佳威力提升狀態。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "seNext",
            "who": "allyTarget"
          }
        ]
      },
      {
        "id": 6013,
        "name": "制縛之瞪眼",
        "desc": "【開放條件】對手的場地上有屬性抵抗降低的寶可夢時【封印條件】對手的場地上變為沒有屬性抵抗降低的寶可夢時招式必定會命中。降低對手的攻擊、防禦和速度２階段。讓對手陷入無法閃避狀態。讓對手陷入禁止替換狀態。",
        "group": "buddy",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 3,
        "target": "oppAll",
        "requires": {
          "k": "enemyRebuff"
        },
        "requiresLabel": "對手要有屬性抵抗降低",
        "onUse": [
          {
            "op": "stat",
            "who": "opps",
            "stat": "atk",
            "n": -2
          },
          {
            "op": "stat",
            "who": "opps",
            "stat": "def",
            "n": -2
          },
          {
            "op": "stat",
            "who": "opps",
            "stat": "spe",
            "n": -2
          },
          {
            "op": "status",
            "who": "opps",
            "kind": "noEvade"
          },
          {
            "op": "status",
            "who": "opps",
            "kind": "restrained"
          }
        ],
        "notes": "「讓對手陷入無法閃避狀態」「讓對手陷入禁止替換狀態」用 status noEvade／restrained（對手全體）表示。Move 標籤 SureHit：必定會命中（變化招式，不影響輸出）。開放條件「對手的場地上有屬性抵抗降低的寶可夢時」用引擎的 enemyRebuff（對手任一屬性抵抗降低）表示。"
      },
      {
        "id": 10906,
        "name": "破解謎團！",
        "desc": "提高我方的速度２階段。提高我方的下次物理招式威力增強３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spe",
            "n": 2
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
      "id": 96600,
      "name": "揭發事件真相之一般衝擊",
      "desc": "對手的防禦降低得越多，威力就越大。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "def"
      ],
      "notes": "「對手的防禦降低得越多，威力就越大」遊戲資料沒有倍率數字，依引擎既有的 powerByTargetDrops（降低的階數 ÷ 6，最多 ×2）估算。"
    },
    "max": null,
    "passives": [
      {
        "id": 17063101,
        "name": "首次攻擊時弱點屬性抵抗↓",
        "desc": "首次使出招式攻擊成功時，會降低對手的弱點屬性的屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "weak",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 17063209,
        "name": "訓練家招式後僅限一次異常狀態妨害無效化Ｇ９",
        "desc": "在訓練家使出招式時，會讓我方全體拍組變成異常狀態妨害賦予無效狀態。此效果在對戰中僅會發揮１次。",
        "triggers": [
          {
            "on": "afterTrainer",
            "firstForTrigger": true,
            "do": [
              {
                "op": "conditionNull",
                "who": "allies"
              }
            ]
          }
        ]
      },
      {
        "id": 18107209,
        "name": "攻擊無法閃避中的對手時速度提升Ｇ９",
        "desc": "當對手陷入無法閃避狀態且使出招式攻擊成功時，會提高我方全體拍組的速度１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "noEvade"
            },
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
        "notes": "「當對手陷入無法閃避狀態」看攻擊的目標（targetStatusKind noEvade）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009041000,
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
        "cell": 1009041001,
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
        "cell": 1009041002,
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
        "cell": 1009041003,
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
        "cell": 1009041004,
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
        "cell": 1009041005,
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
        "cell": 1009041006,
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
        "cell": 1009041007,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009041008,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "撞擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 33,
        "value": 4
      },
      {
        "cell": 1009041009,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009041010,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "撞擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 33,
        "value": 4
      },
      {
        "cell": 1009041011,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "撞擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 33,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 33,
              "requireHit": true,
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
        "cell": 1009041012,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "撞擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 33,
        "value": 4
      },
      {
        "cell": 1009041013,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "撞擊：對手中招後賦予混亂４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 33,
        "effect": {
          "id": 17040704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 33,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50％機率混亂，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1009041014,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "首次上場時場地招式計量槽加速",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12010801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1009041015,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "速度+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1009041016,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "首次拍組招式後下次不消耗計量槽Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17047201,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1009041017,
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
        "cell": 1009041018,
        "x": -3,
        "y": 1,
        "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009041019,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009041020,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "訓練家出招後防禦特防提升２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18102602,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1,
                  "chance": 0.3
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1,
                  "chance": 0.3,
                  "sameRoll": true
                }
              ]
            }
          ],
          "notes": "30％機率，依「有機率的追加效果」設定（預設當作沒發生）。「在訓練家使出招式時」依自己的訓練家招式解讀（afterTrainer）。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，有３０％的機率會提高自己的防禦和特防１階段。"
      },
      {
        "cell": 1009041021,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009041022,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "攻擊無法閃避中的對手時招式計量槽↑９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12022109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "noEvade"
              },
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「當對手陷入無法閃避狀態」看攻擊的目標（targetStatusKind noEvade）。"
        },
        "encoded": true,
        "desc": "當對手陷入無法閃避狀態且使出招式攻擊成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009041023,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "破解謎團！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10906,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10906,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10906,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009041024,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "攻擊無法閃避中的對手時賦予畏縮４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17064204,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "noEvade"
              },
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "「當對手陷入無法閃避狀態」看每個被打中的對手（hitTargetIf targetStatusKind noEvade）。50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入無法閃避狀態且使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1009041025,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "破解謎團！：我方中招後賦予物理增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10906,
        "effect": {
          "id": 17048809,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10906,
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
          "notes": "破解謎團！的對象是單一隊友，提升的是受到招式效果影響的那一位（allyTarget）。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1009041026,
        "x": 2,
        "y": -1,
        "z": -1,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1009041027,
        "x": 3,
        "y": -2,
        "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009041028,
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
        "cell": 1009041029,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009041030,
        "x": 3,
        "y": -3,
        "z": 0,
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
        "cell": 1009041031,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "首次拍組招式後挺住",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17043401,
          "notes": "首次使出拍組招式時變成挺住狀態：只影響我方生存，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1009041032,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "首次拍組招式後訓練家招式次數回復１",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16020601,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 10906,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 19160,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式是破解謎團！（10906）和道具絕佳強化（19160）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      },
      {
        "cell": 1009041033,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "沙暴時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1009041034,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "首次拍組招式後計數加速２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010302,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1009041035,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009041036,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009041037,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009041038,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009041039,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "撞擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 33,
        "value": 4
      },
      {
        "cell": 1009041040,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009041041,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "撞擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 33,
        "value": 4
      },
      {
        "cell": 1009041042,
        "x": -2,
        "y": 5,
        "z": -3,
        "name": "絕佳強化：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19160,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009041043,
        "x": -3,
        "y": 6,
        "z": -3,
        "name": "首次上場時速度提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18101101,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1009041044,
        "x": -1,
        "y": 5,
        "z": -4,
        "name": "攻擊禁止替換中的對手時命中率↓９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18107609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "restrained"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「當對手陷入禁止替換狀態」看每個被打中的對手（hitTargetIf targetStatusKind restrained）。"
        },
        "encoded": true,
        "desc": "當對手陷入禁止替換狀態且使出招式攻擊成功時，會降低對手的命中率１階段。"
      },
      {
        "cell": 1009041045,
        "x": -2,
        "y": 6,
        "z": -4,
        "name": "對手禁止替換時拍組招式威力↑９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16013009,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatusKind",
                "kind": "restrained"
              }
            }
          ],
          "notes": "等級 9 → 拍組招式威力 +90%（通用規則：等級 × 10%，和 PoMaTools 相同），條件看攻擊的目標。"
        },
        "encoded": true,
        "desc": "當對手陷入禁止替換狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1009041046,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "揭發事件真相之一般衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 96600,
        "value": 25
      },
      {
        "cell": 1009041047,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "揭發事件真相之一般衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 96600,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex99032001",
        "id": 99032001,
        "name": "大吾（偵探）的全心全意",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。首次上場時，會讓我方全體拍組變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -2
              },
              {
                "op": "seNext",
                "who": "allies"
              }
            ]
          }
        ]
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
        ]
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
        ]
      },
      {
        "key": "ex17085605",
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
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
        ]
      }
    ],
    "notes": [
      "分類 special（Trainer 表 exclusivity 4、scoutMethod 1；PoMaTools meta.exclusivity 4）。體系 技術型（Trainer.role 3，引擎 tech）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；PoMaTools meta.exRole 為 −1（還沒有 EX 體系），所以 exRole 是 null；PoMaTools 的 hasEX 為 true（有 EX 立繪）。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2023-03-31 取自 PoMaTools 的 _startDate（1680242400000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false），所以 max、saPassive 為 null。Trainer 表與 PoMaTools 的屬性（一般）、弱點（格鬥）一致。",
      "制縛之瞪眼讓對手全體陷入無法閃避狀態（48 秒，攻擊這些對手必定命中）和禁止替換狀態（到該對手使出寶可夢招式 5 次）；持續時間是 PasioNavi 的值，遊戲資料沒寫，對戰設定可以改。依這兩個狀態發動的被動與石盤（攻擊無法閃避中的對手時速度提升Ｇ９、招式計量槽↑９、賦予畏縮４，攻擊禁止替換中的對手時命中率↓９，對手禁止替換時拍組招式威力↑９）都看對手的狀態。",
      "制縛之瞪眼的開放條件「對手的場地上有屬性抵抗降低的寶可夢時」用 enemyRebuff（任一屬性抵抗降低）表示；這組自己的被動「首次攻擊時弱點屬性抵抗↓」就能開放。",
      "絕佳強化是寶可夢的道具類招式（Move.user 為寶可夢、u3=2）、破解謎團！是訓練家招式，綁在它們身上的石盤效果用 afterTrainer 加 moveId；首次拍組招式後訓練家招式次數回復１兩招都回復。",
      "揭發事件真相之一般衝擊「對手的防禦降低得越多，威力就越大」依 powerByTargetDrops 估算（降低階數 ÷ 6，最多 ×2），遊戲資料沒有倍率數字，是推測。",
      "石盤有機率的效果（招式後招式計量槽增加３ 40％、招式後招式次數回復２ 30％、對手中招後賦予混亂４ 50％、訓練家出招後防禦特防提升２ 30％）依設定「有機率的追加效果」當作沒發生或發生。石盤未編碼：沙暴無效、挺住類效果只影響我方生存；解除異常狀態用引擎的 cureFirst 表示。「沙暴時招式計量槽加速２」用 gaugeAccel（沙暴）表示，數值依階級 N×25％的既有算法，官方效果資料 12010402 也是 +50%。",
      "專屬幸運技能：大吾（偵探）的全心全意（道具 540000000143，PotentialLot 707014，只有這一項）；塔專用潛能餅乾（道具 540000000409，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
