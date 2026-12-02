/**
 * 全球低軌衛星上下游產業鏈 × 馬斯克太空發電戰情觀測站主控制器 (v3 機構級完整版)
 * 功能整合：
 * - CelesTrak 公開星曆即時在軌衛星數同步 (Starlink / OneWeb)
 * - 互動式專有名詞小辭典 (滑鼠懸停即解釋 + 完整辭典視窗)
 * - 五大競爭星座對照 + LEO/MEO/GEO 軌道與訊號路徑技術圖解
 * - 風險與反方觀點 + 已發生/預期里程碑時間軸
 * - 台灣在地脈絡 (TASA B5G / 中華電信多軌 / Starlink 法規 / 國防韌性)
 * - 多維度概念股篩選（代號/市場/主軸/毛利率區間）與衛星營收曝險度
 */

const CELESTRAK_CACHE_KEY = 'celestrak_leo_counts_v1';
const CELESTRAK_TTL_MS = 6 * 60 * 60 * 1000; // 6 小時快取，友善存取 CelesTrak

window.LIVE_ORBIT_COUNTS = {
  starlink: null,
  oneweb: null,
  updatedAt: null,
  source: '預設估算'
};

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initTabNavigation();
  initGlossarySystem();

  renderKpis();
  renderPanoramaSection();
  initVisualizer();
  renderTierCards();
  renderConstellationsSection();
  renderStarmindSection();
  initTcoCalculator();
  renderTaiwanContextSection();
  renderStocksSection();
  renderFinancialsSection();

  // 自動嘗試從 CelesTrak 同步最新在軌衛星數（優先讀取 6 小時快取）
  syncCelesTrakLive(false);

  const syncBtn = document.getElementById('syncCelesTrakBtn');
  if (syncBtn) {
    syncBtn.addEventListener('click', () => syncCelesTrakLive(true));
  }
});

/* ============================================================================
   0. 工具函式：專有名詞自動標記（僅套用於純文字敘述，安全無 XSS／標籤破壞）
   ============================================================================ */
function highlightGlossary(text) {
  if (!text || !window.EXTENDED_SPACE_DATA?.glossary) return text || '';
  const terms = Object.keys(window.EXTENDED_SPACE_DATA.glossary).sort((a, b) => b.length - a.length);
  // 避免重複取代已存在的 HTML 標籤內容：先依標籤切分，僅處理標籤外文字
  const parts = String(text).split(/(<[^>]+>)/g);
  const patternStr = terms.map(t => {
    const esc = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return /^[A-Za-z0-9]/.test(t) ? `(?<![A-Za-z0-9])${esc}(?![A-Za-z0-9])` : esc;
  }).join('|');
  const regex = new RegExp(`(${patternStr})`, 'g');
  return parts.map(part => {
    if (part.startsWith('<') && part.endsWith('>')) return part;
    return part.replace(regex, (match) => `<span class="glossary-term" data-term="${match}">${match}</span>`);
  }).join('');
}

/* ============================================================================
   1. 名詞小辭典系統 (Hover Tooltip + Quick Bar + Modal)
   ============================================================================ */
function initGlossarySystem() {
  const glossary = window.EXTENDED_SPACE_DATA?.glossary;
  if (!glossary) return;

  // 1-A. 渲染頂部快捷辭典列
  const quickBar = document.getElementById('glossaryQuickBar');
  if (quickBar) {
    const pills = Object.keys(glossary).map(term =>
      `<span class="glossary-pill glossary-term" data-term="${term}">${term}</span>`
    ).join('');
    quickBar.innerHTML = `
      <span style="font-weight:800; color:var(--text-main); display:inline-flex; align-items:center; gap:5px;">
        📖 航太名詞小辭典（滑鼠移過即看解釋）：
      </span>
      ${pills}
    `;
  }

  // 1-B. 填入完整辭典 Modal
  const modalContent = document.getElementById('glossaryModalContent');
  if (modalContent) {
    modalContent.innerHTML = Object.entries(glossary).map(([term, info]) => `
      <div class="glossary-item-card">
        <div style="font-size:13.5px; font-weight:900; color:var(--space-indigo); margin-bottom:2px;">${term}</div>
        <div style="font-size:11px; font-weight:700; color:var(--text-main); margin-bottom:5px;">${info.full}</div>
        <div style="font-size:11.5px; color:var(--text-secondary); line-height:1.55;">${info.desc}</div>
      </div>
    `).join('');
  }

  // Modal 開關
  const overlay = document.getElementById('glossaryModalOverlay');
  const openBtn = document.getElementById('glossaryModalBtn');
  const closeBtn = document.getElementById('closeGlossaryModal');
  if (openBtn && overlay) {
    openBtn.addEventListener('click', () => overlay.classList.add('open'));
  }
  if (closeBtn && overlay) {
    closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
  }
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  }

  // 1-C. 全站委派事件處理 Hover / Click 浮動 Tooltip
  const tooltip = document.getElementById('globalGlossaryTooltip');
  if (!tooltip) return;

  function showTooltip(targetEl) {
    const term = targetEl.getAttribute('data-term');
    const info = glossary[term];
    if (!info) return;

    tooltip.innerHTML = `
      <div class="glossary-tooltip-title">📖 ${term} — ${info.full}</div>
      <div>${info.desc}</div>
    `;
    tooltip.classList.add('visible');
    tooltip.setAttribute('aria-hidden', 'false');

    const rect = targetEl.getBoundingClientRect();
    const ttRect = tooltip.getBoundingClientRect();
    let top = rect.bottom + 8;
    let left = rect.left;

    if (left + ttRect.width > window.innerWidth - 16) {
      left = window.innerWidth - ttRect.width - 16;
    }
    if (left < 12) left = 12;
    if (top + ttRect.height > window.innerHeight - 16) {
      top = Math.max(12, rect.top - ttRect.height - 8);
    }

    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
  }

  function hideTooltip() {
    tooltip.classList.remove('visible');
    tooltip.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('mouseover', (e) => {
    const el = e.target.closest('.glossary-term');
    if (el) showTooltip(el);
  });
  document.addEventListener('mouseout', (e) => {
    const el = e.target.closest('.glossary-term');
    if (el) hideTooltip();
  });
  document.addEventListener('click', (e) => {
    const el = e.target.closest('.glossary-term');
    if (el) showTooltip(el);
    else hideTooltip();
  });
}

/* ============================================================================
   2. CelesTrak 公開星曆即時在軌衛星數同步
   ============================================================================ */
