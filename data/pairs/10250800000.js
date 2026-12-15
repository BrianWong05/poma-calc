/* 彩豆（制服）＆怪力 — 來源：brybry 2.75 遊戲資料表（trainerId 10250800000）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10250800000",
    "releaseDate": "2026-11-12",
    "name": "彩豆（制服）＆怪力",
    "short": "彩豆",
    "mon": "怪力",
    "type": "fighting",
    "weak": "fairy",
    "role": "sprint",
    "rarity": 5,
    "category": "pokefairEx",
    "exRole": "field",
    "tags": [
      "格鬥",
      "伽勒爾",
      "道館館主",
      "鍛鍊精壯的身體",
      "甜點愛好者"
    ],
    "themeSkills": [
      {"tag": "格鬥", "type": "fighting", "atk": 24, "spe": 24},
      {"tag": "伽勒爾", "atk": 4, "spe": 7},
      {"tag": "道館館主", "atk": 4, "spe": 7},
      {"tag": "鍛鍊精壯的身體", "atk": 5, "spe": 8},
      {"tag": "甜點愛好者", "atk": 5, "spe": 8}
    ],
    "stats": {
      "hp": [
        102,
        178,
        250,
        536,
        596,
        656,
        836
      ],
      "atk": [
        16,
        75,
        132,
        352,
        400,
        448,
        592
      ],
      "def": [
        17,
        39,
        60,
        137,
        153,
        169,
        217
      ],
      "spa": [
        14,
        57,
        96,
        261,
        297,
        333,
        441
      ],
      "spd": [
        16,
        39,
        60,
        148,
        164,
        180,
        228
      ],
      "spe": [
        14,
        54,
        93,
        247,
        279,
        311,
        407
      ]
    },
    "moves": [
      {
        "id": 223,
        "name": "爆裂拳",
        "desc": "讓對手陷入混亂狀態。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 198,
        "acc": 50,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "confusion"
          }
        ],
        "anim": 3.78,
        "animTotal": 6
      },
      {
        "id": 8221,
        "name": "伽勒爾的熱情",
        "desc": "提高我方全體拍組的下次物理招式威力增強１階段。讓我方場地變成伽勒爾鬥陣（物理）。伽勒爾鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有伽勒爾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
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
            "cat": "phys",
            "n": 1
          },
          {
            "op": "circle",
            "key": "galar_phys",
            "name": "伽勒爾鬥陣（物理）",
            "cat": "phys",
            "tag": "伽勒爾"
          }
        ],
        "notes": "伽勒爾鬥陣（物理）的「減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依伽勒爾標籤數量計算（基本 10%，我方每有 1 對伽勒爾標籤拍組再 +10%，最多 40%；彩豆自己也算 1 對，所以只有她 1 對時是 +20%）。",
        "anim": 0.95,
        "animTotal": 6.7
      },
      {
        "id": 6244,
        "name": "剛強破壞之十字劈",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時攻擊必定會命中。容易擊中要害。即使對象為複數，招式的威力也不會降低。擊中對手要害時，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "group": "buddy",
        "type": "fighting",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "critStage": 1,
        "noSpread": true,
        "lockedUntilTeamSync": true,
        "onCrit": [
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 1
          }
        ],
        "notes": "Move 標籤 SureHit：攻擊必定會命中（引擎本來就當作命中）。",
        "anim": 5.94,
        "animTotal": 9.3
      },
      {
        "id": 12508,
        "name": "心懷敬意！",
        "desc": "自己發動拍組招式所需的行動數會減少２次。提高自己的攻擊和命中率６階段。讓自己變成下次必中要害狀態。",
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
            "stat": "atk",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 6
          },
          {
            "op": "critNext",
            "who": "self"
          }
        ],
        "anim": 1.35,
        "animTotal": 6.5
      }
    ],
    "sync": {
      "id": 130000,
      "name": "擊碎牆壁之格鬥衝擊",
      "desc": "當對手陷入混亂狀態時，威力會提高。",
      "group": "sync",
      "type": "fighting",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": "targetConfused",
          "mult": 2,
          "label": "對手混亂"
        }
      ],
      "notes": "「當對手陷入混亂狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。",
      "animTotal": 2.05
    },
    "max": {
      "id": 7056,
      "name": "超極巨會心一擊",
      "desc": "提高我方全體拍組的擊中要害率３階段。",
      "group": "max",
      "type": "fighting",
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
          "stat": "crit",
          "n": 3
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 與 moveDynamax3Id 都是此招式（第 2、4 招沒有對應的極巨化招式）。",
      "animTotal": 5
    },
    "passives": [
      {
        "id": 29030801,
        "name": "伽勒爾的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有伽勒爾標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "galarRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "伽勒爾",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ],
        "notes": "多隊模式的說明與道館無關。"
      },
      {
        "id": 99051001,
        "name": "震撼心靈的拳頭",
        "desc": "當自己將我方場地變成任一鬥陣時，會讓發動拍組招式所需的行動數減少１次。當自己將我方場地變成任一鬥陣時，會提高我方全體拍組的下次拍組招式威力增強５階段。我方場地變成伽勒爾鬥陣（物理）的瞬間在場上時，會延長伽勒爾鬥陣（物理）的持續時間。",
        "triggers": [
          {
            "on": "selfSetCircle",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "circle",
            "key": "galar_phys",
            "sec": 30
          }
        ],
        "notes": "PassiveSkillChild：15015901 自身引發鬥陣時計數加速1、18131009 自身引發鬥陣時賦予拍組招式增強(５)Ｇ9、19065703 伽勒爾鬥陣（物理）時間延長3（等級 3 → +30 秒）。"
      },
      {
        "id": 99051101,
        "name": "呃啊！乾脆砸毀一切吧！",
        "desc": "拍組極巨化招式的攻擊對象會變成全體。受到此被動技能效果影響的拍組極巨化招式的攻擊，即使對象為複數，威力也不會降低。使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。使出拍組極巨化招式後，會將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）",
        "maxTargetsAll": true,
        "maxHitsAllNoSpread": true,
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "syncCd",
                "n": -2
              },
              {
                "op": "zone",
                "type": "fighting"
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：23011401 拍組極巨化招式全體化、15011702 拍組極巨化招式後計數加速2、19071301 拍組極巨化招式後變成拳頭領域。"
      },
      {
        "id": 17097101,
        "name": "首次拍組招式後賦予物理爆擊Ｇ",
        "desc": "首次使出拍組招式時，會讓對手全體拍組陷入物理招式爆擊狀態。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "break",
                "who": "opps",
                "cat": "phys"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32023301,
      "name": "伽勒爾空手道的天才",
      "desc": "當我方場地為任一鬥陣時，會提高我方全體拍組的拍組招式的威力。在訓練家使出招式時，會提高自己的下次物理招式威力增強２階段。",
      "power": [
        {
          "scope": "sync",
          "value": 0.2,
          "cond": "anyCircle",
          "who": "allies"
        }
      ],
      "triggers": [
        {
          "on": "afterTrainer",
          "do": [
            {
              "op": "upNext",
              "who": "self",
              "cat": "phys",
              "n": 2
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：16017302 鬥陣時拍組招式↑Ｇ2（等級 2 → 我方全體拍組招式威力 +20%）、17091609 訓練家出招後賦予物理增強(２)9。「在訓練家使出招式時」依英文官方文本（when its Trainer uses a move）解讀為自己的訓練家招式；若其實是任何訓練家出招都觸發，需另加 allyTrainer。"
    },
    "grid": [
      {
        "cell": 1025080000,
        "x": -1, "y": 1, "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025080001,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025080002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025080003,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025080004,
        "x": 1, "y": 0, "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025080005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025080006,
        "x": 0, "y": 2, "z": -2,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1025080007,
        "x": 0, "y": 4, "z": -4,
        "name": "擊中要害時下次不消耗計量槽9",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17043909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "crit",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            },
            {
              "on": "afterSync",
              "if": "crit",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            },
            {
              "on": "afterMax",
              "if": "crit",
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
        "desc": "擊中對手要害時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1025080008,
        "x": 1, "y": 3, "z": -4,
        "name": "伽勒爾的熱情：首次訓練家招式後變成拳頭領域",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 8221,
        "effect": {
          "id": 19073401,
          "triggers": [
            {
              "on": "afterTrainer",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "fighting"
                }
              ]
            }
          ],
          "notes": "這格掛在「伽勒爾的熱情」上，但效果寫的是「在訓練家首次使出招式時」；若照格式加上 moveId 8221 就永遠不會觸發，所以不限定招式，當作自己的訓練家首次出招時觸發。"
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）"
      },
      {
        "cell": 1025080009,
        "x": 0, "y": -2, "z": 2,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "statImmune": [
            "def"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1025080010,
        "x": 0, "y": -4, "z": 4,
        "name": "超極巨會心一擊：威力+200",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "power",
        "moveId": 7056,
        "value": 200
      },
      {
        "cell": 1025080011,
        "x": -1, "y": -3, "z": 4,
        "name": "拍組極巨化招式後伽勒爾的熱情次數回復1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8221,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "使出拍組極巨化招式後，伽勒爾的熱情的使用次數回復 1（可以用第 3 次）。"
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會幫自己的「伽勒爾的熱情」的使用次數回復１次。"
      },
      {
        "cell": 1025080012,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025080013,
        "x": 3, "y": -1, "z": -2,
        "name": "混亂無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": null,
          "immune": [
            "confusion"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1025080014,
        "x": 2, "y": 0, "z": -2,
        "name": "爆裂拳：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 223,
        "value": 4
      },
      {
        "cell": 1025080015,
        "x": 1, "y": 1, "z": -2,
        "name": "爆裂拳：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 223,
        "value": 4
      },
      {
        "cell": 1025080016,
        "x": 3, "y": 0, "z": -3,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1025080017,
        "x": 2, "y": 1, "z": -3,
        "name": "對手混亂時威力提升3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13011803,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "targetConfused"
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1025080018,
        "x": 1, "y": 2, "z": -3,
        "name": "爆裂拳：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 223,
        "value": 4
      },
      {
        "cell": 1025080019,
        "x": 3, "y": 1, "z": -4,
        "name": "拍組招式瞄準要害１",
        "energy": 9,
        "orbs": 108,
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
        "cell": 1025080020,
        "x": 2, "y": 2, "z": -4,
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
              "perStage": 0.167,
              "stat": "atk",
              "cap": 1,
              "value": 0
            }
          ],
          "notes": "每提高 1 階攻擊，拍組招式威力 +16.7%，最多 +100%（攻擊 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1025080021,
        "x": -2, "y": 1, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1025080022,
        "x": -3, "y": 1, "z": 2,
        "name": "攻擊下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": null,
          "statImmune": [
            "atk"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1025080023,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025080024,
        "x": -1, "y": -1, "z": 2,
        "name": "剛強破壞之十字劈：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6244,
        "value": 4
      },
      {
        "cell": 1025080025,
        "x": -3, "y": 0, "z": 3,
        "name": "剛強破壞之十字劈：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6244,
        "value": 4
      },
      {
        "cell": 1025080026,
        "x": -2, "y": -1, "z": 3,
        "name": "伽勒爾的熱情：招式後招式計量槽增加4",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 8221,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 8221,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025080027,
        "x": -1, "y": -2, "z": 3,
        "name": "鬥陣時ＨＰ回復1",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1025080028,
        "x": -3, "y": -1, "z": 4,
        "name": "自身引發鬥陣時賦予物理增強(１)Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17099709,
          "triggers": [
            {
              "on": "selfSetCircle",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當自己將我方場地變成任一鬥陣時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1025080029,
        "x": -2, "y": -2, "z": 4,
        "name": "拍組極巨化招式後計數加速1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15011701,
          "triggers": [
            {
              "on": "afterMax",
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
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1025080030,
        "x": 1, "y": -2, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025080031,
        "x": 2, "y": -3, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025080032,
        "x": 3, "y": -4, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025080033,
        "x": 1, "y": -3, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1025080034,
        "x": 2, "y": -4, "z": 2,
        "name": "剛強破壞之十字劈：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6244,
        "value": 4
      },
      {
        "cell": 1025080035,
        "x": 3, "y": -5, "z": 2,
        "name": "剛強破壞之十字劈：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6244,
        "value": 4
      },
      {
        "cell": 1025080036,
        "x": 1, "y": -4, "z": 3,
        "name": "鬥陣時招式計量槽加速2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ],
          "notes": "有鬥陣時計量槽累積 ×[1＋2×25%÷拍組數]（巴哈姆特、seppin 實測公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1025080037,
        "x": 2, "y": -5, "z": 3,
        "name": "剛強破壞之十字劈：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6244,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 6244,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025080038,
        "x": 3, "y": -6, "z": 3,
        "name": "對手混亂時拍組招式↑5",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16011105,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "targetConfused"
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1025080039,
        "x": 1, "y": -5, "z": 4,
        "name": "依攻擊升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013401,
          "power": [
            {
              "scope": "move",
              "perStage": 0.05,
              "stat": "atk",
              "cap": 0.3,
              "value": 0
            }
          ],
          "notes": "每提高 1 階攻擊，招式威力 +5%，最多 +30%（攻擊 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1025080040,
        "x": 2, "y": -6, "z": 4,
        "name": "必中化",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1025080041,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1025080042,
        "x": -2, "y": 3, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1025080043,
        "x": -3, "y": 4, "z": -1,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": null,
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1025080044,
        "x": -1, "y": 3, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1025080045,
        "x": -2, "y": 4, "z": -2,
        "name": "爆裂拳：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 223,
        "value": 4
      },
      {
        "cell": 1025080046,
        "x": -3, "y": 5, "z": -2,
        "name": "爆裂拳：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 223,
        "value": 4
      },
      {
        "cell": 1025080047,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "攻擊混亂中的對手時攻擊↓9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": "targetConfused",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1025080048,
        "x": -2, "y": 5, "z": -3,
        "name": "爆裂拳：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 223,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 223,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1025080049,
        "x": -3, "y": 6, "z": -3,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1025080050,
        "x": -1, "y": 5, "z": -4,
        "name": "拳頭領域時間延長3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19056503,
          "extends": [
            {
              "field": "zone",
              "key": "fighting",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成拳頭領域的瞬間在場上時，會延長拳頭領域的持續時間。"
      },
      {
        "cell": 1025080051,
        "x": -2, "y": 6, "z": -4,
        "name": "首次危機時ＨＰ回復4",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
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
        "cell": 1025080052,
        "x": 0, "y": 3, "z": -3,
        "name": "擊碎牆壁之格鬥衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 130000,
        "value": 25
      },
      {
        "cell": 1025080053,
        "x": 0, "y": -3, "z": 3,
        "name": "擊碎牆壁之格鬥衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 130000,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加9",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "key": "ex13010603",
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ]
      },
      {
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速1",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
            "on": "teamSync",
            "first": true,
            "moveId": 130000,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速1。第二段用 teamSync（拍組倒數重設之後才觸發）並限定自己的拍組招式 130000，這樣 −1 才不會被倒數重設蓋掉。"
      }
    ],
    "notes": [
      "伽勒爾的熱情的鬥陣「減輕傷害」部分不影響輸出，未編碼。",
      "極巨化：遊戲裡極巨化後第 1、3 招位置變成「超極巨會心一擊」（第 2、4 招沒有極巨化招式）；引擎把極巨化當成每場一次的單一行動。",
      "被動「呃啊！乾脆砸毀一切吧！」讓拍組極巨化招式打對手全體且不降威力，使出後拍組倒數 −2 並變成拳頭領域（格鬥屬性威力 ×1.5，持續時間由引擎設定決定）。",
      "超覺醒被動「伽勒爾空手道的天才」：鬥陣時我方全體拍組招式威力 +20%（子技能 16017302 等級 2）；「在訓練家使出招式時」依英文官方文本解讀為自己的訓練家招式（afterTrainer），另一種讀法是任何訓練家出招都觸發（allyTrainer），未採用。",
      "擊碎牆壁之格鬥衝擊「對手混亂時威力提高」的倍率不在遊戲資料裡，依通用規則 ×2。",
      "石盤「伽勒爾的熱情：首次訓練家招式後變成拳頭領域」掛在伽勒爾的熱情上，但條件是訓練家首次出招；這裡當作自己的訓練家首次出招時觸發，不限定招式。",
      "石盤未編碼「鬥陣時ＨＰ回復1」：回復 HP，不影響輸出。",
      "石盤未編碼「攻擊混亂中的對手時攻擊↓9」：降低對手的攻擊，不影響我方輸出（引擎也沒有追蹤對手攻擊）。",
      "剛強破壞之十字劈的開放條件「我方隊伍使出１次拍組招式時」由引擎的 lockedUntilTeamSync 處理（任何隊友使出拍組招式都會開放，使出後再度封印）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
