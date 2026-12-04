/**
 * 全球低軌衛星 × 太空發電 深度分析 UI 控制器 (v4.0)
 * 涵蓋：
 * 1. 同業比較矩陣（次族群五力雷達、多檔累計報酬走勢、全產業估值四象限、同賽道排名表、現金流品質）
 * 2. 深度基本面模組（三大護城河、六大股價變動影響因子、EPS 組成與含金量、內外銷與海外布局、轉嫁・存貨・填息）
 * 3. 學術論文參考與一鍵檢索入口（Google Scholar / Web of Science / 圖書館 Primo）
 */
(function () {
  const COMPARE_COLORS = ['#0284c7', '#e11d48', '#059669', '#7c3aed'];

  let state = {
    activeCode: '3491',
    sectorFilter: 'all',
    matrixSubtab: 'radar',
    compareCodes: ['3491', '2383', '2313', '6285'],
    compareMonths: 12,
    quadYAxis: 'grossMargin'
  };

  function getData() {
    return window.LEO_ANALYTICS_DATA;
  }

  function getStock(code) {
    const list = getData().STOCKS;
    return list.find((s) => s.code === code) || list[0];
  }

  function computeFiveForces(stock) {
    const norm = (val, min, max, invert) => {
      const c = Math.max(min, Math.min(max, val));
      const r = (c - min) / (max - min || 1);
      return Math.round((invert ? 1 - r : r) * 100);
    };
    const sYield = norm(stock.yield, 0, 6.5, false);
    const sGm = norm(stock.grossMargin, 0, 55, false);
    const sRoe = norm(stock.roe, -5, 35, false);
    const sLowPe = norm(stock.pe, 12, 42, true);
    const sPayout = stock.payoutStability;
    const composite = Math.round((sYield + sGm + sRoe + sLowPe + sPayout) / 5);
    return { yield: sYield, grossMargin: sGm, roe: sRoe, lowPe: sLowPe, payout: sPayout, composite };
  }

  function selectStock(code) {
    const s = getStock(code);
    state.activeCode = s.code;
    if (state.sectorFilter !== 'all' && s.sector !== state.sectorFilter) {
      state.sectorFilter = 'all';
    }
    renderPeerMatrixTab();
    renderDeepFundamentalTab();
  }

  function buildFocusHeaderHtml(prefix) {
    const { SECTORS, STOCKS } = getData();
    const s = getStock(state.activeCode);
    const filtered = state.sectorFilter === 'all' ? STOCKS : STOCKS.filter((x) => x.sector === state.sectorFilter);

    return `
      <div class="pa-card">
        <div class="pa-focus-bar">
          <div>
            <div class="pa-stock-head">
              <h2 class="pa-stock-name">${s.name}</h2>
              <span class="pa-code-pill">${s.code}</span>
              <span class="pa-tag-pill">${s.sector}</span>
              <span class="pa-tag-pill" style="color:var(--space-purple); border-color:var(--border-purple);">🛰️ 衛星營收曝險 ~${s.satExposure}%</span>
            </div>
            <p class="pa-sub" style="margin-top:6px;">${s.tag} ｜ 財報來源：${s.source}</p>
          </div>
          <div class="pa-controls">
            <select class="pa-select" data-pa-sector="${prefix}" aria-label="篩選衛星次族群">
              ${SECTORS.map((sec) => `<option value="${sec.id}" ${sec.id === state.sectorFilter ? 'selected' : ''}>${sec.label}</option>`).join('')}
            </select>
            <select class="pa-select" data-pa-stock="${prefix}" aria-label="切換分析標的">
              ${filtered.map((st) => `<option value="${st.code}" ${st.code === s.code ? 'selected' : ''}>${st.code} ${st.name} (毛利 ${st.grossMargin}%)</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="pa-kpi-grid">
          <div class="pa-kpi">
            <div class="pa-kpi-lbl">2025 全年營收</div>
            <div class="pa-kpi-val">${s.rev2025}</div>
            <div class="pa-kpi-sub">${s.prevNote.split('｜')[0]}</div>
          </div>
          <div class="pa-kpi">
            <div class="pa-kpi-lbl">2025 全年 EPS</div>
            <div class="pa-kpi-val ${s.eps2025 >= 0 ? 'up' : 'good'}">${s.epsLabel}</div>
            <div class="pa-kpi-sub">現金股利 ${s.currency}${s.divCash}</div>
          </div>
          <div class="pa-kpi">
            <div class="pa-kpi-lbl">毛利率 / ROE</div>
            <div class="pa-kpi-val cyan">${s.grossMargin.toFixed(1)}% / ${s.roe.toFixed(1)}%</div>
            <div class="pa-kpi-sub">參考 PE ${s.peDisplay || s.pe.toFixed(1) + 'x'}</div>
          </div>
          <div class="pa-kpi">
            <div class="pa-kpi-lbl">營業現金流 OCF ÷ 淨利</div>
            <div class="pa-kpi-val ${s.ocfToNetIncome >= 110 ? 'good' : 'up'}">${s.ocfToNetIncome}%</div>
            <div class="pa-kpi-sub">${s.ocfToNetIncome >= 110 ? '高含金量收現能力' : '資本投入／虧損調整期'}</div>
          </div>
          <div class="pa-kpi">
            <div class="pa-kpi-lbl">資本支出 CapEx 比重</div>
            <div class="pa-kpi-val">${s.capexRatio}%</div>
            <div class="pa-kpi-sub">${s.capexRatio >= 45 ? '重資產擴產／發射期' : '輕資產高週轉體質'}</div>
          </div>
          <div class="pa-kpi">
            <div class="pa-kpi-lbl">配息率 / 殖利率</div>
            <div class="pa-kpi-val ${s.yield >= 3 ? 'up' : ''}">${s.payout.toFixed(1)}% / ${s.yield.toFixed(2)}%</div>
            <div class="pa-kpi-sub">連續配息 ${s.passThrough.consecDivYears} 年</div>
          </div>
        </div>
      </div>
    `;
  }

  function bindFocusHeader(container) {
    container.querySelectorAll('[data-pa-sector]').forEach((sel) => {
      sel.addEventListener('change', () => {
        state.sectorFilter = sel.value;
        const list = state.sectorFilter === 'all' ? getData().STOCKS : getData().STOCKS.filter((s) => s.sector === state.sectorFilter);
        if (list.length && !list.some((s) => s.code === state.activeCode)) {
          state.activeCode = list[0].code;
        }
        renderPeerMatrixTab();
        renderDeepFundamentalTab();
      });
    });
    container.querySelectorAll('[data-pa-stock]').forEach((sel) => {
      sel.addEventListener('change', () => selectStock(sel.value));
    });
  }

  /* ==========================================================================
     TAB A: 同業比較矩陣（五力雷達 / 多檔累計報酬 / 估值四象限 / 同賽道排名表）
     ========================================================================== */
  function renderPeerMatrixTab() {
    const root = document.getElementById('peerMatrixContainer');
    if (!root) return;

    const { STOCKS, PRESET_COMBOS } = getData();
    const s = getStock(state.activeCode);

    root.innerHTML = `
      <div class="pa-wrap">
        ${buildFocusHeaderHtml('matrix')}

        <div class="pa-card">
          <div class="pa-eyebrow">PEER COMPARISON MATRIX · LEO &amp; SPACE POWER</div>
          <h3 class="pa-title">同業比較矩陣：五力雷達・多檔累計報酬・全產業估值四象限・同賽道排名表</h3>
          <p class="pa-sub">整合 2025 財報與現金流品質（OCF ÷ 淨利、CapEx、配息率）；點擊圖表圓點或表格任一列即可全站聯動切換標的。</p>

          <div class="pa-subtabs" role="tablist">
            <button type="button" class="pa-subtab ${state.matrixSubtab === 'radar' ? 'active' : ''}" data-msub="radar">🕸️ 次族群五力雷達 &amp; 同賽道排名表</button>
            <button type="button" class="pa-subtab ${state.matrixSubtab === 'returns' ? 'active' : ''}" data-msub="returns">📈 多檔累計報酬走勢</button>
            <button type="button" class="pa-subtab ${state.matrixSubtab === 'quadrant' ? 'active' : ''}" data-msub="quadrant">💠 全產業估值四象限</button>
          </div>

          <div id="leoSubRadar" style="display:${state.matrixSubtab === 'radar' ? 'block' : 'none'}"></div>
          <div id="leoSubReturns" style="display:${state.matrixSubtab === 'returns' ? 'block' : 'none'}"></div>
          <div id="leoSubQuadrant" style="display:${state.matrixSubtab === 'quadrant' ? 'block' : 'none'}"></div>
        </div>
      </div>
    `;

    bindFocusHeader(root);

    root.querySelectorAll('[data-msub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.matrixSubtab = btn.dataset.msub;
        renderPeerMatrixTab();
      });
    });

    if (state.matrixSubtab === 'radar') renderRadarSection(s);
    if (state.matrixSubtab === 'returns') renderReturnsSection(STOCKS, PRESET_COMBOS);
    if (state.matrixSubtab === 'quadrant') renderQuadrantSection(s);
  }

  function renderRadarSection(s) {
    const el = document.getElementById('leoSubRadar');
    if (!el) return;
    const peers = getData().STOCKS.filter((x) => x.sector === s.sector);
    const fMe = computeFiveForces(s);
    const avg = {
      yield: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).yield, 0) / peers.length),
      grossMargin: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).grossMargin, 0) / peers.length),
      roe: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).roe, 0) / peers.length),
      lowPe: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).lowPe, 0) / peers.length),
      payout: Math.round(peers.reduce((a, b) => a + computeFiveForces(b).payout, 0) / peers.length)
    };

    const axes = [
      { key: 'yield', label: '殖利率' },
      { key: 'grossMargin', label: '毛利率' },
      { key: 'roe', label: 'ROE' },
      { key: 'lowPe', label: '低本益比' },
      { key: 'payout', label: '配息穩定度' }
    ];

    const cx = 165, cy = 158, maxR = 102;
    const pt = (i, pct) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const r = (pct / 100) * maxR;
      return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r];
    };

    const rings = [25, 50, 75, 100]
      .map((p) => `<polygon points="${axes.map((_, i) => pt(i, p).map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="var(--border-card)" stroke-width="1" stroke-dasharray="${p === 100 ? '' : '3 3'}" />`)
      .join('');
    const spokes = axes
      .map((ax, i) => {
        const [x, y] = pt(i, 100);
        const [lx, ly] = pt(i, 123);
        return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--border-card)" stroke-width="1" />
                <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-main)">${ax.label}</text>`;
      })
      .join('');

    const avgPts = axes.map((ax, i) => pt(i, avg[ax.key]).map((n) => n.toFixed(1)).join(',')).join(' ');
    const mePts = axes.map((ax, i) => pt(i, fMe[ax.key]).map((n) => n.toFixed(1)).join(',')).join(' ');
    const meDots = axes
      .map((ax, i) => {
        const [x, y] = pt(i, fMe[ax.key]);
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#0284c7" stroke="#fff" stroke-width="1.5"><title>${ax.label}: ${fMe[ax.key]} 分</title></circle>`;
      })
      .join('');

    const ranked = peers.map((p) => ({ stock: p, f: computeFiveForces(p) })).sort((a, b) => b.f.composite - a.f.composite);
    const myRank = ranked.findIndex((r) => r.stock.code === s.code) + 1;
    const bestAx = axes.slice().sort((a, b) => fMe[b.key] - fMe[a.key])[0];
    const weakAx = axes.slice().sort((a, b) => fMe[a.key] - fMe[b.key])[0];

    el.innerHTML = `
      <div class="pa-radar-grid">
        <div class="pa-chart-box" style="text-align:center;">
          <div style="font-size:12.5px; font-weight:800; color:var(--text-heading); margin-bottom:6px;">${s.name} (${s.code}) vs「${s.sector}」平均</div>
          <svg viewBox="0 0 330 310" width="100%" style="max-width:320px;" role="img" aria-label="低軌衛星次族群五力雷達圖">
            ${rings}${spokes}
            <polygon points="${avgPts}" fill="rgba(148,163,184,0.22)" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3" />
            <polygon points="${mePts}" fill="rgba(2,132,199,0.25)" stroke="#0284c7" stroke-width="2.6" />
            ${meDots}
          </svg>
          <div style="display:flex; justify-content:center; gap:14px; font-size:11.5px; color:var(--text-muted);">
            <span><span class="pa-dot" style="background:#0284c7"></span> 焦點個股</span>
            <span><span class="pa-dot" style="background:#94a3b8"></span> 同賽道平均</span>
          </div>
        </div>

        <div>
          <div class="pa-dark-box">
            <h4>🎯 同賽道五力與現金流診斷：${s.name}（${s.sector} 第 ${myRank} / ${ranked.length} 名，綜合 ${fMe.composite} 分）</h4>
            <p>
              最強維度為 <strong>${bestAx.label} (${fMe[bestAx.key]} 分)</strong>，相對需留意 <strong>${weakAx.label} (${fMe[weakAx.key]} 分)</strong>。
              2025 毛利率 <strong>${s.grossMargin.toFixed(1)}%</strong>、ROE <strong>${s.roe.toFixed(1)}%</strong>、衛星營收曝險 <strong>~${s.satExposure}%</strong>，
              營業現金流 OCF ÷ 淨利為 <strong>${s.ocfToNetIncome}%</strong>、資本支出比重 <strong>${s.capexRatio}%</strong>。
            </p>
          </div>

          <div style="font-size:13px; font-weight:800; color:var(--text-heading); margin-bottom:8px;">同賽道綜合競爭力排名表（點擊切換標的）</div>
          <div class="pa-table-wrap">
            <table class="pa-table">
              <thead>
                <tr>
                  <th>名次</th><th>公司</th><th>五力分數</th><th>毛利率</th><th>ROE</th><th>殖利率</th><th>PE</th><th>OCF÷淨利</th><th>衛星曝險</th>
                </tr>
              </thead>
              <tbody>
                ${ranked.map((r, i) => `
                  <tr data-pick="${r.stock.code}" class="${r.stock.code === s.code ? 'is-active' : ''}">
                    <td><span class="pa-rank-badge ${i === 0 ? 'r1' : i === 1 ? 'r2' : i === 2 ? 'r3' : ''}">${i + 1}</span></td>
                    <td><strong>${r.stock.name}</strong> <span style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted);">${r.stock.code}</span></td>
                    <td><div class="pa-bar-wrap"><div class="pa-bar-track"><div class="pa-bar-fill" style="width:${r.f.composite}%"></div></div><strong>${r.f.composite}</strong></div></td>
                    <td style="font-family:var(--font-mono); font-weight:700;">${r.stock.grossMargin.toFixed(1)}%</td>
                    <td style="font-family:var(--font-mono);">${r.stock.roe.toFixed(1)}%</td>
                    <td style="font-family:var(--font-mono);">${r.stock.yield.toFixed(2)}%</td>
                    <td style="font-family:var(--font-mono);">${r.stock.peDisplay || r.stock.pe.toFixed(1) + 'x'}</td>
                    <td style="font-family:var(--font-mono); color:var(--space-cyan); font-weight:700;">${r.stock.ocfToNetIncome}%</td>
                    <td style="font-family:var(--font-mono); font-weight:800; color:var(--space-purple);">~${r.stock.satExposure}%</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-pick]').forEach((tr) => {
      tr.addEventListener('click', () => selectStock(tr.dataset.pick));
    });
  }

  function renderReturnsSection(STOCKS, PRESET_COMBOS) {
    const el = document.getElementById('leoSubReturns');
    if (!el) return;
    const months = getData().RETURN_MONTHS;
    const startIdx = Math.max(0, months.length - 1 - state.compareMonths);
    const labels = months.slice(startIdx);

    const series = state.compareCodes.map((code, idx) => {
      const st = getStock(code);
      const raw = st.returns12m.slice(startIdx);
      const base = raw[0] || 0;
      return { stock: st, color: COMPARE_COLORS[idx % COMPARE_COLORS.length], data: raw.map((v) => Number((v - base).toFixed(1))) };
    });

    const allVals = series.flatMap((x) => x.data);
    const minV = Math.min(-10, Math.floor(Math.min(...allVals) / 10) * 10 - 5);
    const maxV = Math.max(15, Math.ceil(Math.max(...allVals) / 10) * 10 + 5);

    const W = 820, H = 300, padL = 52, padR = 76, padT = 22, padB = 34;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const xOf = (i) => padL + (i / Math.max(1, labels.length - 1)) * plotW;
    const yOf = (v) => padT + ((maxV - v) / (maxV - minV || 1)) * plotH;

    const step = maxV - minV > 50 ? 20 : 10;
    let grid = '';
    for (let v = Math.ceil(minV / step) * step; v <= maxV; v += step) {
      const y = yOf(v);
      grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${v === 0 ? '#64748b' : 'var(--border-subtle)'}" stroke-width="${v === 0 ? '1.5' : '1'}" stroke-dasharray="${v === 0 ? '4 3' : ''}" />
               <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" font-family="monospace" fill="var(--text-muted)">${v > 0 ? '+' : ''}${v}%</text>`;
    }

    const xLabs = labels.map((lb, i) => (labels.length > 8 && i % 2 !== 0 && i !== labels.length - 1 ? '' : `<text x="${xOf(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" font-family="monospace" fill="var(--text-muted)">${lb}</text>`)).join('');
    const paths = series.map((ser) => {
      const d = ser.data.map((v, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');
      const last = ser.data[ser.data.length - 1];
      const lx = xOf(ser.data.length - 1), ly = yOf(last);
      return `<path d="${d}" fill="none" stroke="${ser.color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
              <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="4.5" fill="${ser.color}" stroke="#fff" stroke-width="1.5" />
              <text x="${(lx + 7).toFixed(1)}" y="${(ly + 4).toFixed(1)}" font-size="11" font-weight="800" font-family="monospace" fill="${ser.color}">${last >= 0 ? '+' : ''}${last.toFixed(1)}%</text>`;
    }).join('');

    el.innerHTML = `
      <div class="pa-row-flex">
        <span style="font-size:12px; font-weight:700; color:var(--text-muted);">一鍵預設組合：</span>
        ${PRESET_COMBOS.map((p) => `<button type="button" class="pa-chip" data-leo-preset="${p.id}">${p.label}</button>`).join('')}
      </div>
      <div class="pa-row-flex">
        <select id="leoAddCmpSel" class="pa-select">${STOCKS.map((st) => `<option value="${st.code}">${st.code} ${st.name} · ${st.sector}</option>`).join('')}</select>
        <button type="button" id="leoAddCmpBtn" class="pa-chip active">+ 加入比較 (最多 4 檔)</button>
        <div style="margin-left:auto; display:flex; gap:6px;">
          ${[3, 6, 12].map((m) => `<button type="button" class="pa-chip ${state.compareMonths === m ? 'active' : ''}" data-leo-months="${m}">近 ${m === 12 ? '1 年' : m + ' 個月'}</button>`).join('')}
        </div>
      </div>
      <div class="pa-row-flex">
        ${series.map((ser) => `<button type="button" class="pa-chip" data-leo-rm="${ser.stock.code}" title="點擊移除"><span class="pa-dot" style="background:${ser.color}"></span>${ser.stock.code} ${ser.stock.name}${series.length > 1 ? ' ✕' : ''}</button>`).join('')}
      </div>
      <div class="pa-chart-box">
        <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="多檔衛星概念股累計報酬走勢">${grid}${xLabs}${paths}</svg>
        <div style="font-size:11px; color:var(--text-muted); text-align:right;">基準日歸一化至 0%（近 ${state.compareMonths} 個月參考區間累計報酬走勢）</div>
      </div>
      <div class="pa-grid-4" style="margin-top:12px;">
        ${series.map((ser) => {
          const endR = ser.data[ser.data.length - 1];
          const maxR = Math.max(...ser.data);
          const minR = Math.min(...ser.data);
          return `<div class="pa-kpi" style="border-top:3px solid ${ser.color}; cursor:pointer;" data-pick-ret="${ser.stock.code}">
            <div class="pa-kpi-lbl">${ser.stock.code} ${ser.stock.name}</div>
            <div class="pa-kpi-val ${endR >= 0 ? 'up' : 'good'}">${endR >= 0 ? '+' : ''}${endR.toFixed(1)}%</div>
            <div class="pa-kpi-sub">高 ${maxR >= 0 ? '+' : ''}${maxR.toFixed(1)}% / 低 ${minR >= 0 ? '+' : ''}${minR.toFixed(1)}%</div>
          </div>`;
        }).join('')}
      </div>
    `;

    el.querySelectorAll('[data-leo-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        const p = PRESET_COMBOS.find((x) => x.id === b.dataset.leoPreset);
        if (p) { state.compareCodes = [...p.codes]; renderPeerMatrixTab(); }
      });
    });
    const addBtn = el.querySelector('#leoAddCmpBtn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const code = el.querySelector('#leoAddCmpSel').value;
        if (!code || state.compareCodes.includes(code)) return;
        if (state.compareCodes.length >= 4) state.compareCodes.shift();
        state.compareCodes.push(code);
        renderPeerMatrixTab();
      });
    }
    el.querySelectorAll('[data-leo-months]').forEach((b) => {
      b.addEventListener('click', () => { state.compareMonths = Number(b.dataset.leoMonths); renderPeerMatrixTab(); });
    });
    el.querySelectorAll('[data-leo-rm]').forEach((b) => {
      b.addEventListener('click', () => {
        if (state.compareCodes.length <= 1) return;
        state.compareCodes = state.compareCodes.filter((c) => c !== b.dataset.leoRm);
        renderPeerMatrixTab();
      });
    });
    el.querySelectorAll('[data-pick-ret]').forEach((card) => {
      card.addEventListener('click', () => selectStock(card.dataset.pickRet));
    });
  }

  function renderQuadrantSection(me) {
    const el = document.getElementById('leoSubQuadrant');
    if (!el) return;
    const { SECTORS, STOCKS } = getData();
    const yMap = {
      grossMargin: { label: '營業毛利率 (%)', max: 76, med: 22 },
      roe: { label: 'ROE 股東權益報酬率 (%)', max: 38, med: 10 },
      yield: { label: '預估殖利率 (%)', max: 7.2, med: 2.5 },
      satExposure: { label: '衛星營收曝險度 (%)', max: 105, med: 25 }
    };
    const ym = yMap[state.quadYAxis];
    const peMax = 44, peMed = 24;
    const W = 840, H = 370, padL = 56, padR = 26, padT = 26, padB = 42;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const xOf = (pe) => padL + ((Math.min(peMax, Math.max(10, pe)) - 10) / (peMax - 10)) * plotW;
    const yOf = (v) => padT + ((ym.max - Math.min(ym.max, Math.max(-5, v))) / (ym.max + 5)) * plotH;
    const mx = xOf(peMed), my = yOf(ym.med);
    const secCol = (sec) => SECTORS.find((x) => x.id === sec)?.color || '#0284c7';

    const pts = STOCKS.map((st) => {
      const cx = xOf(st.pe), cy = yOf(st[state.quadYAxis]);
      const isMe = st.code === me.code;
      const col = secCol(st.sector);
      return `<g data-qpick="${st.code}" style="cursor:pointer;">
        ${isMe ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="12" fill="rgba(225,29,72,0.18)" stroke="#e11d48" stroke-width="2" />` : ''}
        <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isMe ? 6.5 : 5.2}" fill="${isMe ? '#e11d48' : col}" stroke="#fff" stroke-width="1.5">
          <title>${st.code} ${st.name}｜PE ${st.peDisplay || st.pe + 'x'}｜${ym.label}: ${st[state.quadYAxis]}%</title>
        </circle>
        <text x="${(cx + 8).toFixed(1)}" y="${(cy + 3.5).toFixed(1)}" font-size="${isMe ? '11.5' : '10'}" font-weight="${isMe ? '900' : '600'}" fill="${isMe ? '#e11d48' : 'var(--text-main)'}">${st.name}</text>
      </g>`;
    }).join('');

    const myQuad = me.pe <= peMed && me[state.quadYAxis] >= ym.med
      ? '黃金價值區（低估值＋高表現）'
      : me.pe > peMed && me[state.quadYAxis] >= ym.med
      ? '成長溢價區（高壁壘高估值）'
      : me.pe <= peMed ? '低估修復觀察區' : '高估值題材／研發轉型區';

    el.innerHTML = `
      <div class="pa-row-flex">
        <span style="font-size:12.5px; font-weight:700; color:var(--text-muted);">切換 Y 軸指標：</span>
        ${Object.entries(yMap).map(([k, v]) => `<button type="button" class="pa-chip ${state.quadYAxis === k ? 'active' : ''}" data-qy="${k}">${v.label}</button>`).join('')}
      </div>
      <div class="pa-chart-box">
        <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="低軌衛星全產業估值四象限圖">
          <rect x="${padL}" y="${padT}" width="${mx - padL}" height="${my - padT}" fill="rgba(5,150,105,0.08)" />
          <rect x="${mx}" y="${padT}" width="${W - padR - mx}" height="${my - padT}" fill="rgba(2,132,199,0.06)" />
          <rect x="${padL}" y="${my}" width="${mx - padL}" height="${H - padB - my}" fill="rgba(217,119,6,0.07)" />
          <rect x="${mx}" y="${my}" width="${W - padR - mx}" height="${H - padB - my}" fill="rgba(225,29,72,0.06)" />
          <text x="${padL + 10}" y="${padT + 18}" font-size="11.5" font-weight="800" fill="#059669">★ 黃金價值區（低本益比＋高${ym.label.split(' ')[0]}）</text>
          <text x="${W - padR - 10}" y="${padT + 18}" text-anchor="end" font-size="11.5" font-weight="800" fill="#0284c7">高壁壘成長溢價區</text>
          <text x="${padL + 10}" y="${H - padB - 10}" font-size="11" font-weight="700" fill="#d97706">低估修復觀察區</text>
          <text x="${W - padR - 10}" y="${H - padB - 10}" text-anchor="end" font-size="11" font-weight="700" fill="#e11d48">研發投入／題材轉型區</text>
          <line x1="${mx.toFixed(1)}" y1="${padT}" x2="${mx.toFixed(1)}" y2="${H - padB}" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4" />
          <line x1="${padL}" y1="${my.toFixed(1)}" x2="${W - padR}" y2="${my.toFixed(1)}" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4" />
          <text x="${(mx + 4).toFixed(1)}" y="${H - padB + 15}" font-size="10.5" font-family="monospace" fill="var(--text-muted)">PE 中位 ${peMed}x</text>
          <text x="${padL - 6}" y="${(my + 4).toFixed(1)}" text-anchor="end" font-size="10.5" font-family="monospace" fill="var(--text-muted)">${ym.med}%</text>
          <text x="${padL + plotW / 2}" y="${H - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-secondary)">參考本益比 (PE，越往左越便宜；虧損／高成長股靠右呈現) ➔</text>
          <text x="15" y="${padT + plotH / 2}" transform="rotate(-90 15 ${padT + plotH / 2})" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-secondary)">${ym.label}</text>
          ${pts}
        </svg>
      </div>
      <div class="pa-grid-2" style="margin-top:12px;">
        <div class="pa-info-card" style="border-left:4px solid var(--safe-green);">
          <h4>焦點標的象限定位：${me.name} (${me.code})</h4>
          <p>位於 <strong>${myQuad}</strong>（PE ${me.peDisplay || me.pe.toFixed(1) + 'x'}，${ym.label} ${me[state.quadYAxis]}%）。</p>
        </div>
        <div class="pa-info-card" style="border-left:4px solid var(--space-cyan);">
          <h4>次族群圖例（點擊圖上圓點切換焦點股）</h4>
          <div style="display:flex; flex-wrap:wrap; gap:10px; font-size:12px; color:var(--text-secondary);">
            ${SECTORS.filter((x) => x.id !== 'all').map((x) => `<span><span class="pa-dot" style="background:${x.color}"></span> ${x.label}</span>`).join('')}
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-qy]').forEach((b) => {
      b.addEventListener('click', () => { state.quadYAxis = b.dataset.qy; renderPeerMatrixTab(); });
    });
    el.querySelectorAll('[data-qpick]').forEach((g) => {
      g.addEventListener('click', () => selectStock(g.dataset.qpick));
    });
  }

  /* ==========================================================================
     TAB B: 三大護城河・股價影響因子・EPS 組成・內外銷布局・轉嫁存貨填息
     ========================================================================== */
  function renderDeepFundamentalTab() {
    const root = document.getElementById('deepFundamentalContainer');
    if (!root) return;
    const { STOCKS, PRICE_DRIVERS } = getData();
    const s = getStock(state.activeCode);
    const eps = s.epsSplit;
    const reg = s.regionSplit;
    const pt = s.passThrough;

    // SVG Donut for Region Split
    const r = 56, circ = 2 * Math.PI * r;
    const seg1 = (reg.northAmerica / 100) * circ;
    const seg2 = (reg.europe / 100) * circ;
    const seg3 = (reg.taiwanAsia / 100) * circ;

    // 8 bellwether stocks for Pass-Through / DOI / Fill-Days & EPS Purity Benchmark
    const bellwetherCodes = ['3491', '2383', '2313', '6285', '2312', '2412', 'IRDM', 'FSLR'];
    const bellwethers = bellwetherCodes.map((c) => getStock(c));

    root.innerHTML = `
      <div class="pa-wrap">
        ${buildFocusHeaderHtml('deep')}

        <!-- 1. 三大護城河指標 -->
        <div class="pa-card">
          <div class="pa-eyebrow">THREE CORE MOAT INDICATORS</div>
          <h3 class="pa-title">🛡️ 三大護城河指標：${s.name} (${s.code})</h3>
          <p class="pa-sub">隨焦點標的同步切換，解析航太認證壁壘、客戶黏著度與技術護城河。</p>
          <div class="pa-grid-3" style="margin-top:12px;">
            ${s.moats.map((m, idx) => `
              <div class="pa-info-card" style="border-top:3px solid ${['#4338ca', '#0284c7', '#059669'][idx]};">
                <h4>0${idx + 1}. ${m.title}</h4>
                <p>${m.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 2. 六大股價變動影響因子 -->
        <div class="pa-card">
          <div class="pa-eyebrow">STOCK PRICE DRIVERS &amp; CATALYSTS</div>
          <h3 class="pa-title">⚡ 六大股價變動影響因子（發射・客戶・物理・監管・匯率・國防）</h3>
          <div class="pa-grid-3" style="margin-top:12px;">
            ${PRICE_DRIVERS.map((d) => `
              <div class="pa-info-card">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                  <h4>${d.icon} ${d.title}</h4>
                  <span class="pa-tag-pill">${d.horizon}</span>
                </div>
                <div style="font-size:11.5px; font-weight:700; color:var(--warn-gold);">影響板塊：${d.impact}</div>
                <p>${d.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- 3. EPS 組成與含金量對比 -->
        <div class="pa-card">
          <div class="pa-eyebrow">EPS COMPOSITION &amp; EARNINGS PURITY</div>
          <h3 class="pa-title">🧩 EPS 組成與含金量對比：衛星核心本業 vs 傳統業務 vs 匯兌／一次性業外</h3>
          <p class="pa-sub">避免被「衛星題材股」誤導——拆解每檔公司真正的 EPS 來源比例，區分高純度核心獲利與一次性業外／資產活化。</p>

          <div class="pa-grid-4" style="margin-top:12px;">
            <div class="pa-info-card" style="border-left:3px solid #4338ca;"><h4>① 衛星／太空核心營業</h4><p>來自低軌衛星酬載、地面天線、太陽能翼板或發射之高毛利本業。</p></div>
            <div class="pa-info-card" style="border-left:3px solid #0284c7;"><h4>② AI／網通／傳統本業</h4><p>既有 AI 伺服器、消費電子、網通代工或電信本業底盤獲利。</p></div>
            <div class="pa-info-card" style="border-left:3px solid #d97706;"><h4>③ 匯兌與衍生避險</h4><p>美元外銷或海外負債產生的匯兌損益，具波動性非永久獲利。</p></div>
            <div class="pa-info-card" style="border-left:3px solid #e11d48;"><h4>④ 一次性業外／資本公積</h4><p>處分廠房、轉投資評價或資產減損，評價本益比時必須剔除還原。</p></div>
          </div>

          <div class="pa-chart-box" style="margin-top:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
              <strong>${s.name} (${s.code}) 獲利結構拆解（2025 EPS：${s.epsLabel}）</strong>
              <span class="pa-tag-pill">衛星營收曝險約 ${s.satExposure}%</span>
            </div>
            <div class="eps-stack-bar" role="img" aria-label="EPS 組成堆疊比例圖">
              ${eps.satelliteCore > 0 ? `<div class="eps-seg" style="width:${eps.satelliteCore}%; background:#4338ca;" title="衛星／太空核心 ${eps.satelliteCore}%">衛星 ${eps.satelliteCore}%</div>` : ''}
              ${eps.legacyCore > 0 ? `<div class="eps-seg" style="width:${eps.legacyCore}%; background:#0284c7;" title="傳統／AI 本業 ${eps.legacyCore}%">本業 ${eps.legacyCore}%</div>` : ''}
              ${eps.fxOther > 0 ? `<div class="eps-seg" style="width:${eps.fxOther}%; background:#d97706;" title="匯兌避險 ${eps.fxOther}%">${eps.fxOther >= 8 ? '匯兌 ' + eps.fxOther + '%' : ''}</div>` : ''}
              ${eps.oneOff > 0 ? `<div class="eps-seg" style="width:${eps.oneOff}%; background:#e11d48;" title="一次性業外 ${eps.oneOff}%">${eps.oneOff >= 8 ? '業外 ' + eps.oneOff + '%' : ''}</div>` : ''}
            </div>
            <p style="margin:6px 0 0; font-size:12.5px; color:var(--text-secondary);">💡 <strong>含金量診斷：</strong>${eps.verdict}</p>
          </div>
        </div>

        <!-- 4. 內外銷與海外布局 -->
        <div class="pa-card">
          <div class="pa-eyebrow">DOMESTIC VS OVERSEAS REVENUE &amp; GEOPOLITICS</div>
          <h3 class="pa-title">🌍 內外銷與海外布局：${s.name} 區域營收結構與跨境風險</h3>
          <div class="pa-radar-grid" style="margin-top:12px;">
            <div class="pa-chart-box" style="text-align:center;">
              <svg viewBox="0 0 180 180" width="170" height="170" role="img" aria-label="區域營收占比圓餅圖">
                <circle cx="90" cy="90" r="${r}" fill="none" stroke="#4338ca" stroke-width="24" stroke-dasharray="${seg1.toFixed(1)} ${circ.toFixed(1)}" transform="rotate(-90 90 90)" />
                <circle cx="90" cy="90" r="${r}" fill="none" stroke="#0284c7" stroke-width="24" stroke-dasharray="${seg2.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-seg1).toFixed(1)}" transform="rotate(-90 90 90)" />
                <circle cx="90" cy="90" r="${r}" fill="none" stroke="#059669" stroke-width="24" stroke-dasharray="${seg3.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${(-(seg1 + seg2)).toFixed(1)}" transform="rotate(-90 90 90)" />
                <text x="90" y="86" text-anchor="middle" font-size="11" fill="var(--text-muted)">北美占比</text>
                <text x="90" y="106" text-anchor="middle" font-size="20" font-weight="900" font-family="monospace" fill="var(--text-heading)">${reg.northAmerica}%</text>
              </svg>
              <div style="display:flex; justify-content:center; gap:12px; font-size:11.5px; color:var(--text-secondary); margin-top:4px;">
                <span><span class="pa-dot" style="background:#4338ca"></span> 北美 ${reg.northAmerica}%</span>
                <span><span class="pa-dot" style="background:#0284c7"></span> 歐洲 ${reg.europe}%</span>
                <span><span class="pa-dot" style="background:#059669"></span> 台灣/亞洲 ${reg.taiwanAsia}%</span>
              </div>
            </div>

            <div>
              <div class="pa-dark-box">
                <h4>🌐 海外設廠與星座客戶布局摘要</h4>
                <p>${reg.summary}</p>
              </div>
              <div class="pa-grid-3">
                <div class="pa-info-card"><h4>💱 區域匯率風險</h4><p>${reg.fxRisk}</p></div>
                <div class="pa-info-card"><h4>🛂 關稅與 ITAR／去中化</h4><p>${reg.tariffRisk}</p></div>
                <div class="pa-info-card"><h4>📈 區域訂單動能</h4><p>${reg.demandNote}</p></div>
              </div>
            </div>
          </div>
        </div>

        <!-- 5. 轉嫁・存貨・填息 -->
        <div class="pa-card">
          <div class="pa-eyebrow">PASS-THROUGH · INVENTORY QUALITY (DOI) · DIVIDEND RECOVERY</div>
          <h3 class="pa-title">⚙️ 轉嫁・存貨・填息與現金流品質體檢</h3>
          <div class="pa-grid-3" style="margin-top:12px;">
            <div class="pa-info-card">
              <h4>🏷️ 成本轉嫁力與交期</h4>
              <p><strong>定價能力：</strong>${pt.pricingPower}</p>
              <p><strong>傳導機制：</strong>${pt.lag}</p>
            </div>
            <div class="pa-info-card">
              <h4>📦 存貨天數 (DOI) &amp; 收現品質</h4>
              <p><strong>DOI 存貨天數：</strong><code>${pt.doiDays} 天</code> ｜ <strong>DSO 收款：</strong><code>${pt.dsoDays} 天</code> ｜ <strong>OCF÷淨利：</strong><code>${s.ocfToNetIncome}%</code></p>
              <p>${pt.inventoryVerdict}</p>
            </div>
            <div class="pa-info-card">
              <h4>💰 配息率・平均填息天數</h4>
              <p><strong>2025 配息率：</strong><code>${s.payout.toFixed(1)}%</code> ｜ <strong>連續配息：</strong><code>${pt.consecDivYears} 年</code></p>
              <p><strong>參考平均填息天數：</strong><code>${pt.fillDays > 0 ? pt.fillDays + ' 個交易日' : '無配息（成長／轉型股）'}</code></p>
            </div>
          </div>

          <div style="font-size:13px; font-weight:800; color:var(--text-heading); margin:16px 0 8px;">指標衛星概念股「轉嫁・存貨・填息・現金流」橫向對照表（點擊切換標的）</div>
          <div class="pa-table-wrap">
            <table class="pa-table">
              <thead>
                <tr>
                  <th>公司</th><th>2025 EPS</th><th>毛利率</th><th>衛星獲利純度</th><th>OCF÷淨利</th><th>CapEx</th><th>DOI 存貨天數</th><th>配息率</th><th>參考填息天數</th>
                </tr>
              </thead>
              <tbody>
                ${bellwethers.map((b) => `
                  <tr data-pick-bw="${b.code}" class="${b.code === s.code ? 'is-active' : ''}">
                    <td><strong>${b.name}</strong> <span style="font-family:var(--font-mono); font-size:11px; color:var(--text-muted);">${b.code}</span></td>
                    <td style="font-family:var(--font-mono); font-weight:800;">${b.epsLabel}</td>
                    <td style="font-family:var(--font-mono);">${b.grossMargin.toFixed(1)}%</td>
                    <td style="font-family:var(--font-mono); color:var(--space-purple); font-weight:700;">${b.epsSplit.satelliteCore}%</td>
                    <td style="font-family:var(--font-mono); color:var(--space-cyan); font-weight:700;">${b.ocfToNetIncome}%</td>
                    <td style="font-family:var(--font-mono);">${b.capexRatio}%</td>
                    <td style="font-family:var(--font-mono);">${b.passThrough.doiDays} 天</td>
                    <td style="font-family:var(--font-mono);">${b.payout.toFixed(1)}%</td>
                    <td style="font-family:var(--font-mono);">${b.passThrough.fillDays > 0 ? b.passThrough.fillDays + ' 天' : '不配息'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    bindFocusHeader(root);
    root.querySelectorAll('[data-pick-bw]').forEach((tr) => {
      tr.addEventListener('click', () => selectStock(tr.dataset.pickBw));
    });
  }

  /* ==========================================================================
     TAB C: 學術論文參考與一鍵文獻檢索入口
     ========================================================================== */
  function renderAcademicTab() {
    const root = document.getElementById('academicContainer');
    if (!root) return;
    const { ACADEMIC_PAPERS } = getData();

    root.innerHTML = `
      <div class="pa-wrap">
        <div class="pa-card">
          <div class="pa-eyebrow">ACADEMIC RESEARCH &amp; EMPIRICAL LITERATURE PORTAL</div>
          <h3 class="pa-title">🎓 低軌衛星 × 太空發電 × 供應鏈金融 學術論文檢索中心</h3>
          <p class="pa-sub">整合航太工程、軌道熱物理、通訊延遲與財務會計經典同儕審查論文；支援輸入關鍵字一鍵串聯 Google Scholar、Web of Science 與大學圖書館 Primo。</p>

          <div class="acad-search-bar">
            <input type="search" id="leoAcadInput" class="acad-input" value="low earth orbit satellite space-based solar power thermal radiator" placeholder="輸入英文或中文論文關鍵字（如 Kessler syndrome / Starlink ISL / SBSP）…" />
            <button type="button" class="acad-btn scholar" data-acad-eng="scholar">🔎 Google Scholar 檢索</button>
            <button type="button" class="acad-btn wos" data-acad-eng="wos">📚 Web of Science (WoS)</button>
            <button type="button" class="acad-btn primo" data-acad-eng="primo">🏛️ 臺中科大圖書館 Primo</button>
          </div>
        </div>

        <div class="pa-grid-2">
          ${ACADEMIC_PAPERS.map((p, idx) => `
            <article class="pa-card" style="padding:16px 18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
                <span class="pa-tag-pill" style="background:rgba(109,40,217,0.12); color:var(--space-purple); border-color:var(--border-purple);">0${idx + 1}. ${p.category}</span>
              </div>
              <div style="font-family:var(--font-mono); font-size:11.5px; font-weight:700; color:var(--space-cyan); line-height:1.45;">${p.cite}</div>
              <p style="margin:8px 0 12px; font-size:12.6px; line-height:1.6; color:var(--text-secondary);">${p.finding}</p>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                <a class="pa-chip" target="_blank" rel="noopener noreferrer" href="https://scholar.google.com/scholar?q=${encodeURIComponent(p.query)}">🔎 Scholar 查原文 ↗</a>
                <a class="pa-chip" target="_blank" rel="noopener noreferrer" href="https://www.webofscience.com/wos/woscc/basic-search?query=${encodeURIComponent(p.query)}">📚 WoS 檢索 ↗</a>
                <a class="pa-chip" target="_blank" rel="noopener noreferrer" href="https://nutc.primo.exlibrisgroup.com/discovery/search?query=any,contains,${encodeURIComponent(p.query)}&tab=Everything&search_scope=MyInst_and_CI&vid=886NUTC_INST:886NUTC_INST">🏛️ Primo 館藏 ↗</a>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-acad-eng]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = (document.getElementById('leoAcadInput')?.value || '').trim() || 'low earth orbit satellite';
        const eng = btn.dataset.acadEng;
        let url = '';
        if (eng === 'scholar') url = `https://scholar.google.com/scholar?q=${encodeURIComponent(q)}`;
        else if (eng === 'wos') url = `https://www.webofscience.com/wos/woscc/basic-search?query=${encodeURIComponent(q)}`;
        else url = `https://nutc.primo.exlibrisgroup.com/discovery/search?query=any,contains,${encodeURIComponent(q)}&tab=Everything&search_scope=MyInst_and_CI&vid=886NUTC_INST:886NUTC_INST`;
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!window.LEO_ANALYTICS_DATA) return;
    renderPeerMatrixTab();
    renderDeepFundamentalTab();
    renderAcademicTab();
  });
})();