async function syncCelesTrakLive(forceRefresh = false) {
  const btnText = document.getElementById('celestrakBtnText');
  try {
    if (!forceRefresh) {
      const cachedRaw = localStorage.getItem(CELESTRAK_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (Date.now() - cached.timestamp < CELESTRAK_TTL_MS && cached.starlink > 0) {
          applyLiveOrbitCounts(cached.starlink, cached.oneweb, cached.updatedAt, 'CelesTrak 快取');
          return;
        }
      }
    }

    if (btnText) btnText.textContent = '同步中...';

    const fetchGroupCount = async (group) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 9000);
      try {
        const resp = await fetch(
          `https://celestrak.org/NORAD/elements/gp.php?GROUP=${group}&FORMAT=csv`,
          { signal: controller.signal }
        );
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const text = await resp.text();
        const lines = text.trim().split(/\r?\n/);
        return Math.max(0, lines.length - 1); // 扣除 CSV 表頭列
      } finally {
        clearTimeout(timer);
      }
    };

    const [starlinkCount, onewebCount] = await Promise.all([
      fetchGroupCount('starlink'),
      fetchGroupCount('oneweb')
    ]);

    const nowStr = new Date().toLocaleString('zh-TW', { hour12: false, month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
    localStorage.setItem(CELESTRAK_CACHE_KEY, JSON.stringify({
      starlink: starlinkCount,
      oneweb: onewebCount,
      updatedAt: nowStr,
      timestamp: Date.now()
    }));

    applyLiveOrbitCounts(starlinkCount, onewebCount, nowStr, 'CelesTrak 即時');
    if (btnText) btnText.textContent = `已同步 (${nowStr})`;
  } catch (err) {
    console.warn('CelesTrak sync fallback:', err);
    if (btnText) btnText.textContent = '同步 CelesTrak';
    const kpiSub = document.querySelector('#kpi_starlink_live .kpi-sub');
    if (kpiSub) kpiSub.textContent = '全球市佔第一（離線估算值，可點上方手動重試同步）';
  }
}

function applyLiveOrbitCounts(starlinkCount, onewebCount, updatedAt, sourceLabel) {
  window.LIVE_ORBIT_COUNTS = { starlink: starlinkCount, oneweb: onewebCount, updatedAt, source: sourceLabel };

  // 更新頂部 KPI 卡片
  const kpiVal = document.querySelector('#kpi_starlink_live .kpi-val');
  const kpiSub = document.querySelector('#kpi_starlink_live .kpi-sub');
  if (kpiVal && starlinkCount) {
    kpiVal.textContent = `${starlinkCount.toLocaleString()} 顆`;
  }
  if (kpiSub && updatedAt) {
    kpiSub.innerHTML = `<span style="color:#059669; font-weight:700;">● ${sourceLabel}</span>（${updatedAt} 更新 · OneWeb ${onewebCount?.toLocaleString() || '630+'} 顆）`;
  }

  // 更新競爭星座對照表中的即時在軌欄位
  const slCell = document.getElementById('live-orbit-starlink');
  const owCell = document.getElementById('live-orbit-oneweb');
  if (slCell && starlinkCount) {
    slCell.innerHTML = `<strong style="color:#059669;">${starlinkCount.toLocaleString()} 顆</strong> <span style="font-size:10px; color:var(--text-muted);">(CelesTrak 即時)</span>`;
  }
  if (owCell && onewebCount) {
    owCell.innerHTML = `<strong style="color:#059669;">${onewebCount.toLocaleString()} 顆</strong> <span style="font-size:10px; color:var(--text-muted);">(CelesTrak 即時)</span>`;
  }
}

/* ============================================================================
   3. 主題切換與分頁導航
   ============================================================================ */
function initThemeToggle() {
  const currentTheme = localStorage.getItem('space_theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeButton(currentTheme);

  const toggleBtn = document.getElementById('themeToggleBtn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', activeTheme);
      localStorage.setItem('space_theme', activeTheme);
      updateThemeButton(activeTheme);

      if (window.SatelliteVisualizer) new window.SatelliteVisualizer('satelliteVisualizerContainer');
      renderConstellationsSection();
    });
  }
}

function updateThemeButton(theme) {
  const toggleBtn = document.getElementById('themeToggleBtn');
  if (!toggleBtn) return;
  if (theme === 'dark') {
    toggleBtn.innerHTML = '<span class="theme-icon">🌙</span><span class="theme-text">深色模式</span>';
  } else {
    toggleBtn.innerHTML = '<span class="theme-icon">☀️</span><span class="theme-text">淺色模式</span>';
  }
}

function initTabNavigation() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetTab);
      if (targetPane) targetPane.classList.add('active');

      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

function renderKpis() {
  const container = document.getElementById('kpiTickerContainer');
  const kpis = window.SATELLITE_DATA?.kpis;
  if (!container || !kpis) return;

  container.innerHTML = kpis.map(k => `
    <div class="kpi-ticker-card" id="${k.id || ''}">
      <div class="kpi-label">${highlightGlossary(k.label)}</div>
      <div class="kpi-val" style="color:${k.color};">${k.val}</div>
      <div class="kpi-sub">${highlightGlossary(k.sub)}</div>
    </div>
  `).join('');
}

/* ============================================================================
   4. 分頁一：全景架構圖 ＋ 互動拓撲 ＋ 補齊後的三大層級賽道目錄
   ============================================================================ */
