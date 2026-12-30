'use strict';
// 把計算給別人看：分享連結、展示連結（唯讀）、結果圖片和展示模式。
// 看別人的展示時，S 換成別人的計算，自己的收在 view.own，關掉就換回來。這段時間不能存檔，也不能寫進編輯紀錄：先看 viewing()
const { shareLink, takeShare, useShare, shareAsk, shareDone, shareMenu, sharePreview, shareChanged, enterView, showcasePage, viewing } = (() => {
  // ── 分享連結 ──
  // 存檔的內容壓縮後放在網址 # 後面：index.html#share=<base64url>。# 後面的字不會送到伺服器。
  // 不放 bench（換下來的拍組的培養）：那是自己的資料，放了連結也會變很長
  const SHARE_RE = /^#share=([A-Za-z0-9_-]*)/;   // 聊天軟體可能在連結後面接上標點，只取到第一個不是代碼的字
  // 展示連結：#view=<同樣的代碼>。打開只看唯讀的展示頁，不會換掉對方自己的計算
  const VIEW_RE = /^#view=([A-Za-z0-9_-]*)/;
  const squeeze = (data, stream) => new Response(new Blob([data]).stream().pipeThrough(stream));
  async function shareLink(snap, kind = 'share') {
    const bytes = new Uint8Array(await squeeze(snap, new CompressionStream('deflate-raw')).arrayBuffer());
    const code = btoa(Array.from(bytes, b => String.fromCharCode(b)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return location.href.replace(/[?#].*$/, '') + '#' + kind + '=' + code;
  }
  async function readShare(code) {
    if (!code || code.length > 16000) throw new Error('bad length');   // 正常的連結只有一兩千字；太長的不解開，免得手機記憶體不夠
    const bytes = Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    const d = JSON.parse(await squeeze(bytes, new DecompressionStream('deflate-raw')).text());
    if (!d || !Array.isArray(d.team)) throw new Error('not a calculation');
    return shape({ ...d, bench: undefined });
  }
  // 按「分享」：複製連結。複製不了就把連結顯示出來讓人自己選；改了任何東西之後提示就收起來
  let shareOut = null;   // { snap, url, copied }
  async function share(kind = 'share') {
    const snap = pack(), url = shareLink(JSON.stringify({ ...JSON.parse(snap), bench: undefined }), kind);
    let copied = false;
    try {
      // 壓縮要等一下：Safari 只在按下的當下允許寫入剪貼簿，所以先交出一個之後才有內容的 ClipboardItem
      if (window.ClipboardItem) await navigator.clipboard.write([new ClipboardItem({ 'text/plain': url.then(u => new Blob([u], { type: 'text/plain' })) })]);
      else await navigator.clipboard.writeText(await url);
      copied = true;
    } catch (e) {}
    shareOut = { snap, kind, url: await url, copied };
    focusNext = copied ? 'share' : 'share:url';
    render();
  }
  // 打開別人的分享連結：這一頁還沒改過、這台裝置也沒有存過計算，就直接換上（可以復原）；不然先問要不要取代，並先給看隊伍和總傷害
  // 展示連結（#view=）一律只開唯讀的展示頁
  let shareIn = null;    // { data, summary } 等使用者決定；{ error, snap } 讀不出來，改了東西之後收起來
  const dropHash = () => history.replaceState(null, '', location.pathname + location.search);
  function useShare(data) {
    shareIn = null;
    dropHash();
    undoable('top', cleared => '已換成分享的計算。' + (cleared && '換下來的拍組，' + cleared), () => swapAll(data));
  }
  async function takeShare() {
    document.querySelector('.img-dialog')?.close();   // 上一頁、下一頁換了計算：開著的圖片是前一份的
    const asView = VIEW_RE.exec(location.hash), m = asView || SHARE_RE.exec(location.hash);
    if (!m) { if (view?.own != null) leaveView(false); return; }   // 看別人的展示時按上一頁：回到自己的計算
    // 太舊的瀏覽器解不開：網址留著，換一個瀏覽器還能打開
    if (!window.DecompressionStream) { shareIn = { error: '這個瀏覽器太舊，打不開分享連結。請用新版的瀏覽器打開。', snap: pack() }; render(); scrollTo(0, 0); return; }
    let data = null;
    try { data = await readShare(m[1]); } catch (e) {}
    document.activeElement?.blur();   // 打到一半的數字先算進自己的計算，不然換上別人的之後才送出，會寫到別人的裡面
    // 展示頁開著（自己的或別人的）時又打開一般的分享連結、或讀不出來的連結：先回到自己的計算，再照一般的流程問、提示
    if (!(asView && data)) restoreOwn();
    if (!data) { shareIn = { error: '分享連結不完整，讀不出來。請對方重新複製一次。', snap: pack() }; dropHash(); render(); }
    else if (asView) openView(data);
    else if (CalcSave.isFresh() && !readJSON(KEY)) useShare(data);
    else { shareIn = { data }; focusNext = 'share:use'; render(); }
    // 已經開著這一頁、捲到下面才打開連結：詢問和提示在最上面，捲回去才看得到
    scrollTo(0, 0);
  }
  // 詢問時先給看：對戰、隊伍、行動筆數和總傷害（照這台裝置的資料算一次，只算一次）
  function sharePreview(from) {
    if (!from.summary) {
      try { from.summary = resultSummary(from.data, runPlan(from.data)); } catch (e) { from.summary = 'error'; }
    }
    const sum = from.summary;
    if (sum === 'error') return h('small', { class: 'share-preview' }, '這份計算在這裡算不出來，換上後可以再調整。');
    return h('span', { class: 'share-preview' },
      h('span', null, sum.battle.join('・')),
      h('span', { class: 'sp-team' }, sum.team.filter(Boolean).map(t => h('span', { class: 'sp-pair' }, t.icon && h('img', { src: t.icon, alt: '' }), t.name))),
      h('span', null, `${sum.steps.length} 筆行動・總傷害 `, h('b', null, fmt(sum.total)), sum.score != null ? ['・分數 ', h('b', null, fmt(sum.score))] : null));
  }
  // 打開連結時的詢問放在最上面；按「分享」之後的提示放在「行動」那一行底下，和按鈕在一起
  function shareAsk() {
    if (shareIn?.error) return h('p', { class: 'notice is-box is-warn', role: 'status' }, shareIn.error);
    if (!shareIn) return null;
    const { data } = shareIn;
    return h('div', { class: 'notice is-box', role: 'status' }, h('b', { id: 'share-ask' }, '這是別人分享的計算。要取代你目前的計算嗎？'),
      sharePreview(shareIn),
      h('span', { class: 'btns' },
        h('button', { type: 'button', class: 'btn is-main', 'aria-describedby': 'share-ask', 'data-fk': 'share:use', onclick: () => useShare(data) }, '取代'),
        h('button', { type: 'button', class: 'btn', 'aria-describedby': 'share-ask', 'data-fk': 'share:look', onclick: () => { shareIn = null; openView(data); } }, '先看看'),
        h('button', { type: 'button', class: 'btn', 'aria-describedby': 'share-ask', 'data-fk': 'share:keep', onclick: () => { shareIn = null; dropHash(); focusNext = 'battle:mode'; render(); } }, '保留我的')));
  }
  const shareDone = () => (shareOut ? h('p', { id: 'share-done', class: shareOut.copied ? 'notice is-box' : 'notice is-box is-warn', role: 'status' },
    shareOut.copied ? [h('b', null, h('span', { class: 'tick', 'aria-hidden': 'true' }, '✓ '), shareOut.kind === 'view' ? '已複製展示連結' : '已複製分享連結'),
      h('span', null, shareOut.kind === 'view' ? '對方打開會看到唯讀的展示頁，不會換掉對方自己的計算；之後再改，要重新分享。' : '對方打開就會看到現在這個計算；之後再改，要重新分享。')]
      : [h('b', null, '沒辦法自動複製'), h('span', null, '請選取下面的連結自己複製。')],
    shareOut.copied ? null : h('input', { class: 'inp share-url', type: 'text', readonly: true, value: shareOut.url, 'aria-label': shareOut.kind === 'view' ? '展示連結' : '分享連結', 'data-fk': 'share:url', onfocus: e => e.target.select() })) : null);
  // 「分享」選單：兩種連結、兩種圖片和展示模式
  function shareMenu() {
    const trigger = h('button', { type: 'button', class: shareOut?.copied ? 'btn is-main' : 'btn', popovertarget: 'share-menu', 'aria-haspopup': 'true',
      'aria-label': shareOut?.copied ? '已複製。分享選單' : '分享選單', 'aria-describedby': shareOut ? 'share-done' : null, 'data-fk': 'share' }, shareOut?.copied ? '已複製' : '分享');
    const links = !!window.CompressionStream;
    let first = true;
    const item = (icon, label, run, fk) => {
      const el = withIcon(h('button', { type: 'button', class: 'action-option', autofocus: first, 'data-fk': fk, onclick: () => { menu.hidePopover(); run(); } }, h('span', null, label)), icon);
      first = false;
      return el;
    };
    const menu = h('div', { id: 'share-menu', class: 'action-menu tool-menu', popover: 'auto', role: 'group', 'aria-label': '分享',
      onbeforetoggle: e => { if (e.newState === 'open') placeMenu(menu, trigger, 232); }, onkeydown: menuKeys() },
      links && item('link', '複製分享連結', () => share('share'), 'share:link'),
      links && item('eye', '複製展示連結（唯讀）', () => share('view'), 'share:view-link'),
      item('image', '結果圖片', () => openImage('result'), 'share:image'),
      comparison && item('columns', 'A/B 比較圖片', () => openImage('compare'), 'share:compare-image'),
      item('eye', '展示模式', enterView, 'share:present'));
    return [trigger, menu];
  }

  // 產生圖片後開一個視窗：下載、分享（手機的分享選單）、複製圖片
  async function openImage(kind) {
    const title = kind === 'compare' ? 'A/B 比較圖片' : '結果圖片';
    let blob = null, caption = '', error = null;
    const at = location.hash;
    const stamp = new Date().toLocaleString('sv').slice(0, 16).replace(/\D/g, '');   // 瑞典的寫法是 2026-12-30 07:30，照這台裝置的時區
    const name = (kind === 'compare' ? 'poma-ab-' : 'poma-damage-') + stamp + '.png';
    try {
      const R = runPlan(S);
      if (kind === 'compare') {
        otherTotal();
        const model = compareModel(R);
        caption = model.difference || title;
        blob = await CalcCard.compare(model);
      } else {
        const sum = resultSummary(S, R);
        caption = `總傷害 ${fmt(sum.total)}・${sum.steps.length} 筆行動`;
        blob = await CalcCard.result(sum);
      }
    } catch (err) { error = err; }
    // 連點兩下：前一下的視窗已經開了。還在畫的時候按了上一頁：這是前一份計算的圖片
    if (document.querySelector('.img-dialog') || location.hash !== at) return;
    const url = blob && URL.createObjectURL(blob), file = blob && new File([blob], name, { type: 'image/png' });
    const status = h('p', { class: 'note', role: 'status' });
    const button = (label, run) => h('button', { type: 'button', class: 'btn', onclick: run }, label);
    const dialog = h('dialog', { class: 'img-dialog', 'aria-labelledby': 'img-title', onclose: () => { if (url) URL.revokeObjectURL(url); dialog.remove(); } },
      h('div', { class: 'img-head' }, h('h2', { id: 'img-title' }, title), h('button', { type: 'button', class: 'btn', 'data-fk': 'img:close', onclick: () => dialog.close() }, '關閉')),
      error ? h('p', { class: 'err', role: 'alert' }, '圖片產生失敗：' + (error.message || error)) : [
        h('div', { class: 'img-box' }, h('img', { src: url, alt: caption })),
        h('p', { class: 'note img-caption' }, caption),
        h('div', { class: 'btns' },
          h('a', { class: 'btn is-main', href: url, download: name, 'data-fk': 'img:save' }, '下載圖片'),
          navigator.canShare?.({ files: [file] }) && button('分享圖片', async () => {
            try { await navigator.share({ files: [file], title: caption }); } catch (e) { if (e.name !== 'AbortError') status.textContent = '沒辦法分享：' + e.message; }
          }),
          window.ClipboardItem && navigator.clipboard?.write && button('複製圖片', async () => {
            try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); status.textContent = '已複製圖片。'; }
            catch (e) { status.textContent = '這個瀏覽器不讓複製圖片，請改用下載。'; }
          })),
        status]);
    document.body.append(dialog);
    dialog.showModal();
  }

  // ── 展示模式 ──
  // view＝null：一般編輯；{ own: null }：自己的計算切成唯讀；{ own: 自己的計算 pack(), data: 分享的 JSON }：看別人的展示連結。
  // 看別人的時候不寫進編輯紀錄、不存檔，關掉就換回自己的計算
  let view = null;
  function openView(data) {
    const own = view?.own ?? pack();
    view = { own, data: JSON.stringify(data) };
    adopt(shape(JSON.parse(view.data)));
    S.undo = null; batch = editingAction = null;
    render();
    scrollTo(0, 0);
  }
  function enterView() {
    view = { own: null };
    batch = editingAction = null;
    render();
    scrollTo(0, 0);
  }
  function restoreOwn() {
    const v = view;
    view = null;
    if (v?.own != null) { putBack(shape(JSON.parse(v.own))); dropHash(); }
    return v;
  }
  // load：把正在看的換成自己的計算（和分享連結的「取代」一樣，可以復原）
  function leaveView(load) {
    const v = restoreOwn();
    focusNext = 'share';
    if (load) useShare(shape(JSON.parse(v.data)));
    else render();
    scrollTo(0, 0);
  }
  function showcasePage(R, header, err) {
    const shared = view.own != null;
    const button = (fk, label, run, main) => h('button', { type: 'button', class: main ? 'btn is-main' : 'btn', 'data-fk': fk, onclick: run }, label);
    const banner = h('div', { class: 'notice is-box view-banner', role: 'status' },
      h('b', null, shared ? '別人分享的計算・唯讀' : '展示模式・唯讀'),
      h('span', null, shared ? '只是看看，你自己的計算不會被改動。' : '編輯按鈕都收起來了，方便截圖。'),
      h('span', { class: 'btns' },
        shared && button('view:load', '載入到我的計算', () => leaveView(true), true),
        R && button('view:image', '結果圖片', () => openImage('result')),
        button('view:exit', shared ? '關閉' : '結束展示', () => leaveView(false), !shared)));
    if (!R) return h('div', { class: 'page' }, header, banner, h('p', { class: 'err', role: 'alert' }, '算不出來：' + (err && err.message ? err.message : err)));
    const sum = resultSummary(S, R);
    return h('div', { class: 'page showcase' }, header, banner,
      h('p', { class: 'view-battle' }, sum.battle.join('・')),
      h('div', { class: 'card view-total' }, tally(R)),
      h('section', { class: 'sec', 'aria-label': '我方隊伍' }, h('h2', null, '我方隊伍'),
        h('div', { class: 'trio view-team' }, sum.team.map((t, i) => h('div', { class: 'card view-pair' },
          t ? [h('small', null, t.pos), t.icon && h('img', { src: t.icon, alt: '' }), h('strong', null, t.name), t.build.map(line => h('span', null, line))]
            : h('span', { class: 'note' }, SLOT_ZH[i] + '・空位'))))),
      h('section', { class: 'sec', 'aria-label': '行動' }, h('h2', null, `行動・${sum.steps.length} 筆`),
        sum.steps.length ? h('ol', { class: 'view-steps' }, sum.steps.map(s => h('li', { class: s.foe ? 'card is-foe' : 'card' },
          h('span', { class: 'vs-n' }, s.n), s.icon ? h('img', { src: s.icon, alt: '' }) : h('span', { class: 'vs-icon' }),
          h('span', { class: 'vs-what' }, h('strong', null, `${s.actor}・${s.move}`), s.note ? h('small', null, s.note) : null),
          h('b', { class: 'vs-dmg' }, s.damage ? fmt(s.damage) : '—')))) : h('p', { class: 'empty card' }, '還沒有行動。'),
        R.steps.length > 0 && more('acts:analysis', '傷害分析', `${R.steps.length} 筆行動・${fmt(R.total)}`, () => CalcAnalysis.chart(R))));
  }
  // 改了任何東西，「已複製」和「讀不出來」的提示就收起來
  function shareChanged(snap) {
    if (shareOut && shareOut.snap !== snap) shareOut = null;
    if (shareIn?.error && shareIn.snap !== snap) shareIn = null;
  }

  return { shareLink, takeShare, useShare, shareAsk, shareDone, shareMenu, sharePreview, shareChanged, enterView, showcasePage,
    viewing: () => view && (view.own == null ? 'mine' : 'theirs') };   // null＝一般編輯
})();
