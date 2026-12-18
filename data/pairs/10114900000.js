/* 阿爾套裝娜姿＆胡地 — 來源：brybry 遊戲資料表（trainerId 10114900000，初登場 v2.67.0） */
(function (root) {
  const PAIR = {
    "id": "10114900000",
    "releaseDate": "2026-04-03",
    "name": "阿爾套裝娜姿＆胡地",
    "short": "阿爾套裝娜姿",
    "mon": "胡地",
    "type": "psychic",
    "weak": "ghost",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "field",
    "tags": [
      "超能力",
      "關都",
      "道館館主",
      "阿爾套裝",
      "不可思議的力量"
    ],
    "themeSkills": [
      {
        "tag": "超能力",
        "hp": 24,
        "atk": 24,
        "type": "psychic"
      },
      {
        "tag": "關都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "道館館主",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "阿爾套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "不可思議的力量",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        110,
        182,
        251,
        526,
        586,
        646,
        826
      ],
      "atk": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "def": [
        6,
        29,
        50,
        138,
        154,
        170,
        218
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
        8,
        32,
        53,
        141,
        161,
        181,
        241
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
        "id": 6187,
        "name": "幻象光線・神通",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】無攻擊必定會命中。讓對手陷入混亂狀態。降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段的效果發揮次數如下。無論我方場地的狀態為何，都會發揮２次。我方場地為減輕物理傷害狀態時，還會再發揮４次。我方場地為減輕特殊傷害狀態時，還會再發揮４次。",
        "group": "buddy",
        "type": "psychic",
        "cat": "spec",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 1
          },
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
            "times": 2
          },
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
            "times": 4,
            "if": "physDR"
          },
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
            "times": 4,
            "if": "specDR"
          }
        ],
        "opensOnceStatRaised": "spa",
        "notes": "「降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）：一定有的 2 次，加上我方場地為減輕物理／特殊傷害狀態時各再 4 次。"
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "trainer",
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
        "id": 6188,
        "name": "精神強念・神識",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】無攻擊必定會命中。對手的能力降低得越多，威力就越大。有１０％的機率會降低對手的特防１階段。即使對象為複數，招式的威力與追加效果的成功率也不會降低。首次使出此招式攻擊成功時，會將場地變成精神場地。",
        "group": "buddy",
        "type": "psychic",
        "cat": "spec",
        "power": 150,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.1
          }
        ],
        "requires": {
          "k": "teamSyncUsed"
        },
        "requiresLabel": "隊伍要先使出拍組招式",
        "targetDropBonus": { "perStage": 0.1, "cap": 3 },
        "notes": "依 PoMaTools 招式 6188 的倍率表，對手七項能力降幅合計每階 +10%，30 階達到 ×4。Pasionavi 需手動輸入倍率。",
        "powerByTargetDrops": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva"
        ],
        "onFirstHit": [
          {
            "op": "terrain",
            "type": "psychic",
            "ex": false
          }
        ]
      },
      {
        "id": 11149,
        "name": "我們看得見！",
        "desc": "將場地變成ＥＸ精神場地。讓自己變成下次傷害防禦狀態。提高自己的下次拍組招式威力增強５階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "psychic",
            "ex": true
          },
          {
            "op": "upNext",
            "n": 5,
            "cat": "sync",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 65000,
      "name": "先見之明的神招之精神波",
      "desc": "變成超級胡地直到對戰結束。首次使出拍組招式時，會讓我方場地變成關都鬥陣（特殊）。關都鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有關都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
      "group": "sync",
      "type": "psychic",
      "cat": "spec",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "afterSync": [
        {
          "op": "circle",
          "key": "kanto_spec",
          "name": "關都鬥陣（特殊）",
          "cat": "spec",
          "tag": "關都"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 29011001,
        "name": "神奇神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有超能力標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "超能力",
            "cap": 0.3
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 29021001,
        "name": "神奇制裁",
        "desc": "首次上場時，會提高我方全體拍組的超能力屬性抵抗１階段。首次上場時，會降低對手全體拍組的超能力屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "psychic",
                "n": -1
              }
            ]
          }
        ],
        "notes": "我方屬性抵抗尚未模擬。"
      },
      {
        "id": 99040301,
        "name": "超能力少女使出的預知未來",
        "desc": "上場時，將會發揮下列所有效果。讓我方場地變成減輕物理傷害狀態。讓我方場地變成減輕特殊傷害狀態。提高自己的特攻６階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "reductionField",
                "cat": "phys"
              },
              {
                "op": "reductionField",
                "cat": "spec"
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
              }
            ]
          }
        ]
      },
      {
        "id": 99040401,
        "name": "將勝利收入囊中的未來",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少３次。首次上場時，會讓我方場地變成關都鬥陣（特殊）。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -3
              },
              {
                "op": "circle",
                "key": "kanto_spec",
                "name": "關都鬥陣（特殊）",
                "cat": "spec",
                "tag": "關都"
              }
            ]
          }
        ]
      },
      {
        "id": 18051501,
        "name": "寶可夢招式及拍組招式擊中要害化",
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011490000,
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
        "cell": 1011490001,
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
        "cell": 1011490002,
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
        "cell": 1011490003,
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
        "cell": 1011490004,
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
        "cell": 1011490005,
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
        "cell": 1011490006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20,
        "name": "特攻+20"
      },
      {
        "cell": 1011490007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65000,
        "value": 50,
        "name": "先見之明的神招之精神波：威力+50"
      },
      {
        "cell": 1011490008,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "關都鬥陣（特殊）時間延長５",
        "effect": {
          "extends": [
            {
              "field": "circle",
              "key": "kanto_spec",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成關都鬥陣（特殊）的瞬間在場上時，會延長關都鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1011490009,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "moveId": 6188,
        "kind": "passive",
        "name": "精神強念・神識：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "firstMoveUse": true,
              "requireHit": true,
              "moveId": 6188,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 6188,
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011490010,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011490011,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011490012,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6187,
        "value": 2,
        "name": "幻象光線・神通：威力+2"
      },
      {
        "cell": 1011490013,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6187,
        "value": 2,
        "name": "幻象光線・神通：威力+2"
      },
      {
        "cell": 1011490014,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6187,
        "value": 2,
        "name": "幻象光線・神通：威力+2"
      },
      {
        "cell": 1011490015,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1011490016,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "精神場地時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當場地為精神場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1011490017,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "精神場地時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "psychic"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為精神場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1011490018,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 3,
        "moveId": 6188,
        "kind": "passive",
        "name": "精神強念・神識：招式後場地減輕物理＆特殊傷害９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 6188,
              "requireHit": true,
              "do": [
                {
                  "op": "reductionField",
                  "cat": "phys"
                },
                {
                  "op": "reductionField",
                  "cat": "spec"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成減輕物理傷害狀態和減輕特殊傷害狀態。"
      },
      {
        "cell": 1011490019,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手混亂時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "confusion"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1011490020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011490021,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1011490022,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011490023,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6188,
        "value": 2,
        "name": "精神強念・神識：威力+2"
      },
      {
        "cell": 1011490024,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6188,
        "value": 2,
        "name": "精神強念・神識：威力+2"
      },
      {
        "cell": 1011490025,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6188,
        "value": 2,
        "name": "精神強念・神識：威力+2"
      },
      {
        "cell": 1011490026,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1011490027,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次上場時場地招式計量槽加速",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1011490028,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時特殊增強２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1011490029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時賦予畏縮９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1011490030,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011490031,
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
        "cell": 1011490032,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011490033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6188,
        "value": 2,
        "name": "精神強念・神識：威力+2"
      },
      {
        "cell": 1011490034,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6188,
        "value": 2,
        "name": "精神強念・神識：威力+2"
      },
      {
        "cell": 1011490035,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 6188,
        "kind": "passive",
        "name": "精神強念・神識：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6188,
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
        "cell": 1011490036,
        "energy": 9,
        "orbs": 108,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1011490037,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 2,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011490038,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 3,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1011490039,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "減輕物理＆特殊傷害時間延長５",
        "effect": {
          "extends": [
            {
              "field": "physDR",
              "sec": 50
            },
            {
              "field": "specDR",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成減輕物理傷害狀態的瞬間在場上時，會延長減輕物理傷害狀態的持續時間。我方場地變成減輕特殊傷害狀態的瞬間在場上時，會延長減輕特殊傷害狀態的持續時間。"
      },
      {
        "cell": 1011490040,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011490041,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011490042,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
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
        "cell": 1011490043,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6187,
        "value": 2,
        "name": "幻象光線・神通：威力+2"
      },
      {
        "cell": 1011490044,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6187,
        "value": 2,
        "name": "幻象光線・神通：威力+2"
      },
      {
        "cell": 1011490045,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "moveId": 6187,
        "kind": "passive",
        "name": "幻象光線・神通：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6187,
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
        "cell": 1011490046,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1011490047,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 2,
        "moveId": 11149,
        "kind": "passive",
        "name": "我們看得見！：招式後賦予拍組招式增強(３)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11149,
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
        "desc": "招式成功時，會提高自己的下次拍組招式威力增強３階段。"
      },
      {
        "cell": 1011490048,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後能力↓１０次Ｇ",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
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
                  "times": 10
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會發揮下列效果１０次。降低對手全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1011490049,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手能力降幅拍組招式威力提升",
        "effect": {
          "power": [{ "scope": "sync", "perTotalStage": 0.06666666666666667, "cap": 1.2, "target": "enemy" }],
          "notes": "遊戲資料沒有倍率數字。每階 +6.67%、上限 +120%（降低 18 階）是兩個來源一致的估值：Bulbapedia 的 Power Play 技能頁摘要（尚未直接核對原頁），和 PoMaTools 網頁程式碼裡拍組招式「所有能力加總」的倍率表。把這個目標對手所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）降低的階數加總，上升的不算。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1011490050,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65000,
        "value": 25,
        "name": "先見之明的神招之精神波：威力+25"
      },
      {
        "cell": 1011490051,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 65000,
        "value": 25,
        "name": "先見之明的神招之精神波：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16018904,
        "name": "精神場地時拍組招式威力↑４",
        "desc": "當場地為精神場地時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "terrain",
              "type": "psychic"
            }
          }
        ],
        "key": "arcLucky16018904"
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
                "n": 1,
                "chance": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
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
    "megaScale": {
      "atk": 110,
      "def": 110,
      "spa": 110,
      "spd": 110,
      "spe": 110
    },
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "依降階或下次拍組招式威力增強計算的招式威力目前使用估算倍率。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
