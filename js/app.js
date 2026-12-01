/**
 * 全球低軌衛星上下游產業鏈 × 馬斯克太空發電戰情觀測站主控制器
 * (Main Controller & UI Engine)
 */

document.addEventListener('DOMContentLoaded', () => {
  // 0. 初始化主題切換 (預設淺色面板)
  initThemeToggle();

  // 1. 初始化分頁導航
  initTabNavigation();

  // 2. 渲染核心功能模組
  renderKpis();
  renderPanoramaSection();
  initVisualizer();
  renderTierCards();
  renderStarmindSection();
  initTcoCalculator();
  renderStocksSection();
  renderFinancialsSection();
});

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

      // 重新觸發 SVG 渲染以更新畫布色彩
      if (window.SatelliteVisualizer) new window.SatelliteVisualizer('satelliteVisualizerContainer');
    });
  }
}

function updateThemeButton(theme) {
  const toggleBtn = document.getElementById('themeToggleBtn');
  if (!toggleBtn) return;
  if (theme === 'dark') {
    toggleBtn.innerHTML = '<span class="theme-icon">🌙</span><span class="theme-text">深色模式</span>';
    toggleBtn.setAttribute('title', '點選切換為淺色模式');
  } else {
    toggleBtn.innerHTML = '<span class="theme-icon">☀️</span><span class="theme-text">淺色模式</span>';
    toggleBtn.setAttribute('title', '點選切換為深色模式');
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
    <div class="kpi-ticker-card">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-val" style="color:${k.color};">${k.val}</div>
      <div class="kpi-sub">${k.sub}</div>
    </div>
  `).join('');
}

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
            清晰拆解<strong>上游關鍵材料與太空太陽能</strong> ➔ <strong>中游火箭發射、衛星整機與真空散熱</strong> ➔ <strong>下游地面終端與 Starmind 軌道 AI 算力</strong>，含所有台美核心概念股代號！
          </p>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <a href="images/leo_space_power_chain.svg" target="_blank" rel="noopener" class="tco-mode-btn active" style="text-decoration:none; display:inline-flex; align-items:center; gap:6px;">
            🔍 新分頁放大檢視原圖
          </a>
        </div>
      </div>

      <!-- 高解析向量全景圖 -->
      <div style="border:1px solid var(--border-subtle); border-radius:12px; overflow-x:auto; background:#f8fafc; box-shadow:var(--card-shadow); margin-bottom:18px;">
        <img src="images/leo_space_power_chain.svg" alt="全球低軌衛星與馬斯克太空發電上中下游產業鏈全景圖" style="width:100%; min-width:960px; height:auto; display:block;" loading="eager" />
      </div>

      <!-- 雙主軸上中下游快速對照表 -->
      <div class="arch-table-wrapper" style="border:1px solid var(--border-subtle); border-radius:10px; overflow:hidden;">
        <table class="arch-spec-table">
          <thead>
            <tr>
              <th style="width:180px;">產業主軸</th>
              <th style="color:#5b21b6;">🧬 1. 上游（關鍵材料 / 元件 / 電池）</th>
              <th style="color:#0369a1;">⚡ 2. 中游（系統整合 / 發射 / 散熱）</th>
              <th style="color:#047857;">☁️ 3. 下游（終端設備 / 軌道應用）</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span class="fin-badge-purple" style="background:#fef3c7; color:#b45309; border-color:#fcd34d;">☀️ 主軸 A：馬斯克太空發電鏈</span></td>
              <td style="white-space:normal; line-height:1.55;">
                <strong>太空太陽能/鈣鈦礦</strong>：中美晶(5483)、元晶(6443)、盟立(2464)、茂迪(6244)、國碩(2405)<br>
                <strong>晶片均熱與航太閥件</strong>：健策(3653)、公準(3178)、協易機(4533)
              </td>
              <td style="white-space:normal; line-height:1.55;">
                <strong>展開式太空太陽能翼</strong>：Rocket Lab (RKLB)、Redwire (RDW)、First Solar (FSLR)<br>
                <strong>軌道真空熱輻射冷卻</strong>：奇鋐(3017)、雙鴻(3324)<br>
                <strong>重型火箭發射</strong>：SpaceX Starship 星艦
              </td>
              <td style="white-space:normal; line-height:1.55;">
                <strong>Starmind 百萬星鏈太空 AI 資料中心</strong><br>
                軌道就地採集 1,361 W/m² 免費太陽能跑 AI 模型，零電費、零水耗、零地球碳排
              </td>
            </tr>
            <tr>
              <td><span class="fin-badge-cyan">📡 主軸 B：低軌衛星通訊鏈</span></td>
              <td style="white-space:normal; line-height:1.55;">
                <strong>毫米波高頻元件</strong>：昇達科(3491)、新復興(4909)<br>
                <strong>太空級 HDI / CCL</strong>：華通(2313)、台光電(2383)、耀華(2367)、敬鵬(2355)<br>
                <strong>星間雷射 ISL</strong>：萊德光電-KY(7717)、聯鈞(3450)、聯亞(3081)<br>
                <strong>射頻 PA</strong>：穩懋(3105)、同欣電(6271)、全訊(5222)
              </td>
              <td style="white-space:normal; line-height:1.55;">
                <strong>衛星整機製造</strong>：SpaceX Starlink V3<br>
                <strong>商業火箭發射</strong>：SpaceX Falcon 9 / Starship<br>
                <strong>地面閘道基地台</strong>：台揚(2314)、兆赫(2485)、百一(6152)
              </td>
              <td style="white-space:normal; line-height:1.55;">
                <strong>用戶端接收器 Dishy 與線纜</strong>：啟碁(6285)、萬泰科(6190)、金寶(2312)、耀登(3138)<br>
                <strong>手機直連衛星</strong>：AST SpaceMobile (ASTS)、T-Mobile<br>
                <strong>國防專網</strong>：美國國防星盾 Starshield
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
        <span>📑</span> 低軌衛星與太空能源三大層級詳細賽道目錄 (Detailed Sector Directory)
      </h3>
      <span style="font-size:11.5px; color:var(--text-muted);">涵蓋高頻微波、太空 HDI/CCL、星間雷射通訊、鈣鈦礦太陽能、火箭發射與地面終端</span>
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
          ${tier.description}
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(340px, 1fr)); gap:14px;">
          ${tier.sectors.map(sec => `
            <div style="background:var(--bg-card-sub); border:1px solid var(--border-subtle); border-radius:8px; padding:14px;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
                <strong style="color:var(--text-main); font-size:14px;">${sec.titleZh}</strong>
                <span style="font-size:10px; padding:2px 6px; border-radius:4px; background:rgba(67,56,202,0.1); color:var(--space-indigo); font-weight:bold;">
                  ${sec.status}
                </span>
              </div>
              <p style="font-size:11.5px; color:var(--text-secondary); margin-bottom:12px; line-height:1.5;">${sec.description}</p>
              
              <div style="border-top:1px dashed var(--border-subtle); padding-top:8px;">
                <div style="font-size:10.5px; color:var(--text-muted); font-weight:bold; margin-bottom:6px;">🎯 核心領頭羊與毛利率：</div>
                ${sec.keyPlayers.map(p => `
                  <div style="background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:6px; padding:7px 10px; margin-bottom:5px; font-size:11.5px;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                      <strong style="color:var(--text-main);">${p.name}</strong>
                      <span style="color:#0284c7; font-family:var(--font-mono); font-weight:bold;">${p.margin || ''}</span>
                    </div>
                    <div style="font-size:11px; color:var(--text-muted); margin-top:2px;">${p.role}</div>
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

function renderStarmindSection() {
  const container = document.getElementById('starmindProjectContainer');
  const project = window.SATELLITE_DATA?.muskProject;
  if (!container || !project) return;

  container.innerHTML = `
    <!-- 頂部旗艦 Banner -->
    <div class="starmind-hero-banner">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:16px;">
        <div style="max-width:860px;">
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
            <span style="background:var(--space-indigo); color:#fff; font-size:11px; padding:3px 8px; border-radius:4px; font-weight:800;">FCC OFFICIAL APPROVAL</span>
            <span style="color:#059669; font-size:11px; font-family:var(--font-mono); font-weight:bold;">100 萬顆衛星星座部署授權</span>
          </div>
          <h2 style="font-size:22px; font-weight:900; color:var(--text-main); line-height:1.3;">
            ${project.title}
          </h2>
          <div style="font-size:11.5px; color:var(--text-muted); font-family:var(--font-mono); margin-top:2px;">
            ${project.titleEn}
          </div>
          <p style="font-size:12.5px; color:var(--text-secondary); margin-top:10px; line-height:1.65;">
            ${project.coreConcept}
          </p>
        </div>
        <div style="background:var(--bg-card); border:1px solid rgba(67,56,202,0.3); border-radius:10px; padding:14px 20px; font-size:11.5px; text-align:right; box-shadow:var(--card-shadow);">
          <div style="color:var(--text-muted);">太空發電能源常數</div>
          <div style="font-size:22px; font-weight:900; color:var(--space-indigo); font-family:var(--font-mono);">1,361 W/m²</div>
          <div style="color:#059669; font-size:10.5px; margin-top:2px; font-weight:bold;">24小時無大氣層衰減恆星發電</div>
        </div>
      </div>
    </div>

    <!-- 三大核心技術突破 -->
    <div style="margin-bottom:28px;">
      <h3 style="font-size:17px; font-weight:800; color:var(--text-main); display:flex; align-items:center; gap:8px; margin-bottom:14px;">
        <span>🚀</span> 馬斯克太空資料中心三大殺手鐧 (Architectural Breakthroughs)
      </h3>
      <div class="starmind-breakthroughs-grid">
        ${project.breakthroughs.map(b => `
          <div class="starmind-breakthrough-card">
            <h4 class="starmind-breakthrough-title">
              <span>${b.icon}</span> ${b.title}
            </h4>
            <p class="starmind-breakthrough-desc">${b.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- SpaceX Starlink 歷代演進史時間軸 -->
    <div style="margin-bottom:30px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
        <h3 style="font-size:17px; font-weight:800; color:var(--text-main); display:flex; align-items:center; gap:8px;">
          <span>⏳</span> SpaceX Starlink 星鏈歷代演進史與 Starmind 算力星雲
        </h3>
        <span style="font-size:11.5px; color:var(--text-muted);">從 260kg 簡易通訊到 3 噸級軌道 AI 超算中心</span>
      </div>
      <div class="sat-timeline-scroll">
        ${project.generations.map(g => `
          <div class="sat-gen-card ${g.gen.includes('v3.0') || g.gen.includes('Starmind') ? 'active-gen' : ''}">
            <div class="sat-gen-badge">
              <span>${g.gen}</span>
              <span class="sat-gen-pill">${g.year}</span>
            </div>
            <div style="font-size:11px; color:var(--space-cyan); font-family:var(--font-mono); margin-bottom:6px;">
              ⚖️ 重量: ${g.weight} · ${g.launchVehicle}
            </div>
            <div style="font-size:11.5px; color:var(--text-secondary); margin-bottom:4px;">
              ☀️ 供電：<strong style="color:var(--text-main);">${g.solarPower}</strong>
            </div>
            <div style="font-size:11.5px; color:var(--text-secondary); margin-bottom:4px;">
              ⚡ 雷射：<span style="color:var(--space-indigo); font-weight:bold;">${g.islLaser}</span>
            </div>
            <div style="font-size:10.5px; color:var(--text-muted); background:var(--bg-card-sub); padding:8px; border-radius:6px; margin-top:8px; line-height:1.45;">
              🎯 ${g.significance}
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

function renderStocksSection() {
  const container = document.getElementById('stocksWarRoomContainer');
  const data = window.SATELLITE_DATA;
  if (!container || !data) return;

  let currentCategory = 'all';
  let searchQuery = '';

  function renderView() {
    let list = [...data.stocks];
    if (currentCategory !== 'all') {
      list = list.filter(s => s.category === currentCategory);
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(s => 
        s.nameZh.toLowerCase().includes(q) || 
        s.nameEn.toLowerCase().includes(q) || 
        s.ticker.toLowerCase().includes(q) ||
        s.roleDescription.toLowerCase().includes(q) ||
        s.moat.toLowerCase().includes(q)
      );
    }

    container.innerHTML = `
      <!-- 頂部戰略過濾條 -->
      <div style="margin-bottom:20px; padding:18px 22px; background:var(--bg-card); border:1px solid var(--border-subtle); border-radius:10px; box-shadow:var(--card-shadow);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
          <div>
            <h2 style="font-size:19px; font-weight:900; color:var(--text-main); display:flex; align-items:center; gap:8px;">
              <span>📡</span> 全球與台灣「太空發電 × 低軌衛星」核心概念股戰情室
            </h2>
            <p style="font-size:12px; color:var(--text-muted); margin-top:2px;">
              涵蓋毫米波高頻元件、太空 HDI/CCL 板、星間雷射通訊 (ISL)、太空鈣鈦礦太陽能、地面終端與美股太空龍頭
            </p>
          </div>
          <div>
            <input type="text" id="stockSearchInput" placeholder="🔍 搜尋代號、技術、廠商或護城河..." style="background:var(--bg-input); border:1px solid var(--border-card); color:var(--text-main); padding:8px 16px; border-radius:20px; font-size:12px; outline:none; min-width:260px;">
          </div>
        </div>

        <!-- 類別篩選按鈕群 -->
        <div style="display:flex; gap:8px; flex-wrap:wrap;" id="stockCatPills">
          <button class="tco-mode-btn ${currentCategory === 'all' ? 'active' : ''}" data-cat="all">全部概念股 (${data.stocks.length})</button>
          <button class="tco-mode-btn ${currentCategory === 'rf_microwave' ? 'active' : ''}" data-cat="rf_microwave">📡 毫米波與高頻元件 (昇達科/新復興)</button>
          <button class="tco-mode-btn ${currentCategory === 'space_pcb' ? 'active' : ''}" data-cat="space_pcb">🛰️ 太空級 HDI/CCL 板 (華通/台光電/耀華)</button>
          <button class="tco-mode-btn ${currentCategory === 'space_solar' ? 'active' : ''}" data-cat="space_solar">☀️ 太空太陽能與鈣鈦礦 (中美晶/元晶/盟立)</button>
          <button class="tco-mode-btn ${currentCategory === 'laser_optics' ? 'active' : ''}" data-cat="laser_optics">⚡ 星間雷射光通訊 (萊德/聯鈞/聯亞)</button>
          <button class="tco-mode-btn ${currentCategory === 'ground_terminal' ? 'active' : ''}" data-cat="ground_terminal">🏠 地面終端天線與線纜 (啟碁/萬泰科)</button>
          <button class="tco-mode-btn ${currentCategory === 'mechanics_cooling' ? 'active' : ''}" data-cat="mechanics_cooling">❄️ 太空散熱與精密加工 (健策/公準)</button>
          <button class="tco-mode-btn ${currentCategory === 'us_global' ? 'active' : ''}" data-cat="us_global">🌐 美股太空龍頭 (Rocket Lab/ASTS/Redwire)</button>
        </div>
      </div>

      <!-- 股票卡片網格 -->
      <div class="sat-stocks-grid">
        ${list.map(s => `
          <div class="sat-stock-card">
            <div class="sat-stock-header">
              <div>
                <h4 style="font-size:16px; font-weight:800; color:var(--text-main);">${s.nameZh} (${s.ticker})</h4>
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

            <div class="sat-metrics-row">
              <span>本益比: <strong style="color:var(--text-main);">${s.peRatio ? s.peRatio + 'x' : 'N/A'}</strong></span>
              <span>殖利率: <strong style="color:#059669;">${s.dividendYield}</strong></span>
              <span>毛利率: <strong style="color:#0284c7; font-family:var(--font-mono);">${s.margin}</strong></span>
            </div>

            <div style="font-size:11.5px; color:var(--text-secondary); line-height:1.55; margin-bottom:12px;">
              ${s.roleDescription}
            </div>

            <div style="font-size:11px; color:var(--space-indigo); font-weight:bold; margin-bottom:8px;">
              🎯 太空受惠純度：${s.spacePureness}
            </div>

            <div style="font-size:11px; background:var(--bg-card-sub); padding:10px; border-radius:6px; margin-top:auto; border-left:3px solid var(--space-indigo);">
              <span style="color:var(--space-indigo); font-weight:bold;">🛡️ 核心護城河：</span>${s.moat}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    const pills = container.querySelectorAll('#stockCatPills button');
    pills.forEach(btn => {
      btn.addEventListener('click', () => {
        currentCategory = btn.getAttribute('data-cat');
        renderView();
      });
    });

    const searchInput = container.querySelector('#stockSearchInput');
    if (searchInput) {
      searchInput.value = searchQuery;
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderView();
      });
    }
  }

  renderView();
}

function renderFinancialsSection() {
  const container = document.getElementById('financialsContainer');
  const matrix = window.SATELLITE_DATA?.financialMatrix;
  if (!container || !matrix) return;

  container.innerHTML = `
    <div class="arch-table-card">
      <div class="arch-table-header">
        <div>
          <h3 style="font-size:16px; font-weight:900; color:var(--text-main); display:flex; align-items:center; gap:8px;">
            <span style="color:#d97706;">📊</span> 低軌衛星與太空能源概念股財務矩陣與 ROIC − WACC 評級大表
          </h3>
          <p style="font-size:11px; color:var(--text-muted); margin-top:2px;">
            以經濟利差 (Economic Value Added, EVA) 衡量各廠商在低軌衛星世代交替與太空發電浪潮中的真實股東價值創造力
          </p>
        </div>
        <span class="fin-badge-green">EVA 價值創造矩陣</span>
      </div>
      <div class="arch-table-wrapper">
        <table class="arch-spec-table">
          <thead>
            <tr>
              <th>公司名稱 (代號)</th>
              <th>所屬賽道</th>
              <th>現價</th>
              <th>本益比 (PE)</th>
              <th style="color:#059669;">ROIC (資本回報率)</th>
              <th style="color:#e11d48;">WACC (資金成本)</th>
              <th style="color:#d97706;">經濟利差 (ROIC − WACC)</th>
              <th>價值創造評級</th>
              <th>核心競爭護城河</th>
            </tr>
          </thead>
          <tbody>
            ${matrix.map(f => `
              <tr>
                <td><strong style="color:var(--text-main); font-size:13px;">${f.company}</strong></td>
                <td style="color:var(--text-secondary);">${f.sector}</td>
                <td style="font-family:var(--font-mono); color:var(--text-main); font-weight:bold;">${f.price}</td>
                <td style="font-family:var(--font-mono);">${f.pe}</td>
                <td style="font-family:var(--font-mono); color:#059669; font-weight:bold;">${f.roic}</td>
                <td style="font-family:var(--font-mono); color:#e11d48;">${f.wacc}</td>
                <td style="font-family:var(--font-mono); color:#d97706; font-weight:900; font-size:13px;">${f.spread}</td>
                <td><span class="fin-badge-green">${f.status}</span></td>
                <td style="font-size:11.5px; color:var(--text-secondary); max-width:280px; white-space:normal; line-height:1.4;">${f.moat}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}
