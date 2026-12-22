/* 小遙（2021春季）＆長耳兔 — 來源：brybry 遊戲資料表（trainerId 10126400000，2026-12-14 取得，首次推出 2021-04-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10126400000",
    "releaseDate": "2021-04-02",
    "name": "小遙（2021春季）＆長耳兔",
    "short": "小遙（2021春季）",
    "mon": "長耳兔",
    "type": "normal",
    "weak": "fighting",
    "role": "strikeP",
    "exRole": "support",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "一般",
      "豐緣",
      "季節服裝",
      "研究者",
      "組隊對戰"
    ],
    "themeSkills": [
      {"tag": "一般", "type": "normal", "atk": 30},
      {"tag": "豐緣", "atk": 8},
      {"tag": "季節服裝", "atk": 9},
      {"tag": "研究者", "atk": 9},
      {"tag": "組隊對戰", "atk": 9}
    ],
    "stats": {
      "hp": [
        94,
        166,
        235,
        510,
        570,
        630,
        810
      ],
      "atk": [
        20,
        66,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        20,
        39,
        57,
        123,
        139,
        155,
        203
      ],
      "spa": [
        20,
        51,
        81,
        202,
        226,
        250,
        322
      ],
      "spd": [
        20,
        40,
        58,
        135,
        151,
        167,
        215
      ],
      "spe": [
        20,
        57,
        93,
        236,
        264,
        292,
        376
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 120
    },
    "moves": [
      {
        "id": 29,
        "name": "頭錘",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 53,
        "acc": 100,
        "gauge": 2,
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
        "overrideIf": {
          "cond": "mega",
          "set": {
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
            "onHit": null,
            "onUse": [
              {
                "op": "gauge",
                "n": 3
              }
            ]
          }
        },
        "notes": "超級進化後換成招式計量槽填充（MonsterVariation form 1 的 move1Id 19100，PoMaTools 相同）。"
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
        "id": 19021,
        "name": "防禦強化Ｇ",
        "desc": "提高我方全體拍組的防禦２階段。",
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
            "stat": "def",
            "n": 2
          }
        ],
        "overrideIf": {
          "cond": "mega",
          "set": {
            "id": 136,
            "name": "飛膝踢",
            "desc": "在攻擊失敗時，會受到自己最大ＨＰ的５０％的傷害。",
            "group": "move",
            "type": "fighting",
            "cat": "phys",
            "power": 135,
            "acc": 90,
            "gauge": 3,
            "uses": 0,
            "target": "opp1",
            "onUse": null,
            "onMiss": [
              {
                "op": "loseMaxHp",
                "percent": 50
              }
            ]
          }
        },
        "notes": "超級進化後換成飛膝踢（MonsterVariation form 1 的 move3Id 136，PoMaTools 相同）。攻擊失敗（勾「沒命中」）時受到自己最大 HP 50% 的傷害。"
      },
      {
        "id": 11264,
        "name": "毛茸茸無敵可愛",
        "desc": "當自己是長耳兔時，會提高我方全體拍組的速度２階段。當自己是長耳兔時，會提高自己的閃避率２階段。當長耳兔已經變成超級長耳兔時，會提高自己的命中率１階段。當長耳兔已經變成超級長耳兔時，會提高自己的閃避率３階段。",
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
            "who": "allies",
            "stat": "spe",
            "n": 2,
            "if": {
              "k": "notMega"
            }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 2,
            "if": {
              "k": "notMega"
            }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1,
            "if": "mega"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 3,
            "if": "mega"
          }
        ],
        "notes": "「當自己是長耳兔時」（速度、閃避率）和「當長耳兔已經變成超級長耳兔時」（命中率 +1、閃避率 +3）當作二選一：前兩個只在超級進化之前（notMega），後兩個只在超級進化之後（mega）。依據是文字：其他招式的超級進化追加效果會寫「還會」，這一招兩邊都寫條件而且沒有「還會」；沒有在遊戲裡實測。"
      }
    ],
    "sync": {
      "id": 62300,
      "name": "歡喜雀躍心跳加速之一般衝擊",
      "desc": "變成超級長耳兔直到對戰結束。首次使出拍組招式後，拍組招式變成格鬥屬性直到對戰結束。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "overrideIf": {
        "cond": "mega",
        "set": {
          "id": 84200,
          "name": "歡喜雀躍心跳加速之格鬥衝擊",
          "type": "fighting"
        }
      },
      "notes": "變成超級長耳兔：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。「首次使出拍組招式後，拍組招式變成格鬥屬性」：超級進化後換成 84200 歡喜雀躍心跳加速之格鬥衝擊（MonsterVariation form 1 的 syncMoveId，物理、格鬥、威力 200，說明相同）。招式的樣子在超級進化之前就決定，所以第一次拍組招式仍是一般屬性的 62300，第二次以後才是 84200，石盤的威力格也各掛各的。"
    },
    "max": null,
    "passives": [
      {
        "id": 16012701,
        "name": "首次拍組招式後拍組招式屬性變化",
        "desc": "首次使出拍組招式時，拍組招式的屬性會產生變化。",
        "notes": "「首次使出拍組招式時，拍組招式的屬性會產生變化」：首次拍組招式後拍組招式變成格鬥屬性的 84200，用拍組招式的 overrideIf（超級進化後）表示。"
      },
      {
        "id": 12020405,
        "name": "被攻擊時招式計量槽增加５",
        "desc": "受到招式攻擊時，有６０％的機率會幫自己增加１條招式計量槽。",
        "notes": "超級進化後換成「攻擊時招式計量槽增加５」（MonsterVariation form 1 的 passive2Id 12021005），所以只在超級進化前發揮。",
        "triggers": [
          {
            "on": "hitByMove",
            "if": {
              "k": "not",
              "of": "mega"
            },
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
      {
        "id": 12021005,
        "name": "攻擊時招式計量槽增加５",
        "desc": "使出招式攻擊成功時，有６０％的機率會幫自己增加１條招式計量槽。",
        "notes": "只有超級進化後才有（MonsterVariation form 1 的 passive2Id，取代「被攻擊時招式計量槽增加５」；PoMaTools 相同）。60％機率，依「有機率的追加效果」設定（預設當作沒發生）。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "mega"
            },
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
      {
        "id": 18092506,
        "name": "首次拍組招式後攻擊提升６",
        "desc": "首次使出拍組招式時，會提高自己的攻擊６階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6
              }
            ]
          }
        ],
        "notes": "首次使出拍組招式時自己攻擊 +6 階（遊戲資料的數字 6）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1012640000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012640001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012640002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012640003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012640004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012640005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012640006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012640007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012640008,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012640009,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012640010,
        "x": 2, "y": 2, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "飛膝踢：威力+3",
        "kind": "power",
        "moveId": 136,
        "value": 3
      },
      {
        "cell": 1012640011,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "飛膝踢：威力+3",
        "kind": "power",
        "moveId": 136,
        "value": 3
      },
      {
        "cell": 1012640012,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "飛膝踢：威力+3",
        "kind": "power",
        "moveId": 136,
        "value": 3
      },
      {
        "cell": 1012640013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "飛膝踢：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 136,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 136,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012640014,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "飛膝踢：威力+3",
        "kind": "power",
        "moveId": 136,
        "value": 3
      },
      {
        "cell": 1012640015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢出招後計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15011201,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率拍組倒數 −1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有２０％的機率會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1012640016,
        "x": 2, "y": 4, "z": -6,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "歡喜雀躍心跳加速之格鬥衝擊：威力+25",
        "kind": "power",
        "moveId": 84200,
        "value": 25
      },
      {
        "cell": 1012640017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012640018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012640019,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012640020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012640021,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "name": "頭錘：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 29,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 29,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012640022,
        "x": -3, "y": -2, "z": 5,
        "energy": 3,
        "orbs": 36,
        "name": "頭錘：威力+4",
        "kind": "power",
        "moveId": 29,
        "value": 4
      },
      {
        "cell": 1012640023,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "頭錘：威力+4",
        "kind": "power",
        "moveId": 29,
        "value": 4
      },
      {
        "cell": 1012640024,
        "x": -2, "y": -3, "z": 5,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "頭錘：威力+4",
        "kind": "power",
        "moveId": 29,
        "value": 4
      },
      {
        "cell": 1012640025,
        "x": -3, "y": -3, "z": 6,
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012640026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15010701,
          "triggers": [
            {
              "on": "hitByMove",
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
        "encoded": true,
        "desc": "受到招式攻擊時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1012640027,
        "x": -2, "y": -4, "z": 6,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "歡喜雀躍心跳加速之一般衝擊：威力+25",
        "kind": "power",
        "moveId": 62300,
        "value": 25
      },
      {
        "cell": 1012640028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012640029,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012640030,
        "x": 2, "y": -2, "z": 0,
        "energy": 4,
        "orbs": 48,
        "name": "麻痺無效",
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1012640031,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012640032,
        "x": 3, "y": -3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "防禦強化Ｇ：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19021,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19021,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012640033,
        "x": 2, "y": -3, "z": 1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1012640034,
        "x": 1, "y": -3, "z": 2,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "頭錘：威力+4",
        "kind": "power",
        "moveId": 29,
        "value": 4
      },
      {
        "cell": 1012640035,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "威力隨ＨＰ提升３",
        "kind": "passive",
        "effect": {
          "id": 13011003,
          "power": [
            {
              "scope": "move",
              "value": 0.15,
              "byOwnHp": true
            }
          ],
          "notes": "「自己所剩ＨＰ的比例越高，招式的威力就提高得越多」：HP 全滿時 +15%（等級 ３ × 5%），HP 超過 50% 加一半，34%～50% 加四分之一，不到 34% 不加。依據：Bulbapedia（HP Advantage）、brybry-pokemas-enhancer 和 PoMaTools 一致；官方效果資料 13011003 三段是 +15%／+8%／+4%。只加寶可夢招式（含同步招式）。"
        },
        "encoded": true,
        "desc": "自己所剩ＨＰ的比例越高，招式的威力就提高得越多。"
      },
      {
        "cell": 1012640036,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在 HP 全滿時上場會變成挺住狀態：引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1012640037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012640038,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012640039,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012640040,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1012640041,
        "x": -3, "y": 3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012640042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "毛茸茸無敵可愛：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11264,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11264,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11264,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012640043,
        "x": -1, "y": 3, "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "飛膝踢：威力+3",
        "kind": "power",
        "moveId": 136,
        "value": 3
      },
      {
        "cell": 1012640044,
        "x": -3, "y": 4, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1012640045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依速度升幅威力提升",
        "kind": "passive",
        "effect": {
          "id": 13012301,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1012640046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "歡喜雀躍心跳加速之格鬥衝擊：威力+25",
        "kind": "power",
        "moveId": 84200,
        "value": 25
      },
      {
        "cell": 1012640047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "歡喜雀躍心跳加速之一般衝擊：威力+25",
        "kind": "power",
        "moveId": 62300,
        "value": 25
      },
      {
        "cell": 1800102735,
        "x": -4, "y": 2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "name": "歡喜雀躍心跳加速之一般衝擊：威力+45",
        "kind": "power",
        "moveId": 62300,
        "value": 45
      },
      {
        "cell": 1800102736,
        "x": -4, "y": 1, "z": 3,
        "energy": 0,
        "orbs": 5,
        "name": "歡喜雀躍心跳加速之一般衝擊：威力+45",
        "kind": "power",
        "moveId": 62300,
        "value": 45
      },
      {
        "cell": 1800102737,
        "x": -4, "y": 0, "z": 4,
        "energy": 0,
        "orbs": 5,
        "name": "歡喜雀躍心跳加速之格鬥衝擊：威力+90",
        "kind": "power",
        "moveId": 84200,
        "value": 90
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex13010405",
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000297，PotentialLot 707004，三選一之一）。效果絕佳時威力提升５ = 階級 5 × 10% = +50%。"
      },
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
        "notes": "塔專用潛能餅乾１（itemId 540000000297，三選一之一）。擊中要害時威力提升３ = 階級 3 × 10% = +30%。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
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
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000297，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 0、exRole：Trainer 表沒有 exRole／EX 欄位，採 PoMaTools meta.exRole 2（這組拍組在 v2.70 之後才有 EX 體系；_exRoleDate 1783404000000）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeP、exRole support。",
      "分類 seasonal：Trainer 表 exclusivity 是 3、scoutMethod 是 1，和 PoMaTools meta.exclusivity 3 一致。首次推出日期 2021-04-02 取自 PoMaTools sync_meta_list 的 meta._startDate（1617343200000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有極巨化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有這組拍組、MonsterVariation 沒有 form 4／太晶欄位），所以 max、saPassive 為 null。",
      "超級進化：MonsterVariation 有 form 1（超級長耳兔：atkScale 120、speScale 120，防禦、特攻、特防 ×1，屬性變成格鬥；招式 1 換成 19100 招式計量槽填充、招式 3 換成 136 飛膝踢（物理格鬥、威力 135、命中 90、計量槽 3、攻擊失敗時受自己最大 HP 的 50% 傷害）；被動 12020405 換成 12021005 攻擊時招式計量槽增加５（使出招式攻擊成功時 60% 機率自己 +1 條計量槽）；拍組招式換成 84200 歡喜雀躍心跳加速之格鬥衝擊，物理格鬥、威力 200）。拍組招式 62300「變成超級長耳兔直到對戰結束」，megaScale 依 form 1 的倍率編碼（引擎在第一次拍組招式之前套用）。",
      "超級進化後的型態（MonsterVariation form 1，PoMaTools 相同）：招式 1 頭錘換成招式計量槽填充、招式 3 防禦強化Ｇ換成飛膝踢（招式的 overrideIf）；被動「被攻擊時招式計量槽增加５」換成「攻擊時招式計量槽增加５」（前者加 not mega、後者加 mega 條件）；拍組招式換成 84200 格鬥衝擊（拍組招式的 overrideIf，第一次拍組招式之後）。石盤上掛在 84200、136、19100 的格子照招式編號作用。拍組本身變成格鬥屬性沒有編碼（引擎的拍組屬性只用在太晶化，這組拍組沒有太晶化）。",
      "傷藥、防禦強化Ｇ是 Move.user 為寶可夢、u3 為 2 的道具招式（group item），毛茸茸無敵可愛是訓練家招式：石盤「招式後招式次數回復２」掛在它們上面，因此用 afterTrainer 加 moveId（30% 機率，依「有機率的追加效果」設定）。",
      "機率效果：頭錘畏縮（30%）、石盤「招式後招式計量槽增加２」（30%）、「寶可夢出招後計數加速１」（20%）、「招式後招式次數回復２」（30%），都依「有機率的追加效果」設定（預設當作沒發生）。",
      "沒有模擬的石盤：「無傷上場時挺住」（引擎沒有追蹤挺住狀態）。「依速度升幅威力提升」依官方效果資料 13012301，招式每階 +5%、最多 +30%。",
      "首次拍組招式後攻擊提升６：「提高自己的攻擊６階段」以 afterSync first 編碼；因為引擎在拍組招式傷害算完之後才觸發 afterSync，這次拍組招式本身不會吃到攻擊 +6。",
      "專屬幸運技能（PotentialItem 540000000297，PotentialLot 707004，三選一）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２；PoMaTools 顯示的塔餅乾 itemId 是 540000000139，這裡以遊戲資料的 PotentialItem 為準。這組拍組沒有另外的專用潛能餅乾。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
