/* 奧爾迪加＆麻花犬 — 來源：brybry 遊戲資料表（trainerId 10329000000，2026-12-14 取得，首次推出 2025-03-20）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10329000000",
    "releaseDate": "2025-03-20",
    "name": "奧爾迪加＆麻花犬",
    "short": "奧爾迪加",
    "mon": "麻花犬",
    "type": "fairy",
    "weak": "poison",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "field",
    "tags": [
      "妖精",
      "帕底亞",
      "天星隊",
      "機械愛好者",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "妖精", "hp": 60},
      {"tag": "帕底亞", "hp": 13},
      {"tag": "天星隊", "hp": 13},
      {"tag": "機械愛好者", "hp": 15},
      {"tag": "鬥志昂揚", "hp": 15}
    ],
    "stats": {
      "hp": [
        93,
        166,
        235,
        510,
        570,
        630,
        810
      ],
      "atk": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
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
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "spe": [
        12,
        51,
        87,
        230,
        262,
        294,
        390
      ]
    },
    "moves": [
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
        "notes": "「給予對手的傷害越多，自己的ＨＰ就回復得越多」只影響自己的 HP：沒有公布回復量，未編碼。"
      },
      {
        "id": 8226,
        "name": "帕底亞的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成帕底亞鬥陣（防禦）。帕底亞鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "key": "paldea_def",
            "name": "帕底亞鬥陣（防禦）",
            "cat": "def",
            "tag": "帕底亞"
          }
        ],
        "notes": "帕底亞鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依帕底亞標籤數量計算（基本 5%，我方每有 1 對帕底亞標籤拍組再 +5%，最多 20%，與說明文字相同）。"
      },
      {
        "id": 6112,
        "name": "甜美撒嬌",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時招式必定會命中。降低對手全體拍組的攻擊２階段。讓我方場地變成要害防禦狀態。讓我方場地變成減輕物理傷害狀態。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "fairy",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 3,
        "target": "oppAll",
        "lockedUntilOwnMove": true,
        "onUse": [
          {
            "op": "stat",
            "who": "opps",
            "stat": "atk",
            "n": -2
          },
          {
            "op": "guardField",
            "kind": "crit"
          },
          {
            "op": "reductionField",
            "cat": "phys"
          },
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
        ],
        "notes": "開放條件「自己使出１次招式時」、封印條件「使出此招式時」用 lockedUntilOwnMove 表示。"
      },
      {
        "id": 13290,
        "name": "吃我充滿小心機的一招！",
        "desc": "提高我方全體拍組的防禦２階段。提高我方全體拍組的擊中要害率１階段。讓我方全體拍組變成附帶回復狀態。提高我方全體拍組的火屬性抵抗１階段。",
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
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 1
          }
        ],
        "notes": "「讓我方全體拍組變成附帶回復狀態」只影響 HP，不影響輸出，未編碼。「提高我方全體拍組的火屬性抵抗１階段」：沒有招式依火屬性抵抗提高威力，不影響輸出，未編碼。"
      }
    ],
    "sync": {
      "id": 112200,
      "name": "耍小心機又沒耐心的機械技師之嬉鬧",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fairy",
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
        "id": 99023201,
        "name": "好強不服輸的公子",
        "desc": "受到招式攻擊時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "hitByMove",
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
      {
        "id": 99023301,
        "name": "香噴噴戰術",
        "desc": "受到火屬性的招式或火屬性的拍組招式攻擊時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "hitByMove",
            "foeMoveType": "fire",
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
            "on": "hitBySync",
            "foeMoveType": "fire",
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
      {
        "id": 24012101,
        "name": "火屬性防守Ｇ",
        "desc": "可減輕我方受到火屬性招式攻擊時的傷害。",
        "notes": "可減輕我方受到火屬性招式攻擊時的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
      }
    ],
    "saPassive": {
      "id": 32019501,
      "name": "機械技師公子的自尊心",
      "desc": "首次使出「[Name:MoveId Idx=\"8226\" ]」時，會讓發動拍組招式所需的行動數減少２次。首次使出「[Name:MoveId Idx=\"8226\" ]」時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）受到招式攻擊時，會提高我方全體拍組的下次拍組招式威力增強１階段。",
      "triggers": [
        {
          "on": "afterTrainer",
          "moveId": 8226,
          "firstMoveUse": true,
          "do": [
            {
              "op": "syncCd",
              "n": -2
            },
            {
              "op": "zone",
              "type": "fairy",
              "ex": false
            }
          ]
        },
        {
          "on": "hitByMove",
          "do": [
            {
              "op": "upNext",
              "who": "allies",
              "cat": "sync",
              "n": 1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15014402 首次使出帕底亞的團結時計數加速２、19055701 首次使出帕底亞的團結時變成妖精領域、17081509 被攻擊時賦予拍組招式增強(１)Ｇ９。「首次使出」用 afterTrainer＋moveId 8226＋firstMoveUse 表示。"
    },
    "grid": [
      {
        "cell": 1800100202,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100203,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800100204,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100205,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100206,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100207,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100208,
        "x": 0, "y": 2, "z": -2,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1800100209,
        "x": 0, "y": 4, "z": -4,
        "name": "上場時擊中要害率提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18096101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1800100210,
        "x": -2, "y": 5, "z": -3,
        "name": "吸取之吻：寶可夢出招後下次不消耗計量槽９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 577,
        "effect": {
          "id": 17044109,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 577,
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
        "desc": "在寶可夢使出招式時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1800100211,
        "x": 0, "y": -2, "z": 2,
        "name": "防禦下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1800100212,
        "x": 0, "y": -4, "z": 4,
        "name": "帕底亞鬥陣（防禦）時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 19051103,
          "extends": [
            {
              "field": "circle",
              "key": "paldea_def",
              "sec": 30
            }
          ],
          "notes": "帕底亞鬥陣（防禦）的持續時間延長 ３ × 10 秒 = 30 秒（沿用其他拍組檔的寫法）。"
        },
        "encoded": true,
        "desc": "我方場地變成帕底亞鬥陣（防禦）的瞬間在場上時，會延長帕底亞鬥陣（防禦）的持續時間。"
      },
      {
        "cell": 1800100213,
        "x": -2, "y": -3, "z": 5,
        "name": "首次拍組招式後招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 16020101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1800100214,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100215,
        "x": 2, "y": 1, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100216,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100217,
        "x": 3, "y": 1, "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100218,
        "x": 2, "y": 2, "z": -4,
        "name": "吸取之吻：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 577,
        "value": 4
      },
      {
        "cell": 1800100219,
        "x": 1, "y": 3, "z": -4,
        "name": "吸取之吻：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 577,
        "value": 4
      },
      {
        "cell": 1800100220,
        "x": 3, "y": 2, "z": -5,
        "name": "吸取之吻：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 577,
        "value": 4
      },
      {
        "cell": 1800100221,
        "x": 2, "y": 3, "z": -5,
        "name": "吸取之吻：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800100222,
        "x": 1, "y": 4, "z": -5,
        "name": "吸取之吻：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 577,
        "effect": {
          "id": 11010201,
          "notes": "吸取之吻的 HP 回復量增加：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800100223,
        "x": 3, "y": 3, "z": -6,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800100224,
        "x": 2, "y": 4, "z": -6,
        "name": "拍組招式後ＨＰ中回復Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1800100225,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100226,
        "x": -3, "y": 0, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100227,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100228,
        "x": -2, "y": -1, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100229,
        "x": -3, "y": -1, "z": 4,
        "name": "龍屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24011501,
          "notes": "減輕受到龍屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到龍屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1800100230,
        "x": -1, "y": -2, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100231,
        "x": -2, "y": -2, "z": 4,
        "name": "甜美撒嬌：招式後招式計量槽增加９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6112,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6112,
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800100232,
        "x": -3, "y": -2, "z": 5,
        "name": "被攻擊時攻擊提升Ｇ９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18099609,
          "triggers": [
            {
              "on": "hitByMove",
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
        "desc": "受到招式攻擊時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1800100233,
        "x": -1, "y": -3, "z": 4,
        "name": "首次上場時物理增強Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17071302,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，會提高我方全體拍組的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1800100234,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800100235,
        "x": 2, "y": -3, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800100236,
        "x": 1, "y": -3, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800100237,
        "x": 3, "y": -4, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100238,
        "x": 2, "y": -4, "z": 2,
        "name": "束縛無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010901,
          "immune": [
            "trap"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入束縛狀態。"
      },
      {
        "cell": 1800100239,
        "x": 1, "y": -4, "z": 3,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800100240,
        "x": 3, "y": -5, "z": 2,
        "name": "鬥陣時攻擊招式威力↓２",
        "energy": 8,
        "orbs": 96,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "我方場地為任一鬥陣時減輕受到招式攻擊的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1800100241,
        "x": 2, "y": -5, "z": 3,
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
        "cell": 1800100242,
        "x": 1, "y": -5, "z": 4,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1800100243,
        "x": 3, "y": -6, "z": 3,
        "name": "鬥陣時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "我方場地為任一鬥陣時每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1800100244,
        "x": 2, "y": -6, "z": 4,
        "name": "鬥陣時異常狀態妨害無效Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17014701,
          "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"],
          "immuneIf": "anyCircle"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，我方全體拍組不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。"
      },
      {
        "cell": 1800100245,
        "x": -2, "y": 2, "z": 0,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800100246,
        "x": -1, "y": 2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800100247,
        "x": -3, "y": 3, "z": 0,
        "name": "吸取之吻：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 577,
        "value": 4
      },
      {
        "cell": 1800100248,
        "x": -2, "y": 3, "z": -1,
        "name": "吸取之吻：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 577,
        "value": 4
      },
      {
        "cell": 1800100249,
        "x": -1, "y": 3, "z": -2,
        "name": "甜美撒嬌：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6112,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6112,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 6112,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800100250,
        "x": -3, "y": 4, "z": -1,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1800100251,
        "x": -2, "y": 4, "z": -2,
        "name": "吃我充滿小心機的一招！：招式後特防提升１",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 13290,
        "effect": {
          "id": 18045401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13290,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特防１階段。"
      },
      {
        "cell": 1800100252,
        "x": -1, "y": 4, "z": -3,
        "name": "首次上場時特殊增強Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17081202,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，會提高我方全體拍組的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1800100253,
        "x": -3, "y": 5, "z": -2,
        "name": "被攻擊時特攻提升Ｇ９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18115409,
          "triggers": [
            {
              "on": "hitByMove",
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
        "desc": "受到招式攻擊時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1800100254,
        "x": 0, "y": 3, "z": -3,
        "name": "耍小心機又沒耐心的機械技師之嬉鬧：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112200,
        "value": 25
      },
      {
        "cell": 1800100255,
        "x": 0, "y": -3, "z": 3,
        "name": "耍小心機又沒耐心的機械技師之嬉鬧：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112200,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 12020409,
        "name": "被攻擊時招式計量槽增加９",
        "desc": "受到招式攻擊時，會幫自己增加１條招式計量槽。",
        "key": "ex12020409",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "奧爾迪加專用潛能餅乾１（itemId 540000000110，PotentialLot 60126，單一選項 100%）。"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "ex11011109",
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
        "notes": "塔專用潛能餅乾（itemId 540000000543，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "ex17087201",
        "triggers": [
          {
            "on": "battleStart",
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
        "notes": "塔專用潛能餅乾（itemId 540000000543，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "ex17087303",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000543，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2025-03-20 核對 PoMaTools 的 _startDate（2025-03-20T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 field（2025-03-20 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱依 lsd trainer_name（ch0329）「奧爾迪加」、寶可夢名稱依 monster_name「麻花犬」；沒有極巨化、超級進化資料（MonsterVariation 沒有這隻）。屬性妖精、弱點毒。",
      "超覺醒被動「機械技師公子的自尊心」（TrainerSpecialAwaking 32019501，超覺醒 5 解鎖）：首次使出帕底亞的團結時拍組倒數減少２次並變成妖精領域；受到招式攻擊時提高我方全體拍組的下次拍組招式威力增強１階段。",
      "被動「香噴噴戰術」看對手招式的屬性（foeMoveType）：被火屬性的招式打到時，和「好強不服輸的公子」各發動一次；被火屬性的拍組招式打到時只有它發動。",
      "帕底亞的團結用 paldea_def 鬥陣（防禦），威力加成由引擎依帕底亞標籤數計算；吃我充滿小心機的一招！的附帶回復、火屬性抵抗，以及石盤「鬥陣時ＨＰ回復１」「ＨＰ回復招式回復量增加１」「鬥陣時減輕傷害」「龍屬性防守」都只影響我方 HP 或受到的傷害，未編碼。",
      "石盤「首次拍組招式後招式次數回復１」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）；「灼傷無效」「束縛無效」「防禦下降無效」用引擎的 immune／statImmune 表示。",
      "石盤有機率的效果（吸取之吻：招式後招式計量槽增加３ 40%、甜美撒嬌：招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；「鬥陣時招式計量槽加速２」用引擎 gaugeAccel 公式。",
      "專屬幸運技能：奧爾迪加專用潛能餅乾１（itemId 540000000110，PotentialLot 60126）為被攻擊時招式計量槽增加９；塔專用潛能餅乾（itemId 540000000543，PotentialLot 707005）三選一為被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
