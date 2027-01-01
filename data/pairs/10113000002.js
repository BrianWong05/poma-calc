/* 阿蜜＆咩利羊 — 來源：brybry 遊戲資料表（trainerId 10113000002，2026-12-23 取得，v2.76.0 新增，首次推出 2027-01-01）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10113000002",
    "releaseDate": "2027-01-01",
    "name": "阿蜜＆咩利羊",
    "short": "阿蜜",
    "mon": "咩利羊",
    "type": "electric",
    "weak": "ground",
    "role": "support",
    "rarity": 5,
    "category": "bpMaster",
    "exRole": "tech",
    "tags": [
      "電",
      "城都",
      "道館館主",
      "寶可全能競技賽",
      "華麗大賽"
    ],
    "themeSkills": [
      {"tag": "電", "hp": 60},
      {"tag": "城都", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "寶可全能競技賽", "hp": 15},
      {"tag": "華麗大賽", "hp": 15}
    ],
    "stats": {
      "hp": [
        95,
        176,
        254,
        562,
        626,
        690,
        882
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
        8,
        42,
        75,
        207,
        235,
        263,
        347
      ],
      "spa": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spd": [
        9,
        43,
        76,
        208,
        236,
        264,
        348
      ],
      "spe": [
        11,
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
        "id": 84,
        "name": "電擊",
        "desc": "有１０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 17,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 19001,
        "name": "迷你傷藥Ｇ",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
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
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          }
        ]
      },
      {
        "id": 45,
        "name": "叫聲",
        "desc": "降低對手的攻擊１階段。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "onUse": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1
          }
        ]
      },
      {
        "id": 11136,
        "name": "那個……",
        "desc": "提高我方全體拍組的防禦和特防４階段。讓自己變成附帶回復狀態。",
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
            "stat": "spd",
            "n": 4
          }
        ],
        "notes": "「讓自己變成附帶回復狀態」只影響我方 HP，未模擬。"
      }
    ],
    "sync": {
      "id": 132300,
      "name": "電得又痛又麻之電之光線",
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
        "id": 28021001,
        "name": "電之領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有電標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "電",
            "cap": 0.2
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 17048009,
        "name": "被攻擊時賦予對手麻痺９",
        "desc": "受到招式攻擊時，會讓剛才來攻擊自己的對手陷入麻痺狀態。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "paralysis"
              }
            ]
          }
        ]
      },
      {
        "id": 18119809,
        "name": "攻擊麻痺中的對手時攻擊特攻↑Ｇ９",
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會提高我方全體拍組的攻擊和特攻１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "hitTargetIf": {
              "k": "targetStatusKind",
              "kind": "paralysis"
            },
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "atk",
                "n": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spa",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 17040201,
        "name": "無傷上場時挺住",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。",
        "notCounted": "挺住狀態：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1011300200, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1011300201, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1011300202, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1011300203, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1011300204, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1011300205, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011300206, 1, -2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1011300207, 2, -3, 5, 60, { name: "麻痺無效", kind: "passive", effect: { id: 17010301, immune: ["paralysis"] }, encoded: true, desc: "不會陷入麻痺狀態。" }),
      tile(1011300208, 1, -3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011300209, 3, -4, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011300210, 2, -4, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1011300211, 1, -4, 4, 48, { name: "特防+10", moveLevel: 2, kind: "stat", stat: "spd", value: 10 }),
      tile(1011300212, 3, -5, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1011300213, 2, -5, 7, 84, {
        name: "那個……：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 11136,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 11136, do: [{ op: "restoreUse", moveId: 11136, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1011300214, 1, -5, 7, 84, {
        name: "迷你傷藥Ｇ：招式後招式次數回復２", moveLevel: 3, kind: "passive", moveId: 19001,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19001, do: [{ op: "restoreUse", moveId: 19001, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1011300215, 3, -6, 8, 96, {
        name: "首次危機時ＨＰ回復２", moveLevel: 2, kind: "passive",
        effect: { id: 11010102, triggers: [{ on: "firstPinch", do: [{ op: "healMaxHp", percent: 20 }] }] },
        encoded: true, desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      }),
      tile(1011300216, 2, -6, 10, 120, {
        name: "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１", moveLevel: 3, kind: "passive", moveId: 19001,
        effect: { id: 11010201, notes: "ＨＰ回復量增加：官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1011300217, -2, 2, 5, 60, { name: "特防下降無效", kind: "passive", effect: { id: 18020401, statImmune: ["spd"] }, encoded: true, desc: "特防不會降低。" }),
      tile(1011300218, -3, 3, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1011300219, -1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1011300220, -2, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011300221, -3, 4, 4, 48, { name: "防禦+10", moveLevel: 2, kind: "stat", stat: "def", value: 10 }),
      tile(1011300222, -1, 3, 8, 96, {
        name: "寶可夢首次使出變化招式時場地招式計量槽加速", moveLevel: 2, kind: "passive",
        effect: {
          id: 19022101,
          triggers: [{ on: "afterMove", cat: "status", firstForTrigger: true, do: [{ op: "gaugeAccelField" }] }]
        },
        encoded: true, desc: "在寶可夢首次使出變化招式時，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1011300223, -2, 4, 7, 84, {
        name: "叫聲：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 45,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 45, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1011300224, -3, 5, 10, 120, {
        name: "寶可夢首次使出變化招式後攻擊特攻提升Ｇ２", moveLevel: 3, kind: "passive",
        effect: {
          id: 18094102,
          triggers: [
            {
              on: "afterMove", cat: "status", requireHit: true, firstForTrigger: true,
              do: [{ op: "stat", who: "allies", stat: "atk", n: 2 }, { op: "stat", who: "allies", stat: "spa", n: 2 }]
            }
          ]
        },
        encoded: true, desc: "在寶可夢使出的變化招式首次成功時，會提高我方全體拍組的攻擊和特攻２階段。"
      }),
      tile(1011300225, -1, 4, 10, 120, {
        name: "寶可夢使出變化招式時攻擊下降Ｇ９", moveLevel: 3, kind: "passive",
        effect: {
          id: 18113409,
          triggers: [{ on: "afterMove", cat: "status", do: [{ op: "stat", who: "opps", stat: "atk", n: -1 }] }]
        },
        encoded: true, desc: "在寶可夢使出變化招式時，會降低對手全體拍組的攻擊１階段。"
      }),
      tile(1011300226, 1, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011300227, 2, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1011300228, 1, 2, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1011300229, 3, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1011300230, 2, 2, 3, 36, { name: "電擊：威力+4", kind: "power", moveId: 84, value: 4 }),
      tile(1011300231, 1, 3, 3, 36, { name: "電擊：威力+4", moveLevel: 2, kind: "power", moveId: 84, value: 4 }),
      tile(1011300232, 3, 2, 3, 36, { name: "電擊：威力+4", kind: "power", moveId: 84, value: 4 }),
      tile(1011300233, 2, 3, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1011300234, 1, 4, 10, 120, {
        name: "首次上場時計數加速１", moveLevel: 3, kind: "passive",
        effect: { id: 15010101, triggers: [{ on: "battleStart", do: [{ op: "syncCd", n: -1 }] }] }, encoded: true,
        desc: "首次上場時，發動拍組招式所需的行動數會減少１次。"
      }),
      tile(1011300235, 3, 3, 8, 96, {
        name: "上場時速度提升２", moveLevel: 2, kind: "passive",
        effect: { id: 18041802, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "spe", n: 2 }] }] },
        encoded: true, desc: "上場時，會提高自己的速度２階段。"
      }),
      tile(1011300236, 2, 4, 10, 120, {
        name: "拍組招式後ＨＰ中回復Ｇ１", moveLevel: 3, kind: "passive",
        effect: { id: 11010701, triggers: [{ on: "afterSync", do: [{ op: "healMaxHp", who: "allies", percent: 20 }] }] },
        encoded: true, desc: "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      }),
      tile(1011300237, -2, 0, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1011300238, -1, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011300239, -3, 0, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1011300240, -2, -1, 3, 36, { name: "電擊：威力+4", kind: "power", moveId: 84, value: 4 }),
      tile(1011300241, -1, -2, 7, 84, {
        name: "解除妨害狀態", moveLevel: 2, kind: "passive", effect: { id: 17030301, cureFirst: "interference" },
        encoded: true, desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1011300242, -3, -1, 3, 36, { name: "電擊：威力+4", moveLevel: 2, kind: "power", moveId: 84, value: 4 }),
      tile(1011300243, -2, -2, 7, 84, {
        name: "電擊：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 84,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 84, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1011300244, -1, -3, 10, 120, {
        name: "攻擊時特防下降９", moveLevel: 3, kind: "passive",
        effect: { id: 18046409, triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "spd", n: -1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特防１階段。"
      }),
      tile(1011300245, -3, -2, 10, 120, {
        name: "異常機率提升９", moveLevel: 3, kind: "passive",
        effect: {
          id: 22010109, statusChanceMultiplier: 10, statusFamily: "abnormal",
          notes: "異常機率提升９：依官方效果資料 22010109，成功率變成 10 倍（電擊的麻痺 10% → 100%）。"
        },
        encoded: true, desc: "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      }),
      tile(1011300246, 0, -3, 5, 60, { name: "電得又痛又麻之電之光線：威力+25", moveLevel: 3, kind: "power", moveId: 132300, value: 25 }),
      tile(1011300247, 0, 3, 5, 60, { name: "電得又痛又麻之電之光線：威力+25", moveLevel: 3, kind: "power", moveId: 132300, value: 25 })
    ],
    "luckyExclusive": [],
    "notes": [
      "沒有模擬的部分：受到的傷害減輕、挺住狀態、附帶回復狀態、石盤「ＨＰ回復招式回復量增加１」。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
