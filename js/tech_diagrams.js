/**
 * 衛星通訊技術原理視覺化雙圖解引擎
 * 1. LEO / MEO / GEO 軌道高度、延遲 (ms)、覆蓋面積與代表星座比較圖
 * 2. 端到端訊號傳輸路徑圖解（手機 / Dishy -> 低軌衛星 A -> 雷射 ISL -> 低軌衛星 B -> 地面閘道站 -> 網際網路）
 */

window.TechDiagrams = {
  renderOrbitComparisonSvg() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const bg = isDark ? '#090d18' : '#f8fafc';
    const textMain = isDark ? '#f8fafc' : '#0f172a';
    const textSub = isDark ? '#94a3b8' : '#475569';
    const cardBg = isDark ? '#0f172a' : '#ffffff';
    const border = isDark ? '#1e293b' : '#cbd5e1';

    return `
      <svg viewBox="0 0 1120 420" style="width:100%; min-width:800px; height:auto; display:block; font-family:var(--font-main);">
        <defs>
          <linearGradient id="earthGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="45%" stop-color="#0369a1"/>
            <stop offset="100%" stop-color="#0c4a6e"/>
          </linearGradient>
        </defs>
        <rect width="1120" height="420" rx="10" fill="${bg}"/>

        <!-- GEO 軌道層 (35,786 km) -->
        <path d="M 30 92 Q 560 15 1090 92" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="8 5"/>
        <circle cx="240" cy="68" r="9" fill="#8b5cf6"/>
        <text x="256" y="65" font-size="13" font-weight="900" fill="#7c3aed">GEO 地球同步軌道（35,786 km）</text>
        <text x="256" y="82" font-size="11" fill="${textSub}">單星覆蓋 1/3 地球 · 但訊號來回延遲高達 600ms+ · 代表：Viasat、Astranis (台灣專屬 MicroGEO)</text>

        <!-- MEO 軌道層 (8,000 ~ 20,000 km) -->
        <path d="M 30 185 Q 560 115 1090 185" fill="none" stroke="#0284c7" stroke-width="2" stroke-dasharray="6 4"/>
        <circle cx="240" cy="162" r="8" fill="#0284c7"/>
        <text x="256" y="159" font-size="13" font-weight="900" fill="#0284c7">MEO 中地球軌道（8,000 ~ 20,000 km）</text>
        <text x="256" y="176" font-size="11" fill="${textSub}">延遲約 120 ~ 150ms · 適合大頻寬電信骨幹與海事 · 代表：SES O3b mPOWER（中華電信合作）、GPS</text>

        <!-- LEO 軌道層 (340 ~ 1,200 km) -->
        <path d="M 30 278 Q 560 218 1090 278" fill="none" stroke="#059669" stroke-width="2.6"/>
        <circle cx="200" cy="259" r="7" fill="#059669"/>
        <circle cx="240" cy="254" r="7" fill="#059669"/>
        <circle cx="280" cy="251" r="7" fill="#059669"/>
        <text x="298" y="253" font-size="13.5" font-weight="900" fill="#059669">LEO 低地球軌道（340 ~ 1,200 km）★ 主流戰場</text>
        <text x="298" y="270" font-size="11" fill="${textSub}">超低延遲 20 ~ 40ms（媲美光纖）· 需數千顆高速接力 · 代表：Starlink、Amazon Kuiper、OneWeb、Iridium</text>

        <!-- 地球弧面 -->
        <path d="M -40 420 Q 560 285 1160 420 Z" fill="url(#earthGrad)"/>
        <text x="560" y="388" text-anchor="middle" font-size="15" font-weight="900" fill="#ffffff" letter-spacing="2">🌍 地球表面（Earth Surface · 5G / 寬頻用戶端）</text>

        <!-- 右側延遲對比量表卡片 -->
        <g transform="translate(860, 18)">
          <rect width="240" height="148" rx="8" fill="${cardBg}" stroke="${border}" stroke-width="1.2"/>
          <text x="14" y="24" font-size="12" font-weight="900" fill="${textMain}">⏱️ 訊號往返延遲 (RTT) 對比</text>
          <text x="14" y="48" font-size="11" font-weight="700" fill="#059669">LEO 低軌：25 ms</text>
          <rect x="128" y="38" width="22" height="12" rx="3" fill="#059669"/>
          <text x="14" y="76" font-size="11" font-weight="700" fill="#0284c7">MEO 中軌：140 ms</text>
          <rect x="128" y="66" width="52" height="12" rx="3" fill="#0284c7"/>
          <text x="14" y="104" font-size="11" font-weight="700" fill="#7c3aed">GEO 高軌：600 ms</text>
          <rect x="128" y="94" width="98" height="12" rx="3" fill="#8b5cf6"/>
          <text x="14" y="132" font-size="10" fill="${textSub}">* 低延遲是視訊會議、手遊與 AI 即時推論關鍵</text>
        </g>
      </svg>
    `;
  },

  renderSignalPathSvg() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const bg = isDark ? '#090d18' : '#f8fafc';
    const cardBg = isDark ? '#0f172a' : '#ffffff';
    const textMain = isDark ? '#f8fafc' : '#0f172a';
    const textSub = isDark ? '#94a3b8' : '#475569';
    const border = isDark ? '#334155' : '#cbd5e1';

    return `
      <svg viewBox="0 0 1120 340" style="width:100%; min-width:800px; height:auto; display:block; font-family:var(--font-main);">
        <defs>
          <marker id="sigArrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="#0284c7"/>
          </marker>
          <marker id="sigArrowGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="#d97706"/>
          </marker>
          <marker id="sigArrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 9 5 L 0 9 z" fill="#059669"/>
          </marker>
        </defs>

        <rect width="1120" height="340" rx="10" fill="${bg}"/>

        <!-- 區域分隔線：太空軌道 vs 地球地面 -->
        <line x1="20" y1="175" x2="1100" y2="175" stroke="${border}" stroke-dasharray="6 4"/>
        <text x="32" y="30" font-size="11.5" font-weight="800" fill="#6d28d9">🌌 近地軌道太空段（500 km 真空 · 光速比地面光纖快 47%）</text>
        <text x="32" y="198" font-size="11.5" font-weight="800" fill="#0369a1">🌍 地球表面段（用戶終端 · 地面閘道基地台 · 網際網路骨幹）</text>

        <!-- 節點 1：手機 / Dishy 用戶端 -->
        <g transform="translate(36, 214)">
          <rect width="210" height="96" rx="10" fill="${cardBg}" stroke="#0284c7" stroke-width="2"/>
          <text x="14" y="28" font-size="13.5" font-weight="900" fill="${textMain}">📱 手機 / 🏠 用戶終端</text>
          <text x="14" y="48" font-size="11" fill="#0284c7" font-weight="700">相控陣列天線 Dishy · NTN</text>
          <text x="14" y="67" font-size="10.5" fill="${textSub}">毫秒內電子波束掃描追蹤衛星</text>
          <text x="14" y="84" font-size="10" fill="${textSub}">台廠：啟碁、萬泰科、聯發科</text>
        </g>

        <!-- 節點 2：低軌衛星 A -->
        <g transform="translate(260, 48)">
          <rect width="230" height="96" rx="10" fill="${cardBg}" stroke="#6d28d9" stroke-width="2"/>
          <text x="14" y="28" font-size="13.5" font-weight="900" fill="${textMain}">🛰️ 低軌衛星 A（接入星）</text>
          <text x="14" y="48" font-size="11" fill="#6d28d9" font-weight="700">接收上行波束 ＋ 數位封包路由</text>
          <text x="14" y="67" font-size="10.5" fill="${textSub}">搭載高頻濾波器、HDI、GaAs PA</text>
          <text x="14" y="84" font-size="10" fill="${textSub}">台廠：昇達科、華通、穩懋</text>
        </g>

        <!-- 節點 3：低軌衛星 B -->
        <g transform="translate(610, 48)">
          <rect width="235" height="96" rx="10" fill="${cardBg}" stroke="#d97706" stroke-width="2"/>
          <text x="14" y="28" font-size="13.5" font-weight="900" fill="${textMain}">🛰️ 低軌衛星 B（中繼 / AI星）</text>
          <text x="14" y="48" font-size="11" fill="#d97706" font-weight="700">雷射 ISL 跳接 / Starmind 運算</text>
          <text x="14" y="67" font-size="10.5" fill="${textSub}">星象儀 ADCS 精準鎖定百公里外雷射</text>
          <text x="14" y="84" font-size="10" fill="${textSub}">台廠：萊德光電-KY、聯鈞、中美晶</text>
        </g>

        <!-- 節點 4：地面閘道基地台 Gateway -->
        <g transform="translate(620, 214)">
          <rect width="225" height="96" rx="10" fill="${cardBg}" stroke="#059669" stroke-width="2"/>
          <text x="14" y="28" font-size="13.5" font-weight="900" fill="${textMain}">🌐 地面閘道站 (Gateway)</text>
          <text x="14" y="48" font-size="11" fill="#059669" font-weight="700">大型球罩追蹤天線 · Ka/E-band</text>
          <text x="14" y="67" font-size="10.5" fill="${textSub}">將軌道高速訊號落地轉接光纖</text>
          <text x="14" y="84" font-size="10" fill="${textSub}">台廠：台揚、兆赫、中華電信</text>
        </g>

        <!-- 節點 5：網際網路骨幹與雲端 -->
        <g transform="translate(895, 214)">
          <rect width="190" height="96" rx="10" fill="${cardBg}" stroke="#4338ca" stroke-width="2"/>
          <text x="14" y="28" font-size="13.5" font-weight="900" fill="${textMain}">☁️ 全球骨幹與雲端</text>
          <text x="14" y="48" font-size="11" fill="#4338ca" font-weight="700">AWS / GCP / 企業專網</text>
          <text x="14" y="67" font-size="10.5" fill="${textSub}">完成端到端低延遲連網</text>
          <text x="14" y="84" font-size="10" fill="${textSub}">總延遲僅 20 ~ 40 ms</text>
        </g>

        <!-- 連線 1：用戶端 -> 衛星 A (上行) -->
        <path d="M 160 212 L 320 148" stroke="#0284c7" stroke-width="2.8" fill="none" marker-end="url(#sigArrowBlue)"/>
        <rect x="146" y="152" width="150" height="22" rx="4" fill="#e0f2fe"/>
        <text x="221" y="167" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">① Ku/Ka 或手機直連上行</text>

        <!-- 連線 2：衛星 A -> 衛星 B (真空雷射 ISL) -->
        <path d="M 492 96 L 606 96" stroke="#d97706" stroke-width="3.2" stroke-dasharray="8 4" fill="none" marker-end="url(#sigArrowGold)"/>
        <rect x="498" y="66" width="106" height="22" rx="4" fill="#fef3c7"/>
        <text x="551" y="81" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">② 雷射 ISL 跳接</text>

        <!-- 連線 3：衛星 B -> 地面閘道站 (下行) -->
        <path d="M 730 146 L 730 210" stroke="#059669" stroke-width="2.8" fill="none" marker-end="url(#sigArrowGreen)"/>
        <rect x="740" y="160" width="142" height="22" rx="4" fill="#d1fae5"/>
        <text x="811" y="175" text-anchor="middle" font-size="10.5" font-weight="800" fill="#047857">③ Ka / E-band 高速下行</text>

        <!-- 連線 4：閘道站 -> 網際網路骨幹 -->
        <path d="M 848 262 L 891 262" stroke="#4338ca" stroke-width="2.8" fill="none" marker-end="url(#sigArrowBlue)"/>
      </svg>
    `;
  }
};
