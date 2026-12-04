/**
 * 全球低軌衛星 × 太空發電深度財報分析資料庫 (v4.0 Flagship Analytics)
 * 財報口徑：公開資訊觀測站 (MOPS) 2025 年度合併財報、SEC Form 10-K (FY2025)
 * 註：股價與區間累計走勢為參考基準值；現金流、DOI、填息天數為歷史財報區間估算供研究教學使用。
 */
(function (global) {
  const LEO_SECTORS = [
    { id: 'all', label: '全衛星與太空產業 (18 檔)', color: '#0f172a' },
    { id: '衛星高頻與PCB核心', label: '衛星高頻與 PCB 核心', color: '#4338ca' },
    { id: '地面終端與網通代工', label: '地面終端與網通代工', color: '#0284c7' },
    { id: '太空太陽能與電信韌性', label: '太空太陽能與電信韌性', color: '#059669' },
    { id: '美股發射與衛星星座', label: '美股發射與衛星星座', color: '#7c3aed' }
  ];

  const LEO_RETURN_MONTHS = [
    '25/12', '26/01', '26/02', '26/03', '26/04', '26/05',
    '26/06', '26/07', '26/08', '26/09', '26/10', '26/11', '26/12'
  ];

  const LEO_ANALYTICS_STOCKS = [
    // ======================== 1. 衛星高頻與 PCB 核心 ========================
    {
      code: '3491',
      name: '昇達科',
      sector: '衛星高頻與PCB核心',
      tag: '台灣最純低軌衛星股 · 毫米波濾波器／雙工器 · 毛利率逾 51%',
      currency: 'NT$',
      rev2025: 'NT$24.52 億',
      eps2025: 7.83,
      epsLabel: 'NT$7.83',
      divCash: 6.8,
      pe: 34.5,
      yield: 2.52,
      grossMargin: 51.1,
      roe: 21.2,
      payout: 86.8,
      payoutStability: 88,
      satExposure: 55,
      ocfToNetIncome: 118,
      capexRatio: 16,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 毛利率高達 51.1%、ROE 21.2%、配息 6.80 元',
      returns12m: [0, 4.8, 9.6, 14.2, 11.5, 18.4, 24.1, 22.8, 28.5, 33.2, 31.0, 37.6, 42.4],
      moats: [
        { title: 'Ka/Ku/E-band 毫米波精密切削認證', desc: '同時打入 SpaceX Starlink、Amazon Kuiper 與 OneWeb 三大星座之空用酬載濾波器與天線元件，航太級認證門檻極高。' },
        { title: '超高毛利率 51.1% 定價壁壘', desc: '衛星酬載元件對輕量化、真空 Zero Outgassing 與抗溫差要求嚴苛，非一般消費性網通廠可低價搶單。' },
        { title: '越南與台灣雙產能擴張', desc: '就近配合美系衛星客戶非中供應鏈要求，快速承接 V3 衛星與 Direct-to-Cell 升級訂單。' }
      ],
      epsSplit: {
        satelliteCore: 68,
        legacyCore: 24,
        fxOther: 6,
        oneOff: 2,
        verdict: '全台灣低軌衛星獲利純度最高！逾 68% 獲利由高毛利衛星酬載與閘道站微波元件貢獻，本業含金量極高。'
      },
      regionSplit: {
        northAmerica: 64,
        europe: 18,
        taiwanAsia: 18,
        summary: '高度聚焦北美兩大美系低軌星座（SpaceX + Kuiper）與歐洲衛星營運商，外銷比重逾 85%，受美系客戶發射進度牽動最大。',
        fxRisk: '外銷以美元計價為主，台幣升值將微幅影響毛利，但高毛利率 (>50%) 提供絕佳安全緩衝。',
        tariffRisk: '已於越南設立製造基地對應美系客戶去中化與關稅要求，降低地緣貿易摩擦風險。',
        demandNote: 'SpaceX V3 衛星與 Amazon Kuiper 2026 加速部署，北美需求能見度居全產業之冠。'
      },
      passThrough: {
        lag: '約 1 ~ 2 季（客製化航太元件採專案報價，高毛利直接吸收金屬加工成本波動）',
        pricingPower: '極強（寡佔認證＋單價高，幾乎無價格戰壓力）',
        doiDays: 68,
        dsoDays: 74,
        fillDays: 18,
        consecDivYears: 14,
        inventoryVerdict: '存貨天數健康，多屬對應美系星座排程之半成品備料，OCF/淨利 118% 現金流扎實。'
      }
    },
    {
      code: '2383',
      name: '台光電',
      sector: '衛星高頻與PCB核心',
      tag: 'AI 伺服器 × 低軌衛星高頻 CCL 雙冠王 · EPS 41.66',
      currency: 'NT$',
      rev2025: 'NT$943.00 億',
      eps2025: 41.66,
      epsLabel: 'NT$41.66',
      divCash: 25.0,
      pe: 19.8,
      yield: 3.03,
      grossMargin: 29.8,
      roe: 34.2,
      payout: 60.0,
      payoutStability: 90,
      satExposure: 12,
      ocfToNetIncome: 112,
      capexRatio: 24,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 營收 943 億｜EPS 41.66 元｜ROE 34.2%｜配息 25.00 元',
      returns12m: [0, 5.2, 11.4, 16.8, 14.0, 21.5, 28.4, 31.2, 29.5, 36.8, 41.2, 44.5, 49.8],
      moats: [
        { title: '高頻高速無鹵素銅箔基板全球市佔第一', desc: '在 AI 伺服器 GPU 載板與低軌衛星低損耗高頻基板雙雙稱霸，材料配方具數年技術代差。' },
        { title: '從地表 AI 到太空資料中心必備材料', desc: '無論地面 800G 交換器或軌道 AI 運算酬載，均高度仰賴低介電損耗 (Low Df/Dk) 高階 CCL。' },
        { title: '馬來西亞與北美全球擴產布局', desc: '積極擴充海外高階產線，滿足美系雲端巨頭與太空客戶供應鏈分散要求。' }
      ],
      epsSplit: {
        satelliteCore: 14,
        legacyCore: 79,
        fxOther: 5,
        oneOff: 2,
        verdict: 'AI 伺服器與 800G 網通貢獻近八成核心獲利，低軌衛星屬高毛利加分引擎，整體 EPS 含金量頂尖。'
      },
      regionSplit: {
        northAmerica: 56,
        europe: 12,
        taiwanAsia: 32,
        summary: '終端客戶涵蓋輝達、美系四大 CSP 與 SpaceX 供應鏈，透過華通、金像電等 PCB 大廠銷往全球。',
        fxRisk: '美元收款與進口樹脂／玻纖布原物料具自然對沖效果。',
        tariffRisk: '馬來西亞檳城與美國加州廠有效分散兩岸關稅風險。',
        demandNote: '受惠 AI 伺服器換代與低軌衛星板層數升級，高階材料長期供不應求。'
      },
      passThrough: {
        lag: '約 0.5 ~ 1 季（銅價與玻纖布漲價能迅速反映於高階 M7/M8 材料報價）',
        pricingPower: '極強（高階材料寡佔，毛利率穩居近 30%）',
        doiDays: 52,
        dsoDays: 82,
        fillDays: 14,
        consecDivYears: 18,
        inventoryVerdict: '存貨週轉極快（DOI 52 天），高 ROE 34.2% 與 14 天快速填息為電子材料標竿。'
      }
    },
    {
      code: '2313',
      name: '華通',
      sector: '衛星高頻與PCB核心',
      tag: 'SpaceX 星鏈主力 PCB 供應商 · 天上衛星＋地面雙供',
      currency: 'NT$',
      rev2025: 'NT$759.96 億',
      eps2025: 5.51,
      epsLabel: 'NT$5.51',
      divCash: 2.8,
      pe: 14.2,
      yield: 3.58,
      grossMargin: 18.58,
      roe: 8.64,
      payout: 50.8,
      payoutStability: 84,
      satExposure: 24,
      ocfToNetIncome: 156,
      capexRatio: 38,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 營收創歷史次高｜毛利率升至 18.58%｜配息 2.80 元創歷史新高',
      returns12m: [0, 2.4, 5.1, 8.6, 6.2, 10.4, 14.8, 13.2, 16.5, 19.2, 18.0, 21.4, 24.8],
      moats: [
        { title: 'SpaceX 衛星天上板市佔絕對領先', desc: '同時供應 Starlink 天上衛星主機板與地面用戶終端 HDI 板，高階太空板毛利率遠高於消費電子板。' },
        { title: '泰國新廠專攻低軌衛星與 AI 伺服器', desc: '泰國廠產能開出精準對應美系衛星與美系 CSP 去中化剛需，推升 2025 毛利率跳增 2.6 個百分點。' },
        { title: '高階 HDI 技術領跑全球', desc: '深厚蘋果與衛星高階多層 HDI 製程累積，新進 PCB 廠難以突破良率門檻。' }
      ],
      epsSplit: {
        satelliteCore: 36,
        legacyCore: 56,
        fxOther: 6,
        oneOff: 2,
        verdict: '衛星營收占比約 24% 卻貢獻逾 36% 營業利益，成功擺脫純消費性手機板循環！'
      },
      regionSplit: {
        northAmerica: 68,
        europe: 10,
        taiwanAsia: 22,
        summary: '北美客戶（蘋果、SpaceX、Kuiper、美系伺服器）占近七成，泰國廠成為非中製造關鍵支點。',
        fxRisk: '美元營收占比高，台幣貶值對毛利與業外匯兌具正向貢獻。',
        tariffRisk: '泰國新廠大幅化解美中關稅風險，並強化對第二美系衛星客戶 (Kuiper) 供貨。',
        demandNote: '天上衛星板隨 V3 衛星面積放大與層數增加，單顆衛星板值持續拉升。'
      },
      passThrough: {
        lag: '約 1 ~ 1.5 季（銅箔與 CCL 原物料漲價透過產品組合升級吸收）',
        pricingPower: '中強（天上衛星板定價強，消費手機板較具競爭）',
        doiDays: 61,
        dsoDays: 88,
        fillDays: 24,
        consecDivYears: 15,
        inventoryVerdict: '營業現金流高達淨利 156%，足以支撐泰國廠資本支出並創 2.8 元配息新高。'
      }
    },
    {
      code: '3105',
      name: '穩懋',
      sector: '衛星高頻與PCB核心',
      tag: '全球砷化鎵 GaAs 代工龍頭 · 高頻功率放大器 PA',
      currency: 'NT$',
      rev2025: 'NT$166.00 億',
      eps2025: 4.0,
      epsLabel: 'NT$4.00',
      divCash: 2.0,
      pe: 31.0,
      yield: 1.61,
      grossMargin: 24.2,
      roe: 2.69,
      payout: 50.0,
      payoutStability: 64,
      satExposure: 14,
      ocfToNetIncome: 195,
      capexRatio: 44,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 營收 166 億｜EPS 4.00 元回溫｜毛利率 24.2%｜配息 2.00 元',
      returns12m: [0, -2.1, 1.5, 4.2, 2.0, 6.8, 9.4, 7.2, 11.5, 13.8, 12.1, 15.6, 17.2],
      moats: [
        { title: '全球最大化合物半導體 GaAs / GaN 晶圓代工廠', desc: '市佔率逾七成，掌握衛星高頻射頻功率放大器 (PA) 與光通訊雷射晶片 (ISL) 核心製程。' },
        { title: '高頻毫米波與抗輻射化合物材料優勢', desc: '氮化鎵 (GaN) 與砷化鎵在高功率、高頻率衛星通訊與地面相控陣列中難以被矽晶片取代。' },
        { title: '光通訊雷射鏈路 (ISL) 長線切入點', desc: '受惠 AI 光收發模組與衛星間雷射通訊發射端晶片需求逐步放量。' }
      ],
      epsSplit: {
        satelliteCore: 18,
        legacyCore: 66,
        fxOther: 8,
        oneOff: 8,
        verdict: '2025 獲利較低谷回溫，低軌衛星基礎設施與光通訊占比持續拉升，改善過去過度依賴手機 PA 的波動。'
      },
      regionSplit: {
        northAmerica: 52,
        europe: 14,
        taiwanAsia: 34,
        summary: '美歐射頻晶片設計大廠 (IDM/Fabless) 與亞洲手機／光通訊客戶並重。',
        fxRisk: '美元收款與海外機台採購具部分自然避險，匯率影響可控。',
        tariffRisk: '晶圓製造基地集中台灣，需留意陸系手機客戶去美化與美國出口管制變化。',
        demandNote: '基礎建設（含衛星與光通訊）毛利率顯著高於手機 PA，為產能利用率回升關鍵。'
      },
      passThrough: {
        lag: '約 2 季（晶圓代工固定折舊高，毛利率主要取決於產能利用率）',
        pricingPower: '中等（高階基礎設施與衛星 GaN 製程議價力佳）',
        doiDays: 92,
        dsoDays: 48,
        fillDays: 36,
        consecDivYears: 12,
        inventoryVerdict: '高折舊使 OCF/淨利達 195%，資本支出轉趨審慎以修復自由現金流與 ROE。'
      }
    },
    {
      code: '2367',
      name: '燿華',
      sector: '衛星高頻與PCB核心',
      tag: '低軌衛星地面與汽車雷達 HDI 板廠 · 泰國擴產轉型',
      currency: 'NT$',
      rev2025: '約 NT$141.0 億',
      eps2025: 0.68,
      epsLabel: 'NT$0.68',
      divCash: 0.2,
      pe: 36.5,
      yield: 0.8,
      grossMargin: 7.5,
      roe: 1.5,
      payout: 29.4,
      payoutStability: 46,
      satExposure: 18,
      ocfToNetIncome: 210,
      capexRatio: 52,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 EPS 0.68 元｜毛利率約 7.5%｜配息 0.20 元；處於泰國新廠擴產過渡期',
      returns12m: [0, -3.5, -1.8, 2.4, -0.6, -4.2, -2.5, 1.2, -1.0, -3.8, -2.1, 0.5, 1.8],
      moats: [
        { title: '美系低軌衛星地面終端板切入資格', desc: '具備高階任意層 HDI 與軟硬結合板能力，承接低軌衛星用戶端與車用雷達訂單。' },
        { title: '泰國新廠非中產能佈局', desc: '建置泰國新廠因應北美衛星與汽車客戶供應鏈轉移需求。' },
        { title: '車用高頻雷達板跨界技術', desc: '77GHz 汽車防撞雷達與衛星相控陣列具備相通之高頻材料加工經驗。' }
      ],
      epsSplit: {
        satelliteCore: 28,
        legacyCore: 58,
        fxOther: 10,
        oneOff: 4,
        verdict: '處於毛利率與新廠折舊調整期，須觀察泰國廠量產後高階衛星板放量是否拉升毛利率重返 15%+。'
      },
      regionSplit: {
        northAmerica: 48,
        europe: 22,
        taiwanAsia: 30,
        summary: '歐美汽車電子與北美低軌衛星客戶占比逾七成。',
        fxRisk: '美元與歐元收款比重高，匯率波動對低毛利時期淨利影響放大。',
        tariffRisk: '泰國廠開出為規避北美關稅壁壘之關鍵投資。',
        demandNote: '衛星與車用客戶認證期長，放量節奏需緊盯客戶拉貨排程。'
      },
      passThrough: {
        lag: '約 2 季（原物料上漲轉嫁速度慢於一線大廠）',
        pricingPower: '偏弱至中等（須靠高毛利衛星板占比提升改善體質）',
        doiDays: 78,
        dsoDays: 84,
        fillDays: 55,
        consecDivYears: 4,
        inventoryVerdict: '折舊費用偏高推升 OCF/淨利，須嚴控新廠資本支出與存貨週轉。'
      }
    },

    // ======================== 2. 地面終端與網通代工 ========================
    {
      code: '6285',
      name: '啟碁',
      sector: '地面終端與網通代工',
      tag: 'Starlink 用戶終端路由器主力 · 營收破千億網通巨頭',
      currency: 'NT$',
      rev2025: 'NT$1,103.00 億',
      eps2025: 6.41,
      epsLabel: 'NT$6.41',
      divCash: 4.3,
      pe: 20.4,
      yield: 3.28,
      grossMargin: 12.5,
      roe: 9.24,
      payout: 67.1,
      payoutStability: 86,
      satExposure: 15,
      ocfToNetIncome: 138,
      capexRatio: 28,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 營收 1,103 億｜EPS 6.41 元｜配息 4.30 元',
      returns12m: [0, 1.8, 3.6, 6.2, 4.9, 8.1, 10.5, 9.4, 12.2, 14.8, 13.5, 16.0, 18.6],
      moats: [
        { title: 'Starlink 地面 Wi-Fi 路由器核心供應商', desc: '與 SpaceX 深度合作多年，隨全球 Starlink 訂戶突破數百萬戶穩定出貨，並延伸至車用與企業級終端。' },
        { title: '台・越・墨・美四大區域彈性製造', desc: '越南與墨西哥廠高度契合 USMCA 與美國乾淨網路規範，具強大抗關稅韌性。' },
        { title: '5G FWA × 車用雷達 × 低軌衛星三箭齊發', desc: '營收破千億規模分散單一產品線波動，研發實力居台灣網通廠頂尖。' }
      ],
      epsSplit: {
        satelliteCore: 20,
        legacyCore: 72,
        fxOther: 6,
        oneOff: 2,
        verdict: '網通與車用電信設備為穩健底盤，低軌衛星終端扮演高成長動能，獲利結構均衡且配息穩定。'
      },
      regionSplit: {
        northAmerica: 70,
        europe: 15,
        taiwanAsia: 15,
        summary: '北美電信商、美系車廠與 SpaceX 占營收達七成，是台灣最純正的北美網通基建概念股。',
        fxRisk: '北美收款與零件採購多以美元計價，具高度自然避險。',
        tariffRisk: '墨西哥與越南產能比例持續拉高，面對美國關稅具同業最佳調度彈性。',
        demandNote: '北美寬頻基建 (BEAD) 與 Starlink 訂戶高速擴張雙重驅動。'
      },
      passThrough: {
        lag: '約 1 ~ 1.5 季（關鍵網通晶片與記憶體漲價採季議價機制反映）',
        pricingPower: '中等偏強（大型 ODM 規模議價與設計整合能力佳）',
        doiDays: 64,
        dsoDays: 68,
        fillDays: 26,
        consecDivYears: 19,
        inventoryVerdict: '存貨已由庫存調整期完全健康化（DOI 64 天），連 19 年穩定配息。'
      }
    },
    {
      code: '2312',
      name: '金寶',
      sector: '地面終端與網通代工',
      tag: 'Starlink 地面接收盤組裝 · 東南亞超大型 EMS 代工',
      currency: 'NT$',
      rev2025: 'NT$1,635.00 億',
      eps2025: 1.05,
      epsLabel: 'NT$1.05',
      divCash: 0.6,
      pe: 21.5,
      yield: 2.65,
      grossMargin: 6.32,
      roe: 5.79,
      payout: 57.1,
      payoutStability: 74,
      satExposure: 7,
      ocfToNetIncome: 145,
      capexRatio: 26,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 營收 1,635 億｜EPS 1.05 元｜毛利率 6.32%｜配息 0.60 元',
      returns12m: [0, 1.2, 2.8, 5.4, 3.1, 6.2, 8.8, 7.5, 9.6, 11.4, 10.2, 12.8, 14.0],
      moats: [
        { title: '泰國／菲律賓龐大非中 EMS 產能', desc: '深耕東南亞逾三十年，為 SpaceX 地面終端與北美消費電子提供極具成本優勢的大規模組裝。' },
        { title: '跨足 AI 伺服器主板與充電樁新業務', desc: '積極優化產品結構，降低低毛利消費電子比重以拉升整體獲利率。' },
        { title: '高週轉大規模採購體系', desc: '1,600 億級營收規模帶來強大供應鏈議價力與穩定營業現金流。' }
      ],
      epsSplit: {
        satelliteCore: 10,
        legacyCore: 80,
        fxOther: 6,
        oneOff: 4,
        verdict: '重要提醒：金寶營收規模達 1,635 億，低軌衛星營收曝險僅約 5%~8%，股價易隨題材波動但獲利仍看整體 EMS 本業！'
      },
      regionSplit: {
        northAmerica: 58,
        europe: 18,
        taiwanAsia: 24,
        summary: '以北美與歐洲品牌客戶為主，生產基地高度集中泰國、菲律賓與巴西。',
        fxRisk: '美元收付為主，泰銖與披索波動影響當地製造人工費用。',
        tariffRisk: '東南亞製造基地優勢顯著，為美中貿易戰下主要轉單受惠廠之一。',
        demandNote: '需同時追蹤印表機／儲存設備本業與衛星／AI 伺服器新單爬坡速度。'
      },
      passThrough: {
        lag: '約 1 季（EMS 代工採 Cost-Plus 模式，零組件漲跌多由品牌客戶承擔）',
        pricingPower: '中等（標準組裝毛利率 6.3% 偏低，靠規模週轉取勝）',
        doiDays: 58,
        dsoDays: 62,
        fillDays: 32,
        consecDivYears: 11,
        inventoryVerdict: '營運週轉穩健（OCF/淨利 145%），但低毛利率特性使其獲利彈性遠低於昇達科。'
      }
    },
    {
      code: '3062',
      name: '建漢',
      sector: '地面終端與網通代工',
      tag: '鴻海集團網通 · 低軌衛星地面路由器轉型',
      currency: 'NT$',
      rev2025: 'NT$41.87 億',
      eps2025: 0.68,
      epsLabel: 'NT$0.68',
      divCash: 0.05,
      pe: 38.0,
      yield: 0.2,
      grossMargin: 3.6,
      roe: 2.1,
      payout: 7.4,
      payoutStability: 34,
      satExposure: 10,
      ocfToNetIncome: 92,
      capexRatio: 18,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 營收 41.87 億｜EPS 0.68 元｜配息 0.05 元；獲利多含轉投資貢獻',
      returns12m: [0, -1.8, 0.9, 3.2, -2.4, -4.8, -1.5, 2.0, -0.8, -3.1, -1.2, 1.4, 0.6],
      moats: [
        { title: '鴻海集團全球製造與客戶通路奧援', desc: '背靠泛鴻海集團資源，切入 Wi-Fi 7 與低軌衛星地面接收設備聯手開發。' },
        { title: '轉投資台揚與雲端網通生態', desc: '與集團網通夥伴互補布局，但亦須留意轉投資虧損之業外連動影響。' },
        { title: '越南廠製造彈性', desc: '建立非中網通製造據點承接歐美電信標案。' }
      ],
      epsSplit: {
        satelliteCore: 12,
        legacyCore: 32,
        fxOther: 16,
        oneOff: 40,
        verdict: '警示：本業毛利率偏低 (<4%)，帳面 EPS 易受股利收入與業外投資波動影響，投資前須嚴格檢視營業利益！'
      },
      regionSplit: {
        northAmerica: 54,
        europe: 20,
        taiwanAsia: 26,
        summary: '歐美網通品牌代工為主，近年聚焦東南亞出貨。',
        fxRisk: '低毛利率結構下，匯兌損益對單季 EPS 影響度高。',
        tariffRisk: '透過越南基地降低美國進口關稅壓力。',
        demandNote: '仍處於產品組合轉型與高毛利新案認證階段。'
      },
      passThrough: {
        lag: '約 2 季（標準網通代工競爭激烈，轉嫁能力受限）',
        pricingPower: '偏弱（毛利率僅個位數中低段）',
        doiDays: 88,
        dsoDays: 76,
        fillDays: 68,
        consecDivYears: 2,
        inventoryVerdict: '營業現金流低於淨利（92%），本業獲利體質仍在修復觀察期。'
      }
    },
    {
      code: '2314',
      name: '台揚',
      sector: '地面終端與網通代工',
      tag: '老牌衛星 LNB/VSAT 射頻廠 · 虧損轉型觀察股',
      currency: 'NT$',
      rev2025: '約 NT$18.5 億',
      eps2025: -4.32,
      epsLabel: '-NT$4.32',
      divCash: 0.0,
      pe: 42.0,
      peDisplay: '虧損 (轉型期)',
      yield: 0.0,
      grossMargin: 1.2,
      roe: -18.5,
      payout: 0.0,
      payoutStability: 10,
      satExposure: 35,
      ocfToNetIncome: 45,
      capexRatio: 30,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 EPS -4.32 元、無配息；受客戶拉貨遞延與 5G O-RAN 庫存影響',
      returns12m: [0, -4.5, -8.2, -11.4, -15.0, -12.6, -16.8, -19.2, -14.5, -18.0, -21.4, -17.8, -20.5],
      moats: [
        { title: '數十年衛星地面站 VSAT 與 LNB 射頻經驗', desc: '曾為全球衛星地面收發模組先驅，握有多項高頻收發技術與歐美客戶認證。' },
        { title: 'Open RAN 5G RU 技術儲備', desc: '投入開放式電信基地台射頻單元研發，具備通訊整合底蘊。' },
        { title: '衛星曝險度高但財務修復為首要門檻', desc: '證明「高衛星概念題材不等於高獲利」，為絕佳風險對照案例。' }
      ],
      epsSplit: {
        satelliteCore: 35,
        legacyCore: 55,
        fxOther: 5,
        oneOff: 5,
        verdict: '反面教材提醒：2025 仍大虧 EPS -4.32 元，顯示即使具 35% 衛星題材，若未能打入主流星座放量仍會嚴重虧損。'
      },
      regionSplit: {
        northAmerica: 62,
        europe: 24,
        taiwanAsia: 14,
        summary: '高度仰賴北美與歐洲電信／傳統衛星客戶，受單一客戶庫存與破產重整衝擊大。',
        fxRisk: '虧損階段外幣負債與匯損更加重財務壓力。',
        tariffRisk: '需優先解決訂單規模經濟而非僅關稅議題。',
        demandNote: '傳統 GEO/VSAT 遭 Starlink 取代，須觀察新世代低軌與 O-RAN 實際出貨轉盈點。'
      },
      passThrough: {
        lag: '議價力弱，面臨客戶砍單與存貨跌價損失壓力',
        pricingPower: '弱（毛利率於損益兩平邊緣掙扎）',
        doiDays: 148,
        dsoDays: 95,
        fillDays: 0,
        consecDivYears: 0,
        inventoryVerdict: '警戒：DOI 存貨天數偏高（>140 天）且無配息，與昇達科、華通形成鮮明體質對比。'
      }
    },

    // ======================== 3. 太空太陽能與電信韌性 ========================
    {
      code: '2412',
      name: '中華電信',
      sector: '太空太陽能與電信韌性',
      tag: '台灣多軌衛星韌性樞紐 · OneWeb / SES / Astranis 獨家代理',
      currency: 'NT$',
      rev2025: 'NT$2,361.10 億',
      eps2025: 4.99,
      epsLabel: 'NT$4.99',
      divCash: 5.2,
      pe: 25.2,
      yield: 4.13,
      grossMargin: 36.83,
      roe: 10.14,
      payout: 104.2,
      payoutStability: 99,
      satExposure: 5,
      ocfToNetIncome: 198,
      capexRatio: 42,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 營收 2,361.1 億｜EPS 4.99 元超財測｜配息 5.20 元（分配率 104.2%）',
      returns12m: [0, 0.8, 1.5, 2.4, 2.1, 3.2, 4.5, 5.1, 4.8, 5.9, 6.4, 7.1, 7.8],
      moats: [
        { title: '海地星空多軌通訊獨家國家級門戶', desc: '獨家代理 OneWeb (LEO)、SES O3b mPOWER (MEO) 與 Astranis 專屬微衛星 (GEO)，稱霸台灣國防與海事韌性通訊。' },
        { title: '全台最龐大光纖海纜與地面閘道站資產', desc: '低軌衛星落地必須銜接地面光纖骨幹與政府執照，中華電信具無可取代的合規與基礎設施護城河。' },
        { title: '連續 20+ 年超穩健現金流與破百配息率', desc: 'OCF/淨利近 200%，扮演投資組合中最強的防禦型衛星基礎設施定存王。' }
      ],
      epsSplit: {
        satelliteCore: 6,
        legacyCore: 88,
        fxOther: 2,
        oneOff: 4,
        verdict: '極致穩健！近九成獲利來自台灣電信與資通訊本業，多軌衛星屬國防與企業高毛利增量服務。'
      },
      regionSplit: {
        northAmerica: 4,
        europe: 2,
        taiwanAsia: 94,
        summary: '94% 營收來自台灣本土電信、企業 IDC 與政府國防韌性專案，完全不受美國關稅衝擊。',
        fxRisk: '幾乎為純新台幣內需金流，僅衛星頻寬租賃採美元支付，匯率風險極低。',
        tariffRisk: '零出口關稅曝險，反受惠台灣數位韌性與主權雲政策預算。',
        demandNote: '遠洋漁船、航空機上 Wi-Fi 與離島／國防備援通訊長線穩健成長。'
      },
      passThrough: {
        lag: '訂閱制月租與企業長約具高度黏著性，通膨衝擊極低',
        pricingPower: '強（特許電信與國家級衛星落地門戶）',
        doiDays: 14,
        dsoDays: 42,
        fillDays: 22,
        consecDivYears: 25,
        inventoryVerdict: '極佳：服務業幾乎無存貨壓力（DOI 14 天），連續 25 年穩定配息且填息效率高。'
      }
    },
    {
      code: '6244',
      name: '茂迪',
      sector: '太空太陽能與電信韌性',
      tag: '高效 TOPCon 太陽能電池 · 探索太空與鈣鈦礦疊層',
      currency: 'NT$',
      rev2025: 'NT$30.63 億',
      eps2025: 0.14,
      epsLabel: 'NT$0.14',
      divCash: 0.14,
      pe: 38.5,
      peDisplay: '>100x (低基期)',
      yield: 0.65,
      grossMargin: 16.5,
      roe: 1.4,
      payout: 100.0,
      payoutStability: 48,
      satExposure: 6,
      ocfToNetIncome: 165,
      capexRatio: 22,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 營收 30.63 億｜EPS 0.14 元維持正獲利｜配息 0.14 元',
      returns12m: [0, -1.5, 2.2, 4.8, 1.5, 3.0, 5.4, 2.8, 0.9, 3.6, 5.2, 4.1, 6.0],
      moats: [
        { title: 'N-type TOPCon 高轉換效率電池技術', desc: '率先轉型高效率電池並避開中國低價紅海，為台灣少數於 2025 仍守住 16.5% 毛利率與正盈餘之太陽能廠。' },
        { title: '輕量化與次世代鈣鈦礦疊層研發', desc: '針對未來低軌衛星低成本太陽能翼板展開抗輻射與高效電池前瞻技術儲備。' },
        { title: '日本與歐洲利基屋頂市場認證', desc: '深耕高標準日本屋頂型模組外銷，分散台灣本土案場審批遞延風險。' }
      ],
      epsSplit: {
        satelliteCore: 5,
        legacyCore: 75,
        fxOther: 12,
        oneOff: 8,
        verdict: '目前仍以地面高效太陽能電池為主要營收來源，太空太陽能屬長線題材選擇權。'
      },
      regionSplit: {
        northAmerica: 12,
        europe: 24,
        taiwanAsia: 64,
        summary: '台灣案場與日本／歐洲高單價外銷並重，逐步拉高海外比重。',
        fxRisk: '日圓與美元匯率影響外銷利潤與矽晶圓採購成本。',
        tariffRisk: '美國對東南亞陸資太陽能課徵反傾銷稅，為非中台廠創造潛在轉單契機。',
        demandNote: '留意全球多晶矽產能過剩與台灣光電案場併網進度。'
      },
      passThrough: {
        lag: '約 1 季（上游矽料跌幅快時具短期利差，但下游組件價格競爭劇烈）',
        pricingPower: '中等（高效率 TOPCon 具小幅溢價）',
        doiDays: 58,
        dsoDays: 52,
        fillDays: 44,
        consecDivYears: 4,
        inventoryVerdict: '存貨控管明顯優於同業，維持正現金流與 100% 盈餘配發。'
      }
    },
    {
      code: '6443',
      name: '元晶',
      sector: '太空太陽能與電信韌性',
      tag: '台灣太陽能模組廠 · 曾打入太空電池話題但 2025 大虧轉型',
      currency: 'NT$',
      rev2025: 'NT$18.25 億',
      eps2025: -6.24,
      epsLabel: '-NT$6.24',
      divCash: 0.0,
      pe: 42.0,
      peDisplay: '虧損 (轉型期)',
      yield: 0.0,
      grossMargin: -12.0,
      roe: -28.0,
      payout: 0.0,
      payoutStability: 12,
      satExposure: 5,
      ocfToNetIncome: 30,
      capexRatio: 35,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 營收 18.25 億 (-59.6%)｜EPS -6.24 元（含產線改造與資產減損）、不配息',
      returns12m: [0, -3.2, -7.5, -10.4, -14.2, -18.5, -15.0, -19.6, -22.4, -18.8, -24.0, -21.5, -23.2],
      moats: [
        { title: '曾具備美系太空太陽能電池認證題材', desc: '過去因跨足 SpaceX 太陽能相關電池測試受市場矚目，累積高規格品質驗證經驗。' },
        { title: '大尺寸模組與海外新市場轉型', desc: '積極汰換舊產線並轉向日本與美國非中市場，力拚脫離台灣內需低谷。' },
        { title: '風險警示標竿：題材與財報基本面脫鉤', desc: '2025 營收腰斬並認列鉅額減損 (EPS -6.24)，提醒投資人務必核對財報與衛星營收真實占比！' }
      ],
      epsSplit: {
        satelliteCore: 4,
        legacyCore: 56,
        fxOther: 5,
        oneOff: 35,
        verdict: '高風險警戒：2025 受地面光電急凍與一次性產線資產減損衝擊大虧 EPS -6.24 元，太空營收尚不足以扭轉本業。'
      },
      regionSplit: {
        northAmerica: 10,
        europe: 8,
        taiwanAsia: 82,
        summary: '過去高度仰賴台灣內需光電案場，受案場審核放緩與東南亞進口模組競爭重創。',
        fxRisk: '台幣與美元原物料採購波動影響成本。',
        tariffRisk: '正嘗試藉美國對陸資太陽能高關稅切入北美外銷市場。',
        demandNote: '須等待單季毛利率轉正與實際外銷／太空訂單放量。'
      },
      passThrough: {
        lag: '弱（面對進口模組低價競爭，成本難以轉嫁）',
        pricingPower: '弱（2025 毛利率為負值）',
        doiDays: 112,
        dsoDays: 66,
        fillDays: 0,
        consecDivYears: 0,
        inventoryVerdict: '警戒：虧損且不配息，投資應以實質轉盈與現金流改善為前提。'
      }
    },
    {
      code: '3481',
      name: '群創',
      sector: '太空太陽能與電信韌性',
      tag: '液晶超表面衛星天線 (LC-MSA) ＋ FOPLP 面板級封裝',
      currency: 'NT$',
      rev2025: '約 NT$2,165 億',
      eps2025: 0.03,
      epsLabel: 'NT$0.03',
      divCash: 1.0,
      pe: 40.0,
      peDisplay: '轉型淨值比',
      yield: 6.45,
      grossMargin: 12.2,
      roe: 0.08,
      payout: 100.0,
      payoutStability: 52,
      satExposure: 4,
      ocfToNetIncome: 380,
      capexRatio: 46,
      source: '公開資訊觀測站 MOPS 2025 合併財報',
      prevNote: '2025 EPS 0.03 元｜每股配發 1.00 元現金（含資本公積），具 FOPLP 與液晶天線轉型題材',
      returns12m: [0, 1.5, -0.8, 3.6, 5.2, 2.4, 6.8, 9.5, 7.1, 4.8, 8.2, 10.4, 9.6],
      moats: [
        { title: '液晶平板相控陣列衛星天線技術', desc: '與美系新創 Kymeta 合作開發液晶超表面天線，省去昂貴半導體相控陣列晶片，切入車載與海事衛星終端。' },
        { title: '舊世代面板廠活化為 FOPLP 晶片封裝', desc: '把折舊完畢之 3.5 代線轉型面板級封裝，切入太空電源與 AI 晶片封裝商機。' },
        { title: '龐大折舊現金流與資產活化配息', desc: '透過處分舊廠房與資本公積維持每股 1 元現金回饋。' }
      ],
      epsSplit: {
        satelliteCore: 5,
        legacyCore: 55,
        fxOther: 10,
        oneOff: 30,
        verdict: '注意 EPS 純度：面板本業僅微利（EPS 0.03），配息 1 元仰賴資產活化與資本公積，屬轉型資產股。'
      },
      regionSplit: {
        northAmerica: 28,
        europe: 16,
        taiwanAsia: 56,
        summary: '全球面板與車用顯示器客戶分散，車載與衛星天線聚焦歐美市場。',
        fxRisk: '面板報價以美元計價，美元走強有利毛利率。',
        tariffRisk: '正積極強化車用子公司 CarUX 全球布局以避開關稅。',
        demandNote: '轉型焦點在 FOPLP 封裝量產進度與非顯示器營收占比突破 30%。'
      },
      passThrough: {
        lag: '面板報價隨中國同業稼動率與景氣週期波動',
        pricingPower: '中等偏弱（標準電視面板受中國競爭，車用與 FOPLP 較佳）',
        doiDays: 46,
        dsoDays: 60,
        fillDays: 48,
        consecDivYears: 3,
        inventoryVerdict: '高折舊使 OCF 遠高於淨利，但配息來源含資本公積須持續追蹤本業獲利改善。'
      }
    },

    // ======================== 4. 美股發射與衛星星座 ========================
    {
      code: 'FSLR',
      name: 'First Solar',
      sector: '美股發射與衛星星座',
      tag: '北美薄膜太陽能霸主 · 太空/地面 AI 電力核心 · EPS US$14.21',
      currency: 'US$',
      rev2025: 'US$5.22B',
      eps2025: 14.21,
      epsLabel: 'US$14.21',
      divCash: 0.0,
      pe: 14.6,
      yield: 0.0,
      grossMargin: 43.8,
      roe: 19.6,
      payout: 0.0,
      payoutStability: 40,
      satExposure: 15,
      ocfToNetIncome: 116,
      capexRatio: 52,
      source: 'SEC Form 10-K (FY2025)',
      prevNote: 'FY2025 營收 US$5.22B (+24.1%)｜Diluted EPS US$14.21 (+18.2%)',
      returns12m: [0, 3.4, 7.1, 10.8, 8.2, 14.5, 19.2, 17.6, 22.4, 26.8, 24.5, 29.1, 32.4],
      moats: [
        { title: '全球獨家碲化鎘 (CdTe) 薄膜太陽能技術', desc: '完全不依賴中國多晶矽供應鏈，並正布局鈣鈦礦疊層技術，是美系 AI 資料中心與未來輕量太陽能的戰略核心。' },
        { title: '美國本土製造 IRA 補貼護城河', desc: '享受美國 45X 先進製造稅收抵免，毛利率飆破 43%，遙遙領先全球晶矽同業。' },
        { title: '數年全滿在手長約訂單', desc: '鎖定北美超大規模 AI 資料中心綠電採購，盈利能見度延伸至 2028 年以後。' }
      ],
      epsSplit: {
        satelliteCore: 12,
        legacyCore: 82,
        fxOther: 4,
        oneOff: 2,
        verdict: '獲利含金量極高（EPS US$14.21），是馬斯克「AI 需要龐大太陽能電力」論點下最具真實獲利的北美能源霸主！'
      },
      regionSplit: {
        northAmerica: 86,
        europe: 6,
        taiwanAsia: 8,
        summary: '86% 營收來自美國本土公用事業與 AI 科技巨頭，並於美國、印度與越南設廠。',
        fxRisk: '純美元營收與成本架構，外匯波動極低。',
        tariffRisk: '美國對中國與東南亞太陽能課徵高關稅反而成為 First Solar 的最大利多護城河！',
        demandNote: '北美 AI 資料中心缺電潮直接推升薄膜模組長約價格。'
      },
      passThrough: {
        lag: '採多年期固定價格加權調整合約，鎖定超高毛利率',
        pricingPower: '極強（美國非中唯一巨頭，毛利率 43.8%）',
        doiDays: 64,
        dsoDays: 55,
        fillDays: 0,
        consecDivYears: 0,
        inventoryVerdict: '現金流穩健且將獲利全數再投資擴建美國與次世代鈣鈦礦產能（無配息成長股）。'
      }
    },
    {
      code: 'IRDM',
      name: 'Iridium 銥衛星',
      sector: '美股發射與衛星星座',
      tag: '極地覆蓋 L-band 星座 · 穩定獲利與配息之純衛星股',
      currency: 'US$',
      rev2025: 'US$871.7M',
      eps2025: 1.06,
      epsLabel: 'US$1.06',
      divCash: 0.56,
      pe: 26.8,
      yield: 1.98,
      grossMargin: 72.4,
      roe: 16.5,
      payout: 52.8,
      payoutStability: 82,
      satExposure: 100,
      ocfToNetIncome: 295,
      capexRatio: 22,
      source: 'SEC Form 10-K (FY2025)',
      prevNote: 'FY2025 營收 US$871.7M (+5%)｜淨利 US$114.4M｜Diluted EPS US$1.06',
      returns12m: [0, 1.5, 3.2, 4.8, 2.9, 5.4, 7.6, 6.2, 8.9, 10.4, 9.1, 11.8, 13.5],
      moats: [
        { title: '100% 全球極地覆蓋＋星間鏈路 (ISL) 現役星座', desc: '66 顆低軌衛星已完成資本支出折舊高峰，進入高自由現金流收割期，與 Starlink 互補海事／航空安全通訊。' },
        { title: '美國國防部 (DoD) 長期固定合約', desc: '具高度黏著度的政府與國防韌性通訊長約，且已推出符合 3GPP NTN 標準的手機直連 IoT 服務。' },
        { title: '超高毛利率 72% 與近 300% 現金流轉換', desc: '少數已穩定獲利、配息並持續回購庫藏股的純低軌衛星營運商。' }
      ],
      epsSplit: {
        satelliteCore: 96,
        legacyCore: 0,
        fxOther: 2,
        oneOff: 2,
        verdict: '100% 純低軌衛星營運商！衛星建置高峰已過，展現星座商轉成熟後高達 72% 毛利率的驚人現金牛體質。'
      },
      regionSplit: {
        northAmerica: 54,
        europe: 24,
        taiwanAsia: 22,
        summary: '涵蓋全球海事、航空、物聯網與美國國防部，客戶遍布 190+ 國。',
        fxRisk: '主要以美元向全球經銷商與美國政府收費，匯率風險極低。',
        tariffRisk: '屬純通訊服務與低功耗模組授權，幾乎免受實體關稅衝擊。',
        demandNote: '須持續觀察 Starlink Direct-to-Cell 與 ASTS 對語音／簡訊市場的長期競爭。'
      },
      passThrough: {
        lag: '通訊訂閱月費具高轉換成本，能平穩隨通膨調升 ARPU',
        pricingPower: '強（L-band 抗雨衰海事航空安全通訊具法規剛需）',
        doiDays: 38,
        dsoDays: 44,
        fillDays: 20,
        consecDivYears: 4,
        inventoryVerdict: '典範級現金牛：CapEx 已降至低檔，OCF/淨利高達 295% 支撐配息與回購！'
      }
    },
    {
      code: 'RKLB',
      name: 'Rocket Lab',
      sector: '美股發射與衛星星座',
      tag: 'SpaceX 最大上市對手 · Electron 高頻發射＋Neutron 火箭',
      currency: 'US$',
      rev2025: 'US$601.8M',
      eps2025: -0.37,
      epsLabel: '-US$0.37',
      divCash: 0.0,
      pe: 42.0,
      peDisplay: '高成長 (研發期)',
      yield: 0.0,
      grossMargin: 31.5,
      roe: -18.0,
      payout: 0.0,
      payoutStability: 15,
      satExposure: 100,
      ocfToNetIncome: 65,
      capexRatio: 68,
      source: 'SEC Form 10-K (FY2025)',
      prevNote: 'FY2025 營收 US$601.8M (+38% YoY)｜Diluted EPS -US$0.37（持續投入 Neutron 中型火箭）',
      returns12m: [0, 8.5, 16.2, 24.8, 18.4, 31.2, 42.5, 38.0, 49.4, 58.2, 52.0, 64.5, 72.8],
      moats: [
        { title: '全球第二高發射頻率商業火箭商', desc: 'Electron 小型火箭發射成功率領先業界，是除 SpaceX 外最可靠的商業與美國國防部專屬發射夥伴。' },
        { title: '端到端太空系統（含太陽能翼板與星象儀）', desc: '透過併購 SolAero 等公司掌握航太級三結砷化鎵太陽能電池、反作用輪與衛星本體製造，營收占比已逾六成！' },
        { title: 'Neutron 可重複使用中型火箭催化劑', desc: '瞄準巨型低軌星座批量部署市場，直接對標 Falcon 9 搶食非 SpaceX 星座發射大餅。' }
      ],
      epsSplit: {
        satelliteCore: 100,
        legacyCore: 0,
        fxOther: 0,
        oneOff: 0,
        verdict: '100% 純航太股！營收年增 38% 且毛利率升破 31%，目前帳面虧損主要來自 Neutron 火箭重磅研發投入。'
      },
      regionSplit: {
        northAmerica: 78,
        europe: 12,
        taiwanAsia: 10,
        summary: '美國太空軍 (USSF)、NASA 與商業衛星客戶占近八成，於紐西蘭與美國維吉尼亞設發射場。',
        fxRisk: '美元合約為主，紐西蘭發射營運以紐幣計價具小幅成本優勢。',
        tariffRisk: '美國本土航太國防核心承包商，高度受惠美國太空預算擴張。',
        demandNote: '股價核心催化劑為 Neutron 首飛進度與衛星本體積壓訂單轉化。'
      },
      passThrough: {
        lag: '發射與衛星製造採固定價／里程碑合約，隨發射頻率提高大幅稀釋固定成本',
        pricingPower: '強（商業發射運能全球稀缺，單次 Electron 發射定價持續上漲）',
        doiDays: 84,
        dsoDays: 56,
        fillDays: 0,
        consecDivYears: 0,
        inventoryVerdict: '高成長重資本投入期（CapEx 68%），不配息，估值看營收增速與 Neutron 商轉。'
      }
    },
    {
      code: 'ASTS',
      name: 'AST SpaceMobile',
      sector: '美股發射與衛星星座',
      tag: '手機直連低軌衛星先驅 · BlueBird 巨型相控陣列天線',
      currency: 'US$',
      rev2025: 'US$70.9M',
      eps2025: -1.34,
      epsLabel: '-US$1.34',
      divCash: 0.0,
      pe: 42.0,
      peDisplay: '商轉初期 (虧損)',
      yield: 0.0,
      grossMargin: 18.0,
      roe: -24.0,
      payout: 0.0,
      payoutStability: 10,
      satExposure: 100,
      ocfToNetIncome: 40,
      capexRatio: 88,
      source: 'SEC Form 10-K (FY2025)',
      prevNote: 'FY2025 營收 US$70.9M（閘道站交付與美國政府合約）｜EPS -US$1.34',
      returns12m: [0, 6.2, 14.5, 9.8, 18.2, 26.4, 34.0, 28.5, 39.2, 46.8, 41.0, 52.4, 58.6],
      moats: [
        { title: '全球最大商業低軌相控陣列展開天線', desc: 'BlueBird 衛星展開面積達數十平方公尺，直接讓一般未改裝 4G/5G 手機在無基地台處進行語音與寬頻上網。' },
        { title: 'AT&T / Verizon / Vodafone / Google 頂級電信聯盟', desc: '結盟全球逾 45 家電信營運商共享地面黃金低頻頻譜，免去自建零售通路成本。' },
        { title: '高風險高報酬之純 Direct-to-Cell 標的', desc: '技術驗證領先但需龐大發射資本支出，與 SpaceX D2C 展開正面頻譜與部署速度對決。' }
      ],
      epsSplit: {
        satelliteCore: 100,
        legacyCore: 0,
        fxOther: 0,
        oneOff: 0,
        verdict: '100% 早期星座建置期：2025 營收 7,090 萬美元僅為起點，仍處鉅額資本支出與股權融資階段。'
      },
      regionSplit: {
        northAmerica: 72,
        europe: 18,
        taiwanAsia: 10,
        summary: '首批商轉鎖定美國 AT&T/Verizon、歐洲 Vodafone 與日本 Rakuten 市場。',
        fxRisk: '美元融資與採購為主，短期匯率影響遠低於衛星發射進度風險。',
        tariffRisk: '美國德州組裝製造，符合美國國防與電信安全規範。',
        demandNote: '關鍵驗證指標為 2026–2027 年 45~60 顆 BlueBird 衛星連續組網達標。'
      },
      passThrough: {
        lag: '與電信商採 50/50 營收分潤模式，商轉後具極高邊際利潤',
        pricingPower: '取決於商用覆蓋率與電信商月租加購訂價',
        doiDays: 96,
        dsoDays: 62,
        fillDays: 0,
        consecDivYears: 0,
        inventoryVerdict: '極高資本支出階段（CapEx 88%），須密切追蹤帳上現金跑道與增資稀釋風險。'
      }
    },
    {
      code: 'VSAT',
      name: 'Viasat',
      sector: '美股發射與衛星星座',
      tag: '高軌＋航空機上 Wi-Fi 巨頭 · 併購 Inmarsat 整合轉型',
      currency: 'US$',
      rev2025: 'US$4.52B',
      eps2025: -4.48,
      epsLabel: '-US$4.48',
      divCash: 0.0,
      pe: 42.0,
      peDisplay: '整合減虧中',
      yield: 0.0,
      grossMargin: 34.2,
      roe: -11.5,
      payout: 0.0,
      payoutStability: 18,
      satExposure: 100,
      ocfToNetIncome: 180,
      capexRatio: 58,
      source: 'SEC Form 10-K (FY2025 / FY2026)',
      prevNote: 'FY25 營收 US$4.52B｜EPS -US$4.48；FY26 營收升至 US$4.64B、虧損大幅收斂至 -US$0.25',
      returns12m: [0, -2.4, -5.1, -1.8, 2.5, 4.8, 8.2, 6.4, 11.2, 14.5, 12.0, 16.8, 19.4],
      moats: [
        { title: '全球商用航空機上 Wi-Fi 與海事通訊龍頭', desc: '併購 Inmarsat 後掌握大量航空公司機隊合約與 L-band 海事安全通訊市場。' },
        { title: '美國國防加密衛星通訊設備', desc: '國防與先進技術部門具備高毛利加密通訊硬體與政府長約護城河。' },
        { title: '面臨 LEO 衝擊之傳統 GEO 巨頭轉型樣本', desc: 'ViaSat-3 天線異常事件後加速轉向「多軌道整合」並嚴控資本支出降債。' }
      ],
      epsSplit: {
        satelliteCore: 100,
        legacyCore: 0,
        fxOther: 0,
        oneOff: 0,
        verdict: '營業現金流龐大但背負併購高額利息與衛星折舊，FY2026 虧損已大幅收斂，轉向自由現金流轉正。'
      },
      regionSplit: {
        northAmerica: 60,
        europe: 24,
        taiwanAsia: 16,
        summary: '全球航空與海事跨國營運，美國國防與美籍航空公司占六成。',
        fxRisk: '全球航空與海事合約主要以美元結算。',
        tariffRisk: '以衛星通訊服務與美國國防設備為主，關稅衝擊低。',
        demandNote: '核心挑戰在於防禦 Starlink Aviation 搶食商用客機 Wi-Fi 換約市場。'
      },
      passThrough: {
        lag: '長約航空與國防合約穩定，但新約面臨低軌寬頻價格競爭',
        pricingPower: '中等（國防加密強，商務航空寬頻面臨 Starlink 競爭）',
        doiDays: 66,
        dsoDays: 58,
        fillDays: 0,
        consecDivYears: 0,
        inventoryVerdict: '現金流逐步改善，市場核心檢視指標為淨負債槓桿比率下降與自由現金流轉正。'
      }
    }
  ];

  const LEO_PRESET_COMBOS = [
    { id: 'tw_core', label: '🛰️ 低軌台廠核心四雄', codes: ['3491', '2383', '2313', '6285'] },
    { id: 'space_power', label: '☀️ 太空電力與太陽能', codes: ['FSLR', '6244', '6443', '3481'] },
    { id: 'us_space', label: '🚀 美股發射與衛星星座', codes: ['RKLB', 'ASTS', 'IRDM', 'VSAT'] },
    { id: 'defense_yield', label: '📡 高息電信 vs 代工純度', codes: ['2412', '3491', '2312', '2314'] }
  ];

  const LEO_PRICE_DRIVERS = [
    {
      icon: '🚀',
      title: 'Starship 試飛與發射成本曲線 (< $100/kg)',
      impact: '全衛星鏈 / 太空資料中心',
      horizon: '中期事件催化',
      desc: 'Starship 完全重複使用進度決定 V3 衛星量產與「太空發電／軌道資料中心」經濟性（Jones 2018），每次試飛成功或延宕皆直接牽動衛星族群估值。'
    },
    {
      icon: '🎯',
      title: 'SpaceX 單一客戶集中度與訂單排程',
      impact: '昇達科 / 華通 / 啟碁 / 金寶',
      horizon: '季度營收開關',
      desc: '台廠低軌供應鏈高度集中於 SpaceX（及逐步放量的 Amazon Kuiper），單一客戶改版設計、議價砍價或拉貨遞延將造成劇烈營運波動（Patatoukas 2012）。'
    },
    {
      icon: '🌡️',
      title: '太空散熱輻射瓶頸與抗輻射晶片良率',
      impact: '太空算力 / 高頻元件 / 太陽能',
      horizon: '結構性技術門檻',
      desc: '真空無法對流只能靠史蒂芬—波茲曼熱輻射（T⁴），散熱板重量面積與高能粒子單粒子翻轉 (SEU) 決定太空 AI 資料中心真實折舊週期。'
    },
    {
      icon: '📡',
      title: 'FCC / ITU 頻譜軌道審查與碎片法規',
      impact: 'Starlink / Kuiper / ASTS / 電信商',
      horizon: '政策監管風險',
      desc: '低軌軌道位置與 Ka/Ku/E-band 頻譜屬稀缺資源；凱斯勒效應防撞規範、5 年除役令與台灣 Starlink 落地股權法規直接牽動商轉速度。'
    },
    {
      icon: '💱',
      title: 'USD/TWD 匯率、銅價與非中關稅設廠',
      impact: '台廠 PCB / 網通 / CCL',
      horizon: '即時 ~ 1.5 季',
      desc: '台廠衛星外銷逾七成為美元計價，且美國 ITAR/EAR 與關稅壁壘迫使廠商赴泰國、越南、墨西哥擴產，資本支出與匯兌牽動短期毛利。'
    },
    {
      icon: '🛡️',
      title: '地緣衝突、國防韌性與主權星座預算',
      impact: '中華電 / Iridium / Rocket Lab / TASA',
      horizon: '長線剛性需求',
      desc: '烏克蘭戰場與海底電纜風險推升全球「海地星空」韌性通訊預算，台灣 TASA B5G 計畫與中華電信多軌代理具備跨景氣剛性支撐。'
    }
  ];

  const LEO_ACADEMIC_PAPERS = [
    {
      category: '軌道碎片與凱斯勒效應',
      cite: 'Kessler, D. J., & Cour-Palais, B. G. (1978). Collision frequency of artificial satellites: The creation of a debris belt. Journal of Geophysical Research, 83(A6), 2637–2646.',
      finding: '提出經典「凱斯勒效應（Kessler Syndrome）」：當低軌衛星密度超過臨界閾值，碰撞碎片將引發連鎖雪崩，限制軌道永續容量。',
      query: 'Kessler syndrome low earth orbit mega constellation debris'
    },
    {
      category: '太空太陽能發電 (SBSP)',
      cite: 'Glaser, P. E. (1968). Power from the Sun: Its Future. Science, 162(3856), 857–861；Mankins, J. C. (2012). SPS-ALPHA. Acta Astronautica.',
      finding: '奠定太空太陽能發電（SBSP）利用 AM0 零大氣衰減與近全天候日照（~1,361 W/m²）並以微波／雷射傳輸電力之工程經濟框架。',
      query: 'Space-based solar power SBSP economics wireless power transmission'
    },
    {
      category: '真空輻射散熱物理極限',
      cite: 'Gilmore, D. G. (2002). Spacecraft Thermal Control Handbook, Vol. 1 (2nd ed.). Aerospace Press / AIAA.',
      finding: '詳述太空真空環境下僅能依靠熱輻射（P = εσAT⁴）散熱之物理限制，解釋高功耗太空 AI 晶片散熱板面積與重量瓶頸。',
      query: 'Spacecraft thermal control radiator area high power orbital data center'
    },
    {
      category: '低軌星座延遲與星間雷射 (ISL)',
      cite: 'Handley, M. (2018). Delay is Not an Option: Low Latency Routing in Space. ACM HotNets；Bhattacherjee & Singla (2019), ACM CoNEXT.',
      finding: '證明 550km LEO 搭配真空光速星間雷射鏈路（ISL）在跨洲長距離通訊上可比海底光纖更低延遲，奠定金融與雲端商轉價值。',
      query: 'Low earth orbit satellite inter-satellite laser links latency routing'
    },
    {
      category: '太空輻射與晶片單粒子翻轉 (SEU)',
      cite: 'Baumann, R. C. (2005). Radiation-induced soft errors in advanced semiconductor technologies. IEEE Trans. Device & Materials Reliability, 5(3), 305–316.',
      finding: '剖析高能宇宙射線與范艾倫輻射帶引發先進製程晶片軟錯誤（SEU）與總劑量退化，影響太空運算硬體可靠度與折舊週期。',
      query: 'Space radiation single event upset SEU COTS AI chips LEO satellite'
    },
    {
      category: '巨型星座系統容量與頻譜技術比較',
      cite: 'del Portillo, I., Cameron, B. G., & Crawley, E. F. (2019). A technical comparison of three low earth orbit satellite constellation systems. Acta Astronautica, 159, 123–135.',
      finding: '系統性量化對比 SpaceX Starlink、OneWeb 與 Telesat Lightspeed 在 Ka/Ku/V 頻段、軌道高度、閘道站需求與系統吞吐量之經濟差異。',
      query: 'del Portillo technical comparison Starlink OneWeb Telesat Acta Astronautica'
    },
    {
      category: '發射成本下降曲線與商業航太經濟',
      cite: 'Jones, H. W. (2018). The Recent Large Reduction in Space Launch Cost. 48th International Conference on Environmental Systems (ICES / NASA).',
      finding: '實證追蹤商業可重複使用火箭如何將低軌發射成本由太空梭時期 >$50,000/kg 壓低逾一個數量級，為評估 <$100/kg 論點之關鍵基準。',
      query: 'Recent Large Reduction in Space Launch Cost reusable rocket economics'
    },
    {
      category: '單一客戶集中度與現金流品質',
      cite: 'Patatoukas, P. N. (2012). Customer-Base Concentration: Implications for Firm Performance and Capital Markets. The Accounting Review, 87(2)；Dechow (1994), JAE.',
      finding: '實證供應鏈高度依賴單一大客戶（如 SpaceX）在營運效率與議價／斷單風險間的雙面效應，並確立 OCF 現金流相對於應計盈餘之品質檢驗。',
      query: 'Customer-base concentration supply chain risk operating cash flow earnings quality'
    }
  ];

  global.LEO_ANALYTICS_DATA = {
    SECTORS: LEO_SECTORS,
    RETURN_MONTHS: LEO_RETURN_MONTHS,
    STOCKS: LEO_ANALYTICS_STOCKS,
    PRESET_COMBOS: LEO_PRESET_COMBOS,
    PRICE_DRIVERS: LEO_PRICE_DRIVERS,
    ACADEMIC_PAPERS: LEO_ACADEMIC_PAPERS
  };
})(window);
