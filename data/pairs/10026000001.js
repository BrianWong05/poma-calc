/* 小茜＆胖可丁 — 來源：brybry 遊戲資料表（trainerId 10026000001，2026-12-14 取得，首次推出 2025-05-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10026000001",
    "releaseDate": "2025-05-01",
    "name": "小茜＆胖可丁",
    "short": "小茜",
    "mon": "胖可丁",
    "type": "normal",
    "weak": "steel",
    "role": "support",
    "rarity": 5,
    "category": "gym",
    "exRole": "field",
    "tags": [
      "一般",
      "城都",
      "道館館主",
      "雙馬尾",
      "寶可全能競技賽"
    ],
    "themeSkills": [
      {"tag": "一般", "hp": 60},
      {"tag": "城都", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "雙馬尾", "hp": 15},
      {"tag": "寶可全能競技賽", "hp": 15}
    ],
    "stats": {
      "hp": [
        105,
        181,
        253,
        539,
        599,
        659,
        839
      ],
      "atk": [
        11,
        31,
        49,
        115,
        131,
        147,
        195
      ],
      "def": [
        10,
        44,
        77,
        198,
        226,
        254,
        338
      ],
      "spa": [
        11,
        29,
        47,
        113,
        125,
        137,
        173
      ],
      "spd": [
        10,
        44,
        77,
        209,
        237,
        265,
        349
      ],
      "spe": [
        12,
        49,
        85,
        228,
        256,
        284,
        368
      ]
    },
    "moves": [
      {
        "id": 29,
        "name": "頭錘",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 53,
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
        "id": 8205,
        "name": "城都的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成城都鬥陣（防禦）。城都鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有城都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
        "group": "move",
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
        "notes": "城都鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依城都標籤數量計算（基本 5%，我方每有 1 對城都標籤拍組再 +5%，最多 20%）。"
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
            "op": "heal",
            "who": "allyTarget"
          }
        ]
      },
      {
        "id": 10269,
        "name": "我才不會輸的～！",
        "desc": "提高我方全體拍組的防禦和特防２階段。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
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
      "id": 118800,
      "name": "後悔越來越強烈之一般衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 99025601,
        "name": "我活力十足喔～！",
        "desc": "提高我方全體拍組的一般屬性招式威力。當自己將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "type": "normal",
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
        "notes": "PassiveSkillChild：17081802 一般屬性威力↑Ｇ2、17073809 自身引發鬥陣時賦予物理／特殊增強(１)Ｇ9。「一般屬性威力↑Ｇ2」遊戲資料沒有數字（MoveAndPassiveSkillDigit 只有屬性參數），依段位×10% 估算為 +20%；範圍依說明只算寶可夢招式（含同步招式），不含拍組招式與極巨化招式，是推測。"
      },
      {
        "id": 15010301,
        "name": "首次拍組招式後計數加速1",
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
        "id": 17046901,
        "name": "首次拍組招式後下次傷害防禦",
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。",
        "notes": "此效果尚未模擬。"
      }
    ],
    "saPassive": {
      "id": 32019901,
      "name": "爆炸級漂亮美少女",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓我方場地變成城都鬥陣（防禦）。我方場地變成城都鬥陣（防禦）的瞬間在場上時，會延長城都鬥陣（防禦）的持續時間。",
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
              "key": "johto_def",
              "name": "城都鬥陣（防禦）",
              "cat": "def",
              "tag": "城都"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "circle",
          "key": "johto_def",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15010101、19056601、19055603（首次上場時計數加速１、首次拍組招式後場地變成城都鬥陣（防禦）、城都鬥陣（防禦）時間延長3；等級 3 → +30 秒）。"
    },
    "grid": [
      {
        "cell": 1800101734,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800101735,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800101736,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800101737,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800101738,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800101739,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800101740,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800101741,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800101742,
        "x": 1, "y": 2, "z": -3,
        "name": "頭錘：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 29,
        "value": 4
      },
      {
        "cell": 1800101743,
        "x": 3, "y": 1, "z": -4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800101744,
        "x": 2, "y": 2, "z": -4,
        "name": "頭錘：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 29,
        "value": 4
      },
      {
        "cell": 1800101745,
        "x": 1, "y": 3, "z": -4,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1800101746,
        "x": 3, "y": 2, "z": -5,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800101747,
        "x": 2, "y": 3, "z": -5,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1800101748,
        "x": 1, "y": 4, "z": -5,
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
              "requireHit": true,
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
          "notes": "這格掛在道具類招式「傷藥」上，依規則用 afterTrainer 加 moveId。等級對應 ３０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800101749,
        "x": 3, "y": 3, "z": -6,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "HP 回復量不影響輸出（引擎不計 HP 回復量），未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800101750,
        "x": 2, "y": 4, "z": -6,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "HP 回復量不影響輸出（引擎不計 HP 回復量），未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800101751,
        "x": -2, "y": 0, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800101752,
        "x": -3, "y": 0, "z": 3,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1800101753,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800101754,
        "x": -2, "y": -1, "z": 3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800101755,
        "x": -3, "y": -1, "z": 4,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800101756,
        "x": -1, "y": -2, "z": 3,
        "name": "淨空領域時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11013701,
          "notes": "淨空領域時回復自己的ＨＰ，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為淨空領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1800101757,
        "x": -2, "y": -2, "z": 4,
        "name": "我才不會輸的～！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10269,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 10269,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10269,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式「我才不會輸的～！」上，依規則用 afterTrainer 加 moveId。等級對應 ３０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800101758,
        "x": -3, "y": -2, "z": 5,
        "name": "HP+40",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1800101759,
        "x": -1, "y": -3, "z": 4,
        "name": "首次拍組招式後ＨＰ中回復Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11012701,
          "notes": "首次使出拍組招式時回復我方全體拍組的ＨＰ，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      },
      {
        "cell": 1800101760,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800101761,
        "x": 2, "y": -3, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800101762,
        "x": 1, "y": -3, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800101763,
        "x": 3, "y": -4, "z": 1,
        "name": "睡眠無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010601,
          "immune": [
            "sleep"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入睡眠狀態。"
      },
      {
        "cell": 1800101764,
        "x": 2, "y": -4, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800101765,
        "x": 1, "y": -4, "z": 3,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1800101766,
        "x": 3, "y": -5, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800101767,
        "x": 2, "y": -5, "z": 3,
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
        "cell": 1800101768,
        "x": 1, "y": -5, "z": 4,
        "name": "首次拍組招式後挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17043401,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1800101769,
        "x": 3, "y": -6, "z": 3,
        "name": "鬥陣時攻擊招式威力↓２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "此效果尚未模擬（減輕我方受到的傷害，不影響輸出）。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1800101770,
        "x": 2, "y": -6, "z": 4,
        "name": "城都的團結：招式後招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 8205,
        "effect": {
          "id": 13060201,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 8205,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8205,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "等級對應 ２０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800101771,
        "x": -2, "y": 2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800101772,
        "x": -1, "y": 2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800101773,
        "x": -3, "y": 3, "z": 0,
        "name": "頭錘：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 29,
        "value": 4
      },
      {
        "cell": 1800101774,
        "x": -2, "y": 3, "z": -1,
        "name": "頭錘：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 29,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 29,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級對應 ３０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800101775,
        "x": -1, "y": 3, "z": -2,
        "name": "頭錘：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 29,
        "value": 4
      },
      {
        "cell": 1800101776,
        "x": -3, "y": 4, "z": -1,
        "name": "龍屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24011501,
          "notes": "龍屬性防守：減輕我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到龍屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1800101777,
        "x": -2, "y": 4, "z": -2,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1800101778,
        "x": -1, "y": 4, "z": -3,
        "name": "頭錘：妨害機率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 29,
        "effect": {
          "id": 22010201,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 29,
              "do": [
                {
                  "op": "status",
                  "who": "target",
                  "kind": "flinch",
                  "chance": 0.6
                }
              ]
            }
          ],
          "notes": "妨害機率提升１＝頭錘原本 30% 的畏縮機率 ×(1＋1)＝60%。倍率依既有前例（原機率 ×(1＋階級)）類推，表裡沒有直接寫出倍率，這是推測。以「頭錘命中時 60% 畏縮」表示；和頭錘本身的 30% 同時存在。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1800101779,
        "x": -3, "y": 5, "z": -2,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1800101780,
        "x": 0, "y": 3, "z": -3,
        "name": "後悔越來越強烈之一般衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 118800,
        "value": 25
      },
      {
        "cell": 1800101781,
        "x": 0, "y": -3, "z": 3,
        "name": "後悔越來越強烈之一般衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 118800,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 gym：Trainer 表 exclusivity 1、scoutMethod 4（PoMaTools meta.exclusivity 995）。體系 輔助型／EX體系 場地型（Trainer.role 2、PoMaTools meta.exRole 5；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi）。這是舊 3★ 訓練家（trainerId 10026000000）的 5★ 版本（trainerId 10026000001）。",
      "首次推出日期 2025-05-01 取自 PoMaTools 的 _startDate（1746079200000，UTC 06:00）；格子數量與位置已和 PoMaTools 的 grid 逐格核對（48 格）。資料版本：brybry 遊戲資料表，2026-12-14 取得。",
      "傷藥類招式在 Move 表是 user=Pokemon、u3=2（和訓練家招式同一類），編成 group \"item\"，引擎當訓練家招式（不耗計量槽，觸發 afterTrainer）。回復量只記錄「回復」，不算實際 HP。",
      "城都的團結的鬥陣「減輕傷害」部分不影響輸出，未編碼；鬥陣威力加成由引擎依城都標籤數量計算（基本 5%，每有 1 對城都標籤拍組再 +5%，最多 20%）。這招在 Move 表是 user=Pokemon、group Regular、target AllyField，編成 group \"move\"。",
      "領導被動「我活力十足喔～！」：一般屬性威力↑Ｇ2 沒有明確數字，依段位×10% 估算為 +20%（範圍：寶可夢招式，不含拍組招式）；自身引發鬥陣時賦予物理／特殊增強各 1 階依說明編碼。",
      "超覺醒被動「爆炸級漂亮美少女」：首次上場時計數 −1、首次拍組招式後場地變成城都鬥陣（防禦）、時間延長 +30 秒（等級 3）。",
      "沒有模擬的石盤被動都只影響我方受到的傷害或回復 HP（解除狀態／狀態無效以 cureFirst／immune／statImmune 表示，減傷、回復、挺住、傷害防禦、擊中要害無效等未編碼）。",
      "「招式後招式次數回復」「招式後招式計量槽增加」是機率效果（20%／30%），依「有機率的追加效果」設定表示。石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。",
      "這組拍組沒有專屬幸運技能（PotentialItem 沒有 trainerId 為此拍組的列，PoMaTools luckCookies 為空），也沒有極巨化、超級進化或太晶化資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
