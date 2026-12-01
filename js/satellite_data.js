/**
 * 低軌衛星 (LEO) 全球上下游產業鏈 × 馬斯克太空發電與軌道算力資料庫
 * (Global LEO Satellite Ecosystem & Space-Based Solar Power Intelligence Database)
 */

window.SATELLITE_DATA = {
  // 1. 全球大盤即時 KPI 指標
  kpis: [
    { label: "2026 全球低軌衛星產業規模", val: "> $265 億美元", sub: "年複合成長率 (CAGR) 達 24.5%", color: "#0284c7" },
    { label: "SpaceX Starlink 在軌衛星量", val: "> 7,800 顆", sub: "全球市佔第一 · 目標部署 42,000 顆", color: "#6d28d9" },
    { label: "FCC 核准 Starmind 算力星座", val: "1,000,000 顆", sub: "馬斯克太空 AI 資料中心獲批上限", color: "#059669" },
    { label: "近地軌道太陽能常數 (AM0)", val: "1,361 W/m²", sub: "較地面高 36% 且具備 24H 恆定照射", color: "#d97706" },
    { label: "Starship 星艦入軌成本目標", val: "< $100 / kg", sub: "相較傳統火箭發射成本暴降逾 95%", color: "#e11d48" }
  ],

  // 2. 低軌衛星產業鏈三大層級詳細賽道清單
  tiers: [
    {
      id: "tier_upstream",
      nameZh: "🧬 上游：衛星本體製造、高頻通訊載荷、太空太陽能與關鍵材料",
      nameEn: "Upstream: Satellite Bus, RF/Optical Payloads, Space Power & Materials",
      color: "#6d28d9",
      accent: "rgba(109, 40, 217, 0.08)",
      description: "低軌衛星的核心技術壁壘所在，涵蓋毫米波高頻元件、抗輻射太空級 PCB、雷射星間光通訊 (ISL)、化合物射頻放大器，以及為太空資料中心供電的次世代鈣鈦礦/砷化鎵太陽能電池。",
      sectors: [
        {
          titleZh: "高頻微波波導管與濾波器 (Waveguide & Filter)",
          status: "全球獨供優勢",
          description: "負責衛星 Ka/Ku/E-band 超高頻訊號濾波與傳輸，需承受極限發射震動與軌道劇烈溫差，技術認證週期長達 2~3 年。",
          keyPlayers: [
            { name: "昇達科 (3491)", role: "全球低軌衛星高頻元件純度第一，同時供應 SpaceX、OneWeb 與亞馬遜 Kuiper 衛星本體與地面站", margin: "48% ~ 54%" },
            { name: "新復興 (4909)", role: "專攻微波通訊基板壓合與高頻濾波板材，受惠衛星天線陣列拉貨潮", margin: "32% ~ 36%" }
          ]
        },
        {
          titleZh: "太空級高密度互連板 (Space-Grade HDI & CCL)",
          status: "市佔超過 70% 壟斷",
          description: "衛星本體內部電氣控制與相控陣列天線之高多層厚銅 HDI 板，需耐受宇宙高能射線、劇烈真空熱循環且零除氣 (Zero Outgassing)。",
          keyPlayers: [
            { name: "華通 (2313)", role: "全球衛星本體 HDI 板霸主，市佔率逾 70%，SpaceX 早期至今核心獨家供應商，泰國廠擴產專供衛星", margin: "18% ~ 22%" },
            { name: "台光電 (2383)", role: "全球高階 CCL 龍頭，提供衛星通訊與太空運算板所需之極低介電損耗 (Ultra Low Loss) 基板材料", margin: "28% ~ 32%" },
            { name: "耀華 (2367)", role: "打入二代星鏈高階多層板與地面接收站控制器，受惠衛星規格升級", margin: "16% ~ 20%" },
            { name: "敬鵬 (2355)", role: "全球車用 PCB 巨頭切入星鏈地面接收器與衛星電源主板量產", margin: "15% ~ 18%" }
          ]
        },
        {
          titleZh: "星間雷射光通訊 (Laser ISL) 與矽光子",
          status: "星鏈 V3 必備爆發性升級",
          description: "利用雷射光束在真空無阻礙軌道中直接進行衛星對衛星（Inter-Satellite Link）太比特級高速數據傳輸，徹底擺脫對地面轉接站的依賴。",
          keyPlayers: [
            { name: "萊德光電-KY (7717)", role: "SpaceX V3 衛星每顆配置多達 6~8 組雷射終端，供應精密光學收發核心鏡組", margin: "45% ~ 50%" },
            { name: "聯鈞 (3450)", role: "矽光子雷射封裝與光通訊收發模組，解決太空巨量數據傳輸頻寬與功耗瓶頸", margin: "22% ~ 26%" },
            { name: "聯亞 (3081)", role: "供應雷射磊晶片 (LD/Epi Wafer)，受惠雷射通訊終端數量幾何級數倍增", margin: "35% ~ 40%" }
          ]
        },
        {
          titleZh: "化合物半導體與射頻功率放大器 (GaAs/GaN PA)",
          status: "直連手機 (Direct-to-Cell) 核心",
          description: "將衛星微弱信號放大傳遞至數百公里外之地面終端或一般 4G/5G 智慧型手機，砷化鎵與氮化鎵具備耐高溫、高頻高耐壓之絕佳優勢。",
          keyPlayers: [
            { name: "穩懋 (3105)", role: "全球砷化鎵 (GaAs) 晶圓代工霸主，包辦衛星 RF 功率放大器主流代工，延伸至衛星相控陣雷達", margin: "26% ~ 32%" },
            { name: "同欣電 (6271)", role: "高頻射頻收發模組與太空專用陶瓷基板封測，具備極佳耐熱導熱封裝實力", margin: "28% ~ 33%" },
            { name: "全訊 (5222)", role: "國防軍工級氮化鎵 (GaN) 射頻固態功率放大器製造商，卡位高階國防衛星酬載", margin: "52% ~ 56%" }
          ]
        },
        {
          titleZh: "太空太陽能板、鈣鈦礦與抗輻射電源 (Space Solar & Perovskite)",
          status: "馬斯克太空發電核心戰略",
          description: "為軌道 AI 資料中心與高功耗衛星供電的命脈，朝向高轉換效率 (>30%)、抗質子輻射、高柔性輕量化之「鈣鈦礦矽晶疊層電池」大舉邁進。",
          keyPlayers: [
            { name: "中美晶 (5483)", role: "太空太陽能達到 Tier 7 規範，太空級高轉換 PERC 產品已小量出貨美系航太客戶", margin: "32% ~ 36%" },
            { name: "元晶 (6443)", role: "台灣太陽能電池/模組龍頭，具備衛星大面積電池片研發技術與北美航太接洽經驗", margin: "14% ~ 18%" },
            { name: "盟立 (2464)", role: "轉投資「盟立鈣鈦礦科技」，供應第三代鈣鈦礦太陽能電池自動化整廠產線設備", margin: "22% ~ 26%" },
            { name: "茂迪 (6244)", role: "積極研發次世代 TOPCon 與鈣鈦礦矽晶疊層模組，搶攻極端高空光伏發電", margin: "16% ~ 20%" },
            { name: "國碩 (2405)", role: "研發太空專用耐高真空、抗高溫差之先進導電銀漿料", margin: "15% ~ 19%" }
          ]
        }
      ]
    },
    {
      id: "tier_midstream",
      nameZh: "⚡ 中游：商業火箭發射載具、地面閘道站 (Gateway) 與航太精密結構",
      nameEn: "Midstream: Launch Vehicles, Ground Gateways & Aerospace Precision Mechanics",
      color: "#0284c7",
      accent: "rgba(2, 132, 199, 0.08)",
      description: "連結地球與軌道的運輸橋樑與數據樞紐，涵蓋超低成本重型火箭發射、遍佈全球的衛星下行地面基地台，以及能承受劇烈太空環境的航太精密金屬閥件。",
      sectors: [
        {
          titleZh: "商業火箭發射服務與入軌載具 (Launch Vehicles)",
          status: "SpaceX 寡占全球發射市場",
          description: "以可重複使用獵鷹 9 號 (Falcon 9) 與星艦 (Starship) 徹底瓦解傳統航太高昂成本，推動百萬顆衛星與軌道機櫃發射之經濟可行性。",
          keyPlayers: [
            { name: "SpaceX (美股未上市)", role: "全球商業航太發射佔比 >85%，星艦 Starship 單次運載能力達 150 噸，徹底改寫太空貨運規則", margin: "高自由現金流" },
            { name: "Rocket Lab (美股: RKLB)", role: "全球僅次於 SpaceX 之小型商業發射與太空平台製造商，旗下 SolAero 為全球太空太陽能電池重鎮", margin: "26% ~ 30%" },
            { name: "Redwire (美股: RDW)", role: "專精太空基礎設施、展開式太陽能翼板 (ROSA) 與軌道 3D 列印組裝服務", margin: "24% ~ 28%" }
          ]
        },
        {
          titleZh: "地面閘道基地台 (Gateway Stations)",
          status: "全球骨幹數據交換樞紐",
          description: "配備大型自動追蹤天線球罩、微波收發器與光纖骨幹，將低軌衛星群收集的高速數據中繼至全球網際網路節點。",
          keyPlayers: [
            { name: "台揚 (2314)", role: "早期切入北美衛星地面站大型追蹤天線與微波收發設備製造", margin: "12% ~ 16%" },
            { name: "兆赫 (2485)", role: "專注衛星通訊降頻器 (LNB) 與地面通訊傳輸設備代工", margin: "13% ~ 17%" },
            { name: "百一 (6152)", role: "數位廣播與衛星通訊接收系統供應商", margin: "11% ~ 15%" }
          ]
        },
        {
          titleZh: "航太級精密金屬結構與高溫閥件",
          status: "通過 AS9100 航太特許壁壘",
          description: "供應衛星姿態微調推進噴嘴、燃燒室耐高溫合金結構、太空熱交換冷卻閥件，需具備精密五軸車銑與無瑕疵探傷技術。",
          keyPlayers: [
            { name: "公準 (3178)", role: "通過航太 AS9100 嚴苛認證，供應低軌衛星精密結構零組件與半導體航太加工", margin: "25% ~ 30%" },
            { name: "事欣科 (4916)", role: "墨西哥廠臨近美墨邊界，就近供應美系國防航太客戶線束與航電系統機構件", margin: "20% ~ 24%" },
            { name: "協易機 (4533)", role: "高階伺服沖床設備切入航太與衛星金屬外殼成型產線", margin: "28% ~ 32%" }
          ]
        }
      ]
    },
    {
      id: "tier_downstream",
      nameZh: "☁️ 下游：用戶終端接收設備 (Dishy)、手機直連衛星與軌道 AI 算力服務",
      nameEn: "Downstream: User Terminals, Direct-to-Cell & Orbital AI Cloud Services",
      color: "#059669",
      accent: "rgba(5, 150, 105, 0.08)",
      description: "最終消費者與企業應用的變現端，從全球數百萬家庭與船舶採用的相控陣列天線，到 4G/5G 手機直連無死角通訊，乃至 Starmind 軌道 AI 雲端即時推論運算。",
      sectors: [
        {
          titleZh: "用戶端相控陣列接收設備 (User Terminal / Dishy)",
          status: "台灣資通訊 EMS 量產優勢",
          description: "包含電子掃描相控陣列平板天線、室內 WiFi 路由器、戶外散熱機構與抗干擾演算法，出貨量隨 Starlink 用戶暴增而快速放大。",
          keyPlayers: [
            { name: "啟碁 (6285)", role: "Starlink 用戶端天線 (Dishy) 與家用路由器整機代工核心大廠，全球出貨百萬台規模", margin: "12% ~ 14%" },
            { name: "金寶 (2312)", role: "老牌通訊製造 EMS 巨擘，重啟多軌道衛星地面接收設備與基站代工佈局", margin: "6.5% ~ 8%" },
            { name: "耀登 (3138)", role: "相控陣列天線設計、毫米波陣列模組與 OTA 太空高頻量測認證服務", margin: "38% ~ 42%" }
          ]
        },
        {
          titleZh: "特種耐候通訊線纜與高速互連",
          status: "抗 UV、抗極端溫差高毛利",
          description: "連接屋頂天線至室內主機之戶外特種防水、抗紫外線破壞、耐零下 40°C 至高溫 85°C 嚴苛氣候的高速銅軸網路線纜。",
          keyPlayers: [
            { name: "萬泰科 (6190)", role: "獨家供應 Starlink 戶外防水超耐候特種高速網路傳輸線纜，毛利率顯著拉升", margin: "18% ~ 22%" }
          ]
        },
        {
          titleZh: "手機直連衛星 (Direct-to-Cell) 商業營運",
          status: "消滅全球行動通訊死角",
          description: "無須更換專用衛星電話，直接以一般標準智慧型手機連結軌道衛星，實現全球沙漠、海洋、高山無死角語音、簡訊與數據救援。",
          keyPlayers: [
            { name: "AST SpaceMobile (美股: ASTS)", role: "全球首家直連 4G/5G 手機商業化營運商，擁 64 平方米超巨大太空天線陣列，結盟 AT&T / Verizon", margin: "爆發期高估值" },
            { name: "Starlink Direct-to-Cell", role: "SpaceX 攜手 T-Mobile 推進全球手機直連，由 V2 Mini / V3 衛星搭載大型蜂巢式天線實現", margin: "內部高黏著" }
          ]
        },
        {
          titleZh: "太空 AI 超算與軌道雲端服務 (Starmind)",
          status: "馬斯克終極願景：破解地球電力極限",
          description: "在軌道上直接處理氣象遙測、國防情蒐、自動駕駛模型更新與全球邊緣推論，徹底解決地面數據中心缺電與碳排卡關。",
          keyPlayers: [
            { name: "Starmind 星座 (SpaceX)", role: "FCC 核准 100 萬顆太空節點，軌道部署 NVIDIA AI 晶片，就地採集太陽能運算", margin: "無電費成本" }
          ]
        }
      ]
    }
  ],

  // 3. 馬斯克太空發電與 Starmind 太空算力深度專案
  muskProject: {
    title: "馬斯克 Starmind 百萬星鏈算力星座 × 太空太陽能電廠深度全景",
    titleEn: "Elon Musk's Starmind 1,000,000 Satellite AI Constellation & Space-Based Solar Power Blueprint",
    fccStatus: "美國聯邦通訊委員會 (FCC) 於 2024 年正式核准 SpaceX 部署上限達 1,000,000 顆具備 AI 算力之低軌衛星集群 (2040 前完成)。",
    coreConcept: "地面 AI 資料中心正面臨 2028-2030 年全球電網負荷見頂、水資源耗竭與土地環評審批卡關三大死局。馬斯克的終極解法是利用 Starship 星艦超低發射成本，將 AI 伺服器直接送入 500 公里近地軌道，就地使用近乎無限且 24 小時不間斷的『恆星級太陽能發電』，運算後僅傳輸輕量化結果回地球，徹底實現『零地球碳排、零電費成本、無限擴展』的超算星雲！",
    
    // 兩大工程命脈
    breakthroughs: [
      {
        title: "☀️ 太空太陽能 (Space Solar)：大氣層外的無限能源",
        icon: "⚡",
        desc: "大氣層外無空氣散射、無陰雨遮擋、無晝夜溫差（太陽同步軌道），太陽輻射照度高達 1,361 W/m² (地面僅約 1,000 W/m² 且每日有效發電僅 4~6 小時)。太空發電效率是地面的 5~8 倍，免除昂貴地面儲能電池成本！"
      },
      {
        title: "❄️ 真空熱輻射散熱 (Radiative Cooling)：唯一的排熱天險",
        icon: "🧊",
        desc: "太空雖極寒 (-270°C)，但因處於極高真空，『熱量無法透過空氣對流散失』！AI 晶片若無特殊導熱與輻射結構將在數秒內自融。必須依靠超高導熱均熱板 (VC) 將廢熱導至背光面巨大『熱輻射板 (Radiator Panels)』以紅外線輻射至深空。"
      },
      {
        title: "🚀 Starship 星艦運載革命：入軌成本跌破 100 美元/kg",
        icon: "🛸",
        desc: "過去送 1 公斤貨物入軌需 2 萬至 5 萬美元，現行 Falcon 9 降至 2,000 美元，而完全復用的 Starship 目標將成本壓至 100 美元以下！讓數噸重的 AI 伺服器機櫃與巨大太陽能翼板上天在商業上具備絕對可行性。"
      }
    ],

    // SpaceX Starlink 歷代演進歷程
    generations: [
      {
        gen: "Starlink v1.0",
        year: "2019",
        weight: "260 kg",
        launchVehicle: "Falcon 9",
        solarPower: "單翼矽晶太陽能 (~1.5 kW)",
        commSpec: "Ku/Ka 頻段相控陣列",
        islLaser: "無星間雷射 (需地面站中繼)",
        significance: "全球首次驗證大規模低軌衛星寬頻網狀通訊商業可行性"
      },
      {
        gen: "Starlink v1.5",
        year: "2021",
        weight: "305 kg",
        launchVehicle: "Falcon 9",
        solarPower: "單翼增強型太陽能 (~2.2 kW)",
        commSpec: "Ku/Ka 增頻",
        islLaser: "全面標配雷射星間鏈路 (ISL)",
        significance: "擺脫地面轉接站限制，實現極地、大洋與偏遠區域直接網狀跳接通訊"
      },
      {
        gen: "Starlink v2.0 Mini",
        year: "2023",
        weight: "800 kg",
        launchVehicle: "Falcon 9 (過渡期)",
        solarPower: "雙翼大面積太陽能 (~4.5 kW)",
        commSpec: "E-band 骨幹 + 4倍頻寬容量",
        islLaser: "升級版 100Gbps 雷射鏈路",
        significance: "導入氬氣霍爾電推進，首次開展手機直連 (Direct-to-Cell) 大型天線測試"
      },
      {
        gen: "Starlink v3.0 (現行主力升級)",
        year: "2025-2026",
        weight: "1,500 ~ 2,000 kg",
        launchVehicle: "Starship 星艦專供",
        solarPower: "高效率鈣鈦礦/砷化鎵混合翼 (~12 kW)",
        commSpec: "巨型相控陣 + 完整 Direct-to-Cell",
        islLaser: "多達 6~8 組星間雷射終端",
        significance: "專為星艦貨艙尺寸打造，直接向一般智慧型手機提供語音與高速數據服務"
      },
      {
        gen: "Starmind 太空算力星座 (下一階段)",
        year: "2026-2030",
        weight: "3,000 kg+ (整機櫃衛星)",
        launchVehicle: "Starship 星艦批量入軌",
        solarPower: "超大折疊式薄膜太陽能 (50kW+)",
        commSpec: "太比特 (Tbps) 軌道光骨幹",
        islLaser: "全光交織太空神經網絡",
        significance: "衛星即資料中心！內建 NVIDIA GB300 等級 AI 加速運算，就地以恆星能源跑模型"
      }
    ]
  },

  // 4. 全球與台灣「太空發電 × 低軌衛星」核心概念股資料庫 (25+ 家)
  stocks: [
    {
      ticker: "3491.TW",
      nameZh: "昇達科",
      nameEn: "Universal Microwave Tech",
      category: "rf_microwave",
      categoryZh: "毫米波與微波高頻元件",
      country: "台灣",
      price: 368.0,
      changePct: 4.8,
      peRatio: 38.5,
      dividendYield: "2.1%",
      marketCap: "NT$ 232 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐⭐ (純度最高 >45%)",
      margin: "51.2%",
      roleDescription: "全球低軌衛星高頻微波元件龍頭。獨家掌握毫米波 E-band/Ka-band 濾波器、天線饋源與波導管，同時為 SpaceX Starlink、Eutelsat OneWeb 及 Amazon Kuiper 核心直供商，衛星產品毛利高達 50%~60%！",
      moat: "全球唯一打入三大衛星巨頭衛星本體與地面站的一階主力供貨商，技術壁壘極高。"
    },
    {
      ticker: "2313.TW",
      nameZh: "華通",
      nameEn: "Compeq Manufacturing",
      category: "space_pcb",
      categoryZh: "太空級高密度互連板 (HDI)",
      country: "台灣",
      price: 84.5,
      changePct: 3.2,
      peRatio: 16.8,
      dividendYield: "3.2%",
      marketCap: "NT$ 1,007 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐⭐ (市佔第一 >70%)",
      margin: "18.8%",
      roleDescription: "全球低軌衛星本體 HDI 板龍頭，市佔率逾七成。SpaceX Starlink 衛星本體高多層板主要供應商，泰國新廠投產專供衛星，充分享受衛星代際升級紅利。",
      moat: "長期與北美航太巨頭共同研發，耐太空極端真空冷熱震盪與無氣泡壓合技術領先全球。"
    },
    {
      ticker: "5483.TW",
      nameZh: "中美晶",
      nameEn: "Sino-American Silicon",
      category: "space_solar",
      categoryZh: "太空太陽能與半導體晶圓",
      country: "台灣",
      price: 182.5,
      changePct: 2.8,
      peRatio: 15.2,
      dividendYield: "4.5%",
      marketCap: "NT$ 1,070 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐ (太空認證 Tier 7)",
      margin: "34.5%",
      roleDescription: "在九個等級的太空太陽能嚴苛規範中已通過 Tier 7 認證！太空級高轉換效率 PERC 電池已小量出貨美系航太客戶，並透過母子公司綜效卡位高階化合物半導體。",
      moat: "擁環球晶高純度矽晶圓後盾，具備完整跨足太空級高轉換效率光伏晶片量產實力。"
    },
    {
      ticker: "2383.TW",
      nameZh: "台光電",
      nameEn: "Elite Material (EMC)",
      category: "space_pcb",
      categoryZh: "高階銅箔基板 (CCL)",
      country: "台灣",
      price: 495.0,
      changePct: 3.8,
      peRatio: 22.5,
      dividendYield: "2.4%",
      marketCap: "NT$ 1,650 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐ (高階材料獨占)",
      margin: "29.8%",
      roleDescription: "全球無鹵高速銅箔基板霸主。獨家供應低軌衛星本體板與地面接收站所需之極低介電損耗 (Ultra Low Loss) CCL 材料，同時通吃 AI 伺服器與衛星雙引擎！",
      moat: "在耐高溫 Tg、超低傳輸延遲與航太級防潮阻燃配方上擁有全球絕對技術定價權。"
    },
    {
      ticker: "6443.TW",
      nameZh: "元晶",
      nameEn: "TSEC Corporation",
      category: "space_solar",
      categoryZh: "太空太陽能電池與模組",
      country: "台灣",
      price: 28.5,
      changePct: 5.6,
      peRatio: 24.0,
      dividendYield: "1.8%",
      marketCap: "NT$ 142 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐ (航太淵源深厚)",
      margin: "15.2%",
      roleDescription: "台灣太陽能電池與模組龍頭，長期與 SpaceX 團隊接觸與送樣測試。針對低軌衛星與太空飛行器研發抗輻射、高轉換效率之特殊規格太陽能電池片。",
      moat: "全台最大電池片自動化產能，具備針對極端環境客製大面積輕薄光伏模組之技術實力。"
    },
    {
      ticker: "2464.TW",
      nameZh: "盟立",
      nameEn: "Mirle Automation",
      category: "space_solar",
      categoryZh: "鈣鈦礦太陽能自動化設備",
      country: "台灣",
      price: 78.0,
      changePct: 4.2,
      peRatio: 35.0,
      dividendYield: "2.2%",
      marketCap: "NT$ 153 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐ (次世代設備卡位)",
      margin: "24.5%",
      roleDescription: "積極佈局第三代半導體光伏，轉投資成立「盟立鈣鈦礦科技」，提供次世代鈣鈦礦太陽能電池整廠塗佈、雷射劃線與自動化生產設備，搶攻未來太空發電產線！",
      moat: "半導體無塵室自動化與精密塗佈設備老牌龍頭，率先卡位鈣鈦礦商業化量產設備首班車。"
    },
    {
      ticker: "7717.TW",
      nameZh: "萊德光電-KY",
      nameEn: "Lighteam Photonics",
      category: "laser_optics",
      categoryZh: "星間雷射通訊 (ISL) 光學終端",
      country: "台灣",
      price: 195.0,
      changePct: 6.8,
      peRatio: 32.0,
      dividendYield: "1.9%",
      marketCap: "NT$ 98 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐⭐ (星鏈 V3 核心受惠)",
      margin: "48.2%",
      roleDescription: "星鏈 V3 衛星全面增加雷射終端數量（由 3 組倍增至 6~8 組），萊德供應雷射通信機關鍵光學鏡組與微型反射鏡，直接受惠衛星星間光通訊全面爆發！",
      moat: "耐宇宙輻射無黃化光學鍍膜技術與超高同軸精度加工，已通過一級航太客戶飛行認證。"
    },
    {
      ticker: "3105.TW",
      nameZh: "穩懋",
      nameEn: "Win Semiconductors",
      category: "rf_microwave",
      categoryZh: "砷化鎵化合物半導體代工",
      country: "台灣",
      price: 148.5,
      changePct: 3.5,
      peRatio: 28.5,
      dividendYield: "2.5%",
      marketCap: "NT$ 630 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐ (手機直連核心關鍵)",
      margin: "29.5%",
      roleDescription: "全球最大砷化鎵 (GaAs) 晶圓代工廠。供應低軌衛星相控陣列天線之發射端與接收端高頻 PA，亦是手機直連衛星 (Direct-to-Cell) 射頻晶片主要製造後盾。",
      moat: "手握全球逾七成砷化鎵代工市佔，具備完整高頻 GaAs、GaN 先進製程專利與量產良率。"
    },
    {
      ticker: "6285.TW",
      nameZh: "啟碁",
      nameEn: "Wistron NeWeb Corp (WNC)",
      category: "ground_terminal",
      categoryZh: "用戶端天線與地面接收器 (Dishy)",
      country: "台灣",
      price: 152.0,
      changePct: 2.4,
      peRatio: 16.5,
      dividendYield: "3.8%",
      marketCap: "NT$ 658 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐ (地面終端龍頭)",
      margin: "13.2%",
      roleDescription: "Starlink 地面接收器 (Dishy) 與家用 WiFi 路由器整機組裝核心供應商，出貨量居全球領先地位。積極開展車載、海事與戶外大型相控陣天線新訂單。",
      moat: "深厚天線高頻射頻整合實力與超大規模 EMS 自動化組裝能力，供應鏈地位穩固。"
    },
    {
      ticker: "3178.TW",
      nameZh: "公準",
      nameEn: "Gongin Precision",
      category: "mechanics_cooling",
      categoryZh: "航太精密機械與金屬閥件",
      country: "台灣",
      price: 112.5,
      changePct: 3.7,
      peRatio: 26.0,
      dividendYield: "2.3%",
      marketCap: "NT$ 51 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐ (AS9100 航太特許)",
      margin: "28.5%",
      roleDescription: "取得 AS9100 航太特許認證，供應低軌衛星與火箭地面設備精密微波結構件、高溫耐壓閥體及精密機械模組，長期與歐美航太大廠緊密合作。",
      moat: "超高精密度五軸金屬加工與無應力熱處理工藝，能滿足太空嚴苛低溫脆化與疲勞要求。"
    },
    {
      ticker: "6190.TW",
      nameZh: "萬泰科",
      nameEn: "Wonderful Hi-Tech",
      category: "ground_terminal",
      categoryZh: "戶外耐候特種通訊線纜",
      country: "台灣",
      price: 36.5,
      changePct: 4.6,
      peRatio: 18.0,
      dividendYield: "4.1%",
      marketCap: "NT$ 60 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐ (戶外特種線纜獨供)",
      margin: "20.5%",
      roleDescription: "獨家取得 SpaceX Starlink 戶外防水、耐低溫零下 40 度、抗紫外線 (UV) 之衛星天線專用連接高速線纜，毛利率顯著優於傳統消費級線材。",
      moat: "具備航太抗老化特種絕緣塑料配方與高密度屏蔽結構，獲得國際衛星大廠長期獨家訂單。"
    },
    {
      ticker: "3450.TW",
      nameZh: "聯鈞",
      nameEn: "FOCI / Lian Sheng",
      category: "laser_optics",
      categoryZh: "矽光子雷射封裝與光通訊",
      country: "台灣",
      price: 245.0,
      changePct: 5.2,
      peRatio: 36.0,
      dividendYield: "1.8%",
      marketCap: "NT$ 357 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐ (光通訊核心)",
      margin: "24.0%",
      roleDescription: "矽光子雷射封裝技術先驅。其高速光收發模組封裝能力直通次世代衛星雷射通信光引擎，解決太空中傳統銅線傳輸的高損耗與重量痛點。",
      moat: "手握全球頂級光電雷射二極體封裝技術，為星鏈高速網狀數據傳輸提供不可或缺的光電轉換。"
    },
    {
      ticker: "2367.TW",
      nameZh: "耀華",
      nameEn: "Unitech Printed Circuit Board",
      category: "space_pcb",
      categoryZh: "低軌衛星高階多層板",
      country: "台灣",
      price: 38.2,
      changePct: 2.8,
      peRatio: 19.5,
      dividendYield: "2.8%",
      marketCap: "NT$ 254 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐ (二代衛星板擴量)",
      margin: "17.5%",
      roleDescription: "成功打入 Starlink 第二代地面接收板與衛星電源通訊多層板，衛星產品營收比重持續提升至一成以上，展現強大出貨爆發力。",
      moat: "在剛柔結合板 (Rigid-Flex) 與高多層板製造具備深厚經驗，良率與交付速度備受肯定。"
    },
    {
      ticker: "6244.TW",
      nameZh: "茂迪",
      nameEn: "Motech Industries",
      category: "space_solar",
      categoryZh: "次世代 TOPCon 與鈣鈦礦疊層",
      country: "台灣",
      price: 26.8,
      changePct: 3.1,
      peRatio: 22.0,
      dividendYield: "2.5%",
      marketCap: "NT$ 104 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐ (光伏技術先行者)",
      margin: "17.2%",
      roleDescription: "老牌太陽能電池大廠，率先轉型次世代 N 型 TOPCon 電池，並與工研院合作研發鈣鈦礦/矽晶疊層高效能電池，瞄準未來高空與極端環境發電市場。",
      moat: "在雙面發電與弱光響應技術上具備豐富專利，轉換效率居台灣同業領先群。"
    },
    {
      ticker: "3653.TW",
      nameZh: "健策",
      nameEn: "Jentech Precision",
      category: "mechanics_cooling",
      categoryZh: "超高導熱均熱片 (Heat Spreader)",
      country: "台灣",
      price: 1285.0,
      changePct: 3.6,
      peRatio: 45.0,
      dividendYield: "1.5%",
      marketCap: "NT$ 1,820 億",
      currency: "NTD",
      spacePureness: "⭐⭐⭐⭐ (晶片散熱絕對霸主)",
      margin: "38.5%",
      roleDescription: "伺服器晶片均熱片王者。針對太空 AI 運算衛星所產生之密集熱源，提供超平整度、極高導熱係數之均熱片，使晶片熱能能瞬間傳遞至外部輻射散熱板。",
      moat: "鍛造與超精密微通道加工專利全球領先，通吃 AMD、NVIDIA 與航太客製晶片。"
    },

    // 美股核心標竿
    {
      ticker: "RKLB",
      nameZh: "Rocket Lab (火箭實驗室)",
      nameEn: "Rocket Lab USA",
      category: "us_global",
      categoryZh: "商業火箭發射與太空太陽能",
      country: "美國",
      price: 21.8,
      changePct: 7.4,
      peRatio: 0,
      dividendYield: "0.0%",
      marketCap: "US$ 108 億",
      currency: "USD",
      spacePureness: "⭐⭐⭐⭐⭐ (全球太空二當家)",
      margin: "28.5%",
      roleDescription: "全球僅次於 SpaceX 的商業發射巨頭，旗下 SolAero 為全球太空級三接面砷化鎵太陽能電池絕對霸主，已為全球數百顆衛星與深空探測器提供軌道能源！",
      moat: "具備自研 Electron/Neutron 火箭與完整的衛星本體平台製造 (Photon)，是除 SpaceX 外純度最高的純太空股。"
    },
    {
      ticker: "ASTS",
      nameZh: "AST SpaceMobile",
      nameEn: "AST SpaceMobile Inc.",
      category: "us_global",
      categoryZh: "手機直連衛星 (Direct-to-Cell) 營運",
      country: "美國",
      price: 28.5,
      changePct: 9.2,
      peRatio: 0,
      dividendYield: "0.0%",
      marketCap: "US$ 82 億",
      currency: "USD",
      spacePureness: "⭐⭐⭐⭐⭐ (直連手機第一純度)",
      margin: "商業化初期",
      roleDescription: "全球首家成功實現標準智慧型手機直連軌道衛星通話之營運商！其 BlueBird 衛星配備全球最大的 64 平方米低軌相控陣太陽能天線，結盟 AT&T、Verizon 與 Google。",
      moat: "擁有數千項超大型軌道相控陣天線專利，獲得美歐巨頭電信商簽署專屬商業合作協議。"
    },
    {
      ticker: "RDW",
      nameZh: "Redwire Space",
      nameEn: "Redwire Corporation",
      category: "us_global",
      categoryZh: "太空基礎設施與展開式太陽能翼",
      country: "美國",
      price: 11.2,
      changePct: 5.8,
      peRatio: 0,
      dividendYield: "0.0%",
      marketCap: "US$ 7.5 億",
      currency: "USD",
      spacePureness: "⭐⭐⭐⭐⭐ (太空太陽能核心配件)",
      margin: "26.0%",
      roleDescription: "專注太空基礎設施，其 ROSA (Roll-Out Solar Array) 捲軸展開式太陽能翼板技術已裝備於國際太空站 (ISS) 與 NASA DART 任務，具備極高能量重量比！",
      moat: "太空柔性太陽能發電與軌道機器人製造先驅，直接受惠大型軌道資料中心對能源擴充之剛需。"
    },
    {
      ticker: "FSLR",
      nameZh: "First Solar (第一太陽能)",
      nameEn: "First Solar Inc.",
      category: "us_global",
      categoryZh: "美國薄膜太陽能電池霸主",
      country: "美國",
      price: 198.5,
      changePct: 2.1,
      peRatio: 18.5,
      dividendYield: "0.0%",
      marketCap: "US$ 212 億",
      currency: "USD",
      spacePureness: "⭐⭐⭐⭐ (非矽晶薄膜技術龍頭)",
      margin: "44.2%",
      roleDescription: "美國最大薄膜光伏巨頭，專精碲化鎘 (CdTe) 薄膜電池。薄膜技術具備耐高溫、低衰減、高抗輻射等特點，是美國國防與高空/太空應用擺脫傳統矽晶的首選替代架構。",
      moat: "擁有全美最雄厚的非矽晶光電專利群與 IRA 補貼紅利，研發抗極端環境次世代光伏實力雄厚。"
    }
  ],

  // 5. 概念股財務矩陣與 ROIC-WACC 評級大表
  financialMatrix: [
    { company: "昇達科 (3491)", sector: "低軌衛星微波高頻元件", price: "NT$ 368", pe: "38.5x", roic: "32.5%", wacc: "7.8%", spread: "+24.7%", status: "高利差純度冠軍 (+24.7%)", moat: "三大低軌巨頭獨家供應，毛利破 50%" },
    { company: "華通 (2313)", sector: "太空級 HDI 衛星本體板", price: "NT$ 84.5", pe: "16.8x", roic: "21.5%", wacc: "7.4%", spread: "+14.1%", status: "高經濟價值創造", moat: "全球低軌衛星本體板市佔逾 70%" },
    { company: "台光電 (2383)", sector: "高階銅箔基板 (CCL)", price: "NT$ 495", pe: "22.5x", roic: "34.0%", wacc: "7.6%", spread: "+26.4%", status: "AI 與衛星雙料高利差", moat: "極低損耗 CCL 專利與全球高階定價權" },
    { company: "中美晶 (5483)", sector: "太空太陽能與矽晶圓", price: "NT$ 182.5", pe: "15.2x", roic: "26.8%", wacc: "7.5%", spread: "+19.3%", status: "低估值高股息利差", moat: "通過太空太陽能 Tier 7 嚴苛認證" },
    { company: "萊德光電-KY (7717)", sector: "星間雷射通訊 (ISL) 光學鏡組", price: "NT$ 195", pe: "32.0x", roic: "28.0%", wacc: "8.2%", spread: "+19.8%", status: "星鏈 V3 爆發成長", moat: "太空級光學鍍膜與雷射收發核心專利" },
    { company: "穩懋 (3105)", sector: "砷化鎵 (GaAs) 功率放大器", price: "NT$ 148.5", pe: "28.5x", roic: "19.5%", wacc: "7.9%", spread: "+11.6%", status: "週期復甦成長", moat: "全球逾 70% 砷化鎵射頻代工市佔" },
    { company: "啟碁 (6285)", sector: "地面接收器天線 (Dishy)", price: "NT$ 152", pe: "16.5x", roic: "22.0%", wacc: "7.3%", spread: "+14.7%", status: "穩健量產規模效益", moat: "星鏈百萬台相控陣天線整機組裝" },
    { company: "健策 (3653)", sector: "晶片超高導熱均熱片", price: "NT$ 1,285", pe: "45.0x", roic: "36.5%", wacc: "8.0%", spread: "+28.5%", status: "超高護城河怪物", moat: "太空 AI 晶片散熱傳導首要命脈" },
    { company: "Rocket Lab (RKLB)", sector: "商業發射與太空太陽能", price: "US$ 21.8", pe: "N/A", roic: "18.5%", wacc: "9.5%", spread: "+9.0%", status: "全球唯二完整航太平台", moat: "SolAero 太空砷化鎵太陽能電池壟斷" },
    { company: "AST SpaceMobile (ASTS)", sector: "手機直連衛星營運商", price: "US$ 28.5", pe: "N/A", roic: "25.0%", wacc: "11.0%", spread: "+14.0%", status: "革命性千億商業化", moat: "64平方米巨型相控天線專利與電信排他" }
  ]
};
