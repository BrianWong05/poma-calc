/* 阿爾套裝小剛＆大岩蛇 — 來源：brybry 遊戲資料表（trainerId 10015900000，初登場 v2.65.0） */
(function (root) {
  const PAIR = {
    "id": "10015900000",
    "releaseDate": "2026-02-19",
    "name": "阿爾套裝小剛＆大岩蛇",
    "short": "阿爾套裝小剛",
    "mon": "大岩蛇",
    "type": "rock",
    "weak": "grass",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "strikeP",
    "tags": [
      "岩石",
      "關都",
      "道館館主",
      "阿爾套裝",
      "鍛鍊精壯的身體"
    ],
    "themeSkills": [
      {
        "tag": "岩石",
        "hp": 24,
        "atk": 24,
        "type": "rock"
      },
      {
        "tag": "關都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "道館館主",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "阿爾套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "鍛鍊精壯的身體",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        108,
        187,
        262,
        559,
        623,
        687,
        879
      ],
      "atk": [
        21,
        69,
        114,
        290,
        330,
        370,
        490
      ],
      "def": [
        19,
        46,
        70,
        169,
        189,
        209,
        269
      ],
      "spa": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spd": [
        17,
        41,
        62,
        150,
        170,
        190,
        250
      ],
      "spe": [
        8,
        48,
        87,
        241,
        273,
        305,
        401
      ]
    },
    "moves": [
      {
        "id": 6172,
        "name": "岩崩・天塊",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】無攻擊必定會命中。降低對手的防禦２階段。有３０％的機率會讓對手陷入畏縮狀態。即使對象為複數，招式的威力與追加效果的成功率也不會降低。提高自己的防禦２階段。",
        "group": "buddy",
        "type": "rock",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 2,
            "chance": 1
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2,
            "chance": 1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ],
        "opensOnceStatRaised": "atk"
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "trainer",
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
        "id": 6173,
        "name": "尖石攻擊・天穿",
        "desc": "【開放條件】自己的防禦處於提高狀態時【封印條件】自己的防禦未處於提高狀態時攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。自己的防禦提高得越多，威力就越大。自己的防禦提高得越多，自己發動拍組招式所需的行動數就減少得越多。最多可減少３次。自己的防禦提高得越多，自己的下次物理招式威力增強就提高得越多。最多可提高３階段。消耗自己提高的所有防禦。",
        "group": "buddy",
        "type": "rock",
        "cat": "phys",
        "power": 300,
        "acc": 0,
        "gauge": 4,
        "uses": 1,
        "target": "opp1",
        "alwaysCrit": true,
        "onHit": [
          {
            "op": "syncCd",
            "scale": "def",
            "table": [0, 1, 1, 2, 2, 3, 3],
            "sign": -1
          },
          {
            "op": "upNext",
            "cat": "phys",
            "who": "self",
            "scale": "def",
            "table": [0, 1, 1, 2, 2, 3, 3],
            "sign": 1
          },
          {
            "op": "clearPositiveStat",
            "stat": "def"
          }
        ],
        "requiresRaisedStat": "def",
        "powerByStatStage": "def",
        "statStageTable": [1, 1, 1, 2, 2, 3, 3],
        "notes": "「自己的防禦提高得越多，威力就越大」：倍率照 PoMaTools 的分段（防禦 +0〜+2 ×1、+3〜+4 ×2、+5〜+6 ×3；使用者在 PoMaTools 實測威力 396／792／1188），不是一般的線性（+6 ×2）。PasioNavi 這一招的威力增幅要手動輸入，沒辦法核對。"
      },
      {
        "id": 10159,
        "name": "牽絆堅若磐石！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。讓自己變成下次計量槽消耗０狀態。提高自己的下次物理招式威力增強２階段。提高自己的下次拍組招式威力增強４階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "freeNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "phys",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 4,
            "cat": "sync",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 120100,
      "name": "心如鐵石的神招之岩崩",
      "desc": "提高自己的下次物理招式威力增強２階段。",
      "group": "sync",
      "type": "rock",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "upNext",
          "n": 2,
          "cat": "phys",
          "who": "self"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 29010901,
        "name": "岩石神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有岩石標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "岩石",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 29020901,
        "name": "岩石制裁",
        "desc": "首次上場時，會提高我方全體拍組的岩石屬性抵抗１階段。首次上場時，會降低對手全體拍組的岩石屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "rock",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "提高我方的屬性抵抗：不計算我方受到的傷害。"
      },
      {
        "id": 99037901,
        "name": "還早了一萬光年的挑戰",
        "desc": "首次上場時，會提高自己的攻擊６階段。在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6
              }
            ]
          }
        ],
        "notCounted": "挺住狀態：不計算我方受到的傷害。"
      },
      {
        "id": 99038001,
        "name": "意志與牽絆堅若磐石的男人",
        "desc": "在自己的ＨＰ剩下一半以下時，會減少自己的「傷藥」的使用次數１次並發揮下列所有效果。回復自己的ＨＰ，約為自己最大ＨＰ的５０％。提高自己的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "hpDrop",
            "if": {
              "k": "hpAtMost",
              "n": 50
            },
            "do": [
              {
                "op": "spendUse",
                "moveId": 19000,
                "effects": [
                  {
                    "op": "healMaxHp",
                    "percent": 50
                  },
                  {
                    "op": "upNext",
                    "n": 2,
                    "cat": "phys",
                    "who": "self"
                  }
                ]
              }
            ]
          }
        ],
        "notes": "「傷藥」還有使用次數時才發動，並扣掉 1 次。官方資料沒有「只發動一次」的標記（說明也沒寫「首次」），所以還有次數就每次都發動。"
      },
      {
        "id": 19051901,
        "name": "首次拍組招式後變成岩石領域",
        "desc": "首次使出拍組招式時，會將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "zone",
                "type": "rock",
                "ex": false
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1001590000,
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
        "cell": 1001590001,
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
        "cell": 1001590002,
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
        "cell": 1001590003,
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
        "cell": 1001590004,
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
        "cell": 1001590005,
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
        "cell": 1001590006,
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
        "cell": 1001590007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120100,
        "value": 50,
        "name": "心如鐵石的神招之岩崩：威力+50"
      },
      {
        "cell": 1001590008,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次拍組招式後同步招式回復１",
        "effect": {
          "restoreFirstBuddy": true
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。"
      },
      {
        "cell": 1001590009,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次攻擊時變成岩石領域＆岩石領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "rock",
              "sec": 30
            }
          ],
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "rock",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）領域變成岩石領域的瞬間在場上時，會延長岩石領域的持續時間。"
      },
      {
        "cell": 1001590010,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1001590011,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1001590012,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1001590013,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6172,
        "value": 2,
        "name": "岩崩・天塊：威力+2"
      },
      {
        "cell": 1001590014,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6172,
        "value": 2,
        "name": "岩崩・天塊：威力+2"
      },
      {
        "cell": 1001590015,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6172,
        "value": 2,
        "name": "岩崩・天塊：威力+2"
      },
      {
        "cell": 1001590016,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 2,
        "moveId": 6172,
        "kind": "passive",
        "name": "岩崩・天塊：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6172,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001590017,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時攻擊下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1001590018,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "妨害機率提升１",
        "effect": {
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：岩崩・天塊的畏縮 30% → 60%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1001590019,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊提升時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "atk"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當自己的攻擊提高時，會提高招式的威力。"
      },
      {
        "cell": 1001590020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1001590021,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1001590022,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1001590023,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6173,
        "value": 2,
        "name": "尖石攻擊・天穿：威力+2"
      },
      {
        "cell": 1001590024,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6173,
        "value": 2,
        "name": "尖石攻擊・天穿：威力+2"
      },
      {
        "cell": 1001590025,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6173,
        "value": 2,
        "name": "尖石攻擊・天穿：威力+2"
      },
      {
        "cell": 1001590026,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "岩石領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "rock"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為岩石領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1001590027,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "拍組招式後附帶回復",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1001590028,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "隊伍使出拍組招式後賦予物理增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "teamSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "我方隊伍使出拍組招式後，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1001590029,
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
        "cell": 1001590030,
        "energy": 5,
        "orbs": 60,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "passive",
        "name": "沙暴無效",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1001590031,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1001590032,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1001590033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6173,
        "value": 2,
        "name": "尖石攻擊・天穿：威力+2"
      },
      {
        "cell": 1001590034,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6173,
        "value": 2,
        "name": "尖石攻擊・天穿：威力+2"
      },
      {
        "cell": 1001590035,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：招式後招式次數回復２",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001590036,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "moveId": 19000,
        "kind": "passive",
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1001590037,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 2,
        "moveId": 6173,
        "kind": "passive",
        "name": "尖石攻擊・天穿：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6173,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001590038,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時防禦提升６",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 6,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的防禦６階段。"
      },
      {
        "cell": 1001590039,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 3,
        "moveId": 10159,
        "kind": "passive",
        "name": "牽絆堅若磐石！：招式後賦予物理增強(２)／拍組招式增強(４)",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10159,
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "phys",
                  "who": "self"
                },
                {
                  "op": "upNext",
                  "n": 4,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次物理招式威力增強２階段。招式成功時，會提高自己的下次拍組招式威力增強４階段。"
      },
      {
        "cell": 1001590040,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1001590041,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "攻擊下降無效",
        "effect": {
          "statImmune": [
            "atk"
          ]
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1001590042,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1001590043,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6172,
        "value": 2,
        "name": "岩崩・天塊：威力+2"
      },
      {
        "cell": 1001590044,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6172,
        "value": 2,
        "name": "岩崩・天塊：威力+2"
      },
      {
        "cell": 1001590045,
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
        "cell": 1001590046,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "moveId": 10159,
        "kind": "passive",
        "name": "牽絆堅若磐石！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10159,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10159,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001590047,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "拍組招式後招式計量槽增加６",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "gauge",
                  "n": 6,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己增加６條招式計量槽。"
      },
      {
        "cell": 1001590048,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依防禦升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "def",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的防禦提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1001590049,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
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
        "cell": 1001590050,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120100,
        "value": 25,
        "name": "心如鐵石的神招之岩崩：威力+25"
      },
      {
        "cell": 1001590051,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120100,
        "value": 25,
        "name": "心如鐵石的神招之岩崩：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 13010403,
        "name": "效果絕佳時威力提升３",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.3,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky13010403"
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
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
