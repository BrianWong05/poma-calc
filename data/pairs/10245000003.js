/* 瑪俐＆閃焰王牌 — 來源：brybry 遊戲資料表（trainerId 10245000003，2026-12-14 取得，首次推出 2024-12-10）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10245000003",
    "releaseDate": "2024-12-10",
    "name": "瑪俐＆閃焰王牌",
    "short": "瑪俐",
    "mon": "閃焰王牌",
    "type": "fire",
    "weak": "water",
    "role": "field",
    "exRole": "support",
    "rarity": 5,
    "category": "variety",
    "tags": [
      "火",
      "伽勒爾",
      "勁敵",
      "雙馬尾",
      "大小姐"
    ],
    "themeSkills": [
      {
        "tag": "火",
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
        "tag": "雙馬尾",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "大小姐",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        104,
        176,
        245,
        520,
        580,
        640,
        820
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
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spa": [
        10,
        49,
        85,
        228,
        260,
        292,
        388
      ],
      "spd": [
        12,
        35,
        56,
        144,
        160,
        176,
        224
      ],
      "spe": [
        15,
        57,
        96,
        250,
        282,
        314,
        410
      ]
    },
    "moves": [
      {
        "id": 780,
        "name": "火焰球",
        "desc": "解除自己的冰凍狀態。有１０％的機率會讓對手陷入灼傷狀態。",
        "group": "move",
        "type": "fire",
        "cat": "phys",
        "power": 172,
        "acc": 90,
        "gauge": 4,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ],
        "thawsUser": true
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
        "id": 6101,
        "name": "爆烈火焰球",
        "desc": "【開放條件】自己使出１次招式時【封印條件】使出此招式時解除自己的冰凍狀態。有１０％的機率會讓對手陷入灼傷狀態。即使對象為複數，招式的威力與追加效果的成功率也不會降低。讓我方全體拍組變成下次效果絕佳威力提升狀態。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "buddy",
        "type": "fire",
        "cat": "phys",
        "power": 240,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "oppAll",
        "noSpread": true,
        "lockedUntilOwnMove": true,
        "onUse": [
          {
            "op": "seNext",
            "who": "allies"
          },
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
        ],
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "burn",
            "chance": 0.1
          }
        ],
        "thawsUser": true,
        "notes": "開放條件「自己使出１次招式時」、封印條件「使出此招式時」以 lockedUntilOwnMove 表示。"
      },
      {
        "id": 12455,
        "name": "要加快囉！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。分別提高我方的下次物理招式威力增強和下次特殊招式威力增強２階段。",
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
            "op": "upNext",
            "who": "allyTarget",
            "cat": "phys",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allyTarget",
            "cat": "spec",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 114600,
      "name": "得到聲援而更有衝勁之火之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fire",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7021,
      "name": "極巨火爆",
      "desc": "會將天氣變成日照強烈的狀態。",
      "group": "max",
      "type": "fire",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "weather",
          "key": "sunny",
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
        "id": 99021301,
        "name": "心潮澎湃的默契",
        "desc": "上場時，會提高自己的攻擊４階段。上場時，會提高自己的命中率２階段。上場時，會提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 4
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "acc",
                "n": 2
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
        "id": 19053801,
        "name": "自身引發晴天時場地變成伽勒爾鬥陣（防禦）",
        "desc": "當自己使天氣變成日照強烈時，會讓我方場地變成伽勒爾鬥陣（防禦）。",
        "triggers": [
          {
            "on": "selfSetWeather",
            "if": {
              "k": "setField",
              "key": "sunny"
            },
            "do": [
              {
                "op": "circle",
                "key": "galar_def",
                "name": "伽勒爾鬥陣（防禦）",
                "cat": "def",
                "tag": "伽勒爾"
              }
            ]
          }
        ]
      },
      {
        "id": 17078409,
        "name": "晴天時攻擊時下次不消耗計量槽９",
        "desc": "當天氣為日照強烈且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": "sunny",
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
      tile(1024500300, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1024500301, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1024500302, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1024500303, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1024500304, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1024500305, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1024500306, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1024500307, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1024500308, 2, -2, 3, 36, { moveLevel: 1, moveId: 6101, kind: "power", value: 3, name: "爆烈火焰球：威力+3" }),
      tile(1024500309, 1, -2, 3, 36, { moveLevel: 1, moveId: 6101, kind: "power", value: 3, name: "爆烈火焰球：威力+3" }),
      tile(1024500310, 1, -3, 8, 96, {
        moveLevel: 2, kind: "passive", name: "異常機率提升４",
        effect: {
          id: 22010104, statusChanceMultiplier: 5, statusFamily: "abnormal",
          notes: "異常機率提升４：依官方效果資料 22010104，成功率變成 5 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：火焰球的灼傷 10% → 50%、爆烈火焰球的灼傷 10% → 50%。依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      }),
      tile(1024500311, 2, -3, 4, 48, { moveLevel: 2, kind: "stat", stat: "atk", value: 10, name: "攻擊+10" }),
      tile(1024500312, 3, -3, 3, 36, { moveLevel: 2, moveId: 6101, kind: "power", value: 3, name: "爆烈火焰球：威力+3" }),
      tile(1024500313, 2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依攻擊升幅威力提升",
        effect: {
          id: 13013401,
          notes: "官方效果資料（PassiveSkillElement 13013401）：自己的攻擊每提高 1 階，招式威力 +5%，最多 +30%。",
          power: [{ cap: 0.3, perStage: 0.05, scope: "move", stat: "atk", value: 0 }]
        },
        encoded: true, desc: "自己的攻擊提高得越多，招式的威力就提高得越多。"
      }),
      tile(1024500314, 3, -4, 10, 120, {
        moveLevel: 3, moveId: 12455, kind: "passive", name: "要加快囉！：訓練家出招後賦予物理增強(１)Ｇ９",
        effect: {
          id: 17073709,
          notes: "訓練家招式只會觸發 afterTrainer，所以用 afterTrainer 加 moveId。",
          triggers: [{ on: "afterTrainer", moveId: 12455, do: [{ op: "upNext", who: "allies", cat: "phys", n: 1 }] }]
        },
        encoded: true, desc: "在訓練家使出招式時，會提高我方全體拍組的下次物理招式威力增強１階段。"
      }),
      tile(1024500315, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1024500316, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1024500317, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1024500318, -3, 4, 3, 36, { moveLevel: 1, moveId: 780, kind: "power", value: 2, name: "火焰球：威力+2" }),
      tile(1024500319, -2, 4, 3, 36, { moveLevel: 1, moveId: 780, kind: "power", value: 2, name: "火焰球：威力+2" }),
      tile(1024500320, -1, 4, 3, 36, { moveLevel: 1, moveId: 780, kind: "power", value: 2, name: "火焰球：威力+2" }),
      tile(1024500321, -3, 5, 8, 96, {
        moveLevel: 2, kind: "passive", name: "晴天時招式計量槽加速２",
        effect: { id: 12010202, gaugeAccel: [{ cond: "sunny", n: 2 }] }, encoded: true, desc: "當天氣為日照強烈時，招式計量槽會累積得較快。"
      }),
      tile(1024500322, -2, 5, 7, 84, {
        moveLevel: 2, moveId: 241, kind: "passive", name: "大晴天：招式後招式計量槽增加４",
        effect: {
          id: 12020104, notes: "50％機率，依「有機率的追加效果」設定（預設當作沒發生）。",
          triggers: [{ on: "afterMove", requireHit: true, moveId: 241, do: [{ op: "gauge", n: 1, chance: 0.5 }] }]
        },
        encoded: true, desc: "招式成功時，有５０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1024500323, -1, 5, 8, 96, {
        moveLevel: 2, kind: "passive", name: "晴天時ＨＰ回復１",
        effect: { id: 17040501, notes: "當天氣條件成立時，寶可夢每次行動後回復自己的ＨＰ：不影響輸出，未編碼。" }, encoded: false,
        desc: "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1024500324, -3, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "晴天時攻擊時防禦特防↓９",
        effect: {
          id: 18119209,
          triggers: [
            {
              on: "afterAttackHit", if: "sunny",
              do: [{ op: "stat", who: "hitTargets", stat: "def", n: -1 }, { op: "stat", who: "hitTargets", stat: "spd", n: -1 }]
            }
          ]
        },
        encoded: true, desc: "當天氣為日照強烈且使出招式攻擊成功時，會降低對手的防禦和特防１階段。"
      }),
      tile(1024500325, -2, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "晴天時拍組招式威力提升９",
        effect: { id: 16010409, notes: "等級 9 → +90%（官方效果資料 16010409）。", power: [{ cond: "sunny", scope: "sync", value: 0.9 }] },
        encoded: true, desc: "當天氣為日照強烈時，會提高拍組招式的威力。"
      }),
      tile(1024500326, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1024500327, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1024500328, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1024500329, 3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1024500330, 2, 2, 3, 36, { moveLevel: 1, moveId: 780, kind: "power", value: 2, name: "火焰球：威力+2" }),
      tile(1024500331, 1, 3, 3, 36, { moveLevel: 1, moveId: 780, kind: "power", value: 2, name: "火焰球：威力+2" }),
      tile(1024500332, 3, 2, 5, 60, { moveLevel: 2, moveId: 780, kind: "accuracy", value: 10, name: "火焰球：命中率+10" }),
      tile(1024500333, 2, 3, 7, 84, {
        moveLevel: 2, moveId: 780, kind: "passive", name: "火焰球：招式後招式計量槽增加３",
        effect: {
          id: 12020103, notes: "40％機率，依「有機率的追加效果」設定（預設當作沒發生）。",
          triggers: [{ on: "afterMove", requireHit: true, moveId: 780, do: [{ op: "gauge", n: 1, chance: 0.4 }] }]
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1024500334, 1, 4, 7, 84, {
        moveLevel: 2, moveId: 12455, kind: "passive", name: "要加快囉！：招式後招式次數回復２",
        effect: {
          id: 13060202,
          notes: "30％機率該招式的使用次數回復 1，依「有機率的追加效果」設定（預設當作沒發生）。訓練家招式和道具只會觸發 afterTrainer。",
          triggers: [{ on: "afterTrainer", moveId: 12455, do: [{ op: "restoreUse", moveId: 12455, n: 1, chance: 0.3 }] }]
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1024500335, 3, 3, 10, 120, {
        moveLevel: 3, moveId: 12455, kind: "passive", name: "要加快囉！：訓練家出招後賦予特殊增強(１)Ｇ９",
        effect: {
          id: 17046209,
          notes: "訓練家招式只會觸發 afterTrainer，所以用 afterTrainer 加 moveId。",
          triggers: [{ on: "afterTrainer", moveId: 12455, do: [{ op: "upNext", who: "allies", cat: "spec", n: 1 }] }]
        },
        encoded: true, desc: "在訓練家使出招式時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      }),
      tile(1024500336, 2, 4, 7, 84, { moveLevel: 3, kind: "stat", stat: "atk", value: 20, name: "攻擊+20" }),
      tile(1024500337, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1024500338, -3, 1, 5, 60, {
        moveLevel: 1, kind: "passive", name: "灼傷無效", effect: { id: 17010201, immune: ["burn"] }, encoded: true,
        desc: "不會陷入灼傷狀態。"
      }),
      tile(1024500339, -2, 0, 3, 36, { moveLevel: 1, moveId: 6101, kind: "power", value: 3, name: "爆烈火焰球：威力+3" }),
      tile(1024500340, -1, -1, 3, 36, { moveLevel: 1, moveId: 6101, kind: "power", value: 3, name: "爆烈火焰球：威力+3" }),
      tile(1024500341, -3, 0, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除妨害狀態", effect: { id: 17030301, cureFirst: "interference" },
        encoded: true, desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1024500342, -2, -1, 4, 48, { moveLevel: 2, kind: "stat", stat: "spe", value: 10, name: "速度+10" }),
      tile(1024500343, -1, -2, 8, 96, {
        moveLevel: 2, kind: "passive", name: "拍組極巨化招式後場地招式計量槽加速",
        effect: { id: 19029001, triggers: [{ on: "afterMax", do: [{ op: "gaugeAccelField" }] }] }, encoded: true,
        desc: "使出拍組極巨化招式後，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1024500344, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組極巨化招式後計數加速２",
        effect: { id: 15011702, triggers: [{ on: "afterMax", do: [{ op: "syncCd", n: -2 }] }] }, encoded: true,
        desc: "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      }),
      tile(1024500345, -2, -2, 8, 96, { moveLevel: 3, moveId: 7022, kind: "power", value: 100, name: "極巨火爆：威力+100" }),
      tile(1024500346, 0, 3, 5, 60, { moveLevel: 3, moveId: 114600, kind: "power", value: 25, name: "得到聲援而更有衝勁之火之衝擊：威力+25" }),
      tile(1024500347, 0, -3, 5, 60, { moveLevel: 3, moveId: 114600, kind: "power", value: 25, name: "得到聲援而更有衝勁之火之衝擊：威力+25" })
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
      "拍組分類 variety（繁星）：Trainer 表 exclusivity 5；體系 場地型、EX體系 輔助型（PoMaTools trainer.role 5、exRole 2）。首次推出日期 2024-12-10 取自 PoMaTools 的 _startDate（1733810400000，UTC）。EX 立繪只有圖片，不影響計算。role／exRole 以 PoMaTools 為準。",
      "極巨化：遊戲裡極巨化後第 1、3 招位置是「極巨火爆」（物理，7021）、第 2 招是極巨防壁；引擎把極巨化當成每場一次的單一行動，兩招都可以選：max 是極巨火爆，極巨防壁在 otherMax，它的效果未模擬。",
      "石盤「極巨火爆：威力+100」（cell 1024500345）在遊戲資料裡的 moveId 是 7022（特殊版極巨火爆，PoMaTools 同為 7022），但這組拍組的極巨化招式是 7021（物理版）。引擎以 moveId 對應，所以這格加成不會套在 7021 上；原樣保留資料，不擅自改 ID。",
      "PoMaTools 另列了 MonsterBase 2008150005（formId 90012「太晶屬性：岩石」）這一筆，但 MonsterVariation 只有極巨化（form 4）、沒有太晶化招式資料，PoMaTools features.tera 也是 false，所以不編碼太晶化。",
      "「得到聲援而更有衝勁之火之衝擊」沒有追加效果；爆烈火焰球與火焰球的「解除自己的冰凍狀態」以 thawsUser 表示。",
      "被動「自身引發晴天時場地變成伽勒爾鬥陣（防禦）」：以 selfSetWeather 加 setField sunny 觸發，鬥陣等級依隊伍裡伽勒爾標籤的拍組數（引擎上限 4）。",
      "「依攻擊升幅威力提升」依官方效果資料 13013401，招式每階 +5%、最多 +30%；「晴天時拍組招式威力提升９」等石盤依官方效果資料（９ → +90%）；通用型的「異常機率提升４」依官方效果資料編成 ×５（火焰球的灼傷 10% → 50%）。",
      "「招式後招式計量槽增加」（40％、50％）、「招式後招式次數回復」（30％）都依「有機率的追加效果」設定，預設當作沒發生。",
      "石盤未編碼：晴天時ＨＰ回復（不影響輸出）。",
      "專屬幸運技能：PotentialItem 以 trainerId 查得 1 種（itemId 540000000528，PotentialLot 707008，三選一）；其中「擊中要害時威力提升３」是引擎內建的通用幸運技能，不重複收錄；「天氣場地領域變化時…」兩種以場上有天氣／場地／領域（anyField）編碼，和其他拍組相同。",
      "道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
