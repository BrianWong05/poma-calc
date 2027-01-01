/* 青綠（2026週年慶）＆快龍 — 來源：brybry 遊戲資料表（trainerId 10021400000，初登場 v2.72.0） */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, energy, orbs, x, y: 0 - x - z, z, ...data });
  const PAIR = {
    "id": "10021400000",
    "releaseDate": "2026-08-28",
    "name": "青綠（2026週年慶）＆快龍",
    "short": "青綠（2026週年慶）",
    "mon": "快龍",
    "type": "flying",
    "weak": "ice",
    "role": "strikeP",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "field",
    "tags": [
      "飛行",
      "關都",
      "勁敵",
      "季節服裝",
      "披風"
    ],
    "themeSkills": [
      {
        "tag": "飛行",
        "atk": 30,
        "type": "flying"
      },
      {
        "tag": "關都",
        "atk": 8
      },
      {
        "tag": "勁敵",
        "atk": 8
      },
      {
        "tag": "季節服裝",
        "atk": 9
      },
      {
        "tag": "披風",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        102,
        180,
        255,
        552,
        616,
        680,
        872
      ],
      "atk": [
        24,
        77,
        128,
        326,
        370,
        414,
        546
      ],
      "def": [
        13,
        32,
        50,
        116,
        132,
        148,
        196
      ],
      "spa": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "spd": [
        14,
        34,
        52,
        129,
        145,
        161,
        209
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
        "id": 6228,
        "name": "白翼之燕返",
        "desc": "【開放條件】自己的攻擊處於提高狀態時【封印條件】無攻擊必定會命中。有３０％的機率會讓對手陷入畏縮狀態。即使對象為複數，招式的威力與追加效果的成功率也不會降低。",
        "group": "buddy",
        "type": "flying",
        "cat": "phys",
        "power": 200,
        "acc": 0,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.3
          }
        ],
        "opensOnceStatRaised": "atk"
      },
      {
        "id": 6229,
        "name": "終極衝擊・霸極",
        "desc": "【開放條件】當快龍已經變成超級快龍時【封印條件】無攻擊必定會命中。自己的氣魄提高得越多，威力就越大。（威力最多可提升１０階段。）即使對象為複數，招式的威力也不會降低。首次使出此招式攻擊成功時，自己的氣魄提高得越多，自己發動拍組招式所需的行動數就減少得越多，最多可減少９次。",
        "group": "buddy",
        "type": "flying",
        "cat": "phys",
        "power": 350,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "oppAll",
        "notes": "屬性照被動「披著披風的龍之使者的教誨」改寫。",
        "noSpread": true,
        "requires": {
          "k": "mega"
        },
        "requiresLabel": "需要超級進化",
        "powerBySyncBuff": 0.1,
        "onFirstHit": [
          {
            "op": "syncCd",
            "scale": "syncBuff",
            "cap": 9,
            "sign": -1
          }
        ]
      },
      {
        "id": 6230,
        "name": "瞬光之神速",
        "desc": "【開放條件】當快龍沒有變成超級快龍時【封印條件】當快龍已經變成超級快龍時攻擊必定會命中。降低對手的防禦６階段。即使對象為複數，招式的威力也不會降低。首次使出此招式攻擊成功時，會讓自己發動拍組招式所需的行動數減少３次。",
        "group": "buddy",
        "type": "flying",
        "cat": "phys",
        "power": 300,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "oppAll",
        "notes": "屬性照被動「披著披風的龍之使者的教誨」改寫。",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -6,
            "chance": 1
          }
        ],
        "requires": {
          "k": "notMega"
        },
        "requiresLabel": "超級進化後封印",
        "onFirstHit": [
          {
            "op": "syncCd",
            "n": -3
          }
        ]
      },
      {
        "id": 10212,
        "name": "放馬過來吧！",
        "desc": "解除自己的異常狀態與畏縮、混亂和束縛狀態。讓自己變成下次傷害防禦狀態。當快龍已經變成超級快龍時，還會再提高自己的下次拍組招式威力增強１０階段。",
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
            "op": "cure",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 10,
            "cat": "sync",
            "who": "self",
            "if": {
              "k": "mega"
            }
          }
        ]
      }
    ],
    "sync": {
      "id": 65600,
      "name": "將愛化作力量之飛翔",
      "desc": "變成超級快龍直到對戰結束。",
      "group": "sync",
      "type": "flying",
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
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 28041701,
        "name": "關都的慈悲之翼",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有關都標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）領域變成藍天領域的瞬間在場上時，會延長藍天領域的持續時間。",
        "extends": [
          {
            "field": "zone",
            "key": "flying",
            "sec": 30
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "關都",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 99047101,
        "name": "披著披風的龍之使者的教誨",
        "desc": "一般屬性的招式會變成飛行屬性。首次上場時，會將領域變成ＥＸ藍天領域。（ＥＸ藍天領域會提高飛行屬性的攻擊的威力。）首次上場時，會提高自己的攻擊６階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "zone",
                "type": "flying",
                "ex": true
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 6
              }
            ]
          }
        ]
      },
      {
        "id": 17096501,
        "name": "首次上場時挺住後重振旗鼓",
        "desc": "首次上場時，會讓自己變成挺住後重振旗鼓狀態。",
        "notCounted": "挺住後重振旗鼓狀態：不計算我方受到的傷害。"
      },
      {
        "id": 99047001,
        "name": "揭開慶典的序幕！",
        "desc": "除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。首次使出拍組招式時，會提高我方隊伍的氣魄１階段。",
        "alwaysCritScope": "moveAndSync",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "syncBuff",
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1002140000, 1, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1002140001, 1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1002140002, 0, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1002140003, -1, 1, 0, 5, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1002140004, -1, 0, 0, 5, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1002140005, 0, -1, 0, 5, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1002140006, 0, -2, 0, 5, {
        moveLevel: 5, kind: "passive", name: "最強的前輩姿態",
        effect: {
          triggers: [{ on: "battleStart", do: [{ op: "circle", key: "kanto_phys", name: "關都鬥陣（物理）", cat: "phys", tag: "關都" }] }],
          extends: [{ field: "circle", key: "kanto_phys", sec: 30 }]
        },
        encoded: true,
        desc: "上場時，會讓我方場地變成關都鬥陣（物理）。我方場地變成關都鬥陣（物理）的瞬間在場上時，會延長關都鬥陣（物理）的持續時間。"
      }),
      tile(1002140007, 0, 2, 0, 5, {
        moveLevel: 4, moveId: 6229, kind: "passive", name: "終極衝擊・霸極：首次招式後招式次數回復１",
        effect: {
          triggers: [
            {
              on: "afterMove", firstMoveUse: true, requireHit: true, moveId: 6229,
              do: [{ op: "restoreUse", moveId: 6229, n: 1, chance: 1 }]
            }
          ]
        },
        encoded: true, desc: "首次招式成功時，會幫該招式的使用次數回復１次。"
      }),
      tile(1002140008, -4, 2, 0, 5, { moveLevel: 1, kind: "power", moveId: 65600, value: 30, name: "將愛化作力量之飛翔：威力+30" }),
      tile(1002140009, -4, 3, 0, 5, { moveLevel: 1, kind: "power", moveId: 65600, value: 30, name: "將愛化作力量之飛翔：威力+30" }),
      tile(1002140010, -4, 4, 0, 5, { moveLevel: 1, kind: "power", moveId: 65600, value: 30, name: "將愛化作力量之飛翔：威力+30" }),
      tile(1002140011, 1, -2, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1002140012, 2, -3, 2, 24, { moveLevel: 1, kind: "stat", stat: "hp", value: 10, name: "HP+10" }),
      tile(1002140013, 3, -4, 8, 96, {
        moveLevel: 1, kind: "passive", name: "地面屬性防守", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "可減輕受到地面屬性招式攻擊時的傷害。"
      }),
      tile(1002140014, 1, -3, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1002140015, 2, -4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6228, value: 3, name: "白翼之燕返：威力+3" }),
      tile(1002140016, 3, -5, 3, 36, { moveLevel: 1, kind: "power", moveId: 6228, value: 3, name: "白翼之燕返：威力+3" }),
      tile(1002140017, 1, -4, 3, 36, { moveLevel: 2, kind: "power", moveId: 6228, value: 3, name: "白翼之燕返：威力+3" }),
      tile(1002140018, 2, -5, 7, 84, {
        moveLevel: 2, moveId: 6228, kind: "passive", name: "白翼之燕返：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6228, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1002140019, 3, -6, 8, 96, {
        moveLevel: 2, moveId: 6228, kind: "passive", name: "白翼之燕返：攻擊時賦予麻痺４",
        effect: {
          triggers: [{ on: "afterAttackHit", moveId: 6228, do: [{ op: "status", who: "hitTargets", kind: "paralysis", chance: 0.5 }] }]
        },
        encoded: true, desc: "使出招式攻擊成功時，有５０％的機率會讓對手陷入麻痺狀態。"
      }),
      tile(1002140020, 1, -5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "無傷時寶可夢招式及拍組招式傷害↓５", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "在ＨＰ全滿時，會減輕受到招式或拍組招式攻擊時的傷害。"
      }),
      tile(1002140021, 2, -6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "命中時招式計量槽增加９",
        effect: { triggers: [{ on: "afterAttackHit", do: [{ op: "gauge", n: 1, perHit: true }] }] }, encoded: true,
        desc: "使出招式攻擊命中時，會幫自己增加１條招式計量槽。若使出有連續效果的招式，則在每次攻擊命中時，都會幫自己增加１條招式計量槽。"
      }),
      tile(1002140022, -1, 2, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1002140023, -2, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1002140024, -3, 4, 2, 24, { moveLevel: 1, kind: "stat", stat: "spd", value: 5, name: "特防+5" }),
      tile(1002140025, -1, 3, 2, 24, { moveLevel: 1, kind: "stat", stat: "atk", value: 5, name: "攻擊+5" }),
      tile(1002140026, -2, 4, 3, 36, { moveLevel: 1, kind: "power", moveId: 6229, value: 3, name: "終極衝擊・霸極：威力+3" }),
      tile(1002140027, -3, 5, 3, 36, { moveLevel: 1, kind: "power", moveId: 6229, value: 3, name: "終極衝擊・霸極：威力+3" }),
      tile(1002140028, -1, 4, 3, 36, { moveLevel: 2, kind: "power", moveId: 6229, value: 3, name: "終極衝擊・霸極：威力+3" }),
      tile(1002140029, -2, 5, 7, 84, {
        moveLevel: 2, moveId: 6229, kind: "passive", name: "終極衝擊・霸極：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6229, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1002140030, -3, 6, 8, 96, {
        moveLevel: 2, kind: "passive", name: "藍天領域時招式計量槽加速２",
        effect: { gaugeAccel: [{ n: 2, cond: { k: "zone", type: "flying" } }] }, encoded: true,
        desc: "當領域為藍天領域時，招式計量槽會累積得較快。"
      }),
      tile(1002140031, -1, 5, 10, 120, {
        moveLevel: 3, kind: "passive", name: "依攻擊升幅拍組招式↑",
        effect: { power: [{ scope: "sync", stat: "atk", byStage: [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1] }] },
        encoded: true, desc: "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      }),
      tile(1002140032, -2, 6, 10, 120, {
        moveLevel: 3, kind: "passive", name: "隊伍使出拍組招式後賦予物理增強(２)９",
        effect: { triggers: [{ on: "teamSync", do: [{ op: "upNext", n: 2, cat: "phys", who: "self" }] }] },
        encoded: true, desc: "我方隊伍使出拍組招式後，會提高自己的下次物理招式威力增強２階段。"
      }),
      tile(1002140033, 2, -1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1002140034, 3, -1, 5, 60, { moveLevel: 1, kind: "passive", name: "攻擊下降無效", effect: { statImmune: ["atk"] }, encoded: true, desc: "攻擊不會降低。" }),
      tile(1002140035, 2, 0, 3, 36, { moveLevel: 1, kind: "power", moveId: 6230, value: 3, name: "瞬光之神速：威力+3" }),
      tile(1002140036, 1, 1, 3, 36, { moveLevel: 1, kind: "power", moveId: 6229, value: 3, name: "終極衝擊・霸極：威力+3" }),
      tile(1002140037, 3, 0, 3, 36, { moveLevel: 2, kind: "power", moveId: 6228, value: 3, name: "白翼之燕返：威力+3" }),
      tile(1002140038, 2, 1, 4, 48, { moveLevel: 2, kind: "stat", stat: "atk", value: 10, name: "攻擊+10" }),
      tile(1002140039, 1, 2, 8, 96, {
        moveLevel: 2, kind: "passive", name: "藍天領域時ＨＰ回復１", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當領域為藍天領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      }),
      tile(1002140040, 3, 1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "藍天領域時威力提升３",
        effect: { power: [{ scope: "move", value: 0.3, cond: { k: "zone", type: "flying" } }] }, encoded: true,
        desc: "當領域為藍天領域時，會提高招式的威力。"
      }),
      tile(1002140041, 2, 2, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次攻擊時變成藍天領域",
        effect: { triggers: [{ on: "afterAttackHit", first: true, do: [{ op: "zone", type: "flying", ex: false }] }] },
        encoded: true,
        desc: "首次使出招式攻擊成功時，會將領域變成藍天領域。（藍天領域會提高飛行屬性的攻擊的威力。）"
      }),
      tile(1002140042, -2, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "spe", value: 5, name: "速度+5" }),
      tile(1002140043, -3, 1, 2, 24, { moveLevel: 1, kind: "stat", stat: "def", value: 5, name: "防禦+5" }),
      tile(1002140044, -2, 0, 3, 36, { moveLevel: 1, kind: "power", moveId: 6230, value: 3, name: "瞬光之神速：威力+3" }),
      tile(1002140045, -1, -1, 3, 36, { moveLevel: 1, kind: "power", moveId: 6230, value: 3, name: "瞬光之神速：威力+3" }),
      tile(1002140046, -3, 0, 3, 36, { moveLevel: 2, kind: "power", moveId: 6230, value: 3, name: "瞬光之神速：威力+3" }),
      tile(1002140047, -2, -1, 7, 84, {
        moveLevel: 2, moveId: 6230, kind: "passive", name: "瞬光之神速：招式後招式計量槽增加３",
        effect: { triggers: [{ on: "afterMove", requireHit: true, moveId: 6230, do: [{ op: "gauge", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1002140048, -1, -2, 8, 96, {
        moveLevel: 2, kind: "passive", name: "藍天領域時攻擊招式威力↓２", effect: { notes: "此效果尚未模擬。" }, encoded: false,
        desc: "當領域為藍天領域時，會減輕受到招式攻擊時的傷害。"
      }),
      tile(1002140049, -3, -1, 10, 120, {
        moveLevel: 3, kind: "passive", name: "首次拍組招式後計數加速１",
        effect: { triggers: [{ on: "afterSync", first: true, do: [{ op: "syncCd", n: -1 }] }] }, encoded: true,
        desc: "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      }),
      tile(1002140050, -2, -2, 10, 120, { moveLevel: 3, kind: "power", moveId: 6229, value: 100, name: "終極衝擊・霸極：威力+100" }),
      tile(1002140051, 0, -3, 5, 60, { moveLevel: 3, kind: "power", moveId: 65600, value: 25, name: "將愛化作力量之飛翔：威力+25" }),
      tile(1002140052, 0, 3, 5, 60, { moveLevel: 3, kind: "power", moveId: 65600, value: 25, name: "將愛化作力量之飛翔：威力+25" })
    ],
    "luckyExclusive": [
      {
        "id": 17043101,
        "name": "上場時下次計量槽消耗０",
        "desc": "上場時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17043101"
      },
      {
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
        "key": "arcLucky13010405"
      },
      {
        "id": 17047302,
        "name": "首次上場時賦予物理／特殊增強２",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17047302"
      }
    ],
    "megaScale": {
      "atk": 120,
      "def": 100,
      "spa": 100,
      "spd": 120,
      "spe": 100
    },
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
