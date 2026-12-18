/* 阿爾套裝N＆索羅亞克 — 來源：brybry 遊戲資料表（trainerId 10089900000，初登場 v2.54.0） */
(function (root) {
  const PAIR = {
    "id": "10089900000",
    "releaseDate": "2025-03-10",
    "name": "阿爾套裝N＆索羅亞克",
    "short": "阿爾套裝N",
    "mon": "索羅亞克",
    "type": "dark",
    "weak": "fighting",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "tech",
    "tags": [
      "惡",
      "合眾",
      "勁敵",
      "阿爾套裝",
      "合眾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "hp": 24,
        "atk": 24,
        "type": "dark"
      },
      {
        "tag": "合眾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "阿爾套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "合眾的冒險",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        97,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        11,
        58,
        103,
        279,
        315,
        351,
        459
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
        16,
        75,
        132,
        352,
        400,
        448,
        592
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
        15,
        61,
        103,
        279,
        315,
        351,
        459
      ]
    },
    "moves": [
      {
        "id": 539,
        "name": "暗黑爆破",
        "desc": "有４０％的機率會降低對手的命中率１階段。",
        "group": "move",
        "type": "dark",
        "cat": "spec",
        "power": 166,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -6
          }
        ]
      },
      {
        "id": 19001,
        "name": "迷你傷藥Ｇ",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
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
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          }
        ]
      },
      {
        "id": 6111,
        "name": "暗黑爆破・暝天",
        "desc": "【開放條件】對手的場地上有屬性抵抗降低的寶可夢時【封印條件】對手的場地上變為沒有屬性抵抗降低的寶可夢時攻擊必定會命中。對手的能力降低得越多，威力就越大。降低對手的命中率１階段。",
        "group": "buddy",
        "type": "dark",
        "cat": "spec",
        "power": 250,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "acc",
            "n": -6
          }
        ],
        "requires": {
          "k": "enemyRebuff"
        },
        "requiresLabel": "對手要有屬性抵抗降低",
        "targetDropBonus": { "perStage": 0.1, "cap": 4.5 },
        "notes": "Pasionavi 需手動輸入倍率。依 PoMaTools 招式 6111，七項能力降幅每階 +10%，公式上限 45 階。七項各降 6 階時為 ×5.2。",
        "powerByTargetDrops": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva"
        ]
      },
      {
        "id": 10897,
        "name": "讓你看看我的愛吧！",
        "desc": "提高自己的特攻６階段。提高自己的命中率１階段。提高自己的擊中要害率３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 112100,
      "name": "變化自如的神招之暗黑爆破",
      "desc": "發揮下列效果１０次。降低對手的攻擊、防禦、特攻、特防和速度中的一種能力１階段。",
      "group": "sync",
      "type": "dark",
      "cat": "spec",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "stat",
          "who": "hitTargets",
          "randomStat": [
            "atk",
            "def",
            "spa",
            "spd",
            "spe"
          ],
          "n": -1,
          "times": 10
        }
      ],
      "notes": "「發揮下列效果１０次：降低對手的攻擊、防禦、特攻、特防和速度中的一種能力１階段」：每次都是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時 10 次全部算在同一種（最多 −6）。"
    },
    "max": null,
    "passives": [
      {
        "id": 29010501,
        "name": "惡顏神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有惡標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "惡",
            "cap": 0.3
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 29020501,
        "name": "惡顏制裁",
        "desc": "首次上場時，會提高我方全體拍組的惡屬性抵抗１階段。首次上場時，會降低對手全體拍組的惡屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "dark",
                "n": -1
              }
            ]
          }
        ],
        "notes": "我方屬性抵抗尚未模擬。"
      },
      {
        "id": 99023001,
        "name": "寶可夢和人類之間的橋梁",
        "desc": "使出寶可夢招式時，會減少使用２條招式計量槽。當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。當招式的追加效果降低對手的能力時，會讓能力降低的階段變成６倍。",
        "notes": "計量槽消耗已反映於招式。依 Bulbapedia 的 Night Daze 條目，套用此被動後，暗黑爆破與暗黑爆破・暝天命中時皆必定降低目標命中率 6 階。"
      },
      {
        "id": 99023101,
        "name": "數學天才",
        "desc": "當對手的命中率降低且使出招式攻擊成功時，會依照命中率降低的階段，發揮相同次數的下列效果。降低對手的攻擊、防禦、特攻、特防和速度中的一種能力１階段。",
        "notes": "「依照命中率降低的階段，發揮相同次數」：用 byTargetDrop 看目標命中率降低幾階，就降幾階。「攻擊、防禦、特攻、特防、速度中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。當作最有利時全部算在同一種。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetStatDown",
              "stat": "acc"
            },
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe"
                ],
                "byTargetDrop": {
                  "stat": "acc",
                  "amounts": [
                    0,
                    -1,
                    -2,
                    -3,
                    -4,
                    -5,
                    -6
                  ]
                }
              }
            ]
          }
        ]
      },
      {
        "id": 19054701,
        "name": "登場時場地能力無法提升",
        "desc": "上場時，會讓對手場地變成能力無法提升狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "noRaiseField"
              }
            ]
          }
        ],
        "notes": "上場時就讓對手場地能力無法提升；對手登場時就有的能力提高（例如道館小霞第 2 輪起的特防 +2）比這個被動早發生，擋不到。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800100150,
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
        "cell": 1800100151,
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
        "cell": 1800100152,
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
        "cell": 1800100153,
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
        "cell": 1800100154,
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
        "cell": 1800100155,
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
        "cell": 1800100156,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 20,
        "name": "特攻+20"
      },
      {
        "cell": 1800100157,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112100,
        "value": 50,
        "name": "變化自如的神招之暗黑爆破：威力+50"
      },
      {
        "cell": 1800100158,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "對手抵抗↓時拍組招式↑９",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetRebuff"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手的屬性抵抗降低時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1800100159,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 5,
        "z": -5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後同步招式回復１",
        "effect": {
          "restoreFirstBuddy": true
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。"
      },
      {
        "cell": 1800100160,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800100161,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800100162,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800100163,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 539,
        "value": 2,
        "name": "暗黑爆破：威力+2"
      },
      {
        "cell": 1800100164,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 539,
        "value": 2,
        "name": "暗黑爆破：威力+2"
      },
      {
        "cell": 1800100165,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 539,
        "value": 2,
        "name": "暗黑爆破：威力+2"
      },
      {
        "cell": 1800100166,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1800100167,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1800100168,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "異常無效",
        "effect": {
          "immune": [
            "paralysis",
            "poison",
            "burn",
            "sleep",
            "freeze"
          ]
        },
        "encoded": true,
        "desc": "不會陷入異常狀態。"
      },
      {
        "cell": 1800100169,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手抵抗↓時威力提升Ｇ２",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "targetRebuff"
              },
              "who": "allies"
            }
          ]
        },
        "encoded": true,
        "desc": "當攻擊對象的屬性抵抗降低時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1800100170,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1800100171,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1800100172,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800100173,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6111,
        "value": 3,
        "name": "暗黑爆破・暝天：威力+3"
      },
      {
        "cell": 1800100174,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6111,
        "value": 3,
        "name": "暗黑爆破・暝天：威力+3"
      },
      {
        "cell": 1800100175,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次上場時特殊增強１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800100176,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "moveId": 19001,
        "kind": "passive",
        "name": "迷你傷藥Ｇ：招式後招式次數回復２",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800100177,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "moveId": 19001,
        "kind": "passive",
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800100178,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後場地能力無法提升",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "noRaiseField"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓對手場地變成能力無法提升狀態。"
      },
      {
        "cell": 1800100179,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "擊中要害無效",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1800100180,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1800100181,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1800100182,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800100183,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "passive",
        "name": "特攻下降無效",
        "effect": {
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1800100184,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6111,
        "value": 3,
        "name": "暗黑爆破・暝天：威力+3"
      },
      {
        "cell": 1800100185,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "passive",
        "name": "首次拍組招式後下次效果絕佳威力提升",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1800100186,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6111,
        "value": 3,
        "name": "暗黑爆破・暝天：威力+3"
      },
      {
        "cell": 1800100187,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6111,
        "value": 3,
        "name": "暗黑爆破・暝天：威力+3"
      },
      {
        "cell": 1800100188,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時計數加速１",
        "effect": {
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
        "cell": 1800100189,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依對手能力降幅拍組招式威力提升",
        "effect": {
          "power": [{ "scope": "sync", "perTotalStage": 0.06666666666666667, "cap": 1.2, "target": "enemy" }],
          "notes": "遊戲資料沒有倍率數字。每階 +6.67%、上限 +120%（降低 18 階）是兩個來源一致的估值：Bulbapedia 的 Power Play 技能頁摘要（尚未直接核對原頁），和 PoMaTools 網頁程式碼裡拍組招式「所有能力加總」的倍率表。把這個目標對手所有能力（攻擊、防禦、特攻、特防、速度、命中率、閃避率）降低的階數加總，上升的不算。"
        },
        "encoded": true,
        "desc": "對手的能力降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1800100190,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 539,
        "value": 5,
        "name": "暗黑爆破：命中率+5"
      },
      {
        "cell": 1800100191,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800100192,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1800100193,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 539,
        "value": 2,
        "name": "暗黑爆破：威力+2"
      },
      {
        "cell": 1800100194,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 539,
        "value": 2,
        "name": "暗黑爆破：威力+2"
      },
      {
        "cell": 1800100195,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1800100196,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "moveId": 10897,
        "kind": "passive",
        "name": "讓你看看我的愛吧！：招式後賦予拍組招式增強(３)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10897,
              "do": [
                {
                  "op": "upNext",
                  "n": 3,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次拍組招式威力增強３階段。"
      },
      {
        "cell": 1800100197,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 2,
        "moveId": 10897,
        "kind": "passive",
        "name": "讓你看看我的愛吧！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10897,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10897,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800100198,
        "energy": 9,
        "orbs": 108,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800100199,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 3,
        "moveId": 10897,
        "kind": "passive",
        "name": "讓你看看我的愛吧！：招式後閃避率提升４",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10897,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 4,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的閃避率４階段。"
      },
      {
        "cell": 1800100200,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112100,
        "value": 25,
        "name": "變化自如的神招之暗黑爆破：威力+25"
      },
      {
        "cell": 1800100201,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112100,
        "value": 25,
        "name": "變化自如的神招之暗黑爆破：威力+25"
      }
    ],
    "luckyExclusive": [
      {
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
        "key": "arcLucky12010801"
      },
      {
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "sync",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "暗黑爆破・暝天依 PoMaTools 計算七項能力降幅。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
