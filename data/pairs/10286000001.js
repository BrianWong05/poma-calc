/* 小春＆愛吃豚 — 來源：brybry 遊戲資料表（trainerId 10286000001，2026-12-14 取得，首次推出 2025-04-15）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10286000001",
    "releaseDate": "2025-04-15",
    "name": "小春＆愛吃豚",
    "short": "小春（學院）",
    "mon": "愛吃豚",
    "type": "normal",
    "weak": "fighting",
    "role": "tech",
    "rarity": 5,
    "category": "academy",
    "exRole": "support",
    "tags": [
      "一般",
      "帕底亞",
      "主角",
      "烹飪",
      "知識豐富"
    ],
    "themeSkills": [
      {
        "tag": "一般",
        "type": "normal",
        "hp": 24,
        "atk": 24
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "主角",
        "hp": 7,
        "atk": 4
      },
      {
        "tag": "烹飪",
        "hp": 8,
        "atk": 5
      },
      {
        "tag": "知識豐富",
        "hp": 8,
        "atk": 5
      }
    ],
    "stats": {
      "hp": [
        27,
        51,
        72,
        160,
        180,
        200,
        260
      ],
      "atk": [
        18,
        35,
        50,
        116,
        128,
        140,
        176
      ],
      "def": [
        13,
        18,
        21,
        32,
        36,
        40,
        52
      ],
      "spa": [
        18,
        35,
        50,
        116,
        128,
        140,
        176
      ],
      "spd": [
        13,
        18,
        21,
        32,
        36,
        40,
        52
      ],
      "spe": [
        18,
        57,
        93,
        236,
        268,
        300,
        396
      ]
    },
    "moves": [
      {
        "id": 33,
        "name": "撞擊",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "normal",
        "cat": "phys",
        "power": 25,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1"
      }
    ],
    "learnable": [
      {
        "id": 19011,
        "name": "力量強化Ｇ",
        "desc": "提高我方全體拍組的攻擊２階段。",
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
            "stat": "atk",
            "n": 2
          }
        ]
      },
      {
        "id": 583,
        "name": "嬉鬧",
        "desc": "有１０％的機率會降低對手的攻擊１階段。",
        "group": "move",
        "type": "fairy",
        "cat": "phys",
        "power": 111,
        "acc": 90,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "atk",
            "n": -1,
            "chance": 0.1
          }
        ]
      },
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
        "id": 17502,
        "name": "複習防守學科",
        "desc": "提高自己的防禦和特防２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "def",
            "n": 2
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "n": 2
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
        "id": 304,
        "name": "巨聲",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "normal",
        "cat": "spec",
        "power": 63,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll"
      },
      {
        "id": 341,
        "name": "泥巴射擊",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "ground",
        "cat": "spec",
        "power": 39,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          }
        ]
      },
      {
        "id": 17503,
        "name": "複習輔助學科",
        "desc": "提高我方全體拍組的防禦２階段。提高我方全體拍組的速度１階段。",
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
            "stat": "spe",
            "n": 1
          }
        ]
      }
    ],
    "defaultMoves": [
      583,
      19011,
      17503,
      33
    ],
    "sync": {
      "id": 119200,
      "name": "探尋帕希歐神秘現象之一般衝擊",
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
    "max": null,
    "passives": [],
    "saPassive": null,
    "grid": [
      tile(1800102552, -1, 0, 0, 5, {
        name: "灼傷無效", kind: "passive",
        effect: { id: 17010201, name: "灼傷無效", desc: "不會陷入灼傷狀態。", immune: ["burn"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "不會陷入灼傷狀態。"
      }),
      tile(1800102553, 0, -1, 0, 5, {
        name: "防禦下降無效", kind: "passive",
        effect: { id: 18020201, name: "防禦下降無效", desc: "防禦不會降低。", statImmune: ["def"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "防禦不會降低。"
      }),
      tile(1800102554, 1, -1, 0, 5, {
        name: "束縛無效", kind: "passive",
        effect: { id: 17010901, name: "束縛無效", desc: "不會陷入束縛狀態。", immune: ["trap"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "不會陷入束縛狀態。"
      }),
      tile(1800102555, 1, 0, 0, 5, { name: "攻擊+10", kind: "stat", stat: "atk", value: 10 }),
      tile(1800102556, 0, 1, 0, 5, { name: "HP+20", kind: "stat", stat: "hp", value: 20 }),
      tile(1800102557, -1, 1, 0, 5, { name: "特攻+10", kind: "stat", stat: "spa", value: 10 }),
      tile(1800102558, 2, -1, 0, 0, { name: "攻擊+10", kind: "stat", stat: "atk", value: 10 }),
      tile(1800102559, 2, -2, 0, 0, { name: "力量強化Ｇ：學習招式", kind: "learn", moveId: 19011 }),
      tile(1800102560, 2, -3, 0, 0, {
        name: "力量強化Ｇ：招式後招式次數回復２", kind: "passive", moveId: 19011,
        effect: {
          id: 13060202, name: "招式後招式次數回復２", desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
          triggers: [{ on: "afterTrainer", moveId: 19011, do: [{ op: "restoreUse", moveId: 19011, n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800102561, 2, -4, 0, 0, {
        name: "力量強化Ｇ：招式後防禦提升Ｇ１", kind: "passive", moveId: 19011,
        effect: {
          id: 18045801, name: "招式後防禦提升Ｇ１", desc: "招式成功時，會提高我方全體拍組的防禦１階段。",
          triggers: [{ on: "afterTrainer", moveId: 19011, do: [{ op: "stat", who: "allies", stat: "def", n: 1, chance: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的防禦１階段。"
      }),
      tile(1800102562, 3, -5, 0, 5, {
        name: "力量強化Ｇ：招式後攻擊提升Ｇ１", kind: "passive", moveId: 19011,
        effect: {
          id: 18045701, name: "招式後攻擊提升Ｇ１", desc: "招式成功時，會提高我方全體拍組的攻擊１階段。",
          triggers: [{ on: "afterTrainer", moveId: 19011, do: [{ op: "stat", who: "allies", stat: "atk", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的攻擊１階段。"
      }),
      tile(1800102563, 4, -6, 0, 0, {
        name: "力量強化Ｇ：招式後賦予物理增強(１)Ｇ９", kind: "passive", moveId: 19011,
        effect: {
          id: 17064309, name: "招式後賦予物理增強(１)Ｇ９", desc: "招式成功時，會提高我方全體拍組的下次物理招式威力增強１階段。",
          triggers: [{ on: "afterTrainer", moveId: 19011, do: [{ op: "upNext", n: 1, cat: "phys", who: "allies" }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      }),
      tile(1800102564, 5, -7, 0, 0, {
        name: "力量強化Ｇ：招式後要害率提升Ｇ２", kind: "passive", moveId: 19011,
        effect: {
          id: 18043902, name: "招式後要害率提升Ｇ２", desc: "招式成功時，會提高我方全體拍組的擊中要害率２階段。",
          triggers: [{ on: "afterTrainer", moveId: 19011, do: [{ op: "stat", who: "allies", stat: "crit", n: 2 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的擊中要害率２階段。"
      }),
      tile(1800102565, 3, -2, 0, 5, { name: "嬉鬧：學習招式", kind: "learn", moveId: 583 }),
      tile(1800102566, 4, -3, 0, 0, {
        name: "嬉鬧：招式後招式計量槽增加２", kind: "passive", moveId: 583,
        effect: {
          id: 12020102, name: "招式後招式計量槽增加２", desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。",
          triggers: [{ on: "afterMove", requireHit: true, moveId: 583, do: [{ op: "gauge", n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800102567, 5, -4, 0, 0, {
        name: "嬉鬧：攻擊時賦予混亂２", kind: "passive", moveId: 583,
        effect: {
          id: 17047402, name: "攻擊時賦予混亂２", desc: "使出招式攻擊成功時，有３０％的機率會讓對手陷入混亂狀態。",
          triggers: [{ on: "afterAttackHit", moveId: 583, do: [{ op: "status", who: "hitTargets", kind: "confusion", chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "使出招式攻擊成功時，有３０％的機率會讓對手陷入混亂狀態。"
      }),
      tile(1800102568, 6, -5, 0, 0, { name: "嬉鬧：威力+50", kind: "power", moveId: 583, value: 50 }),
      tile(1800102569, 7, -6, 0, 0, {
        name: "嬉鬧：下降機率提升９", kind: "passive", moveId: 583,
        effect: {
          id: 22010309, name: "下降機率提升９", desc: "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。", statDropChanceMultiplier: 10,
          notes: "下降機率提升９：依官方效果資料 22010309，成功率變成 10 倍。只提高嬉鬧本身的追加效果：嬉鬧的攻擊−1 10% → 100%。依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "當招式的追加效果可降低對手能力值時，會提高該追加效果的成功率。"
      }),
      tile(1800102570, 8, -7, 0, 0, {
        name: "嬉鬧：寶可夢出招後下次不消耗計量槽９", kind: "passive", moveId: 583,
        effect: {
          id: 17044109, name: "寶可夢出招後下次不消耗計量槽９", desc: "在寶可夢使出招式時，會讓自己變成下次計量槽消耗０狀態。",
          triggers: [{ on: "afterMove", moveId: 583, do: [{ op: "freeNext", who: "self" }] }]
        },
        encoded: true, desc: "在寶可夢使出招式時，會讓自己變成下次計量槽消耗０狀態。"
      }),
      tile(1800102571, 4, -4, 0, 0, { name: "攻擊+20", kind: "stat", stat: "atk", value: 20 }),
      tile(1800102572, 5, -5, 0, 0, { name: "攻擊+20", kind: "stat", stat: "atk", value: 20 }),
      tile(1800102573, 6, -6, 0, 0, { name: "攻擊+40", kind: "stat", stat: "atk", value: 40 }),
      tile(1800102574, 7, -7, 0, 0, { name: "攻擊+40", kind: "stat", stat: "atk", value: 40 }),
      tile(1800102575, 8, -8, 0, 0, { name: "攻擊+60", kind: "stat", stat: "atk", value: 60 }),
      tile(1800102576, 3, -1, 0, 0, { name: "意念頭錘：學習招式", kind: "learn", moveId: 428 }),
      tile(1800102577, 4, -1, 0, 0, {
        name: "意念頭錘：招式後招式計量槽增加２", kind: "passive", moveId: 428,
        effect: {
          id: 12020102, name: "招式後招式計量槽增加２", desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。",
          triggers: [{ on: "afterMove", requireHit: true, moveId: 428, do: [{ op: "gauge", n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800102578, 5, -1, 0, 0, {
        name: "意念頭錘：攻擊時防禦下降２ ", kind: "passive", moveId: 428,
        effect: {
          id: 18040702, name: "攻擊時防禦下降２ ", desc: "使出招式攻擊成功時，有３０％的機率會降低對手的防禦１階段。",
          triggers: [{ on: "afterAttackHit", moveId: 428, do: [{ op: "stat", who: "hitTargets", stat: "def", n: -1, chance: 0.3 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，有３０％的機率會降低對手的防禦１階段。"
      }),
      tile(1800102579, 6, -1, 0, 0, {
        name: "意念頭錘：攻擊時速度下降９", kind: "passive", moveId: 428,
        effect: {
          id: 18049709, name: "攻擊時速度下降９", desc: "使出招式攻擊成功時，會降低對手的速度１階段。",
          triggers: [{ on: "afterAttackHit", moveId: 428, do: [{ op: "stat", who: "hitTargets", stat: "spe", n: -1 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的速度１階段。"
      }),
      tile(1800102580, 7, -1, 0, 0, {
        name: "意念頭錘：妨害機率提升１", kind: "passive", moveId: 428,
        effect: {
          id: 22010201, name: "妨害機率提升１",
          desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。", moveId: 428, statusChanceMultiplier: 2,
          statusFamily: "interference",
          notes: "妨害機率提升１：依官方效果資料 22010201，意念頭錘的畏縮成功率變成 2 倍。同一招有兩格同名格子，兩格都拿時倍率的增加量相加（×３），遊戲內是否疊加沒有資料，這是推測。"
        },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1800102581, 8, -1, 0, 0, {
        name: "意念頭錘：妨害機率提升１", kind: "passive", moveId: 428,
        effect: {
          id: 22010201, name: "妨害機率提升１",
          desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。", moveId: 428, statusChanceMultiplier: 2,
          statusFamily: "interference",
          notes: "妨害機率提升１：依官方效果資料 22010201，意念頭錘的畏縮成功率變成 2 倍。同一招有兩格同名格子，兩格都拿時倍率的增加量相加（×３），遊戲內是否疊加沒有資料，這是推測。"
        },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1800102582, 5, -2, 0, 0, { name: "攻擊+20", kind: "stat", stat: "atk", value: 20 }),
      tile(1800102583, 6, -2, 0, 0, { name: "攻擊+20", kind: "stat", stat: "atk", value: 20 }),
      tile(1800102584, 7, -2, 0, 0, { name: "攻擊+40", kind: "stat", stat: "atk", value: 40 }),
      tile(1800102585, 8, -2, 0, 0, { name: "攻擊+40", kind: "stat", stat: "atk", value: 40 }),
      tile(1800102586, 9, -2, 0, 0, { name: "攻擊+60", kind: "stat", stat: "atk", value: 60 }),
      tile(1800102587, 2, 0, 0, 0, { name: "複習防守學科：學習招式", kind: "learn", moveId: 17502 }),
      tile(1800102588, 2, 1, 0, 0, {
        name: "複習防守學科：招式後招式次數回復２", kind: "passive", moveId: 17502,
        effect: {
          id: 13060202, name: "招式後招式次數回復２", desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。",
          triggers: [{ on: "afterTrainer", moveId: 17502, do: [{ op: "restoreUse", moveId: 17502, n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800102589, 3, 1, 0, 0, {
        name: "複習防守學科：招式後防禦提升Ｇ１", kind: "passive", moveId: 17502,
        effect: {
          id: 18045801, name: "招式後防禦提升Ｇ１", desc: "招式成功時，會提高我方全體拍組的防禦１階段。",
          triggers: [{ on: "afterTrainer", moveId: 17502, do: [{ op: "stat", who: "allies", stat: "def", n: 1, chance: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的防禦１階段。"
      }),
      tile(1800102590, 4, 1, 0, 0, {
        name: "複習防守學科：招式後特防提升Ｇ１", kind: "passive", moveId: 17502,
        effect: {
          id: 18048701, name: "招式後特防提升Ｇ１", desc: "招式成功時，會提高我方全體拍組的特防１階段。",
          triggers: [{ on: "afterTrainer", requireHit: true, moveId: 17502, do: [{ op: "stat", who: "allies", stat: "spd", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的特防１階段。"
      }),
      tile(1800102591, 5, 1, 0, 0, {
        name: "複習防守學科：招式後附帶回復９", kind: "passive", moveId: 17502,
        effect: { id: 17042609, name: "招式後附帶回復９", desc: "招式成功時，會讓自己變成附帶回復狀態。", notes: "附帶回復的持續 HP 效果不影響輸出，未模擬。" },
        encoded: false, desc: "招式成功時，會讓自己變成附帶回復狀態。"
      }),
      tile(1800102592, 6, 1, 0, 0, {
        name: "複習防守學科：首次訓練家招式後計數加速１", kind: "passive", moveId: 17502,
        effect: {
          id: 15013601, name: "首次訓練家招式後計數加速１", desc: "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。",
          triggers: [{ on: "afterTrainer", firstForTrigger: true, moveId: 17502, do: [{ op: "syncCd", n: -1 }] }]
        },
        encoded: true, desc: "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1800102593, -2, 1, 0, 0, { name: "特攻+10", kind: "stat", stat: "spa", value: 10 }),
      tile(1800102594, -2, 0, 0, 0, { name: "傷藥：學習招式", kind: "learn", moveId: 19000 }),
      tile(1800102595, -2, -1, 0, 0, {
        name: "傷藥：我方中招後解除異常狀態９", kind: "passive", moveId: 19000,
        effect: {
          id: 17030909, name: "我方中招後解除異常狀態９",
          desc: "以我方拍組為對象的招式（不含場地效果）成功時，會解除受到該招式效果影響的我方拍組的異常狀態。",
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
      tile(1800102596, -2, -2, 0, 0, {
        name: "傷藥：我方中招後特防提升２", kind: "passive", moveId: 19000,
        effect: {
          id: 18116402, name: "我方中招後特防提升２",
          desc: "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的特防２階段。",
          triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "stat", who: "allyTarget", stat: "spd", n: 2 }] }],
          notes: "對象是傷藥選定的我方拍組（allyTarget；沒指定時引擎給自己）。"
        },
        encoded: true,
        desc: "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的特防２階段。"
      }),
      tile(1800102597, -3, -2, 0, 0, {
        name: "傷藥：ＨＰ回復招式回復量增加１", kind: "passive", moveId: 19000,
        effect: {
          id: 11010201, name: "ＨＰ回復招式回復量增加１", desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。",
          notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        encoded: false, desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1800102598, -4, -2, 0, 0, {
        name: "傷藥：ＨＰ回復招式回復量增加１", kind: "passive", moveId: 19000,
        effect: {
          id: 11010201, name: "ＨＰ回復招式回復量增加１", desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。",
          notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        encoded: false, desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1800102599, -5, -2, 0, 0, {
        name: "傷藥：招式後招式次數回復３", kind: "passive", moveId: 19000,
        effect: {
          id: 13060203, name: "招式後招式次數回復３", desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。",
          triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800102600, -3, 1, 0, 0, { name: "巨聲：學習招式", kind: "learn", moveId: 304 }),
      tile(1800102601, -4, 1, 0, 0, {
        name: "巨聲：寶可夢出招後防禦↑９", kind: "passive", moveId: 304,
        effect: {
          id: 18040809, name: "寶可夢出招後防禦↑９", desc: "在寶可夢使出招式時，會提高自己的防禦１階段。",
          triggers: [{ on: "afterMove", moveId: 304, do: [{ op: "stat", who: "self", stat: "def", n: 1 }] }]
        },
        encoded: true, desc: "在寶可夢使出招式時，會提高自己的防禦１階段。"
      }),
      tile(1800102602, -5, 1, 0, 0, {
        name: "巨聲：攻擊時特攻下降９", kind: "passive", moveId: 304,
        effect: {
          id: 18105909, name: "攻擊時特攻下降９", desc: "使出招式攻擊成功時，會降低對手的特攻１階段。",
          triggers: [{ on: "afterAttackHit", moveId: 304, do: [{ op: "stat", who: "hitTargets", stat: "spa", n: -1 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特攻１階段。"
      }),
      tile(1800102603, -6, 1, 0, 0, { name: "巨聲：威力+50", kind: "power", moveId: 304, value: 50 }),
      tile(1800102604, -7, 1, 0, 0, {
        name: "巨聲：攻擊時攻擊２↓９", kind: "passive", moveId: 304,
        effect: {
          id: 18121609, name: "攻擊時攻擊２↓９", desc: "使出招式攻擊成功時，會降低對手的攻擊２階段。",
          triggers: [{ on: "afterAttackHit", moveId: 304, do: [{ op: "stat", who: "hitTargets", stat: "atk", n: -2, chance: 1 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的攻擊２階段。"
      }),
      tile(1800102605, -8, 1, 0, 0, {
        name: "巨聲：命中時招式計量槽增加９", kind: "passive", moveId: 304,
        effect: {
          id: 12021909, name: "命中時招式計量槽增加９",
          desc: "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。",
          triggers: [{ on: "afterAttackHit", moveId: 304, do: [{ op: "gauge", n: 1, perHit: true }] }],
          notes: "巨聲沒有連續攻擊效果，打中幾隻對手就算幾條。"
        },
        encoded: true,
        desc: "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。"
      }),
      tile(1800102606, -4, 0, 0, 0, { name: "特攻+20", kind: "stat", stat: "spa", value: 20 }),
      tile(1800102607, -5, 0, 0, 0, { name: "特攻+20", kind: "stat", stat: "spa", value: 20 }),
      tile(1800102608, -6, 0, 0, 0, { name: "特攻+40", kind: "stat", stat: "spa", value: 40 }),
      tile(1800102609, -7, 0, 0, 0, { name: "特攻+40", kind: "stat", stat: "spa", value: 40 }),
      tile(1800102610, -8, 0, 0, 0, { name: "特攻+60", kind: "stat", stat: "spa", value: 60 }),
      tile(1800102611, -3, 2, 0, 0, { name: "泥巴射擊：學習招式", kind: "learn", moveId: 341 }),
      tile(1800102612, -4, 3, 0, 0, {
        name: "泥巴射擊：招式後招式計量槽增加２", kind: "passive", moveId: 341,
        effect: {
          id: 12020102, name: "招式後招式計量槽增加２", desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。",
          triggers: [{ on: "afterMove", requireHit: true, moveId: 341, do: [{ op: "gauge", n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800102613, -5, 4, 0, 0, {
        name: "泥巴射擊：攻擊時速度下降９", kind: "passive", moveId: 341,
        effect: {
          id: 18049709, name: "攻擊時速度下降９", desc: "使出招式攻擊成功時，會降低對手的速度１階段。",
          triggers: [{ on: "afterAttackHit", moveId: 341, do: [{ op: "stat", who: "hitTargets", stat: "spe", n: -1 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的速度１階段。"
      }),
      tile(1800102614, -6, 5, 0, 0, { name: "泥巴射擊：威力+50", kind: "power", moveId: 341, value: 50 }),
      tile(1800102615, -7, 6, 0, 0, {
        name: "泥巴射擊：攻擊時命中率下降９", kind: "passive", moveId: 341,
        effect: {
          id: 18049109, name: "攻擊時命中率下降９", desc: "使出招式攻擊成功時，會降低對手的命中率１階段。",
          triggers: [{ on: "afterAttackHit", moveId: 341, do: [{ op: "stat", who: "hitTargets", stat: "acc", n: -1 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的命中率１階段。"
      }),
      tile(1800102616, -8, 7, 0, 0, {
        name: "泥巴射擊：攻擊時特防下降２階段９", kind: "passive", moveId: 341,
        effect: {
          id: 18118509, name: "攻擊時特防下降２階段９", desc: "使出招式攻擊成功時，會降低對手的特防２階段。",
          triggers: [{ on: "afterAttackHit", moveId: 341, do: [{ op: "stat", who: "hitTargets", stat: "spd", n: -2 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特防２階段。"
      }),
      tile(1800102617, -5, 3, 0, 0, { name: "特攻+20", kind: "stat", stat: "spa", value: 20 }),
      tile(1800102618, -6, 4, 0, 0, { name: "特攻+20", kind: "stat", stat: "spa", value: 20 }),
      tile(1800102619, -7, 5, 0, 0, { name: "特攻+40", kind: "stat", stat: "spa", value: 40 }),
      tile(1800102620, -8, 6, 0, 0, { name: "特攻+40", kind: "stat", stat: "spa", value: 40 }),
      tile(1800102621, -9, 7, 0, 0, { name: "特攻+60", kind: "stat", stat: "spa", value: 60 }),
      tile(1800102622, -2, 2, 0, 0, { name: "複習輔助學科：學習招式", kind: "learn", moveId: 17503 }),
      tile(1800102623, -2, 3, 0, 0, {
        name: "複習輔助學科：招式後特攻提升Ｇ１", kind: "passive", moveId: 17503,
        effect: {
          id: 18048601, name: "招式後特攻提升Ｇ１", desc: "招式成功時，會提高我方全體拍組的特攻１階段。",
          triggers: [{ on: "afterTrainer", moveId: 17503, do: [{ op: "stat", who: "allies", stat: "spa", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的特攻１階段。"
      }),
      tile(1800102624, -3, 4, 0, 0, {
        name: "複習輔助學科：招式後速度提升Ｇ１", kind: "passive", moveId: 17503,
        effect: {
          id: 18044101, name: "招式後速度提升Ｇ１", desc: "招式成功時，會提高我方全體拍組的速度１階段。",
          triggers: [{ on: "afterTrainer", moveId: 17503, do: [{ op: "stat", who: "allies", stat: "spe", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的速度１階段。"
      }),
      tile(1800102625, -4, 5, 0, 0, {
        name: "複習輔助學科：招式後攻擊提升Ｇ１", kind: "passive", moveId: 17503,
        effect: {
          id: 18045701, name: "招式後攻擊提升Ｇ１", desc: "招式成功時，會提高我方全體拍組的攻擊１階段。",
          triggers: [{ on: "afterTrainer", moveId: 17503, do: [{ op: "stat", who: "allies", stat: "atk", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的攻擊１階段。"
      }),
      tile(1800102626, -5, 6, 0, 0, {
        name: "複習輔助學科：招式後特防提升Ｇ２", kind: "passive", moveId: 17503,
        effect: {
          id: 18048702, name: "招式後特防提升Ｇ２", desc: "招式成功時，會提高我方全體拍組的特防２階段。",
          triggers: [{ on: "afterTrainer", moveId: 17503, do: [{ op: "stat", who: "allies", stat: "spd", n: 2 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的特防２階段。"
      }),
      tile(1800102627, -6, 7, 0, 0, {
        name: "複習輔助學科：訓練家出招後賦予物理／特殊增強(１)Ｇ９", kind: "passive", moveId: 17503,
        effect: {
          id: 17077209, name: "訓練家出招後賦予物理／特殊增強(１)Ｇ９",
          desc: "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
          triggers: [
            {
              on: "afterTrainer", moveId: 17503,
              do: [{ op: "upNext", n: 1, cat: "phys", who: "allies" }, { op: "upNext", n: 1, cat: "spec", who: "allies" }]
            }
          ]
        },
        encoded: true,
        desc: "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      }),
      tile(1800102628, 0, -2, 0, 0, {
        name: "撞擊：招式後招式計量槽增加４", kind: "passive", moveId: 33,
        effect: {
          id: 12020104, name: "招式後招式計量槽增加４", desc: "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。",
          triggers: [{ on: "afterMove", requireHit: true, moveId: 33, do: [{ op: "gauge", n: 1, chance: 0.5 }] }],
          notes: "50% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800102629, 0, -3, 0, 0, {
        name: "首次上場時速度提升Ｇ１", kind: "passive",
        effect: {
          id: 18101101, name: "首次上場時速度提升Ｇ１", desc: "首次上場時，會提高我方全體拍組的速度１階段。",
          triggers: [{ on: "battleStart", do: [{ op: "stat", who: "allies", stat: "spe", n: 1 }] }]
        },
        encoded: true, desc: "首次上場時，會提高我方全體拍組的速度１階段。"
      }),
      tile(1800102630, 0, -4, 0, 0, {
        name: "撞擊：對手中招後賦予混亂４", kind: "passive", moveId: 33,
        effect: {
          id: 17040704, name: "對手中招後賦予混亂４", desc: "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。",
          triggers: [{ on: "afterAttackHit", moveId: 33, do: [{ op: "status", who: "hitTargets", kind: "confusion", chance: 0.5 }] }],
          notes: "50% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "當以對手為對象的招式成功時，有５０％的機率會讓對手陷入混亂狀態。"
      }),
      tile(1800102631, 0, -5, 0, 0, {
        name: "上場時攻擊下降Ｇ２", kind: "passive",
        effect: {
          id: 18040102, name: "上場時攻擊下降Ｇ２", desc: "上場時，會降低對手全體拍組的攻擊２階段。",
          triggers: [{ on: "battleStart", do: [{ op: "stat", who: "opps", stat: "atk", n: -2 }] }]
        },
        encoded: true, desc: "上場時，會降低對手全體拍組的攻擊２階段。"
      }),
      tile(1800102632, 0, -6, 0, 0, {
        name: "鬥陣時ＨＰ回復１", kind: "passive",
        effect: { id: 11014401, name: "鬥陣時ＨＰ回復１", desc: "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。", notes: "鬥陣時每次行動後回復自己的ＨＰ不影響輸出，未編碼。" },
        encoded: false, desc: "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1800102633, 0, -7, 0, 0, {
        name: "首次危機時ＨＰ回復４", kind: "passive",
        effect: {
          id: 11010104, name: "首次危機時ＨＰ回復４", desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。",
          triggers: [{ on: "firstPinch", do: [{ op: "healMaxHp", percent: 40 }] }]
        },
        encoded: true, desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      }),
      tile(1800102634, 0, -8, 0, 0, {
        name: "撞擊：攻擊時賦予畏縮３", kind: "passive", moveId: 33,
        effect: {
          id: 17041303, name: "攻擊時賦予畏縮３", desc: "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。",
          triggers: [{ on: "afterAttackHit", moveId: 33, do: [{ op: "status", who: "hitTargets", kind: "flinch", chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "使出招式攻擊成功時，有４０％的機率會讓對手陷入畏縮狀態。"
      }),
      tile(1800102635, 0, -9, 0, 0, {
        name: "帕底亞鬥陣（防禦）時拍組招式↑Ｇ４", kind: "passive",
        effect: {
          id: 16018604, name: "帕底亞鬥陣（防禦）時拍組招式↑Ｇ４", desc: "當我方場地為帕底亞鬥陣（防禦）時，會提高我方全體拍組的拍組招式的威力。",
          power: [{ scope: "sync", value: 0.4, cond: { k: "circle", key: "paldea_def" }, who: "allies" }],
          notes: "等級 4 → 場地為帕底亞鬥陣（防禦）時我方全體拍組的拍組招式威力 +40%（官方效果資料 16018604）。"
        },
        encoded: true, desc: "當我方場地為帕底亞鬥陣（防禦）時，會提高我方全體拍組的拍組招式的威力。"
      }),
      tile(1800102636, 0, -10, 0, 0, {
        name: "超自然研究社的社長", kind: "passive",
        effect: {
          id: 99029101, name: "超自然研究社的社長",
          desc: "首次上場時，會讓我方場地變成帕底亞鬥陣（防禦）。我方場地變成帕底亞鬥陣（防禦）的瞬間在場上時，會延長帕底亞鬥陣（防禦）的持續時間。",
          triggers: [{ on: "battleStart", do: [{ op: "circle", key: "paldea_def", name: "帕底亞鬥陣（防禦）", cat: "def", tag: "帕底亞" }] }],
          extends: [{ field: "circle", key: "paldea_def", sec: 50 }],
          notes: "PassiveSkillChild：19057801 首次上場時場地變成帕底亞鬥陣（防禦）、19051105 帕底亞鬥陣（防禦）時間延長５（延長 5 ＝ 50 秒）。"
        },
        encoded: true,
        desc: "首次上場時，會讓我方場地變成帕底亞鬥陣（防禦）。我方場地變成帕底亞鬥陣（防禦）的瞬間在場上時，會延長帕底亞鬥陣（防禦）的持續時間。"
      }),
      tile(1800102637, 1, -5, 0, 0, {
        name: "解除異常狀態", kind: "passive",
        effect: {
          id: 17030501, name: "解除異常狀態", desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。", cureFirst: "abnormal",
          notes: "對手的招式或被動造成這個效果時會擋下來。"
        },
        encoded: true, desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1800102638, 2, -6, 0, 0, {
        name: "減輕物理傷害２", kind: "passive",
        effect: {
          id: 13020102, name: "減輕物理傷害２", desc: "可減輕受到物理招式攻擊時的傷害。",
          notes: "減輕受到物理招式攻擊時的傷害（官方效果資料 13020102：傷害 −20%）：引擎不計我方受到的傷害，未編碼。"
        },
        encoded: false, desc: "可減輕受到物理招式攻擊時的傷害。"
      }),
      tile(1800102639, 3, -7, 0, 0, { name: "探尋帕希歐神秘現象之一般衝擊：威力+25", kind: "power", moveId: 119200, value: 25 }),
      tile(1800102640, 3, -8, 0, 0, {
        name: "首次上場時減輕場地物理傷害", kind: "passive",
        effect: {
          id: 19024001, name: "首次上場時減輕場地物理傷害", desc: "首次上場時，會讓我方場地變成減輕物理傷害狀態。",
          triggers: [{ on: "battleStart", do: [{ op: "reductionField", cat: "phys" }] }]
        },
        encoded: true, desc: "首次上場時，會讓我方場地變成減輕物理傷害狀態。"
      }),
      tile(1800102641, 4, -8, 0, 0, {
        name: "全種類下降無效", kind: "passive",
        effect: {
          id: 18020901, name: "全種類下降無效", desc: "所有的能力都不會降低。",
          statImmune: ["atk", "def", "spa", "spd", "spe", "acc", "eva", "crit"], notes: "對手的招式或被動造成這個效果時會擋下來。"
        },
        encoded: true, desc: "所有的能力都不會降低。"
      }),
      tile(1800102642, 3, -9, 0, 0, {
        name: "首次訓練家招式後場地變成帕底亞鬥陣（防禦）", kind: "passive",
        effect: {
          id: 19056101, name: "首次訓練家招式後場地變成帕底亞鬥陣（防禦）", desc: "在訓練家首次使出招式時，會讓我方場地變成帕底亞鬥陣（防禦）。",
          triggers: [
            {
              on: "afterTrainer", firstForTrigger: true,
              do: [{ op: "circle", key: "paldea_def", name: "帕底亞鬥陣（防禦）", cat: "def", tag: "帕底亞" }]
            }
          ]
        },
        encoded: true, desc: "在訓練家首次使出招式時，會讓我方場地變成帕底亞鬥陣（防禦）。"
      }),
      tile(1800102643, 5, -9, 0, 0, {
        name: "撞擊：攻擊時ＨＰ回復Ｇ９", kind: "passive", moveId: 33,
        effect: { id: 11011009, name: "攻擊時ＨＰ回復Ｇ９", desc: "使出招式攻擊成功時，會回復我方全體拍組的ＨＰ。", notes: "使出招式攻擊成功時回復我方全體拍組的 HP：沒有公布回復量，未編碼。" },
        encoded: false, desc: "使出招式攻擊成功時，會回復我方全體拍組的ＨＰ。"
      }),
      tile(1800102644, -1, -4, 0, 0, {
        name: "解除妨害狀態", kind: "passive",
        effect: {
          id: 17030301, name: "解除妨害狀態", desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。", cureFirst: "interference",
          notes: "對手的招式或被動造成這個效果時會擋下來。"
        },
        encoded: true, desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1800102645, -2, -4, 0, 0, {
        name: "減輕特殊傷害２", kind: "passive",
        effect: {
          id: 13020502, name: "減輕特殊傷害２", desc: "可減輕受到特殊招式攻擊時的傷害。",
          notes: "減輕受到特殊招式攻擊時的傷害（官方效果資料 13020502：傷害 −20%）：引擎不計我方受到的傷害，未編碼。"
        },
        encoded: false, desc: "可減輕受到特殊招式攻擊時的傷害。"
      }),
      tile(1800102646, -3, -4, 0, 0, { name: "探尋帕希歐神秘現象之一般衝擊：威力+25", kind: "power", moveId: 119200, value: 25 }),
      tile(1800102647, -3, -5, 0, 0, {
        name: "首次上場時減輕場地特殊傷害", kind: "passive",
        effect: {
          id: 19025601, name: "首次上場時減輕場地特殊傷害", desc: "首次上場時，會讓我方場地變成減輕特殊傷害狀態。",
          triggers: [{ on: "battleStart", do: [{ op: "reductionField", cat: "spec" }] }]
        },
        encoded: true, desc: "首次上場時，會讓我方場地變成減輕特殊傷害狀態。"
      }),
      tile(1800102648, -4, -4, 0, 0, {
        name: "擊中要害無效", kind: "passive",
        effect: { id: 21010101, name: "擊中要害無效", desc: "對手的攻擊不會擊中要害。", notes: "此效果尚未模擬。" }, encoded: false,
        desc: "對手的攻擊不會擊中要害。"
      }),
      tile(1800102649, -3, -6, 0, 0, {
        name: "首次上場時挺住Ｇ", kind: "passive",
        effect: { id: 17061101, name: "首次上場時挺住Ｇ", desc: "首次上場時，會讓我方全體拍組變成挺住狀態。", notes: "首次上場時讓我方全體變成挺住狀態，引擎不模擬挺住，未編碼。" },
        encoded: false, desc: "首次上場時，會讓我方全體拍組變成挺住狀態。"
      }),
      tile(1800102650, -5, -4, 0, 0, {
        name: "撞擊：首次攻擊時一般屬性抵抗↓", kind: "passive", moveId: 33,
        effect: {
          id: 17082901, name: "首次攻擊時一般屬性抵抗↓", desc: "首次使出招式攻擊成功時，會降低對手的一般屬性抵抗１階段。",
          triggers: [
            {
              on: "afterAttackHit", moveId: 33, firstMoveUse: true,
              do: [{ op: "rebuff", who: "hitTargets", type: "normal", n: -1 }]
            }
          ]
        },
        encoded: true, desc: "首次使出招式攻擊成功時，會降低對手的一般屬性抵抗１階段。"
      }),
      tile(1800102651, 0, 2, 0, 0, { name: "HP+20", kind: "stat", stat: "hp", value: 20 }),
      tile(1800102652, 0, 3, 0, 0, { name: "HP+20", kind: "stat", stat: "hp", value: 20 }),
      tile(1800102653, 0, 4, 0, 0, { name: "HP+20", kind: "stat", stat: "hp", value: 20 }),
      tile(1800102654, 0, 5, 0, 0, { name: "HP+20", kind: "stat", stat: "hp", value: 20 }),
      tile(1800102655, 0, 6, 0, 0, { name: "HP+40", kind: "stat", stat: "hp", value: 40 }),
      tile(1800102656, -1, 7, 0, 0, { name: "HP+40", kind: "stat", stat: "hp", value: 40 }),
      tile(1800102657, 1, 6, 0, 0, { name: "HP+40", kind: "stat", stat: "hp", value: 40 }),
      tile(1800102658, 0, 7, 0, 0, { name: "HP+60", kind: "stat", stat: "hp", value: 60 }),
      tile(1800102659, -1, 8, 0, 0, { name: "HP+60", kind: "stat", stat: "hp", value: 60 }),
      tile(1800102660, 1, 7, 0, 0, { name: "HP+60", kind: "stat", stat: "hp", value: 60 }),
      tile(1800102661, 0, 8, 0, 0, { name: "HP+80", kind: "stat", stat: "hp", value: 80 }),
      tile(1800102662, 1, 3, 0, 0, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800102663, 2, 3, 0, 0, { name: "防禦+10", kind: "stat", stat: "def", value: 10 }),
      tile(1800102664, 3, 3, 0, 0, { name: "防禦+10", kind: "stat", stat: "def", value: 10 }),
      tile(1800102665, 3, 4, 0, 0, { name: "防禦+15", kind: "stat", stat: "def", value: 15 }),
      tile(1800102666, 4, 3, 0, 0, { name: "防禦+15", kind: "stat", stat: "def", value: 15 }),
      tile(1800102667, 3, 5, 0, 0, { name: "防禦+20", kind: "stat", stat: "def", value: 20 }),
      tile(1800102668, 4, 4, 0, 0, { name: "防禦+25", kind: "stat", stat: "def", value: 25 }),
      tile(1800102669, 5, 3, 0, 0, { name: "防禦+20", kind: "stat", stat: "def", value: 20 }),
      tile(1800102670, -1, 4, 0, 0, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800102671, -2, 5, 0, 0, { name: "特防+10", kind: "stat", stat: "spd", value: 10 }),
      tile(1800102672, -3, 6, 0, 0, { name: "特防+10", kind: "stat", stat: "spd", value: 10 }),
      tile(1800102673, -3, 7, 0, 0, { name: "特防+15", kind: "stat", stat: "spd", value: 15 }),
      tile(1800102674, -4, 7, 0, 0, { name: "特防+15", kind: "stat", stat: "spd", value: 15 }),
      tile(1800102675, -3, 8, 0, 0, { name: "特防+20", kind: "stat", stat: "spd", value: 20 }),
      tile(1800102676, -4, 8, 0, 0, { name: "特防+25", kind: "stat", stat: "spd", value: 25 }),
      tile(1800102677, -5, 8, 0, 0, { name: "特防+20", kind: "stat", stat: "spd", value: 20 })
    ],
    "luckyExclusive": [],
    "notes": [
      "學院集訓拍組：Trainer 表只填 move1（固有招式），沒有被動技能（passive1–5 全 0）、沒有專屬幸運技能（PotentialItem 沒有這個 trainerId）、沒有超級進化／極巨化／太晶化／超覺醒（MonsterVariation 和 TrainerSpecialAwaking 都沒有這組的資料列），所以 max 和 saPassive 為空。其他招式、被動都來自石盤：學習招式 8 格、附在招式上的被動、獨立被動。",
      "可裝備招式數：遊戲表沒有直接寫。學院拍組只填 move1，石盤可學 8 招；引擎一律帶 4 招。固有招式沒有對應的「學習招式」格子，能不能卸下表裡查不到。defaultMoves 是推測的預設配招（沒有實際配招資料）。",
      "Move 表 user=Pokemon、u3=2 的招式（和訓練家招式、傷藥等道具同一類）編成 group \"item\"，user=Trainer 的複習學科招式編成 group \"trainer\"；兩者不耗計量槽，石盤上掛在它們身上的「招式後…」依規則用 afterTrainer 加 moveId。",
      "石盤上同一招式有兩格同名被動時兩格都編碼，同時開放會疊加兩次（遊戲內是否疊加沒有資料，沿用既有拍組檔的做法）。有機率的效果（例如 30%）依引擎「有機率的追加效果」設定，預設當作沒發生；說明沒有寫倍率的「機率提升」類格子依官方效果資料。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1），不是招式等級條件（type 6/7），所以沒有 moveLevel；能量消耗都是 0，只有 8 格需要滴晶（5）。",
      "主題技能：TeamSkillEffect 40010001 是最大 HP、4002xxxx 是屬性攻擊／特攻（只在使出該屬性攻擊時加）、40030001 是攻擊／特攻，已依各組自己的數值（等級 4）填入 hp 和 atk，和 PoMaTools 的 themes 數值一致。",
      "名稱：trainer_verbose_name 沒有這組（10286000001）的列，name 用 trainer_name 的「小春」，short 加上「（學院）」以和 10286000000（小春＆密勒頓）的 short 區分。",
      "拍組分類 academy（Trainer exclusivity 1、scoutMethod 5；PoMaTools meta.exclusivity 997），體系 輔助型（role 3 → tech）。Trainer 表沒有 EX 欄位；EX 體系 exRole 取 PoMaTools 的 meta.exRole 2（support，hasEX true）。首次推出日期 2025-04-15 取自 PoMaTools 的 _startDate（2025-04-15T06:00:00Z）。",
      "複習輔助學科（17503）的說明在 lsd 是模板，數值取自 MoveAndPassiveSkillDigit：防禦 +2、速度 +1（提高我方全體拍組），已編碼。",
      "傷藥：我方中招後特防提升２ 用 allyTarget（傷藥選定的隊友）編碼；回復量增加、減輕傷害、挺住、HP 回復等不影響輸出的格子只寫 notes，encoded 為 false。我方中招後解除異常狀態用引擎的 cure 表示。",
      "帕底亞鬥陣（防禦）時拍組招式↑Ｇ４：依官方效果資料取 +40%（我方全體的拍組招式，場地為帕底亞鬥陣（防禦）時）。超自然研究社的社長（99029101）由 PassiveSkillChild 拆成 19057801（首次上場時場地變成帕底亞鬥陣（防禦））和 19051105（時間延長５＝50 秒）。",
      "首次攻擊時一般屬性抵抗↓（17082901）：撞擊本身是一般屬性，降低的是對手的一般屬性抵抗，以 rebuff n −1 編碼並限定撞擊首次使出。",
      "嬉鬧的「下降機率提升９」依官方效果資料編成 ×１０（嬉鬧降攻擊 10% → 100%）；意念頭錘的「妨害機率提升１」有兩格同名，兩格都拿時倍率的增加量相加（×３），遊戲內是否疊加沒有資料，是推測。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
