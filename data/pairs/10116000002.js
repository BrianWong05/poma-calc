/* 小光＆帝王拿波 — 來源：brybry 2.75 遊戲資料表（trainerId 10116000002，初登場 v2.56.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10116000002",
    "releaseDate": "2025-05-01",
    "name": "小光＆帝王拿波",
    "short": "小光",
    "mon": "帝王拿波",
    "type": "steel",
    "weak": "electric",
    "role": "field",
    "rarity": 5,
    "exRole": "sprint",
    "tags": [
      "鋼",
      "神奧",
      "主角",
      "圍巾",
      "華麗大賽"
    ],
    "themeSkills": [
      {
        "tag": "鋼",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "神奧",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "主角",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "圍巾",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "華麗大賽",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        99,
        177,
        252,
        538,
        602,
        666,
        858
      ],
      "atk": [
        17,
        51,
        81,
        202,
        230,
        258,
        342
      ],
      "def": [
        16,
        40,
        61,
        149,
        165,
        181,
        229
      ],
      "spa": [
        11,
        66,
        117,
        326,
        370,
        414,
        546
      ],
      "spd": [
        17,
        41,
        62,
        150,
        170,
        190,
        250
      ],
      "spe": [
        9,
        46,
        82,
        225,
        253,
        281,
        365
      ]
    },
    "moves": [
      {
        "id": 430,
        "name": "加農光炮",
        "desc": "有１０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "steel",
        "cat": "spec",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.1
          }
        ]
      },
      {
        "id": 19670,
        "name": "鋼鐵祈願",
        "desc": "將領域變成鋼鐵領域。（鋼鐵領域會提高鋼屬性的攻擊的威力。）",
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
            "type": "steel",
            "ex": false
          }
        ]
      },
      {
        "id": 6119,
        "name": "超硬鐵蹄光線",
        "desc": "【開放條件】領域變成鋼鐵領域時【封印條件】鋼鐵領域被解除時攻擊必定會命中。降低對手的特攻和特防２階段。",
        "group": "buddy",
        "type": "steel",
        "cat": "spec",
        "power": 400,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          }
        ],
        "requires": {
          "k": "zone",
          "type": "steel"
        },
        "requiresLabel": "領域變成鋼鐵領域時"
      },
      {
        "id": 11167,
        "name": "我來分一些出去！",
        "desc": "提高我方的特攻４階段。提高我方的擊中要害率３階段。讓我方變成下次傷害防禦狀態。",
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
      "id": 117600,
      "name": "強大的象徵光芒四射之鋼之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "steel",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": null,
    "passives": [
      {
        "id": 99024501,
        "name": "率領群體的鋼鐵光輝",
        "desc": "當使出「鋼鐵祈願」時，會讓發動拍組招式所需的行動數減少１次。當使出「鋼鐵祈願」時，會提高自己的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 19670,
            "do": [
              {
                "op": "syncCd",
                "n": -1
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
        "id": 99024601,
        "name": "我沒有失去戰意……！",
        "desc": "使出拍組招式後，會提高我方全體拍組的下次特殊招式威力增強１階段。使出拍組招式後，會幫自己的同步招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              },
              {
                "op": "restoreUse",
                "moveId": 6119,
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 17076309,
        "name": "鋼鐵領域時攻擊時下次不消耗計量槽９",
        "desc": "當領域為鋼鐵領域且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "zone",
              "type": "steel"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1800101590, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101591, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101592, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101593, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101594, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101595, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101596, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101597, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101598, 2, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101599, 1, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 430, value: 3, name: "加農光炮：威力+3" }),
      tile(1800101600, 1, -3, 3, 36, { moveLevel: 2, kind: "power", moveId: 430, value: 3, name: "加農光炮：威力+3" }),
      tile(1800101601, 2, -3, 7, 84, {
        moveLevel: 2, moveId: 11167, kind: "passive", name: "我來分一些出去！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 11167, do: [{ op: "restoreUse", moveId: 11167, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800101602, 3, -3, 3, 36, { moveLevel: 2, kind: "power", moveId: 430, value: 3, name: "加農光炮：威力+3" }),
      tile(1800101603, 2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次上場時計數加速１",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "syncCd", n: -1 }] }] }, encoded: true,
        desc: "首次上場時，發動拍組招式所需的行動數會減少１次。"
      }),
      tile(1800101604, 3, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "上場時特攻提升２",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "spa", n: 2, chance: 1 }] }] },
        encoded: true, desc: "上場時，會提高自己的特攻２階段。"
      }),
      tile(1800101605, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101606, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101607, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101608, -3, 4, 5, 60, { moveLevel: 1, kind: "passive", name: "沙暴無效", effect: { notes: "此效果尚未模擬。" }, encoded: false, desc: "不會受到沙暴所造成的傷害。" }),
      tile(1800101609, -2, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 430, value: 3, name: "加農光炮：威力+3" }),
      tile(1800101610, -1, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 430, value: 3, name: "加農光炮：威力+3" }),
      tile(1800101611, -3, 5, 7, 84, {
        moveLevel: 2, moveId: 430, kind: "passive", name: "加農光炮：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 430, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800101612, -2, 5, 8, 96, {
        moveLevel: 2, kind: "passive", name: "鋼鐵領域時ＨＰ回復１", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當領域為鋼鐵領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1800101613, -1, 5, 8, 96, {
        moveLevel: 2, moveId: 430, kind: "passive", name: "加農光炮：下降機率提升９",
        effect: {
          statDropChanceMultiplier: 10,
          notes: "下降機率提升９：依官方效果資料 22010309，成功率變成 10 倍。只提高加農光炮本身的追加效果：加農光炮的特防−1 10% → 100%。依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      }),
      tile(1800101614, -3, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式後下次效果絕佳威力提升９",
        effect: { triggers: [{ on: "afterSync", do: [{ op: "seNext", who: "self" }] }] }, encoded: true,
        desc: "使出拍組招式後，會讓自己變成下次效果絕佳威力提升狀態。"
      }),
      tile(1800101615, -2, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "鋼鐵領域時拍組招式威力提升９",
        effect: { power: [{ scope: "sync", value: 0.9, cond: { k: "zone", type: "steel" } }] }, encoded: true,
        desc: "當領域為鋼鐵領域時，會提高拍組招式的威力。"
      }),
      tile(1800101616, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101617, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101618, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101619, 3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101620, 2, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101621, 1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6119, value: 4, name: "超硬鐵蹄光線：威力+4" }),
      tile(1800101622, 3, 2, 3, 36, { moveLevel: 2, kind: "power", moveId: 6119, value: 4, name: "超硬鐵蹄光線：威力+4" }),
      tile(1800101623, 2, 3, 7, 84, {
        moveLevel: 2, moveId: 6119, kind: "passive", name: "超硬鐵蹄光線：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6119, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800101624, 1, 4, 9, 108, {
        moveLevel: 2, kind: "passive", name: "鋼鐵領域時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "zone", type: "steel" } }] }, encoded: true,
        desc: "當領域為鋼鐵領域時，招式計量槽會累積得較快。"
      }),
      tile(1800101625, 3, 3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "鋼鐵領域時間延長３",
        effect: { extends: [{ field: "zone", key: "steel", sec: 30 }] }, encoded: true,
        desc: "領域變成鋼鐵領域的瞬間在場上時，會延長鋼鐵領域的持續時間。"
      }),
      tile(1800101626, 2, 4, 10, 120, {
        moveLevel: 3, moveId: 430, kind: "passive", name: "加農光炮：鋼鐵領域時威力提升９",
        effect: { power: [{ scope: "move", value: 0.9, cond: { k: "zone", type: "steel" }, moveId: 430 }] },
        encoded: true, desc: "當領域為鋼鐵領域時，會提高招式的威力。"
      }),
      tile(1800101627, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101628, -3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101629, -2, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101630, -1, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 6119, value: 4, name: "超硬鐵蹄光線：威力+4" }),
      tile(1800101631, -3, 0, 3, 36, { moveLevel: 2, kind: "power", moveId: 6119, value: 4, name: "超硬鐵蹄光線：威力+4" }),
      tile(1800101632, -2, -1, 3, 36, { moveLevel: 2, kind: "power", moveId: 6119, value: 4, name: "超硬鐵蹄光線：威力+4" }),
      tile(1800101633, -1, -2, 4, 48, { moveLevel: 2, kind: "stat", stat: "spa", value: 10, name: "特攻+10" }),
      tile(1800101634, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依對手特攻降幅威力↑",
        effect: { power: [{ scope: "move", stat: "spa", perStage: 0.05, cap: 0.3, target: "enemy" }] }, encoded: true,
        desc: "對手的特攻降低得越多，自己的招式的威力就提高得越多。"
      }),
      tile(1800101635, -2, -2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊時特攻下降９",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "spa", n: -1, chance: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特攻１階段。"
      }),
      tile(1800101636, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 117600, value: 25, name: "強大的象徵光芒四射之鋼之光線：威力+25" }),
      tile(1800101637, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 117600, value: 25, name: "強大的象徵光芒四射之鋼之光線：威力+25" })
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
