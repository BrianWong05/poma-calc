/* 捩木＆雷吉奇卡斯 — 來源：brybry 遊戲資料表（trainerId 10041000002，2026-12-14 取得，首次推出 2025-08-28）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, energy, orbs, ...data });
  const PAIR = {
    "id": "10041000002",
    "releaseDate": "2025-08-28",
    "name": "捩木＆雷吉奇卡斯",
    "short": "捩木",
    "mon": "雷吉奇卡斯",
    "type": "normal",
    "weak": "fighting",
    "role": "support",
    "exRole": null,
    "rarity": 5,
    "category": "bpMaster",
    "tags": [
      "一般",
      "神奧",
      "對戰設施的強者",
      "知識豐富",
      "機械愛好者"
    ],
    "themeSkills": [
      {"tag": "一般", "hp": 60},
      {"tag": "神奧", "hp": 13},
      {"tag": "對戰設施的強者", "hp": 13},
      {"tag": "知識豐富", "hp": 15},
      {"tag": "機械愛好者", "hp": 15}
    ],
    "stats": {
      "hp": [
        100,
        179,
        254,
        551,
        615,
        679,
        871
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
        50,
        80,
        201,
        225,
        249,
        321
      ],
      "spa": [
        11,
        37,
        61,
        160,
        180,
        200,
        260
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
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ]
    },
    "moves": [
      {
        "id": 23,
        "name": "踩踏",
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
        "notes": "下次傷害防禦尚未模擬。"
      },
      {
        "id": 10418,
        "name": "我盯～～～～～！",
        "desc": "提高我方全體拍組的擊中要害率３階段。提高我方全體拍組的下次物理招式威力增強１階段。",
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
            "stat": "crit",
            "n": 3
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "allies"
          }
        ]
      }
    ],
    "sync": {
      "id": 122800,
      "name": "累積對戰經驗並學習戰略之一般衝擊",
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
    "passives": [
      {
        "id": 28021101,
        "name": "一般領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有一般標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "一般",
            "cap": 0.2
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 18124601,
        "name": "招式後攻擊速度↑Ｇ１",
        "desc": "招式成功時，會提高我方全體拍組的攻擊和速度１階段。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
            "requireHit": true,
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "atk",
                "n": 1
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 17067309,
        "name": "拍組招式後賦予物理增強(２)Ｇ９",
        "desc": "使出拍組招式後，會提高我方全體拍組的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "allies"
              }
            ]
          }
        ]
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1004100200, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1004100201, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1004100202, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1004100203, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1004100204, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1004100205, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1004100206, 1, -2, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1004100207, 2, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1004100208, 1, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1004100209, 3, -4, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1004100210, 2, -4, 3, 36, { name: "踩踏：威力+4", kind: "power", moveId: 23, value: 4 }),
      tile(1004100211, 1, -4, 3, 36, { moveLevel: 2, name: "踩踏：威力+4", kind: "power", moveId: 23, value: 4 }),
      tile(1004100212, 3, -5, 3, 36, { name: "踩踏：威力+4", kind: "power", moveId: 23, value: 4 }),
      tile(1004100213, 2, -5, 7, 84, {
        moveLevel: 2, name: "踩踏：招式後招式計量槽增加３", kind: "passive", moveId: 23,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 23, do: [{ op: "gauge", n: 1, chance: 0.4 }] }]
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1004100214, 1, -5, 10, 120, {
        moveLevel: 3, name: "踩踏：寶可夢出招後攻擊↑Ｇ９", kind: "passive", moveId: 23,
        effect: {
          id: 18043009,
          triggers: [{ on: "afterMove", moveId: 23, do: [{ op: "stat", who: "allies", stat: "atk", n: 1 }] }],
          notes: "「在寶可夢使出招式時」：這招的任何一次使用都發動，不要求命中；等級 9 沒有機率字樣，編成 100%。"
        },
        encoded: true, desc: "在寶可夢使出招式時，會提高我方全體拍組的攻擊１階段。"
      }),
      tile(1004100215, 3, -6, 9, 108, {
        moveLevel: 2, name: "被攻擊時招式計量槽增加４", kind: "passive",
        effect: { id: 12020404, triggers: [{ on: "hitByMove", do: [{ op: "gauge", n: 1, chance: 0.5 }] }] },
        encoded: true, desc: "受到招式攻擊時，有５０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1004100216, 2, -6, 10, 120, {
        moveLevel: 3, name: "踩踏：妨害機率提升１", kind: "passive", moveId: 23,
        effect: {
          id: 22010201, moveId: 23, statusChanceMultiplier: 2, statusFamily: "interference",
          notes: "依官方效果資料 22010201，成功率變成 2 倍。"
        },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1004100217, -2, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1004100218, -3, 3, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1004100219, -1, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1004100220, -2, 3, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1004100221, -3, 4, 7, 84, {
        moveLevel: 2, name: "解除妨害狀態", kind: "passive", effect: { id: 17030301, cureFirst: "interference" },
        encoded: true, desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1004100222, -1, 3, 7, 84, {
        moveLevel: 2, name: "解除異常狀態", kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1004100223, -2, 4, 10, 120, {
        moveLevel: 2, name: "傷藥：ＨＰ回復招式回復量增加１", kind: "passive", moveId: 19000,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1004100224, -3, 5, 7, 84, {
        moveLevel: 3, name: "傷藥：招式後招式次數回復３", kind: "passive", moveId: 19000,
        effect: {
          id: 13060203,
          triggers: [{ on: "afterTrainer", moveId: 19000, do: [{ op: "restoreUse", moveId: 19000, n: 1, chance: 0.4 }] }],
          notes: "道具招式只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1004100225, -1, 4, 10, 120, {
        moveLevel: 3, name: "傷藥：ＨＰ回復招式回復量增加１", kind: "passive", moveId: 19000,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1004100226, 1, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1004100227, 2, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1004100228, 1, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1004100229, 3, 1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1004100230, 2, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1004100231, 1, 3, 9, 108, {
        moveLevel: 2, name: "幽靈屬性防守", kind: "passive",
        effect: { id: 24011401, notes: "可減輕受到幽靈屬性招式攻擊時的傷害：只影響我方受傷，未模擬。" }, encoded: false, desc: "可減輕受到幽靈屬性招式攻擊時的傷害。"
      }),
      tile(1004100232, 3, 2, 5, 60, { name: "畏縮無效", kind: "passive", effect: { id: 17010801, immune: ["flinch"] }, encoded: true, desc: "不會陷入畏縮狀態。" }),
      tile(1004100233, 2, 3, 7, 84, {
        moveLevel: 2, name: "我盯～～～～～！：招式後招式次數回復２", kind: "passive", moveId: 10418,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 10418, do: [{ op: "restoreUse", moveId: 10418, n: 1, chance: 0.3 }] }]
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1004100234, 1, 4, 10, 120, {
        moveLevel: 3, name: "首次拍組招式後物理增強Ｇ１", kind: "passive",
        effect: {
          id: 17072401,
          triggers: [{ on: "afterSync", first: true, do: [{ op: "upNext", n: 1, cat: "phys", who: "allies" }] }]
        },
        encoded: true, desc: "首次使出拍組招式時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      }),
      tile(1004100235, 3, 3, 9, 108, {
        moveLevel: 2, name: "我盯～～～～～！：招式後附帶回復９", kind: "passive", moveId: 10418,
        effect: { id: 17042609, notes: "附帶回復狀態（持續回復 HP）不影響輸出，未編碼。" }, encoded: false, desc: "招式成功時，會讓自己變成附帶回復狀態。"
      }),
      tile(1004100236, 2, 4, 7, 84, { moveLevel: 3, name: "HP+40", kind: "stat", stat: "hp", value: 40 }),
      tile(1004100237, -2, 0, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1004100238, -1, -1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1004100239, -3, 0, 3, 36, { name: "踩踏：威力+4", kind: "power", moveId: 23, value: 4 }),
      tile(1004100240, -2, -1, 3, 36, { name: "踩踏：威力+4", kind: "power", moveId: 23, value: 4 }),
      tile(1004100241, -1, -2, 8, 96, {
        moveLevel: 2, name: "被攻擊時招式計量槽增加４", kind: "passive",
        effect: { id: 12020404, triggers: [{ on: "hitByMove", do: [{ op: "gauge", n: 1, chance: 0.5 }] }] },
        encoded: true, desc: "受到招式攻擊時，有５０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1004100242, -3, -1, 4, 48, { moveLevel: 2, name: "防禦+10", kind: "stat", stat: "def", value: 10 }),
      tile(1004100243, -2, -2, 8, 96, {
        moveLevel: 2, name: "守住：招式後招式計量槽增加９", kind: "passive", moveId: 182,
        effect: {
          id: 12020109,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 182, do: [{ op: "gauge", n: 1, chance: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會幫自己增加１條招式計量槽。"
      }),
      tile(1004100244, -1, -3, 10, 120, {
        moveLevel: 3, name: "被攻擊時防禦提升９", kind: "passive",
        effect: { id: 18043209, triggers: [{ on: "hitByMove", do: [{ op: "stat", who: "self", stat: "def", n: 1 }] }] },
        encoded: true, desc: "受到招式攻擊時，會提高自己的防禦１階段。"
      }),
      tile(1004100245, -3, -2, 10, 120, {
        moveLevel: 3, name: "拍組招式後ＨＰ中回復Ｇ１", kind: "passive",
        effect: { id: 11010701, triggers: [{ on: "afterSync", do: [{ op: "healMaxHp", who: "allies", percent: 20 }] }] },
        encoded: true, desc: "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      }),
      tile(1004100246, 0, -3, 5, 60, { moveLevel: 3, name: "累積對戰經驗並學習戰略之一般衝擊：威力+25", kind: "power", moveId: 122800, value: 25 }),
      tile(1004100247, 0, 3, 5, 60, { moveLevel: 3, name: "累積對戰經驗並學習戰略之一般衝擊：威力+25", kind: "power", moveId: 122800, value: 25 })
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 bpMaster（Trainer 表 exclusivity 1、scoutMethod 2，和已收錄的 BP大師拍組相同；PoMaTools meta.exclusivity 994）。體系 輔助型（Trainer.role 2）；PoMaTools exRole -1，Trainer 表沒有 EX 體系，所以 exRole 為 null。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2025-08-28 取自 PoMaTools 的 _startDate（1756360800000，UTC 06:00），資料版本 brybry 2.75。",
      "這組拍組有 EX 造型／姿勢（Trainer.exScheduleId 和 PoMaTools features.ex = true），但沒有 EX 體系；引擎和已收錄的 BP大師拍組檔（例如 10201000000）都沒有 EX 造型欄位，不影響數值，不另外記錄。",
      "沒有超級進化、極巨化、太晶化、超覺醒（MonsterVariation、TrainerSpecialAwaking 沒有這組拍組），沒有專屬幸運技能（PotentialItem 沒有這組拍組的資料），saPassive 為 null、max 為 null、luckyExclusive 為空。",
      "「傷藥」是道具招式（Move.user Pokemon、u3 = 2，group item），對象是我方一隻（allyTarget）；「我盯～～～～～！」是訓練家招式（Move.user Trainer）。兩者都不耗計量槽；石盤上綁在這兩招的被動（招式次數回復）因此用 afterTrainer 觸發。「守住」的下次傷害防禦只影響我方受到的傷害，未模擬。",
      "「一般領袖」依既有檔（10201000000 的飛行領袖）寫法：我方全體寶可夢招式威力 +10%，隊伍每多 1 對一般標籤再 +5%、最多 +20%；減輕受傷的部分不影響輸出，未模擬。「招式後攻擊速度↑Ｇ１」以「招式成功時」我方全體攻擊、速度各 +1 階段表示；「拍組招式後賦予物理增強(２)Ｇ９」以自己使出拍組招式後我方全體下次物理威力增強 +2 表示。",
      "「踩踏」的畏縮 30%、石盤「招式後招式計量槽增加３」40%、「招式後招式次數回復２／３」30%／40% 是有機率的追加效果，引擎依「有機率的追加效果」設定（預設當作沒發生）。石盤「踩踏：妨害機率提升１」依官方效果資料取 ×２（踩踏畏縮 30% 變 60%）。",
      "沒有模擬的被動：幽靈屬性防守、HP 回復量增加、附帶回復只影響我方 HP 或受到的傷害；擊中要害無效只影響受到的傷害。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
