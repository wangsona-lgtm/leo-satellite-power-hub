/**
 * 低軌衛星 (LEO) 全球上下游產業鏈 × 馬斯克太空發電與軌道算力核心資料庫 (完整版 v2)
 * 包含：
 * - 完整上中下游賽道（含霍爾推進、ADCS、抗輻射FPGA、用戶終端晶片、測試與航太保險）
 * - 23 檔台美概念股（新增 Planet Labs, Iridium, Viasat, EchoStar + 衛星營收曝險度 %）
 * - 財務與營收曝險評級矩陣
 */

window.SATELLITE_DATA = {
  // 1. 全球大盤即時 KPI 指標（支援 CelesTrak 即時同步覆蓋）
  kpis: [
    { id: "kpi_market", label: "2026 全球低軌衛星產業規模", val: "> $265 億美元", sub: "年複合成長率 (CAGR) 達 24.5%", color: "#0284c7" },
    { id: "kpi_starlink_live", label: "SpaceX Starlink 即時在軌衛星", val: "7,800+ 顆", sub: "準備同步 CelesTrak 公開星曆資料...", color: "#6d28d9" },
    { id: "kpi_starmind", label: "FCC 核准 Starmind 算力星座", val: "1,000,000 顆", sub: "2040 前分階段部署上限（面臨散熱/碎片考驗）", color: "#059669" },
    { id: "kpi_am0", label: "近地軌道太陽能常數 (AM0)", val: "1,361 W/m²", sub: "較地面高 36%，但太空散熱受限真空熱輻射", color: "#d97706" },
    { id: "kpi_starship", label: "Starship 星艦入軌成本目標", val: "< $100 / kg", sub: "突破軌道 AI 資料中心經濟性損益兩平關鍵", color: "#e11d48" }
  ],

  // 2. 低軌衛星產業鏈三大層級詳細賽道清單（已補齊所有缺漏環節）
  tiers: [
    {
      id: "tier_upstream",
      nameZh: "🧬 上游：衛星本體次系統、高頻酬載、抗輻射晶片、推進／姿態與太空太陽能",
      nameEn: "Upstream: Payloads, Rad-Hard FPGA, Propulsion, ADCS, Space Solar & Materials",
      color: "#6d28d9",
      accent: "rgba(109, 40, 217, 0.08)",
      description: "低軌衛星的核心技術壁壘所在，涵蓋毫米波高頻元件、Zero Outgassing 太空級 PCB、雷射 ISL、化合物射頻 PA、抗輻射晶片與 FPGA、霍爾推進器、姿態控制 ADCS，以及次世代太空鈣鈦礦太陽能電池。",
      sectors: [
        {
          titleZh: "高頻微波波導管與濾波器 (Waveguide & Filter)",
          status: "全球獨供優勢",
          description: "負責衛星 Ka/Ku/E-band 超高頻訊號濾波與傳輸，需承受極限發射震動與軌道劇烈溫差，技術認證週期長達 2~3 年。",
          keyPlayers: [
            { name: "昇達科 (3491)", role: "全球低軌衛星高頻元件純度第一（衛星營收佔比 >48%），直供 SpaceX、OneWeb 與 Amazon Kuiper", margin: "48% ~ 54%" },
            { name: "新復興 (4909)", role: "專攻微波通訊基板壓合與高頻濾波板材，受惠衛星天線陣列拉貨潮", margin: "32% ~ 36%" }
          ]
        },
        {
          titleZh: "太空級高密度互連板 (Space-Grade HDI & CCL)",
          status: "市佔超過 70% 壟斷",
          description: "衛星本體內部電氣控制與相控陣列天線之高多層厚銅 HDI 板，需滿足 Zero Outgassing 零除氣認證與劇烈真空熱循環。",
          keyPlayers: [
            { name: "華通 (2313)", role: "全球衛星本體 HDI 板霸主（市佔 >70%，衛星佔營收 ~18%），SpaceX 與 Kuiper 核心供應商", margin: "18% ~ 22%" },
            { name: "台光電 (2383)", role: "全球高階 CCL 龍頭，提供衛星與太空運算板所需之 Ultra Low Loss 基板材料", margin: "28% ~ 32%" },
            { name: "耀華 (2367) / 敬鵬 (2355)", role: "打入二代星鏈高階多層板、剛柔結合板與地面接收器電源主板量產", margin: "15% ~ 20%" }
          ]
        },
        {
          titleZh: "星間雷射光通訊 (Laser ISL) 與矽光子",
          status: "星鏈 V3 爆發性升級",
          description: "利用雷射光束在真空軌道直接進行衛星間 ISL 數據跳接，徹底擺脫地面轉接站依賴，V3 衛星每顆雷射終端倍增至 6~8 組。",
          keyPlayers: [
            { name: "萊德光電-KY (7717)", role: "供應雷射通信機關鍵光學鏡組與防輻射鍍膜，衛星營收佔比高達 35~45%", margin: "45% ~ 50%" },
            { name: "聯鈞 (3450) / 聯亞 (3081)", role: "矽光子雷射封裝與雷射磊晶片，解決太空太比特 (Tbps) 傳輸功耗瓶頸", margin: "22% ~ 40%" }
          ]
        },
        {
          titleZh: "化合物半導體與射頻功率放大器 (GaAs/GaN PA)",
          status: "手機直連核心",
          description: "將衛星微弱信號放大傳遞至數百公里外地面終端或一般 4G/5G 手機，砷化鎵與氮化鎵具備高頻、高效率與耐高溫優勢。",
          keyPlayers: [
            { name: "穩懋 (3105)", role: "全球砷化鎵 (GaAs) 晶圓代工霸主，包辦衛星相控陣列 RF 功率放大器代工", margin: "26% ~ 32%" },
            { name: "同欣電 (6271) / 全訊 (5222)", role: "高頻 RF 陶瓷基板封測（同欣電）與軍工級氮化鎵固態 PA（全訊）", margin: "28% ~ 56%" }
          ]
        },
        {
          titleZh: "☢️ 抗輻射晶片與航太級 FPGA (Rad-Hard Chips)",
          status: "補齊關鍵缺口 · 技術極高",
          description: "抵禦宇宙高能質子造成之 SEU 軟錯誤與總電離劑量老化，為衛星大腦、酬載數位波束成形 (DBF) 與太空 AI 容錯運算核心。",
          keyPlayers: [
            { name: "AMD / Xilinx (XQRKU060)", role: "全球航太級 Rad-Hard / Rad-Tolerant FPGA 霸主，主導衛星可重組數位訊號處理", margin: "70%+" },
            { name: "Microchip (RTG4 / PolarFire) · BAE Systems", role: "抗輻射快閃式 FPGA 與 RAD750 太空電腦處理器，低功耗且具抗單粒子翻轉優勢", margin: "65%+" }
          ]
        },
        {
          titleZh: "🔥 衛星電推進系統 (霍爾推進器 Hall Thruster)",
          status: "補齊關鍵缺口 · 軌道維運命脈",
          description: "透過太陽能電力電離氪氣 (Kr) 或氬氣 (Ar) 工質產生高效微推力，負責衛星入軌爬升、閃避太空碎片與壽終受控離軌焚毀。",
          keyPlayers: [
            { name: "SpaceX 自研氬氣霍爾推進器", role: "全球首度量產廉價「氬氣 (Argon)」霍爾推進器，推力倍增且工質成本僅氙氣 1%", margin: "垂直自製" },
            { name: "L3Harris (Aerojet Rocketdyne) · Busek · Safran", role: "歐美一線商用／軍用霍爾電推進器與離子引擎核心供應商", margin: "30% ~ 38%" }
          ]
        },
        {
          titleZh: "🧭 姿態決定與控制系統 (ADCS：星象儀 / 反作用輪)",
          status: "補齊關鍵缺口 · 精準對準關鍵",
          description: "衛星的平衡與導航神經，透過星象儀 (Star Tracker) 辨識恆星定位、反作用輪 (Reaction Wheel) 精準微調姿態，確保雷射 ISL 對準百公里外友星。",
          keyPlayers: [
            { name: "Rocket Lab (Sinclair Interplanetary) · Terma", role: "全球低軌小衛星反作用輪與高精度星象儀龍頭，累計飛行時數領先", margin: "32% ~ 40%" },
            { name: "Honeywell · Northrop Grumman", role: "高階航太光纖陀螺儀 (FOG)、磁力矩器與大型衛星姿控飛輪", margin: "35%+" }
          ]
        },
        {
          titleZh: "☀️ 太空太陽能板、鈣鈦礦與抗輻射電源 (Space Solar)",
          status: "馬斯克太空發電題材主軸",
          description: "為高功耗衛星與未來太空資料中心供電，朝向高轉換率 (>30%)、抗輻射與輕薄柔性化之鈣鈦礦疊層／三接面砷化鎵電池邁進。",
          keyPlayers: [
            { name: "中美晶 (5483) / 元晶 (6443)", role: "中美晶太空太陽能達 Tier 7 規範並小量出貨美系客戶；元晶佈局抗輻射大面積電池片（目前營收佔比仍低）", margin: "15% ~ 35%" },
            { name: "盟立 (2464) / 茂迪 (6244) / 國碩 (2405)", role: "鈣鈦礦自動化整廠塗佈設備、鈣鈦礦矽晶疊層與耐真空銀漿卡位", margin: "15% ~ 26%" }
          ]
        }
      ]
    },
    {
      id: "tier_midstream",
      nameZh: "⚡ 中游：火箭發射載具、衛星整機、測試驗證／航太保險與地面閘道站",
      nameEn: "Midstream: Launch, Satellite Bus, Testing & Space Insurance, Ground Gateways",
      color: "#0284c7",
      accent: "rgba(2, 132, 199, 0.08)",
      description: "連結地球與軌道的運輸與驗證橋樑，涵蓋可回收重型火箭、展開式能源與真空散熱系統、嚴苛環境測試與太空保險，以及全球地面閘道基地台。",
      sectors: [
        {
          titleZh: "商業火箭發射載具 (Launch Vehicles)",
          status: "SpaceX 寡占全球發射 >85%",
          description: "Falcon 9 高頻發射與 Starship 完全復用正瓦解傳統航太高成本，目標將入軌成本壓至 <$100/kg，決定軌道 AI 資料中心的經濟成敗。",
          keyPlayers: [
            { name: "SpaceX (Falcon 9 / Starship)", role: "星艦單次低軌運載達 150 噸，為 Starlink V3 與 Starmind 星座唯一可行重型載具", margin: "高自由現金流" },
            { name: "Rocket Lab (美股: RKLB) · ULA · Blue Origin", role: "Rocket Lab 開發中型火箭 Neutron，旗下 SolAero 更壟斷太空砷化鎵太陽能電池", margin: "26% ~ 30%" }
          ]
        },
        {
          titleZh: "🛰️ 太空展開能源翼與真空熱輻射冷卻 (ROSA & Radiators)",
          status: "太空 AI 物理瓶頸解法",
          description: "在真空中提供數十 kW 展開式輕量太陽能翼，並以兩相流熱管＋大面積紅外熱輻射板排出 AI 伺服器巨量廢熱。",
          keyPlayers: [
            { name: "Redwire (美股: RDW) · First Solar (FSLR)", role: "Redwire ROSA 捲軸太陽能翼已用於國際太空站；FSLR 領先薄膜抗高溫光伏技術", margin: "26% ~ 44%" },
            { name: "健策 (3653) / 奇鋐 (3017) / 雙鴻 (3324)", role: "超高導熱均熱片與航太級兩相流熱管散熱技術，為未來太空散熱核心候選", margin: "22% ~ 38%" }
          ]
        },
        {
          titleZh: "🧪 衛星環境測試驗證與航太保險 (AIT Testing & Space Insurance)",
          status: "補齊關鍵缺口 · 上天前最後防線",
          description: "衛星升空前必須通過熱真空艙 (TVAC)、震動衝擊、電磁相容 (EMC)、OTA 天線場型與高能輻射測試，並投保發射與首年在軌保險。",
          keyPlayers: [
            { name: "耀登 (3138) / 宜特 (3289) / 耕興 (6146)", role: "提供毫米波相控陣天線 OTA 量測、半導體抗輻射／可靠度驗證與航太電子檢測", margin: "35% ~ 45%" },
            { name: "AXA XL · Munich Re · Allianz (航太保險)", role: "全球主要太空發射與在軌承保商（近年因多起軌道失效理賠，太空保費費率大幅攀升）", margin: "風險定價" }
          ]
        },
        {
          titleZh: "🌐 地面閘道基地台與精密航太機構件",
          status: "數據中繼樞紐",
          description: "配置大型自動追蹤拋物面天線將軌道數據匯入光纖骨幹，搭配 AS9100 航太精密金屬閥門與結構件。",
          keyPlayers: [
            { name: "台揚 (2314) / 兆赫 (2485) / 百一 (6152)", role: "衛星地面站大型追蹤天線、降頻器 (LNB) 與微波傳輸設備製造", margin: "11% ~ 17%" },
            { name: "公準 (3178) / 事欣科 (4916)", role: "AS9100 航太精密金屬閥件、推進噴嘴加工與北美軍工航電線束", margin: "20% ~ 30%" }
          ]
        }
      ]
    },
    {
      id: "tier_downstream",
      nameZh: "☁️ 下游：用戶終端晶片、地面接收器 (Dishy)、多軌通訊營運與軌道 AI",
      nameEn: "Downstream: Terminal Silicon, User Terminals, Multi-Orbit Operators & Orbital AI",
      color: "#059669",
      accent: "rgba(5, 150, 105, 0.08)",
      description: "直接變現端：從用戶終端內部核心晶片與整機天線組裝，到手機直連衛星 (NTN)、全球對地遙測影像、海事航空專網，以及 Starmind 太空 AI 算力願景。",
      sectors: [
        {
          titleZh: "💻 用戶終端核心晶片與 NTN 數據機 (User Terminal Silicon)",
          status: "補齊關鍵缺口 · 數百萬台出貨心臟",
          description: "驅動地面相控陣天線數百個射頻通道的客製化波束成形 IC、基頻處理器，以及讓智慧手機直連衛星的 3GPP NTN 晶片。",
          keyPlayers: [
            { name: "意法半導體 (STMicroelectronics / STM)", role: "Starlink 用戶端接收天線核心客製化 RF/基頻晶片關鍵夥伴，累積出貨數十億顆衛星天線晶片", margin: "40% ~ 45%" },
            { name: "聯發科 (2454) / Qualcomm (QCOM)", role: "聯發科推出全球首款符合 3GPP R17 標準之 MT6825 5G NTN 衛星通訊晶片，搶攻手機與車載直連", margin: "48% ~ 56%" }
          ]
        },
        {
          titleZh: "🏠 用戶端相控陣接收器 (Dishy) 與戶外特種線纜",
          status: "台灣 ICT 組裝量產優勢",
          description: "包含電子掃描平板天線、室內 WiFi 路由器整機代工，以及抗零下 40°C 與防紫外線之戶外特種高速線纜。",
          keyPlayers: [
            { name: "啟碁 (6285) / 金寶 (2312)", role: "啟碁為 Starlink 路由器與終端機核心代工（衛星佔營收 ~12%）；金寶重啟多軌道地面設備代工", margin: "7% ~ 14%" },
            { name: "萬泰科 (6190)", role: "獨家供應 Starlink 戶外耐候抗 UV 高速連接線纜，毛利率顯著優於消費性線材", margin: "18% ~ 22%" }
          ]
        },
        {
          titleZh: "🌍 全球衛星通訊、手機直連與對地遙測營運商",
          status: "高 ARR 訂閱變現引擎",
          description: "涵蓋 Direct-to-Cell 手機直連、全球海事航空高毛利通訊、每日全球衛星影像遙測與台灣多軌代理營運。",
          keyPlayers: [
            { name: "AST SpaceMobile (ASTS) · Iridium (IRDM)", role: "ASTS 主攻標準手機直連 4G/5G；Iridium 營運 66 顆 L-band 低軌衛星，為高毛利海事/軍用現金牛", margin: "45% ~ 70%" },
            { name: "Planet Labs (PL) · Viasat (VSAT) · EchoStar (SATS)", role: "Planet Labs 每日拍攝全地球 AI 遙測影像；Viasat 與 EchoStar 掌握全球多軌航空 WiFi 與 S-band 頻譜", margin: "35% ~ 58%" },
            { name: "中華電信 (2412)", role: "台灣獨家代理 OneWeb 低軌，並整合 SES 中軌與 Astranis 台灣專屬高軌衛星，打造國安多軌韌性網", margin: "36% ~ 38%" }
          ]
        }
      ]
    }
  ],

  // 3. 馬斯克太空發電與 Starmind 太空算力專案
  muskProject: {
    title: "馬斯克 Starmind 百萬星鏈算力星座 × 太空太陽能電廠深度全景",
    titleEn: "Elon Musk's Starmind 1,000,000 Satellite AI Constellation & Space-Based Solar Power Blueprint",
    fccStatus: "美國聯邦通訊委員會 (FCC) 已受理並推進 SpaceX 分階段部署超大規模 AI 衛星星座計畫，但同時面臨嚴苛的散熱物理限制、軌道碎片審查與天文干擾爭議。",
    coreConcept: "地面 AI 資料中心正面臨 2028–2030 年全球電網負荷見頂、水資源耗竭與變電所審批長達 5 年三大瓶頸。馬斯克的願景是利用 Starship 星艦將入軌成本壓低至 <$100/kg，把 AI 伺服器送入近地軌道，就地使用大氣層外 1,361 W/m²（AM0）恆星太陽能發電。然而，這場革命絕非毫無阻力——真空中無法靠對流散熱、高能輻射軟錯誤 (SEU) 與軌道零維修性，正是工程師與投資人必須平衡檢視的硬核考驗。",
    
    breakthroughs: [
      {
        title: "☀️ 太空太陽能 (AM0)：大氣層外的恆星能源",
        icon: "⚡",
        desc: "大氣層外無雲霧衰減與空氣吸收，太陽常數達 1,361 W/m²（地面 AM1.5 約 1,000 W/m²），於晨昏太陽同步軌道可近乎 24 小時連續發電，理論年發電量為地面的 5~8 倍。"
      },
      {
        title: "❄️ 真空熱輻射散熱 (Radiators)：最大工程天險",
        icon: "🧊",
        desc: "太空真空無法靠風扇或水冷對流排熱，必須完全依靠熱管將晶片廢熱導至背光面龐大「紅外熱輻射板」，其面積需求隨晶片功耗呈線性暴增，是決定衛星重量的頭號瓶頸。"
      },
      {
        title: "🚀 Starship 星艦運載革命：<$100/kg 關鍵門檻",
        icon: "🛸",
        desc: "現行 Falcon 9 入軌成本約 $2,000/kg，唯有 Starship 實現完全快速複用將成本壓至 $100/kg 以下，軌道 AI 資料中心的每 kW 總成本才具備超越地面機房的商業經濟性。"
      }
    ],

    generations: [
      {
        gen: "Starlink v1.0",
        year: "2019",
        weight: "260 kg",
        launchVehicle: "Falcon 9",
        solarPower: "單翼矽晶太陽能 (~1.5 kW)",
        commSpec: "Ku/Ka 頻段相控陣列",
        islLaser: "無星間雷射（依賴地面站）",
        significance: "驗證大規模低軌衛星寬頻網狀通訊商業可行性"
      },
      {
        gen: "Starlink v1.5",
        year: "2021",
        weight: "305 kg",
        launchVehicle: "Falcon 9",
        solarPower: "單翼增強型太陽能 (~2.2 kW)",
        commSpec: "Ku/Ka 增頻",
        islLaser: "標配雷射星間鏈路 (ISL)",
        significance: "擺脫地面轉接限制，實現極地、大洋與航線覆蓋"
      },
      {
        gen: "Starlink v2.0 Mini",
        year: "2023-2025",
        weight: "800 kg",
        launchVehicle: "Falcon 9 (過渡期)",
        solarPower: "雙翼大面積太陽能 (~4.5 kW)",
        commSpec: "E-band 骨幹 + 4 倍頻寬",
        islLaser: "升級 100Gbps 雷射鏈路",
        significance: "首度導入廉價氬氣霍爾電推進，啟動手機直連商轉"
      },
      {
        gen: "Starlink v3.0 (次世代主力)",
        year: "2026 預期",
        weight: "1,500 ~ 2,000 kg",
        launchVehicle: "Starship 星艦專供",
        solarPower: "高效率薄膜太陽能翼 (~12 kW)",
        commSpec: "1 Tbps 下行＋完整 Direct-to-Cell",
        islLaser: "倍增至 6~8 組星間雷射終端",
        significance: "專為星艦貨艙設計，直接驅動台廠雷射光學與高階 HDI 升級"
      },
      {
        gen: "Starmind 軌道 AI 星座 (遠景)",
        year: "2027-2035 預期",
        weight: "3,000 kg+ (含大型散熱翼)",
        launchVehicle: "Starship 星艦批量發射",
        solarPower: "超大折疊太陽能陣列 (50kW+)",
        commSpec: "太比特 (Tbps) 軌道全光骨幹",
        islLaser: "全光交織太空邊緣運算星雲",
        significance: "將 AI 算力推上軌道，但須先克服真空輻射面積、SEU 與 5 年折舊挑戰"
      }
    ]
  },

  // 4. 全球與台灣「太空發電 × 低軌衛星」核心概念股資料庫（23 檔，新增衛星營收曝險度 % 與 4 檔美股）
  stocks: [
    {
      ticker: "3491.TW",
      nameZh: "昇達科",
      nameEn: "Universal Microwave Tech",
      market: "TW",
      track: "comm",
      category: "rf_microwave",
      categoryZh: "毫米波與微波高頻元件",
      country: "台灣",
      price: 368.0,
      changePct: 4.8,
      peRatio: 38.5,
      dividendYield: "2.1%",
      marketCap: "NT$ 232 億",
      currency: "NTD",
      satRevExposurePct: 48,
      exposureNote: "高純度冠軍（低軌衛星佔總營收約 45%~52%）",
      marginNum: 51.2,
      margin: "51.2%",
      roleDescription: "全球低軌衛星高頻微波元件龍頭。掌握 Ka/Ku/E-band 濾波器、天線饋源與波導管，同時為 SpaceX Starlink、OneWeb 及 Amazon Kuiper 核心直供商，受惠多星座放量最直接。",
      moat: "唯一同時打入全球三大低軌星座衛星本體與地面站的一階主力，認證壁壘極高。"
    },
    {
      ticker: "7717.TW",
      nameZh: "萊德光電-KY",
      nameEn: "Lighteam Photonics",
      market: "TW",
      track: "comm",
      category: "laser_optics",
      categoryZh: "星間雷射通訊 (ISL) 光學終端",
      country: "台灣",
      price: 195.0,
      changePct: 6.8,
      peRatio: 32.0,
      dividendYield: "1.9%",
      marketCap: "NT$ 98 億",
      currency: "NTD",
      satRevExposurePct: 40,
      exposureNote: "高純度受惠（衛星光學佔總營收約 35%~45%）",
      marginNum: 48.2,
      margin: "48.2%",
      roleDescription: "星鏈 V3 衛星雷射 ISL 終端數量由 3 組倍增至 6~8 組，供應雷射通信機關鍵抗輻射光學鏡組與微型反射鏡，是 V3 世代交替純度最高的雷射光學標的。",
      moat: "耐宇宙輻射無黃化光學鍍膜技術與超高同軸精度加工，已通過一級航太客戶飛行認證。"
    },
    {
      ticker: "4909.TW",
      nameZh: "新復興",
      nameEn: "New Era Electronics",
      market: "TW",
      track: "comm",
      category: "rf_microwave",
      categoryZh: "高頻微波通訊基板",
      country: "台灣",
      price: 118.0,
      changePct: 3.4,
      peRatio: 24.5,
      dividendYield: "2.6%",
      marketCap: "NT$ 110 億",
      currency: "NTD",
      satRevExposurePct: 35,
      exposureNote: "高純度受惠（衛星高頻板佔總營收約 30%~40%）",
      marginNum: 34.0,
      margin: "34.0%",
      roleDescription: "專注高頻微波通訊與低軌衛星天線基板壓合，隨著地面相控陣列天線與基地台出貨放量，營運槓桿彈性顯著。",
      moat: "鐵氟龍 (PTFE) 與陶瓷填充高頻基板特殊壓合工藝，良率與交期具競爭優勢。"
    },
    {
      ticker: "2313.TW",
      nameZh: "華通",
      nameEn: "Compeq Manufacturing",
      market: "TW",
      track: "comm",
      category: "space_pcb",
      categoryZh: "太空級高密度互連板 (HDI)",
      country: "台灣",
      price: 84.5,
      changePct: 3.2,
      peRatio: 16.8,
      dividendYield: "3.2%",
      marketCap: "NT$ 1,007 億",
      currency: "NTD",
      satRevExposurePct: 18,
      exposureNote: "規模霸主（衛星佔總營收約 15%~20%，但總量全球第一）",
      marginNum: 18.8,
      margin: "18.8%",
      roleDescription: "全球低軌衛星本體 HDI 板霸主（市佔率 >70%）。同時承接 SpaceX Starlink 與 Amazon Kuiper 衛星板，泰國新廠產能投產專供衛星，具穩健獲利保護。",
      moat: "滿足 Zero Outgassing 與劇烈真空冷熱震盪之厚銅 HDI 壓合技術，具絕對規模優勢。"
    },
    {
      ticker: "2367.TW",
      nameZh: "耀華",
      nameEn: "Unitech PCB",
      market: "TW",
      track: "comm",
      category: "space_pcb",
      categoryZh: "低軌衛星高階多層板",
      country: "台灣",
      price: 38.2,
      changePct: 2.8,
      peRatio: 19.5,
      dividendYield: "2.8%",
      marketCap: "NT$ 254 億",
      currency: "NTD",
      satRevExposurePct: 16,
      exposureNote: "中度純度（衛星板佔總營收約 14%~18%）",
      marginNum: 17.5,
      margin: "17.5%",
      roleDescription: "成功打入 Starlink 地面接收器主控板與衛星通訊多層板，隨泰國新廠開出與二代終端拉貨，衛星營收比重站穩一成半以上。",
      moat: "剛柔結合板與高階多層板製造底蘊深厚，為歐美網通與衛星大廠二供主力。"
    },
    {
      ticker: "3178.TW",
      nameZh: "公準",
      nameEn: "Gongin Precision",
      market: "TW",
      track: "power",
      category: "mechanics_cooling",
      categoryZh: "航太精密機械與金屬閥件",
      country: "台灣",
      price: 112.5,
      changePct: 3.7,
      peRatio: 26.0,
      dividendYield: "2.3%",
      marketCap: "NT$ 51 億",
      currency: "NTD",
      satRevExposurePct: 15,
      exposureNote: "中度純度（航太與衛星精密件約佔營收 12%~18%）",
      marginNum: 28.5,
      margin: "28.5%",
      roleDescription: "取得 AS9100 航太特許認證，供應低軌衛星精密微波結構件、高溫耐壓閥體及太空載具金屬加工模組。",
      moat: "超高精度五軸金屬加工與無應力熱處理工藝，切入歐美航太一階供應鏈。"
    },
    {
      ticker: "6285.TW",
      nameZh: "啟碁",
      nameEn: "Wistron NeWeb Corp (WNC)",
      market: "TW",
      track: "comm",
      category: "ground_terminal",
      categoryZh: "用戶端天線與地面接收器 (Dishy)",
      country: "台灣",
      price: 152.0,
      changePct: 2.4,
      peRatio: 16.5,
      dividendYield: "3.8%",
      marketCap: "NT$ 658 億",
      currency: "NTD",
      satRevExposurePct: 12,
      exposureNote: "中度純度（衛星終端與路由器約佔總營收 10%~15%）",
      marginNum: 13.2,
      margin: "13.2%",
      roleDescription: "Starlink 地面接收器 (Dishy) 與家用 WiFi 路由器核心組裝廠，出貨規模達數百萬台，同時切入車載與企業級相控陣天線代工。",
      moat: "高頻天線系統整合實力搭配超大規模自動化組裝與越南／台灣雙基地產能。"
    },
    {
      ticker: "6190.TW",
      nameZh: "萬泰科",
      nameEn: "Wonderful Hi-Tech",
      market: "TW",
      track: "comm",
      category: "ground_terminal",
      categoryZh: "戶外耐候特種通訊線纜",
      country: "台灣",
      price: 36.5,
      changePct: 4.6,
      peRatio: 18.0,
      dividendYield: "4.1%",
      marketCap: "NT$ 60 億",
      currency: "NTD",
      satRevExposurePct: 10,
      exposureNote: "中度純度（衛星特種線纜約佔營收 8%~12%，毛利貢獻高）",
      marginNum: 20.5,
      margin: "20.5%",
      roleDescription: "獨家供應 Starlink 戶外防水、耐零下 40°C 與抗 UV 特種衛星連接線纜，產品單價與毛利率明顯優於一般網路線。",
      moat: "特種抗老化絕緣材料配方與高密度抗干擾屏蔽工藝，獲星鏈長期獨家供貨資格。"
    },
    {
      ticker: "3138.TW",
      nameZh: "耀登",
      nameEn: "Auden Techno",
      market: "TW",
      track: "comm",
      category: "ground_terminal",
      categoryZh: "相控陣天線與 OTA 測試驗證",
      country: "台灣",
      price: 132.0,
      changePct: 2.2,
      peRatio: 31.0,
      dividendYield: "2.0%",
      marketCap: "NT$ 65 億",
      currency: "NTD",
      satRevExposurePct: 10,
      exposureNote: "中度純度（衛星天線與 OTA 量測約佔營收 8%~12%）",
      marginNum: 40.5,
      margin: "40.5%",
      roleDescription: "參與 TASA 國家太空中心 B5G 衛星終端開發，提供 Ka/Ku 頻段相控陣列天線設計及高頻 OTA 測試實驗室認證服務。",
      moat: "台灣少數同時具備毫米波天線設計研發與航太級電磁波量測實驗室雙引擎廠商。"
    },
    {
      ticker: "2383.TW",
      nameZh: "台光電",
      nameEn: "Elite Material (EMC)",
      market: "TW",
      track: "comm",
      category: "space_pcb",
      categoryZh: "高階銅箔基板 (CCL)",
      country: "台灣",
      price: 495.0,
      changePct: 3.8,
      peRatio: 22.5,
      dividendYield: "2.4%",
      marketCap: "NT$ 1,650 億",
      currency: "NTD",
      satRevExposurePct: 7,
      exposureNote: "低~中度純度（衛星佔比 ~6-8%，主體為 AI 伺服器雙引擎）",
      marginNum: 29.8,
      margin: "29.8%",
      roleDescription: "全球無鹵高速 CCL 霸主，獨家供應低軌衛星本體板與地面站所需之 Ultra Low Loss 基材；雖衛星佔比低於一成，但搭配 AI 伺服器獲利極度穩健。",
      moat: "極低介電損耗配方擁有全球絕對定價權，同時收割 AI GPU 與低軌衛星兩大趨勢。"
    },
    {
      ticker: "3105.TW",
      nameZh: "穩懋",
      nameEn: "Win Semiconductors",
      market: "TW",
      track: "comm",
      category: "rf_microwave",
      categoryZh: "砷化鎵化合物半導體代工",
      country: "台灣",
      price: 148.5,
      changePct: 3.5,
      peRatio: 28.5,
      dividendYield: "2.5%",
      marketCap: "NT$ 630 億",
      currency: "NTD",
      satRevExposurePct: 6,
      exposureNote: "低度純度（航太與低軌射頻約佔營收 5%~8%，具直連手機成長潛力）",
      marginNum: 29.5,
      margin: "29.5%",
      roleDescription: "全球最大砷化鎵 (GaAs) 晶圓代工廠。供應低軌衛星相控陣天線高頻 PA 及手機直連衛星射頻放大晶片代工。",
      moat: "手握全球逾七成砷化鎵代工市佔，高頻 GaAs/GaN 製程專利與良率難以撼動。"
    },
    {
      ticker: "3450.TW",
      nameZh: "聯鈞",
      nameEn: "FOCI / Lian Sheng",
      market: "TW",
      track: "comm",
      category: "laser_optics",
      categoryZh: "矽光子雷射封裝與光通訊",
      country: "台灣",
      price: 245.0,
      changePct: 5.2,
      peRatio: 36.0,
      dividendYield: "1.8%",
      marketCap: "NT$ 357 億",
      currency: "NTD",
      satRevExposurePct: 5,
      exposureNote: "初期卡位（光通訊雷射封裝主體為 AI 資料中心，衛星 ISL 佔比 <5%）",
      marginNum: 24.0,
      margin: "24.0%",
      roleDescription: "矽光子與高速雷射二極體封裝技術先驅，除供應地面 AI 資料中心 800G 光模組外，亦具備延伸至星間雷射光引擎封裝實力。",
      moat: "頂級光電雷射封裝良率與產能，為高速光通訊關鍵代工夥伴。"
    },
    {
      ticker: "2312.TW",
      nameZh: "金寶",
      nameEn: "Kinpo Electronics",
      market: "TW",
      track: "comm",
      category: "ground_terminal",
      categoryZh: "地面設備 EMS 代工",
      country: "台灣",
      price: 24.8,
      changePct: 1.9,
      peRatio: 18.5,
      dividendYield: "3.0%",
      marketCap: "NT$ 370 億",
      currency: "NTD",
      satRevExposurePct: 3,
      exposureNote: "⚠️ 低曝險提醒（營收基數龐大，衛星地面代工目前僅佔約 2%~4%）",
      marginNum: 7.2,
      margin: "7.2%",
      roleDescription: "老牌 EMS 電子代工大廠，重啟多軌道衛星地面接收機與通訊設備代工佈局。投資須留意其母體營收規模大，衛星短期對整體獲利拉動較有限。",
      moat: "泰國與東南亞超大型製造基地，具成本與非紅供應鏈轉單優勢。"
    },
    {
      ticker: "5483.TW",
      nameZh: "中美晶",
      nameEn: "Sino-American Silicon",
      market: "TW",
      track: "power",
      category: "space_solar",
      categoryZh: "太空太陽能與半導體晶圓",
      country: "台灣",
      price: 182.5,
      changePct: 2.8,
      peRatio: 15.2,
      dividendYield: "4.5%",
      marketCap: "NT$ 1,070 億",
      currency: "NTD",
      satRevExposurePct: 2,
      exposureNote: "⚠️ 早期認證期（太空太陽能已達 Tier 7 小量出貨，目前佔總營收 <2%）",
      marginNum: 34.5,
      margin: "34.5%",
      roleDescription: "在九級太空太陽能規範中已通過 Tier 7 並小量出貨美系航太客戶；現階段本業獲利主要來自子公司環球晶半導體晶圓，屬「進可攻太空題材、退有高股息保護」標的。",
      moat: "兼具高純度矽晶圓垂直整合與航太級太陽能認證先發地位。"
    },
    {
      ticker: "6443.TW",
      nameZh: "元晶",
      nameEn: "TSEC Corporation",
      market: "TW",
      track: "power",
      category: "space_solar",
      categoryZh: "太空太陽能電池與模組",
      country: "台灣",
      price: 28.5,
      changePct: 5.6,
      peRatio: 24.0,
      dividendYield: "1.8%",
      marketCap: "NT$ 142 億",
      currency: "NTD",
      satRevExposurePct: 1,
      exposureNote: "⚠️ 題材送樣期（太空電池片仍處認證測試階段，實質佔比 <1%）",
      marginNum: 15.2,
      margin: "15.2%",
      roleDescription: "台灣太陽能電池與模組大廠，因過往與北美航太接觸淵源而受太空發電題材點名；實際營運仍受地面光伏報價循環影響，操作須留意題材波動風險。",
      moat: "台灣領先的自動化大尺寸太陽能電池片產能，具客製化抗輻射測試基礎。"
    },
    {
      ticker: "2464.TW",
      nameZh: "盟立",
      nameEn: "Mirle Automation",
      market: "TW",
      track: "power",
      category: "space_solar",
      categoryZh: "鈣鈦礦太陽能自動化設備",
      country: "台灣",
      price: 78.0,
      changePct: 4.2,
      peRatio: 35.0,
      dividendYield: "2.2%",
      marketCap: "NT$ 153 億",
      currency: "NTD",
      satRevExposurePct: 2,
      exposureNote: "⚠️ 設備卡位期（鈣鈦礦產線設備處於初期接單，佔營收 <3%）",
      marginNum: 24.5,
      margin: "24.5%",
      roleDescription: "合資成立「盟立鈣鈦礦科技」，提供第三代鈣鈦礦太陽能整廠塗佈與自動化設備，卡位未來太空高效率輕量光伏產線商機。",
      moat: "半導體無塵室自動化系統與精密機電整合老牌龍頭。"
    },
    {
      ticker: "3653.TW",
      nameZh: "健策",
      nameEn: "Jentech Precision",
      market: "TW",
      track: "power",
      category: "mechanics_cooling",
      categoryZh: "超高導熱均熱片 (Heat Spreader)",
      country: "台灣",
      price: 1285.0,
      changePct: 3.6,
      peRatio: 45.0,
      dividendYield: "1.5%",
      marketCap: "NT$ 1,820 億",
      currency: "NTD",
      satRevExposurePct: 1,
      exposureNote: "⚠️ 長線技術卡位（主體為地面 AI 晶片均熱片，太空散熱尚屬遠期願景）",
      marginNum: 38.5,
      margin: "38.5%",
      roleDescription: "全球伺服器晶片均熱片王者。未來太空 AI 晶片在真空中要將劇烈熱源導出至輻射板，超高導熱均熱介面是不可或缺的關鍵環節。",
      moat: "精密鍛造與微通道均熱片專利全球獨霸，通吃 AMD 與 NVIDIA 旗艦晶片。"
    },
    {
      ticker: "2330.TW",
      nameZh: "台積電",
      nameEn: "TSMC",
      market: "TW",
      track: "power",
      category: "space_pcb",
      categoryZh: "太空 AI 晶片與先進晶圓代工",
      country: "台灣",
      price: 1060.0,
      changePct: 1.8,
      peRatio: 23.5,
      dividendYield: "1.6%",
      marketCap: "NT$ 27.5 兆",
      currency: "NTD",
      satRevExposurePct: 1,
      exposureNote: "⚠️ 極低直接曝險（太空/衛星晶片佔總營收 <1%，但為軌道 AI GPU 唯一代工心臟）",
      marginNum: 55.8,
      margin: "55.8%",
      roleDescription: "無論地面或 SpaceX 聯手 NVIDIA 推動的軌道 AI 資料中心，其 3nm/2nm AI 加速晶片與 CoWoS 先進封裝皆由台積電獨家製造；同時承接部分高階衛星基頻與射頻晶片代工。",
      moat: "全球先進製程近乎 100% 壟斷，是所有地面與太空 AI 算力擴張的終極賣鏟人。"
    },
    {
      ticker: "2317.TW",
      nameZh: "鴻海",
      nameEn: "Hon Hai / Foxconn",
      market: "TW",
      track: "comm",
      category: "ground_terminal",
      categoryZh: "AI 伺服器與衛星地面系統組裝",
      country: "台灣",
      price: 212.0,
      changePct: 2.1,
      peRatio: 16.5,
      dividendYield: "2.7%",
      marketCap: "NT$ 2.94 兆",
      currency: "NTD",
      satRevExposurePct: 2,
      exposureNote: "⚠️ 低直接曝險（母體營收破 6 兆，低軌衛星與太空實驗星佔比 <2%，主力為 GB 系列 AI 伺服器）",
      marginNum: 6.4,
      margin: "6.4%",
      roleDescription: "不僅為 NVIDIA AI 伺服器整機櫃最大組裝廠，亦自主發射珍珠號 (PEARL-1H/1C) 低軌實驗衛星並布局衛星地面站與車聯網通訊整合，具備承接未來太空伺服器模組代工潛力。",
      moat: "全球最大電子製造與液冷伺服器整機量產實力，已取得實質低軌衛星飛行履歷。"
    },

    // === 美國太空與衛星標竿 (8 檔，含補齊之 PL, IRDM, VSAT, SATS) ===
    {
      ticker: "RKLB",
      nameZh: "Rocket Lab (火箭實驗室)",
      nameEn: "Rocket Lab USA",
      market: "US",
      track: "power",
      category: "us_global",
      categoryZh: "商業火箭發射・ADCS・太空太陽能",
      country: "美國",
      price: 21.8,
      changePct: 7.4,
      peRatio: 0,
      dividendYield: "0.0%",
      marketCap: "US$ 108 億",
      currency: "USD",
      satRevExposurePct: 100,
      exposureNote: "100% 純太空股（火箭發射 + SolAero 太空太陽能 + Sinclair 反作用輪）",
      marginNum: 28.5,
      margin: "28.5%",
      roleDescription: "除 SpaceX 外全球最完整的垂直整合純太空巨頭！同時掌握 Electron/Neutron 火箭、SolAero 太空三接面砷化鎵太陽能電池，以及 Sinclair 反作用輪姿控系統。",
      moat: "橫跨發射載具、衛星本體、太空能源與 ADCS 四大命脈，無可取代的 SpaceX 二當家。"
    },
    {
      ticker: "ASTS",
      nameZh: "AST SpaceMobile",
      nameEn: "AST SpaceMobile Inc.",
      market: "US",
      track: "comm",
      category: "us_global",
      categoryZh: "手機直連衛星 (Direct-to-Cell)",
      country: "美國",
      price: 28.5,
      changePct: 9.2,
      peRatio: 0,
      dividendYield: "0.0%",
      marketCap: "US$ 82 億",
      currency: "USD",
      satRevExposurePct: 100,
      exposureNote: "100% 純手機直連低軌衛星營運商（高波動成長期）",
      marginNum: 55.0,
      margin: "商業化初期 (目標 >70%)",
      roleDescription: "全球首家實現標準 4G/5G 手機直連低軌衛星寬頻通話營運商！BlueBird 衛星配備 64㎡ 超大展開天線，獲得 AT&T、Verizon、Vodafone 與 Google 策略投資。",
      moat: "數千項軌道巨型相控陣天線專利與全球逾 45 家電信營運商覆蓋協議。"
    },
    {
      ticker: "IRDM",
      nameZh: "Iridium (銥衛星通訊)",
      nameEn: "Iridium Communications",
      market: "US",
      track: "operator",
      category: "us_global",
      categoryZh: "全球 L-band 低軌衛星通訊營運",
      country: "美國",
      price: 31.4,
      changePct: 1.5,
      peRatio: 26.8,
      dividendYield: "1.8%",
      marketCap: "US$ 36 億",
      currency: "USD",
      satRevExposurePct: 100,
      exposureNote: "100% 純低軌衛星營運商（成熟獲利現金牛，穩定配息與回購）",
      marginNum: 72.5,
      margin: "72.5%",
      roleDescription: "營運 66 顆具備星間鏈路 (ISL) 的 L-band 低軌衛星群，提供全球唯一極地無死角高可靠海事、航空、軍方與物聯網 (IoT) 通訊，並積極切入 3GPP NTN 直連。",
      moat: "L-band 頻段不受惡劣暴雨影響（抗雨衰極強），擁有龐大政府國防與海事長約。"
    },
    {
      ticker: "PL",
      nameZh: "Planet Labs (行星實驗室)",
      nameEn: "Planet Labs PBC",
      market: "US",
      track: "operator",
      category: "us_global",
      categoryZh: "低軌對地遙測與衛星影像 AI",
      country: "美國",
      price: 4.85,
      changePct: 6.1,
      peRatio: 0,
      dividendYield: "0.0%",
      marketCap: "US$ 14.5 億",
      currency: "USD",
      satRevExposurePct: 100,
      exposureNote: "100% 純低軌遙測衛星營運商（SaaS 數據訂閱模式）",
      marginNum: 56.0,
      margin: "56.0%",
      roleDescription: "營運全球最大對地觀測低軌衛星群（逾 200 顆 Dove 與高解析 Pelican 衛星），每日完整掃描地球陸地一次，為國防情報、精準農業、防災與金融商品提供衛星 AI 影像數據。",
      moat: "全球獨家累積超過十年之每日全地球歷史影像資料庫，與 NVIDIA 合作軌道邊緣 AI 推論。"
    },
    {
      ticker: "VSAT",
      nameZh: "Viasat (衛訊)",
      nameEn: "Viasat Inc.",
      market: "US",
      track: "operator",
      category: "us_global",
      categoryZh: "多軌道衛星寬頻與航空 WiFi",
      country: "美國",
      price: 13.6,
      changePct: 1.2,
      peRatio: 0,
      dividendYield: "0.0%",
      marketCap: "US$ 17.5 億",
      currency: "USD",
      satRevExposurePct: 85,
      exposureNote: "高純度衛星通訊（併購 Inmarsat 後涵蓋航空、海事與國防寬頻）",
      marginNum: 34.0,
      margin: "34.0%",
      roleDescription: "收購海事巨頭 Inmarsat 後成為全球多軌道衛星營運巨擘，稱霸北美與全球商用民航機上 WiFi、海事寬頻與美軍戰術加密通訊，同時面對 Starlink 激烈競爭。",
      moat: "深厚全球商用航空機隊合約、L/Ka 雙頻譜資產與美國國防部高加密通訊認證。"
    },
    {
      ticker: "SATS",
      nameZh: "EchoStar (回聲星 / Hughes)",
      nameEn: "EchoStar Corporation",
      market: "US",
      track: "operator",
      category: "us_global",
      categoryZh: "S-band 頻譜・衛星寬頻與地面系統",
      country: "美國",
      price: 25.4,
      changePct: 2.3,
      peRatio: 0,
      dividendYield: "0.0%",
      marketCap: "US$ 72 億",
      currency: "USD",
      satRevExposurePct: 60,
      exposureNote: "中高純度（旗下 Hughes 地面系統＋全球 S-band 衛星直連頻譜資產）",
      marginNum: 31.5,
      margin: "31.5%",
      roleDescription: "整合 DISH 與衛星寬頻霸主 Hughes Network Systems，營運 Jupiter 超高通量衛星，並握有珍貴的全球 S-band 行動衛星頻譜，正推進非地面網路 (NTN) 全球直連佈局。",
      moat: "全球極為稀缺之 S-band 衛星直連頻譜執照，以及 Hughes 全球企業地面閘道技術。"
    },
    {
      ticker: "RDW",
      nameZh: "Redwire Space",
      nameEn: "Redwire Corporation",
      market: "US",
      track: "power",
      category: "us_global",
      categoryZh: "展開式太陽能翼 (ROSA) 與太空基建",
      country: "美國",
      price: 11.2,
      changePct: 5.8,
      peRatio: 0,
      dividendYield: "0.0%",
      marketCap: "US$ 7.5 億",
      currency: "USD",
      satRevExposurePct: 100,
      exposureNote: "100% 純太空基礎設施與太陽能翼供應商",
      marginNum: 26.0,
      margin: "26.0%",
      roleDescription: "其 ROSA (Roll-Out Solar Array) 捲軸展開式太陽能翼已裝備國際太空站 (ISS) 與 NASA 任務，具備超高功率重量比，為未來大型軌道資料中心能源模組關鍵供應商。",
      moat: "太空柔性太陽能翼與軌道航電、微重力製造先驅，NASA 與歐空局核心夥伴。"
    },
    {
      ticker: "FSLR",
      nameZh: "First Solar (第一太陽能)",
      nameEn: "First Solar Inc.",
      market: "US",
      track: "power",
      category: "us_global",
      categoryZh: "美國薄膜太陽能電池霸主",
      country: "美國",
      price: 198.5,
      changePct: 2.1,
      peRatio: 18.5,
      dividendYield: "0.0%",
      marketCap: "US$ 212 億",
      currency: "USD",
      satRevExposurePct: 3,
      exposureNote: "⚠️ 技術延伸題材（主體為地面公用薄膜光伏，抗高溫薄膜具太空評估潛力）",
      marginNum: 44.2,
      margin: "44.2%",
      roleDescription: "美國最大非矽晶碲化鎘 (CdTe) 薄膜光伏巨頭，其薄膜技術具耐高溫、抗衰減優勢，亦收購瑞典 Evolar 推進鈣鈦礦疊層研發，受美國 IRA 補貼與非紅供應鏈保護。",
      moat: "全美最雄厚薄膜光電專利與鈣鈦礦疊層研發實力，獲利能力居全球光伏之冠。"
    }
  ],

  // 5. 概念股財務矩陣與衛星營收曝險評級大表
  financialMatrix: [
    { company: "昇達科 (3491)", market: "TW", sector: "低軌衛星微波高頻元件", satRevPct: 48, price: "NT$ 368", pe: "38.5x", roic: "32.5%", wacc: "7.8%", spread: "+24.7%", status: "高曝險純度冠軍", moat: "三大星座獨家直供，衛星毛利逾 50%" },
    { company: "萊德光電-KY (7717)", market: "TW", sector: "星間雷射 ISL 光學鏡組", satRevPct: 40, price: "NT$ 195", pe: "32.0x", roic: "28.0%", wacc: "8.2%", spread: "+19.8%", status: "V3 雷射高曝險", moat: "防輻射光學鍍膜，V3 終端數量倍增" },
    { company: "新復興 (4909)", market: "TW", sector: "高頻微波天線基板", satRevPct: 35, price: "NT$ 118", pe: "24.5x", roic: "24.0%", wacc: "7.9%", spread: "+16.1%", status: "高曝險彈性大", moat: "高頻 PTFE 特殊基板壓合核心製程" },
    { company: "華通 (2313)", market: "TW", sector: "太空級 HDI 衛星本體板", satRevPct: 18, price: "NT$ 84.5", pe: "16.8x", roic: "21.5%", wacc: "7.4%", spread: "+14.1%", status: "全球市佔霸主", moat: "衛星本體板市佔 >70%，規模護城河" },
    { company: "啟碁 (6285)", market: "TW", sector: "用戶端天線與路由器", satRevPct: 12, price: "NT$ 152", pe: "16.5x", roic: "22.0%", wacc: "7.3%", spread: "+14.7%", status: "穩健量產主力", moat: "Starlink 地面接收終端百萬台級組裝" },
    { company: "台光電 (2383)", market: "TW", sector: "極低損耗 CCL 基材", satRevPct: 7, price: "NT$ 495", pe: "22.5x", roic: "34.0%", wacc: "7.6%", spread: "+26.4%", status: "AI＋衛星雙引擎", moat: "全球高階 CCL 定價權，本業獲利極強" },
    { company: "金寶 (2312)", market: "TW", sector: "地面設備 EMS 代工", satRevPct: 3, price: "NT$ 24.8", pe: "18.5x", roic: "9.2%", wacc: "7.2%", spread: "+2.0%", status: "低曝險（營收基數大）", moat: "東南亞製造規模大，但衛星佔比仍低" },
    { company: "中美晶 (5483)", market: "TW", sector: "太空太陽能 Tier 7", satRevPct: 2, price: "NT$ 182.5", pe: "15.2x", roic: "26.8%", wacc: "7.5%", spread: "+19.3%", status: "早期認證＋高配息", moat: "通過 Tier 7 認證，本業受環球晶保護" },
    { company: "鴻海 (2317)", market: "TW", sector: "AI 伺服器＋珍珠號實驗星", satRevPct: 2, price: "NT$ 212", pe: "16.5x", roic: "13.2%", wacc: "7.4%", spread: "+5.8%", status: "AI 主體＋衛星延伸", moat: "GB 伺服器最大組裝廠，已具衛星飛行履歷" },
    { company: "台積電 (2330)", market: "TW", sector: "軌道 AI 先進晶片製造", satRevPct: 1, price: "NT$ 1,060", pe: "23.5x", roic: "31.0%", wacc: "7.8%", spread: "+23.2%", status: "算力終極賣鏟人", moat: "3nm/2nm 與 CoWoS 獨霸，衛星佔比極小" },
    { company: "元晶 (6443)", market: "TW", sector: "太空太陽能電池片", satRevPct: 1, price: "NT$ 28.5", pe: "24.0x", roic: "8.5%", wacc: "7.8%", spread: "+0.7%", status: "題材送樣期（高波動）", moat: "送樣測試階段，短期以地面光伏為主" },
    { company: "Iridium (IRDM)", market: "US", sector: "L-band 低軌營運商", satRevPct: 100, price: "US$ 31.4", pe: "26.8x", roic: "16.2%", wacc: "8.5%", spread: "+7.7%", status: "100% 純低軌現金牛", moat: "極地抗雨衰 L-band 與美軍長期合約" },
    { company: "Rocket Lab (RKLB)", market: "US", sector: "發射＋太空太陽能＋ADCS", satRevPct: 100, price: "US$ 21.8", pe: "N/A", roic: "14.5%", wacc: "9.8%", spread: "+4.7%", status: "100% 純航太二當家", moat: "SolAero 太空電池＋反作用輪＋火箭" },
    { company: "Planet Labs (PL)", market: "US", sector: "低軌對地遙測 AI", satRevPct: 100, price: "US$ 4.85", pe: "N/A", roic: "N/A", wacc: "10.5%", spread: "成長期", status: "100% 純遙測 SaaS", moat: "每日全地球影像獨家數據資產" },
    { company: "Viasat (VSAT)", market: "US", sector: "多軌道航空海事寬頻", satRevPct: 85, price: "US$ 13.6", pe: "N/A", roic: "6.5%", wacc: "9.2%", spread: "-2.7%", status: "轉型期（面對星鏈競爭）", moat: "Inmarsat 海事航空機隊與國防加密網" },
    { company: "EchoStar (SATS)", market: "US", sector: "S-band 頻譜與 Hughes", satRevPct: 60, price: "US$ 25.4", pe: "N/A", roic: "5.8%", wacc: "9.5%", spread: "-3.7%", status: "稀缺頻譜重整期", moat: "全球 S-band 衛星直連頻譜資產" }
  ]
};
