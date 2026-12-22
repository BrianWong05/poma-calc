/* 克拉拉＆呆殼獸（伽勒爾的樣子） — 來源：brybry 遊戲資料表（trainerId 10272000000，2026-12-14 取得，首次推出 2024-07-12）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10272000000",
    "releaseDate": "2024-07-12",
    "name": "克拉拉＆呆殼獸（伽勒爾的樣子）",
    "short": "克拉拉",
    "mon": "呆殼獸（伽勒爾的樣子）",
    "type": "poison",
    "weak": "ghost",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "strikeS",
    "tags": [
      "毒",
      "伽勒爾",
      "道館館主",
      "大姐姐",
      "表演家"
    ],
    "themeSkills": [
      {"tag": "毒", "hp": 24, "type": "poison", "atk": 24},
      {"tag": "伽勒爾", "hp": 7, "atk": 4},
      {"tag": "道館館主", "hp": 7, "atk": 4},
      {"tag": "大姐姐", "hp": 8, "atk": 5},
      {"tag": "表演家", "hp": 8, "atk": 5}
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
        21,
        76,
        127,
        336,
        380,
        424,
        556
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
        21,
        76,
        127,
        336,
        380,
        424,
        556
      ],
      "spd": [
        11,
        33,
        54,
        131,
        147,
        163,
        211
      ],
      "spe": [
        10,
        47,
        83,
        226,
        254,
        282,
        366
      ]
    },
    "moves": [
      {
        "id": 188,
        "name": "污泥炸彈",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 92,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "poison",
            "chance": 0.3
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 398,
        "name": "毒擊",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "phys",
        "power": 92,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "poison",
            "chance": 0.3
          }
        ],
        "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 6066,
        "name": "毒辣辣臂貝武器",
        "desc": "【開放條件】自己的下次物理招式威力增強或下次特殊招式威力增強處於提高狀態時【封印條件】自己的下次物理招式威力增強和下次特殊招式威力增強都未處於提高狀態時當自己的下次物理招式威力增強的提升階段高於下次特殊招式威力增強的提升階段時，招式的分類會變成物理。當自己的下次特殊招式威力增強的提升階段等於或高於下次物理招式威力增強的提升階段時，招式的分類會變成特殊。此招式對應的拍組極巨化招式的分類會維持在特殊不變。攻擊必定會命中。讓對手陷入中毒狀態。當此招式的分類為物理時，還會再發揮下列２種效果。降低對手的攻擊和防禦２階段。回復自己的ＨＰ。當此招式的分類為特殊時，還會再發揮下列２種效果。降低對手的特攻和特防２階段。讓自己變成下次計量槽消耗０狀態。",
        "group": "buddy",
        "type": "poison",
        "cat": "spec",
        "power": 240,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "poison"
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -2
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          },
          {
            "op": "freeNext",
            "who": "self"
          }
        ],
        "notes": "預設寫的是特殊分類；下次物理招式威力增強的階段比特殊高時，出招前變成物理分類（overrideIf，遊戲表 MonsterVariation form 2 的 6071，威力 240 相同）。物理分類的「回復自己的ＨＰ」遊戲資料沒有給回復量，不影響輸出，未編碼。攻擊必定會命中（引擎本來就當作命中）。",
        "requires": {
          "k": "or",
          "of": [
            "physBoost",
            "specialBoost"
          ]
        },
        "requiresLabel": "自己的下次物理或特殊招式威力增強要先提高",
        "overrideIf": {
          "cond": "physBoostHigher",
          "set": {
            "cat": "phys",
            "onHit": [
              {
                "op": "status",
                "who": "target",
                "kind": "poison"
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "atk",
                "n": -2
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -2
              }
            ]
          }
        }
      },
      {
        "id": 12720,
        "name": "人家有在磨練自己的咧",
        "desc": "提高自己的攻擊和特攻４階段。提高自己的擊中要害率３階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 4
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
      "id": 107900,
      "name": "超級完美無敵可愛之毒之光線",
      "desc": "自己的特攻提高得越多，威力就越大。",
      "group": "sync",
      "type": "poison",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spa"
    },
    "max": {
      "id": 7010,
      "name": "極巨酸毒",
      "desc": "提高我方全體拍組的特攻２階段。",
      "group": "max",
      "type": "poison",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "stat",
          "who": "allies",
          "stat": "spa",
          "n": 2
        }
      ],
      "notes": "MonsterVariation form 4（極巨化）：moveDynamax1Id 7010「極巨酸毒」（毒、特殊）、moveDynamax2Id 7009「極巨酸毒」（毒、物理）、moveDynamax3Id 7010，威力同為 400，效果都是提高我方全體拍組的特攻２階段。max 取第 1 招的特殊版（和 6066 的拍組極巨化招式分類維持特殊的說明一致），物理版 7009 在 otherMax。"
    },
    "otherMax": [
      {
        "id": 7009,
        "name": "極巨酸毒",
        "desc": "提高我方全體拍組的特攻２階段。",
        "group": "max",
        "type": "poison",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 99017501,
        "name": "毒毒全餐",
        "desc": "當使出「毒擊」攻擊成功時，會提高自己的下次物理招式威力增強１階段。當使出「污泥炸彈」攻擊成功時，會提高自己的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "moveId": 398,
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 188,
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
      {
        "id": 17071003,
        "name": "物理拍組極巨化招式後物理增強３",
        "desc": "使出物理拍組極巨化招式後，會提高自己的下次物理招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterMax",
            "cat": "phys",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 3
              }
            ]
          }
        ],
        "notes": "只有物理的拍組極巨化招式會觸發（afterMax + cat phys），也就是選物理版極巨酸毒（7009）時。"
      },
      {
        "id": 17071103,
        "name": "特殊拍組極巨化招式後特殊增強３",
        "desc": "使出特殊拍組極巨化招式後，會提高自己的下次特殊招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterMax",
            "cat": "spec",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 3
              }
            ]
          }
        ],
        "notes": "只有特殊的拍組極巨化招式會觸發（afterMax + cat spec）：max 是特殊版極巨酸毒（7010），選它時會觸發；otherMax 的物理版（7009）不會。"
      }
    ],
    "saPassive": {
      "id": 32013801,
      "name": "被克拉拉毒得像個傻瓜",
      "desc": "當領域為劇毒領域時，我方全體拍組不會陷入異常狀態。使出拍組極巨化招式後，會將領域變成劇毒領域。（劇毒領域會提高毒屬性的攻擊的威力。）領域變成劇毒領域的瞬間在場上時，會延長劇毒領域的持續時間。",
      "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
      "immuneIf": { "k": "zone", "type": "poison" },
      "triggers": [
        {
          "on": "afterMax",
          "do": [
            {
              "op": "zone",
              "type": "poison",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "poison",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：17014501 劇毒領域時異常無效Ｇ（我方全體不會陷入異常狀態，以 teamImmune 表示）、19051501 拍組極巨化招式後變成劇毒領域（劇毒領域 = 毒屬性領域，zone poison）、19026403 劇毒領域時間延長３（延長 3×10 = 30 秒，沿用其他拍組檔的 extends 編碼）。"
    },
    "grid": [
      {
        "cell": 1027200000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1027200001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1027200002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1027200003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1027200004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1027200005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027200006,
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
        "cell": 1027200007,
        "x": 0, "y": 4, "z": -4,
        "name": "拍組極巨化招式後計數加速２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 15011702,
          "triggers": [
            {
              "on": "afterMax",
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
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1027200008,
        "x": 0, "y": 5, "z": -5,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
        "cell": 1027200009,
        "x": 0, "y": -2, "z": 2,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1027200010,
        "x": -1, "y": -3, "z": 4,
        "name": "拍組極巨化招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17044501,
          "notes": "使出拍組極巨化招式後變成下次傷害防禦狀態：只影響我方受到的傷害，引擎不模擬，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組極巨化招式後，會讓自己變成下次傷害防禦狀態。（在下次傷害防禦狀態時，會讓受到的攻擊的傷害變成０，　讓拍組招式等部分攻擊的傷害減半。發揮效果後，便會解除此狀態。）"
      },
      {
        "cell": 1027200011,
        "x": 1, "y": -4, "z": 3,
        "name": "攻擊時命中率下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18049109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。"
      },
      {
        "cell": 1027200012,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1027200013,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1027200014,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1027200015,
        "x": 3, "y": 1, "z": -4,
        "name": "毒擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 398,
        "value": 4
      },
      {
        "cell": 1027200016,
        "x": 2, "y": 2, "z": -4,
        "name": "毒擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 398,
        "value": 4
      },
      {
        "cell": 1027200017,
        "x": 1, "y": 3, "z": -4,
        "name": "毒擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 398,
        "value": 4
      },
      {
        "cell": 1027200018,
        "x": 3, "y": 2, "z": -5,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1027200019,
        "x": 2, "y": 3, "z": -5,
        "name": "攻擊時賦予混亂４",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17047404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1027200020,
        "x": 1, "y": 4, "z": -5,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在 HP 全滿狀態上場時變成挺住狀態：只影響我方生存，引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1027200021,
        "x": 3, "y": 3, "z": -6,
        "name": "首次上場時物理增強１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17071801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1027200022,
        "x": 2, "y": 4, "z": -6,
        "name": "拍組招式後賦予物理增強(２)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17065709,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1027200023,
        "x": -2, "y": 1, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1027200024,
        "x": -3, "y": 1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1027200025,
        "x": -2, "y": 0, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027200026,
        "x": -3, "y": 0, "z": 3,
        "name": "污泥炸彈：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 188,
        "value": 4
      },
      {
        "cell": 1027200027,
        "x": -1, "y": -1, "z": 2,
        "name": "污泥炸彈：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 188,
        "value": 4
      },
      {
        "cell": 1027200028,
        "x": -2, "y": -1, "z": 3,
        "name": "污泥炸彈：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 188,
        "value": 4
      },
      {
        "cell": 1027200029,
        "x": -3, "y": -1, "z": 4,
        "name": "首次上場時特殊增強１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17071901,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1027200030,
        "x": -1, "y": -2, "z": 3,
        "name": "對手中毒時威力↑５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012705,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "等級 5 → 招式威力 +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1027200031,
        "x": -2, "y": -2, "z": 4,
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
        "cell": 1027200032,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027200033,
        "x": 3, "y": -2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1027200034,
        "x": 2, "y": -2, "z": 0,
        "name": "毒擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 398,
        "value": 4
      },
      {
        "cell": 1027200035,
        "x": 1, "y": -2, "z": 1,
        "name": "毒擊：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 398,
        "value": 4
      },
      {
        "cell": 1027200036,
        "x": 3, "y": -3, "z": 0,
        "name": "毒擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 398,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 398,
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
        "cell": 1027200037,
        "x": 2, "y": -3, "z": 1,
        "name": "拍組招式後附帶回復",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17045501,
          "notes": "附帶回復的持續 HP 效果不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1027200038,
        "x": 1, "y": -3, "z": 2,
        "name": "上場時攻擊提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18045902,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1027200039,
        "x": 3, "y": -4, "z": 1,
        "name": "拍組極巨化招式後場地招式計量槽加速",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 19029001,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1027200040,
        "x": 2, "y": -4, "z": 2,
        "name": "對手中毒時拍組極巨化招式提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16017803,
          "power": [
            {
              "scope": "max",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "等級 3 → 拍組極巨化招式威力 +30%（通用規則：等級 × 10%）；條件「對手陷入中毒或劇毒」以 targetStatusKind poison 表示（劇毒一併算）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的拍組極巨化招式的威力。"
      },
      {
        "cell": 1027200041,
        "x": -1, "y": 2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027200042,
        "x": -2, "y": 3, "z": -1,
        "name": "混亂無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1027200043,
        "x": -1, "y": 3, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1027200044,
        "x": -3, "y": 4, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1027200045,
        "x": -2, "y": 4, "z": -2,
        "name": "污泥炸彈：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 188,
        "value": 4
      },
      {
        "cell": 1027200046,
        "x": -3, "y": 5, "z": -2,
        "name": "污泥炸彈：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 188,
        "value": 4
      },
      {
        "cell": 1027200047,
        "x": -1, "y": 4, "z": -3,
        "name": "污泥炸彈：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 188,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 188,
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
        "cell": 1027200048,
        "x": -2, "y": 5, "z": -3,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1027200049,
        "x": -3, "y": 6, "z": -3,
        "name": "人家有在磨練自己的咧：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12720,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12720,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12720,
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
        "cell": 1027200050,
        "x": -1, "y": 5, "z": -4,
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
        "cell": 1027200051,
        "x": -2, "y": 6, "z": -4,
        "name": "拍組招式後賦予特殊增強(２)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17072009,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1027200052,
        "x": 0, "y": 3, "z": -3,
        "name": "超級完美無敵可愛之毒之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 107900,
        "value": 25
      },
      {
        "cell": 1027200053,
        "x": 0, "y": -3, "z": 3,
        "name": "超級完美無敵可愛之毒之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 107900,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 16013504,
        "name": "對手中毒時拍組招式↑４",
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。",
        "key": "ex16013504",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "targetStatusKind",
              "kind": "poison"
            }
          }
        ],
        "notes": "等級 4 → 拍組招式威力 +40%（通用規則：等級 × 10%，遊戲資料沒有倍率數字，估算值）；條件「對手陷入中毒或劇毒」以 targetStatusKind poison 表示（劇毒一併算）。克拉拉專用潛能餅乾１（itemId 540000000055）。"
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
        "notes": "等級 3 → +30%（通用規則：等級 × 10%）。塔專用潛能餅乾（itemId 540000000497，PotentialLot 707006 三選一之一）。"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "key": "ex16010305",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。塔專用潛能餅乾（itemId 540000000497，PotentialLot 707006 三選一之一）。"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "key": "ex17085605",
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
        "notes": "塔專用潛能餅乾（itemId 540000000497，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-07-12 核對 PoMaTools 的 _startDate（2024-07-12T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 strikeS（2024-07-12 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "寶可夢形態：MonsterBase formId 80008「伽勒爾的樣子」（lsd monster_form），名稱依 monsterNameId 2000800031 取 lsd monster_name「呆殼獸」（Monster 表的 monsterBaseId 是 2000800032，monsterNameId 相同）。MonsterBase 2000800032 另有 formPassiveId 99017601，lsd 沒有這個被動的名稱和說明。PassiveSkillElement 裡它引用 6066 和 6071（毒辣辣臂貝武器的特殊版和物理版），推測就是讓這招依下次物理／特殊威力增強切換分類的隱藏被動；這個行為已用 6066 的 overrideIf 編碼，不另外編碼。",
      "毒辣辣臂貝武器（6066）：出招前看自己的下次物理和特殊招式威力增強，物理比較高就變成物理分類，一樣高或特殊比較高就是特殊分類；兩種都沒有提高時不能用。",
      "極巨化：MonsterVariation form 4（極巨化形態），max 是第 1 招的特殊版「極巨酸毒」（7010，提高我方全體拍組的特攻２階段），物理版（7009）在 otherMax。引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。被動「物理拍組極巨化招式後物理增強３」選物理版時觸發，「特殊拍組極巨化招式後特殊增強３」選特殊版時觸發。",
      "被動「毒毒全餐」：使出毒擊攻擊成功後提高自己的下次物理招式威力增強１階段、使出污泥炸彈攻擊成功後提高自己的下次特殊招式威力增強１階段。",
      "拍組招式「超級完美無敵可愛之毒之光線」的「自己的特攻提高得越多，威力就越大」依引擎既有的 powerByStatStage（每階 +16.7%、上限 +100%，沿用其他拍組檔的估算值）編碼。",
      "超覺醒被動「被克拉拉毒得像個傻瓜」（TrainerSpecialAwaking 32013801，2024-12-01 開放，超覺醒 5 解鎖）：拍組極巨化招式後領域變成劇毒領域（毒屬性領域）並延長 30 秒；劇毒領域時我方全體不會陷入異常狀態。",
      "石盤有機率的效果（毒擊／污泥炸彈招式計量槽增加３ 40%、招式次數回復２ 30%、混亂 50%）依「有機率的追加效果」設定（預設當作沒發生）；「攻擊時命中率下降９」說明沒有機率，編成 100%；「對手中毒時威力↑５」+50%、「對手中毒時拍組極巨化招式提升３」+30% 是通用規則（等級 × 10%）的估算值。「依攻擊升幅拍組招式↑」依官方效果資料 16010601 逐階計算。",
      "未編碼：石盤「拍組極巨化招式後下次傷害防禦」「無傷上場時挺住」「拍組招式後附帶回復」只影響我方生存或 HP。「解除異常狀態」「解除妨害狀態」用引擎的 cureFirst、「混亂無效」用 immune 表示；人家有在磨練自己的咧是訓練家招式，只會觸發 afterTrainer，掛在它上面的石盤依規則用 afterTrainer 加 moveId。",
      "專屬幸運技能：克拉拉專用潛能餅乾１（itemId 540000000055，PotentialLot 60071）「對手中毒時拍組招式↑４」；塔專用潛能餅乾（itemId 540000000497，PotentialLot 707006）三選一：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
