/* 小剛＆鐮刀盔 — 來源：brybry 遊戲資料表（trainerId 10015000001，2026-12-14 取得，首次推出 2025-01-29）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10015000001",
    "releaseDate": "2025-01-29",
    "name": "小剛＆鐮刀盔",
    "short": "小剛",
    "mon": "鐮刀盔",
    "type": "rock",
    "weak": "grass",
    "role": "support",
    "rarity": 5,
    "category": "gym",
    "exRole": "field",
    "tags": [
      "岩石",
      "關都",
      "道館館主",
      "石頭愛好者",
      "鍛鍊精壯的身體"
    ],
    "themeSkills": [
      {"tag": "岩石", "hp": 60},
      {"tag": "關都", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "石頭愛好者", "hp": 15},
      {"tag": "鍛鍊精壯的身體", "hp": 15}
    ],
    "stats": {
      "hp": [
        92,
        168,
        240,
        526,
        586,
        646,
        826
      ],
      "atk": [
        14,
        34,
        52,
        129,
        145,
        161,
        209
      ],
      "def": [
        12,
        46,
        79,
        211,
        239,
        267,
        351
      ],
      "spa": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "spd": [
        11,
        45,
        75,
        196,
        224,
        252,
        336
      ],
      "spe": [
        12,
        51,
        87,
        230,
        262,
        294,
        390
      ]
    },
    "moves": [
      {
        "id": 317,
        "name": "岩石封鎖",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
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
        "id": 8202,
        "name": "關都的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成關都鬥陣（防禦）。關都鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有關都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "allyField",
        "onUse": [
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
          },
          {
            "op": "circle",
            "key": "kanto_def",
            "name": "關都鬥陣（防禦）",
            "cat": "def",
            "tag": "關都"
          }
        ],
        "notes": "關都鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依關都標籤數量計算（基本 5%，我方每有 1 對關都標籤拍組再 +5%，最多 20%）。"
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
        "id": 10152,
        "name": "放馬過來！",
        "desc": "提高我方全體拍組的防禦２階段。提高我方全體拍組的擊中要害率３階段。讓我方全體拍組變成附帶回復狀態。",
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
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "「讓我方全體拍組變成附帶回復狀態」是持續回復 HP，不影響輸出，未編碼。"
      }
    ],
    "sync": {
      "id": 116000,
      "name": "硬石不屈之岩石衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "rock",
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
        "id": 99023401,
        "name": "挖掘化石的成果",
        "desc": "提高我方全體拍組的岩石屬性招式威力。當自己將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "type": "rock",
            "value": 0.2
          }
        ],
        "triggers": [
          {
            "on": "selfSetCircle",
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
        "notes": "PassiveSkillChild：17079802 岩石屬性威力↑Ｇ2、17073809 自身引發鬥陣時賦予物理／特殊增強(１)Ｇ9。「岩石屬性威力↑Ｇ2」依官方效果資料是 +20%；範圍依說明只算寶可夢招式（含同步招式），不含拍組招式與極巨化招式，是推測。"
      },
      {
        "id": 15010301,
        "name": "首次拍組招式後計數加速1",
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncCd",
                "n": -1
              }
            ]
          }
        ],
        "notes": "首次使出拍組招式時倒數 −1（＝第二次拍組招式少 1 次行動）。引擎先把倒數重設成起始值，再觸發 afterSync，所以這個 −1 會保留。"
      },
      {
        "id": 21010101,
        "name": "擊中要害無效",
        "desc": "對手的攻擊不會擊中要害。",
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。"
      }
    ],
    "saPassive": {
      "id": 32019201,
      "name": "化石寶可夢的浪漫",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓我方場地變成關都鬥陣（防禦）。我方場地變成關都鬥陣（防禦）的瞬間在場上時，會延長關都鬥陣（防禦）的持續時間。",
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
              "op": "circle",
              "key": "kanto_def",
              "name": "關都鬥陣（防禦）",
              "cat": "def",
              "tag": "關都"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "circle",
          "key": "kanto_def",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15010101、19055001、19054803（首次上場時計數加速１、首次拍組招式後場地變成關都鬥陣（防禦）、關都鬥陣（防禦）時間延長3；等級 3 → +30 秒）。"
    },
    "grid": [
      tile(1001500100, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1001500101, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1001500102, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1001500103, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1001500104, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1001500105, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1001500106, 1, -2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1001500107, 2, -3, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1001500108, 1, -3, 3, 36, { name: "岩石封鎖：威力+4", kind: "power", moveId: 317, value: 4 }),
      tile(1001500109, 3, -4, 5, 60, {
        name: "沙暴無效", kind: "passive", effect: { id: 20010101, notes: "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。" }, encoded: false,
        desc: "不會受到沙暴所造成的傷害。"
      }),
      tile(1001500110, 2, -4, 3, 36, { name: "岩石封鎖：威力+4", kind: "power", moveId: 317, value: 4 }),
      tile(1001500111, 1, -4, 7, 84, {
        name: "解除妨害狀態", moveLevel: 2, kind: "passive",
        effect: { id: 17030301, cureFirst: "interference", notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true,
        desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1001500112, 3, -5, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1001500113, 2, -5, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive",
        effect: { id: 17030501, cureFirst: "abnormal", notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1001500114, 1, -5, 7, 84, {
        name: "迷你傷藥Ｇ：招式後招式次數回復２", moveLevel: 3, kind: "passive", moveId: 19001,
        effect: {
          id: 13060202,
          triggers: [
            {
              on: "afterTrainer", requireHit: true, moveId: 19001,
              do: [{ op: "restoreUse", moveId: 19001, n: 1, chance: 0.3 }]
            }
          ],
          notes: "這格掛在道具類招式「迷你傷藥Ｇ」上，依規則用 afterTrainer 加 moveId。等級對應 ３０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1001500115, 3, -6, 4, 48, { name: "防禦+10", moveLevel: 2, kind: "stat", stat: "def", value: 10 }),
      tile(1001500116, 2, -6, 10, 120, {
        name: "迷你傷藥Ｇ：ＨＰ回復招式回復量增加１", moveLevel: 3, kind: "passive", moveId: 19001,
        effect: { id: 11010201, notes: "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。" }, encoded: false,
        desc: "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      }),
      tile(1001500117, -2, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1001500118, -3, 3, 5, 60, {
        name: "防禦下降無效", kind: "passive", effect: { id: 18020201, statImmune: ["def"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "防禦不會降低。"
      }),
      tile(1001500119, -1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1001500120, -2, 3, 3, 36, { name: "岩石封鎖：命中率+5", kind: "accuracy", moveId: 317, value: 5 }),
      tile(1001500121, -3, 4, 4, 48, { name: "攻擊+10", moveLevel: 2, kind: "stat", stat: "atk", value: 10 }),
      tile(1001500122, -1, 3, 8, 96, {
        name: "岩石領域時ＨＰ回復１", moveLevel: 2, kind: "passive", effect: { id: 17061601, notes: "岩石領域時回復自己的ＨＰ，不影響輸出，未編碼。" },
        encoded: false, desc: "當領域為岩石領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1001500123, -2, 4, 7, 84, {
        name: "放馬過來！：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 10152,
        effect: {
          id: 13060202,
          triggers: [
            {
              on: "afterTrainer", requireHit: true, moveId: 10152,
              do: [{ op: "restoreUse", moveId: 10152, n: 1, chance: 0.3 }]
            }
          ],
          notes: "這格掛在訓練家招式「放馬過來！」上，依規則用 afterTrainer 加 moveId。等級對應 ３０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1001500124, -3, 5, 7, 84, { name: "HP+40", moveLevel: 3, kind: "stat", stat: "hp", value: 40 }),
      tile(1001500125, -1, 4, 10, 120, {
        name: "首次拍組招式後ＨＰ中回復Ｇ１", moveLevel: 3, kind: "passive",
        effect: { id: 11012701, triggers: [{ on: "afterSync", first: true, do: [{ op: "healMaxHp", who: "allies", percent: 20 }] }] },
        encoded: true, desc: "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      }),
      tile(1001500126, 1, 1, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1001500127, 2, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1001500128, 1, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1001500129, 3, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1001500130, 2, 2, 5, 60, {
        name: "束縛無效", kind: "passive", effect: { id: 17010901, immune: ["trap"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "不會陷入束縛狀態。"
      }),
      tile(1001500131, 1, 3, 5, 60, {
        name: "特防下降無效", moveLevel: 2, kind: "passive",
        effect: { id: 18020401, statImmune: ["spd"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true, desc: "特防不會降低。"
      }),
      tile(1001500132, 3, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1001500133, 2, 3, 8, 96, {
        name: "鬥陣時招式計量槽加速２", moveLevel: 2, kind: "passive",
        effect: { id: 12012402, gaugeAccel: [{ n: 2, cond: "anyCircle" }], notes: "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。" },
        encoded: true, desc: "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      }),
      tile(1001500134, 1, 4, 10, 120, {
        name: "首次拍組招式後下次傷害防禦", moveLevel: 3, kind: "passive",
        effect: { id: 17046901, notes: "「首次使出拍組招式時，讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。" }, encoded: false,
        desc: "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      }),
      tile(1001500135, 3, 3, 10, 120, {
        name: "鬥陣時攻擊招式威力↓２", moveLevel: 2, kind: "passive",
        effect: { id: 13022402, notes: "此效果尚未模擬（減輕我方受到的傷害，不影響輸出）。" }, encoded: false,
        desc: "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1001500136, 2, 4, 10, 120, {
        name: "關都的團結：招式後招式次數回復１", moveLevel: 3, kind: "passive", moveId: 8202,
        effect: {
          id: 13060201,
          triggers: [{ on: "afterTrainer", moveId: 8202, do: [{ op: "restoreUse", moveId: 8202, n: 1, chance: 0.2 }] }],
          notes: "等級對應 ２０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1001500137, -2, 0, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1001500138, -1, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1001500139, -3, 0, 3, 36, { name: "岩石封鎖：威力+4", kind: "power", moveId: 317, value: 4 }),
      tile(1001500140, -2, -1, 7, 84, {
        name: "岩石封鎖：招式後招式計量槽增加２", kind: "passive", moveId: 317,
        effect: {
          id: 12020102,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 317, do: [{ op: "gauge", n: 1, chance: 0.3 }] }],
          notes: "等級對應 ３０％ 機率。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1001500141, -1, -2, 3, 36, { name: "岩石封鎖：威力+4", moveLevel: 2, kind: "power", moveId: 317, value: 4 }),
      tile(1001500142, -3, -1, 4, 48, { name: "速度+10", moveLevel: 2, kind: "stat", stat: "spe", value: 10 }),
      tile(1001500143, -2, -2, 4, 48, { name: "特防+10", moveLevel: 2, kind: "stat", stat: "spd", value: 10 }),
      tile(1001500144, -1, -3, 9, 108, {
        name: "岩石封鎖：攻擊時攻擊下降９", moveLevel: 3, kind: "passive", moveId: 317,
        effect: {
          id: 18048309,
          triggers: [{ on: "afterAttackHit", moveId: 317, do: [{ op: "stat", who: "hitTargets", stat: "atk", n: -1 }] }],
          notes: "對手的攻擊不影響我方輸出。"
        },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      }),
      tile(1001500145, -3, -2, 10, 120, {
        name: "岩石領域時減輕物理傷害Ｇ２", moveLevel: 3, kind: "passive",
        effect: { id: 13022902, notes: "岩石領域時減輕我方受到的物理傷害：只影響我方受傷，未模擬。" }, encoded: false,
        desc: "當領域為岩石領域時，會減輕我方受到物理招式攻擊時的傷害。"
      }),
      tile(1001500146, 0, -3, 5, 60, { name: "硬石不屈之岩石衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 116000, value: 25 }),
      tile(1001500147, 0, 3, 5, 60, { name: "硬石不屈之岩石衝擊：威力+25", moveLevel: 3, kind: "power", moveId: 116000, value: 25 })
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 gym：Trainer 表 exclusivity 1、scoutMethod 4（PoMaTools meta.exclusivity 995）。體系 輔助型／EX體系 場地型（Trainer.role 2、PoMaTools meta.exRole 5；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi）。這是舊 3★ 訓練家（trainerId 10015000000）的 5★ 版本（trainerId 10015000001）。",
      "首次推出日期 2025-01-29 取自 PoMaTools 的 _startDate（1738130400000，UTC 06:00）；格子數量與位置已和 PoMaTools 的 grid 逐格核對（48 格）。資料版本：brybry 遊戲資料表，2026-12-14 取得。",
      "傷藥類招式在 Move 表是 user=Pokemon、u3=2（和訓練家招式同一類），編成 group \"item\"，引擎當訓練家招式（觸發 afterTrainer）。回復量用 healMaxHp 表示。",
      "關都的團結的鬥陣「減輕傷害」部分不影響輸出，未編碼；鬥陣威力加成由引擎依關都標籤數量計算（基本 5%，每有 1 對關都標籤拍組再 +5%，最多 20%）。這招在 Move 表是 user=Pokemon、group Regular、target AllyField、u3=2，編成 group \"item\"。",
      "領導被動「挖掘化石的成果」：岩石屬性威力↑Ｇ2 依官方效果資料是 +20%（範圍：寶可夢招式，不含拍組招式）；自身引發鬥陣時賦予物理／特殊增強各 1 階依說明編碼。",
      "超覺醒被動「化石寶可夢的浪漫」：首次上場時計數 −1、首次拍組招式後場地變成關都鬥陣（防禦）、時間延長 +30 秒（等級 3）。",
      "沒有模擬的石盤被動都只影響我方受到的傷害或回復 HP（解除狀態／狀態無效以 cureFirst／immune／statImmune 表示，減傷、回復、挺住、傷害防禦、擊中要害無效等未編碼）。",
      "「招式後招式次數回復」「招式後招式計量槽增加」是機率效果（20%／30%），依「有機率的追加效果」設定表示。石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。",
      "這組拍組沒有專屬幸運技能（PotentialItem 沒有 trainerId 為此拍組的列，PoMaTools luckCookies 為空），也沒有極巨化、超級進化或太晶化資料。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
