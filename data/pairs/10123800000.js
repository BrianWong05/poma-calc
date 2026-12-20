/* 美月（阿羅拉）＆虛吾伊德 — 來源：brybry 遊戲資料表（trainerId 10123800000，2026-12-14 取得，首次推出 2024-08-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10123800000",
    "releaseDate": "2024-08-02",
    "name": "美月（阿羅拉）＆虛吾伊德",
    "short": "美月（阿羅拉）",
    "mon": "虛吾伊德",
    "type": "rock",
    "weak": "ground",
    "role": "strikeS",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "岩石",
      "阿羅拉",
      "主角",
      "雙馬尾",
      "阿羅拉的冒險"
    ],
    "themeSkills": [
      {"tag": "岩石", "type": "rock", "atk": 30},
      {"tag": "阿羅拉", "atk": 8},
      {"tag": "主角", "atk": 8},
      {"tag": "雙馬尾", "atk": 9},
      {"tag": "阿羅拉的冒險", "atk": 9}
    ],
    "stats": {
      "hp": [
        98,
        171,
        240,
        515,
        575,
        635,
        815
      ],
      "atk": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        9,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spa": [
        24,
        84,
        141,
        372,
        420,
        468,
        612
      ],
      "spd": [
        12,
        33,
        51,
        128,
        144,
        160,
        208
      ],
      "spe": [
        12,
        52,
        91,
        245,
        277,
        309,
        405
      ]
    },
    "moves": [
      {
        "id": 51,
        "name": "溶解液",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 19,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 0.1
          }
        ],
        "notes": "遊戲說明是 10% 降低對手特防１階段，但這組有常駐被動「在阿羅拉大家都是好朋友！」（降低階段變成２倍），所以直接編成降低２階段（比照 10019100000.js）；被動同時會提高成功率：照 PasioNavi ×10（見被動），10% 變 100%，由引擎的 statDropChanceMultiplier 處理。"
      },
      {
        "id": 8219,
        "name": "阿羅拉的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成阿羅拉鬥陣（特殊）。阿羅拉鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有阿羅拉標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "item",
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
            "cat": "spec",
            "n": 1
          },
          {
            "op": "circle",
            "key": "alola_spec",
            "name": "阿羅拉鬥陣（特殊）",
            "cat": "spec",
            "tag": "阿羅拉"
          }
        ],
        "notes": "阿羅拉鬥陣（特殊）的「減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依阿羅拉標籤數量計算（基本 10%，我方每有 1 對阿羅拉標籤拍組再 +10%，最多 40%；美月自己也算 1 對，所以只有她 1 對時是 +20%）。"
      },
      {
        "id": 6074,
        "name": "幽魂流星光束",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】自己的特攻未處於提高狀態時變成等待攻擊狀態。變成等待攻擊狀態時，會提高自己的特攻１階段。（未變成等待攻擊狀態時，無法提高特攻。）再次使用此招式時，將會解除等待攻擊狀態並且攻擊對手。在等待攻擊狀態時，無法做出其他行動。攻擊必定會命中。對手的特防降低得越多，威力就越大。當對手陷入中毒或劇毒狀態時，會降低對手的特防１階段。當我方場地為任一鬥陣時，會跳過等待攻擊狀態直接使出攻擊。",
        "group": "buddy",
        "type": "rock",
        "cat": "spec",
        "power": 210,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "poison"
            }
          }
        ],
        "requiresRaisedStat": "spa",
        "chargeUnless": "anyCircle",
        "onCharge": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 1
          }
        ],
        "powerByTargetDrops": [
          "spd"
        ],
        "targetDropBonus": {
          "perStage": 0.05,
          "cap": 0.3
        },
        "notes": "開放條件「自己的特攻處於提高狀態時」、封印條件「自己的特攻未處於提高狀態時」用 requiresRaisedStat spa（比照 10000400000.js）。沒有鬥陣時第一次使用進入等待攻擊狀態，再次使用才攻擊（引擎的 chargeUnless: anyCircle）；進入等待攻擊狀態時「提高自己的特攻１階段」用 onCharge（跳過等待直接攻擊時不提高）。「對手的特防降低得越多，威力就越大」遊戲資料沒有倍率數字，照 PoMaTools 的公式（使用者 2026-12-20 在 PoMaTools 核對；PasioNavi 沒有這招的數字）：對手特防每降低 1 階威力 +5%（−6 階 ×1.3，powerByTargetDrops + targetDropBonus）。「對手中毒或劇毒時降低對手特防１階段」因常駐被動「在阿羅拉大家都是好朋友！」變成２倍，直接編成 −２，條件以 targetStatusKind poison 判斷（劇毒也算）；是否中毒逐個對手判定。"
      },
      {
        "id": 11238,
        "name": "究極機會！",
        "desc": "提高自己的特攻４階段。提高自己的擊中要害率３階段。提高自己的下次特殊招式威力增強１階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "spec",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 51303,
      "name": "以可愛動作使出之毀天滅地巨岩墜",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "rock",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 99017901,
        "name": "在阿羅拉大家都是好朋友！",
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。當招式的追加效果降低對手的能力時，會讓能力降低的階段變成２倍。",
        "statDropChanceMultiplier": 10,
        "notes": "「降低階段變成２倍」已直接編在溶解液（51）的特防降低（−２）和幽魂流星光束（6074）的特防降低（−２）。「提高降低能力追加效果的成功率」遊戲資料沒有倍率；被動 ID 99017901 不是 2201FFRR 格式，PassiveSkillChild 也沒有這個被動，本專案的「等級＋1」約定推不出階級。照 PasioNavi（rank_change_success_rate_up n 9，原始機率 ×(1 + n)）編成 ×10：溶解液的特防降低 10% → 100%。PoMaTools 有提高機率的說明但沒有倍率，只有 PasioNavi 一個來源（2026-12-19 核對）。"
      },
      {
        "id": 17071509,
        "name": "毒屬性攻擊時賦予中毒９",
        "desc": "使出毒屬性的招式攻擊成功時，會讓對手陷入中毒狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "moveId": 51,
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "poison"
              }
            ]
          }
        ],
        "notes": "「使出毒屬性的招式攻擊成功時讓對手陷入中毒狀態」：這組只有溶解液（51）是毒屬性（幽魂流星光束與拍組招式都是岩石屬性），所以只掛在溶解液上；等級 9 沒有寫機率，編成 100%。"
      },
      {
        "id": 18050901,
        "name": "拍組招式瞄準要害１",
        "desc": "使出拍組招式攻擊時，容易擊中要害。",
        "critStage": [
          {
            "scope": "sync",
            "n": 1
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32018701,
      "name": "究極的邂逅",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。首次上場時，會讓我方場地變成阿羅拉鬥陣（特殊）。",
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
        },
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "restoreUse",
              "who": "self",
              "moveId": 11238,
              "n": 1
            }
          ]
        },
        {
          "on": "battleStart",
          "do": [
            {
              "op": "circle",
              "key": "alola_spec",
              "name": "阿羅拉鬥陣（特殊）",
              "cat": "spec",
              "tag": "阿羅拉"
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010301 首次拍組招式後計數加速１、16020601 首次拍組招式後訓練家招式次數回復１（這組只有究極機會！一個訓練家招式）、19053401 首次上場時場地變成阿羅拉鬥陣（特殊）。"
    },
    "grid": [
      {
        "cell": 1012380000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012380001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012380002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012380003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012380004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012380005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012380006,
        "x": 0, "y": 2, "z": -2,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1012380007,
        "x": 0, "y": 4, "z": -4,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "首次使出拍組招式時自己變成下次傷害防禦狀態：只影響我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1012380008,
        "x": -1, "y": 4, "z": -3,
        "name": "阿羅拉鬥陣（特殊）時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 19029303,
          "extends": [
            {
              "field": "circle",
              "key": "alola_spec",
              "sec": 30
            }
          ],
          "notes": "阿羅拉鬥陣（特殊）的持續時間延長 ３ × 10 秒 = 30 秒（沿用其他拍組檔的寫法）。"
        },
        "encoded": true,
        "desc": "我方場地變成阿羅拉鬥陣（特殊）的瞬間在場上時，會延長阿羅拉鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1012380009,
        "x": 0, "y": -2, "z": 2,
        "name": "鬥陣時招式計量槽加速２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12012402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ],
          "notes": "有鬥陣時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1012380010,
        "x": 0, "y": -4, "z": 4,
        "name": "招式後招式計量槽２↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18117209,
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1012380011,
        "x": 1, "y": -4, "z": 3,
        "name": "我方引發鬥陣時賦予特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17072609,
          "triggers": [
            {
              "on": "teamSetCircle",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「我方將我方場地變成任一鬥陣時」用 teamSetCircle（我方任一拍組，含自己，設定鬥陣時觸發）。"
        },
        "encoded": true,
        "desc": "當我方將我方場地變成任一鬥陣時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1012380012,
        "x": 1, "y": 1, "z": -2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012380013,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012380014,
        "x": 3, "y": 1, "z": -4,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1012380015,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012380016,
        "x": 2, "y": 2, "z": -4,
        "name": "溶解液：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 51,
        "value": 4
      },
      {
        "cell": 1012380017,
        "x": 3, "y": 2, "z": -5,
        "name": "溶解液：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 51,
        "value": 4
      },
      {
        "cell": 1012380018,
        "x": 1, "y": 3, "z": -4,
        "name": "溶解液：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 51,
        "value": 4
      },
      {
        "cell": 1012380019,
        "x": 2, "y": 3, "z": -5,
        "name": "溶解液：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 51,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 51,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012380020,
        "x": 3, "y": 3, "z": -6,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1012380021,
        "x": 1, "y": 4, "z": -5,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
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
        "cell": 1012380022,
        "x": 2, "y": 4, "z": -6,
        "name": "阿羅拉鬥陣（特殊）時拍組招式威力↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16018009,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "circle",
                "key": "alola_spec"
              }
            }
          ],
          "notes": "等級 9 → 拍組招式威力 +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。條件為我方場地是阿羅拉鬥陣（特殊）。"
        },
        "encoded": true,
        "desc": "當我方場地為阿羅拉鬥陣（特殊）時，會提高拍組招式的威力。"
      },
      {
        "cell": 1012380023,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012380024,
        "x": -2, "y": -1, "z": 3,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012380025,
        "x": -3, "y": -1, "z": 4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012380026,
        "x": -1, "y": -2, "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012380027,
        "x": -2, "y": -2, "z": 4,
        "name": "特攻下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1012380028,
        "x": -3, "y": -2, "z": 5,
        "name": "溶解液：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 51,
        "value": 4
      },
      {
        "cell": 1012380029,
        "x": -1, "y": -3, "z": 4,
        "name": "特攻+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1012380030,
        "x": -2, "y": -3, "z": 5,
        "name": "溶解液：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 51,
        "value": 4
      },
      {
        "cell": 1012380031,
        "x": -3, "y": -3, "z": 6,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1012380032,
        "x": -1, "y": -4, "z": 5,
        "name": "對手特防↓時拍組招式↑５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16018105,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatDown",
                "stat": "spd"
              }
            }
          ],
          "notes": "等級 5 → 拍組招式威力 +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。條件為目標對手的特防降低。"
        },
        "encoded": true,
        "desc": "當對手的特防降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1012380033,
        "x": -2, "y": -4, "z": 6,
        "name": "究極機會！：招式後特攻提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11238,
        "effect": {
          "id": 18044002,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11238,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1012380034,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012380035,
        "x": 3, "y": -2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012380036,
        "x": 2, "y": -2, "z": 0,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012380037,
        "x": 1, "y": -2, "z": 1,
        "name": "幽魂流星光束：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6074,
        "value": 2
      },
      {
        "cell": 1012380038,
        "x": 3, "y": -3, "z": 0,
        "name": "究極機會！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11238,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11238,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11238,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012380039,
        "x": 2, "y": -3, "z": 1,
        "name": "幽魂流星光束：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6074,
        "value": 2
      },
      {
        "cell": 1012380040,
        "x": 1, "y": -3, "z": 2,
        "name": "攻擊中毒中的對手時速度提升９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18106909,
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
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「中毒或劇毒」以 targetStatusKind poison 判斷（引擎把劇毒也算中毒）。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會提高自己的速度１階段。"
      },
      {
        "cell": 1012380041,
        "x": 3, "y": -4, "z": 1,
        "name": "攻擊中毒中的對手時賦予特殊增強(１)４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17067604,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "poison"
              },
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "遊戲說明為 50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。「中毒或劇毒」以 targetStatusKind poison 判斷。"
        },
        "encoded": true,
        "desc": "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，有５０％的機率會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1012380042,
        "x": 2, "y": -4, "z": 2,
        "name": "依速度升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012301,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "遊戲資料沒有倍率數字，沿用引擎對「依…升幅威力提升」既有的編碼：每提高 1 階速度，招式威力 +5%，最多 +30%（速度 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1012380043,
        "x": -2, "y": 1, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012380044,
        "x": -3, "y": 2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012380045,
        "x": -2, "y": 2, "z": 0,
        "name": "幽魂流星光束：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6074,
        "value": 2
      },
      {
        "cell": 1012380046,
        "x": -1, "y": 2, "z": -1,
        "name": "幽魂流星光束：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6074,
        "value": 2
      },
      {
        "cell": 1012380047,
        "x": -3, "y": 3, "z": 0,
        "name": "幽魂流星光束：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6074,
        "value": 2
      },
      {
        "cell": 1012380048,
        "x": -2, "y": 3, "z": -1,
        "name": "對手中毒傷害增加２",
        "energy": 7,
        "orbs": 84,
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
        "cell": 1012380049,
        "x": -1, "y": 3, "z": -2,
        "name": "溶解液：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 51,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 51,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012380050,
        "x": -3, "y": 4, "z": -1,
        "name": "等待中寶可夢招式及拍組招式傷害↓５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13021505,
          "notes": "等待出招狀態或等待攻擊狀態時減輕受到招式和拍組招式攻擊的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "在等待出招狀態或等待攻擊狀態時，會減輕受到招式或拍組招式攻擊時的傷害。"
      },
      {
        "cell": 1012380051,
        "x": -2, "y": 4, "z": -2,
        "name": "等待時賦予特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17072709,
          "triggers": [
            {
              "on": "charge",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「變成等待出招狀態或等待攻擊狀態時」用 on: 'charge'（引擎只有等待攻擊）。這組會進入等待攻擊的只有幽魂流星光束，這一階會被再次使用時的幽魂流星光束用掉；有鬥陣而跳過等待時不提高。"
        },
        "encoded": true,
        "desc": "變成等待出招狀態或等待攻擊狀態時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1012380052,
        "x": 0, "y": 3, "z": -3,
        "name": "以可愛動作使出之毀天滅地巨岩墜：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 51303,
        "value": 25
      },
      {
        "cell": 1012380053,
        "x": 0, "y": -3, "z": 3,
        "name": "以可愛動作使出之毀天滅地巨岩墜：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 51303,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 17011701,
        "name": "異常無效",
        "desc": "不會陷入異常狀態。",
        "key": "ex17011701",
        "immune": [
          "paralysis",
          "poison",
          "toxic",
          "burn",
          "sleep",
          "freeze"
        ],
        "notes": "美月（阿羅拉）專用潛能餅乾１（itemId 540000000059，PotentialLot 60075，單一選項 100%）。不會陷入異常狀態（麻痺、中毒、劇毒、灼傷、睡眠、冰凍）；對手的招式或被動造成這個效果時會擋下來。"
      },
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "ex13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000502，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "ex13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000502，PotentialLot 707004 三選一之一）。"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "ex17047302",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000502，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-08-02 核對 PoMaTools 的 _startDate（2024-08-02T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeS、EX 體系 tech（2024-08-02 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱依 lsd trainer_verbose_name「美月（阿羅拉）」（遊戲資料原為換行加全形括號）。虛吾伊德的屬性是岩石、弱點是地面。沒有極巨化、超級進化資料（MonsterVariation 沒有這隻）。",
      "超覺醒被動「究極的邂逅」（TrainerSpecialAwaking 32018701，2025-01-01 開放，超覺醒 5 解鎖）：首次拍組招式後計數加速１、首次拍組招式後訓練家招式（究極機會！）次數回復１、首次上場時場地變成阿羅拉鬥陣（特殊）。",
      "幽魂流星光束（6074）的等待攻擊狀態：沒有鬥陣時第一次使用進入等待攻擊（chargeUnless: anyCircle），再次使用才攻擊；進入等待攻擊時「提高自己的特攻１階段」用 onCharge，石盤「等待時賦予特殊增強(１)９」（等待時提高下次特殊招式威力增強１階段）用 on: 'charge'；跳過等待時兩者都不發生。",
      "被動「在阿羅拉大家都是好朋友！」：降低階段變成２倍已直接編在溶解液和幽魂流星光束；提高降低能力追加效果成功率：遊戲資料沒有倍率，被動 ID 也推不出階級，照 PasioNavi（n 9）×10，溶解液 10% → 100%（statDropChanceMultiplier）。",
      "鬥陣（阿羅拉鬥陣（特殊））相關：石盤「阿羅拉鬥陣（特殊）時拍組招式威力↑９」依通用規則編成拍組招式 +90%（條件為場上有 alola_spec 鬥陣）；「鬥陣時招式計量槽加速２」用引擎的 gaugeAccel（anyCircle）；「我方引發鬥陣時賦予特殊增強(１)９」用 teamSetCircle；「阿羅拉鬥陣（特殊）時間延長３」編成延長 30 秒。",
      "未編碼：石盤「首次拍組招式後下次傷害防禦」「等待中寶可夢招式及拍組招式傷害↓５」「沙暴無效」只影響我方受到的傷害或狀態；「對手中毒傷害增加２」引擎不模擬中毒的持續傷害。「解除妨害狀態」用引擎的 cureFirst 表示；「特攻下降無效」用 statImmune 表示。",
      "石盤有機率的效果（溶解液：招式後招式計量槽增加２ 30%、究極機會！：招式後招式次數回復２ 30%、攻擊中毒中的對手時賦予特殊增強(１)４ 50%）依「有機率的追加效果」設定（預設當作沒發生）；「招式後招式計量槽２↑９」「毒屬性攻擊時賦予中毒９」沒有寫機率，編成 100%。「攻擊中毒中的對手時…」以 targetStatusKind poison 判斷（引擎把劇毒也算中毒）。",
      "專屬幸運技能：美月（阿羅拉）專用潛能餅乾１（itemId 540000000059，PotentialLot 60075）為異常無效；塔專用潛能餅乾（itemId 540000000502，PotentialLot 707004）三選一為效果絕佳時威力提升５（+50%）、擊中要害時威力提升３（+30%）、首次上場時賦予物理／特殊增強２。沒有「天氣場地領域變化時」類的幸運技能。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
