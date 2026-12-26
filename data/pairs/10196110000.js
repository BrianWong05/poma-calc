/* 美極套裝弗拉達利（異裝）＆古玉魚 — 來源：brybry 2.75 遊戲資料表（trainerId 10196110000，初登場 v2.73.0） */
(function (root) {
  const PAIR = {
    "id": "10196110000",
    "releaseDate": "2026-10-02",
    "name": "美極套裝弗拉達利（異裝）＆古玉魚",
    "short": "美極套裝弗拉達利（異裝）",
    "mon": "古玉魚",
    "type": "fire",
    "weak": "ground",
    "role": "field",
    "rarity": 5,
    "exRole": "sprint",
    "tags": [
      "火",
      "卡洛斯",
      "邪惡組織",
      "美極套裝",
      "太陽眼鏡"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "卡洛斯",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "邪惡組織",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "美極套裝",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "太陽眼鏡",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        95,
        174,
        249,
        546,
        610,
        674,
        866
      ],
      "atk": [
        14,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "def": [
        8,
        31,
        52,
        140,
        156,
        172,
        220
      ],
      "spa": [
        20,
        78,
        132,
        352,
        400,
        448,
        592
      ],
      "spd": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spe": [
        16,
        55,
        91,
        234,
        266,
        298,
        394
      ]
    },
    "moves": [
      {
        "id": 83,
        "name": "火焰旋渦",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "fire",
        "cat": "spec",
        "power": 38,
        "acc": 85,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap",
            "chance": 1
          }
        ]
      },
      {
        "id": 241,
        "name": "大晴天",
        "desc": "會將天氣變成日照強烈的狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ]
      },
      {
        "id": 6234,
        "name": "火難之煉獄",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時攻擊必定會命中。降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力４階段。讓對手陷入灼傷狀態。即使對象為複數，招式的威力也不會降低。使出此招式攻擊且自己的「大晴天」的剩餘次數為１以上時，會減少該使用次數１次並發揮下列所有效果。會將天氣變成日照強烈的狀態。自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的下次拍組招式威力增強１０階段。",
        "group": "buddy",
        "type": "fire",
        "cat": "spec",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "randomStat": [
              "atk",
              "def",
              "spa",
              "spd",
              "spe",
              "acc",
              "eva"
            ],
            "n": -4
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 1
          },
          {
            "op": "spendUse",
            "moveId": 241,
            "effects": [
              {
                "op": "weather",
                "key": "sunny",
                "ex": false
              },
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "upNext",
                "n": 10,
                "cat": "sync",
                "who": "allies"
              }
            ]
          }
        ],
        "lockedUntilTeamSync": true,
        "notes": "「降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力４階段」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 11962,
        "name": "讓我看看可能性吧",
        "desc": "會將天氣變成日照強烈的狀態。讓我方變成下次必中要害狀態。讓我方變成下次效果絕佳威力提升狀態。提高我方的下次特殊招式威力增強３階段。",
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
            "op": "weather",
            "key": "sunny",
            "ex": false
          },
          {
            "op": "critNext",
            "who": "allyTarget"
          },
          {
            "op": "seNext",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "n": 3,
            "cat": "spec",
            "who": "allyTarget"
          }
        ]
      }
    ],
    "sync": {
      "id": 200202,
      "name": "信念是盼望世界沒有爭鬥之太晶爆發",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fire",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 29030601,
        "name": "卡洛斯的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有卡洛斯標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "kalosRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "卡洛斯",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ]
      },
      {
        "id": 33010201,
        "name": "首次上場時拍組火太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為火屬性。",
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
        "id": 99049401,
        "name": "被選上的人的資格",
        "desc": "首次上場時，將會發揮下列所有效果。讓我方場地變成招式計量槽加速狀態。提高自己的特攻６階段。提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "gaugeAccelField"
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 3
              }
            ]
          }
        ]
      },
      {
        "id": 99049501,
        "name": "熊熊燃燒的信念之火",
        "desc": "自己的下次拍組招式威力增強提高得越多，拍組招式的威力就提高得越多。",
        "power": [{ "scope": "sync", "perBoost": 0.2, "boost": "sync" }],
        "notes": "依官方效果資料 99049501：下次拍組招式威力增強每 1 階，拍組招式威力再 +20%，資料列到 10 階（perBoost，加算區）；下次拍組招式威力增強本身每階 +10% 另外照算。"
      },
      {
        "id": 99049301,
        "name": "聚集了嫉妒火焰的勾玉",
        "desc": "增加對手受到特殊招式、特殊拍組招式或特殊拍組極巨化招式攻擊時造成的傷害。拍組太晶化時，會降低對手全體拍組的特防４階段。",
        "triggers": [
          {
            "on": "onTera",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "spd",
                "n": -4
              }
            ]
          }
        ],
        "damageMultiplier": { "cat": "spec", "value": 1.2 },
        "notes": "「增加對手受到特殊招式、特殊拍組招式或特殊拍組極巨化招式攻擊時造成的傷害」：官方效果資料 13086501 是 +20%。PoMaTools（DamageMultiplier 0.2，套用全隊）和 PasioNavi 線上拍組資料（independent_damage_multiplier，all_allies，給予傷害，寶可夢／拍組／拍組極巨化招式 ×1.2）一致（2026-12-19 核對）：自己在場上時，我方全體的特殊攻擊傷害另外 ×1.2，不和威力加成相加。被動的特殊追加傷害也乘：PasioNavi 把追加傷害當寶可夢招式（p）算，所以也套上；沒有實機驗證。"
      }
    ],
    "saPassive": {
      "id": 32023101,
      "name": "願美麗的卡洛斯長盛不衰",
      "desc": "首次上場時，會讓我方場地變成卡洛斯鬥陣（特殊）。首次使出拍組招式時，會讓我方場地變成卡洛斯鬥陣（特殊）。我方場地變成卡洛斯鬥陣（特殊）的瞬間在場上時，會延長卡洛斯鬥陣（特殊）的持續時間。",
      "triggers": [
        {
          "on": "battleStart",
          "do": [
            {
              "op": "circle",
              "key": "kalos_spec",
              "name": "卡洛斯鬥陣（特殊）",
              "cat": "spec",
              "tag": "卡洛斯"
            }
          ]
        },
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "circle",
              "key": "kalos_spec",
              "name": "卡洛斯鬥陣（特殊）",
              "cat": "spec",
              "tag": "卡洛斯"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "circle",
          "key": "kalos_spec",
          "sec": 30
        }
      ]
    },
    "grid": [
      {
        "cell": 1019611000,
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
        "cell": 1019611001,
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
        "cell": 1019611002,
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
        "cell": 1019611003,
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
        "cell": 1019611004,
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
        "cell": 1019611005,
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
        "cell": 1019611006,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 2,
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
        "cell": 1019611007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "對手束縛時威力提升Ｇ２",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.2,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              },
              "who": "allies"
            }
          ]
        },
        "encoded": true,
        "desc": "當攻擊對象陷入束縛狀態時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1019611008,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -5,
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
      },
      {
        "cell": 1019611009,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "無傷上場時附帶回復",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1019611010,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 4,
        "kind": "passive",
        "name": "晴天時間延長３",
        "effect": {
          "extends": [
            {
              "field": "weather",
              "key": "sunny",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。"
      },
      {
        "cell": 1019611011,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 5,
        "moveId": 11962,
        "kind": "passive",
        "name": "讓我看看可能性吧：首次招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11962,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11962,
                  "n": 1,
                  "chance": 1
                }
              ],
              "firstForTrigger": true
            }
          ]
        },
        "encoded": true,
        "desc": "首次招式成功時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1019611012,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1019611013,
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
        "cell": 1019611014,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4059,
        "value": 2,
        "name": "太晶爆發・赤血：威力+2"
      },
      {
        "cell": 1019611015,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4059,
        "value": 2,
        "name": "太晶爆發・赤血：威力+2"
      },
      {
        "cell": 1019611016,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 4059,
        "value": 2,
        "name": "太晶爆發・赤血：威力+2"
      },
      {
        "cell": 1019611017,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "moveId": 4059,
        "kind": "passive",
        "name": "太晶爆發・赤血：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 4059,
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
        "cell": 1019611018,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1019611019,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "上場時特防下降Ｇ２",
        "effect": {
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "上場時，會降低對手全體拍組的特防２階段。"
      },
      {
        "cell": 1019611020,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手束縛時寶可夢招式及拍組招式↑３",
        "effect": {
          "power": [
            {
              "scope": "moveAndSync",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態時，會提高自己的招式和拍組招式的威力。"
      },
      {
        "cell": 1019611021,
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
        "cell": 1019611022,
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
        "cell": 1019611023,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1019611024,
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
        "cell": 1019611025,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6234,
        "value": 2,
        "name": "火難之煉獄：威力+2"
      },
      {
        "cell": 1019611026,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6234,
        "value": 2,
        "name": "火難之煉獄：威力+2"
      },
      {
        "cell": 1019611027,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6234,
        "value": 2,
        "name": "火難之煉獄：威力+2"
      },
      {
        "cell": 1019611028,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "moveId": 6234,
        "kind": "passive",
        "name": "火難之煉獄：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6234,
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
        "cell": 1019611029,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手束縛傷害增加２",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "增加對手受到的束縛傷害。"
      },
      {
        "cell": 1019611030,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊妨害狀態對手時下次不消耗計量槽９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "freeNext",
                  "who": "self"
                }
              ],
              "if": {
                "k": "targetInterference"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      },
      {
        "cell": 1019611031,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次ＨＰ減半時下次傷害防禦",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1019611032,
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
        "cell": 1019611033,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "accuracy",
        "moveId": 83,
        "value": 5,
        "name": "火焰旋渦：命中率+5"
      },
      {
        "cell": 1019611034,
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
        "cell": 1019611035,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1019611036,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6234,
        "value": 2,
        "name": "火難之煉獄：威力+2"
      },
      {
        "cell": 1019611037,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6234,
        "value": 2,
        "name": "火難之煉獄：威力+2"
      },
      {
        "cell": 1019611038,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1019611039,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 83,
        "kind": "passive",
        "name": "火焰旋渦：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 83,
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
        "cell": 1019611040,
        "energy": 5,
        "orbs": 60,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 83,
        "value": 10,
        "name": "火焰旋渦：命中率+10"
      },
      {
        "cell": 1019611041,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "拍組招式瞄準要害１",
        "effect": {
          "critStage": [
            {
              "scope": "sync",
              "n": 1
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1019611042,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1019611043,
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
        "cell": 1019611044,
        "energy": 5,
        "orbs": 60,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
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
        "cell": 1019611045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4059,
        "value": 2,
        "name": "太晶爆發・赤血：威力+2"
      },
      {
        "cell": 1019611046,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 4059,
        "value": 2,
        "name": "太晶爆發・赤血：威力+2"
      },
      {
        "cell": 1019611047,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 3,
        "z": 0,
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
        "cell": 1019611048,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 11962,
        "kind": "passive",
        "name": "讓我看看可能性吧：我方中招後賦予拍組招式增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11962,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "sync",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次拍組招式威力增強２階段。"
      },
      {
        "cell": 1019611049,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1019611050,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時攻擊下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1019611051,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時特攻下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1019611052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200202,
        "value": 25,
        "name": "信念是盼望世界沒有爭鬥之太晶爆發：威力+25"
      },
      {
        "cell": 1019611053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 200202,
        "value": 25,
        "name": "信念是盼望世界沒有爭鬥之太晶爆發：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16015004,
        "name": "對手束縛時拍組招式↑４",
        "desc": "當對手陷入束縛狀態時，會提高自己的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "targetStatusKind",
              "kind": "trap"
            }
          }
        ],
        "key": "arcLucky16015004"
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
      "道館模擬使用預設招式時間。"
    ],
    "category": "pokefairEx",
    "teraMove": {
      "id": 4059,
      "name": "太晶爆發・赤血",
      "desc": "降低對手的攻擊和特攻１階段。即使對象為複數，招式的威力也不會降低。",
      "group": "move",
      "type": "fire",
      "cat": "spec",
      "power": 150,
      "acc": 100,
      "gauge": 3,
      "uses": 0,
      "target": "oppAll",
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "noSpread": true,
      "onHit": [
        {
          "op": "stat",
          "who": "hitTargets",
          "stat": "atk",
          "n": -1,
          "chance": 1
        },
        {
          "op": "stat",
          "who": "hitTargets",
          "stat": "spa",
          "n": -1,
          "chance": 1
        }
      ]
    }
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
