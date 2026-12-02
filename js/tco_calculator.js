/**
 * 太空軌道 vs. 地面資料中心「每 kW 經濟性」與總持有成本 (TCO) 互動試算引擎 (v2)
 * 明確拆解：發射成本 ($/kg)、太空太陽能板 ($/kW)、真空輻射散熱板 ($/kW)、折舊年限 (年) 與地面電價 ($/kWh)
 * 並整合史蒂芬－波茲曼定律 (Stefan-Boltzmann Law) 估算實際所需真空散熱面積，平衡呈現物理瓶頸與 <$100/kg 臨界點。
 */

class SpaceTcoCalculator {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.clusterMw = 10;          // 部署規模 (MW, 1 MW ≈ 1,000 顆 1kW AI 晶片)
    this.launchCostPerKg = 100;   // Starship 發射成本 ($/kg)
    this.solarCostPerKw = 3500;   // 太空太陽能陣列單價 ($/kW, 含展開機構)
    this.radiatorCostPerKw = 2800;// 真空熱輻射散熱板單價 ($/kW, 含熱管)
    this.depreciationYears = 5;   // 折舊年限 / 衛星離軌壽命 (年)
    this.groundPowerPrice = 0.11; // 地面 AI 專線電價 ($/kWh)
    this.coolingModel = "leo_realistic"; // 'musk_ideal' | 'leo_realistic' | 'iss_actual'
    this.init();
  }

  getCoolingSpec() {
    const map = {
      musk_ideal: {
        label: "馬斯克理想值 (1,300 W/m² · 63°C 無遮蔽)",
        fluxWPerSqm: 1300,
        radKgPerKw: 7,
        baseKgPerKw: 18 // 晶片6 + 太陽能8 + 結構4
      },
      leo_realistic: {
        label: "550 km 低軌修正 (750 W/m² · 扣30%地球遮蔽與180W紅外)",
        fluxWPerSqm: 750,
        radKgPerKw: 12,
        baseKgPerKw: 18
      },
      iss_actual: {
        label: "國際太空站 ISS 實測 (147 W/m² · 3°C 氨冷卻液)",
        fluxWPerSqm: 147,
        radKgPerKw: 48,
        baseKgPerKw: 18
      }
    };
    return map[this.coolingModel] || map.leo_realistic;
  }

  init() {
    if (!this.container) return;
    this.render();
  }

  applyPreset(preset) {
    if (preset === "falcon9") {
      this.launchCostPerKg = 1800;
      this.solarCostPerKw = 6000;
      this.radiatorCostPerKw = 4500;
      this.depreciationYears = 5;
    } else if (preset === "starship_early") {
      this.launchCostPerKg = 400;
      this.solarCostPerKw = 4500;
      this.radiatorCostPerKw = 3200;
      this.depreciationYears = 5;
    } else if (preset === "starship_mature") {
      this.launchCostPerKg = 80;
      this.solarCostPerKw = 2800;
      this.radiatorCostPerKw = 2200;
      this.depreciationYears = 5;
    }
    this.render();
  }

  calculate() {
    const totalKw = this.clusterMw * 1000; // 1 MW = 1,000 kW IT 運算負載
    const yrs = this.depreciationYears;

    // === A. 地面資料中心每 kW 成本拆解 ($/kW) ===
    // 1. 機房土建、變電所、電力併網與水冷設施 CAPEX (業界 AI 機房約 $11,500/kW，按 10 年資產攤提折算至使用年限)
    const groundFacilityPerKw = Math.round(11500 * (yrs / 10) + 4500); // 含機櫃與前期併網成本
    // 2. 電力費用：PUE 1.25，每年 8,760 小時 × 電價 × 年限
    const groundKwhPerKw = 1.25 * 8760 * yrs;
    const groundPowerPerKw = Math.round(groundKwhPerKw * this.groundPowerPrice);
    // 3. 地面運維、水冷補水與碳費 (約 $650/kW-yr)
    const groundOmWaterPerKw = Math.round(650 * yrs);
    // 4. 伺服器運算晶片 (IT 硬體本身每 kW 約 $32,000，設為比較基準)
    const itChipPerKw = 32000;
    // 不含晶片之基礎設施與能源 $/kW 總成本 (Infrastructure + Energy $/kW — 最能看出太空 vs 地面純能源基建差異)
    const groundInfraEnergyPerKw = groundFacilityPerKw + groundPowerPerKw + groundOmWaterPerKw;
    const groundTotalPerKw = itChipPerKw + groundInfraEnergyPerKw;

    // === B. 太空軌道資料中心每 kW 成本拆解 ($/kW) ===
    const coolSpec = this.getCoolingSpec();
    const kgPerKw = coolSpec.baseKgPerKw + coolSpec.radKgPerKw;
    const spaceLaunchPerKw = Math.round(kgPerKw * this.launchCostPerKg);
    const spaceSolarPerKw = this.solarCostPerKw;
    const spaceRadiatorPerKw = this.radiatorCostPerKw;
    // 抗輻射加固溢價與三模冗餘/無法維修風險折損 (+12% IT 硬體成本，約 $3,840/kW)
    const spaceRadOverheadPerKw = Math.round(itChipPerKw * 0.12);
    // 太空能源、發射、散熱與抗輻射總基礎設施成本 (100% 須於 yrs 年衛星壽命內攤提歸零！)
    const spaceInfraEnergyPerKw = spaceLaunchPerKw + spaceSolarPerKw + spaceRadiatorPerKw + spaceRadOverheadPerKw;
    const spaceTotalPerKw = itChipPerKw + spaceInfraEnergyPerKw;

    // 年化每 kW 成本 ($/kW-yr)
    const groundPerKwYr = Math.round(groundInfraEnergyPerKw / yrs);
    const spacePerKwYr = Math.round(spaceInfraEnergyPerKw / yrs);

    // 損益兩平發射成本 ($/kg) — 讓 spaceInfraEnergyPerKw === groundInfraEnergyPerKw
    const breakEvenLaunchPerKg = Math.round(
      (groundInfraEnergyPerKw - (spaceSolarPerKw + spaceRadiatorPerKw + spaceRadOverheadPerKw)) / kgPerKw
    );

    // 總專案差額 (美元)
    const diffPerKw = groundInfraEnergyPerKw - spaceInfraEnergyPerKw; // 正數 = 太空勝出
    const isSpaceCheaper = diffPerKw >= 0;
    const totalSavingsUsd = diffPerKw * totalKw;
    const totalSavingsTwdYi = ((Math.abs(totalSavingsUsd) * 32.2) / 100000000).toFixed(1);
    const diffPct = ((Math.abs(diffPerKw) / groundInfraEnergyPerKw) * 100).toFixed(1);

    // 物理檢驗：依據選定散熱模型計算所需輻射板面積與太陽能板面積 (250 W/m²)
    const radiatorAreaSqm = Math.round((totalKw * 1000) / coolSpec.fluxWPerSqm);
    const issMultiples = (radiatorAreaSqm / 475).toFixed(1); // ISS 六具主散熱器總面積 ≈ 475 m²
    const solarAreaSqm = Math.round((totalKw * 1000) / 250); // 250 W/m² -> 4 m²/kW
    const totalLaunchTons = Math.round((totalKw * kgPerKw) / 1000);
    const starshipFlights = (totalLaunchTons / 150).toFixed(1);
    const savedElectricityYiKwh = ((groundKwhPerKw * totalKw) / 100000000).toFixed(2);

    return {
      totalKw, yrs, kgPerKw, coolSpec,
      ground: {
        facility: groundFacilityPerKw,
        power: groundPowerPerKw,
        omWater: groundOmWaterPerKw,
        infraTotal: groundInfraEnergyPerKw,
        totalWithChips: groundTotalPerKw,
        perKwYr: groundPerKwYr
      },
      space: {
        launch: spaceLaunchPerKw,
        solar: spaceSolarPerKw,
        radiator: spaceRadiatorPerKw,
        radOverhead: spaceRadOverheadPerKw,
        infraTotal: spaceInfraEnergyPerKw,
        totalWithChips: spaceTotalPerKw,
        perKwYr: spacePerKwYr
      },
      breakEvenLaunchPerKg,
      diffPerKw,
      isSpaceCheaper,
      totalSavingsUsd,
      totalSavingsTwdYi,
      diffPct,
      radiatorAreaSqm,
      issMultiples,
      solarAreaSqm,
      totalLaunchTons,
      starshipFlights,
      savedElectricityYiKwh
    };
  }

  render() {
    const r = this.calculate();
    const maxBarVal = Math.max(r.ground.infraTotal, r.space.infraTotal, 1);
    const pct = (v) => ((v / maxBarVal) * 100).toFixed(1);

    const badgeColor = r.isSpaceCheaper ? "#059669" : "#e11d48";
    const badgeBg = r.isSpaceCheaper ? "rgba(5, 150, 105, 0.08)" : "rgba(225, 29, 72, 0.08)";
    const badgeBorder = r.isSpaceCheaper ? "rgba(5, 150, 105, 0.28)" : "rgba(225, 29, 72, 0.28)";

    this.container.innerHTML = `
      <div class="tco-calc-wrapper">
        <!-- 頂部標題與核心結論 -->
        <div class="tco-header-card">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:14px;">
            <div>
              <div class="live-pill" style="display:inline-flex; margin-bottom:6px;">
                <span class="live-dot"></span>
                <span>每 kW 經濟性壓力測試 · 驗證「<$100/kg」核心論點</span>
              </div>
              <h2 style="font-size:20px; font-weight:900;">
                🧮 太空 vs. 地面資料中心「每 kW 成本 ($/kW)」互動試算器
              </h2>
              <p style="font-size:12px; color:var(--text-secondary); margin-top:4px; max-width:820px; line-height:1.6;">
                排除雙方相同的 GPU 採購基準後，直接對決<strong>每 1 kW 算力的全生命週期基礎設施與能源成本 ($/kW)</strong>！透過調整發射成本、太陽能板、真空散熱板與折舊年限，實證為何 Starship 將入軌成本壓低至 <strong>&lt; $100/kg</strong> 是決定太空 AI 成敗的生死線。
              </p>
              <!-- 情境一鍵切換鈕 -->
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:10px;">
                <button class="tco-mode-btn ${this.launchCostPerKg >= 1000 ? 'active' : ''}" id="presetFalcon9">🚀 情境一：現行 Falcon 9 ($1,800/kg)</button>
                <button class="tco-mode-btn ${this.launchCostPerKg >= 200 && this.launchCostPerKg < 1000 ? 'active' : ''}" id="presetStarshipEarly">🛸 情境二：Starship 初期 ($400/kg)</button>
                <button class="tco-mode-btn ${this.launchCostPerKg < 200 ? 'active' : ''}" id="presetStarshipMature">⚡ 情境三：Starship 成熟複用 ($80/kg)</button>
              </div>
            </div>

            <!-- 結論看板 -->
            <div class="tco-savings-badge" style="background:${badgeBg}; border-color:${badgeBorder}; min-width:250px;">
              <div style="font-size:11px; color:var(--text-secondary); font-weight:700;">
                ${r.isSpaceCheaper ? `✅ 太空每 kW 成本勝出（省 ${r.diffPct}%）` : `⚠️ 地面機房更划算（太空貴 ${r.diffPct}%）`}
              </div>
              <div style="font-size:24px; font-weight:900; color:${badgeColor}; font-family:var(--font-mono); margin:2px 0;">
                ${r.isSpaceCheaper ? '-' : '+'}$${Math.abs(r.diffPerKw).toLocaleString()} / kW
              </div>
              <div style="font-size:11.5px; color:var(--text-secondary);">
                ${this.clusterMw} MW 總差額：<strong style="color:${badgeColor};">${r.isSpaceCheaper ? '省' : '多花'} NT$ ${r.totalSavingsTwdYi} 億元</strong>
              </div>
              <div style="font-size:10.5px; color:#d97706; font-weight:800; margin-top:4px;">
                🎯 損益兩平發射成本：${r.breakEvenLaunchPerKg > 0 ? '$' + r.breakEvenLaunchPerKg + ' / kg' : '當前參數下無法打平'}
              </div>
            </div>
          </div>
        </div>

        <!-- 六大可調參數控制面板 -->
        <div class="tco-controls-panel" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:18px;">
          <div class="tco-control-item">
            <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
              <label style="font-size:12.5px; font-weight:800; color:var(--text-main);">🚀 發射成本 ($/kg)</label>
              <span style="font-size:16px; font-weight:900; color:#6d28d9; font-family:var(--font-mono);">$${this.launchCostPerKg} / kg</span>
            </div>
            <input type="range" id="slLaunch" min="30" max="2000" step="10" value="${this.launchCostPerKg}" class="tco-slider">
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--text-muted);">
              <span>$30 極致</span><span>$100 目標</span><span>$1,800 Falcon 9</span>
            </div>
          </div>

          <div class="tco-control-item">
            <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
              <label style="font-size:12.5px; font-weight:800; color:var(--text-main);">☀️ 太空太陽能板單價 ($/kW)</label>
              <span style="font-size:16px; font-weight:900; color:#d97706; font-family:var(--font-mono);">$${this.solarCostPerKw.toLocaleString()}</span>
            </div>
            <input type="range" id="slSolar" min="1500" max="10000" step="250" value="${this.solarCostPerKw}" class="tco-slider">
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--text-muted);">
              <span>$1,500 量產鈣鈦礦</span><span>$3,500 基準</span><span>$10,000 航太級</span>
            </div>
          </div>

          <div class="tco-control-item">
            <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
              <label style="font-size:12.5px; font-weight:800; color:var(--text-main);">🧊 真空輻射散熱板單價 ($/kW)</label>
              <span style="font-size:16px; font-weight:900; color:#0284c7; font-family:var(--font-mono);">$${this.radiatorCostPerKw.toLocaleString()}</span>
            </div>
            <input type="range" id="slRadiator" min="1000" max="8000" step="200" value="${this.radiatorCostPerKw}" class="tco-slider">
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--text-muted);">
              <span>$1,000 輕量展開</span><span>$2,800 基準</span><span>$8,000 高階熱管</span>
            </div>
          </div>

          <div class="tco-control-item">
            <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
              <label style="font-size:12.5px; font-weight:800; color:var(--text-main);">⏳ 硬體折舊／離軌壽命 (年)</label>
              <span style="font-size:16px; font-weight:900; color:#059669; font-family:var(--font-mono);">${this.depreciationYears} 年</span>
            </div>
            <input type="range" id="slYears" min="3" max="8" step="1" value="${this.depreciationYears}" class="tco-slider">
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--text-muted);">
              <span>3 年 (短壽命高折舊)</span><span>5 年 (星鏈標準)</span><span>8 年 (樂觀延長)</span>
            </div>
          </div>

          <div class="tco-control-item">
            <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
              <label style="font-size:12.5px; font-weight:800; color:var(--text-main);">⚡ 地面 AI 專線電價 ($/kWh)</label>
              <span style="font-size:16px; font-weight:900; color:#e11d48; font-family:var(--font-mono);">$${this.groundPowerPrice.toFixed(2)}</span>
            </div>
            <input type="range" id="slPower" min="0.06" max="0.24" step="0.01" value="${this.groundPowerPrice}" class="tco-slider">
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--text-muted);">
              <span>$0.06 低電價區</span><span>$0.11 美歐平均</span><span>$0.24 缺電飆漲</span>
            </div>
          </div>

          <div class="tco-control-item">
            <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
              <label style="font-size:12.5px; font-weight:800; color:var(--text-main);">🏭 算力部署總規模 (MW)</label>
              <span style="font-size:16px; font-weight:900; color:#4338ca; font-family:var(--font-mono);">${this.clusterMw} MW</span>
            </div>
            <input type="range" id="slMw" min="1" max="100" step="1" value="${this.clusterMw}" class="tco-slider">
            <div style="display:flex; justify-content:space-between; font-size:10px; color:var(--text-muted);">
              <span>1 MW (千卡)</span><span>10 MW (萬卡)</span><span>100 MW (超算中心)</span>
            </div>
          </div>
        </div>

        <!-- 視覺化每 kW 成本結構對比橫條圖 -->
        <div style="background:var(--bg-card-sub); border:1px solid var(--border-subtle); border-radius:10px; padding:18px 20px; margin-bottom:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <strong style="font-size:14px; color:var(--text-main);">📊 每 1 kW 算力「能源＋基礎設施」${r.yrs} 年總成本堆疊對比（不含相同 GPU 採購價）</strong>
            <span style="font-size:11px; color:var(--text-muted);">單位重量假設：${r.kgPerKw} kg / kW（含晶片、太陽能翼、輻射板與結構）</span>
          </div>

          <!-- 地面條 -->
          <div style="margin-bottom:14px;">
            <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
              <strong style="color:#e11d48;">🏢 地面資料中心：$${r.ground.infraTotal.toLocaleString()} / kW（年化 $${r.ground.perKwYr.toLocaleString()} / kW-yr）</strong>
              <span style="color:var(--text-muted);">變電所土建 + ${r.yrs}年電費 + 水冷維運</span>
            </div>
            <div style="height:26px; background:var(--border-subtle); border-radius:6px; overflow:hidden; display:flex;">
              <div style="width:${pct(r.ground.facility)}%; background:#fb7185; display:flex; align-items:center; justify-content:center; color:#fff; font-size:10px; font-weight:700;" title="變電所與土建 CAPEX">土建 $${(r.ground.facility/1000).toFixed(1)}k</div>
              <div style="width:${pct(r.ground.power)}%; background:#e11d48; display:flex; align-items:center; justify-content:center; color:#fff; font-size:10px; font-weight:700;" title="電力費用">電費 $${(r.ground.power/1000).toFixed(1)}k</div>
              <div style="width:${pct(r.ground.omWater)}%; background:#9f1239; display:flex; align-items:center; justify-content:center; color:#fff; font-size:10px; font-weight:700;" title="水冷與維運">水冷 $${(r.ground.omWater/1000).toFixed(1)}k</div>
            </div>
          </div>

          <!-- 太空條 -->
          <div>
            <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
              <strong style="color:#059669;">🛰️ 太空軌道機房：$${r.space.infraTotal.toLocaleString()} / kW（年化 $${r.space.perKwYr.toLocaleString()} / kW-yr）</strong>
              <span style="color:var(--text-muted);">星艦發射費 + 太陽能翼 + 真空輻射板 + 抗輻射溢價（電費 $0）</span>
            </div>
            <div style="height:26px; background:var(--border-subtle); border-radius:6px; overflow:hidden; display:flex;">
              <div style="width:${pct(r.space.launch)}%; background:#6d28d9; display:flex; align-items:center; justify-content:center; color:#fff; font-size:10px; font-weight:700;" title="火箭發射成本">發射 $${(r.space.launch/1000).toFixed(1)}k</div>
              <div style="width:${pct(r.space.solar)}%; background:#d97706; display:flex; align-items:center; justify-content:center; color:#fff; font-size:10px; font-weight:700;" title="太空太陽能">太陽能 $${(r.space.solar/1000).toFixed(1)}k</div>
              <div style="width:${pct(r.space.radiator)}%; background:#0284c7; display:flex; align-items:center; justify-content:center; color:#fff; font-size:10px; font-weight:700;" title="真空輻射散熱板">散熱 $${(r.space.radiator/1000).toFixed(1)}k</div>
              <div style="width:${pct(r.space.radOverhead)}%; background:#059669; display:flex; align-items:center; justify-content:center; color:#fff; font-size:10px; font-weight:700;" title="抗輻射與冗餘">抗輻射 $${(r.space.radOverhead/1000).toFixed(1)}k</div>
            </div>
          </div>
        </div>

        <!-- 物理瓶頸現實檢驗列（可切換馬斯克 1,300 W/m² vs. 550km 低軌修正 vs. ISS 147 W/m²） -->
        <div style="background:rgba(217, 119, 6, 0.08); border:1px solid rgba(217, 119, 6, 0.3); border-radius:10px; padding:14px 18px; margin-bottom:20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
            <strong style="font-size:12.5px; color:#b45309;">🔥 切換真空散熱物理模型（直接影響輻射板面積與火箭發射總重量）：</strong>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="tco-mode-btn ${this.coolingModel === 'musk_ideal' ? 'active' : ''}" id="coolMuskBtn" style="padding:5px 10px; font-size:11px;">馬斯克理想 1,300 W/m² (63°C)</button>
              <button class="tco-mode-btn ${this.coolingModel === 'leo_realistic' ? 'active' : ''}" id="coolLeoBtn" style="padding:5px 10px; font-size:11px;">550km 低軌修正 750 W/m²</button>
              <button class="tco-mode-btn ${this.coolingModel === 'iss_actual' ? 'active' : ''}" id="coolIssBtn" style="padding:5px 10px; font-size:11px;">ISS 實測 147 W/m² (3°C)</button>
            </div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:12px;">
            <div>
              <div style="font-size:11px; color:#b45309; font-weight:800;">🧊 所需真空熱輻射板面積</div>
              <div style="font-size:16px; font-weight:900; color:var(--text-main); font-family:var(--font-mono);">${r.radiatorAreaSqm.toLocaleString()} m²</div>
              <div style="font-size:11px; color:var(--text-secondary);">約為國際太空站主散熱器的 <strong>${r.issMultiples} 倍</strong>（散熱效率 ${r.coolSpec.fluxWPerSqm} W/m²）</div>
            </div>
            <div>
              <div style="font-size:11px; color:#0284c7; font-weight:800;">☀️ 所需太空太陽能板面積 (250 W/m²)</div>
              <div style="font-size:16px; font-weight:900; color:var(--text-main); font-family:var(--font-mono);">${r.solarAreaSqm.toLocaleString()} m²</div>
              <div style="font-size:11px; color:var(--text-secondary);">相當於 <strong>${(r.solarAreaSqm / 1000000).toFixed(3)} 平方公里</strong>（未計地影儲能）</div>
            </div>
            <div>
              <div style="font-size:11px; color:#5b21b6; font-weight:800;">🚀 總發射載荷 (${r.kgPerKw} kg/kW)</div>
              <div style="font-size:16px; font-weight:900; color:var(--text-main); font-family:var(--font-mono);">${r.totalLaunchTons.toLocaleString()} 公噸</div>
              <div style="font-size:11px; color:var(--text-secondary);">需約 <strong>${r.starshipFlights} 趟</strong> Starship 星艦（單次 150 噸）</div>
            </div>
            <div>
              <div style="font-size:11px; color:#047857; font-weight:800;">⚡ 幫地球省下的電網負擔</div>
              <div style="font-size:16px; font-weight:900; color:var(--text-main); font-family:var(--font-mono);">${r.savedElectricityYiKwh} 億度電</div>
              <div style="font-size:11px; color:var(--text-secondary);">${r.yrs} 年免除地面電網併網排隊與冷卻水耗</div>
            </div>
          </div>
        </div>

        <!-- 兩大陣營詳細拆解卡片 -->
        <div class="tco-compare-grid">
          <div class="tco-card" style="border-top:3px solid #e11d48;">
            <div class="tco-card-header">
              <div>
                <h4 style="font-size:15.5px; font-weight:900; color:var(--text-main);">🏢 地面傳統 AI 資料中心（每 kW 拆解）</h4>
                <div style="font-size:11px; color:var(--text-muted);">優點：易維修、散熱成熟；缺點：缺電、缺水、併網排隊 5 年</div>
              </div>
              <span class="fin-badge-red">$${r.ground.perKwYr.toLocaleString()}/kW-yr</span>
            </div>
            <div class="tco-breakdown-list">
              <div class="tco-breakdown-row"><span>🏗️ 變電所、土建與液冷基建攤提：</span><strong style="font-family:var(--font-mono);">$${r.ground.facility.toLocaleString()} / kW</strong></div>
              <div class="tco-breakdown-row"><span style="color:#e11d48;">⚡ ${r.yrs} 年電力費用 (PUE 1.25 × $${this.groundPowerPrice.toFixed(2)})：</span><strong style="color:#e11d48; font-family:var(--font-mono);">$${r.ground.power.toLocaleString()} / kW</strong></div>
              <div class="tco-breakdown-row"><span>💧 水冷補水、人力維運與碳費：</span><strong style="font-family:var(--font-mono);">$${r.ground.omWater.toLocaleString()} / kW</strong></div>
              <div class="tco-breakdown-row" style="font-weight:900; padding-top:6px;"><span>📌 合計基礎設施與能源成本：</span><strong style="color:#e11d48; font-family:var(--font-mono);">$${r.ground.infraTotal.toLocaleString()} / kW</strong></div>
            </div>
          </div>

          <div class="tco-card" style="border-top:3px solid #059669;">
            <div class="tco-card-header">
              <div>
                <h4 style="font-size:15.5px; font-weight:900; color:var(--text-main);">🛰️ 太空軌道 AI 資料中心（每 kW 拆解）</h4>
                <div style="font-size:11px; color:var(--text-muted);">優點：零電費、零水耗；缺點：無法維修、${r.yrs} 年強制折舊歸零</div>
              </div>
              <span class="${r.isSpaceCheaper ? 'fin-badge-green' : 'fin-badge-red'}">$${r.space.perKwYr.toLocaleString()}/kW-yr</span>
            </div>
            <div class="tco-breakdown-list">
              <div class="tco-breakdown-row"><span style="color:#6d28d9;">🚀 火箭發射費 (${r.kgPerKw} kg × $${this.launchCostPerKg}/kg)：</span><strong style="color:#6d28d9; font-family:var(--font-mono);">$${r.space.launch.toLocaleString()} / kW</strong></div>
              <div class="tco-breakdown-row"><span>☀️ 展開式太空太陽能陣列：</span><strong style="font-family:var(--font-mono);">$${r.space.solar.toLocaleString()} / kW</strong></div>
              <div class="tco-breakdown-row"><span>🧊 真空紅外熱輻射散熱板：</span><strong style="font-family:var(--font-mono);">$${r.space.radiator.toLocaleString()} / kW</strong></div>
              <div class="tco-breakdown-row"><span>☢️ 抗輻射加固／冗餘算力折損 (+12%)：</span><strong style="font-family:var(--font-mono);">$${r.space.radOverhead.toLocaleString()} / kW</strong></div>
              <div class="tco-breakdown-row" style="background:rgba(5,150,105,0.06); padding:4px 6px; border-radius:4px;"><span style="color:#059669; font-weight:700;">⚡ ${r.yrs} 年軌道電費與水耗：</span><strong style="color:#059669; font-family:var(--font-mono);">$0 / kW</strong></div>
              <div class="tco-breakdown-row" style="font-weight:900; padding-top:6px;"><span>📌 合計基礎設施與發射成本：</span><strong style="color:#059669; font-family:var(--font-mono);">$${r.space.infraTotal.toLocaleString()} / kW</strong></div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  bindEvents() {
    const bind = (id, prop, isFloat = false) => {
      const el = this.container.querySelector(`#${id}`);
      if (el) {
        el.addEventListener("input", (e) => {
          this[prop] = isFloat ? parseFloat(e.target.value) : parseInt(e.target.value, 10);
          this.render();
        });
      }
    };
    bind("slLaunch", "launchCostPerKg");
    bind("slSolar", "solarCostPerKw");
    bind("slRadiator", "radiatorCostPerKw");
    bind("slYears", "depreciationYears");
    bind("slPower", "groundPowerPrice", true);
    bind("slMw", "clusterMw");

    const p1 = this.container.querySelector("#presetFalcon9");
    const p2 = this.container.querySelector("#presetStarshipEarly");
    const p3 = this.container.querySelector("#presetStarshipMature");
    if (p1) p1.addEventListener("click", () => this.applyPreset("falcon9"));
    if (p2) p2.addEventListener("click", () => this.applyPreset("starship_early"));
    if (p3) p3.addEventListener("click", () => this.applyPreset("starship_mature"));

    const bindCool = (id, model) => {
      const btn = this.container.querySelector(`#${id}`);
      if (btn) btn.addEventListener("click", () => { this.coolingModel = model; this.render(); });
    };
    bindCool("coolMuskBtn", "musk_ideal");
    bindCool("coolLeoBtn", "leo_realistic");
    bindCool("coolIssBtn", "iss_actual");
  }
}

window.SpaceTcoCalculator = SpaceTcoCalculator;
