/* 青葙＆盔甲鳥 — 來源：brybry 遊戲資料表（trainerId 10203000000，2026-12-14 取得，首次推出 2023-09-18）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10203000000",
    "releaseDate": "2023-09-18",
    "name": "青葙＆盔甲鳥",
    "short": "青葙",
    "mon": "盔甲鳥",
    "type": "steel",
    "weak": "fire",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "鋼",
      "神奧",
      "對戰設施的強者",
      "大姐姐",
      "表演家"
    ],
    "themeSkills": [
      {"tag": "鋼", "hp": 60},
      {"tag": "神奧", "hp": 13},
      {"tag": "對戰設施的強者", "hp": 13},
      {"tag": "大姐姐", "hp": 15},
      {"tag": "表演家", "hp": 15}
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
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        18,
        60,
        99,
        253,
        285,
        317,
        413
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
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "spe": [
        11,
        48,
        84,
        227,
        255,
        283,
        367
      ]
    },
    "moves": [
      {
        "id": 232,
        "name": "金屬爪",
        "desc": "有１０％的機率會提高自己的攻擊１階段。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 21,
        "acc": 95,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 1,
            "chance": 0.1
          }
        ],
        "notes": "10% 機率提高自己的攻擊１階段，依「有機率的追加效果」設定（預設當作沒發生）。"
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
        "id": 14,
        "name": "劍舞",
        "desc": "提高自己的攻擊２階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          }
        ],
        "notes": "遊戲說明是「提高自己的攻擊２階段」，但這組有常駐被動「寶可夢使出變化招式時能力提升全體化９」（只提高自己能力的變化招式，對象變成我方全體拍組），所以直接編成提高我方全體攻擊２階段（比照屬性替換類被動直接編在招式上，見 10132000000.js）。"
      },
      {
        "id": 12030,
        "name": "不著痕跡地貫徹到底",
        "desc": "提高我方全體拍組的防禦和速度４階段。讓我方全體拍組變成挺住狀態。",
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
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 4
          }
        ],
        "notes": "「讓我方全體拍組變成挺住狀態」：引擎沒有追蹤挺住狀態（只影響我方生存），未編碼。"
      }
    ],
    "sync": {
      "id": 100100,
      "name": "貫徹喜愛綻放光彩之鋼之衝擊",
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
      "id": 7019,
      "name": "極巨鋼鐵",
      "desc": "提高我方全體拍組的防禦２階段。",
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
          "op": "stat",
          "who": "allies",
          "stat": "def",
          "n": 2
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「極巨鋼鐵」（鋼、物理，7019，提高我方全體拍組的防禦２階段）、moveDynamax3Id 是「極巨防壁」（一般、變化，7039，讓我方變成下次傷害防禦狀態），第 2、4 招沒有對應的極巨化招式。max 取第 1 招、和拍組同屬性的極巨鋼鐵，極巨防壁在 otherMax；極巨防壁的效果未編碼。"
    },
    "otherMax": [
      {
        "id": 7039,
        "name": "極巨防壁",
        "desc": "讓我方變成下次傷害防禦狀態。",
        "group": "max",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "ally1",
        "notes": "「讓我方變成下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
      }
    ],
    "passives": [
      {
        "id": 23011209,
        "name": "寶可夢使出變化招式時能力提升全體化９",
        "desc": "當寶可夢使出的變化招式只提高自己的能力時，會讓提高能力的對象變成我方全體拍組。",
        "notes": "「只提高自己能力的變化招式，對象變成我方全體拍組」常駐：劍舞（14）已直接編成提高我方全體攻擊２階段；其他變化招式（要害攻擊Ｇ＋、訓練家招式）本來就是全體或不屬於「只提高自己能力」。"
      },
      {
        "id": 17065409,
        "name": "寶可夢使出變化招式時賦予物理增強(１)Ｇ９",
        "desc": "在寶可夢使出變化招式時，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「寶可夢使出變化招式時」只有寶可夢的變化招式（劍舞）會觸發；要害攻擊Ｇ＋（19083）在引擎裡是 group item，只觸發 afterTrainer。它不算寶可夢的變化招式：proto Move 表的 u3 在寶可夢招式都是 1，在訓練家招式和道具招式（包括 19083）都是 2，石盤上掛在 u3=2 招式、有寫使用者的格子都寫「訓練家」（見 FORMAT.md）；ScipocketEX 也把它當訓練家招式。"
      },
      {
        "id": 18109909,
        "name": "寶可夢使出變化招式時命中率提升２階段Ｇ９",
        "desc": "在寶可夢使出變化招式時，會提高我方全體拍組的命中率２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "acc",
                "n": 2
              }
            ]
          }
        ],
        "notes": "同「寶可夢使出變化招式時賦予物理增強(１)Ｇ９」，要害攻擊Ｇ＋（group item）不會觸發。"
      }
    ],
    "saPassive": {
      "id": 32017901,
      "name": "舞台名伶的考驗",
      "desc": "使出拍組招式後，會讓我方場地變成招式計量槽加速狀態。使出拍組極巨化招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的４０％。在寶可夢使出變化招式時，會提高自己的防禦和特防１階段。",
      "triggers": [
        {
          "on": "afterSync",
          "do": [
            {
              "op": "gaugeAccelField"
            }
          ]
        },
        {
          "on": "afterMove",
          "cat": "status",
          "do": [
            {
              "op": "stat",
              "who": "self",
              "stat": "def",
              "n": 1
            },
            {
              "op": "stat",
              "who": "self",
              "stat": "spd",
              "n": 1
            }
          ]
        },
        {
          "on": "afterMax",
          "do": [
            {
              "op": "healMaxHp",
              "who": "allies",
              "percent": 40
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：19023901 拍組招式後場地招式計量槽加速、11015204 拍組極巨化招式後ＨＰ回復Ｇ４、18118909 寶可夢使出變化招式時防禦特防↑９（只有寶可夢的變化招式觸發，要害攻擊Ｇ＋為 group item 不觸發）。"
    },
    "grid": [
      {
        "cell": 1020300000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020300001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1020300002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020300003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1020300004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020300005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020300006,
        "x": 0, "y": 2, "z": -2,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ],
          "notes": "防禦不會被降低。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1020300007,
        "x": 0, "y": 4, "z": -4,
        "name": "攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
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
          "notes": "說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1020300008,
        "x": -2, "y": 5, "z": -3,
        "name": "拍組招式及拍組極巨化招式後賦予物理增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17062509,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            },
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式或拍組極巨化招式後，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1020300009,
        "x": 0, "y": -2, "z": 2,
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
          "notes": "特防不會被降低。"
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1020300010,
        "x": 0, "y": -4, "z": 4,
        "name": "拍組招式後ＨＰ中回復２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 11010602,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1020300011,
        "x": -2, "y": -3, "z": 5,
        "name": "劍舞：寶可夢使出變化招式時下次不消耗計量槽９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 14,
        "effect": {
          "id": 17060709,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 14,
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
        "desc": "在寶可夢使出變化招式時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1020300012,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020300013,
        "x": 2, "y": 1, "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1020300014,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020300015,
        "x": 3, "y": 1, "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020300016,
        "x": 2, "y": 2, "z": -4,
        "name": "金屬爪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 232,
        "value": 4
      },
      {
        "cell": 1020300017,
        "x": 1, "y": 3, "z": -4,
        "name": "金屬爪：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 232,
        "value": 4
      },
      {
        "cell": 1020300018,
        "x": 3, "y": 2, "z": -5,
        "name": "金屬爪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 232,
        "value": 4
      },
      {
        "cell": 1020300019,
        "x": 2, "y": 3, "z": -5,
        "name": "金屬爪：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 232,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 232,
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
        "cell": 1020300020,
        "x": 1, "y": 4, "z": -5,
        "name": "攻擊時攻擊下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18048309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1020300021,
        "x": 3, "y": 3, "z": -6,
        "name": "HP+40",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1020300022,
        "x": 2, "y": 4, "z": -6,
        "name": "首次拍組招式後下次效果絕佳威力↑Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17062801,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "seNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1020300023,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020300024,
        "x": -3, "y": 0, "z": 3,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1020300025,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020300026,
        "x": -2, "y": -1, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020300027,
        "x": -3, "y": -1, "z": 4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020300028,
        "x": -1, "y": -2, "z": 3,
        "name": "減輕物理傷害２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13020102,
          "notes": "可減輕受到物理招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1020300029,
        "x": -2, "y": -2, "z": 4,
        "name": "首次上場時場地招式計量槽加速",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1020300030,
        "x": -3, "y": -2, "z": 5,
        "name": "劍舞：寶可夢使出變化招式時招式計量槽增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 14,
        "effect": {
          "id": 12021501,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 14,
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
        "desc": "在寶可夢使出變化招式時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020300031,
        "x": -1, "y": -3, "z": 4,
        "name": "劍舞：寶可夢變化招式後ＨＰ回復Ｇ３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 14,
        "effect": {
          "id": 18092903,
          "notes": "機率回復我方全體拍組 HP（40%）：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "在寶可夢使出的變化招式成功時，有４０％的機率會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1020300032,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020300033,
        "x": 2, "y": -3, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020300034,
        "x": 1, "y": -3, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020300035,
        "x": 3, "y": -4, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1020300036,
        "x": 2, "y": -4, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020300037,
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
        "cell": 1020300038,
        "x": 3, "y": -5, "z": 2,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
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
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1020300039,
        "x": 2, "y": -5, "z": 3,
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
        "cell": 1020300040,
        "x": 1, "y": -5, "z": 4,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1020300041,
        "x": 3, "y": -6, "z": 3,
        "name": "上場時擊中要害率提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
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
        "cell": 1020300042,
        "x": 2, "y": -6, "z": 4,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1020300043,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1020300044,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1020300045,
        "x": -3, "y": 3, "z": 0,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1020300046,
        "x": -2, "y": 3, "z": -1,
        "name": "金屬爪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 232,
        "value": 4
      },
      {
        "cell": 1020300047,
        "x": -1, "y": 3, "z": -2,
        "name": "金屬爪：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 232,
        "value": 4
      },
      {
        "cell": 1020300048,
        "x": -3, "y": 4, "z": -1,
        "name": "不著痕跡地貫徹到底：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12030,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12030,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12030,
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
        "cell": 1020300049,
        "x": -2, "y": 4, "z": -2,
        "name": "不著痕跡地貫徹到底：招式後附帶回復９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12030,
        "effect": {
          "id": 17042609,
          "notes": "招式成功時自己變成附帶回復狀態：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1020300050,
        "x": -1, "y": 4, "z": -3,
        "name": "拍組極巨化招式後特防提升Ｇ２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18097402,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會提高我方全體拍組的特防２階段。"
      },
      {
        "cell": 1020300051,
        "x": -3, "y": 5, "z": -2,
        "name": "不著痕跡地貫徹到底：招式後賦予物理增強(１)Ｇ９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12030,
        "effect": {
          "id": 17064309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12030,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1020300052,
        "x": 0, "y": 3, "z": -3,
        "name": "貫徹喜愛綻放光彩之鋼之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100100,
        "value": 25
      },
      {
        "cell": 1020300053,
        "x": 0, "y": -3, "z": 3,
        "name": "貫徹喜愛綻放光彩之鋼之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100100,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        "notes": "塔專用潛能餅乾（itemId 540000000440，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000440，PotentialLot 707005 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000440，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-09-18 核對 PoMaTools 的 _startDate（2023-09-18T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 tech（2023-09-18 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "盔甲鳥的 MonsterBase.monsterBaseId 是 2002270001，名稱依 monsterNameId 20022700 取 lsd monster_name。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式「極巨鋼鐵」（moveDynamax1Id 7019）；引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。第 3 招位置的「極巨防壁」（7039）在 otherMax，下次傷害防禦未編碼。",
      "超覺醒被動「舞台名伶的考驗」（TrainerSpecialAwaking 32017901，2025-01-01 開放，超覺醒 5 解鎖）：拍組招式後場地招式計量槽加速、寶可夢使出變化招式時自己防禦和特防 +1、拍組極巨化招式後回復我方全體 40% HP。",
      "被動「寶可夢使出變化招式時能力提升全體化９」常駐：劍舞的「提高自己的攻擊２階段」已直接編成我方全體攻擊 +2。要害攻擊Ｇ＋（19083）和不著痕跡地貫徹到底（12030）在引擎裡是 group item／trainer，只會觸發 afterTrainer，所以被動「寶可夢使出變化招式時…」只有劍舞會觸發；掛在它們上面的石盤依規則用 afterTrainer 加 moveId。",
      "不著痕跡地貫徹到底「讓我方全體拍組變成挺住狀態」未編碼（引擎沒有追蹤挺住狀態）。",
      "石盤有機率的效果（金屬爪的攻擊提升 10%、招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%、「寶可夢變化招式後ＨＰ回復Ｇ３」40%）依「有機率的追加效果」設定（預設當作沒發生）；「攻擊時防禦下降９」「攻擊時攻擊下降９」說明沒有機率，編成 100%。",
      "未編碼：石盤「劍舞：寶可夢變化招式後ＨＰ回復Ｇ３」「不著痕跡地貫徹到底：招式後附帶回復９」只影響我方 HP；「沙暴無效」「減輕物理傷害２」「擊中要害無效」只影響我方受到的傷害。「防禦下降無效」「特防下降無效」「解除異常狀態」「解除妨害狀態」用引擎的 statImmune／cureFirst 表示。",
      "專屬幸運技能（塔專用潛能餅乾，itemId 540000000440，PotentialLot 707005）三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
