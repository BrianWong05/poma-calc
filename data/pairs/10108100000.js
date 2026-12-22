/* 美極套裝北尚＆水晶燈火靈 — 來源：brybry 2.75 遊戲資料表（trainerId 10108100000，初登場 v2.50.0） */
(function (root) {
  const PAIR = {
    "id": "10108100000",
    "releaseDate": "2024-10-31",
    "name": "美極套裝北尚＆水晶燈火靈",
    "short": "美極套裝北尚",
    "mon": "水晶燈火靈",
    "type": "ghost",
    "weak": "ground",
    "role": "sprint",
    "rarity": 5,
    "exRole": "tech",
    "tags": [
      "幽靈",
      "合眾",
      "對戰設施的強者",
      "美極套裝",
      "組隊對戰"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "atk": 24,
        "type": "ghost",
        "spe": 24
      },
      {
        "tag": "合眾",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "對戰設施的強者",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "美極套裝",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "組隊對戰",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        98,
        175,
        247,
        533,
        597,
        661,
        853
      ],
      "atk": [
        12,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        15,
        38,
        59,
        136,
        152,
        168,
        216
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
        15,
        37,
        58,
        135,
        151,
        167,
        215
      ],
      "spe": [
        13,
        61,
        106,
        282,
        322,
        362,
        482
      ]
    },
    "moves": [
      {
        "id": 261,
        "name": "鬼火",
        "desc": "讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 1
          }
        ]
      },
      {
        "id": 109,
        "name": "奇異之光",
        "desc": "讓對手陷入混亂狀態。",
        "group": "move",
        "type": "ghost",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 1
          }
        ]
      },
      {
        "id": 6086,
        "name": "昇焰之禍不單行",
        "desc": "【開放條件】對手的場地上有陷入異常狀態，或畏縮、混亂、束縛的狀態變化的寶可夢時【封印條件】對手的場地上變為沒有陷入異常狀態，或畏縮、混亂、束縛的狀態變化的寶可夢時當對手陷入異常狀態，或畏縮、混亂、束縛的狀態變化時，威力會變成２倍。當對手陷入麻痺狀態時，會降低對手的防禦２階段。當對手陷入灼傷狀態時，會降低對手的特防２階段。當對手陷入畏縮狀態時，會降低對手的速度２階段。當對手陷入中毒或劇毒狀態時，會回復我方全體拍組的ＨＰ。當對手陷入束縛狀態時，會讓自己變成下次計量槽消耗０狀態。當對手陷入混亂狀態時，會提高自己的下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "ghost",
        "cat": "spec",
        "power": 80,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "requires": {
          "k": "or",
          "of": [
            "enemyStatus",
            {
              "k": "enemyStatus",
              "kind": "flinch"
            },
            {
              "k": "enemyStatus",
              "kind": "confusion"
            },
            {
              "k": "enemyStatus",
              "kind": "trap"
            }
          ]
        },
        "requiresLabel": "對手的場地上有陷入異常狀態，或畏縮、混亂、束縛的狀態變化的寶可夢時",
        "powerIf": [
          {
            "cond": {
              "k": "targetStatus"
            },
            "mult": 2,
            "label": "對手陷入異常或妨害狀態"
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2,
            "if": {
              "k": "targetStatusKind",
              "kind": "paralysis"
            }
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "if": {
              "k": "targetStatusKind",
              "kind": "burn"
            }
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -2,
            "if": {
              "k": "targetStatusKind",
              "kind": "flinch"
            }
          },
          {
            "op": "freeNext",
            "who": "self",
            "if": {
              "k": "targetStatusKind",
              "kind": "trap"
            }
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "self",
            "if": {
              "k": "targetStatusKind",
              "kind": "confusion"
            }
          }
        ],
        "notes": "開放條件「對手的場地上有陷入異常狀態，或畏縮、混亂、束縛的狀態變化的寶可夢時」、封印條件相反，以 requires: enemyStatus（異常狀態）加上畏縮、混亂、束縛表示。中毒或劇毒時回復我方全體拍組的ＨＰ只影響 HP，未編碼。"
      },
      {
        "id": 11081,
        "name": "要發車了！",
        "desc": "自己發動拍組招式所需的行動數會減少２次。提高我方全體拍組的速度４階段。提高我方全體拍組的閃避率２階段。",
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
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "eva",
            "n": 2,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 112400,
      "name": "抵達史上最棒的對戰之幽靈光線",
      "desc": "當對手陷入異常狀態時，威力會提高。",
      "group": "sync",
      "type": "ghost",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "targetAilment"
          },
          "mult": 2,
          "label": "對手陷入異常狀態"
        }
      ]
    },
    "max": {
      "id": 7018,
      "name": "極巨幽魂",
      "desc": "降低對手全體拍組的防禦２階段。",
      "group": "max",
      "type": "ghost",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "stat",
          "who": "opps",
          "stat": "def",
          "n": -2
        }
      ]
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
      }
    ],
    "passives": [
      {
        "id": 99019501,
        "name": "北上電車的發車廣播",
        "desc": "當對手陷入異常狀態且以對手為對象的拍組極巨化招式成功時，會讓自己發動拍組招式所需的行動數減少２次。當對手陷入畏縮、混亂或束縛狀態且以對手為對象的拍組極巨化招式成功時，會提高自己的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterMax",
            "moveId": 7018,
            "if": {
              "k": "targetAilment"
            },
            "do": [
              {
                "op": "syncCd",
                "n": -2
              }
            ]
          },
          {
            "on": "afterMax",
            "moveId": 7018,
            "if": {
              "k": "targetInterference"
            },
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "兩項都是「以對手為對象」：afterMax 加 moveId 7018（極巨幽魂），極巨防壁（7039）是對我方用的，不發動。"
      },
      {
        "id": 17049809,
        "name": "使出招式後賦予特殊增強(１)Ｇ９",
        "desc": "招式成功時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ]
      },
      {
        "id": 18117509,
        "name": "招式後特攻２擊中要害率１↑９",
        "desc": "招式成功時，將會發揮下列所有效果。提高自己的特攻２階段。提高自己的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 2
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32015601,
      "name": "朝勝利出發前進",
      "desc": "當對手陷入異常狀態時，會提高自己的拍組招式的威力。使出拍組極巨化招式後，會將領域變成妖怪領域。（妖怪領域會提高幽靈屬性的攻擊的威力。）領域變成妖怪領域的瞬間在場上時，會延長妖怪領域的持續時間。",
      "power": [
        {
          "scope": "sync",
          "value": 0.5,
          "cond": "targetAilment"
        }
      ],
      "triggers": [
        {
          "on": "afterMax",
          "do": [
            {
              "op": "zone",
              "type": "ghost",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "ghost",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：16015605 對手異常時拍組招式威力提升５（依官方效果資料，+50%；條件是攻擊對象陷入異常狀態）、19051201 拍組極巨化招式後變成妖怪領域、19029103 妖怪領域時間延長３（以 30 秒表示，等級 ３ × 10 秒）。"
    },
    "grid": [
      {
        "cell": 1010810000,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1010810001,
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
        "cell": 1010810002,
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
        "cell": 1010810003,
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
        "cell": 1010810004,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1010810005,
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
        "cell": 1010810006,
        "energy": 8,
        "orbs": 96,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "火屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到火屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1010810007,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": 4,
        "z": -4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "對手中拍組極巨化招式後賦予妨害狀態Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterMax",
              "moveId": 7018,
              "do": [
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "flinch"
                },
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "confusion"
                },
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "trap"
                }
              ]
            }
          ],
          "notes": "說明沒有寫機率，編成 100%：極巨幽魂（7018）後讓對手全體陷入畏縮、混亂和束縛；afterMax 加 moveId 7018，極巨防壁（7039）是對我方用的，不發動。"
        },
        "encoded": true,
        "desc": "當以對手為對象的拍組極巨化招式成功時，會讓對手全體拍組陷入畏縮、混亂和束縛狀態。"
      },
      {
        "cell": 1010810008,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 5,
        "kind": "passive",
        "name": "拍組招式擊中要害化",
        "effect": {
          "alwaysCritScope": "sync"
        },
        "encoded": true,
        "desc": "除了特定情況之外，拍組招式必定會擊中要害。"
      },
      {
        "cell": 1010810009,
        "energy": 7,
        "orbs": 84,
        "x": 0,
        "y": -2,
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
        "cell": 1010810010,
        "energy": 10,
        "orbs": 120,
        "x": 0,
        "y": -4,
        "z": 4,
        "moveLevel": 4,
        "kind": "passive",
        "name": "對手異常時威力提升Ｇ２",
        "effect": {
          "power": [{ "scope": "move", "value": 0.2, "cond": "targetAilment", "who": "allies" }]
        },
        "encoded": true,
        "desc": "當攻擊對象陷入異常狀態時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1010810011,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 5,
        "kind": "passive",
        "name": "拍組招式及拍組極巨化招式後賦予特殊增強(２)９",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "self"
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
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式或拍組極巨化招式後，會提高自己的下次特殊招式威力增強２階段。"
      },
      {
        "cell": 1010810012,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1010810013,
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
        "cell": 1010810014,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1010810015,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6086,
        "value": 4,
        "name": "昇焰之禍不單行 ：威力+4"
      },
      {
        "cell": 1010810016,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6086,
        "value": 4,
        "name": "昇焰之禍不單行 ：威力+4"
      },
      {
        "cell": 1010810017,
        "energy": 9,
        "orbs": 108,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊混亂中的對手時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當對手陷入混亂狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      },
      {
        "cell": 1010810018,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "混亂中的對手攻擊自身的機率↑５",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "增加對手因陷入混亂狀態而攻擊自身的機率。"
      },
      {
        "cell": 1010810019,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "對手妨害狀態時威力↑５",
        "effect": {
          "power": [{ "scope": "move", "value": 0.5, "cond": "targetInterference" }]
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。"
      },
      {
        "cell": 1010810020,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊妨害狀態對手時能力下降２階段９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetInterference"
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
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": -2
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。"
      },
      {
        "cell": 1010810021,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1010810022,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 1,
        "z": 2,
        "moveLevel": 1,
        "kind": "passive",
        "name": "一般屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到一般屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1010810023,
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
        "cell": 1010810024,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1010810025,
        "energy": 9,
        "orbs": 108,
        "x": -3,
        "y": 0,
        "z": 3,
        "moveLevel": 2,
        "moveId": 11081,
        "kind": "passive",
        "name": "要發車了！：招式後賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11081,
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
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1010810026,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 20,
        "name": "HP+20"
      },
      {
        "cell": 1010810027,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "拍組極巨化招式後下次效果絕佳威力↑",
        "effect": {
          "triggers": [
            {
              "on": "afterMax",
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
        "desc": "使出拍組極巨化招式後，會讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1010810028,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -1,
        "z": 4,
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
        "cell": 1010810029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "變化招式賦予妨害狀態Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 109,
              "if": {
                "k": "inflictedOnTarget",
                "kind": "confusion"
              },
              "do": [
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "confusion"
                }
              ]
            }
          ],
          "notes": "這組會讓對手陷入妨害狀態的變化招式只有奇異之光（109，100% 混亂），所以綁在奇異之光上。"
        },
        "encoded": true,
        "desc": "使出變化招式讓對手陷入畏縮、混亂或束縛狀態時，會讓對手全體拍組陷入相同的狀態變化。"
      },
      {
        "cell": 1010810030,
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
        "cell": 1010810031,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1010810032,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -4,
        "z": 1,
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
        "cell": 1010810033,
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
        "cell": 1010810034,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1010810035,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 1,
        "moveId": 109,
        "kind": "passive",
        "name": "奇異之光：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 109,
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
        "cell": 1010810036,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 2,
        "kind": "passive",
        "name": "對手混亂時拍組招式↑３",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "targetStatusKind",
                "kind": "confusion"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當對手陷入混亂狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1010810037,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 11081,
        "kind": "passive",
        "name": "要發車了！：招式後招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11081,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11081,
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
        "cell": 1010810038,
        "energy": 7,
        "orbs": 84,
        "x": 3,
        "y": -6,
        "z": 3,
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
        "cell": 1010810039,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": -5,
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
        "cell": 1010810040,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時賦予畏縮４",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "flinch",
                  "chance": 0.5
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。"
      },
      {
        "cell": 1010810041,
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
        "cell": 1010810042,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1010810043,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "格鬥屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到格鬥屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1010810044,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1010810045,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6086,
        "value": 4,
        "name": "昇焰之禍不單行 ：威力+4"
      },
      {
        "cell": 1010810046,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 5,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6086,
        "value": 4,
        "name": "昇焰之禍不單行 ：威力+4"
      },
      {
        "cell": 1010810047,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 4,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6086,
        "value": 4,
        "name": "昇焰之禍不單行 ：威力+4"
      },
      {
        "cell": 1010810048,
        "energy": 5,
        "orbs": 60,
        "x": -2,
        "y": 5,
        "z": -3,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 261,
        "value": 10,
        "name": "鬼火：命中率+10"
      },
      {
        "cell": 1010810049,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 6,
        "z": -3,
        "moveLevel": 2,
        "moveId": 261,
        "kind": "passive",
        "name": "鬼火：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 261,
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
        "cell": 1010810050,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": 5,
        "z": -4,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7018,
        "value": 100,
        "name": "極巨幽魂：威力+100"
      },
      {
        "cell": 1010810051,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 6,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "變化招式賦予異常狀態Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 261,
              "if": {
                "k": "inflictedOnTarget",
                "kind": "burn"
              },
              "do": [
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "burn"
                }
              ]
            }
          ],
          "notes": "這組會讓對手陷入異常狀態的變化招式只有鬼火（261，100% 灼傷），所以綁在鬼火上。"
        },
        "encoded": true,
        "desc": "使出變化招式讓對手陷入異常狀態時，會讓對手全體拍組陷入相同的異常狀態。"
      },
      {
        "cell": 1010810052,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112400,
        "value": 25,
        "name": "抵達史上最棒的對戰之幽靈光線：威力+25"
      },
      {
        "cell": 1010810053,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112400,
        "value": 25,
        "name": "抵達史上最棒的對戰之幽靈光線：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 12021501,
        "name": "寶可夢使出變化招式時招式計量槽增加１",
        "desc": "在寶可夢使出變化招式時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "道具和訓練家招式不算寶可夢的變化招式（它們只觸發 afterTrainer）。",
        "key": "arcLucky12021501"
      },
      {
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
        "key": "arcLucky15014501"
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
                "n": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ],
    "category": "pokefair"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
