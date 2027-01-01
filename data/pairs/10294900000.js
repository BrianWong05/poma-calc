/* 阿爾套裝古魯夏＆浩大鯨 — 來源：brybry 遊戲資料表（trainerId 10294900000，2026-12-23 取得，v2.76.0 新增，首次推出 2027-01-17）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, name: data.name, energy, orbs, ...data });
  const PAIR = {
    "id": "10294900000",
    "releaseDate": "2027-01-17",
    "name": "阿爾套裝古魯夏＆浩大鯨",
    "short": "阿爾套裝古魯夏",
    "mon": "浩大鯨",
    "type": "ice",
    "weak": "steel",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "support",
    "tags": [
      "冰",
      "帕底亞",
      "道館館主",
      "阿爾套裝",
      "圍巾"
    ],
    "themeSkills": [
      {"tag": "冰", "hp": 24, "type": "ice", "atk": 24},
      {"tag": "帕底亞", "hp": 7, "atk": 4},
      {"tag": "道館館主", "hp": 7, "atk": 4},
      {"tag": "阿爾套裝", "hp": 8, "atk": 5},
      {"tag": "圍巾", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        117,
        195,
        270,
        567,
        631,
        695,
        887
      ],
      "atk": [
        13,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "def": [
        25,
        68,
        107,
        261,
        293,
        325,
        421
      ],
      "spa": [
        13,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "spd": [
        24,
        67,
        106,
        260,
        292,
        324,
        420
      ],
      "spe": [
        12,
        55,
        94,
        259,
        295,
        331,
        439
      ]
    },
    "moves": [
      {
        "id": 6253,
        "name": "冰凍牙・神牙",
        "desc": "【開放條件】對手的場地上有屬性抵抗降低的寶可夢時【封印條件】無有１０％的機率會讓對手陷入畏縮狀態。有１０％的機率會讓對手陷入冰凍狀態。即使對象為複數，招式的威力與追加效果的成功率也不會降低。提高我方全體拍組的防禦和特防２階段。",
        "group": "buddy",
        "type": "ice",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "requires": {
          "k": "enemyRebuff"
        },
        "requiresLabel": "對手的場地上有屬性抵抗降低的寶可夢時",
        "opensOnce": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.1
          },
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze",
            "chance": 0.1
          },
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
        ],
        "notes": "畏縮和冰凍各 10% 機率，依「有機率的追加效果」設定（預設當作沒發生）；打全體時機率不會降低。"
      },
      {
        "id": 19180,
        "name": "活力塊",
        "desc": "讓我方變成挺住後重振旗鼓狀態。",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 1,
        "uses": 1,
        "target": "ally1",
        "notes": "「讓我方變成挺住後重振旗鼓狀態」只影響我方生存，未模擬。"
      },
      {
        "id": 6254,
        "name": "冰凍光束・聖冷",
        "desc": "【開放條件】自己的防禦處於提高狀態時【封印條件】無讓對手陷入冰凍狀態。首次使出此招式攻擊成功時，會將領域變成ＥＸ冰柱領域。（ＥＸ冰柱領域會提高冰屬性的攻擊的威力。）自己發動拍組招式所需的行動數會減少１次。分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "group": "buddy",
        "type": "ice",
        "cat": "spec",
        "power": 200,
        "acc": 100,
        "gauge": 2,
        "uses": 2,
        "target": "opp1",
        "opensOnceStatRaised": "def",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "freeze"
          },
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "phys",
            "n": 2
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 2
          }
        ],
        "onFirstHit": [
          {
            "op": "zone",
            "type": "ice",
            "ex": true
          }
        ]
      },
      {
        "id": 12949,
        "name": "雪啊，結晶啊",
        "desc": "回復自己的ＨＰ，約為自己最大ＨＰ的３０％。還會再回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。解除我方全體拍組的異常狀態與畏縮、混亂和束縛狀態。讓我方全體拍組變成附帶回復狀態。",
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
            "op": "healMaxHp",
            "percent": 30
          },
          {
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          },
          {
            "op": "cure",
            "who": "allies"
          }
        ],
        "notes": "「讓我方全體拍組變成附帶回復狀態」只影響我方 HP，未模擬。"
      }
    ],
    "sync": {
      "id": 127300,
      "name": "雨露霜雪的神招之雪崩",
      "desc": "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
      "group": "sync",
      "type": "ice",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "afterSync": [
        {
          "op": "healMaxHp",
          "who": "allies",
          "percent": 20
        }
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 29011701,
        "name": "冰柱神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有冰標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.1,
            "tag": "冰",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 29021701,
        "name": "冰柱制裁",
        "desc": "首次上場時，會提高我方全體拍組的冰屬性抵抗１階段。首次上場時，會降低對手全體拍組的冰屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "ice",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "提高我方的屬性抵抗：不計算我方受到的傷害。"
      },
      {
        "id": 99053101,
        "name": "開拓未來的熱情",
        "desc": "當天氣為冰雹時，會提高我方全體拍組的拍組招式的威力。當天氣為冰雹時，會減輕我方受到招式或拍組招式攻擊時的傷害。我方全體拍組不會受到冰雹所造成的傷害。",
        "power": [
          {
            "scope": "sync",
            "who": "allies",
            "value": 0.5,
            "cond": {
              "k": "weather",
              "key": "hail"
            }
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。不會受到冰雹的傷害：不計算我方受到的傷害。",
        "notes": "PassiveSkillChild：16018505 冰雹時拍組招式威力↑Ｇ５（官方效果資料：我方全體拍組招式威力 +50%）。"
      },
      {
        "id": 99053201,
        "name": "雪靜靜地堆積",
        "desc": "當我方使冰柱領域生效時，會將天氣變成冰雹。當我方使天氣、場地或領域生效時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "teamSetZone",
            "zoneType": "ice",
            "do": [
              {
                "op": "weather",
                "key": "hail",
                "ex": false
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
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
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
              },
              {
                "op": "upNext",
                "who": "allies",
                "cat": "spec",
                "n": 1
              }
            ]
          },
          {
            "on": "teamSetWeather",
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
        "notes": "PassiveSkillChild：19072501 我方引發冰柱領域時變成冰雹、17085009 我方引發天氣／場地／領域時賦予物理／特殊增強(１)Ｇ９。由冰柱領域帶出的冰雹也算我方使天氣生效，所以變成冰柱領域時共提高 2 階（推測，沒有在遊戲裡實測）。"
      },
      {
        "id": 19072401,
        "name": "冰雹＆冰柱領域時間延長３",
        "desc": "天氣變成冰雹的瞬間在場上時，會延長冰雹的持續時間。領域變成冰柱領域的瞬間在場上時，會延長冰柱領域的持續時間。",
        "extends": [
          {
            "field": "weather",
            "key": "hail",
            "sec": 30
          },
          {
            "field": "zone",
            "key": "ice",
            "sec": 30
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1029490000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1029490001, 1, 0, 0, 5, { name: "攻擊+5", kind: "stat", stat: "atk", value: 5 }),
      tile(1029490002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1029490003, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1029490004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1029490005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1029490006, 0, -2, 0, 5, { name: "HP+40", moveLevel: 2, kind: "stat", stat: "hp", value: 40 }),
      tile(1029490007, 0, -3, 0, 5, { name: "雨露霜雪的神招之雪崩：威力+50", moveLevel: 3, kind: "power", moveId: 127300, value: 50 }),
      tile(1029490008, 0, -4, 0, 5, {
        name: "冰凍光束・聖冷：首次招式後招式次數回復１", moveLevel: 4, kind: "passive", moveId: 6254,
        effect: {
          id: 16021201,
          triggers: [
            {
              on: "afterMove", requireHit: true, moveId: 6254, firstMoveUse: true,
              do: [{ op: "restoreUse", moveId: 6254, n: 1 }]
            }
          ]
        },
        encoded: true, desc: "首次招式成功時，會幫該招式的使用次數回復１次。"
      }),
      tile(1029490009, 0, -5, 0, 5, {
        name: "首次拍組招式後計數加速３＆變成冰柱領域", moveLevel: 5, kind: "passive",
        effect: {
          id: 19074701,
          triggers: [{ on: "afterSync", first: true, do: [{ op: "syncCd", n: -3 }, { op: "zone", type: "ice", ex: false }] }]
        },
        encoded: true,
        desc: "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少３次。首次使出拍組招式時，會將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）"
      }),
      tile(1029490010, 1, -2, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1029490011, 2, -2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1029490012, 3, -2, 5, 60, { name: "畏縮無效", kind: "passive", effect: { id: 17010801, immune: ["flinch"] }, encoded: true, desc: "不會陷入畏縮狀態。" }),
      tile(1029490013, 2, -3, 3, 36, { name: "冰凍光束・聖冷：威力+4", kind: "power", moveId: 6254, value: 4 }),
      tile(1029490014, 3, -3, 3, 36, { name: "冰凍光束・聖冷：威力+4", kind: "power", moveId: 6254, value: 4 }),
      tile(1029490015, 2, -4, 8, 96, {
        name: "首次拍組招式後場地招式計量槽加速", moveLevel: 2, kind: "passive",
        effect: { id: 19020501, triggers: [{ on: "afterSync", first: true, do: [{ op: "gaugeAccelField" }] }] },
        encoded: true, desc: "首次使出拍組招式時，會讓我方場地變成招式計量槽加速狀態。"
      }),
      tile(1029490016, 3, -4, 8, 96, {
        name: "冰雹時招式計量槽加速２", moveLevel: 2, kind: "passive",
        effect: { id: 12010502, gaugeAccel: [{ n: 2, cond: { k: "weather", key: "hail" } }] }, encoded: true,
        desc: "當天氣為冰雹時，招式計量槽會累積得較快。"
      }),
      tile(1029490017, 3, -5, 8, 96, {
        name: "攻擊時要害率提升Ｇ９", moveLevel: 2, kind: "passive",
        effect: { id: 18097209, triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "allies", stat: "crit", n: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會提高我方全體拍組的擊中要害率１階段。"
      }),
      tile(1029490018, 1, -4, 10, 120, {
        name: "擊中要害無效", moveLevel: 3, kind: "passive", effect: { id: 21010101, notes: "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未模擬。" },
        encoded: false, desc: "對手的攻擊不會擊中要害。"
      }),
      tile(1029490019, 2, -5, 10, 120, {
        name: "首次拍組招式後下次吸引全體招式", moveLevel: 3, kind: "passive",
        effect: { id: 17101101, notes: "下次吸引全體招式狀態：只影響對手攻擊的對象，未模擬。" }, encoded: false,
        desc: "首次使出拍組招式時，會讓自己變成下次吸引全體招式狀態。"
      }),
      tile(1029490020, -2, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1029490021, -1, 2, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1029490022, -2, 3, 3, 36, { name: "冰凍牙・神牙：威力+4", kind: "power", moveId: 6253, value: 4 }),
      tile(1029490023, -1, 3, 3, 36, { name: "冰凍牙・神牙：威力+4", kind: "power", moveId: 6253, value: 4 }),
      tile(1029490024, -1, 4, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1029490025, -3, 3, 8, 96, {
        name: "攻擊時攻擊提升Ｇ９", moveLevel: 2, kind: "passive",
        effect: { id: 18111509, triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "allies", stat: "atk", n: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會提高我方全體拍組的攻擊１階段。"
      }),
      tile(1029490026, -3, 4, 8, 96, {
        name: "攻擊時特攻提升Ｇ９", moveLevel: 2, kind: "passive",
        effect: { id: 18111609, triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "allies", stat: "spa", n: 1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會提高我方全體拍組的特攻１階段。"
      }),
      tile(1029490027, -2, 4, 7, 84, {
        name: "冰凍牙・神牙：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 6253,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 6253, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1029490028, -3, 5, 10, 120, {
        name: "首次上場時拍組招式增強Ｇ５", moveLevel: 3, kind: "passive",
        effect: { id: 17087305, triggers: [{ on: "battleStart", do: [{ op: "upNext", who: "allies", cat: "sync", n: 5 }] }] },
        encoded: true, desc: "首次上場時，會提高我方全體拍組的下次拍組招式威力增強５階段。"
      }),
      tile(1029490029, -2, 5, 10, 120, {
        name: "冰凍牙・神牙：異常狀態妨害機率提升２", moveLevel: 3, kind: "passive", moveId: 6253,
        effect: { id: 22010602, statusChanceMultiplier: 3, notes: "異常狀態妨害機率提升２：依官方效果資料 22010602，成功率變成 3 倍（冰凍牙・神牙的畏縮和冰凍 10% → 30%）。" },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入異常狀態，或畏縮、混亂、束縛的狀態變化時，會提高該追加效果的成功率。"
      }),
      tile(1029490030, 2, 0, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1029490031, 1, 1, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1029490032, 2, 1, 3, 36, { name: "冰凍光束・聖冷：威力+4", kind: "power", moveId: 6254, value: 4 }),
      tile(1029490033, 1, 2, 3, 36, { name: "冰凍光束・聖冷：威力+4", kind: "power", moveId: 6254, value: 4 }),
      tile(1029490034, 1, 3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1029490035, 3, 0, 3, 36, { name: "冰凍光束・聖冷：威力+4", moveLevel: 2, kind: "power", moveId: 6254, value: 4 }),
      tile(1029490036, 3, 1, 7, 84, {
        name: "解除妨害狀態", moveLevel: 2, kind: "passive", effect: { id: 17030301, cureFirst: "interference" },
        encoded: true, desc: "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      }),
      tile(1029490037, 2, 2, 7, 84, {
        name: "冰凍光束・聖冷：招式後招式計量槽增加３", moveLevel: 2, kind: "passive", moveId: 6254,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 6254, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1029490038, 3, 2, 10, 120, {
        name: "攻擊時攻擊下降９", moveLevel: 3, kind: "passive",
        effect: { id: 18048309, triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "atk", n: -1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      }),
      tile(1029490039, 2, 3, 10, 120, {
        name: "攻擊時特攻下降９", moveLevel: 3, kind: "passive",
        effect: { id: 18105909, triggers: [{ on: "afterAttackHit", do: [{ op: "stat", who: "hitTargets", stat: "spa", n: -1 }] }] },
        encoded: true, desc: "使出招式攻擊成功時，會降低對手的特攻１階段。"
      }),
      tile(1029490040, -2, 0, 3, 36, { name: "冰凍牙・神牙：威力+4", kind: "power", moveId: 6253, value: 4 }),
      tile(1029490041, -1, -1, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1029490042, -3, 1, 5, 60, { name: "冰凍無效", kind: "passive", effect: { id: 17010401, immune: ["freeze"] }, encoded: true, desc: "不會陷入冰凍狀態。" }),
      tile(1029490043, -3, 0, 3, 36, { name: "冰凍牙・神牙：威力+4", kind: "power", moveId: 6253, value: 4 }),
      tile(1029490044, -2, -1, 3, 36, { name: "冰凍牙・神牙：威力+4", kind: "power", moveId: 6253, value: 4 }),
      tile(1029490045, -3, -1, 8, 96, {
        name: "冰雹時ＨＰ回復１", moveLevel: 2, kind: "passive",
        effect: { id: 17040301, notes: "每次行動後回復自己的 HP：只影響我方 HP，未模擬。" }, encoded: false,
        desc: "當天氣為冰雹時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1029490046, -2, -2, 8, 96, {
        name: "首次危機時ＨＰ回復２", moveLevel: 2, kind: "passive",
        effect: { id: 11010102, triggers: [{ on: "firstPinch", do: [{ op: "healMaxHp", percent: 20 }] }] },
        encoded: true, desc: "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的２０％。"
      }),
      tile(1029490047, -3, -2, 8, 96, {
        name: "冰柱領域時攻擊招式↓２", moveLevel: 2, kind: "passive",
        effect: { id: 13024802, notes: "減輕受到招式攻擊時的傷害：只影響我方受到的傷害，未模擬。" }, encoded: false,
        desc: "當領域為冰柱領域時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1029490048, -1, -3, 10, 120, {
        name: "冰柱領域時異常無效Ｇ", moveLevel: 3, kind: "passive",
        effect: {
          id: 17013601, teamImmune: ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          immuneIf: { k: "zone", type: "ice" }
        },
        encoded: true, desc: "當領域為冰柱領域時，我方全體拍組不會陷入異常狀態。"
      }),
      tile(1029490049, -2, -3, 10, 120, {
        name: "雪啊，結晶啊：首次招式後招式次數回復１", moveLevel: 3, kind: "passive", moveId: 12949,
        effect: {
          id: 16021201,
          triggers: [{ on: "afterTrainer", moveId: 12949, firstMoveUse: true, do: [{ op: "restoreUse", moveId: 12949, n: 1 }] }]
        },
        encoded: true, desc: "首次招式成功時，會幫該招式的使用次數回復１次。"
      }),
      tile(1029490050, 3, -1, 5, 60, { name: "雨露霜雪的神招之雪崩：威力+25", moveLevel: 3, kind: "power", moveId: 127300, value: 25 }),
      tile(1029490051, -3, 2, 5, 60, { name: "雨露霜雪的神招之雪崩：威力+25", moveLevel: 3, kind: "power", moveId: 127300, value: 25 })
    ],
    "luckyExclusive": [
      {
        "id": 11013909,
        "name": "攻擊時ＨＰ回復９",
        "desc": "使出招式攻擊成功時，會回復自己的ＨＰ。",
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。",
        "notes": "專用潛能餅乾（itemId 540000000708，PotentialLot 812005）。",
        "key": "arcLucky11013909"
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
                "n": 1
              }
            ]
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 542000000112，PotentialLot 707028，三選一之一）。",
        "key": "arcLucky12020109"
      },
      {
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ３",
        "desc": "首次上場時，會提高我方全體拍組的下次拍組招式威力增強３階段。",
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
        "notes": "塔專用潛能餅乾（itemId 542000000112，PotentialLot 707028，三選一之一）。",
        "key": "arcLucky17087303"
      }
    ],
    "notes": [
      "沒有模擬的部分：我方的屬性抵抗、受到的傷害減輕、冰雹造成的傷害、對手的要害判定、下次吸引全體招式狀態、挺住後重振旗鼓狀態、附帶回復狀態、行動後回復 HP、幸運技能「攻擊時ＨＰ回復９」；石盤保留了這些格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
