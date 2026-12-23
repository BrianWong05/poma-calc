/* 小椿（2024新春）＆老翁龍 — 來源：brybry 遊戲資料表（trainerId 10028400000，2026-12-14 取得，首次推出 2024-01-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10028400000",
    "releaseDate": "2024-01-01",
    "name": "小椿（2024新春）＆老翁龍",
    "short": "小椿（2024新春）",
    "mon": "老翁龍",
    "type": "dragon",
    "weak": "ice",
    "role": "support",
    "exRole": "tech",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "龍",
      "城都",
      "道館館主",
      "季節服裝"
    ],
    "themeSkills": [
      {
        "tag": "龍",
        "hp": 60
      },
      {
        "tag": "城都",
        "hp": 13
      },
      {
        "tag": "道館館主",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        95,
        174,
        249,
        546,
        610,
        674,
        866
      ],
      "atk": [
        8,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "def": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "spa": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        18,
        57,
        93,
        236,
        268,
        300,
        396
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
        "id": 239,
        "name": "龍捲風",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 45,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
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
        "id": 225,
        "name": "龍息",
        "desc": "有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 42,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 10284,
        "name": "我就認同你吧！",
        "desc": "提高我方全體拍組的攻擊和特攻２階段。提高我方全體拍組的擊中要害率３階段。",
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
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 104700,
      "name": "龍舞賀新年之龍之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dragon",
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
        "id": 17068109,
        "name": "訓練家招式後下次不消耗計量槽Ｇ９",
        "desc": "在訓練家使出招式時，會讓我方全體拍組變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "freeNext",
                "who": "allies"
              }
            ]
          }
        ],
        "notes": "「在訓練家使出招式時」沒有指名招式，訓練家招式和道具類招式都算（官方效果資料 8／u6=2，對應 Move 表 u3=2）。階級 9 = 必定發動。"
      },
      {
        "id": 11012702,
        "name": "首次拍組招式後ＨＰ中回復Ｇ２",
        "desc": "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的４０％。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 40
              }
            ]
          }
        ]
      },
      {
        "id": 17013301,
        "name": "被寶可夢／拍組／拍組極巨化招式攻擊時無視天氣場地領域威力提昇Ｇ",
        "desc": "當我方受到招式、拍組招式或拍組極巨化招式的攻擊時，會無視天氣、場地或領域的威力提升效果。",
        "notes": "被對手的招式、拍組招式或拍組極巨化招式攻擊時無視天氣、場地、領域的威力提升：引擎不計我方受到的傷害，未編碼。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1002840000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002840001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002840002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002840003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002840004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002840005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1002840006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002840007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002840008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002840009,
        "x": 3, "y": 1, "z": -4,
        "energy": 5,
        "orbs": 60,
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
        "cell": 1002840010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "龍捲風：威力+4",
        "kind": "power",
        "moveId": 239,
        "value": 4
      },
      {
        "cell": 1002840011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "龍捲風：威力+4",
        "kind": "power",
        "moveId": 239,
        "value": 4
      },
      {
        "cell": 1002840012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "龍捲風：威力+4",
        "kind": "power",
        "moveId": 239,
        "value": 4
      },
      {
        "cell": 1002840013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "龍捲風：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 239,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 239,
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
        "cell": 1002840014,
        "x": 1, "y": 4, "z": -5,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "龍捲風：妨害機率提升１",
        "kind": "passive",
        "moveId": 239,
        "effect": {
          "id": 22010201,
          "moveId": 239,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍（龍捲風的畏縮 20% 變 40%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1002840015,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+10",
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1002840016,
        "x": 2, "y": 4, "z": -6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "攻擊時ＨＰ回復Ｇ３",
        "kind": "passive",
        "effect": {
          "id": 11011003,
          "notes": "使出招式攻擊成功時有４０％機率回復我方全體拍組的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "使出招式攻擊成功時，有４０％的機率會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1002840017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002840018,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "龍息：威力+4",
        "kind": "power",
        "moveId": 225,
        "value": 4
      },
      {
        "cell": 1002840019,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002840020,
        "x": -2, "y": -1, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "龍息：威力+4",
        "kind": "power",
        "moveId": 225,
        "value": 4
      },
      {
        "cell": 1002840021,
        "x": -3, "y": -1, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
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
        "cell": 1002840022,
        "x": -1, "y": -2, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "被攻擊時招式計量槽增加４",
        "kind": "passive",
        "effect": {
          "id": 12020404,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1002840023,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "我就認同你吧！：招式後附帶回復Ｇ",
        "kind": "passive",
        "moveId": 10284,
        "effect": {
          "id": 17043001,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1002840024,
        "x": -3, "y": -2, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "招式後特攻提升Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18048601,
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "招式成功時提高我方全體特攻 1 階（階級 1 = 必定發動）。沒有指定招式的「招式成功時」以 afterMoveOrTrainer 表示：寶可夢招式、訓練家招式和道具都算，拍組招式不算。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特攻１階段。"
      },
      {
        "cell": 1002840025,
        "x": -1, "y": -3, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "天氣場地領域變化時威力提升Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 13080402,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "anyField"
              },
              "who": "allies"
            }
          ],
          "notes": "「只有在天氣、場地或領域變化時」依官方日文「変化しているときだけ」指場上有天氣、場地或領域的期間（anyField）；等級 2 → +20%（官方效果資料 13080402）；範圍為我方全體拍組的招式。"
        },
        "encoded": true,
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1002840026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002840027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002840028,
        "x": 1, "y": -3, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "龍息：威力+4",
        "kind": "power",
        "moveId": 225,
        "value": 4
      },
      {
        "cell": 1002840029,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1002840030,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "龍息：威力+4",
        "kind": "power",
        "moveId": 225,
        "value": 4
      },
      {
        "cell": 1002840031,
        "x": 1, "y": -4, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "龍息：異常機率提升１",
        "kind": "passive",
        "moveId": 225,
        "effect": {
          "id": 22010101,
          "moveId": 225,
          "statusChanceMultiplier": 2,
          "statusFamily": "abnormal",
          "notes": "異常機率提升１：依官方效果資料 22010101，成功率變成 2 倍（龍息的麻痺 30% 變 60%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1002840032,
        "x": 3, "y": -5, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "龍息：威力+4",
        "kind": "power",
        "moveId": 225,
        "value": 4
      },
      {
        "cell": 1002840033,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "龍息：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 225,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 225,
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
        "cell": 1002840034,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊麻痺中的對手時ＨＰ回復９",
        "kind": "passive",
        "effect": {
          "id": 11013509,
          "notes": "對手麻痺時使出招式攻擊成功會回復自己的 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1002840035,
        "x": 3, "y": -6, "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1002840036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "ＨＰ減半時招式次數回復至多一次９",
        "kind": "passive",
        "effect": {
          "id": 13061309,
          "triggers": [
            {
              "on": "firstHalfHp",
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。有次數的是防禦強化Ｇ（道具）和「我就認同你吧！」（訓練家招式）。"
        },
        "encoded": true,
        "desc": "在自己的ＨＰ剩下一半以下時，會幫自己的招式的使用次數回復１次。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1002840037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1002840038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1002840039,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "龍捲風：威力+4",
        "kind": "power",
        "moveId": 239,
        "value": 4
      },
      {
        "cell": 1002840040,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "龍捲風：威力+4",
        "kind": "power",
        "moveId": 239,
        "value": 4
      },
      {
        "cell": 1002840041,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1002840042,
        "x": -3, "y": 4, "z": -1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "草屬性防守",
        "kind": "passive",
        "effect": {
          "id": 24010501,
          "notes": "可減輕受到草屬性招式攻擊時的傷害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到草屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1002840043,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "首次危機時場地招式計量槽加速",
        "kind": "passive",
        "effect": {
          "id": 19022301,
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ],
          "notes": "「首次陷入危機時」以 firstPinch 觸發（HP 第一次降到最大值的三分之一以下）。"
        },
        "encoded": true,
        "desc": "首次陷入危機時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1002840044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1002840045,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "招式後攻擊提升Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18045701,
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "招式成功時提高我方全體攻擊 1 階（階級 1 = 必定發動）。沒有指定招式的「招式成功時」以 afterMoveOrTrainer 表示：寶可夢招式、訓練家招式和道具都算，拍組招式不算。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1002840046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "龍舞賀新年之龍之光線：威力+25",
        "kind": "power",
        "moveId": 104700,
        "value": 25
      },
      {
        "cell": 1002840047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "龍舞賀新年之龍之光線：威力+25",
        "kind": "power",
        "moveId": 104700,
        "value": 25
      },
      {
        "cell": 1002840048,
        "x": 0, "y": 2, "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "防禦+20",
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1002840049,
        "x": 0, "y": 4, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "攻擊時攻擊特攻下降９",
        "kind": "passive",
        "effect": {
          "id": 18116209,
          "triggers": [
            {
              "on": "afterAttackHit",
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
          "notes": "階級 9 = 必定發動。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1002840050,
        "x": -2, "y": 5, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "防禦強化Ｇ：招式後特防提升Ｇ２",
        "kind": "passive",
        "moveId": 19021,
        "effect": {
          "id": 18048702,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19021,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "防禦強化Ｇ是道具類招式（group item），只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的特防２階段。"
      },
      {
        "cell": 1002840051,
        "x": 0, "y": -2, "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+20",
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1002840052,
        "x": 0, "y": -4, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "首次攻擊時變成龍之領域",
        "kind": "passive",
        "effect": {
          "id": 19058201,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "dragon",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）"
      },
      {
        "cell": 1002840053,
        "x": -2, "y": -3, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "訓練家出招後賦予物理／特殊增強(１)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17077209,
          "triggers": [
            {
              "on": "afterTrainer",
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
          "notes": "「在訓練家使出招式時」沒有指名招式，訓練家招式和道具類招式都算（和被動「訓練家招式後下次不消耗計量槽Ｇ９」相同）。階級 9 = 必定發動。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000467，PotentialLot 707005，三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000467，PotentialLot 707005，三選一之一）。"
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000467，PotentialLot 707005，三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 輔助型（Trainer.role 2）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 技術型取自 PoMaTools（meta.exRole 3，v2.70 起）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2024-01-01 取自 PoMaTools 的 _startDate（1704088800000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null。",
      "「我就認同你吧！」是訓練家招式，不耗計量槽（gauge 0），使用次數 1 次，對象是我方全體；「防禦強化Ｇ」是道具招式（group item，使用次數 2 次，不耗計量槽）。石盤上掛在「我就認同你吧！」身上的「招式後附帶回復Ｇ」不影響輸出，未編碼；被動「訓練家招式後下次不消耗計量槽Ｇ９」沒有指名招式，防禦強化Ｇ也算。",
      "龍捲風的畏縮 20%、龍息的麻痺 30%、「招式後招式計量槽增加３」40%（龍捲風、龍息各一格）都依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "「妨害機率提升１」「異常機率提升１」依官方效果資料成功率 ×２，龍捲風的畏縮 20% 變 40%、龍息的麻痺 30% 變 60%。",
      "「天氣場地領域變化時威力提升Ｇ２」依官方日文「変化しているときだけ」指場上有天氣、場地或領域的期間（anyField），+20% 依官方效果資料，作用在我方全體的寶可夢招式。",
      "沒有模擬的被動：攻擊時 HP 回復、麻痺中對手 HP 回復、被動「被攻擊時無視天氣場地領域威力提昇」「草屬性防守」，這些都不影響這個計算器的輸出或引擎沒有對應設定。石盤「ＨＰ減半時招式次數回復至多一次９」沒有指明是哪一招，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000467，PotentialLot 707005 三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。",
      "石盤 cellId 1002840048–1002840053 這 6 格取自遊戲 2.76（AbilityPanel 的時程 chara_8120_0108_FOREVER，2027-01-08 06:00 UTC 開放）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
