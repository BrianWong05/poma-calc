/* 莉莉艾（洋裝）＆怖思壺（真品形態） — 來源：brybry 遊戲資料表（trainerId 10118410000，2026-12-14 取得，首次推出 2022-03-31）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10118410000",
    "releaseDate": "2022-03-31",
    "name": "莉莉艾（洋裝）＆怖思壺（真品形態）",
    "short": "莉莉艾（洋裝）",
    "mon": "怖思壺（真品形態）",
    "type": "ghost",
    "weak": "dark",
    "role": "support",
    "rarity": 5,
    "category": "special",
    "exRole": null,
    "tags": [
      "幽靈",
      "阿羅拉",
      "特別服裝",
      "大小姐"
    ],
    "themeSkills": [
      {"tag": "幽靈", "hp": 60},
      {"tag": "阿羅拉", "hp": 13},
      {"tag": "特別服裝", "hp": 15},
      {"tag": "大小姐", "hp": 15}
    ],
    "stats": {
      "hp": [
        89,
        152,
        212,
        454,
        506,
        558,
        714
      ],
      "atk": [
        6,
        43,
        79,
        222,
        250,
        278,
        362
      ],
      "def": [
        11,
        47,
        80,
        212,
        240,
        268,
        352
      ],
      "spa": [
        10,
        31,
        49,
        126,
        142,
        158,
        206
      ],
      "spd": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "spe": [
        13,
        50,
        86,
        229,
        257,
        285,
        369
      ]
    },
    "moves": [
      {
        "id": 310,
        "name": "驚嚇",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "ghost",
        "cat": "phys",
        "power": 12,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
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
        "id": 19041,
        "name": "特防強化Ｇ",
        "desc": "提高我方全體拍組的特防２階段。",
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
            "stat": "spd",
            "n": 2
          }
        ]
      },
      {
        "id": 11189,
        "name": "茶會時間！",
        "desc": "從各種追加效果當中，隨機發動其中一種追加效果。提高我方全體拍組的特攻２階段。讓我方全體拍組變成附帶回復狀態。",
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
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "randomOne",
            "best": [5, 3],
            "odds": [
              19,
              19,
              19,
              19,
              19,
              5
            ],
            "of": [
              [
                {
                  "op": "guardField",
                  "kind": "status"
                }
              ],
              [
                {
                  "op": "reductionField",
                  "cat": "spec"
                }
              ],
              [
                {
                  "op": "reductionField",
                  "cat": "phys"
                }
              ],
              [
                {
                  "op": "gaugeAccelField"
                }
              ],
              [
                {
                  "op": "guardField",
                  "kind": "crit"
                }
              ],
              [
                {
                  "op": "zone",
                  "type": "ghost",
                  "ex": false
                }
              ]
            ]
          }
        ],
        "notes": "說明列出的兩個效果（我方全體特攻提高２階段、附帶回復狀態）一定會發動；附帶回復狀態是持續回復 HP，未模擬。「從各種追加效果當中，隨機發動其中一種」是另外的一個效果，說明沒有列出：種類和機率取自 Serebii（異常狀態防禦、減輕特殊傷害、減輕物理傷害、招式計量槽加速、要害防禦各１９％，妖怪領域５％），沒有在遊戲裡實測，用 randomOne 的 odds 表示。依「隨機抽選的效果」設定（預設當作沒發生）；當作最有利時取妖怪領域；場上已經有別的領域時取招式計量槽加速，不換掉隊伍原本的領域（這是判斷）。"
      }
    ],
    "sync": {
      "id": 89300,
      "name": "風味獨特之幽靈光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ghost",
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
        "id": 18043109,
        "name": "寶可夢出招後要害率↑Ｇ９",
        "desc": "在寶可夢使出招式時，會提高我方全體拍組的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "crit",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 11011001,
        "name": "攻擊時ＨＰ回復Ｇ1",
        "desc": "使出招式攻擊成功時，有２０％的機率會回復我方全體拍組的ＨＰ。",
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。"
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1011841000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1011841001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1011841002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1011841003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1011841004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1011841005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011841006, 1, -2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1011841007, 2, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1011841008, 1, -3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011841009, 3, -4, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1011841010, 2, -4, 7, 84, {
        name: "驚嚇：招式後招式計量槽增加3", kind: "passive", moveId: 310,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 310, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1011841011, 1, -4, 3, 36, { name: "驚嚇：威力+4", moveLevel: 2, kind: "power", moveId: 310, value: 4 }),
      tile(1011841012, 3, -5, 3, 36, { name: "驚嚇：威力+4", kind: "power", moveId: 310, value: 4 }),
      tile(1011841013, 2, -5, 3, 36, { name: "驚嚇：威力+4", moveLevel: 2, kind: "power", moveId: 310, value: 4 }),
      tile(1011841014, 1, -5, 10, 120, {
        name: "茶會時間！：招式後要害率提升Ｇ1", moveLevel: 3, kind: "passive", moveId: 11189,
        effect: {
          id: 18043901,
          triggers: [{ on: "afterTrainer", moveId: 11189, do: [{ op: "stat", who: "allies", stat: "crit", n: 1 }] }],
          notes: "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的擊中要害率１階段。"
      }),
      tile(1011841015, 3, -6, 12, 144, {
        name: "妨害狀態無效", moveLevel: 2, kind: "passive",
        effect: { id: 17011201, immune: ["flinch", "confusion", "trap"] }, encoded: true, desc: "不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      }),
      tile(1011841016, 2, -6, 10, 120, {
        name: "驚嚇：妨害機率提升１", moveLevel: 3, kind: "passive", moveId: 310,
        effect: {
          id: 22010201, statusChanceMultiplier: 2, statusFamily: "interference",
          notes: "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍。"
        },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1011841017, -2, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1011841018, -3, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011841019, -1, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1011841020, -2, 3, 5, 60, { name: "麻痺無效", kind: "passive", effect: { id: 17010301, immune: ["paralysis"] }, encoded: true, desc: "不會陷入麻痺狀態。" }),
      tile(1011841021, -3, 4, 5, 60, {
        name: "特防下降無效", moveLevel: 2, kind: "passive", effect: { id: 18020401, statImmune: ["spd"] }, encoded: true,
        desc: "特防不會降低。"
      }),
      tile(1011841022, -1, 3, 2, 24, { name: "防禦+5", moveLevel: 2, kind: "stat", stat: "def", value: 5 }),
      tile(1011841023, -2, 4, 7, 84, {
        name: "特防強化Ｇ：招式後招式次數回復3", moveLevel: 2, kind: "passive", moveId: 19041,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 19041, do: [{ op: "restoreUse", moveId: 19041, n: 1, chance: 0.4 }] }],
          notes: "40% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1011841024, -3, 5, 10, 120, {
        name: "特防強化Ｇ：招式後特防提升Ｇ1", moveLevel: 3, kind: "passive", moveId: 19041,
        effect: {
          id: 18048701,
          triggers: [{ on: "afterTrainer", requireHit: true, moveId: 19041, do: [{ op: "stat", who: "allies", stat: "spd", n: 1 }] }],
          notes: "這格掛在道具類招式上，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的特防１階段。"
      }),
      tile(1011841025, -1, 4, 7, 84, {
        name: "傷藥：招式後招式次數回復2", moveLevel: 3, kind: "passive", moveId: 19000,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1011841026, 1, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1011841027, 2, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1011841028, 1, 2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1011841029, 3, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1011841030, 2, 2, 5, 60, {
        name: "被攻擊時速度提升２階段4", kind: "passive",
        effect: { id: 18041304, triggers: [{ on: "hitByMove", do: [{ op: "stat", who: "self", stat: "spe", n: 2, chance: 0.5 }] }] },
        encoded: true, desc: "受到招式攻擊時，有５０％的機率會提高自己的速度２階段。"
      }),
      tile(1011841031, 1, 3, 7, 84, {
        name: "被攻擊時賦予對手麻痺2", moveLevel: 2, kind: "passive",
        effect: {
          id: 17048002,
          triggers: [{ on: "hitByMove", do: [{ op: "status", who: "hitTargets", kind: "paralysis", chance: 0.3 }] }]
        },
        encoded: true, desc: "受到招式攻擊時，有３０％的機率會讓剛才來攻擊自己的對手陷入麻痺狀態。"
      }),
      tile(1011841032, 3, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1011841033, 2, 3, 7, 84, {
        name: "傷藥：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 19000,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1011841034, 1, 4, 10, 120, {
        name: "被攻擊時招式計量槽增加9", moveLevel: 3, kind: "passive",
        effect: { id: 12020409, triggers: [{ on: "hitByMove", do: [{ op: "gauge", n: 1 }] }] }, encoded: true,
        desc: "受到招式攻擊時，會幫自己增加１條招式計量槽。"
      }),
      tile(1011841035, 3, 3, 10, 120, {
        name: "傷藥：ＨＰ回復招式回復量增加1", moveLevel: 2, kind: "passive", moveId: 19000,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1011841036, 2, 4, 10, 120, {
        name: "傷藥：ＨＰ回復招式回復量增加1", moveLevel: 3, kind: "passive", moveId: 19000,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1011841037, -2, 0, 2, 24, { name: "防禦+10", kind: "stat", stat: "def", value: 10 }),
      tile(1011841038, -1, -1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1011841039, -3, 0, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1011841040, -2, -1, 3, 36, { name: "驚嚇：威力+4", kind: "power", moveId: 310, value: 4 }),
      tile(1011841041, -1, -2, 3, 36, { name: "驚嚇：威力+4", moveLevel: 2, kind: "power", moveId: 310, value: 4 }),
      tile(1011841042, -3, -1, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1011841043, -2, -2, 10, 120, {
        name: "茶會時間！：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 11189,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 11189, do: [{ op: "restoreUse", moveId: 11189, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1011841044, -1, -3, 10, 120, {
        name: "茶會時間！：招式後特攻提升Ｇ1", moveLevel: 3, kind: "passive", moveId: 11189,
        effect: {
          id: 18048601,
          triggers: [{ on: "afterTrainer", moveId: 11189, do: [{ op: "stat", who: "allies", stat: "spa", n: 1 }] }],
          notes: "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的特攻１階段。"
      }),
      tile(1011841045, -3, -2, 12, 144, {
        name: "茶會時間！：招式後計數加速4", moveLevel: 3, kind: "passive", moveId: 11189,
        effect: {
          id: 15010604, triggers: [{ on: "afterTrainer", moveId: 11189, do: [{ op: "syncCd", n: -1, chance: 0.5 }] }],
          notes: "這格掛在訓練家招式上，依規則用 afterTrainer 加 moveId；50％ 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有５０％的機率會讓自己發動拍組招式所需的行動數減少１次。"
      }),
      tile(1011841046, 0, -3, 5, 60, { name: "風味獨特之幽靈光線：威力+25", moveLevel: 3, kind: "power", moveId: 89300, value: 25 }),
      tile(1011841047, 0, 3, 5, 60, { name: "風味獨特之幽靈光線：威力+25", moveLevel: 3, kind: "power", moveId: 89300, value: 25 })
    ],
    "luckyExclusive": [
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
      "寶可夢形態：MonsterBase.formId 80007（monster_form「真品形態」），名稱寫進 name 和 mon；這組拍組在遊戲資料裡沒有形態切換。",
      "傷藥（回復我方 HP）和特防強化Ｇ在 Move 表是 Pokémon 招式、u3 = 2、不消耗計量槽，所以歸為道具類招式（group item，只會觸發 afterTrainer）；傷藥的回復量用 healMaxHp 表示。",
      "驚嚇「有 30% 機率讓對手畏縮」依「有機率的追加效果」設定（預設當作沒發生）。",
      "茶會時間！：我方全體特攻提高２階段和附帶回復狀態一定會發動（附帶回復狀態未模擬）；「隨機發動其中一種追加效果」是另外的一個效果，種類和機率取自 Serebii，沒有在遊戲裡實測，依「隨機抽選的效果」設定（預設當作沒發生）。",
      "被動「攻擊時ＨＰ回復Ｇ１」是回復 HP，不影響輸出，未模擬；「寶可夢出招後要害率↑Ｇ９」編碼為每次寶可夢使出招式後（afterMove）我方全體要害率 +1。",
      "石盤「妨害機率提升１」（驚嚇）：依官方效果資料成功率 ×２。",
      "石盤未編碼：「ＨＰ回復招式回復量增加１」引擎沒有這個加成。",
      "石盤「招式後計數加速４」掛在茶會時間！上，50% 機率讓拍組倒數 −1，依「有機率的追加效果」設定（預設當作沒發生）。",
      "拍組招式「風味獨特之幽靈光線」沒有追加效果。遊戲資料沒有這組的超覺醒被動、超級進化或極巨化招式。",
      "專屬幸運技能：「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」（PotentialItem 540000000353，三選一，PotentialLot 707005）。",
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10118410000.json）核對：體系 support、EX 體系無（exRole −1）、★5、格子 48 格；PoMaTools 標記有 EX 立繪（hasEX），EX 立繪只記在這裡，沒有 EX 體系。首次推出日期核對 PoMaTools 的 _startDate（1648706400000 = 2022-03-31T06:00:00Z）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
