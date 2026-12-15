/* 阿馴（英雄）＆赫拉克羅斯 — 來源：brybry 遊戲資料表（trainerId 10099400000，2026-12-14 取得，首次推出 2024-04-12）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10099400000",
    "releaseDate": "2024-04-12",
    "name": "阿馴（英雄）＆赫拉克羅斯",
    "short": "阿馴（英雄）",
    "mon": "赫拉克羅斯",
    "type": "bug",
    "weak": "flying",
    "role": "strikeP",
    "rarity": 5,
    "category": "special",
    "exRole": "tech",
    "tags": [
      "蟲",
      "神奧",
      "勁敵",
      "特別服裝",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "蟲", "type": "bug", "atk": 30},
      {"tag": "神奧", "atk": 8},
      {"tag": "勁敵", "atk": 8},
      {"tag": "特別服裝", "atk": 9},
      {"tag": "鬥志昂揚", "atk": 9}
    ],
    "stats": {
      "hp": [
        97,
        173,
        245,
        531,
        591,
        651,
        831
      ],
      "atk": [
        22,
        74,
        122,
        320,
        360,
        400,
        520
      ],
      "def": [
        8,
        26,
        44,
        110,
        122,
        134,
        170
      ],
      "spa": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ],
      "spd": [
        12,
        31,
        49,
        115,
        131,
        147,
        195
      ],
      "spe": [
        14,
        57,
        96,
        261,
        297,
        333,
        441
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 100,
      "spd": 120,
      "spe": 100
    },
    "moves": [
      {
        "id": 42,
        "name": "飛彈針",
        "desc": "連續攻擊對手２～５次。",
        "group": "move",
        "type": "bug",
        "cat": "phys",
        "power": 16,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hits": 3,
        "notes": "連續攻擊對手２～５次（隨機）。引擎的 hits 是固定值，以 3 次計算（被動「連續招式次數３次以上化」的下限），沒有模擬隨機次數；超級進化後被動換成「連續招式次數最大化」，固定 5 次。"
      },
      {
        "id": 370,
        "name": "近身戰",
        "desc": "降低自己的防禦和特防１階段。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 124,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1
          }
        ]
      },
      {
        "id": 6055,
        "name": "螺旋超級角擊",
        "desc": "【開放條件】在封印狀態下自己使出招式攻擊命中５次時【封印條件】使出此招式時即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "bug",
        "cat": "phys",
        "power": 300,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "requires": {
          "k": "teamMoves",
          "n": 5
        },
        "requiresLabel": "要先使出５次招式攻擊",
        "notes": "「封印狀態下自己使出招式攻擊命中５次時」開放：引擎沒有「自己命中 N 次」的條件，用「隊伍已使出 5 次寶可夢招式」近似（變化招式、沒命中也算），而且使出後會再次封印、需要再累積 5 次，引擎只算一次累積。「即使對象為複數，招式的威力也不會降低」以 noSpread 表示。"
      },
      {
        "id": 10994,
        "name": "我要先走一步啦～！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊２階段。提高自己的擊中要害率３階段。讓自己變成挺住狀態。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "「讓自己變成挺住狀態」只影響生存，引擎沒有對應狀態，未編碼。"
      }
    ],
    "sync": {
      "id": 64200,
      "name": "繼承師父心意之蟲之衝擊",
      "desc": "變成超級赫拉克羅斯直到對戰結束。",
      "group": "sync",
      "type": "bug",
      "cat": "phys",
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
      "notes": "遊戲裡是在使出拍組招式「之前」超級進化。引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以這招已用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。"
    },
    "max": null,
    "passives": [
      {
        "id": 13030401,
        "name": "連續招式次數３次以上化",
        "desc": "當自己使出有連續效果的招式且招式成功時，連續攻擊的次數會達到３次以上。",
        "maxHits": { "moveId": 42, "n": 5, "cond": "mega" },
        "notes": "飛彈針的 hits 3 就是這個被動的下限（2～5 次變成 3 次以上）。超級進化後這個被動換成「連續招式次數最大化」，固定 5 次，以 maxHits（cond: mega）表示。"
      },
      {
        "id": 18114202,
        "name": "登場時攻擊速度提升2",
        "desc": "上場時，會提高自己的攻擊和速度２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 2
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spe",
                "n": 2
              }
            ]
          }
        ],
        "notes": "「上場時」的被動：拍組招式超級進化後引擎會再觸發一次（見 FORMAT.md 的 megaScale）。"
      },
      {
        "id": 13030101,
        "name": "必中化",
        "desc": "招式必定會命中。",
        "sureHit": true
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009940000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009940001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009940002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009940003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009940004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009940005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009940006,
        "x": 1, "y": 1, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009940007,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009940008,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009940009,
        "x": 1, "y": 2, "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009940010,
        "x": 2, "y": 2, "z": -4,
        "name": "飛彈針：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 42,
        "value": 2
      },
      {
        "cell": 1009940011,
        "x": 3, "y": 2, "z": -5,
        "name": "飛彈針：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 42,
        "value": 2
      },
      {
        "cell": 1009940012,
        "x": 1, "y": 3, "z": -4,
        "name": "飛彈針：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 42,
        "value": 2
      },
      {
        "cell": 1009940013,
        "x": 2, "y": 3, "z": -5,
        "name": "飛彈針：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 42,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 42,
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
        "cell": 1009940014,
        "x": 3, "y": 3, "z": -6,
        "name": "繼承師父心意之蟲之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 64200,
        "value": 25
      },
      {
        "cell": 1009940015,
        "x": 1, "y": 4, "z": -5,
        "name": "依速度升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
          "notes": "遊戲資料沒有倍率數字，依引擎對「自己的能力提高得越多，招式威力越高」既有的編碼：每提高 1 階速度，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1009940016,
        "x": 2, "y": 4, "z": -6,
        "name": "命中時防禦下降2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18044202,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 42,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.3
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。飛彈針是連續攻擊，遊戲裡每次命中都有 30%，所以對飛彈針另加 2 次（以 hits 3 計）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有３０％的機率會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會降低對手的防禦１階段。"
      },
      {
        "cell": 1009940017,
        "x": -1, "y": -1, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009940018,
        "x": -2, "y": -1, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009940019,
        "x": -3, "y": -1, "z": 4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009940020,
        "x": -1, "y": -2, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009940021,
        "x": -2, "y": -2, "z": 4,
        "name": "螺旋超級角擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6055,
        "value": 3
      },
      {
        "cell": 1009940022,
        "x": -3, "y": -2, "z": 5,
        "name": "螺旋超級角擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6055,
        "value": 3
      },
      {
        "cell": 1009940023,
        "x": -1, "y": -3, "z": 4,
        "name": "螺旋超級角擊：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6055,
        "value": 3
      },
      {
        "cell": 1009940024,
        "x": -2, "y": -3, "z": 5,
        "name": "螺旋超級角擊：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6055,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6055,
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
        "cell": 1009940025,
        "x": -3, "y": -3, "z": 6,
        "name": "繼承師父心意之蟲之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 64200,
        "value": 25
      },
      {
        "cell": 1009940026,
        "x": -1, "y": -4, "z": 5,
        "name": "速度提升時拍組招式威力提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16015809,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "selfStatUp",
                "stat": "spe"
              }
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當自己的速度提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1009940027,
        "x": -2, "y": -4, "z": 6,
        "name": "上場時下次計量槽消耗０",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17043101,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1009940028,
        "x": 2, "y": -1, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009940029,
        "x": 3, "y": -2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009940030,
        "x": 2, "y": -2, "z": 0,
        "name": "近身戰：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 370,
        "value": 4
      },
      {
        "cell": 1009940031,
        "x": 1, "y": -2, "z": 1,
        "name": "近身戰：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 370,
        "value": 4
      },
      {
        "cell": 1009940032,
        "x": 3, "y": -3, "z": 0,
        "name": "近身戰：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 370,
        "value": 4
      },
      {
        "cell": 1009940033,
        "x": 2, "y": -3, "z": 1,
        "name": "近身戰：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 370,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 370,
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
        "cell": 1009940034,
        "x": 1, "y": -3, "z": 2,
        "name": "近身戰：效果絕佳時威力提升５",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 370,
        "effect": {
          "id": 13010405,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "superEffective",
              "moveId": 370
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1009940035,
        "x": 3, "y": -4, "z": 1,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1009940036,
        "x": 2, "y": -4, "z": 2,
        "name": "近身戰：攻擊時賦予畏縮３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 370,
        "effect": {
          "id": 17041303,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 370,
              "do": [
                {
                  "op": "status",
                  "who": "target",
                  "kind": "flinch",
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1009940037,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009940038,
        "x": -3, "y": 2, "z": 1,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1009940039,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009940040,
        "x": -1, "y": 2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009940041,
        "x": -3, "y": 3, "z": 0,
        "name": "我要先走一步啦～！：招式後下次效果絕佳威力提升9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10994,
        "effect": {
          "id": 17043509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10994,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1009940042,
        "x": -2, "y": 3, "z": -1,
        "name": "我要先走一步啦～！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10994,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10994,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10994,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具類招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009940043,
        "x": -1, "y": 3, "z": -2,
        "name": "命中時速度下降1",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18100901,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1,
                  "chance": 0.2
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 42,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1,
                  "chance": 0.2
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率，依「有機率的追加效果」設定（預設當作沒發生）。飛彈針是連續攻擊，遊戲裡每次命中都有 20%，所以對飛彈針另加 2 次（以 hits 3 計）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有２０％的機率會降低對手的速度１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有２０％的機率會降低對手的速度１階段。"
      },
      {
        "cell": 1009940044,
        "x": -3, "y": 4, "z": -1,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1009940045,
        "x": -2, "y": 4, "z": -2,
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
        "cell": 1009940046,
        "x": 0, "y": 3, "z": -3,
        "name": "繼承師父心意之蟲之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 64200,
        "value": 25
      },
      {
        "cell": 1009940047,
        "x": 0, "y": -3, "z": 3,
        "name": "繼承師父心意之蟲之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 64200,
        "value": 25
      },
      {
        "cell": 1800102786,
        "x": -4, "y": 2, "z": 2,
        "name": "繼承師父心意之蟲之衝擊：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 64200,
        "value": 30
      },
      {
        "cell": 1800102787,
        "x": -4, "y": 1, "z": 3,
        "name": "繼承師父心意之蟲之衝擊：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 64200,
        "value": 30
      },
      {
        "cell": 1800102788,
        "x": -4, "y": 0, "z": 4,
        "name": "繼承師父心意之蟲之衝擊：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 64200,
        "value": 30
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12021901",
        "id": 12021901,
        "name": "命中時招式計量槽增加1",
        "desc": "使出招式攻擊命中時，有２０％的機率會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都有２０％的機率會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.2
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 42,
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.2
              },
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.2
              }
            ]
          }
        ],
        "notes": "阿馴（英雄）專用潛能餅乾（itemId 540000000035，PotentialLot 60051）。20% 機率，依「有機率的追加效果」設定（預設當作沒發生）；飛彈針是連續攻擊，遊戲裡每次命中都有 20%，所以對飛彈針另加 2 次（以 hits 3 計）。"
      },
      {
        "key": "ex99032801",
        "id": 99032801,
        "name": "阿馴（英雄）的全神貫注",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。使出招式攻擊命中時，會提高自己的下次拍組招式威力增強１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會提高自己的下次拍組招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 1
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 42,
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 1
              }
            ]
          }
        ],
        "notes": "阿馴（英雄）專用潛能餅乾（itemId 540000000151，PotentialLot 707022）。PassiveSkillChild：15010102 首次上場時計數加速２、17076609 命中時賦予拍組招式增強(１)９。飛彈針是連續攻擊，每次命中都會提高，所以對飛彈針另加 2 次（以 hits 3 計）。"
      },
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
        "notes": "專屬幸運餅乾（itemId 540000000484，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運餅乾（itemId 540000000484，PotentialLot 707004 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強2",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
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
        "notes": "專屬幸運餅乾（itemId 540000000484，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "分類 special（Trainer 表 exclusivity 4、scoutMethod 1；PoMaTools meta.exclusivity 4）。體系以 PoMaTools 為準：role 0（strikeP），exRole 3（tech）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪。首次推出日期 2024-04-12 取自 PoMaTools 的 _startDate（UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "超級進化：MonsterVariation form 1（超級赫拉克羅斯）攻擊 ×1.2、特防 ×1.2，其他能力 ×1.0，所以 megaScale 為 { atk: 120, def: 100, spa: 100, spd: 120, spe: 100 }。拍組招式「繼承師父心意之蟲之衝擊」變成超級赫拉克羅斯直到對戰結束，引擎在算這招傷害前就會超級進化。超級進化後被動第 1 格由「連續招式次數３次以上化」換成「連續招式次數最大化」，飛彈針的傷害改算 5 次（maxHits，cond: mega）；「命中時」的效果仍以 3 次命中計算。",
      "螺旋超級角擊的開放條件「封印狀態下自己使出招式攻擊命中５次時」用 teamMoves 5 近似，見該招式的 notes。我要先走一步啦～！是訓練家招式；「挺住狀態」未模擬。近身戰「降低自己的防禦和特防１階段」依既有先例寫在 onUse。",
      "有機率的效果（石盤與專屬幸運技能：命中時防禦下降２ 30%、命中時速度下降１ 20%、攻擊時賦予畏縮３ 40%、招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%、命中時招式計量槽增加１ 20%）依進階設定「有機率的追加效果」處理（預設當作沒發生）。連續攻擊的飛彈針每次命中都有機率，以 hits 3 另加觸發。",
      "「依速度升幅威力提升」「依攻擊升幅拍組招式↑」沿用引擎既有編碼（招式每階 5% 最多 30%、拍組招式每階 16.7% 最多 100%）；「速度提升時拍組招式威力提升９」依通用規則等級 × 10% = +90%，遊戲資料沒有直接寫數字。「全種類下降無效」以 statImmune、「畏縮無效」以 immune 表示；「解除異常狀態」依既有先例以 cureFirst 表示。",
      "石盤「首次上場時計數加速１」「上場時下次計量槽消耗０」直接以 battleStart 表示；「招式後下次效果絕佳威力提升」「招式後招式次數回復」綁在訓練家招式我要先走一步啦～！上，依規則用 afterTrainer 加 moveId。",
      "石盤最後三格（cell 1800102786～1800102788，排程 chara_6030_0412）是拍組招式「繼承師父心意之蟲之衝擊」的威力 +30 延伸格，與 PoMaTools 的 51 格一致。",
      "專屬幸運技能：命中時招式計量槽增加１（專用潛能餅乾，itemId 540000000035）、阿馴（英雄）的全神貫注（itemId 540000000151，只有這一項）、專屬幸運餅乾（itemId 540000000484，PotentialLot 707004 三選一）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２。數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
