/* 訓練家＆雷吉斯奇魯 — 來源：brybry 遊戲資料表（trainerId 18000020711，2026-12-14 取得，首次推出 2023-08-28）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "18000020711",
    "releaseDate": "2023-08-28",
    "name": "訓練家＆雷吉斯奇魯",
    "short": "訓練家（雷吉斯奇魯）",
    "mon": "雷吉斯奇魯",
    "type": "steel",
    "weak": "ground",
    "role": "support",
    "rarity": 5,
    "category": "bpMaster",
    "exRole": null,
    "tags": [
      "鋼",
      "主角",
      "帕希歐"
    ],
    "themeSkills": [
      {
        "tag": "鋼",
        "hp": 60
      },
      {
        "tag": "主角",
        "hp": 13
      },
      {
        "tag": "帕希歐",
        "hp": 13
      }
    ],
    "stats": {
      "hp": [
        102,
        183,
        261,
        569,
        633,
        697,
        889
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
        17,
        50,
        80,
        201,
        225,
        249,
        321
      ],
      "spa": [
        9,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "spd": [
        17,
        50,
        80,
        201,
        225,
        249,
        321
      ],
      "spe": [
        10,
        41,
        71,
        192,
        216,
        240,
        312
      ]
    },
    "moves": [
      {
        "id": 232,
        "name": "金屬爪",
        "desc": "有１０％的機率會提高自己的攻擊１階段。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 21,
        "acc": 95,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 1,
            "chance": 0.1
          }
        ]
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
        "id": 17015,
        "name": "黑金鎧甲",
        "desc": "讓我方場地變成招式計量槽加速狀態。提高自己的防禦和特防３階段。",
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
            "op": "gaugeAccelField"
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 3
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 101200,
      "name": "太古黑金釋放之鋼之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "steel",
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
        "id": 28020801,
        "name": "鋼之領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有鋼標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "鋼",
            "cap": 0.2
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 14010101,
        "name": "瀕死時爆炸",
        "desc": "陷入瀕死狀態前會使出大爆炸。",
        "notes": "大爆炸（遊戲表 Move 153：一般屬性物理、威力 350、打全體）照一般招式計算，吃得到招式等級、能力階段和下次物理招式威力增強；這些細節遊戲資料沒有寫，是推測。",
        "triggers": [
          {
            "on": "beforeFaint",
            "do": [
              {
                "op": "explosion"
              }
            ]
          }
        ]
      },
      {
        "id": 17011701,
        "name": "異常無效",
        "desc": "不會陷入異常狀態。",
        "immune": [
          "paralysis",
          "poison",
          "toxic",
          "burn",
          "sleep",
          "freeze"
        ]
      },
      {
        "id": 18093809,
        "name": "攻擊時速度提升Ｇ９",
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1800002100, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800002101, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1800002102, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800002103, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1800002104, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800002105, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800002106, 1, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800002107, 2, -3, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800002108, 1, -3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800002109, 3, -4, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800002110, 2, -4, 3, 36, { moveLevel: 1, kind: "power", moveId: 232, value: 4, name: "金屬爪：威力+4" }),
      tile(1800002111, 1, -4, 3, 36, { moveLevel: 2, kind: "power", moveId: 232, value: 4, name: "金屬爪：威力+4" }),
      tile(1800002112, 3, -5, 3, 36, { moveLevel: 1, kind: "power", moveId: 232, value: 4, name: "金屬爪：威力+4" }),
      tile(1800002113, 2, -5, 7, 84, {
        moveLevel: 2, kind: "passive", moveId: 232, name: "金屬爪：招式後招式計量槽增加３",
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", moveId: 232, requireHit: true, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800002114, 1, -5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式後速度提升Ｇ２",
        effect: { id: 18108302, triggers: [{ on: "afterSync", do: [{ op: "stat", who: "allies", stat: "spe", n: 2 }] }] },
        encoded: true, desc: "使出拍組招式後，會提高我方全體拍組的速度２階段。"
      }),
      tile(1800002115, 3, -6, 3, 36, { moveLevel: 2, kind: "accuracy", moveId: 232, value: 5, name: "金屬爪：命中率+5" }),
      tile(1800002116, 2, -6, 10, 120, {
        moveLevel: 3, kind: "passive", moveId: 232, name: "金屬爪：寶可夢出招後攻擊↑Ｇ９",
        effect: {
          id: 18043009,
          triggers: [{ on: "afterMove", moveId: 232, do: [{ op: "stat", who: "allies", stat: "atk", n: 1 }] }]
        },
        encoded: true, desc: "在寶可夢使出招式時，會提高我方全體拍組的攻擊１階段。"
      }),
      tile(1800002117, -2, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800002118, -3, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800002119, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800002120, -2, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 232, value: 4, name: "金屬爪：威力+4" }),
      tile(1800002121, -3, 4, 4, 48, { moveLevel: 2, kind: "stat", stat: "def", value: 10, name: "防禦+10" }),
      tile(1800002122, -1, 3, 5, 60, {
        moveLevel: 2, kind: "passive", name: "束縛無效", effect: { id: 17010901, immune: ["trap"] }, encoded: true,
        desc: "不會陷入束縛狀態。"
      }),
      tile(1800002123, -2, 4, 10, 120, {
        moveLevel: 2, kind: "passive", moveId: 19001, name: "迷你傷藥Ｇ：招式後招式計量槽增加９",
        effect: { id: 12020109, triggers: [{ on: "afterTrainer", moveId: 19001, requireHit: true, do: [{ op: "gauge", n: 1 }] }] },
        encoded: true, desc: "招式成功時，會幫自己增加１條招式計量槽。"
      }),
      tile(1800002124, -3, 5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後回復次數回復１",
        effect: {
          id: 16020301,
          triggers: [
            {
              on: "afterSync", first: true,
              do: [
                { op: "restoreUse", moveId: 19000, n: 1, who: "self" },
                { op: "restoreUse", moveId: 19001, n: 1, who: "self" }
              ]
            }
          ],
          notes: "「有回復效果的招式」依招式標籤（Heals）解讀為傷藥（19000）和迷你傷藥Ｇ（19001）。"
        },
        encoded: true, desc: "首次使出拍組招式時，會幫自己有回復效果的招式的使用次數回復１次。"
      }),
      tile(1800002125, -1, 4, 10, 120, {
        moveLevel: 3, kind: "passive", moveId: 19001, name: "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１",
        effect: { id: 11010201, notes: "ＨＰ回復量增加不影響輸出，未編碼。" }, encoded: false, desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1800002126, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800002127, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800002128, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800002129, 3, 1, 5, 60, {
        moveLevel: 1, kind: "passive", name: "沙暴無效", effect: { id: 20010101, notes: "不會受到沙暴所造成的傷害：不影響輸出，未編碼。" },
        encoded: false, desc: "不會受到沙暴所造成的傷害。"
      }),
      tile(1800002130, 2, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800002131, 1, 3, 7, 84, {
        moveLevel: 2, kind: "passive", moveId: 17015, name: "黑金鎧甲：招式後附帶回復９",
        effect: { id: 17042609, notes: "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。" }, encoded: false, desc: "招式成功時，會讓自己變成附帶回復狀態。"
      }),
      tile(1800002132, 3, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800002133, 2, 3, 7, 84, {
        moveLevel: 2, kind: "passive", moveId: 17015, name: "黑金鎧甲：招式後招式次數回復２",
        effect: {
          id: 13060202,
          triggers: [
            {
              on: "afterTrainer", moveId: 17015, requireHit: true,
              do: [{ op: "restoreUse", moveId: 17015, n: 1, chance: 0.3 }]
            }
          ],
          notes: "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800002134, 1, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "上場時擊中要害率提升Ｇ１",
        effect: { id: 18096101, triggers: [{ on: "battleStart", do: [{ op: "stat", who: "allies", stat: "crit", n: 1 }] }] },
        encoded: true, desc: "上場時，會提高我方全體拍組的擊中要害率１階段。"
      }),
      tile(1800002135, 3, 3, 9, 108, {
        moveLevel: 2, kind: "passive", name: "被攻擊時招式計量槽增加４",
        effect: { id: 12020404, triggers: [{ on: "hitByMove", do: [{ op: "gauge", n: 1, chance: 0.5 }] }] },
        encoded: true, desc: "受到招式攻擊時，有５０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800002136, 2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "全種類下降無效",
        effect: { id: 18020901, statImmune: ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"] }, encoded: true,
        desc: "所有的能力都不會降低。"
      }),
      tile(1800002137, -2, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800002138, -1, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800002139, -3, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800002140, -2, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 232, value: 4, name: "金屬爪：威力+4" }),
      tile(1800002141, -1, -2, 5, 60, {
        moveLevel: 2, kind: "passive", name: "畏縮無效", effect: { id: 17010801, immune: ["flinch"] }, encoded: true,
        desc: "不會陷入畏縮狀態。"
      }),
      tile(1800002142, -3, -1, 4, 48, { moveLevel: 2, kind: "stat", stat: "spd", value: 10, name: "特防+10" }),
      tile(1800002143, -2, -2, 10, 120, {
        moveLevel: 2, kind: "passive", name: "拍組招式後場地招式計量槽加速",
        effect: { id: 19023901, triggers: [{ on: "afterSync", do: [{ op: "gaugeAccelField" }] }] }, encoded: true,
        desc: "使出拍組招式後，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1800002144, -1, -3, 10, 120, {
        moveLevel: 3, kind: "passive", moveId: 19000, name: "傷藥：我方中招後解除異常狀態９",
        effect: {
          id: 17030909,
          triggers: [
            {
              on: "afterTrainer", moveId: 19000,
              do: [{ op: "cure", who: "allyTarget", kinds: ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"] }]
            }
          ],
          notes: "傷藥成功時解除受到回復的我方拍組的異常狀態；道具招式只會觸發 afterTrainer。"
        },
        encoded: true,
        desc: "以我方拍組為對象的招式（不含場地效果）成功時，會解除受到該招式效果影響的我方拍組的異常狀態。"
      }),
      tile(1800002145, -3, -2, 10, 120, {
        moveLevel: 3, kind: "passive", moveId: 19000, name: "傷藥：ＨＰ回復招式回復量增加１",
        effect: { id: 11010201, notes: "ＨＰ回復量增加不影響輸出，未編碼。" }, encoded: false, desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1800002146, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 101200, value: 25, name: "太古黑金釋放之鋼之衝擊：威力+25" }),
      tile(1800002147, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 101200, value: 25, name: "太古黑金釋放之鋼之衝擊：威力+25" })
    ],
    "luckyExclusive": [],
    "notes": [
      "道館模擬使用預設招式時間。",
      "拍組沒有 EX 體系（exRole 為 -1），也沒有超覺醒、超級進化或極巨化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組）。",
      "遊戲資料表沒有這位訓練家（主角，ch8000）的官方名稱；名稱「訓練家」取自 PoMaTools 的 cnName，並附上寶可夢名稱以便和其他主角拍組區分（short 同理）。",
      "傷藥（19000）、迷你傷藥Ｇ（19001）是道具（Move.user 為寶可夢、u3=2），所以當作 item，附在它們上面的石盤被動使用 afterTrainer。",
      "黑金鎧甲（17015）是訓練家招式；「提高自己的防禦和特防３階段」的「自己」解讀為這組拍組，其「讓我方場地變成招式計量槽加速狀態」用 gaugeAccelField 表示。",
      "金屬爪「有１０％的機率提高自己的攻擊１階段」依「有機率的追加效果」設定處理（預設當作沒發生）。",
      "鋼之領袖的「減輕我方受到招式攻擊時的傷害」、HP回復量增加、附帶回復、沙暴無效等不影響輸出的效果未模擬。「我方中招後解除異常狀態９」用引擎的 cure 表示；石盤保留原始說明。",
      "首次拍組招式後回復次數回復１：「有回復效果的招式」依 Move.tags（Heals）解讀為傷藥和迷你傷藥Ｇ。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
