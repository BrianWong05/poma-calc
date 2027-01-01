/* 莉拉＆卡比獸 — 來源：brybry 遊戲資料表（trainerId 10178000000，2026-12-14 取得，首次推出 2023-02-15）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10178000000",
    "releaseDate": "2023-02-15",
    "name": "莉拉＆卡比獸",
    "short": "莉拉",
    "mon": "卡比獸",
    "type": "normal",
    "weak": "fighting",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "field",
    "tags": [
      "一般",
      "阿羅拉",
      "大姐姐"
    ],
    "themeSkills": [
      {"tag": "一般", "hp": 60},
      {"tag": "阿羅拉", "hp": 13},
      {"tag": "大姐姐", "hp": 15}
    ],
    "stats": {
      "hp": [
        101,
        185,
        263,
        582,
        650,
        718,
        922
      ],
      "atk": [
        11,
        48,
        84,
        227,
        255,
        283,
        367
      ],
      "def": [
        17,
        51,
        81,
        202,
        230,
        258,
        342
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
        24,
        58,
        91,
        212,
        240,
        268,
        352
      ],
      "spe": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ]
    },
    "moves": [
      {
        "id": 29,
        "name": "頭錘",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 53,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ],
        "notes": "30% 畏縮，依「有機率的追加效果」設定（預設當作沒發生）。"
      },
      {
        "id": 115,
        "name": "反射壁",
        "desc": "讓我方場地變成減輕物理傷害狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 3,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "reductionField",
            "cat": "phys"
          }
        ]
      },
      {
        "id": 182,
        "name": "守住",
        "desc": "讓自己變成下次傷害防禦狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "self",
        "notes": "「讓自己變成下次傷害防禦狀態」只影響我方受到的傷害，不影響輸出，未模擬。"
      },
      {
        "id": 11780,
        "name": "有你在我放心！",
        "desc": "讓我方場地變成要害防禦狀態。讓我方場地變成異常狀態防禦狀態。讓我方場地變成減輕特殊傷害狀態。提高我方全體拍組的攻擊２階段。",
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
            "op": "guardField",
            "kind": "crit"
          },
          {
            "op": "guardField",
            "kind": "status"
          },
          {
            "op": "reductionField",
            "cat": "spec"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 96000,
      "name": "任何任務都能達成之一般衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "normal",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7000,
      "name": "超極巨資源再生",
      "desc": "幫自己的招式的使用次數回復１次。",
      "group": "max",
      "type": "normal",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "restoreUse",
          "n": 1
        }
      ],
      "notes": "MonsterVariation form 4（極巨化）：moveDynamax1Id 是「超極巨資源再生」（一般、物理，7000），moveDynamax2Id、moveDynamax3Id 是「極巨防壁」（7039，讓我方變成下次傷害防禦狀態）。max 取第 1 招位置、和拍組同屬性的超極巨資源再生，極巨防壁在 otherMax；極巨防壁只影響受到的傷害，效果未模擬。「幫自己的招式的使用次數回復１次」沒有指定哪一招：打中後有使用次數限制的招式各回復 1 次（restoreUse 不寫 moveId），和 PasioNavi 一樣。"
    },
    "otherMax": [
      {
        "id": 7039,
        "name": "極巨防壁",
        "desc": "讓我方變成下次傷害防禦狀態。",
        "group": "max",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "ally1",
        "notes": "「讓我方變成下次傷害防禦狀態」只影響我方受到的傷害，未編碼。"
      }
    ],
    "passives": [
      {
        "id": 18103809,
        "name": "使出次數限定招式時特防提升Ｇ９",
        "desc": "當使出有次數限制的招式時，會提高我方全體拍組的特防１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "moveId": 115,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 1
              }
            ]
          },
          {
            "on": "afterMove",
            "moveId": 182,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 1
              }
            ]
          },
          {
            "on": "afterTrainer",
            "moveId": 11780,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「使出有次數限制的招式時」逐一列出這組拍組有使用次數限制的招式：反射壁（2 次）、守住（1 次）、有你在我放心！（訓練家招式，1 次）；沿用 10018100000 的寫法。"
      },
      {
        "id": 23011502,
        "name": "我方為場地效果對象時５種能力提升２",
        "desc": "只有在僅影響我方場地的效果發揮時，攻擊、防禦、特攻、特防和速度會變成１．２倍。",
        "statMultiplier": {
          "stat": [
            "atk",
            "spe"
          ],
          "cond": "allyFieldEffect",
          "value": 1.2,
          "label": "僅影響我方場地的效果發揮時攻擊"
        },
        "notCounted": "防禦和特防變成１．２倍：不計算我方受到的傷害。",
        "notes": "「只有在僅影響我方場地的效果發揮時，攻擊、防禦、特攻、特防和速度會變成１．２倍」：條件用 allyFieldEffect（算哪些狀態見 engine.js）；以 statMultiplier 乘在加總後的攻擊和速度上（速度影響計量槽累積的速度）。莉拉的攻擊招式（頭錘、拍組招式、極巨化招式）全是物理招式，所以不編特攻。"
      },
      {
        "id": 11012505,
        "name": "拍組極巨化招式後ＨＰ回復５",
        "desc": "使出拍組極巨化招式後，會回復自己的ＨＰ，約為自己最大ＨＰ的５０％。",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "healMaxHp",
                "percent": 50
              }
            ]
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32017401,
      "name": "國際警察中的精英",
      "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少３次。當僅影響我方場地的效果發揮時，會減輕我方受到招式攻擊時的傷害。",
      "triggers": [
        {
          "on": "afterMax",
          "do": [
            {
              "op": "syncCd",
              "n": -3
            }
          ]
        }
      ],
      "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
      "notes": "PassiveSkillChild：15011703 拍組極巨化招式後計數加速３、13023802 我方為場地效果對象時攻擊招式↓Ｇ２。"
    },
    "grid": [
      tile(1017800000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1017800001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1017800002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1017800003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1017800004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1017800005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1017800006, 0, -2, 8, 96, {
        name: "火屬性防守", moveLevel: 2, kind: "passive",
        effect: { id: 24010201, notes: "可減輕受到特定屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。" }, encoded: false,
        desc: "可減輕受到火屬性招式攻擊時的傷害。"
      }),
      tile(1017800007, 0, -4, 10, 120, {
        name: "拍組招式及拍組極巨化招式後賦予物理增強(１)Ｇ９", moveLevel: 4, kind: "passive",
        effect: {
          id: 17062509,
          triggers: [
            { on: "afterSync", do: [{ op: "upNext", who: "allies", cat: "phys", n: 1 }] },
            { on: "afterMax", do: [{ op: "upNext", who: "allies", cat: "phys", n: 1 }] }
          ]
        },
        encoded: true,
        desc: "使出拍組招式或拍組極巨化招式後，會提高我方全體拍組的下次物理招式威力增強１階段。"
      }),
      tile(1017800008, -2, -3, 10, 120, {
        name: "拍組招式後場地招式計量槽加速", moveLevel: 5, kind: "passive",
        effect: { id: 19023901, triggers: [{ on: "afterSync", do: [{ op: "gaugeAccelField" }] }] }, encoded: true,
        desc: "使出拍組招式後，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1017800009, 0, 2, 8, 96, {
        name: "冰屬性防守", moveLevel: 2, kind: "passive",
        effect: { id: 24010601, notes: "可減輕受到特定屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。" }, encoded: false,
        desc: "可減輕受到冰屬性招式攻擊時的傷害。"
      }),
      tile(1017800010, 0, 4, 10, 120, {
        name: "我方為場地效果對象時招式計量槽加速３", moveLevel: 4, kind: "passive",
        effect: { id: 12012103, gaugeAccel: [{ n: 3, cond: "allyFieldEffect" }] }, encoded: true,
        desc: "只有在僅影響我方場地的效果發揮時，招式計量槽會累積得較快。"
      }),
      tile(1017800011, -2, 5, 10, 120, {
        name: "拍組招式後ＨＰ中回復Ｇ１", moveLevel: 5, kind: "passive",
        effect: { id: 11010701, triggers: [{ on: "afterSync", do: [{ op: "healMaxHp", who: "allies", percent: 20 }] }] },
        encoded: true, desc: "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      }),
      tile(1017800012, 1, -2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1017800013, 2, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1017800014, 1, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1017800015, 3, -4, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1017800016, 2, -4, 3, 36, { name: "頭錘：威力+3", kind: "power", moveId: 29, value: 3 }),
      tile(1017800017, 1, -4, 3, 36, { name: "頭錘：威力+3", moveLevel: 2, kind: "power", moveId: 29, value: 3 }),
      tile(1017800018, 3, -5, 3, 36, { name: "頭錘：威力+3", kind: "power", moveId: 29, value: 3 }),
      tile(1017800019, 2, -5, 7, 84, {
        name: "頭錘：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 29,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 29, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1017800020, 1, -5, 10, 120, {
        name: "妨害機率提升１", moveLevel: 3, kind: "passive",
        effect: {
          id: 22010201, statusChanceMultiplier: 2, statusFamily: "interference",
          notes: "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：頭錘的畏縮 30% → 60%。依「有機率的追加效果」設定。"
        },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1017800021, 3, -6, 10, 120, {
        name: "無傷上場時附帶回復", moveLevel: 2, kind: "passive",
        effect: { id: 17041601, notes: "在 HP 全滿狀態上場時變成附帶回復狀態：只影響我方 HP，未模擬。" }, encoded: false,
        desc: "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      }),
      tile(1017800022, 2, -6, 8, 96, { name: "超極巨資源再生：威力+100", moveLevel: 3, kind: "power", moveId: 7000, value: 100 }),
      tile(1017800023, -2, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1017800024, -3, 3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1017800025, -1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1017800026, -2, 3, 7, 84, {
        name: "守住：招式後招式計量槽增加３", kind: "passive", moveId: 182,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 182, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1017800027, -3, 4, 7, 84, { name: "特防+20", moveLevel: 2, kind: "stat", stat: "spd", value: 20 }),
      tile(1017800028, -1, 3, 5, 60, {
        name: "特防下降無效", moveLevel: 2, kind: "passive",
        effect: { id: 18020401, statImmune: ["spd"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true, desc: "特防不會降低。"
      }),
      tile(1017800029, -2, 4, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1017800030, -3, 5, 10, 120, {
        name: "首次上場時減輕場地物理傷害", moveLevel: 3, kind: "passive",
        effect: { id: 19024001, triggers: [{ on: "battleStart", do: [{ op: "reductionField", cat: "phys" }] }] },
        encoded: true, desc: "首次上場時，會讓我方場地變成減輕物理傷害狀態。"
      }),
      tile(1017800031, -1, 4, 10, 120, {
        name: "寶可夢使出變化招式時招式計量槽增加２", moveLevel: 3, kind: "passive",
        effect: {
          id: 12021502, triggers: [{ on: "afterMove", cat: "status", do: [{ op: "gauge", n: 2 }] }],
          notes: "只算寶可夢的變化招式（反射壁、守住）；訓練家招式不會觸發。"
        },
        encoded: true, desc: "在寶可夢使出變化招式時，會幫自己增加２條招式計量槽。"
      }),
      tile(1017800032, 1, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1017800033, 2, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1017800034, 1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1017800035, 3, 1, 5, 60, {
        name: "中毒無效", kind: "passive",
        effect: { id: 17010101, immune: ["poison", "toxic"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true,
        desc: "不會陷入中毒狀態和劇毒狀態。"
      }),
      tile(1017800036, 2, 2, 3, 36, { name: "頭錘：威力+3", kind: "power", moveId: 29, value: 3 }),
      tile(1017800037, 1, 3, 7, 84, {
        name: "解除妨害狀態", moveLevel: 2, kind: "passive",
        effect: { id: 17030301, cureFirst: "interference", notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true,
        desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1017800038, 3, 2, 3, 36, { name: "頭錘：威力+3", kind: "power", moveId: 29, value: 3 }),
      tile(1017800039, 2, 3, 7, 84, {
        name: "有你在我放心！：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 11780,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 11780, do: [{ op: "restoreUse", moveId: 11780, n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1017800040, 1, 4, 10, 120, {
        name: "有你在我放心！：招式後挺住９", moveLevel: 3, kind: "passive", moveId: 11780,
        effect: { id: 17040609, notes: "招式成功時讓自己變成挺住狀態：只影響我方生存，引擎沒有追蹤挺住狀態，未模擬。" }, encoded: false,
        desc: "招式成功時，會讓自己變成挺住狀態。"
      }),
      tile(1017800041, 3, 3, 7, 84, { name: "HP+40", moveLevel: 2, kind: "stat", stat: "hp", value: 40 }),
      tile(1017800042, 2, 4, 10, 120, {
        name: "有你在我放心！：招式後要害率提升Ｇ１", moveLevel: 3, kind: "passive", moveId: 11780,
        effect: {
          id: 18043901,
          triggers: [{ on: "afterTrainer", moveId: 11780, do: [{ op: "stat", who: "allies", stat: "crit", n: 1 }] }],
          notes: "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的擊中要害率１階段。"
      }),
      tile(1017800043, -2, 0, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1017800044, -1, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1017800045, -3, 0, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1017800046, -2, -1, 7, 84, {
        name: "反射壁：招式後招式計量槽增加３", kind: "passive", moveId: 115,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 115, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1017800047, -1, -2, 5, 60, {
        name: "防禦下降無效", moveLevel: 2, kind: "passive",
        effect: { id: 18020201, statImmune: ["def"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true, desc: "防禦不會降低。"
      }),
      tile(1017800048, -3, -1, 7, 84, { name: "防禦+20", moveLevel: 2, kind: "stat", stat: "def", value: 20 }),
      tile(1017800049, -2, -2, 7, 84, {
        name: "反射壁：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 115,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 115, do: [{ op: "restoreUse", moveId: 115, n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1017800050, -1, -3, 8, 96, {
        name: "反射壁：招式後防禦提升Ｇ１", moveLevel: 3, kind: "passive", moveId: 115,
        effect: {
          id: 18045801,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 115, do: [{ op: "stat", who: "allies", stat: "def", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的防禦１階段。"
      }),
      tile(1017800051, -3, -2, 10, 120, {
        name: "拍組極巨化招式後防禦提升Ｇ２", moveLevel: 3, kind: "passive",
        effect: { id: 18106502, triggers: [{ on: "afterMax", do: [{ op: "stat", who: "allies", stat: "def", n: 2 }] }] },
        encoded: true, desc: "使出拍組極巨化招式後，會提高我方全體拍組的防禦２階段。"
      }),
      tile(1017800052, 0, -3, 5, 60, { name: "任何任務都能達成之一般衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 96000, value: 25 }),
      tile(1017800053, 0, 3, 5, 60, { name: "任何任務都能達成之一般衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 96000, value: 25 })
    ],
    "luckyExclusive": [
      {
        "id": 12010801,
        "name": "首次上場時場地招式計量槽加速",
        "desc": "首次上場時，會讓我方場地變成招式計量槽加速狀態。",
        "key": "ex12010801",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "gaugeAccelField"
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000064，單一技能（PotentialLot 60080，莉拉專用潛能餅乾１））。"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ９",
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
        "notes": "塔專用潛能餅乾（itemId 540000000403，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ１",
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
        "notes": "塔專用潛能餅乾（itemId 540000000403，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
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
        "notes": "塔專用潛能餅乾（itemId 540000000403，PotentialLot 707005 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-02-15 核對 PoMaTools 的 _startDate（2023-02-15T06:00:00Z）。lsd 沒有這組的 trainer_verbose_name，訓練家名取 trainer_name 的 ch0178（莉拉）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 field（2024-06-19 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式採「超極巨資源再生」（moveDynamax1Id 7000）；引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。「幫自己的招式的使用次數回復１次」沒有指定哪一招，打中後有使用次數限制的招式各回復 1 次（和 PasioNavi 一樣）；「極巨防壁」（7039）在 otherMax，它的效果只影響受到的傷害，未模擬。",
      "守住的下次傷害防禦只影響我方受到的傷害，未模擬；反射壁和訓練家招式「有你在我放心！」的減輕物理／特殊傷害、要害防禦、異常狀態防禦狀態照編（引擎不計我方受到的傷害，前三種只給條件用）；有你在我放心！提高我方全體攻擊 +2 照編。",
      "被動「使出次數限定招式時特防提升Ｇ９」逐一列出有次數限制的招式（反射壁、守住、有你在我放心！）；「我方為場地效果對象時５種能力提升２」（只編攻擊和速度）、「我方為場地效果對象時招式計量槽加速３」用條件 allyFieldEffect（算哪些狀態見 engine.js）。",
      "超覺醒被動「國際警察中的精英」（TrainerSpecialAwaking 32017401，超覺醒 5 解鎖）：拍組極巨化招式後計數 −3 已編碼；「僅影響我方場地的效果發揮時減輕受到招式攻擊的傷害」未編碼。",
      "石盤有機率的效果（招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%、頭錘的畏縮 30%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId。石盤「妨害機率提升１」是全招式被動，依官方效果資料編成 ×２（頭錘的畏縮 30% → 60%）。",
      "未編碼：石盤「火屬性防守」「冰屬性防守」「無傷上場時附帶回復」「招式後挺住９」只影響我方 HP、生存或受到的傷害。「中毒無效」「解除妨害狀態」「特防／防禦下降無效」用引擎的 immune／cureFirst／statImmune 表示。",
      "專屬幸運技能：「首次上場時場地招式計量槽加速」為莉拉專用潛能餅乾１（itemId 540000000064，單一技能）；「被攻擊時ＨＰ回復Ｇ９／首次上場時物理／特殊增強Ｇ１／首次上場時拍組招式增強Ｇ３」為塔專用潛能餅乾（itemId 540000000403，PotentialLot 707005 三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
