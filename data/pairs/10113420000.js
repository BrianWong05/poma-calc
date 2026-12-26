/* 阿蜜（學院）＆佛烈托斯 — 來源：brybry 遊戲資料表（trainerId 10113420000，2026-12-14 取得，首次推出 2025-11-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10113420000",
    "releaseDate": "2025-11-14",
    "name": "阿蜜（學院）＆佛烈托斯",
    "short": "阿蜜（學院）",
    "mon": "佛烈托斯",
    "type": "bug",
    "weak": "fire",
    "role": "support",
    "rarity": 5,
    "category": "special",
    "exRole": "field",
    "tags": [
      "蟲",
      "城都",
      "道館館主",
      "特別服裝",
      "帕希歐學院"
    ],
    "themeSkills": [
      {"tag": "蟲", "hp": 60},
      {"tag": "城都", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "特別服裝", "hp": 15},
      {"tag": "帕希歐學院", "hp": 15}
    ],
    "stats": {
      "hp": [
        102,
        181,
        256,
        553,
        617,
        681,
        873
      ],
      "atk": [
        12,
        29,
        44,
        110,
        122,
        134,
        170
      ],
      "def": [
        26,
        69,
        108,
        262,
        294,
        326,
        422
      ],
      "spa": [
        10,
        30,
        48,
        125,
        141,
        157,
        205
      ],
      "spd": [
        19,
        59,
        95,
        238,
        270,
        302,
        398
      ],
      "spe": [
        8,
        45,
        81,
        224,
        252,
        280,
        364
      ]
    },
    "moves": [
      {
        "id": 405,
        "name": "蟲鳴",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "bug",
        "cat": "spec",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.1
          }
        ]
      },
      {
        "id": 8204,
        "name": "城都的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成城都鬥陣（特殊）。城都鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有城都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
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
        "notes": "城都鬥陣（特殊）的「減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依城都標籤數量計算。"
      },
      {
        "id": 6160,
        "name": "無私奉獻之鐵壁",
        "desc": "【開放條件】我方場地變成城都鬥陣（特殊）時【封印條件】無提高我方全體拍組的防禦和特防２階段。提高我方全體拍組的下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "steel",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "allyAll",
        "requires": {
          "k": "circle",
          "key": "johto_spec"
        },
        "requiresLabel": "我方場地變成城都鬥陣（特殊）時",
        "opensOnce": true,
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 1
          }
        ],
        "notes": "變化招式，效果放 onUse。"
      },
      {
        "id": 11137,
        "name": "這就幫你治療喔",
        "desc": "讓我方變成附帶回復狀態。讓我方變成下次必中要害狀態。提高我方的下次特殊招式威力增強３階段。",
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
            "op": "critNext",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "who": "allyTarget",
            "cat": "spec",
            "n": 3
          }
        ],
        "notes": "「讓我方變成附帶回復狀態」是持續回復 HP，引擎沒有這個狀態，未編碼。目標是我方單體，用 allyTarget 表示。"
      }
    ],
    "sync": {
      "id": 123400,
      "name": "用鋼鐵外殼防守到底之蟲之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "bug",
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
        "id": 99035101,
        "name": "鐵壁護衛的體貼",
        "desc": "當自己首次將我方場地變成城都鬥陣（特殊）時，將會發揮下列所有效果。提高我方全體拍組的特攻４階段。提高我方全體拍組的擊中要害率３階段。讓我方全體拍組變成挺住狀態。",
        "triggers": [
          {
            "on": "selfSetCircle",
            "firstForTrigger": true,
            "if": {
              "k": "setField",
              "key": "johto_spec"
            },
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spa",
                "n": 4
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 3
              }
            ]
          }
        ],
        "notCounted": "挺住狀態：不計算我方受到的傷害。",
        "notes": "PassiveSkillChild：18125204、18125303、17088701。「當自己首次將我方場地變成城都鬥陣（特殊）時」用 selfSetCircle＋firstForTrigger＋setField（johto_spec）。"
      },
      {
        "id": 99035201,
        "name": "直到最後都不放棄的鋼鐵之心",
        "desc": "使出招式攻擊成功時，會讓對手陷入特殊招式爆擊狀態。上述效果針對各個對手僅會發揮１次。使出招式攻擊成功時，會降低對手的特防２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "oncePerTarget": true,
            "do": [
              {
                "op": "break",
                "who": "hitTargets",
                "cat": "spec"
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
                "n": -2
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：17097701、18118509。特殊招式爆擊狀態每個對手各一次（oncePerTarget）；降低特防２階段每次攻擊成功都發揮。"
      },
      {
        "id": 17088909,
        "name": "城都鬥陣（特殊）時招式後下次不消耗計量槽9",
        "desc": "當我方場地為城都鬥陣（特殊）且招式成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "if": {
              "k": "circle",
              "key": "johto_spec"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「我方場地為城都鬥陣（特殊）且招式成功時，自己下次計量槽消耗０」：用 afterMoveOrTrainer（寶可夢招式、道具類招式和訓練家招式）＋ requireHit，並以城都鬥陣（特殊）存在為條件。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011342000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011342001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011342002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011342003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011342004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011342005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011342006,
        "x": 1, "y": 1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011342007,
        "x": 2, "y": 1, "z": -3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011342008,
        "x": 1, "y": 2, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011342009,
        "x": 3, "y": 1, "z": -4,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1011342010,
        "x": 2, "y": 2, "z": -4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011342011,
        "x": 1, "y": 3, "z": -4,
        "name": "蟲鳴：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 405,
        "value": 3
      },
      {
        "cell": 1011342012,
        "x": 3, "y": 2, "z": -5,
        "name": "蟲鳴：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 405,
        "value": 3
      },
      {
        "cell": 1011342013,
        "x": 2, "y": 3, "z": -5,
        "name": "蟲鳴：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 405,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 405,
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
        "cell": 1011342014,
        "x": 1, "y": 4, "z": -5,
        "name": "攻擊時賦予束縛9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17061709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap"
                }
              ]
            }
          ],
          "notes": "等級 9 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1011342015,
        "x": 3, "y": 3, "z": -6,
        "name": "蟲鳴：下降機率提升４",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 405,
        "effect": {
          "id": 22010304,
          "statDropChanceMultiplier": 5,
          "notes": "下降機率提升４：依官方效果資料 22010304，成功率變成 5 倍。只提高蟲鳴本身的追加效果：蟲鳴的特防−1 10% → 50%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1011342016,
        "x": 2, "y": 4, "z": -6,
        "name": "首次拍組招式後訓練家招式次數回復1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16020601,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 11137,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 8204,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式是這就幫你治療喔（11137）和道具城都的分析（8204）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      },
      {
        "cell": 1011342017,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011342018,
        "x": -3, "y": 0, "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011342019,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011342020,
        "x": -2, "y": -1, "z": 3,
        "name": "蟲鳴：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 405,
        "value": 3
      },
      {
        "cell": 1011342021,
        "x": -3, "y": -1, "z": 4,
        "name": "蟲鳴：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 405,
        "value": 3
      },
      {
        "cell": 1011342022,
        "x": -1, "y": -2, "z": 3,
        "name": "蟲鳴：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 405,
        "value": 3
      },
      {
        "cell": 1011342023,
        "x": -2, "y": -2, "z": 4,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1011342024,
        "x": -3, "y": -2, "z": 5,
        "name": "僅限一次再次挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17062701,
          "notes": "挺住的效果使 HP 剩下 1 時再次變成挺住狀態：引擎不模擬挺住，未編碼。"
        },
        "encoded": false,
        "desc": "除了特定情況之外，首次以挺住的效果使ＨＰ剩下１時，會讓自己再次變成挺住狀態。"
      },
      {
        "cell": 1011342025,
        "x": -1, "y": -3, "z": 4,
        "name": "寶可夢出招後ＨＰ回復Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11016109,
          "notes": "在寶可夢使出招式時回復我方全體 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "在寶可夢使出招式時，會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1011342026,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011342027,
        "x": 2, "y": -3, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011342028,
        "x": 1, "y": -3, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011342029,
        "x": 3, "y": -4, "z": 1,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1011342030,
        "x": 2, "y": -4, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011342031,
        "x": 1, "y": -4, "z": 3,
        "name": "鬥陣時攻擊招式威力↓2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "我方場地為任一鬥陣時減輕受到招式攻擊的傷害：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1011342032,
        "x": 3, "y": -5, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011342033,
        "x": 2, "y": -5, "z": 3,
        "name": "無私奉獻之鐵壁：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6160,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6160,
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
        "cell": 1011342034,
        "x": 1, "y": -5, "z": 4,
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
              "on": "afterTrainer",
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
          "notes": "「訓練家首次使出招式時」：這格掛在城都的分析上，所以只算這個招式首次使出（推測）。"
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1011342035,
        "x": 3, "y": -6, "z": 3,
        "name": "鬥陣時招式計量槽加速2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12012402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ],
          "notes": "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1011342036,
        "x": 2, "y": -6, "z": 4,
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
        "cell": 1011342037,
        "x": -2, "y": 2, "z": 0,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011342038,
        "x": -1, "y": 2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011342039,
        "x": -3, "y": 3, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011342040,
        "x": -2, "y": 3, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011342041,
        "x": -1, "y": 3, "z": -2,
        "name": "這就幫你治療喔：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11137,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11137,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11137,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011342042,
        "x": -3, "y": 4, "z": -1,
        "name": "這就幫你治療喔：我方中招後賦予特殊增強(１)9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11137,
        "effect": {
          "id": 17061309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11137,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1011342043,
        "x": -2, "y": 4, "z": -2,
        "name": "首次危機時ＨＰ回復2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11010102,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1011342044,
        "x": -1, "y": 4, "z": -3,
        "name": "城都鬥陣（特殊）時拍組招式↑Ｇ2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16031302,
          "power": [
            {
              "scope": "sync",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "circle",
                "key": "johto_spec"
              }
            }
          ],
          "notes": "等級 2 → 我方全體拍組的拍組招式威力 +20%（官方效果資料 16031302）。"
        },
        "encoded": true,
        "desc": "當我方場地為城都鬥陣（特殊）時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1011342045,
        "x": -3, "y": 5, "z": -2,
        "name": "首次攻擊時變成玉蟲領域",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19062301,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "bug",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成玉蟲領域。（玉蟲領域會提高蟲屬性的攻擊的威力。）"
      },
      {
        "cell": 1011342046,
        "x": 0, "y": 3, "z": -3,
        "name": "用鋼鐵外殼防守到底之蟲之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 123400,
        "value": 25
      },
      {
        "cell": 1011342047,
        "x": 0, "y": -3, "z": 3,
        "name": "用鋼鐵外殼防守到底之蟲之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 123400,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。",
        "key": "arcLucky11011109"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ1",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087201"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ3",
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
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10113420000.json）核對：體系 support、EX 體系 field、★5、格子 48 格；PoMaTools 標記有 EX 立繪（hasEX），EX 立繪只記在這裡。首次推出日期核對 PoMaTools 的 _startDate（1763100000000 = 2025-11-14T06:00:00Z）。",
      "這組拍組在遊戲資料裡沒有超覺醒被動、超級進化、極巨化招式或形態切換（MonsterVariation 無對應列、formPassiveId 0）；Move 表的 Trainer 沒有 EX 體系欄位，EX 體系以 PoMaTools 為準。拍組招式「用鋼鐵外殼防守到底之蟲之光線」沒有追加效果。",
      "蟲鳴「有 10% 機率降低對手特防」依「有機率的追加效果」設定（預設當作沒發生）。「城都的分析」是道具類招式（Move 表 u3 = 2，group item），消耗計量槽 2；城都鬥陣（特殊）編碼為 johto_spec 鬥陣（城都標籤），傷害減輕部分未模擬。「這就幫你治療喔」是訓練家招式（group trainer），附帶回復狀態未模擬。",
      "「無私奉獻之鐵壁」是變化類同步招式（不造成傷害），效果放 onUse。",
      "被動「鐵壁護衛的體貼」：「讓我方全體拍組變成挺住狀態」引擎不模擬，未編碼。被動「直到最後都不放棄的鋼鐵之心」：「針對各個對手僅會發揮１次」的特殊招式爆擊狀態以整場第一次攻擊成功近似（引擎沒有逐對手次數記錄）。被動「城都鬥陣（特殊）時招式後下次不消耗計量槽９」以 afterMoveOrTrainer（招式成功）＋城都鬥陣存在編碼，是推測。",
      "石盤「城都鬥陣（特殊）時拍組招式↑Ｇ２」依官方效果資料編成我方全體拍組的拍組招式威力 +20%；石盤「攻擊時賦予束縛９」依先例編成 100%。「招式後招式計量槽增加３」「招式次數回復２」依「有機率的追加效果」設定（預設當作沒發生）。「首次訓練家招式後計數加速１」掛在城都的分析上，只算這個招式首次使出，是推測。",
      "石盤「蟲鳴：下降機率提升４」依官方效果資料編成 ×５（蟲鳴降特防 10% → 50%）。石盤未編碼：「僅限一次再次挺住」不模擬挺住；「寶可夢出招後ＨＰ回復Ｇ９」沒有公布回復量；「鬥陣時攻擊招式威力↓２」只影響我方受傷。",
      "專屬幸運技能：「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」（PotentialItem itemId 542000000021，名稱 540000000139，PotentialLot 707005，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
