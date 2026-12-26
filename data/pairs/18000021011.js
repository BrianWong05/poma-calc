/* 訓練家＆爆肌蚊 — 來源：brybry 遊戲資料表（trainerId 18000021011，2026-12-14 取得，首次推出 2025-08-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "18000021011",
    "releaseDate": "2025-08-28",
    "name": "訓練家＆爆肌蚊",
    "short": "訓練家（爆肌蚊）",
    "mon": "爆肌蚊",
    "type": "bug",
    "weak": "flying",
    "role": "support",
    "rarity": 5,
    "category": "bpMaster",
    "exRole": null,
    "tags": [
      "蟲",
      "帕希歐",
      "主角"
    ],
    "themeSkills": [
      {
        "tag": "蟲",
        "hp": 60
      },
      {
        "tag": "帕希歐",
        "hp": 13
      },
      {
        "tag": "主角",
        "hp": 13
      }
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
        9,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        17,
        51,
        81,
        202,
        230,
        258,
        342
      ],
      "spa": [
        6,
        24,
        42,
        108,
        120,
        132,
        168
      ],
      "spd": [
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "spe": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ]
    },
    "moves": [
      {
        "id": 641,
        "name": "猛撲",
        "desc": "降低對手的攻擊１階段。",
        "group": "move",
        "type": "bug",
        "cat": "phys",
        "power": 80,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          }
        ]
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
        "notes": "依傷害回復ＨＰ不影響輸出，未模擬。"
      },
      {
        "id": 17018,
        "name": "爆肌姿勢！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方全體拍組的攻擊和防禦２階段。",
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
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 122900,
      "name": "不同次元的肌肉打出之蟲之衝擊",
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
        "id": 28021201,
        "name": "蟲之領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有蟲標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "蟲",
            "cap": 0.2
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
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
        ],
        "notes": "依「在寶可夢使出招式時」解讀為每次寶可夢招式後（afterMove），不含訓練家招式和道具。"
      },
      {
        "id": 13015901,
        "name": "寶可夢招式計量槽消耗量減少１",
        "desc": "使出寶可夢招式時，會減少使用１條招式計量槽。",
        "gaugeCostDown": 1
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
    "saPassive": null,
    "grid": [
      {
        "cell": 1800104000,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800104001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1800104002,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800104003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1800104004,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800104005,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800104006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1800104007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800104008,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800104009,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800104010,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 641,
        "value": 3,
        "name": "猛撲：威力+3"
      },
      {
        "cell": 1800104011,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 641,
        "value": 3,
        "name": "猛撲：威力+3"
      },
      {
        "cell": 1800104012,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 641,
        "value": 3,
        "name": "猛撲：威力+3"
      },
      {
        "cell": 1800104013,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 641,
        "kind": "passive",
        "name": "猛撲：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 641,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800104014,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時防禦下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1800104015,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時特防提升１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的特防１階段。"
      },
      {
        "cell": 1800104016,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "擊中要害無效",
        "effect": {
          "notes": "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1800104017,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800104018,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1800104019,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800104020,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "passive",
        "name": "畏縮無效",
        "effect": {
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1800104021,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 141,
        "value": 3,
        "name": "吸血：威力+3"
      },
      {
        "cell": 1800104022,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 141,
        "value": 3,
        "name": "吸血：威力+3"
      },
      {
        "cell": 1800104023,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1800104024,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "寶可夢出招後招式計量槽增加５",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.6
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有６０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800104025,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "atk",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1800104026,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800104027,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1800104028,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800104029,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 141,
        "value": 3,
        "name": "吸血：威力+3"
      },
      {
        "cell": 1800104030,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 141,
        "value": 3,
        "name": "吸血：威力+3"
      },
      {
        "cell": 1800104031,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 141,
        "value": 3,
        "name": "吸血：威力+3"
      },
      {
        "cell": 1800104032,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800104033,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 141,
        "kind": "passive",
        "name": "吸血：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 141,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800104034,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800104035,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800104036,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800104037,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800104038,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800104039,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1800104040,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "麻痺無效",
        "effect": {
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1800104041,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 641,
        "value": 3,
        "name": "猛撲：威力+3"
      },
      {
        "cell": 1800104042,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 641,
        "value": 3,
        "name": "猛撲：威力+3"
      },
      {
        "cell": 1800104043,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "moveId": 17018,
        "kind": "passive",
        "name": "爆肌姿勢！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17018,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17018,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800104044,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "moveId": 17018,
        "kind": "passive",
        "name": "爆肌姿勢！：招式後攻擊提升Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17018,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1800104045,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後附帶回復Ｇ",
        "effect": {
          "notes": "拍組招式後讓我方全體附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1800104046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 122900,
        "value": 25,
        "name": "不同次元的肌肉打出之蟲之衝擊：威力+25"
      },
      {
        "cell": 1800104047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 122900,
        "value": 25,
        "name": "不同次元的肌肉打出之蟲之衝擊：威力+25"
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "訓練家（trainerId 以 18000 開頭的「主角」拍組）沒有官方角色名：lsd 的 trainer_name 沒有 ch8000，名稱「訓練家」取自 PoMaTools 的 cnName；為了在選擇拍組中分辨，名稱寫成「訓練家＆寶可夢名」。",
      "道館模擬使用預設招式時間。",
      "依對戰點數兌換（PoMaTools exclusivity 994）歸類為 bpMaster；沒有 EX 體系、超級進化、極巨化或超覺醒被動。",
      "傷藥、防禦強化Ｇ等道具和訓練家招式只會觸發 afterTrainer，綁在這些招式上的石盤被動依此寫成 afterTrainer。",
      "「機率」類效果（計量槽增加、招式次數回復）依引擎「有機率的追加效果」設定，預設當作沒有發生；機率取自說明文字。",
      "我方受到的傷害、HP 回復量、持續傷害、挺住等不影響輸出的效果未模擬，石盤保留原始說明。",
      "「蟲之領袖」的受傷減輕（１０％，每對＋２％，最多１４％）只影響我方受到的傷害，未模擬；威力部分已編碼（１０％，每多１對蟲標籤拍組＋５％，最多２０％）。",
      "石盤「依攻擊升幅威力提升」依官方效果資料 13013401，招式每階 +5%、最多 +30%。",
      "「寶可夢出招後招式計量槽增加５」的機率 60% 取自說明文字；這是機率效果，預設不發生。",
      "吸血的依傷害回復 HP、傷藥回復量增加、擊中要害無效、附帶回復都不影響輸出，未模擬。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
