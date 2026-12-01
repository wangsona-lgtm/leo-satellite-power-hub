/**
 * 太空軌道 AI 資料中心 vs. 地面傳統 AI 資料中心 3 年 TCO 成本效益與電能試算引擎
 * (Orbital AI Datacenter vs. Ground AI Datacenter 3-Year TCO & Energy Calculator)
 */

class SpaceTcoCalculator {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.gpuCount = 10000; // 預設 10,000 顆 AI 晶片 (相當於一座 10MW 大型超算叢集)
    this.launchCostPerKg = 120; // Starship 星艦成熟商業目標發射成本每公斤 120 美元
    this.powerPriceGround = 0.11; // 地面 AI 專線工業電價每度 0.11 美元
    this.years = 5; // 5 年運維週期 (符合星鏈衛星壽命與資料中心折舊年限)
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

    // 1. 地面傳統 AI 資料中心 (Ground Datacenter, 5 年 TCO)
    const chipCostPerUnit = 32000; // 單晶片採購價
    const groundServerChassisPerChip = 4500; // 伺服器主板、機櫃與液冷分攤
    const groundHardwareTotal = n * (chipCostPerUnit + groundServerChassisPerChip);

    // 地面電耗：單晶片等效 1000W，PUE 1.25 (散熱冷卻耗電)
    const groundPowerKw = (n * 1000 * 1.25) / 1000; // 總千瓦數 (10,000 顆 = 12.5 MW)
    const groundElectricityKwh = groundPowerKw * 24 * 365 * this.years;
    const groundPowerCost = groundElectricityKwh * this.powerPriceGround;

    // 地面土地、變電所、機房土建與電力基礎設施 (業界標準約 $10M/MW -> $12,500/晶片)
    const groundFacilityCost = n * 12500;
    const groundWaterCarbonCost = n * 2200; // 5 年水冷補水、維運與碳費分攤
    const groundTotalTco = groundHardwareTotal + groundPowerCost + groundFacilityCost + groundWaterCarbonCost;

    // 2. 馬斯克 Starmind 太空軌道 AI 資料中心 (Orbital Datacenter, 5 年 TCO)
    // 抗輻射加固運算模組與輕量化衛星整合機箱
    const spaceChipCost = chipCostPerUnit * 1.08; // 抗輻射加固溢價 8%
    const spaceChassisPerChip = 1800; // 衛星一體化碳纖結構，免除傳統地面機櫃
    const spaceHardwareTotal = n * (spaceChipCost + spaceChassisPerChip);

    // 發射成本：每顆運算節點 (含共享衛星本體、輻射散熱板與折疊太陽能翼) 攤提重量約 20 kg
    const weightPerChipKg = 20;
    const totalWeightKg = n * weightPerChipKg;
    const totalLaunchCost = totalWeightKg * this.launchCostPerKg;

    // 太空展開式高效率鈣鈦礦/砷化鎵太陽能陣列成本
    const spaceSolarCost = n * 3500;

    // 軌道真空熱輻射板 (Radiator) 散熱系統成本
    const spaceRadiatorCost = n * 2800;

    // 太空運維電費與冷卻水耗：$0 (恆星太陽能無限免費！)
    const spaceElectricityCost = 0;

    const spaceTotalTco = spaceHardwareTotal + totalLaunchCost + spaceSolarCost + spaceRadiatorCost + spaceElectricityCost;

    // 3. 節省效益與星艦損益兩平發射成本
    const savingsUsd = groundTotalTco - spaceTotalTco;
    const isSpaceCheaper = savingsUsd >= 0;
    const savingsPct = ((Math.abs(savingsUsd) / groundTotalTco) * 100).toFixed(1);
    const savingsTwdYi = ((Math.abs(savingsUsd) * 32.2) / 100000000).toFixed(1);
    const savedKwhYi = (groundElectricityKwh / 100000000).toFixed(2);
    const savedWaterTons = Math.round(n * 24 * 365 * this.years * 0.004); // 蒸發冷卻水消耗 (公噸)
    const breakEvenLaunchCost = Math.max(0, Math.round((groundTotalTco - (spaceHardwareTotal + spaceSolarCost + spaceRadiatorCost)) / totalWeightKg));

