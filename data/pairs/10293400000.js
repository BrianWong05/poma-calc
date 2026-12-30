/* 牡丹（２０２６冬季）＆鐵包袱 — 來源：brybry 2.75 遊戲資料表（trainerId 10293400000，初登場 v2.75.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10293400000",
    "releaseDate": "2026-12-11",
    "name": "牡丹（２０２６冬季）＆鐵包袱",
    "short": "牡丹（２０２６冬季）",
    "mon": "鐵包袱",
    "type": "water",
    "weak": "rock",
    "role": "sprint",
    "rarity": 5,
    "exRole": "tech",
    "tags": [
      "水",
      "帕底亞",
      "天星隊",
      "季節服裝",
      "眼鏡"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "atk": 24,
        "type": "water",
        "spe": 24
      },
      {
        "tag": "帕底亞",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "天星隊",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "季節服裝",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "眼鏡",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        97,
        173,
        245,
        531,
        591,
        651,
        831
      ],
      "atk": [
        13,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "def": [
        6,
        29,
        50,
        138,
        154,
        170,
        218
      ],
      "spa": [
        17,
        73,
        127,
        336,
        380,
        424,
        556
      ],
      "spd": [
        16,
        37,
        55,
        132,
        148,
        164,
        212
      ],
      "spe": [
        15,
        75,
        132,
        363,
        411,
        459,
        603
      ]
    },
    "moves": [
      {
        "id": 6251,
        "name": "脈衝水炮",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無降低對手的特防和速度２階段。",
        "group": "buddy",
        "type": "water",
        "cat": "spec",
        "power": 300,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -2,
            "chance": 1
          }
        ],
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式"
      },
      {
        "id": 19170,
        "name": "驅勁能量",
        "desc": "分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "self"
          }
        ]
      },
      {
        "id": 604,
        "name": "電氣場地",
        "desc": "將場地變成電氣場地。",
        "group": "move",
        "type": "electric",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "terrain",
            "type": "electric",
            "ex": false
          }
        ]
      },
      {
        "id": 12934,
        "name": "人、人家是義工！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的特攻４階段。提高自己的擊中要害率３階段。",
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
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 131200,
      "name": "小看就會倒大楣之水之光線",
      "desc": "當場地為電氣場地時，威力會提高。",
      "group": "sync",
      "type": "water",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "terrain",
            "type": "electric"
          },
          "mult": 2,
          "label": "電氣場地"
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 25010701,
        "name": "未來的贈禮",
        "desc": "當自己使出「驅勁能量」或我方使場地變成電氣場地時，將會發揮下列所有效果。讓發動拍組招式所需的行動數減少１次。提高我方全體拍組的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 19170,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          },
          {
            "on": "teamSetTerrain",
            "if": {
              "k": "setField",
              "key": "electric"
            },
            "do": [
              {
                "op": "syncCd",
                "n": -1
              },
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
        "id": 99054201,
        "name": "你好～人家是補給班的……",
        "desc": "當場地為電氣場地時，會提高我方全體拍組的招式和拍組招式的威力。場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.4,
            "cond": {
              "k": "terrain",
              "type": "electric"
            }
          }
        ],
        "extends": [
          {
            "field": "terrain",
            "key": "electric",
            "sec": 50
          }
        ]
      },
      {
        "id": 13085303,
        "name": "首次使出拍組招式時威力４倍",
        "desc": "首次使出拍組招式時，會讓拍組招式的威力變成４倍。",
        "power": [
          {
            "scope": "sync",
            "value": 3,
            "cond": "firstUse"
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1029340000, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1029340001, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1029340002, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1029340003, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1029340004, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1029340005, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1029340006, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1029340007, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1029340008, 2, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6251, value: 4, name: "脈衝水炮：威力+4" }),
      tile(1029340009, 1, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6251, value: 4, name: "脈衝水炮：威力+4" }),
      tile(1029340010, 3, -3, 3, 36, { moveLevel: 2, kind: "power", moveId: 6251, value: 4, name: "脈衝水炮：威力+4" }),
      tile(1029340011, 2, -3, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除妨害狀態", effect: { cureFirst: "interference" }, encoded: true,
        desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1029340012, 1, -3, 4, 48, { moveLevel: 2, kind: "stat", stat: "spa", value: 10, name: "特攻+10" }),
      tile(1029340013, 3, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "對手速度下降時威力提升３",
        effect: { power: [{ scope: "move", value: 0.3, cond: { k: "targetStatDown", stat: "spe" } }] }, encoded: true,
        desc: "當對手的速度降低時，會提高自己的招式的威力。"
      }),
      tile(1029340014, 2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次訓練家招式後變成電氣場地",
        effect: { triggers: [{ on: "afterTrainer", firstForTrigger: true, do: [{ op: "terrain", type: "electric", ex: false }] }] },
        encoded: true, desc: "在訓練家首次使出招式時，會將場地變成電氣場地。"
      }),
      tile(1029340015, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1029340016, -3, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1029340017, -2, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1029340018, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1029340019, -3, 3, 7, 84, {
        moveLevel: 2, moveId: 12934, kind: "passive", name: "人、人家是義工！：招式後附帶回復９", effect: { notes: "此效果尚未模擬。" },
        encoded: false, desc: "招式成功時，會讓自己變成附帶回復狀態。"
      }),
      tile(1029340020, -2, 3, 7, 84, {
        moveLevel: 2, moveId: 12934, kind: "passive", name: "人、人家是義工！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 12934, do: [{ op: "restoreUse", moveId: 12934, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1029340021, -1, 3, 7, 84, {
        moveLevel: 2, kind: "passive", name: "下雨時拍組招式提升３",
        effect: { power: [{ scope: "sync", value: 0.3, cond: "rain" }] }, encoded: true, desc: "當天氣為下雨時，會提高拍組招式的威力。"
      }),
      tile(1029340022, -3, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "下雨時間延長３",
        effect: { extends: [{ field: "weather", key: "rain", sec: 30 }] }, encoded: true,
        desc: "天氣變成下雨的瞬間在場上時，會延長下雨的持續時間。"
      }),
      tile(1029340023, -2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後變成下雨",
        effect: { triggers: [{ on: "afterSync", first: true, do: [{ op: "weather", key: "rain", ex: false }] }] },
        encoded: true, desc: "首次使出拍組招式時，會將天氣變成下雨。"
      }),
      tile(1029340024, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1029340025, 2, 1, 5, 60, { moveLevel: 1, kind: "passive", name: "畏縮無效", effect: { immune: ["flinch"] }, encoded: true, desc: "不會陷入畏縮狀態。" }),
      tile(1029340026, 3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1029340027, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1029340028, 2, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1029340029, 3, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1029340030, 1, 3, 8, 96, {
        moveLevel: 2, kind: "passive", name: "電氣場地時ＨＰ回復１", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1029340031, 2, 3, 9, 108, {
        moveLevel: 2, kind: "passive", name: "電氣場地時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "terrain", type: "electric" } }] }, encoded: true,
        desc: "當場地為電氣場地時，招式計量槽會累積得較快。"
      }),
      tile(1029340032, 3, 3, 9, 108, {
        moveLevel: 2, kind: "passive", name: "上場時特攻提升２",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "spa", n: 2, chance: 1 }] }] },
        encoded: true, desc: "上場時，會提高自己的特攻２階段。"
      }),
      tile(1029340033, 1, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式瞄準要害１", effect: { critStage: [{ scope: "sync", n: 1 }] },
        encoded: true, desc: "使出拍組招式攻擊時，容易擊中要害。"
      }),
      tile(1029340034, 2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依特攻升幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "spa", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }] },
        encoded: true, desc: "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1029340035, -1, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1029340036, -2, -1, 5, 60, { moveLevel: 1, kind: "passive", name: "冰凍無效", effect: { immune: ["freeze"] }, encoded: true, desc: "不會陷入冰凍狀態。" }),
      tile(1029340037, -3, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1029340038, -1, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1029340039, -2, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6251, value: 4, name: "脈衝水炮：威力+4" }),
      tile(1029340040, -3, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6251, value: 4, name: "脈衝水炮：威力+4" }),
      tile(1029340041, -1, -3, 7, 84, {
        moveLevel: 2, moveId: 6251, kind: "passive", name: "脈衝水炮：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6251, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1029340042, -2, -3, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除異常狀態", effect: { cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1029340043, -3, -3, 7, 84, {
        moveLevel: 2, kind: "passive", name: "攻擊時賦予混亂４",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "status", who: "hitTargets", kind: "confusion", chance: 0.5 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會讓對手陷入混亂狀態。"
      }),
      tile(1029340044, -1, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次攻擊時變成下雨",
        effect: { triggers: [{ on: "afterAttackHit", first: true, do: [{ op: "weather", key: "rain", ex: false }] }] },
        encoded: true, desc: "首次使出招式攻擊成功時，會將天氣變成下雨。"
      }),
      tile(1029340045, -2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後招式次數回復１",
        effect: {
          triggers: [{ on: "afterSync", first: true, do: [{ op: "restoreUse", n: 1 }] }],
          notes: "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        encoded: true, desc: "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      }),
      tile(1029340046, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 131200, value: 25, name: "小看就會倒大楣之水之光線：威力+25" }),
      tile(1029340047, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 131200, value: 25, name: "小看就會倒大楣之水之光線：威力+25" })
    ],
    "luckyExclusive": [
      {
        "id": 17062801,
        "name": "首次拍組招式後下次效果絕佳威力↑Ｇ",
        "desc": "首次使出拍組招式時，會讓我方全體拍組變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "seNext",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17062801"
      },
      {
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速1",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          },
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
        ]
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
                "n": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
      }
    ],
    "notes": [
      "道館模擬使用預設招式時間。"
    ],
    "category": "seasonal"
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
