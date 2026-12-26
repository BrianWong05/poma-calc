/* 美極套裝坂木（異裝）＆惡食大王 — 來源：brybry 遊戲資料表（trainerId 10140110000，2026-12-13 取得，首次推出 2024-12-31）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10140110000",
    "releaseDate": "2024-12-31",
    "name": "美極套裝坂木（異裝）＆惡食大王",
    "short": "美極套裝坂木（異裝）",
    "mon": "惡食大王",
    "type": "dark",
    "weak": "fairy",
    "role": "support",
    "exRole": "field",
    "rarity": 5,
    "category": "master",
    "tags": [
      "惡",
      "城都",
      "邪惡組織",
      "美極套裝",
      "太陽眼鏡"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "hp": 60
      },
      {
        "tag": "城都",
        "hp": 13
      },
      {
        "tag": "邪惡組織",
        "hp": 13
      },
      {
        "tag": "美極套裝",
        "hp": 15
      },
      {
        "tag": "太陽眼鏡",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        198,
        321,
        438,
        900,
        1000,
        1100,
        1400
      ],
      "atk": [
        20,
        66,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        15,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "spa": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spd": [
        15,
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
        "id": 254,
        "name": "蓄力",
        "desc": "提高自己的防禦和特防１階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 3
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 3
          }
        ],
        "notes": "「提高自己的防禦和特防１階段」經被動「坂木的慾望」變成：對象改為我方全體拍組、提高的階段變成３倍，所以編成我方全體防禦 +3、特防 +3（Trainer 表的 target 仍是自己）。"
      },
      {
        "id": 6094,
        "name": "吞下・暴飲",
        "desc": "【開放條件】使出「蓄力」時【封印條件】使出此招式時回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。自己的防禦和特防提高得越多，還會再讓自己的ＨＰ回復得越多。消耗自己提高的所有防禦和特防。",
        "group": "buddy",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyAll",
        "lockedUntilOwnMove": 254,
        "requiresLabel": "使出「蓄力」時",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          },
          {
            "op": "note",
            "text": "依自己提高的防禦和特防多回復的 HP：沒有公布回復量，沒有加進 HP"
          },
          {
            "op": "clearPositiveStat",
            "stat": "def"
          },
          {
            "op": "clearPositiveStat",
            "stat": "spd"
          }
        ],
        "notes": "開放條件「使出「蓄力」時」、封印條件「使出此招式時」以 lockedUntilOwnMove: 254 表示。「回復我方全體拍組的ＨＰ」用 healMaxHp 表示；「防禦和特防提高得越多，自己回復得越多」沒有公布數字，未編碼。使出變化招式時「坂木的慾望」另給我方全體下次拍組招式威力增強２階段。"
      },
      {
        "id": 6095,
        "name": "咬碎・暴食",
        "desc": "【開放條件】自己的防禦和特防總計為６階段以上時【封印條件】自己的防禦和特防總計為５階段以下時自己的防禦或特防提高得越多，威力就越大。降低對手的防禦和特防１階段。消耗自己提高的所有防禦和特防。",
        "group": "buddy",
        "type": "dark",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "requires": {
          "k": "statSum",
          "stats": [
            "def",
            "spd"
          ],
          "n": 6
        },
        "requiresLabel": "自己的防禦和特防總計為６階段以上時",
        "powerByStatStage": ["def", "spd"],
        "statStageTable": [1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.25, 3.5, 3.75, 4],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1
          },
          {
            "op": "clearPositiveStat",
            "stat": "def"
          },
          {
            "op": "clearPositiveStat",
            "stat": "spd"
          }
        ],
        "notes": "「防禦或特防提高得越多，威力就越大」遊戲資料沒有倍率數字，照 PoMaTools 的公式（使用者 2026-12-20 在 PoMaTools 核對；PasioNavi 沒有這招的數字）：防禦和特防各自提高的階數加總（降低的算 0），每階威力 +25%（+6／+6 ×4，+6／−3 ×2.5；powerByStatStage 寫兩個能力 + statStageTable）。"
      },
      {
        "id": 11406,
        "name": "慾望無盡",
        "desc": "提高我方全體拍組的攻擊和特攻２階段。讓自己變成下次吸引全體招式狀態。",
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
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          }
        ],
        "notes": "「讓自己變成下次吸引全體招式狀態」只影響對手的攻擊目標，引擎不模擬，未編碼。"
      }
    ],
    "sync": {
      "id": 108500,
      "name": "滿足無盡慾望之咬碎",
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
        "id": 28011101,
        "name": "城都的先驅",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有城都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "城都",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 99019901,
        "name": "坂木的慾望",
        "desc": "當寶可夢使出的變化招式只提高自己的能力時，會讓提高能力的對象變成我方全體拍組。在寶可夢使出變化招式提高我方的能力時，會讓該能力提高的階段變成３倍。在寶可夢使出變化招式時，會提高我方全體拍組的下次拍組招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 2
              }
            ]
          }
        ],
        "notes": "三段效果：①寶可夢的變化招式只提高自己的能力時改為我方全體、②提高階段變成３倍：這對唯一的這類招式是「蓄力」，已直接編在蓄力的效果裡（我方全體防禦 +3、特防 +3；訓練家招式「慾望無盡」不是寶可夢的變化招式，維持 +2）；③使出變化招式（蓄力、吞下・暴飲）時我方全體下次拍組招式威力增強２階段：以 afterMove（cat status）編碼。"
      },
      {
        "id": 13061609,
        "name": "同步招式後訓練家招式次數回復９",
        "desc": "當使出同步招式時，會幫自己的訓練家招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterMove",
            "group": "buddy",
            "do": [
              {
                "op": "restoreUse",
                "moveId": 11406,
                "n": 1
              }
            ]
          }
        ],
        "notes": "「同步招式」依本站用字為同步招式（buddy move，吞下・暴飲、咬碎・暴食）；回復訓練家招式「慾望無盡」的使用次數 1 次。"
      },
      {
        "id": 18096103,
        "name": "上場時擊中要害率提升Ｇ３",
        "desc": "上場時，會提高我方全體拍組的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 3
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1014011000,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014011001,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014011002,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014011003,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014011004,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014011005,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014011006,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014011007,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014011008,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014011009,
        "x": 3, "y": 1, "z": -4,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014011010,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "咬碎・暴食：威力+4",
        "kind": "power",
        "moveId": 6095,
        "value": 4
      },
      {
        "cell": 1014011011,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "咬碎・暴食：威力+4",
        "kind": "power",
        "moveId": 6095,
        "value": 4
      },
      {
        "cell": 1014011012,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "咬碎・暴食：威力+4",
        "kind": "power",
        "moveId": 6095,
        "value": 4
      },
      {
        "cell": 1014011013,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "咬碎・暴食：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 6095,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6095,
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
        "cell": 1014011014,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "無傷上場時挺住",
        "kind": "passive",
        "effect": {
          "id": 17040201,
          "notes": "在ＨＰ全滿時上場會變成挺住狀態：只影響我方 HP，引擎沒有對應條件，未編碼。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1014011015,
        "x": 3, "y": 3, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "寶可夢出招後速度↑Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 18093609,
          "triggers": [
            {
              "on": "afterMove",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1014011016,
        "x": 2, "y": 4, "z": -6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "上場時防禦特防提升３",
        "kind": "passive",
        "effect": {
          "id": 18094803,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 3
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的防禦和特防３階段。"
      },
      {
        "cell": 1014011017,
        "x": -2, "y": 0, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1014011018,
        "x": -3, "y": 0, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014011019,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014011020,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014011021,
        "x": -3, "y": -1, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1014011022,
        "x": -1, "y": -2, "z": 3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "拍組招式後附帶回復Ｇ",
        "kind": "passive",
        "effect": {
          "id": 17043301,
          "notes": "拍組招式後讓我方全體附帶回復狀態（持續回復 HP）不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "使出拍組招式後，會讓我方全體拍組變成附帶回復狀態。"
      },
      {
        "cell": 1014011023,
        "x": -2, "y": -2, "z": 4,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "蓄力：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 254,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 254,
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
        "cell": 1014011024,
        "x": -3, "y": -2, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "蓄力：招式後賦予拍組招式增強(１)Ｇ９",
        "kind": "passive",
        "moveId": 254,
        "effect": {
          "id": 17078609,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 254,
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "sync",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的下次拍組招式威力增強１階段。"
      },
      {
        "cell": 1014011025,
        "x": -1, "y": -3, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "寶可夢使出變化招式時下次不消耗計量槽９",
        "kind": "passive",
        "effect": {
          "id": 17060709,
          "triggers": [
            {
              "on": "afterMove",
              "cat": "status",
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
        "desc": "在寶可夢使出變化招式時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1014011026,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014011027,
        "x": 2, "y": -3, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014011028,
        "x": 1, "y": -3, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1014011029,
        "x": 3, "y": -4, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1014011030,
        "x": 2, "y": -4, "z": 2,
        "energy": 5,
        "orbs": 60,
        "name": "灼傷無效",
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1014011031,
        "x": 1, "y": -4, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "吞下・暴飲：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 6094,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6094,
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
        "cell": 1014011032,
        "x": 3, "y": -5, "z": 2,
        "energy": 4,
        "orbs": 48,
        "name": "速度+10",
        "kind": "stat",
        "stat": "spe",
        "value": 10
      },
      {
        "cell": 1014011033,
        "x": 2, "y": -5, "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "慾望無盡：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 11406,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11406,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11406,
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
        "cell": 1014011034,
        "x": 1, "y": -5, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "訓練家出招後賦予特殊增強(１)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17046209,
          "triggers": [
            {
              "on": "afterTrainer",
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
        "desc": "在訓練家使出招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1014011035,
        "x": 3, "y": -6, "z": 3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "上場時特攻提升Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 18093202,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的特攻２階段。"
      },
      {
        "cell": 1014011036,
        "x": 2, "y": -6, "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後同步招式回復１",
        "kind": "passive",
        "effect": {
          "id": 13061101,
          "restoreFirstBuddy": true
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。"
      },
      {
        "cell": 1014011037,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1014011038,
        "x": -1, "y": 2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1014011039,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "name": "咬碎・暴食：威力+4",
        "kind": "power",
        "moveId": 6095,
        "value": 4
      },
      {
        "cell": 1014011040,
        "x": -2, "y": 3, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "咬碎・暴食：威力+4",
        "kind": "power",
        "moveId": 6095,
        "value": 4
      },
      {
        "cell": 1014011041,
        "x": -1, "y": 3, "z": -2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "訓練家出招後場地招式計量槽加速９",
        "kind": "passive",
        "effect": {
          "id": 19029509,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1014011042,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "name": "上場時攻擊提升Ｇ２",
        "kind": "passive",
        "effect": {
          "id": 18093102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的攻擊２階段。"
      },
      {
        "cell": 1014011043,
        "x": -2, "y": 4, "z": -2,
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
        "cell": 1014011044,
        "x": -1, "y": 4, "z": -3,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "訓練家出招後賦予物理增強(１)Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 17073709,
          "triggers": [
            {
              "on": "afterTrainer",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "phys",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      },
      {
        "cell": 1014011045,
        "x": -3, "y": 5, "z": -2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "擊中要害無效",
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1014011046,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "滿足無盡慾望之咬碎：威力+25",
        "kind": "power",
        "moveId": 108500,
        "value": 25
      },
      {
        "cell": 1014011047,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "滿足無盡慾望之咬碎：威力+25",
        "kind": "power",
        "moveId": 108500,
        "value": 25
      },
      {
        "cell": 1014011048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "蓄力：寶可夢使出變化招式時賦予物理／特殊增強(１)Ｇ９",
        "kind": "passive",
        "moveId": 254,
        "effect": {
          "id": 17047509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 254,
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
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1014011049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "首次上場時變成惡顏領域",
        "kind": "passive",
        "effect": {
          "id": 19028701,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "zone",
                  "type": "dark",
                  "ex": false
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex12010801",
        "id": 12010801,
        "name": "首次上場時場地招式計量槽加速",
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ],
        "notes": "美極套裝坂木（異裝）專用潛能餅乾１（itemId 540000000091，PotentialLot 60107）。"
      },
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
        "notes": "塔潛能餅乾（itemId 540000000531，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔潛能餅乾（itemId 540000000531，三選一之一）。"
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
        "notes": "塔潛能餅乾（itemId 540000000531，三選一之一）。"
      },
      {
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
          }
        ],
        "notes": "專用潛能餅乾（itemId 540000000696，PotentialLot 811001）。PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１。"
      },
      {
        "key": "ex99047501",
        "id": 99047501,
        "name": "邪惡帝王的美學",
        "desc": "當領域為惡顏領域時，會提高我方全體拍組的招式的威力。領域變成惡顏領域的瞬間在場上時，會延長惡顏領域的持續時間。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "cond": {
              "k": "zone",
              "type": "dark"
            }
          }
        ],
        "extends": [
          {
            "field": "zone",
            "key": "dark",
            "sec": 30
          }
        ],
        "notes": "塔潛能餅乾２（itemId 541000000003，PotentialLot 808003）。PassiveSkillChild：13087002 惡顏領域時威力↑２（階級 2 × 10% = +20%，我方全體拍組的招式）、19029203 惡顏領域時間延長３（30 秒）。"
      }
    ],
    "notes": [
      "拍組分類 master：Trainer 表 exclusivity 2；ScoutPickup 列出此拍組的 6 個 Scout（MasterFes／SuperTicket）includePairTypes 都只有 MasterFair；PoMaTools meta.exclusivity 999。體系 輔助型／EX體系 場地型（Trainer.role 2、PoMaTools meta.exRole 5；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi）。首次推出日期 2024-12-31 取自 PoMaTools 的 _startDate（1735657200000，UTC 15:00），資料版本 brybry 2.75。",
      "被動「坂木的慾望」（變化招式只提高自己的能力時改為我方全體、提高階段變成３倍）引擎沒有對應機制，改把結果直接編在「蓄力」的效果上（我方全體防禦 +3、特防 +3），並用 afterMove（cat status）編碼「使出變化招式時我方全體下次拍組招式威力增強２階段」。",
      "咬碎・暴食的開放條件（防禦和特防總計６階段以上）以 statSum 表示，威力倍率照 PoMaTools：防禦和特防提高的階數加總，每階 +25%（最多 ×4），遊戲資料沒有給數字。使出後防禦和特防被消耗（clearPositiveStat）。",
      "慾望無盡的「下次吸引全體招式狀態」、吞下・暴飲的 HP 回復量依能力階段變化、石盤「無傷上場時挺住」「拍組招式後附帶回復」都只影響我方 HP 或對手的攻擊目標，未編碼。",
      "「招式後招式計量槽增加３」是 40% 機率、「招式後招式次數回復２」是 30% 機率，依「有機率的追加效果」設定表示；「威力提升」等百分比用階級 × 10%（FORMAT.md 的規則）。",
      "石盤「上場時防禦特防提升３」「寶可夢出招後速度↑Ｇ９」「蓄力：招式後賦予拍組招式增強」等以 battleStart／afterMove 觸發編碼；「解除妨害狀態」「解除異常狀態」用 cureFirst，「灼傷無效」用 immune。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。專屬幸運技能：專用潛能餅乾１（540000000091，首次上場時場地招式計量槽加速）、塔潛能餅乾（540000000531，PotentialLot 707005，三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３）、專用潛能餅乾（540000000696，首次上場時＆首次拍組招式後計數加速１）、塔潛能餅乾２（541000000003，邪惡帝王的美學）。沒有極巨化、超級進化或超覺醒資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
