/* 阿響＆鳳王 — 來源：brybry 遊戲資料表（trainerId 10112000001，2026-12-14 取得，首次推出 2025-03-14）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10112000001",
    "releaseDate": "2025-03-14",
    "name": "阿響＆鳳王",
    "short": "阿響（鳳王）",
    "mon": "鳳王",
    "type": "fire",
    "weak": "rock",
    "role": "sprint",
    "exRole": "field",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "火",
      "城都",
      "主角",
      "寶可全能競技賽"
    ],
    "themeSkills": [
      {
        "tag": "火",
        "type": "fire",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "城都",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "主角",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "寶可全能競技賽",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        105,
        184,
        259,
        556,
        620,
        684,
        876
      ],
      "atk": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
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
        13,
        37,
        58,
        146,
        166,
        186,
        246
      ],
      "spe": [
        15,
        61,
        103,
        279,
        315,
        351,
        459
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
        "id": 241,
        "name": "大晴天",
        "desc": "會將天氣變成日照強烈的狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ]
      },
      {
        "id": 6114,
        "name": "神聖之火・虹焰",
        "desc": "【開放條件】天氣變成日照強烈的狀態時【封印條件】日照強烈被解除時解除自己的冰凍狀態。降低對手的防禦和特防１階段。讓對手陷入灼傷狀態。",
        "group": "buddy",
        "type": "fire",
        "cat": "phys",
        "power": 165,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "requires": "sunny",
        "requiresLabel": "天氣變成日照強烈的狀態時",
        "thawsUser": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn"
          }
        ],
        "notes": "開放條件「天氣變成日照強烈的狀態時」以 requires: sunny 表示（場上要有日照強烈才能使出）；封印條件「日照強烈被解除時」同一個條件，每次使用都會檢查；解除自己冰凍狀態以 thawsUser 表示。命中率 100（Move 表），被動「散發七彩光芒的火焰」讓招式必定命中。"
      },
      {
        "id": 11129,
        "name": "胸懷散發金光的心！",
        "desc": "讓我方全體拍組變成附帶回復狀態。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成城都鬥陣（防禦）。城都鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有城都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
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
            "key": "johto_def",
            "name": "城都鬥陣（防禦）",
            "cat": "def",
            "tag": "城都"
          }
        ],
        "notes": "「讓我方全體拍組變成附帶回復狀態」不影響輸出，未模擬。城都鬥陣（防禦）的「減輕我方受到的傷害」不影響輸出，未編碼；威力加成由引擎依城都標籤數量計算（基本 5%，我方每有 1 對城都標籤拍組再 +5%，最多 20%）。"
      }
    ],
    "sync": {
      "id": 116400,
      "name": "熾燃之心之火之衝擊",
      "desc": "當天氣為日照強烈時，威力會提高。",
      "group": "sync",
      "type": "fire",
      "cat": "phys",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "weather",
            "key": "sunny"
          },
          "mult": 2,
          "label": "日照強烈"
        }
      ],
      "notes": "「當天氣為日照強烈時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）估算。"
    },
    "max": null,
    "passives": [
      {
        "id": 99023801,
        "name": "散發七彩光芒的火焰",
        "desc": "招式必定會命中。當使出對象為自己或１隻寶可夢的寶可夢招式成功時，該招式的對象會變成全體。拍組招式的攻擊對象會變成全體。受到此被動技能效果影響的招式或拍組招式的攻擊，即使對象為複數，威力與追加效果的成功率也不會降低。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "sureHit": true,
        "targetsAllScope": "moveAndSync",
        "alwaysCritScope": "moveAndSync",
        "notes": "子技能：必中化 13030101（sureHit）、寶可夢招式及拍組招式全體化 23012101（原本打單體的招式和拍組招式改打對手全體，威力不分攤；targetsAllScope: moveAndSync）、寶可夢招式及拍組招式擊中要害化 18051501（alwaysCritScope: moveAndSync）。「除了特定情況之外」的例外說明沒有寫，當作沒有例外。"
      },
      {
        "id": 18093304,
        "name": "上場時攻擊特攻提升4",
        "desc": "上場時，會提高自己的攻擊和特攻４階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 4
              },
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
        "id": 15013409,
        "name": "寶可夢使出變化招式時計數加速9",
        "desc": "在寶可夢使出變化招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "「在寶可夢使出變化招式時，發動拍組招式所需的行動數減少１次」依 afterMove cat status 編碼（寶可夢的變化招式只有大晴天；訓練家招式不算）。尾碼 9 視為 100%。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1800100304, -1, 0, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800100305, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1800100306, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800100307, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800100308, 1, -1, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800100309, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800100310, 2, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800100311, 3, -2, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800100312, 2, -2, 3, 36, { name: "火焰旋渦：威力+4", kind: "power", moveId: 83, value: 4 }),
      tile(1800100313, 1, -2, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800100314, 3, -3, 3, 36, { name: "火焰旋渦：威力+4", moveLevel: 2, kind: "power", moveId: 83, value: 4 }),
      tile(1800100315, 2, -3, 8, 96, {
        name: "晴天時ＨＰ回復１", moveLevel: 2, kind: "passive", effect: { id: 17040501, notes: "晴天時回復自己的 HP 只影響我方 HP，未模擬。" },
        encoded: false, desc: "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1800100316, 1, -3, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1800100317, 3, -4, 10, 120, {
        name: "大晴天：寶可夢使出變化招式時賦予物理增強(２)9", moveLevel: 3, kind: "passive", moveId: 241,
        effect: {
          id: 17065009,
          triggers: [{ on: "afterMove", moveId: 241, do: [{ op: "upNext", who: "self", cat: "phys", n: 2 }] }],
          notes: "「在寶可夢使出變化招式時」這格綁在大晴天上，編成大晴天使出後自己的下次物理招式威力增強 +2 階（阿響只有大晴天這一個變化招式）。"
        },
        encoded: true, desc: "在寶可夢使出變化招式時，會提高自己的下次物理招式威力增強２階段。"
      }),
      tile(1800100318, 2, -4, 9, 108, {
        name: "對手束縛時拍組招式↑5", moveLevel: 3, kind: "passive",
        effect: {
          id: 16015005, power: [{ scope: "sync", value: 0.5, cond: { k: "targetStatusKind", kind: "trap" } }],
          notes: "等級 5 → +50%（官方效果資料 16015005）；只限束縛狀態。"
        },
        encoded: true, desc: "當對手陷入束縛狀態時，會提高自己的拍組招式的威力。"
      }),
      tile(1800100319, -2, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800100320, -3, 2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1800100321, -2, 2, 3, 36, { name: "神聖之火・虹焰：威力+3", kind: "power", moveId: 6114, value: 3 }),
      tile(1800100322, -1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800100323, -3, 3, 3, 36, { name: "神聖之火・虹焰：威力+3", moveLevel: 2, kind: "power", moveId: 6114, value: 3 }),
      tile(1800100324, -2, 3, 7, 84, {
        name: "神聖之火・虹焰：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 6114,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 6114, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "尾碼 3 → 40% 機率計量槽 +1（說明寫明 40%），依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800100325, -1, 3, 8, 96, {
        name: "鬥陣時攻擊招式威力↓2", moveLevel: 2, kind: "passive",
        effect: { id: 13022402, notes: "此效果尚未模擬（減輕我方受到的傷害，不影響輸出）。" }, encoded: false,
        desc: "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1800100326, -3, 4, 10, 120, {
        name: "城都鬥陣（防禦）時間延長5", moveLevel: 3, kind: "passive",
        effect: {
          id: 19055605, extends: [{ field: "circle", key: "johto_def", sec: 50 }],
          notes: "延長城都鬥陣（防禦）的持續時間：等級 5 → +50 秒（延長 N = N×10 秒）。"
        },
        encoded: true,
        desc: "我方場地變成城都鬥陣（防禦）的瞬間在場上時，會延長城都鬥陣（防禦）的持續時間。"
      }),
      tile(1800100327, -2, 4, 10, 120, {
        name: "上場時攻擊提升２", moveLevel: 3, kind: "passive",
        effect: { id: 18045902, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "self", stat: "atk", n: 2 }] }] },
        encoded: true, desc: "上場時，會提高自己的攻擊２階段。"
      }),
      tile(1800100328, 1, 1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1800100329, 2, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800100330, 3, 1, 5, 60, { name: "灼傷無效", kind: "passive", effect: { id: 17010201, immune: ["burn"] }, encoded: true, desc: "不會陷入灼傷狀態。" }),
      tile(1800100331, 1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800100332, 2, 2, 3, 36, { name: "神聖之火・虹焰：威力+3", kind: "power", moveId: 6114, value: 3 }),
      tile(1800100333, 3, 2, 3, 36, { name: "神聖之火・虹焰：威力+3", kind: "power", moveId: 6114, value: 3 }),
      tile(1800100334, 1, 3, 3, 36, { name: "神聖之火・虹焰：威力+3", moveLevel: 2, kind: "power", moveId: 6114, value: 3 }),
      tile(1800100335, 2, 3, 8, 96, {
        name: "晴天時妨害狀態無效", moveLevel: 2, kind: "passive",
        effect: { id: 17011501, immune: ["flinch", "confusion", "trap"], immuneIf: "sunny" }, encoded: true,
        desc: "當天氣為日照強烈時，不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      }),
      tile(1800100336, 3, 3, 4, 48, { name: "攻擊+10", moveLevel: 2, kind: "stat", stat: "atk", value: 10 }),
      tile(1800100337, 1, 4, 10, 120, {
        name: "首次上場時變成晴天", moveLevel: 3, kind: "passive",
        effect: { id: 19020601, triggers: [{ on: "battleStart", do: [{ op: "weather", key: "sunny", ex: false }] }] },
        encoded: true, desc: "首次上場時，會將天氣變成日照強烈的狀態。"
      }),
      tile(1800100338, 2, 4, 9, 108, {
        name: "對手灼傷時拍組招式↑5", moveLevel: 3, kind: "passive",
        effect: {
          id: 16012905, power: [{ scope: "sync", value: 0.5, cond: { k: "targetStatusKind", kind: "burn" } }],
          notes: "等級 5 → +50%（官方效果資料 16012905）。"
        },
        encoded: true, desc: "當對手陷入灼傷狀態時，會提高自己的拍組招式的威力。"
      }),
      tile(1800100339, -1, -1, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800100340, -2, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800100341, -3, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800100342, -1, -2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800100343, -2, -2, 3, 36, { name: "火焰旋渦：威力+4", kind: "power", moveId: 83, value: 4 }),
      tile(1800100344, -3, -2, 3, 36, { name: "火焰旋渦：威力+4", kind: "power", moveId: 83, value: 4 }),
      tile(1800100345, -1, -3, 3, 36, { name: "火焰旋渦：威力+4", moveLevel: 2, kind: "power", moveId: 83, value: 4 }),
      tile(1800100346, -2, -3, 7, 84, {
        name: "火焰旋渦：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 83,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 83, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "尾碼 3 → 40% 機率計量槽 +1（說明寫明 40%），依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800100347, -3, -3, 4, 48, { name: "特防+10", moveLevel: 2, kind: "stat", stat: "spd", value: 10 }),
      tile(1800100348, -1, -4, 9, 108, {
        name: "攻擊束縛中的對手時速度２↓9", moveLevel: 3, kind: "passive",
        effect: {
          id: 18120909,
          triggers: [
            {
              on: "afterAttackHit", hitTargetIf: { k: "targetStatusKind", kind: "trap" },
              do: [{ op: "stat", who: "hitTargets", stat: "spe", n: -2 }]
            }
          ],
          notes: "「對手陷入束縛狀態」引擎在招式命中之後才判定，所以火焰旋渦自己造成的束縛也會算進去。"
        },
        encoded: true, desc: "當對手陷入束縛狀態且使出招式攻擊成功時，會降低對手的速度２階段。"
      }),
      tile(1800100349, -2, -4, 10, 120, {
        name: "首次拍組招式後寶可夢變化招式次數回復1", moveLevel: 3, kind: "passive",
        effect: {
          id: 13061801, triggers: [{ on: "afterSync", first: true, do: [{ op: "restoreUse", moveId: 241, n: 1 }] }],
          notes: "阿響的寶可夢變化招式只有大晴天（使用次數 2）。"
        },
        encoded: true, desc: "首次使出拍組招式時，會幫自己的寶可夢的變化招式的使用次數回復１次。"
      }),
      tile(1800100350, 0, -3, 5, 60, { name: "熾燃之心之 火之衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 116400, value: 25 }),
      tile(1800100351, 0, 3, 5, 60, { name: "熾燃之心之 火之衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 116400, value: 25 })
    ],
    "luckyExclusive": [
      {
        "key": "ex12020109",
        "id": 12020109,
        "name": "招式後招式計量槽增加９",
        "desc": "招式成功時，會幫自己增加１條招式計量槽。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "三選一的塔專用潛能餅乾（itemId 540000000545，PotentialLot 707007）。"
      },
      {
        "key": "ex15014501",
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "三選一的塔專用潛能餅乾（itemId 540000000545，PotentialLot 707007）。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 衝刺型、EX體系 場地型（PoMaTools trainer.role 4、exRole 5）。首次推出日期 2025-03-14 取自 PoMaTools 的 _startDate（1741932000000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "神聖之火・虹焰（同步招式）：開放條件「天氣變成日照強烈的狀態時」以 requires: sunny 表示；解除自己冰凍狀態以 thawsUser 表示；降低對手防禦和特防、灼傷依文字編在 onHit。",
      "熾燃之心之火之衝擊（拍組招式）「當天氣為日照強烈時，威力會提高」遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）估算為日照強烈時 ×2。石盤「對手束縛時拍組招式↑５」「對手灼傷時拍組招式↑５」依官方效果資料是 +50%。",
      "被動「散發七彩光芒的火焰」：必中、招式及拍組招式全體化、招式及拍組招式必定擊中要害，依引擎既有的 sureHit、targetsAllScope、alwaysCritScope 編碼；因為必定擊中要害，擊中要害時才發動的效果在此拍組一律成立。",
      "「胸懷散發金光的心！」的附帶回復狀態、城都鬥陣（防禦）的減傷不影響輸出，未編碼；城都鬥陣（防禦）時間延長５依 PassiveSkillChild 階級 5 → +50 秒。",
      "石盤未編碼的格子：晴天時回復 HP、鬥陣時減輕受到的傷害只影響我方 HP；解除異常狀態、灼傷無效用引擎的 cureFirst／immune 表示；「火焰旋渦／神聖之火・虹焰：招式後招式計量槽增加３」各 40%，依「有機率的追加效果」設定決定當作沒發生（預設）或發生。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得一種（三選一的塔專用潛能餅乾，PotentialLot 707007：招式後招式計量槽增加９、擊中要害時威力提升３、首次上場時＆首次拍組招式後計數加速１）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄。",
      "沒有超級進化、極巨化、太晶化或拍組招式後形態轉換；道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
