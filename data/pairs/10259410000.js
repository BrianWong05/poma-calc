/* 索妮亞（學院）＆鋼鎧鴉 — 來源：brybry 遊戲資料表（trainerId 10259410000，2026-12-14 取得，首次推出 2026-04-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10259410000",
    "releaseDate": "2026-04-14",
    "name": "索妮亞（學院）＆鋼鎧鴉",
    "short": "索妮亞（學院）",
    "mon": "鋼鎧鴉",
    "type": "steel",
    "weak": "electric",
    "role": "support",
    "rarity": 5,
    "category": "special",
    "exRole": "field",
    "tags": [
      "鋼",
      "伽勒爾",
      "特別服裝",
      "太陽眼鏡",
      "帕希歐學院"
    ],
    "themeSkills": [
      {"tag": "鋼", "hp": 60},
      {"tag": "伽勒爾", "hp": 13},
      {"tag": "特別服裝", "hp": 15},
      {"tag": "太陽眼鏡", "hp": 15},
      {"tag": "帕希歐學院", "hp": 15}
    ],
    "stats": {
      "hp": [110, 188, 263, 560, 624, 688, 880],
      "atk": [10, 39, 66, 176, 200, 224, 296],
      "def": [15, 55, 94, 248, 280, 312, 408],
      "spa": [10, 27, 42, 108, 120, 132, 168],
      "spd": [14, 53, 89, 232, 264, 296, 392],
      "spe": [11, 50, 86, 229, 261, 293, 389]
    },
    "moves": [
      {
        "id": 232,
        "name": "金屬爪",
        "desc": "有１０％的機率會提高自己的攻擊１階段。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 21,
        "acc": 95,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 1,
            "chance": 0.1
          }
        ],
        "notes": "「有１０％的機率會提高自己的攻擊１階段」依進階設定「有機率的追加效果」處理（預設當作沒發生）。"
      },
      {
        "id": 19002,
        "name": "好傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的６０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 60
          }
        ]
      },
      {
        "id": 6190,
        "name": "鋼翼・黑鋼",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無將領域變成鋼鐵領域。（鋼鐵領域會提高鋼屬性的攻擊的威力。）提高我方全體拍組的防禦和特防２階段。",
        "group": "buddy",
        "type": "steel",
        "cat": "phys",
        "power": 200,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "requires": "ownMoveUsed",
        "requiresLabel": "自己使出１次招式時",
        "onHit": [
          {
            "op": "zone",
            "type": "steel",
            "ex": false
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          }
        ],
        "notes": "開放條件「自己使出１次招式時」、封印條件「無」：開放後不再封印，以 requires ownMoveUsed 表示。「將領域變成鋼鐵領域」放在 onHit，會觸發自己的「自身引發鋼鐵領域時」被動。"
      },
      {
        "id": 12595,
        "name": "我要青春一下囉！",
        "desc": "提高我方全體拍組的攻擊和特攻４階段。提高我方全體拍組的命中率１階段。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "acc",
            "n": 1
          },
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
    "sync": {
      "id": 125900,
      "name": "學習中的年輕博士之鋼之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "steel",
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
        "id": 99040501,
        "name": "翱翔於伽勒爾天空的黑鋼",
        "desc": "當自己使鋼鐵領域生效時，會發揮下列所有效果。讓發動拍組招式所需的行動數減少１次。讓我方場地變成伽勒爾鬥陣（防禦）。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "selfSetZone",
            "zoneType": "steel",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "circle",
                "key": "galar_def",
                "name": "伽勒爾鬥陣（防禦）",
                "cat": "def",
                "tag": "伽勒爾"
              },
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
        "notes": "PassiveSkillChild：15016001 自身引發鋼鐵領域時計數加速１、19065001 自身引發鋼鐵領域時場地變成伽勒爾鬥陣（防禦）、17093109 自身引發鋼鐵領域時賦予物理／特殊增強(１)Ｇ9。用 selfSetZone（zoneType steel）表示；EX 場地型（exRole field）首次使出拍組招式時若拍組招式是鋼屬性，引擎會把領域變成鋼鐵領域，也會觸發這個被動。"
      },
      {
        "id": 99040601,
        "name": "所向無敵的威懾羽翼",
        "desc": "領域變成鋼鐵領域的瞬間在場上時，會延長鋼鐵領域的持續時間。我方場地變成伽勒爾鬥陣（防禦）的瞬間在場上時，會延長伽勒爾鬥陣（防禦）的持續時間。",
        "extends": [
          {
            "field": "circle",
            "key": "galar_def",
            "sec": 30
          },
          {
            "field": "zone",
            "key": "steel",
            "sec": 30
          }
        ],
        "notes": "PassiveSkillChild：19057003 伽勒爾鬥陣（防禦）時間延長３、19027803 鋼鐵領域時間延長３（等級 3 → 延長 30 秒，延長 N = N×10 秒）。"
      },
      {
        "id": 18127801,
        "name": "能力下降反彈",
        "desc": "被對手降低能力時，會反彈該能力下降的效果。",
        "reflectStatDrop": true,
        "notes": "以 reflectStatDrop 表示：對手的招式或被動降低能力時，自己不會降低，改由出招的對手降低同樣的階段（PoMaTools、PasioNavi 線上拍組資料 mode reflect、target_scope inflicting_enemy 一致，2026-12-20 核對）；比能力下降防禦狀態先處理，兩站都沒寫，是推測。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1025941000,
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
        "cell": 1025941001,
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
        "cell": 1025941002,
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
        "cell": 1025941003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025941004,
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
        "cell": 1025941005,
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
        "cell": 1025941006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025941007,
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
        "cell": 1025941008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025941009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "金屬爪：威力+4",
        "kind": "power",
        "moveId": 232,
        "value": 4
      },
      {
        "cell": 1025941010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "金屬爪：威力+4",
        "kind": "power",
        "moveId": 232,
        "value": 4
      },
      {
        "cell": 1025941011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "金屬爪：威力+4",
        "moveLevel": 2,
        "kind": "power",
        "moveId": 232,
        "value": 4
      },
      {
        "cell": 1025941012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025941013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "name": "解除異常狀態",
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
        "cell": 1025941014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "name": "攻擊時賦予束縛9",
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17061709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap"
                }
              ]
            }
          ],
          "notes": "等級 9 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1025941015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 7,
        "orbs": 84,
        "name": "好傷藥：招式後招式次數回復1",
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19002,
        "effect": {
          "id": 13060201,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19002,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19002,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1025941016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "name": "攻擊時防禦下降９",
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18040709,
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
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1025941017,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025941018,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025941019,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "鋼翼・黑鋼：威力+2",
        "kind": "power",
        "moveId": 6190,
        "value": 2
      },
      {
        "cell": 1025941020,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "鋼翼・黑鋼：威力+2",
        "kind": "power",
        "moveId": 6190,
        "value": 2
      },
      {
        "cell": 1025941021,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "鋼翼・黑鋼：威力+2",
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6190,
        "value": 2
      },
      {
        "cell": 1025941022,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "name": "鋼翼・黑鋼：招式後招式計量槽增加3",
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6190,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6190,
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
        "cell": 1025941023,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "name": "解除妨害狀態",
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1025941024,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 10,
        "orbs": 120,
        "name": "無傷上場時挺住",
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "無傷上場時挺住：只影響我方受到的傷害，引擎未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1025941025,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "name": "擊中要害無效",
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1025941026,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025941027,
        "x": 2,
        "y": -3,
        "z": 1,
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
        "cell": 1025941028,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025941029,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "鋼翼・黑鋼：威力+2",
        "kind": "power",
        "moveId": 6190,
        "value": 2
      },
      {
        "cell": 1025941030,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "鋼翼・黑鋼：威力+2",
        "kind": "power",
        "moveId": 6190,
        "value": 2
      },
      {
        "cell": 1025941031,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "name": "我要青春一下囉！：招式後招式次數回復2",
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12595,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12595,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12595,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1025941032,
        "x": 3,
        "y": -5,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1025941033,
        "x": 2,
        "y": -5,
        "z": 3,
        "energy": 9,
        "orbs": 108,
        "name": "鋼鐵領域時招式計量槽加速2",
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011302,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "steel"
              }
            }
          ],
          "notes": "鋼鐵領域時招式計量槽加速２，沿用引擎既有的 N × 25% 算法。"
        },
        "encoded": true,
        "desc": "當領域為鋼鐵領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1025941034,
        "x": 1,
        "y": -5,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "name": "鋼翼・黑鋼：首次招式後招式次數回復1",
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 6190,
        "effect": {
          "id": 16021201,
          "triggers": [
            {
              "on": "afterMove",
              "firstMoveUse": true,
              "requireHit": true,
              "moveId": 6190,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 6190,
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1025941035,
        "x": 3,
        "y": -6,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "name": "鋼鐵領域時ＨＰ回復1",
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17060801,
          "notes": "鋼鐵領域時寶可夢每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為鋼鐵領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1025941036,
        "x": 2,
        "y": -6,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "name": "鋼鐵領域時異常狀態妨害無效Ｇ",
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17013701,
          "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"],
          "immuneIf": { "k": "zone", "type": "steel" }
        },
        "encoded": true,
        "desc": "當領域為鋼鐵領域時，我方全體拍組不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。"
      },
      {
        "cell": 1025941037,
        "x": -2,
        "y": 2,
        "z": 0,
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
        "cell": 1025941038,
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
        "cell": 1025941039,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "金屬爪：威力+4",
        "kind": "power",
        "moveId": 232,
        "value": 4
      },
      {
        "cell": 1025941040,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "金屬爪：威力+4",
        "kind": "power",
        "moveId": 232,
        "value": 4
      },
      {
        "cell": 1025941041,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "金屬爪：招式後招式計量槽增加3",
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 232,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 232,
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
        "cell": 1025941042,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "金屬爪：命中率+5",
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 232,
        "value": 5
      },
      {
        "cell": 1025941043,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "拍組招式後附帶回復Ｇ",
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17043301,
          "notes": "拍組招式後讓我方全體附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1025941044,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "name": "拍組招式後賦予物理／特殊增強(１)Ｇ9",
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17085509,
          "triggers": [
            {
              "on": "afterSync",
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
        "encoded": true,
        "desc": "使出拍組招式後，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1025941045,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "name": "首次上場時計數加速１",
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
        "cell": 1025941046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "name": "學習中的年輕博士之鋼之衝擊：威力+25",
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125900,
        "value": 25
      },
      {
        "cell": 1025941047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "name": "學習中的年輕博士之鋼之衝擊：威力+25",
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125900,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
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
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ1",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
        ],
        "notes": "專屬幸運餅乾（三選一之一）。"
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ3",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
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
        ],
        "notes": "專屬幸運餅乾（三選一之一）。"
      }
    ],
    "notes": [
      "分類：Trainer exclusivity 4（特別服裝，scoutMethod 1），category special。體系以 PoMaTools 為準：role 2（support），exRole 5（field）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。",
      "單一形態，沒有超級進化、極巨化、太晶化或超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。",
      "好傷藥是道具類招式（Move 表 u3 = 2，group item），消耗計量槽 1（石盤的招式後效果用 afterTrainer）；回復量用 healMaxHp 表示。",
      "鋼翼・黑鋼的開放條件「自己使出１次招式時」、封印條件「無」以 requires ownMoveUsed 表示；將領域變成鋼鐵領域、提高我方全體防禦和特防２階段都放在 onHit。",
      "被動「翱翔於伽勒爾天空的黑鋼」以 selfSetZone（鋼鐵領域）觸發：減拍１、變成伽勒爾鬥陣（防禦）、我方全體下次物理／特殊招式威力增強各１階段；鬥陣等級依隊伍裡的伽勒爾標籤數量，由引擎計算。「能力下降反彈」以 reflectStatDrop 把對手造成的降低反彈給出招的對手（對手出招時才會發生）。",
      "石盤「攻擊時賦予束縛９」依「等級 9 沒有機率字樣」編成 100%；「招式後招式計量槽增加３」40%、「招式後招式次數回復１／２」20%／30% 依「有機率的追加效果」設定（預設當作沒發生）；「鋼鐵領域時招式計量槽加速２」沿用引擎的 N × 25% 算法；遊戲資料沒有直接給這些倍率數字，屬估算。",
      "石盤未編碼：「無傷上場時挺住」「擊中要害無效」「沙暴無效」「鋼鐵領域時ＨＰ回復１」「拍組招式後附帶回復Ｇ」只影響我方受到的傷害或 HP，不影響輸出；「中毒無效」「解除異常狀態」「解除妨害狀態」已用 immune／cureFirst 編碼。",
      "專屬幸運技能：「被攻擊時ＨＰ回復Ｇ9」「首次上場時物理／特殊增強Ｇ1」「首次上場時拍組招式增強Ｇ3」（PotentialItem 542000000046，名稱 540000000139，PotentialLot 707005，三選一）；PoMaTools 的 luckCookies 同為這三項。",
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10259410000.json）核對：體系 support、EX 體系 field、★5、格子 48 格。首次推出日期核對 PoMaTools 的 _startDate（2026-04-14T06:00:00Z）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