function renderPanoramaSection() {
  const container = document.getElementById('panoramaDiagramContainer');
  if (!container) return;

  container.innerHTML = `
    <div class="sat-topo-section" style="margin-bottom:24px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
        <div>
          <div class="live-pill" style="display:inline-flex; margin-bottom:6px;">
            <span class="live-dot"></span>
            <span>一圖看懂上中下游 · 雙主軸完整脈絡</span>
          </div>
          <h2 style="font-size:20px; font-weight:900; color:var(--text-main);">
            🗺️ 全球低軌衛星 (LEO) × 馬斯克太空發電上中下游產業鏈全景圖
          </h2>
          <p style="font-size:12px; color:var(--text-secondary); margin-top:3px;">
            清晰拆解<strong>上游關鍵材料、推進/ADCS、抗輻射晶片與太空太陽能</strong> ➔ <strong>中游火箭發射、衛星整機、測試保險與真空散熱</strong> ➔ <strong>下游用戶晶片、地面終端與軌道 AI</strong>！
          </p>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <a href="images/leo_space_power_chain.svg" target="_blank" rel="noopener" class="tco-mode-btn active" style="text-decoration:none; display:inline-flex; align-items:center; gap:6px;">
            🔍 新分頁放大檢視原圖
          </a>
        </div>
      </div>

      <div style="border:1px solid var(--border-subtle); border-radius:12px; overflow-x:auto; background:#f8fafc; box-shadow:var(--card-shadow); margin-bottom:18px;">
        <img src="images/leo_space_power_chain.svg" alt="全球低軌衛星與馬斯克太空發電上中下游產業鏈全景圖" style="width:100%; min-width:960px; height:auto; display:block;" loading="eager" />
      </div>

      <div class="arch-table-wrapper" style="border:1px solid var(--border-subtle); border-radius:10px; overflow:hidden;">
        <table class="arch-spec-table">
          <thead>
            <tr>
              <th style="width:185px;">產業主軸</th>
              <th style="color:#5b21b6;">🧬 1. 上游（材料 / 元件 / 推進 / 晶片）</th>
              <th style="color:#0369a1;">⚡ 2. 中游（整合 / 發射 / 測試保險 / 散熱）</th>
              <th style="color:#047857;">☁️ 3. 下游（終端晶片 / 設備 / 多軌營運）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="fin-badge-purple" style="background:#fef3c7; color:#b45309; border-color:#fcd34d;">☀️ 主軸 A：太空發電與散熱鏈</span></td>
              <td style="white-space:normal; line-height:1.55;">
                <strong>太空太陽能/鈣鈦礦</strong>：中美晶(5483)、元晶(6443)、盟立(2464)、茂迪(6244)<br>
                <strong>晶片均熱與航太閥件</strong>：健策(3653)、公準(3178)<br>
                <strong>抗輻射 FPGA / 霍爾推進器</strong>：AMD Xilinx、Microchip、SpaceX 氬氣推進
              </td>
              <td style="white-space:normal; line-height:1.55;">
                <strong>展開式太空太陽能翼</strong>：Rocket Lab (RKLB)、Redwire (RDW)、First Solar (FSLR)<br>
                <strong>軌道真空熱輻射冷卻</strong>：奇鋐(3017)、雙鴻(3324)<br>
                <strong>重型火箭發射</strong>：SpaceX Starship 星艦
              </td>
              <td style="white-space:normal; line-height:1.55;">
                <strong>Starmind 太空 AI 資料中心（遠景）</strong><br>
                運用大氣層外 ${highlightGlossary('AM0')} 恆星太陽能，但須克服真空輻射面積、${highlightGlossary('SEU')} 與 5 年強制折舊等物理考驗
              </td>
            </tr>
            <tr>
              <td><span class="fin-badge-cyan">📡 主軸 B：低軌衛星通訊鏈</span></td>
              <td style="white-space:normal; line-height:1.55;">
                <strong>毫米波高頻元件</strong>：昇達科(3491)、新復興(4909)<br>
                <strong>太空級 HDI / CCL</strong>：華通(2313)、台光電(2383)、耀華(2367)<br>
                <strong>星間雷射 ${highlightGlossary('ISL')} / 射頻 PA</strong>：萊德光電-KY(7717)、聯鈞(3450)、穩懋(3105)<br>
                <strong>姿態控制 ${highlightGlossary('ADCS')}</strong>：Rocket Lab (Sinclair)、Terma、Honeywell
              </td>
              <td style="white-space:normal; line-height:1.55;">
                <strong>衛星整機與發射</strong>：Starlink V3、Kuiper、OneWeb、Telesat<br>
                <strong>測試驗證與航太保險</strong>：耀登(3138)、宜特(3289)、AXA XL、Munich Re<br>
                <strong>地面閘道基地台</strong>：台揚(2314)、兆赫(2485)、百一(6152)
              </td>
              <td style="white-space:normal; line-height:1.55;">
                <strong>用戶終端晶片</strong>：意法半導體 (STM)、聯發科 (2454 ${highlightGlossary('NTN')})<br>
                <strong>接收器 Dishy 與線纜</strong>：啟碁(6285)、萬泰科(6190)、金寶(2312)<br>
                <strong>全球通訊與遙測營運</strong>：ASTS、Iridium (IRDM)、Planet Labs (PL)、Viasat、EchoStar、中華電信
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function initVisualizer() {
  if (window.SatelliteVisualizer) {
    new window.SatelliteVisualizer('satelliteVisualizerContainer');
  }
}

function renderTierCards() {
  const container = document.getElementById('satelliteTierCardsContainer');
  const data = window.SATELLITE_DATA;
  if (!container || !data) return;

  let html = `
    <div style="margin: 30px 0 16px 0; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
      <h3 style="font-size:17px; font-weight:800; color:var(--text-main); display:flex; align-items:center; gap:8px;">
        <span>📑</span> 低軌衛星完整三大層級賽道目錄（已補齊推進、ADCS、抗輻射FPGA、用戶晶片與測試保險）
      </h3>
      <span style="font-size:11.5px; color:var(--text-muted);">全鏈 15 大關鍵技術賽道深度拆解</span>
    </div>
    <div style="display:flex; flex-direction:column; gap:20px;">
  `;

  data.tiers.forEach(tier => {
    html += `
      <div style="background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:10px; padding:20px; border-top:3px solid ${tier.color}; box-shadow:var(--card-shadow);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
          <div>
            <h4 style="font-size:17px; font-weight:900; color:var(--text-main);">${tier.nameZh}</h4>
            <div style="font-size:11px; color:var(--text-muted); font-family:var(--font-mono);">${tier.nameEn}</div>
          </div>
          <span style="font-size:11px; padding:3px 10px; border-radius:12px; background:${tier.accent}; color:${tier.color}; font-weight:bold; border:1px solid ${tier.color}44;">
            ${tier.sectors.length} 個關鍵技術領域
          </span>
        </div>
        <p style="font-size:12px; color:var(--text-secondary); margin-bottom:16px; background:var(--bg-card-sub); padding:10px 14px; border-radius:6px; border-left:3px solid ${tier.color};">
          ${highlightGlossary(tier.description)}
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(340px, 1fr)); gap:14px;">
          ${tier.sectors.map(sec => `
            <div style="background:var(--bg-card-sub); border:1px solid var(--border-subtle); border-radius:8px; padding:14px;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:6px; margin-bottom:8px;">
                <strong style="color:var(--text-main); font-size:13.5px;">${highlightGlossary(sec.titleZh)}</strong>
                <span style="font-size:10px; padding:2px 6px; border-radius:4px; background:rgba(67,56,202,0.1); color:var(--space-indigo); font-weight:bold; white-space:nowrap;">
                  ${sec.status}
                </span>
              </div>
              <p style="font-size:11.5px; color:var(--text-secondary); margin-bottom:12px; line-height:1.55;">${highlightGlossary(sec.description)}</p>
              
              <div style="border-top:1px dashed var(--border-subtle); padding-top:8px;">
                <div style="font-size:10.5px; color:var(--text-muted); font-weight:bold; margin-bottom:6px;">🎯 核心代表廠商與毛利率：</div>
                ${sec.keyPlayers.map(p => `
                  <div style="background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:6px; padding:7px 10px; margin-bottom:5px; font-size:11.5px;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                      <strong style="color:var(--text-main);">${p.name}</strong>
                      <span style="color:#0284c7; font-family:var(--font-mono); font-weight:bold;">${p.margin || ''}</span>
                    </div>
                    <div style="font-size:11px; color:var(--text-muted); margin-top:2px;">${highlightGlossary(p.role)}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  });

  html += `</div>`;
  container.innerHTML = html;
}

/* ============================================================================
   5. 分頁二：全球五大競爭星座對照 × LEO/MEO/GEO 與訊號路徑技術圖解
   ============================================================================ */
