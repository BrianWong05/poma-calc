/* 赫普（2027新春）＆毛毛角羊 — 來源：brybry 遊戲資料表（trainerId 10244400000，2026-12-23 取得，v2.76.0 新增，首次推出 2027-01-08）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10244400000",
    "releaseDate": "2027-01-08",
    "name": "赫普（2027新春）＆毛毛角羊",
    "short": "赫普（2027新春）",
    "mon": "毛毛角羊",
    "type": "normal",
    "weak": "fighting",
    "role": "sprint",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "support",
    "tags": [
      "一般",
      "伽勒爾",
      "勁敵",
      "季節服裝",
      "伽勒爾的冒險"
    ],
    "themeSkills": [
      {"tag": "一般", "type": "normal", "atk": 24, "spe": 24},
      {"tag": "伽勒爾", "atk": 4, "spe": 7},
      {"tag": "勁敵", "atk": 4, "spe": 7},
      {"tag": "季節服裝", "atk": 5, "spe": 8},
      {"tag": "伽勒爾的冒險", "atk": 5, "spe": 8}
    ],
    "stats": {
      "hp": [
        98,
        174,
        246,
        532,
        592,
        652,
        832
      ],
      "atk": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
      ],
      "def": [
        17,
        41,
        62,
        150,
        170,
        190,
        250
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
        15,
        38,
        59,
        147,
        163,
        179,
        227
      ],
      "spe": [
        17,
        63,
        105,
        281,
        317,
        353,
        461
      ]
    },
    "moves": [
      {
        "id": 38,
        "name": "捨身衝撞",
        "desc": "給予對手傷害後自己也會受到１／４的傷害。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 167,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "反衝（自己受到 1／4 傷害）未模擬；這組的被動「招式後下次不消耗計量槽＆反衝傷害無效９」本來就會免除反衝傷害。"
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
        "id": 6258,
        "name": "彈力百萬噸重踢",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時攻擊必定會命中。使我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強從１～３分別提高任一階段。（我方全體拍組皆提高相同階段。）",
        "group": "buddy",
        "type": "normal",
        "cat": "phys",
        "power": 600,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "lockedUntilTeamSync": true,
        "onHit": [
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "nRange": [
              1,
              3
            ]
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "nRange": [
              1,
              3
            ]
          }
        ],
        "notes": "「從１～３分別提高任一階段」是隨機階段，物理和特殊各抽一次、我方全體相同，以 nRange 表示，依「隨機抽選的效果」設定（當作沒發生時只算一定會有的下限 1 階，當作最有利時 3 階；擲骰時每一階機率相同，遊戲資料沒有機率，是假設）。"
      },
      {
        "id": 12445,
        "name": "現在開始反敗為勝！",
        "desc": "提高自己的攻擊４階段。提高自己的擊中要害率３階段。讓自己變成挺住狀態。",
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
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "「讓自己變成挺住狀態」：引擎沒有追蹤挺住狀態，未模擬。"
      }
    ],
    "sync": {
      "id": 131700,
      "name": "確認彼此實力之一般衝擊",
      "desc": "自己的攻擊提高得越多，威力就越大。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "atk",
      "statStageDivisor": 6,
      "notes": "「自己的攻擊提高得越多，威力就越大」遊戲資料沒有倍率數字，依 Pasionavi，每階增加六分之一，6 階達到 ×2。"
    },
    "max": null,
    "passives": [
      {
        "id": 99054001,
        "name": "冒險就要開始啦！！",
        "desc": "我方隊伍使出拍組招式後，會減少自己的「招式計量槽填充」的使用次數１次並發揮下列所有效果。讓發動拍組招式所需的行動數減少３次。幫自己增加６條招式計量槽。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "spendUse",
                "moveId": 19100,
                "effects": [
                  {
                    "op": "syncCd",
                    "n": -3
                  },
                  {
                    "op": "gauge",
                    "n": 6
                  }
                ]
              }
            ]
          }
        ],
        "notes": "「招式計量槽填充」還有使用次數時才發動，並扣掉 1 次（官方效果資料 99054001 以剩餘次數 1 以上為條件）。"
      },
      {
        "id": 13070401,
        "name": "招式後下次不消耗計量槽＆反衝傷害無效９",
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。當使出的招式有反衝效果時，不會受到反衝對自己所造成的傷害。",
        "noRecoil": true,
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notCounted": "不會受到反衝傷害：不計算反衝傷害。",
        "notes": "PassiveSkillChild：13070101 反衝傷害無效９、17046509 招式後下次不消耗計量槽９。「招式成功時」包含寶可夢招式（含同步招式）、道具類招式和訓練家招式。"
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1024440000,
        "x": -1, "y": 1, "z": 0,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024440001,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024440002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024440003,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024440004,
        "x": 1, "y": 0, "z": -1,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024440005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024440006,
        "x": 0, "y": 2, "z": -2,
        "name": "攻擊+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1024440007,
        "x": 0, "y": 4, "z": -4,
        "name": "攻擊時賦予１種妨害狀態９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17066609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "randomKind": [
                    "flinch",
                    "confusion",
                    "trap"
                  ]
                }
              ]
            }
          ],
          "notes": "「畏縮、混亂或束縛中的任一狀態」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入畏縮、混亂或束縛中的任一狀態。"
      },
      {
        "cell": 1024440008,
        "x": 1, "y": 3, "z": -4,
        "name": "首次上場時計數加速２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 15010102,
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
        "cell": 1024440009,
        "x": 0, "y": -2, "z": 2,
        "name": "速度+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1024440010,
        "x": 0, "y": -4, "z": 4,
        "name": "首次拍組招式後物理／特殊增強Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17085902,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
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
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1024440011,
        "x": -1, "y": -3, "z": 4,
        "name": "招式計量槽填充：首次次數為０時招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 16021701,
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 19100,
              "do": [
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
        "desc": "當招式的使用次數首次變成０時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024440012,
        "x": 2, "y": -1, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024440013,
        "x": 3, "y": -1, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024440014,
        "x": 2, "y": 0, "z": -2,
        "name": "捨身衝撞：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 38,
        "value": 3
      },
      {
        "cell": 1024440015,
        "x": 1, "y": 1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024440016,
        "x": 3, "y": 0, "z": -3,
        "name": "捨身衝撞：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 38,
        "value": 3
      },
      {
        "cell": 1024440017,
        "x": 2, "y": 1, "z": -3,
        "name": "現在開始反敗為勝！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12445,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12445,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12445,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024440018,
        "x": 1, "y": 2, "z": -3,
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
        "cell": 1024440019,
        "x": 3, "y": 1, "z": -4,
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
        "cell": 1024440020,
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
              "stat": "atk",
              "byStage": [
                0,
                0.17,
                0.33,
                0.5,
                0.67,
                0.84,
                1
              ]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010601），攻擊 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024440021,
        "x": -2, "y": 1, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024440022,
        "x": -3, "y": 1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024440023,
        "x": -2, "y": 0, "z": 2,
        "name": "彈力百萬噸重踢：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6258,
        "value": 4
      },
      {
        "cell": 1024440024,
        "x": -1, "y": -1, "z": 2,
        "name": "彈力百萬噸重踢：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6258,
        "value": 4
      },
      {
        "cell": 1024440025,
        "x": -3, "y": 0, "z": 3,
        "name": "彈力百萬噸重踢：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6258,
        "value": 4
      },
      {
        "cell": 1024440026,
        "x": -2, "y": -1, "z": 3,
        "name": "彈力百萬噸重踢：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6258,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6258,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024440027,
        "x": -1, "y": -2, "z": 3,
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
        "cell": 1024440028,
        "x": -3, "y": -1, "z": 4,
        "name": "寶可夢出招後賦予拍組招式增強(２)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17101209,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "sync",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "「在寶可夢使出招式時」只算寶可夢招式和同步招式；招式計量槽填充是道具類招式，只觸發 afterTrainer，不算。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的下次拍組招式威力增強２階段。"
      },
      {
        "cell": 1024440029,
        "x": -2, "y": -2, "z": 4,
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
              "stat": "atk",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013401）：自己的攻擊每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1024440030,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024440031,
        "x": 2, "y": -3, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024440032,
        "x": 3, "y": -4, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024440033,
        "x": 1, "y": -3, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024440034,
        "x": 2, "y": -4, "z": 2,
        "name": "捨身衝撞：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 38,
        "value": 3
      },
      {
        "cell": 1024440035,
        "x": 3, "y": -5, "z": 2,
        "name": "捨身衝撞：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 38,
        "value": 3
      },
      {
        "cell": 1024440036,
        "x": 1, "y": -4, "z": 3,
        "name": "捨身衝撞：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 38,
        "value": 3
      },
      {
        "cell": 1024440037,
        "x": 2, "y": -5, "z": 3,
        "name": "捨身衝撞：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 38,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 38,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024440038,
        "x": 3, "y": -6, "z": 3,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1024440039,
        "x": 1, "y": -5, "z": 4,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11010104,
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
        "cell": 1024440040,
        "x": 2, "y": -6, "z": 4,
        "name": "僅限一次再次挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17062701,
          "notes": "再次變成挺住狀態：引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "除了特定情況之外，首次以挺住的效果使ＨＰ剩下１時，會讓自己再次變成挺住狀態。"
      },
      {
        "cell": 1024440041,
        "x": -1, "y": 2, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024440042,
        "x": -2, "y": 3, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024440043,
        "x": -3, "y": 4, "z": -1,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ]
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1024440044,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024440045,
        "x": -2, "y": 4, "z": -2,
        "name": "彈力百萬噸重踢：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6258,
        "value": 4
      },
      {
        "cell": 1024440046,
        "x": -3, "y": 5, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024440047,
        "x": -1, "y": 4, "z": -3,
        "name": "彈力百萬噸重踢：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6258,
        "value": 4
      },
      {
        "cell": 1024440048,
        "x": -2, "y": 5, "z": -3,
        "name": "現在開始反敗為勝！：招式後附帶回復９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12445,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復的持續 HP 效果不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1024440049,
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
        "cell": 1024440050,
        "x": -1, "y": 5, "z": -4,
        "name": "攻擊時能力下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18041609,
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1024440051,
        "x": -2, "y": 6, "z": -4,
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
        "cell": 1024440052,
        "x": 0, "y": 3, "z": -3,
        "name": "確認彼此實力之一般衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 131700,
        "value": 25
      },
      {
        "cell": 1024440053,
        "x": 0, "y": -3, "z": 3,
        "name": "確認彼此實力之一般衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 131700,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 18040709,
        "name": "攻擊時防禦下降９",
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -1
              }
            ]
          }
        ],
        "notes": "專用潛能餅乾（itemId 540000000706，PotentialLot 812003）。",
        "key": "arcLucky18040709"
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
                "n": 1
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 542000000115，PotentialLot 707007，三選一之一）。",
        "key": "arcLucky12020109"
      },
      {
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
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
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 542000000115，PotentialLot 707007，三選一之一）。",
        "key": "arcLucky15014501"
      }
    ],
    "notes": [
      "沒有模擬的部分：挺住狀態、附帶回復狀態、反衝傷害、對手的要害判定。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
