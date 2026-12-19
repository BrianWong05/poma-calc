// 分享用的圖片：結果卡和 A/B 比較卡。資料由 index.html 的 resultSummary() 整理好，這裡只負責畫。
// 先空跑一次量出高度，再照同樣的步驟畫到正式的 canvas 上。
const CalcCard = (() => {
  // tokens.css 淺色主題的顏色（oklch 換成 hex，舊瀏覽器的 canvas 不認得 oklch）
  const C = { paper: '#e8f4f8', card: '#f8fdfe', fill: '#d8eaef', rule: '#c2d5da', muted: '#495f68', ink: '#0f2430', accent: '#007481', accentInk: '#f8fdfe', warn: '#854408' };
  const FONT = '"Noto Sans TC", "Noto Sans CJK TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif';
  const W = 1080, PAD = 48, GAP = 20;
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + fmt(Math.abs(n));

  function loadImages(srcs) {
    return Promise.all([...new Set(srcs.filter(Boolean))].map(src => new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve([src, img]);
      img.onerror = () => resolve([src, null]);
      img.src = src;
    }))).then(list => new Map(list));
  }

  function pen(ctx, dry, images) {
    const font = (size, weight = 400) => { ctx.font = `${weight} ${size}px ${FONT}`; };
    // 中文沒有空白可以斷，一個字一個字量
    function wrap(text, width, size, weight, maxLines = 99) {
      font(size, weight);
      const lines = [];
      let line = '';
      for (const ch of String(text)) {
        if (line && ctx.measureText(line + ch).width > width) {
          lines.push(line);
          line = ch.trim() ? ch : '';
          if (lines.length === maxLines) break;
        } else line += ch;
      }
      if (lines.length < maxLines && line) lines.push(line);
      else if (lines.length === maxLines && line) {
        let last = lines[maxLines - 1];
        while (last && ctx.measureText(last + '…').width > width) last = last.slice(0, -1);
        lines[maxLines - 1] = last + '…';
      }
      return lines;
    }
    return {
      dry: () => pen(ctx, true, images),
      text(str, x, y, { size = 24, weight = 400, color = C.ink, align = 'left', width = W - PAD * 2, lines = 99, lead = 1.35 } = {}) {
        const rows = wrap(str, width, size, weight, lines);
        if (!dry) {
          font(size, weight);
          ctx.fillStyle = color;
          ctx.textAlign = align;
          ctx.textBaseline = 'top';
          rows.forEach((row, i) => ctx.fillText(row, x, y + i * size * lead));
        }
        return y + rows.length * size * lead;
      },
      width(str, size, weight = 400) { font(size, weight); return ctx.measureText(String(str)).width; },
      box(x, y, w, hgt, color, radius = 16) {
        if (dry) return;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x, y, w, hgt, radius);
        ctx.fill();
      },
      line(x1, y, x2, color = C.rule) {
        if (dry) return;
        ctx.fillStyle = color;
        ctx.fillRect(x1, y, x2 - x1, 2);
      },
      image(src, x, y, size) {
        const img = images.get(src);
        if (dry || !img) return !!img;
        const s = Math.min(img.naturalWidth, img.naturalHeight);
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, size, size, size * 0.18);
        ctx.clip();
        ctx.fillStyle = C.fill;
        ctx.fillRect(x, y, size, size);
        ctx.drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, x, y, size, size);
        ctx.restore();
        return true;
      },
    };
  }

  function header(p, title, sub, battle, y) {
    p.text(title, PAD, y, { size: 26, weight: 700, color: C.accent });
    p.text(sub, W - PAD, y + 2, { size: 22, color: C.muted, align: 'right', width: 400 });
    return p.text(battle.join('・'), PAD, y + 44, { size: 32, weight: 700 }) + 12;
  }

  function footer(p, note, y) {
    y += 8;
    p.line(PAD, y, W - PAD);
    return p.text(note, PAD, y + 18, { size: 20, color: C.muted }) + PAD - 8;
  }

  // 畫出三張隊伍卡的文字，回傳每張的高度；底色由呼叫的地方先用 p.dry() 量好高度再畫
  function teamCards(p, team, top) {
    const w = (W - PAD * 2 - GAP * 2) / 3;
    return team.map((t, i) => {
      const x = PAD + i * (w + GAP), inner = w - 40;
      let y = top + 20;
      if (!t) return p.text('空位', x + 20, y, { size: 24, color: C.muted, width: inner }) + 20 - top;
      p.text(t.pos, x + w - 20, y, { size: 20, color: C.muted, align: 'right', width: 80 });
      if (p.image(t.icon, x + 20, y, 104)) y += 116;
      y = p.text(t.name, x + 20, y, { size: 24, weight: 700, width: inner, lines: 2 }) + 6;
      for (const line of t.build) y = p.text(line, x + 20, y, { size: 19, color: C.muted, width: inner, lines: 2, lead: 1.3 }) + 2;
      return y + 18 - top;
    });
  }

  async function result(summary) {
    const draw = (p, y = PAD) => {
      y = header(p, '傷害計算', summary.date, summary.battle, y);
      // 總傷害
      const totalTop = y;
      const foeRows = summary.foes.length;
      const panel = 150 + foeRows * 40;
      p.box(PAD, totalTop, W - PAD * 2, panel, C.card);
      p.box(PAD, totalTop, 10, panel, C.accent, 5);
      p.text('總傷害', PAD + 36, totalTop + 24, { size: 24, color: C.muted });
      p.text(fmt(summary.total), PAD + 36, totalTop + 54, { size: 68, weight: 700 });
      if (summary.score != null) {
        p.text('分數', W - PAD - 36, totalTop + 24, { size: 24, color: C.muted, align: 'right', width: 300 });
        p.text(fmt(summary.score), W - PAD - 36, totalTop + 54, { size: 68, weight: 700, align: 'right', width: 400 });
      }
      summary.foes.forEach((f, i) => {
        const fy = totalTop + 150 + i * 40, label = `${f.pos}・${f.mon}`;
        p.text(label, PAD + 36, fy, { size: 22, width: 360, lines: 1 });
        const bx = PAD + 420, bw = 320;
        if (f.left == null) p.text('HP 無限', bx, fy, { size: 22, color: C.muted, width: bw });
        else {
          p.box(bx, fy + 8, bw, 14, C.fill, 7);
          if (f.left > 0) p.box(bx, fy + 8, Math.max(14, bw * f.left), 14, f.left <= 0.2 ? C.warn : C.accent, 7);
        }
        p.text(fmt(f.dealt) + (f.left == null ? '' : `・剩 ${(f.left * 100).toFixed(1)}%`), W - PAD - 36, fy, { size: 22, color: C.muted, align: 'right', width: 240 });
      });
      y = totalTop + panel + 32;
      // 我方隊伍
      y = p.text('我方隊伍', PAD, y, { size: 26, weight: 700 }) + 12;
      const cardH = Math.max(...teamCards(p.dry(), summary.team, y)), cardW = (W - PAD * 2 - GAP * 2) / 3;
      summary.team.forEach((_, i) => p.box(PAD + i * (cardW + GAP), y, cardW, cardH, C.card));
      teamCards(p, summary.team, y);
      y += cardH + 32;
      // 行動
      y = p.text(`行動・${summary.steps.length} 筆`, PAD, y, { size: 26, weight: 700 }) + 8;
      if (!summary.steps.length) y = p.text('還沒有行動。', PAD, y + 8, { size: 22, color: C.muted }) + 8;
      for (const s of summary.steps) {
        const top = y + 14;
        p.line(PAD, y, W - PAD);
        p.text(String(s.n), PAD + 18, top + 12, { size: 22, weight: 700, color: C.muted, align: 'center', width: 40 });
        const hasIcon = p.image(s.icon, PAD + 48, top, 56);
        const tx = PAD + 48 + (hasIcon ? 72 : 0), tw = W - PAD - 220 - tx;
        let ty = p.text(`${s.actor}・${s.move}`, tx, top, { size: 24, weight: 700, width: tw, lines: 2, color: s.foe ? C.muted : C.ink });
        if (s.note) ty = p.text(s.note, tx, ty + 2, { size: 20, color: C.muted, width: tw, lines: 2 });
        p.text(s.damage ? fmt(s.damage) : '—', W - PAD, top + 8, { size: 28, weight: 700, align: 'right', width: 200, color: s.damage ? C.ink : C.muted });
        y = Math.max(ty, top + 56) + 14;
      }
      return footer(p, summary.footer, y + 8);
    };
    return paint(draw, summary.team.filter(Boolean).map(t => t.icon).concat(summary.steps.map(s => s.icon)));
  }

  async function compare(model) {
    const draw = (p, y = PAD) => {
      y = header(p, 'A/B 方案比較', model.date, model.battle, y);
      const w = (W - PAD * 2 - GAP) / 2, top = y;
      const column = (p, plan, x) => {
        let yy = top + 20;
        p.text('方案 ' + plan.name, x + 24, yy, { size: 24, weight: 700, color: C.accent, width: w - 48 });
        p.text(plan.steps + ' 筆行動', x + w - 24, yy + 2, { size: 20, color: C.muted, align: 'right', width: 200 });
        yy = p.text(plan.total == null ? '算不出來' : fmt(plan.total), x + 24, yy + 36, { size: 56, weight: 700, width: w - 48 }) + 10;
        for (const t of plan.team) {
          if (!t) continue;
          const icon = p.image(t.icon, x + 24, yy, 60);
          const tx = x + 24 + (icon ? 76 : 0), tw = w - 48 - (icon ? 76 : 0);
          const ny = p.text(t.name, tx, yy + 2, { size: 21, weight: 700, width: tw, lines: 1 });
          yy = Math.max(p.text(t.build[0] || '', tx, ny + 2, { size: 18, color: C.muted, width: tw, lines: 1 }), yy + 60) + 12;
        }
        return yy + 10 - top;
      };
      const hgt = Math.max(column(p.dry(), model.a, PAD), column(p.dry(), model.b, PAD + w + GAP));
      p.box(PAD, top, w, hgt, C.card);
      p.box(PAD + w + GAP, top, w, hgt, C.card);
      column(p, model.a, PAD);
      column(p, model.b, PAD + w + GAP);
      y = top + hgt + 24;
      if (model.difference) y = p.text(model.difference, PAD, y, { size: 28, weight: 700, color: C.accent }) + 20;
      const table = (title, heads, rows, more, widths) => {
        y = p.text(title, PAD, y + 8, { size: 26, weight: 700 }) + 10;
        const xs = widths.reduce((acc, wd) => [...acc, acc.at(-1) + wd], [PAD]);
        heads.forEach((t, i) => p.text(t, xs[i] + (i ? 8 : 0), y, { size: 19, color: C.muted, width: widths[i] - 16, lines: 1 }));
        y += 34;
        for (const row of rows) {
          p.line(PAD, y, W - PAD);
          let bottom = y + 10;
          row.forEach((cell, i) => {
            bottom = Math.max(bottom, p.text(cell, xs[i] + (i ? 8 : 0), y + 10, { size: 20, width: widths[i] - 16, lines: 2, weight: i ? 400 : 700 }));
          });
          y = bottom + 10;
        }
        if (more) y = p.text(more, PAD, y + 4, { size: 20, color: C.muted }) + 4;
        y += 16;
      };
      if (model.changes.rows.length) table('設定差異', ['設定', '方案 A', '方案 B'], model.changes.rows, model.changes.more, [440, 252, 292]);
      if (model.actions.rows.length) table('逐筆傷害比較', ['筆', '方案 A', '方案 B', '單筆差', '累積差'],
        model.actions.rows.map(r => [String(r.n), r.a, r.b, signed(r.delta), signed(r.cumulative)]), model.actions.more, [64, 330, 330, 130, 130]);
      return footer(p, model.footer, y);
    };
    return paint(draw, [...model.a.team, ...model.b.team].filter(Boolean).map(t => t.icon));
  }

  async function paint(draw, srcs) {
    await document.fonts?.ready;
    let images = await loadImages(srcs);
    const scratch = document.createElement('canvas').getContext('2d');
    for (;;) {
      const height = Math.ceil(draw(pen(scratch, true, images)));
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = C.paper;
      ctx.fillRect(0, 0, W, height);
      draw(pen(ctx, false, images));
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
