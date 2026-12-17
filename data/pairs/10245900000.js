/* 瑪俐（冠軍）＆火焰鳥（伽勒爾的樣子） — 來源：brybry 遊戲資料表（trainerId 10245900000，2026-12-13 取得，首次推出 2023-02-28）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10245900000",
    "releaseDate": "2023-02-28",
    "name": "瑪俐（冠軍）＆火焰鳥（伽勒爾的樣子）",
    "short": "瑪俐（冠軍）",
    "mon": "火焰鳥（伽勒爾的樣子）",
    "type": "dark",
    "weak": "fairy",
    "role": "strikeS",
    "rarity": 5,
    "category": "master",
    "exRole": "support",
    "tags": [
      "惡",
      "伽勒爾",
      "冠軍",
      "雙馬尾",
      "伽勒爾的冒險"
    ],
    "themeSkills": [
      {
        "tag": "惡",
        "type": "dark",
        "atk": 30
      },
      {
        "tag": "伽勒爾",
        "atk": 8
      },
      {
        "tag": "冠軍",
        "atk": 8
      },
      {
        "tag": "雙馬尾",
        "atk": 9
      },
      {
        "tag": "伽勒爾的冒險",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        111,
        195,
        273,
        592,
        660,
        728,
        932
      ],
      "atk": [
        15,
        65,
        113,
        300,
        340,
        380,
        500
      ],
      "def": [
        11,
        29,
        47,
        113,
        125,
        137,
        173
      ],
      "spa": [
        16,
        82,
        145,
        398,
        450,
        502,
        658
      ],
      "spd": [
        11,
        29,
        47,
        113,
        125,
        137,
        173
      ],
      "spe": [
        14,
        50,
        83,
        215,
        243,
        271,
        355
      ]
    },
    "moves": [
      {
        "id": 822,
        "name": "怒火中燒",
        "desc": "有２０％的機率會讓對手陷入畏縮狀態。",
        "group": "move",
        "type": "dark",
        "cat": "spec",
        "power": 155,
        "acc": 100,
        "gauge": 4,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.2
          }
        ]
      },
      {
        "id": 182,
        "name": "守住",
        "desc": "讓自己變成下次傷害防禦狀態。",
        "group": "move",
        "type": "normal",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 1,
        "target": "self",
        "notes": "「下次傷害防禦狀態」只減輕我方受到的傷害，不影響輸出，未模擬。"
      },
      {
        "id": 6010,
        "name": "怒火中燒・烈",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時有５０％的機率會讓對手陷入畏縮狀態。無視對手可減輕傷害的被動技能進行攻擊。無視對手可避免被攻擊擊中要害的被動技能進行攻擊。無視對手的挺住狀態進行攻擊。即使對象為複數，招式的威力與追加效果的成功率也不會降低。當自己陷入危機時，威力會變成１．２倍。",
        "ignoreFoePassiveDR": true,
        "group": "buddy",
        "type": "dark",
        "cat": "spec",
        "power": 200,
        "acc": 100,
        "gauge": 0,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "lockedUntilTeamSync": true,
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "flinch",
            "chance": 0.5
          }
        ],
        "pinchMultiplier": 1.2,
        "notes": "Move 標籤 QuickMove（快攻）。「無視對手可減輕傷害的被動技能」用 ignoreFoePassiveDR（不受道館夏伯「晴天時攻擊招式威力↓５」影響）；無視對手避免要害的被動和挺住的部分，引擎沒有對手的這兩種，未編碼。開放條件「我方隊伍使出１次拍組招式時」由 lockedUntilTeamSync 處理。"
      },
      {
        "id": 12457,
        "name": "爭奪榮耀的骨氣",
        "desc": "提高自己的特攻６階段。提高自己的速度４階段。提高自己的閃避率２階段。讓自己變成挺住狀態。受到自己所剩ＨＰ的１０％的傷害。",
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
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spe",
            "n": 4
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "eva",
            "n": 2
          },
          { "op": "loseCurrentHp", "percent": 10 }
        ],
        "notes": "挺住狀態未模擬。"
      }
    ],
    "sync": {
      "id": 94900,
      "name": "好強不服輸之怒火中燒",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "dark",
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
        "id": 28011701,
        "name": "伽勒爾的信念",
        "desc": "提高我方全體拍組的特殊招式威力２０％。減輕我方全體拍組受到特殊招式攻擊時的傷害２５％。當我方隊伍中擁有伽勒爾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "伽勒爾",
            "cap": 0.5,
            "cat": "spec"
          }
        ],
        "notes": "我方受傷減輕尚未模擬。"
      },
      {
        "id": 15012801,
        "name": "邪惡氣場",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次上場時，會提高自己的擊中要害率３階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -1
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
        "id": 11012801,
        "name": "尖釘的好勝",
        "desc": "在自己的ＨＰ首次剩下一半以下時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。在自己的ＨＰ首次剩下一半以下時，會提高自己的下次特殊招式威力增強３階段。",
        "triggers": [{
          "on": "firstHalfHp",
          "do": [
            { "op": "healMaxHp", "percent": 40 },
            { "op": "upNext", "who": "self", "cat": "spec", "n": 3 }
          ]
        }]
      },
      {
        "id": 23011604,
        "name": "ＨＰ減少時特攻提升４",
        "desc": "當自己的ＨＰ非全滿狀態時，特攻會變成１．４倍。",
        "statMultiplier": { "stat": "spa", "cond": "hpReduced", "value": 1.4 }
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1024500100,
        "x": 1, "y": 0, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024500101,
        "x": 1, "y": -1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024500102,
        "x": 0, "y": -1, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024500103,
        "x": -1, "y": 0, "z": 1,
        "energy": 0,
        "orbs": 5,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024500104,
        "x": -1, "y": 1, "z": 0,
        "energy": 0,
        "orbs": 5,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024500105,
        "x": 0, "y": 1, "z": -1,
        "energy": 0,
        "orbs": 5,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024500106,
        "x": 1, "y": 1, "z": -2,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024500107,
        "x": 2, "y": 1, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024500108,
        "x": 3, "y": 1, "z": -4,
        "energy": 5,
        "orbs": 60,
        "name": "畏縮無效",
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1024500109,
        "x": 1, "y": 2, "z": -3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024500110,
        "x": 2, "y": 2, "z": -4,
        "energy": 3,
        "orbs": 36,
        "name": "怒火中燒：威力+2",
        "kind": "power",
        "moveId": 822,
        "value": 2
      },
      {
        "cell": 1024500111,
        "x": 3, "y": 2, "z": -5,
        "energy": 3,
        "orbs": 36,
        "name": "怒火中燒：威力+2",
        "kind": "power",
        "moveId": 822,
        "value": 2
      },
      {
        "cell": 1024500112,
        "x": 1, "y": 3, "z": -4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "怒火中燒：威力+2",
        "kind": "power",
        "moveId": 822,
        "value": 2
      },
      {
        "cell": 1024500113,
        "x": 2, "y": 3, "z": -5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "怒火中燒：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 822,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 822,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024500114,
        "x": 3, "y": 3, "z": -6,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "HP+20",
        "kind": "stat",
        "stat": "hp",
        "value": 20
      },
      {
        "cell": 1024500115,
        "x": 1, "y": 4, "z": -5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "ＨＰ減少時威力提升３",
        "kind": "passive",
        "effect": {
          "power": [{ "scope": "move", "cond": "hpReduced", "value": 0.3 }]
        },
        "encoded": true,
        "desc": "當自己的ＨＰ非全滿狀態時，會提高招式的威力。"
      },
      {
        "cell": 1024500116,
        "x": 2, "y": 4, "z": -6,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "怒火中燒：妨害機率提升２",
        "kind": "passive",
        "moveId": 822,
        "effect": {
          "id": 22010202,
          "statusChanceMultiplier": 3,
          "statusFamily": "interference",
          "notes": "妨害機率提升２：沿用引擎和其他拍組石盤的讀法，成功率倍率 ＝ 階級＋１（２階 ×３）；遊戲資料沒有直接寫倍率，這是比照既有編碼的推測。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1024500117,
        "x": -1, "y": -1, "z": 2,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024500118,
        "x": -2, "y": -1, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024500119,
        "x": -3, "y": -1, "z": 4,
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
        "cell": 1024500120,
        "x": -1, "y": -2, "z": 3,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024500121,
        "x": -2, "y": -2, "z": 4,
        "energy": 3,
        "orbs": 36,
        "name": "怒火中燒・烈：威力+2",
        "kind": "power",
        "moveId": 6010,
        "value": 2
      },
      {
        "cell": 1024500122,
        "x": -3, "y": -2, "z": 5,
        "energy": 3,
        "orbs": 36,
        "name": "怒火中燒・烈：威力+2",
        "kind": "power",
        "moveId": 6010,
        "value": 2
      },
      {
        "cell": 1024500123,
        "x": -1, "y": -3, "z": 4,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "怒火中燒・烈：威力+2",
        "kind": "power",
        "moveId": 6010,
        "value": 2
      },
      {
        "cell": 1024500124,
        "x": -2, "y": -3, "z": 5,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "上場時速度提升２",
        "kind": "passive",
        "effect": {
          "id": 18041802,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "spe",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會提高自己的速度２階段。"
      },
      {
        "cell": 1024500125,
        "x": -3, "y": -3, "z": 6,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "危機時威力提升３",
        "kind": "passive",
        "effect": {
          "power": [{ "scope": "move", "cond": "pinch", "value": 0.3 }]
        },
        "encoded": true,
        "desc": "在陷入危機時，會提高招式的威力。"
      },
      {
        "cell": 1024500126,
        "x": -1, "y": -4, "z": 5,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "首次拍組招式後計數加速１",
        "kind": "passive",
        "effect": {
          "id": 15010301,
          "triggers": [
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
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024500127,
        "x": -2, "y": -4, "z": 6,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "拍組招式瞄準要害１",
        "kind": "passive",
        "effect": {
          "id": 18050901,
          "critStage": [
            {
              "scope": "sync",
              "n": 1
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式攻擊時，容易擊中要害。"
      },
      {
        "cell": 1024500128,
        "x": 2, "y": -1, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024500129,
        "x": 3, "y": -2, "z": -1,
        "energy": 2,
        "orbs": 24,
        "name": "特防+5",
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1024500130,
        "x": 2, "y": -2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024500131,
        "x": 1, "y": -2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "特攻+5",
        "kind": "stat",
        "stat": "spa",
        "value": 5
      },
      {
        "cell": 1024500132,
        "x": 3, "y": -3, "z": 0,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "name": "守住：招式後閃避率提升２",
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 18046802,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會提高自己的閃避率２階段。"
      },
      {
        "cell": 1024500133,
        "x": 2, "y": -3, "z": 1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "守住：招式後招式計量槽增加３",
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ],
          "notes": "等級 3 → 40％機率（招式後招式計量槽增加1–9 = 20%–100%）。引擎依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1024500134,
        "x": 1, "y": -3, "z": 2,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "閃避率提升時拍組招式威力提升３",
        "kind": "passive",
        "effect": {
          "id": 16016103,
          "power": [
            {
              "scope": "sync",
              "value": 0.3,
              "cond": {
                "k": "selfStatUp",
                "stat": "eva"
              }
            }
          ],
          "notes": "閃避率提升３：拍組招式威力 +30%（每階 10%），條件是自己的閃避率階段大於 0。"
        },
        "encoded": true,
        "desc": "當自己的閃避率提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1024500135,
        "x": 3, "y": -4, "z": 1,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "守住：招式後下次效果絕佳威力提升９",
        "kind": "passive",
        "moveId": 182,
        "effect": {
          "id": 17043509,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 182,
              "do": [
                {
                  "op": "seNext",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，讓自己變成下次效果絕佳威力提升狀態。"
      },
      {
        "cell": 1024500136,
        "x": 2, "y": -4, "z": 2,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "僅限一次再次挺住",
        "kind": "passive",
        "effect": null,
        "encoded": false,
        "desc": "除了特定情況之外，首次以挺住的效果使ＨＰ剩下１時，會讓自己再次變成挺住狀態。"
      },
      {
        "cell": 1024500137,
        "x": -2, "y": 1, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "防禦+5",
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1024500138,
        "x": -3, "y": 2, "z": 1,
        "energy": 2,
        "orbs": 24,
        "name": "速度+5",
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1024500139,
        "x": -2, "y": 2, "z": 0,
        "energy": 2,
        "orbs": 24,
        "name": "HP+10",
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1024500140,
        "x": -1, "y": 2, "z": -1,
        "energy": 3,
        "orbs": 36,
        "name": "怒火中燒：威力+2",
        "kind": "power",
        "moveId": 822,
        "value": 2
      },
      {
        "cell": 1024500141,
        "x": -3, "y": 3, "z": 0,
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "name": "怒火中燒：威力+2",
        "kind": "power",
        "moveId": 822,
        "value": 2
      },
      {
        "cell": 1024500142,
        "x": -2, "y": 3, "z": -1,
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "name": "爭奪榮耀的骨氣：招式後招式次數回復２",
        "kind": "passive",
        "moveId": 12457,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12457,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 12457,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％ 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1024500143,
        "x": -1, "y": 3, "z": -2,
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "name": "特攻+10",
        "kind": "stat",
        "stat": "spa",
        "value": 10
      },
      {
        "cell": 1024500144,
        "x": -3, "y": 4, "z": -1,
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "name": "爭奪榮耀的骨氣：招式後計數加速９",
        "kind": "passive",
        "moveId": 12457,
        "effect": {
          "id": 15010609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 12457,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，會讓自己發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1024500145,
        "x": -2, "y": 4, "z": -2,
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "name": "ＨＰ減少時拍組招式威力提升５",
        "kind": "passive",
        "effect": {
          "power": [{ "scope": "sync", "cond": "hpReduced", "value": 0.5 }]
        },
        "encoded": true,
        "desc": "當自己的ＨＰ非全滿狀態時，會提高拍組招式的威力。"
      },
      {
        "cell": 1024500146,
        "x": 0, "y": 3, "z": -3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "好強不服輸之怒火中燒：威力+25",
        "kind": "power",
        "moveId": 94900,
        "value": 25
      },
      {
        "cell": 1024500147,
        "x": 0, "y": -3, "z": 3,
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "name": "好強不服輸之怒火中燒：威力+25",
        "kind": "power",
        "moveId": 94900,
        "value": 25
      },
      {
        "cell": 1024590048,
        "x": 0, "y": 2, "z": -2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 5,
        "name": "首次攻擊時變成惡顏領域＆惡顏領域時間延長３",
        "kind": "passive",
        "effect": {
          "id": 19066703,
          "triggers": [
            {
              "on": "afterAttackHit",
              "first": true,
              "do": [
                {
                  "op": "zone",
                  "type": "dark",
                  "ex": false
                }
              ]
            }
          ],
          "extends": [
            {
              "field": "zone",
              "key": "dark",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出招式攻擊成功時，會將領域變成惡顏領域。（惡顏領域會提高惡屬性的攻擊的威力。）領域變成惡顏領域的瞬間在場上時，會延長惡顏領域的持續時間。"
      },
      {
        "cell": 1024590049,
        "x": 0, "y": -2, "z": 2,
        "energy": 0,
        "orbs": 5,
        "moveLevel": 4,
        "name": "拍組招式後賦予特殊增強(２)９",
        "kind": "passive",
        "effect": {
          "id": 17072009,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 2,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。"
      }
    ],
    "luckyExclusive": [
      {
        "key": "ex13010405",
        "id": 13010405,
        "name": "效果絕佳時威力提升５",
        "desc": "當效果絕佳時，會提高該招式的威力。",
        "power": [
          {
            "scope": "move",
            "value": 0.5,
            "cond": "superEffective"
          }
        ]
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
        ]
      },
      {
        "key": "ex17047302",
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
        ]
      },
      {
        "key": "ex99043801",
        "id": 99043801,
        "name": "瑪俐熊熊燃燒的氣場",
        "desc": "自己的氣魄提高得越多，招式的威力就提高得越多。（威力最多可提升５０％。）擊中對手要害時，會提高當下該攻擊的威力。使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。",
        "power": [
          {
            "scope": "move",
            "perSyncBuff": 0.1,
            "cap": 0.5
          },
          {
            "scope": "all",
            "value": 0.2,
            "cond": "crit"
          }
        ],
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "upNext",
                "n": 2,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "notes": "PassiveSkillChild：13086001 氣魄越多招式威力越高（最多 +50%，每個氣魄 +10%，依既有編碼）、13010602 擊中要害時威力提升２、17072009 拍組招式後賦予特殊增強(２)。"
      }
    ],
    "notes": [
      "Trainer 表 role 1、PoMaTools exRole 2：依引擎的體系順序（0 strikeP、1 strikeS、2 support、3 tech、4 sprint、5 field、6 multi）編成 role strikeS、exRole support。",
      "分類 master（PoMaTools exclusivity 999）：Trainer 表的 exclusivity 是 2，冠軍拍組在大師搜尋裡登場；這裡照 PoMaTools 的分類。",
      "「尖釘的好勝」以最大 HP 的 40% 計算回復量。守住和挺住未模擬。",
      "石盤「妨害機率提升２」依既有編碼把成功率倍率當作 階級＋１（×３），怒火中燒的畏縮 20% 變成 60%；遊戲資料沒有直接寫倍率，這是推測。畏縮機率仍依「有機率的追加效果」設定決定當作沒發生或發生。",
      "石盤「首次攻擊時變成惡顏領域＆惡顏領域時間延長３」：惡顏領域時間延長以 30 秒表示（階級 ３ × 10 秒）。",
      "專屬幸運技能：「效果絕佳時威力提升５」「擊中要害時威力提升３」「首次上場時賦予物理／特殊增強２」為塔專用潛能餅乾（itemId 540000000405，三選一）；「瑪俐熊熊燃燒的氣場」為道館對戰專用潛能餅乾（itemId 543000000009）。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
