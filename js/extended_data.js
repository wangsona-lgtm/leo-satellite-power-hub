/**
 * 擴充戰情資料庫：
 * 1. 全球五大低軌競爭星座對照 (SpaceX, Amazon Kuiper, OneWeb, 中國千帆/國網, Telesat)
 * 2. 風險與反方觀點 (6 大物理/技術/監管/商業瓶頸)
 * 3. 關鍵時間軸與里程碑 (已發生 vs 預期)
 * 4. 台灣在地脈絡 (TASA B5G, 中華電信多軌合作, Starlink法規, 國防韌性)
 * 5. 航太專有名詞小辭典 (Glossary Tooltips)
 */

window.EXTENDED_SPACE_DATA = {
  // 1. 全球五大競爭星座對照矩陣
  constellations: [
    {
      name: "SpaceX Starlink (星鏈)",
      operator: "SpaceX（美國）",
      celestrakKey: "starlink",
      plannedSats: "42,000 顆（另獲批 Starmind 百萬上限）",
      inOrbitFallback: "7,800+ 顆（全球第一）",
      altitude: "340 ~ 570 km (超低軌 VLEO / LEO)",
      bands: "Ku / Ka / E-band + PCS (Direct-to-Cell)",
      launchVehicles: "自研 Falcon 9、Starship 星艦",
      status: "✅ 全面商轉（全球 >450 萬訂戶，現金流轉正）",
      statusBadge: "green",
      twSuppliers: "華通(2313)、昇達科(3491)、啟碁(6285)、台光電(2383)、萬泰科(6190)、萊德光電-KY(7717)、耀華(2367)、穩懋(3105)"
    },
    {
      name: "Amazon Project Kuiper",
      operator: "Amazon（美國）",
      celestrakKey: "kuiper",
      plannedSats: "3,236 顆（FCC 規定 2026/7 須達 50%）",
      inOrbitFallback: "首批原型與量產批次發射中",
      altitude: "590 / 610 / 630 km (三層 LEO)",
      bands: "Ka-band（搭配 AWS 雲端光纖骨幹）",
      launchVehicles: "ULA Vulcan、Blue Origin New Glenn、Arianespace Ariane 6、Falcon 9",
      status: "🚧 密集部署期（與 AWS 深度整合企業雲端服務）",
      statusBadge: "cyan",
      twSuppliers: "昇達科(3491)、華通(2313)、台光電(2383)、金寶(2312)、耀登(3138)、同欣電(6271)"
    },
    {
      name: "Eutelsat OneWeb",
      operator: "Eutelsat Group（英／法）",
      celestrakKey: "oneweb",
      plannedSats: "648 顆（一代完成，二代規劃擴編）",
      inOrbitFallback: "630+ 顆（全球覆蓋已達標）",
      altitude: "1,200 km (較高層 LEO，覆蓋半徑廣)",
      bands: "Ku-band (用戶) / Ka-band (閘道站)",
      launchVehicles: "SpaceX Falcon 9、印度 ISRO LVM3",
      status: "✅ 全面商轉（主攻 B2B 企業、政府、航空與海事；已覆蓋台灣）",
      statusBadge: "green",
      twSuppliers: "昇達科(3491)、台揚(2314)、中華電信(2412 台灣獨家代理)、穩懋(3105)"
    },
    {
      name: "中國千帆 (G60) ／ 國網 (GW)",
      operator: "垣信衛星 (千帆) ／ 中國星網 (GW)",
      celestrakKey: "qianfan",
      plannedSats: "千帆 ~15,000 顆 ＋ 國網 ~13,000 顆",
      inOrbitFallback: "逾 100 顆（多批次「一箭十八星」加速組網）",
      altitude: "500 ~ 1,145 km (多軌道層配置)",
      bands: "Ku / Ka / Q / V-band",
      launchVehicles: "長征六號甲/八號/十二號、民營朱雀/雙曲線火箭",
      status: "🚧 國家級密集組網（受限非紅供應鏈，以中國本土鏈為主）",
      statusBadge: "purple",
      twSuppliers: "受美中地緣與國防規範限制，台廠幾乎不涉入（專注歐美非紅供應鏈）"
    },
    {
      name: "Telesat Lightspeed",
      operator: "Telesat（加拿大）",
      celestrakKey: null,
      plannedSats: "198 顆（主打企業級超高通量設計）",
      inOrbitFallback: "MDA Space 承造量產中（預計 2026 下半年起發射）",
      altitude: "1,015 ~ 1,325 km (極地＋傾斜軌道)",
      bands: "Ka-band ＋ 每顆配備 4 組 10Gbps 雷射 ISL",
      launchVehicles: "SpaceX Falcon 9（已簽署 14 次發射合約）",
      status: "🔭 製造備戰中（獲加拿大政府 21.4 億加幣融資支持）",
      statusBadge: "cyan",
      twSuppliers: "昇達科(3491，獲高頻元件驗證)、啟碁(6285，潛在終端合作)、公準(3178)"
    }
  ],

  // 2. 風險與反方觀點（機構級平衡檢視）
  risks: [
    {
      id: "risk_cooling",
      severity: "極高物理瓶頸",
      badgeClass: "fin-badge-red",
      icon: "🔥",
      title: "1. 真空熱輻射物理瓶頸：散熱板面積龐大",
      summary: "太空雖冷卻接近絕對零度，但真空中完全沒有空氣對流與蒸發冷卻，AI 晶片產生的巨量廢熱只能 100% 依賴史蒂芬－波茲曼定律（Stefan-Boltzmann Law: P = εσAT⁴）以紅外線輻射排出。",
      detail: "實算驗證：以雙面輻射板、發射率 ε=0.85、操作溫度 330K (57°C) 計算，每平方公尺僅能散熱約 1,140 W（扣除太陽與地球紅外反射後淨散熱常低於 600~800 W/m²）。一座僅 1 MW（約 1,000 顆高階 GPU）的軌道機房，就需要超過 1,500 平方公尺（近 4 座標準籃球場）的巨型散熱輻射翼！這大幅增加衛星重量、展開機構複雜度與微隕石擊穿風險。"
    },
    {
      id: "risk_radiation",
      severity: "硬體可靠度風險",
      badgeClass: "fin-badge-red",
      icon: "☢️",
      title: "2. 宇宙高能輻射：晶片軟錯誤 (SEU) 與壽命衰減",
      summary: "近地軌道充斥太陽質子風暴與范艾倫輻射帶高能粒子，未經抗輻射加固的商業頂尖 AI 晶片（如 3nm/4nm GPU）會頻繁發生單粒子翻轉 (SEU) 與單粒子鎖定 (SEL)。",
      detail: "雖然可透過三模冗餘 (TMR) 與 ECC 記憶體糾錯降低運算錯誤，但將犧牲 30%~60% 有效算力；此外累積總電離劑量 (TID) 會導致半導體閘極氧化層老化，使商用 GPU 在軌壽命遠短於地面機房，且太陽能電池每年亦因輻射產生 2%~5% 發電效率衰減。"
    },
    {
      id: "risk_maintenance",
      severity: "財務折舊風險",
      badgeClass: "fin-badge-purple",
      icon: "🔧",
      title: "3. 軌道零維修性與 3~5 年強制折舊週期",
      summary: "地面資料中心故障一顆 GPU 或電源模組，工程師 10 分鐘即可熱插拔更換；但在 500 公里軌道上，任何硬體故障皆無法維修。",
      detail: "低軌衛星受殘餘大氣阻力影響，燃料耗盡後約 5 年必須受控離軌焚毀。這意味著連同昂貴的 AI 晶片、太陽能翼、輻射散熱板與發射費都必須在 3~5 年內 100% 折舊攤提歸零（殘值為 0），一旦 AI 晶片世代每 18 個月迭代一次，軌道硬體極易面臨「上天即過時」的經濟困境。"
    },
    {
      id: "risk_debris",
      severity: "環境與軌道風險",
      badgeClass: "fin-badge-purple",
      icon: "☄️",
      title: "4. 太空碎片、凱斯勒效應與天文觀測干擾",
      summary: "百萬顆級衛星星座（Starmind）加上各國數萬顆低軌星座，將使近地軌道交通極度擁擠，大幅拉高碰撞連鎖反應（凱斯勒效應）機率。",
      detail: "目前 Starlink 每半年需執行數萬次自動避碰機動；此外龐大的展開式太陽能與散熱翼板會強烈反射陽光，嚴重干擾地面光學望遠鏡與電波天文台觀測，已引發國際天文學聯合會 (IAU) 與多國環保團體強烈抗議與法律訴訟。"
    },
    {
      id: "risk_regulatory",
      severity: "法規與地緣爭議",
      badgeClass: "fin-badge-cyan",
      icon: "⚖️",
      title: "5. 頻譜資源搶奪與各國電信落地監管卡關",
      summary: "ITU 採取「先申請、先部署、先佔用」原則，引發美歐中各國對軌道槽位與 Ka/Ku/E-band 頻譜霸權的劇烈外交摩擦。",
      detail: "FCC 雖對 Starmind 給予有條件核准，但實務上仍須面臨分階段部署審查、環境評估 (NEPA) 挑戰，以及各國主權電信法規限制（例如台灣、印度、中國皆有嚴格落地持股或國安審查門檻），跨國商轉絕非一路綠燈。"
    },
    {
      id: "risk_concentration",
      severity: "投資財報警訊",
      badgeClass: "fin-badge-red",
      icon: "📉",
      title: "6. 台廠單一客戶 (SpaceX) 集中風險與題材膨脹",
      summary: "目前全球已商轉且大量拉貨的巨頭高度集中於 SpaceX，具備極強議價權，一旦 SpaceX 改採垂直自製或東南亞二供砍價，台廠毛利將承壓。",
      detail: "此外，許多「太空太陽能／太空散熱」題材股目前衛星實質營收佔比仍低於 1%~3%（多處送樣或認證期），若 Starship 試飛延期或量產進度遞延，缺乏本業獲利保護的題材股容易面臨劇烈估值修正。"
    }
  ],

  // 3. 關鍵事件時間軸／里程碑（分「已發生」與「預期」）
  milestones: [
    {
      date: "2024 Q4",
      status: "completed",
      tag: "Starship 里程碑",
      title: "Starship 第五次試飛成功實現「筷子夾取」Super Heavy 助推器",
      desc: "Mechazilla 發射塔機械臂首次空中精準捕獲 70 公尺重型助推器，證明完全快速重複使用火箭的工程可行性，為入軌成本降至 <$100/kg 奠定基石。"
    },
    {
      date: "2024 Q4",
      status: "completed",
      tag: "台灣在地韌性",
      title: "中華電信 × Eutelsat OneWeb 低軌衛星覆蓋台灣全島商轉",
      desc: "台灣首個正式落地運轉的低軌衛星商用網路啟用，結合數位部應變站點，大幅強化台灣離島與緊急通訊韌性。"
    },
    {
      date: "2025 H1",
      status: "completed",
      tag: "Direct-to-Cell",
      title: "Starlink × T-Mobile 手機直連衛星簡訊與緊急求救正式商轉",
      desc: "超過 300 顆配備直連蜂巢式天線的 Starlink 衛星投入服務，一般 4G/5G 手機無須改裝即可於無訊號區發送簡訊與定位求救。"
    },
    {
      date: "2025 H2",
      status: "completed",
      tag: "競爭星座追趕",
      title: "Amazon Project Kuiper 首批量產衛星進入高頻發射期",
      desc: "亞馬遜啟動多載具（Vulcan / Falcon 9 / Ariane 6）密集發射，全力衝刺 FCC 規定之部署門檻，台廠昇達科、華通開始同步受惠第二大客戶拉貨。"
    },
    {
      date: "2026 Q2-Q3",
      status: "projected",
      tag: "Starlink V3 量產",
      title: "Starship 首次商業部署 Starlink V3 巨型衛星批次",
      desc: "單顆重達 1.5~2 噸、配備 6~8 組雷射 ISL 終端與 1 Tbps 下行吞吐量的 V3 衛星由星艦送入軌道，引爆台廠光通訊（萊德、聯鈞）與高階 HDI（華通）升級潮。"
    },
    {
      date: "2026 Q3",
      status: "projected",
      tag: "FCC / ITU 關鍵大限",
      title: "Amazon Project Kuiper 面對 FCC 50% (1,618 顆) 部署審查節點",
      desc: "若發射進度不及規定須向 FCC 申請展延；同時 Telesat Lightspeed 首批商業衛星預計啟動發射，低軌戰國時代全面白熱化。"
    },
    {
      date: "2026 Q4 - 2027",
      status: "projected",
      tag: "台灣國家隊",
      title: "TASA 國家太空中心 B5G 低軌通訊實驗衛星（1A / 1B）發射驗證",
      desc: "台灣首顆自主研發 B5G 低軌通訊衛星入軌，攜帶台廠自製相控陣天線、基頻酬載與地面終端進行端到端太空實測驗證。"
    },
    {
      date: "2027 - 2029",
      status: "projected",
      tag: "Starmind 太空 AI",
      title: "SpaceX 軌道 AI 資料中心原型星（Starmind Demo）與太空太陽能實測",
      desc: "驗證抗輻射 AI 伺服器機櫃、大型展開式真空熱輻射散熱板與高效率鈣鈦礦／砷化鎵太陽能陣列於軌道的長期穩定運轉，力拚突破 2029 地球 AI 電力極限。"
    }
  ],

  // 4. 台灣在地脈絡與韌性通訊專區
  taiwanContext: {
    overview: "台灣不僅是全球低軌衛星硬體供應鏈的「製造心臟」（掌握全球逾七成衛星本體板與關鍵毫米波元件），更是地緣政治下對「非同步軌道衛星韌性通訊」需求最迫切的民主科技島。以下從四大面向剖析台灣在地戰略脈絡：",
    pillars: [
      {
        icon: "🚀",
        badge: "自主太空國家隊",
        color: "#4338ca",
        title: "TASA 國家太空中心：B5G 低軌通訊衛星計畫",
        points: [
          "<strong>兩期四星自主研發</strong>：規劃發射 1A、1B 等 B5G（Beyond 5G）低軌實驗通訊衛星，軌道高度約 550~600 公里，目標驗證 3GPP NTN（非地面網路）標準。",
          "<strong>扶植台廠「從零件走向系統」</strong>：過去台廠多代工歐美大廠零組件，缺乏「太空飛行履歷 (Flight Heritage)」。TASA 提供免費測試平台，讓昇達科、耀登、芳興、公準等台廠自主酬載與天線直接上太空取得驗證履歷。",
          "<strong>地面終端國產化</strong>：搭配工研院與網通廠（啟碁、明泰、智邦）開發台灣自主相控陣列用戶終端與閘道站軟體。"
        ]
      },
      {
        icon: "📡",
        badge: "多軌道韌性網路",
        color: "#0284c7",
        title: "中華電信 (2412)：OneWeb ＋ SES ＋ Astranis 多軌佈局",
        points: [
          "<strong>低軌 LEO — Eutelsat OneWeb</strong>：中華電信取得台灣獨家代理權，已於全台建置地面站並完成全島訊號覆蓋，提供政府、企業與海事低延遲備援頻寬。",
          "<strong>中軌 MEO — SES O3b mPOWER</strong>：導入盧森堡 SES 中軌高通量衛星，補齊大頻寬企業專線與離島電信骨幹中繼需求。",
          "<strong>微同步軌道 MicroGEO — Astranis</strong>：投資斥資取得美商 Astranis 專屬台灣之小型高軌通訊衛星（單顆專屬頻寬高達 10 Gbps），打造「不被他國瓜分頻寬」的台灣專屬空中基地台。"
        ]
      },
      {
        icon: "⚖️",
        badge: "法規與地緣博弈",
        color: "#e11d48",
        title: "Starlink 為何遲遲無法正式落地台灣？",
        points: [
          "<strong>電信管理法外資持股上限</strong>：台灣《電信管理法》規定第一類公眾電信網路外資「直接持股上限為 49%（直接加間接上限 60%）」，要求外商必須與台灣本土電信業者合資成立公司。",
          "<strong>SpaceX 堅持 100% 獨資控制</strong>：SpaceX 全球策略要求完全掌握營運、數據與定價權，拒絕釋出過半股權與台灣電信商合資，雙方在法規底線上僵持。",
          "<strong>地緣政治與單一依賴考量</strong>：除了法規卡關，馬斯克在中國上海擁有龐大 Tesla 超級工廠商業利益，加上俄烏戰爭期間曾出現星鏈訊號開關爭議，亦促使台灣政府採取「多軌道分散（OneWeb + SES + Astranis）」而非單押 Starlink 的國安策略。"
        ]
      },
      {
        icon: "🛡️",
        badge: "國防與海纜備援",
        color: "#059669",
        title: "海纜斷裂危機與國防「韌性通訊」剛需",
        points: [
          "<strong>馬祖海纜斷裂事件警示</strong>：台灣對外通訊 99% 仰賴 14 條國際海底電纜，2023 年馬祖兩條台馬海纜接連遭貨輪/抽砂船拖斷導致全島斷網，凸顯極端戰時或天災下海纜的脆弱性。",
          "<strong>數位部 700+ 衛星應變站點</strong>：數位發展部推動「應變或戰時應用新興科技強化通訊網路數位韌性計畫」，在全台重要軍政據點、離島及偏鄉佈建逾 700 座非同步軌道衛星接收站與行動車。",
          "<strong>無人載具 (UAV/USV) 導控剛需</strong>：低軌衛星提供低延遲、高抗干擾雙向鏈路，是台灣不對稱作戰中長程無人機與無人艇超視距導控的核心神經網路。"
        ]
      }
    ]
  },

  // 5. 馬斯克 vs. 物理學界：太空散熱熱力學實測對照與精選影音
  coolingPhysicsDebate: {
    subtitle: "馬斯克宣稱「太空幫晶片散熱比地球更容易」——真的是這樣嗎？依據 Stefan-Boltzmann 定律（P = εσAT⁴）還原理想值、550 km 低軌實況與國際太空站 (ISS) 實績：",
    benchmarks: [
      {
        caseName: "馬斯克 X 貼文理想值",
        temp: "63°C (336 K)",
        flux: "~1,300 W/m²",
        areaPerGw: "0.77 km²（約 ISS 的 1,600 倍）",
        assumption: "雙面高發射率 ε=0.9、正反面皆無地球／太陽／衛星本體遮蔽；搭配 250 W/m² 太陽能板（1 GW 需 4 km²），得出散熱板僅太陽能板 1/5 面積。",
        badge: "fin-badge-purple"
      },
      {
        caseName: "550 km 真實低軌修正",
        temp: "55~63°C",
        flux: "~650 ~ 800 W/m²",
        areaPerGw: "1.25 ~ 1.54 km²（ISS 的 2,600~3,200 倍）",
        assumption: "在 550 km 低軌，地球遮蔽約 30% 天空視角；散熱板朝地那面每 m² 反而會吸收約 180 W 地球長波紅外線（尚未計入反射日光），淨散熱效率顯著下修。",
        badge: "fin-badge-cyan"
      },
      {
        caseName: "國際太空站 (ISS) 實測值",
        temp: "約 3°C (氨冷卻液)",
        flux: "~147 W/m²",
        areaPerGw: "6.80 km²（ISS 的 14,300 倍）",
        assumption: "ISS 六具主散熱器總展開面積約 475 m²、設計最高排熱 70 kW。因須冷卻艙內設備工作溫度極低，依 T⁴ 定律輻射功率僅為 63°C 的零頭。",
        badge: "fin-badge-red"
      }
    ],
    voices: [
      {
        speaker: "Elon Musk（SpaceX / xAI）",
        stance: "多方樂觀派",
        badge: "fin-badge-green",
        quote: "「背對太陽的鋁散熱板每 m² 可散掉約 1,300 W，太陽能板每 m² 發電 250 W，因此散熱板只需太陽能板的 1/5，在太空散熱比地面容易得多。」"
      },
      {
        speaker: "Jan Broersen（荷蘭烏特勒支大學教授）",
        stance: "反方物理質疑派",
        badge: "fin-badge-red",
        quote: "「真空其實是最好的隔熱體（就像保溫瓶），在缺乏對流的太空打造超大規模 AI 資料中心極不可能成真，至少這輩子很難看到。」"
      },
      {
        speaker: "Shaun Maguire（紅杉資本合夥人）",
        stance: "務實工程關鍵派",
        badge: "fin-badge-purple",
        quote: "「太空散熱整體確實比地面困難得多；但這場戰役的難處幾乎全壓在『Starship 能不能夠便宜地把這些龐大散熱板與結構重量送上軌道』。」"
      }
    ],
    featuredVideos: [
      {
        id: "JlOTfomMITA",
        stance: "📈 多方產業鏈視角",
        badge: "fin-badge-green",
        title: "馬斯克要把 AI 送上太空！SpaceX 聯手輝達，台灣衛星供應鏈誰先吃到訂單？",
        author: "Mani",
        url: "https://www.youtube.com/shorts/JlOTfomMITA",
        takeaways: [
          "解析 SpaceX 計畫部署百萬顆運算衛星並結合 NVIDIA 算力打造軌道 AI 資料中心的長期藍圖。",
          "點名台灣受惠核心：台積電 (2330) 先進晶片、鴻海 (2317) 系統組裝、華通 (2313) 衛星本體 HDI 板，以及同時切入 SpaceX 與 Amazon Kuiper 的高頻通訊隱形冠軍（昇達科 3491）。"
        ]
      },
      {
        id: "xFZFC6jYL1o",
        stance: "🔬 物理熱力學反方檢驗",
        badge: "fin-badge-red",
        title: "馬斯克說太空散熱比地面容易：真空不是保溫瓶嗎？",
        author: "fOx Hsiao",
        url: "https://www.youtube.com/shorts/xFZFC6jYL1o",
        takeaways: [
          "以 Stefan-Boltzmann 定律還原馬斯克 1,300 W/m²（63°C、雙面無遮蔽）與 550 km 真實低軌（地球遮蔽 30%、反向吸收 180 W/m² 紅外線）的巨大落差。",
          "以國際太空站 (ISS) 實測 147 W/m² 對照，估算 1 GW 太空機房需 0.77 km² 散熱板（ISS 的 1,600 倍）與 4 km² 太陽能板，點出 Starship 發射成本才是核心決勝點。"
        ]
      }
    ]
  },

  // 6. 航太與低軌衛星專有名詞小辭典 (Hover Tooltip Glossary)
  glossary: {
    "ISL": {
      full: "Inter-Satellite Link（星間雷射光通訊鏈路）",
      desc: "衛星與衛星之間直接透過雷射光束在真空中進行高速數據傳輸（速度達 100Gbps~1Tbps）。由於光在真空中比在地面光纖快約 47%，ISL 能大幅降低跨洋通訊延遲並減少對地面閘道站的依賴。"
    },
    "相控陣列": {
      full: "Phased Array Antenna（電子掃描相控陣列天線）",
      desc: "由數百至數千個微型天線單元組成的平面陣列，透過電子調整各單元訊號相位，在毫秒內自動追蹤以每秒 7.5 公里高速飛越頭頂的低軌衛星，完全無須傳統機械馬達轉動。"
    },
    "AM0": {
      full: "Air Mass Zero（大氣層外太陽輻射標準）",
      desc: "指在地球大氣層外、無空氣散射與吸收條件下的太陽光譜與照度，標準太陽常數高達 1,361 W/m²（地面標準 AM1.5 僅約 1,000 W/m²），是太空太陽能發電效率遠勝地面的物理基礎。"
    },
    "Ka/Ku/E-band": {
      full: "衛星高頻微波通訊頻段（12 ~ 86 GHz）",
      desc: "Ku-band (12–18 GHz) 抗雨衰佳，常用於用戶天線；Ka-band (26.5–40 GHz) 頻寬大、速率高，用於高通量衛星與閘道站；E-band (71–86 GHz) 屬毫米波超高頻骨幹，為 Starlink V2/V3 大頻寬關鍵。"
    },
    "Zero Outgassing": {
      full: "零除氣標準（航太真空材料認證）",
      desc: "在太空極高真空環境下，劣質塑膠、膠水或 PCB 樹脂會釋放揮發性氣體，凝結在雷射光學鏡頭或太陽能板上造成永久損毀。太空級 HDI 與材料皆須通過嚴苛 NASA ASTM E595 低除氣測試。"
    },
    "SEU": {
      full: "Single Event Upset（單粒子翻轉／晶片軟錯誤）",
      desc: "宇宙高能粒子貫穿半導體電晶體時，造成記憶體位元從 0 翻轉為 1（或反之）的暫時性錯誤，嚴重時引發單粒子鎖定 (SEL) 燒毀晶片，是太空 AI 資料中心必須克服的核心可靠度風險。"
    },
    "凱斯勒效應": {
      full: "Kessler Syndrome（軌道碎片連鎖碰撞效應）",
      desc: "由 NASA 科學家提出：當近地軌道衛星密度超過臨界值，一次碰撞產生的碎片會引發骨牌式連鎖撞擊，最終形成封鎖地球的碎片雲，讓數十年內難以再安全發射火箭或衛星。"
    },
    "霍爾推進器": {
      full: "Hall-Effect Thruster（霍爾效應電推進系統）",
      desc: "利用太陽能電力產生電場與磁場，將惰性氣體（傳統用昂貴的氙氣，SpaceX 創新改用便宜的氪氣 Kr 與氬氣 Ar）電離高速噴出以產生持久微推力，負責衛星爬升軌道、閃避碎片與壽終離軌。"
    },
    "ADCS": {
      full: "Attitude Determination and Control System（姿態決定與控制系統）",
      desc: "衛星的「小腦與平衡器官」，由星象儀 (Star Tracker)、太陽感測器、陀螺儀與反作用輪 (Reaction Wheel) 組成，精準控制天線對準地球、太陽能板追日、雷射 ISL 對準友星。"
    },
    "Rad-Hard": {
      full: "Radiation-Hardened（抗輻射加固晶片技術）",
      desc: "透過特殊 SOI 絕緣層上覆矽製程、屏蔽封裝與三模冗餘電路設計，使 FPGA 與處理器能在強烈宇宙輻射中維持十年穩定運作，單價常達商用晶片的數十倍。"
    },
    "NTN": {
      full: "Non-Terrestrial Networks（3GPP 非地面網路標準）",
      desc: "國際行動通訊組織 3GPP 自 Release 17 起納入的通訊標準，讓 5G/B5G 手機與物聯網晶片能用統一協定無縫切換地面基地台與低/中/高軌衛星（聯發科 MT6825 即為代表）。"
    },
    "PUE": {
      full: "Power Usage Effectiveness（資料中心電力使用效率）",
      desc: "資料中心總耗電量 ÷ IT 伺服器耗電量。數值越接近 1.0 越省電；傳統地面機房約 1.25~1.5（代表額外 25%~50% 電費花在冷氣與水冷散熱上）。"
    }
  }
};
