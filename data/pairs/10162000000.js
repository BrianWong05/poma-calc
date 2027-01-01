/* 明輝＆帝牙盧卡 — 來源：brybry 遊戲資料表（trainerId 10162000000，2026-12-14 取得，首次推出 2022-01-13）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10162000000",
    "releaseDate": "2022-01-13",
    "name": "明輝＆帝牙盧卡",
    "short": "明輝（帝牙盧卡）",
    "mon": "帝牙盧卡",
    "type": "dragon",
    "weak": "fighting",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "龍",
      "神奧",
      "主角",
      "圍巾",
      "知識豐富"
    ],
    "themeSkills": [
      {"tag": "龍", "hp": 24, "type": "dragon", "atk": 24},
      {"tag": "神奧", "hp": 7, "atk": 4},
      {"tag": "主角", "hp": 7, "atk": 4},
      {"tag": "圍巾", "hp": 8, "atk": 5},
      {"tag": "知識豐富", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        108,
        185,
        257,
        543,
        607,
        671,
        863
      ],
      "atk": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "def": [
        16,
        38,
        59,
        136,
        152,
        168,
        216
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
        16,
        38,
        59,
        136,
        152,
        168,
        216
      ],
      "spe": [
        15,
        49,
        82,
        214,
        242,
        270,
        354
      ]
    },
    "moves": [
      {
        "id": 459,
        "name": "時光咆哮",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 178,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19650,
        "name": "龍之祈願",
        "desc": "將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）",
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
            "type": "dragon",
            "ex": false
          }
        ]
      },
      {
        "id": 19052,
        "name": "速度強化＋",
        "desc": "提高自己的速度３階段。",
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
            "stat": "spe",
            "n": 3
          }
        ]
      },
      {
        "id": 11620,
        "name": "並肩作戰吧！",
        "desc": "提高自己的特攻２階段。提高自己的命中率１階段。提高自己的擊中要害率３階段。",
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
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "acc",
            "n": 1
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
      "id": 86600,
      "name": "綻放溫柔光輝之時光咆哮",
      "desc": "當領域為龍之領域時，威力會提高。",
      "group": "sync",
      "type": "dragon",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "zone",
            "type": "dragon"
          },
          "mult": 2,
          "label": "龍之領域"
        }
      ],
      "notes": "「當領域為龍之領域時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 18045104,
        "name": "上場時特攻提升４",
        "desc": "上場時，會提高自己的特攻４階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 4
              }
            ]
          }
        ]
      },
      {
        "id": 17046309,
        "name": "訓練家出招後下次不消耗計量槽９",
        "desc": "在訓練家使出招式時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 15010301,
        "name": "首次拍組招式後計數加速１",
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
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
      }
    ],
    "saPassive": {
      "id": 32012601,
      "name": "光輝耀眼的金剛石",
      "desc": "當使出「龍之祈願」時，會讓發動拍組招式所需的行動數減少１次。在訓練家使出招式時，會提高自己的下次特殊招式威力增強１階段。",
      "triggers": [
        {
          "on": "afterTrainer",
          "moveId": 19650,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            }
          ]
        },
        {
          "on": "afterTrainer",
          "do": [
            {
              "op": "upNext",
              "who": "self",
              "cat": "spec",
              "n": 1
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15013509 使出龍之祈願時計數加速９（afterTrainer 加 moveId 19650）、17068709 訓練家招式後賦予特殊增強(１)９（道具類招式也算）。"
    },
    "grid": [
      tile(1016200000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1016200001, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1016200002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1016200003, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1016200004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1016200005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1016200006, 1, -2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1016200007, 2, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1016200008, 1, -3, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1016200009, 3, -4, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1016200010, 2, -4, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1016200011, 1, -4, 3, 36, { name: "時光咆哮：威力+2", moveLevel: 2, kind: "power", moveId: 459, value: 2 }),
      tile(1016200012, 3, -5, 3, 36, { name: "時光咆哮：威力+2", kind: "power", moveId: 459, value: 2 }),
      tile(1016200013, 2, -5, 7, 84, {
        name: "時光咆哮：招式後招式計量槽增加４", moveLevel: 2, kind: "passive", moveId: 459,
        effect: {
          id: 12020104,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 459, do: [{ op: "gauge", n: 1, chance: 0.5 }] }],
          notes: "50％機率增加 1 條招式計量槽，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1016200014, 1, -5, 10, 120, {
        name: "時光咆哮：招式後計數加速１", moveLevel: 3, kind: "passive", moveId: 459,
        effect: {
          id: 15010601,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 459, do: [{ op: "syncCd", n: -1, chance: 0.2 }] }],
          notes: "20％機率讓發動拍組招式所需的行動數減少 1 次，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有２０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      }),
      tile(1016200015, 3, -6, 3, 36, { name: "時光咆哮：威力+2", moveLevel: 2, kind: "power", moveId: 459, value: 2 }),
      tile(1016200016, 2, -6, 9, 108, {
        name: "時光咆哮：攻擊時特防下降４", moveLevel: 3, kind: "passive", moveId: 459,
        effect: {
          id: 18046404,
          triggers: [{ on: "afterAttackHit", moveId: 459, do: [{ op: "stat", who: "hitTargets", stat: "spd", n: -1, chance: 0.5 }] }],
          notes: "50％機率降低對手特防 1 階段，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會降低對手的特防１階段。"
      }),
      tile(1016200017, -2, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1016200018, -3, 2, 3, 36, { name: "時光咆哮：命中率+5", kind: "accuracy", moveId: 459, value: 5 }),
      tile(1016200019, -2, 2, 7, 84, {
        name: "速度強化＋：招式後招式次數回復２", kind: "passive", moveId: 19052,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19052, do: [{ op: "restoreUse", moveId: 19052, n: 1, chance: 0.3 }] }],
          notes: "30％機率回復該招式的使用次數 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家／道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1016200020, -3, 3, 3, 36, { name: "時光咆哮：命中率+5", moveLevel: 2, kind: "accuracy", moveId: 459, value: 5 }),
      tile(1016200021, -1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1016200022, -2, 3, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1016200023, -3, 4, 6, 72, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1016200024, -1, 3, 10, 120, {
        name: "訓練家出招後下次效果絕佳威力提升４", moveLevel: 3, kind: "passive",
        effect: {
          id: 17047104, triggers: [{ on: "afterTrainer", do: [{ op: "seNext", who: "self", chance: 0.5 }] }],
          notes: "50％機率變成下次效果絕佳威力提升狀態，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "在訓練家使出招式時，有５０％的機率會讓自己變成下次效果絕佳威力提升狀態。"
      }),
      tile(1016200025, -2, 4, 10, 120, {
        name: "必中化", moveLevel: 3, kind: "passive", effect: { id: 13030101, sureHit: true }, encoded: true,
        desc: "招式必定會命中。"
      }),
      tile(1016200026, 2, -1, 5, 60, {
        name: "沙暴無效", kind: "passive", effect: { id: 20010101, notes: "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。" }, encoded: false,
        desc: "不會受到沙暴所造成的傷害。"
      }),
      tile(1016200027, 3, -1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1016200028, 2, 0, 3, 36, { name: "時光咆哮：威力+2", kind: "power", moveId: 459, value: 2 }),
      tile(1016200029, 1, 1, 3, 36, { name: "時光咆哮：威力+2", kind: "power", moveId: 459, value: 2 }),
      tile(1016200030, 3, 0, 4, 48, { name: "速度+10", moveLevel: 2, kind: "stat", stat: "spe", value: 10 }),
      tile(1016200031, 2, 1, 9, 108, {
        name: "龍之領域時拍組招式威力提升４", moveLevel: 2, kind: "passive",
        effect: {
          id: 16014104, power: [{ scope: "sync", value: 0.4, cond: { k: "zone", type: "dragon" } }],
          notes: "等級 4 → +40%（官方效果資料 16014104）。"
        },
        encoded: true, desc: "當領域為龍之領域時，會提高拍組招式的威力。"
      }),
      tile(1016200032, 1, 2, 10, 120, {
        name: "龍之領域時威力提升２", moveLevel: 3, kind: "passive",
        effect: {
          id: 13016202, power: [{ scope: "move", value: 0.2, cond: { k: "zone", type: "dragon" } }],
          notes: "等級 2 → +20%（官方效果資料 13016202）；文字只寫「招式」，編成 scope move（含同步招式、不含拍組招式與極巨化招式），這是推測。"
        },
        encoded: true, desc: "當領域為龍之領域時，會提高招式的威力。"
      }),
      tile(1016200033, 3, 1, 7, 84, {
        name: "龍之祈願：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 19650,
        effect: {
          id: 12020103, triggers: [{ on: "afterTrainer", moveId: 19650, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40％機率增加 1 條招式計量槽，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1016200034, 2, 2, 7, 84, {
        name: "龍之祈願：招式後招式次數回復２", moveLevel: 3, kind: "passive", moveId: 19650,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19650, do: [{ op: "restoreUse", moveId: 19650, n: 1, chance: 0.3 }] }],
          notes: "30％機率回復該招式的使用次數 1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1016200035, -1, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1016200036, -2, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1016200037, -1, -2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1016200038, -3, -1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1016200039, -2, -2, 7, 84, {
        name: "並肩作戰吧！：招式後招式次數回復２", kind: "passive", moveId: 11620,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 11620, do: [{ op: "restoreUse", moveId: 11620, n: 1, chance: 0.3 }] }],
          notes: "30％機率回復該招式的使用次數 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家／道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1016200040, -3, -2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1016200041, -1, -3, 5, 60, {
        name: "特攻下降無效", moveLevel: 2, kind: "passive",
        effect: { id: 18020301, statImmune: ["spa"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true, desc: "特攻不會降低。"
      }),
      tile(1016200042, -2, -3, 4, 48, { name: "防禦+10", moveLevel: 2, kind: "stat", stat: "def", value: 10 }),
      tile(1016200043, -3, -3, 7, 84, { name: "特攻+20", moveLevel: 2, kind: "stat", stat: "spa", value: 20 }),
      tile(1016200044, -1, -4, 10, 120, {
        name: "依速度升幅拍組招式↑", moveLevel: 3, kind: "passive",
        effect: {
          id: 16010501,
          power: [{ scope: "sync", stat: "spe", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1], value: 0 }],
          notes: "依官方效果資料（PassiveSkillElement 16010501），速度 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        encoded: true, desc: "自己的速度提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1016200045, -2, -4, 10, 120, {
        name: "龍之領域時招式計量槽加速２", moveLevel: 3, kind: "passive",
        effect: {
          id: 12010902, gaugeAccel: [{ n: 2, cond: { k: "zone", type: "dragon" } }],
          notes: "龍之領域時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        encoded: true, desc: "當領域為龍之領域時，招式計量槽會累積得較快。"
      }),
      tile(1016200046, 0, -3, 5, 60, { name: "綻放溫柔光輝之時光咆哮：威力+25", moveLevel: 3, kind: "power", moveId: 86600, value: 25 }),
      tile(1016200047, 0, 3, 5, 60, { name: "綻放溫柔光輝之時光咆哮：威力+25", moveLevel: 3, kind: "power", moveId: 86600, value: 25 }),
      tile(1016200048, 0, -2, 7, 84, {
        name: "特攻提升時威力提升１", moveLevel: 2, kind: "passive",
        effect: {
          id: 13018401, power: [{ scope: "move", value: 0.1, cond: { k: "selfStatUp", stat: "spa" } }],
          notes: "等級 1 → +10%（官方效果資料 13018401），條件是自己的特攻階段大於 0；文字只寫「招式」，編成 scope move，這是推測。"
        },
        encoded: true, desc: "當自己的特攻提高時，會提高招式的威力。"
      }),
      tile(1016200049, 0, -4, 10, 120, {
        name: "時光咆哮：攻擊時特攻下降９", moveLevel: 4, kind: "passive", moveId: 459,
        effect: {
          id: 18105909,
          triggers: [{ on: "afterAttackHit", moveId: 459, do: [{ op: "stat", who: "hitTargets", stat: "spa", n: -1 }] }],
          notes: "「使出招式攻擊成功時」，說明沒有機率，編成 100% 發動；對手的特攻不影響我方輸出。"
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特攻１階段。"
      }),
      tile(1016200050, 0, -5, 10, 120, {
        name: "拍組招式瞄準要害１", moveLevel: 5, kind: "passive",
        effect: { id: 18050901, critStage: [{ scope: "sync", n: 1 }] }, encoded: true, desc: "使出拍組招式攻擊時，容易擊中要害。"
      }),
      tile(1016200051, 0, 2, 7, 84, {
        name: "特攻提升時拍組招式威力提升２", moveLevel: 2, kind: "passive",
        effect: {
          id: 16013302, power: [{ scope: "sync", value: 0.2, cond: { k: "selfStatUp", stat: "spa" } }],
          notes: "等級 2 → +20%（官方效果資料 16013302），條件是自己的特攻階段大於 0。"
        },
        encoded: true, desc: "當自己的特攻提高時，會提高拍組招式的威力。"
      }),
      tile(1016200052, -1, 4, 10, 120, {
        name: "異常無效", moveLevel: 4, kind: "passive",
        effect: { id: 17011701, immune: ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "不會陷入異常狀態。"
      }),
      tile(1016200053, 1, 3, 10, 120, {
        name: "龍之領域時間延長３", moveLevel: 5, kind: "passive",
        effect: { id: 19025803, extends: [{ field: "zone", key: "dragon", sec: 30 }] }, encoded: true,
        desc: "領域變成龍之領域的瞬間在場上時，會延長龍之領域的持續時間。"
      })
    ],
    "luckyExclusive": [
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "key": "arcLucky13010603",
        "notes": "專用的塔潛能餅乾１（itemId 540000000344，PotentialLot 707006 三選一之一）。"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "key": "arcLucky16010305",
        "notes": "等級 5 → +50%（官方效果資料 16010305）。專用的塔潛能餅乾１（itemId 540000000344，PotentialLot 707006 三選一之一）。"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ],
        "key": "arcLucky17085605",
        "notes": "專用的塔潛能餅乾１（itemId 540000000344，PotentialLot 707006 三選一之一）。"
      },
      {
        "id": 99047901,
        "name": "開始流動的時光",
        "desc": "首次上場時，會將領域變成龍之領域。首次使出拍組招式時，會將領域變成龍之領域。（龍之領域會提高龍屬性的攻擊的威力。）",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "zone",
                "type": "dragon",
                "ex": false
              }
            ]
          },
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "zone",
                "type": "dragon",
                "ex": false
              }
            ]
          }
        ],
        "key": "arcLucky99047901",
        "notes": "PassiveSkillChild：19023301 首次上場時變成龍之領域、19050701 首次拍組招式後變成龍之領域。後者在遊戲裡是拍組招式打出去之前就會變成龍之領域；引擎的 afterSync 在拍組招式之後才設定（但首次上場時已先設定過龍之領域，通常不影響第一次拍組招式的威力條件）。拍組專屬幸運技能（PotentialItem 541000000007，PotentialLot 808007，專用的塔潛能餅乾２，必得）。"
      }
    ],
    "notes": [
      "拍組分類 pokefair（群星）：Trainer 表 exclusivity 2、PoMaTools meta.exclusivity 2；體系 技術型、EX體系 輔助型（PoMaTools meta.role 3、exRole 2）、★5。role／exRole／rarity 以 PoMaTools 為準（與 Trainer 表的 role、rarity 一致，Trainer 表沒有 EX 欄位）。首次推出日期 2022-01-13 取自 PoMaTools 的 _startDate（1642053600000，UTC）。PoMaTools 標示有 EX 立繪，立繪不影響計算。資料取自 brybry 遊戲資料表（2026-12-14 取得）。",
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "龍之祈願（Move 表 u3 = 2，user = Pokemon，要消耗 2 條計量槽）和速度強化＋（不耗計量槽）編成 group \"item\"，並肩作戰吧！（user = Trainer）編成 group \"trainer\"，都只觸發 afterTrainer。",
      "「在訓練家使出招式時」類被動（訓練家出招後下次不消耗計量槽９、石盤的訓練家出招後下次效果絕佳威力提升４、超覺醒的訓練家招式後賦予特殊增強(１)９）包含訓練家招式和道具類招式（並肩作戰吧！、龍之祈願、速度強化＋）。",
      "綻放溫柔光輝之時光咆哮的「當領域為龍之領域時，威力會提高」遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。",
      "「龍之領域時威力提升２／拍組招式威力提升４」「特攻提升時威力提升１／拍組招式威力提升２」依官方效果資料（+20%、+40%、+10%、+20%）；「龍之領域時間延長３」依延長 N×10 秒編為 30 秒；「龍之領域時招式計量槽加速２」依引擎既有 gaugeAccel 規則。文字只寫「招式」的威力提升編成 scope move（含同步招式、不含拍組招式與極巨化招式），這是推測。「依速度升幅拍組招式↑」依官方效果資料 16010501 逐階計算。",
      "石盤有機率的效果（時光咆哮：招式後招式計量槽增加４ 50%、招式後計數加速１ 20%、攻擊時特防下降４ 50%、訓練家出招後下次效果絕佳威力提升４ 50%、各招式的招式次數回復 30%、龍之祈願：招式後招式計量槽增加３ 40%）依「有機率的追加效果」設定決定當作沒發生（預設）或發生。「攻擊時特攻下降９」說明沒有機率，編成命中時 100% 降低；對手的特防和特攻不影響我方輸出。",
      "石盤未編碼的格子：沙暴無效（只影響我方受到的傷害）；解除異常狀態編為 cureFirst、異常無效編為 immune（睡眠、麻痺、中毒、劇毒、灼傷、冰凍）、特攻下降無效編為 statImmune。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得兩種——專用的塔潛能餅乾１（PotentialLot 707006 三選一：擊中要害時威力提升３、效果絕佳時拍組招式威力提升５、首次上場時賦予拍組招式增強５）和專用的塔潛能餅乾２（PotentialLot 808007，只有一個「開始流動的時光」）。「開始流動的時光」的「首次使出拍組招式時，會將領域變成龍之領域」遊戲裡在拍組招式打出去之前設定，引擎的 afterSync 在拍組招式之後才設定，但首次上場時已先設定過龍之領域。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
