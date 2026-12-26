/* 米可利（2024新春）＆砰頭小丑 — 來源：brybry 遊戲資料表（trainerId 10127400000，2026-12-14 取得，首次推出 2024-01-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10127400000",
    "releaseDate": "2024-01-01",
    "name": "米可利（2024新春）＆砰頭小丑",
    "short": "米可利（2024新春）",
    "mon": "砰頭小丑",
    "type": "fire",
    "weak": "dark",
    "role": "field",
    "exRole": "strikeS",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "火",
      "豐緣",
      "道館館主",
      "季節服裝",
      "華麗大賽"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "豐緣",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "道館館主",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "華麗大賽",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        96,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        12,
        55,
        94,
        259,
        295,
        331,
        439
      ],
      "def": [
        9,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "spa": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ],
      "spd": [
        10,
        31,
        49,
        126,
        142,
        158,
        206
      ],
      "spe": [
        10,
        56,
        98,
        274,
        310,
        346,
        454
      ]
    },
    "moves": [
      {
        "id": 247,
        "name": "暗影球",
        "desc": "有２０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.2
          }
        ]
      },
      {
        "id": 8207,
        "name": "豐緣的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成豐緣鬥陣（特殊）。豐緣鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有豐緣標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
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
            "key": "hoenn_spec",
            "name": "豐緣鬥陣（特殊）",
            "cat": "spec",
            "tag": "豐緣"
          }
        ],
        "notes": "豐緣鬥陣（特殊）的「減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依豐緣標籤數量計算（基本 10%，我方每有 1 對豐緣標籤拍組再 +10%，最多 40%；米可利自己也算 1 對）。"
      },
      {
        "id": 6042,
        "name": "怪炎驚爆大頭",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無使自己的下次特殊招式威力增強從０～１０提高任一階段。（增強階段越高，提高機率就越低。）",
        "group": "buddy",
        "type": "fire",
        "cat": "spec",
        "power": 200,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式",
        "onHit": [
          {
            "op": "upNext",
            "who": "self",
            "cat": "spec",
            "nRange": [0, 10],
            "odds": [300, 200, 200, 150, 100, 30, 10, 4, 3, 2, 1]
          }
        ],
        "notes": "開放條件「自己使出１次招式時」、封印條件「無」以 requires ownMoveUsed 表示（自己用過任一招式後即可使出，沿用同類 buddy 招式的寫法）。「使自己的下次特殊招式威力增強從０～１０提高任一階段（增強階段越高，提高機率就越低）」依 Bulbapedia（Mind Blown）的機率表，以千分比抽選一次。"
      },
      {
        "id": 11274,
        "name": "開始表演吧！",
        "desc": "提高我方的特攻４階段。提高我方的擊中要害率３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 104800,
      "name": "優雅猛燃之火之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fire",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7022,
      "name": "極巨火爆",
      "desc": "會將天氣變成日照強烈的狀態。",
      "group": "max",
      "type": "fire",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "weather",
          "key": "sunny",
          "ex": false
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「極巨幽魂」（幽靈，7018，降低對手全體拍組的防禦２階段）、moveDynamax3Id 是「極巨火爆」（火，7022，把天氣變成日照強烈）。max 取與拍組屬性相同、也是 3 號位置（怪炎驚爆大頭）的「極巨火爆」（沿用 10247000000 對這類情形的取法），極巨幽魂在 otherMax。"
    },
    "otherMax": [
      {
        "id": 7018,
        "name": "極巨幽魂",
        "desc": "降低對手全體拍組的防禦２階段。",
        "group": "max",
        "type": "ghost",
        "cat": "spec",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "opps",
            "stat": "def",
            "n": -2
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 99015101,
        "name": "驚爆幻影！",
        "desc": "使出拍組極巨化招式後，會從各種追加效果當中，隨機發動其中一種追加效果。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "randomOne",
                "best": 4,
                "of": [
                  [{ "op": "note", "text": "我方全體挺住（未模擬）" }],
                  [{ "op": "note", "text": "我方全體附帶回復（未模擬）" }],
                  [{ "op": "critNext", "who": "allies" }],
                  [{ "op": "freeNext", "who": "allies" }],
                  [{ "op": "seNext", "who": "allies" }],
                  [{ "op": "note", "text": "我方全體下次傷害防禦（未模擬）" }]
                ]
              }
            ]
          }
        ],
        "notCounted": "隨機抽到挺住、附帶回復或下次傷害防禦狀態時：模擬器沒有這些狀態，只寫進紀錄。",
        "notes": "六種效果依トウコのケツ Wiki「ミクリ（２４シーズン）＆ズガドーン」的追加效果一覽。各項機率不明，擲骰暫按等機率抽選，最有利時取全隊下次效果絕佳威力提升。"
      },
      {
        "id": 17068209,
        "name": "打倒對手時賦予特殊增強(２)９",
        "desc": "使出招式打倒對手時，會提高自己的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterKO",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "「使出招式打倒對手時」以 afterKO 觸發（這次行動打倒至少一個對手）；拍組招式、拍組極巨化招式打倒的不算：遊戲資料的條件是招式（u4=67 u8=2；拍組招式是 u8=3，拍組極巨化招式是 u8=4）。"
      },
      {
        "id": 15011702,
        "name": "拍組極巨化招式後計數加速２",
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1012740000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012740001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012740002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012740003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012740004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012740005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012740006,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012740007,
        "x": 3, "y": -1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1012740008,
        "x": 2, "y": 0, "z": -2,
        "energy": 6,
        "orbs": 72,
        "name": "怪炎驚爆大頭：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 6042,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6042,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012740009,
        "x": 1, "y": 1, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "怪炎驚爆大頭：威力+2",
        "kind": "power",
        "moveId": 6042,
        "value": 2
      },
      {
        "cell": 1012740010,
        "x": 1, "y": 2, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "攻擊時賦予混亂４",
        "kind": "passive",
        "effect": {
          "id": 17047404,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1012740011,
        "x": 2, "y": 1, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "怪炎驚爆大頭：招式後招式計量槽增加５",
        "kind": "passive",
        "moveId": 6042,
        "effect": {
          "id": 12020105,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6042,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.6
                }
              ]
            }
          ],
          "notes": "60% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有６０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012740012,
        "x": 3, "y": 0, "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "怪炎驚爆大頭：威力+2",
        "kind": "power",
        "moveId": 6042,
        "value": 2
      },
      {
        "cell": 1012740013,
        "x": 2, "y": 2, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依特攻升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16014401,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16014401），特攻 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1012740014,
        "x": 3, "y": 1, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式瞄準要害１",
        "kind": "passive",
        "effect": {
          "id": 18050901,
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
        "cell": 1012740015,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012740016,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012740017,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012740018,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012740019,
        "x": -2, "y": -2, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "暗影球：威力+3",
        "kind": "power",
        "moveId": 247,
        "value": 3
      },
      {
        "cell": 1012740020,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "暗影球：威力+3",
        "kind": "power",
        "moveId": 247,
        "value": 3
      },
      {
        "cell": 1012740021,
        "x": -3, "y": -2, "z": 5,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "暗影球：威力+3",
        "kind": "power",
        "moveId": 247,
        "value": 3
      },
      {
        "cell": 1012740022,
        "x": -2, "y": -3, "z": 5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1012740023,
        "x": -1, "y": -4, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "開始表演吧！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11274,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11274,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11274,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012740024,
        "x": -3, "y": -3, "z": 6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "name": "豐緣的分析：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 8207,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 8207,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8207,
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
        "cell": 1012740025,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "開始表演吧！：招式後特攻提升２",
        "kind": "passive",
        "moveId": 11274,
        "effect": {
          "id": 18044002,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11274,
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
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1012740026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1012740027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1012740028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1012740029,
        "x": 3, "y": -4, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "特攻下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1012740030,
        "x": 2, "y": -4, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "暗影球：威力+3",
        "kind": "power",
        "moveId": 247,
        "value": 3
      },
      {
        "cell": 1012740031,
        "x": 1, "y": -4, "z": 3,
        "energy": 3,
        "orbs": 36,
        "name": "暗影球：威力+3",
        "kind": "power",
        "moveId": 247,
        "value": 3
      },
      {
        "cell": 1012740032,
        "x": 3, "y": -5, "z": 2,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "暗影球：下降機率提升２",
        "kind": "passive",
        "moveId": 247,
        "effect": {
          "id": 22010302,
          "statDropChanceMultiplier": 3,
          "notes": "下降機率提升２：依官方效果資料 22010302，成功率變成 3 倍。只提高暗影球本身的追加效果：暗影球的特防−1 20% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1012740033,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "暗影球：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 247,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 247,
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
        "cell": 1012740034,
        "x": 1, "y": -5, "z": 4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "暗影球：效果絕佳時威力提升５",
        "kind": "passive",
        "moveId": 247,
        "effect": {
          "id": 13010405,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "superEffective",
              "moveId": 247
            }
          ],
          "notes": "效果絕佳時威力提升５ = 階級 5 × 10%。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1012740035,
        "x": 3, "y": -6, "z": 3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "暗影球：招式後賦予特殊增強(１)９",
        "kind": "passive",
        "moveId": 247,
        "effect": {
          "id": 17048709,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 247,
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
          "notes": "階級 9 = 必定發動。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1012740036,
        "x": 2, "y": -6, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "極巨幽魂：威力+100",
        "kind": "power",
        "moveId": 7018,
        "value": 100
      },
      {
        "cell": 1012740037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1012740038,
        "x": -3, "y": 2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "怪炎驚爆大頭：威力+2",
        "kind": "power",
        "moveId": 6042,
        "value": 2
      },
      {
        "cell": 1012740039,
        "x": -2, "y": 2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "怪炎驚爆大頭：威力+2",
        "kind": "power",
        "moveId": 6042,
        "value": 2
      },
      {
        "cell": 1012740040,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "怪炎驚爆大頭：威力+2",
        "kind": "power",
        "moveId": 6042,
        "value": 2
      },
      {
        "cell": 1012740041,
        "x": -3, "y": 3, "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "晴天時回復自己的 HP 只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1012740042,
        "x": -2, "y": 3, "z": -1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010202,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "sunny"
            }
          ],
          "notes": "晴天時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 寫法）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1012740043,
        "x": -1, "y": 3, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "晴天時妨害狀態無效",
        "kind": "passive",
        "effect": {
          "id": 17011501,
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": "sunny"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1012740044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時威力提升３",
        "kind": "passive",
        "effect": {
          "id": 13011103,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "sunny"
            }
          ],
          "notes": "等級 3 → +30%（官方效果資料 13011103）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高招式的威力。"
      },
      {
        "cell": 1012740045,
        "x": -2, "y": 4, "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "極巨火爆：威力+100",
        "kind": "power",
        "moveId": 7022,
        "value": 100
      },
      {
        "cell": 1012740046,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "優雅猛燃之火之光線：威力+25",
        "kind": "power",
        "moveId": 104800,
        "value": 25
      },
      {
        "cell": 1012740047,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "優雅猛燃之火之光線：威力+25",
        "kind": "power",
        "moveId": 104800,
        "value": 25
      },
      {
        "cell": 1012740048,
        "x": 0, "y": -2, "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1012740049,
        "x": 0, "y": -4, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 4,
        "name": "攻擊時下次不消耗計量槽４",
        "kind": "passive",
        "effect": {
          "id": 17044804,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1012740050,
        "x": 0, "y": -5, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 5,
        "name": "拍組招式後賦予特殊增強(５)４",
        "kind": "passive",
        "effect": {
          "id": 17096404,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 5,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，有５０％的機率會提高自己的下次特殊招式威力增強５階段。"
      },
      {
        "cell": 1012740051,
        "x": 0, "y": 2, "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+20",
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1012740052,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "晴天時拍組招式威力提升５",
        "kind": "passive",
        "effect": {
          "id": 16010405,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "sunny"
            }
          ],
          "notes": "等級 5 → +50%（官方效果資料 16010405）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高拍組招式的威力。"
      },
      {
        "cell": 1012740053,
        "x": 1, "y": 3, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "晴天時間延長５",
        "kind": "passive",
        "effect": {
          "id": 19020805,
          "extends": [
            {
              "field": "weather",
              "key": "sunny",
              "sec": 50
            }
          ],
          "notes": "延長５ = 階級 5 × 10 秒。"
        },
        "encoded": true,
        "desc": "天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12012502",
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "專用的塔潛能餅乾１（itemId 540000000468，PotentialLot 707008，三選一之一）。「只有在天氣、場地或領域變化時」依官方日文「変化しているときだけ」指場上有天氣、場地或領域的期間（anyField）。"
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
        "notes": "專用的塔潛能餅乾１（itemId 540000000468，PotentialLot 707008，三選一之一）。"
      },
      {
        "key": "ex16030702",
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "notes": "專用的塔潛能餅乾１（itemId 540000000468，PotentialLot 707008，三選一之一）。等級 2 → 我方全體拍組招式威力 +20%（官方效果資料 16030702）；「只有在天氣、場地或領域變化時」依官方日文「変化しているときだけ」指場上有天氣、場地或領域的期間（anyField）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 領域型（Trainer.role 5）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 物理型（strikeS，編號 1）取自 PoMaTools（meta.exRole 1，v2.70 起）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2024-01-01 取自 PoMaTools 的 _startDate（1704088800000，UTC 06:00），資料版本 brybry 2.75。",
      "極巨化（MonsterVariation form 4）：第 1 招位置是「極巨幽魂」（7018）、第 3 招位置是「極巨火爆」（7022），引擎把極巨化當成每場一次的單一行動，兩招都可以選：max 是「極巨火爆」（與拍組屬性相同），極巨幽魂在 otherMax。石盤上「極巨幽魂：威力+100」「極巨火爆：威力+100」兩格都收錄。沒有超級進化、太晶化、超覺醒資料（TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null。",
      "「豐緣的分析」依既有檔（10223000000 阿潮）的寫法：下次特殊招式威力增強 +1（我方全體），並把場地變成豐緣鬥陣（特殊）。",
      "「怪炎驚爆大頭」是 buddy 招式（開放條件「自己使出１次招式時」、封印條件「無」），以 requires ownMoveUsed 表示；它「使自己的下次特殊招式威力增強從０～１０提高任一階段（增強階段越高，提高機率就越低）」依「隨機抽選的效果」設定，預設０階、最有利１０階、擲骰依各階機率抽選。「開始表演吧！」是訓練家招式，不耗計量槽，使用次數 1 次，對象是我方一隻（allyTarget）。",
      "被動「驚爆幻影！」在任一極巨化招式後為全隊抽選一次，與固定的倒數加速分開處理。「拍組極巨化招式後計數加速２」以 afterMax 減少拍組倒數 2。",
      "「招式後招式計量槽增加２／３／５」的 30%／40%／60%、「招式後招式次數回復２」30%、「攻擊時賦予混亂４」50%、暗影球降低特防 20% 都依「有機率的追加效果」設定表示（預設當作沒發生）。",
      "「依特攻升幅拍組招式↑」依官方效果資料 16014401 逐階計算；「晴天時威力提升３」用階級 × 10% = +30%（FORMAT.md 的規則）；「晴天時招式計量槽加速２」沿用等級 = 加速值的既有寫法。",
      "沒有模擬的被動：晴天時 HP 回復。這不影響這個計算器的輸出或引擎沒有對應設定。暗影球的「下降機率提升２」依官方效果資料編成 ×３（暗影球降特防 20% → 60%）。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000468，PotentialLot 707008 三選一）：天氣場地領域變化時計量槽加速２、擊中要害時威力提升３、天氣場地領域變化時拍組招式↑Ｇ２。",
      "石盤 cellId 1012740048–1012740053 這 6 格取自遊戲 2.76（AbilityPanel 的時程 chara_8120_0108_FOREVER，2027-01-08 06:00 UTC 開放）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
