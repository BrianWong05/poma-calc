/* 天桐＆花椰猿 — 來源：brybry 遊戲資料表（trainerId 10107000000，2026-12-14 取得，首次推出 2025-10-23）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, energy, orbs, ...data });
  const PAIR = {
    "id": "10107000000",
    "releaseDate": "2025-10-23",
    "name": "天桐＆花椰猿",
    "short": "天桐",
    "mon": "花椰猿",
    "type": "grass",
    "weak": "fire",
    "role": "support",
    "exRole": "tech",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "草",
      "合眾",
      "道館館主",
      "烹飪"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "hp": 60
      },
      {
        "tag": "合眾",
        "hp": 13
      },
      {
        "tag": "道館館主",
        "hp": 13
      },
      {
        "tag": "烹飪",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        107,
        182,
        254,
        540,
        600,
        660,
        840
      ],
      "atk": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        17,
        56,
        92,
        235,
        267,
        299,
        395
      ],
      "spa": [
        10,
        37,
        61,
        160,
        180,
        200,
        260
      ],
      "spd": [
        17,
        56,
        92,
        235,
        267,
        299,
        395
      ],
      "spe": [
        12,
        58,
        100,
        276,
        312,
        348,
        456
      ]
    },
    "moves": [
      {
        "id": 22,
        "name": "藤鞭",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 20,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 18500,
        "name": "文柚果",
        "desc": "回復我方的ＨＰ，約為最大ＨＰ的２０％。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 3,
        "target": "ally1",
        "onUse": [
          {
            "op": "healMaxHp",
            "who": "allyTarget",
            "percent": 20
          }
        ],
        "notes": "文柚果是寶可夢的道具類招式（Move.user 為寶可夢、u3=2），綁在它身上的被動與石盤效果用 afterTrainer 觸發。回復量用 healMaxHp 表示。"
      },
      {
        "id": 43,
        "name": "瞪眼",
        "desc": "降低對手的防禦１階段。",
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
            "stat": "def",
            "n": -1
          }
        ]
      },
      {
        "id": 11070,
        "name": "享受香氣吧！",
        "desc": "提高我方全體拍組的防禦和特防２階段。讓我方場地變成合眾鬥陣（防禦）。合眾鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
      }
    ],
    "sync": {
      "id": 122400,
      "name": "芬芳的綠色試煉之草之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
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
        "id": 99034601,
        "name": "最棒的茶葉",
        "desc": "當我方將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSetCircle",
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
        "id": 11015904,
        "name": "被寶可夢招式及拍組招式攻擊時ＨＰ減半時消耗樹果＆ＨＰ回復4",
        "desc": "受到招式或拍組招式攻擊後，在自己的ＨＰ剩下一半以下時，會讓自己有樹果效果的招式的使用次數減少１次並且回復自己的ＨＰ，約為自己最大ＨＰ的４０％。",
        "triggers": [
          {
            "on": "hpDrop",
            "if": {
              "k": "hpAtMost",
              "n": 50
            },
            "do": [
              {
                "op": "spendUse",
                "moveId": 18500,
                "effects": [
                  {
                    "op": "healMaxHp",
                    "percent": 40
                  }
                ]
              }
            ]
          }
        ],
        "notes": "「文柚果」還有使用次數時才發動，並扣掉 1 次。官方資料沒有「只發動一次」的標記（說明也沒寫「首次」），所以還有次數就每次都發動。受到攻擊後的 HP 由使用者輸入，所以 HP 降到一半以下就當作受到攻擊。"
      },
      {
        "id": 21011201,
        "name": "鬥陣時擊中要害無效Ｇ",
        "desc": "當我方場地為任一鬥陣時，對手的攻擊不會擊中我方全體拍組的要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1010700000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1010700001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1010700002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1010700003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1010700004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1010700005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1010700006, 1, -2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1010700007, 2, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1010700008, 1, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1010700009, 3, -4, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1010700010, 2, -4, 3, 36, { name: "藤鞭：威力+4", kind: "power", moveId: 22, value: 4 }),
      tile(1010700011, 1, -4, 3, 36, { name: "藤鞭：威力+4", kind: "power", moveId: 22, value: 4, moveLevel: 2 }),
      tile(1010700012, 3, -5, 3, 36, { name: "藤鞭：威力+4", kind: "power", moveId: 22, value: 4 }),
      tile(1010700013, 2, -5, 7, 84, {
        moveLevel: 2, name: "解除異常狀態", kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1010700014, 1, -5, 10, 120, {
        moveLevel: 3, name: "藤鞭：攻擊時攻擊特攻下降9", kind: "passive", moveId: 22,
        effect: {
          id: 18116209,
          triggers: [
            {
              on: "afterAttackHit", moveId: 22,
              do: [{ op: "stat", who: "hitTargets", stat: "atk", n: -1 }, { op: "stat", who: "hitTargets", stat: "spa", n: -1 }]
            }
          ]
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      }),
      tile(1010700015, 3, -6, 7, 84, {
        moveLevel: 2, name: "藤鞭：招式後招式計量槽增加3", kind: "passive", moveId: 22,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 22, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → 說明寫 40%，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1010700016, 2, -6, 10, 120, {
        moveLevel: 3, name: "首次上場時計數加速１", kind: "passive",
        effect: { id: 15010101, triggers: [{ on: "battleStart", do: [{ op: "syncCd", n: -1 }] }] }, encoded: true,
        desc: "首次上場時，發動拍組招式所需的行動數會減少１次。"
      }),
      tile(1010700017, -2, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1010700018, -3, 3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1010700019, -1, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1010700020, -2, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1010700021, -3, 4, 7, 84, {
        moveLevel: 2, name: "享受香氣吧！：招式後招式次數回復2", kind: "passive", moveId: 11070,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 11070, do: [{ op: "restoreUse", moveId: 11070, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。道具類招式和訓練家招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1010700022, -1, 3, 7, 84, {
        moveLevel: 2, name: "解除妨害狀態", kind: "passive", effect: { id: 17030301, cureFirst: "interference" },
        encoded: true, desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1010700023, -2, 4, 7, 84, {
        moveLevel: 2, name: "享受香氣吧！：招式後附帶回復9", kind: "passive", moveId: 11070,
        effect: { id: 17042609, notes: "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。" }, encoded: false, desc: "招式成功時，會讓自己變成附帶回復狀態。"
      }),
      tile(1010700024, -3, 5, 10, 120, {
        moveLevel: 3, name: "全種類下降無效", kind: "passive",
        effect: { id: 18020901, statImmune: ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"] }, encoded: true,
        desc: "所有的能力都不會降低。"
      }),
      tile(1010700025, -1, 4, 10, 120, {
        moveLevel: 3, name: "享受香氣吧！：訓練家出招後賦予物理增強(１)Ｇ9", kind: "passive", moveId: 11070,
        effect: {
          id: 17073709,
          triggers: [{ on: "afterTrainer", do: [{ op: "upNext", who: "allies", cat: "phys", n: 1 }], moveId: 11070 }]
        },
        encoded: true, desc: "在訓練家使出招式時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      }),
      tile(1010700026, 1, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1010700027, 2, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1010700028, 1, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1010700029, 3, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1010700030, 2, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1010700031, 1, 3, 7, 84, {
        moveLevel: 2, name: "上場時攻擊提升Ｇ１", kind: "passive",
        effect: { id: 18093101, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "allies", stat: "atk", n: 1 }] }] },
        encoded: true, desc: "上場時，會提高我方全體拍組的攻擊１階段。"
      }),
      tile(1010700032, 3, 2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1010700033, 2, 3, 8, 96, {
        moveLevel: 2, name: "鬥陣時ＨＰ回復1", kind: "passive", effect: { id: 11014401, notes: "回復自己的ＨＰ不影響輸出，未編碼。" },
        encoded: false, desc: "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1010700034, 1, 4, 10, 120, {
        moveLevel: 3, name: "合眾鬥陣（防禦）時間延長3", kind: "passive",
        effect: { id: 19028503, extends: [{ field: "circle", key: "unova_def", sec: 30 }] }, encoded: true,
        desc: "我方場地變成合眾鬥陣（防禦）的瞬間在場上時，會延長合眾鬥陣（防禦）的持續時間。"
      }),
      tile(1010700035, 3, 3, 8, 96, {
        moveLevel: 2, name: "鬥陣時招式計量槽加速2", kind: "passive",
        effect: { id: 12012402, gaugeAccel: [{ n: 2, cond: "anyCircle" }], notes: "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。" },
        encoded: true, desc: "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      }),
      tile(1010700036, 2, 4, 10, 120, {
        moveLevel: 3, name: "首次樹果次數為０時樹果次數回復1", kind: "passive",
        effect: {
          id: 13062101,
          triggers: [{ on: "firstDepleteMove", moveId: 18500, do: [{ op: "restoreUse", moveId: 18500, n: 1 }] }]
        },
        encoded: true,
        desc: "當自己有樹果效果的招式的使用次數首次變成０時，會幫此種招式的使用次數回復１次。"
      }),
      tile(1010700037, -2, 0, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1010700038, -1, -1, 5, 60, { name: "速度下降無效", kind: "passive", effect: { id: 18020501, statImmune: ["spe"] }, encoded: true, desc: "速度不會降低。" }),
      tile(1010700039, -3, 0, 3, 36, { name: "藤鞭：威力+4", kind: "power", moveId: 22, value: 4 }),
      tile(1010700040, -2, -1, 3, 36, { name: "藤鞭：威力+4", kind: "power", moveId: 22, value: 4 }),
      tile(1010700041, -1, -2, 4, 48, { name: "HP+20", kind: "stat", stat: "hp", value: 20, moveLevel: 2 }),
      tile(1010700042, -3, -1, 7, 84, {
        moveLevel: 2, name: "首次ＨＰ減半時閃避率提升1", kind: "passive",
        effect: {
          id: 18041401, triggers: [{ on: "firstHalfHp", do: [{ op: "stat", who: "self", stat: "eva", n: 1 }] }],
          notes: "「在自己的ＨＰ首次剩下一半以下時」以 firstHalfHp 觸發（HP 第一次降到 50% 以下）。"
        },
        encoded: true, desc: "在自己的ＨＰ首次剩下一半以下時，會提高自己的閃避率１階段。"
      }),
      tile(1010700043, -2, -2, 7, 84, {
        moveLevel: 2, name: "瞪眼：招式後招式計量槽增加3", kind: "passive", moveId: 43,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 43, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "等級 3 → 說明寫 40%，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1010700044, -1, -3, 10, 120, {
        moveLevel: 3, name: "寶可夢首次使出變化招式時防禦特防提升Ｇ2", kind: "passive",
        effect: {
          id: 18099902,
          triggers: [
            {
              on: "afterMove", cat: "status", firstForTrigger: true,
              do: [{ op: "stat", who: "allies", stat: "def", n: 2 }, { op: "stat", who: "allies", stat: "spd", n: 2 }]
            }
          ]
        },
        encoded: true, desc: "在寶可夢首次使出變化招式時，會提高我方全體拍組的防禦和特防２階段。"
      }),
      tile(1010700045, -3, -2, 10, 120, {
        moveLevel: 3, name: "瞪眼：對手中寶可夢招式後防禦下降9", kind: "passive", moveId: 43,
        effect: {
          id: 18110809,
          triggers: [{ on: "afterMoveAtFoe", moveId: 43, do: [{ op: "stat", who: "moveTargets", stat: "def", n: -1 }] }],
          notes: "瞪眼的對象是對手全體，所以降低對手全體拍組的防禦，沒命中也算。"
        },
        encoded: true, desc: "當使出以對手為對象的寶可夢招式時，會降低對手的防禦１階段。"
      }),
      tile(1010700046, 0, -3, 5, 60, { name: "芬芳的綠色試煉之 草之衝擊：威力+25", kind: "power", moveId: 122400, value: 25, moveLevel: 3 }),
      tile(1010700047, 0, 3, 5, 60, { name: "芬芳的綠色試煉之 草之衝擊：威力+25", kind: "power", moveId: 122400, value: 25, moveLevel: 3 })
    ],
    "luckyExclusive": [
      {
        "key": "ex11011109",
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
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
        "name": "首次上場時物理／特殊增強Ｇ1",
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
        "name": "首次上場時拍組招式增強Ｇ3",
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
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 輔助型、EX體系 技術型（PoMaTools meta.role 2、exRole 3）。首次推出日期 2025-10-23 取自 PoMaTools 的 _startDate（1761199200000，UTC）。EX 立繪只有圖片，不影響計算。",
      "享受香氣吧（訓練家招式）：合眾鬥陣（防禦）的「減輕傷害」不影響輸出，未編碼；威力加成由引擎依合眾標籤數量計算（基本 5%，每多 1 對 +5%，最多 20%，花椰猿自己算 1 對）。",
      "最棒的茶葉：「當我方將我方場地變成任一鬥陣時」以 teamSetCircle 表示（隊伍中任何拍組設定鬥陣時都會觸發，含自己）。",
      "鬥陣時擊中要害無效Ｇ、鬥陣時ＨＰ回復、招式後附帶回復只影響我方 HP／被擊中，不影響輸出，未編碼。「首次ＨＰ減半時閃避率提升」用 firstHalfHp 觸發。",
      "石盤「招式後招式次數回復２」（30%）、「招式後招式計量槽增加３」（40%）是機率效果，依「有機率的追加效果」設定決定當作沒發生（預設）或發生。「享受香氣吧！」為訓練家招式，用 afterTrainer 加 moveId；文柚果是道具類招式，無石盤綁定招式後效果。",
      "石盤「合眾鬥陣（防禦）時間延長３」依 PassiveSkillChild 等級 3 以延長 30 秒計（慣例：延長 N 的 N×10 秒）。",
      "石盤「首次樹果次數為０時樹果次數回復１」綁在文柚果（18500）上，以 firstDepleteMove 表示，與既有拍組一致。",
      "「寶可夢首次使出變化招式時防禦特防提升Ｇ」以 afterMove + cat status + firstForTrigger 表示（與既有拍組一致）；這組的變化招式為瞪眼（文柚果和享受香氣吧分屬道具／訓練家招式，不觸發 afterMove）。",
      "拍組招式「芬芳的綠色試煉之草之衝擊」沒有追加效果；這組拍組沒有超級進化、極巨化、太晶化或超覺醒被動技能（TrainerSpecialAwaking 沒有資料）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
