/* 棘兒＆月亮伊布 — 來源：brybry 遊戲資料表（trainerId 10067010000，2026-12-14 取得，首次推出 2021-07-30）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10067010000",
    "releaseDate": "2021-07-30",
    "name": "棘兒＆月亮伊布",
    "short": "棘兒（月亮伊布）",
    "mon": "月亮伊布",
    "type": "dark",
    "weak": "fairy",
    "role": "support",
    "rarity": 4,
    "category": "pokefair",
    "exRole": null,
    "tags": [
      "惡",
      "太陽眼鏡",
      "我行我素",
      "帕希歐"
    ],
    "themeSkills": [
      {"tag": "惡", "hp": 60},
      {"tag": "太陽眼鏡", "hp": 15},
      {"tag": "我行我素", "hp": 15},
      {"tag": "帕希歐", "hp": 13}
    ],
    "stats": {
      "hp": [
        105,
        168,
        228,
        470,
        522,
        574,
        730
      ],
      "atk": [
        9,
        42,
        72,
        193,
        217,
        241,
        313
      ],
      "def": [
        13,
        40,
        64,
        163,
        183,
        203,
        263
      ],
      "spa": [
        13,
        50,
        86,
        229,
        257,
        285,
        369
      ],
      "spd": [
        13,
        40,
        64,
        163,
        183,
        203,
        263
      ],
      "spe": [
        14,
        50,
        83,
        215,
        243,
        271,
        355
      ]
    },
    "moves": [
      {
        "id": 33,
        "name": "撞擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 25,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 19051,
        "name": "速度強化Ｇ",
        "desc": "提高我方全體拍組的速度２階段。",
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
            "stat": "spe",
            "n": 2
          }
        ]
      },
      {
        "id": 555,
        "name": "大聲咆哮",
        "desc": "降低對手的特攻１階段。",
        "group": "move",
        "type": "dark",
        "cat": "spec",
        "power": 39,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spa",
            "n": -1
          }
        ]
      },
      {
        "id": 10670,
        "name": "讓你活力滿滿喔？",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的６０％。解除我方的異常狀態。解除我方的畏縮、混亂和束縛狀態。讓我方變成挺住狀態。當自己的氣魄提高時，會讓我方變成附帶回復狀態。",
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
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 60
          },
          {
            "op": "cure",
            "who": "allyTarget"
          }
        ],
        "notes": "回復 HP 用 healMaxHp 表示；挺住狀態、「自己的氣魄提高時變成附帶回復狀態」引擎沒有對應狀態，未編碼。"
      }
    ],
    "sync": {
      "id": 83700,
      "name": "異想天開之出奇一擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dark",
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
        "id": 11011101,
        "name": "被攻擊時ＨＰ回復Ｇ1",
        "desc": "受到招式攻擊時，有２０％的機率會回復我方全體拍組的ＨＰ。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 6.25,
                "chance": 0.2
              }
            ]
          }
        ],
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
      },
      {
        "id": 12020404,
        "name": "被攻擊時招式計量槽增加4",
        "desc": "受到招式攻擊時，有５０％的機率會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "gauge",
                "n": 1,
                "chance": 0.5
              }
            ]
          }
        ]
      },
      {
        "id": 17044001,
        "name": "中毒灼傷麻痺同步",
        "desc": "當自己陷入中毒、劇毒、麻痺或是灼傷狀態時，會讓賦予自己異常狀態的對手陷入相同的異常狀態。若是因我方而陷入中毒、劇毒、麻痺或是灼傷狀態時則除外。",
        "syncStatus": [
          "poison",
          "toxic",
          "paralysis",
          "burn"
        ],
        "notes": "以 syncStatus 表示：對手的招式或被動讓自己陷入這 4 種狀態時，出招的對手也陷入同一種（對手免疫、無效化或已經有異常狀態時不會）；我方自己造成的不算（PoMaTools、PasioNavi 線上拍組資料 mirrors_trigger_status、100% 一致，2026-12-20 核對）。陷入後馬上解除（cureFirst）的也算陷入過，兩站都沒寫，是推測。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1006701000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1006701001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1006701002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1006701003, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1006701004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1006701005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1006701006, 1, -2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1006701007, 2, -3, 3, 36, { name: "大聲咆哮：威力+2", kind: "power", moveId: 555, value: 2 }),
      tile(1006701008, 1, -3, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1006701009, 3, -4, 3, 36, { name: "大聲咆哮：威力+2", kind: "power", moveId: 555, value: 2 }),
      tile(1006701010, 2, -4, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1006701011, 1, -4, 2, 24, { name: "速度+5", moveLevel: 2, kind: "stat", stat: "spe", value: 5 }),
      tile(1006701012, 3, -5, 3, 36, { name: "大聲咆哮：威力+2", kind: "power", moveId: 555, value: 2 }),
      tile(1006701013, 2, -5, 6, 72, {
        name: "大聲咆哮：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 555,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 555, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1006701014, 1, -5, 10, 120, {
        name: "全種類下降無效", moveLevel: 3, kind: "passive",
        effect: { id: 18020901, statImmune: ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"] }, encoded: true,
        desc: "所有的能力都不會降低。"
      }),
      tile(1006701015, 3, -6, 9, 108, {
        name: "被攻擊時防禦提升１", moveLevel: 2, kind: "passive",
        effect: { id: 18043201, triggers: [{ on: "hitByMove", do: [{ op: "stat", who: "self", stat: "def", n: 1, chance: 0.2 }] }] },
        encoded: true, desc: "受到招式攻擊時，有２０％的機率會提高自己的防禦１階段。"
      }),
      tile(1006701016, 2, -6, 9, 108, {
        name: "被攻擊時特防提升１", moveLevel: 3, kind: "passive",
        effect: { id: 18043301, triggers: [{ on: "hitByMove", do: [{ op: "stat", who: "self", stat: "spd", n: 1, chance: 0.2 }] }] },
        encoded: true, desc: "受到招式攻擊時，有２０％的機率會提高自己的特防１階段。"
      }),
      tile(1006701017, -2, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1006701018, -3, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1006701019, -1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1006701020, -2, 3, 6, 72, {
        name: "速度強化Ｇ：招式後招式計量槽增加4", kind: "passive", moveId: 19051,
        effect: {
          id: 12020104,
          triggers: [{ on: "afterTrainer", requireHit: true, moveId: 19051, do: [{ op: "gauge", n: 1, chance: 0.5 }] }],
          notes: "50% 機率，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1006701021, -3, 4, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1006701022, -1, 3, 2, 24, { name: "防禦+5", moveLevel: 2, kind: "stat", stat: "def", value: 5 }),
      tile(1006701023, -2, 4, 6, 72, {
        name: "速度強化Ｇ：招式後招式次數回復3", moveLevel: 2, kind: "passive", moveId: 19051,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 19051, do: [{ op: "restoreUse", moveId: 19051, n: 1, chance: 0.4 }] }],
          notes: "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1006701024, -3, 5, 10, 120, {
        name: "讓你活力滿滿喔？：招式後防禦提升Ｇ1", moveLevel: 3, kind: "passive", moveId: 10670,
        effect: {
          id: 18045801,
          triggers: [{ on: "afterTrainer", moveId: 10670, do: [{ op: "stat", who: "allies", stat: "def", n: 1 }] }],
          notes: "讓你活力滿滿喔？是訓練家招式，只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的防禦１階段。"
      }),
      tile(1006701025, -1, 4, 8, 96, {
        name: "解除妨害狀態", moveLevel: 3, kind: "passive", effect: { id: 17030301, cureFirst: "interference" },
        encoded: true, desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1006701026, 1, 1, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1006701027, 2, 1, 4, 48, { name: "撞擊：威力+3", kind: "power", moveId: 33, value: 3 }),
      tile(1006701028, 1, 2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1006701029, 3, 1, 4, 48, { name: "撞擊：威力+3", kind: "power", moveId: 33, value: 3 }),
      tile(1006701030, 2, 2, 4, 48, { name: "撞擊：威力+3", kind: "power", moveId: 33, value: 3 }),
      tile(1006701031, 1, 3, 4, 48, { name: "速度+10", moveLevel: 2, kind: "stat", stat: "spe", value: 10 }),
      tile(1006701032, 3, 2, 4, 48, { name: "撞擊：威力+3", kind: "power", moveId: 33, value: 3 }),
      tile(1006701033, 2, 3, 6, 72, {
        name: "撞擊：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 33,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 33, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1006701034, 1, 4, 10, 120, {
        name: "拍組招式後解除異常狀態", moveLevel: 3, kind: "passive",
        effect: {
          id: 17030601,
          triggers: [
            {
              on: "afterSync",
              do: [{ op: "cure", who: "self", kinds: ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"] }]
            }
          ]
        },
        encoded: true, desc: "使出拍組招式後，會解除自己的異常狀態。"
      }),
      tile(1006701035, 3, 3, 9, 108, {
        name: "再次挺住２", moveLevel: 2, kind: "passive", effect: { id: 17040402, notes: "再次挺住（30% 機率）：引擎沒有追蹤挺住狀態，未編碼。" },
        encoded: false,
        desc: "除了特定情況之外，當挺住的效果使ＨＰ剩下１時，有３０％的機率會讓自己再次變成挺住狀態。"
      }),
      tile(1006701036, 2, 4, 10, 120, {
        name: "拍組招式後ＨＰ中回復Ｇ1", moveLevel: 3, kind: "passive",
        effect: { id: 11010701, triggers: [{ on: "afterSync", do: [{ op: "healMaxHp", who: "allies", percent: 20 }] }] },
        encoded: true, desc: "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      }),
      tile(1006701037, -2, 0, 3, 36, { name: "大聲咆哮：威力+2", kind: "power", moveId: 555, value: 2 }),
      tile(1006701038, -1, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1006701039, -3, 0, 3, 36, { name: "大聲咆哮：威力+2", kind: "power", moveId: 555, value: 2 }),
      tile(1006701040, -2, -1, 6, 72, {
        name: "讓你活力滿滿喔？：招式後招式計量槽增加4", kind: "passive", moveId: 10670,
        effect: {
          id: 12020104,
          triggers: [{ on: "afterTrainer", requireHit: true, moveId: 10670, do: [{ op: "gauge", n: 1, chance: 0.5 }] }],
          notes: "50% 機率，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1006701041, -1, -2, 4, 48, { name: "防禦+10", moveLevel: 2, kind: "stat", stat: "def", value: 10 }),
      tile(1006701042, -3, -1, 3, 36, { name: "大聲咆哮：威力+2", moveLevel: 2, kind: "power", moveId: 555, value: 2 }),
      tile(1006701043, -2, -2, 4, 48, { name: "特防+10", moveLevel: 2, kind: "stat", stat: "spd", value: 10 }),
      tile(1006701044, -1, -3, 10, 120, {
        name: "首次危機時ＨＰ回復4", moveLevel: 3, kind: "passive",
        effect: { id: 11010104, triggers: [{ on: "firstPinch", do: [{ op: "healMaxHp", percent: 40 }] }] },
        encoded: true, desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      }),
      tile(1006701045, -3, -2, 6, 72, {
        name: "讓你活力滿滿喔？：招式後招式次數回復2", moveLevel: 3, kind: "passive", moveId: 10670,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 10670, do: [{ op: "restoreUse", moveId: 10670, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1006701046, 0, -3, 5, 60, { name: "異想天開之出奇一擊：威力+25", moveLevel: 3, kind: "power", moveId: 83700, value: 25 }),
      tile(1006701047, 0, 3, 5, 60, { name: "異想天開之出奇一擊：威力+25", moveLevel: 3, kind: "power", moveId: 83700, value: 25 })
    ],
    "luckyExclusive": [
      {
        "id": 18090302,
        "name": "上場時速度提升Ｇ2",
        "desc": "上場時，會提高我方全體拍組的速度２階段。",
        "key": "ex18090302",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 2
              }
            ]
          }
        ],
        "notes": "專屬幸運餅乾（itemId 540000000070，單一技能）。"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
        "key": "ex11011109",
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
        "notes": "專屬幸運餅乾（itemId 540000000315，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ1",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "key": "ex17087201",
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
        ],
        "notes": "專屬幸運餅乾（三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ3",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "key": "ex17087303",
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
        ],
        "notes": "專屬幸運餅乾（三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2021-07-30 核對 PoMaTools 的 _startDate（2021-07-30T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、沒有 EX 體系（exRole -1 → null）、★4；PoMaTools 標示有 EX 立繪（hasEX，2024-09-19 開放），EX 立繪只記在這裡。",
      "單一形態，沒有超級進化、極巨化、太晶化或超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。",
      "拍組招式「異想天開之出奇一擊」沒有追加效果；格子 48 格，與 PoMaTools 的 grid 數量一致。",
      "讓你活力滿滿喔？：回復約最大 HP 的 60%（healMaxHp）、解除異常和畏縮／混亂／束縛（cure）；挺住狀態、「自己的氣魄提高時變成附帶回復狀態」引擎沒有對應狀態，未編碼。",
      "被動和石盤的機率效果（招式後招式計量槽增加 40%／50%、招式後招式次數回復 30%／40%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式和道具招式的石盤依規則用 afterTrainer 加 moveId。",
      "未編碼：石盤「再次挺住２」引擎沒有追蹤挺住狀態。",
      "被動「中毒灼傷麻痺同步」以 syncStatus 讓出招的對手也陷入同一種異常狀態（對手出招時才會發生）。",
      "石盤「全種類下降無效」以 statImmune 表示，「解除妨害狀態」以 cureFirst 表示。",
      "專屬幸運技能：「上場時速度提升Ｇ２」（itemId 540000000070，單一技能）；「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」（itemId 540000000315，PotentialLot 707005 三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
