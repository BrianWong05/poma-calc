/* 阿爾套裝卡露妮＆沙奈朵 — 來源：brybry 遊戲資料表（trainerId 10158900000，初登場 v2.70.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10158900000",
    "releaseDate": "2026-07-18",
    "name": "阿爾套裝卡露妮＆沙奈朵",
    "short": "阿爾套裝卡露妮",
    "mon": "沙奈朵",
    "type": "fairy",
    "weak": "ghost",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "strikeS",
    "tags": [
      "妖精",
      "卡洛斯",
      "冠軍",
      "阿爾套裝",
      "表演家"
    ],
    "themeSkills": [
      {
        "tag": "妖精",
        "hp": 24,
        "atk": 24,
        "type": "fairy"
      },
      {
        "tag": "卡洛斯",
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
        "tag": "表演家",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        95,
        173,
        248,
        545,
        609,
        673,
        865
      ],
      "atk": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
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
        19,
        46,
        70,
        169,
        189,
        209,
        269
      ],
      "spe": [
        14,
        57,
        96,
        261,
        297,
        333,
        441
      ]
    },
    "moves": [
      {
        "id": 6207,
        "name": "聖光之魔法閃耀",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】無降低對手的特防２階段。即使對象為複數，招式的威力也不會降低。當沙奈朵已經變成超級沙奈朵時，還會再減少使用２條招式計量槽。",
        "group": "buddy",
        "type": "fairy",
        "cat": "spec",
        "power": 200,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          }
        ],
        "opensOnceStatRaised": "spa",
        "megaGaugeReduction": 2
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
        "id": 6208,
        "name": "月亮之力・天輪",
        "desc": "【開放條件】當沙奈朵已經變成超級沙奈朵時【封印條件】無攻擊必定會命中。自己的下次拍組招式威力增強提高得越多，威力就越大。有３０％的機率會降低對手的特攻１階段。即使對象為複數，招式的威力與追加效果的成功率也不會降低。消耗自己的所有下次拍組招式威力增強。",
        "group": "buddy",
        "type": "fairy",
        "cat": "spec",
        "power": 300,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "noSpread": true,
        "onUse": [
          {
            "op": "clearSyncBoost"
          }
        ],
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1,
            "chance": 0.3
          }
        ],
        "requires": {
          "k": "mega"
        },
        "requiresLabel": "需要超級進化",
        "powerBySyncBoost": true
      },
      {
        "id": 11588,
        "name": "展現生命的光輝！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。讓自己變成附帶回復狀態。讓自己變成下次傷害防禦狀態。讓自己變成挺住狀態。當沙奈朵已經變成超級沙奈朵時，還會再提高自己的下次特殊招式威力增強３階段。",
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
            "op": "upNext",
            "n": 3,
            "cat": "spec",
            "who": "self",
            "if": {
              "k": "mega"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 65100,
      "name": "剎那光芒的神招之月亮之力",
      "desc": "變成超級沙奈朵直到對戰結束。提高自己的下次拍組招式威力增強１０階段。",
      "group": "sync",
      "type": "fairy",
      "cat": "spec",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        },
        {
          "op": "upNext",
          "n": 10,
          "cat": "sync",
          "who": "self"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 29011201,
        "name": "妖精神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有妖精標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "妖精",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 29021201,
        "name": "妖精制裁",
        "desc": "首次上場時，會提高我方全體拍組的妖精屬性抵抗１階段。首次上場時，會降低對手全體拍組的妖精屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "fairy",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "提高我方的屬性抵抗：不計算我方受到的傷害。"
      },
      {
        "id": 99044001,
        "name": "高潔的大銀幕開演",
        "desc": "上場時，會讓發動拍組招式所需的行動數減少３次。上場時，會提高自己的特攻６階段。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -3
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
              }
            ]
          }
        ]
      },
      {
        "id": 99044101,
        "name": "永遠耀眼的演技",
        "desc": "我方隊伍使出拍組招式後，會減少自己的「妖精祈願」的使用次數１次並將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）領域變成妖精領域的瞬間在場上時，會延長妖精領域的持續時間。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "spendUse",
                "moveId": 19680,
                "effects": [
                  {
                    "op": "zone",
                    "type": "fairy",
                    "ex": false
                  }
                ]
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "zone",
            "key": "fairy",
            "sec": 30
          }
        ]
      },
      {
        "id": 17095709,
        "name": "我方引發妖精領域時賦予特殊增強(２)９",
        "desc": "當我方使妖精領域生效時，會提高自己的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "teamSetZone",
            "zoneType": "fairy",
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
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1015890000, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1015890001, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1015890002, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1015890003, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1015890004, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1015890005, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1015890006, 0, -2, 0, 5, { moveLevel: 2, kind: "stat", stat: "spa", value: 20, name: "特攻+20" }),
      tile(1015890007, 0, -3, 0, 5, { moveLevel: 3, kind: "power", moveId: 65100, value: 50, name: "剎那光芒的神招之月亮之力：威力+50" }),
      tile(1015890008, 0, -4, 0, 5, {
        moveLevel: 4, moveId: 6208, kind: "passive", name: "月亮之力・天輪：首次招式後招式次數回復１",
        effect: {
          triggers: [
            {
              on: "afterMove", firstMoveUse: true, requireHit: true, moveId: 6208,
              do: [{ op: "restoreUse", moveId: 6208, n: 1, chance: 1 }]
            }
          ]
        },
        encoded: true, desc: "首次招式成功時，會幫該招式的使用次數回復１次。"
      }),
      tile(1015890009, 0, -5, 0, 5, {
        moveLevel: 5, kind: "passive", name: "首次拍組招式後氣魄↑１",
        effect: { triggers: [{ on: "afterSync", first: true, do: [{ op: "syncBuff", n: 1 }] }] }, encoded: true,
        desc: "首次使出拍組招式時，會提高我方隊伍的氣魄１階段。"
      }),
      tile(1015890010, 1, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1015890011, 2, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1015890012, 3, -2, 5, 60, { moveLevel: 1, kind: "passive", name: "特攻下降無效", effect: { statImmune: ["spa"] }, encoded: true, desc: "特攻不會降低。" }),
      tile(1015890013, 2, -3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6207, value: 3, name: "聖光之魔法閃耀：威力+3" }),
      tile(1015890014, 3, -3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1015890015, 2, -4, 8, 96, {
        moveLevel: 2, kind: "passive", name: "妖精領域時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "zone", type: "fairy" } }] }, encoded: true,
        desc: "當領域為妖精領域時，招式計量槽會累積得較快。"
      }),
      tile(1015890016, 3, -4, 3, 36, { moveLevel: 2, kind: "power", moveId: 6207, value: 3, name: "聖光之魔法閃耀：威力+3" }),
      tile(1015890017, 3, -5, 7, 84, {
        moveLevel: 2, moveId: 6207, kind: "passive", name: "聖光之魔法閃耀：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6207, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1015890018, 1, -4, 10, 120, {
        moveLevel: 3, moveId: 6207, kind: "passive", name: "聖光之魔法閃耀：對手場上１隻寶可夢時攻擊時賦予特殊增強(１)９",
        effect: {
          triggers: [
            {
              on: "afterAttackHit", moveId: 6207, if: { k: "enemyCount", n: 1 },
              do: [{ op: "upNext", n: 1, cat: "spec", who: "self" }]
            }
          ]
        },
        encoded: true,
        desc: "當對手的場地上只有１隻寶可夢且使出招式攻擊成功時，會提高自己的下次特殊招式威力增強１階段。"
      }),
      tile(1015890019, 2, -5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依特攻升幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "spa", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }] },
        encoded: true, desc: "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1015890020, -2, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1015890021, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1015890022, -2, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6208, value: 3, name: "月亮之力・天輪：威力+3" }),
      tile(1015890023, -1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6208, value: 3, name: "月亮之力・天輪：威力+3" }),
      tile(1015890024, -1, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6208, value: 3, name: "月亮之力・天輪：威力+3" }),
      tile(1015890025, -3, 3, 7, 84, {
        moveLevel: 2, kind: "passive", name: "首次上場時場地招式計量槽加速",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "gaugeAccelField" }] }] }, encoded: true,
        desc: "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1015890026, -3, 4, 7, 84, {
        moveLevel: 2, moveId: 19680, kind: "passive", name: "妖精祈願：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19680, do: [{ op: "restoreUse", moveId: 19680, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1015890027, -2, 4, 8, 96, {
        moveLevel: 2, kind: "passive", name: "妖精領域時攻擊招式↓２", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當領域為妖精領域時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1015890028, -3, 5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後場地變成卡洛斯鬥陣（特殊）",
        effect: {
          triggers: [
            {
              on: "afterSync", first: true,
              do: [{ op: "circle", key: "kalos_spec", name: "卡洛斯鬥陣（特殊）", cat: "spec", tag: "卡洛斯" }]
            }
          ]
        },
        encoded: true, desc: "首次使出拍組招式時，會讓我方場地變成卡洛斯鬥陣（特殊）。"
      }),
      tile(1015890029, -2, 5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "卡洛斯鬥陣（特殊）時間延長５",
        effect: { extends: [{ field: "circle", key: "kalos_spec", sec: 50 }] }, encoded: true,
        desc: "我方場地變成卡洛斯鬥陣（特殊）的瞬間在場上時，會延長卡洛斯鬥陣（特殊）的持續時間。"
      }),
      tile(1015890030, 2, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1015890031, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1015890032, 2, 1, 3, 36, { moveLevel: 1, kind: "power", moveId: 6207, value: 3, name: "聖光之魔法閃耀：威力+3" }),
      tile(1015890033, 1, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6207, value: 3, name: "聖光之魔法閃耀：威力+3" }),
      tile(1015890034, 1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6207, value: 3, name: "聖光之魔法閃耀：威力+3" }),
      tile(1015890035, 3, 0, 4, 48, { moveLevel: 2, kind: "stat", stat: "hp", value: 20, name: "HP+20" }),
      tile(1015890036, 3, 1, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除妨害狀態", effect: { cureFirst: "interference" }, encoded: true,
        desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1015890037, 2, 2, 9, 108, {
        moveLevel: 2, kind: "passive", name: "上場時下次計量槽消耗０",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "freeNext", who: "self" }] }] }, encoded: true,
        desc: "上場時，會讓自己變成下次計量槽消耗０狀態。"
      }),
      tile(1015890038, 3, 2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊時特攻２↓９",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "spa", n: -2, chance: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特攻２階段。"
      }),
      tile(1015890039, 2, 3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依對手特防降幅威力↑",
        effect: { power: [{ scope: "move", stat: "spd", perStage: 0.05, cap: 0.3, target: "enemy" }] }, encoded: true,
        desc: "對手的特防降低得越多，自己的招式的威力就提高得越多。"
      }),
      tile(1015890040, -2, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1015890041, -1, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1015890042, -3, 1, 8, 96, {
        moveLevel: 1, kind: "passive", name: "龍屬性防守", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "可減輕受到龍屬性招式攻擊時的傷害。"
      }),
      tile(1015890043, -3, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1015890044, -2, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 6208, value: 3, name: "月亮之力・天輪：威力+3" }),
      tile(1015890045, -3, -1, 3, 36, { moveLevel: 2, kind: "power", moveId: 6208, value: 3, name: "月亮之力・天輪：威力+3" }),
      tile(1015890046, -2, -2, 8, 96, {
        moveLevel: 2, kind: "passive", name: "妖精領域時ＨＰ回復１", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當領域為妖精領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1015890047, -3, -2, 7, 84, {
        moveLevel: 2, moveId: 6208, kind: "passive", name: "月亮之力・天輪：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6208, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1015890048, -1, -3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式後賦予特殊增強(１)９",
        effect: { triggers: [{ on: "afterSync", do: [{ op: "upNext", n: 1, cat: "spec", who: "self" }] }] },
        encoded: true, desc: "使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      }),
      tile(1015890049, -2, -3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次上場時變成妖精領域",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "zone", type: "fairy", ex: false }] }] }, encoded: true,
        desc: "首次上場時，會將領域變成妖精領域。（妖精領域會提高妖精屬性的攻擊的威力。）"
      }),
      tile(1015890050, 3, -1, 5, 60, { moveLevel: 3, kind: "power", moveId: 65100, value: 25, name: "剎那光芒的神招之月亮之力：威力+25" }),
      tile(1015890051, -3, 2, 5, 60, { moveLevel: 3, kind: "power", moveId: 65100, value: 25, name: "剎那光芒的神招之月亮之力：威力+25" })
    ],
    "luckyExclusive": [
      {
        "id": 16016404,
        "name": "妖精領域時拍組招式威力提升４",
        "desc": "當領域為妖精領域時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "zone",
              "type": "fairy"
            }
          }
        ],
        "key": "arcLucky16016404"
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
    "megaScale": {
      "atk": 110,
      "def": 110,
      "spa": 110,
      "spd": 110,
      "spe": 110
    },
    "notes": [
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "依降階或下次拍組招式威力增強計算的招式威力目前使用估算倍率。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
