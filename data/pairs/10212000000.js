/* 蕃石郎＆火神蛾 — 來源：brybry 2.75 遊戲資料表（trainerId 10212000000，初登場 v2.56.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10212000000",
    "releaseDate": "2025-05-05",
    "name": "蕃石郎＆火神蛾",
    "short": "蕃石郎",
    "mon": "火神蛾",
    "type": "bug",
    "weak": "rock",
    "role": "field",
    "rarity": 5,
    "exRole": "sprint",
    "tags": [
      "蟲",
      "合眾",
      "對戰設施的強者",
      "我行我素",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "蟲",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "合眾",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "對戰設施的強者",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "我行我素",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "鬥志昂揚",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        104,
        182,
        257,
        543,
        607,
        671,
        863
      ],
      "atk": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "def": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spa": [
        23,
        67,
        109,
        274,
        310,
        346,
        454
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
        15,
        58,
        97,
        262,
        298,
        334,
        442
      ]
    },
    "moves": [
      {
        "id": 522,
        "name": "蟲之抵抗",
        "desc": "降低對手的特攻１階段。",
        "group": "move",
        "type": "bug",
        "cat": "spec",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1,
            "chance": 1
          }
        ]
      },
      {
        "id": 19160,
        "name": "絕佳強化",
        "desc": "讓我方變成下次效果絕佳威力提升狀態。",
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
            "op": "seNext",
            "who": "allyTarget"
          }
        ]
      },
      {
        "id": 6122,
        "name": "蟲鳴・陽炎",
        "desc": "【開放條件】自己使出１次訓練家招式時【封印條件】無降低對手的特防３階段。即使對象為複數，招式的威力也不會降低。提高我方全體拍組的下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "bug",
        "cat": "spec",
        "power": 120,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "noSpread": true,
        "onUse": [
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "allies"
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -3,
            "chance": 1
          }
        ],
        "requires": {
          "k": "or",
          "of": [
            {
              "k": "cast",
              "moveId": 12120
            },
            {
              "k": "cast",
              "moveId": 19160
            }
          ]
        },
        "requiresLabel": "自己使出１次訓練家招式時"
      },
      {
        "id": 12120,
        "name": "看是誰比較強！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方的特攻４階段。提高我方的擊中要害率３階段。",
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
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 118400,
      "name": "純真地追求用吃苦變強之蟲之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "bug",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7016,
      "name": "極巨蟲蠱",
      "desc": "降低對手全體拍組的特攻２階段。",
      "group": "max",
      "type": "bug",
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
          "stat": "spa",
          "n": -2
        }
      ]
    },
    "passives": [
      {
        "id": 99026201,
        "name": "較量實力的純真",
        "desc": "使出拍組極巨化招式後，會將領域變成ＥＸ玉蟲領域。（ＥＸ玉蟲領域會提高蟲屬性的攻擊的威力。）使出拍組極巨化招式後，會提高自己的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "zone",
                "type": "bug",
                "ex": true
              },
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
      {
        "id": 99026301,
        "name": "一路以來吃過的苦頭",
        "desc": "招式必定會命中。當我方使玉蟲領域生效時，會提高自己的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSetZone",
            "zoneType": "bug",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "sureHit": true
      },
      {
        "id": 13015901,
        "name": "寶可夢招式計量槽消耗量減少１",
        "desc": "使出寶可夢招式時，會減少使用１條招式計量槽。",
        "gaugeCostDown": 1
      }
    ],
    "saPassive": {
      "id": 32019701,
      "name": "突破難關的強者",
      "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。當領域為玉蟲領域時，會提高我方全體拍組的拍組招式的威力。領域變成玉蟲領域的瞬間在場上時，會延長玉蟲領域的持續時間。",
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
          "value": 0.2,
          "cond": {
            "k": "zone",
            "type": "bug"
          }
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "bug",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：16030402 玉蟲領域時拍組招式↑Ｇ２（+20%）、19052703 玉蟲領域時間延長３（30 秒）。威力依官方效果資料 16030402。"
    },
    "grid": [
      tile(1800101374, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101375, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101376, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101377, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101378, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101379, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101380, 0, 2, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除妨害狀態", effect: { cureFirst: "interference" }, encoded: true,
        desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1800101381, 0, 4, 10, 120, {
        moveLevel: 4, kind: "passive", name: "拍組極巨化招式後賦予特殊增強(１)Ｇ９",
        effect: { triggers: [{ on: "afterMax", do: [{ op: "upNext", n: 1, cat: "spec", who: "allies" }] }] },
        encoded: true, desc: "使出拍組極巨化招式後，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      }),
      tile(1800101382, 0, 5, 10, 120, {
        moveLevel: 5, kind: "passive", name: "攻擊時攻擊特攻下降９",
        effect: {
          triggers: [
            {
              on: "afterAttackHit",
              do: [
                { op: "stat", who: "hitTargets", stat: "atk", n: -1, chance: 1 },
                { op: "stat", who: "hitTargets", stat: "spa", n: -1, chance: 1 }
              ]
            }
          ]
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      }),
      tile(1800101383, 0, -2, 8, 96, {
        moveLevel: 2, kind: "passive", name: "玉蟲領域時ＨＰ回復１", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當領域為玉蟲領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1800101384, -1, -3, 10, 120, {
        moveLevel: 4, moveId: 19160, kind: "passive", name: "絕佳強化：我方中招後賦予特殊增強(１)９",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19160, do: [{ op: "upNext", n: 1, cat: "spec", who: "allyTarget" }] }] },
        encoded: true,
        desc: "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次特殊招式威力增強１階段。"
      }),
      tile(1800101385, 1, -4, 10, 120, {
        moveLevel: 5, kind: "passive", name: "對手中寶可夢／拍組／拍組極巨化招式後能力↓９",
        effect: {
          triggers: [
            {
              on: "afterAttackHit",
              do: [{ op: "stat", who: "hitTargets", randomStat: ["atk", "def", "spa", "spd", "spe", "acc", "eva"], n: -1 }]
            },
            {
              on: "afterSync",
              do: [{ op: "stat", who: "hitTargets", randomStat: ["atk", "def", "spa", "spd", "spe", "acc", "eva"], n: -1 }]
            },
            {
              on: "afterMax",
              do: [{ op: "stat", who: "hitTargets", randomStat: ["atk", "def", "spa", "spd", "spe", "acc", "eva"], n: -1 }]
            }
          ],
          notes: "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。「以對手為對象的招式」也包括變化招式，但這組沒有以對手為對象的變化招式，不需要另外加變化招式的觸發。"
        },
        encoded: true,
        desc: "當以對手為對象的寶可夢招式、拍組招式或拍組極巨化招式成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      }),
      tile(1800101386, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101387, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101388, 2, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101389, 1, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 522, value: 4, name: "蟲之抵抗：威力+4" }),
      tile(1800101390, 1, -3, 7, 84, {
        moveLevel: 2, moveId: 522, kind: "passive", name: "蟲之抵抗：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 522, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800101391, 2, -3, 3, 36, { moveLevel: 2, kind: "power", moveId: 522, value: 4, name: "蟲之抵抗：威力+4" }),
      tile(1800101392, 3, -3, 3, 36, { moveLevel: 2, kind: "power", moveId: 522, value: 4, name: "蟲之抵抗：威力+4" }),
      tile(1800101393, 2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依對手特防降幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "spd", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1], target: "enemy" }] },
        encoded: true, desc: "對手的特防降低得越多，自己的拍組招式的威力就提高得越多。"
      }),
      tile(1800101394, 3, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組極巨化招式後計數加速２",
        effect: { triggers: [{ on: "afterMax", do: [{ op: "syncCd", n: -2 }] }] }, encoded: true,
        desc: "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      }),
      tile(1800101395, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101396, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101397, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101398, -3, 4, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101399, -2, 4, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101400, -1, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 522, value: 4, name: "蟲之抵抗：威力+4" }),
      tile(1800101401, -3, 5, 3, 36, { moveLevel: 2, kind: "power", moveId: 522, value: 4, name: "蟲之抵抗：威力+4" }),
      tile(1800101402, -2, 5, 7, 84, {
        moveLevel: 2, moveId: 12120, kind: "passive", name: "看是誰比較強！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 12120, do: [{ op: "restoreUse", moveId: 12120, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800101403, -1, 5, 8, 96, {
        moveLevel: 2, moveId: 12120, kind: "passive", name: "看是誰比較強！：我方中招後下次效果絕佳威力↑９",
        effect: { triggers: [{ on: "afterTrainer", moveId: 12120, do: [{ op: "seNext", who: "allyTarget" }] }] },
        encoded: true,
        desc: "以我方拍組為對象的招式（不含場地效果）成功時，會讓受到該招式效果影響的我方拍組變成下次效果絕佳威力提升狀態。"
      }),
      tile(1800101404, -3, 6, 10, 120, {
        moveLevel: 3, moveId: 12120, kind: "passive", name: "看是誰比較強！：我方中招後特攻提升２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 12120, do: [{ op: "stat", who: "allyTarget", stat: "spa", n: 2 }] }] },
        encoded: true,
        desc: "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的特攻２階段。"
      }),
      tile(1800101405, -2, 6, 10, 120, {
        moveLevel: 3, moveId: 522, kind: "passive", name: "蟲之抵抗：效果絕佳時威力提升９",
        effect: { power: [{ scope: "move", value: 0.9, cond: "superEffective", moveId: 522 }] }, encoded: true,
        desc: "當效果絕佳時，會提高該招式的威力。"
      }),
      tile(1800101406, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101407, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101408, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101409, 3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101410, 2, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101411, 1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6122, value: 4, name: "蟲鳴・陽炎：威力+4" }),
      tile(1800101412, 3, 2, 3, 36, { moveLevel: 2, kind: "power", moveId: 6122, value: 4, name: "蟲鳴・陽炎：威力+4" }),
      tile(1800101413, 2, 3, 3, 36, { moveLevel: 2, kind: "power", moveId: 6122, value: 4, name: "蟲鳴・陽炎：威力+4" }),
      tile(1800101414, 1, 4, 7, 84, {
        moveLevel: 2, moveId: 6122, kind: "passive", name: "蟲鳴・陽炎：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6122, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800101415, 3, 3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組極巨化招式後下次不消耗計量槽Ｇ",
        effect: { triggers: [{ on: "afterMax", do: [{ op: "freeNext", who: "allies" }] }] }, encoded: true,
        desc: "使出拍組極巨化招式後，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      }),
      tile(1800101416, 2, 4, 8, 96, { moveLevel: 3, kind: "power", moveId: 7016, value: 100, name: "極巨蟲蠱：威力+100" }),
      tile(1800101417, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101418, -3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101419, -2, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101420, -1, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 6122, value: 4, name: "蟲鳴・陽炎：威力+4" }),
      tile(1800101421, -3, 0, 3, 36, { moveLevel: 2, kind: "power", moveId: 6122, value: 4, name: "蟲鳴・陽炎：威力+4" }),
      tile(1800101422, -2, -1, 7, 84, {
        moveLevel: 2, moveId: 19160, kind: "passive", name: "絕佳強化：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19160, do: [{ op: "restoreUse", moveId: 19160, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800101423, -1, -2, 9, 108, {
        moveLevel: 2, kind: "passive", name: "玉蟲領域時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "zone", type: "bug" } }] }, encoded: true,
        desc: "當領域為玉蟲領域時，招式計量槽會累積得較快。"
      }),
      tile(1800101424, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊時速度提升Ｇ９",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "allies", stat: "spe", n: 1, chance: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。"
      }),
      tile(1800101425, -2, -2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依速度升幅威力提升",
        effect: { power: [{ scope: "move", stat: "spe", perStage: 0.05, cap: 0.3 }] }, encoded: true,
        desc: "自己的速度提高得越多，招式的威力就提高得越多。"
      }),
      tile(1800101426, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 118400, value: 25, name: "純真地追求用吃苦變強之蟲之光線：威力+25" }),
      tile(1800101427, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 118400, value: 25, name: "純真地追求用吃苦變強之蟲之光線：威力+25" })
    ],
    "luckyExclusive": [
      {
        "id": 16019003,
        "name": "特攻↑時拍組極巨化招式威力↑３",
        "desc": "當自己的特攻提高時，會提高拍組極巨化招式的威力。",
        "power": [
          {
            "scope": "max",
            "value": 0.3,
            "cond": {
              "k": "selfStatUp",
              "stat": "spa"
            }
          }
        ],
        "notes": "等級 3 → +30%（通用規則：等級 × 10%）。",
        "key": "arcLucky16019003"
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
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。",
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
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。",
        "key": "arcLucky16030702"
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
