/* 科拿＆刺甲貝 — 來源：brybry 遊戲資料表（trainerId 10005000001，2026-12-14 取得，首次推出 2023-04-20）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10005000001",
    "releaseDate": "2023-04-20",
    "name": "科拿＆刺甲貝",
    "short": "科拿",
    "mon": "刺甲貝",
    "type": "ice",
    "weak": "electric",
    "role": "support",
    "rarity": 5,
    "category": "variety",
    "exRole": null,
    "tags": [
      "冰",
      "關都",
      "四天王",
      "眼鏡",
      "大姐姐"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "hp": 60
      },
      {
        "tag": "關都",
        "hp": 13
      },
      {
        "tag": "四天王",
        "hp": 13
      },
      {
        "tag": "眼鏡",
        "hp": 15
      },
      {
        "tag": "大姐姐",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        98,
        163,
        226,
        468,
        520,
        572,
        728
      ],
      "atk": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        18,
        57,
        93,
        236,
        268,
        300,
        396
      ],
      "spa": [
        7,
        31,
        52,
        140,
        160,
        180,
        240
      ],
      "spd": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spe": [
        13,
        47,
        80,
        212,
        240,
        268,
        352
      ]
    },
    "moves": [
      {
        "id": 333,
        "name": "冰錐",
        "desc": "連續攻擊對手２～５次。",
        "group": "move",
        "type": "ice",
        "cat": "phys",
        "power": 15,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hitRange": [2, 5],
        "notes": "連續攻擊對手２～５次（隨機），以 hitRange 表示；沒有「連續招式次數最大化」時傷害用平均 3.5 次。科拿的被動讓它固定 5 次（maxHits）。"
      },
      {
        "id": 19011,
        "name": "力量強化Ｇ",
        "desc": "提高我方全體拍組的攻擊２階段。",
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
            "stat": "atk",
            "n": 2
          }
        ]
      },
      {
        "id": 182,
        "name": "守住",
        "desc": "讓自己變成下次傷害防禦狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "self",
        "notes": "下次傷害防禦狀態只影響我方受傷，未模擬。"
      },
      {
        "id": 10059,
        "name": "答得很好！",
        "desc": "提高我方全體拍組的防禦４階段。提高我方全體拍組的擊中要害率２階段。讓我方全體拍組變成挺住狀態。",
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
            "stat": "def",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          }
        ],
        "notes": "「讓我方全體拍組變成挺住狀態」只影響我方生存，未模擬。"
      }
    ],
    "sync": {
      "id": 97400,
      "name": "堅不可摧的覺悟之冰之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 13030201,
        "name": "連續招式次數最大化",
        "desc": "當自己使出有連續效果的招式且招式成功時，連續攻擊的次數會達到最大。",
        "maxHits": { "moveId": 333, "n": 5 },
        "notes": "冰錐固定連續攻擊 5 次（２～５次的最大值），以 maxHits 表示。"
      },
      {
        "id": 12021904,
        "name": "命中時招式計量槽增加４",
        "desc": "使出招式攻擊命中時，有５０％的機率會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都有５０％的機率會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.5,
                "perHit": true
              }
            ]
          }
        ],
        "notes": "50％機率，依「有機率的追加效果」設定（預設當作沒發生）。冰錐是連續攻擊，每次命中各判定一次（perHit）。"
      },
      {
        "id": 11012202,
        "name": "命中時ＨＰ回復２",
        "desc": "使出招式攻擊命中時，有３０％的機率會回復自己的ＨＰ。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會回復自己的ＨＰ。",
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1000500100, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1000500101, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000500102, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000500103, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000500104, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000500105, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1000500106, 1, -2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000500107, 2, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000500108, 1, -3, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000500109, 3, -4, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000500110, 2, -4, 3, 36, { name: "冰錐：威力+1", kind: "power", moveId: 333, value: 1 }),
      tile(1000500111, 1, -4, 3, 36, { name: "冰錐：威力+1", moveLevel: 2, kind: "power", moveId: 333, value: 1 }),
      tile(1000500112, 3, -5, 3, 36, { name: "冰錐：威力+1", kind: "power", moveId: 333, value: 1 }),
      tile(1000500113, 2, -5, 7, 84, {
        name: "冰錐：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 333,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", moveId: 333, requireHit: true, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1000500114, 1, -5, 10, 120, {
        name: "擊中要害無效", moveLevel: 3, kind: "passive", effect: { id: 21010101, notes: "此效果尚未模擬。" }, encoded: false,
        desc: "對手的攻擊不會擊中要害。"
      }),
      tile(1000500115, 3, -6, 9, 108, {
        name: "冰雹時招式計量槽加速２", moveLevel: 2, kind: "passive",
        effect: { id: 12010502, gaugeAccel: [{ n: 2, cond: { k: "weather", key: "hail" } }] }, encoded: true,
        desc: "當天氣為冰雹時，招式計量槽會累積得較快。"
      }),
      tile(1000500116, 2, -6, 10, 120, {
        name: "無傷上場時附帶回復", moveLevel: 3, kind: "passive",
        effect: { id: 17041601, notes: "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。" }, encoded: false,
        desc: "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      }),
      tile(1000500117, -2, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000500118, -3, 3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000500119, -1, 2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000500120, -2, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1000500121, -3, 4, 5, 60, {
        name: "力量強化Ｇ：招式後速度提升１", moveLevel: 2, kind: "passive", moveId: 19011,
        effect: {
          id: 18046201,
          triggers: [{ on: "afterTrainer", moveId: 19011, do: [{ op: "stat", who: "self", stat: "spe", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高自己的速度１階段。"
      }),
      tile(1000500122, -1, 3, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1000500123, -2, 4, 7, 84, {
        name: "力量強化Ｇ：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 19011,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19011, do: [{ op: "restoreUse", moveId: 19011, n: 1, chance: 0.3 }] }],
          notes: "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1000500124, -3, 5, 10, 120, {
        name: "力量強化Ｇ：招式後防禦提升Ｇ１", moveLevel: 3, kind: "passive", moveId: 19011,
        effect: {
          id: 18045801,
          triggers: [{ on: "afterTrainer", moveId: 19011, do: [{ op: "stat", who: "allies", stat: "def", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的防禦１階段。"
      }),
      tile(1000500125, -1, 4, 10, 120, {
        name: "首次危機時ＨＰ回復４", moveLevel: 3, kind: "passive",
        effect: { id: 11010104, triggers: [{ on: "firstPinch", do: [{ op: "healMaxHp", percent: 40 }] }] },
        encoded: true, desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      }),
      tile(1000500126, 1, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1000500127, 2, 1, 5, 60, {
        name: "冰雹無效", kind: "passive", effect: { id: 17010501, notes: "不會受到冰雹所造成的傷害：只影響我方受到的傷害，未模擬。" }, encoded: false,
        desc: "不會受到冰雹所造成的傷害。"
      }),
      tile(1000500128, 1, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000500129, 3, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000500130, 2, 2, 3, 36, { name: "冰錐：威力+1", kind: "power", moveId: 333, value: 1 }),
      tile(1000500131, 1, 3, 4, 48, { name: "防禦+10", moveLevel: 2, kind: "stat", stat: "def", value: 10 }),
      tile(1000500132, 3, 2, 3, 36, { name: "冰錐：威力+1", kind: "power", moveId: 333, value: 1 }),
      tile(1000500133, 2, 3, 7, 84, {
        name: "守住：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 182,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", moveId: 182, requireHit: true, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1000500134, 1, 4, 10, 120, {
        name: "首次拍組招式後ＨＰ中回復Ｇ１", moveLevel: 3, kind: "passive",
        effect: { id: 11012701, triggers: [{ on: "afterSync", first: true, do: [{ op: "healMaxHp", who: "allies", percent: 20 }] }] },
        encoded: true, desc: "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      }),
      tile(1000500135, 3, 3, 7, 84, {
        name: "首次危機時減輕場地物理傷害", moveLevel: 2, kind: "passive",
        effect: { id: 19020101, triggers: [{ on: "firstPinch", do: [{ op: "reductionField", cat: "phys" }] }] },
        encoded: true, desc: "首次陷入危機時，會讓我方場地變成減輕物理傷害狀態。"
      }),
      tile(1000500136, 2, 4, 10, 120, {
        name: "拍組招式後賦予至多一次物理增強(１)Ｇ９", moveLevel: 3, kind: "passive",
        effect: {
          id: 17061009,
          triggers: [{ on: "afterSync", first: true, do: [{ op: "upNext", who: "allies", cat: "phys", n: 1 }] }],
          notes: "「此效果在對戰中僅會發揮１次」以首次拍組招式表示。"
        },
        encoded: true,
        desc: "使出拍組招式後，會提高我方全體拍組的下次物理招式威力增強１階段。此效果在對戰中僅會發揮１次。"
      }),
      tile(1000500137, -2, 0, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1000500138, -1, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1000500139, -3, 0, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000500140, -2, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1000500141, -1, -2, 8, 96, {
        name: "被攻擊時招式計量槽增加２", moveLevel: 2, kind: "passive",
        effect: { id: 12020402, triggers: [{ on: "hitByMove", do: [{ op: "gauge", n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "受到招式攻擊時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1000500142, -3, -1, 7, 84, {
        name: "命中時速度下降１", moveLevel: 2, kind: "passive",
        effect: {
          id: 18100901,
          triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "spe", n: -1, chance: 0.2, perHit: true }] }],
          notes: "20％機率，依「有機率的追加效果」設定（預設當作沒發生）。冰錐是連續攻擊，每次命中各判定一次（perHit）。"
        },
        encoded: true,
        desc: "使出招式攻擊命中時，有２０％的機率會降低對手的速度１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有２０％的機率會降低對手的速度１階段。"
      }),
      tile(1000500143, -2, -2, 7, 84, {
        name: "答得很好！：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 10059,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 10059, do: [{ op: "restoreUse", moveId: 10059, n: 1, chance: 0.3 }] }],
          notes: "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1000500144, -1, -3, 7, 84, { name: "HP+40", moveLevel: 3, kind: "stat", stat: "hp", value: 40 }),
      tile(1000500145, -3, -2, 10, 120, {
        name: "命中時防禦下降１", moveLevel: 3, kind: "passive",
        effect: {
          id: 18044201,
          triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "def", n: -1, chance: 0.2, perHit: true }] }],
          notes: "20％機率，依「有機率的追加效果」設定（預設當作沒發生）。冰錐是連續攻擊，每次命中各判定一次（perHit）。"
        },
        encoded: true,
        desc: "使出招式攻擊命中時，有２０％的機率會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有２０％的機率會降低對手的防禦１階段。"
      }),
      tile(1000500146, 0, -3, 5, 60, { name: "堅不可摧的覺悟之冰之衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 97400, value: 25 }),
      tile(1000500147, 0, 3, 5, 60, { name: "堅不可摧的覺悟之冰之衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 97400, value: 25 })
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25
              }
            ]
          }
        ],
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "key": "ex17087201",
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "key": "ex17087303",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 3
              }
            ]
          }
        ]
      }
    ],
    "notes": [
      "冰錐「連續攻擊對手２～５次」的次數是隨機的，但被動「連續招式次數最大化」讓它固定 5 次（maxHits）。「命中時」類被動（招式計量槽增加、速度下降、防禦下降）每次命中各判定一次（perHit）。",
      "被動「命中時招式計量槽增加４」（50％）、「命中時速度下降１」（20％）、「命中時防禦下降１」（20％）和石盤有機率的效果（招式後招式計量槽增加３、力量強化Ｇ和答得很好！的招式後招式次數回復２）依設定「有機率的追加效果」當作沒發生或發生。",
      "「命中時ＨＰ回復２」、「無傷上場時附帶回復」、石盤「擊中要害無效」、「冰雹無效」等只影響我方受到的效果，未編碼；「解除異常狀態」用引擎的 cureFirst 表示。",
      "石盤「冰雹時招式計量槽加速２」用 gaugeAccel（天氣為冰雹時）表示，數值依階級 N×25％的既有算法，官方效果資料 12010502 也是 +50%。",
      "力量強化Ｇ是寶可夢的道具類招式、答得很好！是訓練家招式，綁在它們身上的石盤效果用 afterTrainer 觸發。",
      "專屬幸運技能三選一（被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３）依既有格式編碼。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
