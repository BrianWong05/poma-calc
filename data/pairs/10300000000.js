/* 麗棗＆心蝙蝠 — 來源：brybry 遊戲資料表（trainerId 10300000000，2026-12-14 取得，首次推出 2024-05-02）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10300000000",
    "releaseDate": "2024-05-02",
    "name": "麗棗＆心蝙蝠",
    "short": "麗棗",
    "mon": "心蝙蝠",
    "type": "psychic",
    "weak": "dark",
    "role": "support",
    "rarity": 5,
    "category": "special",
    "exRole": "field",
    "tags": [
      "超能力",
      "合眾",
      "特別服裝",
      "表演家",
      "大姐姐"
    ],
    "themeSkills": [
      {"tag": "超能力", "hp": 60},
      {"tag": "合眾", "hp": 13},
      {"tag": "特別服裝", "hp": 15},
      {"tag": "表演家", "hp": 15},
      {"tag": "大姐姐", "hp": 15}
    ],
    "stats": {
      "hp": [
        98,
        171,
        240,
        515,
        575,
        635,
        815
      ],
      "atk": [
        15,
        42,
        66,
        165,
        185,
        205,
        265
      ],
      "def": [
        16,
        52,
        85,
        217,
        245,
        273,
        357
      ],
      "spa": [
        8,
        29,
        47,
        124,
        140,
        156,
        204
      ],
      "spd": [
        16,
        52,
        85,
        217,
        245,
        273,
        357
      ],
      "spe": [
        16,
        65,
        110,
        297,
        337,
        377,
        497
      ]
    },
    "moves": [
      {
        "id": 428,
        "name": "意念頭錘",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "phys",
        "power": 51,
        "acc": 90,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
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
        "id": 19860,
        "name": "要害防守",
        "desc": "讓我方場地變成要害防禦狀態。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "guardField",
            "kind": "crit"
          }
        ]
      },
      {
        "id": 13000,
        "name": "把能量交出來！",
        "desc": "提高我方全體拍組的防禦和特防４階段。讓我方全體拍組變成附帶回復狀態。",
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
          }
        ],
        "notes": "「附帶回復狀態」是持續回復 HP，不影響輸出，未模擬。"
      }
    ],
    "sync": {
      "id": 107200,
      "name": "支配魔法國度之超能力衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "psychic",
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
        "id": 99016701,
        "name": "魔法國度的規矩",
        "desc": "只有在僅影響我方場地的效果發揮時，防禦和特防會變成１．２倍。我方場地變成要害防禦狀態的瞬間在場上時，會延長要害防禦狀態的持續時間。",
        "extends": [
          {
            "field": "critGuard",
            "sec": 50
          }
        ],
        "notCounted": "防禦和特防變成１．２倍：不計算我方受到的傷害。",
        "notes": "延長的秒數取自官方效果資料（PassiveSkillElement 1130 7 2 2 50）。"
      },
      {
        "id": 17070109,
        "name": "我方為場地效果對象時攻擊時下次不消耗計量槽9",
        "desc": "當僅影響我方場地的效果發揮且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "allyFieldEffect",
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
        "id": 19027501,
        "name": "自身引發場地要害防禦時減輕場地物理＆特殊傷害",
        "desc": "當自己使要害防禦生效時，會讓我方場地變成減輕物理傷害狀態和減輕特殊傷害狀態。",
        "notes": "「當自己使要害防禦生效時」（資料表的時機是自己使場地效果生效時）：麗棗讓我方場地變成要害防禦狀態的只有道具要害防守（19860）。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 19860,
            "do": [
              {
                "op": "reductionField",
                "cat": "phys"
              },
              {
                "op": "reductionField",
                "cat": "spec"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1030000000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1030000001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1030000002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1030000003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1030000004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1030000005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1030000006, 1, -2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1030000007, 2, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1030000008, 1, -3, 3, 36, { name: "意念頭錘：威力+4", kind: "power", moveId: 428, value: 4 }),
      tile(1030000009, 3, -4, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1030000010, 2, -4, 3, 36, { name: "意念頭錘：威力+4", kind: "power", moveId: 428, value: 4 }),
      tile(1030000011, 1, -4, 5, 60, { name: "意念頭錘：命中率+10", moveLevel: 2, kind: "accuracy", moveId: 428, value: 10 }),
      tile(1030000012, 3, -5, 3, 36, { name: "意念頭錘：威力+4", kind: "power", moveId: 428, value: 4 }),
      tile(1030000013, 2, -5, 7, 84, {
        name: "意念頭錘：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 428,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 428, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1030000014, 1, -5, 10, 120, {
        name: "把能量交出來！：訓練家出招後擊中要害率提升Ｇ9", moveLevel: 3, kind: "passive", moveId: 13000,
        effect: {
          id: 18102809,
          triggers: [{ on: "afterTrainer", moveId: 13000, do: [{ op: "stat", who: "allies", stat: "crit", n: 1 }] }],
          notes: "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "在訓練家使出招式時，會提高我方全體拍組的擊中要害率１階段。"
      }),
      tile(1030000015, 3, -6, 9, 108, {
        name: "精神場地時攻擊招式威力↓2", moveLevel: 2, kind: "passive",
        effect: { id: 13021002, notes: "精神場地時減輕受到招式攻擊的傷害：只影響我方受到的傷害，未模擬。" }, encoded: false,
        desc: "當場地為精神場地時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1030000016, 2, -6, 10, 120, {
        name: "拍組招式後場地招式計量槽加速", moveLevel: 3, kind: "passive",
        effect: { id: 19023901, triggers: [{ on: "afterSync", do: [{ op: "gaugeAccelField" }] }] }, encoded: true,
        desc: "使出拍組招式後，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1030000017, -2, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1030000018, -3, 3, 3, 36, { name: "意念頭錘：威力+4", kind: "power", moveId: 428, value: 4 }),
      tile(1030000019, -1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1030000020, -2, 3, 3, 36, { name: "意念頭錘：威力+4", kind: "power", moveId: 428, value: 4 }),
      tile(1030000021, -3, 4, 10, 120, {
        name: "被攻擊時特攻提升Ｇ9", moveLevel: 2, kind: "passive",
        effect: { id: 18115409, triggers: [{ on: "hitByMove", do: [{ op: "stat", who: "allies", stat: "spa", n: 1 }] }] },
        encoded: true, desc: "受到招式攻擊時，會提高我方全體拍組的特攻１階段。"
      }),
      tile(1030000022, -1, 3, 4, 48, { name: "防禦+10", moveLevel: 2, kind: "stat", stat: "def", value: 10 }),
      tile(1030000023, -2, 4, 8, 96, {
        name: "被攻擊時特防提升９", moveLevel: 2, kind: "passive",
        effect: { id: 18043309, triggers: [{ on: "hitByMove", do: [{ op: "stat", who: "self", stat: "spd", n: 1 }] }] },
        encoded: true, desc: "受到招式攻擊時，會提高自己的特防１階段。"
      }),
      tile(1030000024, -3, 5, 10, 120, {
        name: "減輕特殊傷害時間延長5", moveLevel: 3, kind: "passive",
        effect: { id: 19022705, extends: [{ field: "specDR", sec: 50 }] }, encoded: true,
        desc: "我方場地變成減輕特殊傷害狀態的瞬間在場上時，會延長減輕特殊傷害狀態的持續時間。"
      }),
      tile(1030000025, -1, 4, 10, 120, {
        name: "意念頭錘：妨害機率提升１", moveLevel: 3, kind: "passive", moveId: 428,
        effect: {
          id: 22010201, moveId: 428, statusChanceMultiplier: 2, statusFamily: "interference",
          notes: "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍（意念頭錘的畏縮 20% 變 40%）。"
        },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1030000026, 1, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1030000027, 2, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1030000028, 1, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1030000029, 3, 1, 5, 60, {
        name: "防禦下降無效", kind: "passive", effect: { id: 18020201, statImmune: ["def"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "防禦不會降低。"
      }),
      tile(1030000030, 2, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1030000031, 1, 3, 7, 84, {
        name: "傷藥：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 19000,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具類招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1030000032, 3, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1030000033, 2, 3, 10, 120, {
        name: "傷藥：ＨＰ回復招式回復量增加1", moveLevel: 2, kind: "passive", moveId: 19000,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1030000034, 1, 4, 7, 84, {
        name: "傷藥：招式後招式次數回復2", moveLevel: 3, kind: "passive", moveId: 19000,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具類招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1030000035, 3, 3, 8, 96, {
        name: "要害防守：招式後招式次數回復1", moveLevel: 2, kind: "passive", moveId: 19860,
        effect: {
          id: 13060201,
          triggers: [{ on: "afterTrainer", moveId: 19860, do: [{ op: "restoreUse", moveId: 19860, n: 1, chance: 0.2 }] }],
          notes: "20% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具類招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1030000036, 2, 4, 10, 120, {
        name: "傷藥：ＨＰ回復招式回復量增加1", moveLevel: 3, kind: "passive", moveId: 19000,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1030000037, -2, 0, 5, 60, {
        name: "特防下降無效", kind: "passive", effect: { id: 18020401, statImmune: ["spd"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "特防不會降低。"
      }),
      tile(1030000038, -1, -1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1030000039, -3, 0, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1030000040, -2, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1030000041, -1, -2, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1030000042, -3, -1, 10, 120, {
        name: "被攻擊時攻擊提升Ｇ9", moveLevel: 2, kind: "passive",
        effect: { id: 18099609, triggers: [{ on: "hitByMove", do: [{ op: "stat", who: "allies", stat: "atk", n: 1 }] }] },
        encoded: true, desc: "受到招式攻擊時，會提高我方全體拍組的攻擊１階段。"
      }),
      tile(1030000043, -2, -2, 8, 96, {
        name: "被攻擊時防禦提升９", moveLevel: 2, kind: "passive",
        effect: { id: 18043209, triggers: [{ on: "hitByMove", do: [{ op: "stat", who: "self", stat: "def", n: 1 }] }] },
        encoded: true, desc: "受到招式攻擊時，會提高自己的防禦１階段。"
      }),
      tile(1030000044, -1, -3, 10, 120, {
        name: "首次危機時ＨＰ回復4", moveLevel: 3, kind: "passive",
        effect: { id: 11010104, triggers: [{ on: "firstPinch", do: [{ op: "healMaxHp", percent: 40 }] }] },
        encoded: true, desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      }),
      tile(1030000045, -3, -2, 10, 120, {
        name: "減輕物理傷害時間延長5", moveLevel: 3, kind: "passive",
        effect: { id: 19022605, extends: [{ field: "physDR", sec: 50 }] }, encoded: true,
        desc: "我方場地變成減輕物理傷害狀態的瞬間在場上時，會延長減輕物理傷害狀態的持續時間。"
      }),
      tile(1030000046, 0, -3, 5, 60, { name: "支配魔法國度之超能力衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 107200, value: 25 }),
      tile(1030000047, 0, 3, 5, 60, { name: "支配魔法國度之超能力衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 107200, value: 25 })
    ],
    "luckyExclusive": [
      {
        "id": 22010201,
        "name": "妨害機率提升１",
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 2,
        "statusFamily": "interference",
        "key": "arcLucky22010201",
        "notes": "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：意念頭錘的畏縮 20% → 40%。依「有機率的追加效果」設定。"
      },
      {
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。",
        "key": "arcLucky11011109"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ1",
        "desc": "首次上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "allies"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087201"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ3",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 3,
                "cat": "sync",
                "who": "allies"
              }
            ]
          }
        ],
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10300000000.json）核對：體系 support、EX 體系 field、★5、格子 48 格；PoMaTools 標記有 EX 立繪（hasEX），EX 立繪只記在這裡。首次推出日期核對 PoMaTools 的 _startDate（1714629600000 = 2024-05-02T06:00:00Z）。",
      "這組拍組在遊戲資料裡沒有超覺醒被動、超級進化、極巨化招式或形態切換；Move 表的 Trainer 沒有 EX 體系欄位，EX 體系以 PoMaTools 為準。拍組招式「支配魔法國度之超能力衝擊」沒有追加效果。",
      "傷藥（回復我方 HP）和要害防守在 Move 表是 Pokémon 招式、u3 = 2、不消耗計量槽，所以歸為道具類招式（group item，只會觸發 afterTrainer）；傷藥的回復量用 healMaxHp 表示。把能量交出來！的附帶回復狀態未模擬。",
      "意念頭錘「有 20% 機率讓對手畏縮」依「有機率的追加效果」設定（預設當作沒發生）。",
      "被動「魔法國度的規矩」的防禦／特防 ×１．２未模擬；「我方為場地效果對象時攻擊時下次不消耗計量槽」用條件 allyFieldEffect（算哪些狀態見 engine.js）；「自身引發場地要害防禦時減輕場地物理＆特殊傷害」接在道具要害防守（19860）之後。",
      "石盤「妨害機率提升１」（意念頭錘）：依官方效果資料成功率 ×２。",
      "石盤未編碼：「ＨＰ回復招式回復量增加１」引擎沒有這個加成；「精神場地時攻擊招式威力↓２」只影響我方受傷。",
      "石盤「拍組招式後場地招式計量槽加速」編碼為 afterSync 的 gaugeAccelField；「招式次數回復」依「有機率的追加效果」設定（預設當作沒發生）。",
      "專屬幸運技能：「妨害機率提升１」（PotentialItem 540000000041，PotentialLot 60057，單一選項，倍率與石盤相同）；「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」（PotentialItem 540000000489，PotentialLot 707005，三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
