/**
 * 低軌衛星與太空發電互動拓撲視覺化引擎
 * (LEO Satellite & Space-Based Solar Power Interactive Topology Engine)
 */

class SatelliteVisualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.selectedNodeId = "up_rf"; // 預設聚焦衛星微波龍頭昇達科
    this.nodes = this.getTopologyNodes();
    this.links = this.getTopologyLinks();
    this.init();
  }

  init() {
    if (!this.container) return;
    this.render();
  }

  getTopologyNodes() {
    return {
      // 1. 上游 (Col 0)
      up_solar: {
        id: "up_solar", stage: 1, col: 0, row: 0,
        name: "☀️ 太空太陽能與鈣鈦礦電池",
        sub: "中美晶 (5483) / 元晶 (6443) / 盟立 (2464)",
        margin: "25% ~ 36%",
        role: "提供次世代抗輻射高轉換率 (30%+) 鈣鈦礦矽晶疊層電池，為軌道 AI 資料中心供給無窮恆星電能",
        share: "航太 Tier 7 認證 · 首批卡位",
        tickers: ["5483.TW", "6443.TW", "2464.TW"]
      },
      up_rf: {
        id: "up_rf", stage: 1, col: 0, row: 1,
        name: "⭐ 毫米波高頻元件與濾波器",
        sub: "昇達科 (3491) / 新復興 (4909)",
        margin: "48% ~ 54%",
        role: "供應低軌衛星本體與地面站 E-band/Ka-band 超高頻波導管與精密濾波器，高毛利航太級元件",
        share: "SpaceX / Kuiper / OneWeb 三大巨頭直供",
        tickers: ["3491.TW", "4909.TW"]
      },
      up_pcb: {
        id: "up_pcb", stage: 1, col: 0, row: 2,
        name: "⭐ 太空級高密度互連板 (HDI/CCL)",
        sub: "華通 (2313) / 台光電 (2383)",
        margin: "22% ~ 30%",
        role: "衛星本體內部電氣控制、相控陣天線與低損耗 CCL 核心基材，耐受劇烈太空冷熱震盪",
        share: "全球衛星本體板市佔 >70% 獨霸",
        tickers: ["2313.TW", "2383.TW", "2367.TW"]
      },
      up_laser: {
        id: "up_laser", stage: 1, col: 0, row: 3,
        name: "⚡ 星間雷射光通訊 (ISL)",
        sub: "萊德光電-KY (7717) / 聯鈞 (3450)",
        margin: "35% ~ 48%",
        role: "星鏈 V3 衛星全面配備 6~8 組雷射終端，供應精密光學收發鏡組與矽光子雷射封裝",
        share: "V3 世代交替需求暴增 200%",
        tickers: ["7717.TW", "3450.TW", "3081.TW"]
      },
      up_pa: {
        id: "up_pa", stage: 1, col: 0, row: 4,
        name: "📱 砷化鎵射頻功率放大器 (PA)",
        sub: "穩懋 (3105) / 同欣電 (6271)",
        margin: "28% ~ 33%",
        role: "提供低軌衛星直連手機 (Direct-to-Cell) 射頻功率放大器與太空抗熱陶瓷基板封裝",
        share: "全球 GaAs 代工市佔 >70%",
        tickers: ["3105.TW", "6271.TW", "5222.TW"]
      },
      up_cooling: {
        id: "up_cooling", stage: 1, col: 0, row: 5,
        name: "❄️ 晶片超高導熱均熱件與精密加工",
        sub: "健策 (3653) / 公準 (3178)",
        margin: "28% ~ 38%",
        role: "為太空資料中心伺服器晶片導出劇烈熱流，供應微通道均熱片與航太 AS9100 精密閥件",
        share: "伺服器散熱均熱片王者",
        tickers: ["3653.TW", "3178.TW"]
      },

      // 2. 中游 (Col 1)
      mid_starship: {
        id: "mid_starship", stage: 2, col: 1, row: 0,
        name: "🚀 SpaceX 重型載具 (Starship / Falcon 9)",
        sub: "SpaceX (全球商業發射霸主)",
        margin: "超高自由現金流",
        role: "獵鷹 9 號常態化高頻發射，星艦 Starship 單次入軌 150 噸，徹底將發射成本壓至 $100/kg",
        share: "全球商業入軌載荷 >85%",
        tickers: ["SpaceX (未上市)"]
      },
      mid_solAero: {
        id: "mid_solAero", stage: 2, col: 1, row: 1,
        name: "🛰️ Rocket Lab 太空太陽能與衛星平台",
        sub: "Rocket Lab (美股: RKLB / SolAero)",
        margin: "28% ~ 32%",
        role: "旗下 SolAero 為全球太空級高效率三接面砷化鎵太陽能電池霸主，配備自研 Photon 衛星平台",
        share: "全球唯二完整垂直整合太空巨頭",
        tickers: ["RKLB"]
      },
      mid_bus_v3: {
        id: "mid_bus_v3", stage: 2, col: 1, row: 2,
        name: "📡 Starlink V3 衛星本體整機",
        sub: "SpaceX 衛星製造中心 (華盛頓州)",
        margin: "高規模生產效益",
        role: "重達 1.5~2 噸之重型通訊平台，搭載大面積展開式太陽能翼、氬氣電推進與 8 組雷射終端",
        share: "累計發射超過 7,800 顆",
        tickers: ["SpaceX"]
      },
      mid_radiator: {
        id: "mid_radiator", stage: 2, col: 1, row: 3,
        name: "🧊 軌道真空熱輻射冷卻板 (Radiators)",
        sub: "太空熱管冷卻系統 / 紅外線散熱",
        margin: "航太專屬高利潤",
        role: "解決真空無空氣對流融機難題！將伺服器運算廢熱以熱管導引至背光面輻射板，以紅外線散熱至宇宙",
        share: "太空資料中心命脈剛需",
        tickers: ["奇鋐", "雙鴻", "健策"]
      },
      mid_gateway: {
        id: "mid_gateway", stage: 2, col: 1, row: 4,
        name: "🌐 地面閘道基地台 (Gateway Stations)",
        sub: "台揚 (2314) / 兆赫 (2485) / 百一 (6152)",
        margin: "12% ~ 16%",
        role: "配置大型高精度拋物面自動追蹤天線與微波收發器，將軌道數據中繼匯入全球光纖骨幹網絡",
        share: "全球數百座地面站節點",
        tickers: ["2314.TW", "2485.TW"]
      },

      // 3. 下游 (Col 2)
      down_dishy: {
        id: "down_dishy", stage: 3, col: 2, row: 0,
        name: "🏠 用戶端接收天線 (Dishy) 與特種線纜",
        sub: "啟碁 (6285) / 萬泰科 (6190) / 金寶 (2312)",
        margin: "14% ~ 22%",
        role: "相控陣列平板接收天線、WiFi 路由器整機組裝，以及抗低溫耐紫外線特種連接線纜",
        share: "全球突破 450 萬商業與家用訂閱",
        tickers: ["6285.TW", "6190.TW", "2312.TW"]
      },
      down_d2c: {
        id: "down_d2c", stage: 3, col: 2, row: 1,
        name: "📱 手機直連衛星 (Direct-to-Cell)",
        sub: "AST SpaceMobile (ASTS) / T-Mobile",
        margin: "軟體訂閱高毛利",
        role: "免換手機直接連上太空！消除全球偏鄉、大洋、荒漠與緊急救難通訊盲區",
        share: "64 平方米超巨大相控陣天線",
        tickers: ["ASTS", "TMUS"]
      },
      down_starmind: {
        id: "down_starmind", stage: 3, col: 2, row: 2,
        name: "🧠 Starmind 百萬星鏈太空 AI 超算星座",
        sub: "Elon Musk / SpaceX / xAI 運算星雲",
        margin: "零電費與零碳排優勢",
        role: "FCC 核准 100 萬顆太空節點！軌道運行 NVIDIA 伺服器，就地以恆星太陽能驅動大模型推理",
        share: "全球唯一軌道百萬超算計畫",
        tickers: ["SpaceX", "xAI"]
      },
      down_starshield: {
        id: "down_starshield", stage: 3, col: 2, row: 3,
        name: "🛡️ 美國國防星盾 (Starshield) 與專網",
        sub: "美國國防部 DoD / 太空軍專屬合約",
        margin: "百億美元軍規高毛利",
        role: "高加密抗干擾通訊、高解析對地遙測與飛彈追蹤預警，SpaceX 頂級政府國防變現旗艦",
        share: "美國防部十億級核心專案",
        tickers: ["US DoD"]
      }
    };
  }

  getTopologyLinks() {
    return [
      // 上游至中游
      { from: "up_solar", to: "mid_starship" },
      { from: "up_solar", to: "mid_bus_v3" },
      { from: "up_rf", to: "mid_bus_v3" },
      { from: "up_rf", to: "mid_gateway" },
      { from: "up_pcb", to: "mid_bus_v3" },
      { from: "up_pcb", to: "mid_gateway" },
      { from: "up_laser", to: "mid_bus_v3" },
      { from: "up_pa", to: "mid_bus_v3" },
      { from: "up_cooling", to: "mid_radiator" },

      // 中游各組裝至衛星發射與整體運作
      { from: "mid_starship", to: "mid_bus_v3" },
      { from: "mid_solAero", to: "mid_bus_v3" },
      { from: "mid_radiator", to: "mid_bus_v3" },

      // 衛星至下游應用
      { from: "mid_bus_v3", to: "down_dishy" },
      { from: "mid_bus_v3", to: "down_d2c" },
      { from: "mid_bus_v3", to: "down_starmind" },
      { from: "mid_bus_v3", to: "down_starshield" },
      { from: "mid_gateway", to: "down_dishy" }
    ];
  }

  getNodeCoords(node) {
    const colX = [30, 420, 800];
    const colWidths = [270, 270, 270];
    const x = colX[node.col];
    const w = colWidths[node.col];

    let h, gap, startY;
    if (node.col === 0) {
      h = 56;
      gap = 78;
      startY = 60;
    } else if (node.col === 1) {
      h = 60;
      gap = 96;
      startY = 66;
    } else {
      h = 68;
      gap = 120;
      startY = 72;
    }

    const y = startY + node.row * gap;

    return {
      x, y, w, h,
      outX: x + w,
      outY: y + h / 2,
      inX: x,
      inY: y + h / 2
    };
  }

  selectNode(id) {
    this.selectedNodeId = id;
    this.updateHighlight();
    this.renderInspector();
  }

  updateHighlight() {
    const selId = this.selectedNodeId;
    if (!selId) return;

    const related = new Set([selId]);
    this.links.forEach(l => {
      if (l.from === selId || l.to === selId) {
        related.add(l.from);
        related.add(l.to);
      }
    });

    const nodeEls = this.container.querySelectorAll(".sat-topo-node");
    nodeEls.forEach(el => {
      const id = el.getAttribute("data-id");
      el.classList.remove("active-node", "related-node", "dimmed");
      if (id === selId) el.classList.add("active-node");
      else if (related.has(id)) el.classList.add("related-node");
      else el.classList.add("dimmed");
    });

    const linkEls = this.container.querySelectorAll(".sat-topo-link");
    linkEls.forEach(el => {
      const from = el.getAttribute("data-from");
      const to = el.getAttribute("data-to");
      el.classList.remove("active-flow", "dimmed");
      if (from === selId || to === selId) el.classList.add("active-flow");
      else el.classList.add("dimmed");
    });
  }

  renderInspector() {
    const inspectorEl = this.container.querySelector("#satNodeInspector");
    if (!inspectorEl) return;

    const node = this.nodes[this.selectedNodeId];
    if (!node) return;

    const stageNames = [
      "🧬 上游：太空太陽能 / 毫米波高頻 / 太空 PCB / 射頻 PA",
      "⚡ 中游：SpaceX 星艦發射 / 衛星整機 / 真空熱輻射散熱",
      "☁️ 下游：用戶終端 Dishy / 手機直連 / Starmind 軌道 AI"
    ];
    const stageColors = ["#6d28d9", "#0284c7", "#059669"];
    const curColor = stageColors[node.stage - 1];

    inspectorEl.innerHTML = `
      <div class="sat-inspector-card" style="border-left: 4px solid ${curColor};">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">
          <div>
            <div style="font-size:11px; font-weight:bold; color:${curColor}; text-transform:uppercase;">
              ${stageNames[node.stage - 1]}
            </div>
            <h3 style="font-size:18px; font-weight:900; color:var(--text-main); margin-top:2px;">
              ${node.name}
            </h3>
            <div style="font-size:12px; color:var(--text-secondary); font-family:var(--font-mono); margin-top:2px;">
              代表廠商：<strong style="color:var(--text-main);">${node.sub}</strong>
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:10px; color:var(--text-muted);">預估毛利率</div>
            <div style="font-size:22px; font-weight:900; color:${curColor}; font-family:var(--font-mono);">
              ${node.margin}
            </div>
          </div>
        </div>

        <div class="sat-inspector-grid">
          <div class="sat-metric-box">
            <span class="sat-metric-label">🎯 核心技術職責與規格：</span>
            <span class="sat-metric-val">${node.role}</span>
          </div>
          <div class="sat-metric-box">
            <span class="sat-metric-label">📊 供應鏈地位與市佔優勢：</span>
            <span class="sat-metric-val" style="color:#0284c7;">${node.share}</span>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:10px; border-top:1px solid var(--border-subtle); padding-top:10px;">
          <div style="display:flex; align-items:center; gap:6px;">
            <span style="font-size:11px; color:var(--text-muted);">關聯代號：</span>
            ${node.tickers.map(t => `<span class="sat-ticker-tag">${t}</span>`).join("")}
          </div>
          <button class="sat-reset-btn" id="satResetBtn">🔄 重設全景拓撲</button>
        </div>
      </div>
    `;

    const resetBtn = inspectorEl.querySelector("#satResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        this.selectNode("up_rf");
      });
    }
  }

  render() {
    const nodes = this.nodes;
    const links = this.links;
    const stageColors = ["#6d28d9", "#0284c7", "#059669"];

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const canvasBg = isDark ? '#090d18' : '#f8fafc';
    const gridStroke = isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.04)';

    const pathsHtml = links.map(link => {
      const fromNode = nodes[link.from];
      const toNode = nodes[link.to];
      if (!fromNode || !toNode) return "";

      const c1 = this.getNodeCoords(fromNode);
      const c2 = this.getNodeCoords(toNode);
      const dx = Math.max(30, (c2.inX - c1.outX) * 0.5);
      const d = `M ${c1.outX} ${c1.outY} C ${c1.outX + dx} ${c1.outY}, ${c2.inX - dx} ${c2.inY}, ${c2.inX} ${c2.inY}`;

      return `
        <path d="${d}" 
              class="sat-topo-link" 
              data-from="${link.from}" 
              data-to="${link.to}" 
              marker-end="url(#satArrow)" />
      `;
    }).join("");

    const nodesHtml = Object.values(nodes).map(node => {
      const c = this.getNodeCoords(node);
      const color = stageColors[node.stage - 1];
      const isCore = node.id === "up_rf" || node.id === "up_pcb" || node.id === "mid_starship" || node.id === "down_starmind";

      return `
        <g class="sat-topo-node ${node.id === this.selectedNodeId ? "active-node" : ""}" 
           data-id="${node.id}"
           style="transform-origin: ${c.x + c.w / 2}px ${c.y + c.h / 2}px;">
          
          <rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="8" ry="8" 
                class="sat-node-rect ${isCore ? "sat-core-rect" : ""}" 
                style="stroke:${color};" />

          <rect x="${c.x}" y="${c.y}" width="4" height="${c.h}" rx="2" ry="2" 
                style="fill:${color};" />

          <text x="${c.x + 14}" y="${c.y + 20}" class="sat-node-title">
            ${node.name}
          </text>

          <text x="${c.x + 14}" y="${c.y + 36}" class="sat-node-sub">
            ${node.sub}
          </text>

          <text x="${c.x + c.w - 10}" y="${c.y + c.h - 8}" class="sat-node-margin" text-anchor="end" style="fill:${color}; font-size:9.5px;">
            ${node.margin.includes('%') ? '毛利: ' + node.margin : node.margin}
          </text>
        </g>
      `;
    }).join("");

    this.container.innerHTML = `
      <div class="sat-topo-section">
        <div class="sat-topo-header">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <div class="live-pill" style="display:inline-flex; margin-bottom:6px;">
                <span class="live-dot"></span>
                <span>低軌衛星 × 太空太陽能 · 軌道產業鏈脈絡</span>
              </div>
              <h2 style="font-size:20px; font-weight:900;">
                🌐 低軌衛星 (LEO) × 馬斯克太空發電全球拓撲流向圖 (Interactive Space Topology)
              </h2>
              <p style="font-size:12px; color:var(--text-secondary); margin-top:3px;">
                點選任意節點（如昇達科、華通、中美晶、SpaceX星艦、Starmind太空超算），動態點亮全鏈流向！
              </p>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="tco-mode-btn active" id="filterRfBtn">聚焦毫米波昇達科</button>
              <button class="tco-mode-btn" id="filterPcbBtn">聚焦衛星板華通</button>
              <button class="tco-mode-btn" id="filterSolarBtn">聚焦太空太陽能中美晶</button>
              <button class="tco-mode-btn" id="filterStarmindBtn">聚焦馬斯克 Starmind</button>
            </div>
          </div>
        </div>

        <div class="sat-svg-wrapper">
          <svg viewBox="0 0 1100 580" class="sat-svg-canvas">
            <defs>
              <marker id="satArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#0284c7" />
              </marker>
              <pattern id="satGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${gridStroke}" stroke-width="1"/>
              </pattern>
            </defs>

            <rect width="1100" height="580" fill="${canvasBg}" rx="10" />
            <rect width="1100" height="580" fill="url(#satGrid)" rx="10" />

            <!-- 三大欄表頭 -->
            <g class="sat-stage-headers">
              <rect x="30" y="14" width="270" height="34" rx="6" fill="${isDark ? 'rgba(139, 92, 246, 0.15)' : 'rgba(109, 40, 217, 0.08)'}" stroke="${isDark ? '#8b5cf666' : '#c4b5fd'}" />
              <text x="165" y="36" text-anchor="middle" fill="${isDark ? '#c084fc' : '#6d28d9'}" font-size="12" font-weight="800">
                🧬 1. 上游：太空太陽能 / 毫米波 / 衛星板 / 散熱
              </text>

              <rect x="420" y="14" width="270" height="34" rx="6" fill="${isDark ? 'rgba(6, 182, 212, 0.15)' : 'rgba(2, 132, 199, 0.08)'}" stroke="${isDark ? '#06b6d466' : '#7dd3fc'}" />
              <text x="555" y="36" text-anchor="middle" fill="${isDark ? '#22d3ee' : '#0284c7'}" font-size="12" font-weight="800">
                ⚡ 2. 中游：SpaceX星艦發射 / 衛星整機 / 真空冷卻
              </text>

              <rect x="800" y="14" width="270" height="34" rx="6" fill="${isDark ? 'rgba(16, 185, 129, 0.15)' : 'rgba(5, 150, 105, 0.08)'}" stroke="${isDark ? '#10b98166' : '#6ee7b7'}" />
              <text x="935" y="36" text-anchor="middle" fill="${isDark ? '#34d399' : '#059669'}" font-size="12" font-weight="800">
                ☁️ 3. 下游：地面終端 Dishy / 手機直連 / Starmind
              </text>
            </g>

            <g class="sat-links-group">${pathsHtml}</g>
            <g class="sat-nodes-group">${nodesHtml}</g>
          </svg>
        </div>

        <div id="satNodeInspector" style="margin-top:14px;"></div>
      </div>
    `;

    this.bindEvents();
    this.updateHighlight();
    this.renderInspector();
  }

  bindEvents() {
    const nodeEls = this.container.querySelectorAll(".sat-topo-node");
    nodeEls.forEach(el => {
      el.addEventListener("click", () => {
        const id = el.getAttribute("data-id");
        this.selectNode(id);
      });
    });

    const quickBtns = [
      { el: this.container.querySelector("#filterRfBtn"), id: "up_rf" },
      { el: this.container.querySelector("#filterPcbBtn"), id: "up_pcb" },
      { el: this.container.querySelector("#filterSolarBtn"), id: "up_solar" },
      { el: this.container.querySelector("#filterStarmindBtn"), id: "down_starmind" }
    ];

    quickBtns.forEach(item => {
      if (item.el) {
        item.el.addEventListener("click", () => {
          quickBtns.forEach(b => b.el && b.el.classList.remove("active"));
          item.el.classList.add("active");
          this.selectNode(item.id);
        });
      }
    });
  }
}

window.SatelliteVisualizer = SatelliteVisualizer;
