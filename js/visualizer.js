/**
 * 低軌衛星與太空發電互動拓撲視覺化引擎 (升級全景雙軸版)
 * (LEO Satellite & Space-Based Solar Power Interactive Topology Engine v2)
 */

class SatelliteVisualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.selectedNodeId = null; // 預設顯示完整全景，所有上下游節點與連線清楚呈現
    this.activeTrackFilter = "all"; // 'all' | 'power' | 'comm' | 'node'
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
        id: "up_solar", stage: 1, track: "power", col: 0, row: 0,
        name: "☀️ 太空太陽能與鈣鈦礦電池",
        sub: "中美晶(5483) · 元晶(6443) · 盟立(2464)",
        margin: "25% ~ 36%",
        role: "提供次世代抗輻射高轉換率 (30%+) 鈣鈦礦矽晶疊層電池，為軌道 AI 資料中心供給無窮恆星電能",
        share: "航太 Tier 7 認證 · 首批卡位",
        tickers: ["5483.TW", "6443.TW", "2464.TW", "6244.TW"]
      },
      up_cooling: {
        id: "up_cooling", stage: 1, track: "power", col: 0, row: 1,
        name: "❄️ 超高導熱均熱片與航太閥件",
        sub: "健策(3653) · 公準(3178) · 協易機(4533)",
        margin: "28% ~ 38%",
        role: "為太空資料中心伺服器晶片導出劇烈熱流至輻射板，供應微通道均熱片與航太 AS9100 精密閥件",
        share: "伺服器散熱均熱片王者",
        tickers: ["3653.TW", "3178.TW", "4533.TW"]
      },
      up_rf: {
        id: "up_rf", stage: 1, track: "comm", col: 0, row: 2,
        name: "⭐ 毫米波高頻元件與濾波器",
        sub: "昇達科(3491) · 新復興(4909)",
        margin: "48% ~ 54%",
        role: "供應低軌衛星本體與地面站 E-band/Ka-band 超高頻波導管與精密濾波器，高毛利航太級元件",
        share: "SpaceX / Kuiper / OneWeb 三大巨頭直供",
        tickers: ["3491.TW", "4909.TW"]
      },
      up_pcb: {
        id: "up_pcb", stage: 1, track: "comm", col: 0, row: 3,
        name: "⭐ 太空級高密度互連板 (HDI/CCL)",
        sub: "華通(2313) · 台光電(2383) · 耀華(2367)",
        margin: "22% ~ 30%",
        role: "衛星本體內部電氣控制、相控陣天線與低損耗 CCL 核心基材，耐受劇烈太空冷熱震盪",
        share: "全球衛星本體板市佔 >70% 獨霸",
        tickers: ["2313.TW", "2383.TW", "2367.TW", "2355.TW"]
      },
      up_laser: {
        id: "up_laser", stage: 1, track: "comm", col: 0, row: 4,
        name: "⚡ 星間雷射光通訊 (ISL)",
        sub: "萊德光電-KY(7717) · 聯鈞(3450) · 聯亞(3081)",
        margin: "35% ~ 48%",
        role: "星鏈 V3 衛星全面配備 6~8 組雷射終端，供應精密光學收發鏡組與矽光子雷射封裝",
        share: "V3 世代交替需求暴增 200%",
        tickers: ["7717.TW", "3450.TW", "3081.TW"]
      },
      up_pa: {
        id: "up_pa", stage: 1, track: "comm", col: 0, row: 5,
        name: "📱 砷化鎵射頻功率放大器 (PA)",
        sub: "穩懋(3105) · 同欣電(6271) · 全訊(5222)",
        margin: "28% ~ 33%",
        role: "提供低軌衛星直連手機 (Direct-to-Cell) 射頻功率放大器與太空抗熱陶瓷基板封裝",
        share: "全球 GaAs 代工市佔 >70%",
        tickers: ["3105.TW", "6271.TW", "5222.TW"]
      },

      // 2. 中游 (Col 1)
      mid_solAero: {
        id: "mid_solAero", stage: 2, track: "power", col: 1, row: 0,
        name: "🔋 展開式太空太陽能翼與能源平台",
        sub: "Rocket Lab (RKLB) · Redwire (RDW) · FSLR",
        margin: "28% ~ 32%",
        role: "旗下 SolAero 為全球太空級三接面砷化鎵太陽能電池霸主，Redwire ROSA 捲軸太陽能翼直供軌道能源",
        share: "全球太空能源系統核心整合商",
        tickers: ["RKLB", "RDW", "FSLR"]
      },
      mid_radiator: {
        id: "mid_radiator", stage: 2, track: "power", col: 1, row: 1,
        name: "🧊 軌道真空熱輻射冷卻板 (Radiators)",
        sub: "奇鋐(3017) · 雙鴻(3324) · 太空紅外散熱系統",
        margin: "航太專屬高利潤",
        role: "解決真空無空氣對流融機難題！將伺服器運算廢熱以熱管導引至背光面輻射板，以紅外線散熱至宇宙",
        share: "太空資料中心命脈剛需",
        tickers: ["3017.TW", "3324.TW", "3653.TW"]
      },
      mid_starship: {
        id: "mid_starship", stage: 2, track: "both", col: 1, row: 2,
        name: "🚀 重型火箭發射載具 (Starship / Falcon 9)",
        sub: "SpaceX (全球商業發射霸主)",
        margin: "入軌 <$100/kg",
        role: "獵鷹 9 號常態化高頻發射，星艦 Starship 單次入軌 150 噸，徹底將發射成本壓至 $100/kg 以下",
        share: "全球商業入軌載荷 >85%",
        tickers: ["SpaceX (未上市)", "RKLB"]
      },
      mid_bus_v3: {
        id: "mid_bus_v3", stage: 2, track: "both", col: 1, row: 3,
        name: "🛰️ Starlink V3 / Starmind 衛星整機",
        sub: "SpaceX 衛星製造中心 · 軌道 AI 伺服器整合",
        margin: "高規模量產效益",
        role: "重達 1.5~3 噸之重型通訊與算力平台，搭載大面積太陽能翼、氬氣電推進與 8 組雷射終端",
        share: "在軌衛星突破 7,800 顆",
        tickers: ["SpaceX"]
      },
      mid_gateway: {
        id: "mid_gateway", stage: 2, track: "comm", col: 1, row: 4,
        name: "🌐 地面閘道基地台 (Gateway Stations)",
        sub: "台揚(2314) · 兆赫(2485) · 百一(6152)",
        margin: "12% ~ 16%",
        role: "配置大型高精度拋物面自動追蹤天線與微波收發器，將軌道數據中繼匯入全球光纖骨幹網絡",
        share: "全球數百座地面站節點",
        tickers: ["2314.TW", "2485.TW", "6152.TW"]
      },

      // 3. 下游 (Col 2)
      down_starmind: {
        id: "down_starmind", stage: 3, track: "power", col: 2, row: 0,
        name: "🧠 Starmind 百萬星鏈太空 AI 資料中心",
        sub: "Elon Musk / SpaceX / xAI 運算星雲",
        margin: "零電費 · 零水耗",
        role: "FCC 核准 100 萬顆太空節點！軌道運行 NVIDIA 伺服器，就地以 1,361 W/m² 恆星太陽能驅動大模型推理",
        share: "全球唯一軌道百萬超算計畫",
        tickers: ["SpaceX", "xAI"]
      },
      down_d2c: {
        id: "down_d2c", stage: 3, track: "comm", col: 2, row: 1,
        name: "📱 手機直連衛星 (Direct-to-Cell)",
        sub: "AST SpaceMobile (ASTS) · T-Mobile",
        margin: "軟體訂閱高毛利",
        role: "免換手機直接連上太空！消除全球偏鄉、大洋、荒漠與緊急救難通訊盲區",
        share: "64 平方米超巨大相控陣天線",
        tickers: ["ASTS", "TMUS"]
      },
      down_dishy: {
        id: "down_dishy", stage: 3, track: "comm", col: 2, row: 2,
        name: "🏠 用戶端接收器 (Dishy) 與特種線纜",
        sub: "啟碁(6285) · 萬泰科(6190) · 金寶(2312)",
        margin: "14% ~ 22%",
        role: "相控陣列平板接收天線、WiFi 路由器整機組裝，以及抗低溫耐紫外線特種連接線纜",
        share: "全球突破 450 萬商業與家用訂閱",
        tickers: ["6285.TW", "6190.TW", "2312.TW", "3138.TW"]
      },
      down_starshield: {
        id: "down_starshield", stage: 3, track: "both", col: 2, row: 3,
        name: "🛡️ 美國國防星盾 (Starshield) 專網",
        sub: "美國國防部 DoD / 太空軍專屬合約",
        margin: "百億美元軍規高利",
        role: "高加密抗干擾通訊、高解析對地遙測與飛彈追蹤預警，SpaceX 頂級政府國防變現旗艦",
        share: "美國防部十億級核心專案",
        tickers: ["US DoD"]
      }
    };
  }

  getTopologyLinks() {
    return [
      // 太空發電與真空散熱動線 (track: 'power')
      { from: "up_solar", to: "mid_solAero", track: "power" },
      { from: "up_solar", to: "mid_bus_v3", track: "power" },
      { from: "up_cooling", to: "mid_radiator", track: "power" },
      { from: "mid_solAero", to: "down_starmind", track: "power" },
      { from: "mid_radiator", to: "down_starmind", track: "power" },
      { from: "mid_starship", to: "down_starmind", track: "power" },
      { from: "mid_bus_v3", to: "down_starmind", track: "power" },

      // 低軌衛星通訊動線 (track: 'comm')
      { from: "up_rf", to: "mid_bus_v3", track: "comm" },
      { from: "up_rf", to: "mid_gateway", track: "comm" },
      { from: "up_pcb", to: "mid_bus_v3", track: "comm" },
      { from: "up_pcb", to: "mid_gateway", track: "comm" },
      { from: "up_laser", to: "mid_bus_v3", track: "comm" },
      { from: "up_pa", to: "mid_bus_v3", track: "comm" },
      { from: "mid_starship", to: "down_starshield", track: "comm" },
      { from: "mid_bus_v3", to: "down_d2c", track: "comm" },
      { from: "mid_bus_v3", to: "down_dishy", track: "comm" },
      { from: "mid_bus_v3", to: "down_starshield", track: "comm" },
      { from: "mid_gateway", to: "down_dishy", track: "comm" }
    ];
  }

  getNodeCoords(node) {
    const colX = [28, 444, 860];
    const colWidths = [312, 312, 312];
    const x = colX[node.col];
    const w = colWidths[node.col];

    let h, gap, startY;
    if (node.col === 0) {
      h = 78;
      gap = 94;
      startY = 74;
    } else if (node.col === 1) {
      h = 84;
      gap = 112;
      startY = 82;
    } else {
      h = 96;
      gap = 140;
      startY = 92;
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
    this.activeTrackFilter = "node";
    this.syncFilterButtons(null);
    this.updateHighlight();
    this.renderInspector();
  }

  setTrackFilter(track) {
    this.activeTrackFilter = track;
    this.selectedNodeId = null;
    this.syncFilterButtons(track);
    this.updateHighlight();
    this.renderInspector();
  }

  syncFilterButtons(activeKey) {
    const btns = this.container.querySelectorAll(".topo-filter-btn");
    btns.forEach(btn => {
      const k = btn.getAttribute("data-filter");
      btn.classList.toggle("active", k === activeKey);
    });
  }

  updateHighlight() {
    const nodeEls = this.container.querySelectorAll(".sat-topo-node");
    const linkEls = this.container.querySelectorAll(".sat-topo-link");

    // 1. 完整全景模式：所有節點與連線皆保持清晰明亮
    if (this.activeTrackFilter === "all") {
      nodeEls.forEach(el => el.classList.remove("active-node", "related-node", "dimmed"));
      linkEls.forEach(el => el.classList.remove("active-flow", "dimmed"));
      return;
    }

    // 2. 雙主軸篩選模式 (太空發電鏈 / 低軌通訊鏈)
    if (this.activeTrackFilter === "power" || this.activeTrackFilter === "comm") {
      const targetTrack = this.activeTrackFilter;
      nodeEls.forEach(el => {
        const id = el.getAttribute("data-id");
        const node = this.nodes[id];
        el.classList.remove("active-node", "related-node", "dimmed");
        if (node && (node.track === targetTrack || node.track === "both")) {
          el.classList.add("related-node");
        } else {
          el.classList.add("dimmed");
        }
      });
      linkEls.forEach(el => {
        const tr = el.getAttribute("data-track");
        el.classList.remove("active-flow", "dimmed");
        if (tr === targetTrack) el.classList.add("active-flow");
        else el.classList.add("dimmed");
      });
      return;
    }

    // 3. 單一節點聚焦模式 (含上游來源與下游去向)
    const selId = this.selectedNodeId;
    if (!selId) return;

    const related = new Set([selId]);
    this.links.forEach(l => {
      if (l.from === selId || l.to === selId) {
        related.add(l.from);
        related.add(l.to);
      }
    });

    nodeEls.forEach(el => {
      const id = el.getAttribute("data-id");
      el.classList.remove("active-node", "related-node", "dimmed");
      if (id === selId) el.classList.add("active-node");
      else if (related.has(id)) el.classList.add("related-node");
      else el.classList.add("dimmed");
    });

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

    // 若處於全景或雙軸總覽模式，顯示雙軸流向摘要提示卡片
    if (!this.selectedNodeId) {
      const modeTitle = this.activeTrackFilter === "power"
        ? "☀️ 目前聚焦：馬斯克「太空發電 × 真空散熱」產業鏈主軸"
        : this.activeTrackFilter === "comm"
          ? "📡 目前聚焦：「低軌衛星通訊 (Starlink V3 / Direct-to-Cell)」產業鏈主軸"
          : "🌐 完整上中下游全景模式（點選圖中任一節點卡片，即可獨立點亮該節點的上下游供應關係）";

      inspectorEl.innerHTML = `
        <div class="sat-inspector-card" style="border-left: 4px solid #4338ca;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div>
              <div style="font-size:13.5px; font-weight:900; color:var(--text-main);">${modeTitle}</div>
              <div style="font-size:12px; color:var(--text-secondary); margin-top:4px;">
                <span style="color:#d97706; font-weight:800;">━━▶ 金色虛線：</span>馬斯克太空太陽能發電與真空散熱鏈（中美晶/元晶/盟立/健策 ➔ Rocket Lab/奇鋐雙鴻/星艦 ➔ Starmind 太空超算）<br>
                <span style="color:#0284c7; font-weight:800;">━━▶ 藍色實線：</span>低軌衛星高頻通訊鏈（昇達科/華通/台光電/萊德/穩懋 ➔ Starlink V3/地面站 ➔ 啟碁/萬泰科/手機直連）
              </div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const node = this.nodes[this.selectedNodeId];
    if (!node) return;

    const stageNames = [
      "🧬 1. 上游：關鍵材料 / 太空太陽能 / 高頻通訊元件",
      "⚡ 2. 中游：重型星艦發射 / 衛星整機 / 真空散熱",
      "☁️ 3. 下游：用戶終端 Dishy / 手機直連 / Starmind 軌道 AI"
    ];
    const curColor = node.track === "power" ? "#d97706" : node.stage === 1 ? "#6d28d9" : node.stage === 2 ? "#0284c7" : "#059669";

    // 找出上游來源與下游去向名稱
    const upstreamNames = this.links.filter(l => l.to === node.id).map(l => this.nodes[l.from]?.name).filter(Boolean);
    const downstreamNames = this.links.filter(l => l.from === node.id).map(l => this.nodes[l.to]?.name).filter(Boolean);

    inspectorEl.innerHTML = `
      <div class="sat-inspector-card" style="border-left: 4px solid ${curColor};">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:10px;">
          <div>
            <div style="font-size:11px; font-weight:bold; color:${curColor};">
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
            <div style="font-size:10px; color:var(--text-muted);">預估毛利 / 核心優勢</div>
            <div style="font-size:21px; font-weight:900; color:${curColor}; font-family:var(--font-mono);">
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
            <span class="sat-metric-label">📊 供應鏈地位與上下游流向：</span>
            <span class="sat-metric-val" style="color:#0284c7;">${node.share}</span>
            <div style="font-size:11px; color:var(--text-secondary); margin-top:4px;">
              ${upstreamNames.length ? `⬆️ 上游來源：${upstreamNames.join("、")}<br>` : ""}
              ${downstreamNames.length ? `⬇️ 下游供應：${downstreamNames.join("、")}` : ""}
            </div>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-top:10px; border-top:1px solid var(--border-subtle); padding-top:10px;">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span style="font-size:11px; color:var(--text-muted);">關聯代號：</span>
            ${node.tickers.map(t => `<span class="sat-ticker-tag">${t}</span>`).join("")}
          </div>
          <button class="sat-reset-btn" id="satResetBtn">🌐 恢復完整上中下游全景</button>
        </div>
      </div>
    `;

    const resetBtn = inspectorEl.querySelector("#satResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        this.setTrackFilter("all");
      });
    }
  }

  render() {
    const nodes = this.nodes;
    const links = this.links;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const canvasBg = isDark ? '#090d18' : '#f8fafc';
    const gridStroke = isDark ? 'rgba(255, 255, 255, 0.025)' : 'rgba(15, 23, 42, 0.035)';

    const pathsHtml = links.map(link => {
      const fromNode = nodes[link.from];
      const toNode = nodes[link.to];
      if (!fromNode || !toNode) return "";

      const c1 = this.getNodeCoords(fromNode);
      const c2 = this.getNodeCoords(toNode);
      const dx = Math.max(36, (c2.inX - c1.outX) * 0.5);
      const d = `M ${c1.outX} ${c1.outY} C ${c1.outX + dx} ${c1.outY}, ${c2.inX - dx} ${c2.inY}, ${c2.inX - 4} ${c2.inY}`;
      const isPower = link.track === "power";
      const strokeColor = isPower ? "#d97706" : "#0284c7";
      const marker = isPower ? "url(#satArrowPower)" : "url(#satArrowComm)";
      const dashAttr = isPower ? 'stroke-dasharray="6 3"' : "";

      return `
        <path d="${d}" 
              class="sat-topo-link ${isPower ? "sat-link-power" : "sat-link-comm"}" 
              data-from="${link.from}" 
              data-to="${link.to}"
              data-track="${link.track}"
              style="stroke:${strokeColor};"
              ${dashAttr}
              marker-end="${marker}" />
      `;
    }).join("");

    const nodesHtml = Object.values(nodes).map(node => {
      const c = this.getNodeCoords(node);
      const isPower = node.track === "power";
      const color = isPower ? "#d97706" : node.stage === 1 ? "#6d28d9" : node.stage === 2 ? "#0284c7" : "#059669";
      const isCore = node.id === "up_solar" || node.id === "up_rf" || node.id === "up_pcb" || node.id === "mid_starship" || node.id === "down_starmind";

      return `
        <g class="sat-topo-node ${node.id === this.selectedNodeId ? "active-node" : ""}" 
           data-id="${node.id}"
           style="transform-origin: ${c.x + c.w / 2}px ${c.y + c.h / 2}px;">
          
          <rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="9" ry="9" 
                class="sat-node-rect ${isCore ? "sat-core-rect" : ""}" 
                style="stroke:${color};" />

          <rect x="${c.x}" y="${c.y}" width="5" height="${c.h}" rx="2.5" ry="2.5" 
                style="fill:${color};" />

          <text x="${c.x + 15}" y="${c.y + 24}" class="sat-node-title" style="font-size:12.5px;">
            ${node.name}
          </text>

          <text x="${c.x + 15}" y="${c.y + 44}" class="sat-node-sub" style="font-size:10.5px;">
            ${node.sub}
          </text>

          <text x="${c.x + c.w - 12}" y="${c.y + c.h - 10}" class="sat-node-margin" text-anchor="end" style="fill:${color}; font-size:10px;">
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
                <span>互動式上中下游拓撲 · 雙主軸動態點亮</span>
              </div>
              <h2 style="font-size:19px; font-weight:900;">
                🔗 互動式上下游供應鏈動態流向圖（點選任意節點追蹤供應關係）
              </h2>
              <p style="font-size:12px; color:var(--text-secondary); margin-top:3px;">
                上方可一鍵切換「完整全景」、「太空發電主軸」或「低軌通訊主軸」；直接點選任一張廠商卡片可查看毛利率、股票代號與上下游對應！
              </p>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="tco-mode-btn topo-filter-btn active" data-filter="all" id="filterAllBtn">🌐 完整全景</button>
              <button class="tco-mode-btn topo-filter-btn" data-filter="power" id="filterPowerBtn">☀️ 馬斯克太空發電鏈</button>
              <button class="tco-mode-btn topo-filter-btn" data-filter="comm" id="filterCommBtn">📡 低軌衛星通訊鏈</button>
              <button class="tco-mode-btn topo-filter-btn" data-filter="up_rf" id="filterRfBtn">聚焦昇達科</button>
              <button class="tco-mode-btn topo-filter-btn" data-filter="up_pcb" id="filterPcbBtn">聚焦華通</button>
              <button class="tco-mode-btn topo-filter-btn" data-filter="down_starmind" id="filterStarmindBtn">聚焦 Starmind</button>
            </div>
          </div>
        </div>

        <div class="sat-svg-wrapper">
          <svg viewBox="0 0 1200 660" class="sat-svg-canvas">
            <defs>
              <marker id="satArrowPower" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#d97706" />
              </marker>
              <marker id="satArrowComm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#0284c7" />
              </marker>
              <pattern id="satGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${gridStroke}" stroke-width="1"/>
              </pattern>
            </defs>

            <rect width="1200" height="660" fill="${canvasBg}" rx="10" />
            <rect width="1200" height="660" fill="url(#satGrid)" rx="10" />

            <!-- 三大欄表頭與流向大箭頭 -->
            <g class="sat-stage-headers">
              <rect x="28" y="16" width="312" height="40" rx="8" fill="${isDark ? 'rgba(139, 92, 246, 0.16)' : 'rgba(109, 40, 217, 0.09)'}" stroke="${isDark ? '#8b5cf666' : '#c4b5fd'}" />
              <text x="184" y="41" text-anchor="middle" fill="${isDark ? '#c084fc' : '#5b21b6'}" font-size="13" font-weight="800">
                🧬 1. 上游：太空太陽能 / 毫米波 / 衛星板
              </text>

              <polygon points="366,30 398,30 398,23 416,36 398,49 398,42 366,42" fill="${isDark ? '#334155' : '#cbd5e1'}" />

              <rect x="444" y="16" width="312" height="40" rx="8" fill="${isDark ? 'rgba(6, 182, 212, 0.16)' : 'rgba(2, 132, 199, 0.09)'}" stroke="${isDark ? '#06b6d466' : '#7dd3fc'}" />
              <text x="600" y="41" text-anchor="middle" fill="${isDark ? '#22d3ee' : '#0369a1'}" font-size="13" font-weight="800">
                ⚡ 2. 中游：星艦發射 / 衛星整機 / 真空散熱
              </text>

              <polygon points="782,30 814,30 814,23 832,36 814,49 814,42 782,42" fill="${isDark ? '#334155' : '#cbd5e1'}" />

              <rect x="860" y="16" width="312" height="40" rx="8" fill="${isDark ? 'rgba(16, 185, 129, 0.16)' : 'rgba(5, 150, 105, 0.09)'}" stroke="${isDark ? '#10b98166' : '#6ee7b7'}" />
              <text x="1016" y="41" text-anchor="middle" fill="${isDark ? '#34d399' : '#047857'}" font-size="13" font-weight="800">
                ☁️ 3. 下游：軌道 AI / 手機直連 / 地面終端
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

    const btnAll = this.container.querySelector("#filterAllBtn");
    const btnPower = this.container.querySelector("#filterPowerBtn");
    const btnComm = this.container.querySelector("#filterCommBtn");
    const btnRf = this.container.querySelector("#filterRfBtn");
    const btnPcb = this.container.querySelector("#filterPcbBtn");
    const btnStarmind = this.container.querySelector("#filterStarmindBtn");

    if (btnAll) btnAll.addEventListener("click", () => this.setTrackFilter("all"));
    if (btnPower) btnPower.addEventListener("click", () => this.setTrackFilter("power"));
    if (btnComm) btnComm.addEventListener("click", () => this.setTrackFilter("comm"));
    if (btnRf) btnRf.addEventListener("click", () => { this.selectNode("up_rf"); this.syncFilterButtons("up_rf"); });
    if (btnPcb) btnPcb.addEventListener("click", () => { this.selectNode("up_pcb"); this.syncFilterButtons("up_pcb"); });
    if (btnStarmind) btnStarmind.addEventListener("click", () => { this.selectNode("down_starmind"); this.syncFilterButtons("down_starmind"); });
  }
}

window.SatelliteVisualizer = SatelliteVisualizer;
