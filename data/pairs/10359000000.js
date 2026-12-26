/* 望羅（馴化師）＆騎拉帝納（起源形態） — 來源：brybry 遊戲資料表（trainerId 10359000000，初登場 v2.60.0） */
(function (root) {
  const PAIR = {
    "id": "10359000000",
    "releaseDate": "2025-09-15",
    "name": "望羅（馴化師）＆騎拉帝納（起源形態）",
    "short": "望羅（馴化師）",
    "mon": "騎拉帝納（起源形態）",
    "type": "ghost",
    "weak": "fairy",
    "role": "field",
    "rarity": 5,
    "category": "masterEx",
    "exRole": "strikeP",
    "tags": [
      "幽靈",
      "神奧",
      "知識豐富",
      "研究者"
    ],
    "themeSkills": [
      {
        "tag": "幽靈",
        "hp": 24,
        "spe": 24
      },
      {
        "tag": "神奧",
        "hp": 7,
        "spe": 7
      },
      {
        "tag": "知識豐富",
        "hp": 8,
        "spe": 8
      },
      {
        "tag": "研究者",
        "hp": 8,
        "spe": 8
      }
    ],
    "stats": {
      "hp": [
        109,
        190,
        268,
        576,
        640,
        704,
        896
      ],
      "atk": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
      ],
      "def": [
        10,
        35,
        59,
        147,
        167,
        187,
        247
      ],
      "spa": [
        12,
        64,
        112,
        310,
        350,
        390,
        510
      ],
      "spd": [
        10,
        35,
        59,
        147,
        167,
        187,
        247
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
        "id": 467,
        "name": "暗影潛襲",
        "desc": "變成暗影潛襲狀態。變成暗影潛襲狀態一段時間後，將會解除暗影潛襲狀態並且攻擊對手。在暗影潛襲狀態時，無法做出其他行動。在暗影潛襲狀態時，對手的招式不會命中。在暗影潛襲狀態時，若受到拍組招式或拍組極巨化招式攻擊，將會解除暗影潛襲狀態。",
        "group": "move",
        "type": "ghost",
        "cat": "phys",
        "power": 200,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "opp1"
      },
      {
        "id": 247,
        "name": "暗影球",
        "desc": "有２０％的機率會降低對手的特防１階段。",
        "group": "move",
        "type": "ghost",
        "cat": "spec",
        "power": 99,
        "acc": 100,
        "gauge": 3,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "stat",
            "who": "hitTargets",
            "stat": "spd",
            "n": -1,
            "chance": 0.2
          }
        ]
      },
      {
        "id": 6147,
        "name": "毀壞世界之暗影潛襲",
        "desc": "【開放條件】我方隊伍使出１次拍組招式時【封印條件】使出此招式時使出此招式攻擊時變成暗影潛襲狀態。變成暗影潛襲狀態一段時間後，將會解除暗影潛襲狀態並且攻擊對手。在暗影潛襲狀態時，無法做出其他行動。在暗影潛襲狀態時，對手的招式不會命中。在暗影潛襲狀態時，若受到拍組招式或拍組極巨化招式攻擊，將會解除暗影潛襲狀態。當領域為妖怪領域時，會跳過暗影潛襲狀態直接使出攻擊。即使對象為複數，招式的威力也不會降低。提高我方全體拍組的閃避率２階段。",
        "group": "buddy",
        "type": "ghost",
        "cat": "phys",
        "power": 200,
        "acc": 100,
        "gauge": 0,
        "uses": 3,
        "target": "oppAll",
        "noSpread": true,
        "onHit": [
          {
            "op": "stat",
            "who": "allies",
            "stat": "eva",
            "n": 2
          }
        ],
        "lockedUntilTeamSync": true,
        "notes": "暗影潛襲狀態和暗影潛襲（467）一樣維持一個動作：過一段時間自己就會攻擊，不用再使出一次，所以不是等待攻擊；有沒有妖怪領域只差等待的時間（未模擬）。"
      },
      {
        "id": 13590,
        "name": "打倒他們吧！",
        "desc": "自己發動拍組招式所需的行動數會減少１次。提高自己的攻擊和特攻６階段。提高自己的擊中要害率３階段。分別提高自己的下次物理招式威力增強和下次特殊招式威力增強３階段。讓自己陷入物理招式爆擊狀態和特殊招式爆擊狀態。",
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
            "stat": "atk",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "spa",
            "n": 6
          },
          {
            "op": "stat",
            "who": "self",
            "stat": "crit",
            "n": 3
          },
          {
            "op": "upNext",
            "n": 3,
            "cat": "phys",
            "who": "self"
          },
          {
            "op": "upNext",
            "n": 3,
            "cat": "spec",
            "who": "self"
          }
        ]
      }
    ],
    "sync": {
      "id": 117100,
      "name": "夢想著要創造更棒的世界之暗影潛襲",
      "desc": "沒有追加效果。",
      "group": "sync",
      "type": "ghost",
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
        "id": 28040401,
        "name": "洗翠的寶可夢馴化師",
        "desc": "提高我方全體拍組的招式和拍組招式威力２０％。減輕我方全體拍組受到招式和拍組招式攻擊時的傷害２５％。當我方隊伍中擁有神奧標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋１５％，傷害減輕＋３％。）（威力最多可提升５０％，傷害最多可減輕３１％。）首次使出拍組招式時，會降低對手全體拍組的幽靈屬性抵抗１階段。",
        "triggers": [
          {
            "on": "afterSync",
            "first": true,
            "do": [
              {
                "op": "rebuff",
                "who": "opps",
                "type": "ghost",
                "n": -1
              }
            ]
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。",
        "power": [
          {
            "scope": "moveAndSync",
            "who": "allies",
            "value": 0.2,
            "perTag": 0.15,
            "tag": "神奧",
            "cap": 0.5
          }
        ]
      },
      {
        "id": 99030801,
        "name": "對創造神的心醉著迷",
        "desc": "首次上場時，發動拍組招式所需的行動數會減少３次。首次上場時，會降低對手全體拍組的幽靈屬性抵抗１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "syncCd",
                "n": -3
              },
              {
                "op": "rebuff",
                "who": "opps",
                "type": "ghost",
                "n": -1
              }
            ]
          }
        ]
      },
      {
        "id": 99030901,
        "name": "毀壞的異常氣息",
        "desc": "在訓練家首次使出招式時，會將領域變成ＥＸ妖怪領域。（ＥＸ妖怪領域會提高幽靈屬性的攻擊的威力。）在訓練家首次使出招式時，會提高自己的下次拍組招式威力增強１０階段。",
        "triggers": [
          {
            "on": "afterTrainer",
            "firstForTrigger": true,
            "do": [
              {
                "op": "zone",
                "type": "ghost",
                "ex": true
              },
              {
                "op": "upNext",
                "n": 10,
                "cat": "sync",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 99031001,
        "name": "沒有天地之分的世界",
        "desc": "當領域為妖怪領域且使出招式攻擊成功時，會讓對手陷入畏縮、混亂和束縛狀態。當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會讓自己變成下次計量槽消耗０狀態。當對手陷入畏縮、混亂或束縛狀態且使出招式攻擊成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "afterAttackHit",
            "if": {
              "k": "zone",
              "type": "ghost"
            },
            "do": [
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "flinch",
                "chance": 1
              },
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "confusion",
                "chance": 1
              },
              {
                "op": "status",
                "who": "hitTargets",
                "kind": "trap",
                "chance": 1
              }
            ]
          },
          {
            "on": "afterAttackHit",
            "if": {
              "k": "targetInterference"
            },
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 1,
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
        "cell": 1035900000,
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
        "cell": 1035900001,
        "energy": 0,
        "orbs": 5,
        "x": 1,
        "y": -1,
        "z": 0,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1035900002,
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
        "cell": 1035900003,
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
        "cell": 1035900004,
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
        "cell": 1035900005,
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
        "cell": 1035900006,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": 2,
        "z": -2,
        "moveLevel": 5,
        "kind": "passive",
        "name": "首次拍組招式後計數加速３",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "syncCd",
                  "n": -3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會讓發動拍組招式所需的行動數減少３次。"
      },
      {
        "cell": 1035900007,
        "energy": 0,
        "orbs": 5,
        "x": 0,
        "y": -2,
        "z": 2,
        "moveLevel": 4,
        "kind": "passive",
        "name": "暗影",
        "effect": {
          "extends": [
            {
              "field": "zone",
              "key": "ghost",
              "sec": 30
            }
          ],
          "triggers": [
            {
              "on": "afterAttackHit",
              "if": {
                "k": "zone",
                "type": "ghost"
              },
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "self"
                },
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
        "desc": "領域變成妖怪領域的瞬間在場上時，會延長妖怪領域的持續時間。當領域為妖怪領域且使出招式攻擊成功時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1035900008,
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
        "cell": 1035900009,
        "energy": 2,
        "orbs": 24,
        "x": 3,
        "y": -1,
        "z": -2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1035900010,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": 0,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 467,
        "value": 5,
        "name": "暗影潛襲：威力+5"
      },
      {
        "cell": 1035900011,
        "energy": 4,
        "orbs": 48,
        "x": 1,
        "y": 1,
        "z": -2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 467,
        "value": 5,
        "name": "暗影潛襲：威力+5"
      },
      {
        "cell": 1035900012,
        "energy": 7,
        "orbs": 84,
        "x": 1,
        "y": 2,
        "z": -3,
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
        "cell": 1035900013,
        "energy": 4,
        "orbs": 48,
        "x": 2,
        "y": 1,
        "z": -3,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "atk",
        "value": 10,
        "name": "攻擊+10"
      },
      {
        "cell": 1035900014,
        "energy": 4,
        "orbs": 48,
        "x": 3,
        "y": 0,
        "z": -3,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 467,
        "value": 5,
        "name": "暗影潛襲：威力+5"
      },
      {
        "cell": 1035900015,
        "energy": 12,
        "orbs": 144,
        "x": 2,
        "y": 2,
        "z": -4,
        "moveLevel": 3,
        "moveId": 467,
        "kind": "passive",
        "name": "暗影潛襲：攻擊時防禦６↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 467,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "def",
                  "n": -6,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的防禦６階段。"
      },
      {
        "cell": 1035900016,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": 1,
        "z": -4,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後拍組招式增強１０",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "n": 10,
                  "cat": "sync",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高自己的下次拍組招式威力增強１０階段。"
      },
      {
        "cell": 1035900017,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": -1,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "hp",
        "value": 10,
        "name": "HP+10"
      },
      {
        "cell": 1035900018,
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
        "cell": 1035900019,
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
        "cell": 1035900020,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": -1,
        "z": 4,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spa",
        "value": 5,
        "name": "特攻+5"
      },
      {
        "cell": 1035900021,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -2,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 247,
        "value": 5,
        "name": "暗影球：威力+5"
      },
      {
        "cell": 1035900022,
        "energy": 4,
        "orbs": 48,
        "x": -1,
        "y": -3,
        "z": 4,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 247,
        "value": 5,
        "name": "暗影球：威力+5"
      },
      {
        "cell": 1035900023,
        "energy": 4,
        "orbs": 48,
        "x": -3,
        "y": -2,
        "z": 5,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 247,
        "value": 5,
        "name": "暗影球：威力+5"
      },
      {
        "cell": 1035900024,
        "energy": 4,
        "orbs": 48,
        "x": -2,
        "y": -3,
        "z": 5,
        "moveLevel": 2,
        "kind": "stat",
        "stat": "spa",
        "value": 10,
        "name": "特攻+10"
      },
      {
        "cell": 1035900025,
        "energy": 8,
        "orbs": 96,
        "x": -1,
        "y": -4,
        "z": 5,
        "moveLevel": 2,
        "moveId": 247,
        "kind": "passive",
        "name": "暗影球：效果絕佳時威力提升３",
        "effect": {
          "power": [
            {
              "scope": "move",
              "value": 0.3,
              "cond": "superEffective",
              "moveId": 247
            }
          ]
        },
        "encoded": true,
        "desc": "當效果絕佳時，會提高該招式的威力。"
      },
      {
        "cell": 1035900026,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": -3,
        "z": 6,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後特殊增強５",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "n": 5,
                  "cat": "spec",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高自己的下次特殊招式威力增強５階段。"
      },
      {
        "cell": 1035900027,
        "energy": 12,
        "orbs": 144,
        "x": -2,
        "y": -4,
        "z": 6,
        "moveLevel": 3,
        "moveId": 247,
        "kind": "passive",
        "name": "暗影球：攻擊時特防６↓９",
        "effect": {
          "triggers": [
            {
              "on": "afterAttackHit",
              "moveId": 247,
              "do": [
                {
                  "op": "stat",
                  "who": "hitTargets",
                  "stat": "spd",
                  "n": -6,
                  "chance": 1
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "使出招式攻擊成功時，會降低對手的特防６階段。"
      },
      {
        "cell": 1035900028,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1035900029,
        "energy": 2,
        "orbs": 24,
        "x": 2,
        "y": -3,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1035900030,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -3,
        "z": 2,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1035900031,
        "energy": 3,
        "orbs": 36,
        "x": 3,
        "y": -4,
        "z": 1,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6147,
        "value": 2,
        "name": "毀壞世界之暗影潛襲：威力+2"
      },
      {
        "cell": 1035900032,
        "energy": 3,
        "orbs": 36,
        "x": 2,
        "y": -4,
        "z": 2,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6147,
        "value": 2,
        "name": "毀壞世界之暗影潛襲：威力+2"
      },
      {
        "cell": 1035900033,
        "energy": 2,
        "orbs": 24,
        "x": 1,
        "y": -4,
        "z": 3,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spe",
        "value": 5,
        "name": "速度+5"
      },
      {
        "cell": 1035900034,
        "energy": 8,
        "orbs": 96,
        "x": 3,
        "y": -5,
        "z": 2,
        "moveLevel": 2,
        "kind": "passive",
        "name": "妖怪領域時ＨＰ回復１",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "當領域為妖怪領域時，寶可夢每次行動後都會回復自己的ＨＰ。"
      },
      {
        "cell": 1035900035,
        "energy": 7,
        "orbs": 84,
        "x": 2,
        "y": -5,
        "z": 3,
        "moveLevel": 2,
        "moveId": 13590,
        "kind": "passive",
        "name": "打倒他們吧！：招式後招式次數回復２",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13590,
              "do": [
                {
                  "op": "restoreUse",
                  "moveId": 13590,
                  "n": 1,
                  "chance": 0.3
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      },
      {
        "cell": 1035900036,
        "energy": 8,
        "orbs": 96,
        "x": 1,
        "y": -5,
        "z": 4,
        "moveLevel": 2,
        "kind": "passive",
        "name": "妖怪領域時招式計量槽加速２",
        "effect": {
          "gaugeAccel": [
            {
              "n": 2,
              "cond": {
                "k": "zone",
                "type": "ghost"
              }
            }
          ]
        },
        "encoded": true,
        "desc": "當領域為妖怪領域時，招式計量槽會累積得較快。"
      },
      {
        "cell": 1035900037,
        "energy": 10,
        "orbs": 120,
        "x": 3,
        "y": -6,
        "z": 3,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次拍組招式後物理增強３",
        "effect": {
          "triggers": [
            {
              "on": "afterSync",
              "first": true,
              "do": [
                {
                  "op": "upNext",
                  "n": 3,
                  "cat": "phys",
                  "who": "self"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次使出拍組招式時，會提高自己的下次物理招式威力增強３階段。"
      },
      {
        "cell": 1035900038,
        "energy": 8,
        "orbs": 96,
        "x": 2,
        "y": -6,
        "z": 4,
        "moveLevel": 3,
        "moveId": 13590,
        "kind": "passive",
        "name": "打倒他們吧！：訓練家出招後賦予物理／特殊增強(１)Ｇ９",
        "effect": {
          "triggers": [
            {
              "on": "afterTrainer",
              "moveId": 13590,
              "do": [
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "phys",
                  "who": "allies"
                },
                {
                  "op": "upNext",
                  "n": 1,
                  "cat": "spec",
                  "who": "allies"
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "在訓練家使出招式時，會分別提高我方全體拍組的下次物理招式威力增強和下次特殊招式威力增強１階段。"
      },
      {
        "cell": 1035900039,
        "energy": 2,
        "orbs": 24,
        "x": -2,
        "y": 1,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "atk",
        "value": 5,
        "name": "攻擊+5"
      },
      {
        "cell": 1035900040,
        "energy": 2,
        "orbs": 24,
        "x": -3,
        "y": 2,
        "z": 1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "spd",
        "value": 5,
        "name": "特防+5"
      },
      {
        "cell": 1035900041,
        "energy": 3,
        "orbs": 36,
        "x": -2,
        "y": 2,
        "z": 0,
        "moveLevel": 1,
        "kind": "power",
        "moveId": 6147,
        "value": 2,
        "name": "毀壞世界之暗影潛襲：威力+2"
      },
      {
        "cell": 1035900042,
        "energy": 2,
        "orbs": 24,
        "x": -1,
        "y": 2,
        "z": -1,
        "moveLevel": 1,
        "kind": "stat",
        "stat": "def",
        "value": 5,
        "name": "防禦+5"
      },
      {
        "cell": 1035900043,
        "energy": 3,
        "orbs": 36,
        "x": -3,
        "y": 3,
        "z": 0,
        "moveLevel": 2,
        "kind": "power",
        "moveId": 6147,
        "value": 2,
        "name": "毀壞世界之暗影潛襲：威力+2"
      },
      {
        "cell": 1035900044,
        "energy": 8,
        "orbs": 96,
        "x": -2,
        "y": 3,
        "z": -1,
        "moveLevel": 2,
        "kind": "passive",
        "name": "地面屬性防守",
        "effect": {
          "notes": "此效果尚未模擬。"
        },
        "encoded": false,
        "desc": "可減輕受到地面屬性招式攻擊時的傷害。"
      },
      {
        "cell": 1035900045,
        "energy": 7,
        "orbs": 84,
        "x": -1,
        "y": 3,
        "z": -2,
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
        "cell": 1035900046,
        "energy": 10,
        "orbs": 120,
        "x": -3,
        "y": 4,
        "z": -1,
        "moveLevel": 3,
        "kind": "passive",
        "name": "首次危機時ＨＰ完全回復",
        "effect": {
          "triggers": [
            {
              "on": "firstPinch",
              "do": [
                {
                  "op": "healMaxHp",
                  "percent": 100
                }
              ]
            }
          ]
        },
        "encoded": true,
        "desc": "首次陷入危機時，會回復自己的ＨＰ，為自己最大ＨＰ的１００％。"
      },
      {
        "cell": 1035900047,
        "energy": 10,
        "orbs": 120,
        "x": -2,
        "y": 4,
        "z": -2,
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
        "cell": 1035900048,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": -3,
        "z": 3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 117100,
        "value": 25,
        "name": "夢想著要創造更棒的世界之暗影潛襲：威力+25"
      },
      {
        "cell": 1035900049,
        "energy": 5,
        "orbs": 60,
        "x": 0,
        "y": 3,
        "z": -3,
        "moveLevel": 3,
        "kind": "power",
        "moveId": 117100,
        "value": 25,
        "name": "夢想著要創造更棒的世界之暗影潛襲：威力+25"
      }
    ],
    "luckyExclusive": [
      {
        "id": 17047301,
        "name": "首次上場時賦予物理／特殊增強１",
        "desc": "首次上場時，會分別提高自己的下次物理招式威力增強和下次特殊招式威力增強１階段。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "upNext",
                "n": 1,
                "cat": "phys",
                "who": "self"
              },
              {
                "op": "upNext",
                "n": 1,
                "cat": "spec",
                "who": "self"
              }
            ]
          }
        ],
        "key": "arcLucky17047301"
      },
      {
        "id": 12012502,
        "name": "天氣場地領域變化時計量槽加速２",
        "desc": "只有在天氣、場地或領域變化時，招式計量槽會累積得較快。",
        "gaugeAccel": [
          {
            "n": 2,
            "cond": {
              "k": "anyField"
            }
          }
        ],
        "key": "arcLucky12012502"
      },
      {
        "id": 16030702,
        "name": "天氣場地領域變化時拍組招式↑Ｇ２",
        "desc": "只有在天氣、場地或領域變化時，會提高我方全體拍組的拍組招式的威力。",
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
        "key": "arcLucky16030702"
      }
    ],
    "notes": [
      "精確 HP、受傷減輕、部分隨機或防禦效果尚未模擬；石盤保留了未模擬格子的原始說明。道館模擬使用預設招式時間。",
      "暗影潛襲的閃避階段和額外等待時間尚未模擬。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
