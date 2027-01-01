/* 火村＆噴火駝 — 來源：brybry 2.75 遊戲資料表（trainerId 10221000000）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10221000000",
    "releaseDate": "2026-10-21",
    "name": "火村＆噴火駝",
    "short": "火村",
    "mon": "噴火駝",
    "type": "ground",
    "weak": "water",
    "role": "support",
    "rarity": 5,
    "category": "regular",
    "exRole": "sprint",
    "tags": [
      "地面",
      "豐緣",
      "邪惡組織",
      "組隊對戰"
    ],
    "themeSkills": [
      {"tag": "地面", "hp": 60},
      {"tag": "豐緣", "hp": 13},
      {"tag": "邪惡組織", "hp": 13},
      {"tag": "組隊對戰", "hp": 15}
    ],
    "stats": {
      "hp": [
        97,
        175,
        250,
        547,
        611,
        675,
        867
      ],
      "atk": [
        9,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "def": [
        16,
        55,
        91,
        234,
        266,
        298,
        394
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
        18,
        57,
        93,
        236,
        268,
        300,
        396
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
        "id": 341,
        "name": "泥巴射擊",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "ground",
        "cat": "spec",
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
        "id": 8208,
        "name": "豐緣的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成豐緣鬥陣（防禦）。豐緣鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有豐緣標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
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
          },
          {
            "op": "circle",
            "key": "hoenn_def",
            "name": "豐緣鬥陣（防禦）",
            "cat": "def",
            "tag": "豐緣"
          }
        ],
        "notes": "豐緣鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依豐緣標籤數量計算（基本 5%，我方每有 1 對豐緣標籤拍組再 +5%，最多 20%）。"
      },
      {
        "id": 261,
        "name": "鬼火",
        "desc": "讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onUse": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn"
          }
        ]
      },
      {
        "id": 12219,
        "name": "嘿嘿嘿！",
        "desc": "提高我方全體拍組的防禦和特防２階段。讓我方全體拍組變成附帶回復狀態。",
        "group": "trainer",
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
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          }
        ],
        "notes": "「讓我方全體拍組變成附帶回復狀態」是持續回復 HP，不影響輸出，未編碼。"
      }
    ],
    "sync": {
      "id": 130500,
      "name": "聰穎的熔岩隊副手之地面光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ground",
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
        "id": 13023605,
        "name": "被攻擊效果絕佳時寶可夢／拍組招式↓Ｇ５",
        "desc": "減輕我方受到效果絕佳之招式或效果絕佳之拍組招式攻擊時的傷害。",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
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
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1022100000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1022100001, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1022100002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1022100003, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1022100004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1022100005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1022100006, 1, -2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1022100007, 2, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1022100008, 1, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1022100009, 3, -4, 3, 36, { name: "泥巴射擊：威力+4", kind: "power", moveId: 341, value: 4 }),
      tile(1022100010, 2, -4, 3, 36, { name: "泥巴射擊：威力+4", kind: "power", moveId: 341, value: 4 }),
      tile(1022100011, 1, -4, 3, 36, { name: "泥巴射擊：威力+4", moveLevel: 2, kind: "power", moveId: 341, value: 4 }),
      tile(1022100012, 3, -5, 3, 36, { name: "泥巴射擊：命中率+5", kind: "accuracy", moveId: 341, value: 5 }),
      tile(1022100013, 2, -5, 7, 84, {
        name: "解除妨害狀態", moveLevel: 2, kind: "passive",
        effect: { id: 17030301, cureFirst: "interference", notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true,
        desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1022100014, 1, -5, 10, 120, {
        name: "攻擊灼傷中的對手時能力下降９", moveLevel: 3, kind: "passive",
        effect: {
          id: 18110109,
          triggers: [
            {
              on: "afterAttackHit", if: { k: "targetStatusKind", kind: "burn" },
              do: [{ op: "stat", who: "hitTargets", randomStat: ["atk", "def", "spa", "spd", "spe", "acc", "eva"], n: -1 }]
            }
          ],
          notes: "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        encoded: true,
        desc: "當對手陷入灼傷狀態且使出招式攻擊成功時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力１階段。"
      }),
      tile(1022100015, 3, -6, 4, 48, { name: "速度+10", moveLevel: 2, kind: "stat", stat: "spe", value: 10 }),
      tile(1022100016, 2, -6, 10, 120, {
        name: "攻擊時招式計量槽增加９", moveLevel: 3, kind: "passive",
        effect: { id: 12021009, triggers: [{ on: "afterAttackHit", do: [{ op: "gauge", n: 1 }] }] }, encoded: true,
        desc: "使出招式攻擊成功時，會幫自己增加１條招式計量槽。"
      }),
      tile(1022100017, -2, 2, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1022100018, -3, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1022100019, -1, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1022100020, -2, 3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1022100021, -3, 4, 7, 84, {
        name: "鬼火：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 261,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 261, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → ４０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1022100022, -1, 3, 8, 96, {
        name: "鬥陣時招式計量槽加速２", moveLevel: 2, kind: "passive",
        effect: { id: 12012402, gaugeAccel: [{ n: 2, cond: "anyCircle" }], notes: "有鬥陣時計量槽累積 ×[1＋2×25%÷拍組數]（巴哈姆特、seppin 實測公式）。" },
        encoded: true, desc: "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      }),
      tile(1022100023, -2, 4, 7, 84, {
        name: "鬥陣時ＨＰ回復１", moveLevel: 2, kind: "passive", effect: { id: 11014401, notes: "回復自己的ＨＰ不影響輸出，未編碼。" },
        encoded: false, desc: "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1022100024, -3, 5, 10, 120, {
        name: "豐緣鬥陣（防禦）時間延長３", moveLevel: 3, kind: "passive",
        effect: { id: 19054903, extends: [{ field: "circle", key: "hoenn_def", sec: 30 }] }, encoded: true,
        desc: "我方場地變成豐緣鬥陣（防禦）的瞬間在場上時，會延長豐緣鬥陣（防禦）的持續時間。"
      }),
      tile(1022100025, -1, 4, 10, 120, {
        name: "鬥陣時攻擊招式威力↓２", moveLevel: 3, kind: "passive",
        effect: { id: 13022402, notes: "此效果尚未模擬（減輕我方受到的傷害，不影響輸出）。" }, encoded: false,
        desc: "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1022100026, 1, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1022100027, 2, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1022100028, 1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1022100029, 3, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1022100030, 2, 2, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1022100031, 1, 3, 7, 84, {
        name: "豐緣的團結：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 8208,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 8208, do: [{ op: "restoreUse", moveId: 8208, n: 1, chance: 0.3 }] }],
          notes: "等級 2 → ３０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1022100032, 3, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1022100033, 2, 3, 7, 84, {
        name: "首次拍組招式後場地招式計量槽加速", moveLevel: 2, kind: "passive",
        effect: { id: 19020501, triggers: [{ on: "afterSync", first: true, do: [{ op: "gaugeAccelField" }] }] },
        encoded: true, desc: "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1022100034, 1, 4, 10, 120, {
        name: "拍組招式後ＨＰ中回復Ｇ１", moveLevel: 3, kind: "passive",
        effect: { id: 11010701, triggers: [{ on: "afterSync", do: [{ op: "healMaxHp", who: "allies", percent: 20 }] }] },
        encoded: true, desc: "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      }),
      tile(1022100035, 3, 3, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1022100036, 2, 4, 10, 120, {
        name: "寶可夢首次使出變化招式時計數加速１", moveLevel: 3, kind: "passive",
        effect: {
          id: 15012001,
          triggers: [{ on: "afterMove", cat: "status", firstForTrigger: true, do: [{ op: "syncCd", n: -1 }] }],
          notes: "「寶可夢首次使出變化招式時」：只算寶可夢的變化招式（鬼火），不含道具類招式（豐緣的團結）和訓練家招式；首次之後不再觸發。"
        },
        encoded: true, desc: "在寶可夢首次使出變化招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1022100037, -2, 0, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1022100038, -1, -1, 5, 60, {
        name: "冰凍無效", kind: "passive", effect: { id: 17010401, immune: ["freeze"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "不會陷入冰凍狀態。"
      }),
      tile(1022100039, -3, 0, 3, 36, { name: "泥巴射擊：威力+4", kind: "power", moveId: 341, value: 4 }),
      tile(1022100040, -2, -1, 3, 36, { name: "泥巴射擊：威力+4", kind: "power", moveId: 341, value: 4 }),
      tile(1022100041, -1, -2, 7, 84, {
        name: "泥巴射擊：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 341,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 341, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → ４０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1022100042, -3, -1, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive",
        effect: { id: 17030501, cureFirst: "abnormal", notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1022100043, -2, -2, 7, 84, {
        name: "嘿嘿嘿！：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 12219,
        effect: {
          id: 13060202,
          triggers: [
            {
              on: "afterTrainer", requireHit: true, moveId: 12219,
              do: [{ op: "restoreUse", moveId: 12219, n: 1, chance: 0.3 }]
            }
          ],
          notes: "這格掛在訓練家招式「嘿嘿嘿！」上，依規則用 afterTrainer 加 moveId。等級 2 → ３０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1022100044, -1, -3, 10, 120, {
        name: "首次危機時ＨＰ回復４", moveLevel: 3, kind: "passive",
        effect: { id: 11010104, triggers: [{ on: "firstPinch", do: [{ op: "healMaxHp", percent: 40 }] }] },
        encoded: true, desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      }),
      tile(1022100045, -3, -2, 10, 120, {
        name: "嘿嘿嘿！：出招後防禦特防提升Ｇ９", moveLevel: 3, kind: "passive", moveId: 12219,
        effect: {
          id: 18112809,
          triggers: [
            {
              on: "afterTrainer", requireHit: true, moveId: 12219,
              do: [{ op: "stat", who: "allies", stat: "def", n: 1 }, { op: "stat", who: "allies", stat: "spd", n: 1 }]
            }
          ],
          notes: "這格掛在訓練家招式「嘿嘿嘿！」上，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的防禦和特防１階段。"
      }),
      tile(1022100046, 0, -3, 5, 60, { name: "聰穎的熔岩隊副手之地面光線：威力+25", moveLevel: 3, kind: "power", moveId: 130500, value: 25 }),
      tile(1022100047, 0, 3, 5, 60, { name: "聰穎的熔岩隊副手之地面光線：威力+25", moveLevel: 3, kind: "power", moveId: 130500, value: 25 })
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
      "遊戲資料沒有火村的超覺醒被動（TrainerSpecialAwaking 無此拍組），也沒有超級進化或極巨化招式。",
      "豐緣的團結的鬥陣「減輕傷害」部分不影響輸出，未編碼；鬥陣威力加成由引擎依豐緣標籤數量計算。",
      "嘿嘿嘿！的「附帶回復狀態」是持續回復 HP，不影響輸出，未編碼。",
      "被動「被攻擊效果絕佳時寶可夢／拍組招式↓Ｇ」以及石盤的回復 HP、減輕傷害效果不影響輸出，未編碼。",
      "石盤「攻擊灼傷中的對手時能力下降９」：隨機降低對手七種能力中的一種，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "主題技能「地面」只有最大 HP 提升（遊戲資料 TeamSkillEffect 只有 40010001），沒有屬性攻擊加成。",
      "專屬幸運技能（itemId 542000000100）三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
