/* 美極套裝阿響＆洛奇亞 — 來源：brybry 遊戲資料表（trainerId 10112100000，2026-12-13 取得，首次推出 2022-05-30）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, energy, orbs, ...data });
  const PAIR = {
    "id": "10112100000",
    "releaseDate": "2022-05-30",
    "name": "美極套裝阿響＆洛奇亞",
    "short": "美極套裝阿響",
    "mon": "洛奇亞",
    "type": "flying",
    "weak": "ghost",
    "role": "strikeS",
    "rarity": 5,
    "category": "master",
    "exRole": "field",
    "tags": [
      "飛行",
      "城都",
      "主角",
      "美極套裝",
      "圍巾"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "type": "flying",
        "atk": 30
      },
      {
        "tag": "城都",
        "atk": 8
      },
      {
        "tag": "主角",
        "atk": 8
      },
      {
        "tag": "美極套裝",
        "atk": 9
      },
      {
        "tag": "圍巾",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        100,
        185,
        266,
        585,
        653,
        721,
        925
      ],
      "atk": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        10,
        28,
        46,
        112,
        124,
        136,
        172
      ],
      "spa": [
        20,
        72,
        120,
        318,
        358,
        398,
        518
      ],
      "spd": [
        10,
        28,
        46,
        112,
        124,
        136,
        172
      ],
      "spe": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 177,
        "name": "氣旋攻擊",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 135,
        "acc": 95,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 19030,
        "name": "特攻強化",
        "desc": "提高自己的特攻２階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2
          }
        ]
      },
      {
        "id": 250,
        "name": "潮旋",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 38,
        "acc": 85,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "trap"
          }
        ]
      },
      {
        "id": 11121,
        "name": "以此定高下！",
        "desc": "有５０％的機率會讓自己發動拍組招式所需的行動數減少１次。提高自己的命中率１階段。讓自己變成下次必中要害狀態。提高自己的下次特殊招式威力增強３階段。",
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
            "n": -1,
            "chance": 0.5
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1
          },
          {
            "op": "critNext",
            "who": "self"
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "spec",
            "n": 3
          }
        ],
        "notes": "「有５０％的機率會讓自己發動拍組招式所需的行動數減少１次」依「有機率的追加效果」設定決定當作沒發生或發生。"
      }
    ],
    "sync": {
      "id": 88300,
      "name": "閃耀靈魂之氣旋攻擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "flying",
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
        "id": 28010901,
        "name": "城都的信念",
        "desc": "提高我方全體拍組的特殊招式威力２０％。減輕我方全體拍組受到特殊招式攻擊時的傷害２５％。當我方隊伍中擁有城都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "城都",
            "cat": "spec",
            "cap": 0.5
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 23010601,
        "name": "寶可夢招式全體化",
        "desc": "當使出對象為自己或１隻寶可夢的寶可夢招式成功時，該招式的對象會變成全體。受到此被動技能效果影響的招式，即使對象為複數，招式的威力與追加效果的成功率也不會降低。",
        "targetsAllScope": "move"
      },
      {
        "id": 13060709,
        "name": "寶可夢招式及拍組招式後招式次數回復９",
        "desc": "在寶可夢使出招式時，會幫自己的招式的使用次數回復１次。使出拍組招式後，會幫自己的招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "restoreUse",
                "n": 1
              }
            ]
          },
          {
            "on": "afterSync",
            "do": [
              {
                "op": "restoreUse",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。這組有次數的是特攻強化（道具，2 次）和訓練家招式「以此定高下！」（1 次）。特攻強化本身是道具類招式，使用時不會觸發「寶可夢使出招式時」。"
      },
      {
        "id": 16014401,
        "name": "依特攻升幅拍組招式↑",
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。",
        "power": [
          {
            "scope": "sync",
            "stat": "spa",
            "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1011210000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1011210001, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1011210002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1011210003, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1011210004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1011210005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011210006, 1, -2, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1011210007, 2, -3, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1011210008, 3, -4, 3, 36, { name: "氣旋攻擊：命中率+5", kind: "accuracy", moveId: 177, value: 5 }),
      tile(1011210009, 1, -3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011210010, 2, -4, 7, 84, {
        name: "氣旋攻擊：招式後招式計量槽增加３", kind: "passive", moveId: 177,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 177, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1011210011, 3, -5, 3, 36, { name: "氣旋攻擊：威力+2", kind: "power", moveId: 177, value: 2 }),
      tile(1011210012, 1, -4, 3, 36, { moveLevel: 2, name: "氣旋攻擊：威力+2", kind: "power", moveId: 177, value: 2 }),
      tile(1011210013, 2, -5, 7, 84, {
        moveLevel: 2, name: "氣旋攻擊：招式後招式計量槽增加３", kind: "passive", moveId: 177,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 177, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1011210014, 3, -6, 7, 84, { moveLevel: 2, name: "特攻+20", kind: "stat", stat: "spa", value: 20 }),
      tile(1011210015, 1, -5, 10, 120, {
        moveLevel: 3, name: "對手妨害狀態時拍組招式提升５", kind: "passive",
        effect: {
          id: 16014505, power: [{ scope: "sync", value: 0.5, cond: "targetInterference" }],
          notes: "對手陷入畏縮、混亂或束縛時拍組招式威力 +50%（階級 5 × 10%）。"
        },
        encoded: true, desc: "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的拍組招式的威力。"
      }),
      tile(1011210016, 2, -6, 10, 120, {
        moveLevel: 3, name: "拍組招式後賦予特殊增強(１)９", kind: "passive",
        effect: { id: 17048609, triggers: [{ on: "afterSync", do: [{ op: "upNext", n: 1, cat: "spec", who: "self" }] }] },
        encoded: true, desc: "使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      }),
      tile(1011210017, -1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011210018, -2, 3, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1011210019, -3, 4, 3, 36, { name: "潮旋：命中率+5", kind: "accuracy", moveId: 250, value: 5 }),
      tile(1011210020, -1, 3, 3, 36, { name: "潮旋：威力+4", kind: "power", moveId: 250, value: 4 }),
      tile(1011210021, -2, 4, 7, 84, {
        name: "潮旋：招式後招式計量槽增加３", kind: "passive", moveId: 250,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 250, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1011210022, -3, 5, 3, 36, { name: "潮旋：威力+4", kind: "power", moveId: 250, value: 4 }),
      tile(1011210023, -1, 4, 8, 96, {
        moveLevel: 2, name: "對手妨害狀態時威力↑２", kind: "passive",
        effect: {
          id: 13012202, power: [{ scope: "move", value: 0.2, cond: "targetInterference" }],
          notes: "對手陷入畏縮、混亂或束縛時招式威力 +20%（階級 2 × 10%）。"
        },
        encoded: true, desc: "當對手陷入畏縮、混亂或束縛狀態時，會提高自己的招式的威力。"
      }),
      tile(1011210024, -2, 5, 5, 60, { moveLevel: 2, name: "潮旋：命中率+10", kind: "accuracy", moveId: 250, value: 10 }),
      tile(1011210025, -3, 6, 7, 84, {
        moveLevel: 2, name: "下雨時招式計量槽加速２", kind: "passive",
        effect: { id: 12010102, gaugeAccel: [{ n: 2, cond: "rain" }] }, encoded: true, desc: "當天氣為下雨時，招式計量槽會累積得較快。"
      }),
      tile(1011210026, -1, 5, 10, 120, {
        moveLevel: 3, name: "必中化", kind: "passive", effect: { id: 13030101, sureHit: true }, encoded: true,
        desc: "招式必定會命中。"
      }),
      tile(1011210027, -2, 6, 8, 96, {
        moveLevel: 3, name: "下雨時拍組招式提升３", kind: "passive",
        effect: { id: 16011203, power: [{ scope: "sync", value: 0.3, cond: "rain" }], notes: "下雨時拍組招式威力 +30%（階級 3 × 10%）。" },
        encoded: true, desc: "當天氣為下雨時，會提高拍組招式的威力。"
      }),
      tile(1011210028, 2, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1011210029, 3, -1, 3, 36, { name: "潮旋：威力+4", kind: "power", moveId: 250, value: 4 }),
      tile(1011210030, 2, 0, 3, 36, { name: "潮旋：威力+4", kind: "power", moveId: 250, value: 4 }),
      tile(1011210031, 1, 1, 3, 36, { name: "潮旋：威力+4", kind: "power", moveId: 250, value: 4 }),
      tile(1011210032, 3, 0, 8, 96, { moveLevel: 2, name: "下雨時ＨＰ回復１", kind: "passive", effect: null, encoded: false, desc: "當天氣為下雨時，寶可夢每次行動後都會回復自己的ＨＰ。" }),
      tile(1011210033, 2, 1, 7, 84, {
        moveLevel: 2, name: "特攻強化：招式後招式次數回復２", kind: "passive", moveId: 19030,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19030, do: [{ op: "restoreUse", moveId: 19030, n: 1, chance: 0.3 }] }],
          notes: "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1011210034, 1, 2, 5, 60, { moveLevel: 2, name: "閃耀靈魂之氣旋攻擊：威力+25", kind: "power", moveId: 88300, value: 25 }),
      tile(1011210035, 3, 1, 10, 120, {
        moveLevel: 3, name: "上場時特攻提升２", kind: "passive",
        effect: { id: 18045102, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "spa", n: 2 }] }] },
        encoded: true, desc: "上場時，會提高自己的特攻２階段。"
      }),
      tile(1011210036, 2, 2, 10, 120, {
        moveLevel: 3, name: "無傷時寶可夢招式及拍組招式傷害↓５", kind: "passive", effect: null, encoded: false,
        desc: "在ＨＰ全滿時，會減輕受到招式或拍組招式攻擊時的傷害。"
      }),
      tile(1011210037, -2, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1011210038, -3, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1011210039, -2, 0, 3, 36, { name: "氣旋攻擊：威力+2", kind: "power", moveId: 177, value: 2 }),
      tile(1011210040, -1, -1, 3, 36, { name: "氣旋攻擊：威力+2", kind: "power", moveId: 177, value: 2 }),
      tile(1011210041, -3, 0, 3, 36, { moveLevel: 2, name: "氣旋攻擊：威力+2", kind: "power", moveId: 177, value: 2 }),
      tile(1011210042, -2, -1, 7, 84, {
        moveLevel: 2, name: "以此定高下！：招式後速度提升１", kind: "passive", moveId: 11121,
        effect: {
          id: 18046201,
          triggers: [{ on: "afterTrainer", moveId: 11121, do: [{ op: "stat", who: "self", stat: "spe", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高自己的速度１階段。"
      }),
      tile(1011210043, -1, -2, 5, 60, { moveLevel: 2, name: "閃耀靈魂之氣旋攻擊：威力+25", kind: "power", moveId: 88300, value: 25 }),
      tile(1011210044, -3, -1, 10, 120, {
        moveLevel: 3, name: "以此定高下！：招式後下次不消耗計量槽４", kind: "passive", moveId: 11121,
        effect: {
          id: 17046504,
          triggers: [{ on: "afterTrainer", moveId: 11121, do: [{ op: "freeNext", who: "self", chance: 0.5 }] }],
          notes: "50％ 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有５０％的機率會讓自己變成下次計量槽消耗０狀態。"
      }),
      tile(1011210045, -2, -2, 10, 120, {
        moveLevel: 3, name: "以此定高下！：招式後賦予特殊增強(１)２", kind: "passive", moveId: 11121,
        effect: {
          id: 17048702,
          triggers: [{ on: "afterTrainer", moveId: 11121, do: [{ op: "upNext", who: "self", cat: "spec", n: 1, chance: 0.3 }] }],
          notes: "30％ 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會提高自己的下次特殊招式威力增強１階段。"
      }),
      tile(1011210046, 0, -3, 5, 60, { moveLevel: 3, name: "閃耀靈魂之氣旋攻擊：威力+25", kind: "power", moveId: 88300, value: 25 }),
      tile(1011210047, 0, 3, 5, 60, { moveLevel: 3, name: "閃耀靈魂之氣旋攻擊：威力+25", kind: "power", moveId: 88300, value: 25 }),
      tile(1011210049, 0, -2, 0, 5, {
        moveLevel: 5, name: "首次上場時計數加速３＆特攻４↑", kind: "passive",
        effect: {
          id: 15016504,
          triggers: [{ on: "battleStart", do: [{ op: "syncCd", n: -3 }, { op: "stat", who: "self", stat: "spa", n: 4 }] }]
        },
        encoded: true,
        desc: "首次上場時，發動拍組招式所需的行動數會減少３次。首次上場時，會提高自己的特攻４階段。"
      }),
      tile(1011210050, 0, 2, 0, 5, {
        moveLevel: 4, name: "到達極點的爆炸氣浪", kind: "passive",
        effect: {
          id: 99045801,
          triggers: [
            {
              on: "afterTrainer",
              do: [{ op: "upNext", n: 3, cat: "spec", who: "self" }, { op: "upNext", n: 5, cat: "sync", who: "self" }]
            }
          ],
          notes: "PassiveSkillChild：17097209 訓練家出招後賦予特殊增強(３)、17097309 訓練家出招後賦予拍組招式增強(５)；依既有「在訓練家使出招式時」的編碼，只算自己的訓練家招式。"
        },
        encoded: true,
        desc: "在訓練家使出招式時，會提高自己的下次特殊招式威力增強３階段。在訓練家使出招式時，會提高自己的下次拍組招式威力增強５階段。"
      })
    ],
    "luckyExclusive": [
      {
        "key": "ex13010405",
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
      },
      {
        "key": "ex13010603",
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ]
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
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
      }
    ],
    "notes": [
      "Trainer 表 role 1、PoMaTools exRole 5：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeS、exRole field。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，這組拍組在 ScoutPickup 裡只出現在 includePairTypes 只有 MasterFair 的搜尋（美極套裝精選），所以歸類為大師；首次推出日期 2022-05-30 取自 PoMaTools 的 _startDate（UTC）。",
      "「城都的信念」減輕我方全體受到特殊招式攻擊時的傷害（含城都標籤加成）只影響我方受傷，未模擬。",
      "「寶可夢招式全體化」用 targetsAllScope: move：氣旋攻擊和潮旋（原本打單體）改打對手全體，威力和追加效果的成功率不減；潮旋的束縛也會套到全體。",
      "「寶可夢招式及拍組招式後招式次數回復９」沒有指明是哪一招，有使用次數限制的招式（特攻強化、以此定高下！）各回復 1 次（和 PasioNavi 一樣），見該被動的 notes。",
      "石盤「對手妨害狀態時威力↑２」「對手妨害狀態時拍組招式提升５」的 +20%／+50% 依官方效果資料。",
      "石盤「下雨時ＨＰ回復１」「無傷時寶可夢招式及拍組招式傷害↓５」只影響我方 HP 或受傷，未編碼。",
      "石盤「招式後招式計量槽增加３」是 40％ 機率、「招式後招式次數回復２」是 30％ 機率、「以此定高下！」的「下次不消耗計量槽４」是 50％、「賦予特殊增強(１)２」是 30％，都依「有機率的追加效果」設定。",
      "氣旋攻擊「命中率+５」「潮旋：命中率+５／＋１０」的命中率加成 kind 為 accuracy（引擎讀取 cell.value 加到招式命中率，上限 100）。",
      "石盤「到達極點的爆炸氣浪」（PassiveSkillChild 17097209、17097309）依既有「在訓練家使出招式時」的編碼，只在自己的訓練家招式（以此定高下！）後觸發。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用的潛能餅乾（itemId 540000000362，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
