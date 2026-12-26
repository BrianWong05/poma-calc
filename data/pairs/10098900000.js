/* 阿爾套裝哈烏＆雷丘（阿羅拉的樣子） — 來源：brybry 遊戲資料表（trainerId 10098900000，初登場 v2.74.0） */
(function (root) {
  const PAIR = {
    "id": "10098900000",
    "releaseDate": "2026-11-01",
    "name": "阿爾套裝哈烏＆雷丘（阿羅拉的樣子）",
    "short": "阿爾套裝哈烏",
    "mon": "雷丘（阿羅拉的樣子）",
    "type": "electric",
    "weak": "ghost",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "strikeP",
    "tags": [
      "電",
      "阿羅拉",
      "勁敵",
      "阿爾套裝",
      "我行我素"
    ],
    "themeSkills": [
      {
        "tag": "電",
        "hp": 24,
        "atk": 24,
        "type": "electric"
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
        "tag": "我行我素",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        98,
        176,
        251,
        548,
        612,
        676,
        868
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
        37,
        61,
        149,
        169,
        189,
        249
      ],
      "spa": [
        16,
        72,
        126,
        335,
        379,
        423,
        555
      ],
      "spd": [
        17,
        43,
        67,
        166,
        186,
        206,
        266
      ],
      "spe": [
        15,
        62,
        107,
        283,
        319,
        355,
        463
      ]
    },
    "moves": [
      {
        "id": 6242,
        "name": "雷電拳・神鳴",
        "desc": "【開放條件】對手的場地上有屬性抵抗降低的寶可夢時【封印條件】無攻擊必定會命中。降低對手的防禦３階段。讓對手陷入麻痺狀態。",
        "group": "buddy",
        "type": "electric",
        "cat": "phys",
        "power": 240,
        "acc": 0,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -3,
            "chance": 1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 1
          }
        ],
        "requires": {
          "k": "enemyRebuff"
        },
        "requiresLabel": "對手的場地上有屬性抵抗降低的寶可夢時",
        "opensOnce": true
      },
      {
        "id": 604,
        "name": "電氣場地",
        "desc": "將場地變成電氣場地。",
        "group": "move",
        "type": "electric",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "electric",
            "ex": false
          }
        ]
      },
      {
        "id": 6243,
        "name": "電光・天閃",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無攻擊必定會命中。讓對手陷入麻痺狀態。即使對象為複數，招式的威力也不會降低。自己的速度提高得越多，自己的下次物理招式威力增強就提高得越多。最多可提高３階段。",
        "group": "buddy",
        "type": "electric",
        "cat": "phys",
        "power": 300,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "onUse": [
          {
            "op": "upNext",
            "cat": "phys",
            "who": "self",
            "scale": "spe",
            "table": [0, 1, 1, 2, 2, 3, 3],
            "sign": 1
          }
        ],
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 1
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式"
      },
      {
        "id": 10986,
        "name": "阿羅拉的光～！",
        "desc": "將場地變成電氣場地。提高自己的下次物理招式威力增強２階段。提高自己的下次拍組招式威力增強５階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "electric",
            "ex": false
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "phys",
            "who": "self"
          },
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
      "id": 128800,
      "name": "雷轟電閃的神招之終極伏特狂雷閃",
      "desc": "自己的速度提高得越多，威力就越大。",
      "group": "sync",
      "type": "electric",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByStatStage": "spe"
    },
    "max": null,
    "passives": [
      {
        "id": 29011501,
        "name": "雷電神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有電標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "電",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 29021501,
        "name": "雷電制裁",
        "desc": "首次上場時，會提高我方全體拍組的電屬性抵抗１階段。首次上場時，會降低對手全體拍組的電屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "electric",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "提高我方的屬性抵抗：不計算我方受到的傷害。"
      },
      {
        "id": 99051801,
        "name": "不拘小節的南國之風",
        "desc": "上場時，會提高自己的攻擊６階段。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。",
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
        "extends": [
          {
            "field": "terrain",
            "key": "electric",
            "sec": 30
          }
        ]
      },
      {
        "id": 99051901,
        "name": "鬆餅的甜甜香氣",
        "desc": "我方隊伍使出拍組招式後，會幫自己的同步招式的使用次數回復１次。我方隊伍使出拍組招式後，會減少自己的「電氣場地」的使用次數１次並發揮下列所有效果。讓發動拍組招式所需的行動數減少３次。將場地變成電氣場地。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 6243,
                "n": 1
              },
              {
                "op": "spendUse",
                "moveId": 604,
                "effects": [
                  {
                    "op": "syncCd",
                    "n": -3
                  },
                  {
                    "op": "terrain",
                    "type": "electric",
                    "ex": false
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": 99052001,
        "name": "心情愉快的陸地衝浪手",
        "desc": "當自己使場地變成電氣場地時，會提高我方全體拍組的速度和閃避率２階段。當自己使場地變成電氣場地時，會提高我方全體拍組的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "selfSetTerrain",
            "if": {
              "k": "setField",
              "key": "electric"
            },
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 2
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "eva",
                "n": 2
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "allies"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009890000,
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
        "cell": 1009890001,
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
        "cell": 1009890002,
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
        "cell": 1009890003,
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
        "cell": 1009890004,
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
        "cell": 1009890005,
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
        "cell": 1009890006,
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
        "cell": 1009890007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 128800,
        "value": 50,
        "name": "雷轟電閃的神招之終極伏特狂雷閃：威力+50"
      },
      {
        "cell": 1009890008,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "自身引發電氣場地時物理增強１",
        "effect": {
          "triggers": [
            {
              "on": "selfSetTerrain",
              "if": {
                "k": "setField",
                "key": "electric"
              },
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當自己使場地變成電氣場地時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1009890009,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "moveId": 604,
        "kind": "passive",
        "name": "電氣場地：首次次數為０時招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 604,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 604,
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
        "cell": 1009890010,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1009890011,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1009890012,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1009890013,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6242,
        "value": 4,
        "name": "雷電拳・神鳴：威力+4"
      },
      {
        "cell": 1009890014,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6242,
        "value": 4,
        "name": "雷電拳・神鳴：威力+4"
      },
      {
        "cell": 1009890015,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "電氣場地時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1009890016,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6242,
        "value": 4,
        "name": "雷電拳・神鳴：威力+4"
      },
      {
        "cell": 1009890017,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時速度提升Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的速度２階段。"
      },
      {
        "cell": 1009890018,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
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
        "cell": 1009890019,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 3,
        "z": -5,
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
        "cell": 1009890020,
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
        "cell": 1009890021,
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
        "cell": 1009890022,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6243,
        "value": 4,
        "name": "電光・天閃：威力+4"
      },
      {
        "cell": 1009890023,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6243,
        "value": 4,
        "name": "電光・天閃：威力+4"
      },
      {
        "cell": 1009890024,
        "energy": 5,
        "orbs": 60,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "passive",
        "name": "麻痺無效",
        "effect": {
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1009890025,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1009890026,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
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
        "cell": 1009890027,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "moveId": 6243,
        "kind": "passive",
        "name": "電光・天閃：招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6243,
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
        "cell": 1009890028,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手麻痺時拍組招式↑５",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1009890029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 3,
        "moveId": 10986,
        "kind": "passive",
        "name": "阿羅拉的光～！：首次訓練家招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
              "moveId": 10986,
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ],
          "notes": "「在訓練家首次使出招式時」：這格綁在阿羅拉的光～！上，只算它第一次使出。「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "在訓練家首次使出招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1009890030,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1009890031,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1009890032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6243,
        "value": 4,
        "name": "電光・天閃：威力+4"
      },
      {
        "cell": 1009890033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6243,
        "value": 4,
        "name": "電光・天閃：威力+4"
      },
      {
        "cell": 1009890034,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "passive",
        "name": "速度下降無效",
        "effect": {
          "statImmune": [
            "spe"
          ]
        },
        "encoded": true,
        "desc": "速度不會降低。"
      },
      {
        "cell": 1009890035,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6243,
        "value": 4,
        "name": "電光・天閃：威力+4"
      },
      {
        "cell": 1009890036,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -4,
        "z": 1,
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
        "cell": 1009890037,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "電氣場地時攻擊招式威力↓３",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當場地為電氣場地時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1009890038,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時能力２↓９",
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
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1009890039,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次危機時ＨＰ回復４",
        "effect": {
          "triggers": [
            {
              "on": "firstPinch",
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
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1009890040,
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
        "cell": 1009890041,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6242,
        "value": 4,
        "name": "雷電拳・神鳴：威力+4"
      },
      {
        "cell": 1009890042,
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
        "cell": 1009890043,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "passive",
        "name": "閃避率下降無效",
        "effect": {
          "statImmune": [
            "eva"
          ]
        },
        "encoded": true,
        "desc": "閃避率不會降低。"
      },
      {
        "cell": 1009890044,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6242,
        "value": 4,
        "name": "雷電拳・神鳴：威力+4"
      },
      {
        "cell": 1009890045,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "上場時閃避率提升２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的閃避率２階段。"
      },
      {
        "cell": 1009890046,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "moveId": 6242,
        "kind": "passive",
        "name": "雷電拳・神鳴：招式後招式計量槽增加２",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6242,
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
        "cell": 1009890047,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1009890048,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "moveId": 6242,
        "kind": "passive",
        "name": "雷電拳・神鳴：攻擊時賦予１種妨害狀態９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 6242,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "randomKind": [
                    "flinch",
                    "confusion",
                    "trap"
                  ]
                }
              ]
            }
          ],
          "notes": "「畏縮、混亂或束縛中的任一狀態」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入畏縮、混亂或束縛中的任一狀態。"
      },
      {
        "cell": 1009890049,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 3,
        "moveId": 6242,
        "kind": "passive",
        "name": "雷電拳・神鳴：對手麻痺時威力提升５",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "moveId": 6242
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1009890050,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 128800,
        "value": 25,
        "name": "雷轟電閃的神招之終極伏特狂雷閃：威力+25"
      },
      {
        "cell": 1009890051,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 128800,
        "value": 25,
        "name": "雷轟電閃的神招之終極伏特狂雷閃：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16011004,
        "name": "對手麻痺時拍組招式↑４",
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "targetStatusKind",
              "kind": "paralysis"
            }
          }
        ],
        "key": "arcLucky16011004"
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
