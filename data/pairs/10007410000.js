/* 阿塞蘿拉（2024夏季）＆胖嘟嘟 — 來源：brybry 遊戲資料表（trainerId 10007410000，2026-12-14 取得，首次推出 2024-06-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10007410000",
    "releaseDate": "2024-06-30",
    "name": "阿塞蘿拉（2024夏季）＆胖嘟嘟",
    "short": "阿塞蘿拉（2024夏季）",
    "mon": "胖嘟嘟",
    "type": "ghost",
    "weak": "electric",
    "role": "support",
    "exRole": "tech",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "幽靈",
      "阿羅拉",
      "給予考驗之人",
      "季節服裝",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "幽靈", "hp": 60},
      {"tag": "阿羅拉", "hp": 13},
      {"tag": "給予考驗之人", "hp": 13},
      {"tag": "季節服裝", "hp": 15},
      {"tag": "我行我素", "hp": 15}
    ],
    "stats": {
      "hp": [
        102,
        181,
        256,
        553,
        617,
        681,
        873
      ],
      "atk": [
        9,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "def": [
        18,
        57,
        93,
        236,
        268,
        300,
        396
      ],
      "spa": [
        17,
        41,
        62,
        150,
        170,
        190,
        250
      ],
      "spd": [
        14,
        54,
        93,
        247,
        279,
        311,
        407
      ],
      "spe": [
        9,
        48,
        84,
        227,
        259,
        291,
        387
      ]
    },
    "moves": [
      {
        "id": 55,
        "name": "水槍",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 20,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 105,
        "name": "自我再生",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的５０％。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "healMaxHp",
            "percent": 50
          }
        ]
      },
      {
        "id": 6070,
        "name": "海濱之奇異之風",
        "desc": "【開放條件】自己的ＨＰ為８０％以上時【封印條件】自己的ＨＰ不到８０％時提高我方全體拍組的攻擊、防禦、特攻、特防和速度２階段。",
        "group": "buddy",
        "type": "ghost",
        "cat": "spec",
        "power": 100,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "requires": { "k": "hpAtLeast", "n": 80 },
        "requiresLabel": "自己的ＨＰ為８０％以上時",
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 2
          }
        ],
        "notes": "開放和封印條件以 requires 表示：使出的當下檢查自己的 HP。使用次數 2 次。提高我方全體拍組攻擊、防禦、特攻、特防和速度 2 階段用 onHit 表示（招式命中後發動）。"
      },
      {
        "id": 10075,
        "name": "你在害怕嗎？",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。提高自己的水屬性抵抗和幽靈屬性抵抗１階段。",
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
        "notes": "訓練家招式不耗計量槽（gauge 0），使用次數 2 次，對象是我方全體。「提高自己的水屬性抵抗和幽靈屬性抵抗１階段」是自己的防守側屬性抵抗，引擎的 rebuff 只處理對手的屬性抵抗，不影響輸出，未模擬。"
      }
    ],
    "sync": {
      "id": 108300,
      "name": "在滿月之夜引誘入海之幽靈光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ghost",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "notes": "「沒有追加效果」，威力 250。"
    },
    "max": null,
    "passives": [
      {
        "id": 99017401,
        "name": "碰了可是很危險的喔……",
        "desc": "受到招式攻擊時，會降低剛才來攻擊自己的對手的攻擊和特攻２階段。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "atk",
                "n": -2
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -2
              }
            ]
          }
        ]
      },
      {
        "id": 17070801,
        "name": "回復招式後附帶回復Ｇ",
        "desc": "當使出有回復效果的招式時，會讓我方全體拍組變成附帶回復狀態。",
        "notes": "「當使出有回復效果的招式時，會讓我方全體拍組變成附帶回復狀態」：持續回復 HP，不影響輸出，未模擬。"
      },
      {
        "id": 11011009,
        "name": "攻擊時ＨＰ回復Ｇ９",
        "desc": "使出招式攻擊成功時，會回復我方全體拍組的ＨＰ。",
        "notes": "使出招式攻擊成功時回復我方全體拍組的 HP：沒有公布回復量，未編碼。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000741000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000741001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000741002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000741003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000741004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000741005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000741006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000741007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000741008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000741009,
        "x": 3, "y": 1, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "水槍：威力+4",
        "kind": "power",
        "moveId": 55,
        "value": 4
      },
      {
        "cell": 1000741010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "水槍：威力+4",
        "kind": "power",
        "moveId": 55,
        "value": 4
      },
      {
        "cell": 1000741011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "水槍：威力+4",
        "kind": "power",
        "moveId": 55,
        "value": 4
      },
      {
        "cell": 1000741012,
        "x": 3, "y": 2, "z": -5,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000741013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "首次上場時附帶回復",
        "kind": "passive",
        "effect": {
          "id": 17049901,
          "notes": "首次上場時讓自己變成附帶回復狀態：持續回復 HP，不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "首次上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1000741014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "水槍：攻擊時賦予畏縮３",
        "kind": "passive",
        "moveId": 55,
        "effect": {
          "id": 17041303,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 55,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率畏縮（階級 3），依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1000741015,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "攻擊時速度下降４",
        "kind": "passive",
        "effect": {
          "id": 18049704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率降低對手速度 1 階段（階級 4），依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的速度１階段。"
      },
      {
        "cell": 1000741016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次上場時計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15010101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1000741017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000741018,
        "x": -3, "y": 0, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000741019,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "海濱之奇異之風：威力+3",
        "kind": "power",
        "moveId": 6070,
        "value": 3
      },
      {
        "cell": 1000741020,
        "x": -2, "y": -1, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "海濱之奇異之風：威力+3",
        "kind": "power",
        "moveId": 6070,
        "value": 3
      },
      {
        "cell": 1000741021,
        "x": -3, "y": -1, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "海濱之奇異之風：威力+3",
        "kind": "power",
        "moveId": 6070,
        "value": 3
      },
      {
        "cell": 1000741022,
        "x": -1, "y": -2, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "自我再生：招式後招式計量槽增加９",
        "kind": "passive",
        "moveId": 105,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 105,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動，計量槽 +1。"
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000741023,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "自我再生：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 105,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1000741024,
        "x": -3, "y": -2, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "自我再生：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 105,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1000741025,
        "x": -1, "y": -3, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "自我再生：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 105,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 105,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 105,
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
        "cell": 1000741026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000741027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000741028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000741029,
        "x": 3, "y": -4, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "海濱之奇異之風：威力+3",
        "kind": "power",
        "moveId": 6070,
        "value": 3
      },
      {
        "cell": 1000741030,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "海濱之奇異之風：威力+3",
        "kind": "power",
        "moveId": 6070,
        "value": 3
      },
      {
        "cell": 1000741031,
        "x": 1, "y": -4, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1000741032,
        "x": 3, "y": -5, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000741033,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "海濱之奇異之風：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 6070,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6070,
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
        "cell": 1000741034,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時下次傷害防禦",
        "kind": "passive",
        "effect": {
          "id": 17049501,
          "notes": "上場時讓自己變成下次傷害防禦狀態：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "上場時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1000741035,
        "x": 3, "y": -6, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "首次陷入畏縮、混亂或束縛時解除；只影響我方受到的妨害狀態。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1000741036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "異常無效",
        "kind": "passive",
        "effect": {
          "id": 17011701,
          "immune": [
            "paralysis",
            "poison",
            "toxic",
            "burn",
            "sleep",
            "freeze"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入異常狀態。"
      },
      {
        "cell": 1000741037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000741038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000741039,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "水槍：威力+4",
        "kind": "power",
        "moveId": 55,
        "value": 4
      },
      {
        "cell": 1000741040,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "水槍：威力+4",
        "kind": "power",
        "moveId": 55,
        "value": 4
      },
      {
        "cell": 1000741041,
        "x": -1, "y": 3, "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "水屬性防守",
        "kind": "passive",
        "effect": {
          "id": 24010301,
          "notes": "可減輕受到水屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到水屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1000741042,
        "x": -3, "y": 4, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "水槍：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 55,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 55,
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
        "cell": 1000741043,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "你在害怕嗎？：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10075,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10075,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10075,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000741044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "全種類下降無效",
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
      },
      {
        "cell": 1000741045,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "你在害怕嗎？：招式後要害率提升Ｇ１",
        "kind": "passive",
        "moveId": 10075,
        "effect": {
          "id": 18043901,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10075,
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
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1000741046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "在滿月之夜引誘入海之幽靈光線：威力+25",
        "kind": "power",
        "moveId": 108300,
        "value": 25
      },
      {
        "cell": 1000741047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "在滿月之夜引誘入海之幽靈光線：威力+25",
        "kind": "power",
        "moveId": 108300,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex24012201",
        "id": 24012201,
        "name": "水屬性防守Ｇ",
        "desc": "可減輕我方受到水屬性招式攻擊時的傷害。",
        "notes": "可減輕我方受到水屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。 專屬幸運技能（PotentialItem 540000000053，PotentialLot 60069，單一技能 100%）。"
      },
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
        "notes": "專屬幸運技能（PotentialItem 540000000501，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "專屬幸運技能（PotentialItem 540000000501，PotentialLot 707005 三選一之一）。"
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
        "notes": "專屬幸運技能（PotentialItem 540000000501，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 輔助型（Trainer.role 2，引擎 support）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 技術型（引擎 tech，exRole 值 3）取自 PoMaTools（meta.exRole 3，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2024-06-30 取自 PoMaTools 的 _startDate（1719727200000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools 也沒有），所以 max、saPassive 為 null。Trainer 表與 PoMaTools 的屬性（幽靈）、弱點（電）一致。",
      "沒有模擬的效果：被動「回復招式後附帶回復Ｇ」「攻擊時ＨＰ回復Ｇ９」、石盤「首次上場時附帶回復」「ＨＰ回復招式回復量增加１」（HP 回復，都還沒編碼）；石盤「上場時下次傷害防禦」「水屬性防守」、訓練家招式「你在害怕嗎？」的自己屬性抵抗提高（只影響我方受到的傷害）。",
      "「你在害怕嗎？」是訓練家招式，不耗計量槽（gauge 0），使用次數 2 次，對象是我方全體；石盤上掛在它身上的「招式後招式次數回復２」「招式後要害率提升Ｇ１」依規則用 afterTrainer 加 moveId。「海濱之奇異之風」是同步招式（buddy，使用次數 2 次）。「自我再生」是寶可夢招式（耗 2 條計量槽，使用次數 2 次，回復自己最大 HP 的 50%）。",
      "「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30%、「招式後招式次數回復３」40%、「攻擊時賦予畏縮３」40%、「攻擊時速度下降４」50% 都依「有機率的追加效果」設定表示（預設當作沒發生）；「招式後招式計量槽增加９」階級 9 = 必定發動。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能：PotentialItem 540000000053（PotentialLot 60069，水屬性防守Ｇ）；PotentialItem 540000000501（PotentialLot 707005 三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
