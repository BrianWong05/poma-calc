/* 卡魯穆（冠軍）＆甲賀忍蛙 — 來源：brybry 遊戲資料表（trainerId 10003900000，2026-12-13 取得，首次推出 2022-12-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10003900000",
    "releaseDate": "2022-12-02",
    "name": "卡魯穆（冠軍）＆甲賀忍蛙",
    "short": "卡魯穆（冠軍）",
    "mon": "甲賀忍蛙",
    "type": "dark",
    "weak": "bug",
    "role": "support",
    "exRole": "tech",
    "rarity": 5,
    "category": "master",
    "tags": [
      "惡",
      "卡洛斯",
      "主角",
      "冠軍",
      "圍巾"
    ],
    "themeSkills": [
      {"tag": "惡", "hp": 60},
      {"tag": "卡洛斯", "hp": 13},
      {"tag": "主角", "hp": 13},
      {"tag": "冠軍", "hp": 13},
      {"tag": "圍巾", "hp": 15}
    ],
    "stats": {
      "hp": [
        95,
        170,
        242,
        528,
        588,
        648,
        828
      ],
      "atk": [
        11,
        29,
        47,
        113,
        125,
        137,
        173
      ],
      "def": [
        24,
        64,
        100,
        243,
        275,
        307,
        403
      ],
      "spa": [
        11,
        29,
        47,
        113,
        125,
        137,
        173
      ],
      "spd": [
        21,
        58,
        94,
        237,
        265,
        293,
        377
      ],
      "spe": [
        19,
        72,
        123,
        321,
        365,
        409,
        541
      ]
    },
    "moves": [
      {
        "id": 655,
        "name": "狂舞揮打",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "dark",
        "cat": "phys",
        "power": 50,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 594,
        "name": "飛水手裡劍",
        "desc": "連續攻擊對手２～５次。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 25,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hitRange": [2, 5],
        "notes": "連續攻擊對手２～５次（隨機），以 hitRange 表示：傷害用平均 3.5 次（PasioNavi 在 2～5 次之間平均抽）；開了石盤「連續招式次數３次以上化」時是 3～5 次，平均 4 次。"
      },
      {
        "id": 6006,
        "name": "影子分身・變幻",
        "desc": "【開放條件】封印狀態下我方使出招式攻擊命中１０次時【封印條件】使出此招式時提高我方全體拍組的閃避率２階段。當自己的拍組招式為惡屬性時，會提高我方全體拍組的下次物理招式威力增強２階段。當自己的拍組招式為惡屬性時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）當自己的拍組招式為水屬性時，會提高我方全體拍組的下次特殊招式威力增強２階段。當自己的拍組招式為水屬性時，會將天氣變成下雨。",
        "group": "buddy",
        "type": "normal",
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
            "stat": "eva",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 2,
            "if": {
              "k": "form",
              "form": "dark"
            }
          },
          {
            "op": "zone",
            "type": "dark",
            "ex": false,
            "if": {
              "k": "form",
              "form": "dark"
            }
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 2,
            "if": {
              "k": "form",
              "form": "water"
            }
          },
          {
            "op": "weather",
            "key": "rain",
            "if": {
              "k": "form",
              "form": "water"
            }
          }
        ],
        "requires": {
          "k": "teamHits",
          "n": 10
        },
        "requiresLabel": "封印狀態下我方使出招式攻擊命中１０次時",
        "notes": "「當自己的拍組招式為惡屬性／水屬性時」看當下的型態（惡型態、水型態）。開放條件「命中１０次」以 teamHits 表示：連續攻擊每一下、全體攻擊每隻對手都算一次，使出後重新累計（計算方式的依據見 FORMAT.md）。"
      },
      {
        "id": 10039,
        "name": "共享榮耀",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方全體拍組的攻擊４階段。提高我方全體拍組的特攻和擊中要害率２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "allyField",
        "onUse": [
          {
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          }
        ]
      }
    ],
    "startForm": "dark",
    "forms": {
      "dark": {
        "name": "惡型態"
      },
      "water": {
        "name": "水型態",
        "sync": {
          "id": 94000,
          "name": "一閃即逝的疾風之飛水手裡劍",
          "desc": "沒有追加效果。",
          "group": "sync",
          "type": "water",
          "cat": "spec",
          "power": 250,
          "acc": 0,
          "gauge": 0,
          "uses": 0,
          "target": "opp1"
        },
        "passives": {
          "12021909": {
            "id": 11012202,
            "name": "命中時ＨＰ回復２",
            "desc": "使出招式攻擊命中時，有３０％的機率會回復自己的ＨＰ。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會回復自己的ＨＰ。",
            "notes": "遊戲資料沒有給回復量，不影響輸出，未編碼。"
          },
          "18020901": {
            "id": 17011701,
            "name": "異常無效",
            "desc": "不會陷入異常狀態。",
            "immune": [
              "paralysis",
              "poison",
              "toxic",
              "burn",
              "sleep",
              "freeze"
            ]
          },
          "99012101": {
            "id": 99012201,
            "name": "嚴以律己惡變幻",
            "desc": "在使出惡屬性的招式前，會讓自己的拍組招式和部分被動技能變化成其他內容。",
            "triggers": [
              {
                "on": "beforeMove",
                "moveType": "dark",
                "do": [
                  {
                    "op": "form",
                    "form": "dark"
                  }
                ]
              }
            ],
            "notes": "變回惡型態。"
          }
        }
      }
    },
    "sync": {
      "id": 91400,
      "name": "深藏鬥志之暗襲要害",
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
    "max": null,
    "passives": [
      {
        "id": 28011401,
        "name": "卡洛斯的鬥志",
        "desc": "提高我方全體拍組的物理招式威力２０％。減輕我方全體拍組受到物理招式攻擊時的傷害２５％。當我方隊伍中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "cat": "phys",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "卡洛斯",
            "cap": 0.5
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 99012101,
        "name": "內蘊鬥志水變幻",
        "desc": "在使出水屬性的招式前，會讓自己的拍組招式和部分被動技能變化成其他內容。",
        "notes": "換成水型態：拍組招式變成一閃即逝的疾風之飛水手裡劍，這個被動、命中時招式計量槽增加９、全種類下降無效換成嚴以律己惡變幻、命中時ＨＰ回復２、異常無效。",
        "triggers": [
          {
            "on": "beforeMove",
            "moveType": "water",
            "do": [
              {
                "op": "form",
                "form": "water"
              }
            ]
          }
        ]
      },
      {
        "id": 12021909,
        "name": "命中時招式計量槽增加９",
        "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "moveId": 594,
            "do": [
              {
                "op": "gauge",
                "n": 2
              }
            ]
          }
        ],
        "notes": "連續招式每次命中都增加 1 條：飛水手裡劍固定以 3 次命中計算，第二段 +2 是另外 2 次命中的合計（不隨「連續招式次數３次以上化」改變）。"
      },
      {
        "id": 18020901,
        "name": "全種類下降無效",
        "desc": "所有的能力都不會降低。",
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000390000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000390001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000390002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000390003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000390004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000390005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000390006,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000390007,
        "x": 2, "y": 1, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000390008,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000390009,
        "x": 3, "y": 1, "z": -4,
        "name": "狂舞揮打：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 655,
        "value": 4
      },
      {
        "cell": 1000390010,
        "x": 2, "y": 2, "z": -4,
        "name": "狂舞揮打：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 655,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 655,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000390011,
        "x": 1, "y": 3, "z": -4,
        "name": "狂舞揮打：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 655,
        "value": 4
      },
      {
        "cell": 1000390012,
        "x": 3, "y": 2, "z": -5,
        "name": "狂舞揮打：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 655,
        "value": 4
      },
      {
        "cell": 1000390013,
        "x": 2, "y": 3, "z": -5,
        "name": "狂舞揮打：對手中招後賦予混亂４",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 655,
        "effect": {
          "id": 17040704,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 655,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率混亂（MoveAndPassiveSkillDigit），依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1000390014,
        "x": 1, "y": 4, "z": -5,
        "name": "拍組招式後賦予至多一次物理增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17061009,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「此效果在對戰中僅會發揮１次」以首次拍組招式表示。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高我方全體拍組的下次物理招式威力增強１階段。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1000390015,
        "x": 3, "y": 3, "z": -6,
        "name": "惡顏領域時妨害狀態無效",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17012601,
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": { "k": "zone", "type": "dark" }
        },
        "encoded": true,
        "desc": "當領域為惡顏領域時，不會陷入畏縮、混亂或束縛狀態。"
      },
      {
        "cell": 1000390016,
        "x": 2, "y": 4, "z": -6,
        "name": "惡顏領域時使出招式時ＨＰ回復Ｇ９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11012409,
          "notes": "惡顏領域且使出招式時回復我方全體 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為惡顏領域且使出招式時，會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1000390017,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000390018,
        "x": -3, "y": 0, "z": 3,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1000390019,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000390020,
        "x": -2, "y": -1, "z": 3,
        "name": "飛水手裡劍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 594,
        "value": 1
      },
      {
        "cell": 1000390021,
        "x": -3, "y": -1, "z": 4,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1000390022,
        "x": -1, "y": -2, "z": 3,
        "name": "飛水手裡劍：威力+1",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 594,
        "value": 1
      },
      {
        "cell": 1000390023,
        "x": -2, "y": -2, "z": 4,
        "name": "首次危機時ＨＰ回復４",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11010104,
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
        "cell": 1000390024,
        "x": -3, "y": -2, "z": 5,
        "name": "首次上場時挺住Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17061101,
          "notes": "首次上場時讓我方全體變成挺住狀態，引擎不模擬挺住，未編碼。"
        },
        "encoded": false,
        "desc": "首次上場時，會讓我方全體拍組變成挺住狀態。"
      },
      {
        "cell": 1000390025,
        "x": -1, "y": -3, "z": 4,
        "name": "對手失敗時計數加速２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010902,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，有３０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1000390026,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000390027,
        "x": 2, "y": -3, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000390028,
        "x": 1, "y": -3, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000390029,
        "x": 3, "y": -4, "z": 1,
        "name": "飛水手裡劍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 594,
        "value": 1
      },
      {
        "cell": 1000390030,
        "x": 2, "y": -4, "z": 2,
        "name": "飛水手裡劍：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 594,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 594,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000390031,
        "x": 1, "y": -4, "z": 3,
        "name": "飛水手裡劍：威力+1",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 594,
        "value": 1
      },
      {
        "cell": 1000390032,
        "x": 3, "y": -5, "z": 2,
        "name": "飛水手裡劍：威力+1",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 594,
        "value": 1
      },
      {
        "cell": 1000390033,
        "x": 2, "y": -5, "z": 3,
        "name": "下雨時招式計量槽加速２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010102,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "rain"
            }
          ]
        },
        "encoded": true,
        "desc": "當天氣為下雨時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1000390034,
        "x": 1, "y": -5, "z": 4,
        "name": "拍組招式後賦予至多一次特殊增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17049009,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「此效果在對戰中僅會發揮１次」以首次拍組招式表示。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高我方全體拍組的下次特殊招式威力增強１階段。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1000390035,
        "x": 3, "y": -6, "z": 3,
        "name": "飛水手裡劍：連續招式次數３次以上化",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 594,
        "effect": {
          "id": 13030401,
          "minHits": { "moveId": 594, "n": 3 },
          "notes": "連續招式次數３次以上化：以 minHits 表示，飛水手裡劍從 2～5 次變成 3～5 次，傷害改用平均 4 次。"
        },
        "encoded": true,
        "desc": "當自己使出有連續效果的招式且招式成功時，連續攻擊的次數會達到３次以上。"
      },
      {
        "cell": 1000390036,
        "x": 2, "y": -6, "z": 4,
        "name": "下雨時攻擊招式威力↓２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13020302,
          "notes": "下雨時減輕受到招式攻擊的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為下雨時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1000390037,
        "x": -2, "y": 2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000390038,
        "x": -1, "y": 2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000390039,
        "x": -3, "y": 3, "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000390040,
        "x": -2, "y": 3, "z": -1,
        "name": "狂舞揮打：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 655,
        "value": 4
      },
      {
        "cell": 1000390041,
        "x": -1, "y": 3, "z": -2,
        "name": "狂舞揮打：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 655,
        "value": 4
      },
      {
        "cell": 1000390042,
        "x": -3, "y": 4, "z": -1,
        "name": "共享榮耀：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10039,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10039,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10039,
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
        "cell": 1000390043,
        "x": -2, "y": 4, "z": -2,
        "name": "對手失敗時防禦特防提升Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18105509,
          "triggers": [
            {
              "on": "foeMiss",
              "do": [
                {
                  "op": "randomOne",
                  "of": [
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "def",
                        "n": 1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "spd",
                        "n": 1
                      }
                    ],
                    [
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "def",
                        "n": 1
                      },
                      {
                        "op": "stat",
                        "who": "allies",
                        "stat": "spd",
                        "n": 1
                      }
                    ]
                  ],
                  "best": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手使出以自己為對象的攻擊招式失敗時，會提高我方全體拍組的防禦或特防１階段，或是兩種皆會提高１階段。"
      },
      {
        "cell": 1000390044,
        "x": -1, "y": 4, "z": -3,
        "name": "共享榮耀：招式後計數加速９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10039,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10039,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1000390045,
        "x": -3, "y": 5, "z": -2,
        "name": "共享榮耀：招式後要害率提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 10039,
        "effect": {
          "id": 18043901,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10039,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1000390046,
        "x": 0, "y": 3, "z": -3,
        "name": "深藏鬥志之暗襲要害：威力+50",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 91400,
        "value": 50
      },
      {
        "cell": 1000390047,
        "x": 0, "y": -3, "z": 3,
        "name": "一閃即逝的疾風之飛水手裡劍：威力+50",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 94000,
        "value": 50
      },
      {
        "cell": 1000390048,
        "x": 0, "y": 2, "z": -2,
        "name": "神出鬼沒的黑影",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 99045701,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -3
                },
                {
                  "op": "weather",
                  "key": "rain"
                },
                {
                  "op": "zone",
                  "type": "dark",
                  "ex": false
                }
              ]
            }
          ],
          "notes": "「首次使出拍組招式時」用 afterSync＋first：拍組倒數重設之後才 −3。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，將會發揮下列所有效果。讓發動拍組招式所需的行動數減少３次。會將天氣變成下雨。將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）"
      },
      {
        "cell": 1000390049,
        "x": 0, "y": -2, "z": 2,
        "name": "下雨＆惡顏領域時間延長５",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 19064305,
          "extends": [
            {
              "field": "weather",
              "key": "rain",
              "sec": 50
            },
            {
              "field": "zone",
              "key": "dark",
              "sec": 50
            }
          ],
          "notes": "延長５ = 階級 5 × 10 秒。"
        },
        "encoded": true,
        "desc": "天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。領域變成惡顏領域的瞬間在場上時，會延長惡顏領域的持續時間。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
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
        ]
      },
      {
        "key": "ex17087303",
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
        ]
      }
    ],
    "notes": [
      "拍組分類 master（Trainer 表 exclusivity 2；ScoutPickup 的 Scout 只有 includePairTypes = MasterFair；PoMaTools meta.exclusivity 999）。體系 輔助型／EX體系 技術型（Trainer.role 2、PoMaTools meta.exRole 3；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi）。首次推出日期 2022-12-02 取自 PoMaTools 的 _startDate（1669960800000，UTC 06:00），資料版本 brybry 2.75。",
      "雙型態（遊戲表 MonsterVariation form 2）：開場是惡型態，使出水屬性招式（飛水手裡劍）前變成水型態，使出惡屬性招式（狂舞揮打）前變回惡型態。水型態的拍組招式是 94000「一閃即逝的疾風之飛水手裡劍」（特殊水屬性、威力 250），被動換成嚴以律己惡變幻、命中時ＨＰ回復２（30% 機率回復 HP，未編碼）、異常無效，所以水型態時能力下降無效和命中時計量槽增加都沒有。能力值倍率都是 100%。寶可夢自己的屬性也會變，只影響我方受到的傷害，未模擬。",
      "影子分身・變幻：封印狀態下我方使出招式攻擊命中１０次時才能使用，使出後再封印（見該招式備註）。",
      "沒有模擬的石盤被動：首次上場時挺住、惡顏領域時使出招式回復 HP、下雨時減傷。減傷（卡洛斯的鬥志）不影響輸出，未編碼。",
      "「招式後招式計量槽增加３」是 40% 機率、「招式後招式次數回復２」是 30% 機率、「對手中招後賦予混亂４」是 50% 機率，都依「有機率的追加效果」設定表示。「招式後計數加速９」「招式後要害率提升Ｇ１」沒有機率字樣，照 100% 編碼。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能（PotentialItem 540000000390，PotentialLot 707005 三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。沒有極巨化、超級進化或超覺醒資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
