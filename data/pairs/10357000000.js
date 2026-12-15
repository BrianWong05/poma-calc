/* 烏栗＆蜜集大蛇 — 來源：brybry 遊戲資料表（trainerId 10357000000，2026-12-13 取得，首次推出 2025-08-18）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10357000000",
    "releaseDate": "2025-08-18",
    "name": "烏栗＆蜜集大蛇",
    "short": "烏栗",
    "mon": "蜜集大蛇",
    "type": "fighting",
    "weak": "flying",
    "role": "field",
    "rarity": 5,
    "category": "master",
    "exRole": "tech",
    "tags": [
      "格鬥",
      "帕底亞",
      "勁敵",
      "冠軍",
      "藍莓學園"
    ],
    "themeSkills": [
      {
        "tag": "格鬥",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "冠軍",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "藍莓學園",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        110,
        186,
        258,
        544,
        604,
        664,
        844
      ],
      "atk": [
        21,
        69,
        114,
        290,
        330,
        370,
        490
      ],
      "def": [
        18,
        42,
        63,
        151,
        171,
        191,
        251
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
        13,
        37,
        58,
        146,
        166,
        186,
        246
      ],
      "spe": [
        12,
        52,
        91,
        245,
        277,
        309,
        405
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
        ]
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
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
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ],
        "notes": "回復 HP，用 healMaxHp 表示。"
      },
      {
        "id": 6139,
        "name": "果實熟紅的大晴天",
        "desc": "【開放條件】自己的ＨＰ為５０％以上時【封印條件】自己的ＨＰ不到５０％時會將天氣變成日照強烈的狀態。自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的下次拍組招式威力增強２階段。",
        "group": "buddy",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 3,
        "target": "allyAll",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          },
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "sync",
            "n": 2
          }
        ],
        "requires": "hpAtLeastHalf",
        "requiresLabel": "自己的ＨＰ為５０％以上時",
        "notes": "開放條件「自己的ＨＰ為５０％以上時」、封印條件「自己的ＨＰ不到５０％時」以 requires: hpAtLeastHalf 表示，使用當下檢查自己的 HP。"
      },
      {
        "id": 13570,
        "name": "使出全力！",
        "desc": "提高我方的攻擊６階段。提高我方的擊中要害率３階段。讓我方變成附帶回復狀態。",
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
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 6
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "「讓我方變成附帶回復狀態」是持續回復 HP，引擎不模擬 HP 回復量，未編碼。"
      }
    ],
    "sync": {
      "id": 200701,
      "name": "從零再次開始之太晶爆發",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fighting",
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
        "notes": "我方受招式攻擊時的減傷尚未模擬。"
      },
      {
        "id": 33010701,
        "name": "首次上場時格鬥屬性拍組太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為格鬥屬性。",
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
        "id": 99028701,
        "name": "甘露之蜜汁蘋果",
        "desc": "使出招式攻擊成功時，會降低對手的閃避率１階段。當天氣為日照強烈且使出招式攻擊成功時，會降低對手的防禦１階段。當領域為拳頭領域且使出招式攻擊成功時，會降低對手的特防１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "eva",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -1,
                "if": {
                  "k": "sunny"
                }
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1,
                "if": {
                  "k": "zone",
                  "type": "fighting"
                }
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：18049009 攻擊時閃避率下降、18123209 晴天時攻擊時防禦下降、18123309 拳頭領域時攻擊時特防下降。"
      },
      {
        "id": 16014201,
        "name": "依對手能力降幅拍組招式威力提升",
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。",
        "power": [{ "scope": "sync", "perTotalStage": 0.06666666666666667, "cap": 1.2, "target": "enemy" }],
        "notes": "遊戲資料沒有倍率數字。每階 +6.67%、上限 +120%（降低 18 階），和石盤的同名格子相同：PoMaTools 的被動資料把這個被動（id 16014201）歸類為「對手所有能力降幅加總」的拍組招式加成，倍率表每階約 +6.67%、18 階 +120%。把這個目標對手所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）降低的階數加總，上升的不算。"
      },
      {
        "id": 99028601,
        "name": "北上的陽光",
        "desc": "當自己使天氣變成日照強烈時，會將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）當我方使天氣、場地或領域生效時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "selfSetWeather",
            "if": {
              "k": "setField",
              "key": "sunny"
            },
            "do": [
              {
                "op": "zone",
                "type": "fighting",
                "ex": false
              }
            ]
          },
          {
            "on": "teamSetWeather",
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
          },
          {
            "on": "teamSetTerrain",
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
          },
          {
            "on": "teamSetZone",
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
        ],
        "notes": "這是太晶形態的被動（MonsterVariation form 7 passive2），不在 Trainer 表的被動欄；這組拍組首次上場就太晶化，所以收進被動。PassiveSkillChild：19057701 自身引發晴天時變成拳頭領域、17085009 我方引發天氣／場地／領域時賦予物理／特殊增強(１)Ｇ９。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1035700000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1035700001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1035700002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1035700003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1035700004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1035700005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1035700006,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "晴天＆拳頭領域時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19059003,
          "extends": [
            {
              "field": "weather",
              "key": "sunny",
              "sec": 30
            },
            {
              "field": "zone",
              "key": "fighting",
              "sec": 30
            }
          ],
          "notes": "時間延長３以 30 秒表示（階級 ３ × 10 秒）。"
        },
        "encoded": true,
        "desc": "天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。領域變成拳頭領域的瞬間在場上時，會延長拳頭領域的持續時間。"
      },
      {
        "cell": 1035700007,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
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
                  "moveId": 19000,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "moveId": 6139,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "資料沒有指明是哪一招「自己的招式」：這組拍組有使用次數限制的寶可夢招式是傷藥（２次）和果實熟紅的大晴天（３次），兩招都回復；沿用 10289100000 對同一格的編碼。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1035700008,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1035700009,
        "x": 3, "y": -1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1035700010,
        "x": 2, "y": 0, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1035700011,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1035700012,
        "x": 1, "y": 2, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1035700013,
        "x": 2, "y": 1, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "HP 回復量不影響輸出（引擎只追蹤「HP 全滿」，不計回復量），未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1035700014,
        "x": 3, "y": 0, "z": -3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "拍組招式後下次計量槽消耗０",
        "kind": "passive",
        "effect": {
          "id": 17043201,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1035700015,
        "x": 2, "y": 2, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿時上場會變成挺住狀態：只影響我方 HP，引擎沒有對應條件，未編碼。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1035700016,
        "x": 3, "y": 1, "z": -4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "傷藥：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1035700017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1035700018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1035700019,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1035700020,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1035700021,
        "x": -2, "y": -2, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1035700022,
        "x": -1, "y": -3, "z": 4,
        "energy": 7,
        "orbs": 84,
        "name": "果實熟紅的大晴天：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 6139,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 6139,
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
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1035700023,
        "x": -3, "y": -2, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "使出全力！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 13570,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13570,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13570,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1035700024,
        "x": -2, "y": -3, "z": 5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時攻擊招式威力↓２",
        "kind": "passive",
        "effect": {
          "id": 13021302,
          "notes": "日照強烈時減輕受到招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1035700025,
        "x": -1, "y": -4, "z": 5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "晴天時回復自己的 HP 不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1035700026,
        "x": -3, "y": -3, "z": 6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "晴天時寶可夢出招後下次效果絕佳威力提升４",
        "kind": "passive",
        "effect": {
          "id": 17044304,
          "triggers": [
            {
              "on": "afterMove",
              "if": {
                "k": "sunny"
              },
              "do": [
                {
                  "op": "seNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈且在寶可夢使出招式時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1035700027,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時威力提升Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 13081002,
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "sunny"
              }
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1035700028,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1035700029,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1035700030,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1035700031,
        "x": 3, "y": -4, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "攻擊下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020101,
          "statImmune": [
            "atk"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1035700032,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "太晶爆發・黃玉：威力+2",
        "kind": "power",
        "moveId": 4041,
        "value": 2
      },
      {
        "cell": 1035700033,
        "x": 1, "y": -4, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "太晶爆發・黃玉：威力+2",
        "kind": "power",
        "moveId": 4041,
        "value": 2
      },
      {
        "cell": 1035700034,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "太晶爆發・黃玉：威力+2",
        "kind": "power",
        "moveId": 4041,
        "value": 2
      },
      {
        "cell": 1035700035,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "太晶爆發・黃玉：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 4041,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 4041,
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
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1035700036,
        "x": 1, "y": -5, "z": 4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "拳頭領域時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12011702,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "fighting"
              }
            }
          ],
          "notes": "拳頭領域時計量槽累積 ×[1＋2×25%÷拍組數]。"
        },
        "encoded": true,
        "desc": "當領域為拳頭領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1035700037,
        "x": 3, "y": -6, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "命中時賦予拍組招式增強(１)９",
        "kind": "passive",
        "effect": {
          "id": 17076609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "sync",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「若使出有連續效果的招式，則在每次攻擊命中時都會提高」：這組拍組沒有連續攻擊的招式，不需要另外重複。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，會提高自己的下次拍組招式威力增強１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會提高自己的下次拍組招式威力增強１階段。"
      },
      {
        "cell": 1035700038,
        "x": 2, "y": -6, "z": 4,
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
        "cell": 1035700039,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1035700040,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1035700041,
        "x": -2, "y": 2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "廣域破壞：威力+4",
        "kind": "power",
        "moveId": 784,
        "value": 4
      },
      {
        "cell": 1035700042,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "廣域破壞：威力+4",
        "kind": "power",
        "moveId": 784,
        "value": 4
      },
      {
        "cell": 1035700043,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "廣域破壞：威力+4",
        "kind": "power",
        "moveId": 784,
        "value": 4
      },
      {
        "cell": 1035700044,
        "x": -2, "y": 3, "z": -1,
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
              "moveId": 784,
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
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1035700045,
        "x": -1, "y": 3, "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "廣域破壞：攻擊時賦予束縛４",
        "kind": "passive",
        "moveId": 784,
        "effect": {
          "id": 17061704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 784,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1035700046,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "廣域破壞：攻擊時命中率下降９",
        "kind": "passive",
        "moveId": 784,
        "effect": {
          "id": 18049109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 784,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。"
      },
      {
        "cell": 1035700047,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手妨害狀態時威力↑３",
        "kind": "passive",
        "effect": {
          "id": 13012203,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "targetInterference"
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛時招式威力 +30%（階級 3 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1035700048,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "從零再次開始之太晶爆發：威力+25",
        "kind": "power",
        "moveId": 200701,
        "value": 25
      },
      {
        "cell": 1035700049,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "從零再次開始之太晶爆發：威力+25",
        "kind": "power",
        "moveId": 200701,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12010202",
        "id": 12010202,
        "name": "晴天時招式計量槽加速２",
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "sunny"
            }
          }
        ],
        "notes": "烏栗專用潛能餅乾（itemId 540000000136，PotentialLot 707003）。晴天時計量槽累積 ×[1＋2×25%÷拍組數]。"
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
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。塔專用潛能餅乾１（itemId 542000000001，PotentialLot 707008，三選一之一）。"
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
        "notes": "塔專用潛能餅乾１（itemId 542000000001，PotentialLot 707008，三選一之一）。"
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
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。塔專用潛能餅乾１（itemId 542000000001，PotentialLot 707008，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 5、PoMaTools exRole 3：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role field、exRole tech。這個版本的 Trainer 表沒有 EX 體系欄位，exRole 取自 PoMaTools。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，這組拍組在 ScoutPickup 裡只出現在 includePairTypes 只有 MasterFair 的搜尋（大師精選），所以歸類為大師；首次推出日期 2025-08-18 取自 PoMaTools 的 _startDate（UTC），與遊戲內 14:00 開放（UTC+8）相符。",
      "太晶化：被動「首次上場時格鬥屬性拍組太晶化」讓烏栗上場就太晶化，太晶屬性＝這組拍組的屬性（格鬥）；起始形態已編碼為太晶化，teraMove 為太晶爆發・黃玉。太晶形態的被動「北上的陽光」收進 passives。Monster 表沒有「拍組太晶化中５種能力↑」，所以沒有 teraScale。",
      "太晶爆發・黃玉「降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段」由遊戲抽選，依「隨機抽選的效果」設定（預設當作沒發生）；有５０％的機率再發揮一次（威力變成２倍、再降一種能力）：再降一次依「有機率的追加效果」設定，機率性的威力倍增引擎沒有對應機制，未模擬。",
      "果實熟紅的大晴天的開放／封印條件（自己的ＨＰ是否在５０％以上）以 requires: hpAtLeastHalf 表示；次數 3、使用時天氣變成日照強烈、減少自己的拍組倒數 1、提高我方全體下次拍組招式威力增強 2 階段。",
      "使出全力！的「附帶回復狀態」、傷藥的 HP 回復量都只影響我方 HP，未模擬。",
      "「帕底亞的先驅」減輕我方全體受到招式攻擊時的傷害（含帕底亞標籤加成）只影響我方受傷，未模擬。",
      "石盤「無傷上場時挺住」「晴天時ＨＰ回復１」「晴天時攻擊招式威力↓２」「傷藥：ＨＰ回復量增加１」只影響我方 HP 或受傷，未模擬；「攻擊下降無效」用 statImmune。",
      "石盤「晴天＆拳頭領域時間延長３」以 30 秒表示（階級 ３ × 10 秒）；「首次拍組招式後招式次數回復１」資料沒有指明是哪一招，編碼為回復傷藥和果實熟紅的大晴天各 1 次（比照 10289100000）。",
      "石盤「晴天時威力提升Ｇ２」「對手妨害狀態時威力↑３」依「階級 × 10%」通用規則，遊戲資料沒有直接寫數字；「依攻擊升幅拍組招式↑」沿用引擎既有編碼（每階 16.7%，最多 +100%）。",
      "石盤「招式後招式計量槽增加３」40％、「招式後招式次數回復２」30％、「晴天時寶可夢出招後下次效果絕佳威力提升４」50％、「攻擊時賦予束縛４」50％，依「有機率的追加效果」設定。",
      "石盤「命中時賦予拍組招式增強(１)９」掛在寶可夢招式上，每次攻擊命中提高下次拍組招式威力增強 1 階段（這組拍組沒有連續攻擊招式）。",
      "專屬幸運技能：「晴天時招式計量槽加速２」為烏栗專用潛能餅乾（itemId 540000000136）；「天氣場地領域變化時計量槽加速２」「擊中要害時威力提升３」「天氣場地領域變化時拍組招式↑Ｇ２」為塔專用潛能餅乾１（itemId 542000000001，三選一）。與 PoMaTools 的 luckCookies 一致。",
      "沒有極巨化、超級進化或超覺醒資料。"
    ],
    "teraMove": {
      "id": 4041,
      "name": "太晶爆發・黃玉",
      "desc": "降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。（降低對手全體拍組的相同能力。）即使對象為複數，招式的威力也不會降低。有５０％的機率還會再發揮下列所有效果。威力會變成２倍。降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。（降低對手全體拍組的相同能力。）",
      "group": "move",
      "type": "fighting",
      "cat": "phys",
      "power": 150,
      "acc": 100,
      "gauge": 2,
      "uses": 0,
      "target": "oppAll",
      "noSpread": true,
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "notes": "降低哪一種能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率其中一種２階段，對手全體相同）是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；50% 機率再降一次依「有機率的追加效果」設定。50% 機率「威力變成２倍」引擎沒有機率性的威力倍率，未模擬。",
      "onHit": [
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
        },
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
          "n": -2,
          "chance": 0.5
        }
      ]
    }
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
