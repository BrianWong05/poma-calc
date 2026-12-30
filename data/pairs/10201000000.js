/* 神代＆急凍鳥 — 來源：brybry 遊戲資料表（trainerId 10201000000，初登場 v2.72.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10201000000",
    "releaseDate": "2026-08-28",
    "name": "神代＆急凍鳥",
    "short": "神代",
    "mon": "急凍鳥",
    "type": "flying",
    "weak": "rock",
    "role": "support",
    "rarity": 5,
    "category": "bpMaster",
    "exRole": null,
    "tags": [
      "飛行",
      "豐緣",
      "對戰設施的強者",
      "鬥志昂揚",
      "知識豐富"
    ],
    "themeSkills": [
      {"tag": "飛行", "hp": 60},
      {"tag": "豐緣", "hp": 13},
      {"tag": "對戰設施的強者", "hp": 13},
      {"tag": "鬥志昂揚", "hp": 15},
      {"tag": "知識豐富", "hp": 15}
    ],
    "stats": {
      "hp": [
        101,
        180,
        255,
        552,
        616,
        680,
        872
      ],
      "atk": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "def": [
        17,
        48,
        78,
        199,
        223,
        247,
        319
      ],
      "spa": [
        15,
        46,
        76,
        186,
        210,
        234,
        306
      ],
      "spd": [
        20,
        53,
        83,
        204,
        232,
        260,
        344
      ],
      "spe": [
        14,
        51,
        87,
        230,
        258,
        286,
        370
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
        "id": 54,
        "name": "白霧",
        "desc": "讓我方場地變成能力下降防禦狀態。",
        "group": "move",
        "type": "ice",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "statGuardField"
          }
        ]
      },
      {
        "id": 12010,
        "name": "勇氣感應器！",
        "desc": "提高我方全體拍組的攻擊、特攻和擊中要害率３階段。",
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
            "n": 3
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 3
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 127500,
      "name": "勇敢的金字塔法老之飛行光線",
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
        "id": 28021401,
        "name": "飛行領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有飛行標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "飛行",
            "cap": 0.2
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 22010201,
        "name": "妨害機率提升１",
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 2,
        "statusFamily": "interference",
        "notes": "妨害機率提升１：依官方效果資料 22010201，成功率變成 2 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：空氣斬的畏縮 30% → 60%。依「有機率的追加效果」設定。"
      },
      {
        "id": 17077209,
        "name": "訓練家出招後賦予物理／特殊增強(１)Ｇ９",
        "desc": "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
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
        ]
      },
      {
        "id": 11010104,
        "name": "首次危機時ＨＰ回復４",
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。",
        "triggers": [
          {
            "on": "firstPinch",
            "do": [
              {
                "op": "healMaxHp",
                "percent": 40
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1020100000, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1020100001, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1020100002, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1020100003, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1020100004, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1020100005, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1020100006, 1, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1020100007, 2, -3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1020100008, 1, -3, 3, 36, { moveLevel: 1, kind: "power", moveId: 403, value: 4, name: "空氣斬：威力+4" }),
      tile(1020100009, 3, -4, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1020100010, 2, -4, 3, 36, { moveLevel: 1, kind: "power", moveId: 403, value: 4, name: "空氣斬：威力+4" }),
      tile(1020100011, 1, -4, 3, 36, { moveLevel: 2, kind: "power", moveId: 403, value: 4, name: "空氣斬：威力+4" }),
      tile(1020100012, 3, -5, 3, 36, { moveLevel: 1, kind: "accuracy", moveId: 403, value: 5, name: "空氣斬：命中率+5" }),
      tile(1020100013, 2, -5, 4, 48, { moveLevel: 2, kind: "stat", stat: "hp", value: 20, name: "HP+20" }),
      tile(1020100014, 1, -5, 10, 120, {
        moveLevel: 3, moveId: 403, kind: "passive", name: "空氣斬：攻擊時特防下降９",
        effect: {
          triggers: [{ on: "afterAttackHit", moveId: 403, do: [{ op: "stat", who: "hitTargets", stat: "spd", n: -1, chance: 1 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特防１階段。"
      }),
      tile(1020100015, 3, -6, 7, 84, {
        moveLevel: 2, moveId: 403, kind: "passive", name: "空氣斬：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 403, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1020100016, 2, -6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後挺住", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "首次使出拍組招式時，會讓自己變成挺住狀態。"
      }),
      tile(1020100017, -2, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1020100018, -3, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1020100019, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1020100020, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1020100021, -3, 4, 7, 84, {
        moveLevel: 2, moveId: 54, kind: "passive", name: "白霧：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 54, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1020100022, -1, 3, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除妨害狀態", effect: { cureFirst: "interference" }, encoded: true,
        desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1020100023, -2, 4, 5, 60, { moveLevel: 2, kind: "passive", name: "防禦下降無效", effect: { statImmune: ["def"] }, encoded: true, desc: "防禦不會降低。" }),
      tile(1020100024, -3, 5, 7, 84, {
        moveLevel: 3, moveId: 19001, kind: "passive", name: "迷你傷藥Ｇ：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19001, do: [{ op: "restoreUse", moveId: 19001, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1020100025, -1, 4, 10, 120, {
        moveLevel: 3, moveId: 19001, kind: "passive", name: "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１", effect: { notes: "此效果尚未模擬。" },
        encoded: false, desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1020100026, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1020100027, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1020100028, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1020100029, 3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1020100030, 2, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 403, value: 4, name: "空氣斬：威力+4" }),
      tile(1020100031, 1, 3, 7, 84, {
        moveLevel: 2, moveId: 403, kind: "passive", name: "空氣斬：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 403, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1020100032, 3, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 403, value: 4, name: "空氣斬：威力+4" }),
      tile(1020100033, 2, 3, 7, 84, {
        moveLevel: 2, moveId: 12010, kind: "passive", name: "勇氣感應器！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 12010, do: [{ op: "restoreUse", moveId: 12010, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1020100034, 1, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式後ＨＰ中回復Ｇ１",
        effect: { triggers: [{ on: "afterSync", do: [{ op: "healMaxHp", who: "allies", percent: 20 }] }] },
        encoded: true, desc: "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      }),
      tile(1020100035, 3, 3, 9, 108, {
        moveLevel: 2, moveId: 12010, kind: "passive", name: "勇氣感應器！：招式後附帶回復９", effect: { notes: "此效果尚未模擬。" },
        encoded: false, desc: "招式成功時，會讓自己變成附帶回復狀態。"
      }),
      tile(1020100036, 2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後物理／特殊增強Ｇ１",
        effect: {
          triggers: [
            {
              on: "afterSync", first: true,
              do: [{ op: "upNext", n: 1, cat: "phys", who: "allies" }, { op: "upNext", n: 1, cat: "spec", who: "allies" }]
            }
          ]
        },
        encoded: true,
        desc: "首次使出拍組招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      }),
      tile(1020100037, -2, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1020100038, -1, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1020100039, -3, 0, 5, 60, { moveLevel: 1, kind: "passive", name: "特防下降無效", effect: { statImmune: ["spd"] }, encoded: true, desc: "特防不會降低。" }),
      tile(1020100040, -2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1020100041, -1, -2, 7, 84, {
        moveLevel: 2, moveId: 54, kind: "passive", name: "白霧：招式後招式次數回復２",
        effect: {
          triggers: [{ on: "afterMove", requireHit: true, moveId: 54, do: [{ op: "restoreUse", moveId: 54, n: 1, chance: 0.3 }] }]
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1020100042, -3, -1, 4, 48, { moveLevel: 2, kind: "stat", stat: "spd", value: 10, name: "特防+10" }),
      tile(1020100043, -2, -2, 7, 84, {
        moveLevel: 2, moveId: 54, kind: "passive", name: "白霧：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 54, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1020100044, -1, -3, 10, 120, {
        moveLevel: 3, moveId: 54, kind: "passive", name: "白霧：寶可夢首次使出變化招式時特防提升Ｇ２",
        effect: {
          triggers: [
            {
              on: "afterMove", cat: "status", firstForTrigger: true, moveId: 54,
              do: [{ op: "stat", who: "allies", stat: "spd", n: 2, chance: 1 }]
            }
          ]
        },
        encoded: true, desc: "在寶可夢首次使出變化招式時，會提高我方全體拍組的特防２階段。"
      }),
      tile(1020100045, -3, -2, 10, 120, {
        moveLevel: 3, moveId: 54, kind: "passive", name: "白霧：寶可夢首次使出變化招式時防禦提升Ｇ２",
        effect: {
          triggers: [
            {
              on: "afterMove", cat: "status", firstForTrigger: true, moveId: 54,
              do: [{ op: "stat", who: "allies", stat: "def", n: 2, chance: 1 }]
            }
          ]
        },
        encoded: true, desc: "在寶可夢首次使出變化招式時，會提高我方全體拍組的防禦２階段。"
      }),
      tile(1020100046, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 127500, value: 25, name: "勇敢的金字塔法老之飛行光線：威力+25" }),
      tile(1020100047, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 127500, value: 25, name: "勇敢的金字塔法老之飛行光線：威力+25" })
    ],
    "luckyExclusive": [],
    "notes": [
      "道館模擬使用預設招式時間。",
      "白霧的「能力下降防禦狀態」以 statGuardField 表示：只擋對手造成的降低，不擋自己招式造成的（照本傳的白霧，是推測），持續時間和其他場地效果相同。",
      "「在訓練家使出招式時」依自己的訓練家招式（afterTrainer）解讀，和同名被動技能的既有拍組一致。",
      "附帶回復、ＨＰ回復量增加、挺住等不影響輸出的效果未模擬；石盤保留原始說明。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
