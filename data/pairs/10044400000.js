/* 杜娟（2023秋季）＆死神板 — 來源：brybry 遊戲資料表（trainerId 10044400000，2026-12-14 取得，首次推出 2023-10-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10044400000",
    "releaseDate": "2023-10-14",
    "name": "杜娟（2023秋季）＆死神板",
    "short": "杜娟（2023秋季）",
    "mon": "死神板",
    "type": "ground",
    "weak": "ghost",
    "role": "tech",
    "exRole": "strikeP",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "地面",
      "豐緣",
      "道館館主",
      "季節服裝",
      "石頭愛好者"
    ],
    "themeSkills": [
      {
        "tag": "地面",
        "type": "ground",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "豐緣",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "道館館主",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "石頭愛好者",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        97,
        168,
        234,
        498,
        554,
        610,
        778
      ],
      "atk": [
        27,
        83,
        137,
        346,
        390,
        434,
        566
      ],
      "def": [
        14,
        39,
        63,
        151,
        171,
        191,
        251
      ],
      "spa": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spd": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        11,
        42,
        72,
        193,
        217,
        241,
        313
      ]
    },
    "moves": [
      {
        "id": 328,
        "name": "流沙地獄",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 38,
        "acc": 85,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap",
            "chance": 1
          }
        ]
      },
      {
        "id": 19011,
        "name": "力量強化Ｇ",
        "desc": "提高我方全體拍組的攻擊２階段。",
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
            "stat": "atk",
            "n": 2
          }
        ],
        "notes": "力量強化Ｇ是道具招式（Move.user 為寶可夢、u3 = 2），不耗計量槽，使用次數 2 次；石盤上掛在它身上的「招式後招式次數回復２」依規則用 afterTrainer 加 moveId。"
      },
      {
        "id": 6033,
        "name": "怨念之重踏",
        "desc": "【開放條件】對手的場地上有陷入束縛狀態的寶可夢時【封印條件】對手的場地上變為沒有陷入束縛狀態的寶可夢時降低對手的防禦和速度１階段。提高我方全體拍組的防禦和速度１階段。",
        "group": "buddy",
        "type": "ground",
        "cat": "phys",
        "power": 120,
        "acc": 100,
        "gauge": 0,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 1
          }
        ],
        "requires": {
          "k": "enemyStatus",
          "kind": "trap"
        },
        "requiresLabel": "對手要陷入束縛",
        "notes": "開放條件「對手的場地上有陷入束縛狀態的寶可夢時」以「需要對手陷入束縛」表示，使用當下檢查，所以對手場地上沒有束縛中的寶可夢時也會封印。Move.tags 為 QuickMove（快攻）：引擎沒有快攻設定，計量槽消耗 0 如表。"
      },
      {
        "id": 10449,
        "name": "被我識破了！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的擊中要害率３階段。提高我方全體拍組的命中率２階段。",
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
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "acc",
            "n": 2
          }
        ],
        "notes": "「被我識破了！」是訓練家招式（Move.user Trainer），不耗計量槽，使用次數 1 次。"
      }
    ],
    "sync": {
      "id": 102400,
      "name": "讓你看到恐怖記憶之地面衝擊",
      "desc": "當對手陷入束縛狀態時，威力會提高。",
      "group": "sync",
      "type": "ground",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "targetStatusKind",
            "kind": "trap"
          },
          "mult": 2,
          "label": "對手束縛"
        }
      ],
      "notes": "「當對手陷入束縛狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 18080501,
        "name": "拍組招式後能力提升反轉Ｇ",
        "desc": "使出拍組招式後，會讓對手全體拍組處於提高狀態的能力之正值（擊中要害率除外）轉為負值。",
        "triggers": [
          { "on": "afterSync", "do": [{ "op": "invertRaises", "who": "opps" }] }
        ]
      },
      {
        "id": 13019702,
        "name": "對手束縛時威力提升Ｇ２",
        "desc": "當攻擊對象陷入束縛狀態時，會提高我方全體拍組的招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.2,
            "cond": {
              "k": "targetStatusKind",
              "kind": "trap"
            },
            "who": "allies"
          }
        ],
        "notes": "等級 2 → 我方全體拍組招式威力 +20%（Ｇ系列的基本倍率：等級 × 10%，沿用 10223000000 的既有編碼）。"
      },
      {
        "id": 17066109,
        "name": "攻擊時賦予變化Ｇ９",
        "desc": "當招式的追加效果讓對手陷入狀態變化時，會讓對手全體拍組陷入相同的狀態變化。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 328,
            "if": {
              "k": "inflictedOnTarget",
              "kind": "trap"
            },
            "do": [
              {
                "op": "status",
                "who": "opps",
                "kind": "trap"
              }
            ]
          }
        ],
        "notes": "杜娟唯一會讓對手陷入狀態變化的招式是流沙地獄（束縛），所以編成流沙地獄成功讓目標新陷入束縛時，才向其他對手擴散（沿用既有拍組檔對同類被動 17041109 的編法）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1004440000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1004440001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1004440002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1004440003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1004440004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1004440005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1004440006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1004440007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1004440008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1004440009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1004440010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "流沙地獄：威力+3",
        "kind": "power",
        "moveId": 328,
        "value": 3
      },
      {
        "cell": 1004440011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "流沙地獄：威力+3",
        "kind": "power",
        "moveId": 328,
        "value": 3
      },
      {
        "cell": 1004440012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "流沙地獄：威力+3",
        "kind": "power",
        "moveId": 328,
        "value": 3
      },
      {
        "cell": 1004440013,
        "x": 2, "y": 3, "z": -5,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "流沙地獄：命中率+10",
        "kind": "accuracy",
        "moveId": 328,
        "value": 10
      },
      {
        "cell": 1004440014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手非能力上昇時威力提升５",
        "kind": "passive",
        "effect": {
          "id": 13017305,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "targetNotRaised"
            }
          ],
          "notes": "等級 5 → +50%（官方效果資料 13017305）。條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
        },
        "encoded": true,
        "desc": "當對手沒有處於提高狀態的能力時，會提高自己的招式的威力。"
      },
      {
        "cell": 1004440015,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "流沙地獄：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 328,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 328,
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
        "cell": 1004440016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊束縛中的對手時攻擊下降９",
        "kind": "passive",
        "effect": {
          "id": 18111709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "trap"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「對手陷入束縛狀態」引擎在招式命中之後才判定，所以流沙地獄自己造成的束縛也會算進去（沿用 10223000000 的既有編碼）。Ｇ９ = 必定發動。"
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態且使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1004440017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1004440018,
        "x": -3, "y": 1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "流沙地獄：威力+3",
        "kind": "power",
        "moveId": 328,
        "value": 3
      },
      {
        "cell": 1004440019,
        "x": -2, "y": 0, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "流沙地獄：威力+3",
        "kind": "power",
        "moveId": 328,
        "value": 3
      },
      {
        "cell": 1004440020,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "流沙地獄：命中率+5",
        "kind": "accuracy",
        "moveId": 328,
        "value": 5
      },
      {
        "cell": 1004440021,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1004440022,
        "x": -2, "y": -1, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "對手束縛傷害增加２",
        "kind": "passive",
        "effect": {
          "id": 17050202,
          "notes": "「增加對手受到的束縛傷害」：引擎不模擬束縛的持續傷害，未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的束縛傷害。"
      },
      {
        "cell": 1004440023,
        "x": -3, "y": -1, "z": 4,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1004440024,
        "x": -1, "y": -2, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式威力隨招式計量槽提升",
        "kind": "passive",
        "effect": {
          "id": 16013701,
          "power": [
            {
              "scope": "sync",
              "syncPowerFlux": true
            }
          ],
          "notes": "「選擇拍組招式時，招式計量槽的剩餘量越多，拍組招式的威力就提高得越多」：官方效果資料 16013701 是選招時 1～6 格 +17%／+33%／+50%／+67%／+84%／+100%；引擎照 Pasionavi 以完整格數 ÷ 6 計算，和官方差不到 1 個百分點。"
        },
        "encoded": true,
        "desc": "選擇拍組招式時，招式計量槽的剩餘量越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1004440025,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後場地能力無法提升",
        "kind": "passive",
        "effect": {
          "id": 19026201,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "noRaiseField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓對手場地變成能力無法提升狀態。"
      },
      {
        "cell": 1004440026,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1004440027,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1004440028,
        "x": 2, "y": -2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1004440029,
        "x": 1, "y": -2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "怨念之重踏：威力+3",
        "kind": "power",
        "moveId": 6033,
        "value": 3
      },
      {
        "cell": 1004440030,
        "x": 3, "y": -3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "怨念之重踏：威力+3",
        "kind": "power",
        "moveId": 6033,
        "value": 3
      },
      {
        "cell": 1004440031,
        "x": 2, "y": -3, "z": 1,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "怨念之重踏：威力+3",
        "kind": "power",
        "moveId": 6033,
        "value": 3
      },
      {
        "cell": 1004440032,
        "x": 1, "y": -3, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時攻擊提升２",
        "kind": "passive",
        "effect": {
          "id": 18045902,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1004440033,
        "x": 3, "y": -4, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "被我識破了！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10449,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10449,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10449,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。道具招式／訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1004440034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "訓練家出招後賦予物理增強(１)９",
        "kind": "passive",
        "effect": {
          "id": 17045609,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1004440035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1004440036,
        "x": -2, "y": 3, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "沙暴無效",
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1004440037,
        "x": -1, "y": 3, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "怨念之重踏：威力+3",
        "kind": "power",
        "moveId": 6033,
        "value": 3
      },
      {
        "cell": 1004440038,
        "x": -3, "y": 4, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "怨念之重踏：威力+3",
        "kind": "power",
        "moveId": 6033,
        "value": 3
      },
      {
        "cell": 1004440039,
        "x": -2, "y": 4, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1004440040,
        "x": -3, "y": 5, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1004440041,
        "x": -1, "y": 4, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1004440042,
        "x": -2, "y": 5, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "力量強化Ｇ：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19011,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19011,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19011,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。道具招式／訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1004440043,
        "x": -3, "y": 6, "z": -3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "沙暴時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "沙暴時招式計量槽加速２（沿用其他拍組對同類被動的編碼：加速值 = 等級）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1004440044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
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
          "notes": "對手速度降低時拍組招式威力 +50%（等級 5 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手的速度降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1004440045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "擊中要害無效",
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1004440046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "讓你看到恐怖記憶之地面衝擊：威力+25",
        "kind": "power",
        "moveId": 102400,
        "value": 25
      },
      {
        "cell": 1004440047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "讓你看到恐怖記憶之地面衝擊：威力+25",
        "kind": "power",
        "moveId": 102400,
        "value": 25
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
        "notes": "專用潛能餅乾（itemId 540000000451，PotentialLot 707006 三選一之一）。"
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
        "notes": "專用潛能餅乾（itemId 540000000451，PotentialLot 707006 三選一之一）。"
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
        ],
        "notes": "專用潛能餅乾（itemId 540000000451，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 技術型（Trainer.role 3，引擎 tech）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 物理攻擊型（引擎 strikeP，exRole 值 0，0 是有效值）取自 PoMaTools（meta.exRole 0，v2.70 才開放）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2023-10-14 取自 PoMaTools 的 _startDate（1697263200000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools 的 variationTypes 也是空的），所以 max、saPassive 為 null。Trainer 表與 PoMaTools 的屬性（地面）、弱點（幽靈）一致。拍組招式「讓你看到恐怖記憶之地面衝擊」威力 200，對手陷入束縛時威力提高（無倍率數字，依通用規則 ×2）。",
      "沒有模擬的效果：束縛傷害增加、沙暴無效、擊中要害無效。",
      "「力量強化Ｇ」是道具招式（group item），「被我識破了！」是訓練家招式（group trainer）；兩者都不耗計量槽，石盤上掛在它們身上的「招式後招式次數回復２」依規則用 afterTrainer 加 moveId。「怨念之重踏」是同步招式（buddy），Move.tags QuickMove，開放條件以 requires 表示。",
      "「流沙地獄：招式後招式計量槽增加３」40%、「招式後招式次數回復２」30% 依「有機率的追加效果」設定表示（預設當作沒發生）。「對手非能力上昇時威力提升５」+50%（條件 targetNotRaised）、「對手束縛時威力提升Ｇ２」+20%、「對手速度下降時拍組招式威力提升５」+50%、「沙暴時招式計量槽加速２」+50%（加速值 2）都依官方效果資料（13017305、13019702、16016205、12010402）。",
      "石盤上「流沙地獄：命中率+5／+10」是 AbilityPanel 的命中率格（Ability 類型 10），以 kind accuracy 表示。每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000451，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