    return {
      n,
      years: this.years,
      launchCost: this.launchCostPerKg,
      breakEvenLaunchCost,
      isSpaceCheaper,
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
      savingsTwdYi,
      savedKwhYi,
      savedWaterTons
    };
  }

  render() {
    const res = this.calculate();
    const badgeColor = res.isSpaceCheaper ? '#059669' : '#e11d48';
    const badgeBg = res.isSpaceCheaper ? 'rgba(5, 150, 105, 0.08)' : 'rgba(225, 29, 72, 0.08)';
    const badgeBorder = res.isSpaceCheaper ? 'rgba(5, 150, 105, 0.25)' : 'rgba(225, 29, 72, 0.25)';

    this.container.innerHTML = `
      <div class="tco-calc-wrapper">
        <!-- 頂部看板 -->
        <div class="tco-header-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:14px;">
            <div>
              <div class="live-pill" style="display:inline-flex; margin-bottom:6px;">
                <span class="live-dot"></span>
                <span>量化財務模型 · ${res.years} 年全生命週期總持有成本 (TCO)</span>
              </div>
              <h2 style="font-size:20px; font-weight:900;">
                🛰️ 太空軌道 AI 資料中心 vs. 地面傳統機房 ${res.years} 年 TCO 與電能效益試算器
              </h2>
              <p style="font-size:12px; color:var(--text-secondary); margin-top:3px; max-width:850px;">
                為什麼 Starship 星艦發射成本是太空 AI 的勝負關鍵？當發射成本降至 <strong>$${res.breakEvenLaunchCost} / kg</strong> 黃金交叉點以下，太空中<strong>零電費、零水耗、零變電所土建</strong>的優勢將徹底超越運載費用，讓軌道超算具備壓倒性經濟效益！
              </p>
            </div>

            <!-- 核心省錢 Badge -->
            <div class="tco-savings-badge" style="background:${badgeBg}; border-color:${badgeBorder};">
              <div style="font-size:11px; color:var(--text-secondary);">
                ${res.isSpaceCheaper ? `預估 ${res.years} 年總營運成本淨節省` : `發射成本過高 · 太空方案暫貴出`}
              </div>
              <div style="font-size:26px; font-weight:900; color:${badgeColor}; font-family:var(--font-mono);">
                ${res.isSpaceCheaper ? '' : '+'}$${(Math.abs(res.savingsUsd) / 100000000).toFixed(2)} 億美元
              </div>
              <div style="font-size:11.5px; color:${res.isSpaceCheaper ? '#d97706' : '#e11d48'}; font-weight:bold;">
                約合新台幣 ${res.savingsTwdYi} 億元 (${res.isSpaceCheaper ? '-' : '+'}${res.savingsPct}%)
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
                ${res.n.toLocaleString()} 顆晶片 (${(res.n / 1000).toFixed(0)} MW)
              </span>
            </div>
            <input type="range" id="gpuCountSlider" min="2000" max="50000" step="2000" value="${res.n}" class="tco-slider">
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--text-muted); margin-top:4px;">
              <span>2,000 顆 (2MW 節點)</span>
              <span>10,000 顆 (10MW 標準叢集)</span>
              <span>25,000 顆 (25MW 旗艦)</span>
              <span>50,000 顆 (50MW 超算星雲)</span>
            </div>
          </div>

          <div class="tco-control-item" style="max-width:360px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <label style="font-size:13px; font-weight:700; color:var(--text-main);">
                🚀 Starship 星艦每公斤發射成本：
              </label>
              <span style="font-size:18px; font-weight:900; color:#6d28d9; font-family:var(--font-mono);">
                $${res.launchCost} / kg
              </span>
            </div>
            <input type="range" id="launchCostSlider" min="50" max="1000" step="25" value="${res.launchCost}" class="tco-slider">
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--text-muted); margin-top:4px;">
              <span>$50 (成熟星艦)</span>
              <span>$120 (商業目標)</span>
              <span style="color:#d97706; font-weight:bold;">$${res.breakEvenLaunchCost} (損益兩平)</span>
              <span>$1,000 (早期高價)</span>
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
              <div style="font-size:11px; color:var(--text-muted);">${res.years} 年總持有成本 (Total TCO)</div>
              <div style="font-size:24px; font-weight:900; color:#e11d48; font-family:var(--font-mono);">
                $${(res.ground.total / 100000000).toFixed(2)} 億美元
              </div>
              <div style="font-size:11px; color:var(--text-secondary); margin-top:2px;">
                累計消耗地面電能：<strong style="color:var(--text-main);">${res.savedKwhYi} 億度電</strong>
              </div>
            </div>

            <div class="tco-breakdown-list">
              <div class="tco-breakdown-row">
                <span style="color:var(--text-secondary);">💻 晶片與液冷伺服器硬體：</span>
                <strong style="font-family:var(--font-mono);">$${(res.ground.hardware / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row">
                <span style="color:#e11d48;">🏗️ 變電所、電力基建與機房土建：</span>
                <strong style="color:#e11d48; font-family:var(--font-mono);">$${(res.ground.facility / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row">
                <span style="color:#e11d48;">⚡ ${res.years} 年專線電力費用 (PUE 1.25)：</span>
                <strong style="color:#e11d48; font-family:var(--font-mono);">$${(res.ground.power / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row">
                <span style="color:var(--text-secondary);">💧 蒸發冷卻水耗、維運與碳費：</span>
                <strong style="font-family:var(--font-mono);">$${(res.ground.waterCarbon / 1000000).toFixed(1)} M</strong>
              </div>
            </div>

            <div class="tco-card-footer" style="color:var(--text-muted);">
              ⚠️ 致命痛點：大型科技巨頭因電網併網排隊需等待 4~7 年，面臨「有卡無電」與巨額基礎設施資本支出。
            </div>
          </div>

          <!-- 太空軌道 AI 機房 -->
          <div class="tco-card" style="border-top:3px solid #059669;">
            <div class="tco-card-header">
              <div>
                <h4 style="font-size:16px; font-weight:900; color:var(--text-main);">🛰️ Starmind 太空軌道 AI 資料中心 (Orbital)</h4>
                <div style="font-size:11px; color:var(--text-muted);">零電費、零水耗、利用 1,361 W/m² 無窮恆星太陽能</div>
              </div>
              <span class="${res.isSpaceCheaper ? 'fin-badge-green' : 'fin-badge-purple'}">
                ${res.isSpaceCheaper ? '成本勝出解方' : '等待星艦降本'}
              </span>
            </div>

            <div class="tco-metric-main">
              <div style="font-size:11px; color:var(--text-muted);">${res.years} 年總持有成本 (Total TCO)</div>
              <div style="font-size:24px; font-weight:900; color:#059669; font-family:var(--font-mono);">
                $${(res.space.total / 100000000).toFixed(2)} 億美元
              </div>
              <div style="font-size:11px; color:#059669; margin-top:2px;">
                發射總酬載重量：<strong style="font-family:var(--font-mono);">${(res.space.weightKg / 1000).toFixed(0)} 公噸</strong> (約 ${(res.space.weightKg / 150000).toFixed(1)} 趟星艦)
              </div>
            </div>

            <div class="tco-breakdown-list">
              <div class="tco-breakdown-row">
                <span style="color:var(--text-secondary);">🛡️ 抗輻射加固運算模組與輕量載體：</span>
                <strong style="font-family:var(--font-mono);">$${(res.space.hardware / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row">
                <span style="color:#6d28d9;">🚀 Starship 星艦入軌發射費：</span>
                <strong style="color:#6d28d9; font-family:var(--font-mono);">$${(res.space.launch / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row">
                <span style="color:var(--text-secondary);">☀️ 展開式鈣鈦礦/砷化鎵太陽能翼：</span>
                <strong style="font-family:var(--font-mono);">$${(res.space.solar / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row">
                <span style="color:var(--text-secondary);">🧊 軌道真空熱輻射板散熱系統：</span>
                <strong style="font-family:var(--font-mono);">$${(res.space.radiator / 1000000).toFixed(1)} M</strong>
              </div>
              <div class="tco-breakdown-row" style="background:rgba(5,150,105,0.06); padding:4px 6px; border-radius:4px;">
                <span style="color:#059669; font-weight:bold;">⚡ ${res.years} 年軌道電費與冷卻水耗：</span>
                <strong style="color:#059669; font-family:var(--font-mono); font-weight:900;">$0 (完全免費！)</strong>
              </div>
            </div>

            <div class="tco-card-footer" style="color:var(--text-muted);">
              ✅ 顛覆優勢：繞過地面電網卡關，${res.years} 年節省 <strong>${res.savedKwhYi} 億度電</strong> 與 <strong>${res.savedWaterTons.toLocaleString()} 噸</strong> 冷卻淡水！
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
