/* 美極套裝N＆酋雷姆 — 來源：brybry 2.75 遊戲資料表（trainerId 10089100000，初登場 v2.26.0） */
(function (root) {
  const PAIR = {
    "id": "10089100000",
    "releaseDate": "2022-11-14",
    "name": "美極套裝N＆酋雷姆",
    "short": "美極套裝N",
    "mon": "酋雷姆",
    "type": "ice",
    "weak": "fairy",
    "role": "tech",
    "rarity": 5,
    "exRole": "strikeP",
    "tags": [
      "冰",
      "合眾",
      "勁敵",
      "美極套裝",
      "合眾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "hp": 24,
        "atk": 24,
        "type": "ice"
      },
      {
        "tag": "合眾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "美極套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "合眾的冒險",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        108,
        183,
        255,
        541,
        601,
        661,
        841
      ],
      "atk": [
        18,
        81,
        141,
        383,
        435,
        487,
        643
      ],
      "def": [
        15,
        38,
        59,
        147,
        163,
        179,
        227
      ],
      "spa": [
        16,
        71,
        122,
        331,
        375,
        419,
        551
      ],
      "spd": [
        15,
        38,
        59,
        147,
        163,
        179,
        227
      ],
      "spe": [
        14,
        58,
        100,
        265,
        301,
        337,
        445
      ]
    },
    "moves": [
      {
        "id": 553,
        "name": "冰凍伏特",
        "desc": "變成等待攻擊狀態。再次使用此招式時，將會解除等待攻擊狀態並且攻擊對手。有３０％的機率會讓對手陷入麻痺狀態。在等待攻擊狀態時，無法做出其他行動。",
        "group": "move",
        "type": "ice",
        "cat": "phys",
        "power": 300,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "charges": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.3
          }
        ],
        "notes": "「變成等待攻擊狀態。再次使用此招式時，將會解除等待攻擊狀態並且攻擊對手」：沒有跳過等待的條件，用 charges: true（第一次使用進入等待攻擊，計量槽這時消耗；再次使用才攻擊，不耗計量槽）。和其他等待攻擊招式一樣，等待的那一次不減拍組倒數、不觸發「招式後」的效果，但禁止替換和混亂照樣扣一次，遊戲裡是否也這樣未確認。"
      },
      {
        "id": 58,
        "name": "冰凍光束",
        "desc": "有１０％的機率會讓對手陷入冰凍狀態。",
        "group": "move",
        "type": "ice",
        "cat": "spec",
        "power": 46,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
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
        "id": 6004,
        "name": "共鳴戰吼",
        "desc": "【開放條件】變成等待攻擊狀態時【封印條件】使出此招式時招式必定會命中。降低對手全體拍組的攻擊、特攻和速度２階段。讓自己變成下次效果絕佳威力提升狀態。讓自己變成下次計量槽消耗０狀態。提高自己的下次物理招式威力增強１階段。",
        "group": "buddy",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "oppAll",
        "lockedUntilOwnMove": 553,
        "requiresLabel": "變成等待攻擊狀態時",
        "onUse": [
          {
            "op": "seNext",
            "who": "self"
          },
          {
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "self"
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "opps",
            "stat": "atk",
            "n": -2
          },
          {
            "op": "stat",
            "who": "opps",
            "stat": "spa",
            "n": -2
          },
          {
            "op": "stat",
            "who": "opps",
            "stat": "spe",
            "n": -2
          }
        ],
        "notes": "開放條件「變成等待攻擊狀態時」、封印條件「使出此招式時」以 lockedUntilOwnMove: 553（冰凍伏特）表示：等待攻擊時無法做出其他行動，所以最快也要等冰凍伏特打完才能使出；引擎在冰凍伏特再次使用、攻擊之後才開放這招；等待期間無法做出其他行動，所以結果相同。"
      },
      {
        "id": 10891,
        "name": "我的公式！",
        "desc": "提高自己的攻擊和特攻４階段。提高自己的擊中要害率３階段。",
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
            "stat": "atk",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 91000,
      "name": "改變世界的耀眼信念之冰凍伏特",
      "desc": "對手的攻擊降低得越多，威力就越大。",
      "group": "sync",
      "type": "ice",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "atk"
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 99010501,
        "name": "傷害貫通攻擊",
        "desc": "攻擊時將會發揮下列所有效果。無視對手可減輕傷害的被動技能。無視對手可避免被攻擊擊中要害的被動技能。無視對手的挺住狀態。",
        "ignoreFoePassiveDR": true,
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR 表示：引擎裡對手的減傷被動只有道館夏伯第 3 輪起的「晴天時攻擊招式威力↓５」，這組拍組的寶可夢招式不受它影響。對手場地的減輕物理／特殊傷害是場地效果、不是被動，照算。對手避免被擊中要害的被動、挺住狀態引擎不模擬，這兩部分未編碼。"
      },
      {
        "id": 15012309,
        "name": "等待攻擊時計數加速２次９",
        "desc": "當使出會變成等待出招狀態或等待攻擊狀態的招式且攻擊成功時，會讓發動拍組招式所需的行動數減少２次。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "moveId": 553,
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          }
        ],
        "notes": "「當使出會變成等待出招狀態或等待攻擊狀態的招式且攻擊成功時」：這組會進入等待攻擊的只有冰凍伏特（553），在再次使用、攻擊成功時觸發（afterAttackHit）。"
      },
      {
        "id": 22010101,
        "name": "異常機率提升１",
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 2,
        "statusFamily": "abnormal",
        "notes": "異常機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：冰凍伏特的麻痺 30% → 60%、冰凍光束的冰凍 10% → 20%。依「有機率的追加效果」設定。"
      }
    ],
    "saPassive": {
      "id": 32015401,
      "name": "改變世界的公式",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少３次。當攻擊對象陷入異常狀態時，會提高我方全體拍組的招式的威力。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "syncCd",
              "n": -3
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "targetAilment"
          }
        }
      ],
      "notes": "PassiveSkillChild：13081902 對手異常時威力提升Ｇ２（+20%）。威力依通用規則：等級 × 10%，遊戲資料沒有倍率數字。"
    },
    "grid": [
      {
        "cell": 1008910000,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1008910001,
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
        "cell": 1008910002,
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
        "cell": 1008910003,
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
        "cell": 1008910004,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1008910005,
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
        "cell": 1008910006,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1008910007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "等待時賦予物理增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "charge",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「變成等待出招狀態或等待攻擊狀態時」用 on: 'charge'（引擎只有等待攻擊）。這組會進入等待攻擊的只有冰凍伏特，這一階會被再次使用時的冰凍伏特用掉。"
        },
        "encoded": true,
        "desc": "變成等待出招狀態或等待攻擊狀態時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1008910008,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "拍組招式瞄準要害１",
        "effect": {
          "critStage": [
            {
              "scope": "sync",
              "n": 1
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1008910009,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1008910010,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "寶可夢出招後速度↑Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1008910011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "等待中寶可夢招式及拍組招式傷害↓５",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在等待出招狀態或等待攻擊狀態時，會減輕受到招式或拍組招式攻擊時的傷害。"
      },
      {
        "cell": 1008910012,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1008910013,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "passive",
        "name": "冰雹無效",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1008910014,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1008910015,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 553,
        "value": 2,
        "name": "冰凍伏特：威力+2"
      },
      {
        "cell": 1008910016,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 553,
        "value": 2,
        "name": "冰凍伏特：威力+2"
      },
      {
        "cell": 1008910017,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時命中率提升１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的命中率１階段。"
      },
      {
        "cell": 1008910018,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 553,
        "value": 2,
        "name": "冰凍伏特：威力+2"
      },
      {
        "cell": 1008910019,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 553,
        "kind": "passive",
        "name": "冰凍伏特：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 553,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1008910020,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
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
        "cell": 1008910021,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1008910022,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手特攻下降時拍組招式威力提升６",
        "effect": {
          "power": [{ "scope": "sync", "value": 0.6, "cond": { "k": "targetStatDown", "stat": "spa" } }]
        },
        "encoded": true,
        "desc": "當對手的特攻降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1008910023,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1008910024,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 553,
        "value": 5,
        "name": "冰凍伏特：命中率+5"
      },
      {
        "cell": 1008910025,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 553,
        "value": 2,
        "name": "冰凍伏特：威力+2"
      },
      {
        "cell": 1008910026,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 553,
        "value": 2,
        "name": "冰凍伏特：威力+2"
      },
      {
        "cell": 1008910027,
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
        "cell": 1008910028,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "冰雹時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為冰雹時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1008910029,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "冰雹時全種類下降無效",
        "effect": {
          "statImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
          "immuneIf": { "k": "weather", "key": "hail" }
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，所有的能力都不會降低。"
      },
      {
        "cell": 1008910030,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "冰雹時招式計量槽加速３",
        "effect": {
          "gaugeAccel": [
            {
              "n": 3,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1008910031,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "必中化",
        "effect": {
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1008910032,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "攻擊下降無效",
        "effect": {
          "statImmune": [
            "atk"
          ]
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1008910033,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1008910034,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 58,
        "value": 4,
        "name": "冰凍光束：威力+4"
      },
      {
        "cell": 1008910035,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 58,
        "value": 4,
        "name": "冰凍光束：威力+4"
      },
      {
        "cell": 1008910036,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1008910037,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "moveId": 10891,
        "kind": "passive",
        "name": "我的公式！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10891,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10891,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1008910038,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 3,
        "moveId": 10891,
        "kind": "passive",
        "name": "我的公式！：招式後攻擊提升２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10891,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1008910039,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "moveId": 10891,
        "kind": "passive",
        "name": "我的公式！：招式後特攻提升２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10891,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1008910040,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後下次傷害防禦",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1008910041,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1008910042,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1008910043,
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
        "cell": 1008910044,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "冰凍無效",
        "effect": {
          "immune": [
            "freeze"
          ]
        },
        "encoded": true,
        "desc": "不會陷入冰凍狀態。"
      },
      {
        "cell": 1008910045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 58,
        "value": 4,
        "name": "冰凍光束：威力+4"
      },
      {
        "cell": 1008910046,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1008910047,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 58,
        "value": 4,
        "name": "冰凍光束：威力+4"
      },
      {
        "cell": 1008910048,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "moveId": 58,
        "kind": "passive",
        "name": "冰凍光束：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 58,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1008910049,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 58,
        "kind": "passive",
        "name": "冰凍光束：效果絕佳時威力提升９",
        "effect": {
          "power": [{ "scope": "move", "value": 0.9, "cond": "superEffective", "moveId": 58 }]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1008910050,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "異常機率提升２",
        "effect": {
          "statusChanceMultiplier": 3,
          "statusFamily": "abnormal",
          "notes": "異常機率提升２：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（２階 ×３），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：冰凍伏特的麻痺 30% → 90%、冰凍光束的冰凍 10% → 30%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1008910051,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手異常時拍組招式威力提升６",
        "effect": {
          "power": [{ "scope": "sync", "value": 0.6, "cond": "targetAilment" }]
        },
        "encoded": true,
        "desc": "當對手陷入異常狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1008910052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 91000,
        "value": 25,
        "name": "改變世界的耀眼信念之冰凍伏特：威力+25"
      },
      {
        "cell": 1008910053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 91000,
        "value": 25,
        "name": "改變世界的耀眼信念之冰凍伏特：威力+25"
      }
    ],
    "luckyExclusive": [
      {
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。",
        "key": "arcLucky16010305"
      },
      {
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
        "key": "arcLucky17085605"
      },
      {
        "id": 16011004,
        "name": "對手麻痺時拍組招式↑４",
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "targetStatusKind",
              "kind": "paralysis"
            }
          }
        ],
        "key": "arcLucky16011004"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ],
    "category": "pokefair"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
