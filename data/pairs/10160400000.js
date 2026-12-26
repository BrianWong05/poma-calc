/* 水蓮（2026新春）＆吃吼霸 — 來源：brybry 2.75 遊戲資料表（trainerId 10160400000，初登場 v2.64.0） */
(function (root) {
  const PAIR = {
    "id": "10160400000",
    "releaseDate": "2026-01-03",
    "name": "水蓮（2026新春）＆吃吼霸",
    "short": "水蓮（2026新春）",
    "mon": "吃吼霸",
    "type": "dragon",
    "weak": "ice",
    "role": "support",
    "rarity": 5,
    "exRole": "field",
    "tags": [
      "龍",
      "阿羅拉",
      "給予考驗之人",
      "季節服裝",
      "我行我素"
    ],
    "themeSkills": [
      {
        "tag": "龍",
        "hp": 60
      },
      {
        "tag": "阿羅拉",
        "hp": 13
      },
      {
        "tag": "給予考驗之人",
        "hp": 13
      },
      {
        "tag": "季節服裝",
        "hp": 15
      },
      {
        "tag": "我行我素",
        "hp": 15
      }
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
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        21,
        63,
        102,
        256,
        288,
        320,
        416
      ],
      "spa": [
        8,
        28,
        46,
        123,
        139,
        155,
        203
      ],
      "spd": [
        12,
        52,
        91,
        245,
        277,
        309,
        405
      ],
      "spe": [
        6,
        42,
        75,
        207,
        235,
        263,
        347
      ]
    },
    "moves": [
      {
        "id": 127,
        "name": "攀瀑",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "water",
        "cat": "phys",
        "power": 45,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
          }
        ]
      },
      {
        "id": 19002,
        "name": "好傷藥",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的６０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 60
          }
        ]
      },
      {
        "id": 6169,
        "name": "上菜・宴",
        "desc": "【開放條件】自己沒有陷入危機時【封印條件】自己陷入危機時當我方全體拍組的能力處於提高狀態時，還會再讓該能力提高的幅度變成２倍。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。首次使出此招式攻擊成功時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）",
        "group": "buddy",
        "type": "dragon",
        "cat": "phys",
        "power": 280,
        "acc": 100,
        "gauge": 0,
        "uses": 1,
        "target": "opp1",
        "requires": { "k": "not", "of": "pinch" },
        "requiresLabel": "自己沒有陷入危機時",
        "onUse": [
          {
            "op": "doubleStages",
            "who": "allies"
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "phys",
            "who": "allies"
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "spec",
            "who": "allies"
          }
        ],
        "onFirstHit": [
          {
            "op": "zone",
            "type": "dragon",
            "ex": false
          }
        ],
        "notes": "開放和封印條件以 requires 表示：使出的當下檢查自己的 HP。「當我方全體拍組的能力處於提高狀態時，還會再讓該能力提高的幅度變成２倍」用 doubleStages 表示，在這一招的傷害之後才加倍：攻擊、防禦、特攻、特防、速度、命中率、閃避率（最多 +6）和擊中要害率（最多 +3）。擊中要害率也算：使用者在遊戲裡看過 +1 變成 +2（2026-12-24），和吉尼亞「我將注入能量～」相同。"
      },
      {
        "id": 11602,
        "name": "展現大傢伙的光輝！",
        "desc": "將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）我方發動拍組招式所需的行動數會減少１次。讓我方變成附帶回復狀態。讓我方變成下次傷害防禦狀態。",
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
            "op": "zone",
            "type": "dragon",
            "ex": false
          },
          {
            "op": "syncCd",
            "n": -1
          }
        ]
      }
    ],
    "sync": {
      "id": 201502,
      "name": "憶起金黃搏鬥之太晶爆發",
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
        "id": 33011501,
        "name": "首次上場時拍組龍太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為龍屬性。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "tera"
              }
            ]
          }
        ]
      },
      {
        "id": 18126702,
        "name": "首次上場時防禦特防↑Ｇ２",
        "desc": "首次上場時，會提高我方全體拍組的防禦和特防２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "def",
                "n": 2,
                "chance": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 2,
                "chance": 1
              }
            ]
          }
        ]
      },
      {
        "id": 18022701,
        "name": "龍之領域時全種類↓無效Ｇ",
        "desc": "當領域為龍之領域時，我方全體拍組所有的能力都不會降低。",
        "teamStatImmune": ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"],
        "immuneIf": { "k": "zone", "type": "dragon" }
      },
      {
        "id": 99037601,
        "name": "畢生難忘的搏鬥",
        "desc": "自己的能力提高得越多，受到招式攻擊時的傷害就減輕得越多。",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1016040000,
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
        "cell": 1016040001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1016040002,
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
        "cell": 1016040003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1016040004,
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
        "cell": 1016040005,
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
        "cell": 1016040006,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1016040007,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1016040008,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1016040009,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1016040010,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 127,
        "value": 4,
        "name": "攀瀑：威力+4"
      },
      {
        "cell": 1016040011,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "moveId": 127,
        "kind": "passive",
        "name": "攀瀑：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 127,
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
        "cell": 1016040012,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 127,
        "value": 4,
        "name": "攀瀑：威力+4"
      },
      {
        "cell": 1016040013,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "moveId": 19002,
        "kind": "passive",
        "name": "好傷藥：招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19002,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19002,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1016040014,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "moveId": 127,
        "kind": "passive",
        "name": "攀瀑：妨害機率提升２",
        "effect": {
          "statusChanceMultiplier": 3,
          "statusFamily": "interference",
          "notes": "妨害機率提升２：依官方效果資料 22010202，成功率變成 3 倍（攀瀑的畏縮 20% 變 60%）。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1016040015,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1016040016,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "無傷上場時挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      },
      {
        "cell": 1016040017,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 0,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1016040018,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1016040019,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1016040020,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6169,
        "value": 3,
        "name": "上菜・宴：威力+3"
      },
      {
        "cell": 1016040021,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6169,
        "value": 3,
        "name": "上菜・宴：威力+3"
      },
      {
        "cell": 1016040022,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "moveId": 6169,
        "kind": "passive",
        "name": "上菜・宴：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6169,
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
        "cell": 1016040023,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為龍之領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1016040024,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式後賦予物理／特殊增強(２)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "phys",
                  "who": "allies"
                },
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
        "encoded": true,
        "desc": "使出拍組招式後，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1016040025,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "龍之領域時間延長３",
        "effect": {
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
        "cell": 1016040026,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1016040027,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1016040028,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1016040029,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "灼傷無效",
        "effect": {
          "immune": [
            "burn"
          ]
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1016040030,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4049,
        "value": 4,
        "name": "太晶爆發・青金：威力+4"
      },
      {
        "cell": 1016040031,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "moveId": 4049,
        "kind": "passive",
        "name": "太晶爆發・青金：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4049,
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
        "cell": 1016040032,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4049,
        "value": 4,
        "name": "太晶爆發・青金：威力+4"
      },
      {
        "cell": 1016040033,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "dragon"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1016040034,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依能力升幅威力↑Ｇ",
        "effect": {
          "power": [{ "scope": "move", "perTotalStage": 0.01, "includeCrit": true, "cap": 0.3, "who": "allies" }],
          "notes": "每階 +1%、上限 +30%：依官方效果資料 13085001（所有能力階數加總 × 1%；PoMaTools 相同）。擊中要害率也算：13085001 和 13015701、16012401 一樣是看自己的全部能力，PoMaTools 和 PasioNavi 也都算。看這個被動持有者自己提升的能力階數（降低的不算），加成給我方全體的寶可夢招式。"
        },
        "encoded": true,
        "desc": "自己的能力提高得越多，我方全體拍組的招式的威力就提高得越多。（威力最多可提升３０％）"
      },
      {
        "cell": 1016040035,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時妨害狀態無效",
        "effect": {
          "immune": ["flinch", "confusion", "trap"],
          "immuneIf": { "k": "zone", "type": "dragon" }
        },
        "encoded": true,
        "desc": "當領域為龍之領域時，不會陷入畏縮、混亂或束縛狀態。"
      },
      {
        "cell": 1016040036,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "龍之領域時擊中要害無效Ｇ",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為龍之領域時，對手的攻擊不會擊中我方全體拍組的要害。"
      },
      {
        "cell": 1016040037,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1016040038,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1016040039,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 127,
        "value": 4,
        "name": "攀瀑：威力+4"
      },
      {
        "cell": 1016040040,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6169,
        "value": 3,
        "name": "上菜・宴：威力+3"
      },
      {
        "cell": 1016040041,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4049,
        "value": 4,
        "name": "太晶爆發・青金：威力+4"
      },
      {
        "cell": 1016040042,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10,
        "name": "特防+10"
      },
      {
        "cell": 1016040043,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "龍之領域時攻擊招式威力↓２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為龍之領域時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1016040044,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時防禦特防↑Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 2,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 2,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高我方全體拍組的防禦和特防２階段。"
      },
      {
        "cell": 1016040045,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次上場時７種能力↑１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "def",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spa",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spd",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "acc",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率１階段。"
      },
      {
        "cell": 1016040046,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 201502,
        "value": 25,
        "name": "憶起金黃搏鬥之太晶爆發：威力+25"
      },
      {
        "cell": 1016040047,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 201502,
        "value": 25,
        "name": "憶起金黃搏鬥之太晶爆發：威力+25"
      },
      {
        "cell": 1016040048,
        "energy": 4,
        "orbs": 48,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 40,
        "name": "HP+40"
      },
      {
        "cell": 1016040049,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次危機時ＨＰ回復４",
        "effect": {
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
        "cell": 1016040050,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次上場時７種能力↑Ｇ１",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "acc",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率１階段。"
      },
      {
        "cell": 1016040051,
        "energy": 4,
        "orbs": 48,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 20,
        "name": "防禦+20"
      },
      {
        "cell": 1016040052,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "首次上場時拍組招式增強Ｇ５",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "upNext",
                  "who": "allies",
                  "cat": "sync",
                  "n": 5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強５階段。"
      },
      {
        "cell": 1016040053,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後計數加速２",
        "effect": {
          "triggers": [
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
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少２次。"
      }
    ],
    "luckyExclusive": [
      {
        "id": 11013909,
        "name": "攻擊時ＨＰ回復９",
        "desc": "使出招式攻擊成功時，會回復自己的ＨＰ。",
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。",
        "key": "arcLucky11013909"
      },
      {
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。",
        "key": "arcLucky11011109"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087201"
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
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。",
      "石盤 cellId 1016040048–1016040053 這 6 格取自遊戲 2.76（AbilityPanel 的時程 chara_8120_0108_FOREVER，2027-01-08 06:00 UTC 開放）。"
    ],
    "category": "seasonal",
    "teraMove": {
      "id": 4049,
      "name": "太晶爆發・青金",
      "desc": "攻擊必定會命中。發揮５次提高我方全體拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段的效果。首次使出此招式攻擊成功時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）",
      "group": "move",
      "type": "dragon",
      "cat": "phys",
      "power": 150,
      "acc": 0,
      "gauge": 1,
      "uses": 0,
      "target": "oppAll",
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "onHit": [
        {
          "op": "stat",
          "who": "allies",
          "randomStat": [
            "atk",
            "def",
            "spa",
            "spd",
            "spe",
            "acc",
            "eva"
          ],
          "n": 1,
          "times": 5
        }
      ],
      "onFirstHit": [
        {
          "op": "zone",
          "type": "dragon"
        }
      ],
      "notes": "「發揮５次提高我方全體拍組的…中的一種能力１階段」：每次都是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時 5 次全部算在各自的攻擊或特攻，沒有幫助時改算在其他會讓傷害變高的能力。"
    }
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
