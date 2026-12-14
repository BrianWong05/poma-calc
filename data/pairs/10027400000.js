/* 菜種（2024夏季）＆破破舵輪 — 來源：brybry 遊戲資料表（trainerId 10027400000，2026-12-14 取得，首次推出 2024-06-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10027400000",
    "releaseDate": "2024-06-28",
    "name": "菜種（2024夏季）＆破破舵輪",
    "short": "菜種（2024夏季）",
    "mon": "破破舵輪",
    "type": "ghost",
    "weak": "ice",
    "role": "field",
    "exRole": "support",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "幽靈",
      "神奧",
      "道館館主",
      "季節服裝",
      "愛好自然之人"
    ],
    "themeSkills": [
      {"tag": "幽靈", "hp": 24, "spe": 24},
      {"tag": "神奧", "hp": 7, "spe": 7},
      {"tag": "道館館主", "hp": 7, "spe": 7},
      {"tag": "季節服裝", "hp": 8, "spe": 8},
      {"tag": "愛好自然之人", "hp": 8, "spe": 8}
    ],
    "stats": {
      "hp": [
        105,
        184,
        259,
        556,
        620,
        684,
        876
      ],
      "atk": [
        10,
        49,
        85,
        228,
        260,
        292,
        388
      ],
      "def": [
        11,
        34,
        55,
        143,
        159,
        175,
        223
      ],
      "spa": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
      ],
      "spd": [
        9,
        31,
        52,
        129,
        145,
        161,
        209
      ],
      "spe": [
        9,
        46,
        82,
        225,
        253,
        281,
        365
      ]
    },
    "moves": [
      {
        "id": 430,
        "name": "加農光炮",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "steel",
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
        "id": 319,
        "name": "金屬音",
        "desc": "降低對手的特防２階段。",
        "group": "move",
        "type": "steel",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          }
        ]
      },
      {
        "id": 6069,
        "name": "夏日風韻暗影球",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無降低對手的攻擊和特攻１階段。有２０％的機率會降低對手的特防１階段。首次使出此招式攻擊成功時，會將領域變成妖怪領域。（妖怪領域會提高幽靈屬性的攻擊的威力。）",
        "group": "buddy",
        "type": "ghost",
        "cat": "spec",
        "power": 180,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "requires": "ownMoveUsed",
        "requiresLabel": "自己使出１次招式時",
        "onHit": [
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
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.2
          }
        ],
        "onFirstHit": [
          {
            "op": "zone",
            "type": "ghost",
            "ex": false
          }
        ],
        "notes": "開放條件「自己使出１次招式時」用 requires ownMoveUsed 表示，封印條件「無」；降低對手攻擊和特攻 1 階段是必定發動，降特防 1 階段 20%（依「有機率的追加效果」設定，預設當作沒發生）；首次使出此招式攻擊成功時（onFirstHit）將領域變成妖怪領域，領域時間用引擎預設。"
      },
      {
        "id": 10274,
        "name": "我、我才不怕呢！？",
        "desc": "將領域變成妖怪領域。（妖怪領域會提高幽靈屬性的攻擊的威力。）提高我方的特攻４階段。提高我方的擊中要害率３階段。",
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
            "op": "zone",
            "type": "ghost",
            "ex": false
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "訓練家招式不耗計量槽（gauge 0），使用次數 1 次，對象是我方一隻拍組（AllySingle，用 allyTarget）。將領域變成妖怪領域，領域時間用引擎預設。"
      }
    ],
    "sync": {
      "id": 108200,
      "name": "鼓起勇氣向前行之幽靈光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ghost",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "notes": "「沒有追加效果」，威力 250。"
    },
    "max": null,
    "passives": [
      {
        "id": 99017301,
        "name": "大～幅成長吧！",
        "desc": "當自己使天氣、場地或領域生效時，會發揮下列所有效果。提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。（提高我方全體拍組的相同能力。）提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "selfSetZone",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": 2,
                "sameStat": true
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          },
          {
            "on": "selfSetWeather",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": 2,
                "sameStat": true
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          },
          {
            "on": "selfSetTerrain",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": 2,
                "sameStat": true
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「當自己使天氣、場地或領域生效時」：自己使領域（selfSetZone）、天氣（selfSetWeather）或場地（selfSetTerrain）生效時，我方全體拍組的下次特殊招式威力增強 +1。「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生），我方全體提高相同能力。"
      },
      {
        "id": 23011809,
        "name": "對手中寶可夢變化招式下降G９",
        "desc": "在使出以對手為對象的寶可夢的變化招式降低對手的能力時，會讓降低能力的對象變成對手全體拍組。",
        "notes": "「在使出以對手為對象的寶可夢的變化招式降低對手的能力時，會讓降低能力的對象變成對手全體拍組」：引擎只模擬招式命中的那個對手，沒有「把能力下降擴及全體」的效果（沿用其他拍組檔對同類被動「寶可夢招式下降Ｇ」的作法），未模擬（影響金屬音的降特防對象，進而影響「依對手特防降幅」類威力加成）。"
      },
      {
        "id": 19028401,
        "name": "寶可夢首次使出變化招式時變成鋼鐵領域",
        "desc": "在寶可夢首次使出變化招式時，會將領域變成鋼鐵領域。（鋼鐵領域會提高鋼屬性的攻擊的威力。）",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "zone",
                "type": "steel",
                "ex": false
              }
            ]
          }
        ],
        "notes": "「寶可夢首次使出變化招式時」：用 afterMove 加 cat status 並限定只發動一次（firstForTrigger）；不要求命中。領域時間用引擎預設。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1002740000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002740001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002740002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002740003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002740004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002740005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002740006,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002740007,
        "x": 3, "y": -1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002740008,
        "x": 2, "y": 0, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "夏日風韻暗影球：威力+4",
        "kind": "power",
        "moveId": 6069,
        "value": 4
      },
      {
        "cell": 1002740009,
        "x": 1, "y": 1, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "夏日風韻暗影球：威力+4",
        "kind": "power",
        "moveId": 6069,
        "value": 4
      },
      {
        "cell": 1002740010,
        "x": 1, "y": 2, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "夏日風韻暗影球：威力+4",
        "kind": "power",
        "moveId": 6069,
        "value": 4
      },
      {
        "cell": 1002740011,
        "x": 2, "y": 1, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "金屬音：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 319,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 319,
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
        "cell": 1002740012,
        "x": 3, "y": 0, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1002740013,
        "x": 2, "y": 2, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢使出變化招式時特攻提升９",
        "kind": "passive",
        "effect": {
          "id": 18116509,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動；「在寶可夢使出變化招式時」用 afterMove 加 cat status 表示，不要求命中。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1002740014,
        "x": 3, "y": 1, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢使出變化招式時賦予特殊增強(１)９",
        "kind": "passive",
        "effect": {
          "id": 17071709,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動；「在寶可夢使出變化招式時」用 afterMove 加 cat status 表示，不要求命中。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1002740015,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002740016,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002740017,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002740018,
        "x": -3, "y": -1, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "加農光炮：威力+3",
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1002740019,
        "x": -2, "y": -2, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "加農光炮：威力+3",
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1002740020,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "加農光炮：威力+3",
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1002740021,
        "x": -3, "y": -2, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "加農光炮：對手中招後賦予混亂４",
        "kind": "passive",
        "moveId": 430,
        "effect": {
          "id": 17040704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 430,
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
          "notes": "50% 機率混亂（階級 4），依「有機率的追加效果」設定。「以對手為對象的招式成功時」以 afterAttackHit 編碼（只含攻擊招式）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1002740022,
        "x": -2, "y": -3, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "首次拍組招式後下次效果絕佳威力提升",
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
        "cell": 1002740023,
        "x": -1, "y": -4, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "加農光炮：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 430,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 430,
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
        "cell": 1002740024,
        "x": -3, "y": -3, "z": 6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "我、我才不怕呢！？：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10274,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10274,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10274,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002740025,
        "x": -2, "y": -4, "z": 6,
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
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "每降低 1 階對手特防，拍組招式威力 +16.7%，最多 +100%（引擎對這類被動的既有編碼，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1002740026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002740027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002740028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002740029,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002740030,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "加農光炮：威力+3",
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1002740031,
        "x": 1, "y": -4, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "加農光炮：威力+3",
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1002740032,
        "x": 3, "y": -5, "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "鋼鐵領域時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13017703,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "zone",
                "type": "steel"
              }
            }
          ],
          "notes": "階級 3 × 10% = +30%（通用規則）；「提高招式的威力」包含寶可夢招式和同步招式（scope move）。"
        },
        "encoded": true,
        "desc": "當領域為鋼鐵領域時，會提高招式的威力。"
      },
      {
        "cell": 1002740033,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "加農光炮：下降機率提升５",
        "kind": "passive",
        "moveId": 430,
        "effect": {
          "id": 22010305,
          "statDropChanceMultiplier": 6,
          "notes": "下降機率提升５：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（５階 ×６），這是推測。只提高加農光炮本身的追加效果：加農光炮的特防−1 10% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1002740034,
        "x": 1, "y": -5, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "妖怪領域時招式計量槽加速３",
        "kind": "passive",
        "effect": {
          "id": 12011403,
          "gaugeAccel": [
            {
              "n": 3,
              "cond": {
                "k": "zone",
                "type": "ghost"
              }
            }
          ],
          "notes": "加速值 3 沿用階級 = 加速值的既有寫法。"
        },
        "encoded": true,
        "desc": "當領域為妖怪領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002740035,
        "x": 3, "y": -6, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "鋼鐵領域時間延長５",
        "kind": "passive",
        "effect": {
          "id": 19027805,
          "extends": [
            {
              "field": "zone",
              "key": "steel",
              "sec": 50
            }
          ],
          "notes": "延長５ = 階級 5 × 10 秒。"
        },
        "encoded": true,
        "desc": "領域變成鋼鐵領域的瞬間在場上時，會延長鋼鐵領域的持續時間。"
      },
      {
        "cell": 1002740036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "妖怪領域時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19029103,
          "extends": [
            {
              "field": "zone",
              "key": "ghost",
              "sec": 30
            }
          ],
          "notes": "延長３ = 階級 3 × 10 秒。"
        },
        "encoded": true,
        "desc": "領域變成妖怪領域的瞬間在場上時，會延長妖怪領域的持續時間。"
      },
      {
        "cell": 1002740037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002740038,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002740039,
        "x": -2, "y": 2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "夏日風韻暗影球：威力+4",
        "kind": "power",
        "moveId": 6069,
        "value": 4
      },
      {
        "cell": 1002740040,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "夏日風韻暗影球：威力+4",
        "kind": "power",
        "moveId": 6069,
        "value": 4
      },
      {
        "cell": 1002740041,
        "x": -3, "y": 3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "夏日風韻暗影球：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 6069,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6069,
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
        "cell": 1002740042,
        "x": -2, "y": 3, "z": -1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1002740043,
        "x": -1, "y": 3, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "kind": "passive",
        "effect": {
          "id": 19022101,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ],
          "notes": "「寶可夢首次使出變化招式時」：用 afterMove 加 cat status 並限定只發動一次（firstForTrigger）；不要求命中。"
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1002740044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時特防下降Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 18046702,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的特防２階段。"
      },
      {
        "cell": 1002740045,
        "x": -2, "y": 4, "z": -2,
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
          "notes": "每降低 1 階對手特防，招式威力 +5%，最多 +30%（引擎對這類被動的既有編碼，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1002740046,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "鼓起勇氣向前行之幽靈光線：威力+25",
        "kind": "power",
        "moveId": 108200,
        "value": 25
      },
      {
        "cell": 1002740047,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "鼓起勇氣向前行之幽靈光線：威力+25",
        "kind": "power",
        "moveId": 108200,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12020103",
        "id": 12020103,
        "name": "招式後招式計量槽增加３",
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMove",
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
        "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。 專屬幸運技能（PotentialItem 540000000052，PotentialLot 60068，單一技能 100%）。階級 3 → 40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "key": "ex12012502",
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "專屬幸運技能（PotentialItem 540000000500，PotentialLot 707008 三選一之一）。「天氣場地領域變化時」解讀為場上有任一天氣、場地或領域（anyField，沿用既有拍組檔的解讀）；加速值 2 沿用階級 = 加速值的既有寫法。"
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
        ],
        "notes": "專屬幸運技能（PotentialItem 540000000500，PotentialLot 707008 三選一之一）。階級 3 × 10% = +30%（通用規則）。"
      },
      {
        "key": "ex16030702",
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "notes": "等級 2 → 我方全體拍組招式威力 +20%（通用規則：等級 × 10%）。 專屬幸運技能（PotentialItem 540000000500，PotentialLot 707008 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 場地型（Trainer.role 5，引擎 field）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 輔助型（引擎 support，exRole 值 2）取自 PoMaTools（meta.exRole 2，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2024-06-28 取自 PoMaTools 的 _startDate（1719554400000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools 也沒有），所以 max、saPassive 為 null。Trainer 表與 PoMaTools 的屬性（幽靈）、弱點（冰）一致。",
      "被動「大～幅成長吧！」的「我方全體拍組一種能力 +2 階段」是隨機一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。沒有模擬的效果：被動「對手中寶可夢變化招式下降Ｇ」（金屬音降特防擴及對手全體）。石盤「加農光炮：下降機率提升５」依「等級＋1」約定編成 ×６（加農光炮降特防 10% → 60%），是推測。",
      "「我、我才不怕呢！？」是訓練家招式，不耗計量槽（gauge 0），使用次數 1 次，對象是我方一隻拍組；石盤上掛在它身上的「招式後招式次數回復２」依規則用 afterTrainer 加 moveId。「夏日風韻暗影球」是同步招式（buddy），開放條件「自己使出１次招式時」用 requires ownMoveUsed 表示。",
      "「加農光炮」降特防 10%、「夏日風韻暗影球」降特防 20%、「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30%、「對手中招後賦予混亂４」50% 都依「有機率的追加效果」設定表示（預設當作沒發生）；「寶可夢使出變化招式時特攻提升９」「寶可夢使出變化招式時賦予特殊增強(１)９」階級 9 視為必定發動；「依對手特防降幅威力↑」每階 5%（招式，上限 30%）、「依對手特防降幅拍組招式↑」每階 16.7%（拍組招式，上限 100%）沿用其他拍組檔對同一類被動的寫法，遊戲表沒有直接給倍率；「鋼鐵領域時威力提升３」+30%、「妖怪領域時招式計量槽加速３」（加速值 3）、領域延長（階級 × 10 秒）沿用階級規則。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能：PotentialItem 540000000052（PotentialLot 60068，招式後招式計量槽增加３）；PotentialItem 540000000500（PotentialLot 707008 三選一）：天氣場地領域變化時計量槽加速２、擊中要害時威力提升３、天氣場地領域變化時拍組招式↑Ｇ２。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
