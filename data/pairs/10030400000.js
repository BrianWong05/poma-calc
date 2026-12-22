/* 小南（2023夏季）＆鐵火輝夜 — 來源：brybry 遊戲資料表（trainerId 10030400000，2026-12-14 取得，首次推出 2023-07-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10030400000",
    "releaseDate": "2023-07-02",
    "name": "小南（2023夏季）＆鐵火輝夜",
    "short": "小南（2023夏季）",
    "mon": "鐵火輝夜",
    "type": "flying",
    "weak": "electric",
    "role": "strikeP",
    "exRole": "support",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "飛行",
      "豐緣",
      "道館館主",
      "季節服裝",
      "宇宙中心"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "type": "flying",
        "atk": 30
      },
      {
        "tag": "豐緣",
        "atk": 8
      },
      {
        "tag": "道館館主",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "宇宙中心",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        101,
        179,
        254,
        551,
        615,
        679,
        871
      ],
      "atk": [
        18,
        72,
        123,
        321,
        365,
        409,
        541
      ],
      "def": [
        13,
        34,
        52,
        129,
        145,
        161,
        209
      ],
      "spa": [
        18,
        72,
        123,
        321,
        365,
        409,
        541
      ],
      "spd": [
        12,
        32,
        50,
        127,
        143,
        159,
        207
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
        "id": 416,
        "name": "終極衝擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "flying",
        "cat": "phys",
        "power": 223,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "資料表的招式屬性是一般；被動「飛行屬性替換」會把一般屬性的招式變成飛行屬性，引擎沒有屬性替換機制，所以直接以飛行屬性編碼。"
      },
      {
        "id": 334,
        "name": "鐵壁",
        "desc": "提高自己的防禦２階段。",
        "group": "move",
        "type": "steel",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 2
          }
        ]
      },
      {
        "id": 182,
        "name": "守住",
        "desc": "讓自己變成下次傷害防禦狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "self",
        "notes": "「讓自己變成下次傷害防禦狀態」只影響我方受到的傷害，引擎沒有對應效果，未模擬。"
      },
      {
        "id": 10304,
        "name": "翱翔夜空吧！",
        "desc": "提高自己的命中率１階段。提高自己的擊中要害率３階段。當自己的防禦處於提高狀態時，會讓攻擊也同等提高。",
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
            "stat": "acc",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "scale": "def",
            "cap": 6,
            "if": {
              "k": "selfStatUp",
              "stat": "def"
            }
          }
        ],
        "notes": "「當自己的防禦處於提高狀態時，會讓攻擊也同等提高」：解讀為攻擊額外提高與目前防禦提升階級相同的階數（用 scale:def，上限 6），沿用「勝利的V！」（10004100000）、「揭開序幕吧！」（10158100000）的編碼。命中率 +1、擊中要害率 +3 的數字取自 MoveAndPassiveSkillDigit。"
      }
    ],
    "sync": {
      "id": 98300,
      "name": "願感情天長地久之飛行衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "flying",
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
        "id": 13050201,
        "name": "飛行屬性替換",
        "desc": "一般屬性的招式會變成飛行屬性。",
        "notes": "「一般屬性的招式會變成飛行屬性」：引擎沒有屬性替換機制，已直接把終極衝擊（資料表屬性一般）編為飛行屬性。守住是變化招式，屬性不影響輸出，維持資料表的一般屬性。"
      },
      {
        "id": 18105109,
        "name": "寶可夢使出變化招式時防禦提升２階段９",
        "desc": "在寶可夢使出變化招式時，會提高自己的防禦２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "def",
                "n": 2
              }
            ]
          }
        ],
        "notes": "在寶可夢使出變化招式（鐵壁、守住）時防禦 +2 階（階級 9 = 必定發動）；不含訓練家招式。"
      },
      {
        "id": 17060709,
        "name": "寶可夢使出變化招式時下次不消耗計量槽９",
        "desc": "在寶可夢使出變化招式時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "在寶可夢使出變化招式（鐵壁、守住）時下次計量槽消耗 0（階級 9 = 必定發動）；不含訓練家招式。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1003040000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003040001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1003040002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003040003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1003040004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1003040005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003040006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1003040007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003040008,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003040009,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003040010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "終極衝擊：威力+1",
        "kind": "power",
        "moveId": 416,
        "value": 1
      },
      {
        "cell": 1003040011,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "終極衝擊：威力+1",
        "kind": "power",
        "moveId": 416,
        "value": 1
      },
      {
        "cell": 1003040012,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "終極衝擊：威力+1",
        "kind": "power",
        "moveId": 416,
        "value": 1
      },
      {
        "cell": 1003040013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "終極衝擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 416,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 416,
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
        "cell": 1003040014,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "打倒對手時下次效果絕佳威力提升",
        "kind": "passive",
        "effect": {
          "id": 17045801,
          "triggers": [
            {
              "on": "afterKO",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "「使出招式打倒對手時」以 afterKO 觸發（這次行動打倒至少一個對手）；拍組招式、拍組極巨化招式打倒的不算：遊戲資料的條件是招式（u4=67 u8=2；拍組招式是 u8=3，拍組極巨化招式是 u8=4）。"
        },
        "encoded": true,
        "desc": "使出招式打倒對手時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1003040015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1003040016,
        "x": 2, "y": 4, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "終極衝擊：招式後招式計量槽增加９",
        "kind": "passive",
        "moveId": 416,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 416,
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
        "cell": 1003040017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003040018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003040019,
        "x": -3, "y": -1, "z": 4,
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
        "cell": 1003040020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1003040021,
        "x": -2, "y": -2, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003040022,
        "x": -3, "y": -2, "z": 5,
        "energy": 5,
        "orbs": 60,
        "name": "終極衝擊：命中率+10",
        "kind": "accuracy",
        "moveId": 416,
        "value": 10
      },
      {
        "cell": 1003040023,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "終極衝擊：威力+1",
        "kind": "power",
        "moveId": 416,
        "value": 1
      },
      {
        "cell": 1003040024,
        "x": -2, "y": -3, "z": 5,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "終極衝擊：威力+1",
        "kind": "power",
        "moveId": 416,
        "value": 1
      },
      {
        "cell": 1003040025,
        "x": -3, "y": -3, "z": 6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "翱翔夜空吧！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10304,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10304,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10304,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率回復 1 次使用次數，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1003040026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依防禦升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16013801,
          "power": [
            {
              "scope": "sync",
              "stat": "def",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "value": 0
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16013801），防禦 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的防禦提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1003040027,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次上場時防禦提升Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 18101202,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的防禦２階段。"
      },
      {
        "cell": 1003040028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1003040029,
        "x": 3, "y": -2, "z": -1,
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
        "cell": 1003040030,
        "x": 2, "y": -2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "守住：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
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
        "cell": 1003040031,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003040032,
        "x": 3, "y": -3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1003040033,
        "x": 2, "y": -3, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "威力隨ＨＰ提升４",
        "kind": "passive",
        "effect": {
          "id": 13011004,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "byOwnHp": true
            }
          ],
          "notes": "「自己所剩ＨＰ的比例越高，招式的威力就提高得越多」：HP 全滿時 +20%（等級 ４ × 5%），HP 超過 50% 加一半，34%～50% 加四分之一，不到 34% 不加。依據：Bulbapedia（HP Advantage）、brybry-pokemas-enhancer 和 PoMaTools 一致；官方效果資料 13011004 三段是 +20%／+10%／+5%。只加寶可夢招式（含同步招式）。"
        },
        "encoded": true,
        "desc": "自己所剩ＨＰ的比例越高，招式的威力就提高得越多。"
      },
      {
        "cell": 1003040034,
        "x": 1, "y": -3, "z": 2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "願感情天長地久之飛行衝擊：威力+25",
        "kind": "power",
        "moveId": 98300,
        "value": 25
      },
      {
        "cell": 1003040035,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "守住：招式後賦予物理增強(３)９",
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 17064909,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "upNext",
                  "n": 3,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動，下次物理招式威力增強 +3 階。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次物理招式威力增強３階段。"
      },
      {
        "cell": 1003040036,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "必中化",
        "kind": "passive",
        "effect": {
          "id": 13030101,
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1003040037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003040038,
        "x": -3, "y": 2, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "防禦下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1003040039,
        "x": -2, "y": 2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "鐵壁：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 334,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 334,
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
        "cell": 1003040040,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1003040041,
        "x": -3, "y": 3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1003040042,
        "x": -2, "y": 3, "z": -1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "防禦提升時拍組招式威力提升３",
        "kind": "passive",
        "effect": {
          "id": 16014903,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "def"
              }
            }
          ],
          "notes": "等級 3 → 自己的防禦處於提高狀態時，拍組招式威力 +30%（官方效果資料 16014903）。"
        },
        "encoded": true,
        "desc": "當自己的防禦提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1003040043,
        "x": -1, "y": 3, "z": -2,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "願感情天長地久之飛行衝擊：威力+25",
        "kind": "power",
        "moveId": 98300,
        "value": 25
      },
      {
        "cell": 1003040044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢使出變化招式時賦予物理增強(２)９",
        "kind": "passive",
        "effect": {
          "id": 17065009,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "在寶可夢使出變化招式（鐵壁、守住）時下次物理招式威力增強 +2 階（階級 9 = 必定發動）；不含訓練家招式。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1003040045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "擊中要害無效",
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1003040046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "願感情天長地久之飛行衝擊：威力+25",
        "kind": "power",
        "moveId": 98300,
        "value": 25
      },
      {
        "cell": 1003040047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "願感情天長地久之飛行衝擊：威力+25",
        "kind": "power",
        "moveId": 98300,
        "value": 25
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
        "notes": "專屬幸運技能（PotentialItem 540000000426，PotentialLot 707004，三選一之一）。"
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
        "notes": "專屬幸運技能（PotentialItem 540000000426，PotentialLot 707004，三選一之一）。"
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
        "notes": "專屬幸運技能（PotentialItem 540000000426，PotentialLot 707004，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 打擊型（物）（Trainer.role 0 = strikeP）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 輔助型取自 PoMaTools（meta.exRole 2，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2023-07-02 取自 PoMaTools 的 _startDate（1688277600000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null。",
      "被動「飛行屬性替換」與終極衝擊：Move 表的屬性是一般（type 1），被動把一般屬性的招式變成飛行屬性；引擎沒有屬性替換，已直接把終極衝擊編為飛行屬性。",
      "「翱翔夜空吧！」是訓練家招式，不耗計量槽（gauge 0），使用次數 1 次，對象是自己；命中率 +1、擊中要害率 +3 階編入 onUse，「當自己的防禦處於提高狀態時，會讓攻擊也同等提高」用 scale:def 加 selfStatUp def 編入（沿用 10004100000 的解讀）；石盤上掛在它身上的「招式後招式次數回復２」依規則用 afterTrainer 加 moveId。",
      "「守住」的下次傷害防禦狀態、「沙暴無效」「擊中要害無效」只影響我方受到的傷害，都未模擬；「中毒無效」「防禦下降無效」以 immune／statImmune 表示對手的招式或被動造成時擋下。",
      "「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30% 依「有機率的追加效果」設定表示（預設當作沒發生）。「依防禦升幅威力提升」依官方效果資料 13012401，招式每階 +5%、最多 +30%；「防禦提升時拍組招式威力提升３」用階級 × 10% = +30%（FORMAT.md 的規則）。「依防禦升幅拍組招式↑」依官方效果資料 16013801 逐階計算。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000426，PotentialLot 707004 三選一）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
