/* 小悠（學院）＆沼躍魚 — 來源：brybry 遊戲資料表（trainerId 10019400000，2026-12-14 取得，首次推出 2025-08-05）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10019400000",
    "releaseDate": "2025-08-05",
    "name": "小悠（學院）＆沼躍魚",
    "short": "小悠（學院）",
    "mon": "沼躍魚",
    "type": "water",
    "weak": "grass",
    "role": "tech",
    "rarity": 5,
    "category": "academy",
    "exRole": "strikeP",
    "tags": [
      "水",
      "豐緣",
      "主角",
      "宇宙中心",
      "帕希歐學院"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "type": "water",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "豐緣",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "宇宙中心",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "帕希歐學院",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        27,
        51,
        72,
        160,
        180,
        200,
        260
      ],
      "atk": [
        18,
        35,
        50,
        116,
        128,
        140,
        176
      ],
      "def": [
        13,
        18,
        21,
        32,
        36,
        40,
        52
      ],
      "spa": [
        18,
        35,
        50,
        116,
        128,
        140,
        176
      ],
      "spd": [
        13,
        18,
        21,
        32,
        36,
        40,
        52
      ],
      "spe": [
        18,
        57,
        93,
        236,
        268,
        300,
        396
      ]
    },
    "moves": [
      {
        "id": 127,
        "name": "攀瀑",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "water",
        "cat": "phys",
        "power": 45,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
          }
        ]
      }
    ],
    "learnable": [
      {
        "id": 19082,
        "name": "要害攻擊＋",
        "desc": "提高自己的擊中要害率２階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 663,
        "name": "水流裂破",
        "desc": "有２０％的機率會降低對手的防禦１階段。",
        "group": "move",
        "type": "water",
        "cat": "phys",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 0.2
          }
        ]
      },
      {
        "id": 89,
        "name": "地震",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 17504,
        "name": "複習進攻學科",
        "desc": "提高自己的攻擊和特攻２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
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
            "n": 2
          }
        ]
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
        "id": 45,
        "name": "叫聲",
        "desc": "降低對手的攻擊１階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          }
        ]
      },
      {
        "id": 330,
        "name": "濁流",
        "desc": "有３０％的機率會降低對手的命中率１階段。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 116,
        "acc": 85,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -1,
            "chance": 0.3
          }
        ]
      },
      {
        "id": 17502,
        "name": "複習防守學科",
        "desc": "提高自己的防禦和特防２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": 2
          }
        ]
      }
    ],
    "defaultMoves": [
      663,
      19082,
      17504,
      127
    ],
    "sync": {
      "id": 122300,
      "name": "到放學後都開開心心之水之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "water",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [],
    "saPassive": null,
    "grid": [
      {
        "cell": 1001940000,
        "x": -1, "y": 1, "z": 0,
        "name": "特攻下降無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "name": "特攻下降無效",
          "desc": "特攻不會降低。",
          "statImmune": [
            "spa"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1001940001,
        "x": 0, "y": 1, "z": -1,
        "name": "灼傷無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "name": "灼傷無效",
          "desc": "不會陷入灼傷狀態。",
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1001940002,
        "x": 1, "y": 0, "z": -1,
        "name": "攻擊下降無效",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "effect": {
          "id": 18020101,
          "name": "攻擊下降無效",
          "desc": "攻擊不會降低。",
          "statImmune": [
            "atk"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1001940003,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1001940004,
        "x": 0, "y": -1, "z": 1,
        "name": "HP+20",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1001940005,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1001940006,
        "x": 2, "y": -1, "z": -1,
        "name": "攻擊+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1001940007,
        "x": 2, "y": 0, "z": -2,
        "name": "要害攻擊＋：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 19082
      },
      {
        "cell": 1001940008,
        "x": 2, "y": 1, "z": -3,
        "name": "要害攻擊＋：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 13060202,
          "name": "招式後招式次數回復２",
          "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001940009,
        "x": 2, "y": 2, "z": -4,
        "name": "要害攻擊＋：招式後賦予物理／特殊增強(１)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 17049209,
          "name": "招式後賦予物理／特殊增強(１)９",
          "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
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
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1001940010,
        "x": 3, "y": 2, "z": -5,
        "name": "要害攻擊＋：招式後要害率提升１",
        "energy": 0,
        "orbs": 5,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 18094401,
          "name": "招式後要害率提升１",
          "desc": "招式成功時，會提高自己的擊中要害率１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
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
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1001940011,
        "x": 4, "y": 2, "z": -6,
        "name": "要害攻擊＋：招式後賦予物理／特殊增強(１)９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 17049209,
          "name": "招式後賦予物理／特殊增強(１)９",
          "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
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
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1001940012,
        "x": 5, "y": 2, "z": -7,
        "name": "要害攻擊＋：首次訓練家招式後計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 15013601,
          "name": "首次訓練家招式後計數加速１",
          "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
              "moveId": 19082,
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
        "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1001940013,
        "x": 3, "y": -1, "z": -2,
        "name": "水流裂破：學習招式",
        "energy": 0,
        "orbs": 5,
        "kind": "learn",
        "moveId": 663
      },
      {
        "cell": 1001940014,
        "x": 4, "y": -1, "z": -3,
        "name": "水流裂破：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 663,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 663,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001940015,
        "x": 5, "y": -1, "z": -4,
        "name": "水流裂破：下降機率提升４",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 663,
        "effect": {
          "id": 22010304,
          "name": "下降機率提升４",
          "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。",
          "statDropChanceMultiplier": 5,
          "notes": "下降機率提升４：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（４階 ×５），這是推測。只提高水流裂破本身的追加效果：水流裂破的防禦−1 20% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1001940016,
        "x": 6, "y": -1, "z": -5,
        "name": "水流裂破：威力+100",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 663,
        "value": 100
      },
      {
        "cell": 1001940017,
        "x": 7, "y": -1, "z": -6,
        "name": "水流裂破：攻擊時攻擊下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 663,
        "effect": {
          "id": 18048309,
          "name": "攻擊時攻擊下降９",
          "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 663,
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
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1001940018,
        "x": 8, "y": -1, "z": -7,
        "name": "水流裂破：攻擊時防禦下降２階段９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 663,
        "effect": {
          "id": 18100509,
          "name": "攻擊時防禦下降２階段９",
          "desc": "使出招式攻擊成功時，會降低對手的防禦２階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 663,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦２階段。"
      },
      {
        "cell": 1001940019,
        "x": 4, "y": 0, "z": -4,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1001940020,
        "x": 5, "y": 0, "z": -5,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1001940021,
        "x": 6, "y": 0, "z": -6,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1001940022,
        "x": 7, "y": 0, "z": -7,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1001940023,
        "x": 8, "y": 0, "z": -8,
        "name": "攻擊+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1001940024,
        "x": 3, "y": -2, "z": -1,
        "name": "地震：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 89
      },
      {
        "cell": 1001940025,
        "x": 4, "y": -3, "z": -1,
        "name": "地震：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 89,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 89,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001940026,
        "x": 5, "y": -4, "z": -1,
        "name": "地震：攻擊時速度下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 89,
        "effect": {
          "id": 18049709,
          "name": "攻擊時速度下降９",
          "desc": "使出招式攻擊成功時，會降低對手的速度１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 89,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1001940027,
        "x": 6, "y": -5, "z": -1,
        "name": "地震：威力+50",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 89,
        "value": 50
      },
      {
        "cell": 1001940028,
        "x": 7, "y": -6, "z": -1,
        "name": "地震：攻擊時賦予束縛９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 89,
        "effect": {
          "id": 17061709,
          "name": "攻擊時賦予束縛９",
          "desc": "使出招式攻擊成功時，會讓對手陷入束縛狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 89,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap",
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1001940029,
        "x": 8, "y": -7, "z": -1,
        "name": "地震：招式後下次不消耗計量槽９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 89,
        "effect": {
          "id": 17046509,
          "name": "招式後下次不消耗計量槽９",
          "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 89,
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
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1001940030,
        "x": 5, "y": -3, "z": -2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1001940031,
        "x": 6, "y": -4, "z": -2,
        "name": "攻擊+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1001940032,
        "x": 7, "y": -5, "z": -2,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1001940033,
        "x": 8, "y": -6, "z": -2,
        "name": "攻擊+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1001940034,
        "x": 9, "y": -7, "z": -2,
        "name": "攻擊+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1001940035,
        "x": 2, "y": -2, "z": 0,
        "name": "複習進攻學科：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 17504
      },
      {
        "cell": 1001940036,
        "x": 2, "y": -3, "z": 1,
        "name": "複習進攻學科：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 13060202,
          "name": "招式後招式次數回復２",
          "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17504,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17504,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001940037,
        "x": 3, "y": -4, "z": 1,
        "name": "複習進攻學科：招式後特攻提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 18044001,
          "name": "招式後特攻提升１",
          "desc": "招式成功時，會提高自己的特攻１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17504,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1001940038,
        "x": 4, "y": -5, "z": 1,
        "name": "複習進攻學科：招式後攻擊提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 18045301,
          "name": "招式後攻擊提升１",
          "desc": "招式成功時，會提高自己的攻擊１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17504,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊１階段。"
      },
      {
        "cell": 1001940039,
        "x": 5, "y": -6, "z": 1,
        "name": "複習進攻學科：招式後要害率提升２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17504,
        "effect": {
          "id": 18094402,
          "name": "招式後要害率提升２",
          "desc": "招式成功時，會提高自己的擊中要害率２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17504,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的擊中要害率２階段。"
      },
      {
        "cell": 1001940040,
        "x": 6, "y": -7, "z": 1,
        "name": "首次上場時賦予物理／特殊增強２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17047302,
          "name": "首次上場時賦予物理／特殊增強２",
          "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "phys",
                  "who": "self"
                },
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
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1001940041,
        "x": -2, "y": 1, "z": 1,
        "name": "特攻+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1001940042,
        "x": -2, "y": 2, "z": 0,
        "name": "招式計量槽填充：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 19100
      },
      {
        "cell": 1001940043,
        "x": -2, "y": 3, "z": -1,
        "name": "招式計量槽填充：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 13060202,
          "name": "招式後招式次數回復２",
          "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19100,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001940044,
        "x": -2, "y": 4, "z": -2,
        "name": "招式計量槽填充：訓練家出招後場地招式計量槽加速９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 19029509,
          "name": "訓練家出招後場地招式計量槽加速９",
          "desc": "在訓練家使出招式時，會讓我方場地變成招式計量槽加速狀態。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1001940045,
        "x": -3, "y": 5, "z": -2,
        "name": "招式計量槽填充：招式後速度提升Ｇ２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 18044102,
          "name": "招式後速度提升Ｇ２",
          "desc": "招式成功時，會提高我方全體拍組的速度２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度２階段。"
      },
      {
        "cell": 1001940046,
        "x": -4, "y": 6, "z": -2,
        "name": "招式計量槽填充：招式後閃避率提升Ｇ２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 18047302,
          "name": "招式後閃避率提升Ｇ２",
          "desc": "招式成功時，會提高我方全體拍組的閃避率２階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19100,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "eva",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的閃避率２階段。"
      },
      {
        "cell": 1001940047,
        "x": -5, "y": 7, "z": -2,
        "name": "招式計量槽填充：首次訓練家招式後計數加速２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 19100,
        "effect": {
          "id": 15013602,
          "name": "首次訓練家招式後計數加速２",
          "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少２次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
              "moveId": 19100,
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
        "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1001940048,
        "x": -3, "y": 2, "z": 1,
        "name": "叫聲：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 45
      },
      {
        "cell": 1001940049,
        "x": -4, "y": 3, "z": 1,
        "name": "叫聲：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 45,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 45,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001940050,
        "x": -5, "y": 4, "z": 1,
        "name": "叫聲：寶可夢變化招式後攻擊下降Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 45,
        "effect": {
          "id": 18095809,
          "name": "寶可夢變化招式後攻擊下降Ｇ９",
          "desc": "在寶可夢使出的變化招式成功時，會降低對手全體拍組的攻擊１階段。",
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 45,
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出的變化招式成功時，會降低對手全體拍組的攻擊１階段。"
      },
      {
        "cell": 1001940051,
        "x": -6, "y": 5, "z": 1,
        "name": "叫聲：寶可夢使出變化招式時能力下降Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 45,
        "effect": {
          "id": 18097709,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 45,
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
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會降低對手全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1001940052,
        "x": -7, "y": 6, "z": 1,
        "name": "叫聲：寶可夢變化招式後攻擊下降Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 45,
        "effect": {
          "id": 18095809,
          "name": "寶可夢變化招式後攻擊下降Ｇ９",
          "desc": "在寶可夢使出的變化招式成功時，會降低對手全體拍組的攻擊１階段。",
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 45,
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出的變化招式成功時，會降低對手全體拍組的攻擊１階段。"
      },
      {
        "cell": 1001940053,
        "x": -8, "y": 7, "z": 1,
        "name": "叫聲：招式後賦予拍組招式增強(１)Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 45,
        "effect": {
          "id": 17078609,
          "name": "招式後賦予拍組招式增強(１)Ｇ９",
          "desc": "招式成功時，會提高我方全體拍組的下次拍組招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 45,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "sync",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的下次拍組招式威力增強１階段。"
      },
      {
        "cell": 1001940054,
        "x": -4, "y": 4, "z": 0,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1001940055,
        "x": -5, "y": 5, "z": 0,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1001940056,
        "x": -6, "y": 6, "z": 0,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1001940057,
        "x": -7, "y": 7, "z": 0,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1001940058,
        "x": -8, "y": 8, "z": 0,
        "name": "特攻+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1001940059,
        "x": -3, "y": 1, "z": 2,
        "name": "濁流：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 330
      },
      {
        "cell": 1001940060,
        "x": -4, "y": 1, "z": 3,
        "name": "濁流：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 330,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 330,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001940061,
        "x": -5, "y": 1, "z": 4,
        "name": "濁流：命中率+15",
        "energy": 0,
        "orbs": 0,
        "kind": "accuracy",
        "moveId": 330,
        "value": 15
      },
      {
        "cell": 1001940062,
        "x": -6, "y": 1, "z": 5,
        "name": "濁流：威力+100",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 330,
        "value": 100
      },
      {
        "cell": 1001940063,
        "x": -7, "y": 1, "z": 6,
        "name": "濁流：下降機率提升３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 330,
        "effect": {
          "id": 22010303,
          "name": "下降機率提升３",
          "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。",
          "statDropChanceMultiplier": 4,
          "notes": "下降機率提升３：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（３階 ×４），這是推測。只提高濁流本身的追加效果：濁流的命中率−1 30% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1001940064,
        "x": -8, "y": 1, "z": 7,
        "name": "濁流：攻擊時命中率下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 330,
        "effect": {
          "id": 18049109,
          "name": "攻擊時命中率下降９",
          "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 330,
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
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的命中率１階段。"
      },
      {
        "cell": 1001940065,
        "x": -5, "y": 2, "z": 3,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1001940066,
        "x": -6, "y": 2, "z": 4,
        "name": "特攻+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1001940067,
        "x": -7, "y": 2, "z": 5,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1001940068,
        "x": -8, "y": 2, "z": 6,
        "name": "特攻+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1001940069,
        "x": -9, "y": 2, "z": 7,
        "name": "特攻+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1001940070,
        "x": -2, "y": 0, "z": 2,
        "name": "複習防守學科：學習招式",
        "energy": 0,
        "orbs": 0,
        "kind": "learn",
        "moveId": 17502
      },
      {
        "cell": 1001940071,
        "x": -2, "y": -1, "z": 3,
        "name": "複習防守學科：招式後招式次數回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 13060202,
          "name": "招式後招式次數回復２",
          "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17502,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17502,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001940072,
        "x": -3, "y": -1, "z": 4,
        "name": "複習防守學科：招式後攻擊提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 18045301,
          "name": "招式後攻擊提升１",
          "desc": "招式成功時，會提高自己的攻擊１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17502,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊１階段。"
      },
      {
        "cell": 1001940073,
        "x": -4, "y": -1, "z": 5,
        "name": "複習防守學科：招式後特攻提升１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 18044001,
          "name": "招式後特攻提升１",
          "desc": "招式成功時，會提高自己的特攻１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17502,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1001940074,
        "x": -5, "y": -1, "z": 6,
        "name": "複習防守學科：招式後挺住９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 17040609,
          "name": "招式後挺住９",
          "desc": "招式成功時，會讓自己變成挺住狀態。",
          "notes": "挺住狀態（HP 剩 1 撐住一次致命傷害）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1001940075,
        "x": -6, "y": -1, "z": 7,
        "name": "複習防守學科：訓練家出招後賦予物理／特殊增強(１)Ｇ９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 17502,
        "effect": {
          "id": 17077209,
          "name": "訓練家出招後賦予物理／特殊增強(１)Ｇ９",
          "desc": "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17502,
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
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1001940076,
        "x": 0, "y": 2, "z": -2,
        "name": "攀瀑：招式後招式計量槽增加３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 127,
        "effect": {
          "id": 12020103,
          "name": "招式後招式計量槽增加３",
          "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。",
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 127,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001940077,
        "x": 0, "y": 3, "z": -3,
        "name": "解除妨害狀態",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "name": "解除妨害狀態",
          "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。",
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1001940078,
        "x": 0, "y": 4, "z": -4,
        "name": "攀瀑：攻擊時速度下降９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 127,
        "effect": {
          "id": 18049709,
          "name": "攻擊時速度下降９",
          "desc": "使出招式攻擊成功時，會降低對手的速度１階段。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 127,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1001940079,
        "x": 0, "y": 5, "z": -5,
        "name": "下雨時拍組招式提升５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 16011205,
          "name": "下雨時拍組招式提升５",
          "desc": "當天氣為下雨時，會提高拍組招式的威力。",
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "rain"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，會提高拍組招式的威力。"
      },
      {
        "cell": 1001940080,
        "x": 0, "y": 6, "z": -6,
        "name": "下雨時招式計量槽加速３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 12010103,
          "name": "下雨時招式計量槽加速３",
          "desc": "當天氣為下雨時，招式計量槽會累積得較快。",
          "gaugeAccel": [
            {
              "n": 3,
              "cond": "rain"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1001940081,
        "x": 0,
        "y": 7,
        "z": -7,
        "name": "依對手能力降幅拍組招式威力提升",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 16014201,
          "name": "依對手能力降幅拍組招式威力提升",
          "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。",
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.06666666666666667,
              "cap": 1.2,
              "target": "enemy"
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依「依能力降幅」的既有編碼：對手每降低 1 階能力（各項加總），拍組招式威力 +6.7％，最多 +120％。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1001940082,
        "x": 0, "y": 8, "z": -8,
        "name": "攀瀑：妨害機率提升２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "moveId": 127,
        "effect": {
          "id": 22010202,
          "name": "妨害機率提升２",
          "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。",
          "moveId": 127,
          "statusChanceMultiplier": 3,
          "statusFamily": "interference",
          "notes": "妨害機率提升２：沿用既有編碼的讀法，成功率倍率 ＝ 階級＋１（２階 ×３），攀瀑的畏縮 20% 變 60%；遊戲資料沒有直接寫倍率，這是推測。"
        },
        "encoded": false,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1001940083,
        "x": 0, "y": 9, "z": -9,
        "name": "下雨時攻擊時能力２↓９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 18124209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "rain"
              },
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
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當天氣為下雨且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1001940084,
        "x": 0, "y": 10, "z": -10,
        "name": "１２０號道路的回憶",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 99033501,
          "name": "１２０號道路的回憶",
          "desc": "首次上場時，會將天氣變成下雨。首次上場時，會讓我方場地變成豐緣鬥陣（防禦）。",
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "weather",
                  "key": "rain",
                  "ex": false
                },
                {
                  "op": "circle",
                  "key": "hoenn_def",
                  "name": "豐緣鬥陣（防禦）",
                  "cat": "def",
                  "tag": "豐緣"
                }
              ]
            }
          ],
          "notes": "PassiveSkillChild：19020701 首次上場時變成下雨、19059401 首次上場時場地變成豐緣鬥陣（防禦）。"
        },
        "encoded": true,
        "desc": "首次上場時，會將天氣變成下雨。首次上場時，會讓我方場地變成豐緣鬥陣（防禦）。"
      },
      {
        "cell": 1001940085,
        "x": 1, "y": 4, "z": -5,
        "name": "上場時下次效果絕佳威力提升",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17043701,
          "name": "上場時下次效果絕佳威力提升",
          "desc": "上場時，會讓自己變成下次效果絕佳威力提升狀態。",
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1001940086,
        "x": 2, "y": 4, "z": -6,
        "name": "首次危機時ＨＰ回復２",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 11010102,
          "name": "首次危機時ＨＰ回復２",
          "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。",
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
        "cell": 1001940087,
        "x": 3, "y": 4, "z": -7,
        "name": "到放學後都開開心心之水之衝擊：威力+25",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 122300,
        "value": 25
      },
      {
        "cell": 1001940088,
        "x": 3, "y": 5, "z": -8,
        "name": "攻擊時賦予混亂９",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17047409,
          "name": "攻擊時賦予混亂９",
          "desc": "使出招式攻擊成功時，會讓對手陷入混亂狀態。",
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "target",
                  "kind": "confusion"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1001940089,
        "x": 4, "y": 4, "z": -8,
        "name": "對手妨害狀態時拍組招式提升５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 16014505,
          "name": "對手妨害狀態時拍組招式提升５",
          "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。",
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "targetInterference"
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1001940090,
        "x": 3, "y": 6, "z": -9,
        "name": "豐緣鬥陣（防禦）時間延長５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19054905,
          "name": "豐緣鬥陣（防禦）時間延長５",
          "desc": "我方場地變成豐緣鬥陣（防禦）的瞬間在場上時，會延長豐緣鬥陣（防禦）的持續時間。",
          "extends": [
            {
              "field": "circle",
              "key": "hoenn_def",
              "sec": 50
            }
          ],
          "notes": "延長５ = 50 秒（階級 × 10 秒）。"
        },
        "encoded": true,
        "desc": "我方場地變成豐緣鬥陣（防禦）的瞬間在場上時，會延長豐緣鬥陣（防禦）的持續時間。"
      },
      {
        "cell": 1001940091,
        "x": 5, "y": 4, "z": -9,
        "name": "首次拍組招式後場地變成豐緣鬥陣（防禦）",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19055101,
          "name": "首次拍組招式後場地變成豐緣鬥陣（防禦）",
          "desc": "首次使出拍組招式時，會讓我方場地變成豐緣鬥陣（防禦）。",
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "circle",
                  "key": "hoenn_def",
                  "name": "豐緣鬥陣（防禦）",
                  "cat": "def",
                  "tag": "豐緣"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成豐緣鬥陣（防禦）。"
      },
      {
        "cell": 1001940092,
        "x": -1, "y": 5, "z": -4,
        "name": "無傷上場時附帶回復",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17041601,
          "name": "無傷上場時附帶回復",
          "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。",
          "notes": "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1001940093,
        "x": -2, "y": 6, "z": -4,
        "name": "首次上場時賦予物理／特殊增強１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 17047301,
          "name": "首次上場時賦予物理／特殊增強１",
          "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
          "triggers": [
            {
              "on": "battleStart",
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
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1001940094,
        "x": -3, "y": 7, "z": -4,
        "name": "到放學後都開開心心之水之衝擊：威力+25",
        "energy": 0,
        "orbs": 0,
        "kind": "power",
        "moveId": 122300,
        "value": 25
      },
      {
        "cell": 1001940095,
        "x": -3, "y": 8, "z": -5,
        "name": "下雨時攻擊招式威力↓３",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 13020303,
          "name": "下雨時攻擊招式威力↓３",
          "desc": "當天氣為下雨時，會減輕受到招式攻擊時的傷害。",
          "notes": "下雨時減輕受到招式攻擊的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1001940096,
        "x": -4, "y": 8, "z": -4,
        "name": "首次拍組招式後計數加速１",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 15010301,
          "name": "首次拍組招式後計數加速１",
          "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
        "cell": 1001940097,
        "x": -3, "y": 9, "z": -6,
        "name": "下雨時間延長５",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19020905,
          "name": "下雨時間延長５",
          "desc": "天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。",
          "extends": [
            {
              "field": "weather",
              "key": "rain",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。"
      },
      {
        "cell": 1001940098,
        "x": -5, "y": 9, "z": -4,
        "name": "首次拍組招式後變成下雨",
        "energy": 0,
        "orbs": 0,
        "kind": "passive",
        "effect": {
          "id": 19021201,
          "name": "首次拍組招式後變成下雨",
          "desc": "首次使出拍組招式時，會將天氣變成下雨。",
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "rain",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將天氣變成下雨。"
      },
      {
        "cell": 1001940099,
        "x": 0, "y": -2, "z": 2,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1429465508,
        "x": 0, "y": -3, "z": 3,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1429465509,
        "x": 0, "y": -4, "z": 4,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1429465510,
        "x": 0, "y": -5, "z": 5,
        "name": "HP+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1429465511,
        "x": 0, "y": -6, "z": 6,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1429465512,
        "x": -1, "y": -6, "z": 7,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1429465513,
        "x": 1, "y": -7, "z": 6,
        "name": "HP+40",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1429465514,
        "x": 0, "y": -7, "z": 7,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1429465515,
        "x": -1, "y": -7, "z": 8,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1429465516,
        "x": 1, "y": -8, "z": 7,
        "name": "HP+60",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1429465517,
        "x": 0, "y": -8, "z": 8,
        "name": "HP+80",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "hp",
        "value": 80
      },
      {
        "cell": 1429465518,
        "x": 1, "y": -4, "z": 3,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1429465519,
        "x": 2, "y": -5, "z": 3,
        "name": "防禦+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1429465520,
        "x": 3, "y": -6, "z": 3,
        "name": "防禦+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1429465521,
        "x": 3, "y": -7, "z": 4,
        "name": "防禦+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1429465522,
        "x": 4, "y": -7, "z": 3,
        "name": "防禦+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1429465523,
        "x": 3, "y": -8, "z": 5,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1429465524,
        "x": 4, "y": -8, "z": 4,
        "name": "防禦+25",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 25
      },
      {
        "cell": 1429465525,
        "x": 5, "y": -8, "z": 3,
        "name": "防禦+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1429465526,
        "x": -1, "y": -3, "z": 4,
        "name": "特防+5",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1429465527,
        "x": -2, "y": -3, "z": 5,
        "name": "特防+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1429465528,
        "x": -3, "y": -3, "z": 6,
        "name": "特防+10",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1429465529,
        "x": -3, "y": -4, "z": 7,
        "name": "特防+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1429465530,
        "x": -4, "y": -3, "z": 7,
        "name": "特防+15",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1429465531,
        "x": -3, "y": -5, "z": 8,
        "name": "特防+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1429465532,
        "x": -4, "y": -4, "z": 8,
        "name": "特防+25",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 25
      },
      {
        "cell": 1429465533,
        "x": -5, "y": -3, "z": 8,
        "name": "特防+20",
        "energy": 0,
        "orbs": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "學院集訓拍組：Trainer 表只填 move1（固有招式），沒有被動技能（passive1–5 全 0）、沒有專屬幸運技能（PotentialItem 沒有這個 trainerId）、沒有超級進化／極巨化／太晶化／超覺醒（MonsterVariation 和 TrainerSpecialAwaking 都沒有這組的資料列），所以 max 和 saPassive 為空。其他招式、被動都來自石盤：學習招式 8 格、附在招式上的被動、獨立被動。",
      "可裝備招式數：遊戲表沒有直接寫。學院拍組只填 move1，石盤可學 8 招；引擎一律帶 4 招。固有招式沒有對應的「學習招式」格子，能不能卸下表裡查不到。defaultMoves 是推測的預設配招（沒有實際配招資料）。",
      "Move 表 user=Pokemon、u3=2 的招式（和訓練家招式、傷藥等道具同一類）編成 group \"item\"，user=Trainer 的複習學科招式編成 group \"trainer\"；兩者不耗計量槽，石盤上掛在它們身上的「招式後…」依規則用 afterTrainer 加 moveId。",
      "石盤上同一招式有兩格同名被動時兩格都編碼，同時開放會疊加兩次（遊戲內是否疊加沒有資料，沿用既有拍組檔的做法）。有機率的效果（例如 30%）依引擎「有機率的追加效果」設定，預設當作沒發生；說明沒有寫倍率的「機率提升」類格子沿用既有檔的「階級＋1」約定，是推測。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1），不是招式等級條件（type 6/7），所以沒有 moveLevel；能量消耗都是 0，只有 8 格需要滴晶（5）。",
      "主題技能：TeamSkillEffect 40010001 是最大 HP、4002xxxx 是屬性攻擊／特攻（只在使出該屬性攻擊時加）、40030001 是攻擊／特攻，已依各組自己的數值（等級 4）填入 hp 和 atk，和 PoMaTools 的 themes 數值一致。",
      "名稱：trainer_verbose_name「小悠\\n（學院）」去掉換行，和 monster_name 的「沼躍魚」組成。",
      "拍組分類 academy（Trainer exclusivity 1、scoutMethod 5；PoMaTools meta.exclusivity 997），體系 輔助型（role 3 → tech）。Trainer 表沒有 EX 欄位；EX 體系 exRole 取 PoMaTools 的 meta.exRole 0（strikeP，exRole 0 是真實值，hasEX true）。首次推出日期 2025-08-05 取自 PoMaTools 的 _startDate（2025-08-05T06:00:00Z）。",
      "要害攻擊＋（19082）在其他拍組檔標成 group \"move\" 並加「超級進化前可用」限制；這組沒有超級進化，且依 Move 表 user=Pokemon、u3=2 編成 group \"item\"。",
      "１２０號道路的回憶（99033501）由 PassiveSkillChild 拆成 19020701（首次上場時變成下雨）和 19059401（首次上場時場地變成豐緣鬥陣（防禦）），兩個都編碼在 battleStart。",
      "下雨時攻擊時能力２↓９、寶可夢使出變化招式時能力下降Ｇ９ 都是「從七種能力中隨機降低一種」，依「隨機抽選的效果」設定（預設當作沒發生）。依對手能力降幅提升拍組招式威力（16014201）也沒有倍率數字，未模擬。",
      "水流裂破／濁流的「下降機率提升４／３」依「等級＋1」約定編成 ×５／×４（水流裂破降防禦 20%、濁流降命中率 30% 都變成 100%），是推測；攀瀑的「妨害機率提升２」以 statusChanceMultiplier ×3（階級＋1，推測）編碼。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
