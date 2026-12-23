/* 小陽（阿羅拉）＆壘磊石 — 來源：brybry 遊戲資料表（trainerId 10122800000，2026-12-14 取得，首次推出 2024-07-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10122800000",
    "releaseDate": "2024-07-31",
    "name": "小陽（阿羅拉）＆壘磊石",
    "short": "小陽（阿羅拉）",
    "mon": "壘磊石",
    "type": "rock",
    "weak": "ground",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "岩石",
      "阿羅拉",
      "主角",
      "鬥志昂揚",
      "阿羅拉的冒險"
    ],
    "themeSkills": [
      {"tag": "岩石", "hp": 60},
      {"tag": "阿羅拉", "hp": 13},
      {"tag": "主角", "hp": 13},
      {"tag": "鬥志昂揚", "hp": 15},
      {"tag": "阿羅拉的冒險", "hp": 15}
    ],
    "stats": {
      "hp": [
        101,
        177,
        249,
        535,
        595,
        655,
        835
      ],
      "atk": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "def": [
        22,
        65,
        104,
        258,
        290,
        322,
        418
      ],
      "spa": [
        9,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "spd": [
        16,
        56,
        95,
        238,
        270,
        302,
        398
      ],
      "spe": [
        8,
        39,
        69,
        190,
        214,
        238,
        310
      ]
    },
    "moves": [
      {
        "id": 479,
        "name": "擊落",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 20,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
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
        "notes": "阿羅拉鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依阿羅拉標籤數量計算（基本 5%，我方每有 1 對阿羅拉標籤拍組再 +5%，最多 20%）。說明裡的數字在遊戲資料表是 per_ 開頭的參數，依既有的帕希歐的團結（10066100000.js）對照為 5%。"
      },
      {
        "id": 6073,
        "name": "大岩石封鎖",
        "desc": "【開放條件】自己的防禦提高至最高階段時【封印條件】自己的防禦未提高至最高階段時降低對手的速度２階段。將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "rock",
        "cat": "phys",
        "power": 120,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "requires": {
          "k": "selfStatUp",
          "stat": "def",
          "n": 6
        },
        "requiresLabel": "自己的防禦提高至最高階段時",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -2
          },
          {
            "op": "zone",
            "type": "rock",
            "ex": false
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
        ],
        "notes": "開放條件「自己的防禦提高至最高階段時」、封印條件「自己的防禦未提高至最高階段時」以 selfStatUp（n: 6）表示。"
      },
      {
        "id": 11228,
        "name": "究極撐住！",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。還會再回復自己的ＨＰ，約為自己最大ＨＰ的２０％。讓我方全體拍組變成附帶回復狀態。",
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
            "who": "allies",
            "percent": 20
          },
          {
            "op": "healMaxHp",
            "percent": 20
          }
        ],
        "notes": "回復我方全體約 20% HP 與自己再回復約 20% HP，各用一個 healMaxHp 表示；「讓我方全體拍組變成附帶回復狀態」未編碼。"
      }
    ],
    "sync": {
      "id": 51302,
      "name": "心意層層堆疊之毀天滅地巨岩墜",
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
        "id": 18115906,
        "name": "首次訓練家招式後防禦特防提升６",
        "desc": "在訓練家首次使出招式時，會提高自己的防禦和特防６階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "firstForTrigger": true,
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "def",
                "n": 6
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spd",
                "n": 6
              }
            ]
          }
        ]
      },
      {
        "id": 18116009,
        "name": "自身引發全體或我方場地時攻擊特攻提升Ｇ９",
        "desc": "當自己使全場地或我方場地的場地效果生效時，會提高我方全體拍組的攻擊和特攻１階段。",
        "triggers": [
          {
            "on": "selfSetWeather",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "atk",
                "n": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spa",
                "n": 1
              }
            ]
          },
          {
            "on": "selfSetTerrain",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "atk",
                "n": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spa",
                "n": 1
              }
            ]
          },
          {
            "on": "selfSetZone",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "atk",
                "n": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spa",
                "n": 1
              }
            ]
          },
          {
            "on": "selfSetCircle",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "atk",
                "n": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spa",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「自己使全場地或我方場地的場地效果生效時」解讀為自己使天氣、場地、領域或鬥陣生效（selfSetWeather／selfSetTerrain／selfSetZone／selfSetCircle 四個觸發）；「我方場地」的招式計量槽加速狀態引擎沒有對應觸發，未編碼。"
      },
      {
        "id": 18020901,
        "name": "全種類下降無效",
        "desc": "所有的能力都不會降低。",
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
      }
    ],
    "saPassive": {
      "id": 32014001,
      "name": "究極層層堆疊",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。當領域為岩石領域時，我方全體拍組所有的能力都不會降低。首次使出拍組招式時，會將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）",
      "teamStatImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
      "immuneIf": { "k": "zone", "type": "rock" },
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
              "op": "zone",
              "type": "rock",
              "ex": false
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、18022201 岩石領域時全種類↓無效Ｇ（岩石領域時我方全體拍組所有能力都不會降低，以 teamStatImmune 表示）、19051901 首次拍組招式後變成岩石領域。"
    },
    "grid": [
      {
        "cell": 1012280000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012280001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012280002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012280003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012280004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012280005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012280006,
        "x": 0, "y": 2, "z": -2,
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
          "notes": "有鬥陣時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1012280007,
        "x": 0, "y": 4, "z": -4,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 11010104,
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
        "cell": 1012280008,
        "x": -2, "y": 5, "z": -3,
        "name": "阿羅拉鬥陣（防禦）時間延長５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 19029405,
          "extends": [
            {
              "field": "circle",
              "key": "alola_def",
              "sec": 50
            }
          ],
          "notes": "阿羅拉鬥陣（防禦）的持續時間延長 ５ × 10 秒 = 50 秒（沿用其他拍組檔的寫法）。"
        },
        "encoded": true,
        "desc": "我方場地變成阿羅拉鬥陣（防禦）的瞬間在場上時，會延長阿羅拉鬥陣（防禦）的持續時間。"
      },
      {
        "cell": 1012280009,
        "x": 0, "y": -2, "z": 2,
        "name": "岩石領域時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17061601,
          "notes": "岩石領域時每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為岩石領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1012280010,
        "x": 0, "y": -4, "z": 4,
        "name": "岩石領域時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 19023803,
          "extends": [
            {
              "field": "zone",
              "key": "rock",
              "sec": 30
            }
          ],
          "notes": "岩石領域的持續時間延長 ３ × 10 秒 = 30 秒（沿用其他拍組檔的寫法）。"
        },
        "encoded": true,
        "desc": "領域變成岩石領域的瞬間在場上時，會延長岩石領域的持續時間。"
      },
      {
        "cell": 1012280011,
        "x": -2, "y": -3, "z": 5,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1012280012,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012280013,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012280014,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012280015,
        "x": 3, "y": 1, "z": -4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012280016,
        "x": 2, "y": 2, "z": -4,
        "name": "擊落：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 479,
        "value": 4
      },
      {
        "cell": 1012280017,
        "x": 1, "y": 3, "z": -4,
        "name": "擊落：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 479,
        "value": 4
      },
      {
        "cell": 1012280018,
        "x": 3, "y": 2, "z": -5,
        "name": "擊落：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 479,
        "value": 4
      },
      {
        "cell": 1012280019,
        "x": 2, "y": 3, "z": -5,
        "name": "擊落：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 479,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 479,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012280020,
        "x": 1, "y": 4, "z": -5,
        "name": "岩石領域時減輕物理傷害Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13022902,
          "notes": "岩石領域時減輕我方受到物理招式攻擊的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為岩石領域時，會減輕我方受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1012280021,
        "x": 3, "y": 3, "z": -6,
        "name": "防禦+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1012280022,
        "x": 2, "y": 4, "z": -6,
        "name": "擊落：招式後招式計量槽增加９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 479,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 479,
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
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012280023,
        "x": -2, "y": 0, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012280024,
        "x": -3, "y": 0, "z": 3,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1012280025,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012280026,
        "x": -2, "y": -1, "z": 3,
        "name": "擊落：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 479,
        "value": 4
      },
      {
        "cell": 1012280027,
        "x": -3, "y": -1, "z": 4,
        "name": "擊落：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 479,
        "value": 4
      },
      {
        "cell": 1012280028,
        "x": -1, "y": -2, "z": 3,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1012280029,
        "x": -2, "y": -2, "z": 4,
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
        "cell": 1012280030,
        "x": -3, "y": -2, "z": 5,
        "name": "阿羅拉的團結：招式後招式次數回復２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 8220,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 8220,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8220,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012280031,
        "x": -1, "y": -3, "z": 4,
        "name": "究極撐住！：招式後招式次數回復３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11228,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11228,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11228,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012280032,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012280033,
        "x": 2, "y": -3, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012280034,
        "x": 1, "y": -3, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012280035,
        "x": 3, "y": -4, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012280036,
        "x": 2, "y": -4, "z": 2,
        "name": "大岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6073,
        "value": 4
      },
      {
        "cell": 1012280037,
        "x": 1, "y": -4, "z": 3,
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
        "cell": 1012280038,
        "x": 3, "y": -5, "z": 2,
        "name": "大岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6073,
        "value": 4
      },
      {
        "cell": 1012280039,
        "x": 2, "y": -5, "z": 3,
        "name": "上場時命中率提升Ｇ１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18093001,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "命中率本身不影響傷害（引擎預設全部命中），但算一次能力提高（allyStatUp）。"
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的命中率１階段。"
      },
      {
        "cell": 1012280040,
        "x": 1, "y": -5, "z": 4,
        "name": "岩石領域時減輕特殊傷害Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13023002,
          "notes": "岩石領域時減輕我方受到特殊招式攻擊的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為岩石領域時，會減輕我方受到特殊招式攻擊時的傷害。"
      },
      {
        "cell": 1012280041,
        "x": 3, "y": -6, "z": 3,
        "name": "特防+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1012280042,
        "x": 2, "y": -6, "z": 4,
        "name": "上場時擊中要害率提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18096101,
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
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1012280043,
        "x": -2, "y": 2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012280044,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012280045,
        "x": -3, "y": 3, "z": 0,
        "name": "大岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6073,
        "value": 4
      },
      {
        "cell": 1012280046,
        "x": -2, "y": 3, "z": -1,
        "name": "大岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6073,
        "value": 4
      },
      {
        "cell": 1012280047,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1012280048,
        "x": -3, "y": 4, "z": -1,
        "name": "大岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6073,
        "value": 4
      },
      {
        "cell": 1012280049,
        "x": -2, "y": 4, "z": -2,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1012280050,
        "x": -1, "y": 4, "z": -3,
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
        "cell": 1012280051,
        "x": -3, "y": 5, "z": -2,
        "name": "攻擊時特攻提升Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18111609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1012280052,
        "x": 0, "y": 3, "z": -3,
        "name": "心意層層堆疊之毀天滅地巨岩墜：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 51302,
        "value": 25
      },
      {
        "cell": 1012280053,
        "x": 0, "y": -3, "z": 3,
        "name": "心意層層堆疊之毀天滅地巨岩墜：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 51302,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 17046901,
        "name": "首次拍組招式後下次傷害防禦",
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。",
        "key": "ex17046901",
        "notes": "小陽（阿羅拉）專用潛能餅乾１（itemId 540000000058，PotentialLot 60074，單一選項 100%）。首次使出拍組招式時變成下次傷害防禦狀態：只影響我方受到的傷害，未編碼。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000503，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000503，PotentialLot 707005 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000503，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-07-31 核對 PoMaTools 的 _startDate（2024-07-31T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 sprint（2024-07-31 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱依 lsd trainer_verbose_name「小陽（阿羅拉）」；PoMaTools 的 cnName 是半形括號，已改為全形。壘磊石的屬性是岩石、弱點是地面。沒有極巨化、超級進化資料（MonsterVariation 沒有這隻）。",
      "超覺醒被動「究極層層堆疊」（TrainerSpecialAwaking 32014001，2024-12-01 開放，超覺醒 5 解鎖）：首次上場時計數加速１、首次拍組招式後變成岩石領域；岩石領域時我方全體拍組所有能力都不會降低。",
      "被動「自身引發全體或我方場地時攻擊特攻提升Ｇ９」：「全場地或我方場地」解讀為自己使天氣、場地、領域或鬥陣生效，用 selfSetWeather／selfSetTerrain／selfSetZone／selfSetCircle 四個觸發表示；阿羅拉的團結（鬥陣）、大岩石封鎖（岩石領域）和超覺醒的首次拍組招式後岩石領域都會觸發。這是文字解讀，不是實測。",
      "被動「首次訓練家招式後防禦特防提升６」依 afterTrainer＋firstForTrigger 表示。",
      "未編碼：石盤「岩石領域時ＨＰ回復１」只影響我方 HP；「岩石領域時減輕物理／特殊傷害Ｇ２」「擊中要害無效」「沙暴無效」只影響我方受到的傷害。「解除異常狀態」「解除妨害狀態」用引擎的 cureFirst 表示。",
      "石盤有機率的效果（擊落：招式後招式計量槽增加２ 30%、阿羅拉的團結：招式後招式次數回復２ 30%、究極撐住！：招式後招式次數回復３ 40%）依「有機率的追加效果」設定（預設當作沒發生）；招式後招式計量槽增加９ 為 100%。",
      "專屬幸運技能：小陽（阿羅拉）專用潛能餅乾１（itemId 540000000058，PotentialLot 60074）為首次拍組招式後下次傷害防禦（未編碼）；塔專用潛能餅乾（itemId 540000000503，PotentialLot 707005）三選一為被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
