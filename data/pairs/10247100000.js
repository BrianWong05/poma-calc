/* 美極套裝丹帝＆無極汰那 — 來源：brybry 遊戲資料表（trainerId 10247100000，2026-12-14 取得，首次推出 2021-08-12）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10247100000",
    "releaseDate": "2021-08-12",
    "name": "美極套裝丹帝＆無極汰那",
    "short": "美極套裝丹帝",
    "mon": "無極汰那",
    "type": "dragon",
    "weak": "ground",
    "role": "strikeS",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "龍",
      "伽勒爾",
      "美極套裝",
      "對戰設施的強者",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "龍", "type": "dragon", "atk": 30},
      {"tag": "伽勒爾", "atk": 8},
      {"tag": "美極套裝", "atk": 9},
      {"tag": "對戰設施的強者", "atk": 8},
      {"tag": "我行我素", "atk": 9}
    ],
    "stats": {
      "hp": [
        95,
        182,
        263,
        593,
        665,
        737,
        953
      ],
      "atk": [
        12,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "def": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spa": [
        23,
        67,
        109,
        274,
        310,
        346,
        454
      ],
      "spd": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spe": [
        29,
        78,
        123,
        310,
        350,
        390,
        510
      ]
    },
    "moves": [
      {
        "id": 744,
        "name": "極巨炮",
        "desc": "當對手的氣魄提高時，威力會變成１．５倍。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 144,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "powerIf": [
          {
            "cond": {
              "k": "foeSyncBuff"
            },
            "mult": 1.5,
            "label": "對手的氣魄提高"
          }
        ]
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
        "id": 19052,
        "name": "速度強化＋",
        "desc": "提高自己的速度３階段。",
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
            "stat": "spe",
            "n": 3
          }
        ]
      },
      {
        "id": 12471,
        "name": "無限大啊！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的特攻３階段。讓自己變成下次效果絕佳威力提升狀態。降低自己的特防１階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 3
          },
          {
            "op": "seNext",
            "who": "self"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": -1
          }
        ]
      }
    ],
    "sync": {
      "id": 82600,
      "name": "迎接最高潮之龍之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dragon",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7002,
      "name": "無極光束",
      "desc": "場上的我方拍組每１對會幫自己增加３條招式計量槽。（多隊模式時，會幫我方全體玩家增加３條招式計量槽。）",
      "group": "max",
      "type": "dragon",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "gauge",
          "scale": "allyPairs",
          "mul": 3,
          "cap": 3
        }
      ],
      "notes": "MonsterVariation form 4（moveDynamax1Id）。「場上的我方拍組每１對會幫自己增加３條招式計量槽」：還在場上的我方拍組（自己也算）每 1 對 +3 條。"
    },
    "passives": [
      {
        "id": 18094504,
        "name": "攻擊時７種能力下降4",
        "desc": "使出招式攻擊成功時，有５０％的機率會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "atk",
                "n": -1,
                "chance": 0.5
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -1,
                "chance": 0.5,
                "sameRoll": true
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1,
                "chance": 0.5,
                "sameRoll": true
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1,
                "chance": 0.5,
                "sameRoll": true
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spe",
                "n": -1,
                "chance": 0.5,
                "sameRoll": true
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "acc",
                "n": -1,
                "chance": 0.5,
                "sameRoll": true
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "eva",
                "n": -1,
                "chance": 0.5,
                "sameRoll": true
              }
            ]
          }
        ],
        "notes": "50% 機率同時降低對手七項能力各１階段，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 17044501,
        "name": "拍組極巨化招式後下次傷害防禦",
        "desc": "使出拍組極巨化招式後，會讓自己變成下次傷害防禦狀態。（在下次傷害防禦狀態時，會讓受到的攻擊的傷害變成０，　讓拍組招式等部分攻擊的傷害減半。發揮效果後，便會解除此狀態。）",
        "notes": "使出拍組極巨化招式後變成下次傷害防禦狀態：只影響我方受到的傷害，引擎不模擬，未編碼。"
      },
      {
        "id": 13012301,
        "name": "依速度升幅威力提升",
        "desc": "自己的速度提高得越多，招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "stat": "spe",
            "perStage": 0.05,
            "cap": 0.3
          }
        ],
        "notes": "官方效果資料（PassiveSkillElement 13012301）：自己的速度每提高 1 階，招式威力 +5%，最多 +30%。"
      }
    ],
    "saPassive": {
      "id": 32016501,
      "name": "沒有極限的王者",
      "desc": "拍組極巨化招式的攻擊對象會變成全體。受到此被動技能效果影響的拍組極巨化招式的攻擊，即使對象為複數，威力也不會降低。使出拍組極巨化招式後，會提高自己的下次特殊招式威力增強３階段。使出拍組極巨化招式後，會提高自己的下次拍組招式威力增強５階段。",
      "maxTargetsAll": true,
      "maxHitsAllNoSpread": true,
      "triggers": [
        {
          "on": "afterMax",
          "do": [
            {
              "op": "upNext",
              "who": "self",
              "cat": "spec",
              "n": 3
            },
            {
              "op": "upNext",
              "who": "self",
              "cat": "sync",
              "n": 5
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：23011401 拍組極巨化招式全體化、17070703 拍組極巨化招式後特殊增強3、17077005 拍組極巨化招式後拍組招式增強5。"
    },
    "grid": [
      {
        "cell": 1024710000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024710001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024710002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024710003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024710004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024710005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024710006,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024710007,
        "x": 2, "y": 1, "z": -3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024710008,
        "x": 3, "y": 1, "z": -4,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024710009,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024710010,
        "x": 2, "y": 2, "z": -4,
        "name": "無限大啊！：招式後招式計量槽增加4",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "moveId": 12471,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 12471,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024710011,
        "x": 3, "y": 2, "z": -5,
        "name": "極巨炮：威力+2",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 744,
        "value": 2
      },
      {
        "cell": 1024710012,
        "x": 1, "y": 3, "z": -4,
        "name": "極巨炮：威力+2",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 744,
        "value": 2
      },
      {
        "cell": 1024710013,
        "x": 2, "y": 3, "z": -5,
        "name": "無限大啊！：招式後招式次數回復3",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12471,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12471,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12471,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024710014,
        "x": 3, "y": 3, "z": -6,
        "name": "依對手速度降幅威力提升",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13013201,
          "power": [
            {
              "scope": "move",
              "stat": "spe",
              "perStage": 0.05,
              "cap": 0.3,
              "target": "enemy"
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13013201）：對手速度每降低 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的招式的威力就提高得越多。"
      },
      {
        "cell": 1024710015,
        "x": 1, "y": 4, "z": -5,
        "name": "拍組極巨化招式後速度下降Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18095501,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會降低對手全體拍組的速度１階段。"
      },
      {
        "cell": 1024710016,
        "x": 2, "y": 4, "z": -6,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1024710017,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024710018,
        "x": -2, "y": -1, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024710019,
        "x": -3, "y": -1, "z": 4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024710020,
        "x": -1, "y": -2, "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024710021,
        "x": -2, "y": -2, "z": 4,
        "name": "極巨炮：威力+2",
        "energy": 4,
        "orbs": 48,
        "kind": "power",
        "moveId": 744,
        "value": 2
      },
      {
        "cell": 1024710022,
        "x": -3, "y": -2, "z": 5,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1024710023,
        "x": -1, "y": -3, "z": 4,
        "name": "極巨炮：威力+2",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 744,
        "value": 2
      },
      {
        "cell": 1024710024,
        "x": -2, "y": -3, "z": 5,
        "name": "極巨炮：招式後招式計量槽增加4",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 744,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 744,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024710025,
        "x": -3, "y": -3, "z": 6,
        "name": "極巨炮：威力+2",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 744,
        "value": 2
      },
      {
        "cell": 1024710026,
        "x": -1, "y": -4, "z": 5,
        "name": "依速度升幅拍組招式↑",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010501,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010501），速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1024710027,
        "x": -2, "y": -4, "z": 6,
        "name": "無極光束：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7002,
        "value": 100
      },
      {
        "cell": 1024710028,
        "x": 2, "y": -1, "z": -1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024710029,
        "x": 3, "y": -2, "z": -1,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1024710030,
        "x": 2, "y": -2, "z": 0,
        "name": "要害攻擊＋：招式後招式計量槽增加4",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 19082,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024710031,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024710032,
        "x": 3, "y": -3, "z": 0,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1024710033,
        "x": 2, "y": -3, "z": 1,
        "name": "要害攻擊＋：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19082,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19082,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19082,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024710034,
        "x": 1, "y": -3, "z": 2,
        "name": "無傷上場時挺住",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿時上場會變成挺住狀態：引擎沒有追蹤挺住狀態，未編碼。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1024710035,
        "x": 3, "y": -4, "z": 1,
        "name": "拍組極巨化招式後計數加速1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15011701,
          "triggers": [
            {
              "on": "afterMax",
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
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024710036,
        "x": 2, "y": -4, "z": 2,
        "name": "威力隨招式計量槽提升3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13010503,
          "power": [
            {
              "scope": "move",
              "perGauge": 0.03
            }
          ],
          "notes": "「選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多」：選擇招式時每有 1 格計量槽 +3%（等級 ３），6 格 +18%；只算整格，看付出招式消耗前的格數。依據：Bulbapedia（Power Flux：格數 × 等級 ÷ 100）和 brybry-pokemas-enhancer（每級最多 +6%）一致，官方效果資料 13010503 也是每格 +3%。只加寶可夢招式（含同步招式）。"
        },
        "encoded": true,
        "desc": "選擇招式時，招式計量槽的剩餘量越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1024710037,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024710038,
        "x": -3, "y": 2, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024710039,
        "x": -2, "y": 2, "z": 0,
        "name": "速度強化＋：招式後招式計量槽增加4",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "moveId": 19052,
        "effect": {
          "id": 12020104,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 19052,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "50% 機率，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024710040,
        "x": -1, "y": 2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024710041,
        "x": -3, "y": 3, "z": 0,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1024710042,
        "x": -2, "y": 3, "z": -1,
        "name": "速度強化＋：招式後招式次數回復3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19052,
        "effect": {
          "id": 13060203,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19052,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19052,
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024710043,
        "x": -1, "y": 3, "z": -2,
        "name": "特防下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020401,
          "statImmune": [
            "spd"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "特防不會降低。"
      },
      {
        "cell": 1024710044,
        "x": -3, "y": 4, "z": -1,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1024710045,
        "x": -2, "y": 4, "z": -2,
        "name": "上場時擊中要害率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1024710046,
        "x": 0, "y": 3, "z": -3,
        "name": "迎接最高潮之龍之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 82600,
        "value": 25
      },
      {
        "cell": 1024710047,
        "x": 0, "y": -3, "z": 3,
        "name": "迎接最高潮之龍之光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 82600,
        "value": 25
      },
      {
        "cell": 1024710048,
        "x": 0, "y": 2, "z": -2,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010101,
          "immune": [
            "poison",
            "toxic"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1024710049,
        "x": 0, "y": 4, "z": -4,
        "name": "無限大啊！：招式後下次不消耗計量槽9",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 12471,
        "effect": {
          "id": 17046509,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12471,
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "無限大啊！是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1024710050,
        "x": -1, "y": 4, "z": -3,
        "name": "拍組極巨化招式後計數加速2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 15011702,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1024710051,
        "x": 0, "y": -2, "z": 2,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1024710052,
        "x": 0, "y": -4, "z": 4,
        "name": "訓練家招式後賦予特殊增強(１)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17068709,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ],
          "notes": "「在訓練家使出招式時」沒有指名招式，訓練家招式和道具類招式都算（官方效果資料 8／u6=2，對應 Move 表 u3=2）。"
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1024710053,
        "x": 1, "y": -4, "z": 3,
        "name": "對手中拍組極巨化招式後７種能力下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18113109,
          "triggers": [
            {
              "on": "afterMax",
              "requireHit": true,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "acc",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "eva",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "降低對手七項能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）各１階段。"
        },
        "encoded": true,
        "desc": "當以對手為對象的拍組極巨化招式成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率１階段。"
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
        "notes": "專屬幸運餅乾（itemId 540000000319，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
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
        "notes": "專屬幸運餅乾（三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強2",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "key": "ex17047302",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "專屬幸運餅乾（三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2021-08-12 核對 PoMaTools 的 _startDate（2021-08-12T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeS、EX 體系 support（2024-10-07 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式「無極光束」（moveDynamax1Id 7002）；引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。「場上的我方拍組每１對會幫自己增加３條招式計量槽」用 scale: allyPairs 編碼。",
      "超覺醒被動「沒有極限的王者」（TrainerSpecialAwaking 32016501，超覺醒 5 解鎖）：拍組極巨化招式打對手全體且不降威力（maxTargetsAll、maxHitsAllNoSpread）、使出後自己的下次特殊招式威力增強 +3、下次拍組招式威力增強 +5。",
      "極巨炮「當對手的氣魄提高時，威力會變成１．５倍」用 foeSyncBuff：對手使出過拍組招式就成立；計算頁可以加一筆對手的拍組招式，或手動打開「對手氣魄提高」。",
      "無限大啊！：拍組倒數 −1、自己特攻 +3、下次效果絕佳威力提升、自己特防 −1。",
      "被動「攻擊時７種能力下降４」50% 機率、石盤「招式後招式計量槽增加４」50%、「招式後招式次數回復３」40% 依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式和道具招式的石盤依規則用 afterTrainer 加 moveId。",
      "「依速度升幅威力提升」「依對手速度降幅威力提升」依官方效果資料 13012301、13013201，招式每階 +5%、最多 +30%。「依速度升幅拍組招式↑」依官方效果資料 16010501 逐階計算。",
      "未編碼：被動「拍組極巨化招式後下次傷害防禦」「無傷上場時挺住」只影響我方受到的傷害。",
      "石盤「對手中拍組極巨化招式後７種能力下降９」編成極巨化招式命中後降低命中對象七項能力各 1 階（說明沒有機率）；「拍組極巨化招式後速度下降Ｇ１」降低對手全體速度 1 階；「拍組極巨化招式後計數加速１／２」拍組倒數 −1／−2。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強2」（itemId 540000000319，PotentialLot 707004 三選一）；數值依官方效果資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
