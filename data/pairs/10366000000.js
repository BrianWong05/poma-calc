/* 生彩＆大力鱷 — 來源：brybry 遊戲資料表（trainerId 10366000000，初登場 v2.71.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10366000000",
    "releaseDate": "2026-08-14",
    "name": "生彩＆大力鱷",
    "short": "生彩",
    "mon": "大力鱷",
    "type": "water",
    "weak": "electric",
    "role": "sprint",
    "exRole": "strikeP",
    "rarity": 5,
    "category": "pokefairEx",
    "tags": [
      "水",
      "卡洛斯",
      "主角",
      "甜點愛好者"
    ],
    "themeSkills": [
      {
        "tag": "水",
        "atk": 24,
        "type": "water",
        "spe": 24
      },
      {
        "tag": "卡洛斯",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "主角",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "甜點愛好者",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        91,
        169,
        244,
        541,
        605,
        669,
        861
      ],
      "atk": [
        20,
        66,
        108,
        284,
        320,
        356,
        464
      ],
      "def": [
        17,
        38,
        56,
        133,
        149,
        165,
        213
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
        16,
        37,
        55,
        132,
        148,
        164,
        212
      ],
      "spe": [
        13,
        55,
        94,
        248,
        280,
        312,
        408
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 120
    },
    "moves": [
      {
        "id": 6218,
        "name": "巨顎之水流裂破",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】無降低對手的防禦２階段。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "water",
        "cat": "phys",
        "power": 200,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2,
            "chance": 1
          }
        ],
        "opensOnceStatRaised": "atk"
      },
      {
        "id": 8215,
        "name": "卡洛斯的熱情",
        "desc": "提高我方全體拍組的下次物理招式威力增強１階段。讓我方場地變成卡洛斯鬥陣（物理）。卡洛斯鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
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
            "n": 1,
            "cat": "phys",
            "who": "allies"
          },
          {
            "op": "circle",
            "key": "kalos_phys",
            "name": "卡洛斯鬥陣（物理）",
            "cat": "phys",
            "tag": "卡洛斯"
          }
        ]
      },
      {
        "id": 6219,
        "name": "暴流之水流噴射",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無自己發動拍組招式所需的行動數會減少２次。提高自己的下次拍組招式威力增強５階段。當大力鱷已經變成超級大力鱷時，威力還會再變成１．５倍。",
        "group": "buddy",
        "type": "water",
        "cat": "phys",
        "power": 250,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "opp1",
        "requires": {
          "k": "ownMoveUsed"
        },
        "requiresLabel": "自己要先使出招式",
        "onHit": [
          {
            "op": "syncCd",
            "n": -2
          },
          {
            "op": "upNext",
            "n": 5,
            "cat": "sync",
            "who": "self"
          }
        ],
        "powerIf": [
          {
            "cond": {
              "k": "mega"
            },
            "mult": 1.5,
            "label": "超級大力鱷"
          }
        ],
        "notes": "這是有快攻效果的招式。"
      },
      {
        "id": 13660,
        "name": "我要強勢地上囉！",
        "desc": "提高自己的攻擊６階段。提高自己的擊中要害率３階段。讓我方場地變成卡洛斯鬥陣（物理）。卡洛斯鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyField",
        "onUse": [
          {
            "op": "stat",
            "who": "self",
            "stat": "atk",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "circle",
            "key": "kalos_phys",
            "name": "卡洛斯鬥陣（物理）",
            "cat": "phys",
            "tag": "卡洛斯"
          }
        ]
      }
    ],
    "sync": {
      "id": 65400,
      "name": "愛著密阿雷的旅人之水流裂破",
      "desc": "變成超級大力鱷直到對戰結束。自己的攻擊提高得越多，威力就越大。",
      "group": "sync",
      "type": "water",
      "cat": "phys",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "powerByStatStage": "atk"
    },
    "max": null,
    "passives": [
      {
        "id": 29030601,
        "name": "卡洛斯的快攻",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。（多隊模式時，會讓我方隊伍在首次上場時發動拍組招式所需的行動數減少１次。）當我方隊伍中擁有卡洛斯標籤的拍組越多，此效果還會減少得越多。（每增加１對拍組，發動拍組招式所需的行動數－１次，最多可－３次。）當隊伍中存在多對擁有同名被動技能的拍組，效果不會重複發揮。",
        "teamOnce": "kalosRush",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1,
                "perTag": "卡洛斯",
                "perTagN": -1,
                "cap": 3
              }
            ]
          }
        ]
      },
      {
        "id": 99045501,
        "name": "超Ｚ隊的王牌",
        "desc": "我方隊伍使出拍組招式後，會減少自己的「卡洛斯的熱情」的使用次數１次並發揮下列所有效果。讓我方場地變成卡洛斯鬥陣（物理）。提高自己的下次物理招式威力增強２階段。提高我方全體拍組的下次物理招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSync",
            "do": [
              {
                "op": "spendUse",
                "moveId": 8215,
                "effects": [
                  {
                    "op": "circle",
                    "key": "kalos_phys",
                    "name": "卡洛斯鬥陣（物理）",
                    "cat": "phys",
                    "tag": "卡洛斯"
                  },
                  {
                    "op": "upNext",
                    "n": 2,
                    "cat": "phys",
                    "who": "self"
                  },
                  {
                    "op": "upNext",
                    "n": 1,
                    "cat": "phys",
                    "who": "allies"
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        "id": 99045601,
        "name": "一路過關斬將的實力",
        "desc": "首次使出拍組招式時，會讓對手全體拍組陷入物理招式爆擊狀態。首次使出拍組招式時，會提高自己的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "break",
                "who": "opps",
                "cat": "phys"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 16030509,
        "name": "鬥陣時拍組招式威力↑９",
        "desc": "當我方場地為任一鬥陣時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.9,
            "cond": "anyCircle"
          }
        ]
      }
    ],
    "saPassive": {
      "id": 32022901,
      "name": "提升１０倍的巨大顎",
      "desc": "當我方場地為任一鬥陣時，會提高我方全體拍組的拍組招式的威力。首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
      "power": [
        {
          "scope": "sync",
          "who": "allies",
          "value": 0.2,
          "cond": "anyCircle"
        }
      ],
      "alwaysCritScope": "moveAndSync",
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
      ],
      "notes": "PassiveSkillChild：16017302 鬥陣時拍組招式↑Ｇ2（我方全體拍組招式威力 +20%）、11010104 首次危機時ＨＰ回復４（firstPinch 觸發，回復最大 HP 的 40%，和冠軍瑪俐「尖釘的好勝」的回復量相同）、18051501 擊中要害化。"
    },
    "grid": [
      tile(1036600000, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1036600001, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1036600002, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1036600003, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1036600004, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1036600005, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1036600006, 0, -2, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除妨害狀態", effect: { cureFirst: "interference" }, encoded: true,
        desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1036600007, 0, -4, 10, 120, {
        moveLevel: 4, kind: "passive", name: "上場時拍組招式增強５",
        effect: { triggers: [{ on: "battleStart", do: [{ op: "upNext", n: 5, cat: "sync", who: "self" }] }] },
        encoded: true, desc: "上場時，會提高自己的下次拍組招式威力增強５階段。"
      }),
      tile(1036600008, 1, -4, 10, 120, {
        moveLevel: 5, kind: "passive", name: "首次拍組招式後物理增強３",
        effect: { triggers: [{ on: "afterSync", first: true, do: [{ op: "upNext", n: 3, cat: "phys", who: "self" }] }] },
        encoded: true, desc: "首次使出拍組招式時，會提高自己的下次物理招式威力增強３階段。"
      }),
      tile(1036600009, 0, 2, 7, 84, {
        moveLevel: 2, kind: "passive", name: "解除異常狀態", effect: { cureFirst: "abnormal" }, encoded: true,
        desc: "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      }),
      tile(1036600010, 0, 4, 10, 120, { moveLevel: 4, kind: "passive", name: "必中化", effect: { sureHit: true }, encoded: true, desc: "招式必定會命中。" }),
      tile(1036600011, -1, 4, 10, 120, {
        moveLevel: 5, kind: "passive", name: "卡洛斯鬥陣（物理）時間延長５",
        effect: { extends: [{ field: "circle", key: "kalos_phys", sec: 50 }] }, encoded: true,
        desc: "我方場地變成卡洛斯鬥陣（物理）的瞬間在場上時，會延長卡洛斯鬥陣（物理）的持續時間。"
      }),
      tile(1036600012, -4, 0, 0, 5, { moveLevel: 1, kind: "power", moveId: 65400, value: 30, name: "愛著密阿雷的旅人之水流裂破：威力+30" }),
      tile(1036600013, -4, 1, 0, 5, { moveLevel: 1, kind: "power", moveId: 65400, value: 30, name: "愛著密阿雷的旅人之水流裂破：威力+30" }),
      tile(1036600014, -4, 2, 0, 5, { moveLevel: 1, kind: "power", moveId: 65400, value: 30, name: "愛著密阿雷的旅人之水流裂破：威力+30" }),
      tile(1036600015, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1036600016, 3, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1036600017, 2, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6218, value: 2, name: "巨顎之水流裂破：威力+2" }),
      tile(1036600018, 1, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6218, value: 2, name: "巨顎之水流裂破：威力+2" }),
      tile(1036600019, 3, -3, 3, 36, { moveLevel: 2, kind: "power", moveId: 6218, value: 2, name: "巨顎之水流裂破：威力+2" }),
      tile(1036600020, 2, -3, 7, 84, {
        moveLevel: 2, moveId: 6218, kind: "passive", name: "巨顎之水流裂破：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6218, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1036600021, 1, -3, 4, 48, { moveLevel: 2, kind: "stat", stat: "spe", value: 10, name: "速度+10" }),
      tile(1036600022, 3, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊提升時威力提升３",
        effect: { power: [{ scope: "move", value: 0.3, cond: { k: "selfStatUp", stat: "atk" } }] }, encoded: true,
        desc: "當自己的攻擊提高時，會提高招式的威力。"
      }),
      tile(1036600023, 2, -4, 10, 120, {
        moveLevel: 3, moveId: 6218, kind: "passive", name: "巨顎之水流裂破：招式後招式計量槽增加９",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6218, do: [{ op: "gauge", n: 1, chance: 1 }] }] },
        encoded: true, desc: "招式成功時，會幫自己增加１條招式計量槽。"
      }),
      tile(1036600024, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1036600025, -3, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1036600026, -2, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6219, value: 2, name: "暴流之水流噴射：威力+2" }),
      tile(1036600027, -1, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6219, value: 2, name: "暴流之水流噴射：威力+2" }),
      tile(1036600028, -3, 3, 4, 48, { moveLevel: 2, kind: "stat", stat: "spe", value: 10, name: "速度+10" }),
      tile(1036600029, -2, 3, 7, 84, {
        moveLevel: 2, kind: "passive", name: "鬥陣時ＨＰ回復１", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1036600030, -1, 3, 7, 84, {
        moveLevel: 2, kind: "passive", name: "鬥陣時招式計量槽加速２", effect: { gaugeAccel: [{ n: 2, cond: "anyCircle" }] },
        encoded: true, desc: "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      }),
      tile(1036600031, -3, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依攻擊升幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "atk", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }] },
        encoded: true, desc: "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1036600032, -2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後計數加速１",
        effect: { triggers: [{ on: "afterSync", first: true, do: [{ op: "syncCd", n: -1 }] }] }, encoded: true,
        desc: "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1036600033, 1, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1036600034, 2, 1, 5, 60, { moveLevel: 1, kind: "passive", name: "畏縮無效", effect: { immune: ["flinch"] }, encoded: true, desc: "不會陷入畏縮狀態。" }),
      tile(1036600035, 3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1036600036, 1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1036600037, 2, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6219, value: 2, name: "暴流之水流噴射：威力+2" }),
      tile(1036600038, 3, 2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6219, value: 2, name: "暴流之水流噴射：威力+2" }),
      tile(1036600039, 1, 3, 7, 84, {
        moveLevel: 2, moveId: 6219, kind: "passive", name: "暴流之水流噴射：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6219, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1036600040, 2, 3, 7, 84, {
        moveLevel: 2, kind: "passive", name: "無傷上場時附帶回復", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "在ＨＰ全滿的狀態上場時，會讓自己變成附帶回復狀態。"
      }),
      tile(1036600041, 3, 3, 4, 48, { moveLevel: 2, kind: "stat", stat: "atk", value: 10, name: "攻擊+10" }),
      tile(1036600042, 1, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊時命中率下降４",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "acc", n: -1, chance: 0.5 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會降低對手的命中率１階段。"
      }),
      tile(1036600043, 2, 4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "攻擊時防禦下降９",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "def", n: -1, chance: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的防禦１階段。"
      }),
      tile(1036600044, -1, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1036600045, -2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1036600046, -3, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1036600047, -1, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1036600048, -2, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6218, value: 2, name: "巨顎之水流裂破：威力+2" }),
      tile(1036600049, -3, -2, 3, 36, { moveLevel: 1, kind: "power", moveId: 6218, value: 2, name: "巨顎之水流裂破：威力+2" }),
      tile(1036600050, -1, -3, 7, 84, {
        moveLevel: 2, moveId: 13660, kind: "passive", name: "我要強勢地上囉！：招式後下次效果絕佳威力提升９",
        effect: { triggers: [{ on: "afterTrainer", moveId: 13660, do: [{ op: "seNext", who: "self" }] }] },
        encoded: true, desc: "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      }),
      tile(1036600051, -2, -3, 8, 96, {
        moveLevel: 2, kind: "passive", name: "鬥陣時攻擊招式威力↓２", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1036600052, -3, -3, 7, 84, {
        moveLevel: 2, moveId: 13660, kind: "passive", name: "我要強勢地上囉！：招式後招式次數回復２",
        effect: { triggers: [{ on: "afterTrainer", moveId: 13660, do: [{ op: "restoreUse", moveId: 13660, n: 1, chance: 0.3 }] }] },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1036600053, -1, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "無傷上場時挺住", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "在ＨＰ全滿的狀態上場時，會讓自己變成挺住狀態。"
      }),
      tile(1036600054, -2, -4, 10, 120, {
        moveLevel: 3, kind: "passive", name: "擊中要害無效", effect: { notes: "對手攻擊不會擊中要害：引擎不計我方受到的傷害。" }, encoded: false,
        desc: "對手的攻擊不會擊中要害。"
      }),
      tile(1036600055, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 65400, value: 25, name: "愛著密阿雷的旅人之水流裂破：威力+25" }),
      tile(1036600056, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 65400, value: 25, name: "愛著密阿雷的旅人之水流裂破：威力+25" })
    ],
    "luckyExclusive": [
      {
        "id": 16030504,
        "name": "鬥陣時拍組招式威力↑４",
        "desc": "當我方場地為任一鬥陣時，會提高拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": "anyCircle"
          }
        ],
        "key": "arcLucky16030504"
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
        "id": 15014501,
        "name": "首次上場時＆首次拍組招式後計數加速１",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
          }
        ],
        "key": "arcLucky15014501"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
