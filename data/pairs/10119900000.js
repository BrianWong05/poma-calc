/* 阿爾套裝格拉吉歐＆銀伴戰獸 — 來源：brybry 遊戲資料表（trainerId 10119900000，初登場 v2.74.0） */
(function (root) {
  const PAIR = {
    "id": "10119900000",
    "releaseDate": "2026-10-30",
    "name": "阿爾套裝格拉吉歐＆銀伴戰獸",
    "short": "阿爾套裝格拉吉歐",
    "mon": "銀伴戰獸",
    "type": "normal",
    "weak": "fighting",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "strikeP",
    "tags": [
      "一般",
      "阿羅拉",
      "勁敵",
      "阿爾套裝",
      "邪惡組織"
    ],
    "themeSkills": [
      {
        "tag": "一般",
        "hp": 24,
        "atk": 24,
        "type": "normal"
      },
      {
        "tag": "阿羅拉",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "阿爾套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "邪惡組織",
        "hp": 7,
        "atk": 4
      }
    ],
    "stats": {
      "hp": [
        100,
        178,
        253,
        550,
        614,
        678,
        870
      ],
      "atk": [
        14,
        77,
        137,
        368,
        420,
        472,
        628
      ],
      "def": [
        14,
        40,
        64,
        163,
        183,
        203,
        263
      ],
      "spa": [
        14,
        77,
        137,
        368,
        420,
        472,
        628
      ],
      "spd": [
        14,
        40,
        64,
        163,
        183,
        203,
        263
      ],
      "spe": [
        14,
        57,
        96,
        261,
        297,
        333,
        441
      ]
    },
    "moves": [
      {
        "id": 6240,
        "name": "多屬性攻擊・神纏",
        "desc": "【開放條件】對手的場地上有屬性抵抗降低的寶可夢時【封印條件】無攻擊必定會命中。降低對手的防禦２階段。即使對象為複數，招式的威力也不會降低。每次攻擊命中時，都會提高自己的下次拍組招式威力增強１階段。",
        "group": "buddy",
        "type": "normal",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2
          },
          {
            "op": "upNext",
            "cat": "sync",
            "who": "self",
            "scale": "hitTargets",
            "cap": 3,
            "sign": 1
          }
        ],
        "requires": {
          "k": "enemyRebuff"
        },
        "requiresLabel": "對手的場地上有屬性抵抗降低的寶可夢時",
        "opensOnce": true
      },
      {
        "id": 8218,
        "name": "阿羅拉的熱情",
        "desc": "提高我方全體拍組的下次物理招式威力增強１階段。讓我方場地變成阿羅拉鬥陣（物理）。阿羅拉鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有阿羅拉標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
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
            "n": 1,
            "cat": "phys",
            "who": "allies"
          },
          {
            "op": "circle",
            "key": "alola_phys",
            "name": "阿羅拉鬥陣（物理）",
            "cat": "phys",
            "tag": "阿羅拉"
          }
        ]
      },
      {
        "id": 6241,
        "name": "撕裂爪・天爪",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。當對手陷入物理招式爆擊狀態時，威力會變成２倍。降低對手的防禦２階段。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "normal",
        "cat": "phys",
        "power": 450,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2,
            "chance": 1
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式",
        "powerIf": [
          {
            "cond": {
              "k": "targetBreak",
              "cat": "phys"
            },
            "mult": 2,
            "label": "物理招式爆擊"
          }
        ]
      },
      {
        "id": 11197,
        "name": "這就是決心！",
        "desc": "解除自己的異常狀態與畏縮、混亂和束縛狀態。讓自己變成挺住狀態。在自己的ＨＰ剩下５０％以上時，會提高自己的下次物理招式威力增強２階段。在自己的ＨＰ剩下不到５０％時，會回復自己的ＨＰ，為最大ＨＰ的１００％。",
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
            "op": "cure",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "phys",
            "who": "self",
            "if": "hpAtLeastHalf"
          },
          {
            "op": "healMaxHp",
            "percent": 100,
            "if": {
              "k": "not",
              "of": "hpAtLeastHalf"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 125000,
      "name": "心有靈犀的神招之多屬性攻擊",
      "desc": "首次使出拍組招式時，會將領域變成淨空領域。（淨空領域會提高一般屬性的攻擊的威力。）",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 350,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "afterSync": [
        {
          "op": "zone",
          "type": "normal",
          "ex": false
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 29011401,
        "name": "淨空神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有一般標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "一般",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 29021401,
        "name": "淨空制裁",
        "desc": "首次上場時，會提高我方全體拍組的一般屬性抵抗１階段。首次上場時，會降低對手全體拍組的一般屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "normal",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "提高我方的屬性抵抗：不計算我方受到的傷害。"
      },
      {
        "id": 99051501,
        "name": "守護阿羅拉的孤高之爪",
        "desc": "首次上場時，會讓我方場地變成阿羅拉鬥陣（物理）。首次上場時，會提高自己的攻擊６階段。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "circle",
                "key": "alola_phys",
                "name": "阿羅拉鬥陣（物理）",
                "cat": "phys",
                "tag": "阿羅拉"
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6
              }
            ]
          }
        ]
      },
      {
        "id": 99051601,
        "name": "同類的牽絆",
        "desc": "我方隊伍使出拍組招式後，會減少自己的「阿羅拉的熱情」的使用次數１次並發揮下列所有效果。讓發動拍組招式所需的行動數減少１次。提高我方全體拍組的下次物理招式威力增強２階段。讓我方場地變成阿羅拉鬥陣（物理）。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "spendUse",
                "moveId": 8218,
                "effects": [
                  {
                    "op": "syncCd",
                    "n": -1
                  },
                  {
                    "op": "upNext",
                    "n": 2,
                    "cat": "phys",
                    "who": "allies"
                  },
                  {
                    "op": "circle",
                    "key": "alola_phys",
                    "name": "阿羅拉鬥陣（物理）",
                    "cat": "phys",
                    "tag": "阿羅拉"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": 99051701,
        "name": "摧毀異獸：爆擊",
        "desc": "首次使出拍組招式時，會讓對手全體拍組陷入物理招式爆擊狀態。首次使出拍組招式時，會提高我方隊伍的氣魄１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "break",
                "who": "opps",
                "cat": "phys"
              },
              {
                "op": "syncBuff",
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011990000,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1011990001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1011990002,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011990003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1011990004,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011990005,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011990006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 20,
        "name": "攻擊+20"
      },
      {
        "cell": 1011990007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125000,
        "value": 50,
        "name": "心有靈犀的神招之多屬性攻擊：威力+50"
      },
      {
        "cell": 1011990008,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "moveId": 8218,
        "kind": "passive",
        "name": "阿羅拉的熱情：首次次數為０時招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 8218,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8218,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當招式的使用次數首次變成０時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011990009,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "淨空領域＆阿羅拉鬥陣（物理）時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "normal",
              "sec": 30
            },
            {
              "field": "circle",
              "key": "alola_phys",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成淨空領域的瞬間在場上時，會延長淨空領域的持續時間。我方場地變成阿羅拉鬥陣（物理）的瞬間在場上時，會延長阿羅拉鬥陣（物理）的持續時間。"
      },
      {
        "cell": 1011990010,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011990011,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1011990012,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1011990013,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6240,
        "value": 4,
        "name": "多屬性攻擊・神纏：威力+4"
      },
      {
        "cell": 1011990014,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011990015,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 2,
        "moveId": 6240,
        "kind": "passive",
        "name": "多屬性攻擊・神纏：招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6240,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011990016,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6240,
        "value": 4,
        "name": "多屬性攻擊・神纏：威力+4"
      },
      {
        "cell": 1011990017,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1011990018,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後計數加速１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1011990019,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次使出拍組招式時威力２倍",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 1,
              "cond": "firstUse"
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓拍組招式的威力變成２倍。"
      },
      {
        "cell": 1011990020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011990021,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011990022,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6241,
        "value": 4,
        "name": "撕裂爪・天爪：威力+4"
      },
      {
        "cell": 1011990023,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6241,
        "value": 4,
        "name": "撕裂爪・天爪：威力+4"
      },
      {
        "cell": 1011990024,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011990025,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1011990026,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6241,
        "value": 4,
        "name": "撕裂爪・天爪：威力+4"
      },
      {
        "cell": 1011990027,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "moveId": 6241,
        "kind": "passive",
        "name": "撕裂爪・天爪：招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6241,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1011990028,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "招式後招式計量槽２↑９",
        "effect": {
          "triggers": [
            {
              "on": "afterMoveOrTrainer",
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加２條招式計量槽。"
      },
      {
        "cell": 1011990029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1011990030,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "passive",
        "name": "畏縮無效",
        "effect": {
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1011990031,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011990032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6241,
        "value": 4,
        "name": "撕裂爪・天爪：威力+4"
      },
      {
        "cell": 1011990033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6241,
        "value": 4,
        "name": "撕裂爪・天爪：威力+4"
      },
      {
        "cell": 1011990034,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011990035,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1011990036,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1011990037,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時賦予混亂４",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1011990038,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "全種類下降無效",
        "effect": {
          "statImmune": [
            "atk",
            "def",
            "spa",
            "spd",
            "spe",
            "acc",
            "eva",
            "crit"
          ]
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1011990039,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "atk",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1011990040,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011990041,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011990042,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "灼傷無效",
        "effect": {
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1011990043,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6240,
        "value": 4,
        "name": "多屬性攻擊・神纏：威力+4"
      },
      {
        "cell": 1011990044,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6240,
        "value": 4,
        "name": "多屬性攻擊・神纏：威力+4"
      },
      {
        "cell": 1011990045,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1011990046,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時賦予麻痺４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "paralysis",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入麻痺狀態。"
      },
      {
        "cell": 1011990047,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "淨空領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "normal"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為淨空領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1011990048,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1011990049,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 3,
        "moveId": 11197,
        "kind": "passive",
        "name": "這就是決心！：首次訓練家招式後變成淨空領域",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
              "moveId": 11197,
              "do": [
                {
                  "op": "zone",
                  "type": "normal",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會將領域變成淨空領域。（淨空領域會提高一般屬性的攻擊的威力。）"
      },
      {
        "cell": 1011990050,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125000,
        "value": 25,
        "name": "心有靈犀的神招之多屬性攻擊：威力+25"
      },
      {
        "cell": 1011990051,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125000,
        "value": 25,
        "name": "心有靈犀的神招之多屬性攻擊：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 18040709,
        "name": "攻擊時防禦下降９",
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -1,
                "chance": 1
              }
            ]
          }
        ],
        "key": "arcLucky18040709"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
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
                "n": 3,
                "cat": "sync",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "同步招式與訓練家招式的 HP 條件以 HP 至少一半計算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
