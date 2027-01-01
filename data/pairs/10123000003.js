/* 美月＆鬃岩狼人（黑夜的樣子） — 來源：brybry 遊戲資料表（trainerId 10123000003，2.74 資料，首次推出 2026-11-01）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10123000003",
    "releaseDate": "2026-11-01",
    "name": "美月＆鬃岩狼人（黑夜的樣子）",
    "short": "美月",
    "mon": "鬃岩狼人（黑夜的樣子）",
    "type": "rock",
    "weak": "steel",
    "role": "support",
    "rarity": 5,
    "category": "bpMaster",
    "exRole": "field",
    "tags": [
      "岩石",
      "阿羅拉",
      "主角",
      "愛好自然之人",
      "阿羅拉的冒險"
    ],
    "themeSkills": [
      {"tag": "岩石", "hp": 60},
      {"tag": "阿羅拉", "hp": 13},
      {"tag": "主角", "hp": 13},
      {"tag": "愛好自然之人", "hp": 15},
      {"tag": "阿羅拉的冒險", "hp": 15}
    ],
    "stats": {
      "hp": [
        106,
        182,
        254,
        540,
        600,
        660,
        840
      ],
      "atk": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spa": [
        5,
        22,
        37,
        103,
        115,
        127,
        163
      ],
      "spd": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spe": [
        18,
        60,
        99,
        253,
        285,
        317,
        413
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
            "n": -1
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
        "id": 201,
        "name": "沙暴",
        "desc": "會將天氣變成沙暴。",
        "group": "move",
        "type": "rock",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "sandstorm",
            "ex": false
          }
        ]
      },
      {
        "id": 11236,
        "name": "先下手為強！",
        "desc": "提高我方全體拍組的攻擊和速度４階段。提高我方全體拍組的閃避率２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "eva",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 51304,
      "name": "於月下吼叫之毀天滅地巨岩墜",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "rock",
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
        "id": 28020101,
        "name": "岩石領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有岩石標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "岩石",
            "cap": 0.2
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 18116209,
        "name": "攻擊時攻擊特攻下降９",
        "desc": "使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "atk",
                "n": -1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spa",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 18115202,
        "name": "寶可夢首次使出變化招式時擊中要害率提升Ｇ２",
        "desc": "在寶可夢首次使出變化招式時，會提高我方全體拍組的擊中要害率２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 2
              }
            ]
          }
        ]
      },
      {
        "id": 17014101,
        "name": "沙暴無效Ｇ",
        "desc": "我方全體拍組不會受到沙暴所造成的傷害。",
        "notCounted": "不會受到沙暴的傷害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1012300300, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012300301, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1012300302, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012300303, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1012300304, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012300305, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012300306, 1, -2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012300307, 2, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012300308, 1, -3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012300309, 3, -4, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1012300310, 2, -4, 3, 36, { name: "岩石封鎖：威力+4", kind: "power", moveId: 317, value: 4 }),
      tile(1012300311, 1, -4, 3, 36, { name: "岩石封鎖：威力+4", moveLevel: 2, kind: "power", moveId: 317, value: 4 }),
      tile(1012300312, 3, -5, 3, 36, { name: "岩石封鎖：命中率+5", kind: "accuracy", moveId: 317, value: 5 }),
      tile(1012300313, 2, -5, 7, 84, {
        name: "岩石封鎖：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 317,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 317, do: [{ op: "gauge", n: 1, chance: 0.4 }] }]
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1012300314, 1, -5, 10, 120, {
        name: "先下手為強！：招式後特防提升Ｇ2", moveLevel: 3, kind: "passive", moveId: 11236,
        effect: {
          id: 18048702,
          triggers: [{ on: "afterTrainer", moveId: 11236, do: [{ op: "stat", who: "allies", stat: "spd", n: 2 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的特防２階段。"
      }),
      tile(1012300315, 3, -6, 7, 84, {
        name: "上場時速度提升2", moveLevel: 2, kind: "passive",
        effect: { id: 18041802, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "spe", n: 2 }] }] },
        encoded: true, desc: "上場時，會提高自己的速度２階段。"
      }),
      tile(1012300316, 2, -6, 10, 120, {
        name: "攻擊時防禦下降9", moveLevel: 3, kind: "passive",
        effect: { id: 18040709, triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "def", n: -1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的防禦１階段。"
      }),
      tile(1012300317, -2, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012300318, -3, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012300319, -1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012300320, -2, 3, 7, 84, {
        name: "沙暴：招式後招式計量槽增加3", kind: "passive", moveId: 201,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 201, do: [{ op: "gauge", n: 1, chance: 0.4 }] }]
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1012300321, -3, 4, 8, 96, { name: "沙暴時ＨＰ回復1", moveLevel: 2, kind: "passive", effect: null, encoded: false, desc: "當天氣為沙暴時，寶可夢每次行動後都會回復自己的ＨＰ。" }),
      tile(1012300322, -1, 3, 8, 96, {
        name: "沙暴時招式計量槽加速2", moveLevel: 2, kind: "passive",
        effect: { id: 12010402, gaugeAccel: [{ n: 2, cond: { k: "weather", key: "sandstorm" } }] }, encoded: true,
        desc: "當天氣為沙暴時，招式計量槽會累積得較快。"
      }),
      tile(1012300323, -2, 4, 7, 84, {
        name: "沙暴：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 201,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 201, do: [{ op: "restoreUse", moveId: 201, n: 1, chance: 0.3 }] }]
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012300324, -3, 5, 10, 120, {
        name: "沙暴：招式後閃避率提升Ｇ1", moveLevel: 3, kind: "passive", moveId: 201,
        effect: {
          id: 18047301,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 201, do: [{ op: "stat", who: "allies", stat: "eva", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的閃避率１階段。"
      }),
      tile(1012300325, -1, 4, 10, 120, {
        name: "沙暴：寶可夢首次使出變化招式時計數加速1", moveLevel: 3, kind: "passive", moveId: 201,
        effect: {
          id: 15012001,
          triggers: [{ on: "afterMove", moveId: 201, cat: "status", firstForTrigger: true, do: [{ op: "syncCd", n: -1 }] }]
        },
        encoded: true, desc: "在寶可夢首次使出變化招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1012300326, 1, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012300327, 2, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1012300328, 1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1012300329, 3, 1, 5, 60, { name: "睡眠無效", kind: "passive", effect: { id: 17010601, immune: ["sleep"] }, encoded: true, desc: "不會陷入睡眠狀態。" }),
      tile(1012300330, 2, 2, 3, 36, { name: "岩石封鎖：威力+4", kind: "power", moveId: 317, value: 4 }),
      tile(1012300331, 1, 3, 3, 36, { name: "岩石封鎖：威力+4", moveLevel: 2, kind: "power", moveId: 317, value: 4 }),
      tile(1012300332, 3, 2, 3, 36, { name: "岩石封鎖：威力+4", kind: "power", moveId: 317, value: 4 }),
      tile(1012300333, 2, 3, 8, 96, { name: "無傷上場時附帶回復", moveLevel: 2, kind: "passive", effect: null, encoded: false, desc: "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。" }),
      tile(1012300334, 1, 4, 10, 120, {
        name: "傷藥：ＨＰ回復招式回復量增加1", moveLevel: 3, kind: "passive", moveId: 19000, effect: null, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1012300335, 3, 3, 10, 120, {
        name: "傷藥：ＨＰ回復招式回復量增加1", moveLevel: 2, kind: "passive", moveId: 19000, effect: null, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1012300336, 2, 4, 7, 84, {
        name: "傷藥：招式後招式次數回復3", moveLevel: 3, kind: "passive", moveId: 19000,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.4 }] }]
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012300337, -2, 0, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1012300338, -1, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1012300339, -3, 0, 5, 60, { name: "命中率下降無效", kind: "passive", effect: { id: 18020601, statImmune: ["acc"] }, encoded: true, desc: "命中率不會降低。" }),
      tile(1012300340, -2, -1, 7, 84, {
        name: "解除異常狀態", kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1012300341, -1, -2, 2, 24, { name: "攻擊+5", moveLevel: 2, kind: "stat", stat: "atk", value: 5 }),
      tile(1012300342, -3, -1, 4, 48, { name: "速度+10", moveLevel: 2, kind: "stat", stat: "spe", value: 10 }),
      tile(1012300343, -2, -2, 7, 84, {
        name: "先下手為強！：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 11236,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 11236, do: [{ op: "restoreUse", moveId: 11236, n: 1, chance: 0.3 }] }]
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1012300344, -1, -3, 10, 120, {
        name: "先下手為強！：招式後防禦提升Ｇ2", moveLevel: 3, kind: "passive", moveId: 11236,
        effect: {
          id: 18045802,
          triggers: [{ on: "afterTrainer", moveId: 11236, do: [{ op: "stat", who: "allies", stat: "def", n: 2 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的防禦２階段。"
      }),
      tile(1012300345, -3, -2, 10, 120, {
        name: "拍組招式後ＨＰ中回復Ｇ1", moveLevel: 3, kind: "passive",
        effect: { triggers: [{ on: "afterSync", do: [{ op: "healMaxHp", who: "allies", percent: 20 }] }] },
        encoded: true, desc: "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      }),
      tile(1012300346, 0, -3, 5, 60, { name: "於月下吼叫之毀天滅地巨岩墜：威力+25", moveLevel: 3, kind: "power", moveId: 51304, value: 25 }),
      tile(1012300347, 0, 3, 5, 60, { name: "於月下吼叫之毀天滅地巨岩墜：威力+25", moveLevel: 3, kind: "power", moveId: 51304, value: 25 })
    ],
    "luckyExclusive": [],
    "notes": [
      "岩石領袖：我方全體拍組的招式威力 +10%，我方每多 1 對岩石標籤拍組 +5%（最多 +20%）；「減輕我方受到招式攻擊時的傷害」不影響輸出，未編碼。",
      "被動「沙暴無效Ｇ」以及石盤「沙暴時ＨＰ回復１」「ＨＰ回復招式回復量增加１」「無傷上場時附帶回復」只和 HP 有關，不影響輸出，未編碼。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
