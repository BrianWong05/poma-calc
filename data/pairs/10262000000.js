/* 洛茲＆大王銅象 — 來源：brybry 遊戲資料表（trainerId 10262000000，2026-12-14 取得，首次推出 2023-07-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10262000000",
    "releaseDate": "2023-07-14",
    "name": "洛茲＆大王銅象",
    "short": "洛茲",
    "mon": "大王銅象",
    "type": "steel",
    "weak": "fighting",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "鋼",
      "伽勒爾",
      "邪惡組織",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "鋼", "type": "steel", "atk": 30},
      {"tag": "伽勒爾", "atk": 8},
      {"tag": "邪惡組織", "atk": 8},
      {"tag": "鬥志昂揚", "atk": 9}
    ],
    "stats": {
      "hp": [
        104,
        186,
        264,
        572,
        640,
        708,
        912
      ],
      "atk": [
        20,
        69,
        114,
        290,
        330,
        370,
        490
      ],
      "def": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spa": [
        11,
        48,
        84,
        227,
        255,
        283,
        367
      ],
      "spd": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spe": [
        7,
        40,
        70,
        191,
        215,
        239,
        311
      ]
    },
    "moves": [
      {
        "id": 442,
        "name": "鐵頭",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 92,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ],
        "notes": "30% 畏縮，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 444,
        "name": "尖石攻擊",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 100,
        "acc": 80,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 629,
        "name": "十萬馬力",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 106,
        "acc": 95,
        "gauge": 3,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 12620,
        "name": "行動才是原則！",
        "desc": "提高自己的攻擊６階段。提高自己的擊中要害率３階段。提高自己的下次物理招式威力增強１階段。降低自己的速度２階段。",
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
            "stat": "atk",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": -2
          }
        ]
      }
    ],
    "sync": {
      "id": 98400,
      "name": "擔憂１０００年後的未來之鋼之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "steel",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7049,
      "name": "超極巨鋼鐵陣法",
      "desc": "讓對手場地變成鋼傷害場地。 （鋼傷害場地：此狀態會讓拍組在每次行動時受到鋼屬性的傷害。）",
      "group": "max",
      "type": "steel",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "hazard",
          "type": "steel"
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「超極巨鋼鐵陣法」（鋼、物理，7049，讓對手場地變成鋼傷害場地）、moveDynamax2Id 是「極巨岩石」（岩石、物理，7013，會將天氣變成沙暴）、moveDynamax3Id 是「極巨大地」（地面、物理，7011，提高我方全體拍組的特防２階段），威力同為 400。max 取第 1 招、和拍組同屬性的超極巨鋼鐵陣法；「讓對手場地變成鋼傷害場地」用 hazard: steel，只記種類，持續傷害不模擬。其他兩招在 otherMax，石盤「極巨岩石／極巨大地：威力+100」套用在各自的招式上。"
    },
    "otherMax": [
      {
        "id": 7013,
        "name": "極巨岩石",
        "desc": "會將天氣變成沙暴。",
        "group": "max",
        "type": "rock",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "weather",
            "key": "sandstorm",
            "ex": false
          }
        ]
      },
      {
        "id": 7011,
        "name": "極巨大地",
        "desc": "提高我方全體拍組的特防２階段。",
        "group": "max",
        "type": "ground",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 23011701,
        "name": "寶可夢招式及拍組極巨化招式全體化",
        "desc": "當使出對象為自己或１隻寶可夢的寶可夢招式成功時，該招式的對象會變成全體。拍組極巨化招式的攻擊對象會變成全體。受到此被動技能效果影響的招式或拍組極巨化招式， 即使對象為複數，威力與追加效果的成功率也不會降低。",
        "targetsAllScope": "move",
        "maxTargetsAll": true,
        "maxHitsAllNoSpread": true,
        "notes": "寶可夢招式（含同步招式）原本打單體的改打對手全體，拍組極巨化招式也打全體，威力與追加效果的成功率不減（targetsAllScope: move、maxTargetsAll、maxHitsAllNoSpread）。"
      },
      {
        "id": 13014505,
        "name": "計量槽消耗增加威力提升５",
        "desc": "使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力。",
        "gaugeCostDown": -1,
        "power": [
          {
            "scope": "move",
            "value": 0.5
          }
        ],
        "notes": "「使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力」：多用的計量槽以 gaugeCostDown: −1 表示（只算攻擊招式）。威力等級 5 → +50%，只算寶可夢招式；遊戲資料沒有倍率數字，和 PoMaTools 的數值一致。"
      },
      {
        "id": 99012301,
        "name": "洛茲的成就",
        "desc": "提高自己的鋼屬性招式威力。招式必定會命中。",
        "sureHit": true,
        "power": [{ "scope": "move", "type": "steel", "value": 0.2 }],
        "notes": "招式必定會命中以 sureHit 編碼。「提高自己的鋼屬性招式威力」遊戲資料沒有數字也沒有等級，照 PoMaTools：寶可夢招式 +20%（不含拍組招式和極巨化招式）。"
      }
    ],
    "saPassive": {
      "id": 32010501,
      "name": "致力發展伽勒爾的風雲人物",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。使出拍組極巨化招式後，會提高自己的下次物理招式威力增強２階段。",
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
          "on": "afterMax",
          "do": [
            {
              "op": "syncCd",
              "n": -2
            },
            {
              "op": "upNext",
              "who": "self",
              "cat": "phys",
              "n": 2
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、15011702 拍組極巨化招式後計數加速２、17074702 拍組極巨化招式後賦予物理增強２。"
    },
    "grid": [
      {
        "cell": 1026200000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026200001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1026200002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026200003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1026200004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026200005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1026200006,
        "x": 0, "y": 2, "z": -2,
        "name": "效果絕佳時威力提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13010401,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1026200007,
        "x": 0, "y": 4, "z": -4,
        "name": "攻擊時防禦下降９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 4,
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
        "cell": 1026200008,
        "x": -1, "y": 4, "z": -3,
        "name": "對手鋼傷害場地時攻擊時下次不消耗計量槽９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17065109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "hazard",
                "type": "steel"
              },
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "條件「對手場地為鋼傷害場地」用 hazard: steel；鋼傷害場地由超極巨鋼鐵陣法設定。"
        },
        "encoded": true,
        "desc": "當對手場地為鋼傷害場地且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1026200009,
        "x": 0, "y": -2, "z": 2,
        "name": "拍組招式效果絕佳時威力↑２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16010302,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組招式的威力。"
      },
      {
        "cell": 1026200010,
        "x": 0, "y": -4, "z": 4,
        "name": "超極巨鋼鐵陣法：威力+100",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 4,
        "kind": "power",
        "moveId": 7049,
        "value": 100
      },
      {
        "cell": 1026200011,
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
          "notes": "對手的招式或被動造成的降低，和自己的招式造成的自降（行動才是原則！的速度 −2）都會擋下來。"
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1026200012,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1026200013,
        "x": 2, "y": 1, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026200014,
        "x": 3, "y": 1, "z": -4,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1026200015,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1026200016,
        "x": 2, "y": 2, "z": -4,
        "name": "鐵頭：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1026200017,
        "x": 3, "y": 2, "z": -5,
        "name": "鐵頭：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1026200018,
        "x": 1, "y": 3, "z": -4,
        "name": "鐵頭：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1026200019,
        "x": 2, "y": 3, "z": -5,
        "name": "妨害狀態無效",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17011201,
          "immune": [
            "flinch",
            "confusion",
            "trap"
          ],
          "notes": "對手的招式或被動造成這些狀態時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1026200020,
        "x": 3, "y": 3, "z": -6,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1026200021,
        "x": 1, "y": 4, "z": -5,
        "name": "依攻擊升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010601,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅拍組招式↑」既有的編碼：每提高 1 階攻擊，拍組招式威力 +16.7%，最多 +100%（攻擊 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1026200022,
        "x": 2, "y": 4, "z": -6,
        "name": "依攻擊升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013401,
          "power": [
            {
              "scope": "move",
              "stat": "atk",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "每提高 1 階攻擊，招式威力 +5%，最多 +30%（攻擊 +6 時滿額）；遊戲資料沒有倍率數字，沿用引擎既有編碼。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1026200023,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1026200024,
        "x": -2, "y": -1, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026200025,
        "x": -3, "y": -1, "z": 4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026200026,
        "x": -1, "y": -2, "z": 3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1026200027,
        "x": -2, "y": -2, "z": 4,
        "name": "鐵頭：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1026200028,
        "x": -3, "y": -2, "z": 5,
        "name": "行動才是原則！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 12620,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12620,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12620,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1026200029,
        "x": -1, "y": -3, "z": 4,
        "name": "鐵頭：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 442,
        "value": 3
      },
      {
        "cell": 1026200030,
        "x": -2, "y": -3, "z": 5,
        "name": "鐵頭：招式後招式計量槽增加９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 442,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 442,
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
        "cell": 1026200031,
        "x": -3, "y": -3, "z": 6,
        "name": "拍組極巨化招式後下次效果絕佳威力↑",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17045301,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1026200032,
        "x": -1, "y": -4, "z": 5,
        "name": "對手鋼傷害場地時拍組招式威力提升５",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16016505,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "hazard",
                "type": "steel"
              }
            }
          ],
          "notes": "等級 5 → 拍組招式威力 +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件「對手場地為鋼傷害場地」用 hazard: steel，鋼傷害場地由超極巨鋼鐵陣法設定。"
        },
        "encoded": true,
        "desc": "當對手場地為鋼傷害場地時，會提高拍組招式的威力。"
      },
      {
        "cell": 1026200033,
        "x": -2, "y": -4, "z": 6,
        "name": "超極巨鋼鐵陣法：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7049,
        "value": 100
      },
      {
        "cell": 1026200034,
        "x": 2, "y": -1, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1026200035,
        "x": 3, "y": -2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1026200036,
        "x": 2, "y": -2, "z": 0,
        "name": "十萬馬力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 629,
        "value": 3
      },
      {
        "cell": 1026200037,
        "x": 1, "y": -2, "z": 1,
        "name": "十萬馬力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 629,
        "value": 3
      },
      {
        "cell": 1026200038,
        "x": 3, "y": -3, "z": 0,
        "name": "十萬馬力：威力+6",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 629,
        "value": 6
      },
      {
        "cell": 1026200039,
        "x": 2, "y": -3, "z": 1,
        "name": "十萬馬力：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 629,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 629,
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
        "cell": 1026200040,
        "x": 1, "y": -3, "z": 2,
        "name": "拍組招式後下次計量槽消耗０",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17043201,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1026200041,
        "x": 3, "y": -4, "z": 1,
        "name": "拍組極巨化招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15011701,
          "triggers": [
            {
              "on": "afterMax",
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
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1026200042,
        "x": 2, "y": -4, "z": 2,
        "name": "極巨大地：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7011,
        "value": 100
      },
      {
        "cell": 1026200043,
        "x": -2, "y": 1, "z": 1,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1026200044,
        "x": -3, "y": 2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1026200045,
        "x": -2, "y": 2, "z": 0,
        "name": "尖石攻擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 444,
        "value": 3
      },
      {
        "cell": 1026200046,
        "x": -1, "y": 2, "z": -1,
        "name": "尖石攻擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 444,
        "value": 3
      },
      {
        "cell": 1026200047,
        "x": -3, "y": 3, "z": 0,
        "name": "尖石攻擊：威力+6",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 444,
        "value": 6
      },
      {
        "cell": 1026200048,
        "x": -2, "y": 3, "z": -1,
        "name": "尖石攻擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 444,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 444,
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
        "cell": 1026200049,
        "x": -1, "y": 3, "z": -2,
        "name": "沙暴時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "沙暴時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1026200050,
        "x": -3, "y": 4, "z": -1,
        "name": "沙暴時威力提升３",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13010203,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。需要沙暴天氣（本組的超極巨招式不會造成沙暴，由計算器手動設定）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，會提高招式的威力。"
      },
      {
        "cell": 1026200051,
        "x": -2, "y": 4, "z": -2,
        "name": "極巨岩石：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7013,
        "value": 100
      },
      {
        "cell": 1026200052,
        "x": 0, "y": 3, "z": -3,
        "name": "擔憂１０００年後的未來之鋼之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98400,
        "value": 25
      },
      {
        "cell": 1026200053,
        "x": 0, "y": -3, "z": 3,
        "name": "擔憂１０００年後的未來之鋼之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 98400,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 19023901,
        "name": "拍組招式後場地招式計量槽加速",
        "desc": "使出拍組招式後，會讓我方場地變成招式計量槽加速狀態。",
        "key": "ex19023901",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ],
        "notes": "洛茲專用潛能餅乾１（itemId 540000000119，PotentialLot 60135，單一效果）。"
      },
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "ex13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000427，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "ex13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000427，PotentialLot 707004 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "ex17047302",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000427，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-07-14 核對 PoMaTools 的 _startDate（2023-07-14T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeP、EX 體系 tech（2024-03-19 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "寶可夢名稱：Monster 表的 monsterBaseId 是 2008790001，名稱表要用 MonsterBase 的 monsterNameId 2008790000（大王銅象）查。",
      "極巨化：MonsterVariation form 4（極巨化形態），max 是第 1 招「超極巨鋼鐵陣法」（moveDynamax1Id 7049），極巨岩石、極巨大地在 otherMax；引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。",
      "被動「寶可夢招式及拍組極巨化招式全體化」：用 targetsAllScope: move 讓鐵頭、尖石攻擊、十萬馬力改打對手全體，maxTargetsAll、maxHitsAllNoSpread 讓極巨化招式打全體，威力和追加效果成功率不減。",
      "被動「洛茲的成就」：招式必定會命中（sureHit）；「提高自己的鋼屬性招式威力」遊戲資料沒有數字，照 PoMaTools：寶可夢招式 +20%（見該被動備註）。被動「計量槽消耗增加威力提升５」：威力 +50%、攻擊招式多用 1 條計量槽（gaugeCostDown −1）；倍率和 PoMaTools 一致，遊戲資料沒有數字。",
      "超覺醒被動「致力發展伽勒爾的風雲人物」（TrainerSpecialAwaking 32010501，超覺醒 5 解鎖）：首次上場時拍組倒數 −1、使出拍組極巨化招式後倒數 −2、下次物理招式威力增強 +2。",
      "行動才是原則！：自己攻擊 +6、擊中要害率 +3、下次物理增強 +1、速度 −2（點了石盤「全種類下降無效」就不會降低；速度只影響計量槽）。",
      "鐵頭「有３０％的機率會讓對手陷入畏縮狀態」、石盤「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30% 依「有機率的追加效果」設定（預設當作沒發生）。尖石攻擊「容易擊中要害」編成 critStage 1。",
      "石盤「對手鋼傷害場地時…」（攻擊時下次不消耗計量槽９、拍組招式威力提升５）用 hazard: steel 條件，鋼傷害場地由超極巨鋼鐵陣法設定；沙暴相關石盤（沙暴時招式計量槽加速２、沙暴時威力提升３）需要沙暴天氣，本組取的極巨化招式不會造成沙暴，由計算器手動設定。",
      "「依攻擊升幅威力提升」「依攻擊升幅拍組招式↑」遊戲資料沒有倍率數字，沿用引擎既有的估算：招式每階 +5%（最多 +30%）、拍組招式每階 +16.7%（最多 +100%）；效果絕佳時威力提升１、拍組招式效果絕佳時威力↑２、對手鋼傷害場地時拍組招式威力提升５依通用規則等級 × 10%。",
      "未編碼：石盤「沙暴無效」只影響我方受到的傷害。",
      "專屬幸運技能：洛茲專用潛能餅乾１（拍組招式後場地招式計量槽加速，itemId 540000000119，PotentialLot 60135）；塔專用潛能餅乾１三選一（效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２，itemId 540000000427，PotentialLot 707004）；數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
