/* 克麗絲（學院）＆寶寶丁 — 來源：brybry 遊戲資料表（trainerId 10018400000，2026-12-14 取得，首次推出 2026-01-16）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10018400000",
    "releaseDate": "2026-01-16",
    "name": "克麗絲（學院）＆寶寶丁",
    "short": "克麗絲（學院）",
    "mon": "寶寶丁",
    "type": "fairy",
    "weak": "poison",
    "role": "support",
    "exRole": "sprint",
    "rarity": 5,
    "category": "academy",
    "tags": [
      "妖精",
      "城都",
      "主角",
      "雙馬尾",
      "帕希歐學院"
    ],
    "themeSkills": [
      {"tag": "妖精", "hp": 60},
      {"tag": "城都", "hp": 13},
      {"tag": "主角", "hp": 13},
      {"tag": "雙馬尾", "hp": 15},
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
        "id": 574,
        "name": "魅惑之聲",
        "desc": "攻擊必定會命中。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 45,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      }
    ],
    "learnable": [
      {
        "id": 19160,
        "name": "絕佳強化",
        "desc": "讓我方變成下次效果絕佳威力提升狀態。",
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
            "op": "seNext",
            "who": "allyTarget"
          }
        ],
        "notes": "對象是我方１對拍組（Move.target AllySingle）；出招時用 allyTarget 指定隊友，沒指定時引擎給自己。"
      },
      {
        "id": 29,
        "name": "頭錘",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 53,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ],
        "notes": "畏縮 30% 為機率效果，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 583,
        "name": "嬉鬧",
        "desc": "有１０％的機率會降低對手的攻擊１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "phys",
        "power": 111,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1,
            "chance": 0.1
          }
        ],
        "notes": "降低攻擊 10% 為機率效果，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 17508,
        "name": "預習輔助學科",
        "desc": "提高我方全體拍組的特防２階段。提高我方全體拍組的速度１階段。",
        "group": "trainer",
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
            "stat": "spd",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 1
          }
        ]
      },
      {
        "id": 19021,
        "name": "防禦強化Ｇ",
        "desc": "提高我方全體拍組的防禦２階段。",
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
            "stat": "def",
            "n": 2
          }
        ]
      },
      {
        "id": 47,
        "name": "唱歌",
        "desc": "讓對手陷入睡眠狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 45,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "sleep"
          }
        ],
        "notes": "命中率 45%（Move 表）。引擎當作命中；計算頁勾「沒命中」時對手不會睡眠。睡眠寫在 onUse、對象是 hitTargets，效果和放在 onHit 相同。"
      },
      {
        "id": 577,
        "name": "吸取之吻",
        "desc": "給予對手的傷害越多，自己的ＨＰ就回復得越多。",
        "group": "move",
        "type": "fairy",
        "cat": "spec",
        "power": 46,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "notes": "Move 標籤 Absorbs：回復自己的 HP，不影響輸出，未模擬。"
      },
      {
        "id": 17507,
        "name": "應用輔助學科",
        "desc": "提高我方全體拍組的特攻２階段。提高我方全體拍組的速度１階段。",
        "group": "trainer",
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
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 1
          }
        ]
      }
    ],
    "defaultMoves": [
      574,
      583,
      17507,
      19160
    ],
    "sync": {
      "id": 125700,
      "name": "好～好觀察記錄之妖精光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fairy",
      "cat": "spec",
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
        "cell": 1001840000,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "防禦下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020201,
          "statImmune": [
            "def"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "防禦不會降低。"
      },
      {
        "cell": 1001840001,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "龍屬性防守",
        "kind": "passive",
        "effect": {
          "id": 24011501,
          "notes": "可減輕受到龍屬性招式攻擊時的傷害：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到龍屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1001840002,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "特防下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1001840003,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1001840004,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1001840005,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1001840006,
        "x": 2, "y": -1, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1001840007,
        "x": 2, "y": 0, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "絕佳強化：學習招式",
        "kind": "learn",
        "moveId": 19160
      },
      {
        "cell": 1001840008,
        "x": 2, "y": 1, "z": -3,
        "energy": 0,
        "orbs": 0,
        "name": "絕佳強化：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19160,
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
        "cell": 1001840009,
        "x": 2, "y": 2, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "絕佳強化：我方中招後下次不消耗計量槽９",
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17092409,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "freeNext",
                  "who": "allyTarget"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會讓受到該招式效果影響的我方拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1001840010,
        "x": 3, "y": 2, "z": -5,
        "energy": 0,
        "orbs": 5,
        "name": "絕佳強化：我方中招後賦予物理／特殊增強(１)９",
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17070409,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "phys",
                  "n": 1
                },
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會分別提高受到該招式效果影響的我方拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1001840011,
        "x": 4, "y": 2, "z": -6,
        "energy": 0,
        "orbs": 0,
        "name": "絕佳強化：我方中招後賦予拍組招式增強(４)９",
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17078509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "sync",
                  "n": 4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次拍組招式威力增強４階段。"
      },
      {
        "cell": 1001840012,
        "x": 5, "y": 2, "z": -7,
        "energy": 0,
        "orbs": 0,
        "name": "絕佳強化：我方中招後賦予物理／特殊增強(１)９",
        "kind": "passive",
        "moveId": 19160,
        "effect": {
          "id": 17070409,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "phys",
                  "n": 1
                },
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會分別提高受到該招式效果影響的我方拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1001840013,
        "x": 3, "y": -1, "z": -2,
        "energy": 0,
        "orbs": 5,
        "name": "頭錘：學習招式",
        "kind": "learn",
        "moveId": 29
      },
      {
        "cell": 1001840014,
        "x": 4, "y": -1, "z": -3,
        "energy": 0,
        "orbs": 0,
        "name": "頭錘：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 29,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 29,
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
        "cell": 1001840015,
        "x": 5, "y": -1, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "頭錘：攻擊時速度下降２階段９",
        "kind": "passive",
        "moveId": 29,
        "effect": {
          "id": 18102909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 29,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度２階段。"
      },
      {
        "cell": 1001840016,
        "x": 6, "y": -1, "z": -5,
        "energy": 0,
        "orbs": 0,
        "name": "頭錘：威力+100",
        "kind": "power",
        "moveId": 29,
        "value": 100
      },
      {
        "cell": 1001840017,
        "x": 7, "y": -1, "z": -6,
        "energy": 0,
        "orbs": 0,
        "name": "頭錘：妨害機率提升１",
        "kind": "passive",
        "moveId": 29,
        "effect": {
          "id": 22010201,
          "moveId": 29,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「階級＋1」約定（階級 1 → ×２，頭錘的畏縮 30% 變 60%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1001840018,
        "x": 8, "y": -1, "z": -7,
        "energy": 0,
        "orbs": 0,
        "name": "頭錘：攻擊時防禦下降２階段９",
        "kind": "passive",
        "moveId": 29,
        "effect": {
          "id": 18100509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 29,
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
        "cell": 1001840019,
        "x": 4, "y": 0, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1001840020,
        "x": 5, "y": 0, "z": -5,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1001840021,
        "x": 6, "y": 0, "z": -6,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+40",
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1001840022,
        "x": 7, "y": 0, "z": -7,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+40",
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1001840023,
        "x": 8, "y": 0, "z": -8,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+60",
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1001840024,
        "x": 3, "y": -2, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "嬉鬧：學習招式",
        "kind": "learn",
        "moveId": 583
      },
      {
        "cell": 1001840025,
        "x": 4, "y": -3, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "嬉鬧：命中率+10",
        "kind": "accuracy",
        "moveId": 583,
        "value": 10
      },
      {
        "cell": 1001840026,
        "x": 5, "y": -4, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "嬉鬧：下降機率提升９",
        "kind": "passive",
        "moveId": 583,
        "effect": {
          "id": 22010309,
          "statDropChanceMultiplier": 10,
          "notes": "下降機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０），這是推測。只提高嬉鬧本身的追加效果：嬉鬧的攻擊−1 10% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1001840027,
        "x": 6, "y": -5, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "嬉鬧：威力+100",
        "kind": "power",
        "moveId": 583,
        "value": 100
      },
      {
        "cell": 1001840028,
        "x": 7, "y": -6, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "嬉鬧：攻擊時攻擊下降９",
        "kind": "passive",
        "moveId": 583,
        "effect": {
          "id": 18048309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 583,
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
        "cell": 1001840029,
        "x": 8, "y": -7, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "嬉鬧：招式後下次不消耗計量槽９",
        "kind": "passive",
        "moveId": 583,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 583,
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
        "cell": 1001840030,
        "x": 5, "y": -3, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1001840031,
        "x": 6, "y": -4, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1001840032,
        "x": 7, "y": -5, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+40",
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1001840033,
        "x": 8, "y": -6, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+40",
        "kind": "stat",
        "stat": "atk",
        "value": 40
      },
      {
        "cell": 1001840034,
        "x": 9, "y": -7, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊+60",
        "kind": "stat",
        "stat": "atk",
        "value": 60
      },
      {
        "cell": 1001840035,
        "x": 2, "y": -2, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "預習輔助學科：學習招式",
        "kind": "learn",
        "moveId": 17508
      },
      {
        "cell": 1001840036,
        "x": 2, "y": -3, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "預習輔助學科：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 17508,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17508,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17508,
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
        "cell": 1001840037,
        "x": 3, "y": -4, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "預習輔助學科：招式後速度提升Ｇ２",
        "kind": "passive",
        "moveId": 17508,
        "effect": {
          "id": 18044102,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17508,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度２階段。"
      },
      {
        "cell": 1001840038,
        "x": 4, "y": -5, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "預習輔助學科：招式後攻擊特攻提升Ｇ９",
        "kind": "passive",
        "moveId": 17508,
        "effect": {
          "id": 18112009,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17508,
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
        "cell": 1001840039,
        "x": 5, "y": -6, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "預習輔助學科：招式後特防提升Ｇ１",
        "kind": "passive",
        "moveId": 17508,
        "effect": {
          "id": 18048701,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17508,
              "do": [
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
        "desc": "招式成功時，會提高我方全體拍組的特防１階段。"
      },
      {
        "cell": 1001840040,
        "x": 6, "y": -7, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "預習輔助學科：首次訓練家招式後計數加速１",
        "kind": "passive",
        "moveId": 17508,
        "effect": {
          "id": 15013601,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17508,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「訓練家首次使出招式時」：這格掛在這個招式上，所以只算這個招式首次使出；其他訓練家招式上的同名格各自計算（推測）。"
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1001840041,
        "x": -2, "y": 1, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1001840042,
        "x": -2, "y": 2, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "防禦強化Ｇ：學習招式",
        "kind": "learn",
        "moveId": 19021
      },
      {
        "cell": 1001840043,
        "x": -2, "y": 3, "z": -1,
        "energy": 0,
        "orbs": 0,
        "name": "防禦強化Ｇ：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19021,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19021,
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
        "cell": 1001840044,
        "x": -2, "y": 4, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "防禦強化Ｇ：招式後命中率提升Ｇ１",
        "kind": "passive",
        "moveId": 19021,
        "effect": {
          "id": 18046901,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的命中率１階段。"
      },
      {
        "cell": 1001840045,
        "x": -3, "y": 5, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "防禦強化Ｇ：招式後攻擊特攻提升Ｇ９",
        "kind": "passive",
        "moveId": 19021,
        "effect": {
          "id": 18112009,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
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
        "cell": 1001840046,
        "x": -4, "y": 6, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "防禦強化Ｇ：招式後防禦提升Ｇ１",
        "kind": "passive",
        "moveId": 19021,
        "effect": {
          "id": 18045801,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的防禦１階段。"
      },
      {
        "cell": 1001840047,
        "x": -5, "y": 7, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "防禦強化Ｇ：首次訓練家招式後計數加速１",
        "kind": "passive",
        "moveId": 19021,
        "effect": {
          "id": 15013601,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「訓練家首次使出招式時」：這格掛在這個招式上，所以只算這個招式首次使出；其他訓練家招式上的同名格各自計算（推測）。"
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1001840048,
        "x": -3, "y": 2, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "唱歌：學習招式",
        "kind": "learn",
        "moveId": 47
      },
      {
        "cell": 1001840049,
        "x": -4, "y": 3, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "唱歌：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 47,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 47,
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
        "cell": 1001840050,
        "x": -5, "y": 4, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "唱歌：命中率+15",
        "kind": "accuracy",
        "moveId": 47,
        "value": 15
      },
      {
        "cell": 1001840051,
        "x": -6, "y": 5, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "唱歌：使出招式時ＨＰ回復９",
        "kind": "passive",
        "moveId": 47,
        "effect": {
          "id": 11012009,
          "notes": "使出招式時回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當使出招式時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1001840052,
        "x": -7, "y": 6, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "唱歌：命中率+30",
        "kind": "accuracy",
        "moveId": 47,
        "value": 30
      },
      {
        "cell": 1001840053,
        "x": -8, "y": 7, "z": 1,
        "energy": 0,
        "orbs": 0,
        "name": "唱歌：對手中寶可夢變化招式時攻擊特攻↓９",
        "kind": "passive",
        "moveId": 47,
        "effect": {
          "id": 18127309,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 47,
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
          ],
          "notes": "「對手為對象的寶可夢變化招式」只有唱歌一招；階級 9 = 必定發動。"
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢的變化招式時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1001840054,
        "x": -4, "y": 4, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1001840055,
        "x": -5, "y": 5, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1001840056,
        "x": -6, "y": 6, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+40",
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1001840057,
        "x": -7, "y": 7, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+40",
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1001840058,
        "x": -8, "y": 8, "z": 0,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+60",
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1001840059,
        "x": -3, "y": 1, "z": 2,
        "energy": 0,
        "orbs": 0,
        "name": "吸取之吻：學習招式",
        "kind": "learn",
        "moveId": 577
      },
      {
        "cell": 1001840060,
        "x": -4, "y": 1, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "吸取之吻：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 577,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 577,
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
        "cell": 1001840061,
        "x": -5, "y": 1, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "吸取之吻：攻擊時賦予混亂９",
        "kind": "passive",
        "moveId": 577,
        "effect": {
          "id": 17047409,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 577,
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
        "cell": 1001840062,
        "x": -6, "y": 1, "z": 5,
        "energy": 0,
        "orbs": 0,
        "name": "吸取之吻：威力+100",
        "kind": "power",
        "moveId": 577,
        "value": 100
      },
      {
        "cell": 1001840063,
        "x": -7, "y": 1, "z": 6,
        "energy": 0,
        "orbs": 0,
        "name": "吸取之吻：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 577,
        "effect": {
          "id": 11010201,
          "notes": "提高多少 HP 回復量沒有公布數字，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1001840064,
        "x": -8, "y": 1, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "吸取之吻：攻擊時特防下降２階段９",
        "kind": "passive",
        "moveId": 577,
        "effect": {
          "id": 18118509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 577,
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
        "cell": 1001840065,
        "x": -5, "y": 2, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1001840066,
        "x": -6, "y": 2, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1001840067,
        "x": -7, "y": 2, "z": 5,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+40",
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1001840068,
        "x": -8, "y": 2, "z": 6,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+40",
        "kind": "stat",
        "stat": "spa",
        "value": 40
      },
      {
        "cell": 1001840069,
        "x": -9, "y": 2, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "特攻+60",
        "kind": "stat",
        "stat": "spa",
        "value": 60
      },
      {
        "cell": 1001840070,
        "x": -2, "y": 0, "z": 2,
        "energy": 0,
        "orbs": 0,
        "name": "應用輔助學科：學習招式",
        "kind": "learn",
        "moveId": 17507
      },
      {
        "cell": 1001840071,
        "x": -2, "y": -1, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "應用輔助學科：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 17507,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17507,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 17507,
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
        "cell": 1001840072,
        "x": -3, "y": -1, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "應用輔助學科：招式後速度提升Ｇ２",
        "kind": "passive",
        "moveId": 17507,
        "effect": {
          "id": 18044102,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17507,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度２階段。"
      },
      {
        "cell": 1001840073,
        "x": -4, "y": -1, "z": 5,
        "energy": 0,
        "orbs": 0,
        "name": "應用輔助學科：招式後攻擊提升Ｇ２",
        "kind": "passive",
        "moveId": 17507,
        "effect": {
          "id": 18045702,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17507,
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
        "cell": 1001840074,
        "x": -5, "y": -1, "z": 6,
        "energy": 0,
        "orbs": 0,
        "name": "應用輔助學科：招式後要害率提升Ｇ２",
        "kind": "passive",
        "moveId": 17507,
        "effect": {
          "id": 18043902,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17507,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的擊中要害率２階段。"
      },
      {
        "cell": 1001840075,
        "x": -6, "y": -1, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "應用輔助學科：招式後賦予物理／特殊增強(１)Ｇ９",
        "kind": "passive",
        "moveId": 17507,
        "effect": {
          "id": 17089109,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 17507,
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
        "desc": "招式成功時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1001840076,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 0,
        "name": "魅惑之聲：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 574,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 574,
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
        "cell": 1001840077,
        "x": 0, "y": 3, "z": -3,
        "energy": 0,
        "orbs": 0,
        "name": "無傷上場時附帶回復",
        "kind": "passive",
        "effect": {
          "id": 17041601,
          "notes": "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1001840078,
        "x": 0, "y": 4, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "魅惑之聲：攻擊時能力下降９",
        "kind": "passive",
        "moveId": 574,
        "effect": {
          "id": 18041609,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 574,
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
        "cell": 1001840079,
        "x": 0, "y": 5, "z": -5,
        "energy": 0,
        "orbs": 0,
        "name": "首次上場時減輕場地物理＆特殊傷害",
        "kind": "passive",
        "effect": {
          "id": 19021401,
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
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成減輕物理傷害狀態和減輕特殊傷害狀態。"
      },
      {
        "cell": 1001840080,
        "x": 0, "y": 6, "z": -6,
        "energy": 0,
        "orbs": 0,
        "name": "異常無效",
        "kind": "passive",
        "effect": {
          "id": 17011701,
          "immune": [
            "paralysis",
            "poison",
            "toxic",
            "burn",
            "sleep",
            "freeze"
          ],
          "notes": "對手的招式或被動造成異常狀態時會擋下來（麻痺、中毒、劇毒、灼傷、睡眠、冰凍）。"
        },
        "encoded": true,
        "desc": "不會陷入異常狀態。"
      },
      {
        "cell": 1001840081,
        "x": 0, "y": 7, "z": -7,
        "energy": 0,
        "orbs": 0,
        "name": "魅惑之聲：攻擊時賦予束縛９",
        "kind": "passive",
        "moveId": 574,
        "effect": {
          "id": 17061709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 574,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "trap"
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入束縛狀態。"
      },
      {
        "cell": 1001840082,
        "x": 0, "y": 8, "z": -8,
        "energy": 0,
        "orbs": 0,
        "name": "攻擊妨害狀態對手時能力下降２階段９",
        "kind": "passive",
        "effect": {
          "id": 18099509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetInterference"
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
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1001840083,
        "x": 0, "y": 9, "z": -9,
        "energy": 0,
        "orbs": 0,
        "name": "對手束縛時拍組招式↑Ｇ３",
        "kind": "passive",
        "effect": {
          "id": 16018303,
          "power": [
            {
              "scope": "sync",
              "who": "allies",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：階級 × 10%）。"
        },
        "encoded": true,
        "desc": "當攻擊對象陷入束縛狀態時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1001840084,
        "x": 0, "y": 10, "z": -10,
        "energy": 0,
        "orbs": 0,
        "name": "觀察妖精寶可夢的成果",
        "kind": "passive",
        "effect": {
          "id": 99039801,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "fairy",
                  "ex": false
                },
                {
                  "op": "circle",
                  "key": "johto_def",
                  "name": "城都鬥陣（防禦）",
                  "cat": "def",
                  "tag": "城都"
                }
              ]
            }
          ],
          "notes": "PassiveSkillChild：19063701（首次攻擊時變成妖精領域）、19063801（首次攻擊時變成城都鬥陣（防禦））。"
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）首次使出招式攻擊成功時，會讓我方場地變成城都鬥陣（防禦）。"
      },
      {
        "cell": 1001840085,
        "x": 1, "y": 4, "z": -5,
        "energy": 0,
        "orbs": 0,
        "name": "妖精領域時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12011802,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "fairy"
              }
            }
          ],
          "notes": "妖精領域時招式計量槽加速２（沿用其他拍組對同類被動的編碼：加速值 = 階級）。"
        },
        "encoded": true,
        "desc": "當領域為妖精領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1001840086,
        "x": 2, "y": 4, "z": -6,
        "energy": 0,
        "orbs": 0,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 11011109,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 6.25
                }
              ]
            }
          ],
          "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1001840087,
        "x": 3, "y": 4, "z": -7,
        "energy": 0,
        "orbs": 0,
        "name": "好～好觀察記錄之妖精光線：威力+25",
        "kind": "power",
        "moveId": 125700,
        "value": 25
      },
      {
        "cell": 1001840088,
        "x": 3, "y": 5, "z": -8,
        "energy": 0,
        "orbs": 0,
        "name": "妖精領域時攻擊招式威力↓Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 13022602,
          "notes": "妖精領域時減輕我方受到招式攻擊時的傷害：只影響我方受傷，未模擬（石盤名稱寫「攻擊招式威力↓Ｇ２」，說明是減傷）。"
        },
        "encoded": false,
        "desc": "當領域為妖精領域時，會減輕我方受到招式攻擊時的傷害。"
      },
      {
        "cell": 1001840089,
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
        "cell": 1001840090,
        "x": 3, "y": 6, "z": -9,
        "energy": 0,
        "orbs": 0,
        "name": "妖精領域時間延長５",
        "kind": "passive",
        "effect": {
          "id": 19023105,
          "extends": [
            {
              "field": "zone",
              "key": "fairy",
              "sec": 50
            }
          ],
          "notes": "延長５ = 階級 5 × 10 秒。"
        },
        "encoded": true,
        "desc": "領域變成妖精領域的瞬間在場上時，會延長妖精領域的持續時間。"
      },
      {
        "cell": 1001840091,
        "x": 5, "y": 4, "z": -9,
        "energy": 0,
        "orbs": 0,
        "name": "首次拍組招式後變成妖精領域",
        "kind": "passive",
        "effect": {
          "id": 19058901,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "fairy",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）"
      },
      {
        "cell": 1001840092,
        "x": -1, "y": 5, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "鬥陣時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "鬥陣時每次行動後回復自己的 HP 不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1001840093,
        "x": -2, "y": 6, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "首次危機時ＨＰ回復４",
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
        "cell": 1001840094,
        "x": -3, "y": 7, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "好～好觀察記錄之妖精光線：威力+25",
        "kind": "power",
        "moveId": 125700,
        "value": 25
      },
      {
        "cell": 1001840095,
        "x": -3, "y": 8, "z": -5,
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
        "cell": 1001840096,
        "x": -4, "y": 8, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "拍組招式後ＨＰ中回復２",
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
        "cell": 1001840097,
        "x": -3, "y": 9, "z": -6,
        "energy": 0,
        "orbs": 0,
        "name": "城都鬥陣（防禦）時威力↑Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 13084902,
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "circle",
                "key": "johto_def"
              }
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有直接寫數字），條件為我方場地是城都鬥陣（防禦）。"
        },
        "encoded": true,
        "desc": "當我方場地為城都鬥陣（防禦）時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1001840098,
        "x": -5, "y": 9, "z": -4,
        "energy": 0,
        "orbs": 0,
        "name": "首次拍組招式後場地變成城都鬥陣（防禦）",
        "kind": "passive",
        "effect": {
          "id": 19056601,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "circle",
                  "key": "johto_def",
                  "name": "城都鬥陣（防禦）",
                  "cat": "def",
                  "tag": "城都"
                }
              ]
            }
          ],
          "notes": "城都鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓我方場地變成城都鬥陣（防禦）。"
      },
      {
        "cell": 1001840099,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 0,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1428465508,
        "x": 0, "y": -3, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1428465509,
        "x": 0, "y": -4, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1428465510,
        "x": 0, "y": -5, "z": 5,
        "energy": 0,
        "orbs": 0,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1428465511,
        "x": 0, "y": -6, "z": 6,
        "energy": 0,
        "orbs": 0,
        "name": "HP+40",
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1428465512,
        "x": -1, "y": -6, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "HP+40",
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1428465513,
        "x": 1, "y": -7, "z": 6,
        "energy": 0,
        "orbs": 0,
        "name": "HP+40",
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1428465514,
        "x": 0, "y": -7, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "HP+60",
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1428465515,
        "x": -1, "y": -7, "z": 8,
        "energy": 0,
        "orbs": 0,
        "name": "HP+60",
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1428465516,
        "x": 1, "y": -8, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "HP+60",
        "kind": "stat",
        "stat": "hp",
        "value": 60
      },
      {
        "cell": 1428465517,
        "x": 0, "y": -8, "z": 8,
        "energy": 0,
        "orbs": 0,
        "name": "HP+80",
        "kind": "stat",
        "stat": "hp",
        "value": 80
      },
      {
        "cell": 1428465518,
        "x": 1, "y": -4, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1428465519,
        "x": 2, "y": -5, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1428465520,
        "x": 3, "y": -6, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1428465521,
        "x": 3, "y": -7, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+15",
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1428465522,
        "x": 4, "y": -7, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+15",
        "kind": "stat",
        "stat": "def",
        "value": 15
      },
      {
        "cell": 1428465523,
        "x": 3, "y": -8, "z": 5,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+20",
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1428465524,
        "x": 4, "y": -8, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+25",
        "kind": "stat",
        "stat": "def",
        "value": 25
      },
      {
        "cell": 1428465525,
        "x": 5, "y": -8, "z": 3,
        "energy": 0,
        "orbs": 0,
        "name": "防禦+20",
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1428465526,
        "x": -1, "y": -3, "z": 4,
        "energy": 0,
        "orbs": 0,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1428465527,
        "x": -2, "y": -3, "z": 5,
        "energy": 0,
        "orbs": 0,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1428465528,
        "x": -3, "y": -3, "z": 6,
        "energy": 0,
        "orbs": 0,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1428465529,
        "x": -3, "y": -4, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "特防+15",
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1428465530,
        "x": -4, "y": -3, "z": 7,
        "energy": 0,
        "orbs": 0,
        "name": "特防+15",
        "kind": "stat",
        "stat": "spd",
        "value": 15
      },
      {
        "cell": 1428465531,
        "x": -3, "y": -5, "z": 8,
        "energy": 0,
        "orbs": 0,
        "name": "特防+20",
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1428465532,
        "x": -4, "y": -4, "z": 8,
        "energy": 0,
        "orbs": 0,
        "name": "特防+25",
        "kind": "stat",
        "stat": "spd",
        "value": 25
      },
      {
        "cell": 1428465533,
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
      "Trainer 表 role 2；Trainer 表沒有 exRole／EX 欄位，exRole 採 PoMaTools meta.exRole 4（_exRoleDate 1768543200000，與 _startDate 同日）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role support、exRole sprint。",
      "分類 academy（學院，PoMaTools meta.exclusivity 997）：Trainer 表 exclusivity 是 1、scoutMethod 是 5。首次推出日期 2026-01-16 取自 PoMaTools sync_meta_list 的 meta._startDate（1768543200000，UTC 06:00）。",
      "學院集訓拍組：Trainer 表只有 move1、沒有被動技能；其他招式和被動都來自石盤（學習招式 8 格、附在招式上的被動、獨立被動）。沒有極巨化、超級進化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有資料、MonsterVariation 沒有型態，PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false）；PotentialItem 沒有這組拍組的專屬幸運技能，luckyExclusive 為空。",
      "可裝備招式數：遊戲表沒有直接寫。Trainer 表有 move1–move4 四個欄位，學院拍組只填 move1，石盤可學 8 招；引擎一律帶 4 招。固有招式沒有對應的「學習招式」格子，是固有招式；它能不能卸下，表裡查不到。預設帶哪四招沒有遊戲資料，defaultMoves 是推測（固有招式加上附有較多已編碼被動的招式），可在招式選單自行更換。",
      "速度強化類、絕佳強化、要害攻擊Ｇ＋、迷你傷藥Ｇ、防禦強化Ｇ 等在 Move 表是 user=Pokemon、u3=2（和訓練家招式、傷藥等道具同一類），編成 group \"item\"，引擎當訓練家招式（觸發 afterTrainer）；應用／預習學科科目是 user=Trainer，編成 group \"trainer\"。掛在這些招式上的石盤被動（「招式後…」）因此都用 afterTrainer 加 moveId。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1），不是招式等級條件（type 6/7），所以沒有 moveLevel；能量消耗都是 0，中央 6 格滴晶 5，其餘 0（學院拍組用活動道具開格）。主題技能五個主題都是 HP（teamSkillEffectId 40010001），「火」「妖精」是 +60，其餘 +13／+13／+15／+15。",
      "機率類效果（「招式後招式計量槽增加３」40%、「招式後招式次數回復２／３」30%／40%、畏縮 50% 等）依「有機率的追加效果」設定（預設當作沒發生）。「異常機率提升」「妨害機率提升」資料沒有給倍率，沿用本專案既有的「階級＋1」約定（階級 1 → ×２、階級 9 → ×１０），是推測。",
      "妖精領域、城都鬥陣（防禦）相關：「首次攻擊時變成妖精領域＆城都鬥陣（防禦）」（觀察妖精寶可夢的成果）以 afterAttackHit（first）設定妖精領域和城都鬥陣（防禦）；「首次拍組招式後變成妖精領域」「首次拍組招式後場地變成城都鬥陣（防禦）」以 afterSync（first）；「妖精領域時間延長５」延長 50 秒；「妖精領域時招式計量槽加速２」「城都鬥陣（防禦）時威力↑Ｇ２」依既有編碼（gaugeAccel／power）；城都鬥陣（防禦）的減傷不影響輸出，未編碼。城都標籤數量決定鬥陣等級，克麗絲自己也算 1 對。",
      "「對手束縛時拍組招式↑Ｇ３」以 targetStatusKind trap 為條件（+30%）；「攻擊時賦予束縛９」編成魅惑之聲命中時對手陷入束縛（必定發動）。魅惑之聲目標為對手全體、必定命中（SureHit）。",
      "「我方中招後…」四格（絕佳強化）以 afterTrainer 加 moveId 觸發，效果對象是絕佳強化所選的隊友（allyTarget）。「異常無效」「防禦／特防下降無效」「龍屬性防守」「擊中要害無效」只在對手的效果打到我方時才有意義，依既有編碼（immune／statImmune）或未編碼；沒有公布回復量的 HP 回復格（附帶回復等）未編碼。",
      "「嬉鬧：下降機率提升９」依「等級＋1」約定編成 ×１０（嬉鬧降攻擊 10% → 100%），是推測；同一條支線的「攻擊時攻擊下降９」本來就必定降低攻擊。「唱歌」的兩格命中率＋10/＋15/＋30 以 accuracy 格記錄。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
