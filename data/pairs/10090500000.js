/* 大吾（2021週年慶）＆烈空坐 — 來源：brybry 遊戲資料表（trainerId 10090500000，2026-12-13 取得，首次推出 2021-09-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10090500000",
    "releaseDate": "2021-09-01",
    "name": "大吾（2021週年慶）＆烈空坐",
    "short": "大吾（2021週年慶）",
    "mon": "烈空坐",
    "type": "flying",
    "weak": "ice",
    "role": "strikeP",
    "rarity": 5,
    "category": "master",
    "exRole": "field",
    "tags": [
      "飛行",
      "豐緣",
      "季節服裝",
      "對戰設施的強者",
      "石頭愛好者"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "type": "flying",
        "atk": 30
      },
      {
        "tag": "豐緣",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "對戰設施的強者",
        "atk": 8
      },
      {
        "tag": "石頭愛好者",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        93,
        164,
        230,
        494,
        550,
        606,
        774
      ],
      "atk": [
        22,
        55,
        85,
        206,
        230,
        254,
        326
      ],
      "def": [
        16,
        32,
        47,
        102,
        114,
        126,
        162
      ],
      "spa": [
        22,
        55,
        85,
        206,
        230,
        254,
        326
      ],
      "spd": [
        16,
        32,
        47,
        102,
        114,
        126,
        162
      ],
      "spe": [
        18,
        57,
        93,
        236,
        268,
        300,
        396
      ]
    },
    "megaScale": {
      "atk": 100,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 140
    },
    "moves": [
      {
        "id": 619,
        "name": "畫龍點睛",
        "desc": "降低自己的防禦和特防１階段。",
        "group": "move",
        "type": "flying",
        "cat": "phys",
        "power": 192,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": 1
          }
        ],
        "notes": "遊戲說明是「降低自己的防禦和特防１階段」，但這組拍組有被動「能力下降反轉」（自己的能力降低時，改成等量提高），所以編成提高防禦和特防各１階段（比照 10119100000 對被被動抵消的自降能力的處理：依淨效果編碼）。"
      },
      {
        "id": 19010,
        "name": "力量強化",
        "desc": "提高自己的攻擊２階段。",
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
            "stat": "atk",
            "n": 2
          }
        ]
      },
      {
        "id": 434,
        "name": "流星群",
        "desc": "降低自己的特攻２階段。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 136,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2
          }
        ],
        "notes": "遊戲說明是「降低自己的特攻２階段」，但被動「能力下降反轉」讓它變成等量提高，所以編成提高特攻２階段（依淨效果編碼）。"
      },
      {
        "id": 10905,
        "name": "比天還高！",
        "desc": "提高自己的擊中要害率３階段。讓自己變成下次效果絕佳威力提升狀態。當烈空坐已經變成超級烈空坐時，還會再提高自己的速度２階段。",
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
            "stat": "crit",
            "n": 3
          },
          {
            "op": "seNext",
            "who": "self"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 2,
            "if": "mega"
          }
        ],
        "notes": "「當烈空坐已經變成超級烈空坐時，還會再提高自己的速度２階段」以 if: mega 表示。"
      }
    ],
    "sync": {
      "id": 62100,
      "name": "抓住榮耀的王者之畫龍點睛",
      "desc": "變成超級烈空坐直到對戰結束。",
      "group": "sync",
      "type": "flying",
      "cat": "phys",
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
      "notes": "變成超級烈空坐：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。"
    },
    "max": null,
    "passives": [
      {
        "id": 28010501,
        "name": "豐緣的先驅",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有豐緣標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "豐緣",
            "cap": 0.3
          }
        ],
        "notes": "我方受傷減輕（20%，每增加１對豐緣拍組 +3%，上限 26%）尚未模擬。"
      },
      {
        "id": 18095201,
        "name": "能力下降反轉",
        "desc": "當自己的能力降低時，不但不會降低反而等量提高該能力。",
        "reverseStatDrop": true,
        "notes": "對手造成的能力降低由引擎的 reverseStatDrop 改成等量提高；自己的招式造成的自降（畫龍點睛、流星群）引擎不會反轉，改在招式裡直接編成淨效果（提高）。"
      },
      {
        "id": 13015701,
        "name": "依能力升幅威力提升",
        "desc": "自己的能力提高得越多，招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "cat": "phys",
            "stat": "atk",
            "perStage": 0.05,
            "cap": 0.3
          },
          {
            "scope": "move",
            "cat": "spec",
            "stat": "spa",
            "perStage": 0.05,
            "cap": 0.3
          }
        ],
        "notes": "「自己的能力提高得越多」遊戲資料沒有倍率、也沒有說明是哪些能力；沿用引擎對這類被動的既有編碼（每階 +5%，上限 +30%），物理招式看攻擊、特殊招式看特攻，速度和要害等級的提升不算。"
      },
      {
        "id": 12020104,
        "name": "招式後招式計量槽增加４",
        "desc": "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.5
              }
            ]
          }
        ],
        "notes": "50％ 機率，依「有機率的追加效果」設定。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1009050000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009050001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009050002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009050003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009050004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009050005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009050006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009050007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009050008,
        "x": 3, "y": 1, "z": -4,
        "energy": 4,
        "orbs": 48,
        "name": "畫龍點睛：威力+2",
        "kind": "power",
        "moveId": 619,
        "value": 2
      },
      {
        "cell": 1009050009,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009050010,
        "x": 2, "y": 2, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009050011,
        "x": 3, "y": 2, "z": -5,
        "energy": 4,
        "orbs": 48,
        "name": "畫龍點睛：威力+2",
        "kind": "power",
        "moveId": 619,
        "value": 2
      },
      {
        "cell": 1009050012,
        "x": 1, "y": 3, "z": -4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "畫龍點睛：威力+2",
        "kind": "power",
        "moveId": 619,
        "value": 2
      },
      {
        "cell": 1009050013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "畫龍點睛：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 619,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 619,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009050014,
        "x": 3, "y": 3, "z": -6,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "抓住榮耀的王者之畫龍點睛：威力+25",
        "kind": "power",
        "moveId": 62100,
        "value": 25
      },
      {
        "cell": 1009050015,
        "x": 1, "y": 4, "z": -5,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "上場時攻擊提升１",
        "kind": "passive",
        "effect": {
          "id": 18045901,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的攻擊１階段。"
      },
      {
        "cell": 1009050016,
        "x": 2, "y": 4, "z": -6,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "畫龍點睛：招式後速度提升１",
        "kind": "passive",
        "moveId": 619,
        "effect": {
          "id": 18046201,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 619,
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
        "desc": "招式成功時，會提高自己的速度１階段。"
      },
      {
        "cell": 1009050017,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1009050018,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1009050019,
        "x": -3, "y": -1, "z": 4,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1009050020,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1009050021,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "name": "力量強化：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 19010,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19010,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19010,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009050022,
        "x": -3, "y": -2, "z": 5,
        "energy": 4,
        "orbs": 48,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1009050023,
        "x": -1, "y": -3, "z": 4,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "流星群：威力+3",
        "kind": "power",
        "moveId": 434,
        "value": 3
      },
      {
        "cell": 1009050024,
        "x": -2, "y": -3, "z": 5,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "流星群：威力+3",
        "kind": "power",
        "moveId": 434,
        "value": 3
      },
      {
        "cell": 1009050025,
        "x": -3, "y": -3, "z": 6,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "name": "抓住榮耀的王者之畫龍點睛：威力+25",
        "kind": "power",
        "moveId": 62100,
        "value": 25
      },
      {
        "cell": 1009050026,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "天氣正常時威力提升１",
        "kind": "passive",
        "effect": {
          "id": 13015801,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "noWeather"
            }
          ],
          "notes": "天氣正常時威力提升１：場上沒有天氣時招式威力 +10%（通用規則：等級 × 10%），條件 noWeather。"
        },
        "encoded": true,
        "desc": "在天氣沒有變化時，會提高招式的威力。"
      },
      {
        "cell": 1009050027,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "天氣正常時妨害狀態無效",
        "kind": "passive",
        "effect": {
          "id": 17011601,
          "notes": "天氣沒有變化時不會陷入畏縮、混亂或束縛：引擎的 immune 只能無條件免疫，且只影響我方受到的狀態，未編碼。"
        },
        "encoded": false,
        "desc": "在天氣沒有變化時，不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1009050028,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009050029,
        "x": 3, "y": -2, "z": -1,
        "energy": 4,
        "orbs": 48,
        "name": "流星群：威力+3",
        "kind": "power",
        "moveId": 434,
        "value": 3
      },
      {
        "cell": 1009050030,
        "x": 2, "y": -2, "z": 0,
        "energy": 5,
        "orbs": 60,
        "name": "流星群：命中率+10",
        "kind": "accuracy",
        "moveId": 434,
        "value": 10
      },
      {
        "cell": 1009050031,
        "x": 1, "y": -2, "z": 1,
        "energy": 7,
        "orbs": 84,
        "name": "天氣正常時拍組招式威力提升５",
        "kind": "passive",
        "effect": {
          "id": 16013405,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": "noWeather"
            }
          ],
          "notes": "天氣正常時拍組招式威力提升５：場上沒有天氣時拍組招式威力 +50%（通用規則：等級 × 10%），條件 noWeather。"
        },
        "encoded": true,
        "desc": "在天氣沒有變化時，會提高拍組招式的威力。"
      },
      {
        "cell": 1009050032,
        "x": 3, "y": -3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "流星群：威力+3",
        "kind": "power",
        "moveId": 434,
        "value": 3
      },
      {
        "cell": 1009050033,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "流星群：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 434,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 434,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1009050034,
        "x": 1, "y": -3, "z": 2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "流星群：威力+3",
        "kind": "power",
        "moveId": 434,
        "value": 3
      },
      {
        "cell": 1009050035,
        "x": 3, "y": -4, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "拍組招式後下次計量槽消耗０",
        "kind": "passive",
        "effect": {
          "id": 17043201,
          "triggers": [
            {
              "on": "afterSync",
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
        "desc": "使出拍組招式後，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1009050036,
        "x": 2, "y": -4, "z": 2,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "流星群：擊中要害時威力提升２",
        "kind": "passive",
        "moveId": 434,
        "effect": {
          "id": 13010602,
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": "crit",
              "moveId": 434
            }
          ],
          "notes": "擊中要害時威力提升２：+20%（通用規則：等級 × 10%）。"
        },
        "encoded": true,
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。"
      },
      {
        "cell": 1009050037,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1009050038,
        "x": -3, "y": 2, "z": 1,
        "energy": 4,
        "orbs": 48,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1009050039,
        "x": -2, "y": 2, "z": 0,
        "energy": 7,
        "orbs": 84,
        "name": "比天還高！：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 10905,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10905,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10905,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1009050040,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1009050041,
        "x": -3, "y": 3, "z": 0,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "畫龍點睛：威力+2",
        "kind": "power",
        "moveId": 619,
        "value": 2
      },
      {
        "cell": 1009050042,
        "x": -2, "y": 3, "z": -1,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "畫龍點睛：威力+2",
        "kind": "power",
        "moveId": 619,
        "value": 2
      },
      {
        "cell": 1009050043,
        "x": -1, "y": 3, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "首次上場時計數加速１",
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
        "cell": 1009050044,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢出招後解除天氣９",
        "kind": "passive",
        "effect": {
          "id": 19021509,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "clearField",
                  "fields": [
                    "weather"
                  ]
                }
              ]
            }
          ],
          "notes": "在寶可夢使出招式時解除天氣：用引擎的 clearField（weather），招式使出後才清掉，只算寶可夢招式（不含訓練家招式和道具）。"
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會解除天氣。"
      },
      {
        "cell": 1009050045,
        "x": -2, "y": 4, "z": -2,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "name": "天氣正常時拍組招式威力提升９",
        "kind": "passive",
        "effect": {
          "id": 16013409,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "noWeather"
            }
          ],
          "notes": "天氣正常時拍組招式威力提升９：場上沒有天氣時拍組招式威力 +90%（通用規則：等級 × 10%），條件 noWeather。"
        },
        "encoded": true,
        "desc": "在天氣沒有變化時，會提高拍組招式的威力。"
      },
      {
        "cell": 1009050046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "抓住榮耀的王者之畫龍點睛：威力+25",
        "kind": "power",
        "moveId": 62100,
        "value": 25
      },
      {
        "cell": 1009050047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "抓住榮耀的王者之畫龍點睛：威力+25",
        "kind": "power",
        "moveId": 62100,
        "value": 25
      },
      {
        "cell": 1800100604,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "首次上場時＆首次拍組招式後計數加速２",
        "kind": "passive",
        "effect": {
          "id": 15014502,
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
              "on": "afterSync",
              "first": true,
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
        "desc": "首次上場時，發動拍組招式所需的行動數會減少２次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1800100605,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "抓住榮耀的王者之畫龍點睛：威力+200",
        "kind": "power",
        "moveId": 62100,
        "value": 200
      },
      {
        "cell": 1800102741,
        "x": -4, "y": 2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "name": "抓住榮耀的王者之畫龍點睛：威力+30",
        "kind": "power",
        "moveId": 62100,
        "value": 30
      },
      {
        "cell": 1800102742,
        "x": -4, "y": 1, "z": 3,
        "energy": 0,
        "orbs": 5,
        "name": "抓住榮耀的王者之畫龍點睛：威力+30",
        "kind": "power",
        "moveId": 62100,
        "value": 30
      },
      {
        "cell": 1800102743,
        "x": -4, "y": 0, "z": 4,
        "energy": 0,
        "orbs": 5,
        "name": "抓住榮耀的王者之畫龍點睛：威力+30",
        "kind": "power",
        "moveId": 62100,
        "value": 30
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex16013404",
        "id": 16013404,
        "name": "天氣正常時拍組招式威力提升４",
        "desc": "在天氣沒有變化時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": "noWeather"
          }
        ],
        "notes": "場上沒有天氣時拍組招式威力 +40%（通用規則：等級 × 10%），條件 noWeather。大吾（２０２１週年慶）專用潛能餅乾１（itemId 540000000107，PotentialLot 60123）。"
      },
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
        "notes": "塔專用潛能餅乾（itemId 540000000322，PotentialLot 707004 三選一之一）。"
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
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000322，PotentialLot 707004 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000322，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "Trainer 表 role 0；這是舊拍組，Trainer 表沒有 EX 體系欄位，exRole 取 PoMaTools 的 5（hasEX true）：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeP、exRole field。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，ScoutPickup 把這組列為精選的 6 個搜尋（scoutId）的 includePairTypes 都只有 MasterFair，所以歸類為大師；首次推出日期 2021-09-01 取自 PoMaTools 的 _startDate（UTC）。",
      "超級進化：拍組招式「抓住榮耀的王者之畫龍點睛」讓烈空坐超級進化，引擎在第一次拍組招式之前套用 megaScale（MonsterVariation form 1：速度 ×1.4，其餘 ×1）；超級進化後「上場時」類的石盤（上場時攻擊提升１）會再觸發一次，「首次上場時」類不會。超級烈空坐沒有改變招式或屬性（MonsterVariation 的招式和屬性欄是 -1）。",
      "被動「能力下降反轉」：對手造成的能力降低用 reverseStatDrop 處理；自己的畫龍點睛（降低防禦和特防）、流星群（降低特攻２階段）引擎不會自動反轉，已直接依淨效果編成提高，見各招式的 notes。",
      "被動「依能力升幅威力提升」沒有倍率資料，物理招式看攻擊、特殊招式看特攻，沿用引擎既有編碼（每階 +5%，上限 +30%）。",
      "「天氣正常時…」類（石盤「天氣正常時威力提升１」（+10%）、「天氣正常時拍組招式威力提升５」（+50%）、「天氣正常時拍組招式威力提升９」（+90%）、「天氣正常時妨害狀態無效」，專屬幸運技能「天氣正常時拍組招式威力提升４」（+40%））：威力類以 noWeather 條件（場上沒有天氣）編碼，百分比依通用規則等級 × 10%，遊戲資料沒有直接寫數字；「天氣正常時妨害狀態無效」只影響我方受到的狀態，未編碼。",
      "石盤「寶可夢出招後解除天氣９」用 clearField（weather）編碼：寶可夢招式使出後清掉場上天氣。",
      "「豐緣的先驅」的減傷、石盤的 HP／受傷類效果不影響輸出，未模擬。",
      "石盤「招式後招式計量槽增加３」是 40％ 機率、「招式後招式次數回復２」是 30％ 機率、被動「招式後招式計量槽增加４」是 50％ 機率，都依「有機率的追加效果」設定。",
      "訓練家招式「比天還高！」和道具「力量強化」的石盤「招式後招式次數回復２」依規則用 afterTrainer 加 moveId。",
      "專屬幸運技能：「天氣正常時拍組招式威力提升４」為大吾（２０２１週年慶）專用潛能餅乾１（itemId 540000000107）；「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾（itemId 540000000322，PotentialLot 707004 三選一）。",
      "沒有極巨化或超覺醒資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
