/* 水蓮＆刺甲貝 — 來源：brybry 遊戲資料表（trainerId 10160000002，2026-12-14 取得，首次推出 2025-08-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10160000002",
    "releaseDate": "2025-08-01",
    "name": "水蓮＆刺甲貝",
    "short": "水蓮",
    "mon": "刺甲貝",
    "type": "water",
    "weak": "grass",
    "role": "support",
    "rarity": 5,
    "category": "gym",
    "exRole": "field",
    "tags": [
      "水",
      "阿羅拉",
      "給予考驗之人",
      "我行我素",
      "愛好自然之人"
    ],
    "themeSkills": [
      {"tag": "水", "hp": 60},
      {"tag": "阿羅拉", "hp": 13},
      {"tag": "給予考驗之人", "hp": 13},
      {"tag": "我行我素", "hp": 15},
      {"tag": "愛好自然之人", "hp": 15}
    ],
    "stats": {
      "hp": [
        90,
        162,
        231,
        506,
        566,
        626,
        806
      ],
      "atk": [
        12,
        29,
        44,
        110,
        122,
        134,
        170
      ],
      "def": [
        17,
        51,
        84,
        216,
        244,
        272,
        356
      ],
      "spa": [
        15,
        36,
        54,
        131,
        147,
        163,
        211
      ],
      "spd": [
        13,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "spe": [
        14,
        53,
        89,
        232,
        264,
        296,
        392
      ]
    },
    "moves": [
      {
        "id": 352,
        "name": "水之波動",
        "desc": "有２０％的機率會讓對手陷入混亂狀態。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 47,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 0.2
          }
        ]
      },
      {
        "id": 8220,
        "name": "阿羅拉的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成阿羅拉鬥陣（防禦）。阿羅拉鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有阿羅拉標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "key": "alola_def",
            "name": "阿羅拉鬥陣（防禦）",
            "cat": "def",
            "tag": "阿羅拉"
          }
        ],
        "notes": "阿羅拉鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依阿羅拉標籤數量計算（基本 5%，我方每有 1 對阿羅拉標籤拍組再 +5%，最多 20%）。"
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
        ]
      },
      {
        "id": 11608,
        "name": "釣魚的好日子！",
        "desc": "提高我方全體拍組的閃避率３階段。提高我方全體拍組的擊中要害率２階段。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
            "stat": "eva",
            "n": 3
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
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
      "id": 121100,
      "name": "長得巨大又尖銳之水之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "water",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 99029701,
        "name": "翻騰四濺的水花",
        "desc": "提高我方全體拍組的水屬性招式威力。當自己將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "type": "water",
            "value": 0.2
          }
        ],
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
        ],
        "notes": "PassiveSkillChild：17085402 水屬性威力↑Ｇ2、17073809 自身引發鬥陣時賦予物理／特殊增強(１)Ｇ9。屬性威力↑Ｇ2 的數值資料表沒有給，依通用規則（等級 2 × 10%）估為我方全體拍組的水屬性招式威力 +20%（只算寶可夢招式，不含拍組招式）；這是推測。"
      },
      {
        "id": 15010301,
        "name": "首次拍組招式後計數加速１",
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
        ],
        "notes": "首次使出拍組招式時倒數 −1（＝第二次拍組招式少 1 次行動）。引擎在拍組招式後先把倒數重設成起始值，再觸發 afterSync，所以這個 −1 會保留。"
      },
      {
        "id": 18041209,
        "name": "被攻擊時閃避率提升９",
        "desc": "受到招式攻擊時，會提高自己的閃避率１階段。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "eva",
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32020801,
      "name": "潺潺之丘的隊長",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓我方場地變成阿羅拉鬥陣（防禦）。我方場地變成阿羅拉鬥陣（防禦）的瞬間在場上時，會延長阿羅拉鬥陣（防禦）的持續時間。",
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
              "op": "circle",
              "key": "alola_def",
              "name": "阿羅拉鬥陣（防禦）",
              "cat": "def",
              "tag": "阿羅拉"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "circle",
          "key": "alola_def",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、19059301 首次拍組招式後場地變成阿羅拉鬥陣（防禦）、19029403 阿羅拉鬥陣（防禦）時間延長3。鬥陣時間延長3 等級 3 → +30 秒。"
    },
    "grid": [
      {
        "cell": 1016000200,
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
        "cell": 1016000201,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1016000202,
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
        "cell": 1016000203,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1016000204,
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
        "cell": 1016000205,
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
        "cell": 1016000206,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1016000207,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1016000208,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "水之波動：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 352,
        "value": 4
      },
      {
        "cell": 1016000209,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1016000210,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "水之波動：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 352,
        "value": 4
      },
      {
        "cell": 1016000211,
        "x": 1,
        "y": 3,
        "z": -4,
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
        "cell": 1016000212,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010901,
          "immune": [
            "trap"
          ]
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1016000213,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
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
        "cell": 1016000214,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "傷藥：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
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
          "notes": "30％機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1016000215,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1016000216,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1016000217,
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
        "cell": 1016000218,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1016000219,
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
        "cell": 1016000220,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1016000221,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1016000222,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "下雨時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17041501,
          "notes": "寶可夢每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1016000223,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "釣魚的好日子！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11608,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11608,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11608,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1016000224,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1016000225,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "被攻擊時ＨＰ回復９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11012909,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "self",
                  "percent": 6.25
                }
              ]
            }
          ],
          "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1016000226,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1016000227,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1016000228,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1016000229,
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
        "cell": 1016000230,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1016000231,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "閃避率下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020701,
          "statImmune": [
            "eva"
          ]
        },
        "encoded": true,
        "desc": "閃避率不會降低。"
      },
      {
        "cell": 1016000232,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "混亂無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010701,
          "immune": [
            "confusion"
          ]
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1016000233,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "鬥陣時招式計量槽加速２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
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
        "cell": 1016000234,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "首次拍組招式後挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17043401,
          "notes": "挺住狀態不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1016000235,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "鬥陣時攻擊招式威力↓２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "「我方場地為任一鬥陣時，減輕受到招式攻擊時的傷害」只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1016000236,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "阿羅拉的團結：招式後招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 8220,
        "effect": {
          "id": 13060201,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 8220,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8220,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20％機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1016000237,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1016000238,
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
        "cell": 1016000239,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "水之波動：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 352,
        "value": 4
      },
      {
        "cell": 1016000240,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "水之波動：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 352,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 352,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率增加 1 條計量槽，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1016000241,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "水之波動：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 352,
        "value": 4
      },
      {
        "cell": 1016000242,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1016000243,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "水之波動：妨害機率提升２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 352,
        "effect": {
          "id": 22010202,
          "moveId": 352,
          "statusChanceMultiplier": 3,
          "statusFamily": "interference",
          "notes": "妨害機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×3）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1016000244,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "水之波動：攻擊時特防下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 352,
        "effect": {
          "id": 18046409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 352,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。"
      },
      {
        "cell": 1016000245,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "下雨時拍組招式威力↑Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16019902,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": {
                "k": "weather",
                "key": "rain"
              },
              "who": "allies"
            }
          ],
          "notes": "資料表沒有給數值，依通用規則（等級 2 × 10%）＝ +20%。"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1016000246,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "長得巨大又尖銳之水之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 121100,
        "value": 25
      },
      {
        "cell": 1016000247,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "長得巨大又尖銳之水之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 121100,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "道館模擬使用預設招式時間。",
      "阿羅拉鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。",
      "主被動「翻騰四濺的水花」的水屬性威力↑Ｇ2 為估算（+20%），見該被動的備註。",
      "「水之波動」混亂 20％ 與妨害機率提升（×３）的倍率為依既有約定的估算；有機率的效果預設當作沒發生。",
      "石盤「下雨時拍組招式威力↑Ｇ２」資料表沒有給數值，依通用規則（等級 2 × 10%）＝ 我方全體拍組的拍組招式 +20%（下雨時）。",
      "超覺醒被動「潺潺之丘的隊長」：首次使出拍組招式時讓場地變成阿羅拉鬥陣（防禦），以 afterSync + first 表示；鬥陣時間延長 +30 秒。",
      "附帶回復、ＨＰ回復量增加、首次危機時ＨＰ回復、挺住、傷害防禦、屬性防守、擊中要害無效等只影響我方生存的效果未模擬；石盤保留原始說明。",
      "首次推出日期與 EX 體系（場地）核對自 PoMaTools（sync_meta_list.json、pairs/<id>.json）；石盤格數與座標與 PoMaTools 一致。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
