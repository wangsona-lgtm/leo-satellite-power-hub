/**
 * 太空軌道 AI 資料中心 vs. 地面傳統 AI 資料中心 3 年 TCO 成本效益與電能試算引擎
 * (Orbital AI Datacenter vs. Ground AI Datacenter 3-Year TCO & Energy Calculator)
 */

class SpaceTcoCalculator {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.gpuCount = 10000; // 預設 10,000 顆 AI 晶片 (相當於一座大型 GB300 超算叢集)
    this.launchCostPerKg = 120; // Starship 星艦目標發射成本每公斤 120 美元
    this.powerPriceGround = 0.098; // 地面工業電價每度 0.098 美元
    this.years = 3; // 3 年運維週期
    this.init();
  }

  init() {
    if (!this.container) return;
    this.render();
  }

  setGpuCount(count) {
    this.gpuCount = parseInt(count, 10);
    this.render();
  }

  setLaunchCost(cost) {
    this.launchCostPerKg = parseInt(cost, 10);
    this.render();
  }

  calculate() {
    const n = this.gpuCount;

    // 1. 地面傳統 AI 資料中心 (Ground Datacenter)
    const chipCostPerUnit = 32000; // 單晶片採購價
    const groundServerChassisPerChip = 4000; // 伺服器主板、機殼與水冷
    const groundHardwareTotal = n * (chipCostPerUnit + groundServerChassisPerChip);

    // 地面電耗：單晶片等效 1000W，PUE 1.25 (散熱冷卻耗電)
    const groundPowerKw = (n * 1000 * 1.25) / 1000; // 總千瓦數
    const groundElectricityKwh3Y = groundPowerKw * 24 * 365 * this.years;
    const groundPowerCost = groundElectricityKwh3Y * this.powerPriceGround;

    // 地面土地、變電所、機房土建與水資源冷卻費用 (按規模分攤)
    const groundFacilityCost = n * 2500;
    const groundWaterCarbonCost = n * 800; // 水冷補水與碳稅費用
    const groundTotalTco = groundHardwareTotal + groundPowerCost + groundFacilityCost + groundWaterCarbonCost;

    // 2. 馬斯克 Starmind 太空軌道 AI 資料中心 (Orbital Datacenter)
    // 太空級抗輻射加固晶片與輕量鈦合金機箱
    const spaceChipCost = chipCostPerUnit * 1.15; // 抗輻射加固溢價 15%
    const spaceChassisPerChip = 3200; // 輕量化碳纖維機箱
    const spaceHardwareTotal = n * (spaceChipCost + spaceChassisPerChip);

    // 發射成本：每顆運算節點 (含散熱板與折疊太陽能) 重量約 45 kg
    const totalWeightKg = n * 45;
    const totalLaunchCost = totalWeightKg * this.launchCostPerKg;

    // 太空太陽能板與折疊機構成本 (每千瓦發電約 800 美元)
    const spaceSolarCost = n * 1200;

    // 軌道真空熱輻射板 (Radiator) 散熱系統成本
    const spaceRadiatorCost = n * 950;

    // 太空運維電費：$0 (恆星太陽能無限免費！)
    const spaceElectricityCost = 0;
    // 太空土地與水冷耗費：$0 (無土地審批、無冷卻水消耗！)
    const spaceWaterLandCost = 0;

    const spaceTotalTco = spaceHardwareTotal + totalLaunchCost + spaceSolarCost + spaceRadiatorCost + spaceElectricityCost;

    // 3. 節省效益
    const savingsUsd = groundTotalTco - spaceTotalTco;
    const savingsPct = ((savingsUsd / groundTotalTco) * 100).toFixed(1);
    const savingsTwdBillion = ((savingsUsd * 32.2) / 1000000000).toFixed(1);
    const savedKwhMillion = (groundElectricityKwh3Y / 1000000).toFixed(1);
    const savedWaterTons = (n * 24 * 365 * 3 * 0.008).toFixed(0); // 蒸發冷卻水消耗 (噸)

    return {
      n,
      launchCost: this.launchCostPerKg,
      ground: {
        hardware: groundHardwareTotal,
        power: groundPowerCost,
        facility: groundFacilityCost,
        waterCarbon: groundWaterCarbonCost,
        total: groundTotalTco
      },
      space: {
        hardware: spaceHardwareTotal,
        launch: totalLaunchCost,
        solar: spaceSolarCost,
        radiator: spaceRadiatorCost,
        power: spaceElectricityCost,
        total: spaceTotalTco,
        weightKg: totalWeightKg
      },
      savingsUsd,
      savingsPct,
      savingsTwdBillion,
      savedKwhMillion,
      savedWaterTons
    };
  }

  render() {
    const res = this.calculate();

    this.container.innerHTML = `
      <div class="tco-calc-wrapper">
        <!-- 頂部看板 -->
        <div class="tco-header-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:14px;">
            <div>
              <div class="live-pill" style="display:inline-flex; margin-bottom:6px;">
                <span class="live-dot"></span>
                <span>量化財務模型 · 3 年運維總持有成本 (TCO)</span>
              </div>
              <h2 style="font-size:20px; font-weight:900;">
                🛰️ 太空軌道 AI 資料中心 vs. 地面傳統機房 3 年 TCO 與電能效益試算器
              </h2>
              <p style="font-size:12px; color:var(--text-secondary); margin-top:3px; max-width:850px;">
                為什麼馬斯克要大費周章把 AI 資料中心送上太空？因為在數萬顆晶片規模下，太空中<strong>零電費、零水耗、零土地審批</strong>的巨大經濟效益，足以徹底打平星艦的火箭發射成本，在 3 年內替科技巨頭省下<strong>數億至數十億美元</strong>！
              </p>
            </div>

            <!-- 核心省錢 Badge -->
            <div class="tco-savings-badge">
              <div style="font-size:11px; color:var(--text-secondary);">預估 3 年總營運成本淨節省</div>
              <div style="font-size:26px; font-weight:900; color:#059669; font-family:var(--font-mono);">
                $${(res.savingsUsd / 100000000).toFixed(2)} 億美元
              </div>
              <div style="font-size:11.5px; color:#d97706; font-weight:bold;">
                約合新台幣 ${res.savingsTwdBillion} 億元 (-${res.savingsPct}%)
              </div>
            </div>
          </div>
        </div>

        <!-- 互動控制條 -->
        <div class="tco-controls-panel">
          <div class="tco-control-item">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <label style="font-size:13px; font-weight:700; color:var(--text-main);">
                🎛️ 部署 AI 晶片總規模 (Cluster Scale)：
              </label>
              <span style="font-size:18px; font-weight:900; color:#0284c7; font-family:var(--font-mono);">
                ${res.n.toLocaleString()} 顆晶片
              </span>
            </div>
            <input type="range" id="gpuCountSlider" min="2000" max="50000" step="2000" value="${res.n}" class="tco-slider">
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--text-muted); margin-top:4px;">
              <span>2,000 顆 (微型軌道節點)</span>
              <span>10,000 顆 (標準太空機房)</span>
              <span>25,000 顆 (旗艦星鏈叢集)</span>
              <span>50,000 顆 (超級軌道星雲)</span>
            </div>
          </div>

          <div class="tco-control-item" style="max-width:320px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <label style="font-size:13px; font-weight:700; color:var(--text-main);">
                🚀 Starship 星艦每公斤發射成本：
              </label>
              <span style="font-size:18px; font-weight:900; color:#6d28d9; font-family:var(--font-mono);">
                $${res.launchCost} / kg
              </span>
            </div>
            <input type="range" id="launchCostSlider" min="50" max="300" step="10" value="${res.launchCost}" class="tco-slider">
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--text-muted); margin-top:4px;">
              <span>$50/kg (成熟期極致)</span>
              <span>$120/kg (初期商業目標)</span>
              <span>$300/kg (保守過渡期)</span>
            </div>
          </div>
        </div>

        <!-- 兩大陣營對決卡片 -->
        <div class="tco-compare-grid">
          <!-- 地面 AI 機房 -->
          <div class="tco-card" style="border-top:3px solid #e11d48;">
            <div class="tco-card-header">
              <div>
                <h4 style="font-size:16px; font-weight:900; color:var(--text-main);">🏢 地面傳統 AI 資料中心 (Ground)</h4>
                <div style="font-size:11px; color:var(--text-muted);">面臨嚴重的缺電、缺水與變電所擴建死局</div>
              </div>
              <span class="fin-badge-red">高能耗代價</span>
            </div>

            <div class="tco-metric-main">
              <div style="font-size:11px; color:var(--text-muted);">3 年總持有成本 (Total TCO)</div>
              <div style="font-size:24px; font-weight:900; color:#e11d48; font-family:var(--font-mono);">
                $${(res.ground.total / 100000000).toFixed(2)} 億美元
              </div>
              <div style="font-size:11px; color:var(--text-secondary); margin-top:2px;">
                累計消耗地面電能：<strong style="color:var(--text-main);">${res.savedKwhMillion} 萬度電</strong>
              </div>
            </div>

            <div class="tco-breakdown-list">
              <div class="tco-breakdown-row">
                <span style="color:var(--text-secondary);">💻 晶片與伺服器硬體：</span>
                <strong style="font-family:var(--font-mono);">$${(res.ground.hardware / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row">
                <span style="color:#e11d48;">⚡ 3 年電力費用 (PUE 1.25)：</span>
                <strong style="color:#e11d48; font-family:var(--font-mono);">$${(res.ground.power / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row">
                <span style="color:var(--text-secondary);">🏗️ 變電所與機房土建分攤：</span>
                <strong style="font-family:var(--font-mono);">$${(res.ground.facility / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row">
                <span style="color:var(--text-secondary);">💧 冷卻水耗水與排碳費：</span>
                <strong style="font-family:var(--font-mono);">$${(res.ground.waterCarbon / 1000000).toFixed(1)} M</strong>
              </div>
            </div>

            <div class="tco-card-footer" style="color:var(--text-muted);">
              ⚠️ 致命痛點：大型科技巨頭因電網排隊審批需等待 4~7 年，面臨「有卡無電」的嚴重瓶頸。
            </div>
          </div>

          <!-- 太空軌道 AI 機房 -->
          <div class="tco-card" style="border-top:3px solid #059669;">
            <div class="tco-card-header">
              <div>
                <h4 style="font-size:16px; font-weight:900; color:var(--text-main);">🛰️ Starmind 太空軌道 AI 資料中心 (Orbital)</h4>
                <div style="font-size:11px; color:var(--text-muted);">零電費、零水耗、利用 1,361 W/m² 無窮恆星太陽能</div>
              </div>
              <span class="fin-badge-green">未來終極解方</span>
            </div>

            <div class="tco-metric-main">
              <div style="font-size:11px; color:var(--text-muted);">3 年總持有成本 (Total TCO)</div>
              <div style="font-size:24px; font-weight:900; color:#059669; font-family:var(--font-mono);">
                $${(res.space.total / 100000000).toFixed(2)} 億美元
              </div>
              <div style="font-size:11px; color:#059669; margin-top:2px;">
                發射總酬載重量：<strong style="font-family:var(--font-mono);">${(res.space.weightKg / 1000).toFixed(1)} 公噸</strong> (約 ${(res.space.weightKg / 150000).toFixed(1)} 趟星艦)
              </div>
            </div>

            <div class="tco-breakdown-list">
              <div class="tco-breakdown-row">
                <span style="color:var(--text-secondary);">🛡️ 抗輻射加固伺服器硬體：</span>
                <strong style="font-family:var(--font-mono);">$${(res.space.hardware / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row">
                <span style="color:#6d28d9;">🚀 Starship 星艦入軌發射費：</span>
                <strong style="color:#6d28d9; font-family:var(--font-mono);">$${(res.space.launch / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row">
                <span style="color:var(--text-secondary);">☀️ 展開式鈣鈦礦太陽能陣列：</span>
                <strong style="font-family:var(--font-mono);">$${(res.space.solar / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row">
                <span style="color:var(--text-secondary);">🧊 軌道真空熱輻射板散熱系統：</span>
                <strong style="font-family:var(--font-mono);">$${(res.space.radiator / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row" style="background:rgba(5,150,105,0.06); padding:4px 6px; border-radius:4px;">
                <span style="color:#059669; font-weight:bold;">⚡ 3 年軌道電費與水耗：</span>
                <strong style="color:#059669; font-family:var(--font-mono); font-weight:900;">$0 (完全免費！)</strong>
              </div>
            </div>

            <div class="tco-card-footer" style="color:var(--text-muted);">
              ✅ 顛覆優勢：跳過地面電網卡關，3 年節省了 <strong>${res.savedKwhMillion} 萬度電</strong> 與 <strong>${res.savedWaterTons} 噸水冷耗水</strong>！
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const gpuSlider = this.container.querySelector("#gpuCountSlider");
    const launchSlider = this.container.querySelector("#launchCostSlider");

    if (gpuSlider) {
      gpuSlider.addEventListener("input", (e) => {
        this.setGpuCount(e.target.value);
      });
    }

    if (launchSlider) {
      launchSlider.addEventListener("input", (e) => {
        this.setLaunchCost(e.target.value);
      });
    }
  }
}

window.SpaceTcoCalculator = SpaceTcoCalculator;
