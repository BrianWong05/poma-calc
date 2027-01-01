/* 美極套裝坂木＆尼多王 — 來源：brybry 遊戲資料表（trainerId 10140100000，2026-12-14 取得，首次推出 2022-05-19）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10140100000",
    "releaseDate": "2022-05-19",
    "name": "美極套裝坂木＆尼多王",
    "short": "美極套裝坂木",
    "mon": "尼多王",
    "type": "ground",
    "weak": "psychic",
    "role": "strikeP",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "support",
    "tags": [
      "地面",
      "城都",
      "邪惡組織",
      "美極套裝"
    ],
    "themeSkills": [
      {"tag": "地面", "type": "ground", "atk": 30},
      {"tag": "城都", "atk": 8},
      {"tag": "邪惡組織", "atk": 8},
      {"tag": "美極套裝", "atk": 9}
    ],
    "stats": {
      "hp": [
        97,
        169,
        238,
        513,
        573,
        633,
        813
      ],
      "atk": [
        14,
        63,
        108,
        295,
        335,
        375,
        495
      ],
      "def": [
        11,
        28,
        43,
        109,
        121,
        133,
        169
      ],
      "spa": [
        10,
        39,
        66,
        176,
        200,
        224,
        296
      ],
      "spd": [
        11,
        28,
        43,
        109,
        121,
        133,
        169
      ],
      "spe": [
        13,
        52,
        88,
        231,
        263,
        295,
        391
      ]
    },
    "moves": [
      {
        "id": 25,
        "name": "百萬噸重踢",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "ground",
        "cat": "phys",
        "power": 167,
        "acc": 75,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "被動「坂木的本領」讓一般屬性的招式變成地面屬性（引擎沒有屬性替換機制；固定生效，所以直接把遊戲資料表是一般屬性的百萬噸重踢編成地面屬性，才吃得到大地領域、沙暴與地面屬性弱點）。"
      },
      {
        "id": 231,
        "name": "鐵尾",
        "desc": "有３０％的機率會降低對手的防禦１階段。",
        "group": "move",
        "type": "steel",
        "cat": "phys",
        "power": 132,
        "acc": 75,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -1,
            "chance": 0.3
          }
        ]
      },
      {
        "id": 398,
        "name": "毒擊",
        "desc": "有３０％的機率會讓對手陷入中毒狀態。",
        "group": "move",
        "type": "poison",
        "cat": "phys",
        "power": 92,
        "acc": 100,
        "gauge": 3,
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
        "id": 11401,
        "name": "等著痛不欲生吧",
        "desc": "提高自己的攻擊６階段。讓自己變成下次必中要害狀態。讓自己變成下次效果絕佳威力提升狀態。",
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
            "n": 6
          },
          {
            "op": "critNext",
            "who": "self"
          },
          {
            "op": "seNext",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 90000,
      "name": "野心不滅之地面衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ground",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7011,
      "name": "極巨大地",
      "desc": "提高我方全體拍組的特防２階段。",
      "group": "max",
      "type": "ground",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "stat",
          "who": "allies",
          "stat": "spd",
          "n": 2
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「極巨大地」（地面、物理，7011，提高我方全體特防２階段）、moveDynamax2Id 是「極巨鋼鐵」（鋼、物理，7019，提高我方全體防禦２階段）、moveDynamax3Id 是「極巨酸毒」（毒、物理，7009，提高我方全體特攻２階段），威力同為 400。max 取第 1 招位置、和拍組同屬性的極巨大地，其他兩招在 otherMax；石盤「極巨鋼鐵／極巨酸毒：威力+100」套用在各自的招式上。"
    },
    "otherMax": [
      {
        "id": 7019,
        "name": "極巨鋼鐵",
        "desc": "提高我方全體拍組的防禦２階段。",
        "group": "max",
        "type": "steel",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          }
        ]
      },
      {
        "id": 7009,
        "name": "極巨酸毒",
        "desc": "提高我方全體拍組的特攻２階段。",
        "group": "max",
        "type": "poison",
        "cat": "phys",
        "power": 400,
        "acc": 0,
        "gauge": 0,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          }
        ]
      }
    ],
    "passives": [
      {
        "id": 99011001,
        "name": "坂木的本領",
        "desc": "一般屬性的招式會變成地面屬性。招式必定會命中。",
        "sureHit": true,
        "notes": "一般屬性的招式變成地面屬性：已直接編在百萬噸重踢的屬性上（引擎沒有屬性替換機制）。招式必定會命中以 sureHit 編碼。"
      },
      {
        "id": 16014605,
        "name": "拍組極巨化招式效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該拍組極巨化招式的威力。",
        "power": [
          {
            "scope": "max",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "等級 5 → 拍組極巨化招式效果絕佳時威力 +50%（官方效果資料 16014605）。"
      },
      {
        "id": 13014505,
        "name": "計量槽消耗增加威力提升５",
        "desc": "使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力。",
        "gaugeCostDown": -1,
        "powerMultiplier": {
          "value": 1.5
        },
        "notes": "「使出攻擊招式時，會多使用１條招式計量槽，並提高招式的威力」：多用的計量槽以 gaugeCostDown: −1 表示（只算攻擊招式）。威力依官方效果資料（PassiveSkillExtra 的 moveOverrideParams，150）以 powerMultiplier 表示：招式本身的威力 ×1.5（寶可夢招式和同步招式），石盤的「威力+N」之後才加。"
      }
    ],
    "saPassive": {
      "id": 32016901,
      "name": "神秘道館館主的真實身分",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。當使出「極巨大地」後，會將領域變成大地領域。（大地領域會提高地面屬性的攻擊的威力。）",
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
        },
        {
          "on": "afterMax",
          "moveId": 7011,
          "do": [
            {
              "op": "zone",
              "type": "ground",
              "ex": false
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、15010301 首次拍組招式後計數加速１、19052901 極巨大地後變成大地領域（afterMax + moveId 7011；大地領域提高地面屬性攻擊的威力，一般領域時間）。"
    },
    "grid": [
      tile(1014010000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1014010001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1014010002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1014010003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1014010004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1014010005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1014010006, 1, -2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1014010007, 2, -3, 5, 60, {
        name: "中毒無效", kind: "passive",
        effect: { id: 17010101, immune: ["poison", "toxic"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true,
        desc: "不會陷入中毒狀態和劇毒狀態。"
      }),
      tile(1014010008, 3, -4, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1014010009, 1, -3, 4, 48, { name: "百萬噸重踢：威力+3", kind: "power", moveId: 25, value: 3 }),
      tile(1014010010, 2, -4, 4, 48, { name: "百萬噸重踢：威力+3", kind: "power", moveId: 25, value: 3 }),
      tile(1014010011, 3, -5, 4, 48, { name: "百萬噸重踢：威力+3", kind: "power", moveId: 25, value: 3 }),
      tile(1014010012, 1, -4, 10, 120, {
        name: "效果絕佳時威力提升2", moveLevel: 2, kind: "passive",
        effect: {
          id: 13010402, power: [{ scope: "move", value: 0.2, cond: "superEffective" }],
          notes: "等級 2 → +20%（官方效果資料 13010402）。"
        },
        encoded: true, desc: "當效果絕佳時，會提高該招式的威力。"
      }),
      tile(1014010013, 2, -5, 7, 84, {
        name: "百萬噸重踢：招式後招式計量槽增加3", moveLevel: 2, kind: "passive", moveId: 25,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 25, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1014010014, 3, -6, 7, 84, { name: "攻擊+20", moveLevel: 2, kind: "stat", stat: "atk", value: 20 }),
      tile(1014010015, 1, -5, 10, 120, {
        name: "擊中要害時下次必中要害9", moveLevel: 3, kind: "passive",
        effect: {
          id: 17048209,
          triggers: [
            { on: "afterAttackHit", if: "crit", do: [{ op: "critNext", who: "self" }] },
            { on: "afterSync", if: "crit", do: [{ op: "critNext", who: "self" }] },
            { on: "afterMax", if: "crit", do: [{ op: "critNext", who: "self" }] }
          ],
          notes: "擊中對手要害時（寶可夢招式、拍組招式、拍組極巨化招式）讓自己變成下次必中要害狀態，以 if: crit 編碼。"
        },
        encoded: true, desc: "擊中對手要害時，會讓自己變成下次必中要害狀態。"
      }),
      tile(1014010016, 2, -6, 8, 96, { name: "極巨大地：威力+100", moveLevel: 3, kind: "power", moveId: 7011, value: 100 }),
      tile(1014010017, -1, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1014010018, -2, 3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1014010019, -3, 4, 5, 60, {
        name: "攻擊下降無效", kind: "passive", effect: { id: 18020101, statImmune: ["atk"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "攻擊不會降低。"
      }),
      tile(1014010020, -1, 3, 4, 48, { name: "毒擊：威力+3", kind: "power", moveId: 398, value: 3 }),
      tile(1014010021, -2, 4, 7, 84, {
        name: "毒擊：招式後招式計量槽增加3", kind: "passive", moveId: 398,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 398, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1014010022, -3, 5, 4, 48, { name: "毒擊：威力+3", kind: "power", moveId: 398, value: 3 }),
      tile(1014010023, -1, 4, 7, 84, {
        name: "毒擊：效果絕佳時威力提升3", moveLevel: 2, kind: "passive", moveId: 398,
        effect: {
          id: 13010403, power: [{ scope: "move", moveId: 398, value: 0.3, cond: "superEffective" }],
          notes: "等級 3 → +30%（官方效果資料 13010403）。"
        },
        encoded: true, desc: "當效果絕佳時，會提高該招式的威力。"
      }),
      tile(1014010024, -2, 5, 4, 48, { name: "毒擊：威力+3", moveLevel: 2, kind: "power", moveId: 398, value: 3 }),
      tile(1014010025, -3, 6, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1014010026, -1, 5, 10, 120, {
        name: "毒擊：依攻擊升幅威力提升", moveLevel: 3, kind: "passive", moveId: 398,
        effect: {
          id: 13013401, power: [{ scope: "move", moveId: 398, stat: "atk", perStage: 0.05, cap: 0.3 }],
          notes: "官方效果資料（PassiveSkillElement 13013401）：自己的攻擊每提高 1 階，毒擊威力 +5%，最多 +30%。"
        },
        encoded: true, desc: "自己的攻擊提高得越多，招式的威力就提高得越多。"
      }),
      tile(1014010027, -2, 6, 8, 96, { name: "極巨酸毒：威力+100", moveLevel: 3, kind: "power", moveId: 7009, value: 100 }),
      tile(1014010028, 2, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1014010029, 3, -1, 4, 48, { name: "鐵尾：威力+3", kind: "power", moveId: 231, value: 3 }),
      tile(1014010030, 2, 0, 7, 84, {
        name: "鐵尾：招式後招式計量槽增加3", kind: "passive", moveId: 231,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 231, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1014010031, 1, 1, 4, 48, { name: "鐵尾：威力+3", kind: "power", moveId: 231, value: 3 }),
      tile(1014010032, 3, 0, 4, 48, { name: "鐵尾：威力+3", moveLevel: 2, kind: "power", moveId: 231, value: 3 }),
      tile(1014010033, 2, 1, 8, 96, {
        name: "鐵尾：下降機率提升1", moveLevel: 2, kind: "passive", moveId: 231,
        effect: {
          id: 22010301, statDropChanceMultiplier: 2,
          notes: "下降機率提升1：依官方效果資料 22010301，成功率變成 2 倍。只提高鐵尾本身的追加效果：鐵尾的防禦−1 30% → 60%。依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      }),
      tile(1014010034, 1, 2, 8, 96, {
        name: "拍組招式效果絕佳時威力↑3", moveLevel: 2, kind: "passive",
        effect: {
          id: 16010303, power: [{ scope: "sync", value: 0.3, cond: "superEffective" }],
          notes: "等級 3 → +30%（官方效果資料 16010303）。"
        },
        encoded: true, desc: "當效果絕佳時，會提高該拍組招式的威力。"
      }),
      tile(1014010035, 3, 1, 8, 96, { name: "極巨鋼鐵：威力+100", moveLevel: 3, kind: "power", moveId: 7019, value: 100 }),
      tile(1014010036, 2, 2, 9, 108, {
        name: "首次拍組招式後下次效果絕佳威力提升", moveLevel: 3, kind: "passive",
        effect: { id: 17045101, triggers: [{ on: "afterSync", first: true, do: [{ op: "seNext", who: "self" }] }] },
        encoded: true, desc: "首次使出拍組招式時，會讓自己變成下次效果絕佳威力提升狀態。"
      }),
      tile(1014010037, -2, 1, 5, 60, {
        name: "沙暴無效", kind: "passive", effect: { id: 20010101, notes: "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未編碼。" }, encoded: false,
        desc: "不會受到沙暴所造成的傷害。"
      }),
      tile(1014010038, -3, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1014010039, -2, 0, 7, 84, {
        name: "等著痛不欲生吧：招式後招式次數回復2", kind: "passive", moveId: 11401,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 11401, do: [{ op: "restoreUse", moveId: 11401, n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1014010040, -1, -1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1014010041, -3, 0, 8, 96, {
        name: "沙暴時招式計量槽加速2", moveLevel: 2, kind: "passive",
        effect: { id: 12010402, gaugeAccel: [{ n: 2, cond: { k: "weather", key: "sandstorm" } }] }, encoded: true,
        desc: "當天氣為沙暴時，招式計量槽會累積得較快。"
      }),
      tile(1014010042, -2, -1, 10, 120, {
        name: "沙暴時威力提升2", moveLevel: 2, kind: "passive",
        effect: {
          id: 13010202, power: [{ scope: "move", value: 0.2, cond: { k: "weather", key: "sandstorm" } }],
          notes: "等級 2 → +20%（官方效果資料 13010202）。"
        },
        encoded: true, desc: "當天氣為沙暴時，會提高招式的威力。"
      }),
      tile(1014010043, -1, -2, 9, 108, {
        name: "拍組極巨化招式後下次效果絕佳威力↑", moveLevel: 2, kind: "passive",
        effect: { id: 17045301, triggers: [{ on: "afterMax", do: [{ op: "seNext", who: "self" }] }] }, encoded: true,
        desc: "使出拍組極巨化招式後，會讓自己變成下次效果絕佳威力提升狀態。"
      }),
      tile(1014010044, -3, -1, 10, 120, {
        name: "依攻擊升幅拍組招式↑", moveLevel: 3, kind: "passive",
        effect: {
          id: 16010601, power: [{ scope: "sync", stat: "atk", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }],
          notes: "依官方效果資料（PassiveSkillElement 16010601），攻擊 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        encoded: true, desc: "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1014010045, -2, -2, 10, 120, {
        name: "拍組招式後招式計量槽增加6", moveLevel: 3, kind: "passive",
        effect: { id: 12020206, triggers: [{ on: "afterSync", do: [{ op: "gauge", n: 6 }] }] }, encoded: true,
        desc: "使出拍組招式後，會幫自己增加６條招式計量槽。"
      }),
      tile(1014010046, 0, -3, 5, 60, { name: "野心不滅之地面衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 90000, value: 25 }),
      tile(1014010047, 0, 3, 5, 60, { name: "野心不滅之地面衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 90000, value: 25 }),
      tile(1014010048, 0, -2, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive",
        effect: { id: 17030501, cureFirst: "abnormal", notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1014010049, 0, -4, 9, 108, {
        name: "拍組極巨化招式後防禦下降Ｇ2", moveLevel: 4, kind: "passive",
        effect: { id: 18109502, triggers: [{ on: "afterMax", do: [{ op: "stat", who: "opps", stat: "def", n: -2 }] }] },
        encoded: true, desc: "使出拍組極巨化招式後，會降低對手全體拍組的防禦２階段。"
      }),
      tile(1014010050, -1, -3, 10, 120, {
        name: "拍組極巨化招式後計數加速3", moveLevel: 5, kind: "passive",
        effect: { id: 15011703, triggers: [{ on: "afterMax", do: [{ op: "syncCd", n: -3 }] }] }, encoded: true,
        desc: "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少３次。"
      }),
      tile(1014010051, 0, 2, 7, 84, {
        name: "解除妨害狀態", moveLevel: 2, kind: "passive",
        effect: { id: 17030301, cureFirst: "interference", notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true,
        desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1014010052, 0, 4, 10, 120, {
        name: "招式後招式計量槽增加9", moveLevel: 4, kind: "passive",
        effect: { id: 12020109, triggers: [{ on: "afterMoveOrTrainer", requireHit: true, do: [{ op: "gauge", n: 1 }] }] },
        encoded: true, desc: "招式成功時，會幫自己增加１條招式計量槽。"
      }),
      tile(1014010053, 1, 3, 10, 120, {
        name: "首次危機時ＨＰ回復6", moveLevel: 5, kind: "passive",
        effect: {
          id: 11010106, triggers: [{ on: "firstPinch", do: [{ op: "healMaxHp", percent: 60 }] }],
          notes: "「首次陷入危機時」以 firstPinch 觸發，回復最大 HP 的 60％（遊戲說明「約為自己最大ＨＰ的６０％」）。"
        },
        encoded: true, desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的６０％。"
      })
    ],
    "luckyExclusive": [
      {
        "key": "ex13010405",
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運餅乾（itemId 540000000358，PotentialLot 707004 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "key": "ex13010603",
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "專屬幸運餅乾（itemId 540000000358，PotentialLot 707004 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "key": "ex17047302",
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              },
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 2
              }
            ]
          }
        ],
        "notes": "專屬幸運餅乾（itemId 540000000358，PotentialLot 707004 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2022-05-19 核對 PoMaTools 的 _startDate（2022-05-19T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 strikeP、EX 體系 support（2024-04-27 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX），EX 立繪只記在這裡。",
      "與「美極套裝坂木（異裝）＆惡食大王」（10140110000）是不同拍組；short 用「美極套裝坂木」。",
      "被動「坂木的本領」：一般屬性的招式變成地面屬性（百萬噸重踢的遊戲資料屬性是一般，已直接編成地面）、招式必定會命中（sureHit）。",
      "極巨化：MonsterVariation form 4（極巨化形態），max 是第 1 招「極巨大地」（moveDynamax1Id 7011），極巨鋼鐵、極巨酸毒在 otherMax；引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。",
      "超覺醒被動「神秘道館館主的真實身分」（TrainerSpecialAwaking 32016901，超覺醒 5 解鎖）：首次上場時拍組倒數 −1、首次使出拍組招式時拍組倒數 −1、使出極巨大地後變成大地領域（afterMax 限定 moveId 7011）。",
      "等著痛不欲生吧：自己攻擊 +6、下次必中要害、下次效果絕佳威力提升。鐵尾「有３０％的機率會降低對手的防禦１階段」、毒擊「有３０％的機率會讓對手陷入中毒狀態」依「有機率的追加效果」設定（預設當作沒發生）。",
      "被動「拍組極巨化招式效果絕佳時威力提升５」、石盤「效果絕佳時威力提升２」「毒擊：效果絕佳時威力提升３」「拍組招式效果絕佳時威力↑３」「沙暴時威力提升２」的百分比依官方效果資料。",
      "「毒擊：依攻擊升幅威力提升」依官方效果資料 13013401，招式每階 +5%、最多 +30%。「依攻擊升幅拍組招式↑」依官方效果資料 16010601 逐階計算。",
      "石盤「擊中要害時下次必中要害９」編成寶可夢招式、拍組招式、拍組極巨化招式擊中要害後自己下次必中要害（if: crit）。",
      "被動「計量槽消耗增加威力提升５」：招式本身的威力 ×1.5（官方效果資料）、攻擊招式多用 1 條計量槽（gaugeCostDown −1）。未編碼：石盤「沙暴無效」（只影響我方受到的傷害）。石盤「鐵尾：下降機率提升1」依官方效果資料編成 ×２（鐵尾降防禦 30% → 60%）。",
      "石盤「招式後招式計量槽增加３」40%、「招式後招式次數回復２／３」30%／40% 依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」（itemId 540000000358，PotentialLot 707004 三選一）；數值依官方效果資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
