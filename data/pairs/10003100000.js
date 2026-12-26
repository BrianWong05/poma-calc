/* 美極套裝卡魯穆＆妖火紅狐 — 來源：brybry 遊戲資料表（trainerId 10003100000，初登場 v2.75.0） */
(function (root) {
  const PAIR = {
    "id": "10003100000",
    "releaseDate": "2026-11-30",
    "name": "美極套裝卡魯穆＆妖火紅狐",
    "short": "美極套裝卡魯穆",
    "mon": "妖火紅狐",
    "type": "psychic",
    "weak": "water",
    "role": "strikeS",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "tech",
    "tags": [
      "超能力",
      "卡洛斯",
      "主角",
      "美極套裝",
      "披風"
    ],
    "themeSkills": [
      {
        "tag": "超能力",
        "atk": 30,
        "type": "psychic"
      },
      {
        "tag": "卡洛斯",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "美極套裝",
        "atk": 9
      },
      {
        "tag": "披風",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        108,
        183,
        255,
        541,
        601,
        661,
        841
      ],
      "atk": [
        16,
        44,
        71,
        170,
        190,
        210,
        270
      ],
      "def": [
        15,
        34,
        52,
        118,
        134,
        150,
        198
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        15,
        34,
        52,
        118,
        134,
        150,
        198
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
    "moves": [
      {
        "id": 6246,
        "name": "幻象光線・幻狐",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】無降低對手的特防２階段。讓對手陷入混亂狀態。",
        "group": "buddy",
        "type": "psychic",
        "cat": "spec",
        "power": 320,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 1
          }
        ],
        "opensOnceStatRaised": "spa"
      },
      {
        "id": 261,
        "name": "鬼火",
        "desc": "讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 1
          }
        ]
      },
      {
        "id": 6247,
        "name": "精神強念・魔焰",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無當對手陷入灼傷狀態時，威力會提高。當對手陷入混亂狀態時，威力會提高。降低對手的特防１階段。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "psychic",
        "cat": "spec",
        "power": 350,
        "acc": 100,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式",
        "powerByTargetStatus": {
          "burn": 0.25,
          "confusion": 0.25
        }
      },
      {
        "id": 10031,
        "name": "我想贏過你！",
        "desc": "將場地變成精神場地。讓自己變成挺住狀態。當妖火紅狐已經變成超級妖火紅狐時，還會再提高自己的下次拍組招式威力增強４階段。",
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
            "op": "terrain",
            "type": "psychic",
            "ex": false
          },
          {
            "op": "upNext",
            "n": 4,
            "cat": "sync",
            "who": "self",
            "if": {
              "k": "mega"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 65900,
      "name": "靈活運用牽絆之力之精神強念",
      "desc": "變成超級妖火紅狐直到對戰結束。",
      "group": "sync",
      "type": "psychic",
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
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 28041801,
        "name": "卡洛斯的並駕齊驅的熱忱",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "卡洛斯",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 99052501,
        "name": "沉著冷靜地燃起的競爭心",
        "desc": "上場時，將會發揮下列所有效果。讓發動拍組招式所需的行動數減少３次。提高自己的特攻６階段。讓對手全體拍組陷入特殊招式爆擊狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -3
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
              },
              {
                "op": "break",
                "who": "opps",
                "cat": "spec"
              }
            ]
          }
        ]
      },
      {
        "id": 99052601,
        "name": "自由自在的迷惑火焰",
        "desc": "使出變化招式讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。當對手陷入灼傷狀態且我方使出招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 261,
            "if": {
              "k": "inflictedOnTarget",
              "kind": "burn"
            },
            "do": [
              {
                "op": "status",
                "who": "opps",
                "kind": "burn"
              }
            ]
          },
          {
            "on": "teamAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "burn"
            },
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "鬼火成功讓目標新陷入灼傷時，才向其他對手擴散。"
      },
      {
        "id": 13061509,
        "name": "隊伍使出拍組招式後同步招式次數回復９",
        "desc": "我方隊伍使出拍組招式後，會幫自己的同步招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 6247,
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000310000,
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
        "cell": 1000310001,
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
        "cell": 1000310002,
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
        "cell": 1000310003,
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
        "cell": 1000310004,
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
        "cell": 1000310005,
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
        "cell": 1000310006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次使出拍組招式時威力３倍",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 2,
              "cond": "firstUse"
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓拍組招式的威力變成３倍。"
      },
      {
        "cell": 1000310007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "必中化＆寶可夢首次使出變化招式時變成精神場地＆精神場地時間延長３",
        "effect": {
          "sureHit": true,
          "extends": [
            {
              "field": "terrain",
              "key": "psychic",
              "sec": 30
            }
          ],
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "terrain",
                  "type": "psychic",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式必定會命中。在寶可夢首次使出變化招式時，會將場地變成精神場地。場地變成精神場地的瞬間在場上時，會延長精神場地的持續時間。"
      },
      {
        "cell": 1000310008,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 2,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 65900,
        "value": 30,
        "name": "靈活運用牽絆之力之精神強念：威力+30"
      },
      {
        "cell": 1000310009,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 65900,
        "value": 30,
        "name": "靈活運用牽絆之力之精神強念：威力+30"
      },
      {
        "cell": 1000310010,
        "energy": 0,
        "orbs": 5,
        "x": -4,
        "y": 0,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 65900,
        "value": 30,
        "name": "靈活運用牽絆之力之精神強念：威力+30"
      },
      {
        "cell": 1000310011,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000310012,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1000310013,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1000310014,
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
        "cell": 1000310015,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6246,
        "value": 2,
        "name": "幻象光線・幻狐：威力+2"
      },
      {
        "cell": 1000310016,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6246,
        "value": 2,
        "name": "幻象光線・幻狐：威力+2"
      },
      {
        "cell": 1000310017,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6246,
        "value": 2,
        "name": "幻象光線・幻狐：威力+2"
      },
      {
        "cell": 1000310018,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1000310019,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1000310020,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1000310021,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊灼傷中的對手時攻擊２↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "burn"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的攻擊２階段。"
      },
      {
        "cell": 1000310022,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1000310023,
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
        "cell": 1000310024,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000310025,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1000310026,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6247,
        "value": 2,
        "name": "精神強念・魔焰：威力+2"
      },
      {
        "cell": 1000310027,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6247,
        "value": 2,
        "name": "精神強念・魔焰：威力+2"
      },
      {
        "cell": 1000310028,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6247,
        "value": 2,
        "name": "精神強念・魔焰：威力+2"
      },
      {
        "cell": 1000310029,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 261,
        "value": 10,
        "name": "鬼火：命中率+10"
      },
      {
        "cell": 1000310030,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "moveId": 261,
        "kind": "passive",
        "name": "鬼火：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 261,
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
        "cell": 1000310031,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手灼傷時拍組招式↑９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1000310032,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "隊伍使出拍組招式後賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "teamSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "我方隊伍使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1000310033,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1000310034,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1000310035,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6247,
        "value": 2,
        "name": "精神強念・魔焰：威力+2"
      },
      {
        "cell": 1000310036,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6247,
        "value": 2,
        "name": "精神強念・魔焰：威力+2"
      },
      {
        "cell": 1000310037,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 6247,
        "kind": "passive",
        "name": "精神強念・魔焰：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6247,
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
        "cell": 1000310038,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "無傷上場時附帶回復",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1000310039,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "moveId": 10031,
        "kind": "passive",
        "name": "我想贏過你！：訓練家出招後下次效果絕佳威力提升９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10031,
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
        "desc": "在訓練家使出招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1000310040,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "擊中要害無效",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1000310041,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "寶可夢使出變化招式時賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1000310042,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1000310043,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
        "z": 1,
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
        "cell": 1000310044,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6246,
        "value": 2,
        "name": "幻象光線・幻狐：威力+2"
      },
      {
        "cell": 1000310045,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6246,
        "value": 2,
        "name": "幻象光線・幻狐：威力+2"
      },
      {
        "cell": 1000310046,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 6246,
        "kind": "passive",
        "name": "幻象光線・幻狐：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6246,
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
        "cell": 1000310047,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 10031,
        "kind": "passive",
        "name": "我想贏過你！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10031,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10031,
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
        "cell": 1000310048,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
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
        "cell": 1000310049,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊混亂中的對手時特攻２↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "confusion"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會降低對手的特攻２階段。"
      },
      {
        "cell": 1000310050,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後變成精神場地",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "terrain",
                  "type": "psychic",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將場地變成精神場地。"
      },
      {
        "cell": 1000310051,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65900,
        "value": 25,
        "name": "靈活運用牽絆之力之精神強念：威力+25"
      },
      {
        "cell": 1000310052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65900,
        "value": 25,
        "name": "靈活運用牽絆之力之精神強念：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 17074001,
        "name": "上場時特殊增強１",
        "desc": "上場時，會提高自己的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17074001"
      },
      {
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
        "key": "arcLucky13010405"
      },
      {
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
        "key": "arcLucky17047302"
      }
    ],
    "megaScale": {
      "atk": 100,
      "def": 100,
      "spa": 120,
      "spd": 100,
      "spe": 120
    },
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
