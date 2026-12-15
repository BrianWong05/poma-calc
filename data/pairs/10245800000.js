/* 瑪俐（競技服）＆長毛巨魔 — 來源：brybry 2.75 遊戲資料表（trainerId 10245800000，初登場 v2.66.0） */
(function (root) {
  const PAIR = {
    "id": "10245800000",
    "releaseDate": "2026-03-14",
    "name": "瑪俐（競技服）＆長毛巨魔",
    "short": "瑪俐（競技服）",
    "mon": "長毛巨魔",
    "type": "dark",
    "weak": "fairy",
    "role": "field",
    "rarity": 5,
    "exRole": "support",
    "tags": [
      "惡",
      "伽勒爾",
      "勁敵",
      "雙馬尾",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "伽勒爾",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "雙馬尾",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "鬥志昂揚",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        99,
        174,
        246,
        532,
        592,
        652,
        832
      ],
      "atk": [
        21,
        76,
        127,
        336,
        380,
        424,
        556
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
        16,
        55,
        91,
        234,
        266,
        298,
        394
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
        51,
        87,
        230,
        258,
        286,
        370
      ]
    },
    "moves": [
      {
        "id": 44,
        "name": "咬住",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 42,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 19160,
        "name": "絕佳強化",
        "desc": "讓我方變成下次效果絕佳威力提升狀態。",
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
            "op": "seNext",
            "who": "allyTarget"
          }
        ]
      },
      {
        "id": 6181,
        "name": "惡鬼之假跪真撞",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。降低對手的防禦和特防２階段。使出此招式攻擊且自己的「絕佳強化」的剩餘次數為１以上時，會減少該使用次數１次並發揮下列所有效果。讓我方全體拍組變成下次效果絕佳威力提升狀態。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "group": "buddy",
        "type": "dark",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "spendUse",
            "moveId": 19160,
            "effects": [
              {
                "op": "seNext",
                "who": "allies"
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 2
              }
            ]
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
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己已使出１次招式"
      },
      {
        "id": 12451,
        "name": "我也是背負著很多的！",
        "desc": "將領域變成ＥＸ惡顏領域。（ＥＸ惡顏領域會提高惡屬性的攻擊的威力。）讓我方變成下次效果絕佳威力提升狀態。分別提高我方的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
            "op": "zone",
            "type": "dark",
            "ex": true
          },
          {
            "op": "seNext",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "allyTarget"
          }
        ]
      }
    ],
    "sync": {
      "id": 125400,
      "name": "在大家的加油吶喊下獲勝之惡之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dark",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7054,
      "name": "超極巨睡魔降臨",
      "desc": "讓對手陷入睡眠狀態。",
      "group": "max",
      "type": "dark",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "oppAll",
      "onHit": [
        {
          "op": "status",
          "who": "hitTargets",
          "kind": "sleep",
          "chance": 1
        }
      ],
      "noSpread": true
    },
    "passives": [
      {
        "id": 29030801,
        "name": "伽勒爾的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有伽勒爾標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "galarRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "伽勒爾",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ],
        "notes": "多隊模式的說明與道館無關。"
      },
      {
        "id": 99039401,
        "name": "來自故鄉的加油吶喊",
        "desc": "當自己首次使ＥＸ惡顏領域生效時，會提高自己的攻擊４階段。當自己首次使ＥＸ惡顏領域生效時，會提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 12451,
            "firstForTrigger": true,
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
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
        ]
      },
      {
        "id": 99039501,
        "name": "回應聲援的笑容",
        "desc": "使出拍組極巨化招式後，將會發揮下列所有效果。讓發動拍組招式所需的行動數減少１次。將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）幫自己的「絕佳強化」的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "zone",
                "type": "dark",
                "ex": false
              },
              {
                "op": "restoreUse",
                "moveId": 19160,
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 23011401,
        "name": "拍組極巨化招式全體化",
        "desc": "拍組極巨化招式的攻擊對象會變成全體。受到此被動技能效果影響的拍組極巨化招式的攻擊，即使對象為複數，威力也不會降低。",
        "maxTargetsAll": true,
        "maxHitsAllNoSpread": true
      },
      {
        "id": 0,
        "name": "",
        "desc": "",
        "notes": "此效果尚未模擬。"
      }
    ],
    "saPassive": {
      "id": 32022001,
      "name": "昔日狂熱湧上心頭",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。我方隊伍使出拍組招式後，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
        },
        {
          "on": "afterMax",
          "do": [
            {
              "op": "syncCd",
              "n": -2
            }
          ]
        },
        {
          "on": "teamSync",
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
    "grid": [
      {
        "cell": 1024580000,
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
        "cell": 1024580001,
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
        "cell": 1024580002,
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
        "cell": 1024580003,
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
        "cell": 1024580004,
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
        "cell": 1024580005,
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
        "cell": 1024580006,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "惡顏領域時妨害狀態無效",
        "effect": {
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": { "k": "zone", "type": "dark" }
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，不會陷入畏縮、混亂或束縛狀態。"
      },
      {
        "cell": 1024580007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "拍組極巨化招式後物理／特殊增強Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "phys",
                  "who": "allies"
                },
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1024580008,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -5,
        "z": 5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "寶可夢／拍組／拍組極巨化招式擊中要害化",
        "effect": {
          "alwaysCritScope": "all"
        },
        "encoded": true,
        "desc": "除了特定情況之外，只要寶可夢招式、拍組招式或拍組極巨化招式的攻擊命中就必定會擊中要害。"
      },
      {
        "cell": 1024580009,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "惡顏領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為惡顏領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1024580010,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 4,
        "kind": "passive",
        "name": "惡顏領域時拍組招式↑Ｇ３",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "zone",
                "type": "dark"
              },
              "who": "allies"
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，會提高我方全體拍組的拍組招式的威力。"
      },
      {
        "cell": 1024580011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後絕佳強化次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19160,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的「絕佳強化」的使用次數回復１次。"
      },
      {
        "cell": 1024580012,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1024580013,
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
        "cell": 1024580014,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 44,
        "value": 3,
        "name": "咬住：威力+3"
      },
      {
        "cell": 1024580015,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 44,
        "value": 3,
        "name": "咬住：威力+3"
      },
      {
        "cell": 1024580016,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "moveId": 44,
        "kind": "passive",
        "name": "咬住：招式後招式計量槽增加９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 44,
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
        "cell": 1024580017,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 44,
        "kind": "passive",
        "name": "咬住：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 44,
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
        "cell": 1024580018,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手睡眠時威力↑Ｇ２",
        "effect": {
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "sleep"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當攻擊對象陷入睡眠狀態時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1024580019,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "moveId": 44,
        "kind": "passive",
        "name": "咬住：妨害機率提升１",
        "effect": {
          "moveId": 44,
          "statusChanceMultiplier": 2,
          "statusFamily": "interference",
          "notes": "資料表未提供倍率，依「階級＋1」推測為 ×2。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1024580020,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "moveId": 44,
        "kind": "passive",
        "name": "咬住：對手中招後賦予睡眠４",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 44,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "sleep",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入睡眠狀態。"
      },
      {
        "cell": 1024580021,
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
        "cell": 1024580022,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1024580023,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1024580024,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024580025,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6181,
        "value": 3,
        "name": "惡鬼之假跪真撞：威力+3"
      },
      {
        "cell": 1024580026,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1024580027,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6181,
        "value": 3,
        "name": "惡鬼之假跪真撞：威力+3"
      },
      {
        "cell": 1024580028,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 12451,
        "kind": "passive",
        "name": "我也是背負著很多的！：我方中招後賦予物理／特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12451,
              "do": [
                {
                  "op": "upNext",
                  "cat": "phys",
                  "who": "allyTarget",
                  "n": 1
                },
                {
                  "op": "upNext",
                  "cat": "spec",
                  "who": "allyTarget",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會分別提高受到該招式效果影響的我方拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1024580029,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時能力下降９",
        "effect": {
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
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1024580030,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7054,
        "value": 100,
        "name": "超極巨睡魔降臨：威力+100"
      },
      {
        "cell": 1024580031,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組極巨化招式後下次不消耗計量槽Ｇ",
        "effect": {
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "freeNext",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1024580032,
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
        "cell": 1024580033,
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
        "cell": 1024580034,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024580035,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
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
        "cell": 1024580036,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6181,
        "value": 3,
        "name": "惡鬼之假跪真撞：威力+3"
      },
      {
        "cell": 1024580037,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "moveId": 6181,
        "kind": "passive",
        "name": "惡鬼之假跪真撞：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6181,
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
        "cell": 1024580038,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6181,
        "value": 3,
        "name": "惡鬼之假跪真撞：威力+3"
      },
      {
        "cell": 1024580039,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6181,
        "value": 3,
        "name": "惡鬼之假跪真撞：威力+3"
      },
      {
        "cell": 1024580040,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "訓練家出招後場地招式計量槽加速９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1024580041,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依攻擊升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ]
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024580042,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時攻擊提升２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1024580043,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1024580044,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1024580045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 44,
        "value": 3,
        "name": "咬住：威力+3"
      },
      {
        "cell": 1024580046,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 44,
        "value": 3,
        "name": "咬住：威力+3"
      },
      {
        "cell": 1024580047,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 44,
        "value": 3,
        "name": "咬住：威力+3"
      },
      {
        "cell": 1024580048,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 19160,
        "kind": "passive",
        "name": "絕佳強化：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19160,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19160,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024580049,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "惡顏領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "dark"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1024580050,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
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
        "cell": 1024580051,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "惡顏領域時威力提升５",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "zone",
                "type": "dark"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，會提高招式的威力。"
      },
      {
        "cell": 1024580052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125400,
        "value": 25,
        "name": "在大家的加油吶喊下獲勝之惡之衝擊：威力+25"
      },
      {
        "cell": 1024580053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 125400,
        "value": 25,
        "name": "在大家的加油吶喊下獲勝之惡之衝擊：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16015403,
        "name": "攻擊提升時拍組極巨化招式威力提升３",
        "desc": "當自己的攻擊提高時，會提高拍組極巨化招式的威力。",
        "key": "arcLucky16015403",
        "power": [
          {
            "scope": "max",
            "value": 0.3,
            "cond": {
              "k": "selfStatUp",
              "stat": "atk"
            }
          }
        ]
      },
      {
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
        "key": "arcLucky12012502"
      },
      {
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
        "key": "arcLucky16030702"
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "pokefairEx"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
