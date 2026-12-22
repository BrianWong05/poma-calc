/* 美極套裝阿球＆頑皮雷彈（洗翠的樣子） — 來源：brybry 遊戲資料表（trainerId 10282100000，初登場 v2.64.0） */
(function (root) {
  const PAIR = {
    "id": "10282100000",
    "releaseDate": "2026-01-01",
    "name": "美極套裝阿球＆頑皮雷彈（洗翠的樣子）",
    "short": "美極套裝阿球",
    "mon": "頑皮雷彈（洗翠的樣子）",
    "type": "grass",
    "weak": "ice",
    "role": "field",
    "exRole": "sprint",
    "rarity": 5,
    "category": "pokefairEx",
    "tags": [
      "草",
      "伽勒爾",
      "美極套裝"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "伽勒爾",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "美極套裝",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        101,
        178,
        250,
        536,
        600,
        664,
        856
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
        12,
        35,
        56,
        144,
        160,
        176,
        224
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
        37,
        58,
        146,
        162,
        178,
        226
      ],
      "spe": [
        23,
        89,
        152,
        394,
        446,
        498,
        654
      ]
    },
    "moves": [
      {
        "id": 412,
        "name": "能量球",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 49,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.1
          }
        ]
      },
      {
        "id": 835,
        "name": "葉綠爆震",
        "desc": "受到自己最大ＨＰ的５０％的傷害。",
        "group": "move",
        "type": "grass",
        "cat": "spec",
        "power": 199,
        "acc": 95,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "loseMaxHp",
            "percent": 50
          }
        ],
        "notes": "「受到自己最大ＨＰ的５０％的傷害」用 loseMaxHp 表示，命中才扣；石盤「葉綠爆震：反衝傷害無效９」點了就不扣。HP 不夠扣時會瀕死，瀕死前的大爆炸和拍組倒數減少照常發動（自傷可以讓自己瀕死是推測，沒有在遊戲裡實測）。"
      },
      {
        "id": 6168,
        "name": "同步葉綠爆震",
        "desc": "【開放條件】自己的速度處於提高狀態時【封印條件】無攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。降低對手的特防２階段。首次使出此招式攻擊成功時，會將場地變成ＥＸ青草場地。",
        "group": "buddy",
        "type": "grass",
        "cat": "spec",
        "power": 600,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "alwaysCrit": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          }
        ],
        "opensOnceStatRaised": "spe",
        "onFirstHit": [
          {
            "op": "terrain",
            "type": "grass",
            "ex": true
          }
        ]
      },
      {
        "id": 12821,
        "name": "煙火秀啊球～",
        "desc": "我方發動拍組招式所需的行動數會減少１次。提高我方的特攻４階段。提高我方的擊中要害率３階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 124300,
      "name": "用煙火慶祝喜慶日子之草之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7026,
      "name": "極巨草原",
      "desc": "將場地變成青草場地。",
      "group": "max",
      "type": "grass",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "terrain",
          "type": "grass",
          "ex": false
        }
      ]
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
        ]
      },
      {
        "id": 15011703,
        "name": "拍組極巨化招式後計數加速３",
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少３次。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "syncCd",
                "n": -3
              }
            ]
          }
        ]
      },
      {
        "id": 18044102,
        "name": "招式後速度提升Ｇ２",
        "desc": "招式成功時，會提高我方全體拍組的速度２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 2
              }
            ]
          },
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 2
              }
            ]
          }
        ],
        "notes": "「招式成功時」：訓練家招式也算（遊戲實測：使出「煙火秀啊球～」後全隊速度提高２階段）。"
      },
      {
        "id": 99037301,
        "name": "好～啊球～！",
        "desc": "陷入瀕死狀態前會使出大爆炸。陷入瀕死狀態前，會讓發動拍組招式所需的行動數減少９次。（多隊模式時，會讓自己以外的任一玩家發動拍組招式所需的行動數減少９次。）",
        "notes": "大爆炸（遊戲表 Move 153：一般屬性物理、威力 350、打全體）照一般招式計算，吃得到招式等級、能力階段和下次物理招式威力增強；這些細節遊戲資料沒有寫，是推測。多隊模式的部分不適用。",
        "triggers": [
          {
            "on": "beforeFaint",
            "do": [
              {
                "op": "explosion"
              },
              {
                "op": "syncCd",
                "n": -9
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32021601,
      "name": "手工精靈球的溫暖感",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。使出拍組招式或拍組極巨化招式後，會提高我方全體拍組的下次特殊招式威力增強２階段。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "syncCd",
              "n": -1
            }
          ]
        },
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
          "on": "afterSync",
          "do": [
            {
              "op": "upNext",
              "n": 2,
              "cat": "spec",
              "who": "allies"
            }
          ]
        },
        {
          "on": "afterMax",
          "do": [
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
    "grid": [
      {
        "cell": 1028210000,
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
        "cell": 1028210001,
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
        "cell": 1028210002,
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
        "cell": 1028210003,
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
        "cell": 1028210004,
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
        "cell": 1028210005,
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
        "cell": 1028210006,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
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
        "cell": 1028210007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "moveId": 412,
        "kind": "passive",
        "name": "能量球：招式後下次不消耗計量槽９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 412,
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
        "desc": "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1028210008,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -5,
        "z": 5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "青草場地時拍組極巨化招式威力↑５",
        "effect": {
          "power": [
            {
              "scope": "max",
              "value": 0.5,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為青草場地時，會提高拍組極巨化招式的威力。"
      },
      {
        "cell": 1028210009,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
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
        "cell": 1028210010,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 4,
        "kind": "passive",
        "name": "ＨＰ回復量０",
        "effect": {
          "id": 11016401,
          "noHeal": true
        },
        "encoded": true,
        "desc": "ＨＰ回復量變成０。"
      },
      {
        "cell": 1028210011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 5,
        "moveId": 835,
        "kind": "passive",
        "name": "葉綠爆震：反衝傷害無效９",
        "effect": {
          "id": 13070101,
          "noRecoil": true
        },
        "encoded": true,
        "desc": "當使出的招式有反衝效果時，不會受到反衝對自己所造成的傷害。"
      },
      {
        "cell": 1028210012,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1028210013,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 835,
        "value": 2,
        "name": "葉綠爆震：威力+2"
      },
      {
        "cell": 1028210014,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 835,
        "value": 2,
        "name": "葉綠爆震：威力+2"
      },
      {
        "cell": 1028210015,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 835,
        "value": 5,
        "name": "葉綠爆震：命中率+5"
      },
      {
        "cell": 1028210016,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "moveId": 835,
        "kind": "passive",
        "name": "葉綠爆震：招式後萬眾矚目",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓對手的目標暫時集中於自己。"
      },
      {
        "cell": 1028210017,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 12821,
        "kind": "passive",
        "name": "煙火秀啊球～：招式後招式次數回復３",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12821,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12821,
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
        "cell": 1028210018,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "moveId": 835,
        "kind": "passive",
        "name": "葉綠爆震：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 835,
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
        "cell": 1028210019,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手中拍組極巨化招式後特防下降Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當以對手為對象的拍組極巨化招式成功時，會降低對手全體拍組的特防２階段。"
      },
      {
        "cell": 1028210020,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "瀕死時拍組招式增強Ｇ１０",
        "effect": {
          "triggers": [
            {
              "on": "beforeFaint",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "sync",
                  "n": 10
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "陷入瀕死狀態前，會提高我方全體拍組的下次拍組招式威力增強１０階段。"
      },
      {
        "cell": 1028210021,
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
        "cell": 1028210022,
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
        "cell": 1028210023,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1028210024,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1028210025,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 412,
        "value": 4,
        "name": "能量球：威力+4"
      },
      {
        "cell": 1028210026,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 412,
        "value": 4,
        "name": "能量球：威力+4"
      },
      {
        "cell": 1028210027,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 412,
        "value": 4,
        "name": "能量球：威力+4"
      },
      {
        "cell": 1028210028,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 412,
        "kind": "passive",
        "name": "能量球：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 412,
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
        "cell": 1028210029,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "moveId": 412,
        "kind": "passive",
        "name": "能量球：下降機率提升９",
        "effect": {
          "statDropChanceMultiplier": 10,
          "notes": "下降機率提升９：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（９階 ×１０），這是推測。只提高能量球本身的追加效果：能量球的特防−1 10% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1028210030,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "moveId": 412,
        "kind": "passive",
        "name": "能量球：攻擊時特攻特防↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 412,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻和特防１階段。"
      },
      {
        "cell": 1028210031,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "moveId": 412,
        "kind": "passive",
        "name": "能量球：攻擊時賦予畏縮３",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 412,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1028210032,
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
        "cell": 1028210033,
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
        "cell": 1028210034,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1028210035,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1028210036,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6168,
        "value": 3,
        "name": "同步葉綠爆震：威力+3"
      },
      {
        "cell": 1028210037,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6168,
        "value": 3,
        "name": "同步葉綠爆震：威力+3"
      },
      {
        "cell": 1028210038,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6168,
        "value": 3,
        "name": "同步葉綠爆震：威力+3"
      },
      {
        "cell": 1028210039,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6168,
        "kind": "passive",
        "name": "同步葉綠爆震：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6168,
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
        "cell": 1028210040,
        "energy": 9,
        "orbs": 108,
        "x": 1,
        "y": -5,
        "z": 4,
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
        "cell": 1028210041,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "moveId": 12821,
        "kind": "passive",
        "name": "煙火秀啊球～：我方中招後特攻提升２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12821,
              "do": [
                {
                  "op": "stat",
                  "who": "allyTarget",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的特攻２階段。"
      },
      {
        "cell": 1028210042,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依速度升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1028210043,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1028210044,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 835,
        "value": 2,
        "name": "葉綠爆震：威力+2"
      },
      {
        "cell": 1028210045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 835,
        "value": 2,
        "name": "葉綠爆震：威力+2"
      },
      {
        "cell": 1028210046,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 412,
        "value": 4,
        "name": "能量球：威力+4"
      },
      {
        "cell": 1028210047,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6168,
        "value": 3,
        "name": "同步葉綠爆震：威力+3"
      },
      {
        "cell": 1028210048,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "青草場地時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為青草場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1028210049,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "moveId": 412,
        "kind": "passive",
        "name": "能量球：ＨＰ減少時威力提升９",
        "effect": {
          "power": [{ "scope": "move", "value": 0.9, "cond": "hpReduced", "moveId": 412 }]
        },
        "encoded": true,
        "desc": "當自己的ＨＰ非全滿狀態時，會提高招式的威力。"
      },
      {
        "cell": 1028210050,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7026,
        "value": 100,
        "name": "極巨草原：威力+100"
      },
      {
        "cell": 1028210051,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "青草場地時威力提升５",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "terrain",
                "type": "grass"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當場地為青草場地時，會提高招式的威力。"
      },
      {
        "cell": 1028210052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 124300,
        "value": 25,
        "name": "用煙火慶祝喜慶日子之草之光線：威力+25"
      },
      {
        "cell": 1028210053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 124300,
        "value": 25,
        "name": "用煙火慶祝喜慶日子之草之光線：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 17065301,
        "name": "拍組極巨化招式後下次不消耗計量槽",
        "desc": "使出拍組極巨化招式後，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17065301"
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
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
