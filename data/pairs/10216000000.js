/* 水京＆水君 — 來源：brybry 遊戲資料表（trainerId 10216000000，2026-12-14 取得，首次推出 2023-06-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10216000000",
    "releaseDate": "2023-06-15",
    "name": "水京＆水君",
    "short": "水京",
    "mon": "水君",
    "type": "water",
    "weak": "electric",
    "role": "strikeS",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "水",
      "城都",
      "披風",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "水", "type": "water", "atk": 30},
      {"tag": "城都", "atk": 8},
      {"tag": "披風", "atk": 9},
      {"tag": "鬥志昂揚", "atk": 9}
    ],
    "stats": {
      "hp": [
        108,
        187,
        262,
        559,
        623,
        687,
        879
      ],
      "atk": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "def": [
        16,
        35,
        53,
        119,
        135,
        151,
        199
      ],
      "spa": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "spd": [
        16,
        35,
        53,
        119,
        135,
        151,
        199
      ],
      "spe": [
        14,
        58,
        100,
        265,
        301,
        337,
        445
      ]
    },
    "moves": [
      {
        "id": 250,
        "name": "潮旋",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 38,
        "acc": 85,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap"
          }
        ]
      },
      {
        "id": 59,
        "name": "暴風雪",
        "desc": "當天氣為冰雹時，攻擊必定會命中。有１０％的機率會讓對手陷入冰凍狀態。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 126,
        "acc": 70,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 0.1
          }
        ],
        "notes": "10% 冰凍，依「有機率的追加效果」設定（預設當作沒發生）；石盤「異常機率提升２」見該格 notes。「當天氣為冰雹時，攻擊必定會命中」：這組的被動「必中化」讓所有招式必中，所以命中率 70 在這組實際不會落空。"
      },
      {
        "id": 6021,
        "name": "清淨之衝浪",
        "desc": "【開放條件】自己使出２次招式時【封印條件】無有２０％的機率會讓對手陷入畏縮狀態。即使對象為複數，招式的威力與追加效果的成功率也不會降低。",
        "group": "buddy",
        "type": "water",
        "cat": "spec",
        "power": 160,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "requires": {
          "k": "ownMoves",
          "n": 2
        },
        "requiresLabel": "自己使出２次招式時",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
          }
        ],
        "notes": "20% 畏縮依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 12160,
        "name": "我會繼續追求！",
        "desc": "提高自己的特攻６階段。提高自己的擊中要害率３階段。讓我方全體拍組變成異常狀態妨害賦予無效狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 3,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "「讓我方全體拍組變成異常狀態妨害賦予無效狀態」：引擎沒有這個狀態，未編碼。"
      }
    ],
    "sync": {
      "id": 95400,
      "name": "威風奔馳之水炮",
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
        "id": 12021909,
        "name": "命中時招式計量槽增加９",
        "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "這組的寶可夢招式都不是連續攻擊，所以只算每次命中 +1 條。"
      },
      {
        "id": 13030101,
        "name": "必中化",
        "desc": "招式必定會命中。",
        "sureHit": true
      },
      {
        "id": 13019105,
        "name": "對手束縛時寶可夢招式及拍組招式↑５",
        "desc": "當對手陷入束縛狀態時，會提高自己的招式和拍組招式的威力。",
        "power": [
          {
            "scope": "moveAndSync",
            "value": 0.5,
            "cond": {
              "k": "targetStatusKind",
              "kind": "trap"
            }
          }
        ],
        "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
      }
    ],
    "saPassive": {
      "id": 32013201,
      "name": "追尋著奔馳北風的人",
      "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。首次使出拍組招式時，會將天氣變成下雨。在寶可夢首次使出招式時，會提高自己的下次特殊招式威力增強２階段。",
      "triggers": [
        {
          "on": "afterTrainer",
          "firstForTrigger": true,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            }
          ]
        },
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "weather",
              "key": "rain",
              "ex": false
            }
          ]
        },
        {
          "on": "afterMove",
          "firstForTrigger": true,
          "do": [
            {
              "op": "upNext",
              "who": "self",
              "cat": "spec",
              "n": 2
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15013601 首次訓練家招式後計數加速１（afterTrainer＋firstForTrigger，比照 10136000003）、19021201 首次拍組招式後變成下雨、17075102 寶可夢首次出招後特殊增強２（afterMove＋firstForTrigger）。"
    },
    "grid": [
      {
        "cell": 1021600000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1021600001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1021600002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1021600003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1021600004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1021600005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1021600006,
        "x": 0, "y": 2, "z": -2,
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
        "cell": 1021600007,
        "x": 0, "y": 4, "z": -4,
        "name": "首次ＨＰ減半時下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17045001,
          "notes": "首次 HP 剩下一半以下時變成下次傷害防禦狀態：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1021600008,
        "x": -1, "y": 4, "z": -3,
        "name": "效果絕佳時下次不消耗計量槽４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17046004,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "superEffective",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當招式的效果絕佳時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1021600009,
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
        "cell": 1021600010,
        "x": 0, "y": -4, "z": 4,
        "name": "攻擊時賦予束縛４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17061704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1021600011,
        "x": 1, "y": -4, "z": 3,
        "name": "攻擊妨害狀態對手時攻擊特攻↓９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18098609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetInterference"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛（targetInterference）且攻擊成功時，降低命中對象的攻擊和特攻各 1 階（比照 10257400000）；招式自己造成的束縛會在 afterAttackHit 之前先生效，所以算成立。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1021600012,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1021600013,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1021600014,
        "x": 3, "y": 1, "z": -4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1021600015,
        "x": 1, "y": 2, "z": -3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1021600016,
        "x": 2, "y": 2, "z": -4,
        "name": "潮旋：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1021600017,
        "x": 3, "y": 2, "z": -5,
        "name": "潮旋：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1021600018,
        "x": 1, "y": 3, "z": -4,
        "name": "潮旋：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 250,
        "value": 4
      },
      {
        "cell": 1021600019,
        "x": 2, "y": 3, "z": -5,
        "name": "潮旋：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 250,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 250,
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
        "cell": 1021600020,
        "x": 3, "y": 3, "z": -6,
        "name": "上場時下次計量槽消耗０",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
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
        "cell": 1021600021,
        "x": 1, "y": 4, "z": -5,
        "name": "天氣變化時寶可夢招式及拍組招式↑３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13016303,
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.3,
              "cond": {
                "k": "weather"
              }
            }
          ],
          "notes": "「只有在天氣變化時」：依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間（cond weather，不限種類）；等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "只有在天氣變化時，會提高招式的威力。只有在天氣變化時，會提高拍組招式的威力。"
      },
      {
        "cell": 1021600022,
        "x": 2, "y": 4, "z": -6,
        "name": "我會繼續追求！：招式後計數加速９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12160,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12160,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1021600023,
        "x": -1, "y": -1, "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1021600024,
        "x": -2, "y": -1, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1021600025,
        "x": -3, "y": -1, "z": 4,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1021600026,
        "x": -1, "y": -2, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1021600027,
        "x": -2, "y": -2, "z": 4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1021600028,
        "x": -3, "y": -2, "z": 5,
        "name": "清淨之衝浪：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6021,
        "value": 3
      },
      {
        "cell": 1021600029,
        "x": -1, "y": -3, "z": 4,
        "name": "清淨之衝浪：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6021,
        "value": 3
      },
      {
        "cell": 1021600030,
        "x": -2, "y": -3, "z": 5,
        "name": "清淨之衝浪：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6021,
        "value": 3
      },
      {
        "cell": 1021600031,
        "x": -3, "y": -3, "z": 6,
        "name": "打倒對手時下次效果絕佳威力提升",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
        "cell": 1021600032,
        "x": -1, "y": -4, "z": 5,
        "name": "對手束縛時拍組招式↑５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16015005,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1021600033,
        "x": -2, "y": -4, "z": 6,
        "name": "拍組招式後賦予特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17048609,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1021600034,
        "x": 2, "y": -1, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1021600035,
        "x": 3, "y": -2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1021600036,
        "x": 2, "y": -2, "z": 0,
        "name": "暴風雪：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 59,
        "value": 3
      },
      {
        "cell": 1021600037,
        "x": 1, "y": -2, "z": 1,
        "name": "暴風雪：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 59,
        "value": 3
      },
      {
        "cell": 1021600038,
        "x": 3, "y": -3, "z": 0,
        "name": "打倒對手時場地招式計量槽加速９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 19025409,
          "triggers": [
            {
              "on": "afterKO",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ],
          "notes": "「使出招式打倒對手時」以 afterKO 觸發（這次行動打倒至少一個對手）；拍組招式、拍組極巨化招式打倒的不算：遊戲資料的條件是招式（u4=67 u8=2；拍組招式是 u8=3，拍組極巨化招式是 u8=4）。"
        },
        "encoded": true,
        "desc": "使出招式打倒對手時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1021600039,
        "x": 2, "y": -3, "z": 1,
        "name": "暴風雪：效果絕佳時威力提升５",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 59,
        "effect": {
          "id": 13010405,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "superEffective",
              "moveId": 59
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1021600040,
        "x": 1, "y": -3, "z": 2,
        "name": "暴風雪：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 59,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 59,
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
        "cell": 1021600041,
        "x": 3, "y": -4, "z": 1,
        "name": "拍組招式瞄準要害１",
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
        "cell": 1021600042,
        "x": 2, "y": -4, "z": 2,
        "name": "對手束縛時威力提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012803,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1021600043,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1021600044,
        "x": -3, "y": 2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1021600045,
        "x": -2, "y": 2, "z": 0,
        "name": "暴風雪：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 59,
        "value": 3
      },
      {
        "cell": 1021600046,
        "x": -1, "y": 2, "z": -1,
        "name": "暴風雪：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 59,
        "value": 3
      },
      {
        "cell": 1021600047,
        "x": -3, "y": 3, "z": 0,
        "name": "天氣變化時招式計量槽加速２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011102,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather"
              }
            }
          ],
          "notes": "「只有在天氣變化時，招式計量槽會累積得較快」：依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間（cond weather）；依引擎的 gaugeAccel（Σ N × 25% ÷ 我方拍組數）。"
        },
        "encoded": true,
        "desc": "只有在天氣變化時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1021600048,
        "x": -2, "y": 3, "z": -1,
        "name": "暴風雪：異常機率提升２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 59,
        "effect": {
          "id": 22010102,
          "statusChanceMultiplier": 3,
          "statusFamily": "abnormal",
          "notes": "異常機率提升２：資料表沒有給倍率，沿用本專案的「階級＋1」約定（２階 ×３），暴風雪的冰凍 10% 變 30%；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1021600049,
        "x": -1, "y": 3, "z": -2,
        "name": "我會繼續追求！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12160,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12160,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12160,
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
        "cell": 1021600050,
        "x": -3, "y": 4, "z": -1,
        "name": "拍組招式後下次效果絕佳威力提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17048509,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1021600051,
        "x": -2, "y": 4, "z": -2,
        "name": "依特攻升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014401,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅拍組招式↑」既有的編碼（比照 10112100000）：每提高 1 階特攻，拍組招式威力 +16.7%，最多 +100%（特攻 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1021600052,
        "x": 0, "y": 3, "z": -3,
        "name": "威風奔馳之水炮：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 95400,
        "value": 25
      },
      {
        "cell": 1021600053,
        "x": 0, "y": -3, "z": 3,
        "name": "威風奔馳之水炮：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 95400,
        "value": 25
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
        "notes": "塔專用潛能餅乾（itemId 540000000423，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000423，PotentialLot 707004 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000423，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-06-15 核對 PoMaTools 的 _startDate（2023-06-15T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeS、EX 體系 tech（2024-05-20 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。沒有極巨化、超級進化或太晶化資料（PoMaTools features 的 dynamax、megaEvolution、tera 都是 false），max 為 null。",
      "水君是閃光（色違）造型的水君（MonsterBase 21024500，isShiny），名稱照 monster_name 表（monsterNameId 20024500）是「水君」；訓練家名取自 trainer_name 表（ch0216）。形態沒有影響計算。",
      "清淨之衝浪的 20% 畏縮依「有機率的追加效果」設定（預設當作沒發生）。",
      "我會繼續追求！：特攻 +6、擊中要害率 +3 照編；「讓我方全體拍組變成異常狀態妨害賦予無效狀態」引擎沒有這個狀態，未編碼。",
      "被動「必中化」讓所有招式必中，暴風雪「當天氣為冰雹時必中」因此不另編；「對手束縛時寶可夢招式及拍組招式↑５」依通用規則（等級 5 × 10% = +50%，遊戲資料沒有倍率數字）以對手束縛（targetStatusKind trap）為條件；「命中時招式計量槽增加９」這組的寶可夢招式都不是連續攻擊，所以每次命中 +1 條。",
      "超覺醒被動「追尋著奔馳北風的人」（TrainerSpecialAwaking 32013201，超覺醒 5 解鎖）：首次訓練家招式後計數加速１、首次拍組招式後變成下雨、寶可夢首次出招後特殊增強２。",
      "石盤「天氣變化時…」依官方日文「天気が変化しているときだけ」指有任一天氣生效的期間；「對手束縛時威力提升３」「對手束縛時拍組招式↑５」依通用規則等級 × 10%；「依特攻升幅拍組招式↑」沿用引擎既有編碼（每階 +16.7%、最多 +100%）；「異常機率提升２」依「階級＋1」約定編成 ×３（暴風雪冰凍 10% 變 30%），是推測。",
      "石盤有機率的效果（攻擊時賦予束縛 50%、效果絕佳時下次不消耗計量槽 50%、招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%、暴風雪冰凍 10%）依「有機率的追加效果」設定（預設當作沒發生）；「使出招式打倒對手時…」用 afterKO；訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "未編碼：「首次ＨＰ減半時下次傷害防禦」只影響我方受到的傷害。「畏縮無效」用引擎的 immune、「解除異常狀態」用 cureFirst 表示。",
      "專屬幸運技能（塔專用潛能餅乾，itemId 540000000423，PotentialLot 707004）三選一：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２，數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
