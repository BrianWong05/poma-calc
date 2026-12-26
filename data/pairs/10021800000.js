/* 青綠（關都）＆化石翼龍 — 來源：brybry 遊戲資料表（trainerId 10021800000，2026-12-14 取得，首次推出 2021-09-18）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10021800000",
    "releaseDate": "2021-09-18",
    "name": "青綠（關都）＆化石翼龍",
    "short": "青綠（關都・化石翼龍）",
    "mon": "化石翼龍",
    "type": "rock",
    "weak": "water",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "岩石",
      "關都",
      "勁敵",
      "真新鎮",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "岩石", "type": "rock", "atk": 30},
      {"tag": "關都", "atk": 8},
      {"tag": "勁敵", "atk": 8},
      {"tag": "真新鎮", "atk": 9},
      {"tag": "鬥志昂揚", "atk": 9}
    ],
    "stats": {
      "hp": [
        91,
        160,
        226,
        490,
        546,
        602,
        770
      ],
      "atk": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        12,
        30,
        48,
        114,
        126,
        138,
        174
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
        30,
        48,
        114,
        126,
        138,
        174
      ],
      "spe": [
        22,
        74,
        122,
        320,
        360,
        400,
        520
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 120,
      "spd": 100,
      "spe": 100
    },
    "moves": [
      {
        "id": 63,
        "name": "破壞光線",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "rock",
        "cat": "spec",
        "power": 223,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "notes": "破壞光線的遊戲資料屬性是一般，被動「岩石屬性替換」讓它變成岩石屬性，已直接編成岩石屬性（會吃到岩石屬性的本屬性加成和屬性相剋）。"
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
        ],
        "requires": {
          "k": "notMega"
        },
        "requiresLabel": "超級進化後換成捨身衝撞",
        "hideWhenUnavailable": true,
        "notes": "超級進化後第 2 招換成捨身衝撞（MonsterVariation form 1 的 move2Id 是 38）。"
      },
      {
        "id": 246,
        "name": "原始之力",
        "desc": "有１０％的機率會提高自己的攻擊、防禦、特攻、特防和速度１階段。",
        "group": "move",
        "type": "rock",
        "cat": "spec",
        "power": 47,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 1,
            "chance": 0.1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 1,
            "chance": 0.1,
            "sameRoll": true
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 1,
            "chance": 0.1,
            "sameRoll": true
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": 1,
            "chance": 0.1,
            "sameRoll": true
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 1,
            "chance": 0.1,
            "sameRoll": true
          }
        ]
      },
      {
        "id": 10218,
        "name": "讓我看看你的本事！",
        "desc": "提高自己的攻擊和特攻３階段。降低自己的防禦和特防１階段。當化石翼龍已經變成超級化石翼龍時，還會再提高自己的速度３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 3
          },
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
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 3,
            "if": {
              "k": "mega"
            }
          }
        ]
      },
      {
        "id": 38,
        "name": "捨身衝撞",
        "desc": "給予對手傷害後自己也會受到１／４的傷害。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 167,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "requires": {
          "k": "mega"
        },
        "requiresLabel": "需要超級進化",
        "hideWhenUnavailable": true,
        "notes": "超級進化後第 2 招由要害攻擊Ｇ＋換成捨身衝撞（MonsterVariation form 1 的 move2Id 是 38）；捨身衝撞本來是一般屬性，被動「岩石屬性替換」讓它變成岩石屬性，已直接編成岩石屬性。反衝傷害（自己受到 1／4 的傷害）不影響輸出，未模擬。"
      }
    ],
    "sync": {
      "id": 62200,
      "name": "世界第一認真之尖石攻擊",
      "desc": "變成超級化石翼龍直到對戰結束。",
      "group": "sync",
      "type": "rock",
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
      "notes": "變成超級化石翼龍：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。"
    },
    "max": null,
    "passives": [
      {
        "id": 13050701,
        "name": "岩石屬性替換",
        "desc": "一般屬性的招式會變成岩石屬性。",
        "notes": "被動「岩石屬性替換」（13050701，一般屬性的招式會變成岩石屬性）常駐生效，引擎沒有屬性替換機制，已直接把一般屬性的招式編成岩石屬性。"
      },
      {
        "id": 17044802,
        "name": "攻擊時下次不消耗計量槽２",
        "desc": "使出招式攻擊成功時，有３０％的機率會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "freeNext",
                "who": "self",
                "chance": 0.3
              }
            ]
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。只在寶可夢招式（含同步招式）攻擊成功時觸發。"
      },
      {
        "id": 17040201,
        "name": "無傷上場時挺住",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。",
        "notCounted": "挺住狀態：不計算我方受到的傷害。"
      },
      {
        "id": 13070101,
        "name": "反衝傷害無效９",
        "desc": "當使出的招式有反衝效果時，不會受到反衝對自己所造成的傷害。",
        "notCounted": "不會受到反衝傷害：不計算反衝傷害。",
        "notes": "只有超級進化後才有（MonsterVariation form 1 的 passive3Id）：使出有反衝效果的招式（捨身衝撞）時不會受到反衝傷害。"
      }
    ],
    "saPassive": {
      "id": 32014801,
      "name": "領先在前的實力",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。首次使出拍組招式時，會將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）領域變成岩石領域的瞬間在場上時，會延長岩石領域的持續時間。",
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
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "zone",
              "type": "rock",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "rock",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15010102 首次上場時計數加速２、19051901 首次拍組招式後變成岩石領域、19023803 岩石領域時間延長３（依規則延長 N×10 秒 = 30 秒）。"
    },
    "grid": [
      {
        "cell": 1002180000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002180001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1002180002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002180003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002180004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002180005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002180006,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002180007,
        "x": 2, "y": 1, "z": -3,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1002180008,
        "x": 3, "y": 1, "z": -4,
        "name": "破壞光線：威力+2",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1002180009,
        "x": 1, "y": 2, "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1002180010,
        "x": 2, "y": 2, "z": -4,
        "name": "破壞光線：威力+2",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1002180011,
        "x": 3, "y": 2, "z": -5,
        "name": "破壞光線：威力+2",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1002180012,
        "x": 1, "y": 3, "z": -4,
        "name": "破壞光線：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 63,
        "value": 10
      },
      {
        "cell": 1002180013,
        "x": 2, "y": 3, "z": -5,
        "name": "破壞光線：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 63,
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
        "cell": 1002180014,
        "x": 3, "y": 3, "z": -6,
        "name": "世界第一認真之尖石攻擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 62200,
        "value": 25
      },
      {
        "cell": 1002180015,
        "x": 1, "y": 4, "z": -5,
        "name": "擊中要害時威力提升1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13010601,
          "power": [
            {
              "scope": "all",
              "value": 0.1,
              "cond": "crit"
            }
          ],
          "notes": "等級 1 → +10%（官方效果資料 13010601）。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1002180016,
        "x": 2, "y": 4, "z": -6,
        "name": "破壞光線：招式後計數加速1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 63,
        "effect": {
          "id": 15010601,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 63,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1002180017,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002180018,
        "x": -2, "y": -1, "z": 3,
        "name": "原始之力：威力+4",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 246,
        "value": 4
      },
      {
        "cell": 1002180019,
        "x": -3, "y": -1, "z": 4,
        "name": "原始之力：威力+4",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 246,
        "value": 4
      },
      {
        "cell": 1002180020,
        "x": -1, "y": -2, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002180021,
        "x": -2, "y": -2, "z": 4,
        "name": "原始之力：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 246,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 246,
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
        "cell": 1002180022,
        "x": -3, "y": -2, "z": 5,
        "name": "原始之力：威力+4",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 246,
        "value": 4
      },
      {
        "cell": 1002180023,
        "x": -1, "y": -3, "z": 4,
        "name": "上場時擊中要害率提升1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18041901,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1002180024,
        "x": -2, "y": -3, "z": 5,
        "name": "原始之力：提升機率↑1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 246,
        "effect": {
          "id": 22010501,
          "statUpChanceMultiplier": 2,
          "notes": "提升機率↑1：依官方效果資料 22010501，成功率變成 2 倍。只提高原始之力本身的追加效果：原始之力的攻擊+1 10% → 20%、原始之力的防禦+1 10% → 20%、原始之力的特攻+1 10% → 20%、原始之力的特防+1 10% → 20%、原始之力的速度+1 10% → 20%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可提高能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1002180025,
        "x": -3, "y": -3, "z": 6,
        "name": "世界第一認真之尖石攻擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 62200,
        "value": 25
      },
      {
        "cell": 1002180026,
        "x": -1, "y": -4, "z": 5,
        "name": "首次上場時計數加速1",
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
        "cell": 1002180027,
        "x": -2, "y": -4, "z": 6,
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
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010601），攻擊 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1002180028,
        "x": 2, "y": -1, "z": -1,
        "name": "捨身衝撞：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 38,
        "value": 3
      },
      {
        "cell": 1002180029,
        "x": 3, "y": -2, "z": -1,
        "name": "捨身衝撞：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 38,
        "value": 3
      },
      {
        "cell": 1002180030,
        "x": 2, "y": -2, "z": 0,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復2",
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
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002180031,
        "x": 1, "y": -2, "z": 1,
        "name": "捨身衝撞：威力+3",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 38,
        "value": 3
      },
      {
        "cell": 1002180032,
        "x": 3, "y": -3, "z": 0,
        "name": "首次危機時ＨＰ回復4",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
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
        "cell": 1002180033,
        "x": 2, "y": -3, "z": 1,
        "name": "捨身衝撞：威力+3",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 38,
        "value": 3
      },
      {
        "cell": 1002180034,
        "x": 1, "y": -3, "z": 2,
        "name": "捨身衝撞：效果絕佳時威力提升2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 38,
        "effect": {
          "id": 13010402,
          "power": [
            {
              "scope": "move",
              "moveId": 38,
              "value": 0.2,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 2 → +20%（官方效果資料 13010402）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1002180035,
        "x": 3, "y": -4, "z": 1,
        "name": "拍組招式瞄準要害1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18050901,
          "critStage": [
            {
              "scope": "sync",
              "n": 1
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1002180036,
        "x": 2, "y": -4, "z": 2,
        "name": "世界第一認真之尖石攻擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 62200,
        "value": 25
      },
      {
        "cell": 1002180037,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1002180038,
        "x": -3, "y": 2, "z": 1,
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
        "cell": 1002180039,
        "x": -2, "y": 2, "z": 0,
        "name": "讓我看看你的本事！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 10218,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10218,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10218,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002180040,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002180041,
        "x": -3, "y": 3, "z": 0,
        "name": "沙暴時招式計量槽加速2",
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
          ]
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002180042,
        "x": -2, "y": 3, "z": -1,
        "name": "破壞光線：威力+2",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1002180043,
        "x": -1, "y": 3, "z": -2,
        "name": "破壞光線：威力+2",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 63,
        "value": 2
      },
      {
        "cell": 1002180044,
        "x": -3, "y": 4, "z": -1,
        "name": "沙暴時威力提升1",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13010201,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "等級 1 → +10%（官方效果資料 13010201）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，會提高招式的威力。"
      },
      {
        "cell": 1002180045,
        "x": -2, "y": 4, "z": -2,
        "name": "世界第一認真之尖石攻擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 62200,
        "value": 25
      },
      {
        "cell": 1002180046,
        "x": 0, "y": 3, "z": -3,
        "name": "世界第一認真之尖石攻擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 62200,
        "value": 25
      },
      {
        "cell": 1002180047,
        "x": 0, "y": -3, "z": 3,
        "name": "世界第一認真之尖石攻擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 62200,
        "value": 25
      },
      {
        "cell": 1002180048,
        "x": 0, "y": 2, "z": -2,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1002180049,
        "x": 0, "y": 4, "z": -4,
        "name": "必中化",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 13030101,
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1002180050,
        "x": -1, "y": 4, "z": -3,
        "name": "攻擊時防禦特防下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18113609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦和特防１階段。"
      },
      {
        "cell": 1002180051,
        "x": 0, "y": -2, "z": 2,
        "name": "混亂無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010701,
          "immune": [
            "confusion"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1002180052,
        "x": 0, "y": -4, "z": 4,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
        "cell": 1002180053,
        "x": 1, "y": -4, "z": 3,
        "name": "讓我看看你的本事！：招式後賦予物理／特殊增強(1)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 10218,
        "effect": {
          "id": 17049209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10218,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                },
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800102744,
        "x": -4, "y": 2, "z": 2,
        "name": "世界第一認真之尖石攻擊：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 62200,
        "value": 30
      },
      {
        "cell": 1800102745,
        "x": -4, "y": 1, "z": 3,
        "name": "世界第一認真之尖石攻擊：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 62200,
        "value": 30
      },
      {
        "cell": 1800102746,
        "x": -4, "y": 0, "z": 4,
        "name": "世界第一認真之尖石攻擊：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 62200,
        "value": 30
      }
    ],
    "luckyExclusive": [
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
        "notes": "塔專用潛能餅乾（itemId 540000000324，PotentialLot 707004 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000324，PotentialLot 707004 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000324，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "role／exRole／rarity 以 PoMaTools 為準（體系 strikeP、EX 體系 tech、★5）；Trainer 表 role 0，舊拍組的 Trainer 表沒有 EX 體系欄位。PoMaTools 標示有 EX 立繪（EX 與首次推出同日），立繪不影響計算。",
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2021-09-18 取自 PoMaTools 的 _startDate（UTC，2021-09-18T06:00:00Z）。石盤共 57 格，最後 3 格（cell 1800102744–1800102746，拍組招式威力 +30）是後來追加的擴充石盤（PoMaTools extendGridDate 2025-05-20）。",
      "超級進化：拍組招式「世界第一認真之尖石攻擊」讓化石翼龍超級進化，引擎在第一次拍組招式之前套用 megaScale（MonsterVariation form 1：攻擊、特攻 ×1.2，其餘 ×1）；超級進化後「上場時」類的石盤（上場時擊中要害率提升１）會再觸發一次，「首次上場時」類不會。",
      "超級進化後的招式：第 2 招要害攻擊Ｇ＋ → 捨身衝撞（MonsterVariation form 1 的 move2Id 38）。引擎沒有逐格換招，要害攻擊Ｇ＋用 requires（notMega）、捨身衝撞用 requires（mega）區分；超級進化後多了被動「反衝傷害無效９」（13070101），不影響輸出，未模擬。",
      "被動「岩石屬性替換」常駐生效：破壞光線、捨身衝撞（遊戲資料屬性為一般）已直接編成岩石屬性，所以會吃到岩石屬性的本屬性加成和屬性相剋；引擎沒有屬性替換機制，因為這是固定生效，這樣編碼等價。",
      "「讓我看看你的本事！」：提高自己的攻擊、特攻 3 階，降低自己的防禦、特防 1 階；超級進化後再提高速度 3 階（編成 if mega 的追加效果）。",
      "原始之力「有１０％的機率會提高自己的攻擊、防禦、特攻、特防和速度１階段」編成 5 個能力提升，共用一次 10% 的判定（sameRoll；有機率的追加效果，預設當作沒發生）；石盤「原始之力：提升機率↑1」依官方效果資料編成 ×２（10% → 20%）。",
      "被動「攻擊時下次不消耗計量槽２」（30%）、石盤「招式後招式計量槽增加３」（40%）、「招式後計數加速１」（20%）、「招式後招式次數回復２」（30%）等機率效果依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具的石盤依規則用 afterTrainer 加 moveId。",
      "未編碼（只影響我方受到的傷害／HP／生存，不影響輸出）：無傷上場時挺住、首次拍組招式後挺住Ｇ、沙暴無效、反衝傷害無效９。「沙暴時招式計量槽加速２」依引擎的 gaugeAccel 編碼，「異常／畏縮／混亂無效」「全種類下降無效」「解除妨害狀態」用 immune／statImmune／cureFirst 表示。",
      "各種威力提升百分比（擊中要害時 +10%、沙暴時 +10%、效果絕佳時 +20%）依官方效果資料。「依攻擊升幅拍組招式↑」依官方效果資料 16010601 逐階計算。",
      "專屬幸運技能（塔專用潛能餅乾，itemId 540000000324，PotentialLot 707004）三選一：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２。",
      "沒有極巨化或太晶化資料（PoMaTools features 的 dynamax、tera 都是 false）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
