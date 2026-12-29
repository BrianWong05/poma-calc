/* 杜若＆鋁鋼橋龍 — 來源：brybry 遊戲資料表（trainerId 10360000000，初登場 v2.68.0） */
(function (root) {
  const PAIR = {
    "id": "10360000000",
    "releaseDate": "2026-04-29",
    "name": "杜若＆鋁鋼橋龍",
    "short": "杜若",
    "mon": "鋁鋼橋龍",
    "type": "dragon",
    "weak": "ice",
    "role": "tech",
    "exRole": "strikeS",
    "rarity": 5,
    "category": "pokefairEx",
    "tags": [
      "龍",
      "帕底亞",
      "四天王",
      "我行我素",
      "藍莓學園"
    ],
    "themeSkills": [
      {
        "tag": "龍",
        "hp": 24,
        "atk": 24,
        "type": "dragon"
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "四天王",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "我行我素",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "藍莓學園",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        104,
        181,
        253,
        539,
        603,
        667,
        859
      ],
      "atk": [
        15,
        55,
        94,
        237,
        269,
        301,
        397
      ],
      "def": [
        16,
        41,
        65,
        153,
        173,
        193,
        253
      ],
      "spa": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        12,
        34,
        55,
        132,
        148,
        164,
        212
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
        "id": 8225,
        "name": "帕底亞的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成帕底亞鬥陣（特殊）。帕底亞鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "allies"
          },
          {
            "op": "circle",
            "key": "paldea_spec",
            "name": "帕底亞鬥陣（特殊）",
            "cat": "spec",
            "tag": "帕底亞"
          }
        ]
      },
      {
        "id": 6191,
        "name": "龍之波動・閃鋼",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時攻擊必定會命中。降低對手的特防２階段。即使對象為複數，招式的威力也不會降低。當對手陷入麻痺狀態時，威力會變成１．５倍。",
        "group": "buddy",
        "type": "dragon",
        "cat": "spec",
        "power": 180,
        "acc": 0,
        "gauge": 3,
        "uses": 2,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          }
        ],
        "lockedUntilOwnMove": true,
        "powerIf": [
          {
            "cond": {
              "k": "targetStatusKind",
              "kind": "paralysis"
            },
            "mult": 1.5,
            "label": "對手麻痺"
          }
        ]
      },
      {
        "id": 13600,
        "name": "很海派喔～！",
        "desc": "提高我方的下次特殊招式威力增強５階段。讓我方變成挺住狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "upNext",
            "n": 5,
            "cat": "spec",
            "who": "allyTarget"
          }
        ],
        "notes": "挺住狀態尚未模擬。"
      }
    ],
    "sync": {
      "id": 201503,
      "name": "主宰一切的龍之血之太晶爆發",
      "desc": "當對手陷入麻痺狀態時，威力會提高。",
      "group": "sync",
      "type": "dragon",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "targetStatusKind",
            "kind": "paralysis"
          },
          "mult": 2,
          "label": "對手麻痺"
        }
      ],
      "notes": "「當對手陷入麻痺狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "teraMove": {
      "id": 4052,
      "name": "太晶爆發・蒼玉",
      "desc": "讓對手陷入畏縮、混亂或束縛中的任一狀態。使出此招式攻擊且自己的「帕底亞的分析」的剩餘次數為１以上時，會減少該使用次數１次並發揮下列所有效果。幫自己的同步招式的使用次數回復１次。提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成帕底亞鬥陣（特殊）。帕底亞鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
      "group": "move",
      "type": "dragon",
      "cat": "spec",
      "power": 210,
      "acc": 100,
      "gauge": 2,
      "uses": 0,
      "target": "opp1",
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "onHit": [
        {
          "op": "status",
          "who": "hitTargets",
          "randomKind": [
            "flinch",
            "confusion",
            "trap"
          ]
        },
        {
          "op": "spendUse",
          "moveId": 8225,
          "effects": [
            {
              "op": "restoreUse",
              "moveId": 6191,
              "n": 1
            },
            {
              "op": "upNext",
              "n": 1,
              "cat": "spec",
              "who": "allies"
            },
            {
              "op": "circle",
              "key": "paldea_spec",
              "name": "帕底亞鬥陣（特殊）",
              "cat": "spec",
              "tag": "帕底亞"
            }
          ]
        }
      ],
      "notes": "「讓對手陷入畏縮、混亂或束縛中的任一狀態」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
    },
    "passives": [
      {
        "id": 29030901,
        "name": "帕底亞的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有帕底亞標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "paldeaRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "帕底亞",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ]
      },
      {
        "id": 33011501,
        "name": "首次上場時拍組龍太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為龍屬性。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "tera"
              }
            ]
          }
        ]
      },
      {
        "id": 17093201,
        "name": "自身引發帕底亞鬥陣（特殊）時特殊增強Ｇ１",
        "desc": "當自己將我方場地變成帕底亞鬥陣（特殊）時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "selfSetCircle",
            "if": {
              "k": "setField",
              "key": "paldea_spec"
            },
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
      {
        "id": 19065401,
        "name": "對手首次中寶可夢變化招式時賦予特殊爆擊＆變成龍之領域",
        "desc": "首次使出以對手為對象的寶可夢的變化招式時，會讓對手陷入特殊招式爆擊狀態。首次使出以對手為對象的寶可夢的變化招式時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）",
        "triggers": [
          {
            "on": "afterMoveAtFoe",
            "moveId": 86,
            "firstForTrigger": true,
            "do": [
              {
                "op": "break",
                "who": "moveTargets",
                "cat": "spec"
              },
              {
                "op": "zone",
                "type": "dragon",
                "ex": false
              }
            ]
          }
        ]
      },
      {
        "id": 99041101,
        "name": "繞個彎路慢慢走的人生",
        "desc": "拍組太晶化時，會發揮下列所有效果。讓我方場地變成帕底亞鬥陣（特殊）。提高自己的特攻４階段。提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "onTera",
            "do": [
              {
                "op": "circle",
                "key": "paldea_spec",
                "name": "帕底亞鬥陣（特殊）",
                "cat": "spec",
                "tag": "帕底亞"
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 4
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 3
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32022201,
      "name": "沉睡之龍的甦醒",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。首次使出招式攻擊成功時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）",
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
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            }
          ]
        },
        {
          "on": "afterAttackHit",
          "first": true,
          "do": [
            {
              "op": "zone",
              "type": "dragon",
              "ex": false
            }
          ]
        }
      ]
    },
    "grid": [
      {
        "cell": 1036000000,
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
        "cell": 1036000001,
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
        "cell": 1036000002,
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
        "cell": 1036000003,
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
        "cell": 1036000004,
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
        "cell": 1036000005,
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
        "cell": 1036000006,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1036000007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "龍之領域時威力↑Ｇ２",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "zone",
                "type": "dragon"
              },
              "who": "allies"
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1036000008,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後變成龍之領域＆龍之領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "dragon",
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
                  "type": "dragon",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）領域變成龍之領域的瞬間在場上時，會延長龍之領域的持續時間。"
      },
      {
        "cell": 1036000009,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1036000010,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "鬥陣時拍組招式↑Ｇ３",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": "anyCircle",
              "who": "allies"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1036000011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次帕底亞的分析次數為０時招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 8225,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8225,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當「帕底亞的分析」的使用次數首次變成０時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1036000012,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1036000013,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1036000014,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1036000015,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "passive",
        "name": "混亂無效",
        "effect": {
          "immune": [
            "confusion"
          ]
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1036000016,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6191,
        "value": 3,
        "name": "龍之波動・閃鋼：威力+3"
      },
      {
        "cell": 1036000017,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6191,
        "value": 3,
        "name": "龍之波動・閃鋼：威力+3"
      },
      {
        "cell": 1036000018,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6191,
        "value": 3,
        "name": "龍之波動・閃鋼：威力+3"
      },
      {
        "cell": 1036000019,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 6191,
        "kind": "passive",
        "name": "龍之波動・閃鋼：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6191,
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
        "cell": 1036000020,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式瞄準要害１",
        "effect": {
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
        "cell": 1036000021,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為龍之領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1036000022,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手妨害狀態時威力↑３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "targetInterference"
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1036000023,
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
        "cell": 1036000024,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1036000025,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036000026,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4052,
        "value": 3,
        "name": "太晶爆發・蒼玉：威力+3"
      },
      {
        "cell": 1036000027,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4052,
        "value": 3,
        "name": "太晶爆發・蒼玉：威力+3"
      },
      {
        "cell": 1036000028,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "moveId": 4052,
        "kind": "passive",
        "name": "太晶爆發・蒼玉：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4052,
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
        "cell": 1036000029,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1036000030,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "moveId": 4052,
        "kind": "passive",
        "name": "太晶爆發・蒼玉：攻擊麻痺中的對手時下次不消耗計量槽９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "moveId": 4052,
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
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1036000031,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊麻痺中的對手時攻擊下降２階段９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "paralysis"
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
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會降低對手的攻擊２階段。"
      },
      {
        "cell": 1036000032,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1036000033,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1036000034,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 86,
        "value": 10,
        "name": "電磁波：命中率+10"
      },
      {
        "cell": 1036000035,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6191,
        "value": 3,
        "name": "龍之波動・閃鋼：威力+3"
      },
      {
        "cell": 1036000036,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6191,
        "value": 3,
        "name": "龍之波動・閃鋼：威力+3"
      },
      {
        "cell": 1036000037,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -3,
        "z": 1,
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
        "cell": 1036000038,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時計數加速１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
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
        "desc": "在寶可夢首次使出變化招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1036000039,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "moveId": 86,
        "kind": "passive",
        "name": "電磁波：首次使出招式時特殊增強Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "allies"
                }
              ],
              "moveId": 86
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1036000040,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "鬥陣時拍組招式威力↑９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "anyCircle"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，會提高拍組招式的威力。"
      },
      {
        "cell": 1036000041,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1036000042,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1036000043,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1036000044,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "特攻下降無效",
        "effect": {
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1036000045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4052,
        "value": 3,
        "name": "太晶爆發・蒼玉：威力+3"
      },
      {
        "cell": 1036000046,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4052,
        "value": 3,
        "name": "太晶爆發・蒼玉：威力+3"
      },
      {
        "cell": 1036000047,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4052,
        "value": 3,
        "name": "太晶爆發・蒼玉：威力+3"
      },
      {
        "cell": 1036000048,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 8225,
        "kind": "passive",
        "name": "帕底亞的分析：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 8225,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8225,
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
        "cell": 1036000049,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 13600,
        "kind": "passive",
        "name": "很海派喔～！：我方中招後下次效果絕佳威力↑９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13600,
              "do": [
                {
                  "op": "seNext",
                  "who": "allyTarget"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會讓受到該招式效果影響的我方拍組變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1036000050,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "帕底亞鬥陣（特殊）時間延長３",
        "effect": {
          "extends": [
            {
              "field": "circle",
              "key": "paldea_spec",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成帕底亞鬥陣（特殊）的瞬間在場上時，會延長帕底亞鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1036000051,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時特攻↑２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1036000052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 201503,
        "value": 25,
        "name": "主宰一切的龍之血之太晶爆發：威力+25"
      },
      {
        "cell": 1036000053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 201503,
        "value": 25,
        "name": "主宰一切的龍之血之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 12010902,
        "name": "龍之領域時招式計量槽加速２",
        "desc": "當領域為龍之領域時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "zone",
              "type": "dragon"
            }
          }
        ],
        "key": "arcLucky12010902"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky16010305"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 5,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17085605"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "被動「對手首次中寶可夢變化招式時賦予特殊爆擊＆變成龍之領域」：第一次使出就算，沒命中也發動並用掉：名稱雖然是「對手首次中…」，說明寫的是「首次使出…時」，官方資料 PassiveSkillPiece 的 u6＝1。已在遊戲中確認（2026-12-29）：第一次電磁波沒命中，龍之領域和特殊招式爆擊狀態都出現。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
