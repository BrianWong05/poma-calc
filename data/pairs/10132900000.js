/* 阿爾套裝阿戴克＆火神蛾 — 來源：brybry 遊戲資料表（trainerId 10132900000，初登場 v2.56.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10132900000",
    "releaseDate": "2025-04-30",
    "name": "阿爾套裝阿戴克＆火神蛾",
    "short": "阿爾套裝阿戴克",
    "mon": "火神蛾",
    "type": "bug",
    "weak": "rock",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "sprint",
    "tags": [
      "蟲",
      "合眾",
      "冠軍",
      "阿爾套裝",
      "老手"
    ],
    "themeSkills": [
      {
        "tag": "蟲",
        "hp": 24,
        "atk": 24,
        "type": "bug"
      },
      {
        "tag": "合眾",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "冠軍",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "阿爾套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "老手",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        101,
        183,
        261,
        569,
        637,
        705,
        909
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
        13,
        37,
        58,
        146,
        166,
        186,
        246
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
        40,
        64,
        152,
        172,
        192,
        252
      ],
      "spe": [
        16,
        66,
        114,
        301,
        341,
        381,
        501
      ]
    },
    "moves": [
      {
        "id": 63,
        "name": "破壞光線",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "bug",
        "cat": "spec",
        "power": 223,
        "acc": 0,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "notes": "屬性和對象照被動「浪跡天涯的冠軍」改寫，必中照被動「一路以來吃過的苦頭」。",
        "noSpread": true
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
        "id": 6121,
        "name": "破壞光線・陽天",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無使用最多６條自己的招式計量槽。威力會根據使用的量而提高。將領域變成玉蟲領域。（玉蟲領域會提高蟲屬性的攻擊的威力。）",
        "group": "buddy",
        "type": "bug",
        "cat": "spec",
        "power": 200,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "oppAll",
        "onUse": [
          {
            "op": "zone",
            "type": "bug",
            "ex": false
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式",
        "noSpread": true,
        "variableGauge": 6,
        "powerByGaugeSpent": 0.25,
        "notes": "屬性和對象照被動「浪跡天涯的冠軍」改寫，必中照被動「一路以來吃過的苦頭」。「威力會根據使用的量而提高」遊戲資料沒有倍率。PoMaTools 和友情十萬伏特用同一個公式（2026-12-19 核對）：威力 %＝格數×25＋100，乘在招式威力上。基礎威力 200，招式等級 1 用 1～6 格是 250～500，招式等級 5 是 300～600。PasioNavi 的基礎威力也是 200，但倍率表 gaugeUsedPower 是 null，所以倍率只有 PoMaTools 一個來源。以 powerByGaugeSpent 0.25 表示。"
      },
      {
        "id": 11321,
        "name": "一心同體！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的特攻６階段。讓自己變成下次效果絕佳威力提升狀態。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6,
            "chance": 1
          },
          {
            "op": "seNext",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 113200,
      "name": "天下無雙的神招之蟲鳴",
      "desc": "提高自己的下次特殊招式威力增強２階段。",
      "group": "sync",
      "type": "bug",
      "cat": "spec",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "oppAll",
      "notes": "對象照被動「浪跡天涯的冠軍」改寫。",
      "onUse": [
        {
          "op": "upNext",
          "n": 2,
          "cat": "spec",
          "who": "self"
        }
      ],
      "noSpread": true
    },
    "max": null,
    "passives": [
      {
        "id": 29010601,
        "name": "玉蟲神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有蟲標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "蟲",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 29020601,
        "name": "玉蟲制裁",
        "desc": "首次上場時，會提高我方全體拍組的蟲屬性抵抗１階段。首次上場時，會降低對手全體拍組的蟲屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "bug",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "提高我方的屬性抵抗：不計算我方受到的傷害。"
      },
      {
        "id": 99025201,
        "name": "浪跡天涯的冠軍",
        "desc": "一般屬性的招式會變成蟲屬性。當使出對象為自己或１隻寶可夢的寶可夢招式成功時，該招式的對象會變成全體。拍組招式的攻擊對象會變成全體。受到此被動技能效果影響的招式或拍組招式的攻擊，即使對象為複數，威力與追加效果的成功率也不會降低。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "notes": "屬性與全體攻擊已反映於招式。"
      },
      {
        "id": 99026301,
        "name": "一路以來吃過的苦頭",
        "desc": "招式必定會命中。當我方使玉蟲領域生效時，會提高自己的下次特殊招式威力增強１階段。",
        "sureHit": true,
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
        ]
      },
      {
        "id": 15010303,
        "name": "首次拍組招式後計數加速３",
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少３次。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -3
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1800101322, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101323, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101324, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101325, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101326, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101327, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101328, 0, -2, 0, 5, { moveLevel: 2, kind: "stat", stat: "spa", value: 20, name: "特攻+20" }),
      tile(1800101329, 0, -3, 0, 5, { moveLevel: 3, kind: "power", moveId: 113200, value: 50, name: "天下無雙的神招之蟲鳴：威力+50" }),
      tile(1800101330, 0, -4, 0, 5, {
        moveLevel: 4, kind: "passive", name: "玉蟲領域時間延長３",
        effect: { extends: [{ field: "zone", key: "bug", sec: 30 }] }, encoded: true,
        desc: "領域變成玉蟲領域的瞬間在場上時，會延長玉蟲領域的持續時間。"
      }),
      tile(1800101331, 0, -5, 0, 5, {
        moveLevel: 5, kind: "passive", name: "首次拍組招式後同步招式回復１", effect: { restoreFirstBuddy: true }, encoded: true,
        desc: "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。"
      }),
      tile(1800101332, 1, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101333, 2, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101334, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101335, 2, -3, 3, 36, { moveLevel: 1, kind: "power", moveId: 63, value: 2, name: "破壞光線：威力+2" }),
      tile(1800101336, 3, -3, 5, 60, { moveLevel: 1, kind: "passive", name: "特攻下降無效", effect: { statImmune: ["spa"] }, encoded: true, desc: "特攻不會降低。" }),
      tile(1800101337, 2, -4, 9, 108, {
        moveLevel: 2, kind: "passive", name: "玉蟲領域時異常無效",
        effect: { immune: ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"], immuneIf: { k: "zone", type: "bug" } },
        encoded: true, desc: "當領域為玉蟲領域時，不會陷入異常狀態。"
      }),
      tile(1800101338, 3, -4, 3, 36, { moveLevel: 2, kind: "power", moveId: 63, value: 2, name: "破壞光線：威力+2" }),
      tile(1800101339, 3, -5, 7, 84, {
        moveLevel: 2, moveId: 63, kind: "passive", name: "破壞光線：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 63, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800101340, 1, -4, 10, 120, {
        moveLevel: 3, moveId: 11321, kind: "passive", name: "一心同體！：招式後賦予特殊增強(２)９",
        effect: { triggers: [{ on: "afterTrainer", moveId: 11321, do: [{ op: "upNext", n: 2, cat: "spec", who: "self" }] }] },
        encoded: true, desc: "招式成功時，會提高自己的下次特殊招式威力增強２階段。"
      }),
      tile(1800101341, 2, -5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次訓練家招式後計數加速１",
        effect: { triggers: [{ on: "afterTrainer", firstForTrigger: true, do: [{ op: "syncCd", n: -1 }] }] },
        encoded: true, desc: "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1800101342, -2, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101343, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101344, -2, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 63, value: 2, name: "破壞光線：威力+2" }),
      tile(1800101345, -1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 63, value: 2, name: "破壞光線：威力+2" }),
      tile(1800101346, -1, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 63, value: 2, name: "破壞光線：威力+2" }),
      tile(1800101347, -3, 3, 7, 84, { moveLevel: 2, kind: "stat", stat: "spe", value: 20, name: "速度+20" }),
      tile(1800101348, -3, 4, 7, 84, {
        moveLevel: 2, moveId: 19000, kind: "passive", name: "傷藥：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800101349, -2, 4, 9, 108, {
        moveLevel: 2, moveId: 63, kind: "passive", name: "破壞光線：招式後招式計量槽２↑９",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 63, do: [{ op: "gauge", n: 2, chance: 1 }] }] },
        encoded: true, desc: "招式成功時，會幫自己增加２條招式計量槽。"
      }),
      tile(1800101350, -3, 5, 10, 120, {
        moveLevel: 3, moveId: 19000, kind: "passive", name: "傷藥：ＨＰ回復招式回復量增加１", effect: { notes: "此效果尚未模擬。" },
        encoded: false, desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1800101351, -2, 5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依特攻升幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "spa", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }] },
        encoded: true, desc: "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1800101352, 2, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101353, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101354, 2, 1, 3, 36, { moveLevel: 1, kind: "power", moveId: 6121, value: 2, name: "破壞光線・陽天：威力+2" }),
      tile(1800101355, 1, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6121, value: 2, name: "破壞光線・陽天：威力+2" }),
      tile(1800101356, 1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6121, value: 2, name: "破壞光線・陽天：威力+2" }),
      tile(1800101357, 3, 0, 7, 84, {
        moveLevel: 2, moveId: 11321, kind: "passive", name: "一心同體！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 11321, do: [{ op: "restoreUse", moveId: 11321, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800101358, 3, 1, 8, 96, {
        moveLevel: 2, kind: "passive", name: "玉蟲領域時全種類↓無效",
        effect: { statImmune: ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"], immuneIf: { k: "zone", type: "bug" } },
        encoded: true, desc: "當領域為玉蟲領域時，所有的能力都不會降低。"
      }),
      tile(1800101359, 2, 2, 9, 108, {
        moveLevel: 2, moveId: 11321, kind: "passive", name: "一心同體！：招式後下次不消耗計量槽９",
        effect: { triggers: [{ on: "afterTrainer", moveId: 11321, do: [{ op: "freeNext", who: "self" }] }] },
        encoded: true, desc: "招式成功時，會讓自己變成下次計量槽消耗０狀態。"
      }),
      tile(1800101360, 3, 2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊時特防下降２階段９",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "spd", n: -2, chance: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特防２階段。"
      }),
      tile(1800101361, 2, 3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "對手抵抗↓時寶可夢招式及拍組招式↑３",
        effect: { power: [{ scope: "moveAndSync", value: 0.3, cond: { k: "targetRebuff" } }] }, encoded: true,
        desc: "當對手的屬性抵抗降低時，會提高自己的招式和拍組招式的威力。"
      }),
      tile(1800101362, -2, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101363, -1, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101364, -3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101365, -3, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101366, -2, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 6121, value: 2, name: "破壞光線・陽天：威力+2" }),
      tile(1800101367, -3, -1, 3, 36, { moveLevel: 2, kind: "power", moveId: 6121, value: 2, name: "破壞光線・陽天：威力+2" }),
      tile(1800101368, -2, -2, 9, 108, {
        moveLevel: 2, kind: "passive", name: "玉蟲領域時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "zone", type: "bug" } }] }, encoded: true,
        desc: "當領域為玉蟲領域時，招式計量槽會累積得較快。"
      }),
      tile(1800101369, -3, -2, 7, 84, {
        moveLevel: 2, moveId: 6121, kind: "passive", name: "破壞光線・陽天：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6121, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800101370, -1, -3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "我方引發玉蟲領域時賦予特殊增強(１)９",
        effect: { triggers: [{ on: "teamSetZone", zoneType: "bug", do: [{ op: "upNext", n: 1, cat: "spec", who: "self" }] }] },
        encoded: true, desc: "當我方使玉蟲領域生效時，會提高自己的下次特殊招式威力增強１階段。"
      }),
      tile(1800101371, -2, -3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式後招式計量槽增加６",
        effect: { triggers: [{ on: "afterSync", do: [{ op: "gauge", n: 6, chance: 1 }] }] }, encoded: true,
        desc: "使出拍組招式後，會幫自己增加６條招式計量槽。"
      }),
      tile(1800101372, 3, -1, 5, 60, { moveLevel: 3, kind: "power", moveId: 113200, value: 25, name: "天下無雙的神招之蟲鳴：威力+25" }),
      tile(1800101373, -3, 2, 5, 60, { moveLevel: 3, kind: "power", moveId: 113200, value: 25, name: "天下無雙的神招之蟲鳴：威力+25" })
    ],
    "luckyExclusive": [
      {
        "id": 19023901,
        "name": "拍組招式後場地招式計量槽加速",
        "desc": "使出拍組招式後，會讓我方場地變成招式計量槽加速狀態。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ],
        "key": "arcLucky19023901"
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
      "同步招式依目前計量槽消耗量估算威力。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
