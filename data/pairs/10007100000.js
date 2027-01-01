/* 美極套裝阿塞蘿拉＆卡璞・哞哞 — 來源：brybry 遊戲資料表（trainerId 10007100000，2026-12-14 取得，首次推出 2023-05-12）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10007100000",
    "releaseDate": "2023-05-12",
    "name": "美極套裝阿塞蘿拉＆卡璞・哞哞",
    "short": "美極套裝阿塞蘿拉",
    "mon": "卡璞・哞哞",
    "type": "grass",
    "weak": "flying",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "草",
      "阿羅拉",
      "給予考驗之人",
      "美極套裝",
      "我行我素"
    ],
    "themeSkills": [
      {"tag": "草", "hp": 60},
      {"tag": "阿羅拉", "hp": 13},
      {"tag": "給予考驗之人", "hp": 13},
      {"tag": "美極套裝", "hp": 15},
      {"tag": "我行我素", "hp": 15}
    ],
    "stats": {
      "hp": [
        100,
        169,
        235,
        499,
        555,
        611,
        779
      ],
      "atk": [
        6,
        34,
        61,
        160,
        180,
        200,
        260
      ],
      "def": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "spa": [
        6,
        24,
        42,
        108,
        120,
        132,
        168
      ],
      "spd": [
        16,
        53,
        89,
        232,
        260,
        288,
        372
      ],
      "spe": [
        12,
        45,
        75,
        196,
        220,
        244,
        316
      ]
    },
    "moves": [
      {
        "id": 331,
        "name": "種子機關槍",
        "desc": "連續攻擊對手２～５次。",
        "group": "move",
        "type": "grass",
        "cat": "phys",
        "power": 15,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "hitRange": [2, 5],
        "notes": "連續攻擊對手２～５次（隨機），以 hitRange 表示：傷害用平均 3.5 次（PasioNavi 在 2～5 次之間平均抽）；開了石盤「連續招式次數最大化」時是 5 次。"
      },
      {
        "id": 241,
        "name": "大晴天",
        "desc": "會將天氣變成日照強烈的狀態。",
        "group": "move",
        "type": "fire",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "sunny",
            "ex": false
          }
        ]
      },
      {
        "id": 6017,
        "name": "劍舞・剛",
        "desc": "【開放條件】天氣、場地或領域其中之一生效時【封印條件】天氣、場地和領域全部解除時提高我方全體拍組的攻擊２階段。提高我方全體拍組的下次物理招式威力增強１階段。當天氣為日照強烈時，會幫自己增加２條招式計量槽。",
        "group": "buddy",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 3,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 1
          },
          {
            "op": "gauge",
            "n": 2,
            "if": "sunny"
          }
        ],
        "requires": "anyField",
        "requiresLabel": "天氣、場地或領域其中之一生效時",
        "notes": "開放條件「天氣、場地或領域其中之一生效時」、封印條件「天氣、場地和領域全部解除時」以 requires: anyField 表示（場上有任一天氣、場地或領域才能使出）。"
      },
      {
        "id": 10071,
        "name": "吼～我生氣了！",
        "desc": "提高我方全體拍組的防禦２階段。提高我方全體拍組的擊中要害率３階段。當天氣為日照強烈時，會提高我方全體拍組的速度２階段。",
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
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 2,
            "if": "sunny"
          }
        ]
      }
    ],
    "sync": {
      "id": 50502,
      "name": "平時很友善之絢爛繽紛花怒放",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "grass",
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
        "id": 19024405,
        "name": "首次上場時變成青草場地＆青草場地時間延長５",
        "desc": "首次上場時，會將場地變成青草場地。場地變成青草場地的瞬間在場上時，會延長青草場地的持續時間。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "terrain",
                "type": "grass",
                "ex": false
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "terrain",
            "key": "grass",
            "sec": 50
          }
        ],
        "notes": "青草場地時間延長５：以 50 秒表示（階級 ５ × 10 秒，比照 10002100000）。"
      },
      {
        "id": 13021903,
        "name": "青草場地時減輕物理傷害Ｇ３",
        "desc": "當場地為青草場地時，會減輕我方受到物理招式攻擊時的傷害。",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 17063509,
        "name": "烏拉烏拉的海風",
        "desc": "當我方使天氣、場地或領域生效時，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSetWeather",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              }
            ]
          },
          {
            "on": "teamSetTerrain",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              }
            ]
          },
          {
            "on": "teamSetZone",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「我方使天氣、場地或領域生效時」用 teamSetWeather、teamSetTerrain、teamSetZone 三個觸發表示（比照 10098000002）。"
      }
    ],
    "saPassive": {
      "id": 32013101,
      "name": "守護神帶來的豐饒",
      "desc": "當天氣為日照強烈時，會減輕我方受到特殊招式攻擊時的傷害。天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。首次使出「大晴天」時，會將場地變成青草場地。",
      "triggers": [
        {
          "on": "afterMove",
          "requireHit": true,
          "moveId": 241,
          "firstMoveUse": true,
          "do": [
            {
              "op": "terrain",
              "type": "grass",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "weather",
          "key": "sunny",
          "sec": 30
        }
      ],
      "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
      "notes": "PassiveSkillChild：19050801 首次使出大晴天時變成青草場地、19020803 晴天時間延長３（以 30 秒表示，階級 ３ × 10 秒）、13023403 晴天時特殊傷害↓Ｇ３。"
    },
    "grid": [
      tile(1000710000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1000710001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000710002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000710003, -1, 1, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000710004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000710005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1000710006, 0, -2, 7, 84, {
        name: "晴天時攻擊招式威力↓１", moveLevel: 2, kind: "passive",
        effect: { id: 13021301, notes: "當天氣為日照強烈時減輕受到招式攻擊時的傷害：只影響我方受到的傷害，未編碼。" }, encoded: false,
        desc: "當天氣為日照強烈時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1000710007, 0, -4, 10, 120, {
        name: "種子機關槍：命中時招式計量槽增加２", moveLevel: 4, kind: "passive", moveId: 331,
        effect: {
          id: 12021902,
          triggers: [{ on: "afterAttackHit", moveId: 331, do: [{ op: "gauge", n: 1, chance: 0.3, perHit: true }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。種子機關槍每次命中各擲一次（perHit：2～5 次的平均無條件捨去，3 次；３次以上化 4 次；次數最大化 5 次）。"
        },
        encoded: true,
        desc: "使出招式攻擊命中時，有３０％的機率會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1000710008, -2, -3, 10, 120, {
        name: "種子機關槍：命中時防禦下降２", moveLevel: 5, kind: "passive", moveId: 331,
        effect: {
          id: 18044202,
          triggers: [
            {
              on: "afterAttackHit", moveId: 331,
              do: [{ op: "stat", who: "hitTargets", stat: "def", n: -1, chance: 0.3, perHit: true }]
            }
          ],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。種子機關槍連續攻擊每次命中都有 30%，各擲一次（perHit：2～5 次的平均無條件捨去，3 次；３次以上化 4 次；次數最大化 5 次）。"
        },
        encoded: true,
        desc: "使出招式攻擊命中時，有３０％的機率會降低對手的防禦１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有３０％的機率會降低對手的防禦１階段。"
      }),
      tile(1000710009, 0, 2, 7, 84, {
        name: "解除異常狀態", moveLevel: 2, kind: "passive", effect: { id: 17030501, cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1000710010, 0, 4, 10, 120, {
        name: "首次拍組招式後計數加速１", moveLevel: 4, kind: "passive",
        effect: { id: 15010301, triggers: [{ on: "afterSync", first: true, do: [{ op: "syncCd", n: -1 }] }] },
        encoded: true, desc: "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1000710011, -2, 5, 10, 120, {
        name: "擊中要害無效", moveLevel: 5, kind: "passive", effect: { id: 21010101, notes: "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。" },
        encoded: false, desc: "對手的攻擊不會擊中要害。"
      }),
      tile(1000710012, 1, -2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000710013, 2, -3, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000710014, 1, -3, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1000710015, 3, -4, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000710016, 2, -4, 3, 36, { name: "種子機關槍：威力+1", kind: "power", moveId: 331, value: 1 }),
      tile(1000710017, 1, -4, 3, 36, { name: "種子機關槍：威力+1", moveLevel: 2, kind: "power", moveId: 331, value: 1 }),
      tile(1000710018, 3, -5, 3, 36, { name: "種子機關槍：威力+1", kind: "power", moveId: 331, value: 1 }),
      tile(1000710019, 2, -5, 7, 84, {
        name: "種子機關槍：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 331,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 331, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1000710020, 1, -5, 10, 120, {
        name: "種子機關槍：命中時速度下降４", moveLevel: 3, kind: "passive", moveId: 331,
        effect: {
          id: 18100904,
          triggers: [
            {
              on: "afterAttackHit", moveId: 331,
              do: [{ op: "stat", who: "hitTargets", stat: "spe", n: -1, chance: 0.5, perHit: true }]
            }
          ],
          notes: "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。種子機關槍連續攻擊每次命中都有 50%，各擲一次（perHit：2～5 次的平均無條件捨去，3 次；３次以上化 4 次；次數最大化 5 次）。"
        },
        encoded: true,
        desc: "使出招式攻擊命中時，有５０％的機率會降低對手的速度１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有５０％的機率會降低對手的速度１階段。"
      }),
      tile(1000710021, 3, -6, 4, 48, { name: "HP+20", moveLevel: 2, kind: "stat", stat: "hp", value: 20 }),
      tile(1000710022, 2, -6, 10, 120, {
        name: "種子機關槍：連續招式次數最大化", moveLevel: 3, kind: "passive", moveId: 331,
        effect: { id: 13030201, maxHits: { moveId: 331, n: 5 }, notes: "種子機關槍固定連續攻擊 5 次（２～５次的最大值），以 maxHits 表示。" },
        encoded: true, desc: "當自己使出有連續效果的招式且招式成功時，連續攻擊的次數會達到最大。"
      }),
      tile(1000710023, -2, 2, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000710024, -3, 3, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1000710025, -1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1000710026, -2, 3, 5, 60, {
        name: "防禦下降無效", kind: "passive", effect: { id: 18020201, statImmune: ["def"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "防禦不會降低。"
      }),
      tile(1000710027, -3, 4, 7, 84, {
        name: "吼～我生氣了！：招式後速度提升Ｇ１", moveLevel: 2, kind: "passive", moveId: 10071,
        effect: {
          id: 18044101,
          triggers: [{ on: "afterTrainer", moveId: 10071, do: [{ op: "stat", who: "allies", stat: "spe", n: 1 }] }],
          notes: "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的速度１階段。"
      }),
      tile(1000710028, -1, 3, 2, 24, { name: "防禦+5", moveLevel: 2, kind: "stat", stat: "def", value: 5 }),
      tile(1000710029, -2, 4, 7, 84, {
        name: "吼～我生氣了！：招式後招式次數回復２", moveLevel: 2, kind: "passive", moveId: 10071,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 10071, do: [{ op: "restoreUse", moveId: 10071, n: 1, chance: 0.3 }] }],
          notes: "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1000710030, -3, 5, 10, 120, {
        name: "首次危機時ＨＰ回復４", moveLevel: 3, kind: "passive",
        effect: { id: 11010104, triggers: [{ on: "firstPinch", do: [{ op: "healMaxHp", percent: 40 }] }] },
        encoded: true, desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      }),
      tile(1000710031, -1, 4, 8, 96, {
        name: "首次拍組招式後挺住", moveLevel: 3, kind: "passive",
        effect: { id: 17043401, notes: "首次使出拍組招式時變成挺住狀態：只影響我方生存，引擎沒有追蹤挺住狀態，未模擬。" }, encoded: false,
        desc: "首次使出拍組招式時，會讓自己變成挺住狀態。"
      }),
      tile(1000710032, 1, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1000710033, 2, 1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000710034, 1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1000710035, 3, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1000710036, 2, 2, 3, 36, { name: "種子機關槍：威力+1", kind: "power", moveId: 331, value: 1 }),
      tile(1000710037, 1, 3, 9, 108, {
        name: "青草場地時招式計量槽加速２", moveLevel: 2, kind: "passive",
        effect: {
          id: 12011602, gaugeAccel: [{ n: 2, cond: { k: "terrain", type: "grass" } }],
          notes: "青草場地時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25%，官方效果資料 12011602 也是 +50%）。"
        },
        encoded: true, desc: "當場地為青草場地時，招式計量槽會累積得較快。"
      }),
      tile(1000710038, 3, 2, 3, 36, { name: "種子機關槍：威力+1", kind: "power", moveId: 331, value: 1 }),
      tile(1000710039, 2, 3, 7, 84, { name: "防禦+20", moveLevel: 2, kind: "stat", stat: "def", value: 20 }),
      tile(1000710040, 1, 4, 10, 120, {
        name: "青草場地時使出招式時ＨＰ回復Ｇ９", moveLevel: 3, kind: "passive",
        effect: { id: 11013309, notes: "青草場地時使出招式會回復我方全體 HP：只影響我方 HP，不影響輸出，未編碼。" }, encoded: false,
        desc: "當場地為青草場地且使出招式時，會回復我方全體拍組的ＨＰ。"
      }),
      tile(1000710041, 3, 3, 8, 96, {
        name: "青草場地時妨害狀態無效", moveLevel: 2, kind: "passive",
        effect: { id: 17012801, immune: ["flinch", "confusion", "trap"], immuneIf: { k: "terrain", type: "grass" } },
        encoded: true, desc: "當場地為青草場地時，不會陷入畏縮、混亂或束縛狀態。"
      }),
      tile(1000710042, 2, 4, 12, 144, {
        name: "拍組招式後變成青草場地", moveLevel: 3, kind: "passive",
        effect: { id: 19020201, triggers: [{ on: "afterSync", do: [{ op: "terrain", type: "grass", ex: false }] }] },
        encoded: true, desc: "使出拍組招式後，會將場地變成青草場地。"
      }),
      tile(1000710043, -2, 0, 5, 60, {
        name: "中毒無效", kind: "passive",
        effect: { id: 17010101, immune: ["poison", "toxic"], notes: "對手的招式或被動造成這個效果時會擋下來。" }, encoded: true,
        desc: "不會陷入中毒狀態和劇毒狀態。"
      }),
      tile(1000710044, -1, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1000710045, -3, 0, 2, 24, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1000710046, -2, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1000710047, -1, -2, 2, 24, { name: "HP+10", moveLevel: 2, kind: "stat", stat: "hp", value: 10 }),
      tile(1000710048, -3, -1, 9, 108, {
        name: "晴天時招式計量槽加速２", moveLevel: 2, kind: "passive",
        effect: { id: 12010202, gaugeAccel: [{ n: 2, cond: "sunny" }], notes: "晴天時計量槽累積 ×[1＋2×25%÷拍組數]（等級 N × 25% 的既有算法）。" },
        encoded: true, desc: "當天氣為日照強烈時，招式計量槽會累積得較快。"
      }),
      tile(1000710049, -2, -2, 7, 84, {
        name: "大晴天：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 241,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 241, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1000710050, -1, -3, 8, 96, {
        name: "大晴天：招式後防禦提升Ｇ１", moveLevel: 3, kind: "passive", moveId: 241,
        effect: {
          id: 18045801,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 241, do: [{ op: "stat", who: "allies", stat: "def", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的防禦１階段。"
      }),
      tile(1000710051, -3, -2, 8, 96, {
        name: "大晴天：招式後賦予物理增強(１)Ｇ９", moveLevel: 3, kind: "passive", moveId: 241,
        effect: {
          id: 17064309,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 241, do: [{ op: "upNext", who: "allies", cat: "phys", n: 1 }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      }),
      tile(1000710052, 0, -3, 5, 60, { name: "平時很友善之絢爛繽紛花怒放：威力+25", moveLevel: 3, kind: "power", moveId: 50502, value: 25 }),
      tile(1000710053, 0, 3, 5, 60, { name: "平時很友善之絢爛繽紛花怒放：威力+25", moveLevel: 3, kind: "power", moveId: 50502, value: 25 })
    ],
    "luckyExclusive": [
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
        "notes": "塔專用潛能餅乾（itemId 540000000417，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000417，PotentialLot 707005 三選一之一）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000417，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 99056101,
        "name": "性情懶散的守護神",
        "desc": "自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）對手的攻擊不會擊中要害。首次上場時，會提高我方全體拍組的防禦和特防２階段。",
        "key": "ex99056101",
        "power": [
          {
            "scope": "move",
            "perSyncBuff": 0.1,
            "cap": 0.5
          }
        ],
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "def",
                "n": 2
              },
              {
                "op": "stat",
                "who": "allies",
                "stat": "spd",
                "n": 2
              }
            ]
          }
        ],
        "notCounted": "對手的攻擊不會擊中要害：不計算我方受到的傷害。",
        "notes": "專屬幸運技能（itemId 543000000028，PotentialLot 811011，必得）。PassiveSkillChild：13086001 依氣魄升幅威力↑（最多 +50%，每個氣魄 +10%，依官方效果資料）、21010101 擊中要害無效、18126702 首次上場時防禦特防↑Ｇ２。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-05-12 核對 PoMaTools 的 _startDate（2023-05-12T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 tech（2024-10-03 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。沒有極巨化、超級進化或太晶化資料（PoMaTools features 的 dynamax、megaEvolution、tera 都是 false），max 為 null。",
      "種子機關槍連續攻擊對手２～５次（隨機）：傷害用平均 3.5 次（hitRange），開了石盤「連續招式次數最大化」時算 5 次（maxHits）。石盤「命中時招式計量槽增加２」（30%）、「命中時防禦下降２」（30%）、「命中時速度下降４」（50%）都是每次命中各擲一次（perHit，平常 3 次、次數最大化 5 次），依「有機率的追加效果」設定（預設當作沒發生）。",
      "劍舞・剛的開放條件「天氣、場地或領域其中之一生效時」以 requires: anyField 表示；「當天氣為日照強烈時，會幫自己增加２條招式計量槽」編成 if: sunny 的 gauge +2。吼～我生氣了！的「當天氣為日照強烈時提高我方全體速度２階段」同樣用 if: sunny。",
      "被動「烏拉烏拉的海風」「我方使天氣、場地或領域生效時」用 teamSetWeather、teamSetTerrain、teamSetZone 三個觸發表示；「首次上場時變成青草場地＆青草場地時間延長５」編成 battleStart 的青草場地與 50 秒的延長（階級 ５ × 10 秒）。",
      "超覺醒被動「守護神帶來的豐饒」（TrainerSpecialAwaking 32013101，超覺醒 5 解鎖）：首次使出大晴天時變成青草場地（afterMove＋firstMoveUse）、晴天時間延長３（30 秒）；「晴天時減輕我方受到特殊招式攻擊時的傷害」只影響我方受傷，未編碼。",
      "石盤「晴天時招式計量槽加速２」「青草場地時招式計量槽加速２」用 gaugeAccel，數值依階級 N×25％的既有算法；「首次拍組招式後計數加速１」「拍組招式後變成青草場地」「大晴天：招式後防禦提升」「招式後賦予物理增強」照編；訓練家招式的石盤依規則用 afterTrainer 加 moveId；「招式後招式計量槽增加３」（40%）「招式後招式次數回復２」（30%）依「有機率的追加效果」設定。",
      "未編碼：「晴天時攻擊招式威力↓１」「青草場地時減輕物理傷害」「擊中要害無效」只影響我方受到的傷害；「青草場地時使出招式時ＨＰ回復」回復 HP 不影響輸出；「首次拍組招式後挺住」引擎沒有追蹤挺住狀態。「中毒無效」「防禦下降無效」「解除異常狀態」用引擎的 immune、statImmune、cureFirst 表示。",
      "專屬幸運技能：塔專用潛能餅乾（itemId 540000000417，PotentialLot 707005）三選一：被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３；另有「性情懶散的守護神」（itemId 543000000028，PotentialLot 811011，必得）：依氣魄升幅威力提高（最多 +50%，每個氣魄 +10%）、首次上場時我方全體防禦和特防 +２。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
