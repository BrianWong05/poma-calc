// 分享用的圖片：結果卡和 A/B 比較卡。資料由 calc-report.js 的 resultSummary() 整理好，這裡只負責畫。
// 要畫的每一步先記下來，整張排好、知道多高之後，才照順序畫到 canvas 上。
const CalcCard = (() => {
  // tokens.css 淺色主題的顏色（oklch 換成 hex，舊瀏覽器的 canvas 不認得 oklch）
  const C = { paper: '#e8f4f8', card: '#f8fdfe', fill: '#d8eaef', rule: '#c2d5da', muted: '#495f68', ink: '#0f2430', accent: '#007481', warn: '#854408' };
  const FONT = '"Noto Sans TC", "Noto Sans CJK TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif';
  const W = 1080, PAD = 48, GAP = 20;
  const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + fmt(Math.abs(n));

  function loadImages(srcs) {
    return Promise.all([...new Set(srcs.filter(Boolean))].map(src => new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve([src, img]);
      img.onerror = () => resolve([src, null]);
      img.src = src;
    }))).then(list => new Map(list));
  }

  function pen(ctx, images) {
    const steps = [];
    // 中文沒有空白可以斷，一個字一個字量
    function wrap(text, width, maxLines) {
      const fits = line => ctx.measureText(line).width <= width, lines = [];
      let line = '';
      for (const ch of String(text)) {
        if (!line || fits(line + ch)) { line += ch; continue; }
        lines.push(line);
        line = ch.trim() ? ch : '';
        if (lines.length === maxLines) break;
      }
      if (!line) return lines;
      if (lines.length < maxLines) return [...lines, line];
      let last = lines.pop();
      while (last && !fits(last + '…')) last = last.slice(0, -1);
      return [...lines, last + '…'];
    }
    return {
      steps,
      text(str, x, y, { size, weight = 400, color = C.ink, align = 'left', width = W - PAD * 2, lines = 99, lead = 1.35 }) {
        const font = ctx.font = `${weight} ${size}px ${FONT}`, rows = wrap(str, width, lines);
        steps.push(() => {
          Object.assign(ctx, { font, fillStyle: color, textAlign: align, textBaseline: 'top' });
          rows.forEach((row, i) => ctx.fillText(row, x, y + i * size * lead));
        });
        return y + rows.length * size * lead;
      },
      box: (x, y, w, hgt, color, radius = 16) => steps.push(() => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x, y, w, hgt, radius);
        ctx.fill();
      }),
      rule: y => steps.push(() => {
        ctx.fillStyle = C.rule;
        ctx.fillRect(PAD, y, W - PAD * 2, 2);
      }),
      // 回傳旁邊的文字要讓開多少，沒有圖片就是 0
      image(src, x, y, size) {
        const img = images.get(src);
        if (!img) return 0;
        steps.push(() => {
          const s = Math.min(img.naturalWidth, img.naturalHeight);
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(x, y, size, size, size * 0.18);
          ctx.clip();
          ctx.fillStyle = C.fill;
          ctx.fillRect(x, y, size, size);
          ctx.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, x, y, size, size);
          ctx.restore();
        });
        return size + 16;
      },
    };
  }

  // 並排的幾張卡，一樣高：排好內容才知道最高的那張多高（content 回傳的），底色要插到內容前面。回傳最下面的 y
  function cards(p, y, items, content) {
    const w = (W - PAD * 2 - GAP * (items.length - 1)) / items.length, left = i => PAD + i * (w + GAP), start = p.steps.length;
    const height = Math.max(...items.map((item, i) => content(item, left(i), w)));
    const front = p.steps.splice(start);
    items.forEach((_, i) => p.box(left(i), y, w, height, C.card));
    p.steps.push(...front);
    return y + height;
  }

  const result = summary => paint('傷害計算', summary, [...summary.team, ...summary.steps], (p, top) => {
    // 總傷害
    const panel = 150 + summary.foes.length * 40, left = PAD + 36, right = W - PAD - 36;
    p.box(PAD, top, W - PAD * 2, panel, C.card);
    p.box(PAD, top, 10, panel, C.accent, 5);
    p.text('總傷害', left, top + 24, { size: 24, color: C.muted });
    p.text(fmt(summary.total), left, top + 54, { size: 68, weight: 700 });
    if (summary.score != null) {
      p.text('分數', right, top + 24, { size: 24, color: C.muted, align: 'right', width: 300 });
      p.text(fmt(summary.score), right, top + 54, { size: 68, weight: 700, align: 'right', width: 400 });
    }
    summary.foes.forEach((f, i) => {
      const fy = top + 150 + i * 40, bx = PAD + 420, bw = 320;
      p.text(`${f.pos}・${f.mon}`, left, fy, { size: 22, width: 360, lines: 1 });
      if (f.left == null) p.text('HP 無限', bx, fy, { size: 22, color: C.muted, width: bw });
      else {
        p.box(bx, fy + 8, bw, 14, C.fill, 7);
        if (f.left > 0) p.box(bx, fy + 8, Math.max(14, bw * f.left), 14, f.left <= 0.2 ? C.warn : C.accent, 7);
      }
      p.text(fmt(f.dealt) + (f.left == null ? '' : `・剩 ${(f.left * 100).toFixed(1)}%`), right, fy, { size: 22, color: C.muted, align: 'right', width: 240 });
    });
    // 我方隊伍
    let y = p.text('我方隊伍', PAD, top + panel + 32, { size: 26, weight: 700 }) + 12;
    y = cards(p, y, summary.team, (t, x, w) => {
      const inner = w - 40;
      let ty = y + 20;
      if (!t) return p.text('空位', x + 20, ty, { size: 24, color: C.muted, width: inner }) + 20 - y;
      p.text(t.pos, x + w - 20, ty, { size: 20, color: C.muted, align: 'right', width: 80 });
      if (p.image(t.icon, x + 20, ty, 104)) ty += 116;
      ty = p.text(t.name, x + 20, ty, { size: 24, weight: 700, width: inner, lines: 2 }) + 6;
      for (const line of t.build) ty = p.text(line, x + 20, ty, { size: 19, color: C.muted, width: inner, lines: 2, lead: 1.3 }) + 2;
      return ty + 18 - y;
    }) + 32;
    // 行動
    y = p.text(`行動・${summary.steps.length} 筆`, PAD, y, { size: 26, weight: 700 }) + 8;
    if (!summary.steps.length) y = p.text('還沒有行動。', PAD, y + 8, { size: 22, color: C.muted }) + 8;
    for (const s of summary.steps) {
      const top = y + 14;
      p.rule(y);
      p.text(s.n, PAD + 18, top + 12, { size: 22, weight: 700, color: C.muted, align: 'center', width: 40 });
      const tx = PAD + 48 + p.image(s.icon, PAD + 48, top, 56), tw = W - PAD - 220 - tx;
      let ty = p.text(`${s.actor}・${s.move}`, tx, top, { size: 24, weight: 700, width: tw, lines: 2, color: s.foe ? C.muted : C.ink });
      if (s.note) ty = p.text(s.note, tx, ty + 2, { size: 20, color: C.muted, width: tw, lines: 2 });
      p.text(s.damage ? fmt(s.damage) : '—', W - PAD, top + 8, { size: 28, weight: 700, align: 'right', width: 200, color: s.damage ? C.ink : C.muted });
      y = Math.max(ty, top + 56) + 14;
    }
    return y + 8;
  });

  const compare = model => paint('A/B 方案比較', model, [...model.a.team, ...model.b.team], (p, top) => {
    let y = cards(p, top, [model.a, model.b], (plan, x, w) => {
      p.text('方案 ' + plan.name, x + 24, top + 20, { size: 24, weight: 700, color: C.accent, width: w - 48 });
      p.text(plan.steps + ' 筆行動', x + w - 24, top + 22, { size: 20, color: C.muted, align: 'right', width: 200 });
      let yy = p.text(plan.total == null ? '算不出來' : fmt(plan.total), x + 24, top + 56, { size: 56, weight: 700, width: w - 48 }) + 10;
      for (const t of plan.team) {
        if (!t) continue;
        const indent = p.image(t.icon, x + 24, yy, 60), tx = x + 24 + indent, tw = w - 48 - indent;
        const ny = p.text(t.name, tx, yy + 2, { size: 21, weight: 700, width: tw, lines: 1 });
        yy = Math.max(p.text(t.build[0] || '', tx, ny + 2, { size: 18, color: C.muted, width: tw, lines: 1 }), yy + 60) + 12;
      }
      return yy + 10 - top;
    }) + 24;
    if (model.difference) y = p.text(model.difference, PAD, y, { size: 28, weight: 700, color: C.accent }) + 20;
    // columns：每一欄的 [標題, 寬度]
    function table(title, columns, { rows, more }) {
      if (!rows.length) return;
      // 畫一列，回傳最下面的 y
      function row(cells, style) {
        let x = PAD;
        return Math.max(...cells.map((cell, i) => {
          const [, width] = columns[i], bottom = p.text(cell, x + (i ? 8 : 0), y, { width: width - 16, ...style(i) });
          x += width;
          return bottom;
        }));
      }
      y = p.text(title, PAD, y + 8, { size: 26, weight: 700 }) + 10;
      row(columns.map(([head]) => head), () => ({ size: 19, color: C.muted, lines: 1 }));
      y += 34;
      for (const cells of rows) {
        p.rule(y);
        y += 10;
        y = row(cells, i => ({ size: 20, weight: i ? 400 : 700 })) + 10;
      }
      if (more) y = p.text(more, PAD, y + 4, { size: 20, color: C.muted }) + 4;
      y += 16;
    }
    table('設定差異', [['設定', 440], ['方案 A', 252], ['方案 B', 292]], model.changes);
    table('逐筆傷害比較', [['筆', 64], ['方案 A', 330], ['方案 B', 330], ['單筆差', 130], ['累積差', 130]],
      { ...model.actions, rows: model.actions.rows.map(r => [r.n, r.a, r.b, signed(r.delta), signed(r.cumulative)]) });
    return y;
  });

  // 標題、日期、對戰和頁尾兩種圖片一樣。icons：有頭像的項目；content(p, y) 從 y 開始畫中間，回傳畫到哪裡
  async function paint(title, { date, battle, footer }, icons, content) {
    function draw(p) {
      p.text(title, PAD, PAD, { size: 26, weight: 700, color: C.accent });
      p.text(date, W - PAD, PAD + 2, { size: 22, color: C.muted, align: 'right', width: 400 });
      const end = content(p, p.text(battle.join('・'), PAD, PAD + 44, { size: 32, weight: 700 }) + 12) + 8;
      p.rule(end);
      return p.text(footer, PAD, end + 18, { size: 20, color: C.muted }) + PAD - 8;
    }
    await document.fonts?.ready;
    let images = await loadImages(icons.map(x => x?.icon));
    for (;;) {
      const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d'), p = pen(ctx, images);
      canvas.height = Math.ceil(draw(p));
      canvas.width = W;
      ctx.fillStyle = C.paper;
      ctx.fillRect(0, 0, W, canvas.height);
      for (const step of p.steps) step();
      try {
        return await new Promise((resolve, reject) => canvas.toBlob(b => (b ? resolve(b) : reject(new Error('toBlob'))), 'image/png'));
      } catch (e) {
        // 本機用 file:// 打開時圖片會讓 canvas 不能匯出：改畫沒有頭像的版本
        if (e.name !== 'SecurityError' || !images.size) throw e;
        images = new Map();
      }
    }
  }

  return { result, compare };
})();
