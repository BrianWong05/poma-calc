/* 皮拿＆仆斬將軍 — 來源：brybry 遊戲資料表（trainerId 10327000000，2026-12-14 取得，首次推出 2024-09-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10327000000",
    "releaseDate": "2024-09-30",
    "name": "皮拿＆仆斬將軍",
    "short": "皮拿",
    "mon": "仆斬將軍",
    "type": "dark",
    "weak": "fighting",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "惡",
      "帕底亞",
      "天星隊",
      "表演家",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "惡", "type": "dark", "atk": 30},
      {"tag": "帕底亞", "atk": 8},
      {"tag": "天星隊", "atk": 8},
      {"tag": "表演家", "atk": 9},
      {"tag": "我行我素", "atk": 9}
    ],
    "stats": {
      "hp": [
        102,
        179,
        251,
        537,
        601,
        665,
        857
      ],
      "atk": [
        24,
        84,
        141,
        372,
        420,
        468,
        612
      ],
      "def": [
        18,
        37,
        55,
        121,
        137,
        153,
        201
      ],
      "spa": [
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "spd": [
        9,
        28,
        46,
        112,
        128,
        144,
        192
      ],
      "spe": [
        12,
        45,
        75,
        196,
        220,
        244,
        316
      ]
    },
    "moves": [
      {
        "id": 869,
        "name": "仆斬",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 190,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 442,
        "name": "鐵頭",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "steel",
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
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 6082,
        "name": "完美仆斬",
        "desc": "【開放條件】自己的下次拍組招式威力增強處於提高狀態時【封印條件】自己的下次拍組招式威力增強未處於提高狀態時攻擊必定會命中。自己的下次拍組招式威力增強提高得越多，威力就越大。無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。會幫自己提高和我方隊伍中陷入瀕死狀態的寶可夢相同數量的下次物理招式威力增強。",
        "ignoreFoePassiveDR": true,
        "group": "buddy",
        "type": "dark",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 4,
        "uses": 2,
        "target": "oppAll",
        "requires": {
          "k": "syncBoost"
        },
        "requiresLabel": "需要下次拍組招式威力增強",
        "powerBySyncBoost": true,
        "onHit": [
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "n": 1,
            "if": {
              "k": "faintedAllies",
              "n": 1
            }
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "n": 2,
            "if": {
              "k": "faintedAllies",
              "n": 2
            }
          }
        ],
        "notes": "開放條件「自己的下次拍組招式威力增強處於提高狀態時」、封印條件「未處於提高狀態時」，比照 10112900000.js 用 requires syncBoost。「自己的下次拍組招式威力增強提高得越多，威力就越大」遊戲資料沒有倍率數字，依引擎的 powerBySyncBoost（每 1 階 +10%）計算（估算值）。「幫自己提高和我方隊伍中瀕死寶可夢相同數量的下次物理招式威力增強」用 faintedAllies（1 隻 +1、2 隻 +2）。「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。"
      },
      {
        "id": 13270,
        "name": "我要引擎全開囉！",
        "desc": "提高自己的攻擊６階段。讓自己變成下次計量槽消耗０狀態。提高自己的下次拍組招式威力增強２階段。",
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
            "n": 6
          },
          {
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "sync",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 106100,
      "name": "為人正經的ＤＪ惡事之仆斬",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dark",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 99019301,
        "name": "ＤＪ惡事的頻率",
        "desc": "除了特定情況之外，我方受到來自對手的傷害時，會幫自己提高和受到傷害的寶可夢相同數量的下次拍組招式威力增強。",
        "triggers": [
          {
            "on": "teamHit",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 1
              }
            ]
          }
        ],
        "notes": "我方每一組被打到的拍組各 +1（teamHit），全體攻擊打到幾組就加幾階。「除了特定情況之外」的例外不模擬。"
      },
      {
        "id": 18051501,
        "name": "寶可夢招式及拍組招式擊中要害化",
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "notes": "「除了特定情況之外」只要寶可夢招式或拍組招式攻擊命中就必定擊中要害，以 alwaysCritScope: moveAndSync 表示（比照 10123900000.js）。"
      },
      {
        "id": 17072801,
        "name": "我方瀕死時物理增強１",
        "desc": "當我方陷入瀕死狀態時，會提高自己的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "allyFainted",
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
      }
    ],
    "saPassive": {
      "id": 32014101,
      "name": "Music Start！",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。首次上場時，會提高自己的防禦和特防４階段。使出招式攻擊成功時，會提高自己的下次拍組招式威力增強１階段。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "syncCd",
              "n": -2
            }
          ]
        },
        {
          "on": "battleStart",
          "do": [
            {
              "op": "stat",
              "who": "self",
              "stat": "def",
              "n": 4
            },
            {
              "op": "stat",
              "who": "self",
              "stat": "spd",
              "n": 4
            }
          ]
        },
        {
          "on": "afterAttackHit",
          "do": [
            {
              "op": "upNext",
              "who": "self",
              "cat": "sync",
              "n": 1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010302 首次拍組招式後計數加速２、18118404 首次上場時防禦特防↑４、17075209 攻擊時賦予拍組招式增強(１)９（使出招式攻擊成功時，說明沒有寫機率，編成 100%）。"
    },
    "grid": [
      {
        "cell": 1032700000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1032700001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1032700002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1032700003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1032700004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1032700005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1032700006,
        "x": 0, "y": 2, "z": -2,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1032700007,
        "x": 0, "y": 4, "z": -4,
        "name": "拍組招式後ＨＰ中回復２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 11010602,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1032700008,
        "x": -1, "y": 4, "z": -3,
        "name": "依攻擊升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
        "cell": 1032700009,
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
        "cell": 1032700010,
        "x": 0, "y": -4, "z": 4,
        "name": "拍組招式後賦予拍組招式增強(５)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17073609,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "sync",
                  "n": 5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次拍組招式威力增強５階段。"
      },
      {
        "cell": 1032700011,
        "x": 1, "y": -4, "z": 3,
        "name": "攻擊時防禦下降２階段９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18100509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -2
                }
              ]
            }
          ],
          "notes": "說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦２階段。"
      },
      {
        "cell": 1032700012,
        "x": 1, "y": 1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1032700013,
        "x": 2, "y": 1, "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1032700014,
        "x": 3, "y": 1, "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1032700015,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1032700016,
        "x": 2, "y": 2, "z": -4,
        "name": "仆斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 869,
        "value": 2
      },
      {
        "cell": 1032700017,
        "x": 3, "y": 2, "z": -5,
        "name": "仆斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 869,
        "value": 2
      },
      {
        "cell": 1032700018,
        "x": 1, "y": 3, "z": -4,
        "name": "仆斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 869,
        "value": 2
      },
      {
        "cell": 1032700019,
        "x": 2, "y": 3, "z": -5,
        "name": "仆斬：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 869,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 869,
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
        "cell": 1032700020,
        "x": 3, "y": 3, "z": -6,
        "name": "首次拍組招式後下次效果絕佳威力提升",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17045101,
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
        "cell": 1032700021,
        "x": 1, "y": 4, "z": -5,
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
        "cell": 1032700022,
        "x": 2, "y": 4, "z": -6,
        "name": "仆斬：招式後招式計量槽增加９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 869,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 869,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1032700023,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1032700024,
        "x": -2, "y": -1, "z": 3,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1032700025,
        "x": -3, "y": -1, "z": 4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1032700026,
        "x": -1, "y": -2, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1032700027,
        "x": -2, "y": -2, "z": 4,
        "name": "完美仆斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6082,
        "value": 2
      },
      {
        "cell": 1032700028,
        "x": -3, "y": -2, "z": 5,
        "name": "完美仆斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6082,
        "value": 2
      },
      {
        "cell": 1032700029,
        "x": -1, "y": -3, "z": 4,
        "name": "完美仆斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6082,
        "value": 2
      },
      {
        "cell": 1032700030,
        "x": -2, "y": -3, "z": 5,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1032700031,
        "x": -3, "y": -3, "z": 6,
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
        "cell": 1032700032,
        "x": -1, "y": -4, "z": 5,
        "name": "能力下降時賦予物理增強(２)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17073409,
          "triggers": [
            {
              "on": "ownStatDrop",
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
        "desc": "當自己的某項能力降低時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1032700033,
        "x": -2, "y": -4, "z": 6,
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
        "cell": 1032700034,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1032700035,
        "x": 3, "y": -2, "z": -1,
        "name": "完美仆斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6082,
        "value": 2
      },
      {
        "cell": 1032700036,
        "x": 2, "y": -2, "z": 0,
        "name": "仆斬：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 869,
        "value": 2
      },
      {
        "cell": 1032700037,
        "x": 1, "y": -2, "z": 1,
        "name": "鐵頭：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 442,
        "value": 4
      },
      {
        "cell": 1032700038,
        "x": 3, "y": -3, "z": 0,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1032700039,
        "x": 2, "y": -3, "z": 1,
        "name": "我要引擎全開囉！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13270,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13270,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13270,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1032700040,
        "x": 1, "y": -3, "z": 2,
        "name": "我要引擎全開囉！：招式後附帶回復９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13270,
        "effect": {
          "id": 17042609,
          "notes": "招式成功時自己變成附帶回復狀態：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1032700041,
        "x": 3, "y": -4, "z": 1,
        "name": "我要引擎全開囉！：招式後賦予拍組招式增強(３)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 13270,
        "effect": {
          "id": 17073509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13270,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "sync",
                  "n": 3
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次拍組招式威力增強３階段。"
      },
      {
        "cell": 1032700042,
        "x": 2, "y": -4, "z": 2,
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
        "cell": 1032700043,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1032700044,
        "x": -3, "y": 2, "z": 1,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010101,
          "immune": [
            "poison",
            "toxic"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1032700045,
        "x": -2, "y": 2, "z": 0,
        "name": "鐵頭：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 442,
        "value": 4
      },
      {
        "cell": 1032700046,
        "x": -1, "y": 2, "z": -1,
        "name": "鐵頭：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 442,
        "value": 4
      },
      {
        "cell": 1032700047,
        "x": -3, "y": 3, "z": 0,
        "name": "鐵頭：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 442,
        "value": 4
      },
      {
        "cell": 1032700048,
        "x": -2, "y": 3, "z": -1,
        "name": "鐵頭：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 442,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 442,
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
        "cell": 1032700049,
        "x": -1, "y": 3, "z": -2,
        "name": "上場時防禦特防提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18094801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的防禦和特防１階段。"
      },
      {
        "cell": 1032700050,
        "x": -3, "y": 4, "z": -1,
        "name": "鐵頭：妨害機率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 442,
        "effect": {
          "id": 22010201,
          "moveId": 442,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案既有的「段位＋1」約定（１階 ×２），30% 畏縮變成 60%；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1032700051,
        "x": -2, "y": 4, "z": -2,
        "name": "鐵頭：效果絕佳時威力提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 442,
        "effect": {
          "id": 13010409,
          "power": [
            {
              "scope": "move",
              "moveId": 442,
              "value": 0.9,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1032700052,
        "x": 0, "y": 3, "z": -3,
        "name": "為人正經的ＤＪ惡事之仆斬：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106100,
        "value": 25
      },
      {
        "cell": 1032700053,
        "x": 0, "y": -3, "z": 3,
        "name": "為人正經的ＤＪ惡事之仆斬：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 106100,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "key": "ex21010101",
        "notes": "皮拿專用潛能餅乾１（itemId 540000000072，PotentialLot 60088，單一選項 100%）。對手的攻擊不會擊中要害：只影響我方受到的傷害，未編碼。"
      },
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "ex13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000513，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000513，PotentialLot 707004 三選一之一）。"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "ex17047302",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000513，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-09-30 核對 PoMaTools 的 _startDate（2024-09-30T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeP、EX 體系 tech（2024-09-30 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱依 lsd trainer_name「皮拿」（這組沒有 trainer_verbose_name，PoMaTools 的 cnName 也是「皮拿」）。仆斬將軍的屬性是惡、弱點是格鬥。沒有極巨化、超級進化資料（MonsterVariation 沒有這隻）。",
      "超覺醒被動「Music Start！」（TrainerSpecialAwaking 32014101，2024-12-01 開放，超覺醒 5 解鎖）：首次拍組招式後計數加速２、首次上場時防禦特防↑４、攻擊時賦予拍組招式增強(１)９。",
      "完美仆斬（6082）：requires syncBoost、powerBySyncBoost（每階 +10%，估算值）、瀕死隊友數連動的物理增強用 faintedAllies 編碼；無視對手減傷被動用 ignoreFoePassiveDR，防要害／挺住引擎不模擬。「我方瀕死時物理增強１」用 allyFainted 編碼。",
      "未編碼：「我要引擎全開囉！：招式後附帶回復９」只影響 HP；「沙暴無效」只影響我方受到的傷害。「解除異常狀態」「解除妨害狀態」用 cureFirst、「中毒無效」用 immune 表示。",
      "估算值：鐵頭的「妨害機率提升１」依「段位＋1」約定編成 statusChanceMultiplier 2（30% 畏縮變 60%，推測，資料表沒有給倍率）；有機率的石盤效果（招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%、攻擊時賦予混亂４ 50%）依「有機率的追加效果」設定（預設當作沒發生）。「依攻擊升幅威力提升」依官方效果資料 13013401，招式每階 +5%、最多 +30%。「依攻擊升幅拍組招式↑」依官方效果資料 16010601 逐階計算。",
      "專屬幸運技能：皮拿專用潛能餅乾１（itemId 540000000072，PotentialLot 60088）為擊中要害無效（未編碼）；塔專用潛能餅乾（itemId 540000000513，PotentialLot 707004）三選一為效果絕佳時威力提升５（+50%）、擊中要害時威力提升３（+30%）、首次上場時賦予物理／特殊增強２。沒有「天氣場地領域變化時」類的幸運技能。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
