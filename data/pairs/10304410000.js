/* 青木（浴衣）＆樹枕尾熊 — 來源：brybry 遊戲資料表（trainerId 10304410000，初登場 v2.68.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10304410000",
    "releaseDate": "2026-05-13",
    "name": "青木（浴衣）＆樹枕尾熊",
    "short": "青木（浴衣）",
    "mon": "樹枕尾熊",
    "type": "normal",
    "weak": "fighting",
    "role": "field",
    "exRole": "support",
    "rarity": 5,
    "category": "special",
    "tags": [
      "一般",
      "帕底亞",
      "道館館主",
      "特別服裝",
      "四天王"
    ],
    "themeSkills": [
      {
        "tag": "一般",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "道館館主",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "特別服裝",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "四天王",
        "hp": 7,
        "spe": 7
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
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        13,
        34,
        52,
        129,
        145,
        161,
        209
      ],
      "spa": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
      ],
      "spd": [
        15,
        38,
        59,
        147,
        163,
        179,
        227
      ],
      "spe": [
        13,
        55,
        94,
        248,
        280,
        312,
        408
      ]
    },
    "moves": [
      {
        "id": 317,
        "name": "岩石封鎖",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 39,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1,
            "chance": 1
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
        "id": 6193,
        "name": "溫馨之撒嬌",
        "desc": "【開放條件】自己陷入睡眠狀態時【封印條件】自己未陷入睡眠狀態時招式必定會命中。降低對手全體拍組的攻擊３階段。提高我方全體拍組的下次特殊招式威力增強２階段。讓我方場地變成帕底亞鬥陣（特殊）。帕底亞鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "buddy",
        "type": "fairy",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "oppAll",
        "requires": {
          "k": "selfStatusKind",
          "kind": "sleep"
        },
        "requiresLabel": "自己陷入睡眠狀態時",
        "onUse": [
          {
            "op": "stat",
            "who": "opps",
            "stat": "atk",
            "n": -3
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "spec",
            "who": "allies"
          },
          {
            "op": "circle",
            "key": "paldea_spec",
            "name": "帕底亞鬥陣（特殊）",
            "cat": "spec",
            "tag": "帕底亞"
          }
        ],
        "notes": "樹枕尾熊因「療癒系睡臉」一直處於睡眠狀態，所以一直開放；計算頁手動清除睡眠時才會封印。"
      },
      {
        "id": 13043,
        "name": "特別有感情",
        "desc": "我方發動拍組招式所需的行動數會減少１次。提高我方的攻擊和特攻４階段。提高我方的擊中要害率３階段。",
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
            "op": "stat",
            "who": "allyTarget",
            "stat": "atk",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 200102,
      "name": "至少假日想悠哉睡一覺之太晶爆發",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "normal",
      "cat": "spec",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "teraMove": {
      "id": 4054,
      "name": "太晶爆發・沸石",
      "desc": "降低對手的特防２階段。當對手陷入睡眠狀態時，還會再降低對手的命中率２階段。首次使出此招式攻擊成功時，會將領域變成ＥＸ淨空領域。（ＥＸ淨空領域會提高一般屬性的攻擊的威力。）",
      "group": "move",
      "type": "normal",
      "cat": "spec",
      "power": 250,
      "acc": 100,
      "gauge": 2,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "stat",
          "who": "hitTargets",
          "stat": "spd",
          "n": -2
        },
        {
          "op": "stat",
          "who": "hitTargets",
          "stat": "acc",
          "n": -2,
          "if": {
            "k": "targetStatusKind",
            "kind": "sleep"
          }
        }
      ],
      "requires": {
        "k": "tera"
      },
      "requiresLabel": "需要拍組太晶化",
      "onFirstHit": [
        {
          "op": "zone",
          "type": "normal",
          "ex": true
        }
      ]
    },
    "passives": [
      {
        "id": 33010101,
        "name": "首次上場時拍組一般太晶化",
        "desc": "首次上場時，會讓自己拍組太晶化，太晶屬性為一般屬性。",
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
        "id": 17093609,
        "name": "我方引發淨空領域時賦予特殊增強(１)Ｇ９",
        "desc": "當我方使淨空領域生效時，會提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSetZone",
            "zoneType": "normal",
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
        "id": 99041601,
        "name": "療癒系睡臉",
        "desc": "除了特定情況之外，不會陷入睡眠狀態以外的異常狀態。除了特定情況之外，首次上場時，會讓自己陷入睡眠狀態。（無視電氣場地等不會陷入睡眠狀態的效果）除了特定情況之外，不會解除自己的睡眠狀態。自己的睡眠狀態的持續時間變成永久。即使自己陷入睡眠狀態時，仍可使出寶可夢招式。無視睡眠狀態所造成的招式計量槽增加速度下降。",
        "immune": ["poison", "toxic", "burn", "paralysis", "freeze"],
        "permanentStatus": "sleep"
      },
      {
        "id": 99041501,
        "name": "酣睡放鬆時刻",
        "desc": "當自己陷入睡眠狀態且使出招式攻擊成功時，會讓對手陷入睡眠狀態。當自己陷入睡眠狀態時，自己以外的我方全體拍組不會陷入異常狀態。",
        "teamImmune": ["poison", "toxic", "burn", "paralysis", "sleep", "freeze"],
        "immuneIf": {
          "k": "selfStatusKind",
          "kind": "sleep"
        },
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "selfStatusKind",
              "kind": "sleep"
            },
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "sleep",
                "chance": 1
              }
            ]
          }
        ],
        "notes": "自己一直處於睡眠狀態，所以攻擊成功時都會讓對手睡眠，隊友也一直不會陷入異常。teamImmune 連自己也算進去：自己睡著時本來就不會再陷入別的異常。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1030441000, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1030441001, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1030441002, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1030441003, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1030441004, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1030441005, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1030441006, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1030441007, 3, -2, 8, 96, {
        moveLevel: 1, kind: "passive", name: "幽靈屬性防守", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "可減輕受到幽靈屬性招式攻擊時的傷害。"
      }),
      tile(1030441008, 2, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 4054, value: 3, name: "太晶爆發・沸石：威力+3" }),
      tile(1030441009, 1, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 4054, value: 3, name: "太晶爆發・沸石：威力+3" }),
      tile(1030441010, 1, -3, 8, 96, {
        moveLevel: 2, kind: "passive", name: "睡眠時攻擊時能力↑９",
        effect: {
          triggers: [
            {
              on: "afterAttackHit", if: { k: "selfStatusKind", kind: "sleep" },
              do: [{ op: "stat", who: "self", randomStat: ["atk", "def", "spa", "spd", "spe", "acc", "eva"], n: 1 }]
            }
          ],
          notes: "自己一直處於睡眠狀態（見「療癒系睡臉」），所以攻擊成功時都會發動。「…中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        encoded: true,
        desc: "當自己陷入睡眠狀態且使出招式攻擊成功時，會提高自己的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      }),
      tile(1030441011, 2, -3, 7, 84, {
        moveLevel: 2, moveId: 4054, kind: "passive", name: "太晶爆發・沸石：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 4054, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1030441012, 3, -3, 8, 96, {
        moveLevel: 2, moveId: 4054, kind: "passive", name: "太晶爆發・沸石：攻擊時速度提升Ｇ９",
        effect: {
          triggers: [{ on: "afterAttackHit", moveId: 4054, do: [{ op: "stat", who: "allies", stat: "spe", n: 1, chance: 1 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。"
      }),
      tile(1030441013, 2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "對手異常時威力提升３",
        effect: { power: [{ scope: "move", value: 0.3, cond: "targetAilment" }] }, encoded: true,
        desc: "當對手陷入異常狀態時，會提高自己的招式的威力。"
      }),
      tile(1030441014, 3, -4, 10, 120, {
        moveLevel: 3, moveId: 6193, kind: "passive", name: "溫馨之撒嬌：使出招式後賦予特殊增強(１)Ｇ９",
        effect: {
          triggers: [{ on: "afterMove", requireHit: true, moveId: 6193, do: [{ op: "upNext", n: 1, cat: "spec", who: "allies" }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      }),
      tile(1030441015, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1030441016, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1030441017, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1030441018, -3, 4, 5, 60, { moveLevel: 1, kind: "passive", name: "特攻下降無效", effect: { statImmune: ["spa"] }, encoded: true, desc: "特攻不會降低。" }),
      tile(1030441019, -2, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 4054, value: 3, name: "太晶爆發・沸石：威力+3" }),
      tile(1030441020, -1, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 4054, value: 3, name: "太晶爆發・沸石：威力+3" }),
      tile(1030441021, -3, 5, 3, 36, { moveLevel: 2, kind: "power", moveId: 4054, value: 3, name: "太晶爆發・沸石：威力+3" }),
      tile(1030441022, -2, 5, 7, 84, {
        moveLevel: 2, moveId: 6193, kind: "passive", name: "溫馨之撒嬌：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6193, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1030441023, -1, 5, 8, 96, {
        moveLevel: 2, kind: "passive", name: "鬥陣時招式計量槽加速２", effect: { gaugeAccel: [{ n: 2, cond: "anyCircle" }] },
        encoded: true, desc: "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      }),
      tile(1030441024, -3, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "鬥陣時攻擊時下次不消耗計量槽９",
        effect: { triggers: [{ on: "afterAttackHit", if: "anyCircle", do: [{ op: "freeNext", who: "self" }] }] },
        encoded: true,
        desc: "當我方場地為任一鬥陣且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      }),
      tile(1030441025, -2, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "帕底亞鬥陣（特殊）時間延長３",
        effect: { extends: [{ field: "circle", key: "paldea_spec", sec: 30 }] }, encoded: true,
        desc: "我方場地變成帕底亞鬥陣（特殊）的瞬間在場上時，會延長帕底亞鬥陣（特殊）的持續時間。"
      }),
      tile(1030441026, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1030441027, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1030441028, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1030441029, 3, 1, 3, 36, { moveLevel: 1, kind: "power", moveId: 317, value: 4, name: "岩石封鎖：威力+4" }),
      tile(1030441030, 2, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 317, value: 4, name: "岩石封鎖：威力+4" }),
      tile(1030441031, 1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 317, value: 4, name: "岩石封鎖：威力+4" }),
      tile(1030441032, 3, 2, 7, 84, {
        moveLevel: 2, moveId: 13043, kind: "passive", name: "特別有感情：招式後招式次數回復３",
        effect: { triggers: [{ on: "afterTrainer", moveId: 13043, do: [{ op: "restoreUse", moveId: 13043, n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1030441033, 2, 3, 10, 120, {
        moveLevel: 2, moveId: 19000, kind: "passive", name: "傷藥：ＨＰ回復招式回復量增加１", effect: { notes: "此效果尚未模擬。" },
        encoded: false, desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1030441034, 1, 4, 8, 96, {
        moveLevel: 2, kind: "passive", name: "睡眠時攻擊招式↓２", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當自己陷入睡眠狀態時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1030441035, 3, 3, 7, 84, {
        moveLevel: 3, moveId: 19000, kind: "passive", name: "傷藥：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1030441036, 2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依特攻升幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "spa", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }] },
        encoded: true, desc: "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1030441037, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1030441038, -3, 1, 3, 36, { moveLevel: 1, kind: "accuracy", moveId: 317, value: 5, name: "岩石封鎖：命中率+5" }),
      tile(1030441039, -2, 0, 3, 36, { moveLevel: 1, kind: "power", moveId: 317, value: 4, name: "岩石封鎖：威力+4" }),
      tile(1030441040, -1, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 317, value: 4, name: "岩石封鎖：威力+4" }),
      tile(1030441041, -3, 0, 8, 96, {
        moveLevel: 2, kind: "passive", name: "淨空領域時ＨＰ回復１", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當領域為淨空領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1030441042, -2, -1, 7, 84, {
        moveLevel: 2, moveId: 317, kind: "passive", name: "岩石封鎖：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 317, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1030441043, -1, -2, 8, 96, {
        moveLevel: 2, moveId: 317, kind: "passive", name: "岩石封鎖：攻擊時速度下降９",
        effect: {
          triggers: [{ on: "afterAttackHit", moveId: 317, do: [{ op: "stat", who: "hitTargets", stat: "spe", n: -1, chance: 1 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的速度１階段。"
      }),
      tile(1030441044, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "淨空領域時拍組招式↑Ｇ３",
        effect: { power: [{ scope: "sync", value: 0.3, cond: { k: "zone", type: "normal" }, who: "allies" }] },
        encoded: true, desc: "當領域為淨空領域時，會提高我方全體拍組的拍組招式的威力。"
      }),
      tile(1030441045, -2, -2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "淨空領域時間延長３",
        effect: { extends: [{ field: "zone", key: "normal", sec: 30 }] }, encoded: true,
        desc: "領域變成淨空領域的瞬間在場上時，會延長淨空領域的持續時間。"
      }),
      tile(1030441046, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 200102, value: 25, name: "至少假日想悠哉睡一覺之太晶爆發：威力+25" }),
      tile(1030441047, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 200102, value: 25, name: "至少假日想悠哉睡一覺之太晶爆發：威力+25" })
    ],
    "luckyExclusive": [
      {
        "id": 16017204,
        "name": "異常狀態時拍組招式威力提升４",
        "desc": "當自己陷入異常狀態時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": "selfAilment"
          }
        ],
        "notes": "樹枕尾熊一直處於睡眠（異常狀態），所以一直發動。",
        "key": "arcLucky16017204"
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
      "「療癒系睡臉」：開場就陷入睡眠，一直不會解除（permanentStatus）。睡眠中照常使出招式、計量槽不變慢：引擎的睡眠本來就不影響這兩項，不用另外寫。睡眠以外的異常無效用 immune 表示。計算頁可以手動清除睡眠，這時「自己陷入睡眠狀態時」的效果都不發動，「溫馨之撒嬌」也會封印。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
