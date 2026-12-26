/* 鳴依（冠軍）＆美洛耶塔 — 來源：brybry 遊戲資料表（trainerId 10101900000，2026-12-13 取得，首次推出 2023-12-25）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10101900000",
    "releaseDate": "2023-12-25",
    "name": "鳴依（冠軍）＆美洛耶塔",
    "short": "鳴依",
    "mon": "美洛耶塔",
    "type": "psychic",
    "weak": "bug",
    "role": "support",
    "rarity": 5,
    "category": "master",
    "exRole": "sprint",
    "tags": [
      "超能力",
      "合眾",
      "主角",
      "冠軍",
      "合眾的冒險"
    ],
    "themeSkills": [
      {"tag": "超能力", "hp": 60},
      {"tag": "合眾", "hp": 13},
      {"tag": "主角", "hp": 13},
      {"tag": "冠軍", "hp": 13},
      {"tag": "合眾的冒險", "hp": 15}
    ],
    "stats": {
      "hp": [
        100,
        179,
        254,
        551,
        615,
        679,
        871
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
        14,
        54,
        93,
        247,
        279,
        311,
        407
      ],
      "spa": [
        22,
        55,
        85,
        206,
        230,
        254,
        326
      ],
      "spd": [
        17,
        57,
        96,
        250,
        282,
        314,
        410
      ],
      "spe": [
        19,
        66,
        111,
        287,
        323,
        359,
        467
      ]
    },
    "moves": [
      {
        "id": 6039,
        "name": "詠歎之古老之歌",
        "desc": "【開放條件】自己沒有陷入危機時【封印條件】自己陷入危機時攻擊必定會命中。有３０％的機率會讓對手陷入睡眠狀態。提高我方全體拍組的擊中要害率１階段。提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。（提高我方全體拍組的相同能力。）",
        "group": "buddy",
        "type": "psychic",
        "cat": "spec",
        "power": 100,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "requires": { "k": "not", "of": "pinch" },
        "requiresLabel": "自己沒有陷入危機時",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "sleep",
            "chance": 0.3
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 1
          },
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
        ],
        "notes": "遊戲資料表的屬性是一般，歌聲形態的被動「曲目：超能力」把一般屬性的招式變成超能力屬性，所以寫成超能力；舞步形態的「曲目：格鬥」變成格鬥屬性，寫在 overrideIf。「提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段」是隨機抽選（我方全體相同能力），依「隨機抽選的效果」設定（預設當作沒發生）。開放和封印條件以 requires 表示：使出的當下檢查自己的 HP。",
        "overrideIf": {
          "cond": {
            "k": "form",
            "form": "dance"
          },
          "set": {
            "type": "fighting"
          }
        }
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ]
      },
      {
        "id": 47,
        "name": "唱歌",
        "desc": "讓對手陷入睡眠狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "status",
        "power": 0,
        "acc": 45,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "sleep"
          }
        ],
        "notes": "遊戲資料表的屬性是一般，歌聲形態下被「曲目：超能力」改成超能力屬性；變化招式不影響傷害。舞步形態沒有這一招，換成搖晃舞。"
      },
      {
        "id": 11018,
        "name": "榮耀的讚歌",
        "desc": "提高我方全體拍組的速度２階段。當自己為歌聲形態時，會提高我方全體拍組的下次特殊招式威力增強２階段。當自己為舞步形態時，會提高我方全體拍組的下次物理招式威力增強２階段。",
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
            "stat": "spe",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 2,
            "if": {
              "k": "form",
              "form": "song"
            }
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 2,
            "if": {
              "k": "form",
              "form": "dance"
            }
          }
        ]
      }
    ],
    "startForm": "song",
    "formMoves": [
      {
        "id": 298,
        "name": "搖晃舞",
        "desc": "讓對手陷入混亂狀態。",
        "group": "move",
        "type": "fighting",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion"
          }
        ],
        "notes": "遊戲資料表的屬性是一般，舞步形態下被「曲目：格鬥」改成格鬥屬性；變化招式不影響傷害。"
      }
    ],
    "forms": {
      "song": {
        "name": "歌聲形態"
      },
      "dance": {
        "name": "舞步形態",
        "moves": [
          6039,
          19000,
          298,
          11018
        ],
        "passives": {
          "99014501": {
            "id": 99014502,
            "name": "曲目：格鬥",
            "desc": "一般屬性的招式和拍組招式會變成格鬥屬性。當以對手為對象的招式成功時，會提高自己的防禦１階段。",
            "triggers": [
              {
                "on": "afterAttackHit",
                "do": [
                  {
                    "op": "stat",
                    "who": "self",
                    "stat": "def",
                    "n": 1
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
                    "who": "self",
                    "stat": "def",
                    "n": 1
                  }
                ]
              }
            ]
          }
        }
      }
    },
    "sync": {
      "id": 100400,
      "name": "喚醒泛黃回憶之古老之歌",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "psychic",
      "cat": "spec",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "notes": "遊戲資料表標示「沒有追加效果。」屬性同詠歎之古老之歌：歌聲形態是超能力，舞步形態是格鬥。",
      "overrideIf": {
        "cond": {
          "k": "form",
          "form": "dance"
        },
        "set": {
          "type": "fighting"
        }
      }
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
        "id": 99014401,
        "name": "古老鄉愁",
        "desc": "使出包含「古老之歌」的招式或拍組招式攻擊成功時，會切換歌聲形態及舞步形態。在場上且改變形態時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "moveId": 6039,
            "do": [
              {
                "op": "form",
                "form": "dance",
                "if": {
                  "k": "form",
                  "form": "song"
                }
              },
              {
                "op": "form",
                "form": "song",
                "if": {
                  "k": "form",
                  "form": "dance"
                }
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
            ]
          },
          {
            "on": "afterSync",
            "requireHit": true,
            "do": [
              {
                "op": "form",
                "form": "dance",
                "if": {
                  "k": "form",
                  "form": "song"
                }
              },
              {
                "op": "form",
                "form": "song",
                "if": {
                  "k": "form",
                  "form": "dance"
                }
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
            ]
          }
        ],
        "notes": "含「古老之歌」的招式是詠歎之古老之歌（同步招式）和拍組招式。"
      },
      {
        "id": 99014501,
        "name": "曲目：超能力",
        "desc": "一般屬性的招式和拍組招式會變成超能力屬性。當以對手為對象的招式成功時，會提高自己的特防１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spd",
                "n": 1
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
                "who": "self",
                "stat": "spd",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 99014601,
        "name": "操控感情的旋律",
        "desc": "當自己首次以歌聲形態使出以對手為對象的招式時，會降低對手的超能力屬性抵抗１階段。當自己首次以舞步形態使出以對手為對象的招式時，會降低對手的格鬥屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "firstForTrigger": "song",
            "if": {
              "k": "form",
              "form": "song"
            },
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "psychic",
                "n": -1
              }
            ]
          },
          {
            "on": "afterMove",
            "requireHit": true,
            "firstForTrigger": "dance",
            "if": {
              "k": "form",
              "form": "dance"
            },
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "fighting",
                "n": -1
              }
            ]
          }
        ],
        "notes": "兩種形態各一次，看使出招式當下的形態；拍組招式不算：遊戲資料只有寶可夢招式的條件（PassiveSkillElement 8、u6 1），沒有拍組招式的條件（114）。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1010100100,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010100101,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010100102,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010100103,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010100104,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010100105,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010100106,
        "x": 1, "y": 1, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010100107,
        "x": 2, "y": 1, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010100108,
        "x": 1, "y": 2, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010100109,
        "x": 3, "y": 1, "z": -4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010100110,
        "x": 2, "y": 2, "z": -4,
        "name": "詠歎之古老之歌：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6039,
        "value": 3
      },
      {
        "cell": 1010100111,
        "x": 1, "y": 3, "z": -4,
        "name": "詠歎之古老之歌：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6039,
        "value": 3
      },
      {
        "cell": 1010100112,
        "x": 3, "y": 2, "z": -5,
        "name": "詠歎之古老之歌：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6039,
        "value": 3
      },
      {
        "cell": 1010100113,
        "x": 2, "y": 3, "z": -5,
        "name": "詠歎之古老之歌：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6039,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 6039,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010100114,
        "x": 1, "y": 4, "z": -5,
        "name": "上場時擊中要害率提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1010100115,
        "x": 3, "y": 3, "z": -6,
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
        "cell": 1010100116,
        "x": 2, "y": 4, "z": -6,
        "name": "寶可夢出招後防禦↑Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18100309,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的防禦１階段。"
      },
      {
        "cell": 1010100117,
        "x": -2, "y": 0, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010100118,
        "x": -3, "y": 0, "z": 3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010100119,
        "x": -1, "y": -1, "z": 2,
        "name": "詠歎之古老之歌：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6039,
        "value": 3
      },
      {
        "cell": 1010100120,
        "x": -2, "y": -1, "z": 3,
        "name": "詠歎之古老之歌：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6039,
        "value": 3
      },
      {
        "cell": 1010100121,
        "x": -3, "y": -1, "z": 4,
        "name": "搖晃舞：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 298,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 298,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。搖晃舞只有舞步形態才有。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010100122,
        "x": -1, "y": -2, "z": 3,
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
        "cell": 1010100123,
        "x": -2, "y": -2, "z": 4,
        "name": "攻擊混亂中的對手時ＨＰ回復１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1010100124,
        "x": -3, "y": -2, "z": 5,
        "name": "寶可夢出招後特防↑Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18043709,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的特防１階段。"
      },
      {
        "cell": 1010100125,
        "x": -1, "y": -3, "z": 4,
        "name": "攻擊混亂中的對手時能力下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetConfused"
              },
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
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1010100126,
        "x": 1, "y": -2, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010100127,
        "x": 2, "y": -3, "z": 1,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ]
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1010100128,
        "x": 1, "y": -3, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010100129,
        "x": 3, "y": -4, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010100130,
        "x": 2, "y": -4, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010100131,
        "x": 1, "y": -4, "z": 3,
        "name": "傷藥：我方中招後解除異常狀態９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "cure",
                  "who": "allyTarget",
                  "kinds": [
                    "paralysis",
                    "poison",
                    "toxic",
                    "burn",
                    "sleep",
                    "freeze"
                  ]
                }
              ]
            }
          ],
          "notes": "傷藥成功時解除受到回復的我方拍組的異常狀態；道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會解除受到該招式效果影響的我方拍組的異常狀態。"
      },
      {
        "cell": 1010100132,
        "x": 3, "y": -5, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010100133,
        "x": 2, "y": -5, "z": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": null,
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1010100134,
        "x": 1, "y": -5, "z": 4,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": null,
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1010100135,
        "x": 3, "y": -6, "z": 3,
        "name": "傷藥：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010100136,
        "x": 2, "y": -6, "z": 4,
        "name": "傷藥：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010100137,
        "x": -2, "y": 2, "z": 0,
        "name": "唱歌：命中率+10",
        "energy": 5,
        "orbs": 60,
        "kind": "accuracy",
        "moveId": 47,
        "value": 10
      },
      {
        "cell": 1010100138,
        "x": -1, "y": 2, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1010100139,
        "x": -3, "y": 3, "z": 0,
        "name": "唱歌：命中率+10",
        "energy": 5,
        "orbs": 60,
        "kind": "accuracy",
        "moveId": 47,
        "value": 10
      },
      {
        "cell": 1010100140,
        "x": -2, "y": 3, "z": -1,
        "name": "唱歌：招式後招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 47,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 47,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010100141,
        "x": -1, "y": 3, "z": -2,
        "name": "榮耀的讚歌：招式後命中率提升Ｇ１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11018,
        "effect": {
          "id": 18046901,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11018,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的命中率１階段。"
      },
      {
        "cell": 1010100142,
        "x": -3, "y": 4, "z": -1,
        "name": "寶可夢使出變化招式時招式計量槽增加２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12021502,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "gauge",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "只算寶可夢的變化招式（唱歌、搖晃舞）；傷藥是道具類招式，不會觸發。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1010100143,
        "x": -2, "y": 4, "z": -2,
        "name": "榮耀的讚歌：招式後招式次數回復１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11018,
        "effect": {
          "id": 13060201,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11018,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11018,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1010100144,
        "x": -1, "y": 4, "z": -3,
        "name": "訓練家招式後僅限一次賦予物理／特殊增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17068409,
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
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
          "notes": "「在訓練家使出招式時」依自己的訓練家招式（afterTrainer，含道具類招式）解讀，只發揮１次。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1010100145,
        "x": -3, "y": 5, "z": -2,
        "name": "變化招式賦予異常狀態Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17041109,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 47,
              "if": {
                "k": "inflictedOnTarget",
                "kind": "sleep"
              },
              "do": [
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "sleep"
                }
              ]
            }
          ],
          "notes": "鳴依唯一會讓對手陷入異常狀態的變化招式是唱歌（睡眠），所以編成唱歌成功讓目標新陷入睡眠時，才向其他對手擴散。"
        },
        "encoded": true,
        "desc": "使出變化招式讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。"
      },
      {
        "cell": 1010100146,
        "x": 0, "y": 3, "z": -3,
        "name": "喚醒泛黃回憶之古老之歌：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100400,
        "value": 25
      },
      {
        "cell": 1010100147,
        "x": 0, "y": -3, "z": 3,
        "name": "喚醒泛黃回憶之古老之歌：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 100400,
        "value": 25
      },
      {
        "cell": 1800101162,
        "x": 0, "y": 2, "z": -2,
        "name": "榮耀的讚歌：唱歌跳舞的表演台",
        "energy": 0,
        "orbs": 0,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 11018,
        "effect": {
          "id": 99026401,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11018,
              "firstForTrigger": true,
              "if": {
                "k": "form",
                "form": "song"
              },
              "do": [
                {
                  "op": "terrain",
                  "type": "psychic",
                  "ex": false
                }
              ]
            },
            {
              "on": "afterTrainer",
              "moveId": 11018,
              "firstForTrigger": true,
              "if": {
                "k": "form",
                "form": "dance"
              },
              "do": [
                {
                  "op": "zone",
                  "type": "fighting",
                  "ex": false
                }
              ]
            }
          ],
          "notes": "歌聲形態和舞步形態各發動一次。"
        },
        "encoded": true,
        "desc": "當自己首次以歌聲形態由訓練家使出招式時，會將場地變成精神場地。當自己首次以舞步形態由訓練家使出招式時，會將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）"
      },
      {
        "cell": 1800101163,
        "x": 0, "y": -2, "z": 2,
        "name": "榮耀的讚歌：招式後計數加速９",
        "energy": 0,
        "orbs": 0,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 11018,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11018,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      }
    ],
    "luckyExclusive": [
      {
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。",
        "key": "arcLucky11011109"
      },
      {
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
        "key": "arcLucky17087201"
      },
      {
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
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "歌聲形態／舞步形態（美洛耶塔的形態變化，遊戲表 MonsterVariation form 2）：開場是歌聲形態，每次使出詠歎之古老之歌或拍組招式攻擊成功就切換一次，舞步形態再用一次會變回歌聲形態。舞步形態時唱歌換成搖晃舞、「曲目：超能力」換成「曲目：格鬥」，詠歎之古老之歌和拍組招式變成格鬥屬性；能力值倍率都是 100%。寶可夢自己的屬性和弱點也會變，只影響我方受到的傷害，未模擬。",
      "榮耀的讚歌、唱歌跳舞的表演台、操控感情的旋律依形態給不同效果，看使出招式當下的形態（切換發生在招式打完之後）。",
      "石盤「攻擊混亂中的對手時能力下降９」降低的是隨機一種能力，依「隨機抽選的效果」設定（預設當作沒發生）。「我方中招後解除異常狀態９」用引擎的 cure 表示。",
      "「曲目：超能力」「曲目：格鬥」的屬性變化寫在招式的屬性和 overrideIf。「當以對手為對象的招式成功時」提高特防或防禦：變化招式也算，拍組招式不算（遊戲資料只有招式的條件）。",
      "「攻擊混亂中的對手時ＨＰ回復１」、「傷藥：ＨＰ回復招式回復量增加１」這類只和 HP 或防禦有關的效果不影響輸出，未編碼；石盤保留了未模擬格子的原始說明。",
      "合眾的先驅：我方全體拍組的招式威力 +10%，我方每多 1 對合眾標籤拍組 +10%（最多 +30%）；「減輕我方受到招式攻擊時的傷害」不影響輸出，未編碼。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
