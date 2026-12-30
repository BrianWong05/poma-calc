/* 葉子＆大針蜂 — 來源：brybry 遊戲資料表（trainerId 10017000003，初登場 v2.72.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10017000003",
    "releaseDate": "2026-09-01",
    "name": "葉子＆大針蜂",
    "short": "葉子",
    "mon": "大針蜂",
    "type": "bug",
    "weak": "fire",
    "role": "field",
    "exRole": "sprint",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "蟲",
      "關都",
      "主角",
      "真新鎮"
    ],
    "themeSkills": [
      {
        "tag": "蟲",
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
        96,
        172,
        244,
        530,
        590,
        650,
        830
      ],
      "atk": [
        12,
        74,
        131,
        362,
        410,
        458,
        602
      ],
      "def": [
        10,
        31,
        49,
        126,
        142,
        158,
        206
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
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spe": [
        15,
        61,
        103,
        268,
        304,
        340,
        448
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 120
    },
    "moves": [
      {
        "id": 641,
        "name": "猛撲",
        "desc": "降低對手的攻擊１階段。",
        "group": "move",
        "type": "bug",
        "cat": "phys",
        "power": 80,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -3
          }
        ],
        "notes": "「威力超級猛烈的毒針」的三倍降階已直接套用；三倍威力記在該被動技能上。"
      },
      {
        "id": 19021,
        "name": "防禦強化Ｇ",
        "desc": "提高我方全體拍組的防禦２階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2,
            "chance": 1
          }
        ]
      },
      {
        "id": 6237,
        "name": "凶毒之雙針",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】無連續攻擊２次。攻擊必定會命中。讓對手陷入劇毒狀態。有５０％的機率會讓對手陷入畏縮狀態。有５０％的機率會讓對手陷入混亂狀態。有５０％的機率會讓對手陷入束縛狀態。首次使出此招式攻擊成功時，會將領域變成ＥＸ玉蟲領域。（ＥＸ玉蟲領域會提高蟲屬性的攻擊的威力。）",
        "group": "buddy",
        "type": "bug",
        "cat": "phys",
        "power": 310,
        "acc": 0,
        "gauge": 3,
        "uses": 3,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "toxic",
            "chance": 1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.5
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 0.5
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap",
            "chance": 0.5
          }
        ],
        "opensOnceStatRaised": "atk",
        "hits": 2,
        "onFirstHit": [
          {
            "op": "zone",
            "type": "bug",
            "ex": true
          }
        ]
      },
      {
        "id": 10176,
        "name": "愛因人而異！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。提高我方的攻擊４階段。提高我方的擊中要害率３階段。",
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
            "stat": "crit",
            "n": 3,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 66400,
      "name": "從常青森林就相伴左右之蟲之衝擊",
      "desc": "變成超級大針蜂直到對戰結束。",
      "group": "sync",
      "type": "bug",
      "cat": "phys",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "oppAll",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "noSpread": true,
      "notes": "「威力超級猛烈的毒針」讓拍組招式攻擊全體且威力不降低，已直接套用。"
    },
    "max": null,
    "passives": [
      {
        "id": 99050201,
        "name": "威力超級猛烈的毒針",
        "desc": "讓自己的「猛撲」的威力變成３倍。當「猛撲」的追加效果降低對手的能力時，會讓能力降低的階段變成３倍。拍組招式的攻擊對象會變成全體。受到此被動技能效果影響的拍組招式的攻擊，即使對象為複數，威力也不會降低。",
        "notes": "三倍降階和拍組招式全體化已直接套用在招式上。三倍威力以 +200% 計入加算（pasionavi 與 PoMaTools 都這樣算）。",
        "power": [
          {
            "scope": "move",
            "moveId": 641,
            "value": 2
          }
        ]
      },
      {
        "id": 18130606,
        "name": "首次拍組招式後速度↑Ｇ６",
        "desc": "首次使出拍組招式時，會提高我方全體拍組的速度６階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 6,
                "chance": 1
              }
            ]
          }
        ]
      },
      {
        "id": 13086701,
        "name": "依我方速度升幅威力↑",
        "desc": "當我方的速度提高得越多，該我方拍組的招式的威力就提高得越多。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "perStage": 0.05,
            "stat": "spe",
            "cap": 0.3
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1001700300, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1001700301, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1001700302, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1001700303, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1001700304, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1001700305, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1001700306, -4, 2, 0, 5, { moveLevel: 1, kind: "power", moveId: 66400, value: 30, name: "從常青森林就相伴左右之蟲之衝擊：威力+30" }),
      tile(1001700307, -4, 3, 0, 5, { moveLevel: 1, kind: "power", moveId: 66400, value: 30, name: "從常青森林就相伴左右之蟲之衝擊：威力+30" }),
      tile(1001700308, -4, 4, 0, 5, { moveLevel: 1, kind: "power", moveId: 66400, value: 30, name: "從常青森林就相伴左右之蟲之衝擊：威力+30" }),
      tile(1001700309, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1001700310, 3, -2, 5, 60, { moveLevel: 1, kind: "passive", name: "攻擊下降無效", effect: { statImmune: ["atk"] }, encoded: true, desc: "攻擊不會降低。" }),
      tile(1001700311, 2, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 641, value: 3, name: "猛撲：威力+3" }),
      tile(1001700312, 1, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 641, value: 3, name: "猛撲：威力+3" }),
      tile(1001700313, 1, -3, 7, 84, {
        moveLevel: 2, moveId: 641, kind: "passive", name: "猛撲：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 641, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1001700314, 2, -3, 8, 96, {
        moveLevel: 2, kind: "passive", name: "玉蟲領域時ＨＰ回復１", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當領域為玉蟲領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1001700315, 3, -3, 3, 36, { moveLevel: 2, kind: "power", moveId: 641, value: 3, name: "猛撲：威力+3" }),
      tile(1001700316, 2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "命中時防禦下降９",
        effect: {
          triggers: [
            { on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "def", n: -1 }] },
            { on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "def", n: -1 }], moveId: 6237 }
          ]
        },
        encoded: true,
        desc: "使出招式攻擊命中時，會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都會降低對手的防禦１階段。"
      }),
      tile(1001700317, 3, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "玉蟲領域時威力提升３",
        effect: { power: [{ scope: "move", value: 0.3, cond: { k: "zone", type: "bug" } }] }, encoded: true,
        desc: "當領域為玉蟲領域時，會提高招式的威力。"
      }),
      tile(1001700318, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1001700319, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1001700320, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1001700321, -3, 4, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1001700322, -2, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6237, value: 2, name: "凶毒之雙針：威力+2" }),
      tile(1001700323, -1, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6237, value: 2, name: "凶毒之雙針：威力+2" }),
      tile(1001700324, -3, 5, 3, 36, { moveLevel: 2, kind: "power", moveId: 6237, value: 2, name: "凶毒之雙針：威力+2" }),
      tile(1001700325, -2, 5, 9, 108, {
        moveLevel: 2, kind: "passive", name: "玉蟲領域時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "zone", type: "bug" } }] }, encoded: true,
        desc: "當領域為玉蟲領域時，招式計量槽會累積得較快。"
      }),
      tile(1001700326, -1, 5, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除妨害狀態", effect: { cureFirst: "interference" }, encoded: true,
        desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1001700327, -3, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "玉蟲領域時間延長３",
        effect: { extends: [{ field: "zone", key: "bug", sec: 30 }] }, encoded: true,
        desc: "領域變成玉蟲領域的瞬間在場上時，會延長玉蟲領域的持續時間。"
      }),
      tile(1001700328, -2, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊提升時拍組招式威力提升５",
        effect: { power: [{ scope: "sync", value: 0.5, cond: { k: "selfStatUp", stat: "atk" } }] }, encoded: true,
        desc: "當自己的攻擊提高時，會提高拍組招式的威力。"
      }),
      tile(1001700329, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1001700330, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1001700331, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1001700332, 3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1001700333, 2, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6237, value: 2, name: "凶毒之雙針：威力+2" }),
      tile(1001700334, 1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6237, value: 2, name: "凶毒之雙針：威力+2" }),
      tile(1001700335, 3, 2, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除異常狀態", effect: { cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1001700336, 2, 3, 7, 84, {
        moveLevel: 2, moveId: 6237, kind: "passive", name: "凶毒之雙針：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6237, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1001700337, 1, 4, 7, 84, {
        moveLevel: 2, moveId: 10176, kind: "passive", name: "愛因人而異！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 10176, do: [{ op: "restoreUse", moveId: 10176, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1001700338, 3, 3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊時速度提升Ｇ９",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "allies", stat: "spe", n: 1, chance: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。"
      }),
      tile(1001700339, 2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "對手妨害狀態時拍組招式提升９",
        effect: { power: [{ scope: "sync", value: 0.9, cond: "targetInterference" }] }, encoded: true,
        desc: "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      }),
      tile(1001700340, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1001700341, -3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1001700342, -2, 0, 3, 36, { moveLevel: 1, kind: "power", moveId: 641, value: 3, name: "猛撲：威力+3" }),
      tile(1001700343, -1, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 641, value: 3, name: "猛撲：威力+3" }),
      tile(1001700344, -3, 0, 4, 48, { moveLevel: 2, kind: "stat", stat: "atk", value: 10, name: "攻擊+10" }),
      tile(1001700345, -2, -1, 7, 84, {
        moveLevel: 2, moveId: 19021, kind: "passive", name: "防禦強化Ｇ：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19021, do: [{ op: "restoreUse", moveId: 19021, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1001700346, -1, -2, 8, 96, {
        moveLevel: 2, moveId: 19021, kind: "passive", name: "防禦強化Ｇ：招式後防禦提升Ｇ１",
        effect: {
          triggers: [{ on: "afterTrainer", moveId: 19021, do: [{ op: "stat", who: "allies", stat: "def", n: 1, chance: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的防禦１階段。"
      }),
      tile(1001700347, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次上場時計數加速１",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "syncCd", n: -1 }] }] }, encoded: true,
        desc: "首次上場時，發動拍組招式所需的行動數會減少１次。"
      }),
      tile(1001700348, -2, -2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "上場時攻擊提升２",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "atk", n: 2, chance: 1 }] }] },
        encoded: true, desc: "上場時，會提高自己的攻擊２階段。"
      }),
      tile(1001700349, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 66400, value: 25, name: "從常青森林就相伴左右之蟲之衝擊：威力+25" }),
      tile(1001700350, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 66400, value: 25, name: "從常青森林就相伴左右之蟲之衝擊：威力+25" })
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
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
