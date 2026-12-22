/* 小楓（2023夏季）＆基拉祈 — 來源：brybry 遊戲資料表（trainerId 10031400000，2026-12-14 取得，首次推出 2023-06-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10031400000",
    "releaseDate": "2023-06-30",
    "name": "小楓（2023夏季）＆基拉祈",
    "short": "小楓（2023夏季）",
    "mon": "基拉祈",
    "type": "steel",
    "weak": "ground",
    "role": "tech",
    "exRole": "strikeS",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "鋼",
      "豐緣",
      "道館館主",
      "季節服裝",
      "宇宙中心"
    ],
    "themeSkills": [
      {
        "tag": "鋼",
        "type": "steel",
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
        "tag": "宇宙中心",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        101,
        178,
        250,
        536,
        600,
        664,
        856
      ],
      "atk": [
        17,
        73,
        127,
        336,
        380,
        424,
        556
      ],
      "def": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spa": [
        17,
        73,
        127,
        336,
        380,
        424,
        556
      ],
      "spd": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spe": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 430,
        "name": "加農光炮",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "steel",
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
            "chance": 0.1
          }
        ]
      },
      {
        "id": 86,
        "name": "電磁波",
        "desc": "讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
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
            "kind": "paralysis"
          }
        ]
      },
      {
        "id": 204,
        "name": "撒嬌",
        "desc": "降低對手的攻擊２階段。",
        "group": "move",
        "type": "fairy",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -2
          }
        ]
      },
      {
        "id": 10314,
        "name": "向星空許願……！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的特攻４階段。提高自己的擊中要害率３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyField",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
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
          }
        ]
      }
    ],
    "sync": {
      "id": 99100,
      "name": "感情好到天荒地老之鋼之光線",
      "desc": "對手的攻擊降低得越多，威力就越大。",
      "group": "sync",
      "type": "steel",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "atk"
      ],
      "notes": "「對手的攻擊降低得越多，威力就越大」：遊戲資料沒有倍率數字，依引擎的 powerByTargetDrops 計算（只計對手攻擊的降幅，每階約加 1/6，最多 ×2），與其他同類拍組招式的既有編碼相同。"
    },
    "max": null,
    "passives": [
      {
        "id": 14010401,
        "name": "寶可夢使出２次招式時破滅之願",
        "desc": "當寶可夢每使出２次招式時，會給予第２次招式的目標對手追加傷害。（屬性：鋼　分類：特殊）此傷害不受一部分狀態變化的效果影響。",
        "triggers": [
          {
            "on": "afterMove",
            "every": 2,
            "do": [
              {
                "op": "extraDamage",
                "name": "破滅之願",
                "who": "target",
                "type": "steel",
                "cat": "spec",
                "power": 250
              }
            ]
          }
        ],
        "notes": "這對拍組自己每使出２次寶可夢招式（有沒有命中都算；拍組招式、訓練家招式不算，和 PasioNavi 的「Ｐ技」一樣），第２次招式之後對那一招的目標給予鋼屬性特殊追加傷害；照內文只打這一隻、不分攤，那一招已經打倒目標就沒有追加傷害。PasioNavi 計算時打全部活著的對手並依數量分攤（３隻 ×1/2），所以場上不只一隻時數字會和 PasioNavi 不同。招式等級 1 的威力 250 依官方效果資料 14010401（Move 9654，鋼屬性、特殊、對手１體）；依招式等級每級 +5% 取整（250／262／275／287／300），PoMaTools 和 PasioNavi 逐級驗證過（2026-12-19）。被動的威力加成照算（條件符合才算，和其他加成加總），綁定加農光炮的「威力+3」和下次特殊招式威力增強不算：PoMaTools 實測過「依對手特防降幅威力↑」和擊中要害時威力提升２（300 ×（1＋30%＋20%）＝450，2026-12-19）。其餘「不受一部分狀態變化的效果影響」照 PasioNavi 的算法（見 FORMAT.md 的 extraDamage），遊戲未實測。"
      },
      {
        "id": 18107901,
        "name": "使出破滅之願時同一能力提升２階段Ｇ",
        "desc": "當使出「寶可夢使出２次招式時破滅之願」時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。（提高我方全體拍組的相同能力。）",
        "triggers": [
          {
            "on": "afterMove",
            "every": 2,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe",
                  "acc",
                  "eva"
                ],
                "n": 2,
                "sameStat": true
              }
            ]
          }
        ],
        "notes": "「使出破滅之願時，提高我方全體拍組某一種能力２階段」：和「寶可夢使出２次招式時破滅之願」數同樣的寶可夢招式，每第２次發揮一次。提高的是隨機一種能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率其一），依「隨機抽選的效果」設定（預設當作沒發生）。說明裡「」中的名稱是 Name:PassiveSkillId 14010401 的參照，依被動名稱表填「寶可夢使出２次招式時破滅之願」。"
      },
      {
        "id": 18108009,
        "name": "對手中寶可夢招式後特防下降２階段９",
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的特防２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -2
              }
            ]
          },
          {
            "on": "afterMove",
            "moveId": 86,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -2
              }
            ]
          },
          {
            "on": "afterMove",
            "moveId": 204,
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -2
              }
            ]
          }
        ],
        "notes": "「使出以對手為對象的寶可夢招式時降低對手特防２階段」（階級 9 = 必定發動）：沿用既有拍組檔的編法，攻擊招式以 afterAttackHit、對手為對象的變化招式（電磁波、撒嬌）以 afterMove 加 moveId 表示；訓練家招式不算。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1003140000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003140001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003140002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003140003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003140004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1003140005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003140006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003140007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003140008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003140009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003140010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "加農光炮：威力+3",
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1003140011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "加農光炮：威力+3",
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1003140012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "加農光炮：威力+3",
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1003140013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "加農光炮：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 430,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 430,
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
        "cell": 1003140014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "對手中寶可夢招式後攻擊下降９",
        "kind": "passive",
        "effect": {
          "id": 18109209,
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
            },
            {
              "on": "afterMove",
              "moveId": 86,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            },
            {
              "on": "afterMove",
              "moveId": 204,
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
          "notes": "階級 9 = 必定發動，對手攻擊 −1 階。沿用既有拍組檔的編法：攻擊招式以 afterAttackHit、對手為對象的變化招式（電磁波、撒嬌）以 afterMove 加 moveId 表示。"
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1003140015,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1003140016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手特防降幅威力↑",
        "kind": "passive",
        "effect": {
          "id": 13013901,
          "power": [
            {
              "scope": "move",
              "stat": "spd",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013901）：對手特防每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1003140017,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003140018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003140019,
        "x": -2, "y": 0, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "加農光炮：威力+3",
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1003140020,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "加農光炮：威力+3",
        "kind": "power",
        "moveId": 430,
        "value": 3
      },
      {
        "cell": 1003140021,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003140022,
        "x": -2, "y": -1, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "加農光炮：攻擊時能力提升９",
        "kind": "passive",
        "moveId": 430,
        "effect": {
          "id": 18040909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 430,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1003140023,
        "x": -3, "y": -1, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "上場時能力提升Ｇ１",
        "kind": "passive",
        "effect": {
          "id": 18091401,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1003140024,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依能力升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16012401,
          "power": [
            {
              "scope": "sync",
              "perTotalStage": 0.067,
              "includeCrit": true,
              "cap": 1.2
            }
          ],
          "notes": "依官方效果資料 16012401：把自己所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率、要害率）提升的階數加總，每階 +6.7%，最多 +120%；降低的不算。"
        },
        "encoded": true,
        "desc": "自己的能力提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1003140025,
        "x": -2, "y": -2, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "使出破滅之願時同一能力提升Ｇ",
        "kind": "passive",
        "effect": {
          "id": 18109301,
          "triggers": [
            {
              "on": "afterMove",
              "every": 2,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": 1,
                  "sameStat": true
                }
              ]
            }
          ],
          "notes": "「使出破滅之願時，提高我方全體拍組某一種能力 1 階段」：和「寶可夢使出２次招式時破滅之願」數同樣的寶可夢招式，每第２次發揮一次。提高的是隨機一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當使出「寶可夢使出２次招式時破滅之願」時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。（提高我方全體拍組的相同能力。）"
      },
      {
        "cell": 1003140026,
        "x": 2, "y": -1, "z": -1,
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
        "cell": 1003140027,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1003140028,
        "x": 2, "y": -2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "電磁波：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 86,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 86,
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
        "cell": 1003140029,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003140030,
        "x": 3, "y": -3, "z": 0,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "電磁波：命中率+10",
        "kind": "accuracy",
        "moveId": 86,
        "value": 10
      },
      {
        "cell": 1003140031,
        "x": 2, "y": -3, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "寶可夢使出變化招式時能力提升９",
        "kind": "passive",
        "effect": {
          "id": 18109409,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1003140032,
        "x": 1, "y": -3, "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "對手麻痺時拍組招式↑５",
        "kind": "passive",
        "effect": {
          "id": 16011005,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 5 → 拍組招式威力 +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1003140033,
        "x": 3, "y": -4, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal",
          "notes": "首次陷入異常狀態時解除；只影響我方受到的異常狀態。"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1003140034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢首次使出變化招式時計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15012001,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "firstForTrigger": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「寶可夢首次使出變化招式時」：只算寶可夢的變化招式（電磁波、撒嬌），不含訓練家招式；首次之後不再觸發。"
        },
        "encoded": true,
        "desc": "在寶可夢首次使出變化招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1003140035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1003140036,
        "x": -2, "y": 3, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1003140037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1003140038,
        "x": -3, "y": 4, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1003140039,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "撒嬌：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 204,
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
        "cell": 1003140040,
        "x": -3, "y": 5, "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "向星空許願……！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10314,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10314,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10314,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率回復 1 次使用次數，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1003140041,
        "x": -1, "y": 4, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "首次陷入畏縮、混亂或束縛時解除；只影響我方受到的妨害狀態。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1003140042,
        "x": -2, "y": 5, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "撒嬌：招式後特攻提升１",
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": 18044001,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 204,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻１階段。"
      },
      {
        "cell": 1003140043,
        "x": -3, "y": 6, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "向星空許願……！：招式後附帶回復９",
        "kind": "passive",
        "moveId": 10314,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1003140044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "撒嬌：招式後下次不消耗計量槽９",
        "kind": "passive",
        "moveId": 204,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 204,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "階級 9 = 必定發動。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1003140045,
        "x": -2, "y": 6, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "向星空許願……！：招式後能力提升Ｇ２",
        "kind": "passive",
        "moveId": 10314,
        "effect": {
          "id": 18090502,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10314,
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": 2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1003140046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "感情好到天荒地老之鋼之光線：威力+25",
        "kind": "power",
        "moveId": 99100,
        "value": 25
      },
      {
        "cell": 1003140047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "感情好到天荒地老之鋼之光線：威力+25",
        "kind": "power",
        "moveId": 99100,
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
        ]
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
        ]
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
        ]
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 技術型（Trainer.role 3）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 打擊型（特）取自 PoMaTools（meta.exRole 1，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2023-06-30 取自 PoMaTools 的 _startDate（1688104800000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null。",
      "被動「寶可夢使出２次招式時破滅之願」（每使出２次招式，對第２次招式的目標追加鋼屬性特殊傷害）用 extraDamage 編碼，招式等級 1 的威力依官方效果資料 14010401（Move 9654），每級 +5% 取自 PoMaTools 和 PasioNavi；依附在它上面的「使出破滅之願時同一能力提升」數同樣的招式，每第２次發揮一次。",
      "「向星空許願……！」是訓練家招式，不耗計量槽（gauge 0），使用次數 1 次，對象是我方場地；效果依說明編為計量槽加速場地、特攻 +4 階、擊中要害率 +3 階（數字取自 MoveAndPassiveSkillDigit）；石盤上掛在它身上的「招式後招式次數回復２」依規則用 afterTrainer 加 moveId，「招式後附帶回復９」未模擬，「招式後能力提升Ｇ２」（隨機一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。",
      "各種「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」（攻擊時能力提升９、上場時能力提升Ｇ１、寶可夢使出變化招式時能力提升９、招式後能力提升Ｇ２）是哪一種由遊戲抽選，依「隨機抽選的效果」設定（預設當作沒發生）。「依能力升幅拍組招式↑」依官方效果資料 16012401：自己七項能力和要害率的提高階數合計，每階 +6.7%、最多 +120%。沒有模擬的被動：沙暴無效、附帶回復只影響我方受到的傷害或 HP。",
      "「對手中寶可夢招式後特防下降２階段９」「對手中寶可夢招式後攻擊下降９」的階級 9 = 必定發動；攻擊招式（加農光炮）以 afterAttackHit、對手為對象的變化招式（電磁波、撒嬌）以 afterMove 加 moveId 編碼，沿用既有拍組檔的寫法。",
      "「招式後招式計量槽增加３」40%、「招式後招式次數回復２」30%、「加農光炮」降特防 10% 都依「有機率的追加效果」設定表示（預設當作沒發生）。「依對手特防降幅威力↑」依官方效果資料 13013901，招式每階 +5%、最多 +30%；「對手麻痺時拍組招式↑５」依官方效果資料是 +50%。感情好到天荒地老之鋼之光線的威力倍率沿用 powerByTargetDrops 既有估算。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000425，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
