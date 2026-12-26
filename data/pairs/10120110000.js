/* 美極套裝露莎米奈（異裝）＆虛吾伊德 — 來源：brybry 遊戲資料表（trainerId 10120110000，初登場 v2.75.0） */
(function (root) {
  const PAIR = {
    "id": "10120110000",
    "releaseDate": "2026-12-18",
    "name": "美極套裝露莎米奈（異裝）＆虛吾伊德",
    "short": "美極套裝露莎米奈（異裝）",
    "mon": "虛吾伊德",
    "type": "rock",
    "weak": "ground",
    "role": "strikeS",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "field",
    "tags": [
      "岩石",
      "阿羅拉",
      "邪惡組織",
      "美極套裝",
      "大姐姐"
    ],
    "themeSkills": [
      {
        "tag": "岩石",
        "atk": 30,
        "type": "rock"
      },
      {
        "tag": "阿羅拉",
        "atk": 8
      },
      {
        "tag": "邪惡組織",
        "atk": 8
      },
      {
        "tag": "美極套裝",
        "atk": 9
      },
      {
        "tag": "大姐姐",
        "atk": 9
      }
    ],
    "stats": {
      "hp": [
        98,
        174,
        246,
        532,
        592,
        652,
        832
      ],
      "atk": [
        10,
        27,
        42,
        108,
        120,
        132,
        168
      ],
      "def": [
        11,
        30,
        48,
        114,
        130,
        146,
        194
      ],
      "spa": [
        14,
        67,
        118,
        316,
        360,
        404,
        536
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
        57,
        99,
        264,
        300,
        336,
        444
      ]
    },
    "moves": [
      {
        "id": 6248,
        "name": "力量寶石・幻燈",
        "desc": "【開放條件】自己的特攻處於提高狀態時【封印條件】無自己的氣魄提高得越多，威力就越大。（威力最多可提升１０階段。）降低對手的特防２階段。即使對象為複數，招式的威力也不會降低。",
        "group": "buddy",
        "type": "rock",
        "cat": "spec",
        "power": 150,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "chance": 1
          }
        ],
        "opensOnceStatRaised": "spa",
        "powerBySyncBuff": 0.1
      },
      {
        "id": 19630,
        "name": "岩石祈願",
        "desc": "將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）",
        "group": "item",
        "type": null,
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 2,
        "uses": 2,
        "target": "field",
        "onUse": [
          {
            "op": "zone",
            "type": "rock",
            "ex": false
          }
        ]
      },
      {
        "id": 6249,
        "name": "流星光束・浮月",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時變成等待攻擊狀態。變成等待攻擊狀態時，會提高自己的特攻１階段。（未變成等待攻擊狀態時，無法提高特攻。）再次使用此招式時，將會解除等待攻擊狀態並且攻擊對手。在等待攻擊狀態時，無法做出其他行動。當自己變成挺住狀態時，會跳過等待攻擊狀態直接使出攻擊。攻擊必定會命中。自己的氣魄提高得越多，威力就越大。（威力最多可提升１０階段。）即使對象為複數，招式的威力也不會降低。回復自己的ＨＰ，約為自己最大ＨＰ的２０％。使出此招式攻擊且自己的「岩石祈願」的剩餘次數為１以上時，會減少該使用次數１次並將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）",
        "group": "buddy",
        "type": "rock",
        "cat": "spec",
        "power": 260,
        "acc": 0,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "healMaxHp",
            "percent": 20
          },
          {
            "op": "spendUse",
            "moveId": 19630,
            "effects": [
              {
                "op": "zone",
                "type": "rock",
                "ex": false
              }
            ]
          }
        ],
        "lockedUntilTeamSync": true,
        "powerBySyncBuff": 0.1,
        "notes": "「當自己變成挺住狀態時，會跳過等待攻擊狀態直接使出攻擊」：被動「以宛若深海的愛」首次上場時讓自己變成挺住狀態，引擎不模擬挺住，當作一直處於挺住狀態，所以這招不進入等待攻擊（沒有 chargeUnless），「變成等待攻擊狀態時，會提高自己的特攻１階段」也不會發生。"
      },
      {
        "id": 11202,
        "name": "真是種神奇的東西呢",
        "desc": "讓自己變成附帶回復狀態。讓自己變成下次傷害防禦狀態。提高自己的下次拍組招式威力增強５階段。",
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
            "op": "upNext",
            "n": 5,
            "cat": "sync",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 128100,
      "name": "灌注毫無保留的愛之流星光束",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "rock",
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
        "id": 28041901,
        "name": "阿羅拉的深沉的愛",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有阿羅拉標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）除了特定情況之外，只要寶可夢招式或拍組招式的攻擊命中就必定會擊中要害。",
        "alwaysCritScope": "moveAndSync",
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "阿羅拉",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 99052701,
        "name": "以宛若深海的愛",
        "desc": "首次上場時，將會發揮下列所有效果。提高自己的特攻６階段。讓自己變成挺住狀態。將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "spa",
                "n": 6
              },
              {
                "op": "zone",
                "type": "rock",
                "ex": false
              }
            ]
          }
        ],
        "notCounted": "挺住狀態：不計算我方受到的傷害，流星光束・浮月一律當作已經挺住。",
        "notes": "挺住效果和等待攻擊門檻採開場可跳過的近似。"
      },
      {
        "id": 99052801,
        "name": "時而侵蝕的愛之毒",
        "desc": "首次使出招式攻擊成功時，會降低對手的岩石屬性抵抗１階段。首次使出招式攻擊成功時，會讓發動拍組招式所需的行動數減少３次。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "who": "hitTargets",
                "type": "rock",
                "n": -1
              },
              {
                "op": "syncCd",
                "n": -3
              }
            ]
          }
        ]
      },
      {
        "id": 17092909,
        "name": "隊伍使出拍組招式後賦予特殊增強(２)９",
        "desc": "我方隊伍使出拍組招式後，會提高自己的下次特殊招式威力增強２階段。",
        "triggers": [
          {
            "on": "teamSync",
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
      }
    ],
    "saPassive": null,
    "grid": [
      {
        "cell": 1012011000,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": 0,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1012011001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1012011002,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1012011003,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 0,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1012011004,
        "energy": 0,
        "orbs": 5,
        "x": -1,
        "y": 1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1012011005,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1012011006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "究極的共存心願",
        "effect": {
          "triggers": [
            {
              "on": "teamSetZone",
              "zoneType": "rock",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                },
                {
                  "op": "upNext",
                  "n": 3,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當我方使岩石領域生效時，會提高自己的下次特殊招式威力增強１階段。當我方使岩石領域生效時，會提高自己的下次拍組招式威力增強３階段。"
      },
      {
        "cell": 1012011007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "moveId": 19630,
        "kind": "passive",
        "name": "岩石祈願：首次次數為０時招式次數回復１",
        "effect": {
          "triggers": [
            {
              "on": "firstDepleteMove",
              "moveId": 19630,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19630,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "當招式的使用次數首次變成０時，會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1012011008,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1012011009,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1012011010,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1012011011,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": 2,
        "z": -3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1012011012,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6248,
        "value": 2,
        "name": "力量寶石・幻燈：威力+2"
      },
      {
        "cell": 1012011013,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": 2,
        "z": -5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6248,
        "value": 2,
        "name": "力量寶石・幻燈：威力+2"
      },
      {
        "cell": 1012011014,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": 3,
        "z": -4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6248,
        "value": 2,
        "name": "力量寶石・幻燈：威力+2"
      },
      {
        "cell": 1012011015,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": 3,
        "z": -5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除異常狀態",
        "effect": {
          "cureFirst": "abnormal"
        },
        "encoded": true,
        "desc": "當自己首次陷入異常狀態時，會解除自己的異常狀態。"
      },
      {
        "cell": 1012011016,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": 3,
        "z": -6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "攻擊時賦予混亂９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "status",
                  "who": "hitTargets",
                  "kind": "confusion",
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會讓對手陷入混亂狀態。"
      },
      {
        "cell": 1012011017,
        "energy": 10,
        "orbs": 120,
        "x": 1,
        "y": 4,
        "z": -5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅威力提升",
        "effect": {
          "power": [
            {
              "scope": "move",
              "stat": "spa",
              "perStage": 0.05,
              "cap": 0.3
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1012011018,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": 4,
        "z": -6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "攻擊時攻擊特攻下降９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -1,
                  "chance": 1
                },
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spa",
                  "n": -1,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的攻擊和特攻１階段。"
      },
      {
        "cell": 1012011019,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1012011020,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": -1,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1012011021,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1012011022,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -2,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1012011023,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6249,
        "value": 2,
        "name": "流星光束・浮月：威力+2"
      },
      {
        "cell": 1012011024,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6249,
        "value": 2,
        "name": "流星光束・浮月：威力+2"
      },
      {
        "cell": 1012011025,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6249,
        "value": 2,
        "name": "流星光束・浮月：威力+2"
      },
      {
        "cell": 1012011026,
        "energy": 9,
        "orbs": 108,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "passive",
        "name": "岩石領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "rock"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為岩石領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1012011027,
        "energy": 8,
        "orbs": 96,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 2,
        "kind": "passive",
        "name": "岩石領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為岩石領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1012011028,
        "energy": 10,
        "orbs": 120,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 3,
        "kind": "passive",
        "name": "岩石領域時間延長３",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "rock",
              "sec": 30
            }
          ]
        },
        "encoded": true,
        "desc": "領域變成岩石領域的瞬間在場上時，會延長岩石領域的持續時間。"
      },
      {
        "cell": 1012011029,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "僅限一次再次挺住",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "除了特定情況之外，首次以挺住的效果使ＨＰ剩下１時，會讓自己再次變成挺住狀態。"
      },
      {
        "cell": 1012011030,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -1,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1012011031,
        "energy": 5,
        "orbs": 60,
        "x": 3,
        "y": -2,
        "z": -1,
        "moveLevel": 1,
        "kind": "passive",
        "name": "中毒無效",
        "effect": {
          "immune": [
            "poison",
            "toxic"
          ]
        },
        "encoded": true,
        "desc": "不會陷入中毒狀態和劇毒狀態。"
      },
      {
        "cell": 1012011032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6249,
        "value": 2,
        "name": "流星光束・浮月：威力+2"
      },
      {
        "cell": 1012011033,
        "energy": 3,
        "orbs": 36,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6249,
        "value": 2,
        "name": "流星光束・浮月：威力+2"
      },
      {
        "cell": 1012011034,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": -3,
        "z": 0,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spe",
        "value": 10,
        "name": "速度+10"
      },
      {
        "cell": 1012011035,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "解除妨害狀態",
        "effect": {
          "cureFirst": "interference"
        },
        "encoded": true,
        "desc": "當自己首次陷入畏縮、混亂或束縛狀態時，會解除該狀態。"
      },
      {
        "cell": 1012011036,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 2,
        "moveId": 6249,
        "kind": "passive",
        "name": "流星光束・浮月：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6249,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012011037,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "依特攻升幅拍組招式↑",
        "effect": {
          "power": [
            {
              "scope": "sync",
              "stat": "spa",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ]
        },
        "encoded": true,
        "desc": "自己的特攻提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1012011038,
        "energy": 10,
        "orbs": 120,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "隊伍使出拍組招式後賦予特殊增強(１)９",
        "effect": {
          "triggers": [
            {
              "on": "teamSync",
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "我方隊伍使出拍組招式後，會提高自己的下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1012011039,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1012011040,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1012011041,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6248,
        "value": 2,
        "name": "力量寶石・幻燈：威力+2"
      },
      {
        "cell": 1012011042,
        "energy": 3,
        "orbs": 36,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6248,
        "value": 2,
        "name": "力量寶石・幻燈：威力+2"
      },
      {
        "cell": 1012011043,
        "energy": 7,
        "orbs": 84,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "moveId": 6248,
        "kind": "passive",
        "name": "力量寶石・幻燈：招式後招式計量槽增加３",
        "effect": {
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 6248,
              "do": [
                {
                  "op": "gauge",
                  "n": 1,
                  "chance": 0.4
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      },
      {
        "cell": 1012011044,
        "energy": 7,
        "orbs": 84,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "moveId": 11202,
        "kind": "passive",
        "name": "真是種神奇的東西呢：招式後下次效果絕佳威力提升９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11202,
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
        "cell": 1012011045,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": 3,
        "z": -2,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1012011046,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "moveId": 11202,
        "kind": "passive",
        "name": "真是種神奇的東西呢：首次訓練家招式後計數加速１",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "firstForTrigger": true,
              "moveId": 11202,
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
        "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1012011047,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次危機時ＨＰ回復４",
        "effect": {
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
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，約為自己最大ＨＰ的４０％。"
      },
      {
        "cell": 1012011048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 128100,
        "value": 25,
        "name": "灌注毫無保留的愛之流星光束：威力+25"
      },
      {
        "cell": 1012011049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 128100,
        "value": 25,
        "name": "灌注毫無保留的愛之流星光束：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 16018104,
        "name": "對手特防↓時拍組招式↑４",
        "desc": "當對手的特防降低時，會提高自己的拍組招式的威力。",
        "power": [
          {
            "scope": "sync",
            "value": 0.4,
            "cond": {
              "k": "targetStatDown",
              "stat": "spd"
            }
          }
        ],
        "key": "arcLucky16018104"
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
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
