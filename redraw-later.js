// 打完數字之後的重畫：index.html、teams.html 和 gear.html 共用，每一頁都有 app 和 render()。
// 數字欄要離開才算改完，這時滑鼠或手指可能正按著別的按鈕：馬上重畫會把那顆按鈕換掉，那一下就沒有作用。
// 所以先存檔，等放開、焦點也移過去之後再重畫：把 redrawDue 設成 true，再叫 redrawSoon()。render() 會把它設回 false。
// 那一下打開的選單和視窗也不能換掉，關起來才重畫。下拉選單關起來時頁面不會知道，等下一次點擊或按鍵。
let redrawDue = false, pressing = false;
function redrawSoon(wait = 0) {
  setTimeout(() => {
    // 包在 :is() 裡：不認得 :popover-open 的舊瀏覽器會略過它，不會整行出錯
    if (!redrawDue || pressing || document.querySelector(':is(dialog[open], :popover-open)')) return;
    // 正在用的「配置存檔」整塊留著：打到一半的名稱、按了一次的刪除、剛出現的訊息才不會不見
    const drawer = app.querySelector('.build-drawer[open]'), at = drawer?.contains(document.activeElement) && document.activeElement;
    const was = document.activeElement, from = was?.selectionStart, to = was?.selectionEnd;
    render();
    if (drawer) app.querySelector('.build-drawer').replaceWith(drawer);
    if (at) at.focus({ preventScroll: true });
    // 換成新的欄位之後游標會跑到最前面：文字欄放回原來的位置（數字欄在 render() 裡全選，隊伍代碼自己會全選）
    const now = document.activeElement;
    if (now !== was && from != null && now?.matches('input, textarea') && !now.readOnly) now.setSelectionRange(from, to);
  }, wait);
}
for (const type of ['pointerdown', 'pointerup', 'pointercancel', 'dragend', 'keydown', 'toggle', 'close']) {
  addEventListener(type, e => {
    if (type === 'pointerdown') { pressing = true; return; }
    // 下拉選單是按下去就打開，放開之後還開著。Safari 拖曳圖片、連結時只有 dragend，沒有 pointerup
    if (type === 'pointerup' ? !e.target.closest?.('select') : ['pointercancel', 'dragend', 'keydown'].includes(type)) pressing = false;
    // 觸控的 click 在放開之後才來：太早重畫，手指下面會變成別的按鈕
    if (redrawDue) redrawSoon(type === 'pointerup' && e.pointerType !== 'mouse' ? 350 : 0);
  }, true);
}
