/* 美極套裝竹蘭（異裝２）＆路卡利歐 — 來源：brybry 遊戲資料表（trainerId 10091100000，2026-12-13 取得，首次推出 2022-08-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10091100000",
    "releaseDate": "2022-08-30",
    "name": "美極套裝竹蘭（異裝２）＆路卡利歐",
    "short": "美極套裝竹蘭（異裝２）",
    "mon": "路卡利歐",
    "type": "fighting",
    "weak": "fire",
    "role": "support",
    "rarity": 5,
    "category": "master",
    "exRole": "sprint",
    "tags": [
      "格鬥",
      "神奧",
      "冠軍",
      "美極套裝",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "格鬥",
        "hp": 60
      },
      {
        "tag": "神奧",
        "hp": 13
      },
      {
        "tag": "冠軍",
        "hp": 13
      },
      {
        "tag": "美極套裝",
        "hp": 15
      },
      {
        "tag": "鬥志昂揚",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        110,
        189,
        264,
        561,
        625,
        689,
        881
      ],
      "atk": [
        7,
        38,
        68,
        189,
        213,
        237,
        309
      ],
      "def": [
        25,
        64,
        100,
        243,
        275,
        307,
        403
      ],
      "spa": [
        7,
        50,
        89,
        254,
        290,
        326,
        434
      ],
      "spd": [
        25,
        64,
        100,
        243,
        275,
        307,
        403
      ],
      "spe": [
        14,
        51,
        87,
        230,
        258,
        286,
        370
      ]
    },
    "megaScale": {
      "atk": 100,
      "def": 120,
      "spa": 100,
      "spd": 120,
      "spe": 100
    },
    "moves": [
      {
        "id": 410,
        "name": "真空波",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "fighting",
        "cat": "spec",
        "power": 20,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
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
        "id": 6002,
        "name": "超波導彈",
        "desc": "【開放條件】受到２次招式攻擊時【封印條件】使出此招式時攻擊必定會命中。讓我方場地變成招式計量槽加速狀態。提高我方全體拍組的下次物理招式威力增強２階段。提高我方全體拍組的下次特殊招式威力增強２階段。",
        "group": "buddy",
        "type": "fighting",
        "cat": "spec",
        "power": 70,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "opp1",
        "requires": {
          "k": "foeHits",
          "n": 2,
          "reseal": true
        },
        "requiresLabel": "受到２次招式攻擊時",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 2
          }
        ],
        "notes": "開放條件「受到２次招式攻擊時」、封印條件「使出此招式時」以 foeHits 加 reseal 表示。攻擊必定會命中（accuracy 0，引擎本來就當作命中）。"
      },
      {
        "id": 10919,
        "name": "還沒完呢！",
        "desc": "提高我方全體拍組的防禦和特防４階段。當領域為拳頭領域時，則提高６階段。",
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
            "n": 4,
            "if": { "k": "not", "of": { "k": "zone", "type": "fighting" } }
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 4,
            "if": { "k": "not", "of": { "k": "zone", "type": "fighting" } }
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 6,
            "if": {
              "k": "zone",
              "type": "fighting"
            }
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 6,
            "if": {
              "k": "zone",
              "type": "fighting"
            }
          }
        ],
        "notes": "「當領域為拳頭領域時，則提高６階段」取代４階段：兩個階數用相反的條件分開寫，每項能力只算一次能力提高（allyStatUp）。"
      }
    ],
    "sync": {
      "id": 63400,
      "name": "對戰見分曉之波導彈",
      "desc": "變成超級路卡利歐直到對戰結束。",
      "group": "sync",
      "type": "fighting",
      "cat": "spec",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "notes": "變成超級路卡利歐：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。"
    },
    "max": null,
    "passives": [
      {
        "id": 28020401,
        "name": "神奧的先驅",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "神奧",
            "cap": 0.3
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 99011601,
        "name": "竹蘭的氣勢",
        "desc": "首次上場時，會將領域變成拳頭領域。使出拍組招式後，會將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "zone",
                "type": "fighting",
                "ex": false
              }
            ]
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "zone",
                "type": "fighting",
                "ex": false
              }
            ]
          }
        ],
        "notes": "拳頭領域：格鬥屬性威力提高，持續時間由引擎設定決定。引擎在拍組招式傷害算完之後才觸發「使出拍組招式後」，但首次上場時已經是拳頭領域，所以不影響第一次拍組招式。"
      },
      {
        "id": 11011003,
        "name": "攻擊時ＨＰ回復Ｇ３",
        "desc": "使出招式攻擊成功時，有４０％的機率會回復我方全體拍組的ＨＰ。",
        "notes": "使出招式攻擊成功時有４０％機率回復我方全體拍組的 HP：沒有公布回復量，未編碼。"
      },
      {
        "id": 17049501,
        "name": "上場時下次傷害防禦",
        "desc": "上場時，會讓自己變成下次傷害防禦狀態。",
        "notes": "上場時讓自己變成下次傷害防禦狀態：只影響我方受到的傷害，未模擬。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009110000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009110001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009110002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009110003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009110004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009110005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009110006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009110007,
        "x": 2, "y": 1, "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "真空波：威力+4",
        "kind": "power",
        "moveId": 410,
        "value": 4
      },
      {
        "cell": 1009110008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009110009,
        "x": 3, "y": 1, "z": -4,
        "energy": 5,
        "orbs": 60,
        "name": "沙暴無效",
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1009110010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "真空波：威力+4",
        "kind": "power",
        "moveId": 410,
        "value": 4
      },
      {
        "cell": 1009110011,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1009110012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "真空波：威力+4",
        "kind": "power",
        "moveId": 410,
        "value": 4
      },
      {
        "cell": 1009110013,
        "x": 2, "y": 3, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1009110014,
        "x": 1, "y": 4, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "傷藥：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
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
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009110015,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "傷藥：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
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
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009110016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1009110017,
        "x": -2, "y": 0, "z": 2,
        "energy": 5,
        "orbs": 60,
        "name": "速度下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ]
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1009110018,
        "x": -3, "y": 0, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009110019,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "超波導彈：威力+4",
        "kind": "power",
        "moveId": 6002,
        "value": 4
      },
      {
        "cell": 1009110020,
        "x": -2, "y": -1, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "超波導彈：威力+4",
        "kind": "power",
        "moveId": 6002,
        "value": 4
      },
      {
        "cell": 1009110021,
        "x": -3, "y": -1, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "依防禦升幅威力提升",
        "kind": "passive",
        "effect": {
          "id": 13012401,
          "power": [
            {
              "scope": "move",
              "stat": "def",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13012401）：自己的防禦每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的防禦提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1009110022,
        "x": -1, "y": -2, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "超波導彈：威力+4",
        "kind": "power",
        "moveId": 6002,
        "value": 4
      },
      {
        "cell": 1009110023,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "還沒完呢！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10919,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10919,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10919,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009110024,
        "x": -3, "y": -2, "z": 5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "HP+50",
        "kind": "stat",
        "stat": "hp",
        "value": 50
      },
      {
        "cell": 1009110025,
        "x": -1, "y": -3, "z": 4,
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
          ]
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1009110026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009110027,
        "x": 2, "y": -3, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "中毒無效",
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
        "cell": 1009110028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009110029,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009110030,
        "x": 2, "y": -4, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009110031,
        "x": 1, "y": -4, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "超波導彈：威力+4",
        "kind": "power",
        "moveId": 6002,
        "value": 4
      },
      {
        "cell": 1009110032,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "超波導彈：威力+4",
        "kind": "power",
        "moveId": 6002,
        "value": 4
      },
      {
        "cell": 1009110033,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "真空波：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 410,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 410,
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
        "cell": 1009110034,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後下次不消耗計量槽Ｇ",
        "kind": "passive",
        "effect": {
          "id": 17047201,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "freeNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1009110035,
        "x": 3, "y": -6, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "畏縮無效Ｇ",
        "kind": "passive",
        "effect": {
          "id": 17012201,
          "teamImmune": ["flinch"]
        },
        "encoded": true,
        "desc": "我方全體拍組不會陷入畏縮狀態。"
      },
      {
        "cell": 1009110036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "真空波：寶可夢出招後要害率↑Ｇ９",
        "kind": "passive",
        "moveId": 410,
        "effect": {
          "id": 18043109,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 410,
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
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1009110037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009110038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009110039,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "真空波：威力+4",
        "kind": "power",
        "moveId": 410,
        "value": 4
      },
      {
        "cell": 1009110040,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "真空波：威力+4",
        "kind": "power",
        "moveId": 410,
        "value": 4
      },
      {
        "cell": 1009110041,
        "x": -1, "y": 3, "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "真空波：攻擊時賦予混亂４",
        "kind": "passive",
        "moveId": 410,
        "effect": {
          "id": 17047404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 410,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1009110042,
        "x": -3, "y": 4, "z": -1,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "拳頭領域時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12011702,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "fighting"
              }
            }
          ],
          "notes": "拳頭領域時計量槽累積 ×[1＋2×25%÷拍組數]。"
        },
        "encoded": true,
        "desc": "當領域為拳頭領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1009110043,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "拳頭領域時被攻擊時ＨＰ回復４",
        "kind": "passive",
        "effect": {
          "id": 11012304,
          "triggers": [
            {
              "on": "hitByMove",
              "if": {
                "k": "zone",
                "type": "fighting"
              },
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "self",
                  "percent": 6.25,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
        },
        "encoded": true,
        "desc": "當領域為拳頭領域且受到招式攻擊時，有５０％的機率會回復自己的ＨＰ。"
      },
      {
        "cell": 1009110044,
        "x": -1, "y": 4, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "真空波：攻擊時賦予麻痺４",
        "kind": "passive",
        "moveId": 410,
        "effect": {
          "id": 17049704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 410,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "paralysis",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入麻痺狀態。"
      },
      {
        "cell": 1009110045,
        "x": -3, "y": 5, "z": -2,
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
        "cell": 1009110046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "對戰見分曉之波導彈：威力+25",
        "kind": "power",
        "moveId": 63400,
        "value": 25
      },
      {
        "cell": 1009110047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "對戰見分曉之波導彈：威力+25",
        "kind": "power",
        "moveId": 63400,
        "value": 25
      },
      {
        "cell": 1009110051,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "引領鬥志的力量",
        "kind": "passive",
        "effect": {
          "id": 99036701,
          "power": [
            {
              "scope": "sync",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "zone",
                "type": "fighting"
              }
            }
          ],
          "extends": [
            {
              "field": "zone",
              "key": "fighting",
              "sec": 50
            }
          ],
          "notes": "PassiveSkillChild：16031202 拳頭領域時拍組招式↑Ｇ２（我方全體拍組招式威力 +20%，每階 10%）、19056505 拳頭領域時間延長５（5 × 10 = 50 秒）。"
        },
        "encoded": true,
        "desc": "當領域為拳頭領域時，會提高我方全體拍組的拍組招式的威力。領域變成拳頭領域的瞬間在場上時，會延長拳頭領域的持續時間。"
      },
      {
        "cell": 1009110052,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "登場時物理／特殊增強Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 17089802,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 2
                },
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1800102771,
        "x": -4, "y": 3, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "對戰見分曉之波導彈：威力+30",
        "kind": "power",
        "moveId": 63400,
        "value": 30
      },
      {
        "cell": 1800102772,
        "x": -4, "y": 2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "name": "對戰見分曉之波導彈：威力+30",
        "kind": "power",
        "moveId": 63400,
        "value": 30
      },
      {
        "cell": 1800102773,
        "x": -4, "y": 1, "z": 3,
        "energy": 0,
        "orbs": 5,
        "name": "對戰見分曉之波導彈：威力+30",
        "kind": "power",
        "moveId": 63400,
        "value": 30
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex99032101",
        "id": 99032101,
        "name": "美極套裝竹蘭（異裝２）的全力以赴",
        "desc": "當領域為拳頭領域時，會提高我方全體拍組的招式的威力。領域變成拳頭領域的瞬間在場上時，會延長拳頭領域的持續時間。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "cond": {
              "k": "zone",
              "type": "fighting"
            }
          }
        ],
        "extends": [
          {
            "field": "zone",
            "key": "fighting",
            "sec": 30
          }
        ],
        "notes": "PassiveSkillChild：13084002 拳頭領域時威力↑Ｇ２（我方全體招式威力 +20%，每階 10%）、19056503 拳頭領域時間延長３（3 × 10 = 30 秒）。塔專用潛能餅乾２（itemId 540000000144）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000376，三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000376，三選一之一）。"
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
        "notes": "塔專用潛能餅乾１（itemId 540000000376，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 2、PoMaTools exRole 4：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role support、exRole sprint。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，ScoutPickup 把這組拍組列為精選的搜尋（5 個 scoutId）的 includePairTypes 都是只有 MasterFair 一種。",
      "超級進化：拍組招式「對戰見分曉之波導彈」會讓路卡利歐超級進化，引擎在第一次拍組招式之前套用 megaScale（MonsterVariation form 1：防禦、特防 ×1.2，其餘 ×1）；超級進化後「上場時」類的石盤（登場時物理／特殊增強Ｇ２）會再觸發一次，「首次上場時」類不會。",
      "「還沒完呢！」拳頭領域時提高６階段，取代４階段（不是再追加２階段）。",
      "回復 HP 的效果（攻擊時ＨＰ回復Ｇ３、傷藥回復量增加）和受傷減輕、下次傷害防禦、沙暴無效都不影響輸出，未模擬或只記錄。",
      "石盤「招式後招式次數回復２」（30%）、「招式後招式計量槽增加３」（40%）、「攻擊時賦予混亂／麻痺４」（50%）都是有機率的效果，依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤「依防禦升幅威力提升」依官方效果資料 13012401，招式每階 +5%、最多 +30%。",
      "專屬幸運技能：「美極套裝竹蘭（異裝２）的全力以赴」為塔專用潛能餅乾２（itemId 540000000144）；「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」為塔專用潛能餅乾１（itemId 540000000376，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
