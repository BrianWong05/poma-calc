/* 阿爾套裝小霞＆寶石海星 — 來源：brybry 遊戲資料表（trainerId 10110900000，初登場 v2.65.0） */
(function (root) {
  const PAIR = {
    "id": "10110900000",
    "releaseDate": "2026-02-17",
    "name": "阿爾套裝小霞＆寶石海星",
    "short": "阿爾套裝小霞",
    "mon": "寶石海星",
    "type": "water",
    "weak": "dark",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "strikeS",
    "tags": [
      "水",
      "關都",
      "道館館主",
      "阿爾套裝",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "hp": 24,
        "atk": 24,
        "type": "water"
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
        "tag": "鬥志昂揚",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        105,
        183,
        258,
        555,
        619,
        683,
        875
      ],
      "atk": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "def": [
        8,
        34,
        58,
        157,
        177,
        197,
        257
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
        8,
        34,
        58,
        157,
        177,
        197,
        257
      ],
      "spe": [
        13,
        59,
        101,
        277,
        313,
        349,
        457
      ]
    },
    "moves": [
      {
        "id": 6174,
        "name": "泡沫光線・聖泡",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】無攻擊必定會命中。降低對手的特防和速度２階段。",
        "group": "buddy",
        "type": "water",
        "cat": "spec",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -2,
            "chance": 1
          }
        ],
        "opensOnceStatRaised": "spa"
      },
      {
        "id": 8201,
        "name": "關都的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成關都鬥陣（特殊）。關都鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有關都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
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
            "cat": "spec",
            "who": "allies"
          },
          {
            "op": "circle",
            "key": "kanto_spec",
            "name": "關都鬥陣（特殊）",
            "cat": "spec",
            "tag": "關都"
          }
        ]
      },
      {
        "id": 6175,
        "name": "水炮・聖流",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。讓對手陷入混亂狀態。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "water",
        "cat": "spec",
        "power": 350,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 1
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式"
      },
      {
        "id": 11103,
        "name": "撐住並不斷進攻！",
        "desc": "讓自己變成下次傷害防禦狀態。提高自己的下次拍組招式威力增強５階段。讓自己變成挺住狀態。",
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
            "op": "upNext",
            "n": 5,
            "cat": "sync",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 120000,
      "name": "滴水穿石的神招之泡沫光線",
      "desc": "提高自己的下次特殊招式威力增強２階段。",
      "group": "sync",
      "type": "water",
      "cat": "spec",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "upNext",
          "n": 2,
          "cat": "spec",
          "who": "self"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 29010801,
        "name": "水滴神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有水標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "水",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 29020801,
        "name": "水滴制裁",
        "desc": "首次上場時，會提高我方全體拍組的水屬性抵抗１階段。首次上場時，會降低對手全體拍組的水屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "water",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "提高我方的屬性抵抗：不計算我方受到的傷害。"
      },
      {
        "id": 99038101,
        "name": "我的原則就是……",
        "desc": "首次上場時，將會發揮下列所有效果。讓我方場地變成關都鬥陣（特殊）。提高自己的特攻６階段。提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "circle",
                "key": "kanto_spec",
                "name": "關都鬥陣（特殊）",
                "cat": "spec",
                "tag": "關都"
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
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
        "id": 99038301,
        "name": "進攻進攻再進攻！",
        "desc": "當自己將我方場地變成關都鬥陣（特殊）時，會讓發動拍組招式所需的行動數減少１次。當自己將我方場地變成關都鬥陣（特殊）時，會提高自己的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "selfSetCircle",
            "if": {
              "k": "setField",
              "key": "kanto_spec"
            },
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 99038201,
        "name": "寶貝是水屬性寶可夢",
        "desc": "我方隊伍使出拍組招式後，會幫自己的同步招式的使用次數回復１次。我方隊伍使出拍組招式後，會減少自己的「關都的分析」的使用次數１次並發揮下列所有效果。讓我方場地變成關都鬥陣（特殊）。提高我方全體拍組的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 6175,
                "n": 1
              },
              {
                "op": "spendUse",
                "moveId": 8201,
                "effects": [
                  {
                    "op": "circle",
                    "key": "kanto_spec",
                    "name": "關都鬥陣（特殊）",
                    "cat": "spec",
                    "tag": "關都"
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
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1011090000,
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
        "cell": 1011090001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011090002,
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
        "cell": 1011090003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011090004,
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
        "cell": 1011090005,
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
        "cell": 1011090006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20,
        "name": "特攻+20"
      },
      {
        "cell": 1011090007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120000,
        "value": 50,
        "name": "滴水穿石的神招之泡沫光線：威力+50"
      },
      {
        "cell": 1011090008,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次拍組招式後變成下雨＆下雨時間延長３",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "weather",
                  "key": "rain",
                  "ex": false
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "weather",
              "key": "rain",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將天氣變成下雨。天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。"
      },
      {
        "cell": 1011090009,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "俏皮人魚的潛力",
        "effect": {
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 8201,
              "do": [
                {
                  "op": "syncCd",
                  "n": -3
                },
                {
                  "op": "restoreUse",
                  "moveId": 8201,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當「關都的分析」的使用次數首次變成０時，會讓發動拍組招式所需的行動數減少３次。當「關都的分析」的使用次數首次變成０時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1011090010,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011090011,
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
        "cell": 1011090012,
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
        "cell": 1011090013,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6174,
        "value": 4,
        "name": "泡沫光線・聖泡：威力+4"
      },
      {
        "cell": 1011090014,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6174,
        "value": 4,
        "name": "泡沫光線・聖泡：威力+4"
      },
      {
        "cell": 1011090015,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6174,
        "value": 4,
        "name": "泡沫光線・聖泡：威力+4"
      },
      {
        "cell": 1011090016,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1011090017,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊混亂中的對手時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1011090018,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手混亂時寶可夢招式及拍組招式↑３",
        "effect": {
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "confusion"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的招式的威力。當對手陷入混亂狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1011090019,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "關都鬥陣（特殊）時間延長５",
        "effect": {
          "extends": [
            {
              "field": "circle",
              "key": "kanto_spec",
              "sec": 50
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成關都鬥陣（特殊）的瞬間在場上時，會延長關都鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1011090020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1011090021,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011090022,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011090023,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6175,
        "value": 2,
        "name": "水炮・聖流：威力+2"
      },
      {
        "cell": 1011090024,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6175,
        "value": 2,
        "name": "水炮・聖流：威力+2"
      },
      {
        "cell": 1011090025,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6175,
        "value": 2,
        "name": "水炮・聖流：威力+2"
      },
      {
        "cell": 1011090026,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "moveId": 6175,
        "kind": "passive",
        "name": "水炮・聖流：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6175,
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
        "cell": 1011090027,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1011090028,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊混亂中的對手時能力２↓９",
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
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1011090029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 3,
        "moveId": 6175,
        "kind": "passive",
        "name": "水炮・聖流：攻擊時賦予畏縮９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 6175,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1011090030,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011090031,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1011090032,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1011090033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6175,
        "value": 2,
        "name": "水炮・聖流：威力+2"
      },
      {
        "cell": 1011090034,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6175,
        "value": 2,
        "name": "水炮・聖流：威力+2"
      },
      {
        "cell": 1011090035,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -3,
        "z": 0,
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
        "cell": 1011090036,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1011090037,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時賦予拍組招式增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的下次拍組招式威力增強１階段。"
      },
      {
        "cell": 1011090038,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1011090039,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式瞄準要害１",
        "effect": {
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
        "cell": 1011090040,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1011090041,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "特攻下降無效",
        "effect": {
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1011090042,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1011090043,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6174,
        "value": 4,
        "name": "泡沫光線・聖泡：威力+4"
      },
      {
        "cell": 1011090044,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6174,
        "value": 4,
        "name": "泡沫光線・聖泡：威力+4"
      },
      {
        "cell": 1011090045,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "moveId": 6174,
        "kind": "passive",
        "name": "泡沫光線・聖泡：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6174,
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
        "cell": 1011090046,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "鬥陣時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1011090047,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 5,
        "z": -2,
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
        "cell": 1011090048,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "隊伍使出拍組招式後賦予特殊增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "teamSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "我方隊伍使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1011090049,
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
        "cell": 1011090050,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120000,
        "value": 25,
        "name": "滴水穿石的神招之泡沫光線：威力+25"
      },
      {
        "cell": 1011090051,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 120000,
        "value": 25,
        "name": "滴水穿石的神招之泡沫光線：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16030504,
        "name": "鬥陣時拍組招式威力↑４",
        "desc": "當我方場地為任一鬥陣時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": "anyCircle"
          }
        ],
        "key": "arcLucky16030504"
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
