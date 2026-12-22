/* 風露（2025夏季）＆毽子棉 — 來源：brybry 遊戲資料表（trainerId 10016420000，2026-12-14 取得，首次推出 2025-07-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10016420000",
    "releaseDate": "2025-07-02",
    "name": "風露（2025夏季）＆毽子棉",
    "short": "風露（2025夏季）",
    "mon": "毽子棉",
    "type": "grass",
    "weak": "ice",
    "role": "sprint",
    "rarity": 5,
    "category": "seasonal",
    "exRole": "strikeS",
    "tags": [
      "草",
      "合眾",
      "道館館主",
      "季節服裝",
      "漣漪鎮"
    ],
    "themeSkills": [
      {
        "tag": "草",
        "type": "grass",
        "atk": 24,
        "spe": 24
      },
      {
        "tag": "合眾",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "道館館主",
        "atk": 4,
        "spe": 7
      },
      {
        "tag": "季節服裝",
        "atk": 5,
        "spe": 8
      },
      {
        "tag": "漣漪鎮",
        "atk": 5,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        108,
        184,
        256,
        542,
        602,
        662,
        842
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
        11,
        34,
        55,
        143,
        159,
        175,
        223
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
        13,
        37,
        58,
        146,
        166,
        186,
        246
      ],
      "spe": [
        16,
        62,
        104,
        280,
        316,
        352,
        460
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
        "notes": "連續攻擊２～５次的實際次數是隨機的，以 hitRange 表示：傷害用平均 3.5 次（PasioNavi 在 2～5 次之間平均抽）；開了石盤「連續招式次數３次以上化」時是 3～5 次，平均 4 次。"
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
        "id": 6136,
        "name": "晴陽日光束",
        "desc": "【開放條件】自己使出１次招式時【封印條件】無變成等待攻擊狀態。再次使用此招式時，將會解除等待攻擊狀態並且攻擊對手。在等待攻擊狀態時，無法做出其他行動。當天氣為日照強烈時，會跳過等待攻擊狀態直接使出攻擊。攻擊必定會命中。降低對手的特防和速度２階段。自己的速度提高得越多，自己的下次特殊招式威力增強就提高得越多。最多可提高３階段。消耗自己提高的所有速度。",
        "group": "buddy",
        "type": "grass",
        "cat": "spec",
        "power": 200,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "requires": "ownMoveUsed",
        "requiresLabel": "自己使出１次招式時",
        "chargeUnless": "sunny",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -2,
            "chance": 1
          },
          {
            "op": "upNext",
            "cat": "spec",
            "who": "self",
            "scale": "spe",
            "table": [0, 1, 1, 2, 2, 3, 3],
            "sign": 1
          },
          {
            "op": "clearPositiveStat",
            "stat": "spe"
          }
        ],
        "notes": "開放條件「自己使出１次招式時」以 requires ownMoveUsed 表示；封印條件為「無」。等待攻擊狀態以 chargeUnless: sunny 表示（天氣不是日照強烈時，第一次使用進入等待攻擊、再次使用才攻擊；日照強烈時直接攻擊，第一次使用仍耗 2 條計量槽，再次使用不耗）。「自己的速度提高得越多，下次特殊招式威力增強就提高得越多，最多 ３ 階段」以 scale spe 加 PasioNavi 的分段表表示（速度 +1～+6 依序 1、1、2、2、3、3），之後「消耗自己提高的所有速度」以 clearPositiveStat 表示（先算增強、再清除）。等待攻擊狀態時無法做出其他行動：引擎會擋下這組拍組的其他招式、訓練家招式和拍組招式（顯示「等待攻擊中，請再次選擇同一招式」）。"
      },
      {
        "id": 10165,
        "name": "來趟空中之旅吧！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的速度２階段。提高自己的下次特殊招式威力增強２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 2,
        "target": "self",
        "onUse": [
          {
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 2,
            "chance": 1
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
    "sync": {
      "id": 120300,
      "name": "輕飄飄地環遊世界之草之光線",
      "desc": "當天氣為日照強烈時，威力會提高。",
      "group": "sync",
      "type": "grass",
      "cat": "spec",
      "power": 200,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": "sunny",
          "mult": 2,
          "label": "晴天"
        }
      ],
      "notes": "「當天氣為日照強烈時，威力會提高」：遊戲資料沒有倍率數字，依通用規則（是／否條件 ×2）編碼。"
    },
    "max": null,
    "passives": [
      {
        "id": 99028301,
        "name": "來做有趣的事吧！",
        "desc": "在寶可夢首次使出變化招式時，將會發揮下列所有效果。讓發動拍組招式所需的行動數減少２次。提高自己的特攻４階段。提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "firstForTrigger": true,
            "do": [
              {
                "op": "syncCd",
                "n": -2
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 4,
                "chance": 1
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 3,
                "chance": 1
              }
            ]
          }
        ],
        "notes": "「在寶可夢首次使出變化招式時」以 afterMove cat status + firstForTrigger 編碼；這組的寶可夢變化招式只有大晴天（訓練家招式不算）。"
      },
      {
        "id": 99028401,
        "name": "Let's 度假！",
        "desc": "在寶可夢使出變化招式時，會提高自己的速度６階段。在寶可夢使出變化招式時，會提高自己的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterMove",
            "cat": "status",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spe",
                "n": 6,
                "chance": 1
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
        "notes": "「在寶可夢使出變化招式時」只算寶可夢的變化招式（大晴天），不含訓練家招式。"
      },
      {
        "id": 99028501,
        "name": "適合出遊的好日子",
        "desc": "天氣變成日照強烈的瞬間在場上時，會延長日照強烈的狀態的持續時間。當天氣為日照強烈且我方使出招式攻擊成功時，會提高我方全體拍組的速度１階段。當天氣為日照強烈且我方使出招式攻擊成功時，會提高該我方拍組的下次特殊招式威力增強１階段。",
        "extends": [
          {
            "field": "weather",
            "key": "sunny",
            "sec": 50
          }
        ],
        "triggers": [
          {
            "on": "teamAttackHit",
            "if": "sunny",
            "do": [
              {
                "op": "stat",
                "who": "allies",
                "stat": "spe",
                "n": 1,
                "chance": 1
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "actingAlly"
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：19020805 晴天時間延長５（階級 ５ × 10 秒）、18122709、17084409。「當天氣為日照強烈且我方使出招式攻擊成功時」以 teamAttackHit + 條件 sunny 表示；速度 +1 給我方全體，下次特殊招式威力增強 +1 給出招的那組。"
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1800102950,
        "x": -1,
        "y": 1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102951,
        "x": -1,
        "y": 0,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800102952,
        "x": 0,
        "y": -1,
        "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102953,
        "x": 1,
        "y": -1,
        "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800102954,
        "x": 1,
        "y": 0,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102955,
        "x": 0,
        "y": 1,
        "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800102956,
        "x": 2,
        "y": -1,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102957,
        "x": 3,
        "y": -1,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102958,
        "x": 2,
        "y": 0,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "晴陽日光束：威力+4",
        "kind": "power",
        "moveId": 6136,
        "value": 4
      },
      {
        "cell": 1800102959,
        "x": 1,
        "y": 1,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "晴陽日光束：威力+4",
        "kind": "power",
        "moveId": 6136,
        "value": 4
      },
      {
        "cell": 1800102960,
        "x": 3,
        "y": 0,
        "z": -3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "晴陽日光束：威力+4",
        "kind": "power",
        "moveId": 6136,
        "value": 4
      },
      {
        "cell": 1800102961,
        "x": 2,
        "y": 1,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "晴天時異常無效",
        "kind": "passive",
        "effect": {
          "id": 17011001,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": "sunny"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，不會陷入異常狀態。"
      },
      {
        "cell": 1800102962,
        "x": 1,
        "y": 2,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "大晴天：招式後賦予特殊增強(１)９",
        "kind": "passive",
        "moveId": 241,
        "effect": {
          "id": 17048709,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 241,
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
          "notes": "階級 9 → 必定發動。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800102963,
        "x": 3,
        "y": 1,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後招式次數回復１",
        "kind": "passive",
        "effect": {
          "id": 16020101,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "restoreUse",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "「自己的招式」沒有指定哪一招：有使用次數限制的招式（寶可夢招式、道具、同步招式、訓練家招式）各回復 1 次，和 PasioNavi 一樣（restoreUse 不寫 moveId）。"
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的招式的使用次數回復１次。"
      },
      {
        "cell": 1800102964,
        "x": 2,
        "y": 2,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "大晴天：寶可夢使出變化招式時計數加速９",
        "kind": "passive",
        "moveId": 241,
        "effect": {
          "id": 15013409,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 241,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。大晴天是這組唯一的寶可夢變化招式。"
        },
        "encoded": true,
        "desc": "在寶可夢使出變化招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1800102965,
        "x": -2,
        "y": 1,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "攻擊+5",
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800102966,
        "x": -3,
        "y": 1,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800102967,
        "x": -2,
        "y": 0,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "種子機關槍：威力+1",
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1800102968,
        "x": -1,
        "y": -1,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "種子機關槍：威力+1",
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1800102969,
        "x": -3,
        "y": 0,
        "z": 3,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "種子機關槍：威力+1",
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1800102970,
        "x": -2,
        "y": -1,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "種子機關槍：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 331,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 331,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800102971,
        "x": -1,
        "y": -2,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "解除妨害狀態",
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1800102972,
        "x": -3,
        "y": -1,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "種子機關槍：連續招式次數３次以上化",
        "kind": "passive",
        "moveId": 331,
        "effect": {
          "id": 13030401,
          "minHits": { "moveId": 331, "n": 3 },
          "notes": "連續招式次數３次以上化：以 minHits 表示，種子機關槍從 2～5 次變成 3～5 次，傷害改用平均 4 次。"
        },
        "encoded": true,
        "desc": "當自己使出有連續效果的招式且招式成功時，連續攻擊的次數會達到３次以上。"
      },
      {
        "cell": 1800102973,
        "x": -2,
        "y": -2,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "種子機關槍：命中時能力下降５",
        "kind": "passive",
        "moveId": 331,
        "effect": {
          "id": 18102205,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 331,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "randomStat": [
                    "atk",
                    "def",
                    "spa",
                    "spd",
                    "spe",
                    "acc",
                    "eva"
                  ],
                  "n": -1,
                  "chance": 0.6,
                  "perHit": true
                }
              ]
            }
          ],
          "notes": "「攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力」是隨機抽選，依「隨機抽選的效果」設定（預設當作沒發生）。60% 機率依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "使出招式攻擊命中時，有６０％的機率會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。若使出有連續效果的招式，則在每次攻擊命中時，都有６０％的機率會降低對手的攻擊、防禦、特攻、特防、速度、命中率、閃避率中的一種能力１階段。"
      },
      {
        "cell": 1800102974,
        "x": 1,
        "y": -2,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102975,
        "x": 2,
        "y": -3,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102976,
        "x": 3,
        "y": -4,
        "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800102977,
        "x": 1,
        "y": -3,
        "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800102978,
        "x": 2,
        "y": -4,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "種子機關槍：威力+1",
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1800102979,
        "x": 3,
        "y": -5,
        "z": 2,
        "energy": 3,
        "orbs": 36,
        "name": "種子機關槍：威力+1",
        "kind": "power",
        "moveId": 331,
        "value": 1
      },
      {
        "cell": 1800102980,
        "x": 1,
        "y": -4,
        "z": 3,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1800102981,
        "x": 2,
        "y": -5,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "來趟空中之旅吧！：招式後攻擊提升２",
        "kind": "passive",
        "moveId": 10165,
        "effect": {
          "id": 18045302,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10165,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "atk",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "來趟空中之旅吧！是訓練家招式，只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的攻擊２階段。"
      },
      {
        "cell": 1800102982,
        "x": 3,
        "y": -6,
        "z": 3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "來趟空中之旅吧！：招式後附帶回復９",
        "kind": "passive",
        "moveId": 10165,
        "effect": {
          "id": 17042609,
          "notes": "附帶回復的持續 HP 效果不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "招式成功時，會讓自己變成附帶回復狀態。"
      },
      {
        "cell": 1800102983,
        "x": 1,
        "y": -5,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "來趟空中之旅吧！：使出招式後賦予特殊增強(１)Ｇ９",
        "kind": "passive",
        "moveId": 10165,
        "effect": {
          "id": 17049809,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10165,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "allies"
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。訓練家招式只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，會提高我方全體拍組的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1800102984,
        "x": 2,
        "y": -6,
        "z": 4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "依特攻升幅威力提升",
        "kind": "passive",
        "effect": {
          "id": 13014901,
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "官方效果資料（PassiveSkillElement 13014901）：自己的特攻每提高 1 階，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1800102985,
        "x": -1,
        "y": 2,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1800102986,
        "x": -2,
        "y": 3,
        "z": -1,
        "energy": 5,
        "orbs": 60,
        "name": "特攻下降無效",
        "kind": "passive",
        "effect": {
          "id": 18020301,
          "statImmune": [
            "spa"
          ]
        },
        "encoded": true,
        "desc": "特攻不會降低。"
      },
      {
        "cell": 1800102987,
        "x": -3,
        "y": 4,
        "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800102988,
        "x": -1,
        "y": 3,
        "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800102989,
        "x": -2,
        "y": 4,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "晴陽日光束：威力+4",
        "kind": "power",
        "moveId": 6136,
        "value": 4
      },
      {
        "cell": 1800102990,
        "x": -3,
        "y": 5,
        "z": -2,
        "energy": 3,
        "orbs": 36,
        "name": "晴陽日光束：威力+4",
        "kind": "power",
        "moveId": 6136,
        "value": 4
      },
      {
        "cell": 1800102991,
        "x": -1,
        "y": 4,
        "z": -3,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "晴陽日光束：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 6136,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6136,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800102992,
        "x": -2,
        "y": 5,
        "z": -3,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "晴天時ＨＰ回復１",
        "kind": "passive",
        "effect": {
          "id": 17040501,
          "notes": "晴天時回復自己的 HP 不影響輸出，未模擬。"
        },
        "encoded": false,
        "desc": "當天氣為日照強烈時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1800102993,
        "x": -3,
        "y": 6,
        "z": -3,
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "name": "晴天時招式計量槽加速２",
        "kind": "passive",
        "effect": {
          "id": 12010202,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "sunny"
            }
          ],
          "notes": "晴天時招式計量槽加速２（沿用其他拍組對同類被動的編碼：加速值 = 等級）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1800102994,
        "x": -1,
        "y": 5,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "晴天時拍組招式威力提升９",
        "kind": "passive",
        "effect": {
          "id": 16010409,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": "sunny"
            }
          ],
          "notes": "階級 9 → +90%（通用規則：階級 × 10%，遊戲資料沒有倍率數字）。"
        },
        "encoded": true,
        "desc": "當天氣為日照強烈時，會提高拍組招式的威力。"
      },
      {
        "cell": 1800102995,
        "x": -2,
        "y": 6,
        "z": -4,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "攻擊時速度提升Ｇ９",
        "kind": "passive",
        "effect": {
          "id": 18093809,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "allies",
                  "stat": "spe",
                  "n": 1,
                  "chance": 1
                }
              ]
            }
          ],
          "notes": "階級 9 → 必定發動。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高我方全體拍組的速度１階段。"
      },
      {
        "cell": 1800102996,
        "x": 0,
        "y": 3,
        "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "輕飄飄地環遊世界之草之光線：威力+25",
        "kind": "power",
        "moveId": 120300,
        "value": 25
      },
      {
        "cell": 1800102997,
        "x": 0,
        "y": -3,
        "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "輕飄飄地環遊世界之草之光線：威力+25",
        "kind": "power",
        "moveId": 120300,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex13015001",
        "id": 13015001,
        "name": "無傷上場時下次效果絕佳威力提升",
        "desc": "在ＨＰ全滿的狀態上場時，會讓自己變成下次效果絕佳威力提升狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "if": "unscathed",
            "do": [
              {
                "op": "seNext",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "專屬潛能餅乾 itemId 540000000130（PotentialLot 706006，單一技能）。「ＨＰ全滿的狀態上場時」：引擎假設拍組 HP 全滿，上場時一律發動。"
      },
      {
        "key": "ex12020109",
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
        "notes": "專屬潛能餅乾 itemId 540000000566（PotentialLot 707007 三選一）；階級 9 → 必定發動。"
      },
      {
        "key": "ex13010603",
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
        "notes": "等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "key": "ex15014501",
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
        ]
      }
    ],
    "notes": [
      "拍組分類 seasonal（Trainer 表 exclusivity 3；PoMaTools meta.exclusivity 3）。體系 衝刺型（Trainer.role 4，引擎 sprint）。這個拍組的 Trainer 表沒有 exRole／EX 欄位；EX 體系 特殊攻擊型（引擎 strikeS）取自 PoMaTools（meta.exRole 1，數字 1 直接對應引擎 role 編號）；引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。首次推出日期 2025-07-02 取自 PoMaTools 的 _startDate（UTC 06:00），資料版本 brybry（2026-12-14 取得）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組；PoMaTools features 都是 false），所以 max、saPassive 為 null。",
      "招式：種子機關槍（連續攻擊２～５次，傷害用平均 3.5 次）、大晴天（使用次數 2，將天氣變成日照強烈）、晴陽日光束（夥伴招式，詳見該招式的 notes）、來趟空中之旅吧！（訓練家招式，不耗計量槽、使用次數 2）。拍組招式「輕飄飄地環遊世界之草之光線」威力 200，日照強烈時威力提高（沒有倍率數字，依通用規則 ×2）。",
      "石盤「種子機關槍：命中時能力下降５」（隨機降一種能力）依「隨機抽選的效果」設定（預設當作沒發生）。沒有模擬的效果：石盤「晴天時ＨＰ回復１」「招式後附帶回復９」（只影響我方 HP）。",
      "「招式後招式計量槽增加３」40% 依「有機率的追加效果」設定表示（預設當作沒發生）；等級 9 的被動視為必定發動。「依特攻升幅威力提升」依官方效果資料 13014901，招式每階 +5%、最多 +30%；「晴天時拍組招式威力提升９」依階級 × 10% 估算為 +90%，遊戲表沒有給數字。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。主題技能（草、合眾、道館館主、季節服裝、漣漪鎮）：草是草屬性攻擊／特攻 +24 與速度 +24（TeamSkillEffect 40020005、40040001），其餘四個是攻擊／特攻與速度（40030001、40040001）；數值取等級 4，與 PoMaTools 一致。專屬幸運技能：PotentialItem 540000000130（PotentialLot 706006，無傷上場時下次效果絕佳威力提升）、540000000566（PotentialLot 707007，招式後招式計量槽增加９／擊中要害時威力提升３／首次上場時＆首次拍組招式後計數加速１ 三選一）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
