/* 小勝＆轟擂金剛猩 — 來源：brybry 遊戲資料表（trainerId 10242000000，2026-12-14 取得，首次推出 2022-10-07）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10242000000",
    "releaseDate": "2022-10-07",
    "name": "小勝＆轟擂金剛猩",
    "short": "小勝",
    "mon": "轟擂金剛猩",
    "type": "grass",
    "weak": "fire",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "草",
      "伽勒爾",
      "主角",
      "伽勒爾的冒險"
    ],
    "themeSkills": [
      {"tag": "草", "type": "grass", "atk": 30},
      {"tag": "伽勒爾", "atk": 8},
      {"tag": "主角", "atk": 8},
      {"tag": "伽勒爾的冒險", "atk": 9}
    ],
    "stats": {
      "hp": [
        95,
        170,
        242,
        528,
        588,
        648,
        828
      ],
      "atk": [
        19,
        68,
        113,
        300,
        340,
        380,
        500
      ],
      "def": [
        13,
        33,
        51,
        128,
        144,
        160,
        208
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
        12,
        29,
        44,
        110,
        122,
        134,
        170
      ],
      "spe": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ]
    },
    "moves": [
      {
        "id": 778,
        "name": "鼓擊",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 160,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          }
        ]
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
        "id": 629,
        "name": "十萬馬力",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 106,
        "acc": 95,
        "gauge": 3,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 12420,
        "name": "進攻時機！",
        "desc": "提高自己的攻擊６階段。讓自己變成下次計量槽消耗０狀態。提高自己的下次物理招式威力增強１階段。",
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
            "n": 6
          },
          {
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 93100,
      "name": "熟慮戰術之草之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7045,
      "name": "超極巨狂擂亂打",
      "desc": "無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。",
      "ignoreFoePassiveDR": true,
      "group": "max",
      "type": "grass",
      "cat": "phys",
      "power": 450,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「超極巨狂擂亂打」（草、物理，7045，威力 450）、moveDynamax3Id 是「極巨大地」（地面、物理，7011，威力 400，提高我方全體特防２階段）。max 取第 1 招位置、和拍組同屬性的超極巨招式，極巨大地在 otherMax，石盤「極巨大地：威力+100」套用在它上面。「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（極巨化招式本來就不受道館夏伯「晴天時攻擊招式威力↓５」影響，目前沒有作用，只為資料一致）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。"
    },
    "otherMax": [
      {
        "id": 7011,
        "name": "極巨大地",
        "desc": "提高我方全體拍組的特防２階段。",
        "group": "max",
        "type": "ground",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 99010501,
        "name": "傷害貫通攻擊",
        "desc": "攻擊時將會發揮下列所有效果。無視對手可減輕傷害的被動技能。無視對手可避免被攻擊擊中要害的被動技能。無視對手的挺住狀態。",
        "ignoreFoePassiveDR": true,
        "notes": "「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR 表示：引擎裡對手的減傷被動只有道館夏伯第 3 輪起的「晴天時攻擊招式威力↓５」，這組拍組的寶可夢招式不受它影響。對手場地的減輕物理／特殊傷害是場地效果、不是被動，照算。對手避免被擊中要害的被動、挺住狀態引擎不模擬，這兩部分未編碼。"
      },
      {
        "id": 13017403,
        "name": "對手速度下降時威力提升３",
        "desc": "當對手的速度降低時，會提高自己的招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.3,
            "cond": {
              "k": "targetStatDown",
              "stat": "spe"
            }
          }
        ],
        "notes": "對手速度降低時招式威力 +30%（每階 10%，等級 3 → +30%，通用規則等級 × 10%）。"
      },
      {
        "id": 23011401,
        "name": "拍組極巨化招式全體化",
        "desc": "拍組極巨化招式的攻擊對象會變成全體。受到此被動技能效果影響的拍組極巨化招式的攻擊，即使對象為複數，威力也不會降低。",
        "maxTargetsAll": true,
        "maxHitsAllNoSpread": true
      }
    ],
    "saPassive": {
      "id": 32010101,
      "name": "敲響林間的平靜",
      "desc": "當自己的攻擊提高時，會提高拍組極巨化招式的威力。首次上場時，會將場地變成青草場地。當使出「超極巨狂擂亂打」後，會將場地變成青草場地。",
      "power": [
        {
          "scope": "max",
          "value": 0.5,
          "cond": {
            "k": "selfStatUp",
            "stat": "atk"
          }
        }
      ],
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "terrain",
              "type": "grass",
              "ex": false
            }
          ]
        },
        {
          "on": "afterMax",
          "moveId": 7045,
          "do": [
            {
              "op": "terrain",
              "type": "grass",
              "ex": false
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：16015405 攻擊提升時拍組極巨化招式威力提升５（攻擊提高時拍組極巨化招式威力 +50%，等級 5 × 10%，通用規則；遊戲資料沒有倍率數字）、19029801 首次上場時變成青草場地、19029901 超極巨狂擂亂打後變成青草場地（afterMax 加 moveId 7045，選極巨大地時不發動）。"
    },
    "grid": [
      {
        "cell": 1024200000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024200001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024200002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024200003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024200004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024200005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024200006,
        "x": 0, "y": 2, "z": -2,
        "name": "效果絕佳時威力提升１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13010401,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1024200007,
        "x": 0, "y": 4, "z": -4,
        "name": "拍組極巨化招式後速度下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18095502,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spe",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會降低對手全體拍組的速度２階段。"
      },
      {
        "cell": 1024200008,
        "x": -1, "y": 4, "z": -3,
        "name": "拍組極巨化招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17044501,
          "notes": "使出拍組極巨化招式後變成下次傷害防禦狀態：只影響我方受到的傷害，引擎不模擬，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組極巨化招式後，會讓自己變成下次傷害防禦狀態。（在下次傷害防禦狀態時，會讓受到的攻擊的傷害變成０，　讓拍組招式等部分攻擊的傷害減半。發揮效果後，便會解除此狀態。）"
      },
      {
        "cell": 1024200009,
        "x": 0, "y": -2, "z": 2,
        "name": "攻擊時速度下降２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18049702,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有３０％的機率會降低對手的速度１階段。"
      },
      {
        "cell": 1024200010,
        "x": 0, "y": -4, "z": 4,
        "name": "攻擊時攻擊下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18048309,
          "triggers": [
            {
              "on": "afterAttackHit",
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
          "notes": "對手的攻擊不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1024200011,
        "x": 1, "y": -4, "z": 3,
        "name": "十萬馬力：招式後下次不消耗計量槽９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 629,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 629,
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
        "cell": 1024200012,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024200013,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024200014,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024200015,
        "x": 1, "y": 2, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024200016,
        "x": 2, "y": 2, "z": -4,
        "name": "鼓擊：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 778,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 778,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024200017,
        "x": 3, "y": 2, "z": -5,
        "name": "鼓擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 778,
        "value": 2
      },
      {
        "cell": 1024200018,
        "x": 1, "y": 3, "z": -4,
        "name": "鼓擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 778,
        "value": 2
      },
      {
        "cell": 1024200019,
        "x": 2, "y": 3, "z": -5,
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
        "cell": 1024200020,
        "x": 3, "y": 3, "z": -6,
        "name": "特防+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1024200021,
        "x": 1, "y": 4, "z": -5,
        "name": "依對手速度降幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013201,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013201）：對手速度每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1024200022,
        "x": 2, "y": 4, "z": -6,
        "name": "寶可夢出招後下次不消耗計量槽２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17044102,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有３０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1024200023,
        "x": -1, "y": -1, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024200024,
        "x": -2, "y": -1, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024200025,
        "x": -3, "y": -1, "z": 4,
        "name": "十萬馬力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 629,
        "value": 3
      },
      {
        "cell": 1024200026,
        "x": -1, "y": -2, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024200027,
        "x": -2, "y": -2, "z": 4,
        "name": "十萬馬力：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 629,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 629,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024200028,
        "x": -3, "y": -2, "z": 5,
        "name": "十萬馬力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 629,
        "value": 3
      },
      {
        "cell": 1024200029,
        "x": -1, "y": -3, "z": 4,
        "name": "十萬馬力：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 629,
        "value": 3
      },
      {
        "cell": 1024200030,
        "x": -2, "y": -3, "z": 5,
        "name": "十萬馬力：命中率+5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 629,
        "value": 5
      },
      {
        "cell": 1024200031,
        "x": -3, "y": -3, "z": 6,
        "name": "首次危機時下次效果絕佳威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17044901,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時， 會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1024200032,
        "x": -1, "y": -4, "z": 5,
        "name": "拍組招式後招式計量槽增加６",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12020206,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "gauge",
                  "n": 6
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己增加６條招式計量槽。"
      },
      {
        "cell": 1024200033,
        "x": -2, "y": -4, "z": 6,
        "name": "極巨大地：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7011,
        "value": 100
      },
      {
        "cell": 1024200034,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024200035,
        "x": 3, "y": -2, "z": -1,
        "name": "十萬馬力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 629,
        "value": 3
      },
      {
        "cell": 1024200036,
        "x": 2, "y": -2, "z": 0,
        "name": "十萬馬力：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 629,
        "value": 3
      },
      {
        "cell": 1024200037,
        "x": 1, "y": -2, "z": 1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1024200038,
        "x": 3, "y": -3, "z": 0,
        "name": "進攻時機！：招式後要害率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12420,
        "effect": {
          "id": 18094401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12420,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1024200039,
        "x": 2, "y": -3, "z": 1,
        "name": "進攻時機！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12420,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12420,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12420,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024200040,
        "x": 1, "y": -3, "z": 2,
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
        "cell": 1024200041,
        "x": 3, "y": -4, "z": 1,
        "name": "依對手速度降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011301,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "target": "enemy"
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16011301），對手速度 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024200042,
        "x": 2, "y": -4, "z": 2,
        "name": "拍組招式後賦予物理增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17046609,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1024200043,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024200044,
        "x": -3, "y": 2, "z": 1,
        "name": "鼓擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 778,
        "value": 2
      },
      {
        "cell": 1024200045,
        "x": -2, "y": 2, "z": 0,
        "name": "鼓擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 778,
        "value": 2
      },
      {
        "cell": 1024200046,
        "x": -1, "y": 2, "z": -1,
        "name": "鼓擊：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 778,
        "value": 2
      },
      {
        "cell": 1024200047,
        "x": -3, "y": 3, "z": 0,
        "name": "要害攻擊＋：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 13060202,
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
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024200048,
        "x": -2, "y": 3, "z": -1,
        "name": "青草場地時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17048901,
          "notes": "青草場地時每次行動後回復 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為青草場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1024200049,
        "x": -1, "y": 3, "z": -2,
        "name": "青草場地時招式計量槽加速２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12011602,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ],
          "notes": "青草場地時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25% 的既有算法，不是遊戲資料裡的百分比）。"
        },
        "encoded": true,
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1024200050,
        "x": -3, "y": 4, "z": -1,
        "name": "拍組極巨化招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15011701,
          "triggers": [
            {
              "on": "afterMax",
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
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024200051,
        "x": -2, "y": 4, "z": -2,
        "name": "超極巨狂擂亂打：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7045,
        "value": 100
      },
      {
        "cell": 1024200052,
        "x": 0, "y": 3, "z": -3,
        "name": "熟慮戰術之草之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 93100,
        "value": 25
      },
      {
        "cell": 1024200053,
        "x": 0, "y": -3, "z": 3,
        "name": "熟慮戰術之草之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 93100,
        "value": 25
      }
    ],
    "luckyExclusive": [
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
        "notes": "塔專用潛能餅乾（itemId 540000000379，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000379，PotentialLot 707004 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000379，PotentialLot 707004 三選一之一）。"
      },
      {
        "id": 99048701,
        "name": "高超的打鼓技巧",
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。使出拍組招式或拍組極巨化招式後，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "key": "ex99048701",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              }
            ]
          },
          {
            "on": "afterMax",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：15011702 拍組極巨化招式後計數加速２、17062509 拍組招式及拍組極巨化招式後賦予物理增強(１)Ｇ９（使出拍組招式或拍組極巨化招式後，我方全體下次物理招式威力增強 +1）。專屬幸運技能（itemId 541000000015，PotentialLot 808015，單一技能）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2022-10-07 核對 PoMaTools 的 _startDate（2022-10-07T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeP、EX 體系 sprint（2025-05-12 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式取「超極巨狂擂亂打」（moveDynamax1Id 7045，威力 450）；另一招「極巨大地」（moveDynamax3Id 7011，我方全體特防 +2）在 otherMax。引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。",
      "超覺醒被動「敲響林間的平靜」（TrainerSpecialAwaking 32010101，超覺醒 5 解鎖）：攻擊提高時拍組極巨化招式威力 +50%（估算，等級 5 × 10%）、首次上場時變成青草場地、使出超極巨狂擂亂打後變成青草場地。",
      "被動「拍組極巨化招式全體化」編成 maxTargetsAll、maxHitsAllNoSpread（極巨化招式打對手全體且不降威力）；「傷害貫通攻擊」用 ignoreFoePassiveDR：不受道館夏伯「晴天時攻擊招式威力↓５」影響；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。",
      "「依對手速度降幅威力提升」依官方效果資料 13013201，招式每階 +5%、最多 +30%。「對手速度下降時威力提升３」遊戲資料沒有倍率數字，沿用引擎既有的估算：+30%（等級 3 × 10%）。「依對手速度降幅拍組招式↑」依官方效果資料 16011301 逐階計算。",
      "被動「攻擊時速度下降２」30%、「寶可夢出招後下次不消耗計量槽２」30%、石盤「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30% 依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式和道具的石盤依規則用 afterTrainer 加 moveId。",
      "「首次危機時下次效果絕佳威力提升」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）；「拍組極巨化招式後下次傷害防禦」「青草場地時ＨＰ回復１」只影響我方 HP 或受到的傷害，未編碼。",
      "進攻時機！：攻擊 +6、下次計量槽消耗０、下次物理招式威力增強 +1。「解除妨害狀態」「解除異常狀態」用引擎的 cureFirst 表示；青草場地時招式計量槽加速２用 gaugeAccel（青草場地時）表示，數值依階級 N×25％的既有算法。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」（itemId 540000000379，PotentialLot 707004 三選一）；「高超的打鼓技巧」（itemId 541000000015，PotentialLot 808015，單一技能）；數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
