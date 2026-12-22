/* 美極套裝鎯琊＆賽富豪 — 來源：brybry 遊戲資料表（trainerId 10066100000，2026-12-13 取得，首次推出 2024-09-17）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10066100000",
    "releaseDate": "2024-09-17",
    "name": "美極套裝鎯琊＆賽富豪",
    "short": "美極套裝鎯琊",
    "mon": "賽富豪",
    "type": "steel",
    "weak": "fire",
    "role": "sprint",
    "exRole": "strikeS",
    "rarity": 5,
    "category": "master",
    "tags": [
      "鋼",
      "帕希歐",
      "勁敵",
      "美極套裝",
      "太陽眼鏡"
    ],
    "themeSkills": [
      {
        "tag": "鋼",
        "type": "steel",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "帕希歐",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "勁敵",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "美極套裝",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "太陽眼鏡",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        107,
        182,
        254,
        540,
        600,
        660,
        840
      ],
      "atk": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spa": [
        16,
        75,
        132,
        352,
        400,
        448,
        592
      ],
      "spd": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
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
        "id": 874,
        "name": "淘金潮",
        "desc": "降低自己的特攻１階段。",
        "group": "move",
        "type": "steel",
        "cat": "spec",
        "power": 176,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "notes": "「降低自己的特攻１階段」會被被動「黃金的威光」（所有的能力都不會降低）擋下，因此不列入效果。對象是對手全體，沒有「威力不分攤」的文字，所以照引擎預設分攤。"
      },
      {
        "id": 8229,
        "name": "帕希歐的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成帕希歐鬥陣（防禦）。帕希歐鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有帕希歐標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "key": "pasio_def",
            "name": "帕希歐鬥陣（防禦）",
            "cat": "def",
            "tag": "帕希歐"
          }
        ],
        "notes": "帕希歐鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依帕希歐標籤數量計算（基本 5%，我方每有 1 對帕希歐標籤拍組再 +5%，最多 20%）。Move 表 u3 = 2，依規則歸為道具類招式（group item），只會觸發 afterTrainer。"
      },
      {
        "id": 6079,
        "name": "千金淘金潮",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時降低對手的特防３階段。讓我方全體拍組變成下次計量槽消耗０狀態。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "steel",
        "cat": "spec",
        "power": 300,
        "acc": 100,
        "gauge": 0,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "lockedUntilTeamSync": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -3
          },
          {
            "op": "freeNext",
            "who": "allies"
          }
        ],
        "notes": "Move 標籤 QuickMove（快攻）。開放條件「我方隊伍使出１次拍組招式時」、封印條件「使出此招式時」以 lockedUntilTeamSync 表示。"
      },
      {
        "id": 10661,
        "name": "見識王者的光輝吧！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的特攻６階段。提高自己的擊中要害率３階段。",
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
            "n": 6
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
      "id": 105900,
      "name": "威嚴閃耀黃金光芒的王者之淘金潮",
      "desc": "當我方場地為任一鬥陣時，威力會提高。",
      "group": "sync",
      "type": "steel",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": "anyCircle",
          "mult": 2,
          "label": "我方場地為鬥陣"
        }
      ],
      "notes": "「當我方場地為任一鬥陣時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 28012501,
        "name": "帕希歐的先驅",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有帕希歐標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "帕希歐",
            "cap": 0.3
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 99019001,
        "name": "黃金的威光",
        "desc": "所有的能力都不會降低。不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。",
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
        "immune": [
          "burn",
          "confusion",
          "flinch",
          "freeze",
          "paralysis",
          "poison",
          "sleep",
          "toxic",
          "trap"
        ]
      },
      {
        "id": 99019101,
        "name": "王家的財力",
        "desc": "當我方場地為帕希歐鬥陣（防禦）時，會發揮下列所有效果。提高我方全體拍組的招式和拍組招式的威力。我方全體拍組所有的能力都不會降低。我方全體拍組不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。",
        "teamStatImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
        "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"],
        "immuneIf": { "k": "circle", "key": "pasio_def" },
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.4,
            "cond": {
              "k": "circle",
              "key": "pasio_def"
            }
          }
        ],
        "notes": "「提高我方全體拍組的招式和拍組招式的威力」：官方效果資料（PassiveSkillElement 99019101）的招式和拍組招式都是 ×1.4，即 +40%，條件為我方場地是帕希歐鬥陣（防禦）。"
      },
      {
        "id": 15013209,
        "name": "訓練家出招後計數加速９",
        "desc": "在訓練家使出招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1006610000,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1006610001,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1006610002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1006610003,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1006610004,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1006610005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1006610006,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1006610007,
        "x": 3, "y": -1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1006610008,
        "x": 2, "y": 0, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "淘金潮：威力+2",
        "kind": "power",
        "moveId": 874,
        "value": 2
      },
      {
        "cell": 1006610009,
        "x": 1, "y": 1, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "淘金潮：威力+2",
        "kind": "power",
        "moveId": 874,
        "value": 2
      },
      {
        "cell": 1006610010,
        "x": 3, "y": 0, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "淘金潮：威力+2",
        "kind": "power",
        "moveId": 874,
        "value": 2
      },
      {
        "cell": 1006610011,
        "x": 2, "y": 1, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "淘金潮：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 874,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 874,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1006610012,
        "x": 1, "y": 2, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "寶可夢出招後速度↑９",
        "kind": "passive",
        "effect": {
          "id": 18040509,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的速度１階段。"
      },
      {
        "cell": 1006610013,
        "x": 3, "y": 1, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "帕希歐的團結：訓練家出招後賦予特殊增強(１)Ｇ９",
        "kind": "passive",
        "moveId": 8229,
        "effect": {
          "id": 17046209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 8229,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "帕希歐的團結在引擎裡是道具類招式（group item），只會觸發 afterTrainer，所以用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1006610014,
        "x": 2, "y": 2, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依特攻升幅威力提升",
        "kind": "passive",
        "effect": {
          "id": 13014901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "依特攻提高的階數加成，數值（每階 5%、最多 30%）沿用同類格子在其他拍組檔的寫法，遊戲表沒有直接給數字。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1006610015,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1006610016,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1006610017,
        "x": -2, "y": 0, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "淘金潮：威力+2",
        "kind": "power",
        "moveId": 874,
        "value": 2
      },
      {
        "cell": 1006610018,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1006610019,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "淘金潮：威力+2",
        "kind": "power",
        "moveId": 874,
        "value": 2
      },
      {
        "cell": 1006610020,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "鬥陣時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "回復自己的ＨＰ不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1006610021,
        "x": -1, "y": -2, "z": 3,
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
        "cell": 1006610022,
        "x": -3, "y": -1, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "帕希歐鬥陣（防禦）時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19029603,
          "extends": [
            {
              "field": "circle",
              "key": "pasio_def",
              "sec": 30
            }
          ],
          "notes": "帕希歐鬥陣（防禦）時間延長３：以 30 秒表示（階級 ３ × 10 秒）。"
        },
        "encoded": true,
        "desc": "我方場地變成帕希歐鬥陣（防禦）的瞬間在場上時，會延長帕希歐鬥陣（防禦）的持續時間。"
      },
      {
        "cell": 1006610023,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "帕希歐鬥陣（防禦）時寶可夢招式及拍組招式↑Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 13080902,
          "power": [
            {
              "scope": "moveAndSync",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "circle",
                "key": "pasio_def"
              }
            }
          ],
          "notes": "威力提升２ = 階級 2 × 10% = +20%（FORMAT.md 的通用規則）；條件為我方場地是帕希歐鬥陣（防禦）。"
        },
        "encoded": true,
        "desc": "當我方場地為帕希歐鬥陣（防禦）時，會提高我方全體拍組的招式和拍組招式的威力。"
      },
      {
        "cell": 1006610024,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1006610025,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1006610026,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1006610027,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1006610028,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "千金淘金潮：威力+3",
        "kind": "power",
        "moveId": 6079,
        "value": 3
      },
      {
        "cell": 1006610029,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "千金淘金潮：威力+3",
        "kind": "power",
        "moveId": 6079,
        "value": 3
      },
      {
        "cell": 1006610030,
        "x": 1, "y": -4, "z": 3,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1006610031,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "見識王者的光輝吧！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10661,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10661,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10661,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1006610032,
        "x": 3, "y": -6, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "見識王者的光輝吧！：招式後附帶回復９",
        "kind": "passive",
        "moveId": 10661,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1006610033,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "擊中要害無效",
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1006610034,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "見識王者的光輝吧！：招式後賦予特殊增強(２)９",
        "kind": "passive",
        "moveId": 10661,
        "effect": {
          "id": 17066409,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10661,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1006610035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1006610036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1006610037,
        "x": -3, "y": 4, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1006610038,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1006610039,
        "x": -2, "y": 4, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "千金淘金潮：威力+3",
        "kind": "power",
        "moveId": 6079,
        "value": 3
      },
      {
        "cell": 1006610040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "千金淘金潮：威力+3",
        "kind": "power",
        "moveId": 6079,
        "value": 3
      },
      {
        "cell": 1006610041,
        "x": -1, "y": 4, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "千金淘金潮：威力+3",
        "kind": "power",
        "moveId": 6079,
        "value": 3
      },
      {
        "cell": 1006610042,
        "x": -2, "y": 5, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1006610043,
        "x": -3, "y": 6, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "格鬥屬性防守",
        "kind": "passive",
        "effect": {
          "id": 24010701,
          "notes": "可減輕受到格鬥屬性招式攻擊時的傷害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到格鬥屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1006610044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依特攻升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16014401,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 16014401）：特攻 +1～+6 時拍組招式威力 ×1.17／1.33／1.5／1.67／1.84／2，即每階約 +16.7%、最多 +100%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1006610045,
        "x": -2, "y": 6, "z": -4,
        "energy": 12,
        "orbs": 144,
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
        "cell": 1006610046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "威嚴閃耀黃金光芒的王者之淘金潮：威力+25",
        "kind": "power",
        "moveId": 105900,
        "value": 25
      },
      {
        "cell": 1006610047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "威嚴閃耀黃金光芒的王者之淘金潮：威力+25",
        "kind": "power",
        "moveId": 105900,
        "value": 25
      },
      {
        "cell": 1006610048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "自身引發帕希歐鬥陣（防禦）時特殊增強Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 17089901,
          "triggers": [
            {
              "on": "selfSetCircle",
              "if": {
                "k": "setField",
                "key": "pasio_def"
              },
              "do": [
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
        "desc": "當自己將我方場地變成帕希歐鬥陣（防禦）時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1006610049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "首次上場時場地變成帕希歐鬥陣（防禦）",
        "kind": "passive",
        "effect": {
          "id": 19061201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "circle",
                  "key": "pasio_def",
                  "name": "帕希歐鬥陣（防禦）",
                  "cat": "def",
                  "tag": "帕希歐"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成帕希歐鬥陣（防禦）。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex17049301",
        "id": 17049301,
        "name": "上場時賦予特殊增強Ｇ１",
        "desc": "上場時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "notes": "美極套裝鎯琊專用潛能餅乾１（itemId 540000000069，PotentialLot 60084）。"
      },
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
                "n": 1,
                "chance": 1
              }
            ]
          }
        ],
        "notes": "塔潛能餅乾（itemId 540000000506，PotentialLot 707007 三選一之一）。"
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
        "notes": "塔潛能餅乾（itemId 540000000506，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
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
        "notes": "塔潛能餅乾（itemId 540000000506，三選一之一）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。"
      }
    ],
    "notes": [
      "拍組分類 master：Trainer 表 exclusivity 2；ScoutPickup 列出此拍組的 6 個 Scout（MasterFes／SuperTicket）includePairTypes 都只有 MasterFair；PoMaTools meta.exclusivity 999。體系 衝刺型／EX體系 攻擊型（Trainer.role 4、PoMaTools meta.exRole 1；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi）。首次推出日期 2024-09-17 取自 PoMaTools 的 _startDate（1726552800000，UTC 06:00），資料版本 brybry 2.75。",
      "被動「黃金的威光」（所有的能力都不會降低、不會陷入異常狀態或畏縮／混亂／束縛）編成 statImmune＋immune。自己招式的「降低自己的特攻１階段」（淘金潮）也被它擋下，所以招式沒有編這項效果。",
      "「王家的財力」+40% 取自官方效果資料（見被動備註）。",
      "「帕希歐的團結」把我方場地變成帕希歐鬥陣（防禦）：以 pasio_def 防禦鬥陣編碼，威力加成由引擎依帕希歐標籤數量計算，減傷不影響輸出，未編碼。引擎的鬥陣持續時間用進階設定；「帕希歐鬥陣（防禦）時間延長３」以 30 秒表示。",
      "威嚴閃耀黃金光芒的王者之淘金潮「當我方場地為任一鬥陣時威力會提高」：遊戲資料沒有倍率，用通用規則 ×2（powerIf anyCircle）。",
      "依特攻升幅威力提升（13014901）每階 5%、最多 30% 沿用其他拍組檔的寫法；依特攻升幅拍組招式↑（16014401）依官方效果資料每階 +16.7%、最多 +100%。",
      "沒有模擬的石盤被動：鬥陣時 HP 回復、招式後附帶回復、格鬥屬性防守、擊中要害無效（都只影響我方受到的傷害或 HP）。石盤「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式（帕希歐的團結、見識王者的光輝吧！）各回復 1 次（和 PasioNavi 一樣）。",
      "「招式後招式計量槽增加３」是 40% 機率、「招式後招式次數回復２」是 30% 機率，都依「有機率的追加效果」設定表示。「威力提升」等百分比用階級 × 10%（FORMAT.md 的規則）。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能：美極套裝鎯琊專用潛能餅乾１（540000000069，上場時賦予特殊增強Ｇ１）；塔潛能餅乾（540000000506，PotentialLot 707007，三選一：招式後招式計量槽增加９、擊中要害時威力提升３、首次上場時＆首次拍組招式後計數加速１）。沒有極巨化、超級進化或超覺醒資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
