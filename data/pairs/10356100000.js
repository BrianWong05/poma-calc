/* 美極套裝丹瑜＆桃歹郎 — 來源：brybry 遊戲資料表（trainerId 10356100000，初登場 v2.64.0） */
(function (root) {
  const PAIR = {
    "id": "10356100000",
    "releaseDate": "2025-12-27",
    "name": "美極套裝丹瑜＆桃歹郎",
    "short": "美極套裝丹瑜",
    "mon": "桃歹郎",
    "type": "poison",
    "weak": "psychic",
    "role": "strikeS",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "sprint",
    "tags": [
      "毒",
      "帕底亞",
      "勁敵",
      "美極套裝",
      "藍莓學園"
    ],
    "themeSkills": [
      {
        "tag": "毒",
        "atk": 30,
        "type": "poison"
      },
      {
        "tag": "帕底亞",
        "atk": 8
      },
      {
        "tag": "勁敵",
        "atk": 8
      },
      {
        "tag": "美極套裝",
        "atk": 9
      },
      {
        "tag": "藍莓學園",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        106,
        185,
        260,
        557,
        621,
        685,
        877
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
        15,
        37,
        58,
        135,
        151,
        167,
        215
      ],
      "spa": [
        17,
        73,
        127,
        336,
        380,
        424,
        556
      ],
      "spd": [
        8,
        27,
        45,
        111,
        127,
        143,
        191
      ],
      "spe": [
        7,
        47,
        86,
        240,
        272,
        304,
        400
      ]
    },
    "moves": [
      {
        "id": 919,
        "name": "邪毒鎖鏈",
        "desc": "有５０％的機率會讓對手陷入劇毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 200,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic",
            "chance": 0.5
          }
        ]
      },
      {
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
        "onUse": [
          {
            "op": "gauge",
            "n": 3
          }
        ]
      },
      {
        "id": 6164,
        "name": "邪毒鎖鏈・蝕",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。讓對手陷入劇毒狀態。讓對手陷入混亂狀態。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "poison",
        "cat": "spec",
        "power": 400,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic",
            "chance": 1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 1
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式"
      },
      {
        "id": 13562,
        "name": "打得你落花流水！",
        "desc": "自己發動拍組招式所需的行動數會減少２次。提高自己的特攻６階段。提高自己的下次特殊招式威力增強２階段。",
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
            "n": -2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6,
            "chance": 1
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
    "sync": {
      "id": 118300,
      "name": "讓你認清誰上誰下之邪毒鎖鏈",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "poison",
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
        "id": 28040501,
        "name": "夯到不行的北上潮女",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）我方場地變成帕底亞鬥陣（特殊）的瞬間在場上時，會延長帕底亞鬥陣（特殊）的持續時間。",
        "extends": [
          {
            "field": "circle",
            "key": "paldea_spec",
            "sec": 30
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "帕底亞",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 99035801,
        "name": "一口氣解決吧！",
        "desc": "我方隊伍使出拍組招式後，會減少自己的「招式計量槽填充」的使用次數１次並發揮下列所有效果。讓我方場地變成帕底亞鬥陣（特殊）。提高自己的下次特殊招式威力增強３階段。幫自己增加６條招式計量槽。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "spendUse",
                "moveId": 19100,
                "effects": [
                  {
                    "op": "circle",
                    "key": "paldea_spec",
                    "name": "帕底亞鬥陣（特殊）",
                    "cat": "spec",
                    "tag": "帕底亞"
                  },
                  {
                    "op": "upNext",
                    "n": 3,
                    "cat": "spec",
                    "who": "self"
                  },
                  {
                    "op": "gauge",
                    "n": 6
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": 99035901,
        "name": "要害在哪啊！",
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。我方隊伍使出拍組招式後，會幫自己的同步招式的使用次數回復１次。",
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 6164,
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 99036001,
        "name": "是吃錯藥了嗎？",
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會降低對手的特防２階段。當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會提高自己的下次拍組招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "hitTargetIf": {
              "k": "targetConfused"
            },
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -2
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "poison"
            },
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1035610000,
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
        "cell": 1035610001,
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
        "cell": 1035610002,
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
        "cell": 1035610003,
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
        "cell": 1035610004,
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
        "cell": 1035610005,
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
        "cell": 1035610006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後變成劇毒領域＆劇毒領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "poison",
              "sec": 30
            }
          ],
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "poison",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將領域變成劇毒領域。（劇毒領域會提高毒屬性的攻擊的威力。）領域變成劇毒領域的瞬間在場上時，會延長劇毒領域的持續時間。"
      },
      {
        "cell": 1035610007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "moveId": 6164,
        "kind": "passive",
        "name": "邪毒鎖鏈・蝕：攻擊時賦予畏縮９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 6164,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1035610008,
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
        "cell": 1035610009,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1035610010,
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
        "cell": 1035610011,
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
        "cell": 1035610012,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 919,
        "value": 2,
        "name": "邪毒鎖鏈：威力+2"
      },
      {
        "cell": 1035610013,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 919,
        "value": 2,
        "name": "邪毒鎖鏈：威力+2"
      },
      {
        "cell": 1035610014,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 919,
        "value": 2,
        "name": "邪毒鎖鏈：威力+2"
      },
      {
        "cell": 1035610015,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊中毒中的對手時ＨＰ回復９",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1035610016,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1035610017,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊混亂中的對手時計量槽↑９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "confusion"
              },
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1035610018,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊中毒中的對手時計量槽↑９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "poison"
              },
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1035610019,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1035610020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1035610021,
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
        "cell": 1035610022,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1035610023,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6164,
        "value": 2,
        "name": "邪毒鎖鏈・蝕：威力+2"
      },
      {
        "cell": 1035610024,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6164,
        "value": 2,
        "name": "邪毒鎖鏈・蝕：威力+2"
      },
      {
        "cell": 1035610025,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次拍組招式後下次效果絕佳威力提升",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1035610026,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 13562,
        "kind": "passive",
        "name": "打得你落花流水！：招式後附帶回復９",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1035610027,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "moveId": 13562,
        "kind": "passive",
        "name": "打得你落花流水！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13562,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13562,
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
        "cell": 1035610028,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手混亂時拍組招式↑９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatusKind",
                "kind": "confusion"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1035610029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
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
        "cell": 1035610030,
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
        "cell": 1035610031,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1035610032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6164,
        "value": 2,
        "name": "邪毒鎖鏈・蝕：威力+2"
      },
      {
        "cell": 1035610033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6164,
        "value": 2,
        "name": "邪毒鎖鏈・蝕：威力+2"
      },
      {
        "cell": 1035610034,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 6164,
        "kind": "passive",
        "name": "邪毒鎖鏈・蝕：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6164,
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
        "cell": 1035610035,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6164,
        "value": 2,
        "name": "邪毒鎖鏈・蝕：威力+2"
      },
      {
        "cell": 1035610036,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊混亂中的對手時能力下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetConfused"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1035610037,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時場地變成帕底亞鬥陣（特殊）",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "circle",
                  "key": "paldea_spec",
                  "name": "帕底亞鬥陣（特殊）",
                  "cat": "spec",
                  "tag": "帕底亞"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成帕底亞鬥陣（特殊）。"
      },
      {
        "cell": 1035610038,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後下次傷害防禦",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1035610039,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1035610040,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "中毒無效",
        "effect": {
          "immune": [
            "poison",
            "toxic"
          ]
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1035610041,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 919,
        "value": 2,
        "name": "邪毒鎖鏈：威力+2"
      },
      {
        "cell": 1035610042,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 919,
        "value": 2,
        "name": "邪毒鎖鏈：威力+2"
      },
      {
        "cell": 1035610043,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 919,
        "kind": "passive",
        "name": "邪毒鎖鏈：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 919,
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
        "cell": 1035610044,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1035610045,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "moveId": 19100,
        "kind": "passive",
        "name": "招式計量槽填充：招式後招式次數回復２",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1035610046,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊中毒中的對手時賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "poison"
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
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1035610047,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後訓練家招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13562,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "moveId": 19100,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      },
      {
        "cell": 1035610048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 118300,
        "value": 25,
        "name": "讓你認清誰上誰下之邪毒鎖鏈：威力+25"
      },
      {
        "cell": 1035610049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 118300,
        "value": 25,
        "name": "讓你認清誰上誰下之邪毒鎖鏈：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 18110409,
        "name": "攻擊中毒中的對手時能力下降９",
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力１階段。",
        "key": "arcLucky18110409",
        "triggers": [
          {
            "on": "afterAttackHit",
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "poison"
            },
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": -1
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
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
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
