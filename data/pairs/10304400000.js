/* 青木（度假服）＆纏紅鶴 — 來源：brybry 遊戲資料表（trainerId 10304400000，2026-12-14 取得，首次推出 2025-06-11）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10304400000",
    "releaseDate": "2025-06-11",
    "name": "青木（度假服）＆纏紅鶴",
    "short": "青木（度假服）",
    "mon": "纏紅鶴",
    "type": "flying",
    "weak": "psychic",
    "role": "support",
    "rarity": 5,
    "category": "special",
    "exRole": "field",
    "tags": [
      "飛行",
      "帕底亞",
      "道館館主",
      "特別服裝",
      "四天王"
    ],
    "themeSkills": [
      {"tag": "飛行", "hp": 60},
      {"tag": "帕底亞", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "特別服裝", "hp": 15},
      {"tag": "四天王", "hp": 13}
    ],
    "stats": {
      "hp": [
        101,
        178,
        250,
        536,
        600,
        664,
        856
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
        57,
        96,
        250,
        282,
        314,
        410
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
        57,
        96,
        239,
        271,
        303,
        399
      ],
      "spe": [
        18,
        60,
        99,
        253,
        285,
        317,
        413
      ]
    },
    "moves": [
      {
        "id": 403,
        "name": "空氣斬",
        "desc": "有３０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "flying",
        "cat": "spec",
        "power": 45,
        "acc": 95,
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
        "id": 6128,
        "name": "夏日晴空羽毛舞",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時招式必定會命中。降低對手全體拍組的攻擊和特攻２階段。將領域變成藍天領域。（藍天領域會提高飛行屬性的攻擊的威力。）提高我方全體拍組的閃避率２階段。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "group": "buddy",
        "type": "flying",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "lockedUntilOwnMove": true,
        "onUse": [
          {
            "op": "stat",
            "who": "opps",
            "stat": "atk",
            "n": -2
          },
          {
            "op": "stat",
            "who": "opps",
            "stat": "spa",
            "n": -2
          },
          {
            "op": "zone",
            "type": "flying"
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "eva",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 2
          }
        ],
        "notes": "藍天領域（提高飛行屬性的攻擊的威力）以 zone flying 表示。開放條件「自己使出１次招式時」以 lockedUntilOwnMove 表示；招式必定會命中（引擎本來就當作命中）。變化招式的效果放在 onUse。"
      },
      {
        "id": 13044,
        "name": "味道很夠對吧",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的防禦和特防４階段。提高我方全體拍組的命中率１階段。",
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
            "op": "syncCd",
            "n": -1
          },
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
            "op": "stat",
            "who": "allies",
            "stat": "acc",
            "n": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 119400,
      "name": "滋味獨特強烈之飛行光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "flying",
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
        "id": 17083409,
        "name": "我方能力↑時賦予拍組招式增強(１)9",
        "desc": "當我方的某項能力提高時，會提高該我方拍組的下次拍組招式威力增強１階段。",
        "triggers": [
          {
            "on": "allyStatUp",
            "do": [
              {
                "op": "upNext",
                "cat": "sync",
                "who": "actingAlly",
                "n": 1
              }
            ]
          }
        ],
        "notes": "allyStatUp：我方某對拍組的攻擊、防禦、特攻、特防、速度、命中率、閃避率真的提高時（擊中要害率不算，已到上限沒有變化也不算），提高那對拍組（actingAlly）的下次拍組招式威力增強１階段。每個效果各算一次：「味道很夠對吧」提高防禦、特防、命中率是 3 個效果，每對拍組 +3；「負值轉為正值」一次轉好幾項只算一次；同時提高好幾對拍組就每對各一次。一招提高好幾項能力在遊戲裡算幾次未驗證（PasioNavi 沒有這個被動）。"
      },
      {
        "id": 11015302,
        "name": "首次被拍組招式攻擊時ＨＰ回復Ｇ2",
        "desc": "首次受到拍組招式攻擊時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "triggers": [
          {
            "on": "hitBySync",
            "firstForTrigger": true,
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 20
              }
            ]
          }
        ]
      },
      {
        "id": 17083509,
        "name": "被拍組招式攻擊時賦予物理／特殊增強(１)Ｇ9",
        "desc": "受到拍組招式攻擊時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "hitBySync",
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
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1800102208, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800102209, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800102210, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800102211, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800102212, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800102213, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800102214, 1, -2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800102215, 2, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800102216, 1, -3, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800102217, 3, -4, 3, 36, { name: "空氣斬：威力+4", kind: "power", moveId: 403, value: 4 }),
      tile(1800102218, 2, -4, 3, 36, { name: "空氣斬：威力+4", kind: "power", moveId: 403, value: 4 }),
      tile(1800102219, 1, -4, 3, 36, { name: "空氣斬：威力+4", moveLevel: 2, kind: "power", moveId: 403, value: 4 }),
      tile(1800102220, 3, -5, 3, 36, { name: "空氣斬：命中率+5", kind: "accuracy", moveId: 403, value: 5 }),
      tile(1800102221, 2, -5, 7, 84, {
        name: "空氣斬：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 403,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 403, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800102222, 1, -5, 10, 120, {
        name: "空氣斬：妨害機率提升１", moveLevel: 3, kind: "passive", moveId: 403,
        effect: {
          id: 22010201, statusChanceMultiplier: 2, statusFamily: "interference",
          notes: "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍（空氣斬的畏縮 30% 變 60%）。"
        },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1800102223, 3, -6, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive",
        effect: { id: 17030501, cureFirst: "abnormal", notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1800102224, 2, -6, 10, 120, {
        name: "空氣斬：攻擊時攻擊特攻提升Ｇ9", moveLevel: 3, kind: "passive", moveId: 403,
        effect: {
          id: 18110609,
          triggers: [
            {
              on: "afterAttackHit", moveId: 403,
              do: [{ op: "stat", who: "allies", stat: "atk", n: 1 }, { op: "stat", who: "allies", stat: "spa", n: 1 }]
            }
          ]
        },
        encoded: true, desc: "使出招式攻擊成功時，會提高我方全體拍組的攻擊和特攻１階段。"
      }),
      tile(1800102225, -2, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800102226, -3, 3, 5, 60, { name: "畏縮無效", kind: "passive", effect: { id: 17010801, immune: ["flinch"] }, encoded: true, desc: "不會陷入畏縮狀態。" }),
      tile(1800102227, -1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800102228, -2, 3, 3, 36, { name: "空氣斬：威力+4", kind: "power", moveId: 403, value: 4 }),
      tile(1800102229, -3, 4, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1800102230, -1, 3, 3, 36, { name: "空氣斬：威力+4", moveLevel: 2, kind: "power", moveId: 403, value: 4 }),
      tile(1800102231, -2, 4, 7, 84, {
        name: "味道很夠對吧：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 13044,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 13044, do: [{ op: "restoreUse", moveId: 13044, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800102232, -3, 5, 10, 120, {
        name: "味道很夠對吧：訓練家出招後計數加速9", moveLevel: 3, kind: "passive", moveId: 13044,
        effect: {
          id: 15013209, triggers: [{ on: "afterTrainer", moveId: 13044, do: [{ op: "syncCd", n: -1 }] }],
          notes: "味道很夠對吧是訓練家招式，只會觸發 afterTrainer。"
        },
        encoded: true, desc: "在訓練家使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1800102233, -1, 4, 10, 120, {
        name: "首次被拍組招式攻擊時ＨＰ回復Ｇ1", moveLevel: 3, kind: "passive",
        effect: {
          id: 11015301,
          triggers: [{ on: "hitBySync", firstForTrigger: true, do: [{ op: "healMaxHp", who: "allies", percent: 10 }] }]
        },
        encoded: true, desc: "首次受到拍組招式攻擊時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的１０％。"
      }),
      tile(1800102234, 1, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800102235, 2, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800102236, 1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800102237, 3, 1, 5, 60, { name: "束縛無效", kind: "passive", effect: { id: 17010901, immune: ["trap"] }, encoded: true, desc: "不會陷入束縛狀態。" }),
      tile(1800102238, 2, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800102239, 1, 3, 10, 120, {
        name: "首次上場時場地招式計量槽加速", moveLevel: 2, kind: "passive",
        effect: { id: 12010801, triggers: [{ on: "battleStart", do: [{ op: "gaugeAccelField" }] }] }, encoded: true,
        desc: "首次上場時，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1800102240, 3, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800102241, 2, 3, 7, 84, {
        name: "傷藥：招式後招式次數回復2", moveLevel: 2, kind: "passive", moveId: 19000,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800102242, 1, 4, 10, 120, {
        name: "傷藥：ＨＰ回復招式回復量增加1", moveLevel: 3, kind: "passive", moveId: 19000,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1800102243, 3, 3, 10, 120, {
        name: "傷藥：ＨＰ回復招式回復量增加1", moveLevel: 2, kind: "passive", moveId: 19000,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1800102244, 2, 4, 7, 84, {
        name: "傷藥：招式後招式次數回復2", moveLevel: 3, kind: "passive", moveId: 19000,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800102245, -2, 0, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800102246, -1, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800102247, -3, 0, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800102248, -2, -1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800102249, -1, -2, 9, 108, {
        name: "藍天領域時ＨＰ回復1", moveLevel: 2, kind: "passive",
        effect: { id: 11014901, notes: "藍天領域時每次行動後回復自己的 HP：不影響輸出，未模擬。" }, encoded: false,
        desc: "當領域為藍天領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1800102250, -3, -1, 9, 108, {
        name: "藍天領域時攻擊招式威力↓2", moveLevel: 2, kind: "passive",
        effect: { id: 13021102, notes: "藍天領域時減輕受到招式攻擊時的傷害：只影響我方受傷，不影響輸出，未模擬（石盤名稱寫「攻擊招式威力↓２」，說明是減傷）。" }, encoded: false,
        desc: "當領域為藍天領域時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1800102251, -2, -2, 9, 108, {
        name: "夏日晴空羽毛舞：招式後招式計量槽增加9", moveLevel: 2, kind: "passive", moveId: 6128,
        effect: { id: 12020109, triggers: [{ on: "afterMove", requireHit: true, moveId: 6128, do: [{ op: "gauge", n: 1 }] }] },
        encoded: true, desc: "招式成功時，會幫自己增加１條招式計量槽。"
      }),
      tile(1800102252, -1, -3, 10, 120, {
        name: "藍天領域時間延長3", moveLevel: 3, kind: "passive",
        effect: { id: 19027003, extends: [{ field: "zone", key: "flying", sec: 30 }], notes: "延長３ = 階級 3 × 10 秒。" },
        encoded: true, desc: "領域變成藍天領域的瞬間在場上時，會延長藍天領域的持續時間。"
      }),
      tile(1800102253, -3, -2, 10, 120, {
        name: "首次拍組招式後同步招式回復1", moveLevel: 3, kind: "passive", effect: { id: 13061101, restoreFirstBuddy: true },
        encoded: true, desc: "首次使出拍組招式時，會幫自己的同步招式的使用次數回復１次。"
      }),
      tile(1800102254, 0, -3, 5, 60, { name: "滋味獨特強烈之飛行光線：威力+25", moveLevel: 3, kind: "power", moveId: 119400, value: 25 }),
      tile(1800102255, 0, 3, 5, 60, { name: "滋味獨特強烈之飛行光線：威力+25", moveLevel: 3, kind: "power", moveId: 119400, value: 25 })
    ],
    "luckyExclusive": [
      {
        "id": 12020409,
        "name": "被攻擊時招式計量槽增加9",
        "desc": "受到招式攻擊時，會幫自己增加１條招式計量槽。",
        "key": "ex12020409",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "gauge",
                "n": 1
              }
            ]
          }
        ],
        "notes": "專屬幸運餅乾（itemId 540000000123，PotentialLot 60139，只有這一個技能）。"
      },
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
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
        "notes": "專屬幸運餅乾（itemId 540000000560，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
      },
      {
        "id": 17087201,
        "name": "首次上場時物理／特殊增強Ｇ1",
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
        "notes": "專屬幸運餅乾（三選一之一）。"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ3",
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
        "notes": "專屬幸運餅乾（三選一之一）。"
      }
    ],
    "notes": [
      "分類：Trainer exclusivity 4（特別服裝，scoutMethod 1），category special。體系以 PoMaTools 為準：role 2（support），exRole 5（field）；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。",
      "單一形態，沒有超級進化、極巨化、太晶化或超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），saPassive 為 null、max 為 null。",
      "傷藥（回復約 40% HP）是 Pokémon 招式、u3 = 2、不消耗計量槽，所以歸為道具類招式（group item，只會觸發 afterTrainer）；回復量用 healMaxHp 表示。",
      "夏日晴空羽毛舞是變化招式，效果放在 onUse：降低對手全體攻擊和特攻２階段、領域變成藍天領域（zone flying，提高飛行屬性攻擊的威力）、我方全體閃避率＋２、我方全體下次物理和特殊招式威力增強各＋２。開放條件「自己使出１次招式時」以 lockedUntilOwnMove 表示，次數 2。",
      "「我方能力↑時賦予拍組招式增強」以 allyStatUp 觸發編碼，每個能力提高效果各算一次（見被動 notes）。",
      "空氣斬的畏縮 30%、石盤「妨害機率提升１」（畏縮機率 ×2，依官方效果資料）、「招式後招式計量槽增加３」（40%）、「招式後招式次數回復２」（30%）都屬於有機率的追加效果，依進階設定「有機率的追加效果」處理（預設當作沒發生）。",
      "石盤未編碼：「藍天領域時ＨＰ回復１」「ＨＰ回復招式回復量增加１」「藍天領域時攻擊招式威力↓２」都只影響我方 HP 或受到的傷害；「畏縮無效」「束縛無效」以 immune 表示。",
      "石盤「首次拍組招式後同步招式回復１」以 restoreFirstBuddy 表示：首次使出拍組招式時夏日晴空羽毛舞的使用次數回復 1。",
      "拍組招式「滋味獨特強烈之飛行光線」沒有追加效果。",
      "專屬幸運技能：「被攻擊時招式計量槽增加９」（PotentialItem 540000000123，PotentialLot 60139）；「被攻擊時ＨＰ回復Ｇ９」「首次上場時物理／特殊增強Ｇ１」「首次上場時拍組招式增強Ｇ３」（PotentialItem 540000000560，三選一，PotentialLot 707005）。",
      "體系／EX 體系／稀有度／格子配置依 PoMaTools（sync_meta_list 與 pairs/10304400000.json）核對：體系 support、EX 體系 field、★5、格子 48 格。首次推出日期核對 PoMaTools 的 _startDate（1749621600000 = 2025-06-11T06:00:00Z）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
