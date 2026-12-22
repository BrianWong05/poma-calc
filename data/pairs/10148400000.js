/* 松葉（2021秋季）＆詛咒娃娃 — 來源：brybry 遊戲資料表（trainerId 10148400000，2026-12-14 取得，首次推出 2021-10-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10148400000",
    "releaseDate": "2021-10-14",
    "name": "松葉（2021秋季）＆詛咒娃娃",
    "short": "松葉（2021秋季）",
    "mon": "詛咒娃娃",
    "type": "ghost",
    "weak": "dark",
    "role": "tech",
    "exRole": "sprint",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "幽靈",
      "城都",
      "季節服裝",
      "披風",
      "不可思議的力量"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "type": "ghost",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "城都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "披風",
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
        85,
        157,
        226,
        501,
        561,
        621,
        801
      ],
      "atk": [
        18,
        47,
        74,
        184,
        208,
        232,
        304
      ],
      "def": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spa": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spe": [
        13,
        43,
        70,
        180,
        204,
        228,
        300
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 120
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
        "critStage": 1,
        "requires": {
          "k": "notMega"
        },
        "requiresLabel": "超級進化後由影子偷襲取代",
        "hideWhenUnavailable": true
      },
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
        "id": 11484,
        "name": "讓盛宴開始吧！",
        "desc": "提高自己的攻擊和防禦２階段。提高自己的命中率１階段。",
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
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1
          }
        ]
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
        "requires": {
          "k": "mega"
        },
        "requiresLabel": "超級進化後取代暗影爪",
        "hideWhenUnavailable": true,
        "notes": "MonsterVariation form 1 的 move1Id：超級詛咒娃娃把第 1 格的暗影爪換成影子偷襲（Move 標籤 QuickMove，快攻）；石盤和被動的「快攻招式後…」只對這個招式發動。用 requires mega／notMega 顯示取代，快攻的出手時間（先制）未模擬。"
      }
    ],
    "sync": {
      "id": 62400,
      "name": "引領至晚間盛宴之幽靈衝擊",
      "desc": "變成超級詛咒娃娃直到對戰結束。當對手陷入灼傷狀態時，威力會提高。",
      "group": "sync",
      "type": "ghost",
      "cat": "phys",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "powerIf": [
        {
          "cond": {
            "k": "targetStatusKind",
            "kind": "burn"
          },
          "mult": 2,
          "label": "對手灼傷"
        }
      ],
      "notes": "變成超級詛咒娃娃：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。「當對手陷入灼傷狀態時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 17010601,
        "name": "睡眠無效",
        "desc": "不會陷入睡眠狀態。",
        "immune": [
          "sleep"
        ],
        "immuneIf": "notMega"
      },
      {
        "id": 17041109,
        "name": "變化招式賦予異常狀態Ｇ９",
        "desc": "使出變化招式讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 261,
            "if": {
              "k": "inflictedOnTarget",
              "kind": "burn"
            },
            "do": [
              {
                "op": "status",
                "who": "opps",
                "kind": "burn"
              }
            ]
          }
        ],
        "notes": "松葉唯一會讓對手陷入異常狀態的變化招式是鬼火（灼傷），所以編成鬼火成功讓目標新陷入灼傷時，才向其他對手擴散（沿用既有拍組檔對同一被動的編法）。"
      },
      {
        "id": 13011305,
        "name": "對手灼傷時威力提升５",
        "desc": "當對手陷入灼傷狀態時，會提高自己的招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": {
              "k": "targetStatusKind",
              "kind": "burn"
            }
          }
        ],
        "notes": "等級 5 → 招式威力 +50%（官方效果資料 13011305）。"
      },
      {
        "id": 13060609,
        "name": "攻擊灼傷中的對手時快攻次數回復９",
        "desc": "當對手陷入灼傷狀態且使出招式攻擊成功時，會幫自己有快攻效果的招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "and",
              "of": [
                "mega",
                {
                  "k": "targetStatusKind",
                  "kind": "burn"
                }
              ]
            },
            "do": [
              {
                "op": "restoreUse",
                "moveId": 425,
                "n": 1
              }
            ]
          }
        ],
        "notes": "MonsterVariation form 1 的型態被動（passive1Id），只在超級進化後有效；「有快攻效果的招式」只有影子偷襲（425，Move 標籤 QuickMove）。等級 9 的機率依說明文沒有寫機率，當作 100%。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1014840000,
        "x": 1,
        "y": 0,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014840001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014840002,
        "x": 0,
        "y": -1,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014840003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014840004,
        "x": -1,
        "y": 1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014840005,
        "x": 0,
        "y": 1,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014840006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014840007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014840008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014840009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "影子偷襲：威力+4",
        "kind": "power",
        "moveId": 425,
        "value": 4
      },
      {
        "cell": 1014840010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "要害攻擊＋：招式後招式次數回復３",
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。「要害攻擊＋」是道具類招式（Move.user Pokemon、u3=2），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014840011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "影子偷襲：威力+4",
        "kind": "power",
        "moveId": 425,
        "value": 4
      },
      {
        "cell": 1014840012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "影子偷襲：威力+4",
        "kind": "power",
        "moveId": 425,
        "value": 4
      },
      {
        "cell": 1014840013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "影子偷襲：攻擊時攻擊下降９",
        "kind": "passive",
        "moveId": 425,
        "effect": {
          "id": 18048309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 425,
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
          "notes": "限定影子偷襲（425，超級進化後的招式）；等級 9 的「攻擊時…」機率為 100%（說明文沒有寫機率）。對手攻擊不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1014840014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手攻擊降幅威力↑",
        "kind": "passive",
        "effect": {
          "id": 13014101,
          "power": [
            {
              "scope": "move",
              "stat": "atk",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13014101）：對手攻擊每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的攻擊降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1014840015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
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
        "cell": 1014840016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "影子偷襲：攻擊時攻擊下降９",
        "kind": "passive",
        "moveId": 425,
        "effect": {
          "id": 18048309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 425,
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
          "notes": "限定影子偷襲（425，超級進化後的招式）；等級 9 的「攻擊時…」機率為 100%（說明文沒有寫機率）。對手攻擊不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1014840017,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014840018,
        "x": -3,
        "y": 1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014840019,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "影子偷襲：威力+4",
        "kind": "power",
        "moveId": 425,
        "value": 4
      },
      {
        "cell": 1014840020,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "暗影爪：威力+4",
        "kind": "power",
        "moveId": 421,
        "value": 4
      },
      {
        "cell": 1014840021,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014840022,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "讓盛宴開始吧！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11484,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11484,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11484,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014840023,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "危機時減輕物理傷害２",
        "kind": "passive",
        "effect": {
          "id": 13020202,
          "notes": "危機時減輕受到物理招式攻擊時的傷害：只影響我方受傷，未模擬。"
        },
        "encoded": false,
        "desc": "在陷入危機時，會減輕受到物理招式攻擊時的傷害。"
      },
      {
        "cell": 1014840024,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1014840025,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "危機時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13010103,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "pinch"
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%），條件 pinch（HP 不超過最大值的三分之一）。"
        },
        "encoded": true,
        "desc": "在陷入危機時，會提高招式的威力。"
      },
      {
        "cell": 1014840026,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014840027,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "鬼火：命中率+5",
        "kind": "accuracy",
        "moveId": 261,
        "value": 5
      },
      {
        "cell": 1014840028,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014840029,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1014840030,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "鬼火：命中率+5",
        "kind": "accuracy",
        "moveId": 261,
        "value": 5
      },
      {
        "cell": 1014840031,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
        "cell": 1014840032,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "拍組招式後附帶回復",
        "kind": "passive",
        "effect": {
          "id": 17045501,
          "notes": "附帶回復的持續 HP 效果不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1014840033,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "引領至晚間盛宴之幽靈衝擊：威力+25",
        "kind": "power",
        "moveId": 62400,
        "value": 25
      },
      {
        "cell": 1014840034,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "對手灼傷時拍組招式↑５",
        "kind": "passive",
        "effect": {
          "id": 16012905,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "burn"
              }
            }
          ],
          "notes": "等級 5 → +50%（官方效果資料 16012905）。"
        },
        "encoded": true,
        "desc": "當對手陷入灼傷狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1014840035,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014840036,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "暗影爪：威力+4",
        "kind": "power",
        "moveId": 421,
        "value": 4
      },
      {
        "cell": 1014840037,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014840038,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "暗影爪：威力+4",
        "kind": "power",
        "moveId": 421,
        "value": 4
      },
      {
        "cell": 1014840039,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "暗影爪：威力+4",
        "kind": "power",
        "moveId": 421,
        "value": 4
      },
      {
        "cell": 1014840040,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 5,
        "orbs": 60,
        "name": "命中率下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020601,
          "statImmune": [
            "acc"
          ]
        },
        "encoded": true,
        "desc": "命中率不會降低。"
      },
      {
        "cell": 1014840041,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "暗影爪：威力+4",
        "kind": "power",
        "moveId": 421,
        "value": 4
      },
      {
        "cell": 1014840042,
        "x": -2,
        "y": 5,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "暗影爪：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 421,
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
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1014840043,
        "x": -3,
        "y": 6,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "引領至晚間盛宴之幽靈衝擊：威力+25",
        "kind": "power",
        "moveId": 62400,
        "value": 25
      },
      {
        "cell": 1014840044,
        "x": -1,
        "y": 5,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1014840045,
        "x": -2,
        "y": 6,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手攻擊降幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16011501,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011501），對手攻擊 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的攻擊降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1014840046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "引領至晚間盛宴之幽靈衝擊：威力+25",
        "kind": "power",
        "moveId": 62400,
        "value": 25
      },
      {
        "cell": 1014840047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "引領至晚間盛宴之幽靈衝擊：威力+25",
        "kind": "power",
        "moveId": 62400,
        "value": 25
      },
      {
        "cell": 1800102747,
        "x": -4,
        "y": 4,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "引領至晚間盛宴之幽靈衝擊：威力+30",
        "kind": "power",
        "moveId": 62400,
        "value": 30
      },
      {
        "cell": 1800102748,
        "x": -4,
        "y": 3,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "引領至晚間盛宴之幽靈衝擊：威力+30",
        "kind": "power",
        "moveId": 62400,
        "value": 30
      },
      {
        "cell": 1800102749,
        "x": -4,
        "y": 2,
        "z": 2,
        "energy": 0,
        "orbs": 5,
        "name": "引領至晚間盛宴之幽靈衝擊：威力+30",
        "kind": "power",
        "moveId": 62400,
        "value": 30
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
        "notes": "專用幸運技能（PotentialItem 540000000329，PotentialLot 707006 三選一之一）。"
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
        "notes": "專用幸運技能（PotentialItem 540000000329，PotentialLot 707006 三選一之一）。"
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
        "notes": "專用幸運技能（PotentialItem 540000000329，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 技術型（Trainer.role 3）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 衝刺型取自 PoMaTools（meta.exRole 4，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2021-10-14 取自 PoMaTools 的 _startDate（1634191200000，UTC 06:00），資料版本 brybry 2.75。",
      "超級進化：拍組招式「引領至晚間盛宴之幽靈衝擊」讓詛咒娃娃超級進化，引擎在第一次拍組招式之前套用 megaScale（MonsterVariation form 1：攻擊、速度 ×1.2，其餘 ×1）；超級進化後「上場時」類的石盤會再觸發一次，「首次上場時」類不會。被動「睡眠無效」換成「攻擊灼傷中的對手時快攻次數回復９」（passive1Id），所以只在超級進化前有效。型態的屬性和弱點欄是 -1（不變）。",
      "超級進化後第 1 格的暗影爪換成影子偷襲（MonsterVariation move1Id 425，威力 75、無計量槽、可用 3 次，快攻）：以 requires mega／notMega 顯示取代，兩者都是 hideWhenUnavailable；掛在暗影爪（421）上的石盤（威力＋４、招式後計量槽增加３）在超級進化後不再對影子偷襲生效，影子偷襲有自己的威力＋４和攻擊降低石盤。快攻的出手速度優勢引擎沒有對應機制，未模擬。",
      "沒有極巨化、超覺醒（TrainerSpecialAwaking 沒有這組拍組）、太晶化資料，所以 max、saPassive 為 null。",
      "「讓盛宴開始吧！」是訓練家招式（gauge 0，使用 2 次）；「要害攻擊＋」是道具類招式（Move.user Pokemon、u3=2，group item）。掛在它們身上的石盤「招式後招式次數回復２／３」依規則用 afterTrainer 加 moveId。",
      "沒有模擬的被動：危機時減輕物理傷害、擊中要害無效、拍組招式後附帶回復，都只影響我方受傷或引擎沒有對應條件。",
      "「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30%、「招式後招式次數回復３」40% 都是有機率的追加效果，依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "「依對手攻擊降幅威力↑」依官方效果資料 13014101，招式每階 +5%、最多 +30%；「對手灼傷時威力提升５」「對手灼傷時拍組招式↑５」用階級 × 10% = +50%（FORMAT.md 的規則）。「依對手攻擊降幅拍組招式↑」依官方效果資料 16011501 逐階計算。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000329，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
