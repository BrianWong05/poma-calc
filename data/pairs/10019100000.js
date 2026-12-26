/* 美極套裝小悠＆拉帝歐斯 — 來源：brybry 遊戲資料表（trainerId 10019100000，2026-12-14 取得，首次推出 2022-07-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10019100000",
    "releaseDate": "2022-07-31",
    "name": "美極套裝小悠＆拉帝歐斯",
    "short": "美極套裝小悠",
    "mon": "拉帝歐斯",
    "type": "dragon",
    "weak": "fairy",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "sprint",
    "tags": [
      "龍",
      "豐緣",
      "主角",
      "美極套裝",
      "宇宙中心"
    ],
    "themeSkills": [
      {"tag": "龍", "hp": 60},
      {"tag": "豐緣", "hp": 13},
      {"tag": "主角", "hp": 13},
      {"tag": "美極套裝", "hp": 15},
      {"tag": "宇宙中心", "hp": 15}
    ],
    "stats": {
      "hp": [
        106,
        182,
        254,
        540,
        600,
        660,
        840
      ],
      "atk": [
        8,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "def": [
        16,
        53,
        89,
        221,
        249,
        277,
        361
      ],
      "spa": [
        12,
        46,
        76,
        197,
        225,
        253,
        337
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
        13,
        49,
        82,
        214,
        242,
        270,
        354
      ]
    },
    "megaScale": {
      "atk": 100,
      "def": 110,
      "spa": 100,
      "spd": 130,
      "spe": 100
    },
    "moves": [
      {
        "id": 225,
        "name": "龍息",
        "desc": "有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 42,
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
        ],
        "notes": "30% 麻痺，依「有機率的追加效果」設定（預設當作沒發生）；石盤「異常機率提升１」見各格 notes。"
      },
      {
        "id": 19000,
        "name": "傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的４０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 40
          }
        ]
      },
      {
        "id": 295,
        "name": "潔淨光芒",
        "desc": "有５０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 100,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 0.5
          }
        ],
        "notes": "遊戲說明是 50% 降低對手特防１階段，但這組有常駐被動「下降機率＆效果２倍」（降低階段變成２倍），所以直接編成降低２階段（比照屬性替換類被動直接編在招式上）；被動同時會提高成功率（×２，官方效果資料 22010701），50% 變 100%，由引擎的 statDropChanceMultiplier 處理（見被動），依「有機率的追加效果」設定。"
      },
      {
        "id": 10191,
        "name": "馬力全開吧！",
        "desc": "提高我方全體拍組的擊中要害率１階段。使用最多３條自己的招式計量槽。使用的量越多，我方全體拍組的特攻和特防就提高得越多。最多可提高４階段。當使用３條自己的招式計量槽時，還會再讓我方全體拍組變成下次計量槽消耗０狀態。",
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
            "who": "allies",
            "stat": "crit",
            "n": 1
          },
          {
            "op": "stat",
            "offset": 1,
            "who": "allies",
            "stat": "spa",
            "scale": "spentGauge",
            "cap": 4,
            "sign": 1
          },
          {
            "op": "stat",
            "offset": 1,
            "who": "allies",
            "stat": "spd",
            "scale": "spentGauge",
            "cap": 4,
            "sign": 1
          },
          {
            "op": "freeNext",
            "who": "allies",
            "if": {
              "k": "spentGauge",
              "n": 3
            }
          }
        ],
        "variableGauge": 3,
        "notes": "使用最多３條計量槽，特攻和特防提高 1～4 階段，沿用「光的引導！」（10295900000）的編碼（提高階段 = 1 + 使用條數，上限 4）。「當使用３條自己的招式計量槽時，還會讓我方全體拍組變成下次計量槽消耗０狀態」以 freeNext（allies）加條件 spentGauge n 3 表示：用滿 3 條才有，不到 3 條沒有（PoMaTools、PasioNavi 一致）。"
      }
    ],
    "sync": {
      "id": 63100,
      "name": "憶起歡樂時光之流星群",
      "desc": "變成超級拉帝歐斯直到對戰結束。",
      "group": "sync",
      "type": "dragon",
      "cat": "spec",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "notes": "變成超級拉帝歐斯：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。"
    },
    "max": null,
    "passives": [
      {
        "id": 17049301,
        "name": "上場時賦予特殊增強Ｇ１",
        "desc": "上場時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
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
        "id": 17044604,
        "name": "被攻擊時下次不消耗計量槽４",
        "desc": "受到招式攻擊時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "hitByMove",
            "if": {
              "k": "notMega"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self",
                "chance": 0.5
              }
            ]
          }
        ]
      },
      {
        "id": 22010701,
        "name": "下降機率＆效果２倍",
        "desc": "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。當招式的追加效果降低對手的能力時，會讓能力降低的階段變成２倍。",
        "statDropChanceMultiplier": 2,
        "notes": "「降低階段變成２倍」已直接編在潔淨光芒（295）的降低特防階段（−２）。成功率提升：依官方效果資料 22010701，成功率變成 2 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：潔淨光芒的特防−2 50% → 100%。依「有機率的追加效果」設定。"
      },
      {
        "id": 17044609,
        "name": "被攻擊時下次不消耗計量槽９",
        "desc": "受到招式攻擊時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "hitByMove",
            "if": {
              "k": "mega"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "只有超級進化後才有（MonsterVariation form 1 的 passive2Id）。"
      }
    ],
    "saPassive": {
      "id": 32015201,
      "name": "溫柔之心的湛藍雙翼",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。上場時，會提高我方全體拍組的防禦和速度２階段。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "syncCd",
              "n": -2
            }
          ]
        },
        {
          "on": "battleStart",
          "refireOnMega": true,
          "do": [
            {
              "op": "stat",
              "who": "allies",
              "stat": "def",
              "n": 2
            }
          ]
        },
        {
          "on": "battleStart",
          "refireOnMega": true,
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
      "notes": "PassiveSkillChild：15010102 首次上場時計數加速２、18101202 上場時防禦提升Ｇ２、18090302 上場時速度提升Ｇ２。超級進化後「上場時」的效果會再發揮一次，但說明裡寫「首次上場時」的不會；這個被動兩種都有，所以防禦和速度的兩個觸發標 refireOnMega，超級進化後我方全體再各 +2，拍組倒數不會再減２。"
    },
    "grid": [
      {
        "cell": 1001910000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001910001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001910002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001910003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001910004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001910005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001910006,
        "x": 1, "y": 1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001910007,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001910008,
        "x": 1, "y": 2, "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001910009,
        "x": 3, "y": 1, "z": -4,
        "name": "潔淨光芒：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 295,
        "value": 3
      },
      {
        "cell": 1001910010,
        "x": 2, "y": 2, "z": -4,
        "name": "潔淨光芒：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 295,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 295,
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
        "cell": 1001910011,
        "x": 1, "y": 3, "z": -4,
        "name": "潔淨光芒：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 295,
        "value": 3
      },
      {
        "cell": 1001910012,
        "x": 3, "y": 2, "z": -5,
        "name": "潔淨光芒：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 295,
        "value": 3
      },
      {
        "cell": 1001910013,
        "x": 2, "y": 3, "z": -5,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1001910014,
        "x": 1, "y": 4, "z": -5,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010101,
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
        "cell": 1001910015,
        "x": 3, "y": 3, "z": -6,
        "name": "馬力全開吧！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10191,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10191,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10191,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001910016,
        "x": 2, "y": 4, "z": -6,
        "name": "上場時擊中要害率提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1001910017,
        "x": -2, "y": 0, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001910018,
        "x": -3, "y": 0, "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001910019,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001910020,
        "x": -2, "y": -1, "z": 3,
        "name": "潔淨光芒：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 295,
        "value": 3
      },
      {
        "cell": 1001910021,
        "x": -3, "y": -1, "z": 4,
        "name": "潔淨光芒：威力+3",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 295,
        "value": 3
      },
      {
        "cell": 1001910022,
        "x": -1, "y": -2, "z": 3,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1001910023,
        "x": -2, "y": -2, "z": 4,
        "name": "傷藥：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001910024,
        "x": -3, "y": -2, "z": 5,
        "name": "傷藥：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19000,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19000,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1001910025,
        "x": -1, "y": -3, "z": 4,
        "name": "傷藥：ＨＰ回復招式回復量增加１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19000,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1001910026,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001910027,
        "x": 2, "y": -3, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001910028,
        "x": 1, "y": -3, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001910029,
        "x": 3, "y": -4, "z": 1,
        "name": "龍息：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 225,
        "value": 4
      },
      {
        "cell": 1001910030,
        "x": 2, "y": -4, "z": 2,
        "name": "龍息：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 225,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 225,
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
        "cell": 1001910031,
        "x": 1, "y": -4, "z": 3,
        "name": "龍息：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 225,
        "value": 4
      },
      {
        "cell": 1001910032,
        "x": 3, "y": -5, "z": 2,
        "name": "龍息：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 225,
        "value": 4
      },
      {
        "cell": 1001910033,
        "x": 2, "y": -5, "z": 3,
        "name": "龍息：異常機率提升１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 225,
        "effect": {
          "id": 22010101,
          "statusChanceMultiplier": 2,
          "statusFamily": "abnormal",
          "notes": "異常機率提升１：依官方效果資料 22010101，成功率變成 2 倍（龍息的麻痺 30% 變 60%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1001910034,
        "x": 1, "y": -5, "z": 4,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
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
        "cell": 1001910035,
        "x": 3, "y": -6, "z": 3,
        "name": "特防+20",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 20
      },
      {
        "cell": 1001910036,
        "x": 2, "y": -6, "z": 4,
        "name": "首次拍組招式後下次不消耗計量槽Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17047201,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1001910037,
        "x": -2, "y": 2, "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001910038,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001910039,
        "x": -3, "y": 3, "z": 0,
        "name": "龍息：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 225,
        "value": 4
      },
      {
        "cell": 1001910040,
        "x": -2, "y": 3, "z": -1,
        "name": "精神場地時招式計量槽加速２",
        "energy": 8,
        "orbs": 96,
        "kind": "passive",
        "effect": {
          "id": 12010702,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "psychic"
              }
            }
          ],
          "notes": "精神場地時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25%，官方效果資料 12010702 也是 +50%）。"
        },
        "encoded": true,
        "desc": "當場地為精神場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1001910041,
        "x": -1, "y": 3, "z": -2,
        "name": "龍息：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 225,
        "value": 4
      },
      {
        "cell": 1001910042,
        "x": -3, "y": 4, "z": -1,
        "name": "精神場地時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17042901,
          "notes": "精神場地時每次行動後回復 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為精神場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1001910043,
        "x": -2, "y": 4, "z": -2,
        "name": "寶可夢出招後速度↑９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18040509,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高自己的速度１階段。"
      },
      {
        "cell": 1001910044,
        "x": -1, "y": 4, "z": -3,
        "name": "被攻擊時防禦特防提升Ｇ４",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18097804,
          "triggers": [
            {
              "on": "hitByMove",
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
                  "best": 2,
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，有５０％的機率會提高我方全體拍組的防禦或特防１階段，或是兩種皆會提高１階段。"
      },
      {
        "cell": 1001910045,
        "x": -3, "y": 5, "z": -2,
        "name": "首次拍組招式後計數加速１",
        "energy": 10,
        "orbs": 120,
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
        "cell": 1001910046,
        "x": 0, "y": 3, "z": -3,
        "name": "憶起歡樂時光之流星群：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 63100,
        "value": 25
      },
      {
        "cell": 1001910047,
        "x": 0, "y": -3, "z": 3,
        "name": "憶起歡樂時光之流星群：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 63100,
        "value": 25
      },
      {
        "cell": 1001910048,
        "x": 0, "y": 2, "z": -2,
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
        "cell": 1001910049,
        "x": 0, "y": 4, "z": -4,
        "name": "無傷上場時挺住",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在 HP 全滿狀態上場時變成挺住狀態：只影響我方生存，引擎沒有追蹤挺住狀態，未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1001910050,
        "x": -2, "y": 5, "z": -3,
        "name": "攻擊時特攻下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18105909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式；對手的特攻不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1001910051,
        "x": 0, "y": -2, "z": 2,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1001910052,
        "x": 0, "y": -4, "z": 4,
        "name": "馬力全開吧！：招式後要害率提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 10191,
        "effect": {
          "id": 18043901,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10191,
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
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1001910053,
        "x": -2, "y": -3, "z": 5,
        "name": "首次拍組招式後賦予特殊增強Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17069101,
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
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800102762,
        "x": -4, "y": 3, "z": 1,
        "name": "憶起歡樂時光之流星群：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 63100,
        "value": 30
      },
      {
        "cell": 1800102763,
        "x": -4, "y": 2, "z": 2,
        "name": "憶起歡樂時光之流星群：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 63100,
        "value": 30
      },
      {
        "cell": 1800102764,
        "x": -4, "y": 1, "z": 3,
        "name": "憶起歡樂時光之流星群：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 63100,
        "value": 30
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
        "notes": "塔專用潛能餅乾（itemId 540000000370，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000370，PotentialLot 707005 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000370，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2022-07-31 核對 PoMaTools 的 _startDate（2022-07-31T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 sprint（2024-07-19 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "超級進化：拍組招式「憶起歡樂時光之流星群」讓拉帝歐斯超級進化（MonsterVariation form 1），能力倍率 atk 100、def 110、spa 100、spd 130、spe 100（megaScale）；超級進化後的招式與進化前相同，沒有換招。超級進化後，被動「被攻擊時下次不消耗計量槽４」（17044604）換成「被攻擊時下次不消耗計量槽９」（17044609，MonsterVariation form 1 的 passive2Id），都是受到招式攻擊時才發動。",
      "被動「下降機率＆效果２倍」常駐：潔淨光芒的降低特防已直接編成降低２階段；成功率依官方效果資料 22010701 編成 ×２（50% → 100%）。",
      "馬力全開吧！（訓練家招式）：「使用最多３條自己的招式計量槽，使用的量越多特攻和特防提高得越多，最多可提高４階段」沿用「光的引導！」的編碼（提高階段 = 1 + 使用條數，上限 4）；「使用３條時我方全體下次計量槽消耗０」以 freeNext 加條件 spentGauge n 3 表示（PoMaTools、PasioNavi 一致）。",
      "傷藥回復約 40% HP，用 healMaxHp 表示；石盤「傷藥：ＨＰ回復招式回復量增加１」只影響 HP，未模擬。",
      "石盤有機率的效果（招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%、龍息的麻痺 30%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式和道具的石盤依規則用 afterTrainer 加 moveId。",
      "石盤「異常機率提升１」依官方效果資料編成 ×２（龍息的麻痺 30% 變 60%）。",
      "精神場地時招式計量槽加速２用 gaugeAccel（精神場地時）表示，數值依階級 N×25％的既有算法，官方效果資料 12010702 也是 +50%；「精神場地時ＨＰ回復１」只影響 HP，未編碼。",
      "未編碼：「無傷上場時挺住」（引擎沒有追蹤挺住狀態）。「畏縮無效」「麻痺無效」「解除妨害狀態」「全種類下降無效」用引擎的 immune／cureFirst／statImmune 表示。",
      "專屬幸運技能（塔專用潛能餅乾，itemId 540000000370，PotentialLot 707005）三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
