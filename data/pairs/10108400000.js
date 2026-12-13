/* 北尚（禮服）＆敏捷蟲 — 來源：brybry 遊戲資料表（trainerId 10108400000，2026-12-14 取得，首次推出 2022-04-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10108400000",
    "releaseDate": "2022-04-14",
    "name": "北尚（禮服）＆敏捷蟲",
    "short": "北尚（禮服）",
    "mon": "敏捷蟲",
    "type": "bug",
    "weak": "flying",
    "role": "tech",
    "exRole": null,
    "rarity": 5,
    "category": "special",
    "tags": [
      "蟲",
      "合眾",
      "特別服裝",
      "眼鏡",
      "組隊對戰"
    ],
    "themeSkills": [
      {"tag": "蟲", "hp": 24, "type": "bug", "atk": 24},
      {"tag": "合眾", "hp": 7, "atk": 4},
      {"tag": "特別服裝", "hp": 8, "atk": 5},
      {"tag": "眼鏡", "hp": 8, "atk": 5},
      {"tag": "組隊對戰", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        93,
        165,
        234,
        509,
        569,
        629,
        809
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
        12,
        33,
        51,
        128,
        144,
        160,
        208
      ],
      "spa": [
        21,
        69,
        114,
        290,
        330,
        370,
        490
      ],
      "spd": [
        12,
        33,
        51,
        128,
        144,
        160,
        208
      ],
      "spe": [
        16,
        75,
        132,
        352,
        400,
        448,
        592
      ]
    },
    "moves": [
      {
        "id": 98,
        "name": "電光一閃",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "bug",
        "cat": "phys",
        "power": 94,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "notes": "一般屬性的招式會變成蟲屬性（被動「蟲屬性替換」）：引擎沒有屬性替換機制，直接把電光一閃寫成蟲屬性。"
      },
      {
        "id": 19620,
        "name": "玉蟲祈願",
        "desc": "將領域變成玉蟲領域。（玉蟲領域會提高蟲屬性的攻擊的威力。）",
        "group": "move",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "zone",
            "type": "bug",
            "ex": false
          }
        ],
        "notes": "Move.user 為 Pokemon、u3 = 2（類物品招式）但消耗２條計量槽，依慣例用 group \"move\"，綁在這招的被動用 afterMove 觸發。"
      },
      {
        "id": 611,
        "name": "死纏爛打",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "bug",
        "cat": "spec",
        "power": 20,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap"
          }
        ]
      },
      {
        "id": 11084,
        "name": "本站不停車！",
        "desc": "提高自己的閃避率２階段。提高我方全體拍組的命中率和閃避率１階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "eva",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 89500,
      "name": "朝目標狂奔之蟲之衝擊",
      "desc": "當對手陷入束縛狀態時，威力會提高。",
      "group": "sync",
      "type": "bug",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "targetStatusKind",
            "kind": "trap"
          },
          "mult": 2,
          "label": "對手束縛"
        }
      ],
      "notes": "「當對手陷入束縛狀態時，威力會提高」資料表沒有倍率數字，依先例取 ×２，這是推測。"
    },
    "max": null,
    "passives": [
      {
        "id": 18098209,
        "name": "使出變化招式時速度提升Ｇ９",
        "desc": "在寶可夢或訓練家使出變化招式時，會提高我方全體拍組的速度１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 1
              }
            ]
          },
          {
            "on": "afterTrainer",
            "cat": "status",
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
        "notes": "「在寶可夢或訓練家使出變化招式時」：玉蟲祈願（寶可夢的變化招式，afterMove）和本站不停車！（訓練家招式，afterTrainer）都會觸發；等級 9 沒有機率字樣，編成 100%。"
      },
      {
        "id": 18040709,
        "name": "攻擊時防禦下降９",
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。",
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
      {
        "id": 13051001,
        "name": "蟲屬性替換",
        "desc": "一般屬性的招式會變成蟲屬性。",
        "notes": "一般屬性的招式變蟲屬性：引擎沒有屬性替換機制，已直接寫在招式（電光一閃）的屬性上；其他招式本來就是蟲屬性或變化招式。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1010840000,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "x": 1, "y": 0, "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010840001,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "x": 1, "y": -1, "z": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010840002,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "x": 0, "y": -1, "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010840003,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "x": -1, "y": 0, "z": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010840004,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "x": -1, "y": 1, "z": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010840005,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "x": 0, "y": 1, "z": -1,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010840006,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": 1, "z": -2,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010840007,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": 1, "z": -3,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010840008,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "x": 1, "y": 2, "z": -3,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010840009,
        "name": "電光一閃：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": 3, "y": 1, "z": -4,
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1010840010,
        "name": "電光一閃：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": 2, "y": 2, "z": -4,
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1010840011,
        "name": "電光一閃：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": 1, "y": 3, "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1010840012,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "x": 3, "y": 2, "z": -5,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1010840013,
        "name": "電光一閃：招式後招式次數回復３",
        "energy": 7,
        "orbs": 84,
        "x": 2, "y": 3, "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 98,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 98,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 98,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010840014,
        "name": "電光一閃：攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "x": 1, "y": 4, "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 98,
        "effect": {
          "id": 18040709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 98,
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
        "cell": 1010840015,
        "name": "上場時下次必中要害",
        "energy": 10,
        "orbs": 120,
        "x": 3, "y": 3, "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17041201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "critNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會讓自己變成下次必中要害狀態。"
      },
      {
        "cell": 1010840016,
        "name": "電光一閃：招式後下次必中要害９",
        "energy": 10,
        "orbs": 120,
        "x": 2, "y": 4, "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 98,
        "effect": {
          "id": 17042509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 98,
              "do": [
                {
                  "op": "critNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "招式成功時，等級 9 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己變成下次必中要害狀態。"
      },
      {
        "cell": 1010840017,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "x": -2, "y": 1, "z": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010840018,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "x": -3, "y": 1, "z": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010840019,
        "name": "死纏爛打：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": -2, "y": 0, "z": 2,
        "kind": "power",
        "moveId": 611,
        "value": 4
      },
      {
        "cell": 1010840020,
        "name": "玉蟲領域時招式計量槽加速２",
        "energy": 10,
        "orbs": 120,
        "x": -3, "y": 0, "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011502,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "bug"
              }
            }
          ],
          "notes": "玉蟲領域時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當領域為玉蟲領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1010840021,
        "name": "死纏爛打：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": -1, "y": -1, "z": 2,
        "kind": "power",
        "moveId": 611,
        "value": 4
      },
      {
        "cell": 1010840022,
        "name": "死纏爛打：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": -2, "y": -1, "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 611,
        "value": 4
      },
      {
        "cell": 1010840023,
        "name": "玉蟲祈願：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "x": -3, "y": -1, "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19620,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19620,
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
        "cell": 1010840024,
        "name": "依對手防禦降幅拍組招式↑",
        "energy": 9,
        "orbs": 108,
        "x": -1, "y": -2, "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012201,
          "power": [
            {
              "scope": "sync",
              "stat": "def",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅／降幅拍組招式↑」既有的編碼：每階 +16.7%，最多 +100%。"
        },
        "encoded": true,
        "desc": "對手的防禦降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1010840025,
        "name": "玉蟲祈願：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "x": -2, "y": -2, "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19620,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19620,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19620,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級 2 → 30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010840026,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": -1, "z": -1,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010840027,
        "name": "死纏爛打：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": 3, "y": -2, "z": -1,
        "kind": "power",
        "moveId": 611,
        "value": 4
      },
      {
        "cell": 1010840028,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "x": 2, "y": -2, "z": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010840029,
        "name": "死纏爛打：威力+4",
        "energy": 3,
        "orbs": 36,
        "x": 1, "y": -2, "z": 1,
        "kind": "power",
        "moveId": 611,
        "value": 4
      },
      {
        "cell": 1010840030,
        "name": "死纏爛打：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "x": 3, "y": -3, "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 611,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 611,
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
        "cell": 1010840031,
        "name": "對手束縛時威力提升３",
        "energy": 10,
        "orbs": 120,
        "x": 2, "y": -3, "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13012803,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，資料表沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1010840032,
        "name": "本站不停車！：招式後下次效果絕佳威力提升９",
        "energy": 10,
        "orbs": 120,
        "x": 1, "y": -3, "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11084,
        "effect": {
          "id": 17043509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11084,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "本站不停車！是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1010840033,
        "name": "對手束縛傷害增加２",
        "energy": 8,
        "orbs": 96,
        "x": 3, "y": -4, "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050202,
          "notes": "增加對手受到的束縛傷害：引擎不模擬束縛的持續傷害，未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的束縛傷害。"
      },
      {
        "cell": 1010840034,
        "name": "攻擊時攻擊提升９",
        "energy": 10,
        "orbs": 120,
        "x": 2, "y": -4, "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18040609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "等級 9 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的攻擊１階段。"
      },
      {
        "cell": 1010840035,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": 2, "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010840036,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "x": -2, "y": 3, "z": -1,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010840037,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "x": -1, "y": 3, "z": -2,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010840038,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "x": -3, "y": 4, "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010840039,
        "name": "電光一閃：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": -2, "y": 4, "z": -2,
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1010840040,
        "name": "電光一閃：威力+3",
        "energy": 3,
        "orbs": 36,
        "x": -3, "y": 5, "z": -2,
        "kind": "power",
        "moveId": 98,
        "value": 3
      },
      {
        "cell": 1010840041,
        "name": "本站不停車！：招式後招式次數回復３",
        "energy": 7,
        "orbs": 84,
        "x": -1, "y": 4, "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11084,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11084,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11084,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。這個招式是道具／訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010840042,
        "name": "速度+20",
        "energy": 7,
        "orbs": 84,
        "x": -2, "y": 5, "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1010840043,
        "name": "閃避率下降無效",
        "energy": 5,
        "orbs": 60,
        "x": -3, "y": 6, "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020701,
          "statImmune": [
            "eva"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "閃避率不會降低。"
      },
      {
        "cell": 1010840044,
        "name": "依閃避率升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "x": -1, "y": 5, "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010701,
          "power": [
            {
              "scope": "sync",
              "stat": "eva",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅／降幅拍組招式↑」既有的編碼：每階 +16.7%，最多 +100%。"
        },
        "encoded": true,
        "desc": "自己的閃避率提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1010840045,
        "name": "依閃避率升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "x": -2, "y": 6, "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013301,
          "power": [
            {
              "scope": "move",
              "stat": "eva",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅／降幅威力提升」既有的編碼：每階 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的閃避率提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1010840046,
        "name": "朝目標狂奔之蟲之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "x": 0, "y": 3, "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 89500,
        "value": 25
      },
      {
        "cell": 1010840047,
        "name": "朝目標狂奔之蟲之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "x": 0, "y": -3, "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 89500,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        "notes": "塔專用潛能餅乾（itemId 540000000355，PotentialLot 707006，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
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
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000355，PotentialLot 707006，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000355，PotentialLot 707006，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 special（Trainer 表 exclusivity 4、scoutMethod 1，特別服裝；PoMaTools meta.exclusivity 4）。體系 技巧型（Trainer.role 3）；Trainer 表沒有 EX 欄位，PoMaTools exRole -1，所以 exRole 為 null。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2022-04-14 取自 PoMaTools 的 _startDate（1649916000000，UTC 06:00），資料版本 brybry 遊戲資料表（2026-12-14 取得）。",
      "主題技能 tags／themeSkills 依 Trainer.teamSkill1Id～5Id 的 TeamSkill、TeamSkillEffect、TeamSkillGrowth（等級 4）逐筆查得，並與 PoMaTools 的 themes 數值核對一致。",
      "這組拍組有 EX 造型（Trainer.exScheduleId 與 PoMaTools features.ex = true），但沒有 EX 體系；引擎沒有 EX 造型欄位，不影響數值，只記在這裡。",
      "沒有超級進化、極巨化、太晶化、超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。 專屬幸運技能為塔專用潛能餅乾（PotentialItem 540000000355，PotentialLot 707006）三選一。",
      "「玉蟲祈願」的 Move.user 為 Pokemon、u3 = 2（類物品），但消耗２條計量槽、使用次數２次；依慣例用 group \"move\"，綁在這招的石盤被動（招式後招式計量槽增加／次數回復）用 afterMove。「本站不停車！」是訓練家招式（group trainer），綁在它的石盤被動用 afterTrainer。玉蟲領域以 zone bug 表示。",
      "「蟲屬性替換」：引擎沒有屬性替換機制，一般屬性的電光一閃已直接寫成蟲屬性。",
      "拍組招式「當對手陷入束縛狀態時，威力會提高」資料表沒有倍率數字，依先例取 ×２（對手束縛時）；石盤「對手束縛時威力提升３」取 +30%（等級 × 10%）；「依對手防禦降幅拍組招式↑」「依閃避率升幅拍組招式↑」每階 +16.7% 最多 +100%、「依閃避率升幅威力提升」每階 +5% 最多 +30%，都是估算。",
      "石盤「招式後招式計量槽增加３」是 40％ 機率、「招式後招式次數回復２／３」是 30％／40％ 機率，都屬於有機率的追加效果，引擎依「有機率的追加效果」設定（預設當作沒發生）。",
      "沒有模擬的石盤被動：對手束縛傷害增加（束縛持續傷害不模擬）；沙暴無效、冰雹無效只影響我方受到的傷害。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
