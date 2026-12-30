/* 美月＆西獅海壬 — 來源：brybry 2.75 遊戲資料表（trainerId 10123000002，初登場 v2.71.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10123000002",
    "releaseDate": "2026-08-01",
    "name": "美月＆西獅海壬",
    "short": "美月",
    "mon": "西獅海壬",
    "type": "fairy",
    "weak": "grass",
    "role": "field",
    "rarity": 5,
    "exRole": "tech",
    "tags": [
      "妖精",
      "阿羅拉",
      "主角",
      "愛好自然之人",
      "阿羅拉的冒險"
    ],
    "themeSkills": [
      {
        "tag": "妖精",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "阿羅拉",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "主角",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "愛好自然之人",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "阿羅拉的冒險",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        102,
        178,
        250,
        536,
        596,
        656,
        836
      ],
      "atk": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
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
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        18,
        42,
        63,
        151,
        171,
        191,
        251
      ],
      "spe": [
        10,
        50,
        89,
        243,
        275,
        307,
        403
      ]
    },
    "moves": [
      {
        "id": 583,
        "name": "嬉鬧",
        "desc": "有１０％的機率會降低對手的攻擊１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "phys",
        "power": 111,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1,
            "chance": 0.1
          }
        ]
      },
      {
        "id": 19680,
        "name": "妖精祈願",
        "desc": "將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "zone",
            "type": "fairy",
            "ex": false
          }
        ]
      },
      {
        "id": 6220,
        "name": "流暢優美之嬉鬧",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無降低對手的攻擊和特攻２階段。即使對象為複數，招式的威力也不會降低。使出此招式攻擊且自己的「妖精祈願」的剩餘次數為１以上時，會減少該使用次數１次並發揮下列所有效果。將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）提高我方全體拍組的下次物理招式威力增強１階段。",
        "group": "buddy",
        "type": "fairy",
        "cat": "phys",
        "power": 200,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -2,
            "chance": 1
          },
          {
            "op": "spendUse",
            "moveId": 19680,
            "effects": [
              {
                "op": "zone",
                "type": "fairy",
                "ex": false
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
        "requires": "ownMoveUsed",
        "requiresLabel": "自己使出１次招式時"
      },
      {
        "id": 11231,
        "name": "我稍微加快喔！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。讓我方變成下次效果絕佳威力提升狀態。提高我方的下次拍組招式威力增強５階段。",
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
          },
          {
            "op": "upNext",
            "n": 5,
            "cat": "sync",
            "who": "allyTarget"
          }
        ]
      }
    ],
    "sync": {
      "id": 128400,
      "name": "在月夜裡歌唱之妖精衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fairy",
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
        "id": 18126803,
        "name": "上場時攻擊６擊中要害率３↑",
        "desc": "上場時，會提高自己的攻擊６階段。上場時，會提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6,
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
        ]
      },
      {
        "id": 17097003,
        "name": "首次妖精祈願次數為０時物理增強Ｇ３",
        "desc": "當「妖精祈願」的使用次數首次變成０時，會提高我方全體拍組的下次物理招式威力增強３階段。",
        "triggers": [
          {
            "on": "firstDepleteMove",
            "moveId": 19680,
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "phys",
                "who": "allies"
              }
            ]
          }
        ]
      },
      {
        "id": 18129609,
        "name": "妖精領域時攻擊時防禦２↓９",
        "desc": "當領域為妖精領域且使出招式攻擊成功時，會降低對手的防禦２階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "zone",
              "type": "fairy"
            },
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -2,
                "chance": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1012300200, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1012300201, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1012300202, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1012300203, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1012300204, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1012300205, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1012300206, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1012300207, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1012300208, 2, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 583, value: 4, name: "嬉鬧：威力+4" }),
      tile(1012300209, 1, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 583, value: 4, name: "嬉鬧：威力+4" }),
      tile(1012300210, 1, -3, 5, 60, { moveLevel: 2, kind: "accuracy", moveId: 583, value: 10, name: "嬉鬧：命中率+10" }),
      tile(1012300211, 2, -3, 7, 84, {
        moveLevel: 2, moveId: 583, kind: "passive", name: "嬉鬧：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 583, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1012300212, 3, -3, 10, 120, {
        moveLevel: 2, moveId: 583, kind: "passive", name: "嬉鬧：攻擊時賦予束縛４",
        effect: {
          triggers: [{ on: "afterAttackHit", moveId: 583, do: [{ op: "status", who: "hitTargets", kind: "trap", chance: 0.5 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會讓對手陷入束縛狀態。"
      }),
      tile(1012300213, 2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊時攻擊下降９",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "atk", n: -1, chance: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      }),
      tile(1012300214, 3, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依對手特攻降幅威力↑",
        effect: { power: [{ scope: "move", stat: "spa", perStage: 0.05, cap: 0.3, target: "enemy" }] }, encoded: true,
        desc: "對手的特攻降低得越多，自己的招式的威力就提高得越多。"
      }),
      tile(1012300215, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1012300216, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1012300217, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1012300218, -3, 4, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1012300219, -2, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6220, value: 2, name: "流暢優美之嬉鬧：威力+2" }),
      tile(1012300220, -1, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6220, value: 2, name: "流暢優美之嬉鬧：威力+2" }),
      tile(1012300221, -3, 5, 3, 36, { moveLevel: 2, kind: "power", moveId: 6220, value: 2, name: "流暢優美之嬉鬧：威力+2" }),
      tile(1012300222, -2, 5, 7, 84, {
        moveLevel: 2, moveId: 19680, kind: "passive", name: "妖精祈願：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19680, do: [{ op: "restoreUse", moveId: 19680, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012300223, -1, 5, 7, 84, {
        moveLevel: 2, kind: "passive", name: "妖精領域時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "zone", type: "fairy" } }] }, encoded: true,
        desc: "當領域為妖精領域時，招式計量槽會累積得較快。"
      }),
      tile(1012300224, -3, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "妖精領域時間延長３",
        effect: { extends: [{ field: "zone", key: "fairy", sec: 30 }] }, encoded: true,
        desc: "領域變成妖精領域的瞬間在場上時，會延長妖精領域的持續時間。"
      }),
      tile(1012300225, -2, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "妖精領域時全種類下降無效Ｇ",
        effect: { teamStatImmune: ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"], immuneIf: { k: "zone", type: "fairy" } },
        encoded: true, desc: "當領域為妖精領域時，我方全體拍組所有的能力都不會降低。"
      }),
      tile(1012300226, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1012300227, 2, 1, 5, 60, { moveLevel: 1, kind: "passive", name: "攻擊下降無效", effect: { statImmune: ["atk"] }, encoded: true, desc: "攻擊不會降低。" }),
      tile(1012300228, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1012300229, 3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1012300230, 2, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6220, value: 2, name: "流暢優美之嬉鬧：威力+2" }),
      tile(1012300231, 1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6220, value: 2, name: "流暢優美之嬉鬧：威力+2" }),
      tile(1012300232, 3, 2, 7, 84, {
        moveLevel: 2, moveId: 6220, kind: "passive", name: "流暢優美之嬉鬧：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6220, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1012300233, 2, 3, 4, 48, { moveLevel: 2, kind: "stat", stat: "atk", value: 10, name: "攻擊+10" }),
      tile(1012300234, 1, 4, 8, 96, {
        moveLevel: 2, kind: "passive", name: "首次危機時ＨＰ回復２",
        effect: { triggers: [{ on: "firstPinch", do: [{ op: "healMaxHp", percent: 20 }] }] }, encoded: true,
        desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      }),
      tile(1012300235, 3, 3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依攻擊升幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "atk", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }] },
        encoded: true, desc: "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1012300236, 2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式後賦予物理增強(２)９",
        effect: { triggers: [{ on: "afterSync", do: [{ op: "upNext", n: 2, cat: "phys", who: "self" }] }] },
        encoded: true, desc: "使出拍組招式後，會提高自己的下次物理招式威力增強２階段。"
      }),
      tile(1012300237, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1012300238, -3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1012300239, -2, 0, 3, 36, { moveLevel: 1, kind: "power", moveId: 583, value: 4, name: "嬉鬧：威力+4" }),
      tile(1012300240, -1, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 583, value: 4, name: "嬉鬧：威力+4" }),
      tile(1012300241, -3, 0, 9, 108, {
        moveLevel: 2, moveId: 11231, kind: "passive", name: "我稍微加快喔！：我方中招後賦予物理增強(１)９",
        effect: { triggers: [{ on: "afterTrainer", moveId: 11231, do: [{ op: "upNext", n: 1, cat: "phys", who: "allyTarget" }] }] },
        encoded: true,
        desc: "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次物理招式威力增強１階段。"
      }),
      tile(1012300242, -2, -1, 7, 84, {
        moveLevel: 2, moveId: 11231, kind: "passive", name: "我稍微加快喔！：招式後場地招式計量槽加速９",
        effect: { triggers: [{ on: "afterTrainer", moveId: 11231, do: [{ op: "gaugeAccelField" }] }] }, encoded: true,
        desc: "招式成功時，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1012300243, -1, -2, 7, 84, {
        moveLevel: 2, moveId: 11231, kind: "passive", name: "我稍微加快喔！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 11231, do: [{ op: "restoreUse", moveId: 11231, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012300244, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後訓練家招式次數回復１",
        effect: {
          triggers: [
            {
              on: "afterSync", first: true,
              do: [{ op: "restoreUse", moveId: 11231, n: 1 }, { op: "restoreUse", moveId: 19680, n: 1 }]
            }
          ],
          notes: "這組的訓練家招式是「我稍微加快喔！」（11231）和道具「妖精祈願」（19680）。"
        },
        encoded: true, desc: "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      }),
      tile(1012300245, -2, -2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "我方引發天氣／場地／領域時賦予物理增強(１)９",
        effect: {
          triggers: [
            { on: "teamSetWeather", do: [{ op: "upNext", n: 1, cat: "phys", who: "self" }] },
            { on: "teamSetTerrain", do: [{ op: "upNext", n: 1, cat: "phys", who: "self" }] },
            { on: "teamSetZone", do: [{ op: "upNext", n: 1, cat: "phys", who: "self" }] }
          ]
        },
        encoded: true, desc: "當我方使天氣、場地或領域生效時，會提高自己的下次物理招式威力增強１階段。"
      }),
      tile(1012300246, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 128400, value: 25, name: "在月夜裡歌唱之妖精衝擊：威力+25" }),
      tile(1012300247, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 128400, value: 25, name: "在月夜裡歌唱之妖精衝擊：威力+25" })
    ],
    "luckyExclusive": [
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
      "道館模擬使用預設招式時間。"
    ],
    "category": "mix"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
