/* 美極套裝南廈＆麻麻鰻魚王 — 來源：brybry 遊戲資料表（trainerId 10109100000，2026-12-14 取得，首次推出 2024-11-02）；格式見 FORMAT.md */
(function (root) {
  const PAIR = {
    "id": "10109100000",
    "releaseDate": "2024-11-02",
    "name": "美極套裝南廈＆麻麻鰻魚王",
    "short": "美極套裝南廈",
    "mon": "麻麻鰻魚王",
    "type": "electric",
    "weak": "ground",
    "role": "field",
    "rarity": 5,
    "category": "pokefair",
    "exRole": "tech",
    "tags": [
      "電",
      "合眾",
      "對戰設施的強者",
      "美極套裝",
      "組隊對戰"
    ],
    "themeSkills": [
      {"tag": "電", "hp": 24, "spe": 24},
      {"tag": "合眾", "hp": 7, "spe": 7},
      {"tag": "對戰設施的強者", "hp": 7, "spe": 7},
      {"tag": "美極套裝", "hp": 8, "spe": 8},
      {"tag": "組隊對戰", "hp": 8, "spe": 8}
    ],
    "stats": {
      "hp": [
        107,
        185,
        260,
        546,
        610,
        674,
        866
      ],
      "atk": [
        17,
        60,
        99,
        264,
        300,
        336,
        444
      ],
      "def": [
        14,
        36,
        57,
        134,
        150,
        166,
        214
      ],
      "spa": [
        15,
        57,
        96,
        250,
        282,
        314,
        410
      ],
      "spd": [
        13,
        35,
        56,
        133,
        149,
        165,
        213
      ],
      "spe": [
        12,
        53,
        92,
        246,
        278,
        310,
        406
      ]
    },
    "moves": [
      {
        "id": 422,
        "name": "雷電牙",
        "desc": "有１０％的機率會讓對手陷入畏縮狀態。有１０％的機率會讓對手陷入麻痺狀態。",
        "group": "move",
        "type": "electric",
        "cat": "phys",
        "power": 47,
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
            "kind": "paralysis",
            "chance": 0.1
          }
        ],
        "notes": "畏縮 10%，依「有機率的追加效果」設定（預設當作沒發生）；麻痺 10% 因為被動「１８０度大轉向的發展」變成 100%，一定發生。"
      },
      {
        "id": 8214,
        "name": "合眾的團結",
        "desc": "分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。讓我方場地變成合眾鬥陣（防禦）。合眾鬥陣（防禦）將會發揮下列所有效果。提高我方全體拍組的招式和拍組招式威力５％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害１０％。當我方場地中擁有合眾標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋５％。）（威力最多可提升２０％，傷害最多可減輕２５％。）",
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
            "key": "unova_def",
            "name": "合眾鬥陣（防禦）",
            "cat": "def",
            "tag": "合眾"
          }
        ],
        "notes": "合眾鬥陣（防禦）的「減輕我方全體拍組受到招式和拍組招式攻擊時的傷害」不影響輸出，未編碼。鬥陣威力加成由引擎依合眾標籤數量計算（基本 5%，我方每有 1 對合眾標籤拍組再 +5%，最多 20%；遊戲資料表說明裡的數字是 per_ 開頭的參數，依既有的小陽（阿羅拉）8220 對照為 5%）。說明裡「讓我方場地變成＜鬥陣名稱＞」在資料表的參數有缺漏，鬥陣名稱依 Idx 9 對應的 40000377 取「合眾鬥陣（防禦）」。"
      },
      {
        "id": 6087,
        "name": "降雷之瘋狂伏特",
        "desc": "【開放條件】對手的場地上有陷入異常狀態，或畏縮、混亂、束縛的狀態變化的寶可夢時【封印條件】對手的場地上變為沒有陷入異常狀態，或畏縮、混亂、束縛的狀態變化的寶可夢時當對手陷入麻痺狀態時，會降低對手的防禦２階段。當對手陷入灼傷狀態時，會降低對手的特防２階段。當對手陷入畏縮狀態時，會降低對手的速度２階段。當對手陷入中毒或劇毒狀態時，會回復我方全體拍組的ＨＰ。當對手陷入混亂狀態時，會讓自己變成下次計量槽消耗０狀態。當對手陷入束縛狀態時，會提高自己的下次物理招式威力增強１階段。",
        "group": "buddy",
        "type": "electric",
        "cat": "phys",
        "power": 160,
        "acc": 100,
        "gauge": 2,
        "uses": 0,
        "target": "opp1",
        "requires": {
          "k": "or",
          "of": [
            "enemyStatus",
            {
              "k": "enemyStatus",
              "kind": "flinch"
            },
            {
              "k": "enemyStatus",
              "kind": "confusion"
            },
            {
              "k": "enemyStatus",
              "kind": "trap"
            }
          ]
        },
        "requiresLabel": "對手的場地上有陷入異常狀態，或畏縮、混亂、束縛的狀態變化的寶可夢時",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "def",
            "n": -2,
            "if": {
              "k": "targetStatusKind",
              "kind": "paralysis"
            }
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -2,
            "if": {
              "k": "targetStatusKind",
              "kind": "burn"
            }
          },
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spe",
            "n": -2,
            "if": {
              "k": "targetStatusKind",
              "kind": "flinch"
            }
          },
          {
            "op": "freeNext",
            "who": "self",
            "if": {
              "k": "targetStatusKind",
              "kind": "confusion"
            }
          },
          {
            "op": "upNext",
            "who": "self",
            "cat": "phys",
            "n": 1,
            "if": {
              "k": "targetStatusKind",
              "kind": "trap"
            }
          }
        ],
        "notes": "開放條件「對手的場地上有陷入異常狀態，或畏縮、混亂、束縛的狀態變化的寶可夢時」、封印條件相反，以 requires: enemyStatus（異常狀態）加上畏縮、混亂、束縛表示。目標處於麻痺、灼傷、畏縮、混亂、束縛時的追加效果用 if: targetStatusKind 表示。「當對手陷入中毒或劇毒狀態時，會回復我方全體拍組的ＨＰ」只影響 HP，未編碼。"
      },
      {
        "id": 11091,
        "name": "目標是贏得勝利！",
        "desc": "讓我方變成下次必中要害狀態。讓我方變成下次效果絕佳威力提升狀態。提高我方的下次拍組招式威力增強５階段。提高我方的地面屬性抵抗２階段。",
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
            "op": "critNext",
            "who": "allyTarget"
          },
          {
            "op": "seNext",
            "who": "allyTarget"
          },
          {
            "op": "upNext",
            "who": "allyTarget",
            "cat": "sync",
            "n": 5
          }
        ],
        "notes": "「提高我方的地面屬性抵抗２階段」：沒有招式依地面屬性抵抗提高威力，只影響我方受到的傷害，未編碼。"
      }
    ],
    "sync": {
      "id": 112500,
      "name": "超群非凡之電之衝擊",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "electric",
      "cat": "phys",
      "power": 250,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1"
    },
    "max": {
      "id": 7027,
      "name": "極巨閃電",
      "desc": "將場地變成電氣場地。",
      "group": "max",
      "type": "electric",
      "cat": "phys",
      "power": 400,
      "acc": 0,
      "gauge": 0,
      "uses": 0,
      "target": "opp1",
      "onHit": [
        {
          "op": "terrain",
          "type": "electric",
          "ex": false
        }
      ],
      "notes": "MonsterVariation form 4：moveDynamax1Id 與 moveDynamax3Id 都是「極巨閃電」（電、物理，7027），moveDynamax2Id、4 為 -1。兩個位置是同一招，所以沒有 otherMax；沒有極巨防壁。"
    },
    "passives": [
      {
        "id": 99019601,
        "name": "南下電車的發車廣播",
        "desc": "當對手陷入異常狀態且以對手為對象的拍組極巨化招式成功時，會讓我方全體拍組變成下次計量槽消耗０狀態。當對手陷入畏縮、混亂或束縛狀態且以對手為對象的拍組極巨化招式成功時，會提高自己的下次物理招式威力增強２階段。",
        "triggers": [
          {
            "on": "afterMax",
            "if": "targetAilment",
            "do": [
              {
                "op": "freeNext",
                "who": "allies"
              }
            ]
          },
          {
            "on": "afterMax",
            "if": "targetInterference",
            "do": [
              {
                "op": "upNext",
                "who": "self",
                "cat": "phys",
                "n": 2
              }
            ]
          }
        ],
        "notes": "「以對手為對象的拍組極巨化招式成功時」：拍組極巨化招式的對象是對手單體。對手（目標）處於異常狀態（targetAilment）時，我方全體下次計量槽消耗０；處於畏縮、混亂或束縛（targetInterference）時，自己的下次物理招式威力增強 +２。"
      },
      {
        "id": 99019701,
        "name": "１８０度大轉向的發展",
        "desc": "當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率。使出招式攻擊成功時，會讓對手陷入束縛狀態。",
        "statusChanceMultiplier": 10,
        "statusFamily": "abnormal",
        "triggers": [
          {
            "on": "afterAttackHit",
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "trap"
              }
            ]
          }
        ],
        "notes": "「使出招式攻擊成功時，會讓對手陷入束縛狀態」編成每次寶可夢招式（含同步招式）攻擊成功都讓目標陷入束縛（說明沒有機率，100%）。「當招式的追加效果可使對手陷入異常狀態時，會提高該追加效果的成功率」：依官方效果資料 99019701，成功率變成 10 倍。只提高異常狀態（麻痺等），套用到這組所有寶可夢招式本身的追加效果（被動觸發的效果和拍組招式不算）；雷電牙的麻痺 10% 變 100%，一定發生。"
      },
      {
        "id": 18103609,
        "name": "招式後攻擊２擊中要害率１↑９",
        "desc": "招式成功時，將會發揮下列所有效果。提高自己的攻擊２階段。提高自己的擊中要害率１階段。",
        "triggers": [
          {
            "on": "afterMoveOrTrainer",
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
        "notes": "「招式成功時」包含寶可夢招式、道具類招式和訓練家招式（afterMoveOrTrainer）。"
      }
    ],
    "saPassive": {
      "id": 32015701,
      "name": "遵守規則，安全駕駛",
      "desc": "在訓練家首次使出招式時，會讓發動拍組招式所需的行動數減少２次。當我方場地為合眾鬥陣（防禦）時，會提高我方全體拍組的拍組招式的威力。我方場地變成合眾鬥陣（防禦）的瞬間在場上時，會延長合眾鬥陣（防禦）的持續時間。",
      "triggers": [
        {
          "on": "afterTrainer",
          "firstForTrigger": true,
          "do": [
            {
              "op": "syncCd",
              "n": -2
            }
          ]
        }
      ],
      "power": [
        {
          "scope": "sync",
          "who": "allies",
          "value": 0.3,
          "cond": {
            "k": "circle",
            "key": "unova_def"
          }
        }
      ],
      "extends": [
        {
          "field": "circle",
          "key": "unova_def",
          "sec": 30
        }
      ],
      "notes": "PassiveSkillChild：15013602 首次訓練家招式後計數加速２（afterTrainer＋firstForTrigger）、16018803 合眾鬥陣（防禦）時拍組招式↑Ｇ３（我方全體拍組招式 +30%，等級 3 → 30%，官方效果資料 16018803）、19028503 合眾鬥陣（防禦）時間延長３（延長 ３ × 10 秒 = 30 秒）。"
    },
    "grid": [
      {
        "cell": 1010910000,
        "x": 1, "y": 0, "z": -1,
        "name": "HP+10",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010910001,
        "x": 1, "y": -1, "z": 0,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010910002,
        "x": 0, "y": -1, "z": 1,
        "name": "防禦+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010910003,
        "x": -1, "y": 0, "z": 1,
        "name": "攻擊+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010910004,
        "x": -1, "y": 1, "z": 0,
        "name": "特防+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010910005,
        "x": 0, "y": 1, "z": -1,
        "name": "速度+5",
        "energy": 0,
        "orbs": 5,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010910006,
        "x": 0, "y": -2, "z": 2,
        "name": "鬥陣時異常無效",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17014001,
          "immune": ["paralysis", "poison", "toxic", "burn", "sleep", "freeze"],
          "immuneIf": "anyCircle"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，不會陷入異常狀態。"
      },
      {
        "cell": 1010910007,
        "x": 0, "y": -4, "z": 4,
        "name": "首次拍組招式後訓練家招式次數回復１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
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
                  "moveId": 11091,
                  "n": 1
                },
                {
                  "op": "restoreUse",
                  "who": "self",
                  "moveId": 8214,
                  "n": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會幫自己的訓練家招式的使用次數回復１次。"
      },
      {
        "cell": 1010910008,
        "x": 0, "y": -5, "z": 5,
        "name": "合眾鬥陣（防禦）時威力↑Ｇ２",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 13082002,
          "power": [
            {
              "scope": "move",
              "who": "allies",
              "value": 0.2,
              "cond": {
                "k": "circle",
                "key": "unova_def"
              }
            }
          ],
          "notes": "等級 2 → 我方全體招式威力 +20%（官方效果資料 13082002）。需要合眾鬥陣（防禦）。"
        },
        "encoded": true,
        "desc": "當我方場地為合眾鬥陣（防禦）時，會提高我方全體拍組的招式的威力。"
      },
      {
        "cell": 1010910009,
        "x": 0, "y": 2, "z": -2,
        "name": "電氣場地時ＨＰ回復１",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17042801,
          "notes": "電氣場地時寶可夢每次行動後回復自己的 HP：只影響我方 HP，不影響輸出，未編碼。"
        },
        "encoded": false,
        "desc": "當場地為電氣場地時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1010910010,
        "x": -1, "y": 4, "z": -3,
        "name": "我方引發鬥陣時賦予物理／特殊增強(１)Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 4,
        "kind": "passive",
        "effect": {
          "id": 17075709,
          "triggers": [
            {
              "on": "teamSetCircle",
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
        },
        "encoded": true,
        "desc": "當我方將我方場地變成任一鬥陣時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1010910011,
        "x": 1, "y": 3, "z": -4,
        "name": "拍組招式及拍組極巨化招式後賦予物理增強(２)９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 5,
        "kind": "passive",
        "effect": {
          "id": 17075809,
          "triggers": [
            {
              "on": "afterSync",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            },
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "upNext",
                  "who": "self",
                  "cat": "phys",
                  "n": 2
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出拍組招式或拍組極巨化招式後，會提高自己的下次物理招式威力增強２階段。"
      },
      {
        "cell": 1010910012,
        "x": 2, "y": -1, "z": -1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010910013,
        "x": 3, "y": -1, "z": -2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010910014,
        "x": 2, "y": 0, "z": -2,
        "name": "雷電牙：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 422,
        "value": 4
      },
      {
        "cell": 1010910015,
        "x": 1, "y": 1, "z": -2,
        "name": "雷電牙：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 422,
        "value": 4
      },
      {
        "cell": 1010910016,
        "x": 1, "y": 2, "z": -3,
        "name": "目標是贏得勝利！：招式後招式次數回復２",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11091,
        "effect": {
          "id": 13060202,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11091,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 11091,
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
        "cell": 1010910017,
        "x": 2, "y": 1, "z": -3,
        "name": "雷電牙：招式後招式計量槽增加３",
        "energy": 7,
        "orbs": 84,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 422,
        "effect": {
          "id": 12020103,
          "triggers": [
            {
              "on": "afterMove",
              "requireHit": true,
              "moveId": 422,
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
        "cell": 1010910018,
        "x": 3, "y": 0, "z": -3,
        "name": "雷電牙：命中率+5",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "accuracy",
        "moveId": 422,
        "value": 5
      },
      {
        "cell": 1010910019,
        "x": 2, "y": 2, "z": -4,
        "name": "首次上場時計數加速１",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 15010101,
          "triggers": [
            {
              "on": "battleStart",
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
        "desc": "首次上場時，發動拍組招式所需的行動數會減少１次。"
      },
      {
        "cell": 1010910020,
        "x": 3, "y": 1, "z": -4,
        "name": "對手束縛時拍組招式↑９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16015009,
          "power": [
            {
              "scope": "sync",
              "value": 0.9,
              "cond": {
                "k": "targetStatusKind",
                "kind": "trap"
              }
            }
          ],
          "notes": "等級 9 → 拍組招式威力 +90%（官方效果資料 16015009）。條件是對手處於束縛狀態。"
        },
        "encoded": true,
        "desc": "當對手陷入束縛狀態時，會提高自己的拍組招式的威力。"
      },
      {
        "cell": 1010910021,
        "x": -1, "y": -1, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010910022,
        "x": -2, "y": -1, "z": 3,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010910023,
        "x": -1, "y": -2, "z": 3,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010910024,
        "x": -3, "y": -1, "z": 4,
        "name": "防禦+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "def",
        "value": 5
      },
      {
        "cell": 1010910025,
        "x": -2, "y": -2, "z": 4,
        "name": "雷電牙：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 422,
        "value": 4
      },
      {
        "cell": 1010910026,
        "x": -1, "y": -3, "z": 4,
        "name": "雷電牙：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 422,
        "value": 4
      },
      {
        "cell": 1010910027,
        "x": -3, "y": -2, "z": 5,
        "name": "雷電牙：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 422,
        "value": 4
      },
      {
        "cell": 1010910028,
        "x": -2, "y": -3, "z": 5,
        "name": "地面屬性防守",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 24010901,
          "notes": "可減輕受到特定屬性招式攻擊時的傷害：引擎不計我方受到的傷害，未編碼。"
        },
        "encoded": false,
        "desc": "可減輕受到地面屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1010910029,
        "x": -1, "y": -4, "z": 5,
        "name": "雷電牙：妨害機率提升３",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 422,
        "effect": {
          "id": 22010203,
          "statusChanceMultiplier": 4,
          "statusFamily": "interference",
          "notes": "妨害機率提升３：依官方效果資料 22010203，成功率變成 4 倍（雷電牙的畏縮 10% 變 40%），只提高畏縮、混亂、束縛，依「有機率的追加效果」設定。"
        },
        "encoded": true,
        "desc": "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      },
      {
        "cell": 1010910030,
        "x": -3, "y": -3, "z": 6,
        "name": "電氣場地時威力提升５",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 13013705,
          "power": [
            {
              "scope": "move",
              "value": 0.5,
              "cond": {
                "k": "terrain",
                "type": "electric"
              }
            }
          ],
          "notes": "等級 5 → 招式威力 +50%（官方效果資料 13013705）。需要電氣場地。"
        },
        "encoded": true,
        "desc": "當場地為電氣場地時，會提高招式的威力。"
      },
      {
        "cell": 1010910031,
        "x": -2, "y": -4, "z": 6,
        "name": "電氣場地時間延長３",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 19026603,
          "extends": [
            {
              "field": "terrain",
              "key": "electric",
              "sec": 30
            }
          ],
          "notes": "電氣場地的持續時間延長 ３ × 10 秒 = 30 秒（沿用其他拍組檔的寫法）。"
        },
        "encoded": true,
        "desc": "場地變成電氣場地的瞬間在場上時，會延長電氣場地的持續時間。"
      },
      {
        "cell": 1010910032,
        "x": 1, "y": -2, "z": 1,
        "name": "特防+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spd",
        "value": 5
      },
      {
        "cell": 1010910033,
        "x": 2, "y": -3, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010910034,
        "x": 1, "y": -3, "z": 2,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010910035,
        "x": 3, "y": -4, "z": 1,
        "name": "攻擊下降無效",
        "energy": 5,
        "orbs": 60,
        "kind": "passive",
        "effect": {
          "id": 18020101,
          "statImmune": [
            "atk"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "攻擊不會降低。"
      },
      {
        "cell": 1010910036,
        "x": 2, "y": -4, "z": 2,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010910037,
        "x": 1, "y": -4, "z": 3,
        "name": "降雷之瘋狂伏特：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6087,
        "value": 4
      },
      {
        "cell": 1010910038,
        "x": 3, "y": -5, "z": 2,
        "name": "降雷之瘋狂伏特：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6087,
        "value": 4
      },
      {
        "cell": 1010910039,
        "x": 2, "y": -5, "z": 3,
        "name": "目標是贏得勝利！：我方中招後賦予拍組招式增強(２)９",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "moveId": 11091,
        "effect": {
          "id": 17075609,
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 11091,
              "do": [
                {
                  "op": "upNext",
                  "who": "allyTarget",
                  "cat": "sync",
                  "n": 2
                }
              ]
            }
          ],
          "notes": "「受到該招式效果影響的我方拍組」是 11091 選的那個隊友（allyTarget）。這格掛在訓練家招式上，這類招式只會觸發 afterTrainer，依規則用 afterTrainer 加 moveId。"
        },
        "encoded": true,
        "desc": "以我方拍組為對象的招式（不含場地效果）成功時，會提高受到該招式效果影響的我方拍組的下次拍組招式威力增強２階段。"
      },
      {
        "cell": 1010910040,
        "x": 1, "y": -5, "z": 4,
        "name": "鬥陣時招式計量槽加速２",
        "energy": 7,
        "orbs": 84,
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
          "notes": "有鬥陣時計量槽累積 ×[1＋2×25%÷拍組數]（引擎的 gaugeAccel 公式）。"
        },
        "encoded": true,
        "desc": "當我方場地為任一鬥陣時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1010910041,
        "x": 3, "y": -6, "z": 3,
        "name": "對手中拍組極巨化招式後賦予麻痺Ｇ９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 17075509,
          "triggers": [
            {
              "on": "afterMax",
              "do": [
                {
                  "op": "status",
                  "who": "opps",
                  "kind": "paralysis"
                }
              ]
            }
          ],
          "notes": "拍組極巨化招式的對象是對手單體，符合「以對手為對象」；對手全體拍組陷入麻痺（說明沒有機率，編成 100%）。"
        },
        "encoded": true,
        "desc": "當以對手為對象的拍組極巨化招式成功時，會讓對手全體拍組陷入麻痺狀態。"
      },
      {
        "cell": 1010910042,
        "x": 2, "y": -6, "z": 4,
        "name": "依攻擊升幅拍組招式↑",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 16010601,
          "power": [
            {
              "scope": "sync",
              "stat": "atk",
              "byStage": [0, 0.17, 0.33, 0.5, 0.67, 0.84, 1]
            }
          ],
          "notes": "依官方效果資料（PassiveSkillElement 16010601），攻擊 +1～+6 時分別加成 17%、33%、50%、67%、84%、100%。"
        },
        "encoded": true,
        "desc": "自己的攻擊提高得越多，拍組招式的威力就提高得越多。"
      },
      {
        "cell": 1010910043,
        "x": -2, "y": 1, "z": 1,
        "name": "速度+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "spe",
        "value": 5
      },
      {
        "cell": 1010910044,
        "x": -3, "y": 2, "z": 1,
        "name": "HP+10",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "hp",
        "value": 10
      },
      {
        "cell": 1010910045,
        "x": -2, "y": 2, "z": 0,
        "name": "攻擊+5",
        "energy": 2,
        "orbs": 24,
        "kind": "stat",
        "stat": "atk",
        "value": 5
      },
      {
        "cell": 1010910046,
        "x": -1, "y": 2, "z": -1,
        "name": "降雷之瘋狂伏特：威力+4",
        "energy": 3,
        "orbs": 36,
        "kind": "power",
        "moveId": 6087,
        "value": 4
      },
      {
        "cell": 1010910047,
        "x": -3, "y": 3, "z": 0,
        "name": "降雷之瘋狂伏特：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6087,
        "value": 4
      },
      {
        "cell": 1010910048,
        "x": -2, "y": 3, "z": -1,
        "name": "降雷之瘋狂伏特：威力+4",
        "energy": 3,
        "orbs": 36,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6087,
        "value": 4
      },
      {
        "cell": 1010910049,
        "x": -1, "y": 3, "z": -2,
        "name": "妨害狀態無效",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 2,
        "kind": "passive",
        "effect": {
          "id": 17011201,
          "immune": [
            "flinch",
            "confusion",
            "trap"
          ],
          "notes": "對手的招式或被動造成這個效果時會擋下來。"
        },
        "encoded": true,
        "desc": "不會陷入畏縮狀態、混亂狀態或束縛狀態。"
      },
      {
        "cell": 1010910050,
        "x": -3, "y": 4, "z": -1,
        "name": "極巨閃電：威力+100",
        "energy": 8,
        "orbs": 96,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 7027,
        "value": 100
      },
      {
        "cell": 1010910051,
        "x": -2, "y": 4, "z": -2,
        "name": "攻擊麻痺中的對手時攻擊下降２階段９",
        "energy": 10,
        "orbs": 120,
        "moveLevel": 3,
        "kind": "passive",
        "effect": {
          "id": 18118709,
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "targetStatusKind",
                "kind": "paralysis"
              },
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "atk",
                  "n": -2
                }
              ]
            }
          ],
          "notes": "條件是目標對手處於麻痺狀態（引擎的 targetStatusKind）。"
        },
        "encoded": true,
        "desc": "當對手陷入麻痺狀態且使出招式攻擊成功時，會降低對手的攻擊２階段。"
      },
      {
        "cell": 1010910052,
        "x": 0, "y": -3, "z": 3,
        "name": "超群非凡之電之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112500,
        "value": 25
      },
      {
        "cell": 1010910053,
        "x": 0, "y": 3, "z": -3,
        "name": "超群非凡之電之衝擊：威力+25",
        "energy": 5,
        "orbs": 60,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 112500,
        "value": 25
      }
    ],
    "luckyExclusive": [
      {
        "id": 17075902,
        "name": "拍組極巨化招式後拍組招式增強Ｇ２",
        "desc": "使出拍組極巨化招式後，會提高我方全體拍組的下次拍組招式威力增強２階段。",
        "key": "ex17075902",
        "triggers": [
          {
            "on": "afterMax",
            "do": [
              {
                "op": "upNext",
                "who": "allies",
                "cat": "sync",
                "n": 2
              }
            ]
          }
        ],
        "notes": "美極套裝南廈專用潛能餅乾１（itemId 540000000079，PotentialLot 60095，單一選項 100%）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000518，PotentialLot 707008 三選一之一）。場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000518，PotentialLot 707008 三選一之一）。等級 3 → 擊中要害時威力 +30%（官方效果資料 13010603）。"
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
        "notes": "塔專用潛能餅乾（itemId 540000000518，PotentialLot 707008 三選一之一）。場上有天氣、場地或領域時成立（anyField），和其他帶這個幸運技能的拍組相同。"
      }
    ],
    "notes": [
      "分類 pokefair（群星）：Trainer 表 exclusivity 2，PoMaTools meta.exclusivity 也是 2；首次推出日期 2024-11-02 核對 PoMaTools 的 _startDate（2024-11-02T06:00:00Z）。",
      "role／exRole／rarity 以 PoMaTools 為準：體系 field、EX 體系 tech（2024-11-02 開放）、★5；Trainer 表沒有 EX 欄位。PoMaTools 標示有 EX 立繪（hasEX，與首次推出同日），EX 立繪只記在這裡。",
      "訓練家名稱依 lsd trainer_verbose_name「美極套裝南廈」；寶可夢「麻麻鰻魚王」依 monster_name。沒有形態變化資料（形態 0）。",
      "極巨化：MonsterVariation form 4（極巨化形態），拍組極巨化招式「極巨閃電」（moveDynamax1Id／moveDynamax3Id 7027，電、物理、威力 400，將場地變成電氣場地）；引擎把極巨化當成每場一次的單一行動，極巨化期間的形態變化不另外模擬（能力倍率 scale 全部 100，不需 megaScale）。石盤「極巨閃電：威力+100」掛在 7027。",
      "超覺醒被動「遵守規則，安全駕駛」（TrainerSpecialAwaking 32015701，與首次推出同日開放，超覺醒 5 解鎖）：訓練家首次使出招式時計數加速２、合眾鬥陣（防禦）時我方全體拍組招式威力提高（依官方效果資料 +30%）、合眾鬥陣（防禦）持續時間延長 30 秒。",
      "合眾的團結（8214）的鬥陣名稱在 MoveAndPassiveSkillDigit 參數有缺漏（Idx 9 對到 40000377＝合眾鬥陣（防禦）），說明已補全；鬥陣用 key unova_def、tag 合眾，防禦鬥陣加成由引擎依合眾標籤對數計算。「減輕我方全體拍組受到攻擊時的傷害」不影響輸出，未編碼。",
      "被動「１８０度大轉向的發展」讓每次寶可夢招式攻擊成功都使目標陷入束縛，因此束縛類的條件（降雷之瘋狂伏特的束縛增強、對手束縛時拍組招式↑９、極巨化後的束縛增強）會成立。",
      "被動「南下電車的發車廣播」：依拍組極巨化招式命中後的目標狀態判斷（異常 → 我方全體下次計量槽消耗０；畏縮／混亂／束縛 → 自己下次物理招式威力增強 +２）。",
      "目標是贏得勝利！（訓練家招式，選擇一位隊友）：下次必中要害、下次效果絕佳威力提升、下次拍組招式威力增強 +５ 編在 allyTarget；「地面屬性抵抗 +２」不影響輸出，未編碼。石盤「目標是贏得勝利！：招式後招式次數回復２ 30%」「我方中招後賦予拍組招式增強(２)９」依規則用 afterTrainer 加 moveId。",
      "石盤有機率的效果（雷電牙：招式後招式計量槽增加３ 40%、目標是贏得勝利！：招式後招式次數回復２ 30%、雷電牙的畏縮）依「有機率的追加效果」設定（預設當作沒發生）。石盤「雷電牙：妨害機率提升３」依官方效果資料 22010203，成功率變成 4 倍；「雷電牙：命中率+５」依 accuracy 格處理。",
      "百分比依官方效果資料：電氣場地時威力提升５ +50%（招式）、合眾鬥陣（防禦）時威力↑Ｇ２ +20%、對手束縛時拍組招式↑９ +90%；鬥陣時招式計量槽加速２ 用 gaugeAccel（anyCircle），數值依階級 N×25％的既有算法。「依攻擊升幅拍組招式↑」依官方效果資料 16010601 逐階計算。",
      "未編碼：石盤「電氣場地時ＨＰ回復１」只影響 HP、「地面屬性防守」只影響受到的傷害；「妨害狀態無效」「攻擊下降無效」用引擎的 immune／statImmune 表示。",
      "專屬幸運技能：美極套裝南廈專用潛能餅乾１（itemId 540000000079，PotentialLot 60095）為拍組極巨化招式後拍組招式增強Ｇ２；塔專用潛能餅乾（itemId 540000000518，PotentialLot 707008 三選一之一）三選一為天氣場地領域變化時計量槽加速２、擊中要害時威力提升３、天氣場地領域變化時拍組招式↑Ｇ２。這組帶了「天氣場地領域變化時」的兩個幸運技能。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
