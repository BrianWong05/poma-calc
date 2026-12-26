/* 白露（冠軍）＆畢力吉翁 — 來源：brybry 遊戲資料表（trainerId 10102900000，2026-12-13 取得，首次推出 2024-06-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10102900000",
    "releaseDate": "2024-06-02",
    "name": "白露（冠軍）＆畢力吉翁",
    "short": "白露",
    "mon": "畢力吉翁",
    "type": "fighting",
    "weak": "flying",
    "role": "strikeP",
    "rarity": 5,
    "category": "master",
    "exRole": "support",
    "tags": [
      "格鬥",
      "合眾",
      "冠軍",
      "眼鏡",
      "合眾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "格鬥",
        "type": "fighting",
        "atk": 30
      },
      {
        "tag": "合眾",
        "atk": 8
      },
      {
        "tag": "冠軍",
        "atk": 8
      },
      {
        "tag": "眼鏡",
        "atk": 9
      },
      {
        "tag": "合眾的冒險",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        110,
        189,
        264,
        561,
        625,
        689,
        881
      ],
      "atk": [
        13,
        76,
        136,
        378,
        430,
        482,
        638
      ],
      "def": [
        6,
        24,
        42,
        108,
        120,
        132,
        168
      ],
      "spa": [
        12,
        74,
        131,
        362,
        410,
        458,
        602
      ],
      "spd": [
        7,
        27,
        45,
        122,
        138,
        154,
        202
      ],
      "spe": [
        11,
        51,
        90,
        244,
        276,
        308,
        404
      ]
    },
    "moves": [
      {
        "id": 533,
        "name": "聖劍",
        "desc": "就算對手的能力處於提高狀態，也不影響此攻擊的威力。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 90,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "ignoreRaisedDefense": true
      },
      {
        "id": 8214,
        "name": "合眾的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成合眾鬥陣（防禦）。合眾鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "cat": "phys",
            "n": 1
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 1
          },
          {
            "op": "circle",
            "key": "unova_def",
            "name": "合眾鬥陣（防禦）",
            "cat": "def",
            "tag": "合眾"
          }
        ],
        "notes": "合眾鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依合眾標籤數量計算（基本 5%，我方每有 1 對合眾標籤拍組再 +5%，最多 20%）。"
      },
      {
        "id": 6063,
        "name": "白光・聖劍",
        "desc": "【開放條件】我方場地變成合眾鬥陣（防禦）時【封印條件】我方場地的合眾鬥陣（防禦）被解除時攻擊必定會命中。就算對手的能力處於提高狀態，也不影響此攻擊的威力。降低對手的攻擊和特攻３階段。降低對手的格鬥屬性抵抗２階段。",
        "ignoreRaisedDefense": true,
        "group": "buddy",
        "type": "fighting",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 3,
        "uses": 1,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -3
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -3
          },
          {
            "op": "rebuff",
            "who": "target",
            "type": "fighting",
            "n": -2
          }
        ],
        "requires": {
          "k": "circle",
          "key": "unova_def"
        },
        "requiresLabel": "需要合眾鬥陣（防禦）",
        "notes": "開放條件「我方場地變成合眾鬥陣（防禦）時」、封印條件「我方場地的合眾鬥陣（防禦）被解除時」以「需要合眾鬥陣（防禦）」表示：場上有這個鬥陣才能使出。"
      },
      {
        "id": 11029,
        "name": "邁向榮耀的一步",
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
      "id": 104300,
      "name": "朝新的道路踏出第一步之聖劍",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fighting",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 28010401,
        "name": "合眾的先驅",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "合眾",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 99017001,
        "name": "保護夥伴的決心",
        "desc": "首次上場時，會讓我方場地變成合眾鬥陣（防禦）。當我方場地為合眾鬥陣（防禦）時，會提高我方全體拍組的招式和拍組招式的威力。當我方場地為合眾鬥陣（防禦）且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "cond": {
              "k": "circle",
              "key": "unova_def"
            }
          }
        ],
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "circle",
                "key": "unova_def",
                "name": "合眾鬥陣（防禦）",
                "cat": "def",
                "tag": "合眾"
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "if": {
              "k": "circle",
              "key": "unova_def"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「提高我方全體拍組的招式和拍組招式的威力」：依官方效果資料 99017001，兩種都是 +20%，條件為我方場地是合眾鬥陣（防禦）。"
      },
      {
        "id": 99017101,
        "name": "博士助手的觀察結果",
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的速度和閃避率１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "eva",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 99010501,
        "name": "傷害貫通攻擊",
        "desc": "攻擊時將會發揮下列所有效果。無視對手可減輕傷害的被動技能。無視對手可避免被攻擊擊中要害的被動技能。無視對手的挺住狀態。",
        "ignoreFoePassiveDR": true,
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR 表示：引擎裡對手的減傷被動只有道館夏伯第 3 輪起的「晴天時攻擊招式威力↓５」，這組拍組的寶可夢招式不受它影響。對手場地的減輕物理／特殊傷害是場地效果、不是被動，照算。無視對手避免要害的被動和挺住的部分不用編碼：第 5 次道館的對手都沒有這兩種。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1010290000,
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
        "cell": 1010290001,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010290002,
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
        "cell": 1010290003,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010290004,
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
        "cell": 1010290005,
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
        "cell": 1010290006,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010290007,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010290008,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010290009,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010290010,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "聖劍：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 533,
        "value": 3
      },
      {
        "cell": 1010290011,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "聖劍：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 533,
        "value": 3
      },
      {
        "cell": 1010290012,
        "x": 1,
        "y": 3,
        "z": -4,
        "name": "聖劍：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 533,
        "value": 3
      },
      {
        "cell": 1010290013,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "依攻擊升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13013401,
          "power": [
            {
              "scope": "move",
              "perStage": 0.05,
              "stat": "atk",
              "cap": 0.3,
              "value": 0
            }
          ],
          "notes": "每提高 1 階攻擊，招式威力 +5%，最多 +30%（攻擊 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1010290014,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "對手失敗時ＨＰ回復３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11010303,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "self",
                  "percent": 20,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，有４０％的機率會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      },
      {
        "cell": 1010290015,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "攻擊時防禦下降２階段９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18100509,
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "cell": 1010290016,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "攻擊時賦予畏縮４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17041304,
          "triggers": [
            {
              "on": "afterAttackHit",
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
          "notes": "等級 4 → ５０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1010290017,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010290018,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010290019,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010290020,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010290021,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "白光・聖劍：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6063,
        "value": 3
      },
      {
        "cell": 1010290022,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "白光・聖劍：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6063,
        "value": 3
      },
      {
        "cell": 1010290023,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "白光・聖劍：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6063,
        "value": 3
      },
      {
        "cell": 1010290024,
        "x": -2,
        "y": -3,
        "z": 5,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1010290025,
        "x": -3,
        "y": -3,
        "z": 6,
        "name": "邁向榮耀的一步：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11029,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11029,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11029,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式「邁向榮耀的一步」上，依規則用 afterTrainer 加 moveId。等級 2 → ３０％ 機率。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010290026,
        "x": -1,
        "y": -4,
        "z": 5,
        "name": "邁向榮耀的一步：招式後攻擊提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 11029,
        "effect": {
          "id": 18045302,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11029,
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
          "notes": "這格掛在訓練家招式「邁向榮耀的一步」上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1010290027,
        "x": -2,
        "y": -4,
        "z": 6,
        "name": "首次拍組招式後訓練家招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16020601,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 11029,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 8214,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      },
      {
        "cell": 1010290028,
        "x": 2,
        "y": -1,
        "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010290029,
        "x": 3,
        "y": -2,
        "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010290030,
        "x": 2,
        "y": -2,
        "z": 0,
        "name": "白光・聖劍：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6063,
        "value": 3
      },
      {
        "cell": 1010290031,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "白光・聖劍：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6063,
        "value": 3
      },
      {
        "cell": 1010290032,
        "x": 3,
        "y": -3,
        "z": 0,
        "name": "鬥陣時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "回復自己的ＨＰ不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1010290033,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "閃避率提升時拍組招式威力提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16016103,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "eva"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當自己的閃避率提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1010290034,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "鬥陣時招式計量槽加速２",
        "energy": 8,
        "orbs": 96,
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
          "notes": "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1010290035,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "合眾鬥陣（防禦）時間延長５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19028505,
          "extends": [
            {
              "field": "circle",
              "key": "unova_def",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成合眾鬥陣（防禦）的瞬間在場上時，會延長合眾鬥陣（防禦）的持續時間。"
      },
      {
        "cell": 1010290036,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "鬥陣時攻擊時攻擊特攻下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18115509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "anyCircle",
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
        "desc": "當我方場地為任一鬥陣且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1010290037,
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
        "cell": 1010290038,
        "x": -3,
        "y": 2,
        "z": 1,
        "name": "攻擊下降無效",
        "energy": 5,
        "orbs": 60,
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
        "cell": 1010290039,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "聖劍：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 533,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 533,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → ４０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010290040,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "聖劍：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 533,
        "value": 3
      },
      {
        "cell": 1010290041,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "聖劍：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 533,
        "value": 3
      },
      {
        "cell": 1010290042,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1010290043,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1010290044,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "鬥陣時攻擊時賦予物理增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17071209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "anyCircle",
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
        "desc": "當我方場地為任一鬥陣且使出招式攻擊成功時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1010290045,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "合眾鬥陣（防禦）時拍組招式威力↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16017609,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "circle",
                "key": "unova_def"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為合眾鬥陣（防禦）時，會提高拍組招式的威力。"
      },
      {
        "cell": 1010290046,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "朝新的道路踏出第一步之聖劍：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 104300,
        "value": 25
      },
      {
        "cell": 1010290047,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "朝新的道路踏出第一步之聖劍：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 104300,
        "value": 25
      },
      {
        "cell": 1010290048,
        "x": 0,
        "y": 2,
        "z": -2,
        "name": "首次上場時計數加速３",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 15010103,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "syncCd",
                  "n": -3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，發動拍組招式所需的行動數會減少３次。"
      },
      {
        "cell": 1010290049,
        "x": 0,
        "y": -2,
        "z": 2,
        "name": "鬥陣時攻擊時賦予物理增強(１)Ｇ９",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17095509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": "anyCircle",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣且使出招式攻擊成功時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16017604,
        "name": "合眾鬥陣（防禦）時拍組招式威力↑４",
        "desc": "當我方場地為合眾鬥陣（防禦）時，會提高拍組招式的威力。",
        "key": "arcLucky16017604",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "circle",
              "key": "unova_def"
            }
          }
        ]
      },
      {
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "key": "arcLucky13010405",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "arcLucky13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ]
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "arcLucky17047302",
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
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。",
      "體系 攻擊型（物理）／EX體系 輔助型（Trainer.role 0、PoMaTools meta.exRole 2）。拍組分類 master（Trainer 表 exclusivity 2，出現在 MasterFair 精選搜尋；PoMaTools meta.exclusivity 999）。首次推出日期 2024-06-02 取自 PoMaTools 的 _startDate（1717308000000），資料版本 brybry 遊戲資料表。",
      "合眾的團結／合眾的先驅：「減輕我方全體拍組受到攻擊時的傷害」不影響輸出，未模擬。",
      "保護夥伴的決心：「當我方場地為合眾鬥陣（防禦）時，提高我方全體拍組的招式和拍組招式的威力」依官方效果資料 99017001，兩種都是 +20%。",
      "「傷害貫通攻擊」用 ignoreFoePassiveDR：不受道館夏伯「晴天時攻擊招式威力↓５」影響；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。",
      "「在訓練家使出招式時」類石盤依自己的訓練家招式（afterTrainer）解讀，和同名被動技能的既有拍組一致。",
      "鬥陣時ＨＰ回復不影響輸出，石盤保留原始說明但未編碼。",
      "拍組招式「朝新的道路踏出第一步之聖劍」沒有追加效果；這組拍組沒有超覺醒被動技能（TrainerSpecialAwaking 沒有資料）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
