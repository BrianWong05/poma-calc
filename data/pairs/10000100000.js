/* 美極套裝赤紅（異裝）＆皮卡丘 — 來源：brybry 遊戲資料表（trainerId 10000100000，2026-12-13 取得，首次推出 2022-09-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10000100000",
    "releaseDate": "2022-09-01",
    "name": "美極套裝赤紅（異裝）＆皮卡丘",
    "short": "美極套裝赤紅（異裝）",
    "mon": "皮卡丘",
    "type": "electric",
    "weak": "ground",
    "role": "tech",
    "rarity": 5,
    "category": "master",
    "exRole": "field",
    "tags": [
      "電",
      "關都",
      "主角",
      "美極套裝",
      "真新鎮"
    ],
    "themeSkills": [
      {
        "tag": "電",
        "type": "electric",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "關都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "美極套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "真新鎮",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        115,
        194,
        269,
        566,
        630,
        694,
        886
      ],
      "atk": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        13,
        38,
        62,
        150,
        170,
        190,
        250
      ],
      "spa": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        13,
        38,
        62,
        150,
        170,
        190,
        250
      ],
      "spe": [
        24,
        76,
        124,
        322,
        362,
        402,
        522
      ]
    },
    "moves": [
      {
        "id": 84,
        "name": "電擊",
        "desc": "有１０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 17,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.1
          }
        ]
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
        "id": 6000,
        "name": "起源伏特攻擊",
        "desc": "【開放條件】場地變成電氣場地時【封印條件】電氣場地被解除時無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。即使對象為複數，招式的威力也不會降低。當對手陷入麻痺狀態時，會降低對手的防禦和特防１階段。",
        "ignoreFoePassiveDR": true,
        "group": "buddy",
        "type": "electric",
        "cat": "phys",
        "power": 150,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "paralysis"
            }
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "paralysis"
            }
          }
        ],
        "requires": {
          "k": "terrain",
          "type": "electric"
        },
        "requiresLabel": "場地變成電氣場地時",
        "notes": "開放條件「場地變成電氣場地時」、封印條件「電氣場地被解除時」以「需要電氣場地」表示：場上有電氣場地才能使出。「當對手陷入麻痺狀態時降低防禦和特防」的條件逐個對手判斷。「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。"
      },
      {
        "id": 10001,
        "name": "邁向勝利",
        "desc": "提高自己的攻擊６階段。讓我方全體拍組變成附帶回復狀態。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 6
          }
        ],
        "notes": "「讓我方全體拍組變成附帶回復狀態」只影響我方 HP，未模擬。"
      }
    ],
    "sync": {
      "id": 90500,
      "name": "一擊致勝最速之伏特攻擊",
      "desc": "當場地為電氣場地時，威力會提高。",
      "group": "sync",
      "type": "electric",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "terrain",
            "type": "electric"
          },
          "mult": 2,
          "label": "電氣場地"
        }
      ],
      "notes": "「當場地為電氣場地時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼，同 10293400000 的做法。"
    },
    "max": {
      "id": 7046,
      "name": "超極巨萬雷轟頂",
      "desc": "讓對手全體拍組陷入麻痺狀態。",
      "group": "max",
      "type": "electric",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "status",
          "who": "opps",
          "kind": "paralysis"
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「超極巨萬雷轟頂」（特殊，7046）、moveDynamax2Id 是「極巨防壁」（7039）、moveDynamax3Id 是「超極巨萬雷轟頂」（物理，7042）。max 取第 1 招位置的特殊版，物理版（威力、效果相同）和極巨防壁在 otherMax。「讓對手全體拍組陷入麻痺狀態」用 who: opps。極巨防壁（下次傷害防禦）未模擬。"
    },
    "otherMax": [
      {
        "id": 7039,
        "name": "極巨防壁",
        "desc": "讓我方變成下次傷害防禦狀態。",
        "group": "max",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "ally1",
        "notes": "「讓我方變成下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
      },
      {
        "id": 7042,
        "name": "超極巨萬雷轟頂",
        "desc": "讓對手全體拍組陷入麻痺狀態。",
        "group": "max",
        "type": "electric",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "opps",
            "kind": "paralysis"
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 28011201,
        "name": "關都的先驅",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有關都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "關都",
            "cap": 0.3
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 99011301,
        "name": "赤紅的鬥焰",
        "desc": "場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。當場地為電氣場地時，招式計量槽會累積得較快。當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。",
        "extends": [
          {
            "field": "terrain",
            "key": "electric",
            "sec": 50
          }
        ],
        "gaugeAccel": [
          {
            "n": 3,
            "cond": {
              "k": "terrain",
              "type": "electric"
            }
          }
        ],
        "notes": "官方效果資料（PassiveSkillElement 99011301）：電氣場地延長 50 秒；電氣場地時招式計量槽加速的數值是 175，和「招式計量槽加速３」相同。「電氣場地時寶可夢每次行動後回復自己的ＨＰ」不影響輸出，未模擬。"
      },
      {
        "id": 18051401,
        "name": "寶可夢／拍組／拍組極巨化招式擊中要害化",
        "desc": "除了特定情況之外，只要寶可夢招式、拍組招式或拍組極巨化招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "all"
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1000010000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1000010001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000010002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000010003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000010004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000010005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000010006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1000010007,
        "x": 2, "y": 1, "z": -3,
        "energy": 5,
        "orbs": 60,
        "name": "麻痺無效",
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1000010008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000010009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000010010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "起源伏特攻擊：威力+2",
        "kind": "power",
        "moveId": 6000,
        "value": 2
      },
      {
        "cell": 1000010011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "起源伏特攻擊：威力+2",
        "kind": "power",
        "moveId": 6000,
        "value": 2
      },
      {
        "cell": 1000010012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "起源伏特攻擊：威力+2",
        "kind": "power",
        "moveId": 6000,
        "value": 2
      },
      {
        "cell": 1000010013,
        "x": 2, "y": 3, "z": -5,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "電氣場地：招式後命中率提升Ｇ１",
        "kind": "passive",
        "moveId": 604,
        "effect": {
          "id": 18046901,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 604,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "acc",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的命中率１階段。"
      },
      {
        "cell": 1000010014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "必中化",
        "kind": "passive",
        "effect": {
          "id": 13030101,
          "sureHit": true
        },
        "encoded": true,
        "desc": "招式必定會命中。"
      },
      {
        "cell": 1000010015,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "對手麻痺時威力提升１",
        "kind": "passive",
        "effect": {
          "id": 13011201,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 1 → 招式威力 +10%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1000010016,
        "x": 2, "y": 4, "z": -6,
        "energy": 12,
        "orbs": 144,
        "moveLevel": 3,
        "name": "拍組極巨化招式後變成電氣場地",
        "kind": "passive",
        "effect": {
          "id": 19022901,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "terrain",
                  "type": "electric",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後，會將場地變成電氣場地。"
      },
      {
        "cell": 1000010017,
        "x": -2, "y": 1, "z": 1,
        "energy": 5,
        "orbs": 60,
        "name": "攻擊下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020101,
          "statImmune": [
            "atk"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1000010018,
        "x": -3, "y": 1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1000010019,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1000010020,
        "x": -3, "y": 0, "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "起源伏特攻擊：威力+2",
        "kind": "power",
        "moveId": 6000,
        "value": 2
      },
      {
        "cell": 1000010021,
        "x": -1, "y": -1, "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "起源伏特攻擊：威力+2",
        "kind": "power",
        "moveId": 6000,
        "value": 2
      },
      {
        "cell": 1000010022,
        "x": -2, "y": -1, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "電氣場地時妨害狀態無效",
        "kind": "passive",
        "effect": {
          "id": 17012001,
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": { "k": "terrain", "type": "electric" }
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，不會陷入畏縮、混亂或束縛狀態。"
      },
      {
        "cell": 1000010023,
        "x": -3, "y": -1, "z": 4,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "電氣場地時異常無效",
        "kind": "passive",
        "effect": {
          "id": 17012101,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": { "k": "terrain", "type": "electric" }
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，不會陷入異常狀態。"
      },
      {
        "cell": 1000010024,
        "x": -1, "y": -2, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "攻擊提升時拍組極巨化招式威力提升３",
        "kind": "passive",
        "effect": {
          "id": 16015403,
          "power": [
            {
              "scope": "max",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "atk"
              }
            }
          ],
          "notes": "等級 3 → 拍組極巨化招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當自己的攻擊提高時，會提高拍組極巨化招式的威力。"
      },
      {
        "cell": 1000010025,
        "x": -2, "y": -2, "z": 4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "電氣場地時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17042801,
          "notes": "電氣場地時寶可夢每次行動後回復自己的 HP：不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1000010026,
        "x": 2, "y": -1, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1000010027,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000010028,
        "x": 2, "y": -2, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1000010029,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000010030,
        "x": 3, "y": -3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1000010031,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "電擊：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 84,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 84,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1000010032,
        "x": 1, "y": -3, "z": 2,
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
        "cell": 1000010033,
        "x": 3, "y": -4, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "電擊：異常機率提升４",
        "kind": "passive",
        "moveId": 84,
        "effect": {
          "id": 22010104,
          "moveId": 84,
          "statusChanceMultiplier": 5,
          "statusFamily": "abnormal",
          "notes": "異常機率提升４：資料表沒有給倍率，沿用本專案其他拍組既有的「等級＋1」約定（４階 ×５，電擊的麻痺 10% 變 50%）；這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1000010034,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "電擊：攻擊時賦予畏縮４",
        "kind": "passive",
        "moveId": 84,
        "effect": {
          "id": 17041304,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 84,
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.5
                }
              ]
            }
          ],
          "notes": "等級 4 → ５０％機率。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1000010035,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1000010036,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1000010037,
        "x": -1, "y": 3, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1000010038,
        "x": -3, "y": 4, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1000010039,
        "x": -2, "y": 4, "z": -2,
        "energy": 7,
        "orbs": 84,
        "name": "邁向勝利：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10001,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10001,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10001,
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
        "cell": 1000010040,
        "x": -3, "y": 5, "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "電擊：威力+4",
        "kind": "power",
        "moveId": 84,
        "value": 4
      },
      {
        "cell": 1000010041,
        "x": -1, "y": 4, "z": -3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1000010042,
        "x": -2, "y": 5, "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "邁向勝利：招式後特攻提升２",
        "kind": "passive",
        "moveId": 10001,
        "effect": {
          "id": 18044002,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10001,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的特攻２階段。"
      },
      {
        "cell": 1000010043,
        "x": -3, "y": 6, "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "對手麻痺時拍組招式↑３",
        "kind": "passive",
        "effect": {
          "id": 16011003,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              }
            }
          ],
          "notes": "等級 3 → 拍組招式威力 +30%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1000010044,
        "x": -1, "y": 5, "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依對手速度降幅拍組招式↑",
        "kind": "passive",
        "effect": {
          "id": 16011301,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依能力階段」類被動的既有估值：每降低 1 階對手速度，拍組招式威力 +16.7%，最多 +100%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1000010045,
        "x": -2, "y": 6, "z": -4,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "攻擊麻痺中的對手時速度下降９",
        "kind": "passive",
        "effect": {
          "id": 18101909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "hitTargetIf": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會降低對手的速度１階段。"
      },
      {
        "cell": 1000010046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "一擊致勝最速之伏特攻擊：威力+25",
        "kind": "power",
        "moveId": 90500,
        "value": 25
      },
      {
        "cell": 1000010047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "一擊致勝最速之伏特攻擊：威力+25",
        "kind": "power",
        "moveId": 90500,
        "value": 25
      },
      {
        "cell": 1000010048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "我方引發電氣場地時賦予物理增強(３)９",
        "kind": "passive",
        "effect": {
          "id": 17096309,
          "triggers": [
            {
              "on": "teamSetTerrain",
              "if": {
                "k": "setField",
                "key": "electric"
              },
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 3
                }
              ]
            }
          ],
          "notes": "「當我方使場地變成電氣場地時」用 teamSetTerrain（我方任一拍組設定電氣場地，包括自己）。"
        },
        "encoded": true,
        "desc": "當我方使場地變成電氣場地時，會提高自己的下次物理招式威力增強３階段。"
      },
      {
        "cell": 1000010049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "首次上場時計數加速２",
        "kind": "passive",
        "effect": {
          "id": 15010102,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。"
      }
    ],
    "luckyExclusive": [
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
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000375，三選一之一）。"
      },
      {
        "key": "ex16010305",
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "等級 5 → +50%（通用規則：等級 × 10%）。塔專用潛能餅乾１（itemId 540000000375，三選一之一）。"
      },
      {
        "key": "ex17085605",
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾１（itemId 540000000375，三選一之一）。"
      },
      {
        "key": "ex17074703",
        "id": 17074703,
        "name": "拍組極巨化招式後物理增強３",
        "desc": "使出拍組極巨化招式後，會提高自己的下次物理招式威力增強３階段。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 3
              }
            ]
          }
        ],
        "notes": "美極套裝赤紅（異裝）專用潛能餅乾１（itemId 540000000699）。"
      }
    ],
    "notes": [
      "Trainer 表 role 3、PoMaTools exRole 5：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role tech、exRole field。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，ScoutPickup 把這組拍組列為精選的搜尋（8 個 scoutId）的 includePairTypes 都是只有 MasterFair 一種。",
      "極巨化：遊戲裡極巨化後第 1 招位置是「超極巨萬雷轟頂」（特殊）、第 2 招「極巨防壁」、第 3 招「超極巨萬雷轟頂」（物理），引擎把極巨化當成每場一次的單一行動，三招都可以選：max 是第 1 招的特殊版，物理版和極巨防壁在 otherMax；極巨防壁的下次傷害防禦未模擬。",
      "起源伏特攻擊的開放條件「場地變成電氣場地時」以 requires 表示（場上有電氣場地才能使出）；「對手麻痺時降低防禦和特防」的條件逐個對手判斷。",
      "一擊致勝最速之伏特攻擊「場地為電氣場地時威力提高」資料表沒有倍率，依通用規則 ×2（同 10293400000）。",
      "被動「赤紅的鬥焰」依官方效果資料：電氣場地延長 50 秒、電氣場地時招式計量槽加速３。",
      "石盤「異常機率提升４」依既有編碼把成功率倍率當作 階級＋１（×５），電擊的麻痺 10% 變 50%；遊戲資料沒有直接寫倍率，這是推測。麻痺、畏縮、計量槽、使用次數回復的機率都依「有機率的追加效果」設定（預設當作沒發生）。",
      "石盤「依攻擊升幅拍組招式↑」「依對手速度降幅拍組招式↑」資料表沒有倍率數字，依引擎對這類被動既有的估值（每階 +16.7%，上限 +100%）。",
      "電氣場地時ＨＰ回復１、邁向勝利的附帶回復狀態只影響我方 HP，未模擬；電氣場地時妨害狀態無效、電氣場地時異常無效、麻痺無效、攻擊下降無效用引擎的 immune／statImmune 表示。",
      "專屬幸運技能：「擊中要害時威力提升３」「拍組招式效果絕佳時威力↑５」「首次上場時拍組招式增強５」為塔專用潛能餅乾１（itemId 540000000375，三選一）；「拍組極巨化招式後物理增強３」為專用潛能餅乾１（itemId 540000000699）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
