/* 松葉（學院）＆火爆獸（洗翠的樣子） — 來源：brybry 遊戲資料表（trainerId 10148410000，2026-12-14 取得，首次推出 2025-04-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10148410000",
    "releaseDate": "2025-04-15",
    "name": "松葉（學院）＆火爆獸（洗翠的樣子）",
    "short": "松葉（學院）",
    "mon": "火爆獸（洗翠的樣子）",
    "type": "ghost",
    "weak": "water",
    "role": "tech",
    "rarity": 5,
    "category": "special",
    "exRole": "field",
    "tags": [
      "幽靈",
      "城都",
      "道館館主",
      "特別服裝",
      "帕希歐學院"
    ],
    "themeSkills": [
      {"tag": "幽靈", "hp": 24, "type": "ghost", "atk": 24},
      {"tag": "城都", "hp": 7, "atk": 4},
      {"tag": "道館館主", "hp": 7, "atk": 4},
      {"tag": "特別服裝", "hp": 8, "atk": 5},
      {"tag": "帕希歐學院", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        106,
        181,
        253,
        539,
        599,
        659,
        839
      ],
      "atk": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        14,
        37,
        58,
        146,
        162,
        178,
        226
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
        18,
        43,
        67,
        155,
        175,
        195,
        255
      ],
      "spe": [
        16,
        58,
        97,
        251,
        283,
        315,
        411
      ]
    },
    "moves": [
      {
        "id": 844,
        "name": "群魔亂舞",
        "desc": "當對手陷入異常狀態時，威力會變成２倍。有３０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 90,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "powerIf": [
          {
            "cond": "targetAilment",
            "mult": 2,
            "label": "對手陷入異常狀態"
          }
        ],
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 8204,
        "name": "城都的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成城都鬥陣（特殊）。城都鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有城都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "move",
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
            "who": "allies",
            "cat": "spec",
            "n": 1
          },
          {
            "op": "circle",
            "key": "johto_spec",
            "name": "城都鬥陣（特殊）",
            "cat": "spec",
            "tag": "城都"
          }
        ],
        "notes": "城都鬥陣（特殊）的「減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依城都標籤數量計算。Move 表 u3 = 2 但消耗計量槽 2，依規則歸為 group move（觸發 afterMove）。"
      },
      {
        "id": 6118,
        "name": "群魔亂舞・逢魔",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時攻擊必定會命中。當對手陷入異常狀態時，威力會變成２倍。降低對手的特防和速度３階段。讓對手陷入灼傷狀態。",
        "group": "buddy",
        "type": "ghost",
        "cat": "spec",
        "power": 200,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "lockedUntilTeamSync": true,
        "powerIf": [
          {
            "cond": "targetAilment",
            "mult": 2,
            "label": "對手陷入異常狀態"
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -3
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -3
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 1
          }
        ],
        "notes": "開放條件「我方隊伍使出１次拍組招式時」、封印條件「使出此招式時」用 lockedUntilTeamSync；Move 標籤 SureHit：攻擊必定命中（引擎本來就當作命中）。"
      },
      {
        "id": 11487,
        "name": "這是充滿靈魂的課程！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的特攻４階段。提高自己的擊中要害率３階段。",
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
    ],
    "sync": {
      "id": 117500,
      "name": "講述城都傳說之幽靈光線",
      "desc": "當對手陷入灼傷狀態時，威力會提高。",
      "group": "sync",
      "type": "ghost",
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
            "kind": "burn"
          },
          "mult": 2,
          "label": "對手灼傷"
        }
      ],
      "notes": "「當對手陷入灼傷狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 99024301,
        "name": "在黑暗中搖曳的靈魂",
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。當招式的追加效果讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "moveId": 844,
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
            "on": "afterAttackHit",
            "moveId": 6118,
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
          }
        ],
        "statusChanceMultiplier": 4,
        "statusFamily": "abnormal",
        "notes": "PassiveSkillChild：22010103 異常機率提升３、17045709 攻擊時賦予異常狀態Ｇ９。機率倍率依先例推測為階級＋１（×４），套用到這組所有寶可夢招式本身讓對手陷入異常狀態的追加效果（本組只有群魔亂舞，灼傷 30% 變 100%）；遊戲資料沒有直接寫倍率，是估算。「讓對手全體拍組陷入相同的異常狀態」編成招式成功讓目標新陷入灼傷時，才向其他對手擴散（群魔亂舞、群魔亂舞・逢魔，本組只會造成灼傷）。"
      },
      {
        "id": 99024401,
        "name": "修驗者教師的恐怖故事",
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。當對手陷入灼傷狀態且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "burn"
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
                "n": -2
              },
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：17080909 攻擊灼傷中的對手時下次不消耗計量槽９、18120809 攻擊灼傷中的對手時能力２↓９。「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 17080709,
        "name": "我方攻擊灼傷中的對手時賦予特殊增強(１)9",
        "desc": "當對手陷入灼傷狀態且我方使出招式攻擊成功時，會提高該我方拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamAttackHit",
            "if": {
              "k": "targetStatusKind",
              "kind": "burn"
            },
            "do": [
              {
                "op": "upNext",
                "who": "actingAlly",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「該我方拍組」用 actingAlly（使出招式的那一組，含自己）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800100916,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100917,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100918,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100919,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100920,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100921,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100922,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100923,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100924,
        "x": 1, "y": 2, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100925,
        "x": 3, "y": 1, "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100926,
        "x": 2, "y": 2, "z": -4,
        "name": "群魔亂舞：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 844,
        "value": 2
      },
      {
        "cell": 1800100927,
        "x": 1, "y": 3, "z": -4,
        "name": "群魔亂舞：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 844,
        "value": 2
      },
      {
        "cell": 1800100928,
        "x": 3, "y": 2, "z": -5,
        "name": "群魔亂舞：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 844,
        "value": 2
      },
      {
        "cell": 1800100929,
        "x": 2, "y": 3, "z": -5,
        "name": "群魔亂舞：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 844,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 844,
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
        "cell": 1800100930,
        "x": 1, "y": 4, "z": -5,
        "name": "首次上場時場地變成城都鬥陣（特殊）",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19056001,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "circle",
                  "key": "johto_spec",
                  "name": "城都鬥陣（特殊）",
                  "cat": "spec",
                  "tag": "城都"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成城都鬥陣（特殊）。"
      },
      {
        "cell": 1800100931,
        "x": 3, "y": 3, "z": -6,
        "name": "鬥陣時ＨＰ回復1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "鬥陣時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1800100932,
        "x": 2, "y": 4, "z": -6,
        "name": "城都的分析：首次訓練家招式後計數加速1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 8204,
        "effect": {
          "id": 15013601,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 8204,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「訓練家首次使出招式時」：這格掛在城都的分析上，所以只算這個招式首次使出（推測）；城都的分析在 Move 表歸為 Pokémon 招式（group move），用 afterMove。"
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1800100933,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100934,
        "x": -3, "y": 1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100935,
        "x": -2, "y": 0, "z": 2,
        "name": "群魔亂舞・逢魔：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6118,
        "value": 2
      },
      {
        "cell": 1800100936,
        "x": -3, "y": 0, "z": 3,
        "name": "群魔亂舞・逢魔：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6118,
        "value": 2
      },
      {
        "cell": 1800100937,
        "x": -1, "y": -1, "z": 2,
        "name": "群魔亂舞・逢魔：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6118,
        "value": 2
      },
      {
        "cell": 1800100938,
        "x": -2, "y": -1, "z": 3,
        "name": "群魔亂舞・逢魔：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6118,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6118,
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
        "cell": 1800100939,
        "x": -3, "y": -1, "z": 4,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1800100940,
        "x": -1, "y": -2, "z": 3,
        "name": "城都鬥陣（特殊）時間延長3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19055903,
          "extends": [
            {
              "field": "circle",
              "key": "johto_spec",
              "sec": 30
            }
          ],
          "notes": "延長城都鬥陣（特殊）的持續時間：延長 N × 10 秒，N = 3。"
        },
        "encoded": true,
        "desc": "我方場地變成城都鬥陣（特殊）的瞬間在場上時，會延長城都鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1800100941,
        "x": -2, "y": -2, "z": 4,
        "name": "攻擊灼傷中的對手時攻擊特攻↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18121509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "burn"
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
          ]
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1800100942,
        "x": 2, "y": -1, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100943,
        "x": 3, "y": -2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100944,
        "x": 2, "y": -2, "z": 0,
        "name": "群魔亂舞・逢魔：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6118,
        "value": 2
      },
      {
        "cell": 1800100945,
        "x": 1, "y": -2, "z": 1,
        "name": "群魔亂舞・逢魔：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6118,
        "value": 2
      },
      {
        "cell": 1800100946,
        "x": 3, "y": -3, "z": 0,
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
        "cell": 1800100947,
        "x": 2, "y": -3, "z": 1,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1800100948,
        "x": 1, "y": -3, "z": 2,
        "name": "特攻提升時拍組招式威力提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16013309,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "selfStatUp",
                "stat": "spa"
              }
            }
          ],
          "notes": "特攻提升時拍組招式威力提升９：等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字），條件是自己的特攻階段大於 0。"
        },
        "encoded": true,
        "desc": "當自己的特攻提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1800100949,
        "x": 3, "y": -4, "z": 1,
        "name": "首次危機時賦予特殊增強1",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17049401,
          "triggers": [
            {
              "on": "firstPinch",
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
        "desc": "首次陷入危機時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800100950,
        "x": 2, "y": -4, "z": 2,
        "name": "拍組招式後賦予特殊增強(１)9",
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
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800100951,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100952,
        "x": -2, "y": 3, "z": -1,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1800100953,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100954,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100955,
        "x": -2, "y": 4, "z": -2,
        "name": "群魔亂舞：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 844,
        "value": 2
      },
      {
        "cell": 1800100956,
        "x": -3, "y": 5, "z": -2,
        "name": "群魔亂舞：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 844,
        "value": 2
      },
      {
        "cell": 1800100957,
        "x": -1, "y": 4, "z": -3,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800100958,
        "x": -2, "y": 5, "z": -3,
        "name": "這是充滿靈魂的課程！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11487,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11487,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11487,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具類招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800100959,
        "x": -3, "y": 6, "z": -3,
        "name": "這是充滿靈魂的課程！：招式後下次效果絕佳威力提升9",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11487,
        "effect": {
          "id": 17043509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11487,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1800100960,
        "x": -1, "y": 5, "z": -4,
        "name": "攻擊時賦予畏縮３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17041303,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率畏縮（階級 3），依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1800100961,
        "x": -2, "y": 6, "z": -4,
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
        "cell": 1800100962,
        "x": 0, "y": 3, "z": -3,
        "name": "講述城都傳說之幽靈光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 117500,
        "value": 25
      },
      {
        "cell": 1800100963,
        "x": 0, "y": -3, "z": 3,
        "name": "講述城都傳說之幽靈光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 117500,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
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
        "key": "arcLucky13010603"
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。",
        "key": "arcLucky16010305"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強5",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ],
        "key": "arcLucky17085605"
      }
    ],
    "notes": [
      "寶可夢形態：MonsterBase.formId 40004（monster_form「洗翠的樣子」），名稱寫進 name 和 mon；這組拍組在遊戲資料裡沒有形態切換（formPassiveId 0、Monster 招式替換欄位皆為 −1）。",
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10148410000.json）核對：體系 tech、EX 體系 field、★5、格子 48 格；PoMaTools 標記有 EX 立繪（hasEX），EX 立繪只記在這裡。首次推出日期核對 PoMaTools 的 _startDate（1744696800000 = 2025-04-15T06:00:00Z）。",
      "遊戲資料沒有這組的超覺醒被動、超級進化或極巨化招式。拍組招式「講述城都傳說之幽靈光線」的「對手灼傷時威力提高」沒有倍率數字，依先例取 ×２，這是推測。",
      "「城都的分析」在 Move 表是 Pokémon 招式、u3 = 2 但消耗計量槽 2，依「消耗計量槽的類物品招式」歸為 group move；城都鬥陣（特殊）編碼為 johto_spec 鬥陣（城都標籤），傷害減輕部分未模擬。",
      "「群魔亂舞・逢魔」開放條件為我方隊伍使出拍組招式（lockedUntilTeamSync）；兩招「對手陷入異常狀態時威力 ×２」用 targetAilment（異常狀態，不含畏縮、混亂、束縛）。",
      "被動「在黑暗中搖曳的靈魂」：機率倍率 ＝ 階級＋１（×４）綁在群魔亂舞（灼傷 30% 變 100%），是估算；異常擴散以「命中後對手灼傷即讓所有對手灼傷」近似。「修驗者教師的恐怖故事」的「降低隨機一種能力２階段」依「隨機抽選的效果」設定（預設當作沒發生）。",
      "石盤「首次訓練家招式後計數加速１」掛在城都的分析上，只算這個招式首次使出，是推測；「特攻提升時拍組招式威力提升９」+90% 依通用規則階級 × 10%，遊戲資料沒有直接給數字，是估算。「攻擊時賦予畏縮３」「招式後招式計量槽增加３」「招式次數回復２」依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤未編碼：「鬥陣時ＨＰ回復１」不計 HP 回復量。",
      "專屬幸運技能：「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」（PotentialItem 540000000549，PotentialLot 707006，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
