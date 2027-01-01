/* 沙儷＆卡蒂狗（洗翠的樣子） — 來源：brybry 遊戲資料表（trainerId 10338000000，初登場 v2.61.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10338000000",
    "releaseDate": "2025-10-04",
    "name": "沙儷＆卡蒂狗（洗翠的樣子）",
    "short": "沙儷",
    "mon": "卡蒂狗（洗翠的樣子）",
    "type": "rock",
    "weak": "water",
    "role": "field",
    "exRole": "sprint",
    "rarity": 5,
    "category": "pokefairEx",
    "tags": [
      "岩石",
      "帕底亞",
      "表演家",
      "大姐姐"
    ],
    "themeSkills": [
      {
        "tag": "岩石",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "表演家",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "大姐姐",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        112,
        187,
        259,
        545,
        605,
        665,
        845
      ],
      "atk": [
        14,
        67,
        118,
        316,
        360,
        404,
        536
      ],
      "def": [
        8,
        34,
        58,
        157,
        177,
        197,
        257
      ],
      "spa": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spd": [
        9,
        35,
        59,
        158,
        178,
        198,
        258
      ],
      "spe": [
        12,
        52,
        91,
        245,
        277,
        309,
        405
      ]
    },
    "moves": [
      {
        "id": 457,
        "name": "雙刃頭錘",
        "desc": "給予對手傷害後自己也會受到１／３的傷害。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 188,
        "acc": 80,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "反衝傷害尚未模擬。"
      },
      {
        "id": 446,
        "name": "隱形岩",
        "desc": "讓對手場地變成岩石傷害場地。 （岩石傷害場地：此狀態會讓拍組在每次行動時受到岩石屬性的傷害。）",
        "group": "move",
        "type": "rock",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "oppField",
        "onUse": [
          {
            "op": "hazard",
            "type": "rock"
          }
        ],
        "notes": "岩石傷害場地的持續傷害與持續時間尚未模擬，設定後視為一直存在。"
      },
      {
        "id": 6152,
        "name": "沙礫之岩崩",
        "desc": "【開放條件】對手場地變成岩石傷害場地時【封印條件】對手場地的岩石傷害場地被解除時降低對手的防禦２階段。讓對手陷入畏縮狀態。即使對象為複數，招式的威力也不會降低。首次使出此招式攻擊成功時，會將領域變成ＥＸ岩石領域。（ＥＸ岩石領域會提高岩石屬性的攻擊的威力。）",
        "group": "buddy",
        "type": "rock",
        "cat": "phys",
        "power": 350,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2,
            "chance": 1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 1
          }
        ],
        "requires": {
          "k": "hazard",
          "type": "rock"
        },
        "requiresLabel": "對手場地要是岩石傷害場地",
        "onFirstHit": [
          {
            "op": "zone",
            "type": "rock",
            "ex": true
          }
        ]
      },
      {
        "id": 13380,
        "name": "給我一個夠讚的表情！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。讓我方變成下次效果絕佳威力提升狀態。讓我方變成挺住狀態。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "seNext",
            "who": "allyTarget"
          }
        ],
        "notes": "挺住狀態尚未模擬。"
      }
    ],
    "sync": {
      "id": 116800,
      "name": "喜歡玩相機的旅人之岩崩",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "rock",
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
        "id": 99033701,
        "name": "按下快門的好機會！",
        "desc": "當自己首次將對手場地變成岩石傷害場地時，會提高自己的攻擊６階段。當自己首次將對手場地變成岩石傷害場地時，會提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 446,
            "firstForTrigger": true,
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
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
        ],
        "notes": "資料表的時機是自己使場地效果生效時；能讓對手場地變成岩石傷害場地的只有隱形岩（446），所以綁在它上面。"
      },
      {
        "id": 99033801,
        "name": "就這樣繼續保持……！",
        "desc": "當對手場地為岩石傷害場地且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力２階段。當對手場地為岩石傷害場地且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "hazard",
              "type": "rock"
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
              },
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 13030701,
        "name": "必中化＆反衝傷害無效",
        "desc": "招式必定會命中。當使出的招式有反衝效果時，不會受到反衝對自己所造成的傷害。",
        "sureHit": true,
        "notCounted": "不會受到反衝傷害：不計算反衝傷害。"
      }
    ],
    "saPassive": {
      "id": 32021001,
      "name": "喜歡玩相機的旅人",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。當對手場地為岩石傷害場地時，會提高我方全體拍組的拍組招式的威力。領域變成岩石領域的瞬間在場上時，會延長岩石領域的持續時間。",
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
      ],
      "power": [
        {
          "scope": "sync",
          "who": "allies",
          "value": 0.3,
          "cond": {
            "k": "hazard",
            "type": "rock"
          }
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "rock",
          "sec": 30
        }
      ]
    },
    "grid": [
      tile(1033800000, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1033800001, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1033800002, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1033800003, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1033800004, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1033800005, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1033800006, 0, 2, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除妨害狀態", effect: { cureFirst: "interference" }, encoded: true,
        desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1033800007, 0, 4, 10, 120, {
        moveLevel: 4, kind: "passive", name: "對手岩石傷害場地時威力↑Ｇ２",
        effect: { power: [{ scope: "move", value: 0.2, cond: { k: "hazard", type: "rock" }, who: "allies" }] },
        encoded: true, desc: "當對手場地為岩石傷害場地時，會提高我方全體拍組的招式的威力。"
      }),
      tile(1033800008, 0, 5, 10, 120, {
        moveLevel: 5, kind: "passive", name: "首次拍組招式後同步招式回復１", effect: { restoreFirstBuddy: true }, encoded: true,
        desc: "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。"
      }),
      tile(1033800009, 0, -2, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除異常狀態", effect: { cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1033800010, -1, -3, 10, 120, {
        moveLevel: 4, moveId: 457, kind: "passive", name: "雙刃頭錘：攻擊時賦予畏縮４",
        effect: {
          triggers: [{ on: "afterAttackHit", moveId: 457, do: [{ op: "status", who: "hitTargets", kind: "flinch", chance: 0.5 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會讓對手陷入畏縮狀態。"
      }),
      tile(1033800011, 1, -4, 10, 120, {
        moveLevel: 5, moveId: 446, kind: "passive", name: "隱形岩：招式後賦予物理增強(２)Ｇ９",
        effect: {
          triggers: [{ on: "afterMove", requireHit: true, moveId: 446, do: [{ op: "upNext", n: 2, cat: "phys", who: "allies" }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的下次物理招式威力增強２階段。"
      }),
      tile(1033800012, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1033800013, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1033800014, 2, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 457, value: 4, name: "雙刃頭錘：威力+4" }),
      tile(1033800015, 1, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 457, value: 4, name: "雙刃頭錘：威力+4" }),
      tile(1033800016, 1, -3, 3, 36, { moveLevel: 2, kind: "power", moveId: 457, value: 4, name: "雙刃頭錘：威力+4" }),
      tile(1033800017, 2, -3, 7, 84, {
        moveLevel: 2, moveId: 457, kind: "passive", name: "雙刃頭錘：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 457, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1033800018, 3, -3, 7, 84, {
        moveLevel: 2, kind: "passive", name: "攻擊時速度下降９",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "spe", n: -1, chance: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的速度１階段。"
      }),
      tile(1033800019, 2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次上場時攻擊特攻↓Ｇ２",
        effect: {
          triggers: [
            {
              on: "battleStart",
              do: [{ op: "stat", who: "opps", stat: "atk", n: -2 }, { op: "stat", who: "opps", stat: "spa", n: -2 }]
            }
          ]
        },
        encoded: true, desc: "首次上場時，會降低對手全體拍組的攻擊和特攻２階段。"
      }),
      tile(1033800020, 3, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "對手岩石傷害場地時威力提升３",
        effect: { power: [{ scope: "move", value: 0.3, cond: { k: "hazard", type: "rock" } }] }, encoded: true,
        desc: "當對手場地為岩石傷害場地時，會提高招式的威力。"
      }),
      tile(1033800021, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1033800022, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1033800023, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1033800024, -3, 4, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1033800025, -2, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6152, value: 3, name: "沙礫之岩崩：威力+3" }),
      tile(1033800026, -1, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6152, value: 3, name: "沙礫之岩崩：威力+3" }),
      tile(1033800027, -3, 5, 7, 84, {
        moveLevel: 2, moveId: 6152, kind: "passive", name: "沙礫之岩崩：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6152, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1033800028, -2, 5, 4, 48, { moveLevel: 2, kind: "stat", stat: "atk", value: 10, name: "攻擊+10" }),
      tile(1033800029, -1, 5, 8, 96, {
        moveLevel: 2, kind: "passive", name: "岩石領域時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "zone", type: "rock" } }] }, encoded: true,
        desc: "當領域為岩石領域時，招式計量槽會累積得較快。"
      }),
      tile(1033800030, -3, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式瞄準要害１", effect: { critStage: [{ scope: "sync", n: 1 }] },
        encoded: true, desc: "使出拍組招式攻擊時，容易擊中要害。"
      }),
      tile(1033800031, -2, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依攻擊升幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "atk", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }] },
        encoded: true, desc: "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1033800032, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1033800033, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1033800034, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1033800035, 3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1033800036, 2, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6152, value: 3, name: "沙礫之岩崩：威力+3" }),
      tile(1033800037, 1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6152, value: 3, name: "沙礫之岩崩：威力+3" }),
      tile(1033800038, 3, 2, 3, 36, { moveLevel: 2, kind: "power", moveId: 6152, value: 3, name: "沙礫之岩崩：威力+3" }),
      tile(1033800039, 2, 3, 7, 84, {
        moveLevel: 2, kind: "passive", name: "首次上場時場地招式計量槽加速",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "gaugeAccelField" }] }] }, encoded: true,
        desc: "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1033800040, 1, 4, 7, 84, {
        moveLevel: 2, moveId: 13380, kind: "passive", name: "給我一個夠讚的表情！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 13380, do: [{ op: "restoreUse", moveId: 13380, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1033800041, 3, 3, 10, 120, {
        moveLevel: 3, moveId: 13380, kind: "passive", name: "給我一個夠讚的表情！：我方中招後賦予拍組招式增強(４)９",
        effect: { triggers: [{ on: "afterTrainer", moveId: 13380, do: [{ op: "upNext", n: 4, cat: "sync", who: "allyTarget" }] }] },
        encoded: true,
        desc: "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次拍組招式威力增強４階段。"
      }),
      tile(1033800042, 2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "寶可夢首次使出變化招式時計數加速１",
        effect: { triggers: [{ on: "afterMove", cat: "status", firstForTrigger: true, do: [{ op: "syncCd", n: -1 }] }] },
        encoded: true, desc: "在寶可夢首次使出變化招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1033800043, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1033800044, -3, 1, 5, 60, { moveLevel: 1, kind: "passive", name: "灼傷無效", effect: { immune: ["burn"] }, encoded: true, desc: "不會陷入灼傷狀態。" }),
      tile(1033800045, -2, 0, 3, 36, { moveLevel: 1, kind: "power", moveId: 457, value: 4, name: "雙刃頭錘：威力+4" }),
      tile(1033800046, -1, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 457, value: 4, name: "雙刃頭錘：威力+4" }),
      tile(1033800047, -3, 0, 4, 48, { moveLevel: 2, kind: "stat", stat: "spe", value: 10, name: "速度+10" }),
      tile(1033800048, -2, -1, 7, 84, {
        moveLevel: 2, moveId: 446, kind: "passive", name: "隱形岩：招式後附帶回復９", effect: { notes: "此效果尚未模擬。" },
        encoded: false, desc: "招式成功時，會讓自己變成附帶回復狀態。"
      }),
      tile(1033800049, -1, -2, 7, 84, {
        moveLevel: 2, moveId: 446, kind: "passive", name: "隱形岩：招式後招式次數回復２",
        effect: {
          triggers: [{ on: "afterMove", requireHit: true, moveId: 446, do: [{ op: "restoreUse", moveId: 446, n: 1, chance: 0.3 }] }]
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1033800050, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "對手岩石傷害場地時間延長３", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "對手場地變成岩石傷害場地的瞬間在場上時，會延長岩石傷害場地的持續時間。"
      }),
      tile(1033800051, -2, -2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "異常狀態妨害無效",
        effect: { immune: ["paralysis", "poison", "toxic", "burn", "sleep", "freeze", "flinch", "confusion", "trap"] },
        encoded: true, desc: "不會陷入異常狀態，或畏縮、混亂、束縛的狀態變化。"
      }),
      tile(1033800052, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 116800, value: 25, name: "喜歡玩相機的旅人之岩崩：威力+25" }),
      tile(1033800053, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 116800, value: 25, name: "喜歡玩相機的旅人之岩崩：威力+25" })
    ],
    "luckyExclusive": [
      {
        "id": 16017504,
        "name": "岩石領域時拍組招式威力提升４",
        "desc": "當領域為岩石領域時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "zone",
              "type": "rock"
            }
          }
        ],
        "key": "arcLucky16017504"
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
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "岩石傷害場地設定後視為一直存在，持續傷害未模擬。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
