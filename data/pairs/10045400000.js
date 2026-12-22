/* 阿筆（2024冬季）＆音箱蟀 — 來源：brybry 遊戲資料表（trainerId 10045400000，2026-12-14 取得，首次推出 2024-12-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10045400000",
    "releaseDate": "2024-12-15",
    "name": "阿筆（2024冬季）＆音箱蟀",
    "short": "阿筆（2024冬季）",
    "mon": "音箱蟀",
    "type": "bug",
    "weak": "rock",
    "role": "support",
    "exRole": "field",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "蟲",
      "城都",
      "道館館主",
      "季節服裝",
      "表演家"
    ],
    "themeSkills": [
      {"tag": "蟲", "hp": 60},
      {"tag": "城都", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "季節服裝", "hp": 15},
      {"tag": "表演家", "hp": 15}
    ],
    "stats": {
      "hp": [
        111,
        189,
        264,
        561,
        625,
        689,
        881
      ],
      "atk": [
        11,
        48,
        84,
        227,
        255,
        283,
        367
      ],
      "def": [
        17,
        57,
        93,
        236,
        268,
        300,
        396
      ],
      "spa": [
        9,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spd": [
        17,
        57,
        93,
        236,
        268,
        300,
        396
      ],
      "spe": [
        11,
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
        "id": 522,
        "name": "蟲之抵抗",
        "desc": "降低對手的特攻１階段。",
        "group": "move",
        "type": "bug",
        "cat": "spec",
        "power": 30,
        "acc": 100,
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
        ]
      },
      {
        "id": 8205,
        "name": "城都的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成城都鬥陣（防禦）。城都鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有城都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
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
          },
          {
            "op": "circle",
            "key": "johto_def",
            "name": "城都鬥陣（防禦）",
            "cat": "def",
            "tag": "城都"
          }
        ],
        "notes": "城都鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依城都標籤數量計算（防禦鬥陣：1 對 ×1.1、2 對 ×1.15、3 對 ×1.2，引擎的既有數值）；阿筆自己也算 1 對。"
      },
      {
        "id": 6093,
        "name": "蟲鳴之吸血",
        "desc": "【開放條件】我方場地變成任一鬥陣時【封印條件】我方場地的所有鬥陣都被解除時降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段，並且等量提高自己的能力。給予對手的傷害越多，自己的ＨＰ就回復得越多。回復我方全體拍組的ＨＰ，約為最大ＨＰ的１０％。首次使出此招式攻擊成功時，會將領域變成玉蟲領域。（玉蟲領域會提高蟲屬性的攻擊的威力。）",
        "group": "buddy",
        "type": "bug",
        "cat": "phys",
        "power": 120,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "requires": "anyCircle",
        "requiresLabel": "我方場地變成任一鬥陣時",
        "onFirstHit": [
          {
            "op": "zone",
            "type": "bug",
            "ex": false
          }
        ],
        "notes": "開放條件「我方場地變成任一鬥陣時」、封印條件「我方場地的所有鬥陣都被解除時」以 requires anyCircle 表示（目前場上有任一鬥陣才能使出）。「降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段，並且等量提高自己的能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；自己提高同一種能力 2 階段。「給予對手的傷害越多，自己的ＨＰ就回復得越多」沒有公布比例，未編碼。「首次使出此招式攻擊成功時，會將領域變成玉蟲領域」以 onFirstHit 設定蟲領域。",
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
            "n": -2,
            "gain": "self"
          },
          {
            "op": "healMaxHp",
            "who": "allies",
            "percent": 10
          }
        ]
      },
      {
        "id": 10454,
        "name": "蟲是很難纏的喔！",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。解除我方的異常狀態與畏縮、混亂和束縛狀態。讓我方變成附帶回復狀態。讓我方變成挺住狀態。",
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
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          },
          {
            "op": "cure",
            "who": "allyTarget"
          }
        ],
        "notes": "回復我方約 40% HP 以 healMaxHp 表示；附帶回復狀態、挺住狀態只影響我方 HP，未編碼。"
      }
    ],
    "sync": {
      "id": 113400,
      "name": "指揮感情旋律之蟲之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "bug",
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
        "id": 17073809,
        "name": "自身引發鬥陣時賦予物理／特殊增強(１)Ｇ９",
        "desc": "當自己將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "selfSetCircle",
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
        "id": 18118309,
        "name": "自身引發鬥陣時防禦特防２↑Ｇ９",
        "desc": "當自己將我方場地變成任一鬥陣時，會提高我方全體拍組的防禦和特防２階段。",
        "triggers": [
          {
            "on": "selfSetCircle",
            "do": [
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
            ]
          }
        ]
      },
      {
        "id": 18043109,
        "name": "寶可夢出招後要害率↑Ｇ９",
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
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
        "cell": 1004540000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1004540001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1004540002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1004540003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1004540004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1004540005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1004540006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1004540007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1004540008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1004540009,
        "x": 3, "y": 1, "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "蟲之抵抗：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 522,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 522,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1004540010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "蟲之抵抗：威力+4",
        "kind": "power",
        "moveId": 522,
        "value": 4
      },
      {
        "cell": 1004540011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "蟲之抵抗：威力+4",
        "kind": "power",
        "moveId": 522,
        "value": 4
      },
      {
        "cell": 1004540012,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1004540013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "鬥陣時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12012402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ],
          "notes": "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1004540014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時招式計量槽增加９",
        "kind": "passive",
        "effect": {
          "id": 12021009,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1004540015,
        "x": 3, "y": 3, "z": -6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "鬥陣時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "鬥陣時每次行動後回復自己的ＨＰ不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1004540016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1004540017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1004540018,
        "x": -3, "y": 0, "z": 3,
        "energy": 5,
        "orbs": 60,
        "name": "麻痺無效",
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
        "cell": 1004540019,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1004540020,
        "x": -2, "y": -1, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "蟲鳴之吸血：威力+3",
        "kind": "power",
        "moveId": 6093,
        "value": 3
      },
      {
        "cell": 1004540021,
        "x": -3, "y": -1, "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1004540022,
        "x": -1, "y": -2, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "蟲鳴之吸血：威力+3",
        "kind": "power",
        "moveId": 6093,
        "value": 3
      },
      {
        "cell": 1004540023,
        "x": -2, "y": -2, "z": 4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "被攻擊時招式計量槽增加４",
        "kind": "passive",
        "effect": {
          "id": 12020404,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1004540024,
        "x": -3, "y": -2, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時特攻提升Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 18093202,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的特攻２階段。"
      },
      {
        "cell": 1004540025,
        "x": -1, "y": -3, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "玉蟲領域時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19052703,
          "extends": [
            {
              "field": "zone",
              "key": "bug",
              "sec": 30
            }
          ],
          "notes": "玉蟲領域時間延長３ = 延長 3×10 = 30 秒（引擎的 extends 規則）。"
        },
        "encoded": true,
        "desc": "領域變成玉蟲領域的瞬間在場上時，會延長玉蟲領域的持續時間。"
      },
      {
        "cell": 1004540026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1004540027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1004540028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1004540029,
        "x": 3, "y": -4, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "畏縮無效",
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
        "cell": 1004540030,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "蟲鳴之吸血：威力+3",
        "kind": "power",
        "moveId": 6093,
        "value": 3
      },
      {
        "cell": 1004540031,
        "x": 1, "y": -4, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "蟲鳴之吸血：威力+3",
        "kind": "power",
        "moveId": 6093,
        "value": 3
      },
      {
        "cell": 1004540032,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "蟲鳴之吸血：威力+3",
        "kind": "power",
        "moveId": 6093,
        "value": 3
      },
      {
        "cell": 1004540033,
        "x": 2, "y": -5, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "蟲是很難纏的喔！：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 10454,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1004540034,
        "x": 1, "y": -5, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "蟲是很難纏的喔！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10454,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10454,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10454,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1004540035,
        "x": 3, "y": -6, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "玉蟲領域時攻擊招式威力↓Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 13022201,
          "notes": "領域為玉蟲領域時減輕我方受到招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "當領域為玉蟲領域時，會減輕我方受到招式攻擊時的傷害。"
      },
      {
        "cell": 1004540036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "蟲是很難纏的喔！：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 10454,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1004540037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1004540038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1004540039,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "蟲之抵抗：威力+4",
        "kind": "power",
        "moveId": 522,
        "value": 4
      },
      {
        "cell": 1004540040,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "蟲之抵抗：威力+4",
        "kind": "power",
        "moveId": 522,
        "value": 4
      },
      {
        "cell": 1004540041,
        "x": -1, "y": 3, "z": -2,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "蟲之抵抗：威力+4",
        "kind": "power",
        "moveId": 522,
        "value": 4
      },
      {
        "cell": 1004540042,
        "x": -3, "y": 4, "z": -1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1004540043,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal",
          "notes": "首次陷入異常狀態時解除；只影響我方受到的異常狀態。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1004540044,
        "x": -1, "y": 4, "z": -3,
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
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1004540045,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時攻擊提升Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 18093102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的攻擊２階段。"
      },
      {
        "cell": 1004540046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "指揮感情旋律之蟲之衝擊：威力+25",
        "kind": "power",
        "moveId": 113400,
        "value": 25
      },
      {
        "cell": 1004540047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "指揮感情旋律之蟲之衝擊：威力+25",
        "kind": "power",
        "moveId": 113400,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex18096101",
        "id": 18096101,
        "name": "上場時擊中要害率提升Ｇ１",
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 1
              }
            ]
          }
        ],
        "notes": "阿筆（２０２４冬季）專用潛能餅乾１（itemId 540000000089，PotentialLot 60105）。"
      },
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000526，PotentialLot 707005，三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000526，三選一之一）。"
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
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
        "notes": "塔專用潛能餅乾１（itemId 540000000526，三選一之一）。"
      },
      {
        "key": "ex99047601",
        "id": 99047601,
        "name": "受到研究的旋律規律性",
        "desc": "我方場地變成城都鬥陣（防禦）的瞬間在場上時，會延長城都鬥陣（防禦）的持續時間。當我方場地為任一鬥陣時，招式計量槽會累積得較快。",
        "extends": [
          {
            "field": "circle",
            "key": "johto_def",
            "sec": 50
          }
        ],
        "gaugeAccel": [
          {
            "n": 2,
            "cond": "anyCircle"
          }
        ],
        "notes": "塔專用潛能餅乾２（itemId 541000000004，PotentialLot 808004）。PassiveSkillChild 把它拆成 19055605（延長城都鬥陣（防禦）持續時間，階級 5 = 50 秒）和 12012402（鬥陣時招式計量槽加速２）。"
      }
    ],
    "notes": [
      "Trainer 表 role 2；Trainer 表沒有 exRole／EX 欄位，exRole 採 PoMaTools meta.exRole 5（_exRoleDate 1734242400000，這組拍組在 v2.70 之後才有 EX 體系）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role support、exRole field。",
      "分類 seasonal（PoMaTools meta.exclusivity 3）：Trainer 表 exclusivity 是 3、scoutMethod 是 1。首次推出日期 2024-12-15 取自 PoMaTools sync_meta_list 的 meta._startDate（1734242400000，UTC 06:00）。",
      "沒有極巨化、超級進化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有資料、MonsterVariation 沒有型態，PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false）。",
      "城都的團結是道具招式（Move.user 寶可夢、u3 為 2，group item，耗 2 條計量槽、使用次數 2）；蟲是很難纏的喔！是訓練家招式（使用次數 2、不耗計量槽）。石盤「招式後招式次數回復２」掛在蟲是很難纏的喔！上，因此用 afterTrainer 觸發（30%，依「有機率的追加效果」設定）。",
      "蟲鳴之吸血是同步招式（Move.group Buddy，不耗使用次數）：開放條件「我方場地變成任一鬥陣時」以 requires anyCircle 表示；隨機降低對手能力和等量提高自己能力依「隨機抽選的效果」設定（預設當作沒發生）；HP 吸收沒有公布比例，未編碼。首次使出此招式攻擊成功時變成玉蟲領域，以 onFirstHit 設定。",
      "「自身引發鬥陣時…」兩個被動（賦予物理／特殊增強、防禦特防２↑）以 selfSetCircle 觸發：只有阿筆自己使出城都的團結（設定城都鬥陣）時發動。「寶可夢出招後要害率↑Ｇ９」以 afterMove 觸發，提高我方全體要害率 1 階段（階級 9 = 必定發動）。",
      "石盤「玉蟲領域時間延長３」以 extends（zone bug 30 秒）表示；「鬥陣時招式計量槽加速２」以 gaugeAccel（有鬥陣時 ×[1＋2×25%÷拍組數]）；「攻擊時招式計量槽增加９」編為使出招式攻擊成功時計量槽 +1；「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）。",
      "鬥陣時 HP 回復、HP 回復量增加、玉蟲領域時減傷只和我方受傷或回復有關，引擎不模擬，未編碼；「解除異常狀態」「全種類下降無效」「麻痺無效」「畏縮無效」依既有編碼（cureFirst、statImmune、immune），只在對手的效果打到我方時才有意義。",
      "「招式後招式計量槽增加２」（30%）、「招式後招式次數回復２」（30%）為機率效果，依「有機率的追加效果」設定（預設當作沒發生）。",
      "專屬幸運技能：「上場時擊中要害率提升Ｇ１」為阿筆（２０２４冬季）專用潛能餅乾１（itemId 540000000089，PotentialLot 60105）；「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」為塔專用潛能餅乾１（itemId 540000000526，PotentialLot 707005，三選一；PoMaTools 顯示的塔餅乾 itemId 是 540000000139，這裡以遊戲資料的 PotentialItem 為準）；「受到研究的旋律規律性」為塔專用潛能餅乾２（itemId 541000000004，PotentialLot 808004）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
