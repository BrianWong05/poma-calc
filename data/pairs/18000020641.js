/* 訓練家＆艾姆利多 — 來源：brybry 遊戲資料表（trainerId 18000020641，2026-12-14 取得，首次推出 2022-08-28）；格式見 test/pairs-format.test.js */
(function (root) {
  const tile = (cell, x, z, energy, orbs, data) => ({ cell, x, y: 0 - x - z, z, energy, orbs, ...data });
  const PAIR = {
    "id": "18000020641",
    "releaseDate": "2022-08-28",
    "name": "訓練家＆艾姆利多",
    "short": "訓練家（艾姆利多）",
    "mon": "艾姆利多",
    "type": "psychic",
    "weak": "dark",
    "role": "support",
    "rarity": 5,
    "category": "bpMaster",
    "exRole": null,
    "tags": [
      "超能力",
      "主角",
      "帕希歐"
    ],
    "themeSkills": [
      {"tag": "超能力", "hp": 60},
      {"tag": "主角", "hp": 13},
      {"tag": "帕希歐", "hp": 13}
    ],
    "stats": {
      "hp": [
        93,
        168,
        240,
        526,
        586,
        646,
        826
      ],
      "atk": [
        13,
        36,
        57,
        134,
        150,
        166,
        214
      ],
      "def": [
        17,
        46,
        73,
        183,
        207,
        231,
        303
      ],
      "spa": [
        16,
        44,
        71,
        170,
        190,
        210,
        270
      ],
      "spd": [
        17,
        46,
        73,
        183,
        207,
        231,
        303
      ],
      "spe": [
        18,
        55,
        91,
        234,
        262,
        290,
        374
      ]
    },
    "moves": [
      {
        "id": 93,
        "name": "念力",
        "desc": "有１０％的機率會讓對手陷入混亂狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "spec",
        "power": 18,
        "acc": 100,
        "gauge": 1,
        "uses": 0,
        "target": "opp1",
        "onHit": [
          {
            "op": "status",
            "who": "hitTargets",
            "kind": "confusion",
            "chance": 0.1
          }
        ]
      },
      {
        "id": 115,
        "name": "反射壁",
        "desc": "讓我方場地變成減輕物理傷害狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 3,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "reductionField",
            "cat": "phys"
          }
        ]
      },
      {
        "id": 113,
        "name": "光牆",
        "desc": "讓我方場地變成減輕特殊傷害狀態。",
        "group": "move",
        "type": "psychic",
        "cat": "status",
        "power": 0,
        "acc": 0,
        "gauge": 3,
        "uses": 2,
        "target": "allyField",
        "onUse": [
          {
            "op": "reductionField",
            "cat": "spec"
          }
        ]
      },
      {
        "id": 17014,
        "name": "對感情的設問",
        "desc": "提高我方全體拍組的特攻２階段。提高我方全體拍組的速度１階段。讓我方全體拍組變成附帶回復狀態。",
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
            "op": "stat",
            "who": "allies",
            "stat": "spa",
            "n": 2
          },
          {
            "op": "stat",
            "who": "allies",
            "stat": "spe",
            "n": 1
          }
        ],
        "notes": "「讓我方全體拍組變成附帶回復狀態」是持續回復 HP，引擎沒有這個狀態，未編碼。"
      }
    ],
    "sync": {
      "id": 91700,
      "name": "四處飛行的喜怒哀樂之超能力光線",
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
    "max": null,
    "passives": [
      {
        "id": 28020601,
        "name": "超能力領袖",
        "desc": "提高我方全體拍組的招式的威力１０％。減輕我方全體拍組受到招式攻擊時的傷害１０％。當我方隊伍中擁有超能力標籤的拍組越多，此效果還會提升得越多。（每增加１對拍組，威力提升＋５％，傷害減輕＋２％。）（威力最多可提升２０％，傷害最多可減輕１４％。）",
        "power": [
          {
            "scope": "move",
            "who": "allies",
            "value": 0.1,
            "perTag": 0.05,
            "tag": "超能力",
            "cap": 0.2
          }
        ],
        "notCounted": "減輕受到的傷害：不計算我方受到的傷害。"
      },
      {
        "id": 17044609,
        "name": "被攻擊時下次不消耗計量槽９",
        "desc": "受到招式攻擊時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "hitByMove",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 17043101,
        "name": "上場時下次計量槽消耗０",
        "desc": "上場時，會讓自己變成下次計量槽消耗０狀態。",
        "triggers": [
          {
            "on": "battleStart",
            "do": [
              {
                "op": "freeNext",
                "who": "self"
              }
            ]
          }
        ]
      },
      {
        "id": 11010701,
        "name": "拍組招式後ＨＰ中回復Ｇ１",
        "desc": "使出拍組招式後，會回復我方全體拍組的ＨＰ，約為最大ＨＰ的２０％。",
        "triggers": [
          {
            "on": "afterSync",
            "do": [
              {
                "op": "healMaxHp",
                "who": "allies",
                "percent": 20
              }
            ]
          }
        ]
      }
    ],
    "saPassive": null,
    "grid": [
      tile(1800092000, 1, -1, 0, 5, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800092001, 1, 0, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800092002, 0, 1, 0, 5, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800092003, -1, 1, 0, 5, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800092004, -1, 0, 0, 5, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800092005, 0, -1, 0, 5, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800092006, 1, -2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800092007, 2, -3, 5, 60, {
        name: "防禦下降無效", kind: "passive", effect: { id: 18020201, statImmune: ["def"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "防禦不會降低。"
      }),
      tile(1800092008, 1, -3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800092009, 3, -4, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800092010, 2, -4, 3, 36, { name: "念力：威力+4", kind: "power", moveId: 93, value: 4 }),
      tile(1800092011, 1, -4, 3, 36, { moveLevel: 2, name: "念力：威力+4", kind: "power", moveId: 93, value: 4 }),
      tile(1800092012, 3, -5, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800092013, 2, -5, 7, 84, {
        moveLevel: 2, name: "念力：招式後招式計量槽增加３", kind: "passive", moveId: 93,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 93, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800092014, 1, -5, 8, 96, {
        moveLevel: 3, name: "念力：妨害機率提升４", kind: "passive", moveId: 93,
        effect: {
          id: 22010204, moveId: 93, statusChanceMultiplier: 5, statusFamily: "interference",
          notes: "妨害機率提升４：依官方效果資料 22010204，成功率變成 5 倍（念力的混亂 10% 變 50%）。這格石盤只作用於念力（93），所以帶 moveId。"
        },
        encoded: true,
        desc: "當招式的追加效果可使對手陷入畏縮、混亂或束縛狀態時，會提高該追加效果的成功率。"
      }),
      tile(1800092015, 3, -6, 9, 108, {
        moveLevel: 2, name: "被攻擊時防禦提升３", kind: "passive",
        effect: { id: 18043203, triggers: [{ on: "hitByMove", do: [{ op: "stat", who: "self", stat: "def", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "受到招式攻擊時，有４０％的機率會提高自己的防禦１階段。"
      }),
      tile(1800092016, 2, -6, 10, 120, {
        moveLevel: 3, name: "念力：寶可夢出招後速度↑Ｇ４", kind: "passive", moveId: 93,
        effect: {
          id: 18093604,
          triggers: [{ on: "afterMove", moveId: 93, do: [{ op: "stat", who: "allies", stat: "spe", n: 1, chance: 0.5 }] }],
          notes: "50% 機率，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "在寶可夢使出招式時，有５０％的機率會提高我方全體拍組的速度１階段。"
      }),
      tile(1800092017, -2, 2, 5, 60, {
        name: "特防下降無效", kind: "passive", effect: { id: 18020401, statImmune: ["spd"], notes: "對手的招式或被動造成這個效果時會擋下來。" },
        encoded: true, desc: "特防不會降低。"
      }),
      tile(1800092018, -3, 3, 2, 24, { name: "特攻+5", kind: "stat", stat: "spa", value: 5 }),
      tile(1800092019, -1, 2, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800092020, -2, 3, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800092021, -3, 4, 4, 48, { moveLevel: 2, name: "特防+10", kind: "stat", stat: "spd", value: 10 }),
      tile(1800092022, -1, 3, 8, 96, {
        moveLevel: 2, name: "精神場地時招式計量槽加速１", kind: "passive",
        effect: {
          id: 12010701, gaugeAccel: [{ n: 1, cond: { k: "terrain", type: "psychic" } }],
          notes: "精神場地時招式計量槽加速１（沿用其他拍組對同類被動的編碼：加速值 = 階級）。"
        },
        encoded: true, desc: "當場地為精神場地時，招式計量槽會累積得較快。"
      }),
      tile(1800092023, -2, 4, 7, 84, {
        moveLevel: 2, name: "光牆：招式後招式計量槽增加３", kind: "passive", moveId: 113,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 113, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800092024, -3, 5, 7, 84, {
        moveLevel: 3, name: "光牆：招式後招式次數回復２", kind: "passive", moveId: 113,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 113, do: [{ op: "restoreUse", moveId: 113, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800092025, -1, 4, 10, 120, {
        moveLevel: 3, name: "光牆：招式後特防提升Ｇ１", kind: "passive", moveId: 113,
        effect: {
          id: 18048701,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 113, do: [{ op: "stat", who: "allies", stat: "spd", n: 1 }] }],
          notes: "光牆是一般的寶可夢招式（消耗 3 格計量槽），所以用 afterMove。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的特防１階段。"
      }),
      tile(1800092026, 1, 1, 2, 24, { name: "HP+10", kind: "stat", stat: "hp", value: 10 }),
      tile(1800092027, 2, 1, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800092028, 1, 2, 2, 24, { name: "防禦+5", kind: "stat", stat: "def", value: 5 }),
      tile(1800092029, 3, 1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800092030, 2, 2, 3, 36, { name: "念力：威力+4", kind: "power", moveId: 93, value: 4 }),
      tile(1800092031, 1, 3, 4, 48, { moveLevel: 2, name: "HP+20", kind: "stat", stat: "hp", value: 20 }),
      tile(1800092032, 3, 2, 3, 36, { name: "念力：威力+4", kind: "power", moveId: 93, value: 4 }),
      tile(1800092033, 2, 3, 7, 84, {
        moveLevel: 2, name: "對感情的設問：招式後招式次數回復２", kind: "passive", moveId: 17014,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterTrainer", moveId: 17014, do: [{ op: "restoreUse", moveId: 17014, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。這招是訓練家招式或道具，只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800092034, 1, 4, 10, 120, {
        moveLevel: 3, name: "寶可夢變化招式後ＨＰ回復Ｇ３", kind: "passive",
        effect: { id: 18092903, notes: "寶可夢使出的變化招式成功時 40% 機率回復我方全體 HP：只影響我方 HP，未編碼。" }, encoded: false,
        desc: "在寶可夢使出的變化招式成功時，有４０％的機率會回復我方全體拍組的ＨＰ。"
      }),
      tile(1800092035, 3, 3, 9, 108, {
        moveLevel: 2, name: "被攻擊時特防提升３", kind: "passive",
        effect: { id: 18043303, triggers: [{ on: "hitByMove", do: [{ op: "stat", who: "self", stat: "spd", n: 1, chance: 0.4 }] }] },
        encoded: true, desc: "受到招式攻擊時，有４０％的機率會提高自己的特防１階段。"
      }),
      tile(1800092036, 2, 4, 10, 120, {
        moveLevel: 3, name: "對感情的設問：招式後特攻提升Ｇ１", kind: "passive", moveId: 17014,
        effect: {
          id: 18048601,
          triggers: [{ on: "afterTrainer", moveId: 17014, do: [{ op: "stat", who: "allies", stat: "spa", n: 1 }] }],
          notes: "對感情的設問是訓練家招式，只會觸發 afterTrainer。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的特攻１階段。"
      }),
      tile(1800092037, -2, 0, 3, 36, { name: "念力：威力+4", kind: "power", moveId: 93, value: 4 }),
      tile(1800092038, -1, -1, 2, 24, { name: "速度+5", kind: "stat", stat: "spe", value: 5 }),
      tile(1800092039, -3, 0, 2, 24, { name: "特防+5", kind: "stat", stat: "spd", value: 5 }),
      tile(1800092040, -2, -1, 3, 36, { name: "念力：威力+4", kind: "power", moveId: 93, value: 4 }),
      tile(1800092041, -1, -2, 8, 96, {
        moveLevel: 2, name: "首次拍組招式後場地要害防禦", kind: "passive",
        effect: { id: 19021601, triggers: [{ on: "afterSync", first: true, do: [{ op: "guardField", kind: "crit" }] }] },
        encoded: true, desc: "首次使出拍組招式時，會讓我方場地變成要害防禦狀態。"
      }),
      tile(1800092042, -3, -1, 4, 48, { moveLevel: 2, name: "防禦+10", kind: "stat", stat: "def", value: 10 }),
      tile(1800092043, -2, -2, 7, 84, {
        moveLevel: 2, name: "反射壁：招式後招式計量槽增加３", kind: "passive", moveId: 115,
        effect: {
          id: 12020103,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 115, do: [{ op: "gauge", n: 1, chance: 0.4 }] }],
          notes: "40% 機率計量槽 +1，依「有機率的追加效果」設定（預設當作沒發生）。"
        },
        encoded: true, desc: "招式成功時，有４０％的機率會幫自己增加１條招式計量槽。"
      }),
      tile(1800092044, -1, -3, 10, 120, {
        moveLevel: 3, name: "反射壁：招式後防禦提升Ｇ１", kind: "passive", moveId: 115,
        effect: {
          id: 18045801,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 115, do: [{ op: "stat", who: "allies", stat: "def", n: 1 }] }],
          notes: "光牆／反射壁是一般的寶可夢招式（消耗 3 格計量槽），所以用 afterMove。"
        },
        encoded: true, desc: "招式成功時，會提高我方全體拍組的防禦１階段。"
      }),
      tile(1800092045, -3, -2, 7, 84, {
        moveLevel: 3, name: "反射壁：招式後招式次數回復２", kind: "passive", moveId: 115,
        effect: {
          id: 13060202,
          triggers: [{ on: "afterMove", requireHit: true, moveId: 115, do: [{ op: "restoreUse", moveId: 115, n: 1, chance: 0.3 }] }],
          notes: "30% 機率該招式的使用次數回復 1，依「有機率的追加效果」設定。"
        },
        encoded: true, desc: "招式成功時，有３０％的機率會幫該招式的使用次數回復１次。"
      }),
      tile(1800092046, 0, -3, 5, 60, { moveLevel: 3, name: "四處飛行的喜怒哀樂之超能力光線：威力+25", kind: "power", moveId: 91700, value: 25 }),
      tile(1800092047, 0, 3, 5, 60, { moveLevel: 3, name: "四處飛行的喜怒哀樂之超能力光線：威力+25", kind: "power", moveId: 91700, value: 25 })
    ],
    "luckyExclusive": [],
    "notes": [
      "拍組分類 bpMaster（PoMaTools meta.exclusivity 994；Trainer 表 exclusivity 1、scoutMethod 2，不在任何 ScoutPickup 精選裡，和已收錄的 BP 大師拍組一致）。體系 輔助型（Trainer.role 2、PoMaTools meta.role 2）；沒有 EX 體系（PoMaTools meta.exRole -1），exRole 為 null。首次推出日期 2022-08-28 取自 PoMaTools 的 _startDate（1661666400000，UTC 06:00），資料版本 brybry 2.75（2026-12-14 取得）。引擎 role 編號 0–6 = strikeP strikeS support tech sprint field multi。",
      "這是主角（Trainer.trainerKind 1、trainerBaseId 10700000、actorId hero、trainerNameId ch8000）的拍組，寶可夢由 Monster 表給定（艾姆利多）。lsd 官方訓練家名稱表（trainer_name）沒有 ch8000 這個鍵，沒有官方字串可用；name 的訓練家部分採 PoMaTools 的顯示名稱「訓練家」（cnName，英文 Player）。為了在選單和隊伍裡和其他主角拍組分得開，short 附上寶可夢名稱：訓練家（艾姆利多）。",
      "沒有 EX 形象（PoMaTools hasEX false）。",
      "沒有超級進化、極巨化、太晶化、超覺醒或其他型態變化資料（MonsterVariation、TrainerSpecialAwaking 都沒有這組拍組），所以 max、saPassive 為 null；PotentialItem 沒有這組拍組的專屬幸運技能，luckyExclusive 為空。拍組招式沒有追加效果，只有威力 250。",
      "對感情的設問是訓練家招式（不耗計量槽，使用次數 2 次）：「提高我方全體拍組的特攻２階段、速度１階段」已編碼，「附帶回復狀態」只影響 HP，未模擬。反射壁、光牆讓我方場地變成減輕物理／特殊傷害狀態（引擎不計我方受到的傷害，只給條件用）。",
      "超能力領袖：威力 +10%，每增加 1 對擁有超能力標籤的拍組 +5%，最多 +20%（數值來自 MoveAndPassiveSkillDigit，說明文字也寫明）；「減輕我方全體拍組受到招式攻擊時的傷害」尚未模擬。",
      "沒有模擬的被動／石盤：寶可夢變化招式後ＨＰ回復Ｇ３（只影響我方 HP）。",
      "「招式後招式計量槽增加３」的機率是 40%、「招式後招式次數回復２」是 30%、「寶可夢出招後速度↑Ｇ４」是 50%，都依「有機率的追加效果」設定表示（預設當作沒發生）。「妨害機率提升４」依官方效果資料（×５，念力的混亂 10% 變 50%）。「精神場地時招式計量槽加速１」的加速值 1 沿用階級 = 加速值的既有寫法。",
      "反射壁、光牆是一般的寶可夢招式（消耗 3 格計量槽），石盤上的「招式後…」用 afterMove；對感情的設問是訓練家招式，用 afterTrainer。",
      "石盤每格都附條件 AbilityReleaseCondition type 1（參數 1）；需要招式等級的格子另有 type 6 條件，已填 moveLevel。"
    ]
  };
  (root.PAIRS = root.PAIRS || {})[PAIR.id] = PAIR;
  if (typeof module === 'object' && module.exports) module.exports = PAIR;
})(typeof self !== 'undefined' ? self : this);
