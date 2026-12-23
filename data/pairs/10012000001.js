/* 可爾妮＆摔角鷹人 — 來源：brybry 遊戲資料表（trainerId 10012000001，2026-12-14 取得，首次推出 2025-05-01）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10012000001",
    "releaseDate": "2025-05-01",
    "name": "可爾妮＆摔角鷹人",
    "short": "可爾妮",
    "mon": "摔角鷹人",
    "type": "fighting",
    "weak": "ice",
    "role": "support",
    "rarity": 5,
    "category": "gym",
    "exRole": "field",
    "tags": [
      "格鬥",
      "卡洛斯",
      "道館館主",
      "鬥志昂揚"
    ],
    "themeSkills": [
      {
        "tag": "格鬥",
        "hp": 60
      },
      {
        "tag": "卡洛斯",
        "hp": 13
      },
      {
        "tag": "道館館主",
        "hp": 13
      },
      {
        "tag": "鬥志昂揚",
        "hp": 15
      }
    ],
    "stats": {
      "hp": [
        90,
        165,
        237,
        512,
        572,
        632,
        812
      ],
      "atk": [
        12,
        34,
        55,
        132,
        148,
        164,
        212
      ],
      "def": [
        10,
        44,
        77,
        209,
        237,
        265,
        349
      ],
      "spa": [
        11,
        30,
        48,
        114,
        130,
        146,
        194
      ],
      "spd": [
        9,
        43,
        73,
        194,
        222,
        250,
        334
      ],
      "spe": [
        16,
        56,
        92,
        235,
        267,
        299,
        395
      ]
    },
    "moves": [
      {
        "id": 490,
        "name": "下盤踢",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "fighting",
        "cat": "phys",
        "power": 30,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -1
          }
        ]
      },
      {
        "id": 8217,
        "name": "卡洛斯的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成卡洛斯鬥陣（防禦）。卡洛斯鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有卡洛斯標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "cat": "phys",
            "n": 1
          },
          {
            "op": "upNext",
            "who": "allies",
            "cat": "spec",
            "n": 1
          },
          {
            "op": "circle",
            "key": "kalos_def",
            "name": "卡洛斯鬥陣（防禦）",
            "cat": "def",
            "tag": "卡洛斯"
          }
        ],
        "notes": "卡洛斯鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依卡洛斯標籤數量計算（基本 5%，我方每有 1 對卡洛斯標籤拍組再 +5%，最多 20%）。"
      },
      {
        "id": 19001,
        "name": "迷你傷藥Ｇ",
        "desc": "回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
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
            "op": "healMaxHp",
            "who": "allies",
            "percent": 20
          }
        ]
      },
      {
        "id": 10129,
        "name": "華麗登場！",
        "desc": "提高我方全體拍組的攻擊、特攻和擊中要害率２階段。",
        "group": "trainer",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 0,
        "uses": 1,
        "target": "allyAll",
        "onUse": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "atk",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "crit",
            "n": 2
          }
        ]
      }
    ],
    "sync": {
      "id": 118900,
      "name": "華麗地跳起致勝之格鬥衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "fighting",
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
        "id": 99025701,
        "name": "生命力爆發！！",
        "desc": "提高我方全體拍組的格鬥屬性招式威力。當自己將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "type": "fighting",
            "value": 0.2
          }
        ],
        "triggers": [
          {
            "on": "selfSetCircle",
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
        "notes": "PassiveSkillChild：17081902 格鬥屬性威力↑Ｇ2（等級 2 → 我方全體拍組的格鬥屬性招式威力 +20%，依官方效果資料；文字只寫「招式」不含拍組招式，編成 scope move）、17073809 自身引發鬥陣時賦予物理／特殊增強(１)Ｇ9（自己將我方場地變成任一鬥陣時，我方全體下次物理／特殊招式威力增強 +1 階，用 selfSetCircle）。"
      },
      {
        "id": 15010301,
        "name": "首次拍組招式後計數加速1",
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少１次。",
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
      {
        "id": 11011109,
        "name": "被攻擊時ＨＰ回復Ｇ9",
        "desc": "受到招式攻擊時，會回復我方全體拍組的ＨＰ。",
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
        "notes": "說明沒有寫回復多少；最大 HP 的 6.25%（1/16）來自 PasioNavi，沒有在遊戲裡實測。"
      }
    ],
    "saPassive": {
      "id": 32020101,
      "name": "進化戰士！",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次使出拍組招式時，會讓我方場地變成卡洛斯鬥陣（防禦）。我方場地變成卡洛斯鬥陣（防禦）的瞬間在場上時，會延長卡洛斯鬥陣（防禦）的持續時間。",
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
              "op": "circle",
              "key": "kalos_def",
              "name": "卡洛斯鬥陣（防禦）",
              "cat": "def",
              "tag": "卡洛斯"
            }
          ]
        }
      ],
      "extends": [
        {
          "field": "circle",
          "key": "kalos_def",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、19056701 首次拍組招式後場地變成卡洛斯鬥陣（防禦）、19056903 卡洛斯鬥陣（防禦）時間延長3（鬥陣時間延長３＝等級 3 → +30 秒）。"
    },
    "grid": [
      {
        "cell": 1800101782,
        "x": 1,
        "y": 0,
        "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1800101783,
        "x": 1,
        "y": -1,
        "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800101784,
        "x": 0,
        "y": -1,
        "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800101785,
        "x": -1,
        "y": 0,
        "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800101786,
        "x": -1,
        "y": 1,
        "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800101787,
        "x": 0,
        "y": 1,
        "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800101788,
        "x": 1,
        "y": 1,
        "z": -2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800101789,
        "x": 2,
        "y": 1,
        "z": -3,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800101790,
        "x": 1,
        "y": 2,
        "z": -3,
        "name": "下盤踢：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 490,
        "value": 4
      },
      {
        "cell": 1800101791,
        "x": 3,
        "y": 1,
        "z": -4,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800101792,
        "x": 2,
        "y": 2,
        "z": -4,
        "name": "下盤踢：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 490,
        "value": 4
      },
      {
        "cell": 1800101793,
        "x": 1,
        "y": 3,
        "z": -4,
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
        "cell": 1800101794,
        "x": 3,
        "y": 2,
        "z": -5,
        "name": "畏縮無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010801,
          "name": "畏縮無效",
          "desc": "不會陷入畏縮狀態。",
          "immune": [
            "flinch"
          ]
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態。"
      },
      {
        "cell": 1800101795,
        "x": 2,
        "y": 3,
        "z": -5,
        "name": "解除妨害狀態",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17030301,
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1800101796,
        "x": 1,
        "y": 4,
        "z": -5,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800101797,
        "x": 3,
        "y": 3,
        "z": -6,
        "name": "迷你傷藥Ｇ：ＨＰ回復招式回復量增加1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 11010201,
          "notes": "官方效果資料 11010201 的數值是 10（單位沒有標明），引擎沒有這個加成，未編碼。"
        },
        "encoded": false,
        "desc": "當自己使出會回復ＨＰ的招式時，會提高ＨＰ回復量。"
      },
      {
        "cell": 1800101798,
        "x": 2,
        "y": 4,
        "z": -6,
        "name": "迷你傷藥Ｇ：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19001,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 19001,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19001,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800101799,
        "x": -2,
        "y": 0,
        "z": 2,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800101800,
        "x": -3,
        "y": 0,
        "z": 3,
        "name": "混亂無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010701,
          "name": "混亂無效",
          "desc": "不會陷入混亂狀態。",
          "immune": [
            "confusion"
          ]
        },
        "encoded": true,
        "desc": "不會陷入混亂狀態。"
      },
      {
        "cell": 1800101801,
        "x": -1,
        "y": -1,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800101802,
        "x": -2,
        "y": -1,
        "z": 3,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800101803,
        "x": -3,
        "y": -1,
        "z": 4,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1800101804,
        "x": -1,
        "y": -2,
        "z": 3,
        "name": "鬥陣時招式計量槽加速2",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12012402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": "anyCircle"
            }
          ],
          "notes": "有鬥陣時招式計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1800101805,
        "x": -2,
        "y": -2,
        "z": 4,
        "name": "華麗登場！：招式後招式次數回復2",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 10129,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 10129,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 10129,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30％機率該招式的使用次數回復 1，依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。訓練家招式和道具只會觸發 afterTrainer。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800101806,
        "x": -3,
        "y": -2,
        "z": 5,
        "name": "擊中要害無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 21010101,
          "notes": "對手攻擊不會擊中要害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "對手的攻擊不會擊中要害。"
      },
      {
        "cell": 1800101807,
        "x": -1,
        "y": -3,
        "z": 4,
        "name": "首次拍組招式後ＨＰ中回復Ｇ1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 11012701,
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "healMaxHp",
                  "who": "allies",
                  "percent": 20
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。"
      },
      {
        "cell": 1800101808,
        "x": 1,
        "y": -2,
        "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800101809,
        "x": 2,
        "y": -3,
        "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800101810,
        "x": 1,
        "y": -3,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800101811,
        "x": 3,
        "y": -4,
        "z": 1,
        "name": "麻痺無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010301,
          "immune": [
            "paralysis"
          ]
        },
        "encoded": true,
        "desc": "不會陷入麻痺狀態。"
      },
      {
        "cell": 1800101812,
        "x": 2,
        "y": -4,
        "z": 2,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1800101813,
        "x": 1,
        "y": -4,
        "z": 3,
        "name": "HP+40",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1800101814,
        "x": 3,
        "y": -5,
        "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1800101815,
        "x": 2,
        "y": -5,
        "z": 3,
        "name": "鬥陣時攻擊招式威力↓2",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 13022402,
          "notes": "此效果尚未模擬（減輕我方受到的傷害，不影響輸出）。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，會減輕受到招式攻擊時的傷害。"
      },
      {
        "cell": 1800101816,
        "x": 1,
        "y": -5,
        "z": 4,
        "name": "首次拍組招式後下次傷害防禦",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17046901,
          "notes": "「首次使出拍組招式時，讓自己變成下次傷害防禦狀態」只影響受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "首次使出拍組招式時，會讓自己變成下次傷害防禦狀態。"
      },
      {
        "cell": 1800101817,
        "x": 3,
        "y": -6,
        "z": 3,
        "name": "鬥陣時ＨＰ回復1",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 11014401,
          "notes": "回復自己的ＨＰ不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當我方場地為任一鬥陣時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1800101818,
        "x": 2,
        "y": -6,
        "z": 4,
        "name": "卡洛斯的團結：招式後招式次數回復1",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 8217,
        "effect": {
          "id": 13060201,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 8217,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 8217,
                  "n": 1,
                  "chance": 0.2
                }
              ]
            }
          ],
          "notes": "20％機率該招式的使用次數回復 1，依進階設定「有機率的追加效果」決定當作沒發生（預設）或發生。"
        },
        "encoded": true,
        "desc": "招式成功時，有２０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1800101819,
        "x": -2,
        "y": 2,
        "z": 0,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1800101820,
        "x": -1,
        "y": 2,
        "z": -1,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1800101821,
        "x": -3,
        "y": 3,
        "z": 0,
        "name": "下盤踢：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 490,
        "value": 4
      },
      {
        "cell": 1800101822,
        "x": -2,
        "y": 3,
        "z": -1,
        "name": "下盤踢：招式後招式計量槽增加2",
        "energy": 7,
        "orbs": 84,
        "kind": "passive",
        "moveId": 490,
        "effect": {
          "id": 12020102,
          "triggers": [
            {
              "on": "afterMove",
              "moveId": 490,
              "requireHit": true,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ],
          "notes": "30% 機率，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1800101823,
        "x": -1,
        "y": 3,
        "z": -2,
        "name": "下盤踢：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 490,
        "value": 4
      },
      {
        "cell": 1800101824,
        "x": -3,
        "y": 4,
        "z": -1,
        "name": "特防+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 10
      },
      {
        "cell": 1800101825,
        "x": -2,
        "y": 4,
        "z": -2,
        "name": "閃避率下降無效",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18020701,
          "statImmune": [
            "eva"
          ]
        },
        "encoded": true,
        "desc": "閃避率不會降低。"
      },
      {
        "cell": 1800101826,
        "x": -1,
        "y": 4,
        "z": -3,
        "name": "攻擊時閃避率提升9",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18111909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "self",
                  "stat": "eva",
                  "n": 1
                }
              ]
            }
          ],
          "notes": "閃避率本身不影響傷害，但算一次能力提高（allyStatUp）。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會提高自己的閃避率１階段。"
      },
      {
        "cell": 1800101827,
        "x": -3,
        "y": 5,
        "z": -2,
        "name": "HP+40",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "stat",
        "stat": "hp",
        "value": 40
      },
      {
        "cell": 1800101828,
        "x": 0,
        "y": 3,
        "z": -3,
        "name": "華麗地跳起致勝之 格鬥衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 118900,
        "value": 25
      },
      {
        "cell": 1800101829,
        "x": 0,
        "y": -3,
        "z": 3,
        "name": "華麗地跳起致勝之 格鬥衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 118900,
        "value": 25
      }
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 gym（道館）：Trainer 表 exclusivity 1、scoutMethod 4（PoMaTools meta.exclusivity 995）；體系 輔助型、EX體系 場地型（PoMaTools meta.role 2、exRole 5）。首次推出日期 2025-05-01 取自 PoMaTools 的 _startDate（1746079200000）；資料取自 brybry 遊戲資料表（2026-12-14 取得）。這是舊版 3★／5★（尾數 0）訓練家的 5★ 道館版本（尾數 1／2），short 加「（道館）」與舊版區分。",
      "道館模擬使用預設招式時間。",
      "卡洛斯的團結的鬥陣「減輕傷害」不影響輸出，未編碼；鬥陣威力加成由引擎依卡洛斯標籤數量計算。卡洛斯的團結在 Move 表 u3 = 2，和迷你傷藥Ｇ一樣編成 group \"item\"，華麗登場！（user = Trainer）編成 group \"trainer\"，都只觸發 afterTrainer。",
      "被動「生命力爆發！！」（99025701）由兩個子技能組成：格鬥屬性威力↑Ｇ2 依官方效果資料 17081902 是我方全體拍組的格鬥屬性招式威力 +20%；文字只寫「招式」，編成 scope move（含同步招式、不含拍組招式與極巨化招式），這是推測。",
      "石盤的回復 HP、減輕傷害等效果只影響我方 HP，未編碼；「解除異常狀態」「解除妨害狀態」和麻痺、畏縮、混亂無效用引擎的 cureFirst／immune 表示；石盤保留原始說明。",
      "石盤「迷你傷藥Ｇ／華麗登場！／卡洛斯的團結：招式後招式次數回復」機率為 30％／30％／20％，依「有機率的追加效果」設定決定是否發生。下盤踢：招式後招式計量槽增加 30% 同理。",
      "石盤「攻擊時閃避率提升９」提升的是閃避率，不影響我方輸出。",
      "這組拍組沒有專屬幸運技能（PotentialItem 沒有 trainerId = 10012000001 的列），luckyExclusive 為空。沒有超級進化、極巨化或太晶化。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
