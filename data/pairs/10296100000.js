/* 美極套裝奇樹＆猛雷鼓 — 來源：brybry 遊戲資料表（trainerId 10296100000，初登場 v2.56.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10296100000",
    "releaseDate": "2025-04-25",
    "name": "美極套裝奇樹＆猛雷鼓",
    "short": "美極套裝奇樹",
    "mon": "猛雷鼓",
    "type": "electric",
    "weak": "ground",
    "role": "field",
    "exRole": "sprint",
    "rarity": 5,
    "category": "pokefair",
    "tags": [
      "電",
      "帕底亞",
      "道館館主",
      "美極套裝",
      "表演家"
    ],
    "themeSkills": [
      {
        "tag": "電",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "帕底亞",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "道館館主",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "美極套裝",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "表演家",
        "hp": 8,
        "spe": 8
      }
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
        12,
        52,
        91,
        245,
        277,
        309,
        405
      ],
      "def": [
        14,
        37,
        58,
        135,
        151,
        167,
        215
      ],
      "spa": [
        16,
        63,
        108,
        284,
        320,
        356,
        464
      ],
      "spd": [
        13,
        36,
        57,
        134,
        150,
        166,
        214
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
        "id": 87,
        "name": "打雷",
        "desc": "當天氣為下雨時，攻擊必定會命中。有３０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "spec",
        "power": 124,
        "acc": 70,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "paralysis",
            "chance": 0.3
          }
        ],
        "sureHitIf": {
          "k": "weather",
          "key": "rain"
        }
      },
      {
        "id": 19170,
        "name": "驅勁能量",
        "desc": "分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "upNext",
            "n": 1,
            "cat": "phys",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 1,
            "cat": "spec",
            "who": "self"
          }
        ]
      },
      {
        "id": 6123,
        "name": "迅雷★電電百分百",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】自己的特攻未處於提高狀態時讓對手陷入畏縮狀態。首次使出此招式攻擊成功時，會將場地變成ＥＸ電氣場地。提高我方全體拍組的下次拍組招式威力增強２階段。",
        "group": "buddy",
        "type": "electric",
        "cat": "spec",
        "power": 180,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "onUse": [
          {
            "op": "upNext",
            "n": 2,
            "cat": "sync",
            "who": "allies"
          }
        ],
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 1
          }
        ],
        "requiresRaisedStat": "spa",
        "onFirstHit": [
          {
            "op": "terrain",
            "type": "electric",
            "ex": true
          }
        ],
        "notes": "這是有快攻效果的招式。"
      },
      {
        "id": 12966,
        "name": "耀眼的小燈泡～！",
        "desc": "我方發動拍組招式所需的行動數會減少１次。提高我方的特攻４階段。提高我方的擊中要害率３階段。",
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
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 4,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3,
            "chance": 1
          }
        ]
      }
    ],
    "sync": {
      "id": 113800,
      "name": "在限定直播時亮相之迅雷",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "electric",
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
        "id": 25010301,
        "name": "古代的雷鳴",
        "desc": "當自己使出「驅勁能量」或我方將天氣變成日照強烈時，會幫自己有快攻效果的招式的使用次數回復１次。",
        "triggers": [
          {
            "on": "afterTrainer",
            "moveId": 19170,
            "do": [
              {
                "op": "restoreUse",
                "moveId": 6123,
                "n": 1
              }
            ]
          },
          {
            "on": "teamSetWeather",
            "if": {
              "k": "setField",
              "key": "sunny"
            },
            "do": [
              {
                "op": "restoreUse",
                "moveId": 6123,
                "n": 1
              }
            ]
          }
        ]
      },
      {
        "id": 18121009,
        "name": "我方引發天氣／場地／領域時５種能力中其中１種２↑Ｇ９",
        "desc": "當我方使天氣、場地或領域生效時，會提高我方全體拍組的攻擊、防禦、特攻、特防、速度中的一種能力２階段。",
        "triggers": [
          {
            "on": "teamSetWeather",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe"
                ],
                "n": 2
              }
            ]
          },
          {
            "on": "teamSetTerrain",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe"
                ],
                "n": 2
              }
            ]
          },
          {
            "on": "teamSetZone",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "randomStat": [
                  "atk",
                  "def",
                  "spa",
                  "spd",
                  "spe"
                ],
                "n": 2
              }
            ]
          }
        ],
        "notes": "「攻擊、防禦、特攻、特防、速度中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
      },
      {
        "id": 13030101,
        "name": "必中化",
        "desc": "招式必定會命中。",
        "sureHit": true
      }
    ],
    "saPassive": {
      "id": 32020301,
      "name": "趕緊存在腦海的資料夾吧～！",
      "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。當場地為電氣場地時，會提高我方全體拍組的招式的威力。在訓練家使出招式時，會提高自己的下次特殊招式威力增強１階段。",
      "triggers": [
        {
          "on": "afterTrainer",
          "firstForTrigger": true,
          "do": [
            {
              "op": "syncCd",
              "n": -1
            }
          ]
        },
        {
          "on": "afterTrainer",
          "do": [
            {
              "op": "upNext",
              "n": 1,
              "cat": "spec",
              "who": "self"
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "move",
          "who": "allies",
          "value": 0.2,
          "cond": {
            "k": "terrain",
            "type": "electric"
          }
        }
      ]
    },
    "grid": [
      tile(1800101428, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101429, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101430, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101431, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101432, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101433, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101434, 0, 2, 5, 60, { moveLevel: 2, kind: "passive", name: "混亂無效", effect: { immune: ["confusion"] }, encoded: true, desc: "不會陷入混亂狀態。" }),
      tile(1800101435, 0, 4, 10, 120, {
        moveLevel: 4, kind: "passive", name: "上場時賦予特殊增強Ｇ１",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "upNext", n: 1, cat: "spec", who: "allies" }] }] },
        encoded: true, desc: "上場時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      }),
      tile(1800101436, 0, 5, 10, 120, {
        moveLevel: 5, kind: "passive", name: "拍組招式後同步招式次數回復１",
        effect: { triggers: [{ on: "afterSync", do: [{ op: "restoreUse", moveId: 6123, n: 1 }] }] }, encoded: true,
        desc: "使出拍組招式後，會幫自己的同步招式的使用次數回復１次。"
      }),
      tile(1800101437, 0, -2, 5, 60, { moveLevel: 2, kind: "passive", name: "麻痺無效", effect: { immune: ["paralysis"] }, encoded: true, desc: "不會陷入麻痺狀態。" }),
      tile(1800101438, -1, -3, 10, 120, {
        moveLevel: 4, moveId: 6123, kind: "passive", name: "迅雷★電電百分百：招式後賦予拍組招式增強(１)Ｇ９",
        effect: {
          triggers: [{ on: "afterMove", requireHit: true, moveId: 6123, do: [{ op: "upNext", n: 1, cat: "sync", who: "allies" }] }]
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的下次拍組招式威力增強１階段。"
      }),
      tile(1800101439, 1, -4, 10, 120, {
        moveLevel: 5, kind: "passive", name: "對手妨害狀態時威力↑Ｇ２",
        effect: { power: [{ scope: "move", value: 0.2, cond: "targetInterference", who: "allies" }] }, encoded: true,
        desc: "當攻擊對象陷入畏縮、混亂或束縛狀態時，會提高我方全體拍組的招式的威力。"
      }),
      tile(1800101440, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101441, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101442, 2, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101443, 1, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 87, value: 3, name: "打雷：威力+3" }),
      tile(1800101444, 1, -3, 8, 96, {
        moveLevel: 2, kind: "passive", name: "攻擊妨害狀態對手時ＨＰ回復９", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會回復自己的ＨＰ。"
      }),
      tile(1800101445, 2, -3, 7, 84, {
        moveLevel: 2, moveId: 87, kind: "passive", name: "打雷：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 87, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800101446, 3, -3, 3, 36, { moveLevel: 2, kind: "power", moveId: 87, value: 3, name: "打雷：威力+3" }),
      tile(1800101447, 2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊時賦予１種妨害狀態９",
        effect: {
          triggers: [{ on: "afterAttackHit", do: [{ op: "status", who: "hitTargets", randomKind: ["flinch", "confusion", "trap"] }] }],
          notes: "「畏縮、混亂或束縛中的任一狀態」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "使出招式攻擊成功時，會讓對手陷入畏縮、混亂或束縛中的任一狀態。"
      }),
      tile(1800101448, 3, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "拍組招式瞄準要害１", effect: { critStage: [{ scope: "sync", n: 1 }] },
        encoded: true, desc: "使出拍組招式攻擊時，容易擊中要害。"
      }),
      tile(1800101449, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101450, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101451, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101452, -3, 4, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101453, -2, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 87, value: 3, name: "打雷：威力+3" }),
      tile(1800101454, -1, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 87, value: 3, name: "打雷：威力+3" }),
      tile(1800101455, -3, 5, 3, 36, { moveLevel: 2, kind: "power", moveId: 87, value: 3, name: "打雷：威力+3" }),
      tile(1800101456, -2, 5, 7, 84, {
        moveLevel: 2, moveId: 12966, kind: "passive", name: "耀眼的小燈泡～！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 12966, do: [{ op: "restoreUse", moveId: 12966, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800101457, -1, 5, 7, 84, {
        moveLevel: 2, moveId: 87, kind: "passive", name: "打雷：異常機率提升３",
        effect: { statusChanceMultiplier: 4, statusFamily: "abnormal", notes: "依官方效果資料 22010103，成功率變成 4 倍。" },
        encoded: true, desc: "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。"
      }),
      tile(1800101458, -3, 6, 10, 120, {
        moveLevel: 3, moveId: 87, kind: "passive", name: "打雷：攻擊麻痺中的對手時防禦特防下降９",
        effect: {
          triggers: [
            {
              on: "afterAttackHit", if: { k: "targetStatusKind", kind: "paralysis" }, moveId: 87,
              do: [
                { op: "stat", who: "hitTargets", stat: "def", n: -1, chance: 1 },
                { op: "stat", who: "hitTargets", stat: "spd", n: -1, chance: 1 }
              ]
            }
          ]
        },
        encoded: true, desc: "當對手陷入麻痺狀態且使出招式攻擊成功時，會降低對手的防禦和特防１階段。"
      }),
      tile(1800101459, -2, 6, 10, 120, {
        moveLevel: 3, moveId: 87, kind: "passive", name: "打雷：攻擊麻痺中的對手時下次不消耗計量槽９",
        effect: {
          triggers: [
            {
              on: "afterAttackHit", if: { k: "targetStatusKind", kind: "paralysis" }, moveId: 87,
              do: [{ op: "freeNext", who: "self" }]
            }
          ]
        },
        encoded: true,
        desc: "當對手陷入麻痺狀態且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。"
      }),
      tile(1800101460, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1800101461, 2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101462, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1800101463, 3, 1, 5, 60, { moveLevel: 1, kind: "passive", name: "特攻下降無效", effect: { statImmune: ["spa"] }, encoded: true, desc: "特攻不會降低。" }),
      tile(1800101464, 2, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6123, value: 3, name: "迅雷★電電百分百：威力+3" }),
      tile(1800101465, 1, 3, 3, 36, { moveLevel: 1, kind: "power", moveId: 6123, value: 3, name: "迅雷★電電百分百：威力+3" }),
      tile(1800101466, 3, 2, 3, 36, { moveLevel: 2, kind: "power", moveId: 6123, value: 3, name: "迅雷★電電百分百：威力+3" }),
      tile(1800101467, 2, 3, 7, 84, {
        moveLevel: 2, moveId: 6123, kind: "passive", name: "迅雷★電電百分百：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6123, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800101468, 1, 4, 8, 96, {
        moveLevel: 2, kind: "passive", name: "電氣場地時妨害狀態無效",
        effect: { immune: ["flinch", "confusion", "trap"], immuneIf: { k: "terrain", type: "electric" } },
        encoded: true, desc: "當場地為電氣場地時，不會陷入畏縮、混亂或束縛狀態。"
      }),
      tile(1800101469, 3, 3, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次上場時計數加速１",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "syncCd", n: -1 }] }] }, encoded: true,
        desc: "首次上場時，發動拍組招式所需的行動數會減少１次。"
      }),
      tile(1800101470, 2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "電氣場地時威力提升５",
        effect: { power: [{ scope: "move", value: 0.5, cond: { k: "terrain", type: "electric" } }] }, encoded: true,
        desc: "當場地為電氣場地時，會提高招式的威力。"
      }),
      tile(1800101471, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1800101472, -3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1800101473, -2, 0, 2, 24, { moveLevel: 1, kind: "stat", stat: "spa", value: 5, name: "特攻+5" }),
      tile(1800101474, -1, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 6123, value: 3, name: "迅雷★電電百分百：威力+3" }),
      tile(1800101475, -3, 0, 3, 36, { moveLevel: 2, kind: "power", moveId: 6123, value: 3, name: "迅雷★電電百分百：威力+3" }),
      tile(1800101476, -2, -1, 7, 84, {
        moveLevel: 2, moveId: 19170, kind: "passive", name: "驅勁能量：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 19170, do: [{ op: "restoreUse", moveId: 19170, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800101477, -1, -2, 9, 108, {
        moveLevel: 2, kind: "passive", name: "電氣場地時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "terrain", type: "electric" } }] }, encoded: true,
        desc: "當場地為電氣場地時，招式計量槽會累積得較快。"
      }),
      tile(1800101478, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依特攻升幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "spa", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }] },
        encoded: true, desc: "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1800101479, -2, -2, 10, 120, {
        moveLevel: 3, moveId: 6123, kind: "passive", name: "迅雷★電電百分百：快攻招式後能力下降２階段９",
        effect: {
          triggers: [
            {
              on: "afterMove", moveId: 6123,
              do: [{ op: "stat", who: "moveTargets", randomStat: ["atk", "def", "spa", "spd", "spe", "acc", "eva"], n: -2 }]
            }
          ],
          notes: "「有快攻效果的招式」是迅雷★電電百分百（6123，被動「古代的雷鳴」回復使用次數的也是它）。「攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。"
        },
        encoded: true,
        desc: "當使出有快攻效果的招式時，會降低對手的攻擊、防禦、特攻、特防、速度、命中率和閃避率中的一種能力２階段。"
      }),
      tile(1800101480, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 113800, value: 25, name: "在限定直播時亮相之迅雷：威力+25" }),
      tile(1800101481, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 113800, value: 25, name: "在限定直播時亮相之迅雷：威力+25" })
    ],
    "luckyExclusive": [
      {
        "id": 17068709,
        "name": "訓練家招式後賦予特殊增強(１)９",
        "desc": "在訓練家使出招式時，會提高自己的下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17068709"
      },
      {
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
        "key": "arcLucky12012502"
      },
      {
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
        "key": "arcLucky16030702"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
