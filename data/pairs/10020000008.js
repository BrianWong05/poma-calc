/* 鬥也＆冰伊布 — 來源：brybry 遊戲資料表（trainerId 10020000008，2026-12-14 取得，首次推出 2024-11-21）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10020000008",
    "releaseDate": "2024-11-21",
    "name": "鬥也＆冰伊布",
    "short": "鬥也（冰伊布）",
    "mon": "冰伊布",
    "type": "ice",
    "weak": "fighting",
    "role": "tech",
    "exRole": "support",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "冰",
      "合眾",
      "主角",
      "合眾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "hp": 24,
        "type": "ice",
        "atk": 24
      },
      {
        "tag": "合眾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "合眾的冒險",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        96,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        14,
        34,
        52,
        129,
        145,
        161,
        209
      ],
      "spa": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
      ],
      "spd": [
        14,
        39,
        63,
        151,
        171,
        191,
        251
      ],
      "spe": [
        13,
        52,
        88,
        231,
        263,
        295,
        391
      ]
    },
    "moves": [
      {
        "id": 181,
        "name": "細雪",
        "desc": "有１０％的機率會讓對手陷入冰凍狀態。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 16,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 92,
        "name": "劇毒",
        "desc": "讓對手陷入劇毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic"
          }
        ]
      },
      {
        "id": 196,
        "name": "冰凍之風",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 92,
        "acc": 95,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          }
        ]
      },
      {
        "id": 10207,
        "name": "越來越有趣了！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的特防４階段。提高我方全體拍組的特攻４階段。提高我方全體拍組的下次特殊招式威力增強２階段。降低自己的速度２階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": -2
          }
        ]
      }
    ],
    "sync": {
      "id": 112700,
      "name": "猛烈氣勢席捲全場之冰之光線",
      "desc": "對手的特攻降低得越多，威力就越大。",
      "group": "sync",
      "type": "ice",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "spa"
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 19029701,
        "name": "拍組招式後變成冰柱領域",
        "desc": "使出拍組招式後，會將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "zone",
                "type": "ice",
                "ex": false
              }
            ]
          }
        ]
      },
      {
        "id": 21010401,
        "name": "冰柱領域時擊中要害無效Ｇ",
        "desc": "當領域為冰柱領域時，對手的攻擊不會擊中我方全體拍組的要害。",
        "notes": "冰柱領域時對手的攻擊不會擊中我方要害：只影響我方受到的傷害，不影響輸出，未編碼。"
      },
      {
        "id": 18104309,
        "name": "對手中寶可夢招式及拍組招式後特攻↓9",
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的特攻１階段。在使出以對手為對象的拍組招式後，會降低對手的特攻１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1
              }
            ]
          },
          {
            "on": "afterMove",
            "moveId": 92,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1
              }
            ]
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1002000800,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002000801,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002000802,
        "x": 0,
        "y": -1,
        "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002000803,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002000804,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002000805,
        "x": 0,
        "y": 1,
        "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002000806,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002000807,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002000808,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002000809,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "冰雹無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010501,
          "notes": "不會受到冰雹所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1002000810,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "細雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1002000811,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "劇毒：命中率+10",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 92,
        "value": 10
      },
      {
        "cell": 1002000812,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "細雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1002000813,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "劇毒：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 92,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 92,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 2 → 40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002000814,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "攻擊中毒中的對手時下次不消耗計量槽4",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17061404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "poison"
              },
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定；對手中毒或劇毒都算（引擎的 poison 條件包含劇毒）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1002000815,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "對手中毒傷害增加2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17050302,
          "notes": "增加對手受到的中毒及劇毒傷害：引擎不模擬中毒的持續傷害，未編碼。"
        },
        "encoded": false,
        "desc": "增加對手受到的中毒及劇毒傷害。"
      },
      {
        "cell": 1002000816,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "攻擊中毒中的對手時攻擊特攻下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18105809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "poison"
              },
              "do": [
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
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1002000817,
        "x": -2,
        "y": 1,
        "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002000818,
        "x": -3,
        "y": 1,
        "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002000819,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002000820,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "細雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1002000821,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "細雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1002000822,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "細雪：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 181,
        "value": 4
      },
      {
        "cell": 1002000823,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "細雪：招式後招式計量槽增加2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 181,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 181,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002000824,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "寶可夢出招後要害率↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18043609,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "寶可夢每次使出招式後提高自己的擊中要害率 1 階段（含變化招式，引擎的 afterMove）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1002000825,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "依對手特攻降幅威力↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13011901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13011901）：對手特攻每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1002000826,
        "x": 2,
        "y": -1,
        "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002000827,
        "x": 3,
        "y": -2,
        "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002000828,
        "x": 2,
        "y": -2,
        "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002000829,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "冰凍之風：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1002000830,
        "x": 3,
        "y": -3,
        "z": 0,
        "name": "冰凍之風：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1002000831,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "冰柱領域時招式計量槽加速2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12012302,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "ice"
              }
            }
          ],
          "notes": "冰柱領域時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當領域為冰柱領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1002000832,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "首次拍組招式後計數加速1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1002000833,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "冰凍之風：招式後招式計量槽增加2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 196,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 196,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002000834,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "冰柱領域時使出招式時ＨＰ回復Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11014209,
          "notes": "冰柱領域時使出招式時回復我方全體拍組的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為冰柱領域且使出招式時，會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1002000835,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002000836,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002000837,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002000838,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002000839,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "冰凍之風：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1002000840,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "冰凍之風：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1002000841,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "冰凍之風：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 196,
        "value": 3
      },
      {
        "cell": 1002000842,
        "x": -2,
        "y": 5,
        "z": -3,
        "name": "冰凍之風：命中率+5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 196,
        "value": 5
      },
      {
        "cell": 1002000843,
        "x": -3,
        "y": 6,
        "z": -3,
        "name": "越來越有趣了！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10207,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10207,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10207,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1002000844,
        "x": -1,
        "y": 5,
        "z": -4,
        "name": "對手中寶可夢招式及拍組招式後特防↓9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18104409,
          "triggers": [
            {
              "on": "afterAttackHit",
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
              "on": "afterMove",
              "moveId": 92,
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
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的特防１階段。在使出以對手為對象的拍組招式後，會降低對手的特防１階段。"
      },
      {
        "cell": 1002000845,
        "x": -2,
        "y": 6,
        "z": -4,
        "name": "依對手特攻降幅拍組招式威力↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16012801,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16012801），對手特攻 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的特攻降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1002000846,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "猛烈氣勢席捲全場之 冰之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112700,
        "value": 25
      },
      {
        "cell": 1002000847,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "猛烈氣勢席捲全場之 冰之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112700,
        "value": 25
      },
      {
        "cell": 1002000848,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1002000849,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "攻擊時能力下降９",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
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
        "cell": 1002000850,
        "x": -3,
        "y": 2,
        "z": 1,
        "name": "首次上場時計數加速１",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1002000851,
        "x": 2,
        "y": 0,
        "z": -2,
        "name": "特防+20",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1002000852,
        "x": 3,
        "y": 0,
        "z": -3,
        "name": "寶可夢首次使出變化招式時物理／特殊增強Ｇ2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17100502,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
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
        "desc": "在寶可夢首次使出變化招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1002000853,
        "x": 3,
        "y": -1,
        "z": -2,
        "name": "首次上場時變成冰柱領域",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19025101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "zone",
                  "type": "ice",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）"
      }
    ],
    "luckyExclusive": [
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
        "notes": "塔專用潛能餅乾１（itemId 540000000523，PotentialLot 707006，三選一之一）。等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
      },
      {
        "key": "ex17085605",
        "id": 17085605,
        "name": "首次上場時拍組招式增強5",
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
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000523，PotentialLot 707006，三選一之一）。"
      },
      {
        "key": "ex17090801",
        "id": 17090801,
        "name": "首次拍組招式後冰屬性抵抗↓Ｇ1",
        "desc": "首次使出拍組招式時，會降低對手全體拍組的冰屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "type": "ice",
                "who": "opps",
                "n": -1
              }
            ]
          }
        ],
        "notes": "拍組專用潛能餅乾（itemId 540000000611，PotentialLot 710006）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 技術型、EX體系 輔助型（PoMaTools meta.role 3、exRole 2）。首次推出日期 2024-11-21 取自 PoMaTools 的 _startDate（1732168800000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "拍組招式「猛烈氣勢席捲全場之冰之光線」的「對手的特攻降低得越多，威力就越大」依引擎既有的 powerByTargetDrops 計算（降滿 6 階 ×2）。",
      "「越來越有趣了！」的各效果依官方文本字面對象：自己＝使用此招的拍組（發動拍組招式所需行動數 −1、特防 +4、速度 −2），我方全體拍組＝特攻 +4、下次特殊招式威力增強 +2。",
      "「拍組招式後變成冰柱領域」「首次上場時變成冰柱領域」編成 zone ice（引擎 zone op）；冰柱領域延長時間沒有寫在文字裡，未編碼。",
      "「依對手特攻降幅威力↑」依官方效果資料 13011901，招式每階 +5%、最多 +30%。「依對手特攻降幅拍組招式威力↑」依官方效果資料 16012801 逐階計算。",
      "「對手中寶可夢招式及拍組招式後特攻／特防↓９」：攻擊招式用 afterAttackHit，對手為對象的變化招式只有劇毒，所以另加 afterMove 綁 moveId 92；拍組招式用 afterSync。",
      "「攻擊中毒中的對手時下次不消耗計量槽４」機率 50%、「細雪／冰凍之風：招式後招式計量槽增加」機率 30%、「劇毒：招式後招式計量槽增加」機率 40%、「招式次數回復」機率 30%，依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "冰柱領域時擊中要害無效、冰雹無效、中毒傷害增加、冰柱領域時使出招式 HP 回復不影響輸出或引擎沒有對應效果，未編碼，石盤保留原始說明。石盤「攻擊時能力下降９」（隨機降低對手一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得兩種（三選一的塔專用潛能餅乾，PotentialLot 707006：擊中要害時威力提升３／拍組招式效果絕佳時威力↑５／首次上場時拍組招式增強５；拍組專用潛能餅乾，PotentialLot 710006：首次拍組招式後冰屬性抵抗↓Ｇ１）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
