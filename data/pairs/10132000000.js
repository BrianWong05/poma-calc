/* 阿戴克＆火神蛾 — 來源：brybry 遊戲資料表（trainerId 10132000000，2026-12-14 取得，首次推出 2020-11-06）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10132000000",
    "releaseDate": "2020-11-06",
    "name": "阿戴克＆火神蛾",
    "short": "阿戴克",
    "mon": "火神蛾",
    "type": "bug",
    "weak": "rock",
    "role": "strikeS",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "field",
    "tags": [
      "蟲",
      "合眾",
      "冠軍",
      "披風",
      "老手"
    ],
    "themeSkills": [
      {"tag": "蟲", "type": "bug", "atk": 30},
      {"tag": "合眾", "atk": 8},
      {"tag": "冠軍", "atk": 8},
      {"tag": "披風", "atk": 9},
      {"tag": "老手", "atk": 9}
    ],
    "stats": {
      "hp": [
        101,
        185,
        263,
        582,
        650,
        718,
        922
      ],
      "atk": [
        20,
        59,
        95,
        238,
        270,
        302,
        398
      ],
      "def": [
        18,
        33,
        48,
        103,
        115,
        127,
        163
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
        18,
        33,
        48,
        103,
        115,
        127,
        163
      ],
      "spe": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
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
            "n": -1,
            "chance": 1
          }
        ]
      },
      {
        "id": 19082,
        "name": "要害攻擊＋",
        "desc": "提高自己的擊中要害率２階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 63,
        "name": "破壞光線",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "bug",
        "cat": "spec",
        "power": 223,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "被動「蟲屬性替換」（一般屬性的招式會變成蟲屬性）一直生效，遊戲資料表的破壞光線是一般屬性，這裡編成蟲屬性（才吃得到玉蟲領域與蟲屬性弱點）。"
      },
      {
        "id": 11320,
        "name": "天下無雙！",
        "desc": "提高自己的特攻６階段。提高自己的特防和速度２階段。降低自己的防禦３階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -3
          }
        ]
      }
    ],
    "sync": {
      "id": 78600,
      "name": "傳遞牽絆之蟲鳴",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "bug",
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
        "id": 13051001,
        "name": "蟲屬性替換",
        "desc": "一般屬性的招式會變成蟲屬性。",
        "notes": "已直接寫在招式上：破壞光線編成蟲屬性。"
      },
      {
        "id": 12020206,
        "name": "拍組招式後招式計量槽增加６",
        "desc": "使出拍組招式後，會幫自己增加６條招式計量槽。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "gauge",
                "n": 6
              }
            ]
          }
        ]
      },
      {
        "id": 15010302,
        "name": "首次拍組招式後計數加速２",
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32016201,
      "name": "並肩而行的美好",
      "desc": "首次上場時，會將領域變成玉蟲領域。（玉蟲領域會提高蟲屬性的攻擊的威力。）領域變成玉蟲領域的瞬間在場上時，會延長玉蟲領域的持續時間。當領域為玉蟲領域時，招式計量槽會累積得較快。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "zone",
              "type": "bug"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "bug",
          "sec": 50
        }
      ],
      "gaugeAccel": [
        {
          "n": 3,
          "cond": {
            "k": "zone",
            "type": "bug"
          }
        }
      ],
      "notes": "PassiveSkillChild：19052601 首次上場時變成玉蟲領域、19052705 玉蟲領域時間延長５（5 × 10 = 50 秒）、12011503 玉蟲領域時招式計量槽加速３。"
    },
    "grid": [
      {
        "cell": 1013200000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013200001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013200002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013200003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013200004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013200005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013200006,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013200007,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013200008,
        "x": 3, "y": 1, "z": -4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013200009,
        "x": 1, "y": 2, "z": -3,
        "name": "蟲之抵抗：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 522,
        "value": 3
      },
      {
        "cell": 1013200010,
        "x": 2, "y": 2, "z": -4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013200011,
        "x": 3, "y": 2, "z": -5,
        "name": "蟲之抵抗：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 522,
        "value": 3
      },
      {
        "cell": 1013200012,
        "x": 1, "y": 3, "z": -4,
        "name": "蟲之抵抗：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 522,
        "value": 3
      },
      {
        "cell": 1013200013,
        "x": 2, "y": 3, "z": -5,
        "name": "蟲之抵抗：招式後招式計量槽增加３",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 522,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 522,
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
        "cell": 1013200014,
        "x": 3, "y": 3, "z": -6,
        "name": "蟲之抵抗：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 522,
        "value": 3
      },
      {
        "cell": 1013200015,
        "x": 1, "y": 4, "z": -5,
        "name": "蟲之抵抗：擊中要害時威力提升５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 522,
        "effect": {
          "id": 13010605,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "crit",
              "moveId": 522
            }
          ],
          "notes": "等級 5 → +50%（官方效果資料 13010605）。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1013200016,
        "x": 2, "y": 4, "z": -6,
        "name": "依對手特攻降幅拍組招式威力↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012801,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16012801），對手特攻 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1013200017,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013200018,
        "x": -2, "y": -1, "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013200019,
        "x": -3, "y": -1, "z": 4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013200020,
        "x": -1, "y": -2, "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013200021,
        "x": -2, "y": -2, "z": 4,
        "name": "灼傷無效",
        "energy": 3,
        "orbs": 36,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1013200022,
        "x": -3, "y": -2, "z": 5,
        "name": "破壞光線：威力+2",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1013200023,
        "x": -1, "y": -3, "z": 4,
        "name": "破壞光線：威力+2",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1013200024,
        "x": -2, "y": -3, "z": 5,
        "name": "破壞光線：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 63,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1013200025,
        "x": -3, "y": -3, "z": 6,
        "name": "破壞光線：命中率+5",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 63,
        "value": 5
      },
      {
        "cell": 1013200026,
        "x": -1, "y": -4, "z": 5,
        "name": "破壞光線：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 63,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1013200027,
        "x": -2, "y": -4, "z": 6,
        "name": "破壞光線：命中率+5",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "accuracy",
        "moveId": 63,
        "value": 5
      },
      {
        "cell": 1013200028,
        "x": 2, "y": -1, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013200029,
        "x": 3, "y": -2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013200030,
        "x": 2, "y": -2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013200031,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013200032,
        "x": 3, "y": -3, "z": 0,
        "name": "危機時威力提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13010102,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "pinch"
            }
          ],
          "notes": "等級 2 → +20%（官方效果資料 13010102）。"
        },
        "encoded": true,
        "desc": "在陷入危機時，會提高招式的威力。"
      },
      {
        "cell": 1013200033,
        "x": 2, "y": -3, "z": 1,
        "name": "天下無雙！：招式後招式次數回復３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11320,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11320,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11320,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率回復該招式的使用次數 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1013200034,
        "x": 1, "y": -3, "z": 2,
        "name": "破壞光線：威力+2",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1013200035,
        "x": 3, "y": -4, "z": 1,
        "name": "天下無雙！：招式後附帶回復９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11320,
        "effect": null,
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1013200036,
        "x": 2, "y": -4, "z": 2,
        "name": "破壞光線：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 63,
        "value": 3
      },
      {
        "cell": 1013200037,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013200038,
        "x": -3, "y": 2, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013200039,
        "x": -2, "y": 2, "z": 0,
        "name": "要害攻擊＋：招式後招式次數回復３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率回復該招式的使用次數 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1013200040,
        "x": -1, "y": 2, "z": -1,
        "name": "蟲之抵抗：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 522,
        "value": 3
      },
      {
        "cell": 1013200041,
        "x": -3, "y": 3, "z": 0,
        "name": "HP+20",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1013200042,
        "x": -2, "y": 3, "z": -1,
        "name": "上場時計數加速至多一次２",
        "energy": 12,
        "orbs": 144,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 15010502,
          "triggers": [
            {
              "on": "battleStart",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率（說明文字給的數字），依「有機率的追加效果」設定；「此效果在對戰中僅會發揮１次」用 firstForTrigger 表示。"
        },
        "encoded": true,
        "desc": "上場時，有３０％的機率會讓自己發動拍組招式所需的行動數減少１次。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1013200043,
        "x": -1, "y": 3, "z": -2,
        "name": "蟲之抵抗：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 522,
        "value": 3
      },
      {
        "cell": 1013200044,
        "x": -3, "y": 4, "z": -1,
        "name": "蟲之抵抗：效果絕佳時威力提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 522,
        "effect": {
          "id": 13010409,
          "power": [
            {
              "scope": "move",
              "value": 0.9,
              "cond": "superEffective",
              "moveId": 522
            }
          ],
          "notes": "等級 9 → +90%（官方效果資料 13010409）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1013200045,
        "x": -2, "y": 4, "z": -2,
        "name": "依對手特攻降幅威力↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13011901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13011901）：對手特攻每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1013200046,
        "x": 0, "y": 3, "z": -3,
        "name": "傳遞牽絆之蟲鳴：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 78600,
        "value": 25
      },
      {
        "cell": 1013200047,
        "x": 0, "y": -3, "z": 3,
        "name": "傳遞牽絆之蟲鳴：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 78600,
        "value": 25
      },
      {
        "cell": 1013200048,
        "x": 0, "y": 2, "z": -2,
        "name": "上場時命中率提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18090101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的命中率１階段。"
      },
      {
        "cell": 1013200049,
        "x": 0, "y": 4, "z": -4,
        "name": "首次上場時特攻下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18098902,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spa",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會降低對手全體拍組的特攻２階段。"
      },
      {
        "cell": 1013200050,
        "x": -1, "y": 4, "z": -3,
        "name": "蟲之抵抗：招式後下次不消耗計量槽９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 522,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 522,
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
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1013200051,
        "x": 0, "y": -2, "z": 2,
        "name": "特攻提升時拍組招式威力提升２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16013302,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": {
                "k": "selfStatUp",
                "stat": "spa"
              }
            }
          ],
          "notes": "特攻提升時拍組招式威力提升２：+20%（每階 10%），條件是自己的特攻階段大於 0。"
        },
        "encoded": true,
        "desc": "當自己的特攻提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1013200052,
        "x": 0, "y": -4, "z": 4,
        "name": "依特攻升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
          "notes": "官方效果資料（PassiveSkillElement 13014901）：自己的特攻每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1013200053,
        "x": 1, "y": -4, "z": 3,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
      }
    ],
    "luckyExclusive": [
      {
        "id": 16013304,
        "name": "特攻提升時拍組招式威力提升４",
        "desc": "當自己的特攻提高時，會提高拍組招式的威力。",
        "key": "arcLucky16013304",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "selfStatUp",
              "stat": "spa"
            }
          }
        ]
      },
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "arcLucky13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "arcLucky13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ]
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "arcLucky17047302",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ]
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "破壞光線：被動「蟲屬性替換」讓一般屬性的招式變成蟲屬性，遊戲資料表的原始屬性是一般，這裡直接編成蟲屬性。",
      "蟲之抵抗「降低對手的特攻１階段」說明沒有機率，編成 100% 發動。",
      "role／exRole／rarity 以 PoMaTools 為準（體系 strikeS、EX 體系 field、★5）；PoMaTools 標示有 EX 立繪，立繪不影響計算。",
      "石盤未編碼「天下無雙！：招式後附帶回復９」：附帶回復狀態（持續回復 HP）不影響輸出。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
