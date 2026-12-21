/* 阿修（學院）＆炒炒豬 — 來源：brybry 遊戲資料表（trainerId 10147400000，2026-12-14 取得，首次推出 2025-11-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10147400000",
    "releaseDate": "2025-11-14",
    "name": "阿修（學院）＆炒炒豬",
    "short": "阿修（學院）",
    "mon": "炒炒豬",
    "type": "fire",
    "weak": "water",
    "role": "support",
    "exRole": "field",
    "rarity": 5,
    "category": "academy",
    "tags": [
      "火",
      "合眾",
      "勁敵",
      "鬥志昂揚",
      "帕希歐學院"
    ],
    "themeSkills": [
      {"tag": "火", "hp": 60},
      {"tag": "合眾", "hp": 13},
      {"tag": "勁敵", "hp": 13},
      {"tag": "鬥志昂揚", "hp": 15},
      {"tag": "帕希歐學院", "hp": 15}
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
        "id": 488,
        "name": "蓄能焰襲",
        "desc": "提高自己的速度１階段。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 1
          }
        ]
      }
    ],
    "learnable": [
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
        "id": 280,
        "name": "劈瓦",
        "desc": "解除對手場地的減輕物理傷害狀態和減輕特殊傷害狀態。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 35,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "clearField",
            "fields": [
              "oppPhysDR",
              "oppSpecDR"
            ]
          }
        ],
        "notes": "「解除對手場地的減輕物理傷害狀態和減輕特殊傷害狀態」用 onHit 的 clearField（oppPhysDR、oppSpecDR）表示：命中後才解除，所以劈瓦自己這一下仍吃對手場地的減傷，之後的攻擊才不吃。先打再解除是推測（這個遊戲的追加效果大多在傷害之後），遊戲資料沒有寫。"
      },
      {
        "id": 394,
        "name": "閃焰衝鋒",
        "desc": "解除自己的冰凍狀態。給予對手傷害後自己也會受到１／４的傷害。有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 123,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "thawsUser": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ],
        "notes": "「給予對手傷害後自己也會受到１／４的傷害」（反衝）只影響我方 HP，未模擬；灼傷 10% 為機率效果，依「有機率的追加效果」設定。"
      },
      {
        "id": 17505,
        "name": "應用攻擊科目",
        "desc": "提高我方全體拍組的攻擊３階段。",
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
            "n": 3
          }
        ]
      },
      {
        "id": 19001,
        "name": "迷你傷藥Ｇ",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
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
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          }
        ],
        "notes": "回復我方全體約 20% HP 以 healMaxHp 表示。"
      },
      {
        "id": 261,
        "name": "鬼火",
        "desc": "讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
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
            "kind": "burn"
          }
        ]
      },
      {
        "id": 83,
        "name": "火焰旋渦",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 38,
        "acc": 85,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap"
          }
        ]
      },
      {
        "id": 17506,
        "name": "應用特攻科目",
        "desc": "提高我方全體拍組的特攻３階段。",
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
            "stat": "spa",
            "n": 3
          }
        ]
      }
    ],
    "defaultMoves": [
      488,
      394,
      17505,
      19083
    ],
    "sync": {
      "id": 124100,
      "name": "現在開始學習之火之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fire",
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
        "cell": 1014740000,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1014740001,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "命中率下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020601,
          "statImmune": [
            "acc"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "命中率不會降低。"
      },
      {
        "cell": 1014740002,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020101,
          "statImmune": [
            "atk"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1014740003,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1014740004,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1014740005,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1014740006,
        "x": 2, "y": -1, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1014740007,
        "x": 2, "y": 0, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "要害攻擊Ｇ＋：學習招式",
        "kind": "learn",
        "moveId": 19083
      },
      {
        "cell": 1014740008,
        "x": 2, "y": 1, "z": -3,
        "energy": 0,
        "orbs": 0,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19083,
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
        "cell": 1014740009,
        "x": 2, "y": 2, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "要害攻擊Ｇ＋：招式後下次不消耗計量槽９",
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "這個招式不是一般的寶可夢招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1014740010,
        "x": 3, "y": 2, "z": -5,
        "energy": 0,
        "orbs": 5,
        "name": "要害攻擊Ｇ＋：招式後攻擊特攻提升Ｇ９",
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 18112009,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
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
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊和特攻１階段。"
      },
      {
        "cell": 1014740011,
        "x": 4, "y": 2, "z": -6,
        "energy": 0,
        "orbs": 0,
        "name": "要害攻擊Ｇ＋：出招後防禦特防提升Ｇ９",
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 18112809,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的防禦和特防１階段。"
      },
      {
        "cell": 1014740012,
        "x": 5, "y": 2, "z": -7,
        "energy": 0,
        "orbs": 0,
        "name": "要害攻擊Ｇ＋：訓練家出招後賦予物理／特殊增強(１)Ｇ９",
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 17077209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                },
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1014740013,
        "x": 3, "y": -1, "z": -2,
        "energy": 0,
        "orbs": 5,
        "name": "劈瓦：學習招式",
        "kind": "learn",
        "moveId": 280
      },
      {
        "cell": 1014740014,
        "x": 4, "y": -1, "z": -3,
        "energy": 0,
        "orbs": 0,
        "name": "劈瓦：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 280,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 280,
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
        "cell": 1014740015,
        "x": 5, "y": -1, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "劈瓦：招式後賦予拍組招式增強(１)Ｇ９",
        "kind": "passive",
        "moveId": 280,
        "effect": {
          "id": 17078609,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 280,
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
        "cell": 1014740016,
        "x": 6, "y": -1, "z": -5,
        "energy": 0,
        "orbs": 0,
        "name": "劈瓦：威力+100",
        "kind": "power",
        "moveId": 280,
        "value": 100
      },
      {
        "cell": 1014740017,
        "x": 7, "y": -1, "z": -6,
        "energy": 0,
        "orbs": 0,
        "name": "劈瓦：攻擊時賦予畏縮４",
        "kind": "passive",
        "moveId": 280,
        "effect": {
          "id": 17041304,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 280,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％ 機率。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1014740018,
        "x": 8, "y": -1, "z": -7,
        "energy": 0,
        "orbs": 0,
        "name": "劈瓦：攻擊時防禦下降２階段９",
        "kind": "passive",
        "moveId": 280,
        "effect": {
          "id": 18100509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 280,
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
        "cell": 1014740019,
        "x": 4, "y": 0, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1014740020,
        "x": 5, "y": 0, "z": -5,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1014740021,
        "x": 6, "y": 0, "z": -6,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+40",
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1014740022,
        "x": 7, "y": 0, "z": -7,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+40",
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1014740023,
        "x": 8, "y": 0, "z": -8,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+60",
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1014740024,
        "x": 3, "y": -2, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "閃焰衝鋒：學習招式",
        "kind": "learn",
        "moveId": 394
      },
      {
        "cell": 1014740025,
        "x": 4, "y": -3, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "反衝傷害無效９",
        "kind": "passive",
        "effect": {
          "id": 13070101,
          "notes": "使出的招式有反衝效果時不受反衝傷害：只影響我方 HP，引擎不模擬反衝，未編碼。"
        },
        "encoded": false,
        "desc": "當使出的招式有反衝效果時，不會受到反衝對自己所造成的傷害。"
      },
      {
        "cell": 1014740026,
        "x": 5, "y": -4, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "閃焰衝鋒：異常機率提升９",
        "kind": "passive",
        "moveId": 394,
        "effect": {
          "id": 22010109,
          "moveId": 394,
          "statusChanceMultiplier": 10,
          "statusFamily": "abnormal",
          "notes": "異常機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「階級＋1」約定（９階 ×１０，閃焰衝鋒的灼傷 10% 變 100%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1014740027,
        "x": 6, "y": -5, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "閃焰衝鋒：威力+100",
        "kind": "power",
        "moveId": 394,
        "value": 100
      },
      {
        "cell": 1014740028,
        "x": 7, "y": -6, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "閃焰衝鋒：攻擊灼傷中的對手時攻擊特攻↓９",
        "kind": "passive",
        "moveId": 394,
        "effect": {
          "id": 18121509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 394,
              "if": {
                "k": "targetStatusKind",
                "kind": "burn"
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
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1014740029,
        "x": 8, "y": -7, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "閃焰衝鋒：招式後下次不消耗計量槽９",
        "kind": "passive",
        "moveId": 394,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 394,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "這個招式要消耗計量槽，是一般的寶可夢招式，所以用 afterMove。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1014740030,
        "x": 5, "y": -3, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1014740031,
        "x": 6, "y": -4, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1014740032,
        "x": 7, "y": -5, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+40",
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1014740033,
        "x": 8, "y": -6, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+40",
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1014740034,
        "x": 9, "y": -7, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+60",
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1014740035,
        "x": 2, "y": -2, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "應用攻擊科目：學習招式",
        "kind": "learn",
        "moveId": 17505
      },
      {
        "cell": 1014740036,
        "x": 2, "y": -3, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "應用攻擊科目：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 17505,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17505,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17505,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014740037,
        "x": 3, "y": -4, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "應用攻擊科目：招式後攻擊提升Ｇ１",
        "kind": "passive",
        "moveId": 17505,
        "effect": {
          "id": 18045701,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17505,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1014740038,
        "x": 4, "y": -5, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "應用攻擊科目：招式後攻擊提升Ｇ２",
        "kind": "passive",
        "moveId": 17505,
        "effect": {
          "id": 18045702,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17505,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊２階段。"
      },
      {
        "cell": 1014740039,
        "x": 5, "y": -6, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "應用攻擊科目：招式後防禦提升Ｇ４",
        "kind": "passive",
        "moveId": 17505,
        "effect": {
          "id": 18045804,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17505,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的防禦４階段。"
      },
      {
        "cell": 1014740040,
        "x": 6, "y": -7, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "應用攻擊科目：招式後賦予物理增強(２)Ｇ９",
        "kind": "passive",
        "moveId": 17505,
        "effect": {
          "id": 17079209,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17505,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1014740041,
        "x": -2, "y": 1, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1014740042,
        "x": -2, "y": 2, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "迷你傷藥Ｇ：學習招式",
        "kind": "learn",
        "moveId": 19001
      },
      {
        "cell": 1014740043,
        "x": -2, "y": 3, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "迷你傷藥Ｇ：招式後附帶回復Ｇ",
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 17043001,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1014740044,
        "x": -2, "y": 4, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "迷你傷藥Ｇ：招式後解除異常狀態Ｇ",
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 17030701,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "cure",
                  "who": "allies",
                  "kinds": [
                    "paralysis",
                    "poison",
                    "toxic",
                    "burn",
                    "sleep",
                    "freeze"
                  ]
                }
              ]
            }
          ],
          "notes": "迷你傷藥Ｇ是道具類招式（group item），只會觸發 afterTrainer；以解除我方全體異常狀態表示。"
        },
        "encoded": true,
        "desc": "招式成功時，會解除我方全體拍組的異常狀態。"
      },
      {
        "cell": 1014740045,
        "x": -3, "y": 5, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1014740046,
        "x": -4, "y": 6, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "迷你傷藥Ｇ：招式後招式計量槽增加Ｇ９",
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 12020609,
          "notes": "「場上的我方拍組每１對增加１條計量槽」：還在場上的我方拍組（自己也算）每 1 對 +1 條。迷你傷藥Ｇ是道具，所以用 afterTrainer 加 moveId。",
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "gauge",
                  "scale": "allyPairs",
                  "cap": 3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，場上的我方拍組每１對會幫自己增加１條招式計量槽。（多隊模式且招式成功時，會幫我方全體玩家增加１條招式計量槽。）"
      },
      {
        "cell": 1014740047,
        "x": -5, "y": 7, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "迷你傷藥Ｇ：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19001,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014740048,
        "x": -3, "y": 2, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "鬼火：學習招式",
        "kind": "learn",
        "moveId": 261
      },
      {
        "cell": 1014740049,
        "x": -4, "y": 3, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "鬼火：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 261,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 261,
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
        "cell": 1014740050,
        "x": -5, "y": 4, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "鬼火：命中率+10",
        "kind": "accuracy",
        "moveId": 261,
        "value": 10
      },
      {
        "cell": 1014740051,
        "x": -6, "y": 5, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "鬼火：寶可夢使出變化招式時招式計量槽增加２",
        "kind": "passive",
        "moveId": 261,
        "effect": {
          "id": 12021502,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 261,
              "do": [
                {
                  "op": "gauge",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "只算寶可夢的變化招式；掛在鬼火上，所以限定鬼火。傷藥類是道具招式，不會觸發。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1014740052,
        "x": -7, "y": 6, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "鬼火：變化招式賦予異常狀態Ｇ９",
        "kind": "passive",
        "moveId": 261,
        "effect": {
          "id": 17041109,
          "triggers": [
            {
              "on": "afterMove",
              "if": {
                "k": "inflictedOnTarget",
                "kind": "burn"
              },
              "moveId": 261,
              "do": [
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "burn"
                }
              ]
            }
          ],
          "notes": "鬼火是阿修唯一會讓對手陷入異常狀態的變化招式，所以編成鬼火成功讓目標新陷入灼傷時，才向其他對手擴散。"
        },
        "encoded": true,
        "desc": "使出變化招式讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。"
      },
      {
        "cell": 1014740053,
        "x": -8, "y": 7, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "鬼火：寶可夢首次使出變化招式時計數加速２",
        "kind": "passive",
        "moveId": 261,
        "effect": {
          "id": 15012002,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "moveId": 261,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ],
          "notes": "掛在鬼火上，所以以「鬼火首次使出」表示。"
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1014740054,
        "x": -4, "y": 4, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1014740055,
        "x": -5, "y": 5, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1014740056,
        "x": -6, "y": 6, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+40",
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1014740057,
        "x": -7, "y": 7, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+40",
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1014740058,
        "x": -8, "y": 8, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+60",
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1014740059,
        "x": -3, "y": 1, "z": 2,
        "energy": 0,
        "orbs": 0,
        "name": "火焰旋渦：學習招式",
        "kind": "learn",
        "moveId": 83
      },
      {
        "cell": 1014740060,
        "x": -4, "y": 1, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "火焰旋渦：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 83,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 83,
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
        "cell": 1014740061,
        "x": -5, "y": 1, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "火焰旋渦：命中率+15",
        "kind": "accuracy",
        "moveId": 83,
        "value": 15
      },
      {
        "cell": 1014740062,
        "x": -6, "y": 1, "z": 5,
        "energy": 0,
        "orbs": 0,
        "name": "火焰旋渦：威力+100",
        "kind": "power",
        "moveId": 83,
        "value": 100
      },
      {
        "cell": 1014740063,
        "x": -7, "y": 1, "z": 6,
        "energy": 0,
        "orbs": 0,
        "name": "火焰旋渦：攻擊妨害狀態對手時能力下降２階段９",
        "kind": "passive",
        "moveId": 83,
        "effect": {
          "id": 18099509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetInterference"
              },
              "moveId": 83,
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
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1014740064,
        "x": -8, "y": 1, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "火焰旋渦：攻擊時特防下降２階段９",
        "kind": "passive",
        "moveId": 83,
        "effect": {
          "id": 18118509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 83,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防２階段。"
      },
      {
        "cell": 1014740065,
        "x": -5, "y": 2, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1014740066,
        "x": -6, "y": 2, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1014740067,
        "x": -7, "y": 2, "z": 5,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+40",
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1014740068,
        "x": -8, "y": 2, "z": 6,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+40",
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1014740069,
        "x": -9, "y": 2, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+60",
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1014740070,
        "x": -2, "y": 0, "z": 2,
        "energy": 0,
        "orbs": 0,
        "name": "應用特攻科目：學習招式",
        "kind": "learn",
        "moveId": 17506
      },
      {
        "cell": 1014740071,
        "x": -2, "y": -1, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "應用特攻科目：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 17506,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17506,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17506,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014740072,
        "x": -3, "y": -1, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "應用特攻科目：招式後特攻提升Ｇ１",
        "kind": "passive",
        "moveId": 17506,
        "effect": {
          "id": 18048601,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17506,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1014740073,
        "x": -4, "y": -1, "z": 5,
        "energy": 0,
        "orbs": 0,
        "name": "應用特攻科目：招式後特攻提升Ｇ２",
        "kind": "passive",
        "moveId": 17506,
        "effect": {
          "id": 18048602,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17506,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特攻２階段。"
      },
      {
        "cell": 1014740074,
        "x": -5, "y": -1, "z": 6,
        "energy": 0,
        "orbs": 0,
        "name": "應用特攻科目：招式後特防提升Ｇ４",
        "kind": "passive",
        "moveId": 17506,
        "effect": {
          "id": 18048704,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17506,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特防４階段。"
      },
      {
        "cell": 1014740075,
        "x": -6, "y": -1, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "應用特攻科目：招式後賦予特殊增強(２)Ｇ９",
        "kind": "passive",
        "moveId": 17506,
        "effect": {
          "id": 17079109,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17506,
              "do": [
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
        "desc": "招式成功時，會提高我方全體拍組的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1014740076,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "蓄能焰襲：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 488,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 488,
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
        "cell": 1014740077,
        "x": 0, "y": 3, "z": -3,
        "energy": 0,
        "orbs": 0,
        "name": "首次上場時場地招式計量槽加速",
        "kind": "passive",
        "effect": {
          "id": 12010801,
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
        "cell": 1014740078,
        "x": 0, "y": 4, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "蓄能焰襲：攻擊時速度下降９",
        "kind": "passive",
        "moveId": 488,
        "effect": {
          "id": 18049709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 488,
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
        "cell": 1014740079,
        "x": 0, "y": 5, "z": -5,
        "energy": 0,
        "orbs": 0,
        "name": "上場時下次計量槽消耗０",
        "kind": "passive",
        "effect": {
          "id": 17043101,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1014740080,
        "x": 0, "y": 6, "z": -6,
        "energy": 0,
        "orbs": 0,
        "name": "晴天時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "晴天時回復自己的 HP 只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1014740081,
        "x": 0, "y": 7, "z": -7,
        "energy": 0,
        "orbs": 0,
        "name": "擊中要害無效",
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1014740082,
        "x": 0, "y": 8, "z": -8,
        "energy": 0,
        "orbs": 0,
        "name": "天氣場地領域變化時拍組招式↑Ｇ３",
        "kind": "passive",
        "effect": {
          "id": 16030703,
          "power": [
            {
              "scope": "sync",
              "who": "allies",
              "value": 0.3,
              "cond": "anyField"
            }
          ],
          "notes": "階級 3 → +30%（通用規則：階級 × 10%；遊戲資料沒有直接寫數字，這是估算）。說明寫「只有在天氣、場地或領域變化時」，PoMaTools 的能力標記是 weather／terrain／zone any sync_damage_up，這裡以「場上有天氣、場地或領域」（anyField）為條件；官方日文「変化しているときだけ」也是指這段期間。"
        },
        "encoded": true,
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1014740083,
        "x": 0, "y": 9, "z": -9,
        "energy": 0,
        "orbs": 0,
        "name": "我方引發天氣／場地／領域時賦予物理／特殊增強(１)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17085009,
          "triggers": [
            {
              "on": "teamSetZone",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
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
              "on": "teamSetTerrain",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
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
              "on": "teamSetWeather",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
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
          "notes": "「當我方使天氣、場地或領域生效時」：我方任一拍組（包括自己）設定天氣、場地或領域都會發動。"
        },
        "encoded": true,
        "desc": "當我方使天氣、場地或領域生效時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1014740084,
        "x": 0, "y": 10, "z": -10,
        "energy": 0,
        "orbs": 0,
        "name": "首次攻擊時變成晴天＆晴天時間延長５",
        "kind": "passive",
        "effect": {
          "id": 19061805,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "sunny",
                  "ex": false
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "weather",
              "key": "sunny",
              "sec": 50
            }
          ],
          "notes": "晴天時間延長５ = 階級 5 × 10 秒。"
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將天氣變成日照強烈的狀態。天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。"
      },
      {
        "cell": 1014740085,
        "x": 1, "y": 4, "z": -5,
        "energy": 0,
        "orbs": 0,
        "name": "上場時命中率提升Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 18093002,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "acc",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的命中率２階段。"
      },
      {
        "cell": 1014740086,
        "x": 2, "y": 4, "z": -6,
        "energy": 0,
        "orbs": 0,
        "name": "拍組招式後ＨＰ中回復Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 11010701,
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
        },
        "encoded": true,
        "desc": "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      },
      {
        "cell": 1014740087,
        "x": 3, "y": 4, "z": -7,
        "energy": 0,
        "orbs": 0,
        "name": "現在開始學習之火之衝擊：威力+25",
        "kind": "power",
        "moveId": 124100,
        "value": 25
      },
      {
        "cell": 1014740088,
        "x": 3, "y": 5, "z": -8,
        "energy": 0,
        "orbs": 0,
        "name": "全種類下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020901,
          "statImmune": [
            "atk",
            "def",
            "spa",
            "spd",
            "spe",
            "acc",
            "eva",
            "crit"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1014740089,
        "x": 4, "y": 4, "z": -8,
        "energy": 0,
        "orbs": 0,
        "name": "首次上場時計數加速１",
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
        "cell": 1014740090,
        "x": 3, "y": 6, "z": -9,
        "energy": 0,
        "orbs": 0,
        "name": "拳頭領域時間延長５",
        "kind": "passive",
        "effect": {
          "id": 19056505,
          "extends": [
            {
              "field": "zone",
              "key": "fighting",
              "sec": 50
            }
          ],
          "notes": "延長５ = 階級 5 × 10 秒。"
        },
        "encoded": true,
        "desc": "領域變成拳頭領域的瞬間在場上時，會延長拳頭領域的持續時間。"
      },
      {
        "cell": 1014740091,
        "x": 5, "y": 4, "z": -9,
        "energy": 0,
        "orbs": 0,
        "name": "自身引發晴天時變成拳頭領域",
        "kind": "passive",
        "effect": {
          "id": 19057701,
          "triggers": [
            {
              "on": "selfSetWeather",
              "if": {
                "k": "setField",
                "key": "sunny"
              },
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
        "desc": "當自己使天氣變成日照強烈時，會將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）"
      },
      {
        "cell": 1014740092,
        "x": -1, "y": 5, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "晴天時招式計量槽加速３",
        "kind": "passive",
        "effect": {
          "id": 12010203,
          "gaugeAccel": [
            {
              "n": 3,
              "cond": "sunny"
            }
          ],
          "notes": "晴天時招式計量槽加速３（沿用其他拍組對同類被動的編碼：加速值 = 等級）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1014740093,
        "x": -2, "y": 6, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "晴天時異常狀態妨害無效Ｇ",
        "kind": "passive",
        "effect": {
          "id": 17012301,
          "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"],
          "immuneIf": "sunny"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，我方全體拍組不會陷入異常狀態、畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1014740094,
        "x": -3, "y": 7, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "現在開始學習之火之衝擊：威力+25",
        "kind": "power",
        "moveId": 124100,
        "value": 25
      },
      {
        "cell": 1014740095,
        "x": -3, "y": 8, "z": -5,
        "energy": 0,
        "orbs": 0,
        "name": "晴天時攻擊招式威力↓２",
        "kind": "passive",
        "effect": {
          "id": 13021302,
          "notes": "「晴天時減輕受到招式攻擊時的傷害」只影響我方受傷，未模擬（石盤名稱寫「攻擊招式威力↓２」，說明是減傷）。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1014740096,
        "x": -4, "y": 8, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "晴天時威力提升Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 13081002,
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "sunny"
              }
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有直接寫數字）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1014740097,
        "x": -3, "y": 9, "z": -6,
        "energy": 0,
        "orbs": 0,
        "name": "首次上場時挺住Ｇ",
        "kind": "passive",
        "effect": {
          "id": 17061101,
          "notes": "首次上場時讓我方全體變成挺住狀態，引擎不模擬挺住，未編碼。"
        },
        "encoded": false,
        "desc": "首次上場時，會讓我方全體拍組變成挺住狀態。"
      },
      {
        "cell": 1014740098,
        "x": -5, "y": 9, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "蓄能焰襲：首次攻擊時火屬性抵抗↓",
        "kind": "passive",
        "moveId": 488,
        "effect": {
          "id": 17090001,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 488,
              "firstMoveUse": true,
              "do": [
                {
                  "op": "rebuff",
                  "who": "hitTargets",
                  "type": "fire",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會降低對手的火屬性抵抗１階段。"
      },
      {
        "cell": 1014740099,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 0,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1557465508,
        "x": 0, "y": -3, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1557465509,
        "x": 0, "y": -4, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1557465510,
        "x": 0, "y": -5, "z": 5,
        "energy": 0,
        "orbs": 0,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1557465511,
        "x": 0, "y": -6, "z": 6,
        "energy": 0,
        "orbs": 0,
        "name": "HP+40",
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1557465512,
        "x": -1, "y": -6, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "HP+40",
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1557465513,
        "x": 1, "y": -7, "z": 6,
        "energy": 0,
        "orbs": 0,
        "name": "HP+40",
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1557465514,
        "x": 0, "y": -7, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "HP+60",
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1557465515,
        "x": -1, "y": -7, "z": 8,
        "energy": 0,
        "orbs": 0,
        "name": "HP+60",
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1557465516,
        "x": 1, "y": -8, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "HP+60",
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1557465517,
        "x": 0, "y": -8, "z": 8,
        "energy": 0,
        "orbs": 0,
        "name": "HP+80",
        "kind": "stat",
        "stat": "hp",
        "value": 80
      },
      {
        "cell": 1557465518,
        "x": 1, "y": -4, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1557465519,
        "x": 2, "y": -5, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1557465520,
        "x": 3, "y": -6, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1557465521,
        "x": 3, "y": -7, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+15",
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1557465522,
        "x": 4, "y": -7, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+15",
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1557465523,
        "x": 3, "y": -8, "z": 5,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+20",
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1557465524,
        "x": 4, "y": -8, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+25",
        "kind": "stat",
        "stat": "def",
        "value": 25
      },
      {
        "cell": 1557465525,
        "x": 5, "y": -8, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+20",
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1557465526,
        "x": -1, "y": -3, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1557465527,
        "x": -2, "y": -3, "z": 5,
        "energy": 0,
        "orbs": 0,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1557465528,
        "x": -3, "y": -3, "z": 6,
        "energy": 0,
        "orbs": 0,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1557465529,
        "x": -3, "y": -4, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "特防+15",
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1557465530,
        "x": -4, "y": -3, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "特防+15",
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1557465531,
        "x": -3, "y": -5, "z": 8,
        "energy": 0,
        "orbs": 0,
        "name": "特防+20",
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1557465532,
        "x": -4, "y": -4, "z": 8,
        "energy": 0,
        "orbs": 0,
        "name": "特防+25",
        "kind": "stat",
        "stat": "spd",
        "value": 25
      },
      {
        "cell": 1557465533,
        "x": -5, "y": -3, "z": 8,
        "energy": 0,
        "orbs": 0,
        "name": "特防+20",
        "kind": "stat",
        "stat": "spd",
        "value": 20
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "Trainer 表 role 2；Trainer 表沒有 exRole／EX 欄位，exRole 採 PoMaTools meta.exRole 5（_exRoleDate 1763100000000，與 _startDate 同日）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role support、exRole field。",
      "分類 academy（學院，PoMaTools meta.exclusivity 997）：Trainer 表 exclusivity 是 1、scoutMethod 是 5。首次推出日期 2025-11-14 取自 PoMaTools sync_meta_list 的 meta._startDate（1763100000000，UTC 06:00）。",
      "學院集訓拍組：Trainer 表只有 move1、沒有被動技能；其他招式和被動都來自石盤（學習招式 8 格、附在招式上的被動、獨立被動）。沒有極巨化、超級進化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有資料、MonsterVariation 沒有型態，PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false）；PotentialItem 沒有這組拍組的專屬幸運技能，luckyExclusive 為空。",
      "可裝備招式數：遊戲表沒有直接寫。Trainer 表有 move1–move4 四個欄位，學院拍組只填 move1，石盤可學 8 招；引擎一律帶 4 招。固有招式沒有對應的「學習招式」格子，是固有招式；它能不能卸下，表裡查不到。預設帶哪四招沒有遊戲資料，defaultMoves 是推測（固有招式加上附有較多已編碼被動的招式），可在招式選單自行更換。",
      "速度強化類、絕佳強化、要害攻擊Ｇ＋、迷你傷藥Ｇ、防禦強化Ｇ 等在 Move 表是 user=Pokemon、u3=2（和訓練家招式、傷藥等道具同一類），編成 group \"item\"，引擎當訓練家招式（不耗計量槽，觸發 afterTrainer）；應用／預習學科科目是 user=Trainer，編成 group \"trainer\"。掛在這些招式上的石盤被動（「招式後…」）因此都用 afterTrainer 加 moveId。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1），不是招式等級條件（type 6/7），所以沒有 moveLevel；能量消耗都是 0，中央 6 格滴晶 5，其餘 0（學院拍組用活動道具開格）。主題技能五個主題都是 HP（teamSkillEffectId 40010001），「火」「妖精」是 +60，其餘 +13／+13／+15／+15。",
      "機率類效果（「招式後招式計量槽增加３」40%、「招式後招式次數回復２／３」30%／40%、畏縮 50% 等）依「有機率的追加效果」設定（預設當作沒發生）。「異常機率提升」「妨害機率提升」資料沒有給倍率，沿用本專案既有的「階級＋1」約定（階級 1 → ×２、階級 9 → ×１０），是推測。",
      "天氣／領域相關：晴天（日照強烈）和拳頭領域各有多格被動。「首次攻擊時變成晴天＆晴天時間延長５」以 afterAttackHit（first）設定晴天、延長 50 秒；「自身引發晴天時變成拳頭領域」以 selfSetWeather 觸發、「拳頭領域時間延長５」延長 50 秒；「晴天時招式計量槽加速３」「晴天時威力提升Ｇ２」依既有編碼（gaugeAccel／power，晴天條件）；「天氣場地領域變化時拍組招式↑Ｇ３」以場上有天氣、場地或領域為條件（依官方日文「変化しているときだけ」；+30% 是估算，見該格 notes）。「晴天時攻擊招式威力↓２」「晴天時ＨＰ回復１」只和我方受傷／HP 有關，未編碼。",
      "「閃焰衝鋒」的「異常機率提升９」以 statusChanceMultiplier ×10 表示，把灼傷 10% 提高到 100%（推測）。「攻擊灼傷中的對手時攻擊特攻↓９」「攻擊妨害狀態對手時能力下降２階段９」：前者以 afterAttackHit＋對手灼傷條件編碼；後者要降低哪一種能力由遊戲抽選，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "「首次上場時挺住Ｇ」「擊中要害無效」「反衝傷害無效９」只影響我方受傷或 HP，引擎不模擬，未編碼（其中挺住、要害無效在石盤上是獨立被動）。「迷你傷藥Ｇ」的「招式後招式計量槽增加Ｇ９」（場上每１對我方拍組增加１條計量槽）用 scale: allyPairs 編碼。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
