/* 古魯夏＆浩大鯨 — 來源：brybry 遊戲資料表（trainerId 10294000000，2026-12-14 取得，首次推出 2024-01-22）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10294000000",
    "releaseDate": "2024-01-22",
    "name": "古魯夏＆浩大鯨",
    "short": "古魯夏（浩大鯨）",
    "mon": "浩大鯨",
    "type": "ice",
    "weak": "steel",
    "role": "support",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "冰",
      "帕底亞",
      "道館館主",
      "圍巾",
      "愛好自然之人"
    ],
    "themeSkills": [
      {"tag": "冰", "hp": 60},
      {"tag": "帕底亞", "hp": 13},
      {"tag": "道館館主", "hp": 13},
      {"tag": "圍巾", "hp": 15},
      {"tag": "愛好自然之人", "hp": 15}
    ],
    "stats": {
      "hp": [
        115,
        194,
        269,
        566,
        630,
        694,
        886
      ],
      "atk": [
        12,
        45,
        75,
        196,
        220,
        244,
        316
      ],
      "def": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "spa": [
        7,
        21,
        33,
        88,
        100,
        112,
        148
      ],
      "spd": [
        15,
        54,
        90,
        233,
        265,
        297,
        393
      ],
      "spe": [
        13,
        52,
        88,
        231,
        263,
        295,
        391
      ]
    },
    "moves": [
      {
        "id": 423,
        "name": "冰凍牙",
        "desc": "有１０％的機率會讓對手陷入畏縮狀態。有１０％的機率會讓對手陷入冰凍狀態。",
        "group": "move",
        "type": "ice",
        "cat": "phys",
        "power": 46,
        "acc": 95,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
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
          }
        ],
        "notes": "畏縮 10%、冰凍 10%，依「有機率的追加效果」設定（預設當作沒發生）；被動「異常狀態妨害機率提升２」（階級 +1 = ×３）把兩個機率變成 30%。"
      },
      {
        "id": 19083,
        "name": "要害攻擊Ｇ＋",
        "desc": "提高我方全體拍組的擊中要害率２階段。",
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
            "stat": "crit",
            "n": 2
          }
        ]
      },
      {
        "id": 6043,
        "name": "絕冰雪崩",
        "desc": "【開放條件】自己的防禦處於提高狀態時【封印條件】自己的防禦未處於提高狀態時變成防禦狀態。再次使用此招式時，將會解除防禦狀態並且攻擊對手。在防禦狀態時，無法做出其他行動。在防禦狀態時，若受到以自己或我方全體為對象的招式攻擊，將會使該攻擊無效，並且解除防禦狀態，再以２倍的威力攻擊對手。降低發動攻擊之對手的攻擊和特攻３階段。",
        "group": "buddy",
        "type": "ice",
        "cat": "phys",
        "power": 100,
        "acc": 100,
        "gauge": 0,
        "uses": 2,
        "target": "opp1",
        "requiresRaisedStat": "def",
        "protect": "all",
        "releaseAttacks": true,
        "counter": {
          "powerMult": 2,
          "onHit": [
            { "op": "stat", "who": "hitTargets", "stat": "atk", "n": -3 },
            { "op": "stat", "who": "hitTargets", "stat": "spa", "n": -3 }
          ]
        },
        "notes": "開放條件「自己的防禦處於提高狀態時」、封印條件「自己的防禦未處於提高狀態時」用 requiresRaisedStat: def 表示。資料表的 Move 目標欄是「自己」（第一次使用時變成防禦狀態），解除時攻擊對手，所以目標改成單體對手。照 PasioNavi 的防禦狀態：第一次使用進入防禦狀態（protect: all，不造成傷害，次數和拍組倒數在這次算），再次使用解除並攻擊（releaseAttacks，威力 100，不再扣次數、不減拍組倒數）；防禦中受到以自己或我方全體為對象的物理／特殊寶可夢招式時（拍組招式擋不下），打在古魯夏身上的那一擊無效（全體招式照樣打到其他拍組）、解除防禦狀態，並以２倍威力反擊出招的對手（counter，傷害記在那一筆對手行動，算攻擊成功，不算招式後），再降低那個對手的攻擊和特攻３階段（說明寫「發動攻擊之對手」，只放在反擊）。"
      },
      {
        "id": 12940,
        "name": "我來冷卻你的腦袋吧",
        "desc": "將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）提高我方全體拍組的防禦和特防２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "zone",
            "type": "ice",
            "ex": false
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
        ]
      }
    ],
    "sync": {
      "id": 101700,
      "name": "絕對零度酷炫技釋放之雪崩",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ice",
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
        "id": 99015201,
        "name": "雪山的可怕",
        "desc": "當領域為冰柱領域時，會減輕我方受到物理招式攻擊時的傷害。當領域為冰柱領域時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 3,
            "cond": {
              "k": "zone",
              "type": "ice"
            }
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "notes": "「冰柱領域時招式計量槽累積得較快」：官方效果資料（PassiveSkillElement 99015201）的數值是 175，和「招式計量槽加速３」相同。"
      },
      {
        "id": 22010602,
        "name": "異常狀態妨害機率提升２",
        "desc": "當招式的追加效果可使對手陷入異常狀態，或畏縮、混亂、束縛的狀態變化時，會提高該追加效果的成功率。",
        "statusChanceMultiplier": 3,
        "notes": "異常狀態妨害機率提升２：依官方效果資料 22010602，成功率變成 3 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：冰凍牙的畏縮 10% → 30%、冰凍牙的冰凍 10% → 30%。依「有機率的追加效果」設定。"
      },
      {
        "id": 18020901,
        "name": "全種類下降無效",
        "desc": "所有的能力都不會降低。",
        "statImmune": [
          "atk",
          "def",
          "spa",
          "spd",
          "spe",
          "acc",
          "eva",
          "crit"
        ],
        "notes": "對手的招式或被動造成這個效果時會擋下來。"
      }
    ],
    "saPassive": {
      "id": 32011201,
      "name": "絕對零度酷炫技",
      "desc": "當領域為冰柱領域時，會減輕我方受到特殊招式攻擊時的傷害。首次使出拍組招式時，會將領域變成冰柱領域。（冰柱領域會提高冰屬性的攻擊的威力。）領域變成冰柱領域的瞬間在場上時,會延長冰柱領域的持續時間。",
      "triggers": [
        {
          "on": "afterSync",
          "first": true,
          "do": [
            {
              "op": "zone",
              "type": "ice",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "zone",
          "key": "ice",
          "sec": 30
        }
      ],
      "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
      "notes": "PassiveSkillChild：13023303 冰柱領域時減輕特殊傷害Ｇ３、19050601 首次拍組招式後變成冰柱領域、19025303 冰柱領域時間延長３（依規則延長 N×10 秒 = 30 秒）。"
    },
    "grid": [
      {
        "cell": 1029400000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029400001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029400002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029400003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029400004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029400005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029400006,
        "x": 0, "y": 2, "z": -2,
        "name": "冰屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010601,
          "notes": "可減輕受到特定屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到冰屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1029400007,
        "x": 0, "y": 4, "z": -4,
        "name": "我來冷卻你的腦袋吧：招式後計數加速９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 12940,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12940,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1029400008,
        "x": -2, "y": 5, "z": -3,
        "name": "異常狀態妨害機率提升２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 22010602,
          "statusChanceMultiplier": 3,
          "notes": "異常狀態妨害機率提升２：依官方效果資料 22010602，成功率變成 3 倍。套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）：冰凍牙的畏縮 10% → 30%、冰凍牙的冰凍 10% → 30%。依「有機率的追加效果」設定。這格和本體被動同名，兩個都有時倍率的增加量相加（×５），遊戲內是否疊加沒有資料，這是推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入異常狀態，或畏縮、混亂、束縛的狀態變化時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1029400009,
        "x": 0, "y": -2, "z": 2,
        "name": "火屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010201,
          "notes": "可減輕受到特定屬性招式攻擊時的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到火屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1029400010,
        "x": 0, "y": -4, "z": 4,
        "name": "冰柱領域時異常無效Ｇ",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17013601,
          "teamImmune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": { "k": "zone", "type": "ice" }
        },
        "encoded": true,
        "desc": "當領域為冰柱領域時，我方全體拍組不會陷入異常狀態。"
      },
      {
        "cell": 1029400011,
        "x": -2, "y": -3, "z": 5,
        "name": "攻擊時防禦下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18040709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "等級 9 的「攻擊時…」說明沒有寫機率，編成 100%。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦１階段。"
      },
      {
        "cell": 1029400012,
        "x": 1, "y": 1, "z": -2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029400013,
        "x": 2, "y": 1, "z": -3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1029400014,
        "x": 1, "y": 2, "z": -3,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029400015,
        "x": 3, "y": 1, "z": -4,
        "name": "冰凍牙：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 423,
        "value": 4
      },
      {
        "cell": 1029400016,
        "x": 2, "y": 2, "z": -4,
        "name": "冰凍牙：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 423,
        "value": 4
      },
      {
        "cell": 1029400017,
        "x": 1, "y": 3, "z": -4,
        "name": "冰凍牙：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 423,
        "value": 4
      },
      {
        "cell": 1029400018,
        "x": 3, "y": 2, "z": -5,
        "name": "冰凍牙：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 423,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 423,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1029400019,
        "x": 2, "y": 3, "z": -5,
        "name": "冰凍牙：命中率+5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 423,
        "value": 5
      },
      {
        "cell": 1029400020,
        "x": 1, "y": 4, "z": -5,
        "name": "首次拍組招式後訓練家招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16020601,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 12940,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 19083,
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的訓練家招式」是我來冷卻你的腦袋吧（12940）和道具要害攻擊Ｇ＋（19083）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      },
      {
        "cell": 1029400021,
        "x": 3, "y": 3, "z": -6,
        "name": "拍組招式後賦予至多一次物理增強(１)Ｇ９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17061009,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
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
          "notes": "「此效果在對戰中僅會發揮１次」以首次拍組招式表示。"
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高我方全體拍組的下次物理招式威力增強１階段。此效果在對戰中僅會發揮１次。"
      },
      {
        "cell": 1029400022,
        "x": 2, "y": 4, "z": -6,
        "name": "上場時攻擊提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18093102,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的攻擊２階段。"
      },
      {
        "cell": 1029400023,
        "x": -2, "y": 0, "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029400024,
        "x": -3, "y": 0, "z": 3,
        "name": "冰雹無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010501,
          "notes": "不會受到冰雹所造成的傷害：只影響我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "不會受到冰雹所造成的傷害。"
      },
      {
        "cell": 1029400025,
        "x": -1, "y": -1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029400026,
        "x": -2, "y": -1, "z": 3,
        "name": "絕冰雪崩：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6043,
        "value": 4
      },
      {
        "cell": 1029400027,
        "x": -3, "y": -1, "z": 4,
        "name": "我來冷卻你的腦袋吧：招式後速度提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12940,
        "effect": {
          "id": 18044101,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12940,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1029400028,
        "x": -1, "y": -2, "z": 3,
        "name": "絕冰雪崩：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6043,
        "value": 4
      },
      {
        "cell": 1029400029,
        "x": -2, "y": -2, "z": 4,
        "name": "我來冷卻你的腦袋吧：招式後附帶回復９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12940,
        "effect": {
          "id": 17042609,
          "notes": "招式成功時自己變成附帶回復狀態（持續回復 HP）：不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1029400030,
        "x": -3, "y": -2, "z": 5,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手的攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1029400031,
        "x": -1, "y": -3, "z": 4,
        "name": "我來冷卻你的腦袋吧：出招後防禦特防提升Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 12940,
        "effect": {
          "id": 18112809,
          "triggers": [
            {
              "on": "afterTrainer",
              "requireHit": true,
              "moveId": 12940,
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "def",
                  "n": 1
                },
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spd",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的防禦和特防１階段。"
      },
      {
        "cell": 1029400032,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1029400033,
        "x": 2, "y": -3, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029400034,
        "x": 1, "y": -3, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029400035,
        "x": 3, "y": -4, "z": 1,
        "name": "絕冰雪崩：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6043,
        "value": 4
      },
      {
        "cell": 1029400036,
        "x": 2, "y": -4, "z": 2,
        "name": "絕冰雪崩：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6043,
        "value": 4
      },
      {
        "cell": 1029400037,
        "x": 1, "y": -4, "z": 3,
        "name": "絕冰雪崩：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6043,
        "value": 4
      },
      {
        "cell": 1029400038,
        "x": 3, "y": -5, "z": 2,
        "name": "HP+20",
        "energy": 4,
        "orbs": 48,
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1029400039,
        "x": 2, "y": -5, "z": 3,
        "name": "絕冰雪崩：招式後萬眾矚目",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6043,
        "effect": {
          "id": 17041801,
          "notes": "招式成功時讓對手的目標暫時集中於自己：引擎不模擬對手的行動選擇，未編碼。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓對手的目標暫時集中於自己。"
      },
      {
        "cell": 1029400040,
        "x": 1, "y": -5, "z": 4,
        "name": "冰柱領域時使出招式時ＨＰ回復Ｇ９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11014209,
          "notes": "冰柱領域時使出招式會回復我方全體 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為冰柱領域且使出招式時，會回復我方全體拍組的ＨＰ。"
      },
      {
        "cell": 1029400041,
        "x": 3, "y": -6, "z": 3,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1029400042,
        "x": 2, "y": -6, "z": 4,
        "name": "被攻擊時招式計量槽增加９",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12020409,
          "triggers": [
            {
              "on": "hitByMove",
              "do": [
                {
                  "op": "gauge",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "受到招式攻擊時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1029400043,
        "x": -2, "y": 2, "z": 0,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1029400044,
        "x": -1, "y": 2, "z": -1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1029400045,
        "x": -3, "y": 3, "z": 0,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1029400046,
        "x": -2, "y": 3, "z": -1,
        "name": "冰凍牙：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 423,
        "value": 4
      },
      {
        "cell": 1029400047,
        "x": -1, "y": 3, "z": -2,
        "name": "冰凍牙：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 423,
        "value": 4
      },
      {
        "cell": 1029400048,
        "x": -3, "y": 4, "z": -1,
        "name": "要害攻擊Ｇ＋：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19083,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19083,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19083,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1029400049,
        "x": -2, "y": 4, "z": -2,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1029400050,
        "x": -1, "y": 4, "z": -3,
        "name": "首次拍組招式後ＨＰ中回復２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11014302,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 40
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1029400051,
        "x": -3, "y": 5, "z": -2,
        "name": "上場時擊中要害率提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18096101,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的擊中要害率１階段。"
      },
      {
        "cell": 1029400052,
        "x": 0, "y": 3, "z": -3,
        "name": "絕對零度酷炫技釋放之雪崩：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 101700,
        "value": 25
      },
      {
        "cell": 1029400053,
        "x": 0, "y": -3, "z": 3,
        "name": "絕對零度酷炫技釋放之雪崩：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 101700,
        "value": 25
      }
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
        "notes": "專屬幸運技能（itemId 540000000469，PotentialLot 707005 三選一之一）。說明沒有寫回復多少；最大 HP 的 6.25%（1/16）是 PasioNavi 同一個技能（11011109）的數值，沒有在遊戲裡實測。"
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
        "notes": "專屬幸運技能（itemId 540000000469，PotentialLot 707005 三選一之一）。"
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
        "notes": "專屬幸運技能（itemId 540000000469，PotentialLot 707005 三選一之一）。"
      },
      {
        "id": 17072401,
        "name": "首次拍組招式後物理增強Ｇ１",
        "desc": "首次使出拍組招式時，會提高我方全體拍組的下次物理招式威力增強１階段。",
        "key": "ex17072401",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "phys",
                "n": 1
              }
            ]
          }
        ]
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-01-22 核對 PoMaTools 的 _startDate（2024-01-22T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 support、EX 體系 tech（與首次推出同日開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱：lsd trainer_name 以 PoMaTools 的 trainerName ch0294 查得「古魯夏」；trainer_verbose_name 裡 trainerBaseId 10029400 的「亞莎（工作服）」是另一組拍組（10029400000），不是這組。寶可夢名稱用 MonsterBase monsterNameId 2009750000 查得「浩大鯨」。",
      "絕冰雪崩（6043，夥伴招式）：開放條件「自己的防禦處於提高狀態時」用 requiresRaisedStat: def 表示。照 PasioNavi 的防禦狀態編碼（protect: all、releaseAttacks、counter）：第一次使用進入防禦狀態、不造成傷害，再次使用解除並攻擊對手；防禦狀態時受到以自己或我方全體為對象的物理／特殊寶可夢招式（拍組招式擋不下），打在古魯夏身上的那一擊無效（全體招式照樣打到其他拍組）、解除防禦狀態，並以２倍威力反擊出招的對手、降低它的攻擊和特攻３階段（反擊的傷害記在那一筆對手行動）。細節見該招式的 notes。",
      "我來冷卻你的腦袋吧（12940，訓練家招式）：領域變成冰柱領域（zone ice，持續時間由引擎設定決定）、我方全體防禦和特防各 +2。",
      "要害攻擊Ｇ＋（19083）在引擎裡屬於道具類招式（group item，不消耗計量槽），只會觸發 afterTrainer。",
      "被動「雪山的可怕」（99015201）：冰柱領域時減輕物理傷害只影響我方受到的傷害，未編碼；冰柱領域時依官方效果資料是招式計量槽加速３。",
      "超覺醒被動「絕對零度酷炫技」（TrainerSpecialAwaking 32011201，超覺醒 5 解鎖）：首次使出拍組招式時領域變成冰柱領域、冰柱領域延長 30 秒、冰柱領域時減輕特殊傷害（未編碼）。",
      "「異常狀態妨害機率提升２」依官方效果資料（×３），冰凍牙的畏縮、冰凍 10% 變 30%（掛在冰凍牙上）；有機率的效果依「有機率的追加效果」設定（預設當作沒發生）。石盤「招式後招式計量槽增加３ 40%」「招式後招式次數回復２ 30%」同樣依該設定。",
      "訓練家招式與道具類招式的石盤（我來冷卻你的腦袋吧、要害攻擊Ｇ＋）依規則用 afterTrainer 加 moveId；「首次拍組招式後訓練家招式次數回復１」兩招都回復。",
      "未編碼（只影響我方受到的傷害、HP、對手的行動選擇或引擎沒有對應機制）：屬性防守、冰雹無效、附帶回復、萬眾矚目、冰柱領域時使出招式回復 HP、擊中要害無效。「全種類下降無效」編成自己的 statImmune。",
      "專屬幸運技能：塔專用潛能餅乾三選一（被攻擊時ＨＰ回復Ｇ９、首次上場時物理／特殊增強Ｇ１、首次上場時拍組招式增強Ｇ３，itemId 540000000469，PotentialLot 707005）。",
      "專屬幸運技能「首次拍組招式後物理增強Ｇ１」取自遊戲 2.76：專用潛能餅乾（itemId 540000000710，PotentialLot 812007）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
