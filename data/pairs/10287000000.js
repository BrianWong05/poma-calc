/* 小青＆故勒頓（完全形態） — 來源：brybry 遊戲資料表（trainerId 10287000000，2026-12-13 取得，首次推出 2025-02-17）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10287000000",
    "releaseDate": "2025-02-17",
    "name": "小青＆故勒頓（完全形態）",
    "short": "小青",
    "mon": "故勒頓（完全形態）",
    "type": "fighting",
    "weak": "fairy",
    "role": "strikeP",
    "rarity": 5,
    "category": "master",
    "exRole": "tech",
    "tags": [
      "格鬥",
      "帕底亞",
      "主角",
      "烹飪",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "格鬥", "type": "fighting", "atk": 30},
      {"tag": "帕底亞", "atk": 8},
      {"tag": "主角", "atk": 8},
      {"tag": "烹飪", "atk": 9},
      {"tag": "我行我素", "atk": 9}
    ],
    "stats": {
      "hp": [
        110,
        187,
        259,
        545,
        605,
        665,
        845
      ],
      "atk": [
        23,
        75,
        123,
        310,
        350,
        390,
        510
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
        49,
        85,
        228,
        260,
        292,
        388
      ],
      "spd": [
        11,
        29,
        44,
        110,
        122,
        134,
        170
      ],
      "spe": [
        16,
        62,
        104,
        280,
        316,
        352,
        460
      ]
    },
    "moves": [
      {
        "id": 878,
        "name": "全開猛撞",
        "desc": "當效果絕佳時，威力會變成１．３倍。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 152,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "powerIf": [
          {
            "cond": "superEffective",
            "mult": 1.3,
            "label": "效果絕佳"
          }
        ],
        "notes": "「當效果絕佳時，威力會變成１．３倍」以 powerIf superEffective ×1.3 表示（倍數取自遊戲說明）。"
      },
      {
        "id": 241,
        "name": "大晴天",
        "desc": "會將天氣變成日照強烈的狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ]
      },
      {
        "id": 6104,
        "name": "Ｓ・全開猛撞",
        "desc": "【開放條件】天氣變成日照強烈的狀態時【封印條件】日照強烈被解除時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。當效果絕佳時，威力會變成１．３倍。降低對手的防禦３階段。使出此招式攻擊且自己的「大晴天」的剩餘次數為１以上時，會減少該使用次數１次並發揮下列所有效果。會將天氣變成日照強烈的狀態。自己發動拍組招式所需的行動數會減少１次。提高自己的下次物理招式威力增強２階段。",
        "group": "buddy",
        "type": "fighting",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "alwaysCrit": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -3
          },
          {
            "op": "spendUse",
            "moveId": 241,
            "effects": [
              {
                "op": "weather",
                "key": "sunny",
                "ex": false
              },
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              }
            ]
          }
        ],
        "requires": "sunny",
        "requiresLabel": "天氣變成日照強烈的狀態時",
        "powerIf": [
          {
            "cond": "superEffective",
            "mult": 1.3,
            "label": "效果絕佳"
          }
        ],
        "notes": "「當效果絕佳時，威力會變成１．３倍」以 powerIf superEffective ×1.3 表示。開放條件「天氣變成日照強烈的狀態時」以 requires: sunny 表示（場上有日照強烈才能使出）。「除了特定情況之外，只要攻擊命中就必定會擊中要害」以 alwaysCrit 表示。"
      },
      {
        "id": 12870,
        "name": "閃亮亮的回憶！",
        "desc": "提高自己的攻擊６階段。提高自己的擊中要害率３階段。當天氣為日照強烈時，還會再提高自己的速度６階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 6,
            "if": "sunny"
          }
        ]
      }
    ],
    "sync": {
      "id": 111300,
      "name": "橘子碩果芬芳的遠古之全開猛撞",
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
        "id": 28012401,
        "name": "帕底亞的鬥志",
        "desc": "提高我方全體拍組的物理招式威力２０％。減輕我方全體拍組受到物理招式攻擊時的傷害２５％。當我方隊伍中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "帕底亞",
            "cap": 0.5,
            "cat": "phys"
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 99021401,
        "name": "肚子咕嚕叫的脈動",
        "desc": "當天氣為日照強烈時，攻擊會變成１．３倍。首次上場時，會將天氣變成日照強烈的狀態。天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "weather",
                "key": "sunny",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "weather",
            "key": "sunny",
            "sec": 50
          }
        ],
        "statMultiplier": {
          "stat": "atk",
          "cond": "sunny",
          "value": 1.3,
          "label": "日照強烈時攻擊"
        },
        "notes": "PassiveSkillChild：23011903 晴天時攻擊↑３（攻擊變成１．３倍）、19020601 首次上場時變成晴天、19020805 晴天時間延長５（階級 ５ × 10 秒）。「日照強烈時攻擊變成１．３倍」以 statMultiplier 表示，和冠軍瑪俐「ＨＰ減少時特攻提升４」同樣乘在加總後的攻擊上。"
      },
      {
        "id": 99021501,
        "name": "只屬於自己的寶物",
        "desc": "首次使出拍組招式時，會提高自己的下次物理招式威力增強２階段。首次使出拍組招式時，會幫自己的寶可夢的變化招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "restoreUse",
                "moveId": 241,
                "n": 1
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：17074302 首次拍組招式後物理增強２、13061801 首次拍組招式後寶可夢變化招式次數回復１（變化招式只有大晴天）。"
      },
      {
        "id": 13082802,
        "name": "晴天時寶可夢招式及拍組招式↑Ｇ２",
        "desc": "當天氣為日照強烈時，會提高我方全體拍組的招式和拍組招式的威力。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "cond": "sunny"
          }
        ],
        "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字），同 10289100000 對同系列被動的編碼；日照強烈時我方全體的寶可夢招式和拍組招式適用。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1028700000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028700001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028700002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028700003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028700004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028700005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028700006,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "全開猛撞：攻擊時寶可夢變化招式次數回復至多一次９",
        "kind": "passive",
        "moveId": 878,
        "effect": {
          "id": 13062009,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 878,
              "firstForTrigger": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 241,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "回復對象「寶可夢的變化招式」只有大晴天（２次）；「此效果在對戰中僅會發揮１次」以 firstForTrigger 表示。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會幫自己的寶可夢的變化招式的使用次數回復１次。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1028700007,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "首次拍組招式後變成晴天",
        "kind": "passive",
        "effect": {
          "id": 19021101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "sunny",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將天氣變成日照強烈的狀態。"
      },
      {
        "cell": 1028700008,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028700009,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028700010,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028700011,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028700012,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "全開猛撞：威力+2",
        "kind": "power",
        "moveId": 878,
        "value": 2
      },
      {
        "cell": 1028700013,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "全開猛撞：威力+2",
        "kind": "power",
        "moveId": 878,
        "value": 2
      },
      {
        "cell": 1028700014,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "全開猛撞：威力+2",
        "kind": "power",
        "moveId": 878,
        "value": 2
      },
      {
        "cell": 1028700015,
        "x": 2, "y": 3, "z": -5,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "晴天時攻擊招式威力↓２",
        "kind": "passive",
        "effect": {
          "id": 13021302,
          "notes": "「晴天時減輕受到招式攻擊時的傷害」只影響我方受傷，未模擬（石盤名稱寫「攻擊招式威力↓２」，說明是減傷）。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1028700016,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1028700017,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次寶可夢變化招式次數為０時物理增強２",
        "kind": "passive",
        "effect": {
          "id": 17080102,
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 241,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "「寶可夢的變化招式」只有大晴天。"
        },
        "encoded": true,
        "desc": "當寶可夢的變化招式的使用次數首次變成０時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1028700018,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時威力提升５",
        "kind": "passive",
        "effect": {
          "id": 13011105,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": "sunny"
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高招式的威力。"
      },
      {
        "cell": 1028700019,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028700020,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028700021,
        "x": -3, "y": -1, "z": 4,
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
        "cell": 1028700022,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028700023,
        "x": -2, "y": -2, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028700024,
        "x": -3, "y": -2, "z": 5,
        "energy": 3,
        "orbs": 36,
        "name": "全開猛撞：威力+2",
        "kind": "power",
        "moveId": 878,
        "value": 2
      },
      {
        "cell": 1028700025,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "全開猛撞：威力+2",
        "kind": "power",
        "moveId": 878,
        "value": 2
      },
      {
        "cell": 1028700026,
        "x": -2, "y": -3, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "全開猛撞：招式後招式計量槽增加２",
        "kind": "passive",
        "moveId": 878,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 878,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級 2 → 30％機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1028700027,
        "x": -3, "y": -3, "z": 6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "攻擊+10",
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1028700028,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高拍組招式的威力。"
      },
      {
        "cell": 1028700029,
        "x": -2, "y": -4, "z": 6,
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
        "cell": 1028700030,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1028700031,
        "x": 3, "y": -2, "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "速度下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020501,
          "statImmune": [
            "spe"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1028700032,
        "x": 2, "y": -2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1028700033,
        "x": 1, "y": -2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "Ｓ・全開猛撞：威力+2",
        "kind": "power",
        "moveId": 6104,
        "value": 2
      },
      {
        "cell": 1028700034,
        "x": 3, "y": -3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "Ｓ・全開猛撞：威力+2",
        "kind": "power",
        "moveId": 6104,
        "value": 2
      },
      {
        "cell": 1028700035,
        "x": 2, "y": -3, "z": 1,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "Ｓ・全開猛撞：威力+2",
        "kind": "power",
        "moveId": 6104,
        "value": 2
      },
      {
        "cell": 1028700036,
        "x": 1, "y": -3, "z": 2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "晴天時回復自己的 HP 不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1028700037,
        "x": 3, "y": -4, "z": 1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依速度升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16010501,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1],
              "value": 0
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010501），速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1028700038,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "「ＨＰ全滿的狀態上場時變成挺住狀態」引擎沒有挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1028700039,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1028700040,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1028700041,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1028700042,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "Ｓ・全開猛撞：威力+2",
        "kind": "power",
        "moveId": 6104,
        "value": 2
      },
      {
        "cell": 1028700043,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "Ｓ・全開猛撞：威力+2",
        "kind": "power",
        "moveId": 6104,
        "value": 2
      },
      {
        "cell": 1028700044,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "閃亮亮的回憶！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12870,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12870,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12870,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1028700045,
        "x": -1, "y": 3, "z": -2,
        "energy": 9,
        "orbs": 108,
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
          ]
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1028700046,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "自身引發晴天時下次不消耗計量槽９",
        "kind": "passive",
        "effect": {
          "id": 17080209,
          "triggers": [
            {
              "on": "selfSetWeather",
              "if": {
                "k": "setField",
                "key": "sunny"
              },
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
        "desc": "當自己使天氣變成日照強烈時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1028700047,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "閃亮亮的回憶！：招式後賦予物理增強(２)９",
        "kind": "passive",
        "moveId": 12870,
        "effect": {
          "id": 17060309,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12870,
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer；９ → 機率 100%。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1028700048,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "橘子碩果芬芳的遠古之全開猛撞：威力+25",
        "kind": "power",
        "moveId": 111300,
        "value": 25
      },
      {
        "cell": 1028700049,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "橘子碩果芬芳的遠古之全開猛撞：威力+25",
        "kind": "power",
        "moveId": 111300,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex17071801",
        "id": 17071801,
        "name": "首次上場時物理增強１",
        "desc": "首次上場時，會提高自己的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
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
        "notes": "小青專用潛能餅乾１（itemId 540000000102）。"
      },
      {
        "key": "ex13010405",
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。塔專用的潛能餅乾１（itemId 540000000537，PotentialLot 707004 三選一之一）。"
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
        "notes": "塔專用的潛能餅乾１（itemId 540000000537，三選一之一）。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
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
        "notes": "塔專用的潛能餅乾１（itemId 540000000537，三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 0、PoMaTools exRole 3：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeP、exRole tech。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，ScoutPickup 把這組拍組列為精選的搜尋（5 個 scoutId）的 includePairTypes 都是只有 MasterFair 一種。首次推出日期 2025-02-17 取自 PoMaTools 的 _startDate（UTC）。",
      "資料表沒有超覺醒（TrainerSpecialAwaking）資料，也沒有極巨化、超級進化資料，saPassive 與 max 為 null。",
      "MonsterBase 的形態是「完全形態」（formId 90004），拍組名稱和 mon 依官方 monster_form 字串寫成「故勒頓（完全形態）」。",
      "「帕底亞的鬥志」減輕我方全體受到物理招式攻擊時的傷害（含帕底亞標籤加成）只影響我方受傷，未模擬。",
      "全開猛撞和Ｓ・全開猛撞「當效果絕佳時，威力會變成１．３倍」是招式本身的倍率，以招式的 powerIf（superEffective ×1.3）表示，倍數取自遊戲說明。",
      "Ｓ・全開猛撞的開放條件以 requires: sunny 表示；封印條件（日照強烈被解除時）由「需要日照強烈才能使出」自然涵蓋。「使出此招式攻擊且大晴天的剩餘次數為１以上時，減少１次使用次數並發揮效果」用 spendUse 編碼（天氣變成日照強烈、發動拍組招式所需的行動數減少１次、下次物理招式威力增強２階段）；降低對手防禦３階段在命中後直接套用。",
      "被動「肚子咕嚕叫的脈動」的「日照強烈時攻擊變成１．３倍」是能力值倍率，以 statMultiplier（條件：日照強烈）表示，乘在加總後的攻擊上；首次上場時變成晴天、晴天時間延長５（50 秒）已編碼。",
      "「晴天時寶可夢招式及拍組招式↑Ｇ２」資料表沒有倍率數字，依通用規則階級 × 10% 編為 +20%，與 10289100000 同系列被動的做法一致。",
      "石盤「晴天時威力提升５」「晴天時拍組招式威力提升５」+50% 依通用規則階級 × 10%。「依速度升幅拍組招式↑」依官方效果資料 16010501 逐階計算。",
      "石盤「攻擊下降無效」「速度下降無效」用 statImmune；「晴天時攻擊招式威力↓２」說明是減傷、「晴天時ＨＰ回復１」「無傷上場時挺住」不影響輸出，未編碼。",
      "石盤「招式後招式計量槽增加２」（30％）、「閃亮亮的回憶！：招式後招式次數回復２」（30％）依「有機率的追加效果」設定，預設當作沒發生；「攻擊時寶可夢變化招式次數回復至多一次９」以 firstForTrigger 表示「僅發揮１次」。",
      "專屬幸運技能：「首次上場時物理增強１」為小青專用潛能餅乾１（itemId 540000000102）；「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用的潛能餅乾１（itemId 540000000537，PotentialLot 707004 三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
