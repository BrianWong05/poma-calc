/* 小陽＆狙射樹梟 — 來源：brybry 2.75 遊戲資料表（trainerId 10122000002，初登場 v2.64.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10122000002",
    "releaseDate": "2026-01-01",
    "name": "小陽＆狙射樹梟",
    "short": "小陽",
    "mon": "狙射樹梟",
    "type": "ghost",
    "weak": "dark",
    "role": "field",
    "rarity": 5,
    "exRole": "strikeP",
    "tags": [
      "幽靈",
      "阿羅拉",
      "主角",
      "愛好自然之人",
      "阿羅拉的冒險"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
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
        99,
        175,
        247,
        533,
        593,
        653,
        833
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
        11,
        34,
        55,
        143,
        159,
        175,
        223
      ],
      "spa": [
        14,
        54,
        93,
        247,
        279,
        311,
        407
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
        11,
        48,
        84,
        227,
        255,
        283,
        367
      ]
    },
    "moves": [
      {
        "id": 421,
        "name": "暗影爪",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "ghost",
        "cat": "phys",
        "power": 40,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 19640,
        "name": "妖怪祈願",
        "desc": "將領域變成妖怪領域。（妖怪領域會提高幽靈屬性的攻擊的威力。）",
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
            "type": "ghost",
            "ex": false
          }
        ]
      },
      {
        "id": 6170,
        "name": "幽境之縫影",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】無降低對手的防禦１階段。讓對手陷入禁止替換狀態。即使對象為複數，招式的威力也不會降低。使出此招式攻擊且自己的「妖怪祈願」的剩餘次數為１以上時，會減少該使用次數１次並發揮下列所有效果。將領域變成妖怪領域。（妖怪領域會提高幽靈屬性的攻擊的威力。）提高自己的下次物理招式威力增強２階段。",
        "group": "buddy",
        "type": "ghost",
        "cat": "phys",
        "power": 200,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "restrained"
          },
          {
            "op": "spendUse",
            "moveId": 19640,
            "effects": [
              {
                "op": "zone",
                "type": "ghost",
                "ex": false
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              }
            ]
          }
        ],
        "opensOnceStatRaised": "atk"
      },
      {
        "id": 11226,
        "name": "射中給你看！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。讓我方變成下次計量槽消耗０狀態。提高我方的下次物理招式威力增強２階段。",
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
            "op": "freeNext",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "phys",
            "who": "allyTarget"
          }
        ]
      }
    ],
    "sync": {
      "id": 124500,
      "name": "奇襲射穿之幽靈衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ghost",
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
        "id": 17091502,
        "name": "首次妖怪祈願次數為０時物理增強２",
        "desc": "當「妖怪祈願」的使用次數首次變成０時，會提高自己的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "firstDepleteMove",
            "moveId": 19640,
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 18117009,
        "name": "攻擊禁止替換中的對手時攻擊特攻下降９",
        "desc": "當對手陷入禁止替換狀態且使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "restrained"
            },
            "do": [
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
        ],
        "notes": "「當對手陷入禁止替換狀態」看每個被打中的對手（hitTargetIf targetStatusKind restrained）。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1012200200, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1012200201, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1012200202, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1012200203, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1012200204, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1012200205, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1012200206, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1012200207, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1012200208, 2, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1012200209, 1, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 421, value: 4, name: "暗影爪：威力+4" }),
      tile(1012200210, 1, -3, 3, 36, { moveLevel: 2, kind: "power", moveId: 421, value: 4, name: "暗影爪：威力+4" }),
      tile(1012200211, 2, -3, 8, 96, {
        moveLevel: 2, moveId: 421, kind: "passive", name: "暗影爪：攻擊時賦予束縛４",
        effect: {
          triggers: [{ on: "afterAttackHit", moveId: 421, do: [{ op: "status", who: "hitTargets", kind: "trap", chance: 0.5 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會讓對手陷入束縛狀態。"
      }),
      tile(1012200212, 3, -3, 7, 84, {
        moveLevel: 2, moveId: 421, kind: "passive", name: "暗影爪：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 421, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1012200213, 2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次妖怪祈願次數為０時計數加速２",
        effect: { triggers: [{ on: "firstDepleteMove", moveId: 19640, do: [{ op: "syncCd", n: -2 }] }] },
        encoded: true,
        desc: "當「妖怪祈願」的使用次數首次變成０時，會讓發動拍組招式所需的行動數減少２次。"
      }),
      tile(1012200214, 3, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依攻擊升幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "atk", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }] },
        encoded: true, desc: "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1012200215, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1012200216, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1012200217, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1012200218, -3, 4, 5, 60, { moveLevel: 1, kind: "passive", name: "攻擊下降無效", effect: { statImmune: ["atk"] }, encoded: true, desc: "攻擊不會降低。" }),
      tile(1012200219, -2, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 421, value: 4, name: "暗影爪：威力+4" }),
      tile(1012200220, -1, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 421, value: 4, name: "暗影爪：威力+4" }),
      tile(1012200221, -3, 5, 3, 36, { moveLevel: 2, kind: "power", moveId: 421, value: 4, name: "暗影爪：威力+4" }),
      tile(1012200222, -2, 5, 7, 84, {
        moveLevel: 2, moveId: 11226, kind: "passive", name: "射中給你看！：招式後招式次數回復３",
        effect: { triggers: [{ on: "afterTrainer", moveId: 11226, do: [{ op: "restoreUse", moveId: 11226, n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012200223, -1, 5, 9, 108, {
        moveLevel: 2, moveId: 11226, kind: "passive", name: "射中給你看！：我方中招後賦予物理增強(１)９",
        effect: { triggers: [{ on: "afterTrainer", moveId: 11226, do: [{ op: "upNext", n: 1, cat: "phys", who: "allyTarget" }] }] },
        encoded: true,
        desc: "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次物理招式威力增強１階段。"
      }),
      tile(1012200224, -3, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式後賦予物理增強(２)９",
        effect: { triggers: [{ on: "afterSync", do: [{ op: "upNext", n: 2, cat: "phys", who: "self" }] }] },
        encoded: true, desc: "使出拍組招式後，會提高自己的下次物理招式威力增強２階段。"
      }),
      tile(1012200225, -2, 6, 10, 120, {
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
      tile(1012200226, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1012200227, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1012200228, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1012200229, 3, 1, 8, 96, {
        moveLevel: 1, kind: "passive", name: "一般屬性防守", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "可減輕受到一般屬性招式攻擊時的傷害。"
      }),
      tile(1012200230, 2, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6170, value: 3, name: "幽境之縫影：威力+3" }),
      tile(1012200231, 1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6170, value: 3, name: "幽境之縫影：威力+3" }),
      tile(1012200232, 3, 2, 3, 36, { moveLevel: 2, kind: "power", moveId: 6170, value: 3, name: "幽境之縫影：威力+3" }),
      tile(1012200233, 2, 3, 7, 84, {
        moveLevel: 2, moveId: 19640, kind: "passive", name: "妖怪祈願：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19640, do: [{ op: "restoreUse", moveId: 19640, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012200234, 1, 4, 9, 108, {
        moveLevel: 2, kind: "passive", name: "妖怪領域時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "zone", type: "ghost" } }] }, encoded: true,
        desc: "當領域為妖怪領域時，招式計量槽會累積得較快。"
      }),
      tile(1012200235, 3, 3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊時防禦下降９",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "def", n: -1, chance: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的防禦１階段。"
      }),
      tile(1012200236, 2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "妖怪領域時間延長３",
        effect: { extends: [{ field: "zone", key: "ghost", sec: 30 }], notes: "妖怪領域時間延長３以 30 秒表示（等級 ３ × 10 秒）。" },
        encoded: true, desc: "領域變成妖怪領域的瞬間在場上時，會延長妖怪領域的持續時間。"
      }),
      tile(1012200237, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1012200238, -3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1012200239, -2, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1012200240, -1, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 6170, value: 3, name: "幽境之縫影：威力+3" }),
      tile(1012200241, -3, 0, 3, 36, { moveLevel: 2, kind: "power", moveId: 6170, value: 3, name: "幽境之縫影：威力+3" }),
      tile(1012200242, -2, -1, 7, 84, {
        moveLevel: 2, moveId: 6170, kind: "passive", name: "幽境之縫影：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6170, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1012200243, -1, -2, 9, 108, {
        moveLevel: 2, kind: "passive", name: "攻擊禁止替換中的對手時下次不消耗計量槽４",
        effect: {
          triggers: [
            {
              on: "afterAttackHit", if: { k: "targetStatusKind", kind: "restrained" },
              do: [{ op: "freeNext", who: "self", chance: 0.5 }]
            }
          ],
          notes: "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。「當對手陷入禁止替換狀態」看攻擊的目標（targetStatusKind restrained）。"
        },
        encoded: true,
        desc: "當對手陷入禁止替換狀態且使出招式攻擊成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      }),
      tile(1012200244, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後訓練家招式次數回復１",
        effect: {
          triggers: [
            {
              on: "afterSync", first: true,
              do: [{ op: "restoreUse", moveId: 11226, n: 1 }, { op: "restoreUse", moveId: 19640, n: 1 }]
            }
          ],
          notes: "這組的訓練家招式是「射中給你看！」（11226）和道具「妖怪祈願」（19640）。"
        },
        encoded: true, desc: "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      }),
      tile(1012200245, -2, -2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "對手禁止替換時威力提升３",
        effect: {
          power: [{ scope: "move", value: 0.3, cond: { k: "targetStatusKind", kind: "restrained" } }],
          notes: "等級 3 → 招式威力 +30%（通用規則：等級 × 10%，和 PoMaTools 相同），條件看攻擊的目標。"
        },
        encoded: true, desc: "當對手陷入禁止替換狀態時，會提高自己的招式的威力。"
      }),
      tile(1012200246, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 124500, value: 25, name: "奇襲射穿之幽靈衝擊：威力+25" }),
      tile(1012200247, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 124500, value: 25, name: "奇襲射穿之幽靈衝擊：威力+25" })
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
      "道館模擬使用預設招式時間。",
      "幽境之縫影讓命中的對手陷入禁止替換狀態（到該對手使出寶可夢招式 5 次；PasioNavi 的值，遊戲資料沒寫，對戰設定可以改）。被動「攻擊禁止替換中的對手時攻擊特攻下降９」、石盤「攻擊禁止替換中的對手時下次不消耗計量槽４」（50% 機率）和「對手禁止替換時威力提升３」都看對手是否禁止替換。"
    ],
    "category": "mix"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
