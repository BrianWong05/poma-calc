/* 寇沙＆樹才怪 — 來源：brybry 2.75 遊戲資料表（trainerId 10337000000，初登場 v2.64.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10337000000",
    "releaseDate": "2026-01-16",
    "name": "寇沙＆樹才怪",
    "short": "寇沙",
    "mon": "樹才怪",
    "type": "grass",
    "weak": "flying",
    "role": "tech",
    "rarity": 5,
    "exRole": "sprint",
    "tags": [
      "草",
      "帕底亞",
      "道館館主",
      "表演家",
      "我行我素"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 24,
        "atk": 24,
        "type": "grass"
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "道館館主",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "表演家",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "我行我素",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        98,
        176,
        251,
        537,
        601,
        665,
        857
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
        19,
        43,
        64,
        152,
        172,
        192,
        252
      ],
      "spa": [
        10,
        44,
        74,
        195,
        223,
        251,
        335
      ],
      "spd": [
        17,
        38,
        56,
        133,
        149,
        165,
        213
      ],
      "spe": [
        12,
        51,
        87,
        230,
        262,
        294,
        390
      ]
    },
    "moves": [
      {
        "id": 157,
        "name": "岩崩",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 105,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ]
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
        "id": 6166,
        "name": "硬質木槌",
        "desc": "【開放條件】對手的場地上有屬性抵抗降低的寶可夢時【封印條件】對手的場地上變為沒有屬性抵抗降低的寶可夢時攻擊必定會命中。讓對手陷入物理招式爆擊狀態。提高我方全體拍組的下次物理招式威力增強３階段。",
        "group": "buddy",
        "type": "grass",
        "cat": "phys",
        "power": 280,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "opp1",
        "onUse": [
          {
            "op": "upNext",
            "n": 3,
            "cat": "phys",
            "who": "allies"
          }
        ],
        "requires": {
          "k": "enemyRebuff"
        },
        "requiresLabel": "需要敵方屬性抵抗降低",
        "onHit": [
          {
            "op": "break",
            "who": "hitTargets",
            "cat": "phys"
          }
        ]
      },
      {
        "id": 13370,
        "name": "塑造，開始！！",
        "desc": "提高自己的攻擊４階段。提高自己的命中率１階段。提高自己的擊中要害率３階段。提高我方全體拍組的下次物理招式威力增強１階段。",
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
            "n": 4,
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
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "allies"
          }
        ]
      }
    ],
    "sync": {
      "id": 200502,
      "name": "由崇尚自然藝術家創作之太晶爆發",
      "desc": "當對手的屬性抵抗降低時，威力會提高。",
      "group": "sync",
      "type": "grass",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "targetRebuff"
          },
          "mult": 2,
          "label": "對手的屬性抵抗降低"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 29030901,
        "name": "帕底亞的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有帕底亞標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "paldeaRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "帕底亞",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ]
      },
      {
        "id": 33010501,
        "name": "首次上場時草屬性拍組太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為草屬性。",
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
        "id": 99037501,
        "name": "盡聽我意！",
        "desc": "首次使出拍組招式時，會降低對手全體拍組的草屬性抵抗１階段。首次使出拍組招式時，會降低對手全體拍組的岩石屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "type": "grass",
                "who": "opps",
                "n": -1
              },
              {
                "op": "rebuff",
                "type": "rock",
                "who": "opps",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 18126609,
        "name": "攻擊時同一能力↓２次９",
        "desc": "使出招式攻擊成功時會發揮下列效果２次。會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。（降低全體的相同能力。）",
        "triggers": [
          {
            "on": "afterAttackHit",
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
                "n": -1,
                "sameStat": true,
                "times": 2
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 99037401,
        "name": "我要開始上色了！",
        "desc": "首次使出草屬性的招式攻擊成功時，會將場地變成青草場地。首次使出草屬性的招式攻擊成功時，會降低對手的草屬性抵抗１階段。首次使出岩石屬性的招式攻擊成功時，會將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）首次使出岩石屬性的招式攻擊成功時，會降低對手的岩石屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "firstForTrigger": true,
            "moveId": 4048,
            "if": {
              "k": "cast",
              "moveId": 6166,
              "max": 0
            },
            "do": [
              {
                "op": "terrain",
                "type": "grass",
                "ex": false
              },
              {
                "op": "rebuff",
                "type": "grass",
                "who": "hitTargets",
                "n": -1
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "firstForTrigger": true,
            "moveId": 6166,
            "if": {
              "k": "cast",
              "moveId": 4048,
              "max": 0
            },
            "do": [
              {
                "op": "terrain",
                "type": "grass",
                "ex": false
              },
              {
                "op": "rebuff",
                "type": "grass",
                "who": "hitTargets",
                "n": -1
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "firstForTrigger": true,
            "moveId": 157,
            "do": [
              {
                "op": "zone",
                "type": "rock",
                "ex": false
              },
              {
                "op": "rebuff",
                "type": "rock",
                "who": "hitTargets",
                "n": -1
              }
            ]
          }
        ],
        "notes": "草屬性招式為「太晶爆發・翠銅」和「硬質木槌」，先命中的那一招觸發。"
      }
    ],
    "saPassive": {
      "id": 32021401,
      "name": "崇尚自然藝術家",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。當攻擊對象的屬性抵抗降低時，會提高我方全體拍組的拍組招式的威力。首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。",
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
              "op": "restoreUse",
              "moveId": 6166,
              "n": 1
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "sync",
          "who": "allies",
          "value": 0.3,
          "cond": "targetRebuff"
        }
      ]
    },
    "grid": [
      tile(1033700000, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1033700001, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1033700002, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1033700003, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1033700004, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1033700005, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1033700006, 0, -2, 9, 108, {
        moveLevel: 2, kind: "passive", name: "岩石領域時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "zone", type: "rock" } }] }, encoded: true,
        desc: "當領域為岩石領域時，招式計量槽會累積得較快。"
      }),
      tile(1033700007, 0, -4, 10, 120, {
        moveLevel: 4, kind: "passive", name: "對手抵抗↓時威力提升Ｇ３",
        effect: { power: [{ scope: "move", value: 0.3, cond: { k: "targetRebuff" }, who: "allies" }] }, encoded: true,
        desc: "當攻擊對象的屬性抵抗降低時，會提高我方全體拍組的招式的威力。"
      }),
      tile(1033700008, 0, -5, 10, 120, {
        moveLevel: 5, kind: "passive", name: "我方引發天氣／場地／領域時賦予物理增強(１)Ｇ９",
        effect: {
          triggers: [
            { on: "teamSetWeather", do: [{ op: "upNext", n: 1, cat: "phys", who: "allies" }] },
            { on: "teamSetTerrain", do: [{ op: "upNext", n: 1, cat: "phys", who: "allies" }] },
            { on: "teamSetZone", do: [{ op: "upNext", n: 1, cat: "phys", who: "allies" }] }
          ]
        },
        encoded: true,
        desc: "當我方使天氣、場地或領域生效時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      }),
      tile(1033700009, 0, 2, 9, 108, {
        moveLevel: 2, kind: "passive", name: "青草場地時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "terrain", type: "grass" } }] }, encoded: true,
        desc: "當場地為青草場地時，招式計量槽會累積得較快。"
      }),
      tile(1033700010, -1, 4, 10, 120, {
        moveLevel: 4, kind: "passive", name: "天氣場地領域變化時拍組招式↑Ｇ３",
        effect: { power: [{ scope: "sync", value: 0.3, cond: { k: "anyField" }, who: "allies" }] }, encoded: true,
        desc: "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。"
      }),
      tile(1033700011, 1, 3, 10, 120, {
        moveLevel: 5, kind: "passive", name: "青草場地＆岩石領域時間延長３",
        effect: { extends: [{ field: "terrain", key: "grass", sec: 30 }, { field: "zone", key: "rock", sec: 30 }] },
        encoded: true,
        desc: "場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。領域變成岩石領域的瞬間在場上時，會延長岩石領域的持續時間。"
      }),
      tile(1033700012, 1, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1033700013, 2, -3, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1033700014, 1, -3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1033700015, 3, -4, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1033700016, 2, -4, 3, 36, { moveLevel: 1, kind: "power", moveId: 157, value: 3, name: "岩崩：威力+3" }),
      tile(1033700017, 1, -4, 7, 84, {
        moveLevel: 2, moveId: 157, kind: "passive", name: "岩崩：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 157, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1033700018, 3, -5, 3, 36, { moveLevel: 1, kind: "power", moveId: 157, value: 3, name: "岩崩：威力+3" }),
      tile(1033700019, 2, -5, 9, 108, {
        moveLevel: 2, moveId: 157, kind: "passive", name: "岩崩：妨害機率提升１",
        effect: { moveId: 157, statusChanceMultiplier: 2, statusFamily: "interference", notes: "依官方效果資料 22010201，成功率變成 2 倍。" },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1033700020, 1, -5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "岩石領域時攻擊時攻擊２↓９",
        effect: {
          triggers: [
            {
              on: "afterAttackHit", if: { k: "zone", type: "rock" },
              do: [{ op: "stat", who: "hitTargets", stat: "atk", n: -2, chance: 1 }]
            }
          ]
        },
        encoded: true, desc: "當領域為岩石領域且使出招式攻擊成功時，會降低對手的攻擊２階段。"
      }),
      tile(1033700021, 3, -6, 9, 108, {
        moveLevel: 2, moveId: 157, kind: "passive", name: "岩崩：效果絕佳時威力提升９",
        effect: { power: [{ scope: "move", value: 0.9, cond: "superEffective", moveId: 157 }] }, encoded: true,
        desc: "當效果絕佳時，會提高該招式的威力。"
      }),
      tile(1033700022, 2, -6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後變成岩石領域",
        effect: { triggers: [{ on: "afterSync", first: true, do: [{ op: "zone", type: "rock", ex: false }] }] },
        encoded: true,
        desc: "首次使出拍組招式時，會將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）"
      }),
      tile(1033700023, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1033700024, -3, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1033700025, -2, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6166, value: 3, name: "硬質木槌：威力+3" }),
      tile(1033700026, -3, 3, 7, 84, {
        moveLevel: 2, moveId: 6166, kind: "passive", name: "硬質木槌：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6166, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1033700027, -1, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6166, value: 3, name: "硬質木槌：威力+3" }),
      tile(1033700028, -2, 3, 7, 84, {
        moveLevel: 2, moveId: 13370, kind: "passive", name: "塑造，開始！！：招式後招式次數回復３",
        effect: { triggers: [{ on: "afterTrainer", moveId: 13370, do: [{ op: "restoreUse", moveId: 13370, n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1033700029, -3, 4, 8, 96, {
        moveLevel: 2, kind: "passive", name: "攻擊時賦予混亂４",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "status", who: "hitTargets", kind: "confusion", chance: 0.5 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      }),
      tile(1033700030, -1, 3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依對手防禦降幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "def", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1], target: "enemy" }] },
        encoded: true, desc: "對手的防禦降低得越多，自己的拍組招式的威力就提高得越多。"
      }),
      tile(1033700031, -2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "對手妨害狀態時威力↑３",
        effect: { power: [{ scope: "move", value: 0.3, cond: "targetInterference" }] }, encoded: true,
        desc: "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。"
      }),
      tile(1033700032, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1033700033, 3, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1033700034, 2, 0, 3, 36, { moveLevel: 1, kind: "power", moveId: 4048, value: 4, name: "太晶爆發・翠銅：威力+4" }),
      tile(1033700035, 1, 1, 3, 36, { moveLevel: 1, kind: "power", moveId: 4048, value: 4, name: "太晶爆發・翠銅：威力+4" }),
      tile(1033700036, 3, 0, 3, 36, { moveLevel: 2, kind: "power", moveId: 4048, value: 4, name: "太晶爆發・翠銅：威力+4" }),
      tile(1033700037, 2, 1, 7, 84, {
        moveLevel: 2, moveId: 4048, kind: "passive", name: "太晶爆發・翠銅：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 4048, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1033700038, 1, 2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "青草場地時攻擊時防禦２↓９",
        effect: {
          triggers: [
            {
              on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "def", n: -2, chance: 1 }],
              if: { k: "terrain", type: "grass" }
            }
          ]
        },
        encoded: true, desc: "當場地為青草場地且使出招式攻擊成功時，會降低對手的防禦２階段。"
      }),
      tile(1033700039, 3, 1, 8, 96, {
        moveLevel: 2, kind: "passive", name: "青草場地時ＨＰ回復１", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當場地為青草場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1033700040, 2, 2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後變成青草場地",
        effect: { triggers: [{ on: "afterSync", first: true, do: [{ op: "terrain", type: "grass", ex: false }] }] },
        encoded: true, desc: "首次使出拍組招式時，會將場地變成青草場地。"
      }),
      tile(1033700041, -1, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1033700042, -2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1033700043, -1, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1033700044, -3, -1, 5, 60, { moveLevel: 1, kind: "passive", name: "命中率下降無效", effect: { statImmune: ["acc"] }, encoded: true, desc: "命中率不會降低。" }),
      tile(1033700045, -2, -2, 5, 60, { moveLevel: 1, kind: "accuracy", moveId: 157, value: 10, name: "岩崩：命中率+10" }),
      tile(1033700046, -3, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 157, value: 3, name: "岩崩：威力+3" }),
      tile(1033700047, -1, -3, 3, 36, { moveLevel: 2, kind: "power", moveId: 6166, value: 3, name: "硬質木槌：威力+3" }),
      tile(1033700048, -2, -3, 10, 120, {
        moveLevel: 2, moveId: 19000, kind: "passive", name: "傷藥：ＨＰ回復招式回復量增加１", effect: { notes: "此效果尚未模擬。" },
        encoded: false, desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1033700049, -3, -3, 4, 48, { moveLevel: 2, kind: "stat", stat: "atk", value: 10, name: "攻擊+10" }),
      tile(1033700050, -1, -4, 7, 84, {
        moveLevel: 3, moveId: 19000, kind: "passive", name: "傷藥：招式後招式次數回復３",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1033700051, -2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次訓練家招式後計數加速２",
        effect: { triggers: [{ on: "afterTrainer", firstForTrigger: true, do: [{ op: "syncCd", n: -2 }] }] },
        encoded: true, desc: "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少２次。"
      }),
      tile(1033700052, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 200502, value: 25, name: "由崇尚自然藝術家創作之太晶爆發：威力+25" }),
      tile(1033700053, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 200502, value: 25, name: "由崇尚自然藝術家創作之太晶爆發：威力+25" })
    ],
    "luckyExclusive": [
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "key": "arcLucky16010305",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 5,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17085605"
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "pokefairEx",
    "teraMove": {
      "id": 4048,
      "name": "太晶爆發・翠銅",
      "desc": "攻擊必定會命中。除了特定情況之外，只要攻擊命中就必定會擊中要害。降低對手的防禦１階段。即使對象為複數，招式的威力也不會降低。",
      "group": "move",
      "type": "grass",
      "cat": "phys",
      "power": 140,
      "acc": 0,
      "gauge": 2,
      "uses": 0,
      "target": "oppAll",
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "alwaysCrit": true,
      "noSpread": true,
      "onHit": [
        {
          "op": "stat",
          "who": "hitTargets",
          "stat": "def",
          "n": -1,
          "chance": 1
        }
      ]
    }
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
