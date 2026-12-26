/* 阿爾套裝可爾妮＆路卡利歐 — 來源：brybry 2.75 遊戲資料表（trainerId 10012900000）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10012900000",
    "releaseDate": "2026-04-01",
    "name": "阿爾套裝可爾妮＆路卡利歐",
    "short": "阿爾套裝可爾妮",
    "mon": "路卡利歐",
    "type": "fighting",
    "weak": "fire",
    "role": "multi",
    "rarity": 5,
    "category": "arcsuit",
    "exRole": "support",
    "tags": [
      "格鬥",
      "卡洛斯",
      "道館館主",
      "阿爾套裝",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {"tag": "格鬥", "hp": 24, "type": "fighting", "atk": 24},
      {"tag": "卡洛斯", "hp": 7, "atk": 4},
      {"tag": "道館館主", "hp": 7, "atk": 4},
      {"tag": "阿爾套裝", "hp": 8, "atk": 5},
      {"tag": "鬥志昂揚", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        108,
        183,
        255,
        541,
        601,
        661,
        841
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
        15,
        55,
        94,
        248,
        280,
        312,
        408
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
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "spe": [
        11,
        54,
        93,
        258,
        294,
        330,
        438
      ]
    },
    "megaScale": {
      "atk": 110,
      "def": 110,
      "spa": 110,
      "spd": 110,
      "spe": 110
    },
    "moves": [
      {
        "id": 409,
        "name": "吸取拳",
        "desc": "給予對手的傷害越多，自己的ＨＰ就回復得越多。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 91,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "notes": "依傷害回復ＨＰ不影響輸出，未模擬。"
      },
      {
        "id": 6185,
        "name": "波導彈・神氣",
        "desc": "【開放條件】自己沒有陷入危機時【封印條件】自己陷入危機時攻擊必定會命中。降低對手的特防２階段。自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的下次特殊招式威力增強２階段。首次使出此招式攻擊成功時，會讓我方場地變成卡洛斯鬥陣（特殊）。卡洛斯鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "buddy",
        "type": "fighting",
        "cat": "spec",
        "power": 250,
        "acc": 0,
        "gauge": 2,
        "uses": 3,
        "target": "oppAll",
        "requires": { "k": "not", "of": "pinch" },
        "requiresLabel": "自己沒有陷入危機時",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2
          },
          {
            "op": "syncCd",
            "n": -1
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
            "op": "circle",
            "key": "kalos_spec",
            "name": "卡洛斯鬥陣（特殊）",
            "cat": "spec",
            "tag": "卡洛斯"
          }
        ],
        "notes": "開放和封印條件以 requires 表示：使出的當下檢查自己的 HP。卡洛斯鬥陣的減輕傷害效果不影響輸出，未模擬。",
        "anim": 6.38,
        "animTotal": [
          20.3,
          14.7
        ]
      },
      {
        "id": 6186,
        "name": "碎岩・天破",
        "desc": "【開放條件】自己沒有陷入危機時【封印條件】自己陷入危機時降低對手的防禦２階段。自己發動拍組招式所需的行動數會減少１次。提高我方全體拍組的下次物理招式威力增強２階段。首次使出此招式攻擊成功時，會讓我方場地變成卡洛斯鬥陣（物理）。卡洛斯鬥陣（物理）將會發揮下列所有效果。提高我方全體拍組的物理招式和物理拍組招式威力１０％。減輕我方全體拍組受到物理招式和物理拍組招式攻擊時的傷害５％。當我方場地中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
        "group": "buddy",
        "type": "fighting",
        "cat": "phys",
        "power": 250,
        "acc": 100,
        "gauge": 2,
        "uses": 3,
        "target": "oppAll",
        "requires": { "k": "not", "of": "pinch" },
        "requiresLabel": "自己沒有陷入危機時",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2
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
          }
        ],
        "onFirstHit": [
          {
            "op": "circle",
            "key": "kalos_phys",
            "name": "卡洛斯鬥陣（物理）",
            "cat": "phys",
            "tag": "卡洛斯"
          }
        ],
        "notes": "開放和封印條件以 requires 表示：使出的當下檢查自己的 HP。卡洛斯鬥陣的減輕傷害效果不影響輸出，未模擬。命中率 100（不是必定命中）。",
        "anim": 5.65,
        "animTotal": [
          19,
          13.8,
          15.3
        ]
      },
      {
        "id": 10128,
        "name": "等待勝負關頭！",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的４０％。讓我方全體拍組變成附帶回復狀態。當路卡利歐已經變成超級路卡利歐時，還會讓自己變成下次傷害防禦狀態。",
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
            "who": "allies",
            "percent": 40
          },
          {
            "op": "note",
            "text": "我方全體拍組附帶回復狀態（未模擬）"
          },
          {
            "op": "note",
            "if": "mega",
            "text": "超級路卡利歐：自己下次傷害防禦狀態（未模擬）"
          }
        ],
        "notes": "附帶回復狀態和下次傷害防禦狀態不影響輸出，只記在紀錄裡。",
        "animTotal": 6.5
      }
    ],
    "sync": {
      "id": 64900,
      "name": "全力奮戰的神招之增強拳",
      "desc": "變成超級路卡利歐直到對戰結束。首次使出拍組招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
      "group": "sync",
      "type": "fighting",
      "cat": "phys",
      "power": 300,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "mega"
        },
        {
          "op": "upNext",
          "who": "allies",
          "cat": "phys",
          "n": 1,
          "if": "firstUse"
        },
        {
          "op": "upNext",
          "who": "allies",
          "cat": "spec",
          "n": 1,
          "if": "firstUse"
        }
      ],
      "notes": "遊戲裡是在第一次使出拍組招式「之前」超級進化（Bulbapedia）。引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。",
      "animTotal": [
        3.4,
        0.5
      ]
    },
    "max": null,
    "passives": [
      {
        "id": 29011101,
        "name": "拳頭神話",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害２０％。當我方隊伍中擁有格鬥標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升３０％，傷害最多可減輕２６％。）",
        "power": [
          {
            "scope": "move",
            "value": 0.1,
            "who": "allies",
            "perTag": 0.1,
            "tag": "格鬥",
            "cap": 0.3
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "notes": "阿爾套裝的隊伍被動：只提高寶可夢招式（含同步招式），不含拍組招式和極巨化招式。"
      },
      {
        "id": 29021101,
        "name": "拳頭制裁",
        "desc": "首次上場時，會提高我方全體拍組的格鬥屬性抵抗１階段。首次上場時，會降低對手全體拍組的格鬥屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "fighting",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "提高我方的屬性抵抗：不計算我方受到的傷害。"
      },
      {
        "id": 99040701,
        "name": "超級進化的繼承者",
        "desc": "首次使出同步招式攻擊成功時，會將領域變成ＥＸ拳頭領域。（ＥＸ拳頭領域會提高格鬥屬性的攻擊的威力。）領域變成拳頭領域的瞬間在場上時，會延長拳頭領域的持續時間。我方場地變成下列場地效果的瞬間在場上時，會延長該場地效果的持續時間。・卡洛斯鬥陣（物理）・卡洛斯鬥陣（特殊）・卡洛斯鬥陣（防禦）",
        "teamOnce": "arcKorrinaMegaSuccessor",
        "triggers": [
          {
            "on": "afterAttackHit",
            "group": "buddy",
            "do": [
              {
                "op": "zone",
                "type": "fighting",
                "ex": true
              }
            ]
          }
        ],
        "extends": [
          {
            "field": "zone",
            "key": "fighting",
            "sec": 30
          },
          {
            "field": "circle",
            "key": "kalos_phys",
            "sec": 30
          },
          {
            "field": "circle",
            "key": "kalos_spec",
            "sec": 30
          },
          {
            "field": "circle",
            "key": "kalos_def",
            "sec": 30
          }
        ],
        "notes": "子技能：首次使用同步招式攻擊時變成ＥＸ拳頭領域（19064701）、拳頭領域時間延長3（19056503）、３種卡洛斯鬥陣時間延長3（19064803）。延長秒數依子技能等級 3 → 30 秒。用 teamOnce 讓ＥＸ拳頭領域每場只在第一次同步招式攻擊成功時觸發一次（兩招同步招式合計一次）。拳頭領域的延長也套用在剛設定的ＥＸ拳頭領域（Bulbapedia：延長技能對同屬性的ＥＸ領域也有效）。"
      },
      {
        "id": 99040801,
        "name": "領往勝利的波導",
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的防禦和特防２階段。使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "afterAttackHit",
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
              },
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "子技能：攻擊時防禦特防２↑Ｇ9（18123509）、攻擊時下次不消耗計量槽9（17044809），文字沒有機率，當作 100%。只在寶可夢招式（含同步招式）攻擊成功時觸發，不含拍組招式。"
      },
      {
        "id": 17089801,
        "name": "登場時物理／特殊增強Ｇ1",
        "desc": "上場時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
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
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1001290000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001290001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001290002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001290003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001290004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001290005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001290006,
        "x": 0, "y": 2, "z": -2,
        "name": "HP40",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1001290007,
        "x": 0, "y": 3, "z": -3,
        "name": "全力奮戰的神招之增強拳：威力50",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 64900,
        "value": 50
      },
      {
        "cell": 1001290008,
        "x": 0, "y": 4, "z": -4,
        "name": "上場時擊中要害率提升Ｇ3",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18096103,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "crit",
                  "n": 3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的擊中要害率３階段。"
      },
      {
        "cell": 1001290009,
        "x": 0, "y": 5, "z": -5,
        "name": "首次拍組招式後變成拳頭領域＆拳頭領域時擊中要害無效Ｇ",
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 19067201,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "fighting"
                }
              ]
            }
          ],
          "notes": "「拳頭領域時對手的攻擊不會擊中我方要害」不影響輸出，未模擬。ＥＸ拳頭領域存在時再設定一般拳頭領域，不會覆蓋，只會讓ＥＸ拳頭領域延長 30 秒（Bulbapedia）；引擎的 zone 效果已照這個規則處理。引擎在拍組招式傷害算完之後才觸發這格，所以先用拍組招式時，這次拍組招式本身不吃拳頭領域。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會將領域變成拳頭領域。（拳頭領域會提高格鬥屬性的攻擊的威力。）當領域為拳頭領域時，對手的攻擊不會擊中我方全體拍組的要害。"
      },
      {
        "cell": 1001290010,
        "x": 1, "y": 1, "z": -2,
        "name": "HP10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001290011,
        "x": 2, "y": 0, "z": -2,
        "name": "特防5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001290012,
        "x": 3, "y": -1, "z": -2,
        "name": "特攻5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1001290013,
        "x": 2, "y": 1, "z": -3,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1001290014,
        "x": 3, "y": 0, "z": -3,
        "name": "中毒無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": null,
          "immune": [
            "poison",
            "toxic"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1001290015,
        "x": 2, "y": 2, "z": -4,
        "name": "等待勝負關頭！：招式後閃避率提升1",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10128,
        "effect": {
          "id": 18046801,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10128,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1001290016,
        "x": 3, "y": 1, "z": -4,
        "name": "拳頭領域時ＨＰ回復1",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當領域為拳頭領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1001290017,
        "x": 3, "y": 2, "z": -5,
        "name": "鬥陣時攻擊招式威力↓2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1001290018,
        "x": 1, "y": 3, "z": -4,
        "name": "波導彈・神氣：首次波導彈・神氣次數為０時場地變成卡洛斯鬥陣（特殊）",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 6185,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 6185,
              "if": {
                "k": "usesLeft",
                "moveId": 6185,
                "n": 0
              },
              "do": [
                {
                  "op": "circle",
                  "key": "kalos_spec",
                  "name": "卡洛斯鬥陣（特殊）",
                  "cat": "spec",
                  "tag": "卡洛斯"
                }
              ]
            }
          ],
          "notes": "波導彈・神氣用完第 3 次時重新設定卡洛斯鬥陣（特殊）。"
        },
        "encoded": true,
        "desc": "當「波導彈・神氣」的使用次數首次變成０時，會讓我方場地變成卡洛斯鬥陣（特殊）。"
      },
      {
        "cell": 1001290019,
        "x": 2, "y": 3, "z": -5,
        "name": "卡洛斯鬥陣（特殊）時間延長3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19067403,
          "extends": [
            {
              "field": "circle",
              "key": "kalos_spec",
              "sec": 30
            }
          ],
          "notes": "等級 3 → 延長 30 秒，和超級進化的繼承者的延長相加（推測會疊加）。"
        },
        "encoded": true,
        "desc": "我方場地變成卡洛斯鬥陣（特殊）的瞬間在場上時，會延長卡洛斯鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1001290020,
        "x": -2, "y": 0, "z": 2,
        "name": "HP10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1001290021,
        "x": -1, "y": -1, "z": 2,
        "name": "特防5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001290022,
        "x": -2, "y": -1, "z": 3,
        "name": "碎岩・天破：威力2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6186,
        "value": 2
      },
      {
        "cell": 1001290023,
        "x": -1, "y": -2, "z": 3,
        "name": "碎岩・天破：威力2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6186,
        "value": 2
      },
      {
        "cell": 1001290024,
        "x": -1, "y": -3, "z": 4,
        "name": "碎岩・天破：威力2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6186,
        "value": 2
      },
      {
        "cell": 1001290025,
        "x": -3, "y": 0, "z": 3,
        "name": "碎岩・天破：威力2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6186,
        "value": 2
      },
      {
        "cell": 1001290026,
        "x": -3, "y": -1, "z": 4,
        "name": "碎岩・天破：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6186,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6186,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → ４０％ 機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001290027,
        "x": -2, "y": -2, "z": 4,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "cureFirst": "interference",
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1001290028,
        "x": -3, "y": -2, "z": 5,
        "name": "攻擊時攻擊２↑Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18128409,
          "triggers": [
            {
              "on": "afterAttackHit",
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
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的攻擊２階段。"
      },
      {
        "cell": 1001290029,
        "x": -2, "y": -3, "z": 5,
        "name": "攻擊時攻擊下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18048309,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "對手的攻擊不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊１階段。"
      },
      {
        "cell": 1001290030,
        "x": 2, "y": -2, "z": 0,
        "name": "速度5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1001290031,
        "x": 1, "y": -2, "z": 1,
        "name": "防禦5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1001290032,
        "x": 2, "y": -3, "z": 1,
        "name": "波導彈・神氣：威力2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6185,
        "value": 2
      },
      {
        "cell": 1001290033,
        "x": 1, "y": -3, "z": 2,
        "name": "波導彈・神氣：威力2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6185,
        "value": 2
      },
      {
        "cell": 1001290034,
        "x": 1, "y": -4, "z": 3,
        "name": "波導彈・神氣：威力2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6185,
        "value": 2
      },
      {
        "cell": 1001290035,
        "x": 3, "y": -3, "z": 0,
        "name": "波導彈・神氣：威力2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6185,
        "value": 2
      },
      {
        "cell": 1001290036,
        "x": 3, "y": -4, "z": 1,
        "name": "波導彈・神氣：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6185,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6185,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → ４０％ 機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001290037,
        "x": 2, "y": -4, "z": 2,
        "name": "拳頭領域時招式計量槽加速2",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": null,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "fighting"
              }
            }
          ],
          "notes": "拳頭領域時計量槽累積 ×[1＋2×25%÷拍組數]。"
        },
        "encoded": true,
        "desc": "當領域為拳頭領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1001290038,
        "x": 3, "y": -5, "z": 2,
        "name": "攻擊時特攻２↑Ｇ9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18128509,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spa",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的特攻２階段。"
      },
      {
        "cell": 1001290039,
        "x": 2, "y": -5, "z": 3,
        "name": "攻擊時特攻下降9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18105909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "對手的特攻不影響我方輸出。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特攻１階段。"
      },
      {
        "cell": 1001290040,
        "x": -2, "y": 2, "z": 0,
        "name": "吸取拳：威力4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 409,
        "value": 4
      },
      {
        "cell": 1001290041,
        "x": -1, "y": 2, "z": -1,
        "name": "特防5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1001290042,
        "x": -3, "y": 2, "z": 1,
        "name": "攻擊5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1001290043,
        "x": -3, "y": 3, "z": 0,
        "name": "吸取拳：威力4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 409,
        "value": 4
      },
      {
        "cell": 1001290044,
        "x": -2, "y": 3, "z": -1,
        "name": "吸取拳：威力4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 409,
        "value": 4
      },
      {
        "cell": 1001290045,
        "x": -3, "y": 4, "z": -1,
        "name": "吸取拳：威力4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 409,
        "value": 4
      },
      {
        "cell": 1001290046,
        "x": -2, "y": 4, "z": -2,
        "name": "吸取拳：招式後招式計量槽增加3",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 409,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 409,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → ４０％ 機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1001290047,
        "x": -3, "y": 5, "z": -2,
        "name": "上場時速度提升Ｇ2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18090302,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高我方全體拍組的速度２階段。"
      },
      {
        "cell": 1001290048,
        "x": -1, "y": 4, "z": -3,
        "name": "碎岩・天破：首次碎岩・天破次數為０時場地變成卡洛斯鬥陣（物理）",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 6186,
        "effect": {
          "id": null,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 6186,
              "if": {
                "k": "usesLeft",
                "moveId": 6186,
                "n": 0
              },
              "do": [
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
          "notes": "碎岩・天破用完第 3 次時重新設定卡洛斯鬥陣（物理）。"
        },
        "encoded": true,
        "desc": "當「碎岩・天破」的使用次數首次變成０時，會讓我方場地變成卡洛斯鬥陣（物理）。"
      },
      {
        "cell": 1001290049,
        "x": -2, "y": 5, "z": -3,
        "name": "卡洛斯鬥陣（物理）時間延長3",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19067603,
          "extends": [
            {
              "field": "circle",
              "key": "kalos_phys",
              "sec": 30
            }
          ],
          "notes": "等級 3 → 延長 30 秒，和超級進化的繼承者的延長相加（推測會疊加）。"
        },
        "encoded": true,
        "desc": "我方場地變成卡洛斯鬥陣（物理）的瞬間在場上時，會延長卡洛斯鬥陣（物理）的持續時間。"
      },
      {
        "cell": 1001290050,
        "x": 3, "y": -2, "z": -1,
        "name": "全力奮戰的神招之增強拳：威力25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 64900,
        "value": 25
      },
      {
        "cell": 1001290051,
        "x": -3, "y": 1, "z": 2,
        "name": "全力奮戰的神招之增強拳：威力25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 64900,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "arcKorrina_hitHpRecovery9",
        "id": 11013909,
        "name": "攻擊時ＨＰ回復9",
        "desc": "使出招式攻擊成功時，會回復自己的ＨＰ。",
        "notCounted": "回復ＨＰ：說明沒有寫回復多少。",
        "notes": "專屬幸運餅乾（道具 540000000648）。"
      },
      {
        "key": "arcKorrina_moveGaugeRefresh9",
        "id": 12020109,
        "name": "招式後招式計量槽增加9",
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
        "notes": "專屬幸運餅乾（道具 542000000043，三選一之一）。"
      },
      {
        "key": "arcKorrina_critStrike3",
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "專屬幸運餅乾（道具 542000000043，三選一之一）。等級 3 → 擊中要害時威力 +30%。"
      },
      {
        "key": "arcKorrina_debutTeamSyncBoost3",
        "id": 17087303,
        "name": "首次上場時拍組招式增強Ｇ3",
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
        "notes": "專屬幸運餅乾（道具 542000000043，三選一之一）。"
      }
    ],
    "notes": [
      "超級進化的繼承者：ＥＸ拳頭領域只在第一次同步招式攻擊成功時觸發（兩招同步招式合計一次，用 teamOnce 表示）；拳頭領域和３種卡洛斯鬥陣的延長依子技能等級 3 → 各 30 秒。",
      "石盤「首次拍組招式後變成拳頭領域」在拍組招式傷害算完之後才設定領域（引擎只有 afterSync 觸發）；若遊戲裡是在拍組招式出手前設定，先用拍組招式的排軸會少算這次拍組招式的拳頭領域倍率。",
      "石盤「招式後招式計量槽增加3」是 40% 機率，依進階設定「有機率的追加效果」處理（預設當作沒發生）。",
      "減輕傷害、ＨＰ回復、附帶回復狀態、下次傷害防禦、沙暴無效、我方格鬥屬性抵抗提升等防禦效果不影響輸出，未模擬；「中毒無效」「解除妨害狀態」用引擎的 immune／cureFirst 表示。",
      "吸取拳依傷害回復ＨＰ未模擬。",
      "「使出招式攻擊成功時」類效果（超級進化的繼承者、領往勝利的波導、攻擊時…↑／下降9 石盤）在引擎裡只在造成傷害時觸發；規則「特殊攻擊傷害０」下的波導彈・神氣不會觸發它們，遊戲裡傷害為０的攻擊算不算「攻擊成功」未確認。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
