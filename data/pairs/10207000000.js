/* 朝蜜＆畢力吉翁 — 來源：brybry 遊戲資料表（trainerId 10207000000，2026-12-14 取得，首次推出 2024-08-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10207000000",
    "releaseDate": "2024-08-28",
    "name": "朝蜜＆畢力吉翁",
    "short": "朝蜜",
    "mon": "畢力吉翁",
    "type": "grass",
    "weak": "flying",
    "role": "support",
    "rarity": 5,
    "category": "bpMaster",
    "exRole": null,
    "tags": [
      "草",
      "卡洛斯",
      "對戰設施的強者",
      "組隊對戰",
      "大姐姐"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 60
      },
      {
        "tag": "卡洛斯",
        "hp": 13
      },
      {
        "tag": "對戰設施的強者",
        "hp": 13
      },
      {
        "tag": "組隊對戰",
        "hp": 15
      },
      {
        "tag": "大姐姐",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        100,
        179,
        254,
        551,
        615,
        679,
        871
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
        15,
        46,
        76,
        186,
        210,
        234,
        306
      ],
      "spa": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        20,
        54,
        87,
        208,
        236,
        264,
        348
      ],
      "spe": [
        18,
        60,
        99,
        253,
        285,
        317,
        413
      ]
    },
    "moves": [
      {
        "id": 331,
        "name": "種子機關槍",
        "desc": "連續攻擊對手２～５次。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 15,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hitRange": [2, 5],
        "notes": "連續攻擊對手２～５次（隨機），以 hitRange 表示，傷害用平均 3.5 次（PasioNavi 在 2～5 次之間平均抽）。"
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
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
        "id": 182,
        "name": "守住",
        "desc": "讓自己變成下次傷害防禦狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "self",
        "notes": "下次傷害防禦狀態只擋對手的攻擊，不影響輸出，未模擬。"
      },
      {
        "id": 12070,
        "name": "呵呵……",
        "desc": "提高我方全體拍組的攻擊和特攻４階段。",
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
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 4
          }
        ]
      }
    ],
    "sync": {
      "id": 110100,
      "name": "嫻淑的大女兒之草之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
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
        "id": 28020901,
        "name": "草之領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有草標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "草",
            "cap": 0.2
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 18043109,
        "name": "寶可夢出招後要害率↑Ｇ９",
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「在寶可夢使出招式時」：任何寶可夢招式都發動，不要求命中；等級 9 沒有機率字樣，編成 100%。"
      },
      {
        "id": 12021903,
        "name": "命中時招式計量槽增加３",
        "desc": "使出招式攻擊命中時，有４０％的機率會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都有４０％的機率會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.4
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 331,
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.4
              },
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.4
              }
            ]
          }
        ],
        "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。種子機關槍是連續攻擊，每次命中各有 40%：以 3 次命中計算，第二個 trigger 是另外 2 次命中。"
      },
      {
        "id": 11010701,
        "name": "拍組招式後ＨＰ中回復Ｇ１",
        "desc": "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 20
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1020700000,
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
        "cell": 1020700001,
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
        "cell": 1020700002,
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
        "cell": 1020700003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1020700004,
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
        "cell": 1020700005,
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
        "cell": 1020700006,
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
        "cell": 1020700007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1020700008,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1020700009,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1020700010,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 331,
        "value": 1,
        "name": "種子機關槍：威力+1"
      },
      {
        "cell": 1020700011,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 331,
        "value": 1,
        "name": "種子機關槍：威力+1"
      },
      {
        "cell": 1020700012,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 331,
        "value": 1,
        "name": "種子機關槍：威力+1"
      },
      {
        "cell": 1020700013,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 331,
        "name": "種子機關槍：招式後招式計量槽增加３",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 331,
              "requireHit": true,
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
        "cell": 1020700014,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "命中時攻擊下降２",
        "effect": {
          "id": 18112702,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 331,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 0.3
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。種子機關槍是連續攻擊，每次命中各有 30%：以 3 次命中計算，第二個 trigger 是另外 2 次命中。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有３０％的機率會降低對手的攻擊１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會降低對手的攻擊１階段。"
      },
      {
        "cell": 1020700015,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時防禦提升１",
        "effect": {
          "id": 18045601,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的防禦１階段。"
      },
      {
        "cell": 1020700016,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "命中時ＨＰ回復２",
        "effect": {
          "id": 11012202,
          "notes": "命中時有 30% 機率回復自己的 HP 不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "使出招式攻擊命中時，有３０％的機率會回復自己的ＨＰ。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會回復自己的ＨＰ。"
      },
      {
        "cell": 1020700017,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1020700018,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1020700019,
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
        "cell": 1020700020,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 331,
        "value": 1,
        "name": "種子機關槍：威力+1"
      },
      {
        "cell": 1020700021,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1020700022,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1020700023,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 182,
        "name": "守住：招式後招式計量槽增加９",
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 182,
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
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1020700024,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "被攻擊時攻擊特攻提升Ｇ４",
        "effect": {
          "id": 18091004,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "atk",
                        "n": 1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "spa",
                        "n": 1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "atk",
                        "n": 1
                      },
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "spa",
                        "n": 1
                      }
                    ]
                  ],
                  "best": 2,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會提高我方全體拍組的攻擊或特攻１階段，或是兩種皆會提高１階段。"
      },
      {
        "cell": 1020700025,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時防禦特防提升Ｇ２",
        "effect": {
          "id": 18099902,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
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
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的防禦和特防２階段。"
      },
      {
        "cell": 1020700026,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1020700027,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1020700028,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1020700029,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "束縛無效",
        "effect": {
          "id": 17010901,
          "immune": [
            "trap"
          ]
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1020700030,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1020700031,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12070,
        "name": "呵呵……：招式後附帶回復９",
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1020700032,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1020700033,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12070,
        "name": "呵呵……：招式後招式次數回復２",
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12070,
              "requireHit": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12070,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1020700034,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "擊中要害無效",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：只影響我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1020700035,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時特防提升１",
        "effect": {
          "id": 18046601,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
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
        "desc": "上場時，會提高自己的特防１階段。"
      },
      {
        "cell": 1020700036,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時擊中要害率提升Ｇ１",
        "effect": {
          "id": 18096101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1020700037,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1020700038,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1020700039,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1020700040,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 331,
        "value": 1,
        "name": "種子機關槍：威力+1"
      },
      {
        "cell": 1020700041,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1020700042,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "effect": {
          "id": 11010201,
          "notes": "ＨＰ回復量增加不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1020700043,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "回復招式後場地招式計量槽加速",
        "effect": {
          "id": 19021701,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ],
          "notes": "「有回復效果的招式」只有傷藥（19000）；道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "當使出有回復效果的招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1020700044,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "name": "傷藥：招式後招式次數回復３",
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "requireHit": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1020700045,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "effect": {
          "id": 11010201,
          "notes": "ＨＰ回復量增加不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1020700046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 110100,
        "value": 25,
        "name": "嫻淑的大女兒之草之衝擊：威力+25"
      },
      {
        "cell": 1020700047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 110100,
        "value": 25,
        "name": "嫻淑的大女兒之草之衝擊：威力+25"
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "道館模擬使用預設招式時間。",
      "拍組有 EX 立繪（PoMaTools 標記 hasEX），但沒有 EX 體系（exRole 為 -1），故 exRole 為 null；沒有超覺醒、超級進化或極巨化資料。",
      "傷藥（19000）是道具（Move.user 為寶可夢、u3=2），依 FORMAT.md 當作 item，附在它上面的石盤被動使用 afterTrainer。",
      "草之領袖的「減輕我方受到招式攻擊時的傷害」、命中時HP回復、HP回復量增加、附帶回復、擊中要害無效等不影響輸出的效果未模擬；解除妨害／異常狀態用引擎的 cureFirst 表示；石盤保留原始說明。",
      "種子機關槍連續攻擊對手２～５次，傷害用平均 3.5 次；命中時招式計量槽增加與命中時攻擊下降是每次命中各自判定，固定按 3 次拆開。",
      "回復招式後場地招式計量槽加速：「有回復效果的招式」只有傷藥（19000）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
