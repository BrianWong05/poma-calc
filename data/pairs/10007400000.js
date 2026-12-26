/* 阿塞蘿拉（2020秋季）＆謎擬Ｑ — 來源：brybry 遊戲資料表（trainerId 10007400000，2026-12-14 取得，首次推出 2020-10-15）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10007400000",
    "releaseDate": "2020-10-15",
    "name": "阿塞蘿拉（2020秋季）＆謎擬Ｑ",
    "short": "阿塞蘿拉（2020秋季）",
    "mon": "謎擬Ｑ",
    "type": "ghost",
    "weak": "steel",
    "role": "tech",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "sprint",
    "tags": [
      "幽靈",
      "阿羅拉",
      "給予考驗之人",
      "季節服裝",
      "大小姐"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "hp": 24,
        "type": "ghost",
        "atk": 24
      },
      {
        "tag": "阿羅拉",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "給予考驗之人",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "大小姐",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        118,
        176,
        230,
        450,
        498,
        546,
        690
      ],
      "atk": [
        17,
        51,
        81,
        202,
        230,
        258,
        342
      ],
      "def": [
        14,
        37,
        58,
        146,
        162,
        178,
        226
      ],
      "spa": [
        12,
        41,
        68,
        178,
        202,
        226,
        298
      ],
      "spd": [
        14,
        37,
        58,
        146,
        162,
        178,
        226
      ],
      "spe": [
        18,
        52,
        85,
        217,
        245,
        273,
        357
      ]
    },
    "moves": [
      {
        "id": 421,
        "name": "暗影爪",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "ghost",
        "cat": "phys",
        "power": 40,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 425,
        "name": "影子偷襲",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ghost",
        "cat": "phys",
        "power": 75,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "notes": "Move 標籤 QuickMove（快攻）：「快攻招式後…」類被動只對這個招式發動，這組拍組的石盤和被動沒有這類效果。"
      },
      {
        "id": 10074,
        "name": "我們要相親相愛喔！",
        "desc": "提高自己的攻擊２階段。當自己為化形的樣子時，會提高自己的擊中要害率１階段。當自己為現形的樣子時，會提高自己的防禦和特防１階段。",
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
            "stat": "crit",
            "n": 1,
            "if": {
              "k": "form",
              "form": "disguised"
            }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 1,
            "if": {
              "k": "form",
              "form": "busted"
            }
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": 1,
            "if": {
              "k": "form",
              "form": "busted"
            }
          }
        ]
      },
      {
        "id": 566,
        "name": "潛靈奇襲",
        "desc": "變成潛靈奇襲狀態。變成潛靈奇襲狀態一段時間後，將會解除潛靈奇襲狀態並且攻擊對手。在潛靈奇襲狀態時，無法做出其他行動。在潛靈奇襲狀態時，對手的招式不會命中。在潛靈奇襲狀態時，若受到拍組招式或拍組極巨化招式攻擊，將會解除潛靈奇襲狀態。",
        "group": "move",
        "type": "ghost",
        "cat": "phys",
        "power": 160,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "notes": "潛靈奇襲是兩段式招式（先變成潛靈奇襲狀態，一段時間後才攻擊），照使用者決定（2026-12-20）維持一個動作：當作一次攻擊、不算等待的時間（引擎有等待攻擊的機制，兩段式招式不用）；潛靈奇襲狀態中無法行動、對手的招式不會命中、受到拍組招式攻擊會解除等也未模擬。"
      }
    ],
    "startForm": "disguised",
    "forms": {
      "disguised": {
        "name": "化形的樣子"
      },
      "busted": {
        "name": "現形的樣子",
        "byFoe": true
      }
    },
    "sync": {
      "id": 80700,
      "name": "吵著要點心之暗影爪",
      "desc": "當對手陷入混亂狀態時，威力會提高。",
      "group": "sync",
      "type": "ghost",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": "targetConfused",
          "mult": 2,
          "label": "對手混亂"
        }
      ],
      "notes": "「當對手陷入混亂狀態時，威力會提高」的倍率不在遊戲資料裡，依通用規則 ×2。"
    },
    "max": null,
    "passives": [
      {
        "id": 17042409,
        "name": "招式擊中要害時賦予混亂９",
        "desc": "招式擊中對手要害時，會讓對手陷入混亂狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "crit",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "confusion"
              }
            ]
          }
        ],
        "notes": "說明寫「招式」，依名稱只算寶可夢招式和同步招式；拍組招式有另外的同類被動，不在此編碼。"
      },
      {
        "id": 18049309,
        "name": "攻擊混亂中的對手時防禦↓９",
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會降低對手的防禦１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "targetConfused",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -1,
                "chance": 1
              }
            ]
          }
        ]
      },
      {
        "id": 99010301,
        "name": "畫皮",
        "desc": "對戰中僅限１次，受到招式攻擊時不會產生傷害。該效果發動時，寶可夢將從「化形的樣子」變成「現形的樣子」。",
        "triggers": [
          {
            "on": "hitByMove",
            "if": {
              "k": "form",
              "form": "disguised"
            },
            "do": [
              {
                "op": "form",
                "form": "busted"
              }
            ]
          }
        ],
        "notCounted": "受到招式攻擊時不會產生傷害：不計算我方受到的傷害。",
        "notes": "形態被動（MonsterBase.formPassiveId）。受到招式攻擊就變成現形的樣子，計算頁也可以手動變。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000740000,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1000740001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1000740002,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1000740003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1000740004,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000740005,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1000740006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1000740007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1000740008,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveId": 566,
        "kind": "power",
        "value": 3,
        "name": "潛靈奇襲：威力+3"
      },
      {
        "cell": 1000740009,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": 1,
        "z": -4,
        "kind": "passive",
        "name": "攻擊下降無效",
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
        "cell": 1000740010,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": 2,
        "z": -4,
        "kind": "passive",
        "name": "對手混亂時拍組招式↑５",
        "effect": {
          "id": 16011105,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "targetConfused"
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1000740011,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手混亂時威力提升２",
        "effect": {
          "id": 13011802,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "targetConfused"
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1000740012,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveId": 566,
        "kind": "power",
        "value": 3,
        "name": "潛靈奇襲：威力+3"
      },
      {
        "cell": 1000740013,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 566,
        "kind": "power",
        "value": 3,
        "name": "潛靈奇襲：威力+3"
      },
      {
        "cell": 1000740014,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 566,
        "kind": "passive",
        "name": "潛靈奇襲：招式後招式次數回復２",
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 566,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 566,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000740015,
        "energy": 6,
        "orbs": 72,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 30,
        "name": "HP+30"
      },
      {
        "cell": 1000740016,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手混亂時威力提升３",
        "effect": {
          "id": 13011803,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "targetConfused"
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1000740017,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1000740018,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveId": 421,
        "kind": "power",
        "value": 6,
        "name": "暗影爪：威力+6"
      },
      {
        "cell": 1000740019,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": 0,
        "z": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10,
        "name": "特防+10"
      },
      {
        "cell": 1000740020,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "寶可夢出招後速度↑２",
        "effect": {
          "id": 18040502,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會提高自己的速度１階段。"
      },
      {
        "cell": 1000740021,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveId": 425,
        "kind": "power",
        "value": 6,
        "name": "影子偷襲：威力+6"
      },
      {
        "cell": 1000740022,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "moveId": 425,
        "kind": "power",
        "value": 6,
        "name": "影子偷襲：威力+6"
      },
      {
        "cell": 1000740023,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "威力隨招式計量槽提升５",
        "effect": {
          "id": 13010505,
          "power": [
            {
              "scope": "move",
              "perGauge": 0.05
            }
          ],
          "notes": "「選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多」：選擇招式時每有 1 格計量槽 +5%（等級 ５），6 格 +30%；只算整格，看付出招式消耗前的格數。依據：Bulbapedia（Power Flux：格數 × 等級 ÷ 100）和 brybry-pokemas-enhancer（每級最多 +6%）一致，官方效果資料 13010505 也是每格 +5%。只加寶可夢招式（含同步招式）。"
        },
        "encoded": true,
        "desc": "選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1000740024,
        "energy": 6,
        "orbs": 72,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "spe",
        "value": 20,
        "name": "速度+20"
      },
      {
        "cell": 1000740025,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "moveId": 425,
        "kind": "passive",
        "name": "影子偷襲：招式後招式次數回復２",
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 425,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 425,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000740026,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000740027,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveId": 425,
        "kind": "power",
        "value": 6,
        "name": "影子偷襲：威力+6"
      },
      {
        "cell": 1000740028,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveId": 10074,
        "kind": "passive",
        "name": "我們要相親相愛喔！：招式後招式次數回復２",
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10074,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10074,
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
        "cell": 1000740029,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveId": 425,
        "kind": "power",
        "value": 6,
        "name": "影子偷襲：威力+6"
      },
      {
        "cell": 1000740030,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "擊中要害時速度提升１",
        "effect": {
          "id": 18040301,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "crit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            },
            {
              "on": "afterSync",
              "if": "crit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高自己的速度１階段。"
      },
      {
        "cell": 1000740031,
        "energy": 6,
        "orbs": 72,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 20,
        "name": "防禦+20"
      },
      {
        "cell": 1000740032,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "威力隨ＨＰ提升３",
        "effect": {
          "id": 13011003,
          "power": [
            {
              "scope": "move",
              "value": 0.15,
              "byOwnHp": true
            }
          ],
          "notes": "「自己所剩ＨＰ的比例越高，招式的威力就提高得越多」：HP 全滿時 +15%（等級 ３ × 5%），HP 超過 50% 加一半，34%～50% 加四分之一，不到 34% 不加。依據：Bulbapedia（HP Advantage）、brybry-pokemas-enhancer 和 PoMaTools 一致；官方效果資料 13011003 三段是 +15%／+8%／+4%。只加寶可夢招式（含同步招式）。"
        },
        "encoded": true,
        "desc": "自己所剩ＨＰ的比例越高，招式的威力就提高得越多。"
      },
      {
        "cell": 1000740033,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "moveId": 425,
        "kind": "passive",
        "name": "影子偷襲：擊中要害時威力提升２",
        "effect": {
          "id": 13010602,
          "power": [
            {
              "scope": "move",
              "moveId": 425,
              "value": 0.2,
              "cond": "crit"
            }
          ]
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1000740034,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "混亂中的對手攻擊自身的機率↑５",
        "effect": {
          "id": 17050405,
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "增加對手因陷入混亂狀態而攻擊自身的機率。"
      },
      {
        "cell": 1000740035,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000740036,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1000740037,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 3,
        "z": -2,
        "kind": "passive",
        "name": "混亂無效",
        "effect": {
          "id": 17010701,
          "immune": [
            "confusion"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1000740038,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveId": 421,
        "kind": "power",
        "value": 6,
        "name": "暗影爪：威力+6"
      },
      {
        "cell": 1000740039,
        "energy": 6,
        "orbs": 72,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveId": 421,
        "kind": "passive",
        "name": "暗影爪：招式後招式計量槽增加３",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 421,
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
        "cell": 1000740040,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveId": 421,
        "kind": "power",
        "value": 6,
        "name": "暗影爪：威力+6"
      },
      {
        "cell": 1000740041,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "moveId": 566,
        "kind": "power",
        "value": 3,
        "name": "潛靈奇襲：威力+3"
      },
      {
        "cell": 1000740042,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 421,
        "kind": "power",
        "value": 6,
        "name": "暗影爪：威力+6"
      },
      {
        "cell": 1000740043,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次危機時攻擊提升２",
        "effect": {
          "id": 18046002,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1000740044,
        "energy": 6,
        "orbs": 72,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "atk",
        "value": 20,
        "name": "攻擊+20"
      },
      {
        "cell": 1000740045,
        "energy": 6,
        "orbs": 72,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "hp",
        "value": 30,
        "name": "HP+30"
      },
      {
        "cell": 1000740046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "moveId": 80700,
        "kind": "power",
        "value": 25,
        "name": "吵著要點心之暗影爪：威力+25"
      },
      {
        "cell": 1000740047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "moveId": 80700,
        "kind": "power",
        "value": 25,
        "name": "吵著要點心之暗影爪：威力+25"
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
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000274，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000274，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000274，PotentialLot 707006 三選一之一）。說明文字的「下次拍組招式威力增強」在資料表以訊息標籤顯示，依同名被動補上。"
      }
    ],
    "notes": [
      "Trainer 表沒有 exRole 欄位（這組是 2.70 才補上 EX 體系的舊拍組）：Trainer 表 role 3；exRole 4 取自 PoMaTools（sync_meta_list／拍組頁，exRoleDate 2026/07/07）。依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role tech、exRole sprint。",
      "分類 seasonal（季節）：Trainer 表 exclusivity 3、PoMaTools exclusivity 3；首次推出日期取 PoMaTools meta._startDate 1602741600000 → 2020-10-15（UTC）。沒有超覺醒、超級進化、極巨化或太晶化資料。",
      "謎擬Ｑ的形態（畫皮）：開場是化形的樣子（formId 70021），受到第一次招式攻擊時變成現形的樣子（formId 70022，MonsterVariation form 2，能力倍率皆 100）直到對戰結束；訓練家招式「我們要相親相愛喔！」的效果看當下的樣子。計算頁可以加一筆對手行動，也可以手動選。",
      "潛靈奇襲為兩段式招式，引擎當作一次攻擊，等待與無敵狀態未模擬（見該招式 notes）。",
      "對手混亂時的威力：吵著要點心之暗影爪「對手混亂時威力提高」的倍率不在資料表，依通用規則 ×2；石盤「對手混亂時威力提升２／３」「對手混亂時拍組招式↑５」依等級 × 10%（拍組招式 +50%）。",
      "石盤「寶可夢出招後速度↑２」「招式後招式計量槽增加」「招式後招式次數回復」的機率（30%／40%）取自遊戲說明，依「有機率的追加效果」設定（預設當作沒發生）。「招式後招式次數回復」掛在訓練家招式上，依規則用 afterTrainer 加 moveId。",
      "石盤未模擬：「混亂中的對手攻擊自身的機率↑５」（影響對手）。",
      "石盤「擊中要害時速度提升１」同時掛在寶可夢招式和拍組招式的擊中要害；「混亂無效」「攻擊下降無效」用 immune／statImmune 表示。",
      "專屬幸運技能：「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」為塔專用潛能餅乾（itemId 540000000274，PotentialLot 707006 三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
