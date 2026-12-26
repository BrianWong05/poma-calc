/* 阿爾套裝也慈＆晶光花 — 來源：brybry 遊戲資料表（trainerId 10295900000，初登場 v2.70.0） */
(function (root) {
  const PAIR = {
    "id": "10295900000",
    "releaseDate": "2026-07-20",
    "name": "阿爾套裝也慈＆晶光花",
    "short": "阿爾套裝也慈",
    "mon": "晶光花",
    "type": "poison",
    "weak": "ground",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "support",
    "tags": [
      "毒",
      "帕底亞",
      "冠軍",
      "阿爾套裝",
      "老手"
    ],
    "themeSkills": [
      {
        "tag": "毒",
        "hp": 24,
        "atk": 24,
        "type": "poison"
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "冠軍",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "阿爾套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "老手",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        105,
        183,
        258,
        555,
        619,
        683,
        875
      ],
      "atk": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        14,
        57,
        96,
        261,
        297,
        333,
        441
      ],
      "spa": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "spd": [
        12,
        55,
        94,
        259,
        295,
        331,
        439
      ],
      "spe": [
        15,
        58,
        97,
        262,
        298,
        334,
        442
      ]
    },
    "moves": [
      {
        "id": 6205,
        "name": "晶光轉轉・神螺",
        "desc": "【開放條件】對手的場地上有屬性抵抗降低的寶可夢時【封印條件】無攻擊必定會命中。降低對手的防禦和特防２階段。讓對手陷入中毒狀態。解除我方場地的傷害場地。解除自己的束縛狀態。",
        "group": "buddy",
        "type": "poison",
        "cat": "phys",
        "power": 150,
        "acc": 0,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "cure",
            "who": "self",
            "kinds": [
              "trap"
            ]
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2,
            "chance": 1
          },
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
            "kind": "poison",
            "chance": 1
          }
        ],
        "requires": {
          "k": "enemyRebuff"
        },
        "requiresLabel": "對手的場地上有屬性抵抗降低的寶可夢時",
        "opensOnce": true,
        "notes": "解除我方傷害場地尚未模擬。"
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "trainer",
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
        "id": 6206,
        "name": "毒液衝擊・神蝕",
        "desc": "【開放條件】對手的場地上有陷入異常狀態的寶可夢時【封印條件】對手的場地上變為沒有陷入異常狀態的寶可夢時攻擊必定會命中。當對手陷入中毒或劇毒狀態時，威力會變成２倍。首次使出此招式攻擊成功時，會讓對手陷入物理招式爆擊狀態和特殊招式爆擊狀態。將領域變成劇毒領域。（劇毒領域會提高毒屬性的攻擊的威力。）分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "group": "buddy",
        "type": "poison",
        "cat": "spec",
        "power": 80,
        "acc": 0,
        "gauge": 2,
        "uses": 4,
        "target": "opp1",
        "onHit": [
          {
            "op": "zone",
            "type": "poison",
            "ex": false
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 2
          }
        ],
        "requires": {
          "k": "enemyStatus"
        },
        "requiresLabel": "對手要陷入異常",
        "onFirstHit": [
          {
            "op": "break",
            "who": "hitTargets",
            "cat": "phys"
          },
          {
            "op": "break",
            "who": "hitTargets",
            "cat": "spec"
          }
        ],
        "powerIf": [
          {
            "cond": {
              "k": "targetStatusKind",
              "kind": "poison"
            },
            "mult": 2,
            "label": "中毒或劇毒"
          }
        ]
      },
      {
        "id": 12959,
        "name": "光的引導！",
        "desc": "自己發動拍組招式所需的行動數會減少２次。使用最多３條自己的招式計量槽。使用的量越多，我方全體拍組的攻擊、防禦、特攻和特防就提高得越多。最多可提高４階段。",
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
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "stat",
            "offset": 1,
            "who": "allies",
            "stat": "atk",
            "scale": "spentGauge",
            "cap": 4,
            "sign": 1
          },
          {
            "op": "stat",
            "offset": 1,
            "who": "allies",
            "stat": "def",
            "scale": "spentGauge",
            "cap": 4,
            "sign": 1
          },
          {
            "op": "stat",
            "offset": 1,
            "who": "allies",
            "stat": "spa",
            "scale": "spentGauge",
            "cap": 4,
            "sign": 1
          },
          {
            "op": "stat",
            "offset": 1,
            "who": "allies",
            "stat": "spd",
            "scale": "spentGauge",
            "cap": 4,
            "sign": 1
          }
        ],
        "variableGauge": 3
      }
    ],
    "sync": {
      "id": 124000,
      "name": "光彩奪目的神招之晶光轉轉",
      "desc": "首次使出拍組招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。",
      "group": "sync",
      "type": "poison",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "afterSync": [
        {
          "op": "upNext",
          "who": "allies",
          "cat": "phys",
          "n": 2
        },
        {
          "op": "upNext",
          "who": "allies",
          "cat": "spec",
          "n": 2
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 29011301,
        "name": "劇毒神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有毒標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "毒",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 29021301,
        "name": "劇毒制裁",
        "desc": "首次上場時，會提高我方全體拍組的毒屬性抵抗１階段。首次上場時，會降低對手全體拍組的毒屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "poison",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "提高我方的屬性抵抗：不計算我方受到的傷害。"
      },
      {
        "id": 99044401,
        "name": "無法妥協的對戰",
        "desc": "首次上場時，會讓對手全體拍組陷入劇毒狀態。上場時，會提高我方全體拍組的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "status",
                "who": "opps",
                "kind": "toxic",
                "chance": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 3
              }
            ]
          }
        ]
      },
      {
        "id": 99044501,
        "name": "邁向更高的境界",
        "desc": "當領域為劇毒領域且受到招式攻擊時，會回復我方全體拍組的ＨＰ。當領域為劇毒領域且受到拍組招式攻擊時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "triggers": [
          {
            "on": "hitByMove",
            "if": {
              "k": "zone",
              "type": "poison"
            },
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          },
          {
            "on": "hitBySync",
            "if": {
              "k": "zone",
              "type": "poison"
            },
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 20
              }
            ]
          }
        ],
        "notes": "受到招式攻擊時的回復沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
      },
      {
        "id": 21011701,
        "name": "劇毒領域時擊中要害無效Ｇ",
        "desc": "當領域為劇毒領域時，對手的攻擊不會擊中我方全體拍組的要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1029590000,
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
        "cell": 1029590001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1029590002,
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
        "cell": 1029590003,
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
        "cell": 1029590004,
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
        "cell": 1029590005,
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
        "cell": 1029590006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 40,
        "name": "HP+40"
      },
      {
        "cell": 1029590007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 124000,
        "value": 50,
        "name": "光彩奪目的神招之晶光轉轉：威力+50"
      },
      {
        "cell": 1029590008,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "劇毒領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "poison",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成劇毒領域的瞬間在場上時，會延長劇毒領域的持續時間。"
      },
      {
        "cell": 1029590009,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "moveId": 6206,
        "kind": "passive",
        "name": "毒液衝擊・神蝕：首次招式後計數加速３＆下次效果絕佳威力↑Ｇ",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "firstMoveUse": true,
              "requireHit": true,
              "moveId": 6206,
              "do": [
                {
                  "op": "seNext",
                  "who": "allies"
                },
                {
                  "op": "syncCd",
                  "n": -3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會讓發動拍組招式所需的行動數減少３次。首次招式成功時，會讓我方全體拍組變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1029590010,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1029590011,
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
        "cell": 1029590012,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "passive",
        "name": "毒屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到毒屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1029590013,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6205,
        "value": 3,
        "name": "晶光轉轉・神螺：威力+3"
      },
      {
        "cell": 1029590014,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1029590015,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 2,
        "moveId": 6205,
        "kind": "passive",
        "name": "晶光轉轉・神螺：攻擊時賦予束縛９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 6205,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap",
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1029590016,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6205,
        "value": 3,
        "name": "晶光轉轉・神螺：威力+3"
      },
      {
        "cell": 1029590017,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 2,
        "moveId": 6205,
        "kind": "passive",
        "name": "晶光轉轉・神螺：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6205,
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
        "cell": 1029590018,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "全種類下降無效",
        "effect": {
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
        "cell": 1029590019,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手中毒時威力提升Ｇ２",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              },
              "who": "allies"
            }
          ]
        },
        "encoded": true,
        "desc": "當攻擊對象陷入中毒或劇毒狀態時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1029590020,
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
        "cell": 1029590021,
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
        "cell": 1029590022,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6206,
        "value": 3,
        "name": "毒液衝擊・神蝕：威力+3"
      },
      {
        "cell": 1029590023,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6206,
        "value": 3,
        "name": "毒液衝擊・神蝕：威力+3"
      },
      {
        "cell": 1029590024,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6206,
        "value": 3,
        "name": "毒液衝擊・神蝕：威力+3"
      },
      {
        "cell": 1029590025,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1029590026,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：招式後招式次數回復２",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029590027,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1029590028,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1029590029,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 3,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：招式後招式次數回復２",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029590030,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1029590031,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1029590032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6205,
        "value": 3,
        "name": "晶光轉轉・神螺：威力+3"
      },
      {
        "cell": 1029590033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6205,
        "value": 3,
        "name": "晶光轉轉・神螺：威力+3"
      },
      {
        "cell": 1029590034,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6205,
        "value": 3,
        "name": "晶光轉轉・神螺：威力+3"
      },
      {
        "cell": 1029590035,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 12959,
        "kind": "passive",
        "name": "光的引導！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12959,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12959,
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
        "cell": 1029590036,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -4,
        "z": 1,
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
        "cell": 1029590037,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊中毒中的對手時速度提升９",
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
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會提高自己的速度１階段。"
      },
      {
        "cell": 1029590038,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後挺住Ｇ",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成挺住狀態。"
      },
      {
        "cell": 1029590039,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後變成劇毒領域",
        "effect": {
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
        "desc": "首次使出拍組招式時，會將領域變成劇毒領域。（劇毒領域會提高毒屬性的攻擊的威力。）"
      },
      {
        "cell": 1029590040,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1029590041,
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
        "cell": 1029590042,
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
        "cell": 1029590043,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1029590044,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6206,
        "value": 3,
        "name": "毒液衝擊・神蝕：威力+3"
      },
      {
        "cell": 1029590045,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6206,
        "value": 3,
        "name": "毒液衝擊・神蝕：威力+3"
      },
      {
        "cell": 1029590046,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "劇毒領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "poison"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為劇毒領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1029590047,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 2,
        "moveId": 6206,
        "kind": "passive",
        "name": "毒液衝擊・神蝕：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6206,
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
        "cell": 1029590048,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "劇毒領域時異常無效Ｇ",
        "effect": {
          "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": { "k": "zone", "type": "poison" }
        },
        "encoded": true,
        "desc": "當領域為劇毒領域時，我方全體拍組不會陷入異常狀態。"
      },
      {
        "cell": 1029590049,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "劇毒領域時拍組招式↑Ｇ３",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "zone",
                "type": "poison"
              },
              "who": "allies"
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為劇毒領域時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1029590050,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 124000,
        "value": 25,
        "name": "光彩奪目的神招之晶光轉轉：威力+25"
      },
      {
        "cell": 1029590051,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 124000,
        "value": 25,
        "name": "光彩奪目的神招之晶光轉轉：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 11014101,
        "name": "劇毒領域時ＨＰ回復１",
        "desc": "當領域為劇毒領域時，寶可夢每次行動後都會回復自己的ＨＰ。",
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。",
        "key": "arcLucky11014101"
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
