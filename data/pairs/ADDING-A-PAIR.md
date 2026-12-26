# 新增拍組

在 `damage-calculator` 內作業。每組拍組有一個資料檔；傷害計算器、隊伍編輯器、裝備比較和道館模擬器不逐一載入這些檔，而是載入由它們接成的 `data/pairs-all.js`。

## 1. 確認拍組和資料版本

- 從 brybry 的 `/masters/data/proto/<Table>.json` 查 `Trainer` 的 `trainerId`，確認服裝、寶可夢及型態。將資料版本和 ID 寫進新檔案的檔頭。
- 以同版的 `/masters/data/lsd/<table>_zh-TW.json` 取得官方繁中名稱和說明。移除遊戲插入的換行，保留全形數字。
- 在 [PoMaTools 的拍組資料](https://pomatools.site/data/sync_meta_list.json) 用 `trainerId` 找到同一組拍組，將 `meta._startDate` 的毫秒時間戳轉成 UTC 日期，取 `YYYY-MM-DD` 作為首次推出日期。例如 `new Date(1794463200000).toISOString().slice(0, 10)` 得到 `2026-11-12`。若欄位缺漏或為 0，改用遊戲的首次開放公告核對。
- 欄位和效果寫法查 [FORMAT.md](FORMAT.md)。該檔開頭的路徑是舊版，載入位置依本指南。

## 2. 建立拍組檔

新增 `data/pairs/<trainerId>.js`。以[彩豆（制服）＆怪力](10250800000.js)為一般範例，保留掛到 `root.PAIRS` 和匯出 `module.exports` 的結尾。檔名和字串型別的 `PAIR.id` 使用同一個 `trainerId`。

在 `PAIR.id` 下方加入字串型別的 `releaseDate`，例如 `"releaseDate": "2026-11-12"`。

1. 填屬性、弱點、體系、EX 體系和初始星數，再填拍組分類 `category`，做法見下面的「拍組分類」。從 `Monster` 填六項能力值，每項依 Lv.1／30／45／100／120／140／200 的順序填七筆。
2. 填主題技能，做法見下面的「主題技能」。`tags` 和 `themeSkills` 兩項都要填，少了 `themeSkills` 這組拍組就不會給隊伍任何主題加成。
3. 依遊戲欄位順序填招式，再填拍組招式，以及適用的極巨化招式。威力填招式等級 1 的原始值。核對招式分類、目標、計量槽、次數和觸發時機。
4. 填被動、超覺醒被動及適用的專屬幸運技能。用 `PassiveSkillChild` 等原始表核對數值，再用引擎現有的條件與效果表示。說明裡有引擎沒有計算的部分時，把那一部分和原因寫進該被動的 `notCounted`，道館模擬器的隊伍頁就會標「（部分未計入）」並顯示原因；全部都有計算就不要寫。資料來源、編碼方式和推測寫進 `notes`，只給維護的人看。
5. 從 `AbilityPanel` 取每個 `cellId` 的最高版本，補齊座標、能量、寶數門檻和效果。專屬於某招的石盤被動要加上對應的 `moveId`。匯入會用陣列索引對應格子，因此要用已知石盤配置核對 `grid` 順序，收錄後維持既有格子的索引穩定。
6. 有特殊機制時參照對應範例，例如[阿爾套裝可爾妮＆路卡利歐](10012900000.js)的超級進化、[小勝（學院）＆武道熊師](10242410001.js)的石盤習得招式和預設招式。若有道館計時實測，可補 `anim` 或 `animTotal`。

### 拍組分類

分類名稱和範圍照 PoMaTools 的「拍組分類」篩選。依 `Trainer` 的 `exclusivity` 和 `scoutMethod` 判斷：

| `exclusivity` | 再看 | `category` | 顯示 |
|---|---|---|---|
| 1 | `scoutMethod` 4 | `gym` | 道館 |
| 1 | `scoutMethod` 5 | `academy` | 學院 |
| 1 | 用對戰點數換的★5拍組（對戰點數拍組召喚券Ｓ、每月對戰點數挑戰） | `bpMaster` | BP大師 |
| 1 | 其他，包括劇情和活動送的拍組 | `regular` | 普池 |
| 2 | 出現在哪種拍組搜尋（見下） | `pokefair`／`master`／`arcsuit` | 群星／大師／阿爾 |
| 3 | | `seasonal` | 季節 |
| 4 | | `special` | 特別服裝 |
| 5 | | `variety` | 繁星 |
| 6 | | `mix` | 繽紛 |
| 7 | 出現在哪種拍組搜尋（見下） | `pokefairEx`／`masterEx` | EX群星／EX大師 |

「出現在哪種拍組搜尋」：用 `ScoutPickup` 找出把這組拍組列為精選的 `scoutId`，再看 `Scout` 的 `includePairTypes`。去掉 `PokeFair` 後只剩一種的那些搜尋，就決定分類：`MasterFair` 是 `master`、`ArcSuit` 是 `arcsuit`、`EXMasterFair` 是 `masterEx`、`EXPokeFair` 是 `pokefairEx`；只有 `PokeFair` 的是 `pokefair`。同時列了好幾種的大型搜尋不算。結果可以和 PoMaTools 的 `sync_meta_list.json` 裡 `meta.exclusivity` 核對（1 普池、2 群星、3 季節、4 特別服裝、5 繁星、6 繽紛、7 EX群星、994 BP大師、995 道館、996 EX大師、997 學院、998 阿爾、999 大師）。

### 主題技能

隊伍裡有 2 對以上相同主題的拍組時，那個主題才發動，同主題每一對自己的數值都會加在全隊身上。同一個主題，每組拍組的數值不一樣（彩豆的「格鬥」是攻擊和特攻 +24、速度 +24，凰檗是 +30），所以要逐組從資料表查，不能照抄其他拍組。

1. `Trainer` 的 `teamSkill1Id`～`teamSkill5Id` 是這組拍組的主題技能，值是 0 的略過。
2. 每個 ID 到 `TeamSkill` 找 `teamSkillPropNum` 為 1 的那一列，它的 `teamSkillPropValue` 對到 `team_skill_tag_zh-TW` 就是標籤名稱。依序填進 `tags`。
3. 同一個 ID 到 `TeamSkillEffect` 找出每一列效果，用 `teamSkillGrowthId` 到 `TeamSkillGrowth` 取 `teamSkillLevel` 為 4 的數值（2.59.0 起主題技能全部固定等級 4）。
4. 依 `teamSkillEffectId` 填進 `themeSkills`，一個標籤一筆，順序和 `tags` 相同：

| `teamSkillEffectId` | 遊戲說明 | 填法 |
|---|---|---|
| `40010001` | 我方全體拍組最大 HP 提升 | `hp` |
| `4002xxxx` | 僅在我方使出某屬性攻擊時，攻擊和特攻提升 | `atk`，再加 `type`（末兩碼是屬性編號 1～18，順序同 FORMAT.md 的屬性清單） |
| `40030001` | 我方全體拍組的攻擊和特攻提升 | `atk` |
| `40040001` | 我方全體拍組的速度提升 | `spe` |

```js
tags: ['格鬥', '伽勒爾', '道館館主', '鍛鍊精壯的身體', '甜點愛好者'],
themeSkills: [
  { tag: '格鬥', type: 'fighting', atk: 24, spe: 24 },
  { tag: '伽勒爾', atk: 4, spe: 7 },
  { tag: '道館館主', atk: 4, spe: 7 },
  { tag: '鍛鍊精壯的身體', atk: 5, spe: 8 },
  { tag: '甜點愛好者', atk: 5, spe: 8 },
],
```

## 3. 加進合併檔

把 ID 加在 [order.json](order.json) 的最後面，然後執行：

```sh
node scripts/build-pairs.cjs
```

它照 `order.json` 的順序把所有拍組檔接成 `data/pairs-all.js`，四個頁面都只載入這一個檔。之後改了任何一個拍組檔也要重跑一次；忘了的話 `node --test` 會失敗。

要在傷害計算器和隊伍編輯器顯示頭像時，將基礎星數版 PNG 放進 `data/pokemon/`，並在 [pair-picker.js](../../pair-picker.js) 的 `pairIcons` 填入 ID 和不含副檔名的檔名。

## 4. 驗收

- 在傷害計算器或隊伍編輯器打開「選擇拍組」，確認新拍組按首次推出日期排在正確位置。日期由新到舊，同日按繁體中文名稱排序。
- 在 `damage-calculator` 執行 `node --test`。現有測試會掃描新增資料檔，檢查石盤座標、重疊和中心格，以及每個主題標籤都有 `themeSkills` 數值、順序和 `tags` 一致。測試只檢查有沒有填，數值填錯它抓不到。
- 對照遊戲內這組拍組的隊伍技能說明，核對 `themeSkills` 每個主題的數值。
- 開傷害計算器選入新拍組。對照遊戲或原始資料核對一組已知培養設定的能力值及招式威力，再比較新拍組特有的條件成立前後的傷害或狀態。
- 在傷害計算器把新拍組和一組有相同主題的現有拍組排在同一隊。「我方」三欄下面的「主題技能」那一行要列出這個主題，數值是兩組各自數值的加總；屬性主題只在用那個屬性攻擊時加，傷害明細的「攻擊方」會標出來。
- 在隊伍編輯器儲存隊伍，回傷害計算器套用。用已知配置匯入拍組連結，再匯出並重新匯入隊伍代碼，確認寶數、石盤和適用的專屬幸運技能一致。
- 在道館模擬器手動選入，跑一段包含主要招式和拍組招式的行動，核對傷害及效果發動的順序。有極巨化或實測動畫時間時，一併核對。
