/* 赤紅＆卡比獸 — 來源：brybry 遊戲資料表（trainerId 10000800000，2026-12-14 取得，首次推出 2021-09-16）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10000800000",
    "releaseDate": "2021-09-16",
    "name": "赤紅＆卡比獸",
    "short": "赤紅（卡比獸）",
    "mon": "卡比獸",
    "type": "normal",
    "weak": "fighting",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "一般",
      "關都",
      "主角",
      "真新鎮",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "一般", "hp": 60},
      {"tag": "關都", "hp": 13},
      {"tag": "主角", "hp": 13},
      {"tag": "真新鎮", "hp": 15},
      {"tag": "鬥志昂揚", "hp": 15}
    ],
    "stats": {
      "hp": [
        120,
        198,
        273,
        570,
        634,
        698,
        890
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
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spa": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "spe": [
        9,
        40,
        70,
        191,
        215,
        239,
        311
      ]
    },
    "moves": [
      {
        "id": 34,
        "name": "泰山壓頂",
        "desc": "有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 53,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "target",
            "kind": "paralysis",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 19001,
        "name": "迷你傷藥Ｇ",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          }
        ]
      },
      {
        "id": 249,
        "name": "碎岩",
        "desc": "有５０％的機率會降低對手的防禦１階段。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 46,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 0.5
          }
        ]
      },
      {
        "id": 10008,
        "name": "邁向勝利的戰略",
        "desc": "我方發動拍組招式所需的行動數會減少１次。提高我方的擊中要害率２階段。讓我方變成下次效果絕佳威力提升狀態。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 2
          },
          {
            "op": "seNext",
            "who": "allyTarget"
          }
        ]
      }
    ],
    "sync": {
      "id": 87000,
      "name": "阻擋前進的最強高牆之一般衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7000,
      "name": "超極巨資源再生",
      "desc": "幫自己的招式的使用次數回復１次。",
      "group": "max",
      "type": "normal",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "restoreUse",
          "n": 1
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「超極巨資源再生」（一般、物理，7000）、moveDynamax3Id 是「極巨拳鬥」（格鬥、物理，7005，提高我方全體攻擊２階段，威力同為 400）。max 取第 1 招位置、和拍組同屬性的超極巨招式；極巨拳鬥在 otherMax，石盤「極巨拳鬥：威力+100」套用在它上面。「幫自己的招式的使用次數回復１次」沒有指定哪一招：打中後有使用次數限制的招式各回復 1 次（restoreUse 不寫 moveId），和 PasioNavi 一樣。"
    },
    "otherMax": [
      {
        "id": 7005,
        "name": "極巨拳鬥",
        "desc": "提高我方全體拍組的攻擊２階段。",
        "group": "max",
        "type": "fighting",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 17044701,
        "name": "拍組極巨化招式後附帶回復",
        "desc": "使出拍組極巨化招式後，會讓自己變成附帶回復狀態。",
        "notCounted": "附帶回復狀態：模擬器沒有這個狀態。"
      },
      {
        "id": 18095301,
        "name": "ＨＰ減半時防禦提升Ｇ１",
        "desc": "在自己的ＨＰ剩下一半以下時，會提高我方全體拍組的防禦１階段。",
        "triggers": [
          {
            "on": "crossHalfHp",
            "if": {
              "k": "hpAtMost",
              "n": 50
            },
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "def",
                "n": 1
              }
            ]
          }
        ],
        "notes": "每次從一半以上降到一半以下都發動（crossHalfHp）：說明沒寫「首次」，官方資料也沒有「只發動一次」的標記。HP 一直在一半以下時再降不重複發動，是推測，沒有實機驗證。"
      },
      {
        "id": 18095404,
        "name": "訓練家出招後特防提升Ｇ４",
        "desc": "在訓練家使出招式時，有５０％的機率會提高我方全體拍組的特防１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 1,
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。引擎的 afterTrainer 也包含道具（迷你傷藥Ｇ），無法只限訓練家招式。"
      }
    ],
    "saPassive": {
      "id": 32014701,
      "name": "醒覺的笛聲",
      "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。使出拍組極巨化招式後，會提高我方全體拍組的下次物理招式威力增強２階段。減輕我方受到物理招式攻擊時的傷害。",
      "triggers": [
        {
          "on": "afterMax",
          "do": [
            {
              "op": "syncCd",
              "n": -2
            },
            {
              "op": "upNext",
              "who": "allies",
              "cat": "phys",
              "n": 2
            }
          ]
        }
      ],
      "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
      "notes": "PassiveSkillChild：15011702 拍組極巨化招式後計數加速２、17078302 拍組極巨化招式後物理增強Ｇ２、13023702 物理傷害↓Ｇ２。"
    },
    "grid": [
      {
        "cell": 1000080000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000080001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000080002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000080003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000080004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000080005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000080006,
        "x": 1, "y": 1, "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000080007,
        "x": 2, "y": 1, "z": -3,
        "name": "泰山壓頂：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 34,
        "value": 3
      },
      {
        "cell": 1000080008,
        "x": 1, "y": 2, "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000080009,
        "x": 3, "y": 1, "z": -4,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1000080010,
        "x": 2, "y": 2, "z": -4,
        "name": "泰山壓頂：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 34,
        "value": 3
      },
      {
        "cell": 1000080011,
        "x": 1, "y": 3, "z": -4,
        "name": "泰山壓頂：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 34,
        "value": 3
      },
      {
        "cell": 1000080012,
        "x": 3, "y": 2, "z": -5,
        "name": "泰山壓頂：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 34,
        "value": 3
      },
      {
        "cell": 1000080013,
        "x": 2, "y": 3, "z": -5,
        "name": "泰山壓頂：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 34,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 34,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000080014,
        "x": 1, "y": 4, "z": -5,
        "name": "寶可夢出招後攻擊↑Ｇ3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18043003,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，有４０％的機率會提高我方全體拍組的攻擊１階段。"
      },
      {
        "cell": 1000080015,
        "x": 3, "y": 3, "z": -6,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1000080016,
        "x": 2, "y": 4, "z": -6,
        "name": "首次拍組招式後挺住Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17042101,
          "notes": "首次使出拍組招式時我方全體拍組變成挺住狀態：只影響我方生存，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成挺住狀態。"
      },
      {
        "cell": 1000080017,
        "x": -2, "y": 0, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000080018,
        "x": -3, "y": 0, "z": 3,
        "name": "碎岩：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 249,
        "value": 3
      },
      {
        "cell": 1000080019,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000080020,
        "x": -2, "y": -1, "z": 3,
        "name": "碎岩：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 249,
        "value": 3
      },
      {
        "cell": 1000080021,
        "x": -3, "y": -1, "z": 4,
        "name": "碎岩：下降機率提升1",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 249,
        "effect": {
          "id": 22010301,
          "statDropChanceMultiplier": 2,
          "notes": "下降機率提升1：依官方效果資料 22010301，成功率變成 2 倍。只提高碎岩本身的追加效果：碎岩的防禦−1 50% → 100%。依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1000080022,
        "x": -1, "y": -2, "z": 3,
        "name": "碎岩：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 249,
        "value": 3
      },
      {
        "cell": 1000080023,
        "x": -2, "y": -2, "z": 4,
        "name": "碎岩：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 249,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 249,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000080024,
        "x": -3, "y": -2, "z": 5,
        "name": "極巨拳鬥：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7005,
        "value": 100
      },
      {
        "cell": 1000080025,
        "x": -1, "y": -3, "z": 4,
        "name": "首次拍組招式後計數加速1",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010301,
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
        "cell": 1000080026,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000080027,
        "x": 2, "y": -3, "z": 1,
        "name": "碎岩：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 249,
        "value": 3
      },
      {
        "cell": 1000080028,
        "x": 1, "y": -3, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000080029,
        "x": 3, "y": -4, "z": 1,
        "name": "碎岩：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 249,
        "value": 3
      },
      {
        "cell": 1000080030,
        "x": 2, "y": -4, "z": 2,
        "name": "碎岩：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 249,
        "value": 3
      },
      {
        "cell": 1000080031,
        "x": 1, "y": -4, "z": 3,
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
        "cell": 1000080032,
        "x": 3, "y": -5, "z": 2,
        "name": "速度+10",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1000080033,
        "x": 2, "y": -5, "z": 3,
        "name": "解除妨害狀態",
        "energy": 6,
        "orbs": 72,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1000080034,
        "x": 1, "y": -5, "z": 4,
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1000080035,
        "x": 3, "y": -6, "z": 3,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1000080036,
        "x": 2, "y": -6, "z": 4,
        "name": "迷你傷藥Ｇ：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19001,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000080037,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000080038,
        "x": -1, "y": 2, "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000080039,
        "x": -3, "y": 3, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000080040,
        "x": -2, "y": 3, "z": -1,
        "name": "邁向勝利的戰略：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 10008,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10008,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10008,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1000080041,
        "x": -1, "y": 3, "z": -2,
        "name": "泰山壓頂：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 34,
        "value": 3
      },
      {
        "cell": 1000080042,
        "x": -3, "y": 4, "z": -1,
        "name": "泰山壓頂：異常機率提升1",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 34,
        "effect": {
          "id": 22010101,
          "statusChanceMultiplier": 2,
          "statusFamily": "abnormal",
          "notes": "異常機率提升１：依官方效果資料 22010101，成功率變成 2 倍。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1000080043,
        "x": -2, "y": 4, "z": -2,
        "name": "拍組極巨化招式後解除異常狀態Ｇ9",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17031109,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "cure",
                  "who": "allies",
                  "kinds": [
                    "paralysis",
                    "poison",
                    "toxic",
                    "burn",
                    "sleep",
                    "freeze"
                  ]
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會解除我方全體拍組的異常狀態。"
      },
      {
        "cell": 1000080044,
        "x": -1, "y": 4, "z": -3,
        "name": "拍組極巨化招式後防禦提升2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18096002,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會提高自己的防禦２階段。"
      },
      {
        "cell": 1000080045,
        "x": -3, "y": 5, "z": -2,
        "name": "超極巨資源再生：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7000,
        "value": 100
      },
      {
        "cell": 1000080046,
        "x": 0, "y": 3, "z": -3,
        "name": "阻擋前進的最強高牆之一般衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 87000,
        "value": 25
      },
      {
        "cell": 1000080047,
        "x": 0, "y": -3, "z": 3,
        "name": "阻擋前進的最強高牆之一般衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 87000,
        "value": 25
      },
      {
        "cell": 1000080048,
        "x": 0, "y": 2, "z": -2,
        "name": "火屬性防守",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010201,
          "notes": "可減輕受到特定屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到火屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1000080049,
        "x": 0, "y": 4, "z": -4,
        "name": "拍組極巨化招式後特防提升Ｇ2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18097402,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會提高我方全體拍組的特防２階段。"
      },
      {
        "cell": 1000080050,
        "x": -2, "y": 5, "z": -3,
        "name": "邁向勝利的戰略：我方中招後賦予物理增強(1)9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "moveId": 10008,
        "effect": {
          "id": 17048809,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10008,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1000080051,
        "x": 0, "y": -2, "z": 2,
        "name": "冰屬性防守",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010601,
          "notes": "可減輕受到特定屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到冰屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1000080052,
        "x": 0, "y": -4, "z": 4,
        "name": "異常無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17011701,
          "immune": [
            "paralysis",
            "poison",
            "toxic",
            "burn",
            "sleep",
            "freeze"
          ],
          "notes": "不會陷入異常狀態（麻痺、中毒、劇毒、灼傷、睡眠、冰凍）；對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入異常狀態。"
      },
      {
        "cell": 1000080053,
        "x": -2, "y": -3, "z": 5,
        "name": "首次ＨＰ減半時下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17045001,
          "notes": "首次 HP 剩下一半以下時變成下次傷害防禦狀態：引擎不計我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會讓自己變成下次傷害防禦狀態。"
      }
    ],
    "luckyExclusive": [
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "ex11011109",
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
        "notes": "塔專用潛能餅乾（itemId 540000000323，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "ex17087201",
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
        "notes": "塔專用潛能餅乾（itemId 540000000323，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "ex17087303",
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
        "notes": "塔專用潛能餅乾（itemId 540000000323，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "role／exRole／rarity 以 PoMaTools 為準（體系 support、EX 體系 sprint、★5）；Trainer 表 role 2，舊拍組的 Trainer 表沒有 EX 體系欄位。PoMaTools 標示有 EX 立繪（EX 與首次推出同日），立繪不影響計算。",
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2021-09-16 取自 PoMaTools 的 _startDate（UTC，2021-09-16T06:00:00Z）。",
      "極巨化：max 是「超極巨資源再生」（7000），「極巨拳鬥」（7005，我方全體攻擊 +2）在 otherMax，兩招都可以選。超極巨資源再生打中後，有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）。極巨化形態（MonsterVariation form 4）能力倍率皆為 100%，沒有 megaScale。",
      "「迷你傷藥Ｇ」讓我方全體回復約 20% HP；「泰山壓頂」30% 麻痺、「碎岩」50% 降低防禦都是有機率的效果，依「有機率的追加效果」設定（預設當作沒發生）。",
      "「邁向勝利的戰略」：我方發動拍組招式所需行動數 −1、擊中要害率 +2、下次效果絕佳威力提升，對象是選定的一位隊友（ally1，效果用 allyTarget）。",
      "石盤「異常機率提升１」依官方效果資料編成 ×2（泰山壓頂麻痺 30% → 60%）；「碎岩：下降機率提升1」同樣依官方效果資料編成 ×2（碎岩降防禦 50% → 100%）。",
      "「拍組極巨化招式後」類被動／石盤（計數加速、物理增強、防禦提升、特防提升）依引擎的 afterMax 編碼；「首次ＨＰ減半時下次傷害防禦」「火屬性防守」「冰屬性防守」「迷你傷藥Ｇ：ＨＰ回復量增加１」只影響我方 HP 或受到的傷害，未模擬。「拍組極巨化招式後解除異常狀態Ｇ９」用引擎的 cure 表示。",
      "被動「ＨＰ減半時防禦提升Ｇ１」：HP 每次從一半以上降到一半以下都發動（crossHalfHp），不限一次。",
      "石盤「寶可夢出招後攻擊↑Ｇ３」（40%）、「招式後招式計量槽增加３」（40%）、「招式後招式次數回復２」（30%）等機率效果依「有機率的追加效果」設定；訓練家招式和道具的石盤依規則用 afterTrainer 加 moveId。",
      "「碎岩：下降機率提升1」「泰山壓頂：異常機率提升1」依官方效果資料 22010301、22010101，都是 ×２。",
      "專屬幸運技能（塔專用潛能餅乾，itemId 540000000323，PotentialLot 707005）三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
