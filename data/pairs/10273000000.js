/* 賽寶利＆呆呆王（伽勒爾的樣子） — 來源：brybry 遊戲資料表（trainerId 10273000000，2026-12-14 取得，首次推出 2024-07-14）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10273000000",
    "releaseDate": "2024-07-14",
    "name": "賽寶利＆呆呆王（伽勒爾的樣子）",
    "short": "賽寶利",
    "mon": "呆呆王（伽勒爾的樣子）",
    "type": "psychic",
    "weak": "dark",
    "role": "field",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "超能力",
      "伽勒爾",
      "道館館主",
      "眼鏡",
      "不可思議的力量"
    ],
    "themeSkills": [
      {"tag": "超能力", "hp": 24, "spe": 24},
      {"tag": "伽勒爾", "hp": 7, "spe": 7},
      {"tag": "道館館主", "hp": 7, "spe": 7},
      {"tag": "眼鏡", "hp": 8, "spe": 8},
      {"tag": "不可思議的力量", "hp": 8, "spe": 8}
    ],
    "stats": {
      "hp": [
        102,
        177,
        249,
        535,
        595,
        655,
        835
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
        11,
        33,
        54,
        131,
        147,
        163,
        211
      ],
      "spa": [
        16,
        75,
        132,
        352,
        400,
        448,
        592
      ],
      "spd": [
        12,
        36,
        57,
        145,
        165,
        185,
        245
      ],
      "spe": [
        10,
        47,
        83,
        226,
        254,
        282,
        366
      ]
    },
    "moves": [
      {
        "id": 826,
        "name": "詭異咒語",
        "desc": "沒有追加效果。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 160,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "opp1"
      },
      {
        "id": 8222,
        "name": "伽勒爾的分析",
        "desc": "提高我方全體拍組的下次特殊招式威力增強１階段。讓我方場地變成伽勒爾鬥陣（特殊）。伽勒爾鬥陣（特殊）將會發揮下列所有效果。提高我方全體拍組的特殊招式和特殊拍組招式威力１０％。減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害５％。當我方場地中擁有伽勒爾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１０％，傷害減輕＋３％。）（威力最多可提升４０％，傷害最多可減輕１４％。）",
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
            "cat": "spec",
            "n": 1
          },
          {
            "op": "circle",
            "key": "galar_spec",
            "name": "伽勒爾鬥陣（特殊）",
            "cat": "spec",
            "tag": "伽勒爾"
          }
        ],
        "notes": "伽勒爾鬥陣（特殊）的「減輕我方全體拍組受到特殊招式和特殊拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依伽勒爾標籤數量計算（基本 10%，我方每有 1 對伽勒爾標籤拍組再 +10%，最多 40%；賽寶利自己也算 1 對，所以只有她 1 對時是 +20%）。說明裡的「傷害減輕」數字在遊戲資料表是 per_ 開頭的參數，依既有的伽勒爾的熱情（10250800000.js）對照為 5%／＋3%。"
      },
      {
        "id": 6067,
        "name": "高雅的冷笑話",
        "desc": "【開放條件】我方場地變成任一鬥陣時【封印條件】我方場地的所有鬥陣都被解除時招式必定會命中。降低對手全體拍組的防禦、特防和閃避率３階段。會將天氣變成冰雹。讓對手場地變成能力無法提升狀態。讓我方場地變成能力下降防禦狀態。讓我方全體拍組降低的能力回到初始狀態。",
        "group": "buddy",
        "type": "ice",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "oppAll",
        "requires": "anyCircle",
        "requiresLabel": "需要任一鬥陣",
        "onUse": [
          {
            "op": "stat",
            "who": "opps",
            "stat": "def",
            "n": -3
          },
          {
            "op": "stat",
            "who": "opps",
            "stat": "spd",
            "n": -3
          },
          {
            "op": "stat",
            "who": "opps",
            "stat": "eva",
            "n": -3
          },
          {
            "op": "weather",
            "key": "hail",
            "ex": false
          },
          {
            "op": "noRaiseField"
          },
          {
            "op": "statGuardField"
          },
          {
            "op": "clearDrops",
            "who": "allies"
          }
        ],
        "notes": "開放條件「我方場地變成任一鬥陣時」、封印條件「我方場地的所有鬥陣都被解除時」以 requires（場上要有任一鬥陣才能使出）表示。冰雹的持續時間由引擎設定決定。"
      },
      {
        "id": 12730,
        "name": "超、能、力！",
        "desc": "提高我方的特攻４階段。提高我方的擊中要害率３階段。讓我方變成附帶回復狀態。",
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
            "op": "stat",
            "who": "allyTarget",
            "stat": "spa",
            "n": 4
          },
          {
            "op": "stat",
            "who": "allyTarget",
            "stat": "crit",
            "n": 3
          }
        ],
        "notes": "「讓我方變成附帶回復狀態」只影響我方 HP，未編碼。"
      }
    ],
    "sync": {
      "id": 108000,
      "name": "優雅的超能力之超能力光線",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "psychic",
      "cat": "spec",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7030,
      "name": "極巨超能",
      "desc": "將場地變成精神場地。",
      "group": "max",
      "type": "psychic",
      "cat": "spec",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onUse": [
        {
          "op": "terrain",
          "type": "psychic",
          "ex": false
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 是「極巨超能」（超能力、特殊，7030，將場地變成精神場地）、moveDynamax3Id 是「極巨防壁」（一般、變化，7039，讓我方變成下次傷害防禦狀態），第 2、4 招沒有對應的極巨化招式。max 取第 1 招、和拍組同屬性的極巨超能，極巨防壁在 otherMax；極巨防壁的效果未編碼（只影響我方生存）。"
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
        "id": 17070609,
        "name": "自身引發全體或我方場地時下次不消耗計量槽９",
        "desc": "當自己使全場地或我方場地的場地效果生效時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "selfSetWeather",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          },
          {
            "on": "selfSetTerrain",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          },
          {
            "on": "selfSetZone",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          },
          {
            "on": "selfSetCircle",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          },
          {
            "on": "selfSetStatGuard",
            "if": { "k": "not", "of": { "k": "weather", "key": "hail" } },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "高雅的冷笑話先設定冰雹，再設定能力下降防禦。冰雹成功時由天氣觸發，遭其他ＥＸ天氣阻擋時由能力下降防禦觸發。兩者同時生效暫算一次，尚未實測。"
      },
      {
        "id": 13022803,
        "name": "冰雹時減輕物理傷害Ｇ３",
        "desc": "當天氣為冰雹時，會減輕我方受到物理招式攻擊時的傷害。",
        "notes": "冰雹時減輕我方受到物理招式攻擊的傷害：只影響我方受到的傷害，未編碼。"
      },
      {
        "id": 17013901,
        "name": "冰雹無效Ｇ",
        "desc": "我方全體拍組不會受到冰雹所造成的傷害。",
        "notes": "我方全體不會受到冰雹所造成的傷害：只影響我方受傷，未編碼。"
      }
    ],
    "saPassive": {
      "id": 32013901,
      "name": "優雅的超能力",
      "desc": "當天氣為冰雹時，會提高我方全體拍組的拍組招式的威力。在寶可夢首次使出招式時，會將場地變成精神場地。場地變成精神場地的瞬間在場上時，會延長精神場地的持續時間。",
      "power": [
        {
          "scope": "sync",
          "who": "allies",
          "value": 0.3,
          "cond": {
            "k": "weather",
            "key": "hail"
          }
        }
      ],
      "triggers": [
        {
          "on": "afterMove",
          "firstForTrigger": true,
          "do": [
            {
              "op": "terrain",
              "type": "psychic",
              "ex": false
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "terrain",
          "key": "psychic",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：16018503 冰雹時拍組招式威力↑Ｇ3（遊戲資料沒有倍率數字，依通用規則等級 × 10% ＝ 我方全體拍組的拍組招式 +30%，估算值）、19051601 寶可夢首次出招後變成精神場地（首次使出寶可夢招式，含同步招式，不含訓練家招式）、19051703 精神場地時間延長３（階級 ３ × 10 秒 ＝ 30 秒）。"
    },
    "grid": [
      {
        "cell": 1027300000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1027300001,
        "x": 1, "y": -1, "z": 0,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1027300002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1027300003,
        "x": -1, "y": 0, "z": 1,
        "name": "特攻+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1027300004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1027300005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027300006,
        "x": 0, "y": -2, "z": 2,
        "name": "效果絕佳時威力提升１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13010401,
          "power": [
            {
              "scope": "move",
              "value": 0.1,
              "cond": "superEffective"
            }
          ],
          "notes": "等級 1 → +10%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1027300007,
        "x": 0, "y": -4, "z": 4,
        "name": "攻擊時攻擊特攻下降９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18116209,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1027300008,
        "x": 0, "y": -5, "z": 5,
        "name": "對手中拍組極巨化招式後特防下降Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 18116302,
          "triggers": [
            {
              "on": "afterMax",
              "moveId": 7030,
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spd",
                  "n": -2
                }
              ]
            }
          ],
          "notes": "極巨超能（7030）的對象是對手單體，符合「以對手為對象」，afterMax 加 moveId 7030；極巨防壁（7039）是對我方用的，不發動。對手全體拍組的特防都 −2。"
        },
        "encoded": true,
        "desc": "當以對手為對象的拍組極巨化招式成功時，會降低對手全體拍組的特防２階段。"
      },
      {
        "cell": 1027300009,
        "x": 0, "y": 2, "z": -2,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1027300010,
        "x": -1, "y": 4, "z": -3,
        "name": "全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 18020901,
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
        },
        "encoded": true,
        "desc": "所有的能力都不會降低。"
      },
      {
        "cell": 1027300011,
        "x": 1, "y": 3, "z": -4,
        "name": "自身引發全體或我方場地時賦予特殊增強(１)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17071609,
          "triggers": [
            {
              "on": "selfSetWeather",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            },
            {
              "on": "selfSetTerrain",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            },
            {
              "on": "selfSetZone",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            },
            {
              "on": "selfSetCircle",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            },
            {
              "on": "selfSetStatGuard",
              "if": { "k": "not", "of": { "k": "weather", "key": "hail" } },
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "spec",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "高雅的冷笑話先設定冰雹，再設定能力下降防禦。冰雹成功時由天氣觸發，遭其他ＥＸ天氣阻擋時由能力下降防禦觸發。兩者同時生效暫算一次，尚未實測。"
        },
        "encoded": true,
        "desc": "當自己使全場地或我方場地的場地效果生效時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1027300012,
        "x": 2, "y": -1, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027300013,
        "x": 3, "y": -1, "z": -2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1027300014,
        "x": 2, "y": 0, "z": -2,
        "name": "詭異咒語：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 826,
        "value": 2
      },
      {
        "cell": 1027300015,
        "x": 1, "y": 1, "z": -2,
        "name": "詭異咒語：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 826,
        "value": 2
      },
      {
        "cell": 1027300016,
        "x": 1, "y": 2, "z": -3,
        "name": "詭異咒語：威力+2",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 826,
        "value": 2
      },
      {
        "cell": 1027300017,
        "x": 2, "y": 1, "z": -3,
        "name": "鬥陣時ＨＰ回復１",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "我方場地為任一鬥陣時每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1027300018,
        "x": 3, "y": 0, "z": -3,
        "name": "鬥陣時攻擊招式威力↓２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "我方場地為任一鬥陣時減輕受到招式攻擊的傷害：只影響我方受到的傷害，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1027300019,
        "x": 2, "y": 2, "z": -4,
        "name": "伽勒爾鬥陣（特殊）時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19028803,
          "extends": [
            {
              "field": "circle",
              "key": "galar_spec",
              "sec": 30
            }
          ],
          "notes": "伽勒爾鬥陣（特殊）的持續時間延長 ３ × 10 秒 = 30 秒（沿用其他拍組檔的寫法）。"
        },
        "encoded": true,
        "desc": "我方場地變成伽勒爾鬥陣（特殊）的瞬間在場上時，會延長伽勒爾鬥陣（特殊）的持續時間。"
      },
      {
        "cell": 1027300020,
        "x": 3, "y": 1, "z": -4,
        "name": "對手非能力上昇時威力提升３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13017303,
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "targetNotRaised"
            }
          ],
          "notes": "等級 3 → +30%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。條件 targetNotRaised：目標現在沒有任何一項能力階級是正的。"
        },
        "encoded": true,
        "desc": "當對手沒有處於提高狀態的能力時，會提高自己的招式的威力。"
      },
      {
        "cell": 1027300021,
        "x": -1, "y": -1, "z": 2,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1027300022,
        "x": -2, "y": -1, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1027300023,
        "x": -1, "y": -2, "z": 3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1027300024,
        "x": -3, "y": -1, "z": 4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027300025,
        "x": -2, "y": -2, "z": 4,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1027300026,
        "x": -1, "y": -3, "z": 4,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1027300027,
        "x": -3, "y": -2, "z": 5,
        "name": "冰雹時拍組招式威力提升２",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 16010902,
          "power": [
            {
              "scope": "sync",
              "value": 0.2,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ],
          "notes": "等級 2 → 拍組招式威力 +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。需要冰雹天氣。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，會提高拍組招式的威力。"
      },
      {
        "cell": 1027300028,
        "x": -2, "y": -3, "z": 5,
        "name": "首次ＨＰ減半時變成冰雹",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 19028901,
          "triggers": [
            {
              "on": "firstHalfHp",
              "do": [
                {
                  "op": "weather",
                  "key": "hail",
                  "ex": false
                }
              ]
            }
          ],
          "notes": "自己的 HP 第一次降到 50% 以下時觸發一次（引擎的 firstHalfHp），冰雹的持續時間由引擎設定決定。"
        },
        "encoded": true,
        "desc": "在自己的ＨＰ首次剩下一半以下時，會將天氣變成冰雹。"
      },
      {
        "cell": 1027300029,
        "x": -1, "y": -4, "z": 5,
        "name": "高雅的冷笑話：招式後招式計量槽增加９",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 6067,
        "effect": {
          "id": 12020109,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6067,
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
        "desc": "招式成功時，會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1027300030,
        "x": -3, "y": -3, "z": 6,
        "name": "冰雹時威力提升Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13080702,
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "weather",
                "key": "hail"
              }
            }
          ],
          "notes": "等級 2 → +20%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）。需要冰雹天氣。"
        },
        "encoded": true,
        "desc": "當天氣為冰雹時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1027300031,
        "x": -2, "y": -4, "z": 6,
        "name": "冰雹時間延長５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19025205,
          "extends": [
            {
              "field": "weather",
              "key": "hail",
              "sec": 50
            }
          ],
          "notes": "冰雹的持續時間延長 ５ × 10 秒 = 50 秒（沿用其他拍組檔的寫法）。"
        },
        "encoded": true,
        "desc": "天氣變成冰雹的瞬間在場上時，會延長冰雹的持續時間。"
      },
      {
        "cell": 1027300032,
        "x": 1, "y": -2, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027300033,
        "x": 2, "y": -3, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1027300034,
        "x": 1, "y": -3, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1027300035,
        "x": 3, "y": -4, "z": 1,
        "name": "特攻+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1027300036,
        "x": 2, "y": -4, "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1027300037,
        "x": 1, "y": -4, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1027300038,
        "x": 3, "y": -5, "z": 2,
        "name": "精神場地時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010702,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "terrain",
                "type": "psychic"
              }
            }
          ],
          "notes": "精神場地時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當場地為精神場地時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1027300039,
        "x": 2, "y": -5, "z": 3,
        "name": "超、能、力！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 12730,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12730,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12730,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1027300040,
        "x": 1, "y": -5, "z": 4,
        "name": "精神場地時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17042901,
          "notes": "精神場地時每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為精神場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1027300041,
        "x": 3, "y": -6, "z": 3,
        "name": "依特攻升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16014401,
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "perStage": 0.16666666666666666,
              "cap": 1
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅拍組招式↑」既有的編碼：每提高 1 階特攻，拍組招式威力 +16.7%，最多 +100%（估算值）。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1027300042,
        "x": 2, "y": -6, "z": 4,
        "name": "伽勒爾的分析：招式後招式次數回復２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 8222,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 8222,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8222,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1027300043,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1027300044,
        "x": -3, "y": 2, "z": 1,
        "name": "混亂無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010701,
          "immune": [
            "confusion"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1027300045,
        "x": -2, "y": 2, "z": 0,
        "name": "詭異咒語：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 826,
        "value": 2
      },
      {
        "cell": 1027300046,
        "x": -1, "y": 2, "z": -1,
        "name": "詭異咒語：威力+2",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 826,
        "value": 2
      },
      {
        "cell": 1027300047,
        "x": -3, "y": 3, "z": 0,
        "name": "詭異咒語：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 826,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 826,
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
        "cell": 1027300048,
        "x": -2, "y": 3, "z": -1,
        "name": "解除異常狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030501,
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1027300049,
        "x": -1, "y": 3, "z": -2,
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
        "cell": 1027300050,
        "x": -3, "y": 4, "z": -1,
        "name": "極巨超能：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7030,
        "value": 100
      },
      {
        "cell": 1027300051,
        "x": -2, "y": 4, "z": -2,
        "name": "拍組極巨化招式後計數加速２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15011702,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "syncCd",
                  "n": -2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組極巨化招式後， 會讓發動拍組招式所需的行動數減少２次。"
      },
      {
        "cell": 1027300052,
        "x": 0, "y": -3, "z": 3,
        "name": "優雅的超能力之超能力光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 108000,
        "value": 25
      },
      {
        "cell": 1027300053,
        "x": 0, "y": 3, "z": -3,
        "name": "優雅的超能力之超能力光線：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 108000,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 17070701,
        "name": "拍組極巨化招式後特殊增強１",
        "desc": "使出拍組極巨化招式後，會提高自己的下次特殊招式威力增強１階段。",
        "key": "ex17070701",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "spec",
                "n": 1
              }
            ]
          }
        ],
        "notes": "賽寶利專用潛能餅乾１（itemId 540000000056，PotentialLot 60072，單一選項 100%）。"
      },
      {
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "key": "ex12012502",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000498，PotentialLot 707008 三選一之一）。場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。"
      },
      {
        "id": 13010603,
        "name": "擊中要害時威力提升３",
        "desc": "擊中對手要害時，會提高當下該攻擊的威力。",
        "key": "ex13010603",
        "power": [
          {
            "scope": "all",
            "value": 0.3,
            "cond": "crit"
          }
        ],
        "notes": "塔專用潛能餅乾（itemId 540000000498，PotentialLot 707008 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
        "key": "ex16030702",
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
        "notes": "塔專用潛能餅乾（itemId 540000000498，PotentialLot 707008 三選一之一）。場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同；等級 2 → +20%（通用規則：等級 × 10%）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-07-14 核對 PoMaTools 的 _startDate（2024-07-14T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 field、EX 體系 tech（2024-07-14 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "呆呆王的 MonsterBase.formId 是 80008，lsd monster_form 為「伽勒爾的樣子」，所以名稱寫成「呆呆王（伽勒爾的樣子）」；Monster 的屬性是超能力、弱點是惡。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式取第 1 招「極巨超能」（moveDynamax1Id 7030）；極巨防壁（7039）在 otherMax，效果未編碼。引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。",
      "超覺醒被動「優雅的超能力」（TrainerSpecialAwaking 32013901，2024-12-01 開放，超覺醒 5 解鎖）：冰雹時我方全體拍組的拍組招式威力提高（+30% 為估算值）、寶可夢首次使出招式時變成精神場地、精神場地時間延長 30 秒。",
      "被動「自身引發全體或我方場地時下次不消耗計量槽９」和石盤「自身引發全體或我方場地時賦予特殊增強(１)９」：自己設定天氣、場地、領域、鬥陣或能力下降防禦時觸發。高雅的冷笑話同時設定冰雹和能力下降防禦時暫算一次。",
      "超、能、力！「讓我方變成附帶回復狀態」未編碼。",
      "未編碼：「鬥陣時ＨＰ回復１」「精神場地時ＨＰ回復１」只影響我方 HP；「鬥陣時攻擊招式威力↓２」「冰雹時減輕物理傷害Ｇ３」「冰雹無效Ｇ」只影響我方受到的傷害。「解除異常狀態」「解除妨害狀態」「混亂無效」「畏縮無效」「全種類下降無效」用引擎的 cureFirst／immune／statImmune 表示。",
      "石盤有機率的效果（招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）。數值估算依通用規則（等級 × 10%）：效果絕佳時威力提升１ +10%、冰雹時威力提升Ｇ２ +20%、冰雹時拍組招式威力提升２ +20%；「依特攻升幅拍組招式↑」遊戲資料沒有倍率，沿用既有編碼每階 +16.7%、最多 +100%。",
      "專屬幸運技能：賽寶利專用潛能餅乾１（itemId 540000000056，PotentialLot 60072）為拍組極巨化招式後特殊增強１（100%）；塔專用潛能餅乾（itemId 540000000498，PotentialLot 707008）三選一為天氣場地領域變化時計量槽加速２、擊中要害時威力提升３、天氣場地領域變化時拍組招式↑Ｇ２。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
