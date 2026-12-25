/* 小光（2023新春）＆花舞鳥 — 來源：brybry 遊戲資料表（trainerId 10116410000，2026-12-14 取得，首次推出 2023-01-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10116410000",
    "releaseDate": "2023-01-01",
    "name": "小光（2023新春）＆花舞鳥",
    "short": "小光（2023新春）",
    "mon": "花舞鳥",
    "type": "ghost",
    "weak": "ice",
    "role": "tech",
    "exRole": "strikeS",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "幽靈",
      "神奧",
      "主角",
      "季節服裝",
      "華麗大賽"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "type": "ghost",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "神奧",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "季節服裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "華麗大賽",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        102,
        175,
        244,
        519,
        579,
        639,
        819
      ],
      "atk": [
        13,
        56,
        95,
        260,
        296,
        332,
        440
      ],
      "def": [
        14,
        38,
        59,
        147,
        167,
        187,
        247
      ],
      "spa": [
        19,
        68,
        113,
        300,
        340,
        380,
        500
      ],
      "spd": [
        14,
        38,
        59,
        147,
        167,
        187,
        247
      ],
      "spe": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ]
    },
    "moves": [
      {
        "id": 8044,
        "name": "覺醒之舞",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 297,
        "name": "羽毛舞",
        "desc": "降低對手的攻擊２階段。",
        "group": "move",
        "type": "flying",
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
        ],
        "notes": "照招式說明填降低２階段；被動「能力下降效果２倍」由引擎加倍，實際降低 ４ 階段。"
      },
      {
        "id": 298,
        "name": "搖晃舞",
        "desc": "讓對手陷入混亂狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion"
          }
        ],
        "notes": "說明沒有寫機率，當作 100%（命中率 100）；Move 表 type 為一般（1）。"
      },
      {
        "id": 11169,
        "name": "超完美舞步！",
        "desc": "讓我方場地變成能力下降防禦狀態。回復自己的ＨＰ，約為自己最大ＨＰ的４０％。提高自己的閃避率１階段。",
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
            "op": "statGuardField"
          },
          {
            "op": "healMaxHp",
            "percent": 40
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 1
          }
        ],
        "notes": "閃避率提高１階段照說明填，被動「自身能力提升效果２倍」由引擎加倍，實際提高 ２ 階段。訓練家招式不耗計量槽，使用次數 2 次。"
      }
    ],
    "sync": {
      "id": 95300,
      "name": "高雅賀新年之幽靈光線",
      "desc": "自己的能力提高得越多，威力就越大。",
      "group": "sync",
      "type": "ghost",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "syncByTotalStages": "self",
      "notes": "「自己的能力提高得越多，威力就越大」：遊戲資料沒有倍率數字，依 ScipocketEX，自己能力升幅（含要害率）合計每階 +1/15，18 階達到 ×2.2。"
    },
    "max": null,
    "passives": [
      {
        "id": 18105001,
        "name": "自身能力提升效果２倍",
        "desc": "當自己的能力提高時，會讓該能力提高的階段變成２倍。",
        "doublesOwnRaises": true,
        "notes": "說明沒有限定來源，所以自己的招式、石盤和隊友給的提升都加倍。擊中要害率也加倍，最多 +3：遊戲的提示把它列為能力之一（「能力提升或下降皆最多變化６階段。（擊中要害率只會提升，且限３階段）」），不算它的說明會寫「擊中要害率除外」。"
      },
      {
        "id": 18092401,
        "name": "能力下降效果２倍",
        "desc": "降低對手的能力時，降低階段會變成２倍。",
        "doublesFoeDrops": true,
        "notes": "說明沒有限定「招式的追加效果」（另一個被動 22010701 才有這個限定），所以招式、石盤被動和幸運技能造成的降低都加倍。"
      },
      {
        "id": 14010301,
        "name": "對手中寶可夢招式後追加幽靈屬性特殊傷害",
        "desc": "當使出以對手為對象的寶可夢招式時，會給予對手追加傷害。（屬性：幽靈　分類：特殊）此傷害不受一部分狀態變化的效果影響。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "extraDamage",
                "who": "moveTargets",
                "type": "ghost",
                "cat": "spec",
                "power": 100
              }
            ]
          }
        ],
        "notes": "這對拍組的寶可夢招式（覺醒之舞、羽毛舞、搖晃舞）都以對手為對象，所以每使出一次寶可夢招式（有沒有命中都算）就在招式之後對招式的對象給予幽靈屬性特殊追加傷害：覺醒之舞、羽毛舞只打一隻，搖晃舞打全體。搖晃舞打全體是依官方效果資料推論的：14010301 的追加傷害（Move 9610）對象是對手全體，和「降低對手的速度」這類照招式對象發揮的被動寫法相同，只打一隻的破滅之願（Move 9654）則寫對手１體。打全體時依數量分攤（２隻 ×2/3、３隻 ×1/2）是推測，和美極套裝赤日的追加傷害相同。PasioNavi 的資料寫對手１體，但計算時不管哪一招都打全部活著的對手並分攤，所以場上不只一隻時，覺醒之舞、羽毛舞的數字會和 PasioNavi 不同。招式等級 1 的威力 100 依官方效果資料 14010301（Move 9610，幽靈屬性、特殊）；依招式等級每級 +5%（100／105／110／115／120），PoMaTools 和 PasioNavi 逐級驗證過（2026-12-19）。被動的威力加成照算（條件符合才算，和其他加成加總），下次特殊招式威力增強不算：PoMaTools 實測過「依對手攻擊降幅威力↑」（對手攻擊 −6 時 120 → 156，2026-12-19）。其餘「不受一部分狀態變化的效果影響」照 PasioNavi 的算法（見 FORMAT.md 的 extraDamage），遊戲未實測。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011641000,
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
        "cell": 1011641001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011641002,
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
        "cell": 1011641003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011641004,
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
        "cell": 1011641005,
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
        "cell": 1011641006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011641007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "name": "閃避率下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020701,
          "statImmune": [
            "eva"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "閃避率不會降低。"
      },
      {
        "cell": 1011641008,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011641009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011641010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "覺醒之舞：威力+3",
        "kind": "power",
        "moveId": 8044,
        "value": 3
      },
      {
        "cell": 1011641011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "覺醒之舞：威力+3",
        "kind": "power",
        "moveId": 8044,
        "value": 3
      },
      {
        "cell": 1011641012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "覺醒之舞：威力+3",
        "kind": "power",
        "moveId": 8044,
        "value": 3
      },
      {
        "cell": 1011641013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "覺醒之舞：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 8044,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 8044,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011641014,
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
        "cell": 1011641015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1011641016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後ＨＰ中回復２",
        "kind": "passive",
        "effect": {
          "id": 11010602,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1011641017,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011641018,
        "x": -3,
        "y": 1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011641019,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "覺醒之舞：威力+3",
        "kind": "power",
        "moveId": 8044,
        "value": 3
      },
      {
        "cell": 1011641020,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "覺醒之舞：威力+3",
        "kind": "power",
        "moveId": 8044,
        "value": 3
      },
      {
        "cell": 1011641021,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "覺醒之舞：威力+3",
        "kind": "power",
        "moveId": 8044,
        "value": 3
      },
      {
        "cell": 1011641022,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "搖晃舞：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 298,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 298,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011641023,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "混亂中的對手攻擊自身的機率↑５",
        "kind": "passive",
        "effect": {
          "id": 17050405,
          "notes": "增加對手因陷入混亂狀態而攻擊自身的機率：引擎不模擬對手混亂時的自傷，未模擬。"
        },
        "encoded": false,
        "desc": "增加對手因陷入混亂狀態而攻擊自身的機率。"
      },
      {
        "cell": 1011641024,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "對手中寶可夢招式後能力下降９",
        "kind": "passive",
        "effect": {
          "id": 18106109,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": -1
                }
              ]
            },
            {
              "on": "afterMove",
              "cat": "status",
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。變化招式（羽毛舞、搖晃舞）也算。"
        },
        "encoded": true,
        "desc": "當使出以對手為對象的寶可夢招式時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1011641025,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "對手妨害狀態時拍組招式提升５",
        "kind": "passive",
        "effect": {
          "id": 16014505,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "targetInterference"
            }
          ],
          "notes": "對手陷入畏縮、混亂或束縛時拍組招式威力 +50%（官方效果資料 16014505）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1011641026,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "中毒無效",
        "kind": "passive",
        "effect": {
          "id": 17010101,
          "immune": [
            "poison",
            "toxic"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1011641027,
        "x": 3,
        "y": -2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011641028,
        "x": 2,
        "y": -2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1011641029,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1011641030,
        "x": 3,
        "y": -3,
        "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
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
        "cell": 1011641031,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "超完美舞步！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11169,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11169,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11169,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。超完美舞步！是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011641032,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後挺住",
        "kind": "passive",
        "effect": {
          "id": 17043401,
          "notes": "首次使出拍組招式時變成挺住狀態只影響我方 HP，引擎沒有挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1011641033,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "超完美舞步！：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 11169,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1011641034,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "超完美舞步！：ＨＰ回復招式回復量增加１",
        "kind": "passive",
        "moveId": 11169,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1011641035,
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
        "cell": 1011641036,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "混亂無效",
        "kind": "passive",
        "effect": {
          "id": 17010701,
          "immune": [
            "confusion"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1011641037,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011641038,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1011641039,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1011641040,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1011641041,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特防+10",
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1011641042,
        "x": -2,
        "y": 5,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "羽毛舞：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 297,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 297,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011641043,
        "x": -3,
        "y": 6,
        "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "首次上場時場地招式計量槽加速",
        "kind": "passive",
        "effect": {
          "id": 12010801,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1011641044,
        "x": -1,
        "y": 5,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢使出變化招式時招式計量槽增加４",
        "kind": "passive",
        "effect": {
          "id": 12021504,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "gauge",
                  "n": 4
                }
              ]
            }
          ],
          "notes": "階級 4 → 增加 4 條（說明的數字）；只算寶可夢的變化招式（羽毛舞、搖晃舞），超完美舞步！是訓練家招式，不會觸發。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加４條招式計量槽。"
      },
      {
        "cell": 1011641045,
        "x": -2,
        "y": 6,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式威力隨招式計量槽提升",
        "kind": "passive",
        "effect": {
          "id": 16013701,
          "power": [
            {
              "scope": "sync",
              "syncPowerFlux": true
            }
          ],
          "notes": "「選擇拍組招式時，招式計量槽的剩餘量越多，拍組招式的威力就提高得越多」：官方效果資料 16013701 是選招時 1～6 格 +17%／+33%／+50%／+67%／+84%／+100%；引擎照 Pasionavi 以完整格數 ÷ 6 計算，和官方差不到 1 個百分點。"
        },
        "encoded": true,
        "desc": "選擇拍組招式時，招式計量槽的剩餘量越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1011641046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "高雅賀新年之幽靈光線：威力+25",
        "kind": "power",
        "moveId": 95300,
        "value": 25
      },
      {
        "cell": 1011641047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "高雅賀新年之幽靈光線：威力+25",
        "kind": "power",
        "moveId": 95300,
        "value": 25
      },
      {
        "cell": 1011641048,
        "x": 0,
        "y": 2,
        "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1011641049,
        "x": 0,
        "y": 4,
        "z": -4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 4,
        "name": "上場時擊中要害率提升１",
        "kind": "passive",
        "effect": {
          "id": 18041901,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的擊中要害率１階段。"
      },
      {
        "cell": 1011641050,
        "x": 0,
        "y": 5,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "首次上場時７種能力↑２",
        "kind": "passive",
        "effect": {
          "id": 18119002,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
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
                  "stat": "spa",
                  "n": 2
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 2
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 2
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 2
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率２階段。"
      },
      {
        "cell": 1011641051,
        "x": 0,
        "y": -2,
        "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "速度+20",
        "kind": "stat",
        "stat": "spe",
        "value": 20
      },
      {
        "cell": 1011641052,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "name": "首次攻擊時變成妖怪領域",
        "kind": "passive",
        "effect": {
          "id": 19057401,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "ghost",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成妖怪領域。（妖怪領域會提高幽靈屬性的攻擊的威力。）"
      },
      {
        "cell": 1011641053,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "name": "妖怪領域時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19029103,
          "extends": [
            {
              "field": "zone",
              "key": "ghost",
              "sec": 30
            }
          ],
          "notes": "延長３ = 階級 3 × 10 秒。"
        },
        "encoded": true,
        "desc": "領域變成妖怪領域的瞬間在場上時，會延長妖怪領域的持續時間。"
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
        "notes": "階級 3 × 10% = +30%（通用規則）。"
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
        "notes": "階級 5 × 10% = +50%（通用規則）。"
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
        ]
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 技術型（Trainer.role 3，引擎 tech）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 特殊攻擊型（引擎 strikeS，exRole 值 1）取自 PoMaTools（meta.exRole 1，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2023-01-01 取自 PoMaTools 的 _startDate（UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools 也沒有），所以 max、saPassive 為 null。Trainer 表與 PoMaTools 的屬性（幽靈）、弱點（冰）一致。拍組招式「高雅賀新年之幽靈光線」只有「自己的能力提高得越多，威力就越大」，威力 200。",
      "沒有模擬的效果：混亂自傷機率提高、首次拍組招式時挺住、依計量槽剩餘量加拍組招式威力、HP 回復量提升。多數只影響我方 HP 或隨機結果。石盤「對手中寶可夢招式後能力下降９」（隨機降低對手一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。",
      "被動「給予對手幽靈屬性特殊分類的追加傷害」用 extraDamage 編碼，招式等級 1 的威力依官方效果資料 14010301（Move 9610），每級 +5% 取自 PoMaTools 和 PasioNavi。",
      "拍組招式的「自己的能力提高得越多」以 syncByTotalStages 計算所有能力的升幅；「依對手攻擊降幅威力↑」依官方效果資料 13014101，招式每階 +5%、最多 +30%；「對手陷入畏縮、混亂或束縛時拍組招式威力提升５」+50%、「招式後招式計量槽增加２」30%、「招式後招式次數回復２」30% 都依官方效果資料（16014505、12020102、13060202）。「在寶可夢使出變化招式時增加 4 條計量槽」只算羽毛舞、搖晃舞。",
      "「超完美舞步！」是訓練家招式（Move.user Trainer，不耗計量槽，使用次數 2 次，對象自己）；石盤上掛在它身上的招式後效果依規則用 afterTrainer 加 moveId。搖晃舞的 Move 表屬性為一般（1），羽毛舞為飛行（10），已照表填寫。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000398，PotentialLot 707006 三選一）：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５。",
      "石盤 cellId 1011641048–1011641053 這 6 格取自遊戲 2.76（AbilityPanel 的時程 chara_8120_0108_FOREVER，2027-01-08 06:00 UTC 開放）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
