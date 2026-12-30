/* 葉子＆水箭龜 — 來源：brybry 2.75 遊戲資料表（trainerId 10017000002，初登場 v2.48.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10017000002",
    "releaseDate": "2024-09-01",
    "name": "葉子＆水箭龜",
    "short": "葉子",
    "mon": "水箭龜",
    "type": "water",
    "weak": "grass",
    "role": "field",
    "rarity": 5,
    "exRole": "strikeS",
    "tags": [
      "水",
      "關都",
      "主角",
      "真新鎮"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "關都",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "主角",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "真新鎮",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        106,
        184,
        259,
        556,
        620,
        684,
        876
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
        14,
        38,
        59,
        147,
        167,
        187,
        247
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
        12,
        49,
        85,
        228,
        256,
        284,
        368
      ]
    },
    "moves": [
      {
        "id": 352,
        "name": "水之波動",
        "desc": "有２０％的機率會讓對手陷入混亂狀態。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 47,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 0.2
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
        "id": 10177,
        "name": "欲罷不能……！",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高我方的防禦４階段。讓我方變成挺住狀態。",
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
            "stat": "def",
            "n": 4
          }
        ]
      },
      {
        "id": 6081,
        "name": "全力加農水炮",
        "desc": "【開放條件】天氣變成下雨時【封印條件】下雨被解除時降低對手的攻擊和特攻１階段。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "water",
        "cat": "spec",
        "power": 180,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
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
        ],
        "requires": "rain",
        "requiresLabel": "天氣變成下雨時"
      }
    ],
    "sync": {
      "id": 109900,
      "name": "轟隆貫穿之水之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "water",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7024,
      "name": "極巨水流",
      "desc": "會將天氣變成下雨。",
      "group": "max",
      "type": "water",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "weather",
          "key": "rain",
          "ex": false
        }
      ]
    },
    "passives": [
      {
        "id": 99014201,
        "name": "關都冒險的收穫",
        "desc": "招式必定會命中。除了特定情況之外，只要寶可夢招式、拍組招式或拍組極巨化招式的攻擊命中就必定會擊中要害。",
        "sureHit": true,
        "alwaysCritScope": "all"
      },
      {
        "id": 18116604,
        "name": "上場時特攻特防提升４",
        "desc": "上場時，會提高自己的特攻和特防４階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 4,
                "chance": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spd",
                "n": 4,
                "chance": 1
              }
            ]
          }
        ]
      },
      {
        "id": 18046409,
        "name": "攻擊時特防下降９",
        "desc": "使出招式攻擊成功時，會降低對手的特防１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1,
                "chance": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1001700200, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1001700201, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1001700202, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1001700203, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1001700204, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1001700205, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1001700206, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1001700207, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1001700208, 2, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 352, value: 4, name: "水之波動：威力+4" }),
      tile(1001700209, 1, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 352, value: 4, name: "水之波動：威力+4" }),
      tile(1001700210, 1, -3, 8, 96, {
        moveLevel: 2, moveId: 352, kind: "passive", name: "水之波動：妨害機率提升２",
        effect: {
          statusChanceMultiplier: 3, statusFamily: "interference",
          notes: "妨害機率提升２：依官方效果資料 22010202，成功率變成 3 倍（水之波動的混亂 20% 變 60%）。"
        },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1001700211, 2, -3, 7, 84, {
        moveLevel: 2, moveId: 352, kind: "passive", name: "水之波動：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 352, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1001700212, 3, -3, 3, 36, { moveLevel: 2, kind: "power", moveId: 352, value: 4, name: "水之波動：威力+4" }),
      tile(1001700213, 2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊時特防下降９",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "spd", n: -1, chance: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特防１階段。"
      }),
      tile(1001700214, 3, -4, 8, 96, {
        moveLevel: 3, kind: "passive", name: "拍組極巨化招式效果絕佳時威力提升３",
        effect: { power: [{ scope: "max", value: 0.3, cond: "superEffective" }] }, encoded: true,
        desc: "當效果絕佳時，會提高該拍組極巨化招式的威力。"
      }),
      tile(1001700215, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1001700216, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1001700217, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1001700218, -3, 4, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1001700219, -2, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6081, value: 3, name: "全力加農水炮：威力+3" }),
      tile(1001700220, -1, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6081, value: 3, name: "全力加農水炮：威力+3" }),
      tile(1001700221, -3, 5, 10, 120, {
        moveLevel: 2, moveId: 19000, kind: "passive", name: "傷藥：ＨＰ回復招式回復量增加１", effect: { notes: "此效果尚未模擬。" },
        encoded: false, desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1001700222, -2, 5, 9, 108, {
        moveLevel: 2, kind: "passive", name: "下雨時異常無效",
        effect: { immune: ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"], immuneIf: "rain" },
        encoded: true, desc: "當天氣為下雨時，不會陷入異常狀態。"
      }),
      tile(1001700223, -1, 5, 9, 108, {
        moveLevel: 2, kind: "passive", name: "下雨時攻擊招式威力↓２", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當天氣為下雨時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1001700224, -3, 6, 7, 84, {
        moveLevel: 3, moveId: 19000, kind: "passive", name: "傷藥：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1001700225, -2, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "下雨時威力提升３",
        effect: { power: [{ scope: "move", value: 0.3, cond: "rain" }] }, encoded: true, desc: "當天氣為下雨時，會提高招式的威力。"
      }),
      tile(1001700226, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1001700227, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1001700228, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1001700229, 3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1001700230, 2, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6081, value: 3, name: "全力加農水炮：威力+3" }),
      tile(1001700231, 1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6081, value: 3, name: "全力加農水炮：威力+3" }),
      tile(1001700232, 3, 2, 3, 36, { moveLevel: 2, kind: "power", moveId: 6081, value: 3, name: "全力加農水炮：威力+3" }),
      tile(1001700233, 2, 3, 7, 84, {
        moveLevel: 2, moveId: 6081, kind: "passive", name: "全力加農水炮：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6081, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1001700234, 1, 4, 9, 108, {
        moveLevel: 2, kind: "passive", name: "攻擊時特攻提升４",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "self", stat: "spa", n: 1, chance: 0.5 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會提高自己的特攻１階段。"
      }),
      tile(1001700235, 3, 3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組極巨化招式後計數加速２",
        effect: { triggers: [{ on: "afterMax", do: [{ op: "syncCd", n: -2 }] }] }, encoded: true,
        desc: "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      }),
      tile(1001700236, 2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依特攻升幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "spa", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }] },
        encoded: true, desc: "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1001700237, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1001700238, -3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1001700239, -2, 0, 3, 36, { moveLevel: 1, kind: "power", moveId: 352, value: 4, name: "水之波動：威力+4" }),
      tile(1001700240, -1, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 352, value: 4, name: "水之波動：威力+4" }),
      tile(1001700241, -3, 0, 7, 84, {
        moveLevel: 2, moveId: 10177, kind: "passive", name: "欲罷不能……！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 10177, do: [{ op: "restoreUse", moveId: 10177, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1001700242, -2, -1, 8, 96, {
        moveLevel: 2, kind: "passive", name: "下雨時招式計量槽加速２", effect: { gaugeAccel: [{ n: 2, cond: "rain" }] },
        encoded: true, desc: "當天氣為下雨時，招式計量槽會累積得較快。"
      }),
      tile(1001700243, -1, -2, 4, 48, { moveLevel: 2, kind: "stat", stat: "spa", value: 10, name: "特攻+10" }),
      tile(1001700244, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式及拍組極巨化招式後賦予特殊增強(２)９",
        effect: {
          triggers: [
            { on: "afterSync", do: [{ op: "upNext", n: 2, cat: "spec", who: "self" }] },
            { on: "afterMax", do: [{ op: "upNext", n: 2, cat: "spec", who: "self" }] }
          ]
        },
        encoded: true, desc: "使出拍組招式或拍組極巨化招式後，會提高自己的下次特殊招式威力增強２階段。"
      }),
      tile(1001700245, -2, -2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "下雨時拍組招式提升５",
        effect: { id: null, power: [{ scope: "sync", value: 0.5, cond: "rain" }], notes: "下雨時拍組招式威力 +50%。" },
        encoded: true, desc: "當天氣為下雨時，會提高拍組招式的威力。"
      }),
      tile(1001700246, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 109900, value: 25, name: "轟隆貫穿之水之光線：威力+25" }),
      tile(1001700247, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 109900, value: 25, name: "轟隆貫穿之水之光線：威力+25" })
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
