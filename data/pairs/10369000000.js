/* 烏羽＆蜈蚣王 — 來源：brybry 遊戲資料表（trainerId 10369000000，2026-12-23 取得，v2.76.0 新增，首次推出 2026-12-31）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10369000000",
    "releaseDate": "2026-12-31",
    "name": "烏羽＆蜈蚣王",
    "short": "烏羽",
    "mon": "蜈蚣王",
    "type": "poison",
    "weak": "fire",
    "role": "field",
    "rarity": 5,
    "category": "pokefairEx",
    "exRole": "sprint",
    "tags": [
      "毒",
      "卡洛斯",
      "眼鏡"
    ],
    "themeSkills": [
      {"tag": "毒", "hp": 24, "spe": 24},
      {"tag": "卡洛斯", "hp": 7, "spe": 7},
      {"tag": "眼鏡", "hp": 8, "spe": 8}
    ],
    "stats": {
      "hp": [
        95,
        171,
        243,
        529,
        589,
        649,
        829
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
        40,
        64,
        152,
        172,
        192,
        252
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        14,
        38,
        59,
        147,
        167,
        187,
        247
      ],
      "spe": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 120,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "moves": [
      {
        "id": 398,
        "name": "毒擊",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "phys",
        "power": 92,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "poison",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 8215,
        "name": "卡洛斯的熱情",
        "desc": "提高我方全體拍組的下次物理招式威力增強１階段。讓我方場地變成卡洛斯鬥陣（物理）。卡洛斯鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 1
          },
          {
            "op": "circle",
            "key": "kalos_phys",
            "name": "卡洛斯鬥陣（物理）",
            "cat": "phys",
            "tag": "卡洛斯"
          }
        ]
      },
      {
        "id": 6257,
        "name": "劇毒垃圾射擊",
        "desc": "【開放條件】我方場地變成任一卡洛斯鬥陣時【封印條件】我方場地的所有卡洛斯鬥陣都被解除時攻擊必定會命中。降低對手的防禦３階段。讓對手陷入中毒狀態。即使對象為複數，招式的威力也不會降低。首次使出此招式攻擊成功時，會將領域變成ＥＸ劇毒領域。（ＥＸ劇毒領域會提高毒屬性的攻擊的威力。）",
        "group": "buddy",
        "type": "poison",
        "cat": "phys",
        "power": 350,
        "acc": 0,
        "gauge": 2,
        "uses": 3,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -3
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "poison"
          }
        ],
        "onFirstHit": [
          {
            "op": "zone",
            "type": "poison",
            "ex": true
          }
        ],
        "requires": {
          "k": "or",
          "of": [
            {
              "k": "circle",
              "key": "kalos_phys"
            },
            {
              "k": "circle",
              "key": "kalos_spec"
            },
            {
              "k": "circle",
              "key": "kalos_def"
            }
          ]
        },
        "requiresLabel": "我方場地變成任一卡洛斯鬥陣時"
      },
      {
        "id": 13690,
        "name": "我來幫忙！",
        "desc": "讓我方變成下次效果絕佳威力提升狀態。提高我方的下次物理招式威力增強２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "ally1",
        "onUse": [
          {
            "op": "seNext",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "who": "allyTarget",
            "cat": "phys",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 66000,
      "name": "守護密阿雷的鏽蝕組老大之垃圾射擊",
      "desc": "變成超級蜈蚣王直到對戰結束。",
      "group": "sync",
      "type": "poison",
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
      ]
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
        "id": 99053701,
        "name": "報答密阿雷",
        "desc": "我方場地變成卡洛斯鬥陣（物理）的瞬間在場上時，會延長卡洛斯鬥陣（物理）的持續時間。上場時，會提高自己的攻擊６階段。上場時，會提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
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
        "extends": [
          {
            "field": "circle",
            "key": "kalos_phys",
            "sec": 30
          }
        ],
        "notes": "PassiveSkillChild：18045906 上場時攻擊提升６、18041903 上場時擊中要害率提升３、19067603 卡洛斯鬥陣（物理）時間延長３（等級 3 → +30 秒）。說明寫「上場時」而不是「首次上場時」，所以超級進化後會再發揮一次。"
      },
      {
        "id": 99053801,
        "name": "笑著度過吧！",
        "desc": "當自己首次將我方場地變成卡洛斯鬥陣（物理）時，會讓發動拍組招式所需的行動數減少３次。",
        "triggers": [
          {
            "on": "selfSetCircle",
            "if": {
              "k": "setField",
              "key": "kalos_phys"
            },
            "firstForTrigger": true,
            "do": [
              {
                "op": "syncCd",
                "n": -3
              }
            ]
          }
        ]
      },
      {
        "id": 99053901,
        "name": "對戰的樂趣所在",
        "desc": "讓自己的「毒擊」的威力變成３倍。當使出「毒擊」時，會幫自己增加３條招式計量槽。",
        "power": [
          {
            "scope": "move",
            "moveId": 398,
            "value": 2
          }
        ],
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "moveId": 398,
            "do": [
              {
                "op": "gauge",
                "n": 3
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：13090001 毒擊威力３倍（和其他威力加成相加，+200%）、12023101 使出毒擊時計量槽↑３（說明沒寫「成功」，官方資料 PassiveSkillPiece 的 triggerOnFailure＝0，所以要命中才算）。"
      }
    ],
    "saPassive": {
      "id": 32023501,
      "name": "守護城市的無法無天之人",
      "desc": "當我方場地為任一鬥陣時，會提高我方全體拍組的拍組招式的威力。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。首次使出拍組招式時，會讓我方場地變成卡洛斯鬥陣（物理）。",
      "power": [
        {
          "scope": "sync",
          "who": "allies",
          "value": 0.2,
          "cond": "anyCircle"
        }
      ],
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            },
            {
              "op": "circle",
              "key": "kalos_phys",
              "name": "卡洛斯鬥陣（物理）",
              "cat": "phys",
              "tag": "卡洛斯"
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：16017302 鬥陣時拍組招式↑Ｇ２（我方全體拍組招式威力 +20%）、15010301 首次拍組招式後計數加速１、19074901 首次拍組招式後場地變成卡洛斯鬥陣（物理）。"
    },
    "grid": [
      tile(1036900000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1036900001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1036900002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1036900003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1036900004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1036900005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1036900006, 0, 2, 5, 60, {
        name: "攻擊下降無效", moveLevel: 2, kind: "passive", effect: { id: 18020101, statImmune: ["atk"] }, encoded: true,
        desc: "攻擊不會降低。"
      }),
      tile(1036900007, 0, 4, 10, 120, {
        name: "攻擊中毒中的對手時能力下降２階段９", moveLevel: 4, kind: "passive",
        effect: {
          id: 18106609,
          triggers: [
            {
              on: "afterAttackHit", hitTargetIf: { k: "targetStatusKind", kind: "poison" },
              do: [{ op: "stat", who: "hitTargets", randomStat: ["atk", "def", "spa", "spd", "spe", "acc", "eva"], n: -2 }]
            }
          ],
          notes: "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        encoded: true,
        desc: "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。"
      }),
      tile(1036900008, 0, 5, 10, 120, {
        name: "首次拍組招式後訓練家招式次數回復１", moveLevel: 5, kind: "passive",
        effect: {
          id: 16020601,
          triggers: [
            {
              on: "afterSync", first: true,
              do: [{ op: "restoreUse", moveId: 13690, n: 1 }, { op: "restoreUse", moveId: 8215, n: 1 }]
            }
          ]
        },
        encoded: true, desc: "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      }),
      tile(1036900009, 0, -2, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1036900010, -1, -3, 10, 120, {
        name: "我方引發鬥陣時賦予物理增強(１)Ｇ９", moveLevel: 4, kind: "passive",
        effect: { id: 17084809, triggers: [{ on: "teamSetCircle", do: [{ op: "upNext", who: "allies", cat: "phys", n: 1 }] }] },
        encoded: true,
        desc: "當我方將我方場地變成任一鬥陣時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      }),
      tile(1036900011, 1, -4, 10, 120, {
        name: "首次拍組招式後同步招式回復１", moveLevel: 5, kind: "passive", effect: { id: 13061101, restoreFirstBuddy: true },
        encoded: true, desc: "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。"
      }),
      tile(1036900012, -4, 2, 0, 5, { name: "守護密阿雷的鏽蝕組老大之垃圾射擊：威力+30", kind: "power", moveId: 66000, value: 30 }),
      tile(1036900013, -4, 3, 0, 5, { name: "守護密阿雷的鏽蝕組老大之垃圾射擊：威力+30", kind: "power", moveId: 66000, value: 30 }),
      tile(1036900014, -4, 4, 0, 5, { name: "守護密阿雷的鏽蝕組老大之垃圾射擊：威力+30", kind: "power", moveId: 66000, value: 30 }),
      tile(1036900015, 2, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1036900016, 3, -2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1036900017, 2, -2, 3, 36, { name: "毒擊：威力+3", kind: "power", moveId: 398, value: 3 }),
      tile(1036900018, 1, -2, 3, 36, { name: "毒擊：威力+3", kind: "power", moveId: 398, value: 3 }),
      tile(1036900019, 1, -3, 8, 96, {
        name: "鬥陣時ＨＰ回復１", moveLevel: 2, kind: "passive",
        effect: { id: 11014401, notes: "每次行動後回復自己的 HP：只影響我方 HP，未模擬。" }, encoded: false,
        desc: "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1036900020, 2, -3, 7, 84, {
        name: "毒擊：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 398,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 398, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1036900021, 3, -3, 3, 36, { name: "毒擊：威力+3", moveLevel: 2, kind: "power", moveId: 398, value: 3 }),
      tile(1036900022, 2, -4, 10, 120, {
        name: "劇毒領域時威力提升３", moveLevel: 3, kind: "passive",
        effect: {
          id: 13080103, power: [{ scope: "move", value: 0.3, cond: { k: "zone", type: "poison" } }],
          notes: "等級 3 → +30%（官方效果資料 13080103）。"
        },
        encoded: true, desc: "當領域為劇毒領域時，會提高招式的威力。"
      }),
      tile(1036900023, 3, -4, 10, 120, {
        name: "我來幫忙！：我方中招後賦予物理增強(１)９", moveLevel: 3, kind: "passive", moveId: 13690,
        effect: {
          id: 17048809,
          triggers: [{ on: "afterTrainer", moveId: 13690, do: [{ op: "upNext", who: "allyTarget", cat: "phys", n: 1 }] }]
        },
        encoded: true,
        desc: "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次物理招式威力增強１階段。"
      }),
      tile(1036900024, -1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1036900025, -2, 3, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1036900026, -1, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1036900027, -3, 4, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1036900028, -2, 4, 3, 36, { name: "劇毒垃圾射擊：威力+4", kind: "power", moveId: 6257, value: 4 }),
      tile(1036900029, -1, 4, 3, 36, { name: "劇毒垃圾射擊：威力+4", kind: "power", moveId: 6257, value: 4 }),
      tile(1036900030, -3, 5, 3, 36, { name: "劇毒垃圾射擊：威力+4", moveLevel: 2, kind: "power", moveId: 6257, value: 4 }),
      tile(1036900031, -2, 5, 7, 84, {
        name: "劇毒垃圾射擊：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 6257,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 6257, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1036900032, -1, 5, 8, 96, {
        name: "鬥陣時招式計量槽加速２", moveLevel: 2, kind: "passive",
        effect: { id: 12012402, gaugeAccel: [{ n: 2, cond: "anyCircle" }] }, encoded: true,
        desc: "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      }),
      tile(1036900033, -3, 6, 10, 120, {
        name: "劇毒領域時間延長３", moveLevel: 3, kind: "passive",
        effect: { id: 19026403, extends: [{ field: "zone", key: "poison", sec: 30 }] }, encoded: true,
        desc: "領域變成劇毒領域的瞬間在場上時，會延長劇毒領域的持續時間。"
      }),
      tile(1036900034, -2, 6, 10, 120, {
        name: "攻擊提升時拍組招式威力提升５", moveLevel: 3, kind: "passive",
        effect: {
          id: 16014805, power: [{ scope: "sync", value: 0.5, cond: { k: "selfStatUp", stat: "atk" } }],
          notes: "等級 5 → +50%（官方效果資料 16014805）。"
        },
        encoded: true, desc: "當自己的攻擊提高時，會提高拍組招式的威力。"
      }),
      tile(1036900035, 1, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1036900036, 2, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1036900037, 1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1036900038, 3, 1, 5, 60, {
        name: "中毒無效", kind: "passive", effect: { id: 17010101, immune: ["poison", "toxic"] }, encoded: true,
        desc: "不會陷入中毒狀態和劇毒狀態。"
      }),
      tile(1036900039, 2, 2, 3, 36, { name: "毒擊：威力+3", kind: "power", moveId: 398, value: 3 }),
      tile(1036900040, 1, 3, 3, 36, { name: "毒擊：威力+3", kind: "power", moveId: 398, value: 3 }),
      tile(1036900041, 3, 2, 4, 48, { name: "攻擊+10", moveLevel: 2, kind: "stat", stat: "atk", value: 10 }),
      tile(1036900042, 2, 3, 7, 84, {
        name: "鬥陣時攻擊招式威力↓２", moveLevel: 2, kind: "passive",
        effect: { id: 13022402, notes: "減輕受到招式攻擊時的傷害：只影響我方受到的傷害，未模擬。" }, encoded: false,
        desc: "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1036900043, 1, 4, 7, 84, {
        name: "對手中毒傷害增加２", moveLevel: 2, kind: "passive",
        effect: { id: 17050302, notes: "增加對手受到的中毒及劇毒傷害：持續傷害不在引擎模擬範圍內，未編碼。" }, encoded: false, desc: "增加對手受到的中毒及劇毒傷害。"
      }),
      tile(1036900044, 3, 3, 10, 120, {
        name: "擊中要害無效", moveLevel: 3, kind: "passive", effect: { id: 21010101, notes: "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未模擬。" },
        encoded: false, desc: "對手的攻擊不會擊中要害。"
      }),
      tile(1036900045, 2, 4, 10, 120, {
        name: "對手中毒時拍組招式↑９", moveLevel: 3, kind: "passive",
        effect: { id: 16013509, power: [{ scope: "sync", value: 0.9, cond: { k: "targetStatusKind", kind: "poison" } }] },
        encoded: true, desc: "當對手陷入中毒或劇毒狀態時，會提高自己的拍組招式的威力。"
      }),
      tile(1036900046, -2, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1036900047, -3, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1036900048, -2, 0, 3, 36, { name: "劇毒垃圾射擊：威力+4", kind: "power", moveId: 6257, value: 4 }),
      tile(1036900049, -1, -1, 3, 36, { name: "劇毒垃圾射擊：威力+4", kind: "power", moveId: 6257, value: 4 }),
      tile(1036900050, -3, 0, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1036900051, -2, -1, 8, 96, {
        name: "攻擊時賦予束縛４", moveLevel: 2, kind: "passive",
        effect: {
          id: 17061704,
          triggers: [{ on: "afterAttackHit", do: [{ op: "status", who: "hitTargets", kind: "trap", chance: 0.5 }] }],
          notes: "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會讓對手陷入束縛狀態。"
      }),
      tile(1036900052, -1, -2, 8, 96, {
        name: "我來幫忙！：我方中招後賦予拍組招式增強(２)９", moveLevel: 2, kind: "passive", moveId: 13690,
        effect: {
          id: 17075609,
          triggers: [{ on: "afterTrainer", moveId: 13690, do: [{ op: "upNext", who: "allyTarget", cat: "sync", n: 2 }] }]
        },
        encoded: true,
        desc: "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次拍組招式威力增強２階段。"
      }),
      tile(1036900053, -3, -1, 7, 84, { name: "攻擊+20", moveLevel: 3, kind: "stat", stat: "atk", value: 20 }),
      tile(1036900054, -2, -2, 10, 120, {
        name: "攻擊中毒中的對手時下次效果絕佳威力提升９", moveLevel: 3, kind: "passive",
        effect: {
          id: 17062409,
          triggers: [{ on: "afterAttackHit", if: { k: "targetStatusKind", kind: "poison" }, do: [{ op: "seNext", who: "self" }] }],
          notes: "「對手陷入中毒或劇毒狀態」看選定的那一隻（官方效果資料 17062409 用代碼 145，編成 if）。"
        },
        encoded: true,
        desc: "當對手陷入中毒或劇毒狀態且使出招式攻擊成功時，會讓自己變成下次效果絕佳威力提升狀態。"
      }),
      tile(1036900055, 0, 3, 5, 60, { name: "守護密阿雷的鏽蝕組老大之垃圾射擊：威力+25", moveLevel: 3, kind: "power", moveId: 66000, value: 25 }),
      tile(1036900056, 0, -3, 5, 60, { name: "守護密阿雷的鏽蝕組老大之垃圾射擊：威力+25", moveLevel: 3, kind: "power", moveId: 66000, value: 25 })
    ],
    "luckyExclusive": [
      {
        "id": 16017004,
        "name": "劇毒領域時拍組招式威力提升４",
        "desc": "當領域為劇毒領域時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "zone",
              "type": "poison"
            }
          }
        ],
        "notes": "專用潛能餅乾（itemId 540000000704，PotentialLot 812001）。等級 4 → +40%（官方效果資料 16017004）。",
        "key": "arcLucky16017004"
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
        "notes": "塔專用潛能餅乾（itemId 542000000114，PotentialLot 707008，三選一之一）。",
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
        "notes": "塔專用潛能餅乾（itemId 542000000114，PotentialLot 707008，三選一之一）。",
        "key": "arcLucky16030702"
      }
    ],
    "notes": [
      "沒有模擬的部分：受到的傷害減輕、對手的要害判定、對手中毒的持續傷害、行動後回復 HP；石盤保留了這些格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
