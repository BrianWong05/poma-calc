/* 鬥子（2022夏季）＆八爪武師 — 來源：brybry 遊戲資料表（trainerId 10004410000，2026-12-14 取得，首次推出 2022-07-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10004410000",
    "releaseDate": "2022-07-02",
    "name": "鬥子（2022夏季）＆八爪武師",
    "short": "鬥子（2022夏季）",
    "mon": "八爪武師",
    "type": "fighting",
    "weak": "psychic",
    "role": "support",
    "exRole": "sprint",
    "rarity": 5,
    "category": "seasonal",
    "tags": [
      "格鬥",
      "合眾",
      "季節服裝",
      "鬥志昂揚",
      "合眾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "格鬥",
        "hp": 60
      },
      {
        "tag": "合眾",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "鬥志昂揚",
        "hp": 15
      },
      {
        "tag": "合眾的冒險",
        "hp": 15
      }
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
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "def": [
        17,
        54,
        90,
        233,
        261,
        289,
        373
      ],
      "spa": [
        8,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "spd": [
        13,
        49,
        82,
        214,
        242,
        270,
        354
      ],
      "spe": [
        9,
        38,
        65,
        175,
        199,
        223,
        295
      ]
    },
    "moves": [
      {
        "id": 280,
        "name": "劈瓦",
        "desc": "解除對手場地的減輕物理傷害狀態和減輕特殊傷害狀態。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 35,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "clearField",
            "fields": [
              "oppPhysDR",
              "oppSpecDR"
            ]
          }
        ],
        "notes": "「解除對手場地的減輕物理傷害狀態和減輕特殊傷害狀態」用 onHit 的 clearField（oppPhysDR、oppSpecDR）表示：命中後才解除，所以劈瓦自己這一下仍吃對手場地的減傷，之後的攻擊才不吃。先打再解除是推測（這個遊戲的追加效果大多在傷害之後），遊戲資料沒有寫。"
      },
      {
        "id": 182,
        "name": "守住",
        "desc": "讓自己變成下次傷害防禦狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "self",
        "notes": "「讓自己變成下次傷害防禦狀態」只影響我方受傷，未模擬。"
      },
      {
        "id": 576,
        "name": "顛倒",
        "desc": "讓對手處於提高狀態的能力之正值（擊中要害率除外）轉為負值。",
        "group": "move",
        "type": "dark",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "onHit": [{ "op": "invertRaises", "who": "target" }]
      },
      {
        "id": 10049,
        "name": "氣勢與毅力！",
        "desc": "提高我方全體拍組的防禦和特防２階段。讓自己變成附帶回復狀態。",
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
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          }
        ],
        "notes": "「讓自己變成附帶回復狀態」是持續回復 HP，不影響輸出，未編碼。"
      }
    ],
    "sync": {
      "id": 90200,
      "name": "永不放棄的鬥志之格鬥衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fighting",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "notes": "「沒有追加效果」，威力 250。"
    },
    "max": null,
    "passives": [
      {
        "id": 18099609,
        "name": "被攻擊時攻擊提升Ｇ９",
        "desc": "受到招式攻擊時，會提高我方全體拍組的攻擊１階段。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "atk",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 17030501,
        "name": "解除異常狀態",
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。",
        "cureFirst": "abnormal"
      },
      {
        "id": 19022101,
        "name": "寶可夢首次使出變化招式時場地招式計量槽加速",
        "desc": "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ],
        "notes": "「寶可夢首次使出變化招式時」：用 afterMove 加 cat status 並限定只發動一次（firstForTrigger）；不要求命中。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000441000,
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
        "cell": 1000441001,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000441002,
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
        "cell": 1000441003,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000441004,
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
        "cell": 1000441005,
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
        "cell": 1000441006,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000441007,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000441008,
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
        "cell": 1000441009,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000441010,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "劈瓦：威力+4",
        "kind": "power",
        "moveId": 280,
        "value": 4
      },
      {
        "cell": 1000441011,
        "x": 1,
        "y": 3,
        "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "劈瓦：威力+4",
        "kind": "power",
        "moveId": 280,
        "value": 4
      },
      {
        "cell": 1000441012,
        "x": 3,
        "y": 2,
        "z": -5,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000441013,
        "x": 2,
        "y": 3,
        "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "劈瓦：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 280,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 280,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000441014,
        "x": 1,
        "y": 4,
        "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時擊中要害率提升Ｇ１",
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
        "cell": 1000441015,
        "x": 3,
        "y": 3,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "劈瓦：攻擊時賦予畏縮２",
        "kind": "passive",
        "moveId": 280,
        "effect": {
          "id": 17041302,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 280,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "等級 2 → 30％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有３０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1000441016,
        "x": 2,
        "y": 4,
        "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢出招後攻擊↑Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 18043009,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「在寶可夢使出招式時」：任何寶可夢招式（含變化招式）都發動，不要求命中；等級 9 沒有機率字樣，編成 100%。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1000441017,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000441018,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "name": "畏縮無效",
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
        "cell": 1000441019,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000441020,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000441021,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "防禦+20",
        "kind": "stat",
        "stat": "def",
        "value": 20
      },
      {
        "cell": 1000441022,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "劈瓦：威力+4",
        "kind": "power",
        "moveId": 280,
        "value": 4
      },
      {
        "cell": 1000441023,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "氣勢與毅力！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10049,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10049,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10049,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000441024,
        "x": -3,
        "y": -2,
        "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時對手防禦下降９",
        "kind": "passive",
        "effect": {
          "id": 18100609,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會降低剛才來攻擊自己的對手的防禦１階段。"
      },
      {
        "cell": 1000441025,
        "x": -1,
        "y": -3,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時ＨＰ回復Ｇ３",
        "kind": "passive",
        "effect": {
          "id": 11011003,
          "notes": "使出招式攻擊成功時有４０％機率回復我方全體拍組的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "使出招式攻擊成功時，有４０％的機率會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1000441026,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000441027,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000441028,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000441029,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000441030,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 7,
        "orbs": 84,
        "name": "守住：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000441031,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000441032,
        "x": 3,
        "y": -5,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "劈瓦：威力+4",
        "kind": "power",
        "moveId": 280,
        "value": 4
      },
      {
        "cell": 1000441033,
        "x": 2,
        "y": -5,
        "z": 3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "首次危機時ＨＰ回復４",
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
        "cell": 1000441034,
        "x": 1,
        "y": -5,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "全種類下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020901,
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
        "cell": 1000441035,
        "x": 3,
        "y": -6,
        "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "首次拍組招式後挺住",
        "kind": "passive",
        "effect": {
          "id": 17043401,
          "notes": "首次使出拍組招式時變成挺住狀態只影響我方 HP，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1000441036,
        "x": 2,
        "y": -6,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式後寶可夢招式次數回復至多一次９",
        "kind": "passive",
        "effect": {
          "id": 16020509,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 182,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "moveId": 576,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「寶可夢的招式」有使用次數限制的是守住（182，1 次）和顛倒（576，2 次），兩招各回復 1 次（沒指定哪一招時全部回復，和 PasioNavi 一樣）；訓練家招式不算。「此效果在對戰中僅會發揮１次」所以只在第一次拍組招式後發揮（first）。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會幫自己的寶可夢的招式的使用次數回復１次。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1000441037,
        "x": -2,
        "y": 2,
        "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000441038,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000441039,
        "x": -3,
        "y": 3,
        "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "劈瓦：威力+4",
        "kind": "power",
        "moveId": 280,
        "value": 4
      },
      {
        "cell": 1000441040,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 7,
        "orbs": 84,
        "name": "顛倒：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 576,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 576,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000441041,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "寶可夢使出變化招式時招式計量槽增加１",
        "kind": "passive",
        "effect": {
          "id": 12021501,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「在寶可夢使出變化招式時，會幫自己增加１條招式計量槽」：變化招式用 afterMove 加 cat status 表示（守住、顛倒；不要求命中）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000441042,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "特防+20",
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1000441043,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "顛倒：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 576,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 576,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 576,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。顛倒是寶可夢招式（group move），所以用 afterMove 觸發。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000441044,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "顛倒：招式後計數加速４",
        "kind": "passive",
        "moveId": 576,
        "effect": {
          "id": 15010604,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 576,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → 50％機率（資料表 MoveAndPassiveSkillDigit）。依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1000441045,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "被攻擊時對手特防下降９",
        "kind": "passive",
        "effect": {
          "id": 18100709,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會降低剛才來攻擊自己的對手的特防１階段。"
      },
      {
        "cell": 1000441046,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "永不放棄的鬥志之格鬥衝擊：威力+25",
        "kind": "power",
        "moveId": 90200,
        "value": 25
      },
      {
        "cell": 1000441047,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "永不放棄的鬥志之格鬥衝擊：威力+25",
        "kind": "power",
        "moveId": 90200,
        "value": 25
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
        "notes": "塔專用潛能餅乾１（itemId 540000000367，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000367，PotentialLot 707005 三選一之一）。"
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
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000367，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。Trainer.role 2（引擎 support）。這個舊拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系取自 PoMaTools（meta.exRole 4 = sprint，2026-07-07 才開放，v2.70）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2022-07-02 取自 PoMaTools 的 _startDate（1656741600000，UTC 06:00），資料版本 brybry 2.75。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null。八爪武師是閃光（Monster 表 monsterBaseId 2108530001，isShiny），名稱取自 monsterNameId 2008530000。",
      "「氣勢與毅力！」是訓練家招式（Move 表 user Trainer，使用次數 2，不耗計量槽，目標我方全體）；石盤上掛在它身上的「招式後招式次數回復２」依規則用 afterTrainer 加 moveId。顛倒、守住是寶可夢招式，石盤上的「招式後招式次數回復２」「招式後招式計量槽增加３」用 afterMove。",
      "沒有模擬的招式效果：守住的下次傷害防禦狀態。",
      "沒有模擬的被動：「攻擊時ＨＰ回復Ｇ３」「首次拍組招式後挺住」（只影響我方 HP 或生存）。「拍組招式後寶可夢招式次數回復至多一次９」回復有使用次數限制的寶可夢招式（守住、顛倒）各 1 次。",
      "「招式後招式計量槽增加３」（40％）、「招式後招式次數回復２」（30％）、「招式後計數加速４」（50％）、「攻擊時賦予畏縮２」（30％）都依「有機率的追加效果」設定表示（預設當作沒發生）。「畏縮無效」以 immune: flinch、「全種類下降無效」以 statImmune、「解除異常狀態」以 cureFirst 表示。「寶可夢出招後攻擊↑Ｇ９」沒有機率字樣，編成每次寶可夢招式後我方全體攻擊 +1 階。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）（中心六格沒有）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。這組沒有延伸石盤（PoMaTools 也是 48 格）。",
      "專屬幸運技能：塔專用潛能餅乾１（PotentialItem 540000000367，PotentialLot 707005 三選一）：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
