/* 小照（２０２６夏季）＆瑪納霏 — 來源：brybry 遊戲資料表（trainerId 10291400000，初登場 v2.70.0） */
(function (root) {
  const PAIR = {
    "id": "10291400000",
    "releaseDate": "2026-06-30",
    "name": "小照（２０２６夏季）＆瑪納霏",
    "short": "小照（２０２６夏季）",
    "mon": "瑪納霏",
    "type": "water",
    "weak": "electric",
    "role": "support",
    "exRole": "sprint",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "水",
      "神奧",
      "主角",
      "季節服裝",
      "洗翠的冒險"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "hp": 60
      },
      {
        "tag": "神奧",
        "hp": 13
      },
      {
        "tag": "主角",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "洗翠的冒險",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        112,
        190,
        265,
        562,
        626,
        690,
        882
      ],
      "atk": [
        12,
        32,
        50,
        127,
        143,
        159,
        207
      ],
      "def": [
        12,
        52,
        91,
        245,
        277,
        309,
        405
      ],
      "spa": [
        12,
        38,
        62,
        161,
        181,
        201,
        261
      ],
      "spd": [
        12,
        52,
        91,
        245,
        277,
        309,
        405
      ],
      "spe": [
        12,
        59,
        104,
        280,
        316,
        352,
        460
      ]
    },
    "moves": [
      {
        "id": 145,
        "name": "泡沫",
        "desc": "有１０％的機率會降低對手的速度１階段。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 19,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1,
            "chance": 0.1
          }
        ]
      },
      {
        "id": 18500,
        "name": "文柚果",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的２０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 3,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 20
          }
        ]
      },
      {
        "id": 6209,
        "name": "蒼海之勇氣填充",
        "desc": "【開放條件】自己沒有陷入危機時【封印條件】自己陷入危機時解除我方全體拍組的異常狀態。提高我方全體拍組的攻擊、防禦、特攻和特防１階段。當天氣為下雨時，還會再分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "psychic",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "allyAll",
        "requires": { "k": "not", "of": "pinch" },
        "requiresLabel": "自己沒有陷入危機時",
        "onUse": [
          {
            "op": "cure",
            "who": "allies",
            "kinds": [
              "paralysis",
              "poison",
              "toxic",
              "burn",
              "sleep",
              "freeze"
            ]
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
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
            "n": 1,
            "cat": "phys",
            "who": "allies",
            "if": {
              "k": "weather",
              "key": "rain"
            }
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "allies",
            "if": {
              "k": "weather",
              "key": "rain"
            }
          }
        ],
        "notes": "開放和封印條件以 requires 表示：使出的當下檢查自己的 HP。"
      },
      {
        "id": 12914,
        "name": "流暢優美",
        "desc": "會將天氣變成下雨。自己發動拍組招式所需的行動數會減少２次。提高我方全體拍組的擊中要害率３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "rain",
            "ex": false
          },
          {
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 126700,
      "name": "重現海之傳說之水之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "water",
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
        "id": 99044201,
        "name": "華麗的水之動作",
        "desc": "天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。當天氣為下雨且我方使出招式攻擊成功時，會回復該我方拍組的ＨＰ，約為最大ＨＰ的１０％。",
        "extends": [
          {
            "field": "weather",
            "key": "rain",
            "sec": 30
          }
        ],
        "triggers": [
          {
            "on": "teamAttackHit",
            "if": "rain",
            "do": [
              {
                "op": "healMaxHp",
                "who": "actingAlly",
                "percent": 10
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：19020903 下雨時間延長３、11016509。"
      },
      {
        "id": 99044301,
        "name": "養精蓄銳！",
        "desc": "我方隊伍使出拍組招式後，會減少自己的「文柚果」的使用次數１次並發揮下列所有效果。會將天氣變成下雨。回復自己的ＨＰ，約為自己最大ＨＰ的３０％。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "spendUse",
                "moveId": 18500,
                "effects": [
                  {
                    "op": "weather",
                    "key": "rain",
                    "ex": false
                  },
                  {
                    "op": "healMaxHp",
                    "percent": 30
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": 17095809,
        "name": "自身引發下雨時賦予物理／特殊增強(１)Ｇ９",
        "desc": "當自己使天氣變成下雨時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "selfSetWeather",
            "if": {
              "k": "setField",
              "key": "rain"
            },
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1029140000,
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
        "cell": 1029140001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1029140002,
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
        "cell": 1029140003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1029140004,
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
        "cell": 1029140005,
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
        "cell": 1029140006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1029140007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1029140008,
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
        "cell": 1029140009,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1029140010,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 145,
        "value": 4,
        "name": "泡沫：威力+4"
      },
      {
        "cell": 1029140011,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 145,
        "value": 4,
        "name": "泡沫：威力+4"
      },
      {
        "cell": 1029140012,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 145,
        "value": 4,
        "name": "泡沫：威力+4"
      },
      {
        "cell": 1029140013,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 12914,
        "kind": "passive",
        "name": "流暢優美：招式後附帶回復Ｇ",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1029140014,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 145,
        "kind": "passive",
        "name": "泡沫：攻擊時特攻下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 145,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1029140015,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "moveId": 145,
        "kind": "passive",
        "name": "泡沫：下降機率提升９",
        "effect": {
          "statDropChanceMultiplier": 10,
          "notes": "下降機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０），這是推測。只提高泡沫本身的追加效果：泡沫的速度−1 10% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1029140016,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "moveId": 145,
        "kind": "passive",
        "name": "泡沫：攻擊時攻擊下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 145,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1029140017,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1029140018,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 1,
        "kind": "passive",
        "name": "特防下降無效",
        "effect": {
          "statImmune": [
            "spd"
          ]
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1029140019,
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
        "cell": 1029140020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1029140021,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "moveId": 18500,
        "kind": "passive",
        "name": "文柚果：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 18500,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 18500,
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
        "cell": 1029140022,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1029140023,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "下雨時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "rain"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1029140024,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次攻擊時變成下雨",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "rain",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將天氣變成下雨。"
      },
      {
        "cell": 1029140025,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時防禦特防↑Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 2,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高我方全體拍組的防禦和特防２階段。"
      },
      {
        "cell": 1029140026,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1029140027,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1029140028,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1029140029,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "防禦下降無效",
        "effect": {
          "statImmune": [
            "def"
          ]
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1029140030,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1029140031,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1029140032,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -5,
        "z": 2,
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
        "cell": 1029140033,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6209,
        "kind": "passive",
        "name": "蒼海之勇氣填充：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6209,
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
        "cell": 1029140034,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "下雨時擊中要害無效Ｇ",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，對手的攻擊不會擊中我方全體拍組的要害。"
      },
      {
        "cell": 1029140035,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "下雨時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1029140036,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次危機時ＨＰ回復４",
        "effect": {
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
        "cell": 1029140037,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1029140038,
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
        "cell": 1029140039,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1029140040,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 145,
        "value": 4,
        "name": "泡沫：威力+4"
      },
      {
        "cell": 1029140041,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "moveId": 145,
        "kind": "passive",
        "name": "泡沫：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 145,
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
        "cell": 1029140042,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 145,
        "value": 4,
        "name": "泡沫：威力+4"
      },
      {
        "cell": 1029140043,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "下雨時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1029140044,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "下雨時威力↑Ｇ２",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "weather",
                "key": "rain"
              },
              "who": "allies"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1029140045,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次樹果次數為０時樹果次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 18500,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 18500,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當自己有樹果效果的招式的使用次數首次變成０時，會幫此種招式的使用次數回復１次。"
      },
      {
        "cell": 1029140046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 126700,
        "value": 25,
        "name": "重現海之傳說之水之光線：威力+25"
      },
      {
        "cell": 1029140047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 126700,
        "value": 25,
        "name": "重現海之傳說之水之光線：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 12010102,
        "name": "下雨時招式計量槽加速２",
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": "rain"
          }
        ],
        "key": "arcLucky12010102"
      },
      {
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。",
        "key": "arcLucky11011109"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087201"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "sync",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
