/* 美極套裝卡露妮＆蒂安希 — 來源：brybry 遊戲資料表（trainerId 10158100000，2026-12-14 取得，首次推出 2023-01-12）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10158100000",
    "releaseDate": "2023-01-12",
    "name": "美極套裝卡露妮＆蒂安希",
    "short": "美極套裝卡露妮",
    "mon": "蒂安希",
    "type": "rock",
    "weak": "steel",
    "role": "tech",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "field",
    "tags": [
      "岩石",
      "卡洛斯",
      "冠軍",
      "美極套裝",
      "表演家"
    ],
    "themeSkills": [
      {"tag": "岩石", "hp": 24, "type": "rock", "atk": 24},
      {"tag": "卡洛斯", "hp": 7, "atk": 4},
      {"tag": "冠軍", "hp": 7, "atk": 4},
      {"tag": "美極套裝", "hp": 8, "atk": 5},
      {"tag": "表演家", "hp": 8, "atk": 5}
    ],
    "stats": {
      "hp": [
        98,
        171,
        240,
        515,
        575,
        635,
        815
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
        18,
        40,
        61,
        138,
        154,
        170,
        218
      ],
      "spa": [
        15,
        55,
        94,
        248,
        280,
        312,
        408
      ],
      "spd": [
        18,
        40,
        61,
        138,
        154,
        170,
        218
      ],
      "spe": [
        14,
        49,
        82,
        214,
        242,
        270,
        354
      ]
    },
    "megaScale": {
      "atk": 120,
      "def": 120,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "moves": [
      {
        "id": 317,
        "name": "岩石封鎖",
        "desc": "降低對手的速度１階段。",
        "group": "move",
        "type": "rock",
        "cat": "phys",
        "power": 39,
        "acc": 95,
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
        ],
        "notes": "「降低對手的速度１階段」說明沒有寫機率，編成 100%。對手速度不影響傷害，只記在紀錄裡。"
      },
      {
        "id": 19630,
        "name": "岩石祈願",
        "desc": "將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）",
        "group": "move",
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
        "id": 6007,
        "name": "粉紅鑽石風暴",
        "desc": "【開放條件】領域變成岩石領域時【封印條件】岩石領域被解除時降低對手的防禦２階段。提高我方全體拍組的防禦２階段。",
        "group": "buddy",
        "type": "rock",
        "cat": "phys",
        "power": 163,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "oppAll",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "def",
            "n": 2
          }
        ],
        "requires": {
          "k": "zone",
          "type": "rock"
        },
        "requiresLabel": "領域變成岩石領域時",
        "notes": "開放條件「領域變成岩石領域時」、封印條件「岩石領域被解除時」以 requires（岩石領域存在時才能使用）表示。"
      },
      {
        "id": 11581,
        "name": "揭開序幕吧！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。當自己的防禦處於提高狀態時，會讓特防也同等提高。讓自己變成附帶回復狀態。當蒂安希已經變成超級蒂安希時，還會再發揮下列所有效果。自己發動拍組招式所需的行動數會減少１次。提高自己的下次物理招式威力增強２階段。",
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
            "op": "syncCd",
            "n": -1
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spd",
            "scale": "def",
            "cap": 6,
            "if": {
              "k": "selfStatUp",
              "stat": "def"
            }
          },
          {
            "op": "note",
            "text": "自己附帶回復狀態（未模擬）"
          },
          {
            "op": "syncCd",
            "n": -1,
            "if": "mega"
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "n": 2,
            "if": "mega"
          }
        ],
        "notes": "「當自己的防禦處於提高狀態時，會讓特防也同等提高」：解讀為特防額外提高與目前防禦提升階級相同的階數（用 scale:def，上限 6），沿用「勝利的V！」（10004100000）的編碼。附帶回復狀態只影響 HP，不影響輸出，只記在紀錄裡。「當蒂安希已經變成超級蒂安希時，還會再發揮下列所有效果」（計數再 −1、下次物理招式威力增強 +2）用 if: mega 表示。"
      }
    ],
    "sync": {
      "id": 63700,
      "name": "世界第一美麗高貴之鑽石風暴",
      "desc": "變成超級蒂安希直到對戰結束。當領域為岩石領域時，威力會提高。",
      "group": "sync",
      "type": "rock",
      "cat": "phys",
      "power": 160,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "powerIf": [
        {
          "cond": {
            "k": "zone",
            "type": "rock"
          },
          "mult": 2,
          "label": "岩石領域"
        }
      ],
      "onUse": [
        {
          "op": "mega"
        }
      ],
      "notes": "變成超級蒂安希：引擎在算拍組招式傷害之前就會讓有 megaScale 的拍組超級進化，所以第一次拍組招式已經用超級進化後的能力值；onUse 的 mega 只是對應招式說明，不會重複生效。「當領域為岩石領域時，威力會提高」遊戲資料沒有給倍率，依先例（未指定的條件式拍組威力 ×２）用 powerIf 岩石領域 ×２，是估算值。"
    },
    "max": null,
    "passives": [
      {
        "id": 18040202,
        "name": "上場時速度下降Ｇ２",
        "desc": "上場時，會降低對手全體拍組的速度２階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "stat",
                "who": "opps",
                "stat": "spe",
                "n": -2
              }
            ]
          }
        ]
      },
      {
        "id": 18103609,
        "name": "招式後攻擊２擊中要害率１↑９",
        "desc": "招式成功時，將會發揮下列所有效果。提高自己的攻擊２階段。提高自己的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterMove",
            "requireHit": true,
            "do": [
              {
                "op": "stat",
                "who": "self",
                "stat": "atk",
                "n": 2
              },
              {
                "op": "stat",
                "who": "self",
                "stat": "crit",
                "n": 1
              }
            ]
          }
        ],
        "notes": "「招式成功時」編成寶可夢招式（含同步招式）命中後；訓練家招式不算（引擎的 afterMove 不含訓練家招式）。"
      },
      {
        "id": 18021701,
        "name": "防禦下降無效Ｇ",
        "desc": "我方全體拍組的防禦不會降低。",
        "statImmune": [
          "def"
        ],
        "notes": "「我方全體拍組的防禦不會降低」：引擎的 statImmune 只保護自己，其他隊友的部分沒有對應機制，未編碼。"
      }
    ],
    "saPassive": {
      "id": 32010201,
      "name": "皇家卡洛斯公主",
      "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。首次上場時，會將領域變成岩石領域。（岩石領域會提高岩石屬性的攻擊的威力。）當我方使天氣、場地或領域生效時，會提高我方全體拍組的下次物理招式威力增強１階段。",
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
          "on": "battleStart",
          "do": [
            {
              "op": "zone",
              "type": "rock",
              "ex": false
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
            }
          ]
        }
      ],
      "notes": "PassiveSkillChild：15010101 首次上場時計數加速１、19027601 首次上場時變成岩石領域、17063509 烏拉烏拉的海風（我方使天氣、場地或領域生效時，我方全體下次物理招式威力增強 +1；沿用 10112000002 的 teamSetWeather／teamSetTerrain／teamSetZone 編碼）。說明含「首次上場時」，超級進化後不會重新觸發。"
    },
    "grid": [
      {
        "cell": 1015810000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015810001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1015810002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015810003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1015810004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015810005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015810006,
        "x": 0, "y": 2, "z": -2,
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
        "cell": 1015810007,
        "x": 0, "y": 4, "z": -4,
        "name": "上場時擊中要害率提升Ｇ１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
        "cell": 1015810008,
        "x": 0, "y": 5, "z": -5,
        "name": "拍組招式瞄準要害１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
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
        "cell": 1015810009,
        "x": 0, "y": -2, "z": 2,
        "name": "岩石領域時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17061601,
          "notes": "岩石領域時每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當領域為岩石領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1015810010,
        "x": -1, "y": -3, "z": 4,
        "name": "岩石祈願：首次招式後計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "moveId": 19630,
        "effect": {
          "id": 15012401,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19630,
              "firstMoveUse": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -1
                }
              ]
            }
          ],
          "notes": "「首次招式成功時」掛在岩石祈願上，依規則用 moveId + firstMoveUse（該招式首次成功）。"
        },
        "encoded": true,
        "desc": "首次招式成功時，會讓發動拍組招式所需的行動數減少１次。"
      },
      {
        "cell": 1015810011,
        "x": 1, "y": -4, "z": 3,
        "name": "岩石領域時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 19023803,
          "extends": [
            {
              "field": "zone",
              "key": "rock",
              "sec": 30
            }
          ],
          "notes": "岩石領域的持續時間延長 ３ × 10 秒 = 30 秒（沿用其他拍組檔的寫法）。"
        },
        "encoded": true,
        "desc": "領域變成岩石領域的瞬間在場上時，會延長岩石領域的持續時間。"
      },
      {
        "cell": 1015810012,
        "x": 1, "y": 1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1015810013,
        "x": 2, "y": 1, "z": -3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015810014,
        "x": 1, "y": 2, "z": -3,
        "name": "岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 317,
        "value": 4
      },
      {
        "cell": 1015810015,
        "x": 3, "y": 1, "z": -4,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015810016,
        "x": 2, "y": 2, "z": -4,
        "name": "岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 317,
        "value": 4
      },
      {
        "cell": 1015810017,
        "x": 1, "y": 3, "z": -4,
        "name": "岩石封鎖：命中率+5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 317,
        "value": 5
      },
      {
        "cell": 1015810018,
        "x": 3, "y": 2, "z": -5,
        "name": "岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 317,
        "value": 4
      },
      {
        "cell": 1015810019,
        "x": 2, "y": 3, "z": -5,
        "name": "岩石封鎖：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 317,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 317,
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
        "cell": 1015810020,
        "x": 1, "y": 4, "z": -5,
        "name": "依對手速度降幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16011301,
          "power": [
            {
              "scope": "sync",
              "stat": "spe",
              "perStage": 0.16666666666666666,
              "cap": 1,
              "target": "enemy"
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依能力階段」類被動的既有估值：每降低 1 階對手速度，拍組招式威力 +16.7%，最多 +100%。"
        },
        "encoded": true,
        "desc": "對手的速度降低得越多，自己的拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1015810021,
        "x": 3, "y": 3, "z": -6,
        "name": "上場時速度下降Ｇ１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 18040201,
          "triggers": [
            {
              "on": "battleStart",
              "do": [
                {
                  "op": "stat",
                  "who": "opps",
                  "stat": "spe",
                  "n": -1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "上場時，會降低對手全體拍組的速度１階段。"
      },
      {
        "cell": 1015810022,
        "x": 2, "y": 4, "z": -6,
        "name": "岩石封鎖：攻擊時速度下降２階段９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 317,
        "effect": {
          "id": 18102909,
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 317,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spe",
                  "n": -2
                }
              ]
            }
          ],
          "notes": "等級 9 的「攻擊時…」說明沒有寫機率，編成 100%。對手速度不影響傷害。"
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的速度２階段。"
      },
      {
        "cell": 1015810023,
        "x": -2, "y": 1, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015810024,
        "x": -3, "y": 1, "z": 2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015810025,
        "x": -2, "y": 0, "z": 2,
        "name": "粉紅鑽石風暴：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6007,
        "value": 3
      },
      {
        "cell": 1015810026,
        "x": -3, "y": 0, "z": 3,
        "name": "攻擊+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10
      },
      {
        "cell": 1015810027,
        "x": -1, "y": -1, "z": 2,
        "name": "粉紅鑽石風暴：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6007,
        "value": 3
      },
      {
        "cell": 1015810028,
        "x": -2, "y": -1, "z": 3,
        "name": "揭開序幕吧！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11581,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11581,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11581,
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
        "cell": 1015810029,
        "x": -3, "y": -1, "z": 4,
        "name": "揭開序幕吧！：招式後場地招式計量槽加速９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11581,
        "effect": {
          "id": 19023709,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11581,
              "do": [
                {
                  "op": "gaugeAccelField"
                }
              ]
            }
          ],
          "notes": "這格掛在訓練家／道具招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "招式成功時，會讓我方場地變成招式計量槽加速狀態。"
      },
      {
        "cell": 1015810030,
        "x": -1, "y": -2, "z": 3,
        "name": "特防提升時拍組招式威力提升５",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16015905,
          "power": [
            {
              "scope": "sync",
              "value": 0.5,
              "cond": {
                "k": "selfStatUp",
                "stat": "spd"
              }
            }
          ],
          "notes": "等級 5 → +50%（通用規則：等級 × 10%，遊戲資料沒有倍率數字）；「自己的特防提高時」用自己特防階段 > 0 判斷。"
        },
        "encoded": true,
        "desc": "當自己的特防提高時，會提高拍組招式的威力。"
      },
      {
        "cell": 1015810031,
        "x": -2, "y": -2, "z": 4,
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
        "cell": 1015810032,
        "x": 2, "y": -1, "z": -1,
        "name": "灼傷無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 17010201,
          "immune": [
            "burn"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入灼傷狀態。"
      },
      {
        "cell": 1015810033,
        "x": 3, "y": -2, "z": -1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1015810034,
        "x": 2, "y": -2, "z": 0,
        "name": "岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 317,
        "value": 4
      },
      {
        "cell": 1015810035,
        "x": 1, "y": -2, "z": 1,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1015810036,
        "x": 3, "y": -3, "z": 0,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015810037,
        "x": 2, "y": -3, "z": 1,
        "name": "岩石封鎖：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 317,
        "value": 4
      },
      {
        "cell": 1015810038,
        "x": 1, "y": -3, "z": 2,
        "name": "岩石領域時招式計量槽加速３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 12012003,
          "gaugeAccel": [
            {
              "n": 3,
              "cond": {
                "k": "zone",
                "type": "rock"
              }
            }
          ],
          "notes": "岩石領域時計量槽累積 ×[1＋3×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當領域為岩石領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1015810039,
        "x": 3, "y": -4, "z": 1,
        "name": "岩石領域時異常無效",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17012701,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": { "k": "zone", "type": "rock" }
        },
        "encoded": true,
        "desc": "當領域為岩石領域時，不會陷入異常狀態。"
      },
      {
        "cell": 1015810040,
        "x": 2, "y": -4, "z": 2,
        "name": "岩石祈願：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 3,
        "kind": "passive",
        "moveId": 19630,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 19630,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 19630,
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
        "cell": 1015810041,
        "x": -1, "y": 2, "z": -1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1015810042,
        "x": -2, "y": 3, "z": -1,
        "name": "沙暴無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 20010101,
          "notes": "不會受到沙暴所造成的傷害：只影響我方受到的傷害，未模擬。"
        },
        "encoded": false,
        "desc": "不會受到沙暴所造成的傷害。"
      },
      {
        "cell": 1015810043,
        "x": -1, "y": 3, "z": -2,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1015810044,
        "x": -3, "y": 4, "z": -1,
        "name": "粉紅鑽石風暴：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6007,
        "value": 3
      },
      {
        "cell": 1015810045,
        "x": -2, "y": 4, "z": -2,
        "name": "粉紅鑽石風暴：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6007,
        "value": 3
      },
      {
        "cell": 1015810046,
        "x": -3, "y": 5, "z": -2,
        "name": "粉紅鑽石風暴：威力+3",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6007,
        "value": 3
      },
      {
        "cell": 1015810047,
        "x": -1, "y": 4, "z": -3,
        "name": "防禦+10",
        "energy": 4,
        "orbs": 48,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "def",
        "value": 10
      },
      {
        "cell": 1015810048,
        "x": -2, "y": 5, "z": -3,
        "name": "沙暴時招式計量槽加速２",
        "energy": 9,
        "orbs": 108,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 12010402,
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "weather",
                "key": "sandstorm"
              }
            }
          ],
          "notes": "沙暴時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當天氣為沙暴時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1015810049,
        "x": -3, "y": 6, "z": -3,
        "name": "沙暴時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17040901,
          "notes": "沙暴時每次行動後回復自己的 HP：沒有公布回復量，未編碼。"
        },
        "encoded": false,
        "desc": "當天氣為沙暴時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1015810050,
        "x": -1, "y": 5, "z": -4,
        "name": "依防禦升幅威力提升",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13012401,
          "power": [
            {
              "scope": "move",
              "stat": "def",
              "perStage": 0.05,
              "cap": 0.3
            }
          ],
          "notes": "遊戲資料沒有倍率數字，依引擎對「依…升幅威力提升」既有的編碼：每提高 1 階防禦，招式威力 +5%，最多 +30%。"
        },
        "encoded": true,
        "desc": "自己的防禦提高得越多，招式的威力就提高得越多。"
      },
      {
        "cell": 1015810051,
        "x": -2, "y": 6, "z": -4,
        "name": "沙暴時全種類下降無效",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18021001,
          "notes": "沙暴時能力不會被降低：引擎只對指定單項能力有 statImmune，這個條件式的全種類無效未編碼（輸出不受影響，除非對手降低我方能力）。"
        },
        "encoded": false,
        "desc": "當天氣為沙暴時，所有的能力都不會降低。"
      },
      {
        "cell": 1015810052,
        "x": 0, "y": 3, "z": -3,
        "name": "世界第一美麗高貴之鑽石風暴：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 63700,
        "value": 25
      },
      {
        "cell": 1015810053,
        "x": 0, "y": -3, "z": 3,
        "name": "世界第一美麗高貴之鑽石風暴：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 63700,
        "value": 25
      },
      {
        "cell": 1800102780,
        "x": -4, "y": 4, "z": 0,
        "name": "世界第一美麗高貴之鑽石風暴：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 63700,
        "value": 30
      },
      {
        "cell": 1800102781,
        "x": -4, "y": 3, "z": 1,
        "name": "世界第一美麗高貴之鑽石風暴：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 63700,
        "value": 30
      },
      {
        "cell": 1800102782,
        "x": -4, "y": 2, "z": 2,
        "name": "世界第一美麗高貴之鑽石風暴：威力+30",
        "energy": 0,
        "orbs": 5,
        "kind": "power",
        "moveId": 63700,
        "value": 30
      }
    ],
    "luckyExclusive": [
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
        "notes": "專屬幸運技能（itemId 540000000396，PotentialLot 707006 三選一之一）。等級 3 → +30%（通用規則：等級 × 10%）。"
      },
      {
        "id": 16010305,
        "name": "拍組招式效果絕佳時威力↑５",
        "desc": "當效果絕佳時，會提高該拍組招式的威力。",
        "key": "ex16010305",
        "power": [
          {
            "scope": "sync",
            "value": 0.5,
            "cond": "superEffective"
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000396，PotentialLot 707006 三選一之一）。等級 5 → +50%（通用規則：等級 × 10%）。"
      },
      {
        "id": 17085605,
        "name": "首次上場時拍組招式增強５",
        "desc": "首次上場時，會提高自己的下次拍組招式威力增強５階段。",
        "key": "ex17085605",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "sync",
                "n": 5
              }
            ]
          }
        ],
        "notes": "專屬幸運技能（itemId 540000000396，PotentialLot 707006 三選一之一）。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2023-01-12 核對 PoMaTools 的 _startDate（2023-01-12T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 tech、EX 體系 field（2024-08-05 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "超級進化：拍組招式「世界第一美麗高貴之鑽石風暴」讓蒂安希超級進化（MonsterVariation form 1），能力倍率 atk 120、def 120、spa 100、spd 100、spe 100（megaScale）；超級進化後的招式與進化前相同，沒有換招，也沒有額外被動。",
      "岩石領域：岩石祈願（２次）把領域變成岩石領域；粉紅鑽石風暴的開放條件「領域變成岩石領域時」用 requires 表示。拍組招式的「當領域為岩石領域時，威力會提高」沒有倍率資料，用 powerIf 岩石領域 ×２（估算）。",
      "被動「招式後攻擊２擊中要害率１↑９」編成寶可夢招式（含同步招式）成功後自己攻擊 +2、擊中要害率 +1；「防禦下降無效Ｇ」只有自己受保護，隊友的部分未編碼。",
      "「揭開序幕吧！」：「當自己的防禦處於提高狀態時，會讓特防也同等提高」解讀為特防額外提高與目前防禦提升階級相同的階數（用 scale:def，上限 6，沿用 10004100000 的編碼）；附帶回復狀態不影響輸出，只記在紀錄裡；超級蒂安希時的額外效果用 if: mega 表示。",
      "超覺醒被動「皇家卡洛斯公主」（TrainerSpecialAwaking 32010201，超覺醒 5 解鎖）：首次上場時計數 −1、首次上場時變成岩石領域、我方使天氣／場地／領域生效時全體下次物理招式威力增強 +1。",
      "石盤有機率的效果（招式後招式計量槽增加３ 40%、招式後招式次數回復２ 30%）依「有機率的追加效果」設定（預設當作沒發生）；訓練家招式的石盤依規則用 afterTrainer 加 moveId。",
      "「依對手速度降幅拍組招式↑」「依防禦升幅威力提升」「特防提升時拍組招式威力提升５」遊戲資料沒有倍率數字，沿用既有估值：拍組招式每階 +16.7%（最多 +100%）、招式每階 +5%（最多 +30%）、特防提升時拍組招式 +50%（等級 × 10%）。",
      "未編碼：石盤「岩石領域時ＨＰ回復１」「沙暴時ＨＰ回復１」「首次拍組招式後下次傷害防禦」「沙暴無效」「沙暴時全種類下降無效」只影響我方 HP、受到的傷害或能力下降。「灼傷無效」「解除妨害狀態」用引擎的 immune／cureFirst 表示。",
      "專屬幸運技能（itemId 540000000396，PotentialLot 707006）三選一：擊中要害時威力提升３、拍組招式效果絕佳時威力↑５、首次上場時拍組招式增強５，數值依通用規則（等級 × 10%）估算。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
