/* 霍米加＆灰塵山 — 來源：brybry 遊戲資料表（trainerId 10011000001，2026-12-14 取得，首次推出 2025-08-01）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10011000001",
    "releaseDate": "2025-08-01",
    "name": "霍米加＆灰塵山",
    "short": "霍米加",
    "mon": "灰塵山",
    "type": "poison",
    "weak": "psychic",
    "role": "support",
    "rarity": 5,
    "category": "gym",
    "exRole": "field",
    "tags": [
      "毒",
      "合眾",
      "道館館主",
      "表演家",
      "漣漪鎮"
    ],
    "themeSkills": [
      {"tag": "毒", "hp": 60},
      {"tag": "合眾", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "表演家", "hp": 15},
      {"tag": "漣漪鎮", "hp": 15}
    ],
    "stats": {
      "hp": [
        92,
        167,
        239,
        514,
        574,
        634,
        814
      ],
      "atk": [
        14,
        32,
        50,
        116,
        128,
        140,
        176
      ],
      "def": [
        15,
        48,
        78,
        199,
        227,
        255,
        339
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
        15,
        48,
        78,
        199,
        227,
        255,
        339
      ],
      "spe": [
        12,
        49,
        85,
        228,
        256,
        284,
        368
      ]
    },
    "moves": [
      {
        "id": 124,
        "name": "污泥攻擊",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "spec",
        "power": 42,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "poison",
            "chance": 0.3
          }
        ]
      },
      {
        "id": 8214,
        "name": "合眾的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成合眾鬥陣（防禦）。合眾鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "key": "unova_def",
            "name": "合眾鬥陣（防禦）",
            "cat": "def",
            "tag": "合眾"
          }
        ],
        "notes": "合眾鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依合眾標籤數量計算（基本 5%，我方每有 1 對合眾標籤拍組再 +5%，最多 20%）。"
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
        "id": 10119,
        "name": "要嗨翻天啦",
        "desc": "提高我方全體拍組的防禦和特防４階段。提高我方全體拍組的下次拍組招式威力增強３階段。",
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
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "sync",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 121000,
      "name": "把喜歡的音樂貫徹到底之毒之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "poison",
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
        "id": 99029601,
        "name": "毒奏舞台的合一感",
        "desc": "提高我方全體拍組的毒屬性招式威力。當自己將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "type": "poison",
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
        "notes": "PassiveSkillChild：17085302 毒屬性威力↑Ｇ2、17073809 自身引發鬥陣時賦予物理／特殊增強(１)Ｇ9。屬性威力↑Ｇ2 依官方效果資料，我方全體拍組的毒屬性招式威力 +20%；只算寶可夢招式、不含拍組招式，這是推測。"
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
        ],
        "notes": "首次使出拍組招式時倒數 −1（＝第二次拍組招式少 1 次行動）。引擎先把倒數重設成起始值，再觸發 afterSync，所以這個 −1 會保留。"
      },
      {
        "id": 17063209,
        "name": "訓練家招式後僅限一次異常狀態妨害無效化Ｇ９",
        "desc": "在訓練家使出招式時，會讓我方全體拍組變成異常狀態妨害賦予無效狀態。此效果在對戰中僅會發揮１次。",
        "triggers": [
          {
            "on": "afterTrainer",
            "firstForTrigger": true,
            "do": [
              {
                "op": "conditionNull",
                "who": "allies"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32020701,
      "name": "毒行人生，毒奏舞台！",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓我方場地變成合眾鬥陣（防禦）。我方場地變成合眾鬥陣（防禦）的瞬間在場上時，會延長合眾鬥陣（防禦）的持續時間。",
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
              "key": "unova_def",
              "name": "合眾鬥陣（防禦）",
              "cat": "def",
              "tag": "合眾"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "circle",
          "key": "unova_def",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、19056301 首次拍組招式後場地變成合眾鬥陣（防禦）、19028503 合眾鬥陣（防禦）時間延長3。鬥陣時間延長3 等級 3 → +30 秒。"
    },
    "grid": [
      tile(1001100100, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1001100101, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1001100102, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1001100103, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1001100104, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1001100105, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1001100106, 1, -2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1001100107, 2, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1001100108, 1, -3, 3, 36, { name: "污泥攻擊：威力+4", kind: "power", moveId: 124, value: 4 }),
      tile(1001100109, 3, -4, 5, 60, { name: "防禦下降無效", kind: "passive", effect: { id: 18020201, statImmune: ["def"] }, encoded: true, desc: "防禦不會降低。" }),
      tile(1001100110, 2, -4, 3, 36, { name: "污泥攻擊：威力+4", kind: "power", moveId: 124, value: 4 }),
      tile(1001100111, 1, -4, 5, 60, {
        name: "畏縮無效", moveLevel: 2, kind: "passive", effect: { id: 17010801, immune: ["flinch"] }, encoded: true,
        desc: "不會陷入畏縮狀態。"
      }),
      tile(1001100112, 3, -5, 5, 60, {
        name: "中毒無效", kind: "passive", effect: { id: 17010101, immune: ["poison", "toxic"] }, encoded: true,
        desc: "不會陷入中毒狀態和劇毒狀態。"
      }),
      tile(1001100113, 2, -5, 4, 48, { name: "防禦+10", moveLevel: 2, kind: "stat", stat: "def", value: 10 }),
      tile(1001100114, 1, -5, 7, 84, {
        name: "迷你傷藥Ｇ：招式後招式次數回復２", moveLevel: 3, kind: "passive", moveId: 19001,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19001, do: [{ op: "restoreUse", moveId: 19001, n: 1, chance: 0.3 }] }],
          notes: "30％機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1001100115, 3, -6, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1001100116, 2, -6, 10, 120, {
        name: "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１", moveLevel: 3, kind: "passive", moveId: 19001,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1001100117, -2, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1001100118, -3, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1001100119, -1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1001100120, -2, 3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1001100121, -3, 4, 8, 96, {
        name: "劇毒領域時ＨＰ回復１", moveLevel: 2, kind: "passive",
        effect: { id: 11014101, notes: "寶可夢每次行動後回復自己的 HP，不影響輸出，未編碼。" }, encoded: false,
        desc: "當領域為劇毒領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1001100122, -1, 3, 8, 96, {
        name: "鬥陣時招式計量槽加速２", moveLevel: 2, kind: "passive",
        effect: { id: 12012402, gaugeAccel: [{ n: 2, cond: "anyCircle" }], notes: "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。" },
        encoded: true, desc: "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      }),
      tile(1001100123, -2, 4, 7, 84, {
        name: "要嗨翻天啦：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 10119,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 10119, do: [{ op: "restoreUse", moveId: 10119, n: 1, chance: 0.3 }] }],
          notes: "30％機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1001100124, -3, 5, 10, 120, {
        name: "合眾的團結：訓練家招式後下次不消耗計量槽Ｇ９", moveLevel: 3, kind: "passive", moveId: 8214,
        effect: { id: 17068109, triggers: [{ on: "afterTrainer", moveId: 8214, do: [{ op: "freeNext", who: "allies" }] }] },
        encoded: true, desc: "在訓練家使出招式時，會讓我方全體拍組變成下次計量槽消耗０狀態。"
      }),
      tile(1001100125, -1, 4, 10, 120, {
        name: "首次危機時ＨＰ回復４", moveLevel: 3, kind: "passive",
        effect: { id: 11010104, triggers: [{ on: "firstPinch", do: [{ op: "healMaxHp", percent: 40 }] }] },
        encoded: true, desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      }),
      tile(1001100126, 1, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1001100127, 2, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1001100128, 1, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1001100129, 3, 1, 5, 60, { name: "睡眠無效", kind: "passive", effect: { id: 17010601, immune: ["sleep"] }, encoded: true, desc: "不會陷入睡眠狀態。" }),
      tile(1001100130, 2, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1001100131, 1, 3, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1001100132, 3, 2, 5, 60, { name: "特防下降無效", kind: "passive", effect: { id: 18020401, statImmune: ["spd"] }, encoded: true, desc: "特防不會降低。" }),
      tile(1001100133, 2, 3, 10, 120, {
        name: "鬥陣時攻擊招式威力↓２", moveLevel: 2, kind: "passive",
        effect: { id: 13022402, notes: "「我方場地為任一鬥陣時，減輕受到招式攻擊時的傷害」只影響我方受到的傷害，不影響輸出，未編碼。" }, encoded: false,
        desc: "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1001100134, 1, 4, 10, 120, {
        name: "首次拍組招式後下次傷害防禦", moveLevel: 3, kind: "passive",
        effect: { id: 17046901, notes: "下次傷害防禦只影響我方受到的傷害，不影響輸出，未模擬。" }, encoded: false,
        desc: "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      }),
      tile(1001100135, 3, 3, 8, 96, {
        name: "鬥陣時ＨＰ回復１", moveLevel: 2, kind: "passive",
        effect: { id: 11014401, notes: "寶可夢每次行動後回復自己的 HP，不影響輸出，未編碼。" }, encoded: false,
        desc: "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1001100136, 2, 4, 10, 120, {
        name: "合眾的團結：招式後招式次數回復１", moveLevel: 3, kind: "passive", moveId: 8214,
        effect: {
          id: 13060201,
          triggers: [{ on: "afterTrainer", moveId: 8214, do: [{ op: "restoreUse", moveId: 8214, n: 1, chance: 0.2 }] }],
          notes: "20％機率回復這招的使用次數 1 次，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1001100137, -2, 0, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1001100138, -1, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1001100139, -3, 0, 3, 36, { name: "污泥攻擊：威力+4", kind: "power", moveId: 124, value: 4 }),
      tile(1001100140, -2, -1, 7, 84, {
        name: "污泥攻擊：招式後招式計量槽增加２", kind: "passive", moveId: 124,
        effect: {
          id: 12020102,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 124, do: [{ op: "gauge", n: 1, chance: 0.3 }] }],
          notes: "30％機率增加 1 條計量槽，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1001100141, -1, -2, 3, 36, { name: "污泥攻擊：威力+4", moveLevel: 2, kind: "power", moveId: 124, value: 4 }),
      tile(1001100142, -3, -1, 4, 48, { name: "特防+10", moveLevel: 2, kind: "stat", stat: "spd", value: 10 }),
      tile(1001100143, -2, -2, 8, 96, {
        name: "污泥攻擊：異常機率提升１", moveLevel: 2, kind: "passive", moveId: 124,
        effect: {
          id: 22010101, moveId: 124, statusChanceMultiplier: 2, statusFamily: "abnormal",
          notes: "異常機率提升１：依官方效果資料 22010101，成功率變成 2 倍。"
        },
        encoded: true, desc: "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      }),
      tile(1001100144, -1, -3, 10, 120, {
        name: "污泥攻擊：攻擊時賦予畏縮２", moveLevel: 3, kind: "passive", moveId: 124,
        effect: {
          id: 17041302,
          triggers: [{ on: "afterAttackHit", moveId: 124, do: [{ op: "status", who: "hitTargets", kind: "flinch", chance: 0.3 }] }],
          notes: "30％機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "使出招式攻擊成功時，有３０％的機率會讓對手陷入畏縮狀態。"
      }),
      tile(1001100145, -3, -2, 10, 120, {
        name: "擊中要害無效", moveLevel: 3, kind: "passive", effect: { id: 21010101, notes: "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。" },
        encoded: false, desc: "對手的攻擊不會擊中要害。"
      }),
      tile(1001100146, 0, -3, 5, 60, { name: "把喜歡的音樂貫徹到底之毒之光線：威力+25", moveLevel: 3, kind: "power", moveId: 121000, value: 25 }),
      tile(1001100147, 0, 3, 5, 60, { name: "把喜歡的音樂貫徹到底之毒之光線：威力+25", moveLevel: 3, kind: "power", moveId: 121000, value: 25 })
    ],
    "luckyExclusive": [],
    "notes": [
      "道館模擬使用預設招式時間。",
      "合眾鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。",
      "主被動「毒奏舞台的合一感」的毒屬性威力↑Ｇ2 依官方效果資料是 +20%，見該被動的備註。",
      "「污泥攻擊」中毒 30％、畏縮 30％，異常機率提升的倍率依官方效果資料是 ×２；異常機率提升只提高污泥攻擊本身的異常狀態追加效果，畏縮維持 30％；有機率的效果預設當作沒發生。",
      "石盤「合眾的團結：訓練家招式後下次不消耗計量槽Ｇ9」掛在合眾的團結（道具類招式）上，只算這一招。",
      "超覺醒被動「毒行人生，毒奏舞台！」：首次使出拍組招式時讓場地變成合眾鬥陣（防禦），以 afterSync + first 表示；鬥陣時間延長 +30 秒。",
      "附帶回復、ＨＰ回復量增加、挺住、傷害防禦、屬性防守、擊中要害無效等只影響我方生存的效果未模擬；石盤保留原始說明。",
      "首次推出日期與 EX 體系（場地）核對自 PoMaTools（sync_meta_list.json、pairs/<id>.json）；石盤格數與座標與 PoMaTools 一致。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
