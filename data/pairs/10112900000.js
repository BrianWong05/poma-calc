/* 阿爾套裝阿響＆洛奇亞 — 來源：brybry 遊戲資料表（trainerId 10112900000，初登場 v2.58.0） */
(function (root) {
  const PAIR = {
    "id": "10112900000",
    "releaseDate": "2025-07-17",
    "name": "阿爾套裝阿響＆洛奇亞",
    "short": "阿爾套裝阿響",
    "mon": "洛奇亞",
    "type": "flying",
    "weak": "rock",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "field",
    "tags": [
      "飛行",
      "城都",
      "主角",
      "阿爾套裝",
      "寶可全能競技賽"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "hp": 24,
        "atk": 24,
        "type": "flying"
      },
      {
        "tag": "城都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "阿爾套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "寶可全能競技賽",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        106,
        184,
        259,
        556,
        620,
        684,
        876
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
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spa": [
        14,
        67,
        118,
        316,
        360,
        404,
        536
      ],
      "spd": [
        16,
        43,
        67,
        166,
        186,
        206,
        266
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
    "moves": [
      {
        "id": 177,
        "name": "氣旋攻擊",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 135,
        "acc": 95,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 86,
        "name": "電磁波",
        "desc": "讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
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
            "kind": "paralysis",
            "chance": 1
          }
        ]
      },
      {
        "id": 6133,
        "name": "氣旋攻擊・聖海",
        "desc": "【開放條件】自己的下次拍組招式威力增強處於提高狀態時【封印條件】自己的下次拍組招式威力增強未處於提高狀態時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。當對手陷入異常狀態時，威力會變成１．５倍。讓對手陷入畏縮狀態。",
        "group": "buddy",
        "type": "flying",
        "cat": "spec",
        "power": 500,
        "acc": 0,
        "gauge": 4,
        "uses": 1,
        "target": "opp1",
        "alwaysCrit": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 1
          }
        ],
        "requires": {
          "k": "syncBoost"
        },
        "requiresLabel": "需要下次拍組招式威力增強",
        "powerIf": [
          {
            "cond": {
              "k": "targetAilment"
            },
            "mult": 1.5,
            "label": "對手陷入異常"
          }
        ]
      },
      {
        "id": 11122,
        "name": "展現靈魂的光輝！",
        "desc": "讓自己變成挺住狀態。自己的下次拍組招式威力增強提高得越多，自己發動拍組招式所需的行動數就減少得越多。最多可減少４次。",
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
            "scale": "syncBoost",
            "table": [1, 1, 1, 1, 2, 2, 2, 3, 3, 3, 4],
            "sign": -1
          }
        ]
      }
    ],
    "sync": {
      "id": 114900,
      "name": "銀河落九天的神招之氣旋攻擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "flying",
      "cat": "spec",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "oppAll",
      "noSpread": true
    },
    "max": null,
    "passives": [
      {
        "id": 29010701,
        "name": "藍天神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有飛行標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "飛行",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 29020701,
        "name": "藍天制裁",
        "desc": "首次上場時，會提高我方全體拍組的飛行屬性抵抗１階段。首次上場時，會降低對手全體拍組的飛行屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "flying",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "提高我方的屬性抵抗：不計算我方受到的傷害。"
      },
      {
        "id": 99027501,
        "name": "閃耀銀色光芒的靈魂",
        "desc": "首次使出招式攻擊成功時，會將領域變成ＥＸ藍天領域。（ＥＸ藍天領域會提高飛行屬性的攻擊的威力。）在寶可夢使出招式時，會提高自己的下次拍組招式威力增強２階段。使出招式攻擊成功時，會降低對手的特防３階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "zone",
                "type": "flying",
                "ex": true
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -3
              }
            ]
          },
          {
            "on": "afterMove",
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
      },
      {
        "id": 99027601,
        "name": "漩渦捲湧的暴風雨",
        "desc": "使出變化招式讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。在寶可夢首次使出變化招式時，會提高自己的特攻６階段。在寶可夢首次使出變化招式時，會提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 86,
            "if": {
              "k": "inflictedOnTarget",
              "kind": "paralysis"
            },
            "do": [
              {
                "op": "status",
                "who": "opps",
                "kind": "paralysis"
              }
            ]
          },
          {
            "on": "afterMove",
            "moveId": 86,
            "firstForTrigger": true,
            "do": [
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
            ]
          }
        ],
        "notes": "電磁波成功讓目標新陷入麻痺時，才向其他對手擴散。"
      },
      {
        "id": 99027701,
        "name": "翱翔深海的銀色翅膀",
        "desc": "當對手陷入異常狀態且我方使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力１階段。當對手陷入異常狀態且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "teamAttackHit",
            "hitTargetIf": {
              "k": "targetAilment"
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
          },
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetAilment"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「當對手陷入異常狀態且我方使出招式攻擊成功時」用 teamAttackHit（我方任一拍組的寶可夢招式攻擊命中）。「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。下次計量槽消耗０只在自己攻擊時（afterAttackHit）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800102798,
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
        "cell": 1800102799,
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
        "cell": 1800102800,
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
        "cell": 1800102801,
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
        "cell": 1800102802,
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
        "cell": 1800102803,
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
        "cell": 1800102804,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20,
        "name": "特攻+20"
      },
      {
        "cell": 1800102805,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 114900,
        "value": 50,
        "name": "銀河落九天的神招之氣旋攻擊：威力+50"
      },
      {
        "cell": 1800102806,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次拍組招式後同步招式回復１",
        "effect": {
          "restoreFirstBuddy": true
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。"
      },
      {
        "cell": 1800102807,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "藍天領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "flying",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成藍天領域的瞬間在場上時，會延長藍天領域的持續時間。"
      },
      {
        "cell": 1800102808,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800102809,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800102810,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800102811,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 177,
        "value": 2,
        "name": "氣旋攻擊：威力+2"
      },
      {
        "cell": 1800102812,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 177,
        "value": 2,
        "name": "氣旋攻擊：威力+2"
      },
      {
        "cell": 1800102813,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 177,
        "value": 2,
        "name": "氣旋攻擊：威力+2"
      },
      {
        "cell": 1800102814,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 2,
        "moveId": 177,
        "kind": "passive",
        "name": "氣旋攻擊：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 177,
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
        "cell": 1800102815,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 2,
        "z": -5,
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
        "cell": 1800102816,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "必中化",
        "effect": {
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1800102817,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時拍組招式增強４",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 4,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強４階段。"
      },
      {
        "cell": 1800102818,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800102819,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800102820,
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
        "cell": 1800102821,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6133,
        "value": 2,
        "name": "氣旋攻擊・聖海：威力+2"
      },
      {
        "cell": 1800102822,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6133,
        "value": 2,
        "name": "氣旋攻擊・聖海：威力+2"
      },
      {
        "cell": 1800102823,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6133,
        "value": 2,
        "name": "氣旋攻擊・聖海：威力+2"
      },
      {
        "cell": 1800102824,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊麻痺中的對手時速度下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1800102825,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "moveId": 86,
        "kind": "passive",
        "name": "電磁波：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 86,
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
        "cell": 1800102826,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時特殊增強Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800102827,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時下次傷害防禦",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在寶可夢首次使出變化招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1800102828,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800102829,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800102830,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800102831,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 177,
        "value": 2,
        "name": "氣旋攻擊：威力+2"
      },
      {
        "cell": 1800102832,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 177,
        "value": 2,
        "name": "氣旋攻擊：威力+2"
      },
      {
        "cell": 1800102833,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 177,
        "value": 5,
        "name": "氣旋攻擊：命中率+5"
      },
      {
        "cell": 1800102834,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "moveId": 86,
        "kind": "passive",
        "name": "電磁波：招式後下次效果絕佳威力提升９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 86,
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
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1800102835,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 86,
        "value": 10,
        "name": "電磁波：命中率+10"
      },
      {
        "cell": 1800102836,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手麻痺時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1800102837,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 3,
        "moveId": 177,
        "kind": "passive",
        "name": "氣旋攻擊：攻擊時賦予畏縮４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 177,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1800102838,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800102839,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 2,
        "z": -1,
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
        "cell": 1800102840,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800102841,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6133,
        "value": 2,
        "name": "氣旋攻擊・聖海：威力+2"
      },
      {
        "cell": 1800102842,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6133,
        "value": 2,
        "name": "氣旋攻擊・聖海：威力+2"
      },
      {
        "cell": 1800102843,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "moveId": 11122,
        "kind": "passive",
        "name": "展現靈魂的光輝！：招式後附帶回復９",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1800102844,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "藍天領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為藍天領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1800102845,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "藍天領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "flying"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為藍天領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1800102846,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後計數加速１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1800102847,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手麻痺時拍組招式↑９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1800102848,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 114900,
        "value": 25,
        "name": "銀河落九天的神招之氣旋攻擊：威力+25"
      },
      {
        "cell": 1800102849,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 114900,
        "value": 25,
        "name": "銀河落九天的神招之氣旋攻擊：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 13021102,
        "name": "藍天領域時攻擊招式威力↓２",
        "desc": "當領域為藍天領域時，會減輕受到招式攻擊時的傷害。",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "key": "arcLucky13021102"
      },
      {
        "id": 99046401,
        "name": "刮起狂風暴雨的海神",
        "desc": "自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）擊中對手要害時，會提高當下該攻擊的威力。上場時，會讓自己變成下次計量槽消耗０狀態。",
        "power": [
          {
            "scope": "move",
            "perSyncBuff": 0.1,
            "cap": 0.5
          },
          {
            "scope": "all",
            "value": 0.2,
            "cond": "crit"
          }
        ],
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
        ],
        "key": "arcLucky99046401"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "sync",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
