/* 莉莉艾（2021新春）＆蝶結萌虻 — 來源：brybry 遊戲資料表（trainerId 10118400000，2026-12-14 取得，首次推出 2021-01-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10118400000",
    "releaseDate": "2021-01-01",
    "name": "莉莉艾（2021新春）＆蝶結萌虻",
    "short": "莉莉艾（2021新春）",
    "mon": "蝶結萌虻",
    "type": "bug",
    "weak": "rock",
    "role": "support",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "field",
    "tags": [
      "蟲",
      "阿羅拉",
      "季節服裝",
      "大小姐",
      "組隊對戰"
    ],
    "themeSkills": [
      {
        "tag": "蟲",
        "hp": 60
      },
      {
        "tag": "阿羅拉",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "大小姐",
        "hp": 15
      },
      {
        "tag": "組隊對戰",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        90,
        158,
        221,
        474,
        530,
        586,
        754
      ],
      "atk": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        16,
        45,
        72,
        182,
        206,
        230,
        302
      ],
      "spa": [
        11,
        34,
        55,
        143,
        159,
        175,
        223
      ],
      "spd": [
        16,
        47,
        77,
        187,
        211,
        235,
        307
      ],
      "spe": [
        14,
        48,
        81,
        213,
        241,
        269,
        353
      ]
    },
    "moves": [
      {
        "id": 141,
        "name": "吸血",
        "desc": "給予對手的傷害越多，自己的ＨＰ就回復得越多。",
        "group": "move",
        "type": "bug",
        "cat": "phys",
        "power": 91,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "吸收傷害回復自己的 HP：沒有公布回復量，未編碼。"
      },
      {
        "id": 19083,
        "name": "要害攻擊Ｇ＋",
        "desc": "提高我方全體拍組的擊中要害率２階段。",
        "group": "item",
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
            "who": "allies",
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 11184,
        "name": "新年阿羅拉！",
        "desc": "讓我方場地變成異常狀態防禦狀態。提高我方全體拍組的閃避率２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "guardField",
            "kind": "status"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "eva",
            "n": 2
          }
        ]
      },
      {
        "id": 19100,
        "name": "招式計量槽填充",
        "desc": "幫自己增加３條招式計量槽。",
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
            "op": "gauge",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 82800,
      "name": "花香飄逸活力充沛之蟲之衝擊",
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
        "id": 17043301,
        "name": "拍組招式後附帶回復Ｇ",
        "desc": "使出拍組招式後，會讓我方全體拍組變成附帶回復狀態。",
        "notes": "「使出拍組招式後讓我方全體附帶回復狀態」只影響我方 HP，未模擬。"
      },
      {
        "id": 15010901,
        "name": "對手失敗時計數加速１",
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "foeMiss",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "chance": 0.2
              }
            ]
          }
        ]
      },
      {
        "id": 18091101,
        "name": "對手失敗時攻擊提升Ｇ１",
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，有２０％的機率會提高我方全體拍組的攻擊１階段。",
        "triggers": [
          {
            "on": "foeMiss",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "atk",
                "n": 1,
                "chance": 0.2
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011840000,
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
        "cell": 1011840001,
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
        "cell": 1011840002,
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
        "cell": 1011840003,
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
        "cell": 1011840004,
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
        "cell": 1011840005,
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
        "cell": 1011840006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011840007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011840008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011840009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "吸血：威力+2",
        "kind": "power",
        "moveId": 141,
        "value": 2
      },
      {
        "cell": 1011840010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011840011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "吸血：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 141,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ],
              "moveId": 141
            }
          ],
          "notes": "等級 3 → 40％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011840012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "吸血：威力+2",
        "kind": "power",
        "moveId": 141,
        "value": 2
      },
      {
        "cell": 1011840013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "吸血：威力+2",
        "kind": "power",
        "moveId": 141,
        "value": 2
      },
      {
        "cell": 1011840014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "吸血：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 141,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ],
              "moveId": 141
            }
          ],
          "notes": "等級 3 → 40％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011840015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011840016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "吸血：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 141,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1011840017,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011840018,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 4,
        "orbs": 48,
        "name": "睡眠無效",
        "kind": "passive",
        "effect": {
          "id": 17010601,
          "immune": [
            "sleep"
          ]
        },
        "encoded": true,
        "desc": "不會陷入睡眠狀態。"
      },
      {
        "cell": 1011840019,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011840020,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "name": "招式計量槽填充：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19100,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011840021,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1011840022,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "閃避率下降無效",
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
        "cell": 1011840023,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1011840024,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "name": "妨害狀態無效",
        "kind": "passive",
        "effect": {
          "id": 17011201,
          "immune": [
            "flinch",
            "confusion",
            "trap"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1011840025,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "HP+30",
        "kind": "stat",
        "stat": "hp",
        "value": 30
      },
      {
        "cell": 1011840026,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011840027,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1011840028,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011840029,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "吸血：威力+2",
        "kind": "power",
        "moveId": 141,
        "value": 2
      },
      {
        "cell": 1011840030,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 7,
        "orbs": 84,
        "name": "新年阿羅拉！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11184,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11184,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11184,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011840031,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1011840032,
        "x": 3,
        "y": -5,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "吸血：威力+2",
        "kind": "power",
        "moveId": 141,
        "value": 2
      },
      {
        "cell": 1011840033,
        "x": 2,
        "y": -5,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "吸血：威力+2",
        "kind": "power",
        "moveId": 141,
        "value": 2
      },
      {
        "cell": 1011840034,
        "x": 1,
        "y": -5,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手失敗時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 11010301,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "self",
                  "percent": 20,
                  "chance": 0.2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，有２０％的機率會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1011840035,
        "x": 3,
        "y": -6,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "對手失敗時閃避率提升９",
        "kind": "passive",
        "effect": {
          "id": 18092309,
          "triggers": [
            {
              "on": "foeMiss",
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
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1011840036,
        "x": 2,
        "y": -6,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1011840037,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011840038,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011840039,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011840040,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 7,
        "orbs": 84,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19083,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011840041,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011840042,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "被攻擊時防禦提升３",
        "kind": "passive",
        "effect": {
          "id": 18043203,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有４０％的機率會提高自己的防禦１階段。"
      },
      {
        "cell": 1011840043,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1011840044,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手失敗時招式計量槽↑１",
        "kind": "passive",
        "effect": {
          "id": 12020901,
          "triggers": [
            {
              "on": "foeMiss",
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
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011840045,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿時上場會變成挺住狀態：引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1011840046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "花香飄逸活力充沛之蟲之衝擊：威力+25",
        "kind": "power",
        "moveId": 82800,
        "value": 25
      },
      {
        "cell": 1011840047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "花香飄逸活力充沛之蟲之衝擊：威力+25",
        "kind": "power",
        "moveId": 82800,
        "value": 25
      },
      {
        "cell": 1011840048,
        "x": 0,
        "y": 2,
        "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+20",
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1011840049,
        "x": 0,
        "y": 4,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "首次攻擊時變成玉蟲領域",
        "kind": "passive",
        "effect": {
          "id": 19062301,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "bug",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成玉蟲領域。（玉蟲領域會提高蟲屬性的攻擊的威力。）"
      },
      {
        "cell": 1011840050,
        "x": -2,
        "y": 5,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
          "notes": "延長３ = 階級 3 × 10 秒。"
        },
        "encoded": true,
        "desc": "領域變成玉蟲領域的瞬間在場上時，會延長玉蟲領域的持續時間。"
      },
      {
        "cell": 1011840051,
        "x": 0,
        "y": -2,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+40",
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1011840052,
        "x": 0,
        "y": -4,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "攻擊時下次不消耗計量槽９",
        "kind": "passive",
        "effect": {
          "id": 17044809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1011840053,
        "x": -2,
        "y": -3,
        "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "對手失敗時賦予物理／特殊增強(１)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17076209,
          "triggers": [
            {
              "on": "foeMiss",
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
          "notes": "階級 9 → 必定發動。"
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      }
    ],
    "luckyExclusive": [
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
        "notes": "塔專用潛能餅乾１（itemId 540000000284，PotentialLot 707005，三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000284，PotentialLot 707005，三選一之一）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000284，PotentialLot 707005，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 2、PoMaTools exRole 5（Trainer 表沒有 exRole 欄位）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role support、exRole field。",
      "分類 seasonal（Trainer 表 exclusivity 3，PoMaTools exclusivity 3）；首次推出日期 2021-01-01 取自 PoMaTools 的 _startDate（1609480800000，UTC）。",
      "這組是較早期的拍組：Trainer 表沒有超覺醒（TrainerSpecialAwaking 沒有資料），也沒有超級進化、極巨化或其他型態（MonsterVariation 沒有資料），所以 saPassive、max 都是 null。",
      "「吸血」回復自己的 HP 未模擬（沒有公布回復量）；「新年阿羅拉！」的我方閃避率 +2 以 stat eva 編碼。",
      "「拍組招式後附帶回復Ｇ」「ＨＰ回復招式回復量增加１」「無傷上場時挺住」都只影響我方 HP 或受傷，未模擬。",
      "「招式後招式計量槽增加３」為 40％ 機率、「招式後招式次數回復２」為 30％ 機率，依「有機率的追加效果」設定（預設當作沒發生）；「要害攻擊Ｇ＋」「招式計量槽填充」是道具、「新年阿羅拉！」是訓練家招式，其「招式後招式次數回復２」用 afterTrainer。",
      "「睡眠無效」「閃避率下降無效」「妨害狀態無效」（畏縮、混亂、束縛）以 immune／statImmune 編碼。",
      "專屬幸運技能：「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」為塔專用潛能餅乾１（itemId 540000000284，PotentialLot 707005，三選一）。",
      "石盤 cellId 1011840048–1011840053 這 6 格取自遊戲 2.76（AbilityPanel 的時程 chara_8120_0108_FOREVER，2027-01-08 06:00 UTC 開放）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
