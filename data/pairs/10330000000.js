/* 枇琶＆棄世猴 — 來源：brybry 遊戲資料表（trainerId 10330000000，2026-12-14 取得，首次推出 2024-11-09）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10330000000",
    "releaseDate": "2024-11-09",
    "name": "枇琶＆棄世猴",
    "short": "枇琶",
    "mon": "棄世猴",
    "type": "fighting",
    "weak": "flying",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "格鬥",
      "帕底亞",
      "鍛鍊精壯的身體",
      "鬥志昂揚",
      "天星隊"
    ],
    "themeSkills": [
      {"tag": "格鬥", "hp": 60},
      {"tag": "帕底亞", "hp": 13},
      {"tag": "鍛鍊精壯的身體", "hp": 15},
      {"tag": "鬥志昂揚", "hp": 15},
      {"tag": "天星隊", "hp": 13}
    ],
    "stats": {
      "hp": [
        105,
        184,
        259,
        556,
        620,
        684,
        876
      ],
      "atk": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        14,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "spa": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spd": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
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
    "moves": [
      {
        "id": 409,
        "name": "吸取拳",
        "desc": "給予對手的傷害越多，自己的ＨＰ就回復得越多。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 91,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "「給予對手的傷害越多，自己的ＨＰ就回復得越多」只影響我方 HP，不影響輸出，未編碼。"
      },
      {
        "id": 8226,
        "name": "帕底亞的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成帕底亞鬥陣（防禦）。帕底亞鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "key": "paldea_def",
            "name": "帕底亞鬥陣（防禦）",
            "cat": "def",
            "tag": "帕底亞"
          }
        ],
        "notes": "帕底亞鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依帕底亞標籤數量計算（基本 5%，我方每有 1 對帕底亞標籤拍組再 +5%，最多 20%；遊戲資料表說明裡的數字是 per_ 開頭的參數，依既有的小陽（阿羅拉）8220 對照為 5%）。"
      },
      {
        "id": 6090,
        "name": "友愛之憤怒之拳",
        "desc": "【開放條件】受到１次招式攻擊時【封印條件】無攻擊必定會命中。每次受到招式攻擊時，威力都會提高。（每受到１次攻擊威力提升＋１００％）（威力最多可提升６００％）回復自己的ＨＰ，約為自己最大ＨＰ的４０％。",
        "group": "buddy",
        "type": "ghost",
        "cat": "phys",
        "power": 50,
        "acc": 0,
        "gauge": 3,
        "uses": 2,
        "target": "opp1",
        "requires": {
          "k": "foeHits",
          "n": 1
        },
        "requiresLabel": "受到１次招式攻擊時",
        "powerByFoeHits": {
          "perHit": 1,
          "cap": 6
        },
        "notes": "開放條件「受到１次招式攻擊時」以 foeHits 表示，封印條件為無。「每次受到招式攻擊時，威力都會提高（每受到１次攻擊威力提升＋１００％，最多提升６００％）」以 powerByFoeHits 表示：被打 1 次 ×２，6 次以上 ×７。至少算開放條件的 1 次（×２）；傷害計算頁的對手不會自己出招，要加一筆對手行動才會往上加。",
        "onHit": [
          {
            "op": "healMaxHp",
            "percent": 40
          }
        ]
      },
      {
        "id": 13300,
        "name": "我不會逃避的！",
        "desc": "提高我方全體拍組的擊中要害率３階段。讓我方全體拍組變成附帶回復狀態。提高我方全體拍組的下次物理招式威力增強２階段。",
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
            "stat": "crit",
            "n": 3
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 2
          }
        ],
        "notes": "「讓我方全體拍組變成附帶回復狀態」只影響我方 HP，不影響輸出，未編碼。"
      }
    ],
    "sync": {
      "id": 107600,
      "name": "地獄偶像的絕招之十字劈",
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
        "id": 99019801,
        "name": "站到最後屹立不搖的才是勝者！！",
        "desc": "受到招式攻擊時，會提高我方全體拍組的防禦和特防１階段。受到招式攻擊時，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "def",
                "n": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 17073209,
        "name": "鬥陣時攻擊時下次不消耗計量槽９",
        "desc": "當我方場地為任一鬥陣且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "anyCircle",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「我方場地為任一鬥陣且使出招式攻擊成功時」以 afterAttackHit＋if anyCircle 表示（寶可夢招式含同步招式攻擊成功時）。"
      },
      {
        "id": 17014301,
        "name": "睡眠畏縮無效Ｇ",
        "desc": "我方全體拍組不會陷入睡眠和畏縮狀態。",
        "teamImmune": ["sleep", "flinch"]
      }
    ],
    "saPassive": {
      "id": 32015801,
      "name": "唔啊啊啊啊～～～！！！",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。當我方場地為帕底亞鬥陣（防禦）時，會提高我方全體拍組的招式的威力。首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的６０％。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "syncCd",
              "n": -2
            }
          ]
        },
        {
          "on": "firstPinch",
          "do": [
            {
              "op": "healMaxHp",
              "percent": 60
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "circle",
            "key": "paldea_def"
          }
        }
      ],
      "notes": "PassiveSkillChild：15010102 首次上場時計數加速２、13081802 帕底亞鬥陣（防禦）時威力↑Ｇ２（我方全體招式 +20%，等級 2 → 20%，通用規則：等級 × 10%，遊戲資料沒有倍率數字）、11010106 首次危機時ＨＰ回復６（firstPinch，回復最大 HP 的 60％）。"
    },
    "grid": [
      {
        "cell": 1033000000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1033000001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1033000002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1033000003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1033000004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1033000005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1033000006,
        "x": 0, "y": 2, "z": -2,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010901,
          "immune": [
            "trap"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1033000007,
        "x": 0, "y": 4, "z": -4,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "「首次使出拍組招式時，讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1033000008,
        "x": -2, "y": 5, "z": -3,
        "name": "首次拍組招式後招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
        "cell": 1033000009,
        "x": 0, "y": -2, "z": 2,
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
        "cell": 1033000010,
        "x": 0, "y": -4, "z": 4,
        "name": "訓練家出招後賦予物理增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17073709,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1033000011,
        "x": -2, "y": -3, "z": 5,
        "name": "帕底亞鬥陣（防禦）時拍組招式↑Ｇ３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 16018603,
          "power": [
            {
              "scope": "sync",
              "who": "allies",
              "value": 0.3,
              "cond": {
                "k": "circle",
                "key": "paldea_def"
              }
            }
          ],
          "notes": "等級 3 → 我方全體拍組招式威力 +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。需要帕底亞鬥陣（防禦）。"
        },
        "encoded": true,
        "desc": "當我方場地為帕底亞鬥陣（防禦）時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1033000012,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1033000013,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1033000014,
        "x": 1, "y": 2, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1033000015,
        "x": 3, "y": 1, "z": -4,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1033000016,
        "x": 2, "y": 2, "z": -4,
        "name": "吸取拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 409,
        "value": 3
      },
      {
        "cell": 1033000017,
        "x": 1, "y": 3, "z": -4,
        "name": "吸取拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 409,
        "value": 3
      },
      {
        "cell": 1033000018,
        "x": 3, "y": 2, "z": -5,
        "name": "吸取拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 409,
        "value": 3
      },
      {
        "cell": 1033000019,
        "x": 2, "y": 3, "z": -5,
        "name": "訓練家出招後下次不消耗計量槽９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17046309,
          "triggers": [
            {
              "on": "afterTrainer",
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
        "desc": "在訓練家使出招式時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1033000020,
        "x": 1, "y": 4, "z": -5,
        "name": "攻擊時攻擊提升Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18111509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1033000021,
        "x": 3, "y": 3, "z": -6,
        "name": "鬥陣時攻擊招式威力↓２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "我方場地為任一鬥陣時減輕受到招式攻擊的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1033000022,
        "x": 2, "y": 4, "z": -6,
        "name": "攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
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
          ],
          "notes": "等級 9 的「攻擊時…」說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1033000023,
        "x": -2, "y": 0, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1033000024,
        "x": -3, "y": 0, "z": 3,
        "name": "吸取拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 409,
        "value": 3
      },
      {
        "cell": 1033000025,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1033000026,
        "x": -2, "y": -1, "z": 3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1033000027,
        "x": -3, "y": -1, "z": 4,
        "name": "吸取拳：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 409,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 409,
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
        "cell": 1033000028,
        "x": -1, "y": -2, "z": 3,
        "name": "吸取拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 409,
        "value": 3
      },
      {
        "cell": 1033000029,
        "x": -2, "y": -2, "z": 4,
        "name": "我不會逃避的！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13300,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13300,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13300,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1033000030,
        "x": -3, "y": -2, "z": 5,
        "name": "帕底亞鬥陣（防禦）時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19051103,
          "extends": [
            {
              "field": "circle",
              "key": "paldea_def",
              "sec": 30
            }
          ],
          "notes": "帕底亞鬥陣（防禦）的持續時間延長 ３ × 10 秒 = 30 秒（沿用其他拍組檔的寫法）。"
        },
        "encoded": true,
        "desc": "我方場地變成帕底亞鬥陣（防禦）的瞬間在場上時，會延長帕底亞鬥陣（防禦）的持續時間。"
      },
      {
        "cell": 1033000031,
        "x": -1, "y": -3, "z": 4,
        "name": "首次拍組招式後物理增強Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17072402,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1033000032,
        "x": 1, "y": -2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1033000033,
        "x": 2, "y": -3, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1033000034,
        "x": 1, "y": -3, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1033000035,
        "x": 3, "y": -4, "z": 1,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1033000036,
        "x": 2, "y": -4, "z": 2,
        "name": "友愛之憤怒之拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6090,
        "value": 3
      },
      {
        "cell": 1033000037,
        "x": 1, "y": -4, "z": 3,
        "name": "友愛之憤怒之拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6090,
        "value": 3
      },
      {
        "cell": 1033000038,
        "x": 3, "y": -5, "z": 2,
        "name": "友愛之憤怒之拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6090,
        "value": 3
      },
      {
        "cell": 1033000039,
        "x": 2, "y": -5, "z": 3,
        "name": "格鬥屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010701,
          "notes": "可減輕受到特定屬性招式攻擊時的傷害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到格鬥屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1033000040,
        "x": 1, "y": -5, "z": 4,
        "name": "我不會逃避的！：招式後攻擊提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 13300,
        "effect": {
          "id": 18045702,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13300,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊２階段。"
      },
      {
        "cell": 1033000041,
        "x": 3, "y": -6, "z": 3,
        "name": "帕底亞的團結：招式後場地招式計量槽加速９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 8226,
        "effect": {
          "id": 19023709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 8226,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1033000042,
        "x": 2, "y": -6, "z": 4,
        "name": "帕底亞鬥陣（防禦）時擊中要害無效Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010501,
          "notes": "帕底亞鬥陣（防禦）時對手的攻擊不會擊中我方全體拍組的要害：只影響我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為帕底亞鬥陣（防禦）時，對手的攻擊不會擊中我方全體拍組的要害。"
      },
      {
        "cell": 1033000043,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1033000044,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1033000045,
        "x": -3, "y": 3, "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1033000046,
        "x": -2, "y": 3, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1033000047,
        "x": -1, "y": 3, "z": -2,
        "name": "友愛之憤怒之拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6090,
        "value": 3
      },
      {
        "cell": 1033000048,
        "x": -3, "y": 4, "z": -1,
        "name": "友愛之憤怒之拳：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6090,
        "value": 3
      },
      {
        "cell": 1033000049,
        "x": -2, "y": 4, "z": -2,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1033000050,
        "x": -1, "y": 4, "z": -3,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11011109,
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
          "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1033000051,
        "x": -3, "y": 5, "z": -2,
        "name": "被攻擊時對手攻擊＆特攻下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18116809,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會降低剛才來攻擊自己的對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1033000052,
        "x": 0, "y": 3, "z": -3,
        "name": "地獄偶像的絕招之十字劈：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 107600,
        "value": 25
      },
      {
        "cell": 1033000053,
        "x": 0, "y": -3, "z": 3,
        "name": "地獄偶像的絕招之十字劈：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 107600,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 18094801,
        "name": "上場時防禦特防提升１",
        "desc": "上場時，會提高自己的防禦和特防１階段。",
        "key": "ex18094801",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "def",
                "n": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spd",
                "n": 1
              }
            ]
          }
        ],
        "notes": "枇琶專用潛能餅乾１（itemId 540000000081，PotentialLot 60097，單一選項 100%）。"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "ex11011109",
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
        "notes": "塔專用潛能餅乾（itemId 540000000519，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "ex17087201",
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
        "notes": "塔專用潛能餅乾（itemId 540000000519，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "ex17087303",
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
        "notes": "塔專用潛能餅乾（itemId 540000000519，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-11-09 核對 PoMaTools 的 _startDate（2024-11-09T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 tech（2024-11-09 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱依 lsd trainer_name（ch0330）「枇琶」；寶可夢「棄世猴」依 monster_name（屬性格鬥、弱點飛行，依 Trainer 表）。沒有形態變化（MonsterVariation 沒有這隻，PoMaTools variationTypes 為空），沒有極巨化、超級進化。",
      "超覺醒被動「唔啊啊啊啊～～～！！！」（TrainerSpecialAwaking 32015801，與首次推出同日開放，超覺醒 5 解鎖）：首次上場時計數加速２、帕底亞鬥陣（防禦）時我方全體招式威力提高（+20% 為估算值）、首次危機時回復自己約 60% 最大 HP。",
      "友愛之憤怒之拳（同步招式，屬性幽靈）的威力隨「受到招式攻擊」次數提高（每次 +100%，最多 +600%）以 powerByFoeHits 表示；傷害計算頁沒有加對手行動時算 1 次（×２）。",
      "石盤「帕底亞鬥陣（防禦）時擊中要害無效Ｇ」「格鬥屬性防守」「鬥陣時攻擊招式威力↓２」：只影響我方受到的傷害／HP，引擎不模擬，未編碼。",
      "被動「鬥陣時攻擊時下次不消耗計量槽９」以 afterAttackHit＋if anyCircle 表示；訓練家招式「我不會逃避的！」（目標是我方全體）提高擊中要害率３階段、下次物理招式威力增強 +２，「附帶回復狀態」不影響輸出，未編碼；石盤「我不會逃避的！：招式後攻擊提升Ｇ２、招式後招式次數回復２」依規則用 afterTrainer 加 moveId。",
      "石盤有機率的效果（吸取拳：招式後招式計量槽增加３ 40%、我不會逃避的！：招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；「攻擊時防禦下降９」等級 9 的說明沒有寫機率，編成 100%。",
      "估算值（等級 × 10%）：帕底亞鬥陣（防禦）時拍組招式↑Ｇ３ +30%（我方全體拍組招式）；帕底亞鬥陣（防禦）時間延長３ 延長 30 秒；「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式（帕底亞的團結、友愛之憤怒之拳、我不會逃避的！）各回復 1 次（和 PasioNavi 一樣）；未編碼：「首次拍組招式後下次傷害防禦」。「束縛無效」「中毒無效」「攻擊／防禦／特防下降無效」用引擎的 immune／statImmune 表示。",
      "專屬幸運技能：枇琶專用潛能餅乾１（itemId 540000000081，PotentialLot 60097）為上場時防禦特防提升１；塔專用潛能餅乾（itemId 540000000519，PotentialLot 707005）三選一為被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。這組沒有「天氣場地領域變化時」的兩個幸運技能。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
