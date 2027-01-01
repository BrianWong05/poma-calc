/* 古魯夏＆凍原熊 — 來源：brybry 遊戲資料表（trainerId 10294000001，2026-12-14 取得，首次推出 2025-01-29）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10294000001",
    "releaseDate": "2025-01-29",
    "name": "古魯夏＆凍原熊",
    "short": "古魯夏",
    "mon": "凍原熊",
    "type": "ice",
    "weak": "fire",
    "role": "support",
    "rarity": 5,
    "category": "gym",
    "exRole": "field",
    "tags": [
      "冰",
      "帕底亞",
      "道館館主",
      "圍巾",
      "愛好自然之人"
    ],
    "themeSkills": [
      {
        "tag": "冰",
        "hp": 60
      },
      {
        "tag": "帕底亞",
        "hp": 13
      },
      {
        "tag": "道館館主",
        "hp": 13
      },
      {
        "tag": "圍巾",
        "hp": 15
      },
      {
        "tag": "愛好自然之人",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        94,
        170,
        242,
        528,
        588,
        648,
        828
      ],
      "atk": [
        16,
        36,
        54,
        131,
        147,
        163,
        211
      ],
      "def": [
        14,
        48,
        81,
        202,
        230,
        258,
        342
      ],
      "spa": [
        10,
        28,
        46,
        112,
        124,
        136,
        172
      ],
      "spd": [
        14,
        48,
        81,
        202,
        230,
        258,
        342
      ],
      "spe": [
        9,
        46,
        82,
        225,
        253,
        281,
        365
      ]
    },
    "moves": [
      {
        "id": 423,
        "name": "冰凍牙",
        "desc": "有１０％的機率會讓對手陷入畏縮狀態。有１０％的機率會讓對手陷入冰凍狀態。",
        "group": "move",
        "type": "ice",
        "cat": "phys",
        "power": 46,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 8226,
        "name": "帕底亞的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成帕底亞鬥陣（防禦）。帕底亞鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有帕底亞標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "key": "paldea_def",
            "name": "帕底亞鬥陣（防禦）",
            "cat": "def",
            "tag": "帕底亞"
          }
        ],
        "notes": "帕底亞鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依帕底亞標籤數量計算（基本 5%，我方每有 1 對帕底亞標籤拍組再 +5%，最多 20%）。"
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
        "id": 12941,
        "name": "層層堆積吧",
        "desc": "提高我方全體拍組的攻擊、防禦、特攻和特防２階段。讓我方全體拍組變成下次計量槽消耗０狀態。",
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
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spd",
            "n": 2
          },
          {
            "op": "freeNext",
            "who": "allies"
          }
        ]
      }
    ],
    "sync": {
      "id": 116200,
      "name": "雪山展現可怕的一面之冰之衝擊",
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
        "id": 99023601,
        "name": "冷卻已久的熱情",
        "desc": "提高我方全體拍組的冰屬性招式威力。當自己將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "type": "ice",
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
        "notes": "PassiveSkillChild：17079902 冰屬性威力↑Ｇ2（等級 2 → 我方全體拍組的冰屬性招式威力 +20%，依官方效果資料；文字只寫「招式」不含拍組招式，編成 scope move）、17073809 自身引發鬥陣時賦予物理／特殊增強(１)Ｇ9（自己將我方場地變成任一鬥陣時，我方全體下次物理／特殊招式威力增強 +1 階，用 selfSetCircle）。"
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
        "id": 17040201,
        "name": "無傷上場時挺住",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。",
        "notCounted": "挺住狀態：不計算我方受到的傷害。"
      }
    ],
    "saPassive": {
      "id": 32019401,
      "name": "像冰雪般冷酷的現實",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓我方場地變成帕底亞鬥陣（防禦）。我方場地變成帕底亞鬥陣（防禦）的瞬間在場上時，會延長帕底亞鬥陣（防禦）的持續時間。",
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
              "key": "paldea_def",
              "name": "帕底亞鬥陣（防禦）",
              "cat": "def",
              "tag": "帕底亞"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "circle",
          "key": "paldea_def",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、19055201 首次拍組招式後場地變成帕底亞鬥陣（防禦）、19051103 帕底亞鬥陣（防禦）時間延長3（鬥陣時間延長３＝等級 3 → +30 秒）。"
    },
    "grid": [
      tile(1029400100, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1029400101, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1029400102, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1029400103, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1029400104, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1029400105, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1029400106, 1, -2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1029400107, 2, -3, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1029400108, 1, -3, 3, 36, { name: "冰凍牙：威力+4", kind: "power", moveId: 423, value: 4 }),
      tile(1029400109, 3, -4, 5, 60, {
        name: "冰雹無效", kind: "passive", effect: { id: 17010501, notes: "不會受到冰雹所造成的傷害：引擎不模擬我方受到的天氣傷害，未編碼。" },
        encoded: false, desc: "不會受到冰雹所造成的傷害。"
      }),
      tile(1029400110, 2, -4, 3, 36, { name: "冰凍牙：威力+4", kind: "power", moveId: 423, value: 4 }),
      tile(1029400111, 1, -4, 7, 84, {
        name: "解除妨害狀態", moveLevel: 2, kind: "passive", effect: { id: 17030301, cureFirst: "interference" },
        encoded: true, desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1029400112, 3, -5, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1029400113, 2, -5, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1029400114, 1, -5, 7, 84, {
        name: "傷藥：招式後招式次數回復2", moveLevel: 3, kind: "passive", moveId: 19000,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.3 }] }],
          notes: "30％機率該招式的使用次數回復 1，依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1029400115, 3, -6, 10, 120, {
        name: "傷藥：ＨＰ回復招式回復量增加1", moveLevel: 2, kind: "passive", moveId: 19000,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1029400116, 2, -6, 10, 120, {
        name: "傷藥：ＨＰ回復招式回復量增加1", moveLevel: 3, kind: "passive", moveId: 19000,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1029400117, -2, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1029400118, -3, 3, 5, 60, { name: "防禦下降無效", kind: "passive", effect: { id: 18020201, statImmune: ["def"] }, encoded: true, desc: "防禦不會降低。" }),
      tile(1029400119, -1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1029400120, -2, 3, 3, 36, { name: "冰凍牙：命中率+5", kind: "accuracy", moveId: 423, value: 5 }),
      tile(1029400121, -3, 4, 4, 48, { name: "攻擊+10", moveLevel: 2, kind: "stat", stat: "atk", value: 10 }),
      tile(1029400122, -1, 3, 7, 84, {
        name: "異常機率提升１", moveLevel: 2, kind: "passive",
        effect: {
          id: 22010101, statusChanceMultiplier: 2, statusFamily: "abnormal",
          notes: "異常機率提升１：依官方效果資料 22010101，成功率變成 2 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：冰凍牙的冰凍 10% → 20%。依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      }),
      tile(1029400123, -2, 4, 7, 84, {
        name: "層層堆積吧：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 12941,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 12941, do: [{ op: "restoreUse", moveId: 12941, n: 1, chance: 0.3 }] }],
          notes: "30％機率該招式的使用次數回復 1，依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1029400124, -3, 5, 10, 120, {
        name: "擊中要害無效", moveLevel: 3, kind: "passive", effect: { id: 21010101, notes: "對手攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。" },
        encoded: false, desc: "對手的攻擊不會擊中要害。"
      }),
      tile(1029400125, -1, 4, 10, 120, {
        name: "首次拍組招式後ＨＰ中回復Ｇ1", moveLevel: 3, kind: "passive",
        effect: { id: 11012701, triggers: [{ on: "afterSync", first: true, do: [{ op: "healMaxHp", who: "allies", percent: 20 }] }] },
        encoded: true, desc: "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      }),
      tile(1029400126, 1, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1029400127, 2, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1029400128, 1, 2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1029400129, 3, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1029400130, 2, 2, 5, 60, {
        name: "冰凍無效", kind: "passive", effect: { id: 17010401, immune: ["freeze"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "不會陷入冰凍狀態。"
      }),
      tile(1029400131, 1, 3, 5, 60, {
        name: "特防下降無效", moveLevel: 2, kind: "passive", effect: { id: 18020401, statImmune: ["spd"] }, encoded: true,
        desc: "特防不會降低。"
      }),
      tile(1029400132, 3, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1029400133, 2, 3, 10, 120, {
        name: "鬥陣時攻擊招式威力↓2", moveLevel: 2, kind: "passive",
        effect: { id: 13022402, notes: "此效果尚未模擬（減輕我方受到的傷害，不影響輸出）。" }, encoded: false,
        desc: "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1029400134, 1, 4, 10, 120, {
        name: "帕底亞的團結：招式後招式次數回復1", moveLevel: 3, kind: "passive", moveId: 8226,
        effect: {
          id: 13060201,
          triggers: [{ on: "afterTrainer", moveId: 8226, do: [{ op: "restoreUse", moveId: 8226, n: 1, chance: 0.2 }] }],
          notes: "20％機率該招式的使用次數回復 1，依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1029400135, 3, 3, 8, 96, {
        name: "鬥陣時招式計量槽加速2", moveLevel: 2, kind: "passive",
        effect: { id: 12012402, gaugeAccel: [{ n: 2, cond: "anyCircle" }], notes: "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。" },
        encoded: true, desc: "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      }),
      tile(1029400136, 2, 4, 10, 120, {
        name: "首次拍組招式後下次傷害防禦", moveLevel: 3, kind: "passive",
        effect: { id: 17046901, notes: "「首次使出拍組招式時，讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。" }, encoded: false,
        desc: "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      }),
      tile(1029400137, -2, 0, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1029400138, -1, -1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1029400139, -3, 0, 3, 36, { name: "冰凍牙：威力+4", kind: "power", moveId: 423, value: 4 }),
      tile(1029400140, -2, -1, 7, 84, {
        name: "冰凍牙：招式後招式計量槽增加2", kind: "passive", moveId: 423,
        effect: {
          id: 12020102,
          triggers: [{ on: "afterMove", moveId: 423, requireHit: true, do: [{ op: "gauge", n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1029400141, -1, -2, 3, 36, { name: "冰凍牙：威力+4", moveLevel: 2, kind: "power", moveId: 423, value: 4 }),
      tile(1029400142, -3, -1, 4, 48, { name: "速度+10", moveLevel: 2, kind: "stat", stat: "spe", value: 10 }),
      tile(1029400143, -2, -2, 4, 48, { name: "特防+10", moveLevel: 2, kind: "stat", stat: "spd", value: 10 }),
      tile(1029400144, -1, -3, 9, 108, {
        name: "冰凍牙：妨害機率提升３", moveLevel: 3, kind: "passive", moveId: 423,
        effect: {
          id: 22010203, moveId: 423, statusChanceMultiplier: 4, statusFamily: "interference",
          notes: "妨害機率提升３：依官方效果資料 22010203，成功率變成 4 倍（冰凍牙的畏縮 10% 變 40%）。只提高畏縮、混亂、束縛的機率（statusFamily interference），冰凍牙的冰凍 10% 不受影響。"
        },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1029400145, -3, -2, 10, 120, {
        name: "冰柱領域時減輕特殊傷害Ｇ2", moveLevel: 3, kind: "passive",
        effect: { id: 13023302, notes: "冰柱領域時減輕我方受到特殊招式攻擊時的傷害，不影響輸出，未編碼。" }, encoded: false,
        desc: "當領域為冰柱領域時，會減輕我方受到特殊招式攻擊時的傷害。"
      }),
      tile(1029400146, 0, -3, 5, 60, { name: "雪山展現可怕的一面之 冰之衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 116200, value: 25 }),
      tile(1029400147, 0, 3, 5, 60, { name: "雪山展現可怕的一面之 冰之衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 116200, value: 25 })
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 gym（道館）：Trainer 表 exclusivity 1、scoutMethod 4（PoMaTools meta.exclusivity 995）；體系 輔助型、EX體系 場地型（PoMaTools meta.role 2、exRole 5）。首次推出日期 2025-01-29 取自 PoMaTools 的 _startDate（1738130400000）；資料取自 brybry 遊戲資料表（2026-12-14 取得）。這是舊版 3★／5★（尾數 0）訓練家的 5★ 道館版本（尾數 1／2），short 加「（道館）」與舊版區分。",
      "道館模擬使用預設招式時間。",
      "帕底亞的團結的鬥陣「減輕傷害」不影響輸出，未編碼；鬥陣威力加成由引擎依帕底亞標籤數量計算。帕底亞的團結在 Move 表 u3 = 2，和傷藥一樣編成 group \"item\"，層層堆積吧（user = Trainer）編成 group \"trainer\"，都只觸發 afterTrainer。",
      "被動「冷卻已久的熱情」（99023601）由兩個子技能組成：冰屬性威力↑Ｇ2 依官方效果資料 17079902 是我方全體拍組的冰屬性招式威力 +20%；文字只寫「招式」，編成 scope move（含同步招式、不含拍組招式與極巨化招式），這是推測。",
      "冰凍牙的畏縮、冰凍各 10% 機率，依「有機率的追加效果」設定決定是否發生。石盤「冰凍牙：妨害機率提升３」依官方效果資料 22010203 以 statusChanceMultiplier 4 編碼，只提高畏縮的機率（10% → 40%），冰凍的 10% 不受影響（statusFamily interference）。",
      "石盤「異常機率提升１」沒有綁定招式，依官方效果資料編成 ×２，套用到所有寶可夢招式的異常狀態追加效果（冰凍牙的冰凍 10% → 20%）。",
      "石盤「傷藥／層層堆積吧／帕底亞的團結：招式後招式次數回復」機率為 30％／30％／20％，依「有機率的追加效果」設定決定是否發生。冰凍牙：招式後招式計量槽增加 30% 同理。",
      "回復 HP、減輕傷害（含冰柱領域時減輕特殊傷害、鬥陣時攻擊招式威力↓）、冰雹無效等效果只影響我方 HP，未編碼；「解除異常狀態」「解除妨害狀態」「冰凍無效」和防禦／特防下降無效用引擎的 cureFirst／immune／statImmune 表示；石盤保留原始說明。無傷上場時挺住（17040201）不影響輸出，未編碼。",
      "這組拍組沒有專屬幸運技能（PotentialItem 沒有 trainerId = 10294000001 的列），luckyExclusive 為空。沒有超級進化、極巨化或太晶化。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
