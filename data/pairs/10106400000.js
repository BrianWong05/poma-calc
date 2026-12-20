/* 小菊兒（2023春季）＆波克基古 — 來源：brybry 遊戲資料表（trainerId 10106400000，2026-12-14 取得，首次推出 2023-02-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10106400000",
    "releaseDate": "2023-02-02",
    "name": "小菊兒（2023春季）＆波克基古",
    "short": "小菊兒（2023春季）",
    "mon": "波克基古",
    "type": "flying",
    "weak": "steel",
    "role": "strikeP",
    "exRole": "support",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "飛行",
      "合眾",
      "季節服裝",
      "圍巾",
      "表演家"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "type": "flying",
        "atk": 30
      },
      {
        "tag": "合眾",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "圍巾",
        "atk": 9
      },
      {
        "tag": "表演家",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        99,
        171,
        240,
        515,
        575,
        635,
        815
      ],
      "atk": [
        15,
        65,
        113,
        300,
        340,
        380,
        500
      ],
      "def": [
        11,
        34,
        55,
        143,
        159,
        175,
        223
      ],
      "spa": [
        15,
        65,
        113,
        300,
        340,
        380,
        500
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
        12,
        45,
        75,
        196,
        220,
        244,
        316
      ]
    },
    "moves": [
      {
        "id": 118,
        "name": "揮指",
        "desc": "從各種招式當中，使用其中一種招式。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "notes": "每次隨機使出 19 種招式之一（引擎的 METRONOME），依「隨機抽選的效果」設定：當作沒發生時不造成傷害，最有利時取傷害最高的那一招。清單依 Serebii，威力和命中率依遊戲表。"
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
        "id": 19,
        "name": "飛翔",
        "desc": "變成飛翔狀態。變成飛翔狀態一段時間後，將會解除飛翔狀態並且攻擊對手。在飛翔狀態時，無法做出其他行動。在飛翔狀態時，對手絕大多數的招式不會命中。在飛翔狀態時，若受到拍組招式或拍組極巨化招式攻擊，將會解除飛翔狀態。",
        "group": "move",
        "type": "flying",
        "cat": "phys",
        "power": 169,
        "acc": 95,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "notes": "飛翔是兩段式招式（先變成飛翔狀態，一段時間後才攻擊），照使用者決定（2026-12-20）維持一個動作：當作一次攻擊、不算等待的時間（引擎有等待攻擊的機制，兩段式招式不用）；飛翔狀態中無法行動、對手大多數招式不會命中等也未模擬。"
      },
      {
        "id": 11064,
        "name": "傳遞幸福",
        "desc": "提高自己的攻擊和特攻３階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 95900,
      "name": "蜜糖大美女之飛行衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "flying",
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
        "id": 13016405,
        "name": "寶可夢招式及拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該招式的威力。當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "moveAndSync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
      },
      {
        "id": 17061509,
        "name": "寶可夢使出變化招式時賦予物理／特殊增強(１)９",
        "desc": "在寶可夢使出變化招式時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1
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
        "notes": "「在寶可夢使出變化招式時」依既有拍組檔的寫法編為 afterMove 加 cat status（寶可夢的變化招式；道具招式和訓練家招式不觸發，所以只有揮指會觸發）。等級 9 的說明文沒有寫機率，當作 100%。"
      },
      {
        "id": 15011309,
        "name": "效果絕佳時計數加速９",
        "desc": "當招式的效果絕佳時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "superEffective",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "「當招式的效果絕佳時」以 afterAttackHit 加 if: superEffective 表示（至少一個被打中的對手弱點是這招的屬性）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1010640000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010640001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010640002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010640003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010640004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010640005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010640006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010640007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010640008,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010640009,
        "x": 1, "y": 2, "z": -3,
        "energy": 3,
        "orbs": 36,
        "name": "飛翔：威力+3",
        "kind": "power",
        "moveId": 19,
        "value": 3
      },
      {
        "cell": 1010640010,
        "x": 2, "y": 2, "z": -4,
        "energy": 7,
        "orbs": 84,
        "name": "揮指：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 118,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 118,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（說明文寫明）。引擎依「有機率的追加效果」設定（預設當作沒發生）。變化招式只要沒被標為落空就算成功。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010640011,
        "x": 3, "y": 2, "z": -5,
        "energy": 5,
        "orbs": 60,
        "name": "攻擊下降無效",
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
        "cell": 1010640012,
        "x": 1, "y": 3, "z": -4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "異常狀態妨害機率提升１",
        "kind": "passive",
        "effect": {
          "id": 22010601,
          "statusChanceMultiplier": 2,
          "notes": "異常狀態妨害機率提升１：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（１階 ×２），這是推測。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）；這組套用在揮指抽到的招式上（例如惡之波動的畏縮 20% 變 40%）。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態，或畏縮、混亂、束縛的狀態變化時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1010640013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "攻擊+20",
        "kind": "stat",
        "stat": "atk",
        "value": 20
      },
      {
        "cell": 1010640014,
        "x": 3, "y": 3, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "揮指：攻擊時能力提升９",
        "kind": "passive",
        "moveId": 118,
        "effect": {
          "id": 18040909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 118,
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
        "cell": 1010640015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "揮指：效果絕佳時威力提升５",
        "kind": "passive",
        "moveId": 118,
        "effect": {
          "id": 13010405,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "superEffective",
              "moveId": 118
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%）。算在揮指抽到的招式上。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1010640016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "揮指：效果絕佳時計數加速９",
        "kind": "passive",
        "moveId": 118,
        "effect": {
          "id": 15011309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 118,
              "if": "superEffective",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "看揮指抽到的招式：至少一個被打中的對手弱點是那一招的屬性。"
        },
        "encoded": true,
        "desc": "當招式的效果絕佳時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1010640017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010640018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010640019,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010640020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010640021,
        "x": -2, "y": -2, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "飛翔：命中率+5",
        "kind": "accuracy",
        "moveId": 19,
        "value": 5
      },
      {
        "cell": 1010640022,
        "x": -3, "y": -2, "z": 5,
        "energy": 3,
        "orbs": 36,
        "name": "飛翔：威力+3",
        "kind": "power",
        "moveId": 19,
        "value": 3
      },
      {
        "cell": 1010640023,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "飛翔：威力+3",
        "kind": "power",
        "moveId": 19,
        "value": 3
      },
      {
        "cell": 1010640024,
        "x": -2, "y": -3, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "飛翔：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 19,
              "requireHit": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010640025,
        "x": -3, "y": -3, "z": 6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "對手失敗時閃避率提升９",
        "kind": "passive",
        "effect": {
          "id": 18092309,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1010640026,
        "x": -1, "y": -4, "z": 5,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "對手失敗時賦予物理／特殊增強(１)９",
        "kind": "passive",
        "effect": {
          "id": 17062209,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 1
                },
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1010640027,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後快攻次數回復３",
        "kind": "passive",
        "effect": {
          "id": 16020203,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19,
                  "n": 3
                }
              ]
            }
          ],
          "notes": "「有快攻效果的招式」只有飛翔（19，Move 表 tags 含快攻 bit 4），回復 3 次。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己有快攻效果的招式的使用次數回復３次。"
      },
      {
        "cell": 1010640028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010640029,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010640030,
        "x": 2, "y": -2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010640031,
        "x": 1, "y": -2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "飛翔：威力+3",
        "kind": "power",
        "moveId": 19,
        "value": 3
      },
      {
        "cell": 1010640032,
        "x": 3, "y": -3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "傳遞幸福：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11064,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11064,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11064,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010640033,
        "x": 2, "y": -3, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "傳遞幸福：招式後命中率提升１",
        "kind": "passive",
        "moveId": 11064,
        "effect": {
          "id": 18106401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11064,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的命中率１階段。"
      },
      {
        "cell": 1010640034,
        "x": 1, "y": -3, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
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
        "cell": 1010640035,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式效果絕佳時威力↑５",
        "kind": "passive",
        "effect": {
          "id": 16010305,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該拍組招式的威力。"
      },
      {
        "cell": 1010640036,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "傳遞幸福：招式後下次效果絕佳威力提升９",
        "kind": "passive",
        "moveId": 11064,
        "effect": {
          "id": 17043509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11064,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。等級 9 的說明文沒有寫機率，當作必定發動。"
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1010640037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010640038,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010640039,
        "x": -2, "y": 2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "要害攻擊＋：招式後招式次數回復２",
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
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具招式（要害攻擊＋）只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010640040,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "飛翔：威力+3",
        "kind": "power",
        "moveId": 19,
        "value": 3
      },
      {
        "cell": 1010640041,
        "x": -3, "y": 3, "z": 0,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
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
        "cell": 1010640042,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特攻+20",
        "kind": "stat",
        "stat": "spa",
        "value": 20
      },
      {
        "cell": 1010640043,
        "x": -1, "y": 3, "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "擊中要害時威力提升１",
        "kind": "passive",
        "effect": {
          "id": 13010601,
          "power": [
            {
              "scope": "all",
              "value": 0.1,
              "cond": "crit"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1010640044,
        "x": -3, "y": 4, "z": -1,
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
        "cell": 1010640045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1010640046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "蜜糖大美女之飛行衝擊：威力+25",
        "kind": "power",
        "moveId": 95900,
        "value": 25
      },
      {
        "cell": 1010640047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "蜜糖大美女之飛行衝擊：威力+25",
        "kind": "power",
        "moveId": 95900,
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。塔專用潛能餅乾（PotentialItem 540000000402，PotentialLot 707004 三選一之一）。"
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
        "notes": "等級 3 → +30%（通用規則：等級 × 10%）。塔專用潛能餅乾（PotentialItem 540000000402，PotentialLot 707004 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（PotentialItem 540000000402，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 0（物理攻擊）；exRole：Trainer 表沒有 exRole／EX 欄位，採 PoMaTools 的 exRole 2（這組拍組在 v2.70 之後才有 EX 體系；_exRoleDate 1783404000000）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeP、exRole support。",
      "分類 seasonal：Trainer 表 exclusivity 是 3、scoutMethod 是 1，和 PoMaTools meta.exclusivity 3 一致。首次推出日期 2023-02-02 取自 PoMaTools sync_meta_list 的 meta._startDate（1675317600000，UTC 06:00）。",
      "沒有超級進化、極巨化、太晶化或超覺醒資料（TrainerSpecialAwaking 沒有這組拍組、MonsterVariation 沒有波克基古的型態；PoMaTools features 的 specialAwakening／megaEvolution／dynamax／tera 都是 false），所以 max、saPassive 為 null。",
      "揮指（118）是寶可夢招式（Move.user 寶可夢、u3 為 1），一般屬性的變化招式、計量槽 1，效果是隨機使用一種招式：會抽到的招式寫在引擎的 METRONOME（清單依 Serebii，數值依遊戲表 Move）。石盤「招式後招式計量槽增加３」「效果絕佳時威力提升５」「效果絕佳時計數加速９」「攻擊時能力提升９」掛在它上面，後三者看抽到的招式（計量槽一格以 afterMove 加 moveId 編碼）。要害攻擊＋是 Move.user 為寶可夢、u3 為 2 的道具招式（group item），傳遞幸福是訓練家招式：石盤「招式後招式次數回復２」「招式後命中率提升１」「招式後下次效果絕佳威力提升９」掛在它們上面，因此用 afterTrainer 加 moveId。",
      "飛翔（19）資料表計量槽 0、使用次數 3（沿用既有拍組檔的寫法）：兩段式招式照使用者決定（2026-12-20）維持一個動作（不用引擎的等待攻擊機制），當作一次攻擊；石盤「招式後招式次數回復２」編為 afterMove 加 moveId、requireHit。",
      "被動／石盤「寶可夢使出變化招式時賦予物理／特殊增強(１)９」只有揮指會觸發（afterMove cat status；道具招式要害攻擊＋不觸發）。",
      "石盤「拍組招式後快攻次數回復３」回復飛翔（Move 表 tags 含快攻）3 次。石盤「異常狀態妨害機率提升１」依「等級＋1」約定編成 ×２，套用在揮指抽到的招式上。",
      "機率類效果（招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定；階級 9 的「寶可夢使出變化招式時賦予物理／特殊增強(１)９」「招式後下次效果絕佳威力提升９」說明文沒有寫機率，當作必定發動。「效果絕佳時威力提升５」「拍組招式效果絕佳時威力↑５」「寶可夢招式及拍組招式效果絕佳時威力↑５」依階級 × 10%（FORMAT.md 的規則）；「擊中要害時威力提升１」同。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。",
      "專屬幸運技能（PotentialItem 540000000402，PotentialLot 707004，三選一）：效果絕佳時威力提升５、擊中要害時威力提升３、首次上場時賦予物理／特殊增強２；PoMaTools 顯示的塔餅乾 itemId 是 540000000139，這裡以遊戲資料的 PotentialItem 為準。這組拍組沒有另外的專用潛能餅乾。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
