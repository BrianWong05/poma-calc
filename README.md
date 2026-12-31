# PoMa 傷害計算器

《Pokémon Masters EX》的繁體中文傷害計算工具，可比較不同拍組配置的傷害並保存常用隊伍。

[開啟線上傷害計算器](https://brianwong05.github.io/poma-calc/)

## 傷害計算功能

- **看範例**：第一次打開時按「看範例」，會載入排好的三人隊伍和 12 筆行動。每一項都可以改，也可以復原。
- **調整拍組配置**：更改寶數、石盤、能力階級與場地條件，查看每個目標的傷害範圍與倍率明細。
- **比較兩套配置**：按「A/B 比較」保留 A，修改複製出來的 B。「設定差異」列出改動的石盤、裝備和對戰條件。「逐筆傷害比較」預設選取實際扣血差距最大的行動，點選其他行動可比較生效的被動、威力、攻防數值、倍率和溢出傷害。按行動順序配對，差值為 B 減 A，缺少的行動以零計。來源欄只列兩邊不同的效果，個別加成百分比不等於總傷害的變化幅度。
- **傷害亂數**：計算頁預設採最低亂數。可在「行動」選擇「傷害：逐擊、逐目標抽取」，重抽一筆或全部行動。「算式與經過」會顯示各目標的擊倒機率，以及同時擊倒全部目標的機率。每一擊、每個目標均獨立抽取 0.90 至 1.00 的 11 段亂數。次數不固定時，假設各次數等機率，整招只抽一次連擊次數。
- **計算連續行動**：依序安排隊員出招，查看各對手的累計傷害與剩餘 HP。若被動效果取決於隊友是否瀕死，可勾選「行動前已瀕死」，或指定隊友在哪一步退場，比較後續招式的傷害。也可以加一筆對手行動，選對手用哪一招打我方哪一組，計算「受到招式攻擊時」的效果（勾選「沒命中」則計算「對手的攻擊招式失敗時」的效果），以及對手招式帶來的能力變化與異常狀態。
- **保存常用配置**：在[我的隊伍](teams.html)編輯最多三組拍組的隊伍並儲存在目前的瀏覽器。可匯出隊伍代碼，也可透過隊伍代碼或 PoMaTools 分享連結匯入已收錄的拍組。
- **比較裝備**：[裝備比較](gear.html)有「簡單」和「詳細」兩種。「簡單」不用選拍組，填 A、B 兩套裝備的能力值和威力加成，直接看哪一套強、強幾 %。「詳細」為手繩、領巾、胸針各填入候選裝備，從計算器或我的隊伍載入隊伍（三格都可換成其他拍組，並在頁面上調整培養與石盤），可設定場上的天氣、場地、領域與鬥陣（石盤「鬥陣時…」這類有條件的威力才會算），以及招式、拍組招式出招前的威力增強階數和下次效果絕佳威力提升，找出讓招式和拍組招式傷害最高的組合，並列出每件裝備與同部位最強那件的差距。候選裝備也可以從遊戲截圖加入：在[裝備截圖辨識](gear-scan.html)（測試版）確認辨識結果後按「加到裝備比較」，標籤與技能會一併帶入，並依拍組、招式及勾選的對戰條件計算威力加成。

## 選擇對戰條件

在傷害計算頁的「對戰模式」選擇要計算的關卡：

| 模式 | 設定方式 |
| --- | --- |
| 道館對戰 | 選擇期數、關卡與輪數，調整對戰規則。 |
| 傷害挑戰 | 設定對手的防禦、特防與傷害激鬥規則，也可以加上道館對戰的聲援和「效果絕佳的傷害＋50%」。 |
| 激鬥訓練 | 選擇期數及關卡，自動套用弱點、對手數量及特殊規則。 |
| 帕希歐塔 | 選擇屬性塔與樓層，載入該層的對手與數值。 |

第 6 次道館對戰預覽依[官方預告](https://pokemonmasters-game.com/ja-JP/announcements/Notice_8110_2W_1)提供八種弱點。額外對戰 4 起預設只有效果絕佳的攻擊能造成傷害。特殊規則依公告順序編為 A（未陷入異常或妨害時傷害為零）、B（物理攻擊傷害為零）、C（對手招式傷害增加）。草、毒、鋼從 A 開始，冰、飛行、妖精從 B 開始，格鬥、岩石從 C 開始。每回合依 A → B → C 循環，亦可手動切換。對手數值和分數暫用[第 4 次資料](https://github.com/absolutelypm/pokemas-datamine/blob/main/2.73/🥊%20Pasio%20Gym%20Battle%20No.%204.txt)。預覽未計入館主被動、招式效果與我方受到的傷害。

拍組與招式效果以專案已收錄的資料為準。

## 在本機使用

專案使用 HTML、CSS 和原生 JavaScript，無需安裝套件或建置。若已安裝 Python 3，在儲存庫根目錄執行：

```sh
python3 -m http.server 8000
```

開啟 [http://localhost:8000/](http://localhost:8000/) 使用傷害計算器。也可直接開啟 [我的隊伍](http://localhost:8000/teams.html)。

## 開發

四個入口頁面都在根目錄，直接載入 JavaScript 和 CSS。新增程式時，請在使用它的頁面依相依順序加入 `<script>`。

| 目錄 | 內容 |
| --- | --- |
| [`src/calc/`](src/calc/) | [傷害計算](index.html)的行動、配置、分析、優化與分享 |
| [`src/team/`](src/team/) | [我的隊伍](teams.html)及各頁共用的拍組選擇、培養、石盤與隊伍匯入匯出 |
| [`src/gear/`](src/gear/) | [裝備比較](gear.html)、[截圖辨識](gear-scan.html)與裝備匯入 |
| [`src/ui/`](src/ui/) | 跨頁共用的導覽、主題、選單與控制項 |
| [`styles/`](styles/) | 共用樣式和傷害計算頁的樣式 |
| [`data/`](data/) | 拍組、關卡、圖示及裝備辨識資料 |
| [`scripts/`](scripts/) | 資料產生工具、效能測量與瀏覽器測試 |
| [`test/`](test/) | Node.js 單元測試與測試資料 |

### 主要檔案

| 路徑 | 用途 |
| --- | --- |
| [`src/engine.js`](src/engine.js) | 共用傷害計算引擎 |
| [`src/calc/calc-model.js`](src/calc/calc-model.js) | 傷害計算頁的計算層 |
| [`index.html`](index.html) | 傷害計算頁：目前的計算 `S`、整頁重畫和開頁。樣式在 [`styles/calc.css`](styles/calc.css)，其餘功能在 `src/calc/` |
| [`src/calc/calc-plan.js`](src/calc/calc-plan.js) | 一份計算的資料格式，補齊舊存檔 |
| [`src/calc/calc-report.js`](src/calc/calc-report.js) | 把計算寫成文字：結果摘要、A/B 的設定差異 |
| [`src/calc/calc-save.js`](src/calc/calc-save.js) | 存檔，以及另一個分頁也改了存檔時的詢問 |
| [`src/calc/calc-history.js`](src/calc/calc-history.js) | 復原、重做、配置存檔、範例和全部重設 |
| [`src/calc/calc-share.js`](src/calc/calc-share.js)、[`src/calc/calc-card.js`](src/calc/calc-card.js) | 分享連結和展示模式、畫結果圖片 |
| [`src/calc/calc-compare.js`](src/calc/calc-compare.js) | A/B 比較 |
| [`src/calc/calc-settings.js`](src/calc/calc-settings.js)、[`src/calc/calc-field.js`](src/calc/calc-field.js) | 對手和我方的設定、場上狀態 |
| [`src/calc/calc-actions.js`](src/calc/calc-actions.js)、[`src/calc/calc-action-state.js`](src/calc/calc-action-state.js) | 行動清單、每一筆行動「出招前」的狀態 |
| [`src/calc/calc-analysis.js`](src/calc/calc-analysis.js)、[`src/calc/calc-insights.js`](src/calc/calc-insights.js) | 傷害分析和狀態時間軸的面板、裡面的數字 |
| [`src/calc/calc-optimizer-panel.js`](src/calc/calc-optimizer-panel.js)、[`src/calc/calc-optimizer.js`](src/calc/calc-optimizer.js) | 配置優化的面板、候選配置和排名 |
| [`src/calc/calc-ui.js`](src/calc/calc-ui.js) | 傷害計算頁共用的數字格式和控制項 |
| [`src/ui/page-controls.js`](src/ui/page-controls.js) | 傷害計算、我的隊伍、裝備比較共用的控制項和鬥陣清單 |
| [`src/team/team-editor.js`](src/team/team-editor.js) | 我的隊伍和裝備比較共用的培養、石盤和存檔 |
| [`src/team/team-io.js`](src/team/team-io.js) | 隊伍代碼與 PoMaTools 分享連結處理 |
| [`src/gear/gear-model.js`](src/gear/gear-model.js) | 裝備比較頁的計算層 |
| [`data/gym-events.js`](data/gym-events.js) | 道館期數與第 6 次預覽關卡 |
| [`data/gym5.js`](data/gym5.js) | 第 5 次帕希歐道館對戰資料 |
| [`data/pasio-towers.js`](data/pasio-towers.js) | 帕希歐塔各屬性塔的樓層、對手與數值 |
| [`data/pairs/`](data/pairs/) | 拍組數值、招式、被動與石盤資料 |

新增拍組時，請參考[新增拍組指南](data/pairs/ADDING-A-PAIR.md)與[資料格式](data/pairs/FORMAT.md)。

### 測試

使用 Node.js 執行測試：

```sh
node --test test/*.test.js
```

每次 push，[GitHub Actions](.github/workflows/test.yml) 都會執行這些測試，以及 `scripts/test-*.cjs` 的瀏覽器測試。