function renderConstellationsSection() {
  const container = document.getElementById('constellationsContainer');
  const ext = window.EXTENDED_SPACE_DATA;
  if (!container || !ext) return;

  const badgeMap = { green: 'fin-badge-green', cyan: 'fin-badge-cyan', purple: 'fin-badge-purple' };

  container.innerHTML = `
    <!-- 五大全球低軌星座對照表 -->
    <div class="arch-table-card" style="margin-bottom:26px;">
      <div class="arch-table-header">
        <div>
          <h2 style="font-size:18px; font-weight:900; color:var(--text-main); display:flex; align-items:center; gap:8px;">
            <span>🛰️</span> 全球五大低軌衛星競爭星座橫向比較表（Multi-Constellation Matrix）
          </h2>
          <p style="font-size:12px; color:var(--text-muted); margin-top:2px;">
            不只看 SpaceX！一次掌握 Amazon Kuiper、Eutelsat OneWeb、中國千帆/國網與加拿大 Telesat Lightspeed 的軌道規格與台廠受惠名單
          </p>
        </div>
        <span class="fin-badge-cyan">CelesTrak 星曆連動</span>
      </div>
      <div class="arch-table-wrapper">
        <table class="arch-spec-table">
          <thead>
            <tr>
              <th>星座名稱 / 營運商</th>
              <th>規劃衛星總數</th>
              <th>目前在軌 / 部署狀態</th>
              <th>軌道高度 (km)</th>
              <th>主要通訊頻段</th>
              <th>主力發射載具</th>
              <th>對應台廠供應商</th>
            </tr>
          </thead>
          <tbody>
            ${ext.constellations.map(c => {
              const liveCellId = c.celestrakKey ? `id="live-orbit-${c.celestrakKey}"` : '';
              let liveText = c.inOrbitFallback;
              if (c.celestrakKey === 'starlink' && window.LIVE_ORBIT_COUNTS.starlink) {
                liveText = `<strong style="color:#059669;">${window.LIVE_ORBIT_COUNTS.starlink.toLocaleString()} 顆</strong> <span style="font-size:10px; color:var(--text-muted);">(CelesTrak 即時)</span>`;
              } else if (c.celestrakKey === 'oneweb' && window.LIVE_ORBIT_COUNTS.oneweb) {
                liveText = `<strong style="color:#059669;">${window.LIVE_ORBIT_COUNTS.oneweb.toLocaleString()} 顆</strong> <span style="font-size:10px; color:var(--text-muted);">(CelesTrak 即時)</span>`;
              }
              return `
                <tr>
                  <td>
                    <strong style="color:var(--text-main); font-size:13px;">${c.name}</strong>
                    <div style="font-size:11px; color:var(--text-muted);">${c.operator}</div>
                  </td>
                  <td style="font-family:var(--font-mono); font-weight:700; white-space:normal; max-width:170px;">${c.plannedSats}</td>
                  <td style="white-space:normal; max-width:200px;">
                    <div ${liveCellId}>${liveText}</div>
                    <div style="margin-top:4px;"><span class="${badgeMap[c.statusBadge] || 'fin-badge-cyan'}">${c.status}</span></div>
                  </td>
                  <td style="font-family:var(--font-mono); color:#0284c7; font-weight:700; white-space:normal; max-width:140px;">${c.altitude}</td>
                  <td style="white-space:normal; max-width:150px;">${highlightGlossary(c.bands)}</td>
                  <td style="font-size:11.5px; color:var(--text-secondary); white-space:normal; max-width:170px;">${c.launchVehicles}</td>
                  <td style="font-size:11.5px; color:var(--text-main); font-weight:600; white-space:normal; max-width:240px; line-height:1.5;">${c.twSuppliers}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- 技術原理圖解一：LEO / MEO / GEO 軌道高度與延遲比較 -->
    <div class="tech-diagram-card">
      <div style="margin-bottom:14px;">
        <div class="live-pill" style="display:inline-flex; margin-bottom:6px;">
          <span class="live-dot"></span>
          <span>技術原理圖解一 · 軌道高度與延遲物理學</span>
        </div>
        <h3 style="font-size:17px; font-weight:900; color:var(--text-main);">
          📐 LEO / MEO / GEO 軌道高度、往返延遲 (RTT) 與代表星座比較圖
        </h3>
        <p style="font-size:12px; color:var(--text-secondary); margin-top:3px;">
          軌道越低，訊號傳輸距離越短（延遲可壓至 20~40ms 媲美地面光纖），但單顆衛星覆蓋面積小且高速移動，因此必須部署數千顆低軌衛星並靠 ${highlightGlossary('相控陣列')} 天線無縫切換。
        </p>
      </div>
      <div style="border:1px solid var(--border-subtle); border-radius:10px; overflow-x:auto;">
        ${window.TechDiagrams ? window.TechDiagrams.renderOrbitComparisonSvg() : ''}
      </div>
    </div>

    <!-- 技術原理圖解二：端到端訊號路徑 -->
    <div class="tech-diagram-card">
      <div style="margin-bottom:14px;">
        <div class="live-pill" style="display:inline-flex; margin-bottom:6px;">
          <span class="live-dot"></span>
          <span>技術原理圖解二 · 端到端封包通訊鏈路</span>
        </div>
        <h3 style="font-size:17px; font-weight:900; color:var(--text-main);">
          📡 低軌衛星訊號路徑圖解：手機／終端 ➔ 衛星 ➔ 雷射 ISL ➔ 地面閘道站
        </h3>
        <p style="font-size:12px; color:var(--text-secondary); margin-top:3px;">
          拆解一則訊息如何從用戶手機或屋頂 Dishy 經 ${highlightGlossary('Ka/Ku/E-band')} 上行至低軌衛星，於真空中透過 ${highlightGlossary('ISL')} 雷射高速跳接，最終落地至地面閘道站接入全球網際網路。
        </p>
      </div>
      <div style="border:1px solid var(--border-subtle); border-radius:10px; overflow-x:auto;">
        ${window.TechDiagrams ? window.TechDiagrams.renderSignalPathSvg() : ''}
      </div>
    </div>
  `;
}

/* ============================================================================
   6. 分頁三：Starmind 專案 × 風險與反方觀點 × 里程碑時間軸（已發生 vs 預期）
   ============================================================================ */
function renderStarmindSection() {
  const container = document.getElementById('starmindProjectContainer');
  const project = window.SATELLITE_DATA?.muskProject;
  const ext = window.EXTENDED_SPACE_DATA;
  if (!container || !project || !ext) return;

  const completedMs = ext.milestones.filter(m => m.status === 'completed');
  const projectedMs = ext.milestones.filter(m => m.status === 'projected');

  container.innerHTML = `
    <!-- 頂部旗艦 Banner -->
    <div class="starmind-hero-banner">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:16px;">
        <div style="max-width:860px;">
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
            <span style="background:var(--space-indigo); color:#fff; font-size:11px; padding:3px 8px; border-radius:4px; font-weight:800;">STARMIND & SPACE POWER</span>
            <span class="fin-badge-red">多空平衡檢視：願景 × 物理瓶頸</span>
          </div>
          <h2 style="font-size:21px; font-weight:900; color:var(--text-main); line-height:1.3;">
            ${project.title}
          </h2>
          <p style="font-size:12.5px; color:var(--text-secondary); margin-top:10px; line-height:1.65;">
            ${highlightGlossary(project.coreConcept)}
          </p>
        </div>
        <div style="background:var(--bg-card); border:1px solid rgba(67,56,202,0.3); border-radius:10px; padding:14px 20px; font-size:11.5px; text-align:right; box-shadow:var(--card-shadow);">
          <div style="color:var(--text-muted);">大氣層外太陽常數 (${highlightGlossary('AM0')})</div>
          <div style="font-size:22px; font-weight:900; color:var(--space-indigo); font-family:var(--font-mono);">1,361 W/m²</div>
          <div style="color:#e11d48; font-size:10.5px; margin-top:2px; font-weight:bold;">但 1 MW 需 ~1,550 m² 真空輻射板</div>
        </div>
      </div>
    </div>

    <!-- 正方三大核心技術突破 -->
    <div style="margin-bottom:28px;">
      <h3 style="font-size:17px; font-weight:800; color:var(--text-main); display:flex; align-items:center; gap:8px; margin-bottom:14px;">
        <span>🚀</span> 正方論點：馬斯克太空資料中心三大殺手鐧（Bull Case）
      </h3>
      <div class="starmind-breakthroughs-grid">
        ${project.breakthroughs.map(b => `
          <div class="starmind-breakthrough-card">
            <h4 class="starmind-breakthrough-title"><span>${b.icon}</span> ${highlightGlossary(b.title)}</h4>
            <p class="starmind-breakthrough-desc">${highlightGlossary(b.desc)}</p>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- ⚠️ 風險與反方觀點專區（6 大硬核瓶頸） -->
    <div style="margin-bottom:30px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
        <h3 style="font-size:17px; font-weight:900; color:#be123c; display:flex; align-items:center; gap:8px;">
          <span>⚠️</span> 風險與反方觀點：太空資料中心與低軌投資 6 大現實瓶頸（Bear Case & Risks）
        </h3>
        <span class="fin-badge-red">機構必讀 · 避免只看單邊利多</span>
      </div>
      <div class="risks-grid">
        ${ext.risks.map(rk => `
          <div class="risk-card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
              <strong style="font-size:14.5px; color:var(--text-main);">${rk.icon} ${highlightGlossary(rk.title)}</strong>
              <span class="${rk.badgeClass}" style="white-space:nowrap;">${rk.severity}</span>
            </div>
            <div style="font-size:12px; color:var(--text-main); font-weight:600; line-height:1.55;">
              ${highlightGlossary(rk.summary)}
            </div>
            <div style="font-size:11.5px; color:var(--text-secondary); background:var(--bg-card-sub); padding:10px 12px; border-radius:6px; line-height:1.6;">
              ${highlightGlossary(rk.detail)}
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- 🔥 馬斯克 vs. 物理學界：真空散熱熱力學實測拆解與精選影音 -->
    ${ext.coolingPhysicsDebate ? `
      <div class="arch-table-card" style="margin-bottom:28px;">
        <div class="arch-table-header">
          <div>
            <h3 style="font-size:17px; font-weight:900; color:var(--text-main); display:flex; align-items:center; gap:8px;">
              <span>🌡️</span> 專題深剖：馬斯克說太空散熱比地面容易——真空不是保溫瓶嗎？
            </h3>
            <p style="font-size:12px; color:var(--text-secondary); margin-top:3px;">
              ${ext.coolingPhysicsDebate.subtitle}
            </p>
          </div>
          <span class="fin-badge-red">熱力學 T⁴ 實測對照</span>
        </div>
        <div class="arch-table-wrapper">
          <table class="arch-spec-table">
            <thead>
              <tr>
                <th>散熱情境假設</th>
                <th>散熱板工作溫度</th>
                <th style="color:#e11d48;">單位散熱密度 (W/m²)</th>
                <th style="color:#4338ca;">1 GW 機房所需散熱板面積</th>
                <th>物理前提與軌道修正說明</th>
              </tr>
            </thead>
            <tbody>
              ${ext.coolingPhysicsDebate.benchmarks.map(b => `
                <tr>
                  <td><span class="${b.badge}">${b.caseName}</span></td>
                  <td style="font-family:var(--font-mono); font-weight:700;">${b.temp}</td>
                  <td style="font-family:var(--font-mono); font-weight:900; color:#e11d48;">${b.flux}</td>
                  <td style="font-family:var(--font-mono); font-weight:800; color:#4338ca; white-space:normal;">${b.areaPerGw}</td>
                  <td style="font-size:11.5px; color:var(--text-secondary); white-space:normal; max-width:380px; line-height:1.55;">${b.assumption}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <!-- 三方專家觀點對決 -->
        <div style="padding:18px 20px; background:var(--bg-card-sub); border-top:1px solid var(--border-subtle);">
          <div style="font-size:13px; font-weight:900; color:var(--text-main); margin-bottom:10px;">💬 三方重磅觀點對決（樂觀派 × 物理質疑派 × 創投務實派）</div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:12px;">
            ${ext.coolingPhysicsDebate.voices.map(v => `
              <div style="background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:8px; padding:12px 14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:6px;">
                  <strong style="font-size:12.5px; color:var(--text-main);">${v.speaker}</strong>
                  <span class="${v.badge}">${v.stance}</span>
                </div>
                <p style="font-size:11.5px; color:var(--text-secondary); line-height:1.6;">${v.quote}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- 🎬 精選正反 YouTube Shorts 觀點卡片 -->
      <div style="margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
          <h3 style="font-size:17px; font-weight:900; color:var(--text-main); display:flex; align-items:center; gap:8px;">
            <span>🎬</span> 精選正反影音解析（台廠訂單視角 × 物理散熱檢驗）
          </h3>
          <span class="fin-badge-cyan">點選可直接於站內播放或前往 YouTube</span>
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(420px, 1fr)); gap:18px;">
          ${ext.coolingPhysicsDebate.featuredVideos.map(vid => `
            <div style="background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:12px; padding:18px; box-shadow:var(--card-shadow); display:flex; flex-direction:column; gap:12px;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
                <div>
                  <span class="${vid.badge}" style="display:inline-block; margin-bottom:6px;">${vid.stance}</span>
                  <h4 style="font-size:14.5px; font-weight:900; color:var(--text-main); line-height:1.4;">${vid.title}</h4>
                  <div style="font-size:11px; color:var(--text-muted); margin-top:2px;">創作者：${vid.author}</div>
                </div>
                <a href="${vid.url}" target="_blank" rel="noopener" class="sat-reset-btn" style="text-decoration:none; white-space:nowrap;">▶ YouTube 開啟</a>
              </div>
              <div style="position:relative; width:100%; max-width:300px; aspect-ratio:9/16; margin:0 auto; border-radius:10px; overflow:hidden; border:1px solid var(--border-subtle); background:#0f172a;">
                <iframe src="https://www.youtube.com/embed/${vid.id}" title="${vid.title}" style="width:100%; height:100%; border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
              </div>
              <ul style="margin-left:18px; font-size:11.5px; color:var(--text-secondary); line-height:1.6; display:flex; flex-direction:column; gap:5px;">
                ${vid.takeaways.map(t => `<li>${highlightGlossary(t)}</li>`).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}

    <!-- ⏳ 關鍵事件時間軸／里程碑（明確區分「✅ 已發生」與「🔭 預期」） -->
    <div style="margin-bottom:30px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
        <h3 style="font-size:17px; font-weight:900; color:var(--text-main); display:flex; align-items:center; gap:8px;">
          <span>🗓️</span> 產業關鍵里程碑時間軸（嚴格區分「已發生事實」與「未來預期節點」）
        </h3>
        <div style="display:flex; gap:8px;">
          <span class="fin-badge-green">✅ 已發生 (${completedMs.length})</span>
          <span class="fin-badge-purple">🔭 預期節點 (${projectedMs.length})</span>
        </div>
      </div>

      <div style="margin-bottom:12px; font-size:13px; font-weight:800; color:#047857;">✅ 已發生之重要里程碑（Completed）</div>
      <div class="milestone-grid">
        ${completedMs.map(m => `
          <div class="milestone-card completed">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span style="font-family:var(--font-mono); font-weight:900; font-size:12px; color:#059669;">${m.date} · 已完成</span>
              <span class="fin-badge-green">${m.tag}</span>
            </div>
            <h4 style="font-size:13.5px; font-weight:800; color:var(--text-main); margin-bottom:6px;">${m.title}</h4>
            <p style="font-size:11.5px; color:var(--text-secondary); line-height:1.55;">${highlightGlossary(m.desc)}</p>
          </div>
        `).join('')}
      </div>

      <div style="margin-bottom:12px; font-size:13px; font-weight:800; color:var(--space-indigo);">🔭 未來觀察與預期節點（Projected — 需持續追蹤是否遞延）</div>
      <div class="milestone-grid">
        ${projectedMs.map(m => `
          <div class="milestone-card projected">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span style="font-family:var(--font-mono); font-weight:900; font-size:12px; color:var(--space-indigo);">${m.date} · 預期</span>
              <span class="fin-badge-purple">${m.tag}</span>
            </div>
            <h4 style="font-size:13.5px; font-weight:800; color:var(--text-main); margin-bottom:6px;">${m.title}</h4>
            <p style="font-size:11.5px; color:var(--text-secondary); line-height:1.55;">${highlightGlossary(m.desc)}</p>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- SpaceX Starlink 歷代演進卡片 -->
    <div style="margin-bottom:24px;">
      <h3 style="font-size:16.5px; font-weight:800; color:var(--text-main); margin-bottom:12px;">
        🛰️ SpaceX Starlink 衛星世代規格演進（v1.0 ➔ v3.0 ➔ Starmind）
      </h3>
      <div class="sat-timeline-scroll">
        ${project.generations.map(g => `
          <div class="sat-gen-card ${g.gen.includes('v3.0') || g.gen.includes('Starmind') ? 'active-gen' : ''}">
            <div class="sat-gen-badge">
              <span>${g.gen}</span>
              <span class="sat-gen-pill">${g.year}</span>
            </div>
            <div style="font-size:11px; color:var(--space-cyan); font-family:var(--font-mono); margin-bottom:6px;">
              ⚖️ ${g.weight} · ${g.launchVehicle}
            </div>
            <div style="font-size:11.5px; color:var(--text-secondary); margin-bottom:4px;">☀️ 供電：<strong style="color:var(--text-main);">${g.solarPower}</strong></div>
            <div style="font-size:11.5px; color:var(--text-secondary); margin-bottom:4px;">⚡ 雷射：<span style="color:var(--space-indigo); font-weight:bold;">${highlightGlossary(g.islLaser)}</span></div>
            <div style="font-size:10.5px; color:var(--text-muted); background:var(--bg-card-sub); padding:8px; border-radius:6px; margin-top:8px; line-height:1.45;">
              🎯 ${highlightGlossary(g.significance)}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function initTcoCalculator() {
  if (window.SpaceTcoCalculator) {
    new window.SpaceTcoCalculator('spaceTcoContainer');
  }
}

/* ============================================================================
   7. 分頁五：台灣在地脈絡與韌性通訊專區
   ============================================================================ */
function renderTaiwanContextSection() {
  const container = document.getElementById('taiwanContextContainer');
  const tw = window.EXTENDED_SPACE_DATA?.taiwanContext;
  if (!container || !tw) return;

  container.innerHTML = `
    <div class="starmind-hero-banner" style="border-color:rgba(2, 132, 199, 0.3);">
      <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
        <span style="background:#0284c7; color:#fff; font-size:11px; padding:3px 9px; border-radius:4px; font-weight:800;">TAIWAN SPACE STRATEGY</span>
        <span class="fin-badge-green">自主研發 × 多軌韌性 × 法規解密</span>
      </div>
      <h2 style="font-size:21px; font-weight:900; color:var(--text-main);">
        🇹🇼 台灣在地脈絡：TASA B5G 計畫、中華電信多軌合作、Starlink 法規與國防韌性
      </h2>
      <p style="font-size:12.5px; color:var(--text-secondary); margin-top:8px; line-height:1.65;">
        ${highlightGlossary(tw.overview)}
      </p>
    </div>

    <div class="taiwan-grid">
      ${tw.pillars.map(p => `
        <div class="taiwan-pillar-card" style="border-top:4px solid ${p.color};">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; gap:8px;">
            <h3 style="font-size:16px; font-weight:900; color:var(--text-main);">${p.icon} ${p.title}</h3>
            <span style="font-size:10.5px; padding:3px 8px; border-radius:12px; background:${p.color}18; color:${p.color}; font-weight:800; white-space:nowrap;">${p.badge}</span>
          </div>
          <ul>
            ${p.points.map(pt => `<li>${highlightGlossary(pt)}</li>`).join('')}
          </ul>
        </div>
      `).join('')}
    </div>
  `;
}

/* ============================================================================
   8. 分頁六：概念股戰情室（多維度篩選：代號/市場/主軸/毛利率 + 營收曝險度）
   ============================================================================ */
function renderStocksSection() {
  const container = document.getElementById('stocksWarRoomContainer');
  const data = window.SATELLITE_DATA;
  if (!container || !data) return;

  let searchQuery = '';
  let marketFilter = 'all';     // 'all' | 'TW' | 'US'
  let trackFilter = 'all';      // 'all' | 'power' | 'comm' | 'operator'
  let marginFilter = 'all';     // 'all' | 'high' (>=40) | 'mid' (20-40) | 'low' (<20)
  let sortBy = 'exposure';      // 'exposure' | 'margin' | 'change'

  function getExposureStyle(pct) {
    if (pct >= 30) return { color: '#059669', label: '🔥 高純度核心受惠' };
    if (pct >= 10) return { color: '#0284c7', label: '✅ 實質營收貢獻' };
    if (pct >= 5) return { color: '#d97706', label: '⚡ 輔助成長引擎' };
    return { color: '#e11d48', label: '⚠️ 低曝險 / 題材認證期' };
  }

  function renderView() {
    let list = [...data.stocks];

    if (marketFilter !== 'all') list = list.filter(s => s.market === marketFilter);
    if (trackFilter !== 'all') list = list.filter(s => s.track === trackFilter);
    if (marginFilter === 'high') list = list.filter(s => (s.marginNum || 0) >= 40);
    else if (marginFilter === 'mid') list = list.filter(s => (s.marginNum || 0) >= 20 && (s.marginNum || 0) < 40);
    else if (marginFilter === 'low') list = list.filter(s => (s.marginNum || 0) < 20);

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(s =>
        s.nameZh.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.ticker.toLowerCase().includes(q) ||
        s.categoryZh.toLowerCase().includes(q) ||
        s.roleDescription.toLowerCase().includes(q) ||
        s.moat.toLowerCase().includes(q)
      );
    }

    // 排序
    if (sortBy === 'exposure') list.sort((a, b) => (b.satRevExposurePct || 0) - (a.satRevExposurePct || 0));
    else if (sortBy === 'margin') list.sort((a, b) => (b.marginNum || 0) - (a.marginNum || 0));
    else if (sortBy === 'change') list.sort((a, b) => (b.changePct || 0) - (a.changePct || 0));

    container.innerHTML = `
      <div style="margin-bottom:20px; padding:18px 22px; background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:10px; box-shadow:var(--card-shadow);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <h2 style="font-size:19px; font-weight:900; color:var(--text-main); display:flex; align-items:center; gap:8px;">
              <span>📡</span> 全球與台灣「低軌衛星 × 太空發電」概念股戰情室（共 ${data.stocks.length} 檔 · 顯示 ${list.length} 檔）
            </h2>
            <p style="font-size:12px; color:var(--text-muted); margin-top:2px;">
              全面補齊美股 Planet Labs (PL)、Iridium (IRDM)、Viasat (VSAT)、EchoStar (SATS)，並直接揭露每家公司的<strong>「衛星業務營收曝險度 %」</strong>，避免混淆純度高低！
            </p>
          </div>
          <input type="text" id="stockSearchInput" placeholder="🔍 搜尋代號 (如 3491 / PL / IRDM) 或技術..." style="background:var(--bg-input); border:1px solid var(--border-card); color:var(--text-main); padding:8px 16px; border-radius:20px; font-size:12px; outline:none; min-width:280px;">
        </div>

        <!-- 多維度篩選列：市場 / 主軸 / 毛利率區間 / 排序 -->
        <div class="filter-controls-row">
          <div style="display:flex; align-items:center; gap:6px;">
            <span style="font-size:11.5px; font-weight:700; color:var(--text-muted);">市場：</span>
            <select id="filterMarketSel" class="filter-select">
              <option value="all" ${marketFilter === 'all' ? 'selected' : ''}>🌐 全部市場 (${data.stocks.length})</option>
              <option value="TW" ${marketFilter === 'TW' ? 'selected' : ''}>🇹🇼 台灣股市 (TW)</option>
              <option value="US" ${marketFilter === 'US' ? 'selected' : ''}>🇺🇸 美國股市 (US)</option>
            </select>
          </div>

          <div style="display:flex; align-items:center; gap:6px;">
            <span style="font-size:11.5px; font-weight:700; color:var(--text-muted);">產業主軸：</span>
            <select id="filterTrackSel" class="filter-select">
              <option value="all" ${trackFilter === 'all' ? 'selected' : ''}>全部主軸</option>
              <option value="comm" ${trackFilter === 'comm' ? 'selected' : ''}>📡 低軌衛星通訊鏈</option>
              <option value="power" ${trackFilter === 'power' ? 'selected' : ''}>☀️ 馬斯克太空發電與散熱鏈</option>
              <option value="operator" ${trackFilter === 'operator' ? 'selected' : ''}>🛰️ 軌道通訊／遙測營運商</option>
            </select>
          </div>

          <div style="display:flex; align-items:center; gap:6px;">
            <span style="font-size:11.5px; font-weight:700; color:var(--text-muted);">毛利率區間：</span>
            <select id="filterMarginSel" class="filter-select">
              <option value="all" ${marginFilter === 'all' ? 'selected' : ''}>全部毛利率</option>
              <option value="high" ${marginFilter === 'high' ? 'selected' : ''}>💎 > 40%（超高毛利）</option>
              <option value="mid" ${marginFilter === 'mid' ? 'selected' : ''}>⚡ 20% ~ 40%（中高毛利）</option>
              <option value="low" ${marginFilter === 'low' ? 'selected' : ''}>🏭 < 20%（大規模量產）</option>
            </select>
          </div>

          <div style="display:flex; align-items:center; gap:6px;">
            <span style="font-size:11.5px; font-weight:700; color:var(--text-muted);">排序依據：</span>
            <select id="sortStockSel" class="filter-select">
              <option value="exposure" ${sortBy === 'exposure' ? 'selected' : ''}>🎯 衛星營收曝險度（高→低）</option>
              <option value="margin" ${sortBy === 'margin' ? 'selected' : ''}>💰 毛利率（高→低）</option>
              <option value="change" ${sortBy === 'change' ? 'selected' : ''}>📈 近期動能漲幅（高→低）</option>
            </select>
          </div>

          <button id="resetStockFiltersBtn" class="sat-reset-btn" style="margin-left:auto;">↺ 重設篩選</button>
        </div>
      </div>

      ${list.length === 0 ? `
        <div style="text-align:center; padding:48px; background:var(--bg-card); border-radius:10px; border:1px solid var(--border-subtle); color:var(--text-muted);">
          查無符合篩選條件的標的，請調整篩選條件或重設。
        </div>
      ` : `
        <div class="sat-stocks-grid">
          ${list.map(s => {
            const exp = getExposureStyle(s.satRevExposurePct || 0);
            const barWidth = Math.max(4, Math.min(100, s.satRevExposurePct || 0));
            return `
              <div class="sat-stock-card">
                <div class="sat-stock-header">
                  <div>
                    <h4 style="font-size:16px; font-weight:800; color:var(--text-main);">${s.nameZh} <span style="font-family:var(--font-mono); font-size:13px; color:var(--space-indigo);">(${s.ticker})</span></h4>
                    <div style="font-size:11px; color:#0284c7; font-family:var(--font-mono); margin-top:2px;">
                      ${s.categoryZh} · ${s.country}
                    </div>
                  </div>
                  <div class="sat-price-badge">
                    ${s.currency === 'NTD' ? 'NT$' : 'US$'} ${s.price}
                    <div style="font-size:11px; color:${s.changePct >= 0 ? '#059669' : '#e11d48'}; text-align:right;">
                      ${s.changePct >= 0 ? '+' : ''}${s.changePct}%
                    </div>
                  </div>
                </div>

                <!-- 衛星業務營收曝險度橫條 -->
                <div class="exposure-box">
                  <div style="display:flex; justify-content:space-between; align-items:center; font-size:11px;">
                    <span style="font-weight:800; color:${exp.color};">${exp.label}</span>
                    <span style="font-family:var(--font-mono); font-weight:900; color:${exp.color};">衛星營收佔比 ≈ ${s.satRevExposurePct}%</span>
                  </div>
                  <div class="exposure-bar-track">
                    <div class="exposure-bar-fill" style="width:${barWidth}%; background:${exp.color};"></div>
                  </div>
                  <div style="font-size:10.5px; color:var(--text-muted);">${s.exposureNote}</div>
                </div>

                <div class="sat-metrics-row">
                  <span>本益比: <strong style="color:var(--text-main);">${s.peRatio ? s.peRatio + 'x' : 'N/A'}</strong></span>
                  <span>殖利率: <strong style="color:#059669;">${s.dividendYield}</strong></span>
                  <span>毛利率: <strong style="color:#0284c7; font-family:var(--font-mono);">${s.margin}</strong></span>
                </div>

                <div style="font-size:11.5px; color:var(--text-secondary); line-height:1.55; margin-bottom:12px;">
                  ${highlightGlossary(s.roleDescription)}
                </div>

                <div style="font-size:11px; background:var(--bg-card-sub); padding:10px; border-radius:6px; margin-top:auto; border-left:3px solid var(--space-indigo);">
                  <span style="color:var(--space-indigo); font-weight:bold;">🛡️ 核心護城河：</span>${highlightGlossary(s.moat)}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    `;

    bindEvents();
  }

  function bindEvents() {
    const searchInput = container.querySelector('#stockSearchInput');
    if (searchInput) {
      searchInput.value = searchQuery;
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderView();
        const nextInput = container.querySelector('#stockSearchInput');
        if (nextInput) { nextInput.focus(); nextInput.setSelectionRange(pos, pos); }
      });
    }

    const bindSel = (id, setter) => {
      const el = container.querySelector(`#${id}`);
      if (el) el.addEventListener('change', (e) => { setter(e.target.value); renderView(); });
    };
    bindSel('filterMarketSel', v => { marketFilter = v; });
    bindSel('filterTrackSel', v => { trackFilter = v; });
    bindSel('filterMarginSel', v => { marginFilter = v; });
    bindSel('sortStockSel', v => { sortBy = v; });

    const resetBtn = container.querySelector('#resetStockFiltersBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        searchQuery = '';
        marketFilter = 'all';
        trackFilter = 'all';
        marginFilter = 'all';
        sortBy = 'exposure';
        renderView();
      });
    }
  }

  renderView();
}

/* ============================================================================
   9. 分頁七：概念股財務矩陣與「衛星營收曝險度」評級大表
   ============================================================================ */
function renderFinancialsSection() {
  const container = document.getElementById('financialsContainer');
  const matrix = window.SATELLITE_DATA?.financialMatrix;
  if (!container || !matrix) return;

  container.innerHTML = `
    <div class="arch-table-card">
      <div class="arch-table-header">
        <div>
          <h3 style="font-size:17px; font-weight:900; color:var(--text-main); display:flex; align-items:center; gap:8px;">
            <span style="color:#d97706;">📊</span> 台美概念股「衛星營收曝險度 × 財務 ROIC−WACC」評級大表
          </h3>
          <p style="font-size:11.5px; color:var(--text-muted); margin-top:2px;">
            將<strong>「衛星業務佔營收比重 (%)」</strong>與經濟利差並陳，清楚辨識像昇達科 (~48%) 與金寶 (~3%)、元晶 (~1%) 的實際受惠差距
          </p>
        </div>
        <span class="fin-badge-green">營收純度 × EVA 雙維評級</span>
      </div>
      <div class="arch-table-wrapper">
        <table class="arch-spec-table">
          <thead>
            <tr>
              <th>公司名稱 (代號)</th>
              <th>市場</th>
              <th>所屬賽道</th>
              <th style="color:#4338ca;">🎯 衛星營收曝險度</th>
              <th>現價</th>
              <th>本益比</th>
              <th style="color:#059669;">ROIC</th>
              <th style="color:#d97706;">經濟利差</th>
              <th>曝險與評級定位</th>
              <th>核心競爭護城河</th>
            </tr>
          </thead>
          <tbody>
            ${matrix.map(f => {
              const barColor = f.satRevPct >= 30 ? '#059669' : f.satRevPct >= 10 ? '#0284c7' : f.satRevPct >= 5 ? '#d97706' : '#e11d48';
              const badgeCls = f.satRevPct >= 30 ? 'fin-badge-green' : f.satRevPct >= 10 ? 'fin-badge-cyan' : 'fin-badge-red';
              return `
                <tr>
                  <td><strong style="color:var(--text-main); font-size:13px;">${f.company}</strong></td>
                  <td><span class="${f.market === 'TW' ? 'fin-badge-purple' : 'fin-badge-cyan'}">${f.market === 'TW' ? '🇹🇼 台股' : '🇺🇸 美股'}</span></td>
                  <td style="color:var(--text-secondary);">${f.sector}</td>
                  <td style="min-width:130px;">
                    <div style="display:flex; align-items:center; gap:8px;">
                      <div style="flex:1; height:7px; background:var(--border-subtle); border-radius:4px; overflow:hidden;">
                        <div style="width:${Math.max(4, f.satRevPct)}%; height:100%; background:${barColor};"></div>
                      </div>
                      <strong style="font-family:var(--font-mono); color:${barColor}; font-size:12px;">${f.satRevPct}%</strong>
                    </div>
                  </td>
                  <td style="font-family:var(--font-mono); font-weight:bold;">${f.price}</td>
                  <td style="font-family:var(--font-mono);">${f.pe}</td>
                  <td style="font-family:var(--font-mono); color:#059669; font-weight:bold;">${f.roic}</td>
                  <td style="font-family:var(--font-mono); color:#d97706; font-weight:900;">${f.spread}</td>
                  <td><span class="${badgeCls}">${f.status}</span></td>
                  <td style="font-size:11.5px; color:var(--text-secondary); max-width:260px; white-space:normal; line-height:1.45;">${highlightGlossary(f.moat)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}
