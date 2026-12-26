/* 鬥也（冠軍）＆酋雷姆（焰白樣子） — 來源：brybry 遊戲資料表（trainerId 10020900000，初登場 v2.63.0） */
(function (root) {
  const PAIR = {
    "id": "10020900000",
    "releaseDate": "2025-11-28",
    "name": "鬥也（冠軍）＆酋雷姆（焰白樣子）",
    "short": "鬥也（冠軍）",
    "mon": "酋雷姆（焰白樣子）",
    "type": "ice",
    "weak": "steel",
    "role": "field",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "strikeS",
    "tags": [
      "冰",
      "合眾",
      "主角",
      "冠軍",
      "披風"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "合眾",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "主角",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "冠軍",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "披風",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        108,
        186,
        261,
        558,
        622,
        686,
        878
      ],
      "atk": [
        10,
        49,
        85,
        228,
        260,
        292,
        388
      ],
      "def": [
        9,
        34,
        58,
        146,
        166,
        186,
        246
      ],
      "spa": [
        15,
        65,
        113,
        300,
        340,
        380,
        500
      ],
      "spd": [
        9,
        36,
        60,
        159,
        179,
        199,
        259
      ],
      "spe": [
        8,
        50,
        89,
        243,
        275,
        307,
        403
      ]
    },
    "moves": [
      {
        "id": 58,
        "name": "冰凍光束",
        "desc": "有１０％的機率會讓對手陷入冰凍狀態。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 46,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 568,
        "name": "戰吼",
        "desc": "降低對手的攻擊和特攻１階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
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
      },
      {
        "id": 6162,
        "name": "極寒冷焰・零",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時變成等待攻擊狀態。再次使用此招式時，將會解除等待攻擊狀態並且攻擊對手。在等待攻擊狀態時，無法做出其他行動。自己的下次特殊招式威力增強處於提高狀態時，會跳過等待攻擊狀態直接使出攻擊。攻擊必定會命中。讓對手陷入灼傷狀態。",
        "group": "buddy",
        "type": "ice",
        "cat": "spec",
        "power": 300,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 1
          }
        ],
        "lockedUntilTeamSync": true,
        "chargeUnless": {
          "k": "specialBoost"
        }
      },
      {
        "id": 10208,
        "name": "白色英雄的榮耀",
        "desc": "自己發動拍組招式所需的行動數會減少２次。提高我方的下次特殊招式威力增強３階段。提高我方的下次拍組招式威力增強５階段。",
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
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "upNext",
            "n": 3,
            "cat": "spec",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "n": 5,
            "cat": "sync",
            "who": "allyTarget"
          }
        ]
      }
    ],
    "sync": {
      "id": 118100,
      "name": "看出人類和寶可夢之間的真實之極寒冷焰",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 28040601,
        "name": "合眾的溫柔英雄",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）上場時，會提高自己的特攻６階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
              }
            ]
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "合眾",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 99036301,
        "name": "突如其來的雪景",
        "desc": "在寶可夢首次使出變化招式時，會讓發動拍組招式所需的行動數減少１次。在寶可夢首次使出變化招式時，會將領域變成ＥＸ冰柱領域。（ＥＸ冰柱領域會提高冰屬性的攻擊的威力。）除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。攻擊時將會發揮下列所有效果。無視對手可減輕傷害的被動技能。無視對手可避免被攻擊擊中要害的被動技能。無視對手的挺住狀態。",
        "ignoreFoePassiveDR": true,
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "afterMove",
            "firstForTrigger": true,
            "cat": "status",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "zone",
                "type": "ice",
                "ex": true
              }
            ]
          }
        ],
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分不用編碼：第 5 次道館的對手都沒有這兩種。"
      },
      {
        "id": 99036401,
        "name": "極低溫冷氣",
        "desc": "讓自己的「冰凍光束」的威力變成２倍。使出招式攻擊成功時，會降低對手的特防３階段。使出招式攻擊成功時，會提高自己的下次特殊招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -3
              },
              {
                "op": "upNext",
                "n": 3,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "power": [
          {
            "scope": "move",
            "moveId": 58,
            "value": 1
          }
        ],
        "notes": "冰凍光束兩倍威力以 +100% 計入加算（pasionavi 與 PoMaTools 對同類「Ｎ倍」技能都這樣算）。"
      },
      {
        "id": 17086209,
        "name": "我方攻擊異常中的對手時賦予拍組招式增強(２)９",
        "desc": "當對手陷入異常狀態且我方使出招式攻擊成功時，會提高該我方拍組的下次拍組招式威力增強２階段。",
        "triggers": [
          {
            "on": "teamAttackHit",
            "if": {
              "k": "targetAilment"
            },
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "sync",
                "who": "actingAlly"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1002090000,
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
        "cell": 1002090001,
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
        "cell": 1002090002,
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
        "cell": 1002090003,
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
        "cell": 1002090004,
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
        "cell": 1002090005,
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
        "cell": 1002090006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "漏出的寒氣",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "zone",
                "type": "ice"
              }
            }
          ],
          "extends": [
            {
              "field": "zone",
              "key": "ice",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為冰柱領域時，會提高拍組招式的威力。領域變成冰柱領域的瞬間在場上時,會延長冰柱領域的持續時間。"
      },
      {
        "cell": 1002090007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次上場時計數加速２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。"
      },
      {
        "cell": 1002090008,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1002090009,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002090010,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 58,
        "value": 4,
        "name": "冰凍光束：威力+4"
      },
      {
        "cell": 1002090011,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 58,
        "value": 4,
        "name": "冰凍光束：威力+4"
      },
      {
        "cell": 1002090012,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 58,
        "value": 4,
        "name": "冰凍光束：威力+4"
      },
      {
        "cell": 1002090013,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 58,
        "kind": "passive",
        "name": "冰凍光束：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 58,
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
        "cell": 1002090014,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時速度下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1002090015,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手灼傷時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1002090016,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "無傷上場時挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1002090017,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1002090018,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1002090019,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1002090020,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1002090021,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6162,
        "value": 2,
        "name": "極寒冷焰・零：威力+2"
      },
      {
        "cell": 1002090022,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6162,
        "value": 2,
        "name": "極寒冷焰・零：威力+2"
      },
      {
        "cell": 1002090023,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6162,
        "value": 2,
        "name": "極寒冷焰・零：威力+2"
      },
      {
        "cell": 1002090024,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1002090025,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1002090026,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1002090027,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時特殊增強Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1002090028,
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
        "cell": 1002090029,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -3,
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
        "cell": 1002090030,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1002090031,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1002090032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6162,
        "value": 2,
        "name": "極寒冷焰・零：威力+2"
      },
      {
        "cell": 1002090033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6162,
        "value": 2,
        "name": "極寒冷焰・零：威力+2"
      },
      {
        "cell": 1002090034,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "moveId": 6162,
        "kind": "passive",
        "name": "極寒冷焰・零：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6162,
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
        "cell": 1002090035,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1002090036,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "moveId": 568,
        "kind": "passive",
        "name": "戰吼：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 568,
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
        "cell": 1002090037,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "moveId": 568,
        "kind": "passive",
        "name": "戰吼：對手中招後特攻２↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 568,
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
        "desc": "當以對手為對象的招式成功時，會降低對手的特攻２階段。"
      },
      {
        "cell": 1002090038,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "moveId": 568,
        "kind": "passive",
        "name": "戰吼：對手中招後攻擊２↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 568,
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
        "desc": "當以對手為對象的招式成功時，會降低對手的攻擊２階段。"
      },
      {
        "cell": 1002090039,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1002090040,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1002090041,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 58,
        "value": 4,
        "name": "冰凍光束：威力+4"
      },
      {
        "cell": 1002090042,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 58,
        "value": 4,
        "name": "冰凍光束：威力+4"
      },
      {
        "cell": 1002090043,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "冰柱領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "ice"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為冰柱領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002090044,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "冰柱領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為冰柱領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1002090045,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1002090046,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊異常中的對手時賦予拍組招式增強(３)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "targetAilment",
              "do": [
                {
                  "op": "upNext",
                  "n": 3,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入異常狀態且使出招式攻擊成功時，會提高自己的下次拍組招式威力增強３階段。"
      },
      {
        "cell": 1002090047,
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
                  "moveId": 10208,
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
        "cell": 1002090048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 118100,
        "value": 25,
        "name": "看出人類和寶可夢之間的真實之極寒冷焰：威力+25"
      },
      {
        "cell": 1002090049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 118100,
        "value": 25,
        "name": "看出人類和寶可夢之間的真實之極寒冷焰：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 19022101,
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ],
        "key": "arcLucky19022101"
      },
      {
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "key": "arcLucky12012502"
      },
      {
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "key": "arcLucky16030702"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
