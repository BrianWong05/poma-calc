/* 彼特＆千面避役 — 來源：brybry 遊戲資料表（trainerId 10246000001，2026-12-14 取得，首次推出 2024-12-10）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10246000001",
    "releaseDate": "2024-12-10",
    "name": "彼特＆千面避役",
    "short": "彼特（千面避役）",
    "mon": "千面避役",
    "type": "water",
    "weak": "grass",
    "role": "field",
    "exRole": "tech",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "水",
      "伽勒爾",
      "勁敵",
      "伽勒爾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "伽勒爾",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "勁敵",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "伽勒爾的冒險",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        99,
        171,
        240,
        515,
        575,
        635,
        815
      ],
      "atk": [
        10,
        49,
        85,
        228,
        260,
        292,
        388
      ],
      "def": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spa": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
      ],
      "spd": [
        10,
        33,
        54,
        142,
        158,
        174,
        222
      ],
      "spe": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 745,
        "name": "狙擊",
        "desc": "容易擊中要害。",
        "group": "move",
        "type": "water",
        "cat": "spec",
        "power": 128,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "critStage": 1
      },
      {
        "id": 240,
        "name": "求雨",
        "desc": "會將天氣變成下雨。",
        "group": "move",
        "type": "water",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "weather",
            "key": "rain",
            "ex": false
          }
        ]
      },
      {
        "id": 6103,
        "name": "高壓狙擊",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時容易擊中要害。降低對手的特防３階段。",
        "group": "buddy",
        "type": "water",
        "cat": "spec",
        "power": 400,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "critStage": 1,
        "lockedUntilTeamSync": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -3
          }
        ]
      },
      {
        "id": 12468,
        "name": "真拿你沒辦法！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。讓我方變成下次效果絕佳威力提升狀態。提高我方的下次特殊招式威力增強３階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "ally1",
        "onUse": [
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "seNext",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "who": "allyTarget",
            "cat": "spec",
            "n": 3
          }
        ]
      }
    ],
    "sync": {
      "id": 114800,
      "name": "了解實力射穿對手之水之光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "water",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7024,
      "name": "極巨水流",
      "desc": "會將天氣變成下雨。",
      "group": "max",
      "type": "water",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "weather",
          "key": "rain",
          "ex": false
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 與 moveDynamax3Id 都是此招式，第 2 招是極巨防壁（7039，變化招式，下次傷害防禦），在 otherMax。"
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
        "id": 99021001,
        "name": "風度翩翩的默契",
        "desc": "上場時，會提高自己的特攻６階段。上場時，會提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 3
              }
            ]
          }
        ]
      },
      {
        "id": 19053601,
        "name": "自身引發下雨時場地變成伽勒爾鬥陣（特殊）",
        "desc": "當自己使天氣變成下雨時，會讓我方場地變成伽勒爾鬥陣（特殊）。",
        "triggers": [
          {
            "on": "selfSetWeather",
            "if": {
              "k": "setField",
              "key": "rain"
            },
            "do": [
              {
                "op": "circle",
                "key": "galar_spec",
                "name": "伽勒爾鬥陣（特殊）",
                "cat": "spec",
                "tag": "伽勒爾"
              }
            ]
          }
        ]
      },
      {
        "id": 17078009,
        "name": "下雨時攻擊時下次不消耗計量槽９",
        "desc": "當天氣為下雨且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "rain",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1024600100, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1024600101, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1024600102, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1024600103, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1024600104, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1024600105, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1024600106, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1024600107, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1024600108, 2, -2, 3, 36, { moveLevel: 1, moveId: 745, kind: "power", value: 2, name: "狙擊：威力+2" }),
      tile(1024600109, 1, -2, 3, 36, { moveLevel: 1, moveId: 745, kind: "power", value: 2, name: "狙擊：威力+2" }),
      tile(1024600110, 1, -3, 8, 96, {
        moveLevel: 2, kind: "passive", name: "擊中要害時速度提升２",
        effect: {
          id: 18040302, notes: "寶可夢招式、拍組招式與拍組極巨化招式擊中要害時都會觸發。",
          triggers: [
            { on: "afterAttackHit", if: "crit", do: [{ op: "stat", who: "self", stat: "spe", n: 2 }] },
            { on: "afterSync", if: "crit", do: [{ op: "stat", who: "self", stat: "spe", n: 2 }] },
            { on: "afterMax", if: "crit", do: [{ op: "stat", who: "self", stat: "spe", n: 2 }] }
          ]
        },
        encoded: true, desc: "擊中對手要害時，會提高自己的速度２階段。"
      }),
      tile(1024600111, 2, -3, 7, 84, {
        moveLevel: 2, moveId: 745, kind: "passive", name: "狙擊：招式後招式計量槽增加３",
        effect: {
          id: 12020103, notes: "40％機率，依「有機率的追加效果」設定（預設當作沒發生）。",
          triggers: [{ on: "afterMove", requireHit: true, moveId: 745, do: [{ op: "gauge", n: 1, chance: 0.4 }] }]
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1024600112, 3, -3, 3, 36, { moveLevel: 2, moveId: 745, kind: "power", value: 2, name: "狙擊：威力+2" }),
      tile(1024600113, 2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依特攻升幅威力提升",
        effect: {
          id: 13014901,
          notes: "官方效果資料（PassiveSkillElement 13014901）：自己的特攻每提高 1 階，招式威力 +5%，最多 +30%。",
          power: [{ cap: 0.3, perStage: 0.05, scope: "move", stat: "spa", value: 0 }]
        },
        encoded: true, desc: "自己的特攻提高得越多，招式的威力就提高得越多。"
      }),
      tile(1024600114, 3, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式後賦予特殊增強(２)９",
        effect: { id: 17072009, triggers: [{ on: "afterSync", do: [{ op: "upNext", who: "self", cat: "spec", n: 2 }] }] },
        encoded: true, desc: "使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。"
      }),
      tile(1024600115, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1024600116, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1024600117, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1024600118, -3, 4, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1024600119, -2, 4, 3, 36, { moveLevel: 1, moveId: 6103, kind: "power", value: 3, name: "高壓狙擊：威力+3" }),
      tile(1024600120, -1, 4, 3, 36, { moveLevel: 1, moveId: 6103, kind: "power", value: 3, name: "高壓狙擊：威力+3" }),
      tile(1024600121, -3, 5, 3, 36, { moveLevel: 2, moveId: 6103, kind: "power", value: 3, name: "高壓狙擊：威力+3" }),
      tile(1024600122, -2, 5, 7, 84, {
        moveLevel: 2, moveId: 6103, kind: "passive", name: "高壓狙擊：招式後招式計量槽增加３",
        effect: {
          id: 12020103, notes: "40％機率，依「有機率的追加效果」設定（預設當作沒發生）。",
          triggers: [{ on: "afterMove", requireHit: true, moveId: 6103, do: [{ op: "gauge", n: 1, chance: 0.4 }] }]
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1024600123, -1, 5, 7, 84, {
        moveLevel: 2, moveId: 12468, kind: "passive", name: "真拿你沒辦法！：招式後招式次數回復２",
        effect: {
          id: 13060202,
          notes: "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。",
          triggers: [{ on: "afterTrainer", moveId: 12468, do: [{ op: "restoreUse", moveId: 12468, n: 1, chance: 0.3 }] }]
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1024600124, -3, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "對手中拍組極巨化招式後特防↓３",
        effect: {
          id: 18119303,
          triggers: [{ on: "afterMax", moveId: 7024, do: [{ op: "stat", who: "hitTargets", stat: "spd", n: -3 }] }],
          notes: "「以對手為對象」：afterMax 加 moveId 7024（極巨水流），極巨防壁（7039）是對我方用的，不發動。"
        },
        encoded: true, desc: "當以對手為對象的拍組極巨化招式成功時，會降低對手的特防３階段。"
      }),
      tile(1024600125, -2, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依對手特防降幅拍組招式↑",
        effect: {
          id: 16011601,
          notes: "依官方效果資料（PassiveSkillElement 16011601），對手特防 −1～−6 時分別加成 17%、33%、50%、67%、84%、100%。",
          power: [{ byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1], scope: "sync", stat: "spd", value: 0, target: "enemy" }]
        },
        encoded: true, desc: "對手的特防降低得越多，自己的拍組招式的威力就提高得越多。"
      }),
      tile(1024600126, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1024600127, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1024600128, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1024600129, 3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1024600130, 2, 2, 3, 36, { moveLevel: 1, moveId: 745, kind: "power", value: 2, name: "狙擊：威力+2" }),
      tile(1024600131, 1, 3, 3, 36, { moveLevel: 1, moveId: 745, kind: "power", value: 2, name: "狙擊：威力+2" }),
      tile(1024600132, 3, 2, 8, 96, {
        moveLevel: 2, kind: "passive", name: "擊中要害時威力提升１",
        effect: { id: 13010601, notes: "等級 1 → +10%（通用規則：等級 × 10%）。", power: [{ cond: "crit", scope: "all", value: 0.1 }] },
        encoded: true, desc: "擊中對手要害時，會提高當下該攻擊的威力。"
      }),
      tile(1024600133, 2, 3, 4, 48, { moveLevel: 2, kind: "stat", stat: "spe", value: 10, name: "速度+10" }),
      tile(1024600134, 1, 4, 8, 96, {
        moveLevel: 2, kind: "passive", name: "拍組極巨化招式後場地招式計量槽加速",
        effect: { id: 19029001, triggers: [{ on: "afterMax", do: [{ op: "gaugeAccelField" }] }] }, encoded: true,
        desc: "使出拍組極巨化招式後，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1024600135, 3, 3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組極巨化招式後計數加速２",
        effect: { id: 15011702, triggers: [{ on: "afterMax", do: [{ op: "syncCd", n: -2 }] }] }, encoded: true,
        desc: "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      }),
      tile(1024600136, 2, 4, 8, 96, { moveLevel: 3, moveId: 7024, kind: "power", value: 100, name: "極巨水流：威力+100" }),
      tile(1024600137, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1024600138, -3, 1, 5, 60, {
        moveLevel: 1, kind: "passive", name: "特攻下降無效", effect: { id: 18020301, statImmune: ["spa"] }, encoded: true,
        desc: "特攻不會降低。"
      }),
      tile(1024600139, -2, 0, 3, 36, { moveLevel: 1, moveId: 6103, kind: "power", value: 3, name: "高壓狙擊：威力+3" }),
      tile(1024600140, -1, -1, 3, 36, { moveLevel: 1, moveId: 6103, kind: "power", value: 3, name: "高壓狙擊：威力+3" }),
      tile(1024600141, -3, 0, 8, 96, {
        moveLevel: 2, kind: "passive", name: "下雨時招式計量槽加速２",
        effect: { id: 12010102, gaugeAccel: [{ cond: "rain", n: 2 }] }, encoded: true, desc: "當天氣為下雨時，招式計量槽會累積得較快。"
      }),
      tile(1024600142, -2, -1, 4, 48, { moveLevel: 2, kind: "stat", stat: "spa", value: 10, name: "特攻+10" }),
      tile(1024600143, -1, -2, 9, 108, {
        moveLevel: 2, kind: "passive", name: "下雨時異常無效",
        effect: { id: 17012501, immune: ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"], immuneIf: "rain" },
        encoded: true, desc: "當天氣為下雨時，不會陷入異常狀態。"
      }),
      tile(1024600144, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式瞄準要害１",
        effect: { id: 18050901, critStage: [{ n: 1, scope: "sync" }] }, encoded: true, desc: "使出拍組招式攻擊時，容易擊中要害。"
      }),
      tile(1024600145, -2, -2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "下雨時拍組招式提升９",
        effect: {
          id: 16011209, notes: "等級 9 → +90%（官方效果資料 16011209）。",
          power: [{ cond: { k: "weather", key: "rain" }, scope: "sync", value: 0.9 }]
        },
        encoded: true, desc: "當天氣為下雨時，會提高拍組招式的威力。"
      }),
      tile(1024600146, 0, 3, 5, 60, { moveLevel: 3, moveId: 114800, kind: "power", value: 25, name: "了解實力射穿對手之水之光線：威力+25" }),
      tile(1024600147, 0, -3, 5, 60, { moveLevel: 3, moveId: 114800, kind: "power", value: 25, name: "了解實力射穿對手之水之光線：威力+25" })
    ],
    "luckyExclusive": [
      {
        "key": "ex12012502",
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。"
      },
      {
        "key": "ex16030702",
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.2,
            "cond": {
              "k": "anyField"
            },
            "who": "allies"
          }
        ],
        "notes": "場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。"
      }
    ],
    "notes": [
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 場地型、EX體系 技術型（PoMaTools trainer.role 5、exRole 3）。首次推出日期 2024-12-10 取自 PoMaTools 的 _startDate（1733810400000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "極巨化：遊戲裡極巨化後第 1、3 招位置是「極巨水流」（特殊，7024）、第 2 招是極巨防壁；引擎把極巨化當成每場一次的單一行動，兩招都可以選：max 是極巨水流，極巨防壁在 otherMax，它的效果未模擬。",
      "「了解實力射穿對手之水之光線」沒有追加效果；狙擊與高壓狙擊的「容易擊中要害」以 critStage 1 表示。",
      "高壓狙擊的開放條件「我方隊伍使出１次拍組招式時」、封印條件「使出此招式時」由引擎的 lockedUntilTeamSync 處理。",
      "被動「自身引發下雨時場地變成伽勒爾鬥陣（特殊）」：以 selfSetWeather 加 setField rain 觸發；伽勒爾鬥陣（特殊）的 key 是 galar_spec（引擎以 region_cat 命名），鬥陣等級依隊伍裡伽勒爾標籤的拍組數（引擎上限 4）。",
      "「下雨時拍組招式提升９」「擊中要害時威力提升１」等石盤依官方效果資料（９ → +90%，１ → +10%）。「依特攻升幅威力提升」依官方效果資料 13014901，招式每階 +5%、最多 +30%。「依對手特防降幅拍組招式↑」依官方效果資料 16011601 逐階計算。",
      "「招式後招式計量槽增加」（40％）、「招式後招式次數回復」（30％）依「有機率的追加效果」設定，預設當作沒發生。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得 1 種（itemId 540000000530，PotentialLot 707008，三選一）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄；「天氣場地領域變化時…」兩種以場上有天氣／場地／領域（anyField）編碼，和其他拍組相同。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
