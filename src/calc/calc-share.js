'use strict';
// 把計算給別人看：分享連結、展示連結（唯讀）、結果圖片和展示模式。
// 看別人的展示時，S 換成別人的計算，自己的收在 view.own，關掉就換回來。這段時間不能存檔，也不能寫進編輯紀錄：先看 viewing()
const { shareLink, takeShare, useShare, shareAsk, shareDone, shareMenu, askBox, shareChanged, enterView, showcasePage, viewing } = (() => {
  // ── 分享連結 ──
  // 存檔的內容壓縮後放在網址 # 後面：index.html#share=<base64url>。# 後面的字不會送到伺服器。
  // 不放 bench（換下來的拍組的培養）：那是自己的資料，放了連結也會變很長
  // 展示連結：#view=<同樣的代碼>。打開只看唯讀的展示頁，不會換掉對方自己的計算
  const LINK_RE = /^#(share|view)=([A-Za-z0-9_-]*)/;   // 聊天軟體可能在連結後面接上標點，只取到第一個不是代碼的字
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
  let shareOut = null;   // { snap, kind, url, copied }
  async function share(kind) {
    const snap = pack(), url = shareLink(JSON.stringify({ ...JSON.parse(snap), bench: undefined }), kind);
    let copied = true;
    try {
      // 壓縮要等一下：Safari 只在按下的當下允許寫入剪貼簿，所以先交出一個之後才有內容的 ClipboardItem
      if (window.ClipboardItem) await navigator.clipboard.write([new ClipboardItem({ 'text/plain': url.then(u => new Blob([u], { type: 'text/plain' })) })]);
      else await navigator.clipboard.writeText(await url);
    } catch { copied = false; }
    shareOut = { snap, kind, url: await url, copied };
    focusNext = copied ? 'share' : 'share:url';
    render();
  }
  // 打開別人的分享連結：這一頁還沒改過、這台裝置也沒有存過計算，就直接換上（可以復原）；不然先問要不要取代，並先給看隊伍和總傷害
  // 展示連結（#view=）一律只開唯讀的展示頁
  let shareIn = null;    // { data, summary } 等使用者決定；{ error, snap } 讀不出來，改了東西之後收起來
  function cannotOpen(error) { shareIn = { error, snap: pack() }; render(); }
  const dropHash = () => history.replaceState(null, '', location.pathname + location.search);
  function useShare(data) {
    shareIn = null;
    dropHash();
    undoable('top', cleared => '已換成分享的計算。' + (cleared && '換下來的拍組，' + cleared), () => swapAll(data));
  }
  async function takeShare() {
    document.querySelector('.img-dialog')?.close();   // 上一頁、下一頁換了計算：開著的圖片是前一份的
    const [, kind, code] = LINK_RE.exec(location.hash) || [];
    if (!kind) { if (view?.own != null) leaveView(false); return; }   // 看別人的展示時按上一頁：回到自己的計算
    // 太舊的瀏覽器解不開：網址留著，換一個瀏覽器還能打開
    if (!window.DecompressionStream) { cannotOpen('這個瀏覽器太舊，打不開分享連結。請用新版的瀏覽器打開。'); scrollTo(0, 0); return; }
    let data = null;
    try { data = await readShare(code); } catch {}
    document.activeElement?.blur();   // 打到一半的數字先算進自己的計算，不然換上別人的之後才送出，會寫到別人的裡面
    // 展示頁開著（自己的或別人的）時又打開一般的分享連結、或讀不出來的連結：先回到自己的計算，再照一般的流程問、提示
    const asView = data && kind === 'view';
    if (!asView) restoreOwn();
    if (!data) { dropHash(); cannotOpen('分享連結不完整，讀不出來。請對方重新複製一次。'); }
    else if (asView) openView(data);
    else if (CalcSave.isFresh() && !readJSON(KEY)) useShare(data);
    else { shareIn = { data }; focusNext = 'share:use'; render(); }
    // 已經開著這一頁、捲到下面才打開連結：詢問和提示在最上面，捲回去才看得到
    scrollTo(0, 0);
  }
  // 詢問時先給看：對戰、隊伍、行動筆數和總傷害（照這台裝置的資料算一次，只算一次）
  function sharePreview(from) {
    try { from.summary ??= resultSummary(from.data, runPlan(from.data)); } catch { from.summary = false; }
    const sum = from.summary;
    if (!sum) return h('small', { class: 'share-preview' }, '這份計算在這裡算不出來，換上後可以再調整。');
    return span('share-preview',
      h('span', null, sum.battle.join('・')),
      span('sp-team', sum.team.filter(Boolean).map(t => span('sp-pair', t.icon && h('img', { src: t.icon, alt: '' }), t.name))),
      h('span', null, `${sum.steps.length} 筆行動・總傷害 `, bold(fmt(sum.total)), sum.score != null ? ['・分數 ', bold(fmt(sum.score))] : null));
  }
  // 要使用者選一份計算：先給看那一份（from），再列答案 [data-fk, 文字, 做什麼]，第一個是主色
  const askBox = (id, question, from, note, ...answers) => h('div', { class: 'notice is-box', role: 'status' }, h('b', { id }, question),
    sharePreview(from), note && h('span', null, note),
    span('btns', answers.map(([fk, label, onclick], i) =>
      buttonEl({ class: i ? 'btn' : 'btn is-main', 'aria-describedby': id, 'data-fk': fk, onclick }, label))));
  // 打開連結時的詢問放在最上面；按「分享」之後的提示放在「行動」那一行底下，和按鈕在一起
  function shareAsk() {
    if (shareIn?.error) return statusNote('notice is-box is-warn', shareIn.error);
    if (!shareIn) return null;
    const { data } = shareIn;
    return askBox('share-ask', '這是別人分享的計算。要取代你目前的計算嗎？', shareIn, null,
      ['share:use', '取代', () => useShare(data)],
      ['share:look', '先看看', () => { shareIn = null; openView(data); }],
      ['share:keep', '保留我的', () => { shareIn = null; dropHash(); focusNext = 'battle:mode'; render(); }]);
  }
  function shareDone() {
    if (!shareOut) return null;
    const { kind, url, copied } = shareOut;
    const [name, effect] = kind === 'view' ? ['展示連結', '對方打開會看到唯讀的展示頁，不會換掉對方自己的計算；'] : ['分享連結', '對方打開就會看到現在這個計算；'];
    return h('p', { id: 'share-done', class: copied ? 'notice is-box' : 'notice is-box is-warn', role: 'status' }, copied
      ? [bold(h('span', { class: 'tick', 'aria-hidden': 'true' }, '✓ '), '已複製' + name), h('span', null, effect + '之後再改，要重新分享。')]
      : [bold('沒辦法自動複製'), h('span', null, '請選取下面的連結自己複製。'),
        h('input', { class: 'inp share-url', type: 'text', readonly: true, value: url, 'aria-label': name, 'data-fk': 'share:url', onfocus: e => e.target.select() })]);
  }
  // 「分享」選單：兩種連結、兩種圖片和展示模式
  function shareMenu() {
    const trigger = buttonEl({ class: shareOut?.copied ? 'btn is-main' : 'btn', popovertarget: 'share-menu', 'aria-haspopup': 'true',
      'aria-label': shareOut?.copied ? '已複製。分享選單' : '分享選單', 'aria-describedby': shareOut ? 'share-done' : null, 'data-fk': 'share' }, shareOut?.copied ? '已複製' : '分享');
    const links = !!window.CompressionStream;
    return [trigger, toolMenu(trigger, '分享', 232, [
      links && ['link', '複製分享連結', () => share('share'), 'share:link'],
      links && ['eye', '複製展示連結（唯讀）', () => share('view'), 'share:view-link'],
      ['image', '結果圖片', () => openImage('result'), 'share:image'],
      comparison && ['columns', 'A/B 比較圖片', () => openImage('compare'), 'share:compare-image'],
      ['eye', '展示模式', enterView, 'share:present']])];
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
    const status = statusNote('note');
    const dialog = h('dialog', { class: 'img-dialog', 'aria-labelledby': 'img-title', onclose: () => { if (url) URL.revokeObjectURL(url); dialog.remove(); } },
      div('img-head', h('h2', { id: 'img-title' }, title), btn('img:close', () => dialog.close(), '關閉')),
      error ? failNote('圖片產生失敗：', error) : [
        div('img-box', h('img', { src: url, alt: caption })),
        paragraph('note img-caption', caption),
        div('btns',
          h('a', { class: 'btn is-main', href: url, download: name, 'data-fk': 'img:save' }, '下載圖片'),
          navigator.canShare?.({ files: [file] }) && btn(null, async () => {
            try { await navigator.share({ files: [file], title: caption }); } catch (e) { if (e.name !== 'AbortError') status.textContent = '沒辦法分享：' + e.message; }
          }, '分享圖片'),
          window.ClipboardItem && navigator.clipboard?.write && btn(null, async () => {
            try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); status.textContent = '已複製圖片。'; }
            catch { status.textContent = '這個瀏覽器不讓複製圖片，請改用下載。'; }
          }, '複製圖片')),
        status]);
    document.body.append(dialog);
    dialog.showModal();
  }

  // ── 展示模式 ──
  // view＝null：一般編輯；{ own: null }：自己的計算切成唯讀；{ own: 自己的計算 pack(), data: 分享的計算 }：看別人的展示連結。
  // 看別人的時候不寫進編輯紀錄、不存檔，關掉就換回自己的計算
  let view = null;
  function show(next) {
    view = next;
    batch = editingAction = null;
    render();
    scrollTo(0, 0);
  }
  function openView(data) {
    const own = view?.own ?? pack();
    adopt(structuredClone(data));   // 複本：行動會編號，之後還要照原樣載入
    S.undo = null;
    show({ own, data });
  }
  const enterView = () => show({ own: null });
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
    if (load) useShare(v.data);
    else render();
    scrollTo(0, 0);
  }
  function showcasePage(R, header, err) {
    const shared = view.own != null;
    const banner = h('div', { class: 'notice is-box view-banner', role: 'status' },
      bold(shared ? '別人分享的計算・唯讀' : '展示模式・唯讀'),
      h('span', null, shared ? '只是看看，你自己的計算不會被改動。' : '編輯按鈕都收起來了，方便截圖。'),
      span('btns',
        shared && buttonEl({ class: 'btn is-main', 'data-fk': 'view:load', onclick: () => leaveView(true) }, '載入到我的計算'),
        R && btn('view:image', () => openImage('result'), '結果圖片'),
        buttonEl({ class: shared ? 'btn' : 'btn is-main', 'data-fk': 'view:exit', onclick: () => leaveView(false) }, shared ? '關閉' : '結束展示')));
    if (!R) return div('page', header, banner, failNote('算不出來：', err));
    const sum = resultSummary(S, R);
    return div('page showcase', header, banner,
      paragraph('view-battle', sum.battle.join('・')),
      div('card view-total', tally(R)),
      h('section', { class: 'sec', 'aria-label': '我方隊伍' }, h('h2', null, '我方隊伍'),
        div('trio view-team', sum.team.map((t, i) => div('card view-pair',
          t ? [small(t.pos), t.icon && h('img', { src: t.icon, alt: '' }), strong(t.name), t.build.map(line => h('span', null, line))]
            : span('note', SLOT_ZH[i] + '・空位'))))),
      h('section', { class: 'sec', 'aria-label': '行動' }, h('h2', null, `行動・${sum.steps.length} 筆`),
        sum.steps.length ? h('ol', { class: 'view-steps' }, sum.steps.map(s => h('li', { class: s.foe ? 'card is-foe' : 'card' },
          span('vs-n', s.n), s.icon ? h('img', { src: s.icon, alt: '' }) : span('vs-icon'),
          span('vs-what', strong(`${s.actor}・${s.move}`), s.note ? small(s.note) : null),
          h('b', { class: 'vs-dmg' }, s.damage ? fmt(s.damage) : '—')))) : paragraph('empty card', '還沒有行動。'),
        R.steps.length > 0 && more(...CalcAnalysis.chart(R))));
  }
  // 改了任何東西，「已複製」和「讀不出來」的提示就收起來
  function shareChanged(snap) {
    if (shareOut && shareOut.snap !== snap) shareOut = null;
    if (shareIn?.error && shareIn.snap !== snap) shareIn = null;
  }

  return { shareLink, takeShare, useShare, shareAsk, shareDone, shareMenu, askBox, shareChanged, enterView, showcasePage,
    viewing: () => view && (view.own == null ? 'mine' : 'theirs') };   // null＝一般編輯
})();
