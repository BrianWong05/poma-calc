/* 共平（冠軍）＆雙斧戰龍 — 來源：brybry 遊戲資料表（trainerId 10100900000，2026-12-13 取得，首次推出 2023-11-30）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10100900000",
    "releaseDate": "2023-11-30",
    "name": "共平（冠軍）＆雙斧戰龍",
    "short": "共平（冠軍）",
    "mon": "雙斧戰龍",
    "type": "dragon",
    "weak": "fairy",
    "role": "strikeP",
    "rarity": 5,
    "category": "master",
    "exRole": "field",
    "tags": [
      "龍",
      "合眾",
      "主角",
      "冠軍",
      "合眾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "龍",
        "type": "dragon",
        "atk": 30
      },
      {
        "tag": "合眾",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "冠軍",
        "atk": 8
      },
      {
        "tag": "合眾的冒險",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        95,
        173,
        248,
        545,
        609,
        673,
        865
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
        18,
        39,
        57,
        134,
        150,
        166,
        214
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        15,
        35,
        53,
        130,
        146,
        162,
        210
      ],
      "spe": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ]
    },
    "moves": [
      {
        "id": 799,
        "name": "鱗射",
        "desc": "連續攻擊對手２～５次。提高自己的速度１階段。降低自己的防禦１階段。",
        "group": "move",
        "type": "dragon",
        "cat": "phys",
        "power": 16,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": -1
          }
        ],
        "hitCount": 3,
        "notes": "連續攻擊２～５次的實際次數是隨機的，遊戲資料沒有次數的機率，引擎用 hitCount 3 估算（依引擎既有的慣例）；提高速度、降低防禦只算一次。"
      },
      {
        "id": 8212,
        "name": "合眾的熱情",
        "desc": "提高我方全體拍組的下次物理招式威力增強１階段。讓我方場地變成合眾鬥陣（物理）。合眾鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "move",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "onUse": [
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 1
          },
          {
            "op": "circle",
            "key": "unova_phys",
            "name": "合眾鬥陣（物理）",
            "cat": "phys",
            "tag": "合眾"
          }
        ],
        "notes": "合眾鬥陣（物理）的「減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依合眾標籤數量計算（基本 10%，我方每有 1 對合眾標籤拍組再 +10%，最多 40%；共平自己也算 1 對，所以只有他 1 對時是 +20%）。"
      },
      {
        "id": 6040,
        "name": "漆黑之逆鱗",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】自己的攻擊未處於提高狀態時攻擊必定會命中。自己發動拍組招式所需的行動數會減少１次。",
        "group": "buddy",
        "type": "dragon",
        "cat": "phys",
        "power": 250,
        "acc": 0,
        "gauge": 4,
        "uses": 1,
        "target": "oppAll",
        "onHit": [
          {
            "op": "syncCd",
            "n": -1
          }
        ],
        "requiresRaisedStat": "atk",
        "notes": "開放條件「自己的攻擊處於提高狀態時」、封印條件「自己的攻擊未處於提高狀態時」用 requiresRaisedStat（每次使用都要攻擊在提高狀態）。攻擊必定會命中（acc 0）。"
      },
      {
        "id": 11009,
        "name": "邁向榮耀的挑戰",
        "desc": "讓自己被降低的能力回到初始狀態。提高自己的速度３階段。讓自己變成下次計量槽消耗０狀態。",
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
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 3
          },
          {
            "op": "freeNext",
            "who": "self"
          }
        ],
        "notes": "「讓自己被降低的能力回到初始狀態」引擎沒有解除自己能力下降的效果，未模擬。這組唯一會降低自己能力的是鱗射的防禦，不影響輸出。"
      }
    ],
    "sync": {
      "id": 103800,
      "name": "共鳴於火熱鬥志之龍爪",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dragon",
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
        "id": 28012101,
        "name": "合眾的鬥志",
        "desc": "提高我方全體拍組的物理招式威力２０％。減輕我方全體拍組受到物理招式攻擊時的傷害２５％。當我方隊伍中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "合眾",
            "cap": 0.5,
            "cat": "phys"
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 99014801,
        "name": "戰術：注重攻擊",
        "desc": "在訓練家使出招式時，會提高自己的攻擊６階段。在訓練家使出招式時，會提高自己的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 99014901,
        "name": "讚到不行的機會",
        "desc": "我方隊伍使出拍組招式後，會幫自己的同步招式的使用次數回復１次。我方隊伍使出拍組招式後，會提高自己的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "restoreUse",
                "who": "self",
                "moveId": 6040,
                "n": 1
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「同步招式」是漆黑之逆鱗（6040，這組唯一的同步招式）。"
      },
      {
        "id": 18051501,
        "name": "寶可夢招式及拍組招式擊中要害化",
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1010090000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010090001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010090002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010090003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010090004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010090005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010090006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010090007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010090008,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010090009,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010090010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "鱗射：威力+1",
        "kind": "power",
        "moveId": 799,
        "value": 1
      },
      {
        "cell": 1010090011,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "鱗射：威力+1",
        "kind": "power",
        "moveId": 799,
        "value": 1
      },
      {
        "cell": 1010090012,
        "x": 1, "y": 3, "z": -4,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "鱗射：命中率+10",
        "kind": "accuracy",
        "moveId": 799,
        "value": 10
      },
      {
        "cell": 1010090013,
        "x": 2, "y": 3, "z": -5,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "鱗射：威力+1",
        "kind": "power",
        "moveId": 799,
        "value": 1
      },
      {
        "cell": 1010090014,
        "x": 3, "y": 3, "z": -6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "鱗射：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 799,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 799,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010090015,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "能力下降時賦予物理增強(１)９",
        "kind": "passive",
        "effect": {
          "id": 17068309,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 799,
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
          "notes": "引擎沒有「自己的能力降低時」的觸發。這組唯一會降低自己能力的是鱗射（降低自己的防禦），所以用鱗射成功時觸發；若同時選了「全種類下降無效」，遊戲裡防禦不會降低、這個效果也不會發動，引擎沒有追蹤這點。"
        },
        "encoded": true,
        "desc": "當自己的某項能力降低時，會提高自己的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1010090016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "鱗射：連續招式次數最大化",
        "kind": "passive",
        "moveId": 799,
        "effect": {
          "id": 13030201,
          "maxHits": { "moveId": 799, "n": 5 },
          "notes": "鱗射固定連續攻擊 5 次（２～５次的最大值），以 maxHits 表示。"
        },
        "encoded": true,
        "desc": "當自己使出有連續效果的招式且招式成功時，連續攻擊的次數會達到最大。"
      },
      {
        "cell": 1010090017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010090018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010090019,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010090020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010090021,
        "x": -2, "y": -2, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "漆黑之逆鱗：威力+3",
        "kind": "power",
        "moveId": 6040,
        "value": 3
      },
      {
        "cell": 1010090022,
        "x": -3, "y": -2, "z": 5,
        "energy": 3,
        "orbs": 36,
        "name": "漆黑之逆鱗：威力+3",
        "kind": "power",
        "moveId": 6040,
        "value": 3
      },
      {
        "cell": 1010090023,
        "x": -1, "y": -3, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除異常狀態",
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1010090024,
        "x": -2, "y": -3, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "龍之領域時妨害狀態無效",
        "kind": "passive",
        "effect": {
          "id": 17013401,
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": { "k": "zone", "type": "dragon" }
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，不會陷入畏縮、混亂或束縛狀態。"
      },
      {
        "cell": 1010090025,
        "x": -3, "y": -3, "z": 6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "合眾鬥陣（物理）時威力↑３",
        "kind": "passive",
        "effect": {
          "id": 13080203,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": {
                "k": "circle",
                "key": "unova_phys"
              }
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當我方場地為合眾鬥陣（物理）時，會提高招式的威力。"
      },
      {
        "cell": 1010090026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "命中時防禦下降２",
        "kind": "passive",
        "effect": {
          "id": 18044202,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。鱗射是連續攻擊，遊戲裡每次命中都有 30%，引擎只算一次。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有３０％的機率會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會降低對手的防禦１階段。"
      },
      {
        "cell": 1010090027,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依攻擊升幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16010601,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅拍組招式↑」既有的編碼：每提高 1 階攻擊，拍組招式威力 +16.7%，最多 +100%（攻擊 +6 時滿額）。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1010090028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010090029,
        "x": 3, "y": -2, "z": -1,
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
        "cell": 1010090030,
        "x": 2, "y": -2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "鱗射：威力+1",
        "kind": "power",
        "moveId": 799,
        "value": 1
      },
      {
        "cell": 1010090031,
        "x": 1, "y": -2, "z": 1,
        "energy": 3,
        "orbs": 36,
        "name": "鱗射：威力+1",
        "kind": "power",
        "moveId": 799,
        "value": 1
      },
      {
        "cell": 1010090032,
        "x": 3, "y": -3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "速度提升時拍組招式威力提升５",
        "kind": "passive",
        "effect": {
          "id": 16015805,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "selfStatUp",
                "stat": "spe"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；條件是自己的速度處於提高狀態。"
        },
        "encoded": true,
        "desc": "當自己的速度提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1010090033,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "邁向榮耀的挑戰：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11009,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11009,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11009,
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
        "cell": 1010090034,
        "x": 1, "y": -3, "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "龍之領域時攻擊招式威力↓２",
        "kind": "passive",
        "effect": {
          "id": 13022302,
          "notes": "當領域為龍之領域時減輕受到招式攻擊時的傷害：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當領域為龍之領域時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1010090035,
        "x": 3, "y": -4, "z": 1,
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
        "cell": 1010090036,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "合眾鬥陣（物理）時拍組招式威力↑９",
        "kind": "passive",
        "effect": {
          "id": 16017109,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "circle",
                "key": "unova_phys"
              }
            }
          ],
          "notes": "等級 9 → +90%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當我方場地為合眾鬥陣（物理）時，會提高拍組招式的威力。"
      },
      {
        "cell": 1010090037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010090038,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010090039,
        "x": -2, "y": 2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "漆黑之逆鱗：威力+3",
        "kind": "power",
        "moveId": 6040,
        "value": 3
      },
      {
        "cell": 1010090040,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010090041,
        "x": -3, "y": 3, "z": 0,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "漆黑之逆鱗：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 6040,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6040,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1010090042,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "漆黑之逆鱗：威力+3",
        "kind": "power",
        "moveId": 6040,
        "value": 3
      },
      {
        "cell": 1010090043,
        "x": -1, "y": 3, "z": -2,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "漆黑之逆鱗：威力+3",
        "kind": "power",
        "moveId": 6040,
        "value": 3
      },
      {
        "cell": 1010090044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "命中時攻擊下降２",
        "kind": "passive",
        "effect": {
          "id": 18112702,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。鱗射是連續攻擊，遊戲裡每次命中都有 30%，引擎只算一次。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有３０％的機率會降低對手的攻擊１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會降低對手的攻擊１階段。"
      },
      {
        "cell": 1010090045,
        "x": -2, "y": 4, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "合眾鬥陣（物理）時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19026803,
          "extends": [
            {
              "field": "circle",
              "key": "unova_phys",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "我方場地變成合眾鬥陣（物理）的瞬間在場上時，會延長合眾鬥陣（物理）的持續時間。"
      },
      {
        "cell": 1010090046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "共鳴於火熱鬥志之龍爪：威力+25",
        "kind": "power",
        "moveId": 103800,
        "value": 25
      },
      {
        "cell": 1010090047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "共鳴於火熱鬥志之龍爪：威力+25",
        "kind": "power",
        "moveId": 103800,
        "value": 25
      },
      {
        "cell": 1800100606,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "龍之領域時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19025803,
          "extends": [
            {
              "field": "zone",
              "key": "dragon",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成龍之領域的瞬間在場上時，會延長龍之領域的持續時間。"
      },
      {
        "cell": 1800100607,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "首次上場時變成龍之領域",
        "kind": "passive",
        "effect": {
          "id": 19023301,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "zone",
                  "type": "dragon",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）"
      }
    ],
    "luckyExclusive": [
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
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。"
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
        ]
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
        ]
      }
    ],
    "notes": [
      "合眾的鬥志「減輕我方全體拍組受到物理招式攻擊時的傷害」、合眾的熱情的合眾鬥陣「減輕傷害」不影響輸出，未編碼。",
      "鱗射「連續攻擊對手２～５次」的次數是隨機的，遊戲資料沒有次數的機率，引擎用 hitCount 3 估算；開了石盤「連續招式次數最大化」時固定 5 次（maxHits）。",
      "漆黑之逆鱗的開放條件、封印條件（自己的攻擊處於提高狀態）用 requiresRaisedStat 判斷，必須先用「戰術：注重攻擊」（訓練家招式後攻擊 +6）或其他方式提高攻擊。",
      "邁向榮耀的挑戰「讓自己被降低的能力回到初始狀態」引擎沒有解除自己能力下降的效果，未模擬（這組只有鱗射會降低自己的防禦，不影響輸出）。",
      "石盤「能力下降時賦予物理增強(１)９」：引擎沒有「自己的能力降低時」的觸發，改成鱗射成功時觸發（這組唯一會降低自己能力的招式）。",
      "石盤「龍之領域時攻擊招式威力↓２」引擎的受傷減輕不分領域條件，也不影響輸出，未模擬。",
      "石盤的「合眾鬥陣（物理）時威力↑３」、「合眾鬥陣（物理）時拍組招式威力↑９」、「速度提升時拍組招式威力提升５」遊戲資料沒有倍率數字，依通用規則等級 × 10%；「依攻擊升幅拍組招式↑」依引擎既有編碼（每階 16.7%，最多 +100%）。",
      "石盤「鱗射：招式後招式計量槽增加3」、「邁向榮耀的挑戰：招式後招式次數回復2」、「命中時防禦／攻擊下降２」是 30%～40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。",
      "專屬幸運技能「效果絕佳時威力提升５」遊戲資料沒有倍率數字，依通用規則等級 × 10% = +50%。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
