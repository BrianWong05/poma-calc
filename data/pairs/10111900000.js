/* 阿爾套裝阿渡＆快龍 — 來源：brybry 遊戲資料表（trainerId 10111900000，初登場 v2.48.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10111900000",
    "releaseDate": "2024-09-01",
    "name": "阿爾套裝阿渡＆快龍",
    "short": "阿爾套裝阿渡",
    "mon": "快龍",
    "type": "dragon",
    "weak": "ice",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "tech",
    "tags": [
      "龍",
      "關都",
      "冠軍",
      "阿爾套裝",
      "披風"
    ],
    "themeSkills": [
      {
        "tag": "龍",
        "hp": 24,
        "atk": 24,
        "type": "dragon"
      },
      {
        "tag": "關都",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "冠軍",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "阿爾套裝",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "披風",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        101,
        179,
        254,
        551,
        615,
        679,
        871
      ],
      "atk": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        9,
        35,
        59,
        158,
        178,
        198,
        258
      ],
      "spa": [
        13,
        57,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        9,
        35,
        59,
        158,
        178,
        198,
        258
      ],
      "spe": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ]
    },
    "moves": [
      {
        "id": 63,
        "name": "破壞光線",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "dragon",
        "cat": "spec",
        "power": 223,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "notes": "屬性、計量槽和必中照被動「披著披風的龍之使者」改寫。"
      },
      {
        "id": 416,
        "name": "終極衝擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "dragon",
        "cat": "phys",
        "power": 223,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "notes": "屬性、計量槽和必中照被動「披著披風的龍之使者」改寫。"
      },
      {
        "id": 6078,
        "name": "破壞光線・轟天",
        "desc": "【開放條件】我方的寶可夢使出３次招式時【封印條件】無攻擊必定會命中。對手的防禦和特防降低得越多，威力就越大。",
        "group": "buddy",
        "type": "dragon",
        "cat": "spec",
        "power": 300,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "opp1",
        "requires": {
          "k": "teamMoves",
          "n": 3
        },
        "requiresLabel": "我方寶可夢要先使出三次招式",
        "targetDropBonus": { "perStage": 0.2, "cap": 2.4 },
        "notes": "屬性和計量槽照被動「披著披風的龍之使者」改寫。Pasionavi 需手動輸入倍率。依 PoMaTools 招式 6078，防禦和特防降幅每階 +20%，合計 12 階時為 ×3.4。",
        "powerByTargetDrops": [
          "def",
          "spd"
        ]
      },
      {
        "id": 11118,
        "name": "全力對決吧！",
        "desc": "提高自己的攻擊和特攻６階段。提高自己的擊中要害率３階段。讓自己變成附帶回復狀態。讓自己變成挺住狀態。受到自己所剩ＨＰ的２０％的傷害。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 6,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3,
            "chance": 1
          },
          {
            "op": "loseCurrentHp",
            "percent": 20
          }
        ]
      }
    ],
    "sync": {
      "id": 107000,
      "name": "雲蒸龍變的神招之逆鱗",
      "desc": "對手的特防降低得越多，威力就越大。",
      "group": "sync",
      "type": "dragon",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerByTargetDrops": [
        "spd"
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 29010201,
        "name": "龍之神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有龍標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "龍",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 29020201,
        "name": "龍之制裁",
        "desc": "首次上場時，會提高我方全體拍組的龍屬性抵抗１階段。首次上場時，會降低對手全體拍組的龍屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "dragon",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "提高我方的屬性抵抗：不計算我方受到的傷害。"
      },
      {
        "id": 99018401,
        "name": "你要夾著尾巴逃回家去了！",
        "desc": "使出物理招式攻擊成功時，會降低對手的防禦６階段。使出特殊招式攻擊成功時，會降低對手的特防６階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "cat": "phys",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "def",
                "n": -6
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "cat": "spec",
            "do": [
              {
                "op": "stat",
                "who": "hitTargets",
                "stat": "spd",
                "n": -6
              }
            ]
          }
        ]
      },
      {
        "id": 99018501,
        "name": "披著披風的龍之使者",
        "desc": "一般屬性的招式會變成龍屬性。使出寶可夢招式時，會減少使用２條招式計量槽。招式必定會命中。",
        "notes": "龍屬性轉換、減少計量槽消耗及必中已反映於招式。"
      },
      {
        "id": 99018601,
        "name": "歷盡千辛萬苦",
        "desc": "在ＨＰ全滿時，會減輕受到招式或拍組招式攻擊時的傷害。使出招式攻擊成功時，會回復自己的ＨＰ。",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。回復ＨＰ：說明沒有寫回復多少。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1011190000, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1011190001, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1011190002, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1011190003, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1011190004, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1011190005, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1011190006, 0, -2, 0, 5, { moveLevel: 2, kind: "stat", stat: "atk", value: 20, name: "攻擊+20" }),
      tile(1011190007, 0, -3, 0, 5, { moveLevel: 3, kind: "power", moveId: 107000, value: 50, name: "雲蒸龍變的神招之逆鱗：威力+50" }),
      tile(1011190008, 0, -4, 0, 5, {
        moveLevel: 4, kind: "passive", name: "依對手防禦降幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "def", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1], target: "enemy" }] },
        encoded: true, desc: "對手的防禦降低得越多，自己的拍組招式的威力就提高得越多。"
      }),
      tile(1011190009, 0, -5, 0, 5, {
        moveLevel: 5, kind: "passive", name: "對手首次中拍組招式後龍屬性抵抗↓１",
        effect: { triggers: [{ on: "afterSync", first: true, do: [{ op: "rebuff", who: "hitTargets", type: "dragon", n: -1 }] }] },
        encoded: true, desc: "首次使出以對手為對象的拍組招式成功時，會降低對手的龍屬性抵抗１階段。"
      }),
      tile(1011190010, 1, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1011190011, 2, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 63, value: 2, name: "破壞光線：威力+2" }),
      tile(1011190012, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1011190013, 2, -3, 3, 36, { moveLevel: 1, kind: "power", moveId: 63, value: 2, name: "破壞光線：威力+2" }),
      tile(1011190014, 3, -3, 3, 36, { moveLevel: 1, kind: "power", moveId: 63, value: 2, name: "破壞光線：威力+2" }),
      tile(1011190015, 2, -4, 7, 84, {
        moveLevel: 2, moveId: 63, kind: "passive", name: "破壞光線：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 63, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1011190016, 3, -4, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除妨害狀態", effect: { cureFirst: "interference" }, encoded: true,
        desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1011190017, 3, -5, 5, 60, { moveLevel: 2, kind: "power", moveId: 107000, value: 25, name: "雲蒸龍變的神招之逆鱗：威力+25" }),
      tile(1011190018, 1, -4, 7, 84, { moveLevel: 3, kind: "stat", stat: "spa", value: 20, name: "特攻+20" }),
      tile(1011190019, 2, -5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊時賦予畏縮＆麻痺２",
        effect: {
          triggers: [
            {
              on: "afterAttackHit",
              do: [
                { op: "status", who: "hitTargets", kind: "flinch", chance: 0.3 },
                { op: "status", who: "hitTargets", kind: "paralysis", chance: 0.3 }
              ]
            }
          ]
        },
        encoded: true,
        desc: "使出招式攻擊成功時，有３０％的機率會讓對手陷入畏縮狀態。使出招式攻擊成功時，有３０％的機率會讓對手陷入麻痺狀態。"
      }),
      tile(1011190020, -2, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1011190021, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1011190022, -2, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 416, value: 2, name: "終極衝擊：威力+2" }),
      tile(1011190023, -1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 416, value: 2, name: "終極衝擊：威力+2" }),
      tile(1011190024, -1, 4, 5, 60, { moveLevel: 1, kind: "passive", name: "麻痺無效", effect: { immune: ["paralysis"] }, encoded: true, desc: "不會陷入麻痺狀態。" }),
      tile(1011190025, -3, 3, 2, 24, { moveLevel: 2, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1011190026, -3, 4, 10, 120, {
        moveLevel: 2, kind: "passive", name: "首次拍組招式後下次效果絕佳威力提升",
        effect: { triggers: [{ on: "afterSync", first: true, do: [{ op: "seNext", who: "self" }] }] }, encoded: true,
        desc: "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      }),
      tile(1011190027, -2, 4, 7, 84, {
        moveLevel: 2, moveId: 11118, kind: "passive", name: "全力對決吧！：招式後招式計量槽２↑９",
        effect: { triggers: [{ on: "afterTrainer", moveId: 11118, do: [{ op: "gauge", n: 2, chance: 1 }] }] },
        encoded: true, desc: "招式成功時，會幫自己增加２條招式計量槽。"
      }),
      tile(1011190028, -3, 5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式後ＨＰ中回復２",
        effect: { triggers: [{ on: "afterSync", do: [{ op: "healMaxHp", percent: 40 }] }] }, encoded: true,
        desc: "使出拍組招式後，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      }),
      tile(1011190029, -2, 5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "寶可夢招式及拍組招式擊中要害化", effect: { alwaysCritScope: "moveAndSync" },
        encoded: true, desc: "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。"
      }),
      tile(1011190030, 2, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1011190031, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1011190032, 2, 1, 3, 36, { moveLevel: 1, kind: "power", moveId: 63, value: 2, name: "破壞光線：威力+2" }),
      tile(1011190033, 1, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 63, value: 2, name: "破壞光線：威力+2" }),
      tile(1011190034, 1, 3, 5, 60, { moveLevel: 1, kind: "passive", name: "畏縮無效", effect: { immune: ["flinch"] }, encoded: true, desc: "不會陷入畏縮狀態。" }),
      tile(1011190035, 3, 0, 2, 24, { moveLevel: 2, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1011190036, 3, 1, 10, 120, {
        moveLevel: 2, kind: "passive", name: "首次拍組招式後場地招式計量槽加速",
        effect: { triggers: [{ on: "afterSync", first: true, do: [{ op: "gaugeAccelField" }] }] }, encoded: true,
        desc: "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1011190037, 2, 2, 7, 84, {
        moveLevel: 2, moveId: 11118, kind: "passive", name: "全力對決吧！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 11118, do: [{ op: "restoreUse", moveId: 11118, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1011190038, 3, 2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依對手防禦降幅威力↑",
        effect: { power: [{ scope: "move", stat: "def", perStage: 0.05, cap: 0.3, target: "enemy" }] }, encoded: true,
        desc: "對手的防禦降低得越多，自己的招式的威力就提高得越多。"
      }),
      tile(1011190039, 2, 3, 10, 120, {
        moveLevel: 3, moveId: 11118, kind: "passive", name: "全力對決吧！：招式後賦予物理／特殊增強(１)９",
        effect: {
          triggers: [
            {
              on: "afterTrainer", moveId: 11118,
              do: [{ op: "upNext", n: 1, cat: "phys", who: "self" }, { op: "upNext", n: 1, cat: "spec", who: "self" }]
            }
          ]
        },
        encoded: true,
        desc: "招式成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      }),
      tile(1011190040, -2, 0, 3, 36, { moveLevel: 1, kind: "power", moveId: 416, value: 2, name: "終極衝擊：威力+2" }),
      tile(1011190041, -1, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1011190042, -3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1011190043, -3, 0, 3, 36, { moveLevel: 1, kind: "power", moveId: 416, value: 2, name: "終極衝擊：威力+2" }),
      tile(1011190044, -2, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 416, value: 2, name: "終極衝擊：威力+2" }),
      tile(1011190045, -3, -1, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除異常狀態", effect: { cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1011190046, -2, -2, 7, 84, {
        moveLevel: 2, moveId: 416, kind: "passive", name: "終極衝擊：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 416, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1011190047, -3, -2, 5, 60, { moveLevel: 2, kind: "power", moveId: 107000, value: 25, name: "雲蒸龍變的神招之逆鱗：威力+25" }),
      tile(1011190048, -1, -3, 10, 120, { moveLevel: 3, kind: "passive", name: "擊中要害無效", effect: { notes: "此效果尚未模擬。" }, encoded: false, desc: "對手的攻擊不會擊中要害。" }),
      tile(1011190049, -2, -3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式後賦予物理／特殊增強(２)９",
        effect: {
          triggers: [
            {
              on: "afterSync",
              do: [{ op: "upNext", n: 2, cat: "phys", who: "self" }, { op: "upNext", n: 2, cat: "spec", who: "self" }]
            }
          ]
        },
        encoded: true,
        desc: "使出拍組招式後，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。"
      }),
      tile(1011190050, 3, -1, 5, 60, { moveLevel: 3, kind: "power", moveId: 107000, value: 25, name: "雲蒸龍變的神招之逆鱗：威力+25" }),
      tile(1011190051, -3, 2, 5, 60, { moveLevel: 3, kind: "power", moveId: 107000, value: 25, name: "雲蒸龍變的神招之逆鱗：威力+25" })
    ],
    "luckyExclusive": [
      {
        "id": 17049501,
        "name": "上場時下次傷害防禦",
        "desc": "上場時，會讓自己變成下次傷害防禦狀態。",
        "notCounted": "下次傷害防禦狀態：不計算我方受到的傷害。",
        "key": "arcLucky17049501"
      },
      {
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
                "n": 1,
                "chance": 1
              }
            ]
          }
        ],
        "key": "arcLucky12020109"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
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
      "精確 HP、受傷減輕及部分隨機效果尚未模擬；石盤已保留未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "破壞光線・轟天依 PoMaTools 計算雙防降幅，拍組招式的特防降幅倍率仍為估值。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
