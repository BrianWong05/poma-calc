/* 寇恩＆冷水猿 — 來源：brybry 遊戲資料表（trainerId 10146000000，2026-12-14 取得，首次推出 2025-10-23）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10146000000",
    "releaseDate": "2025-10-23",
    "name": "寇恩＆冷水猿",
    "short": "寇恩",
    "mon": "冷水猿",
    "type": "water",
    "weak": "electric",
    "role": "sprint",
    "exRole": "strikeP",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "水",
      "合眾",
      "道館館主",
      "烹飪"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "type": "water",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "合眾",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "道館館主",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "烹飪",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        94,
        172,
        247,
        544,
        608,
        672,
        864
      ],
      "atk": [
        14,
        67,
        118,
        316,
        360,
        404,
        536
      ],
      "def": [
        7,
        31,
        52,
        140,
        160,
        180,
        240
      ],
      "spa": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spd": [
        7,
        31,
        52,
        140,
        160,
        180,
        240
      ],
      "spe": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ]
    },
    "moves": [
      {
        "id": 6157,
        "name": "壓水之水流尾",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。降低對手的防禦和速度２階段。首次使出此招式攻擊成功時，會讓對手陷入物理招式爆擊狀態。",
        "group": "buddy",
        "type": "water",
        "cat": "phys",
        "power": 250,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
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
            "stat": "spe",
            "n": -2
          }
        ],
        "onFirstHit": [
          {
            "op": "break",
            "who": "hitTargets",
            "cat": "phys"
          }
        ],
        "lockedUntilOwnMove": true,
        "notes": "開放條件「自己使出１次招式時」以 lockedUntilOwnMove 表示；攻擊必定會命中（Move 表 SureHit，命中率 0，引擎本來就當作命中）。首次攻擊成功時的「物理招式爆擊」以 onFirstHit 的 break 表示。"
      },
      {
        "id": 8212,
        "name": "合眾的熱情",
        "desc": "提高我方全體拍組的下次物理招式威力增強１階段。讓我方場地變成合眾鬥陣（物理）。合眾鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "move",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 1
          },
          {
            "op": "circle",
            "key": "unova_phys",
            "name": "合眾鬥陣（物理）",
            "cat": "phys",
            "tag": "合眾"
          }
        ],
        "notes": "合眾鬥陣（物理）的「減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依合眾標籤數量計算（基本 10%，我方每有 1 對合眾標籤拍組再 +10%，最多 40%；寇恩自己也算 1 對，所以只有他 1 對時是 +20%）。"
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
        "id": 11460,
        "name": "像清流一般……",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊４階段。提高自己的擊中要害率３階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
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
    "sync": {
      "id": 122600,
      "name": "流動的藍色試煉之水之衝擊",
      "desc": "自己的速度提高得越多，威力就越大。",
      "group": "sync",
      "type": "water",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerBySpeedStage": true
    },
    "max": null,
    "passives": [
      {
        "id": 99034801,
        "name": "最好的水",
        "desc": "當我方將我方場地變成任一鬥陣時，會提高我方全體拍組的速度２階段。當我方將我方場地變成任一鬥陣時，會讓我方全體拍組變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "teamSetCircle",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 2
              },
              {
                "op": "freeNext",
                "who": "allies"
              }
            ]
          }
        ]
      },
      {
        "id": 15014909,
        "name": "使出合眾的熱情時計數加速９",
        "desc": "當使出「合眾的熱情」時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 8212,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 17014701,
        "name": "鬥陣時異常狀態妨害無效Ｇ",
        "desc": "當我方場地為任一鬥陣時，我方全體拍組不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。",
        "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"],
        "immuneIf": "anyCircle"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1014600000,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1014600001,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1014600002,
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
        "cell": 1014600003,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1014600004,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1014600005,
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
        "cell": 1014600006,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1014600007,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1014600008,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "moveId": 6157,
        "kind": "power",
        "value": 2,
        "name": "壓水之水流尾：威力+2"
      },
      {
        "cell": 1014600009,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "moveId": 6157,
        "kind": "power",
        "value": 2,
        "name": "壓水之水流尾：威力+2"
      },
      {
        "cell": 1014600010,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "moveId": 6157,
        "kind": "power",
        "value": 2,
        "name": "壓水之水流尾：威力+2"
      },
      {
        "cell": 1014600011,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 6157,
        "kind": "passive",
        "name": "壓水之水流尾：招式後招式計量槽增加３",
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6157,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1014600012,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1014600013,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手中毒時威力↑３",
        "effect": {
          "id": 13012703,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "poison"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1014600014,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊中毒中的對手時攻擊特攻下降９",
        "effect": {
          "id": 18105809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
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
        "cell": 1014600015,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1014600016,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1014600017,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1014600018,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1014600019,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "moveId": 11460,
        "kind": "passive",
        "name": "像清流一般……：招式後附帶回復９",
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1014600020,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "拍組招式後速度提升Ｇ１",
        "effect": {
          "id": 18108301,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1014600021,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "moveId": 11460,
        "kind": "passive",
        "name": "像清流一般……：招式後招式次數回復２",
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11460,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11460,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014600022,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後計數加速１",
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
        "cell": 1014600023,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "合眾鬥陣（物理）時拍組招式威力↑９",
        "effect": {
          "id": 16017109,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "circle",
                "key": "unova_phys"
              }
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當我方場地為合眾鬥陣（物理）時，會提高拍組招式的威力。"
      },
      {
        "cell": 1014600024,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1014600025,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "速度下降無效",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ]
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1014600026,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1014600027,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1014600028,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1014600029,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1014600030,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "moveId": 8212,
        "kind": "passive",
        "name": "合眾的熱情：招式後招式次數回復２",
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 8212,
              "requireHit": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8212,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1014600031,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時招式計量槽加速２",
        "effect": {
          "id": 12012402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ],
          "notes": "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1014600032,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時ＨＰ回復１",
        "effect": {
          "id": 11014401,
          "notes": "回復自己的ＨＰ不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1014600033,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時防禦速度↓９",
        "effect": {
          "id": 18125809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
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
                }
              ]
            }
          ],
          "notes": "等級 9 的「攻擊時…」機率為 100%（說明文也沒有寫機率）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦和速度１階段。"
      },
      {
        "cell": 1014600034,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "合眾鬥陣（物理）時間延長３",
        "effect": {
          "id": 19026803,
          "extends": [
            {
              "field": "circle",
              "key": "unova_phys",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成合眾鬥陣（物理）的瞬間在場上時，會延長合眾鬥陣（物理）的持續時間。"
      },
      {
        "cell": 1014600035,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1014600036,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1014600037,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1014600038,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1014600039,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "moveId": 6157,
        "kind": "power",
        "value": 2,
        "name": "壓水之水流尾：威力+2"
      },
      {
        "cell": 1014600040,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "moveId": 6157,
        "kind": "power",
        "value": 2,
        "name": "壓水之水流尾：威力+2"
      },
      {
        "cell": 1014600041,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "moveId": 92,
        "kind": "accuracy",
        "value": 10,
        "name": "劇毒：命中率+10"
      },
      {
        "cell": 1014600042,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1014600043,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 92,
        "kind": "passive",
        "name": "劇毒：招式後招式計量槽增加３",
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
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1014600044,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "moveId": 92,
        "kind": "passive",
        "name": "劇毒：變化招式賦予異常狀態Ｇ９",
        "effect": {
          "id": 17041109,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 92,
              "if": {
                "k": "inflictedOnTarget",
                "kind": "toxic"
              },
              "do": [
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "toxic"
                }
              ]
            }
          ],
          "notes": "寇恩唯一會讓對手陷入異常狀態的變化招式是劇毒，所以編成劇毒成功讓目標新陷入劇毒時，才向其他對手擴散。"
        },
        "encoded": true,
        "desc": "使出變化招式讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。"
      },
      {
        "cell": 1014600045,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "寶可夢首次使出變化招式時下次不消耗計量槽Ｇ",
        "effect": {
          "id": 17089401,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "freeNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1014600046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "moveId": 122600,
        "kind": "power",
        "value": 25,
        "name": "流動的藍色試煉之水之衝擊：威力+25"
      },
      {
        "cell": 1014600047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "moveId": 122600,
        "kind": "power",
        "value": 25,
        "name": "流動的藍色試煉之水之衝擊：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 542000000018，PotentialLot 707007，三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 542000000018，PotentialLot 707007，三選一之一）。"
      },
      {
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          },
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
        ],
        "notes": "塔專用潛能餅乾（itemId 542000000018，PotentialLot 707007，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 速戰型、EX體系 攻擊型（物理）（PoMaTools meta.role 4、exRole 0）。首次推出日期 2025-10-23 取自 PoMaTools 的 _startDate（1761199200000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "壓水之水流尾（同步招式）：開放條件「自己使出１次招式時」以 lockedUntilOwnMove 表示、封印條件為無；降低防禦和速度 2 階為每次命中，首次命中的「物理招式爆擊」以 onFirstHit 表示。",
      "合眾的熱情的合眾鬥陣（物理）由引擎依合眾標籤數量計算威力加成；減傷效果不影響輸出，未編碼。",
      "被動「最好的水」編為 teamSetCircle：我方任一拍組將場地變成任一鬥陣時，我方全體速度 +2 階並進入下次計量槽消耗０狀態。「使出合眾的熱情時計數加速」編為 afterMove 加 moveId。",
      "「對手中毒時威力提升３」「合眾鬥陣（物理）時拍組招式威力↑９」依通用規則：階級 × 10%（+30%、+90%），遊戲資料沒有倍率數字；「合眾鬥陣（物理）時間延長３」依延長 N×10 秒編為 30 秒；「鬥陣時招式計量槽加速２」依引擎既有 gaugeAccel 規則。",
      "「劇毒：變化招式賦予異常狀態Ｇ９」編為劇毒命中時對手全體陷入劇毒（寇恩唯一會讓對手陷入異常狀態的變化招式）。",
      "石盤有機率的效果（壓水之水流尾／劇毒：招式後招式計量槽增加３ 40%、像清流一般……／合眾的熱情：招式後招式次數回復２ 30%）依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "石盤未編碼的格子：附帶回復狀態、鬥陣時ＨＰ回復，只影響我方 HP，不影響輸出；解除異常狀態編為 cureFirst，速度下降無效編為 statImmune。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得一種（塔專用潛能餅乾，PotentialLot 707007 三選一）；其中擊中要害時威力提升３與引擎內建的通用幸運技能重複，仍依資料表收錄。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
