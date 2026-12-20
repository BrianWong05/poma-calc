/* 越橘（便裝）＆阿勃梭魯 — 來源：brybry 遊戲資料表（trainerId 10048800001，2026-12-14 取得，首次推出 2025-05-20）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10048800001",
    "releaseDate": "2025-05-20",
    "name": "越橘（便裝）＆阿勃梭魯",
    "short": "越橘（便裝）",
    "mon": "阿勃梭魯",
    "type": "dark",
    "weak": "bug",
    "role": "sprint",
    "exRole": "field",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "惡",
      "阿羅拉",
      "圍巾",
      "我行我素"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "type": "dark",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "阿羅拉",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "圍巾",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "我行我素",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        99,
        174,
        246,
        532,
        592,
        652,
        832
      ],
      "atk": [
        19,
        68,
        113,
        300,
        340,
        380,
        500
      ],
      "def": [
        11,
        36,
        60,
        148,
        168,
        188,
        248
      ],
      "spa": [
        12,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "spd": [
        11,
        36,
        60,
        148,
        168,
        188,
        248
      ],
      "spe": [
        14,
        55,
        94,
        248,
        280,
        312,
        408
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 120
    },
    "moves": [
      {
        "id": 44,
        "name": "咬住",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 42,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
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
        "id": 289,
        "name": "搶奪",
        "desc": "當對手的能力處於提高狀態時，會讓自己的能力也同等提高，並讓對手的能力回到初始狀態。",
        "group": "move",
        "type": "dark",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "onUse": [
          {
            "op": "stealRaises",
            "who": "hitTargets"
          }
        ]
      },
      {
        "id": 6131,
        "name": "出奇一擊・正",
        "desc": "【開放條件】自己的ＨＰ為５０％以上時【封印條件】自己的ＨＰ不到５０％時攻擊必定會命中。從下列任一追加效果中，隨機發揮１次。讓對手陷入混亂狀態。將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）提高我方全體拍組的下次物理招式威力增強１階段。自己發動拍組招式所需的行動數會減少１次。提高自己的閃避率２階段。讓自己變成下次計量槽消耗０狀態。提高自己的下次物理招式威力增強２階段。降低自己的攻擊和特攻１階段。降低自己的防禦和特防１階段。",
        "group": "buddy",
        "type": "dark",
        "cat": "phys",
        "power": 100,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "requires": "hpAtLeastHalf",
        "requiresLabel": "自己的ＨＰ為５０％以上時",
        "notes": "開放和封印條件以 requires 表示：使出的當下檢查自己的 HP。「從九種追加效果中隨機發揮１次」（讓對手混亂、惡顏領域、我方下次物理增強、拍組倒數減少、閃避率提升、下次計量槽消耗０、自己下次物理增強、降低自己攻擊特攻、降低自己防禦特防）用 randomOne 列出九種，依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時取「提高自己的下次物理招式威力增強２階段」（這是判斷：我方全體下次物理增強１、惡顏領域在隊伍物理攻擊手多或惡屬性多時可能更有利）。攻擊必定會命中（Move 表 SureHit，命中率 0）。超級阿勃梭魯時這格會變成「出奇一擊・反」（Move 6132：威力 150、HP 不到 50% 才開放），以 overrideIf 表示；它的「隨機發揮２次」編成兩次 randomOne，十種效果各抽各的，可能抽到同一種（說明沒有寫會不會重複，這是推測）；當作最有利時取兩種不同的：自己下次物理增強４和我方全體下次物理增強２（不當作抽到兩次自己下次物理增強４，因為不確定會不會重複）。",
        "overrideIf": {
          "cond": "mega",
          "set": {
            "id": 6132,
            "name": "出奇一擊・反",
            "desc": "【開放條件】自己的ＨＰ不到５０％時【封印條件】自己的ＨＰ為５０％以上時攻擊必定會命中。從下列任一追加效果中，隨機發揮２次。讓對手陷入畏縮、混亂和束縛狀態。將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）提高我方全體拍組的閃避率２階段。讓我方全體拍組變成下次計量槽消耗０狀態。提高我方全體拍組的下次物理招式威力增強２階段。自己發動拍組招式所需的行動數會減少１次。讓自己變成下次傷害防禦狀態。提高自己的下次物理招式威力增強４階段。降低自己的攻擊和特攻２階段。降低自己的防禦和特防２階段。",
            "power": 150,
            "requires": { "k": "not", "of": "hpAtLeastHalf" },
            "requiresLabel": "自己的ＨＰ不到５０％時",
            "onHit": [
              {
                "op": "randomOne",
                "best": 7,
                "of": [
                  [{"op": "status", "who": "hitTargets", "kind": "flinch"}, {"op": "status", "who": "hitTargets", "kind": "confusion"}, {"op": "status", "who": "hitTargets", "kind": "trap"}],
                  [{"op": "zone", "type": "dark", "ex": false}],
                  [{"op": "stat", "who": "allies", "stat": "eva", "n": 2}],
                  [{"op": "freeNext", "who": "allies"}],
                  [{"op": "upNext", "who": "allies", "cat": "phys", "n": 2}],
                  [{"op": "syncCd", "n": -1}],
                  [{"op": "note", "text": "自己變成下次傷害防禦狀態（未模擬）"}],
                  [{"op": "upNext", "who": "self", "cat": "phys", "n": 4}],
                  [{"op": "stat", "who": "self", "stat": "atk", "n": -2}, {"op": "stat", "who": "self", "stat": "spa", "n": -2}],
                  [{"op": "stat", "who": "self", "stat": "def", "n": -2}, {"op": "stat", "who": "self", "stat": "spd", "n": -2}]
                ]
              },
              {
                "op": "randomOne",
                "best": 4,
                "of": [
                  [{"op": "status", "who": "hitTargets", "kind": "flinch"}, {"op": "status", "who": "hitTargets", "kind": "confusion"}, {"op": "status", "who": "hitTargets", "kind": "trap"}],
                  [{"op": "zone", "type": "dark", "ex": false}],
                  [{"op": "stat", "who": "allies", "stat": "eva", "n": 2}],
                  [{"op": "freeNext", "who": "allies"}],
                  [{"op": "upNext", "who": "allies", "cat": "phys", "n": 2}],
                  [{"op": "syncCd", "n": -1}],
                  [{"op": "note", "text": "自己變成下次傷害防禦狀態（未模擬）"}],
                  [{"op": "upNext", "who": "self", "cat": "phys", "n": 4}],
                  [{"op": "stat", "who": "self", "stat": "atk", "n": -2}, {"op": "stat", "who": "self", "stat": "spa", "n": -2}],
                  [{"op": "stat", "who": "self", "stat": "def", "n": -2}, {"op": "stat", "who": "self", "stat": "spd", "n": -2}]
                ]
              }
            ]
          }
        },
        "onHit": [
          {
            "op": "randomOne",
            "best": 6,
            "of": [
              [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion"
                }
              ],
              [
                {
                  "op": "zone",
                  "type": "dark",
                  "ex": false
                }
              ],
              [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ],
              [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ],
              [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 2
                }
              ],
              [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ],
              [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ],
              [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": -1
                }
              ],
              [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": -1
                }
              ]
            ]
          }
        ]
      },
      {
        "id": 10487,
        "name": "還沒有結束！",
        "desc": "自己所剩ＨＰ的比例越低，自己發動拍組招式所需的行動數就減少得越多。最多可減少４次。讓自己變成挺住狀態。",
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
            "byOwnHpSteps": [[71, -1], [41, -2], [11, -3], [0, -4]]
          }
        ],
        "notes": "「自己所剩ＨＰ的比例越低，自己發動拍組招式所需的行動數就減少得越多（最多減少４次）」遊戲資料沒有 HP 比例對照，照 PasioNavi 的對照表（HP 71% 以上減 1、41% 以上減 2、11% 以上減 3、更低減 4，HP% 取整數）以 byOwnHpSteps 表示；「讓自己變成挺住狀態」不影響輸出，未模擬。"
      }
    ],
    "sync": {
      "id": 64800,
      "name": "或吉或凶之惡之衝擊",
      "desc": "變成超級阿勃梭魯直到對戰結束。自己的攻擊提高得越多，威力就越大。",
      "group": "sync",
      "type": "dark",
      "cat": "phys",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "powerByStatStage": "atk",
      "notes": "變成超級阿勃梭魯：引擎在第一次拍組招式「之前」就讓有 megaScale 的拍組超級進化（MonsterVariation form 1：攻擊、速度 ×1.2，其餘 ×1），onUse 的 mega 只是對應招式說明，不會重複生效。「自己的攻擊提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎既有的 powerByStatStage 計算（攻擊每提高 1 階約 +16.7%，最多 ×2）。"
    },
    "max": null,
    "passives": [
      {
        "id": 99027301,
        "name": "高風險・高回報",
        "desc": "首次使出拍組招式時，將會發揮下列所有效果。讓自己變成下次傷害防禦狀態。提高自己的下次物理招式威力增強６階段。受到自己所剩ＨＰ的６０％的傷害。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 6
              },
              {
                "op": "loseCurrentHp",
                "percent": 60
              }
            ]
          }
        ],
        "notes": "首次使出拍組招式時：提高自己的下次物理招式威力增強６階段、受到自己所剩ＨＰ的６０％的傷害（loseCurrentHp，在拍組招式之後結算）；「讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。"
      },
      {
        "id": 99027401,
        "name": "擲骰難收！",
        "desc": "上場時，將會發揮下列所有效果。使自己的攻擊從１～６提高任一階段。使自己的防禦從１～６提高任一階段。使自己的特防從１～６提高任一階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "nRange": [1, 6]
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "def",
                "nRange": [1, 6]
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spd",
                "nRange": [1, 6]
              }
            ]
          }
        ],
        "notes": "「使自己的攻擊／防禦／特防從１～６提高任一階段」是隨機階段，以 nRange 表示，三種能力各抽一次，依「隨機抽選的效果」設定（當作沒發生時只算一定會有的 1 階，最佳為 6 階）；遊戲資料沒有各階的機率，擲骰時每階機率相同。這個效果寫「上場時」，超級進化後引擎會再發揮一次。"
      },
      {
        "id": 18051501,
        "name": "寶可夢招式及拍組招式擊中要害化",
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800101934,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800101935,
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
        "cell": 1800101936,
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
        "cell": 1800101937,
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
        "cell": 1800101938,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800101939,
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
        "cell": 1800101940,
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
        "cell": 1800101941,
        "x": 3,
        "y": -1,
        "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800101942,
        "x": 2,
        "y": 0,
        "z": -2,
        "name": "咬住：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 44,
        "value": 4
      },
      {
        "cell": 1800101943,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "咬住：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 44,
        "value": 4
      },
      {
        "cell": 1800101944,
        "x": 3,
        "y": 0,
        "z": -3,
        "name": "咬住：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 44,
        "value": 4
      },
      {
        "cell": 1800101945,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "咬住：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 44,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 44,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "尾碼 3 → 40% 機率計量槽 +1（說明寫明 40%），依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800101946,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "攻擊妨害狀態對手時ＨＰ回復9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014509,
          "notes": "對手陷入畏縮、混亂或束縛時使出招式攻擊成功會回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1800101947,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "搶奪：招式後ＨＰ回復9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 289,
        "effect": {
          "id": 11010409,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 289,
              "requireHit": true,
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1800101948,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "對手妨害狀態時威力↑3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1800101949,
        "x": -2,
        "y": 1,
        "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800101950,
        "x": -3,
        "y": 1,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800101951,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800101952,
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
        "cell": 1800101953,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "搶奪：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 289,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 289,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "尾碼 3 → 40% 機率計量槽 +1（說明寫明 40%），依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800101954,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "搶奪：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 289,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 289,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 289,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800101955,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "攻擊時能力提升9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18040909,
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1800101956,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "依能力升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012401,
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.06666666666666667,
              "includeCrit": true,
              "cap": 1.2
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依能力升幅」類被動既有的估值（FORMAT.md）：自己七項能力和要害率的提高階數合計，每階 +6.67%、最多 +120%。"
        },
        "encoded": true,
        "desc": "自己的能力提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1800101957,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "寶可夢首次使出變化招式時下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17083801,
          "notes": "「在寶可夢首次使出變化招式時，讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "在寶可夢首次使出變化招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1800101958,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800101959,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800101960,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800101961,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "出奇一擊・反：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6132,
        "value": 4
      },
      {
        "cell": 1800101962,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "出奇一擊・反：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6132,
        "value": 4
      },
      {
        "cell": 1800101963,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "出奇一擊・反：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6132,
        "value": 4
      },
      {
        "cell": 1800101964,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "無傷上場時附帶回復",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17041601,
          "notes": "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1800101965,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "咬住：妨害機率提升１",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 44,
        "effect": {
          "id": 22010201,
          "moveId": 44,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２，咬住的畏縮 30% 變 60%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800101966,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "還沒有結束！：招式後下次效果絕佳威力提升9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10487,
        "effect": {
          "id": 17043509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10487,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式「還沒有結束！」上，依規則用 afterTrainer 加 moveId。尾碼 9 視為 100%。"
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1800101967,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "首次上場時變成惡顏領域",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19028701,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "zone",
                  "type": "dark",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）"
      },
      {
        "cell": 1800101968,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "再次挺住２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040402,
          "notes": "挺住的效果使 HP 剩下 1 時有 30％ 機率再次挺住：只影響我方生存，未模擬。"
        },
        "encoded": false,
        "desc": "除了特定情況之外，當挺住的效果使ＨＰ剩下１時，有３０％的機率會讓自己再次變成挺住狀態。"
      },
      {
        "cell": 1800101969,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800101970,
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
        "cell": 1800101971,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "攻擊下降無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1800101972,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800101973,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "出奇一擊・正：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6131,
        "value": 4
      },
      {
        "cell": 1800101974,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "出奇一擊・正：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6131,
        "value": 4
      },
      {
        "cell": 1800101975,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "出奇一擊・正：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6131,
        "value": 4
      },
      {
        "cell": 1800101976,
        "x": -2,
        "y": 5,
        "z": -3,
        "name": "招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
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
          "notes": "尾碼 3 → 40% 機率計量槽 +1（說明寫明 40%），依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800101977,
        "x": -3,
        "y": 6,
        "z": -3,
        "name": "惡顏領域時全種類↓無效",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18022401,
          "statImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
          "immuneIf": { "k": "zone", "type": "dark" }
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，所有的能力都不會降低。"
      },
      {
        "cell": 1800101978,
        "x": -1,
        "y": 5,
        "z": -4,
        "name": "對手中招後攻擊防禦↓９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18093709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "atk",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "atk",
                        "n": -1
                      },
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ]
                  ],
                  "best": 2
                }
              ]
            },
            {
              "on": "afterMove",
              "cat": "status",
              "requireHit": true,
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "atk",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "atk",
                        "n": -1
                      },
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ]
                  ],
                  "best": 2
                }
              ]
            },
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "atk",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "atk",
                        "n": -1
                      },
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ]
                  ],
                  "best": 2
                }
              ]
            },
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "atk",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "atk",
                        "n": -1
                      },
                      {
                        "op": "stat",
                        "who": "hitTargets",
                        "stat": "def",
                        "n": -1
                      }
                    ]
                  ],
                  "best": 2
                }
              ]
            }
          ],
          "notes": "「攻擊或防禦，或是兩種皆會降低」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時兩種都降低。變化招式（搶奪）也算，當作一定成功。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，會降低對手的攻擊或防禦１階段，或是兩種皆會降低１階段。"
      },
      {
        "cell": 1800101979,
        "x": -2,
        "y": 6,
        "z": -4,
        "name": "惡顏領域時拍組招式威力提升5",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16016805,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "zone",
                "type": "dark"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件是領域為惡顏領域（惡屬性領域）。"
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，會提高拍組招式的威力。"
      },
      {
        "cell": 1800101980,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "或吉或凶之 惡之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 64800,
        "value": 25
      },
      {
        "cell": 1800101981,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "或吉或凶之 惡之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 64800,
        "value": 25
      },
      {
        "cell": 1800102795,
        "x": -4,
        "y": 4,
        "z": 0,
        "name": "或吉或凶之 惡之衝擊：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 64800,
        "value": 30
      },
      {
        "cell": 1800102796,
        "x": -4,
        "y": 3,
        "z": 1,
        "name": "或吉或凶之 惡之衝擊：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 64800,
        "value": 30
      },
      {
        "cell": 1800102797,
        "x": -4,
        "y": 2,
        "z": 2,
        "name": "或吉或凶之 惡之衝擊：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 64800,
        "value": 30
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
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
        "notes": "三選一的塔專用潛能餅乾（itemId 540000000557，PotentialLot 707007）。"
      },
      {
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
        "notes": "三選一的塔專用潛能餅乾（itemId 540000000557，PotentialLot 707007）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 衝刺型、EX體系 場地型（PoMaTools trainer.role 4、exRole 5）。首次推出日期 2025-05-20 取自 PoMaTools 的 _startDate（1747720800000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "超級進化：拍組招式「或吉或凶之惡之衝擊」讓阿勃梭魯超級進化，引擎在第一次拍組招式之前套用 megaScale（攻擊、速度 ×1.2，其餘 ×1）；超級進化後「上場時」類的被動會再觸發一次，「首次上場時」類不會。超級阿勃梭魯的同步招式欄位會從「出奇一擊・正」換成「出奇一擊・反」（MonsterVariation move3Id 6132：威力 150，開放條件和封印條件與「正」相反：自己的 HP 不到 50% 時開放）。首次拍組招式會讓滿血的 HP 變成 40%（高風險・高回報），所以之後「反」是開放的。",
      "被動「擲骰難收！」的 1～6 階隨機提升依「隨機抽選的效果」設定（預設 +1，見該被動的 notes）；「高風險・高回報」的 HP 損耗以 loseCurrentHp 60% 編碼，並在拍組招式之後結算。",
      "「出奇一擊・正」的九選一隨機追加效果依「隨機抽選的效果」設定（預設當作沒發生）。「還沒有結束！」依 HP 比例減少拍組倒數，照 PasioNavi 的對照表編碼（見該招式的 notes）。「搶奪」用 stealRaises。",
      "或吉或凶之惡之衝擊「自己的攻擊提高得越多，威力就越大」依引擎既有的 powerByStatStage 估算；石盤「惡顏領域時拍組招式威力提升５」（+50%）、「對手妨害狀態時威力↑３」（+30%）依通用規則：階級 × 10%；「咬住：妨害機率提升１」依「等級＋1」約定（咬住的畏縮 30% → 60%），皆為推測。",
      "石盤「攻擊時能力提升9」（隨機提高自己一種能力）和「對手中招後攻擊防禦↓９」（隨機降低對手攻擊、防禦或兩者）依「隨機抽選的效果」設定（預設當作沒發生）。石盤未編碼的格子：HP 回復、附帶回復、挺住相關、首次使出變化招式時下次傷害防禦，皆不影響輸出或引擎沒有對應效果；「咬住／搶奪／無指定招式：招式後招式計量槽增加３」各 40%、「搶奪：招式後招式次數回復３」40%，依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得一種（三選一的塔專用潛能餅乾，PotentialLot 707007：招式後招式計量槽增加９、擊中要害時威力提升３、首次上場時＆首次拍組招式後計數加速１）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "沒有極巨化、太晶化；道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
