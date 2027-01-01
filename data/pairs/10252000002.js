/* 卡蕪＆九尾 — 來源：brybry 遊戲資料表（trainerId 10252000002，2026-12-14 取得，首次推出 2025-05-01）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10252000002",
    "releaseDate": "2025-05-01",
    "name": "卡蕪＆九尾",
    "short": "卡蕪",
    "mon": "九尾",
    "type": "fire",
    "weak": "water",
    "role": "support",
    "rarity": 5,
    "category": "gym",
    "exRole": "field",
    "tags": [
      "火",
      "伽勒爾",
      "道館館主",
      "鬥志昂揚",
      "老手"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "hp": 60
      },
      {
        "tag": "伽勒爾",
        "hp": 13
      },
      {
        "tag": "道館館主",
        "hp": 13
      },
      {
        "tag": "鬥志昂揚",
        "hp": 15
      },
      {
        "tag": "老手",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        92,
        167,
        239,
        525,
        585,
        645,
        825
      ],
      "atk": [
        12,
        29,
        44,
        110,
        122,
        134,
        170
      ],
      "def": [
        12,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "spa": [
        13,
        33,
        51,
        128,
        144,
        160,
        208
      ],
      "spd": [
        14,
        48,
        81,
        213,
        241,
        269,
        353
      ],
      "spe": [
        15,
        53,
        89,
        232,
        260,
        288,
        372
      ]
    },
    "moves": [
      {
        "id": 83,
        "name": "火焰旋渦",
        "desc": "讓對手陷入束縛狀態。",
        "group": "move",
        "type": "fire",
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
        "id": 8223,
        "name": "伽勒爾的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成伽勒爾鬥陣（防禦）。伽勒爾鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有伽勒爾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "key": "galar_def",
            "name": "伽勒爾鬥陣（防禦）",
            "cat": "def",
            "tag": "伽勒爾"
          }
        ],
        "notes": "伽勒爾鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依伽勒爾標籤數量計算（基本 5%，我方每有 1 對伽勒爾標籤拍組再 +5%，最多 20%）。"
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
        "id": 12528,
        "name": "年輕人啊，去吧！",
        "desc": "提高我方全體拍組的特攻４階段。提高我方全體拍組的特防和命中率２階段。讓我方全體拍組變成下次效果絕佳威力提升狀態。",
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
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "acc",
            "n": 2
          },
          {
            "op": "seNext",
            "who": "allies"
          }
        ]
      }
    ],
    "sync": {
      "id": 119000,
      "name": "點燃腦細胞看透對手之火之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fire",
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
        "id": 99025801,
        "name": "熊熊點燃的希望之火",
        "desc": "提高我方全體拍組的火屬性招式威力。當自己將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "type": "fire",
            "value": 0.2
          }
        ],
        "triggers": [
          {
            "on": "selfSetCircle",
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
        "notes": "PassiveSkillChild：17082002 火屬性威力↑Ｇ2（等級 2 → 我方全體拍組的火屬性招式威力 +20%，依官方效果資料；文字只寫「招式」不含拍組招式，編成 scope move）、17073809 自身引發鬥陣時賦予物理／特殊增強(１)Ｇ9（自己將我方場地變成任一鬥陣時，我方全體下次物理／特殊招式威力增強 +1 階，用 selfSetCircle）。"
      },
      {
        "id": 15010301,
        "name": "首次拍組招式後計數加速1",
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
      },
      {
        "id": 18020901,
        "name": "全種類下降無效",
        "desc": "所有的能力都不會降低。",
        "statImmune": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva",
          "crit"
        ]
      }
    ],
    "saPassive": {
      "id": 32020201,
      "name": "點燃鬥志喚醒腦細胞！",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓我方場地變成伽勒爾鬥陣（防禦）。我方場地變成伽勒爾鬥陣（防禦）的瞬間在場上時，會延長伽勒爾鬥陣（防禦）的持續時間。",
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
              "op": "circle",
              "key": "galar_def",
              "name": "伽勒爾鬥陣（防禦）",
              "cat": "def",
              "tag": "伽勒爾"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "circle",
          "key": "galar_def",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、19056801 首次拍組招式後場地變成伽勒爾鬥陣（防禦）、19057003 伽勒爾鬥陣（防禦）時間延長3（鬥陣時間延長３＝等級 3 → +30 秒）。"
    },
    "grid": [
      tile(1800101830, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800101831, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800101832, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800101833, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800101834, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800101835, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800101836, 1, -2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800101837, 2, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800101838, 1, -3, 3, 36, { name: "火焰旋渦：威力+4", kind: "power", moveId: 83, value: 4 }),
      tile(1800101839, 3, -4, 5, 60, { name: "灼傷無效", kind: "passive", effect: { id: 17010201, immune: ["burn"] }, encoded: true, desc: "不會陷入灼傷狀態。" }),
      tile(1800101840, 2, -4, 3, 36, { name: "火焰旋渦：威力+4", kind: "power", moveId: 83, value: 4 }),
      tile(1800101841, 1, -4, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1800101842, 3, -5, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800101843, 2, -5, 7, 84, {
        name: "解除妨害狀態", moveLevel: 2, kind: "passive", effect: { id: 17030301, cureFirst: "interference" },
        encoded: true, desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1800101844, 1, -5, 7, 84, {
        name: "迷你傷藥Ｇ：招式後招式次數回復2", moveLevel: 3, kind: "passive", moveId: 19001,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19001, do: [{ op: "restoreUse", moveId: 19001, n: 1, chance: 0.3 }] }],
          notes: "30％機率該招式的使用次數回復 1，依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800101845, 3, -6, 10, 120, {
        name: "迷你傷藥Ｇ：ＨＰ回復招式回復量增加1", moveLevel: 2, kind: "passive", moveId: 19001,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1800101846, 2, -6, 10, 120, {
        name: "首次危機時ＨＰ回復4", moveLevel: 3, kind: "passive",
        effect: { id: 11010104, triggers: [{ on: "firstPinch", do: [{ op: "healMaxHp", percent: 40 }] }] },
        encoded: true, desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      }),
      tile(1800101847, -2, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800101848, -3, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800101849, -1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800101850, -2, 3, 7, 84, { name: "火焰旋渦：命中率+15", kind: "accuracy", moveId: 83, value: 15 }),
      tile(1800101851, -3, 4, 4, 48, { name: "特防+10", moveLevel: 2, kind: "stat", stat: "spd", value: 10 }),
      tile(1800101852, -1, 3, 8, 96, {
        name: "鬥陣時ＨＰ回復1", moveLevel: 2, kind: "passive", effect: { id: 11014401, notes: "回復自己的ＨＰ不影響輸出，未編碼。" },
        encoded: false, desc: "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1800101853, -2, 4, 7, 84, {
        name: "年輕人啊，去吧！：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 12528,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 12528, do: [{ op: "restoreUse", moveId: 12528, n: 1, chance: 0.3 }] }],
          notes: "30％機率該招式的使用次數回復 1，依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800101854, -3, 5, 7, 84, { name: "HP+40", moveLevel: 3, kind: "stat", stat: "hp", value: 40 }),
      tile(1800101855, -1, 4, 10, 120, {
        name: "首次拍組招式後ＨＰ中回復Ｇ1", moveLevel: 3, kind: "passive",
        effect: { id: 11012701, triggers: [{ on: "afterSync", first: true, do: [{ op: "healMaxHp", who: "allies", percent: 20 }] }] },
        encoded: true, desc: "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      }),
      tile(1800101856, 1, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800101857, 2, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800101858, 1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800101859, 3, 1, 5, 60, {
        name: "冰凍無效", kind: "passive", effect: { id: 17010401, immune: ["freeze"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "不會陷入冰凍狀態。"
      }),
      tile(1800101860, 2, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800101861, 1, 3, 5, 60, {
        name: "畏縮無效", moveLevel: 2, kind: "passive",
        effect: { id: 17010801, name: "畏縮無效", desc: "不會陷入畏縮狀態。", immune: ["flinch"] }, encoded: true,
        desc: "不會陷入畏縮狀態。"
      }),
      tile(1800101862, 3, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800101863, 2, 3, 10, 120, {
        name: "鬥陣時攻擊招式威力↓2", moveLevel: 2, kind: "passive",
        effect: { id: 13022402, notes: "此效果尚未模擬（減輕我方受到的傷害，不影響輸出）。" }, encoded: false,
        desc: "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1800101864, 1, 4, 10, 120, {
        name: "首次拍組招式後下次傷害防禦", moveLevel: 3, kind: "passive",
        effect: { id: 17046901, notes: "「首次使出拍組招式時，讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。" }, encoded: false,
        desc: "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      }),
      tile(1800101865, 3, 3, 8, 96, {
        name: "鬥陣時招式計量槽加速2", moveLevel: 2, kind: "passive",
        effect: { id: 12012402, gaugeAccel: [{ n: 2, cond: "anyCircle" }], notes: "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。" },
        encoded: true, desc: "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      }),
      tile(1800101866, 2, 4, 10, 120, {
        name: "伽勒爾的團結：招式後招式次數回復1", moveLevel: 3, kind: "passive", moveId: 8223,
        effect: {
          id: 13060201,
          triggers: [{ on: "afterTrainer", moveId: 8223, do: [{ op: "restoreUse", moveId: 8223, n: 1, chance: 0.2 }] }],
          notes: "20％機率該招式的使用次數回復 1，依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800101867, -2, 0, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800101868, -1, -1, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800101869, -3, 0, 3, 36, { name: "火焰旋渦：威力+4", kind: "power", moveId: 83, value: 4 }),
      tile(1800101870, -2, -1, 7, 84, {
        name: "火焰旋渦：招式後招式計量槽增加2", kind: "passive", moveId: 83,
        effect: {
          id: 12020102,
          triggers: [{ on: "afterMove", moveId: 83, requireHit: true, do: [{ op: "gauge", n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800101871, -1, -2, 3, 36, { name: "火焰旋渦：威力+4", moveLevel: 2, kind: "power", moveId: 83, value: 4 }),
      tile(1800101872, -3, -1, 4, 48, { name: "防禦+10", moveLevel: 2, kind: "stat", stat: "def", value: 10 }),
      tile(1800101873, -2, -2, 8, 96, {
        name: "火焰旋渦：攻擊時賦予灼傷4", moveLevel: 2, kind: "passive", moveId: 83,
        effect: {
          id: 17061204,
          triggers: [{ on: "afterAttackHit", moveId: 83, do: [{ op: "status", who: "hitTargets", kind: "burn", chance: 0.5 }] }],
          notes: "等級 4 → 說明寫 50%；以「命中時 50% 灼傷」表示，依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會讓對手陷入灼傷狀態。"
      }),
      tile(1800101874, -1, -3, 10, 120, {
        name: "火焰旋渦：攻擊時特攻下降9", moveLevel: 3, kind: "passive", moveId: 83,
        effect: {
          id: 18105909,
          triggers: [{ on: "afterAttackHit", moveId: 83, do: [{ op: "stat", who: "hitTargets", stat: "spa", n: -1 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特攻１階段。"
      }),
      tile(1800101875, -3, -2, 10, 120, {
        name: "晴天時特殊傷害↓Ｇ2", moveLevel: 3, kind: "passive",
        effect: { id: 13023402, notes: "晴天時減輕我方受到特殊招式攻擊時的傷害，不影響輸出，未編碼。" }, encoded: false,
        desc: "當天氣為日照強烈時，會減輕我方受到特殊招式攻擊時的傷害。"
      }),
      tile(1800101876, 0, -3, 5, 60, { name: "點燃腦細胞看透對手之 火之光線：威力+25", moveLevel: 3, kind: "power", moveId: 119000, value: 25 }),
      tile(1800101877, 0, 3, 5, 60, { name: "點燃腦細胞看透對手之 火之光線：威力+25", moveLevel: 3, kind: "power", moveId: 119000, value: 25 })
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 gym（道館）：Trainer 表 exclusivity 1、scoutMethod 4（PoMaTools meta.exclusivity 995）；體系 輔助型、EX體系 場地型（PoMaTools meta.role 2、exRole 5）。首次推出日期 2025-05-01 取自 PoMaTools 的 _startDate（1746079200000）；資料取自 brybry 遊戲資料表（2026-12-14 取得）。這是舊版 3★／5★（尾數 0）訓練家的 5★ 道館版本（尾數 1／2），short 加「（道館）」與舊版區分。",
      "道館模擬使用預設招式時間。",
      "伽勒爾的團結的鬥陣「減輕傷害」不影響輸出，未編碼；鬥陣威力加成由引擎依伽勒爾標籤數量計算。伽勒爾的團結在 Move 表 u3 = 2，和迷你傷藥Ｇ一樣編成 group \"item\"，年輕人啊，去吧！（user = Trainer）編成 group \"trainer\"，都只觸發 afterTrainer。",
      "被動「熊熊點燃的希望之火」（99025801）由兩個子技能組成：火屬性威力↑Ｇ2 依官方效果資料 17082002 是我方全體拍組的火屬性招式威力 +20%；文字只寫「招式」，編成 scope move（含同步招式、不含拍組招式與極巨化招式），這是推測。",
      "火焰旋渦的束縛狀態依先例編成 100% 命中時束縛（招式命中率 85%）。",
      "石盤「火焰旋渦：攻擊時賦予灼傷４」說明寫 50% 機率，編成命中時 50% 灼傷；「火焰旋渦：攻擊時特攻下降９」命中時降低對手特攻１階段。",
      "石盤「迷你傷藥Ｇ／年輕人啊，去吧！／伽勒爾的團結：招式後招式次數回復」機率為 30％／30％／20％，依「有機率的追加效果」設定決定是否發生。火焰旋渦：招式後招式計量槽增加 30% 同理。",
      "回復 HP、減輕傷害（含晴天時特殊傷害↓、鬥陣時攻擊招式威力↓）等效果只影響我方 HP，未編碼；「解除異常狀態」「解除妨害狀態」和灼傷、冰凍、畏縮無效用引擎的 cureFirst／immune 表示；石盤保留原始說明。",
      "這組拍組沒有專屬幸運技能（PotentialItem 沒有 trainerId = 10252000002 的列），luckyExclusive 為空。沒有超級進化、極巨化或太晶化。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
