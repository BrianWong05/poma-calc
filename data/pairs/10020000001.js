/* 鬥也＆雷電雲（靈獸形態） — 來源：brybry 遊戲資料表（trainerId 10020000001，初登場 v2.60.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10020000001",
    "releaseDate": "2025-09-05",
    "name": "鬥也＆雷電雲（靈獸形態）",
    "short": "鬥也",
    "mon": "雷電雲（靈獸形態）",
    "type": "electric",
    "weak": "rock",
    "role": "field",
    "exRole": "support",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "電",
      "合眾",
      "主角",
      "合眾的冒險",
      "組隊對戰"
    ],
    "themeSkills": [
      {
        "tag": "電",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "合眾",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "主角",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "合眾的冒險",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "組隊對戰",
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
        10,
        60,
        108,
        295,
        335,
        375,
        495
      ],
      "def": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spa": [
        17,
        69,
        117,
        315,
        355,
        395,
        515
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
        279,
        315,
        351,
        459
      ]
    },
    "moves": [
      {
        "id": 847,
        "name": "鳴雷風暴",
        "desc": "當天氣為下雨時，攻擊必定會命中。有２０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 177,
        "acc": 80,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.2
          }
        ],
        "sureHitIf": {
          "k": "weather",
          "key": "rain"
        }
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
        "id": 6149,
        "name": "鳴雷風暴・盛夏",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】自己的特攻未處於提高狀態時當天氣為下雨時，攻擊必定會命中。降低對手的特攻３階段。讓對手陷入麻痺狀態。即使對象為複數，招式的威力也不會降低。讓我方場地變成減輕特殊傷害狀態。",
        "group": "buddy",
        "type": "electric",
        "cat": "spec",
        "power": 250,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -3,
            "chance": 1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 1
          }
        ],
        "requiresRaisedStat": "spa",
        "sureHitIf": {
          "k": "weather",
          "key": "rain"
        },
        "onUse": [
          {
            "op": "reductionField",
            "cat": "spec"
          }
        ]
      },
      {
        "id": 10209,
        "name": "我看到獲勝的方法囉",
        "desc": "提高我方的特攻４階段。提高我方的擊中要害率３階段。讓我方變成附帶回復狀態。提高我方的下次特殊招式威力增強２階段。",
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
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3,
            "chance": 1
          },
          {
            "op": "upNext",
            "n": 2,
            "cat": "spec",
            "who": "allyTarget"
          }
        ],
        "notes": "附帶回復狀態尚未模擬。"
      }
    ],
    "sync": {
      "id": 122000,
      "name": "不亞於暴風的雷鳴之電之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "electric",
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
        "id": 99031201,
        "name": "白英雄響起的雷鳴",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。首次使出招式攻擊成功時，會將場地變成ＥＸ電氣場地。",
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
          },
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "terrain",
                "type": "electric",
                "ex": true
              }
            ]
          }
        ]
      },
      {
        "id": 99031401,
        "name": "更迭季節的化身",
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的特防１階段。使出招式攻擊成功時，會降低對手的特防１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 1
              },
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 12021909,
        "name": "命中時招式計量槽增加９",
        "desc": "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "perHit": true
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1002000100, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1002000101, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1002000102, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1002000103, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1002000104, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1002000105, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1002000106, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1002000107, 3, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 847, value: 2, name: "鳴雷風暴：威力+2" }),
      tile(1002000108, 2, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 847, value: 2, name: "鳴雷風暴：威力+2" }),
      tile(1002000109, 1, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 847, value: 2, name: "鳴雷風暴：威力+2" }),
      tile(1002000110, 1, -3, 4, 48, { moveLevel: 2, kind: "stat", stat: "spa", value: 10, name: "特攻+10" }),
      tile(1002000111, 2, -3, 7, 84, {
        moveLevel: 2, moveId: 847, kind: "passive", name: "鳴雷風暴：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 847, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1002000112, 3, -3, 5, 60, { moveLevel: 2, kind: "passive", name: "麻痺無效", effect: { immune: ["paralysis"] }, encoded: true, desc: "不會陷入麻痺狀態。" }),
      tile(1002000113, 2, -4, 9, 108, {
        moveLevel: 3, kind: "passive", name: "攻擊時速度提升Ｇ９",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "allies", stat: "spe", n: 1, chance: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。"
      }),
      tile(1002000114, 3, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依特攻升幅威力提升",
        effect: { power: [{ scope: "move", stat: "spa", perStage: 0.05, cap: 0.3 }] }, encoded: true,
        desc: "自己的特攻提高得越多，招式的威力就提高得越多。"
      }),
      tile(1002000115, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1002000116, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1002000117, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1002000118, -3, 4, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1002000119, -2, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6149, value: 2, name: "鳴雷風暴・盛夏：威力+2" }),
      tile(1002000120, -1, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6149, value: 2, name: "鳴雷風暴・盛夏：威力+2" }),
      tile(1002000121, -3, 5, 3, 36, { moveLevel: 2, kind: "power", moveId: 6149, value: 2, name: "鳴雷風暴・盛夏：威力+2" }),
      tile(1002000122, -2, 5, 7, 84, {
        moveLevel: 2, moveId: 19160, kind: "passive", name: "絕佳強化：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19160, do: [{ op: "restoreUse", moveId: 19160, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1002000123, -1, 5, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除異常狀態", effect: { cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1002000124, -3, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後賦予特殊增強Ｇ２",
        effect: { triggers: [{ on: "afterSync", first: true, do: [{ op: "upNext", n: 2, cat: "spec", who: "allies" }] }] },
        encoded: true, desc: "首次使出拍組招式時，會提高我方全體拍組的下次特殊招式威力增強２階段。"
      }),
      tile(1002000125, -2, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依對手特攻降幅拍組招式威力↑",
        effect: { power: [{ scope: "sync", stat: "spa", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1], target: "enemy" }] },
        encoded: true, desc: "對手的特攻降低得越多，自己的拍組招式的威力就提高得越多。"
      }),
      tile(1002000126, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1002000127, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1002000128, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1002000129, 3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1002000130, 2, 2, 7, 84, {
        moveLevel: 1, moveId: 6149, kind: "passive", name: "鳴雷風暴・盛夏：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6149, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1002000131, 1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6149, value: 2, name: "鳴雷風暴・盛夏：威力+2" }),
      tile(1002000132, 3, 2, 3, 36, { moveLevel: 2, kind: "power", moveId: 6149, value: 2, name: "鳴雷風暴・盛夏：威力+2" }),
      tile(1002000133, 2, 3, 8, 96, {
        moveLevel: 2, kind: "passive", name: "電氣場地時攻擊招式威力↓２", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當場地為電氣場地時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1002000134, 1, 4, 8, 96, {
        moveLevel: 2, kind: "passive", name: "電氣場地時ＨＰ回復１", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1002000135, 3, 3, 10, 120, { moveLevel: 3, kind: "passive", name: "必中化", effect: { sureHit: true }, encoded: true, desc: "招式必定會命中。" }),
      tile(1002000136, 2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "電氣場地時間延長３",
        effect: { extends: [{ field: "terrain", key: "electric", sec: 30 }] }, encoded: true,
        desc: "場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。"
      }),
      tile(1002000137, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1002000138, -3, 1, 3, 36, { moveLevel: 1, kind: "power", moveId: 847, value: 2, name: "鳴雷風暴：威力+2" }),
      tile(1002000139, -2, 0, 3, 36, { moveLevel: 1, kind: "power", moveId: 847, value: 2, name: "鳴雷風暴：威力+2" }),
      tile(1002000140, -1, -1, 5, 60, { moveLevel: 1, kind: "accuracy", moveId: 847, value: 10, name: "鳴雷風暴：命中率+10" }),
      tile(1002000141, -3, 0, 5, 60, { moveLevel: 2, kind: "accuracy", moveId: 847, value: 10, name: "鳴雷風暴：命中率+10" }),
      tile(1002000142, -2, -1, 7, 84, {
        moveLevel: 2, moveId: 10209, kind: "passive", name: "我看到獲勝的方法囉：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 10209, do: [{ op: "restoreUse", moveId: 10209, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1002000143, -1, -2, 8, 96, {
        moveLevel: 2, moveId: 847, kind: "passive", name: "鳴雷風暴：異常機率提升１",
        effect: { statusChanceMultiplier: 2, statusFamily: "abnormal", notes: "依官方效果資料 22010101，成功率變成 2 倍。" },
        encoded: true, desc: "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      }),
      tile(1002000144, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "妨害狀態無效", effect: { immune: ["flinch", "confusion", "trap"] },
        encoded: true, desc: "不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      }),
      tile(1002000145, -2, -2, 9, 108, {
        moveLevel: 3, kind: "passive", name: "上場時特攻提升２",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "spa", n: 2, chance: 1 }] }] },
        encoded: true, desc: "上場時，會提高自己的特攻２階段。"
      }),
      tile(1002000146, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 122000, value: 25, name: "不亞於暴風的雷鳴之電之光線：威力+25" }),
      tile(1002000147, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 122000, value: 25, name: "不亞於暴風的雷鳴之電之光線：威力+25" })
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
