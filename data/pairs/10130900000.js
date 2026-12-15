/* 莎莉娜（冠軍）＆甲賀忍蛙 — 來源：brybry 遊戲資料表（trainerId 10130900000，2026-12-13 取得，首次推出 2022-11-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10130900000",
    "releaseDate": "2022-11-30",
    "name": "莎莉娜（冠軍）＆甲賀忍蛙",
    "short": "莎莉娜（冠軍）",
    "mon": "甲賀忍蛙",
    "type": "water",
    "weak": "electric",
    "role": "tech",
    "exRole": "support",
    "rarity": 5,
    "category": "master",
    "tags": [
      "水",
      "卡洛斯",
      "主角",
      "冠軍"
    ],
    "themeSkills": [
      {"tag": "水", "hp": 24, "type": "water", "atk": 24},
      {"tag": "卡洛斯", "hp": 7, "atk": 4},
      {"tag": "主角", "hp": 7, "atk": 4},
      {"tag": "冠軍", "hp": 7, "atk": 4}
    ],
    "stats": {
      "hp": [
        95,
        170,
        242,
        528,
        588,
        648,
        828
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
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spa": [
        24,
        84,
        141,
        372,
        420,
        468,
        612
      ],
      "spd": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spe": [
        19,
        72,
        123,
        321,
        365,
        409,
        541
      ]
    },
    "moves": [
      {
        "id": 594,
        "name": "飛水手裡劍",
        "desc": "連續攻擊對手２～５次。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 25,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hits": 5,
        "notes": "連續攻擊對手２～５次。被動「連續招式次數最大化」讓連續攻擊的次數固定達到最大，所以以 5 次計算（每次威力 25）。"
      },
      {
        "id": 655,
        "name": "狂舞揮打",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 50,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 6005,
        "name": "電光一閃・自在",
        "desc": "【開放條件】封印狀態下我方使出招式攻擊命中１０次時【封印條件】使出此招式時攻擊必定會命中。降低對手的防禦和特防２階段。當自己的拍組招式為水屬性時，會降低對手的水屬性抵抗１階段。當自己的拍組招式為惡屬性時，會降低對手的惡屬性抵抗１階段。自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的速度３階段。",
        "group": "buddy",
        "type": "normal",
        "cat": "phys",
        "power": 150,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "opp1",
        "onUse": [
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 3
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          },
          {
            "op": "rebuff",
            "who": "target",
            "type": "water",
            "n": -1,
            "if": {
              "k": "form",
              "form": "water"
            }
          },
          {
            "op": "rebuff",
            "who": "target",
            "type": "dark",
            "n": -1,
            "if": {
              "k": "form",
              "form": "dark"
            }
          }
        ],
        "requires": {
          "k": "teamMoves",
          "n": 10
        },
        "requiresLabel": "我方要先使出招式攻擊命中１０次",
        "notes": "「當自己的拍組招式為水屬性／惡屬性時」看當下的型態（水型態、惡型態）。「封印狀態下我方使出招式攻擊命中１０次時」開放，用「隊伍已使出 10 次寶可夢招式」近似（變化招式、沒命中也算），而且使出後會再次封印、需要再累積 10 次，引擎只算一次累積。攻擊必定會命中。"
      },
      {
        "id": 11309,
        "name": "聯繫明日的榮耀",
        "desc": "提高自己的攻擊２階段。提高自己的特攻４階段。提高自己的擊中要害率３階段。",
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
            "n": 2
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
    "startForm": "water",
    "forms": {
      "water": {
        "name": "水型態"
      },
      "dark": {
        "name": "惡型態",
        "sync": {
          "id": 93900,
          "name": "以真心誠意劈斬之暗襲要害",
          "desc": "對手的能力降低得越多，威力就越大。",
          "group": "sync",
          "type": "dark",
          "cat": "phys",
          "power": 200,
          "acc": 0,
          "gauge": 0,
          "uses": 0,
          "target": "opp1",
          "syncByTotalStages": "enemy",
          "notes": "倍率同俐落玩弄於股掌之飛水手裡劍。"
        },
        "passives": {
          "13030201": {
            "id": 17041302,
            "name": "攻擊時賦予畏縮２",
            "desc": "使出招式攻擊成功時，有３０％的機率會讓對手陷入畏縮狀態。",
            "triggers": [
              {
                "on": "afterAttackHit",
                "do": [
                  {
                    "op": "status",
                    "who": "hitTargets",
                    "kind": "flinch",
                    "chance": 0.3
                  }
                ]
              }
            ],
            "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
          },
          "18102209": {
            "id": 18049109,
            "name": "攻擊時命中率下降９",
            "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。",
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
            ]
          },
          "99011901": {
            "id": 99012001,
            "name": "華麗水變幻",
            "desc": "在使出水屬性的招式前，會讓自己的拍組招式和部分被動技能變化成其他內容。",
            "triggers": [
              {
                "on": "beforeMove",
                "moveType": "water",
                "do": [
                  {
                    "op": "form",
                    "form": "water"
                  }
                ]
              }
            ],
            "notes": "變回水型態。"
          }
        }
      }
    },
    "sync": {
      "id": 91300,
      "name": "俐落玩弄於股掌之飛水手裡劍",
      "desc": "對手的能力降低得越多，威力就越大。",
      "group": "sync",
      "type": "water",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "enemy",
      "notes": "依 Pasionavi，目標能力降幅合計每階 +120% ÷ 18，18 階達到 ×2.2。"
    },
    "max": null,
    "passives": [
      {
        "id": 28011501,
        "name": "卡洛斯的信念",
        "desc": "提高我方全體拍組的特殊招式威力２０％。減輕我方全體拍組受到特殊招式攻擊時的傷害２５％。當我方隊伍中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "cat": "spec",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "卡洛斯",
            "cap": 0.5
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 99011901,
        "name": "時尚惡變幻",
        "desc": "在使出惡屬性的招式前，會讓自己的拍組招式和部分被動技能變化成其他內容。",
        "notes": "換成惡型態：拍組招式變成以真心誠意劈斬之暗襲要害，這個被動、連續招式次數最大化、命中時能力下降９換成華麗水變幻、攻擊時賦予畏縮２、攻擊時命中率下降９。",
        "triggers": [
          {
            "on": "beforeMove",
            "moveType": "dark",
            "do": [
              {
                "op": "form",
                "form": "dark"
              }
            ]
          }
        ]
      },
      {
        "id": 13030201,
        "name": "連續招式次數最大化",
        "desc": "當自己使出有連續效果的招式且招式成功時，連續攻擊的次數會達到最大。",
        "notes": "效果已寫在飛水手裡劍的 hits（固定 5 次）。惡型態沒有這個被動，但使出飛水手裡劍前一定會先變回水型態。"
      },
      {
        "id": 18102209,
        "name": "命中時能力下降９",
        "desc": "使出招式攻擊命中時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。",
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
          },
          {
            "on": "afterAttackHit",
            "moveId": 594,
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
                "n": -1,
                "times": 4
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。連續攻擊的招式（飛水手裡劍）每次命中都會發動，另外加一個觸發補上多出來的次數。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1013090000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013090001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013090002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013090003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013090004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013090005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013090006,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013090007,
        "x": 2, "y": 1, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013090008,
        "x": 1, "y": 2, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1013090009,
        "x": 3, "y": 1, "z": -4,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1013090010,
        "x": 2, "y": 2, "z": -4,
        "name": "飛水手裡劍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 594,
        "value": 1
      },
      {
        "cell": 1013090011,
        "x": 1, "y": 3, "z": -4,
        "name": "飛水手裡劍：威力+1",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 594,
        "value": 1
      },
      {
        "cell": 1013090012,
        "x": 3, "y": 2, "z": -5,
        "name": "飛水手裡劍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 594,
        "value": 1
      },
      {
        "cell": 1013090013,
        "x": 2, "y": 3, "z": -5,
        "name": "飛水手裡劍：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 594,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 594,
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
        "cell": 1013090014,
        "x": 1, "y": 4, "z": -5,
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
        "cell": 1013090015,
        "x": 3, "y": 3, "z": -6,
        "name": "俐落玩弄於股掌之飛水手裡劍：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 91300,
        "value": 25
      },
      {
        "cell": 1013090016,
        "x": 2, "y": 4, "z": -6,
        "name": "依特攻升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13014901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "依特攻提高的階數加成，數值（每階 5%、最多 30%）沿用同類格子在其他拍組檔的寫法，遊戲表沒有直接給數字。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1013090017,
        "x": -2, "y": 1, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1013090018,
        "x": -3, "y": 1, "z": 2,
        "name": "狂舞揮打：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 655,
        "value": 4
      },
      {
        "cell": 1013090019,
        "x": -2, "y": 0, "z": 2,
        "name": "狂舞揮打：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 655,
        "value": 4
      },
      {
        "cell": 1013090020,
        "x": -3, "y": 0, "z": 3,
        "name": "狂舞揮打：對手妨害狀態時威力↑５",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 655,
        "effect": {
          "id": 13012205,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "targetInterference",
              "moveId": 655
            }
          ],
          "notes": "威力提升５ = 階級 5 × 10% = +50%，對手陷入畏縮、混亂或束縛時。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1013090021,
        "x": -1, "y": -1, "z": 2,
        "name": "狂舞揮打：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 655,
        "value": 4
      },
      {
        "cell": 1013090022,
        "x": -2, "y": -1, "z": 3,
        "name": "狂舞揮打：對手中招後賦予混亂４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 655,
        "effect": {
          "id": 17040704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 655,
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
          "notes": "50% 機率混亂（MoveAndPassiveSkillDigit），依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1013090023,
        "x": -3, "y": -1, "z": 4,
        "name": "以真心誠意劈斬之暗襲要害：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 93900,
        "value": 25
      },
      {
        "cell": 1013090024,
        "x": -1, "y": -2, "z": 3,
        "name": "狂舞揮打：效果絕佳時威力提升９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 655,
        "effect": {
          "id": 13010409,
          "power": [
            {
              "scope": "move",
              "value": 0.9,
              "cond": "superEffective",
              "moveId": 655
            }
          ],
          "notes": "效果絕佳時威力提升９ = 階級 9 × 10% = +90%。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1013090025,
        "x": -2, "y": -2, "z": 4,
        "name": "狂舞揮打：招式後招式計量槽增加９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 655,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 655,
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
        "cell": 1013090026,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013090027,
        "x": 3, "y": -2, "z": -1,
        "name": "電光一閃・自在：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6005,
        "value": 3
      },
      {
        "cell": 1013090028,
        "x": 2, "y": -2, "z": 0,
        "name": "電光一閃・自在：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6005,
        "value": 3
      },
      {
        "cell": 1013090029,
        "x": 1, "y": -2, "z": 1,
        "name": "狂舞揮打：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 655,
        "value": 4
      },
      {
        "cell": 1013090030,
        "x": 3, "y": -3, "z": 0,
        "name": "惡顏領域時招式計量槽加速２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011202,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "dark"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1013090031,
        "x": 2, "y": -3, "z": 1,
        "name": "惡顏領域時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17060901,
          "notes": "惡顏領域時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為惡顏領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1013090032,
        "x": 1, "y": -3, "z": 2,
        "name": "狂舞揮打：攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 655,
        "effect": {
          "id": 18040709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 655,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1013090033,
        "x": 3, "y": -4, "z": 1,
        "name": "聯繫明日的榮耀：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11309,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11309,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11309,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1013090034,
        "x": 2, "y": -4, "z": 2,
        "name": "聯繫明日的榮耀：招式後賦予物理／特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11309,
        "effect": {
          "id": 17049209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11309,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                },
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1013090035,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1013090036,
        "x": -2, "y": 3, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1013090037,
        "x": -1, "y": 3, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1013090038,
        "x": -3, "y": 4, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1013090039,
        "x": -2, "y": 4, "z": -2,
        "name": "電光一閃・自在：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6005,
        "value": 3
      },
      {
        "cell": 1013090040,
        "x": -3, "y": 5, "z": -2,
        "name": "電光一閃・自在：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6005,
        "value": 3
      },
      {
        "cell": 1013090041,
        "x": -1, "y": 4, "z": -3,
        "name": "飛水手裡劍：威力+1",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 594,
        "value": 1
      },
      {
        "cell": 1013090042,
        "x": -2, "y": 5, "z": -3,
        "name": "下雨時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17041501,
          "notes": "下雨時每次行動後回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1013090043,
        "x": -3, "y": 6, "z": -3,
        "name": "下雨時異常無效",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17012501,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": "rain"
        },
        "encoded": true,
        "desc": "當天氣為下雨時，不會陷入異常狀態。"
      },
      {
        "cell": 1013090044,
        "x": -1, "y": 5, "z": -4,
        "name": "依對手能力降幅拍組招式威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014201,
          "power": [{ "scope": "sync", "perTotalStage": 0.06666666666666667, "cap": 1.2, "target": "enemy" }],
          "notes": "遊戲資料沒有倍率數字。每階 +6.67%、上限 +120%（降低 18 階）是兩個來源一致的估值：Bulbapedia 的 Power Play 技能頁摘要（尚未直接核對原頁），和 PoMaTools 網頁程式碼裡拍組招式「所有能力加總」的倍率表。把這個目標對手所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）降低的階數加總，上升的不算。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1013090045,
        "x": -2, "y": 6, "z": -4,
        "name": "飛水手裡劍：下雨時命中時特防下降２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 594,
        "effect": {
          "id": 18105402,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 594,
              "if": "rain",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            },
            {
              "on": "afterAttackHit",
              "moveId": 594,
              "if": "rain",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -4,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "下雨時每次攻擊命中有 30% 機率特防 −1，依「有機率的追加效果」設定；飛水手裡劍連續 5 次，第二段 −4 是剩下 4 次命中的合計。"
        },
        "encoded": true,
        "desc": "當天氣為下雨且使出招式攻擊命中時，有３０％的機率會降低對手的特防１階段。若天氣為下雨且使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會降低對手的特防１階段。"
      },
      {
        "cell": 1013090046,
        "x": 0, "y": 3, "z": -3,
        "name": "俐落玩弄於股掌之飛水手裡劍：威力+50",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 91300,
        "value": 50
      },
      {
        "cell": 1013090047,
        "x": 0, "y": -3, "z": 3,
        "name": "以真心誠意劈斬之暗襲要害：威力+50",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 93900,
        "value": 50
      },
      {
        "cell": 1013090048,
        "x": 0, "y": 2, "z": -2,
        "name": "下雨＆惡顏領域時間延長５",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 19064305,
          "extends": [
            {
              "field": "weather",
              "key": "rain",
              "sec": 50
            },
            {
              "field": "zone",
              "key": "dark",
              "sec": 50
            }
          ],
          "notes": "延長５ = 階級 5 × 10 秒。"
        },
        "encoded": true,
        "desc": "天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。領域變成惡顏領域的瞬間在場上時，會延長惡顏領域的持續時間。"
      },
      {
        "cell": 1013090049,
        "x": 0, "y": -2, "z": 2,
        "name": "電光一閃・自在：招式後變成下雨＆變成惡顏領域",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 6005,
        "effect": {
          "id": 19064201,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6005,
              "do": [
                {
                  "op": "weather",
                  "key": "rain"
                },
                {
                  "op": "zone",
                  "type": "dark",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會將天氣變成下雨。招式成功時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）"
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
        ],
        "notes": "效果絕佳時拍組招式威力↑５ = 階級 5 × 10% = +50%。"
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
                "who": "self",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ]
      }
    ],
    "notes": [
      "拍組分類 master（Trainer 表 exclusivity 2；ScoutPickup 的 Scout 只有 includePairTypes = MasterFair；PoMaTools meta.exclusivity 999）。體系 技術型／EX體系 輔助型（Trainer.role 3、PoMaTools meta.exRole 2；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi）。首次推出日期 2022-11-30 取自 PoMaTools 的 _startDate（1669788000000，UTC 06:00），資料版本 brybry 2.75。",
      "雙型態（遊戲表 MonsterVariation form 2）：開場是水型態，使出惡屬性招式（狂舞揮打）前變成惡型態，使出水屬性招式（飛水手裡劍）前變回水型態。惡型態的拍組招式是 93900「以真心誠意劈斬之暗襲要害」（物理惡屬性、威力 200，同樣看對手能力的降幅），被動換成華麗水變幻、攻擊時賦予畏縮２、攻擊時命中率下降９。能力值倍率都是 100%。寶可夢自己的屬性也會變，只影響我方受到的傷害，未模擬。",
      "電光一閃・自在：封印狀態下我方使出招式攻擊命中１０次時才能使用，使出後再封印；引擎用「隊伍已使出 10 次寶可夢招式」近似，不重新封印（見該招式備註）。石盤的「招式後變成下雨＆變成惡顏領域」掛在這招上，已編碼。",
      "沒有模擬的石盤被動：下雨時／惡顏領域時 HP 回復。被動「命中時能力下降９」會隨機降低一項能力，依「隨機抽選的效果」設定（預設當作沒發生）。減傷（卡洛斯的信念）不影響輸出，未編碼。",
      "「招式後招式計量槽增加３」是 40% 機率、「招式後招式次數回復２」是 30% 機率、「對手中招後賦予混亂４」是 50% 機率、「下雨時命中時特防下降２」是 30% 機率，都依「有機率的追加效果」設定表示。",
      "「依特攻升幅威力提升」每階 5%、最多 30% 的數字沿用其他拍組檔對同一格的寫法，遊戲表沒有直接給；「威力提升／效果絕佳／拍組招式效果絕佳」的百分比用階級 × 10%（FORMAT.md 的規則）。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000389，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。沒有極巨化、超級進化或超覺醒資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
