/* 赫普（冠軍）＆閃電鳥（伽勒爾的樣子） — 來源：brybry 遊戲資料表（trainerId 10244900000，2026-12-13 取得，首次推出 2023-03-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10244900000",
    "releaseDate": "2023-03-02",
    "name": "赫普（冠軍）＆閃電鳥（伽勒爾的樣子）",
    "short": "赫普（冠軍）",
    "mon": "閃電鳥（伽勒爾的樣子）",
    "type": "fighting",
    "weak": "psychic",
    "role": "tech",
    "rarity": 5,
    "category": "master",
    "exRole": "support",
    "tags": [
      "格鬥",
      "伽勒爾",
      "冠軍",
      "披風",
      "伽勒爾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "格鬥",
        "type": "fighting",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "伽勒爾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "冠軍",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "披風",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "伽勒爾的冒險",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        96,
        162,
        225,
        478,
        530,
        582,
        738
      ],
      "atk": [
        20,
        66,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        12,
        39,
        63,
        162,
        182,
        202,
        262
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
        12,
        39,
        63,
        162,
        182,
        202,
        262
      ],
      "spe": [
        20,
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
        "id": 823,
        "name": "雷鳴蹴擊",
        "desc": "降低對手的防禦１階段。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 140,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1
          }
        ]
      },
      {
        "id": 19083,
        "name": "要害攻擊Ｇ＋",
        "desc": "提高我方全體拍組的擊中要害率２階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 6011,
        "name": "雷鳴蹴擊・轟",
        "desc": "【開放條件】封印狀態下自己的隊伍發動拍組招式所需的行動數減少６次時【封印條件】使出此招式時攻擊必定會命中。無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。降低對手的防禦和速度３階段。",
        "ignoreFoePassiveDR": true,
        "group": "buddy",
        "type": "fighting",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "requires": {
          "k": "syncCuts",
          "n": 6
        },
        "requiresLabel": "封印狀態下自己的隊伍發動拍組招式所需的行動數減少６次時",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -3
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -3
          }
        ],
        "notes": "攻擊必定會命中（accuracy 0，引擎本來就當作命中）。開放條件「封印狀態下自己的隊伍發動拍組招式所需的行動數減少６次時」、封印條件「使出此招式時」以 syncCuts 表示。「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。"
      },
      {
        "id": 12449,
        "name": "抓住榮耀的琢磨",
        "desc": "將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）提高自己的速度３階段。降低自己的特防１階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "zone",
            "type": "fighting",
            "ex": false
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1
          }
        ],
        "notes": "拳頭領域：格鬥屬性攻擊威力提高，持續時間由引擎設定決定。"
      }
    ],
    "sync": {
      "id": 95000,
      "name": "奔馳於成為最強博士之路之雷鳴蹴擊",
      "desc": "對手的防禦降低得越多，威力就越大。",
      "group": "sync",
      "type": "fighting",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "def"
      ],
      "notes": "「對手的防禦降低得越多，威力就越大」：遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops（只算防禦降低的階數）計算。"
    },
    "max": null,
    "passives": [
      {
        "id": 28011601,
        "name": "伽勒爾的鬥志",
        "desc": "提高我方全體拍組的物理招式威力２０％。減輕我方全體拍組受到物理招式攻擊時的傷害２５％。當我方隊伍中擁有伽勒爾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "伽勒爾",
            "cap": 0.5,
            "cat": "phys"
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 15012601,
        "name": "閃電腳力",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次上場時，會提高自己的攻擊６階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6
              }
            ]
          }
        ]
      },
      {
        "id": 18060201,
        "name": "化朗的堅忍",
        "desc": "當招式的追加效果降低對手的防禦時，會讓特防也同等降低。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "moveId": 823,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 6011,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -3
              }
            ]
          }
        ],
        "notes": "「招式的追加效果降低對手的防禦時，特防也同等降低」：這組降低防禦的招式只有雷鳴蹴擊（防禦１階段）和雷鳴蹴擊・轟（防禦３階段），所以用 moveId 各自追加同等的特防降低；之後若石盤或幸運技能另有降低防禦的來源，這裡不會跟著動。"
      },
      {
        "id": 17061909,
        "name": "能力下降時下次不消耗計量槽９",
        "desc": "當自己的某項能力降低時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "ownStatDrop",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1024490000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024490001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024490002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024490003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024490004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024490005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024490006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024490007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024490008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024490009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024490010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "雷鳴蹴擊：威力+2",
        "kind": "power",
        "moveId": 823,
        "value": 2
      },
      {
        "cell": 1024490011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "雷鳴蹴擊：威力+2",
        "kind": "power",
        "moveId": 823,
        "value": 2
      },
      {
        "cell": 1024490012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "雷鳴蹴擊：威力+2",
        "kind": "power",
        "moveId": 823,
        "value": 2
      },
      {
        "cell": 1024490013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "雷鳴蹴擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 823,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 823,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024490014,
        "x": 1, "y": 4, "z": -5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "對手速度下降時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13017403,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatDown",
                "stat": "spe"
              }
            }
          ],
          "notes": "對手速度降低時招式威力 +30%（每階 10%）。"
        },
        "encoded": true,
        "desc": "當對手的速度降低時，會提高自己的招式的威力。"
      },
      {
        "cell": 1024490015,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "拳頭領域時攻擊招式威力↓２",
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當領域為拳頭領域時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1024490016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特防降幅威力↑",
        "kind": "passive",
        "effect": {
          "id": 13013901,
          "power": [
            {
              "scope": "move",
              "stat": "spd",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013901）：對手特防每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1024490017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024490018,
        "x": -3, "y": 1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "雷鳴蹴擊・轟：威力+2",
        "kind": "power",
        "moveId": 6011,
        "value": 2
      },
      {
        "cell": 1024490019,
        "x": -2, "y": 0, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "雷鳴蹴擊・轟：威力+2",
        "kind": "power",
        "moveId": 6011,
        "value": 2
      },
      {
        "cell": 1024490020,
        "x": -3, "y": 0, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "拳頭領域時ＨＰ回復１",
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當領域為拳頭領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1024490021,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "雷鳴蹴擊・轟：威力+2",
        "kind": "power",
        "moveId": 6011,
        "value": 2
      },
      {
        "cell": 1024490022,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19083,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024490023,
        "x": -3, "y": -1, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "拳頭領域時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12011702,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "fighting"
              }
            }
          ],
          "notes": "拳頭領域時計量槽累積 ×[1＋2×25%÷拍組數]。"
        },
        "encoded": true,
        "desc": "當領域為拳頭領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1024490024,
        "x": -1, "y": -2, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "要害攻擊Ｇ＋：招式後場地招式計量槽加速９",
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 19023709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1024490025,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後變成拳頭領域",
        "kind": "passive",
        "effect": {
          "id": 19024101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "fighting",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）"
      },
      {
        "cell": 1024490026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024490027,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024490028,
        "x": 2, "y": -2, "z": 0,
        "energy": 5,
        "orbs": 60,
        "name": "灼傷無效",
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1024490029,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024490030,
        "x": 3, "y": -3, "z": 0,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "name": "特防下降抗性９",
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當特防降低時，會減低特防的下降率。"
      },
      {
        "cell": 1024490031,
        "x": 2, "y": -3, "z": 1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1024490032,
        "x": 1, "y": -3, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依速度升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16010501,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "value": 0
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010501），速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024490033,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "上場時擊中要害率提升１",
        "kind": "passive",
        "effect": {
          "id": 18041901,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1024490034,
        "x": 2, "y": -4, "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "抓住榮耀的琢磨：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12449,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12449,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12449,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024490035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024490036,
        "x": -2, "y": 3, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "畏縮無效",
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1024490037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024490038,
        "x": -3, "y": 4, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024490039,
        "x": -2, "y": 4, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "雷鳴蹴擊：威力+2",
        "kind": "power",
        "moveId": 823,
        "value": 2
      },
      {
        "cell": 1024490040,
        "x": -3, "y": 5, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024490041,
        "x": -1, "y": 4, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "雷鳴蹴擊：威力+2",
        "kind": "power",
        "moveId": 823,
        "value": 2
      },
      {
        "cell": 1024490042,
        "x": -2, "y": 5, "z": -3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "拍組招式後下次計量槽消耗０",
        "kind": "passive",
        "effect": {
          "id": 17043201,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1024490043,
        "x": -3, "y": 6, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "首次拍組招式後計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15010301,
          "triggers": [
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
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024490044,
        "x": -1, "y": 5, "z": -4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "對手速度下降時拍組招式威力提升５",
        "kind": "passive",
        "effect": {
          "id": 16016205,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatDown",
                "stat": "spe"
              }
            }
          ],
          "notes": "對手速度降低時拍組招式威力 +50%（每階 10%）。"
        },
        "encoded": true,
        "desc": "當對手的速度降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1024490045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特防降幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16011601,
          "power": [
            {
              "scope": "sync",
              "stat": "spd",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011601），對手特防 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024490046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "奔馳於成為最強博士之路之雷鳴蹴擊：威力+25",
        "kind": "power",
        "moveId": 95000,
        "value": 25
      },
      {
        "cell": 1024490047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "奔馳於成為最強博士之路之雷鳴蹴擊：威力+25",
        "kind": "power",
        "moveId": 95000,
        "value": 25
      },
      {
        "cell": 1024490048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "快如閃電的一踢",
        "kind": "passive",
        "effect": {
          "id": 99036801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                },
                {
                  "op": "zone",
                  "type": "fighting",
                  "ex": false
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
          "notes": "PassiveSkillChild：15010102 首次上場時計數加速２、19059801 首次上場時變成拳頭領域、18126103 首次上場時擊中要害率提升３。"
        },
        "encoded": true,
        "desc": "首次上場時，將會發揮下列所有效果。讓發動拍組招式所需的行動數減少２次。將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）提高自己的擊中要害率３階段。"
      },
      {
        "cell": 1024490049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "拳頭領域時間延長３",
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
      }
    ],
    "luckyExclusive": [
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
        "key": "ex16010305",
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "key": "ex17085605",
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
        ]
      }
    ],
    "notes": [
      "Trainer 表 role 3、PoMaTools exRole 2：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role tech、exRole support。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，冠軍拍組在大師搜尋裡登場；這裡照 PoMaTools 的分類。",
      "奔馳於成為最強博士之路之雷鳴蹴擊「對手的防禦降低得越多，威力就越大」的倍率不在遊戲資料裡，依引擎的 powerByTargetDrops 計算。",
      "被動「化朗的堅忍」（降低對手防禦時特防也同等降低）以兩個招式各自的 afterAttackHit 觸發表示，見該被動的 notes；被動「能力下降時下次不消耗計量槽９」以 ownStatDrop 觸發（自己的訓練家招式降低特防，或對手造成的降低）。",
      "石盤「拳頭領域時攻擊招式威力↓２」「拳頭領域時ＨＰ回復１」「特防下降抗性９」只影響我方受到的傷害、HP 或能力降低幅度，不影響輸出，未編碼。",
      "石盤「快如閃電的一踢」是首次上場時的三項效果（減拍２、拳頭領域、擊中要害率３階段）合併；「拳頭領域時間延長３」以 30 秒表示（階級 ３ × 10 秒）。",
      "專屬幸運技能：「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」為塔專用潛能餅乾（itemId 540000000406，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
