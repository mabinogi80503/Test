const chains = {
  software: {
    title: "AI 進企業，先吃軟體預算",
    body: "企業不會一開始就自己訓練大模型，通常會先採用雲端 AI、Copilot、CRM agent、資料平台與資安工具。這條線最重視產品滲透率、續約率與是否能轉成可見營收。",
    logic: [
      "員工與流程要導入 AI",
      "雲端平台、企業 SaaS、資料治理先受惠",
      "資安與監控需求跟著上升",
    ],
    focus: ["MSFT", "GOOGL", "AMZN", "ORCL", "CRM", "NOW", "PLTR", "SNOW", "CRWD"],
  },
  compute: {
    title: "算力成為 AI 的第一道瓶頸",
    body: "模型訓練與推論需要 GPU、客製 ASIC、高速網路與 HBM。這條線最直接，但也最容易受資本支出循環、供給改善與估值預期影響。",
    logic: [
      "模型變大、推論量變多",
      "AI server 需要 accelerator、HBM、光通訊與交換器",
      "半導體設備與 EDA 受先進製程、封裝推動",
    ],
    focus: ["NVDA", "AMD", "AVGO", "MRVL", "ANET", "MU", "AMAT", "LRCX", "SNPS"],
  },
  datacenter: {
    title: "AI 把資料中心變成新型工廠",
    body: "算力需要被安置、供電、散熱與連網。資料中心 REIT、電源設備、熱管理與工程服務，會因資料中心擴建而有二階需求。",
    logic: [
      "GPU cluster 需要大量機房容量",
      "電源、UPS、配電、液冷與機電工程需求上升",
      "地點、併網能力與長約客戶變重要",
    ],
    focus: ["EQIX", "DLR", "VRT", "ETN", "PWR", "FIX", "MOD", "TT"],
  },
  power: {
    title: "用電從成本項目變成成長約束",
    body: "資料中心需要穩定、可長期簽約的電力。當用電成為瓶頸，核電、天然氣、電網設備、公用事業與輸配電工程就會被市場重新定價。",
    logic: [
      "資料中心用電密度大幅提高",
      "全天候電力、變電站與輸電工程成為擴建前提",
      "電力採購與電網投資影響資料中心落地速度",
    ],
    focus: ["CEG", "VST", "NRG", "GEV", "NEE", "SO", "DUK", "KMI", "WMB", "EQT"],
  },
  cooling: {
    title: "熱與水，是 AI 基建的隱性成本",
    body: "高密度機櫃會推動液冷、熱交換、水處理與智慧水務。這條線不一定最直接，但很符合「瓶頸外溢」的二階推理。",
    logic: [
      "高密度 AI server 帶來散熱壓力",
      "液冷、冷卻塔、水處理與監控系統需求增加",
      "缺水地區可能提高水回收與效率投資",
    ],
    focus: ["ECL", "XYL", "WTS", "BMI", "ERII", "CWCO", "CARR"],
  },
};

const stocks = [
  {
    ticker: "MSFT",
    company: "Microsoft",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "Azure AI、Microsoft 365 Copilot、GitHub Copilot 與企業雲端平台的綜合受惠者。",
    tags: ["雲端", "Copilot", "企業軟體"],
  },
  {
    ticker: "GOOGL",
    company: "Alphabet",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "Gemini、Google Cloud、搜尋與廣告 AI 化，兼具模型、資料與雲端基礎設施。",
    tags: ["模型", "搜尋", "雲端"],
  },
  {
    ticker: "AMZN",
    company: "Amazon",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "AWS 是企業 AI 部署核心入口，Bedrock、自研晶片與資料中心資本支出形成閉環。",
    tags: ["AWS", "Bedrock", "雲端"],
  },
  {
    ticker: "ORCL",
    company: "Oracle",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "Oracle Cloud Infrastructure 與資料庫客戶可承接 AI training、inference 與企業資料工作負載。",
    tags: ["OCI", "資料庫", "雲端"],
  },
  {
    ticker: "IBM",
    company: "IBM",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "Watsonx、Red Hat 與顧問服務切入企業 AI 治理、混合雲與大型客戶轉型。",
    tags: ["混合雲", "AI 治理", "顧問"],
  },
  {
    ticker: "CRM",
    company: "Salesforce",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "Agentforce 把 AI agent 放入 CRM、客服、銷售與行銷流程，看點是客戶是否願意加購。",
    tags: ["Agent", "CRM", "SaaS"],
  },
  {
    ticker: "NOW",
    company: "ServiceNow",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "Now Assist 與工作流程 agent 可切入 ITSM、客服、人資與企業自動化。",
    tags: ["工作流程", "Agent", "ITSM"],
  },
  {
    ticker: "PLTR",
    company: "Palantir",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "AIP 主打把企業與政府資料轉為可操作的 AI 決策與自動化系統。",
    tags: ["資料整合", "政府", "AIP"],
  },
  {
    ticker: "SNOW",
    company: "Snowflake",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "AI Data Cloud 與 Cortex AI 受惠於企業資料治理、分析與模型應用需求。",
    tags: ["資料雲", "Cortex", "治理"],
  },
  {
    ticker: "ADBE",
    company: "Adobe",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "Firefly 與 Creative Cloud/Experience Cloud 把生成式 AI 嵌入內容創作與行銷工作流。",
    tags: ["內容生成", "行銷", "創意工具"],
  },
  {
    ticker: "INTU",
    company: "Intuit",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "Intuit Assist 可把 AI 放進財稅、會計、小企業營運與個人理財流程。",
    tags: ["財稅", "SMB", "Assist"],
  },
  {
    ticker: "PATH",
    company: "UiPath",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "RPA 與 AI agent 結合，切入文件處理、後台流程與企業自動化。",
    tags: ["RPA", "自動化", "Agent"],
  },
  {
    ticker: "CRWD",
    company: "CrowdStrike",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "AI-native 資安平台受惠於雲端端點、身份與 AI 攻擊自動化防護需求。",
    tags: ["資安", "端點", "AI 防禦"],
  },
  {
    ticker: "PANW",
    company: "Palo Alto Networks",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "平台化資安、雲端安全與 AI SOC 需求提高，受惠於企業安全預算整合。",
    tags: ["資安平台", "雲端安全", "SOC"],
  },
  {
    ticker: "ZS",
    company: "Zscaler",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "Zero Trust 與雲端安全可延伸到保護使用者、工作負載與 AI agent 存取。",
    tags: ["Zero Trust", "SASE", "存取安全"],
  },
  {
    ticker: "DDOG",
    company: "Datadog",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "AI 應用越多，系統監控、日誌、APM、雲端成本與安全可觀測性越重要。",
    tags: ["Observability", "DevOps", "雲端監控"],
  },
  {
    ticker: "NET",
    company: "Cloudflare",
    category: "core",
    categoryName: "AI 軟體",
    thesis: "邊緣網路、資安、Workers 與 AI inference 服務，是開發者與企業 AI 部署入口之一。",
    tags: ["邊緣", "資安", "開發者"],
  },
  {
    ticker: "NVDA",
    company: "NVIDIA",
    category: "compute",
    categoryName: "算力",
    thesis: "GPU、Blackwell 系統、網路與軟體生態，是 AI 算力供應鏈最直接核心。",
    tags: ["GPU", "Blackwell", "Networking"],
  },
  {
    ticker: "AMD",
    company: "Advanced Micro Devices",
    category: "compute",
    categoryName: "算力",
    thesis: "Instinct GPU、EPYC CPU 與資料中心平台，受惠於 hyperscaler 尋求第二供應來源。",
    tags: ["GPU", "CPU", "資料中心"],
  },
  {
    ticker: "AVGO",
    company: "Broadcom",
    category: "compute",
    categoryName: "算力",
    thesis: "客製 AI accelerator、Ethernet switching 與 VMware 軟體形成 AI 基建與企業軟體雙主線。",
    tags: ["ASIC", "Ethernet", "VMware"],
  },
  {
    ticker: "MRVL",
    company: "Marvell",
    category: "compute",
    categoryName: "算力",
    thesis: "客製晶片、光電 DSP、資料中心互連與網路晶片切入 AI cluster 架構。",
    tags: ["ASIC", "Optical", "Interconnect"],
  },
  {
    ticker: "ANET",
    company: "Arista Networks",
    category: "compute",
    categoryName: "算力",
    thesis: "AI cluster 需要高速、低延遲 Ethernet switching，Arista 是資料中心網路代表。",
    tags: ["Ethernet", "Switch", "AI Network"],
  },
  {
    ticker: "CSCO",
    company: "Cisco",
    category: "compute",
    categoryName: "算力",
    thesis: "大型企業與資料中心網路升級，搭配安全、觀測與 AI-ready networking 需求。",
    tags: ["網路", "企業", "安全"],
  },
  {
    ticker: "CIEN",
    company: "Ciena",
    category: "compute",
    categoryName: "算力",
    thesis: "AI 資料中心互連與網路流量成長，帶動光傳輸設備與高速連線需求。",
    tags: ["光傳輸", "DCI", "網路"],
  },
  {
    ticker: "COHR",
    company: "Coherent",
    category: "compute",
    categoryName: "算力",
    thesis: "光通訊元件、雷射與材料可受惠於資料中心高速連接升級。",
    tags: ["光通訊", "雷射", "元件"],
  },
  {
    ticker: "LITE",
    company: "Lumentum",
    category: "compute",
    categoryName: "算力",
    thesis: "高速光模組與雷射元件是 AI 資料中心網路擴充的重要零組件。",
    tags: ["光模組", "雷射", "資料中心"],
  },
  {
    ticker: "MU",
    company: "Micron",
    category: "compute",
    categoryName: "算力",
    thesis: "HBM、DRAM 與資料中心記憶體需求受 AI server 帶動，景氣循環仍是主要風險。",
    tags: ["HBM", "DRAM", "記憶體"],
  },
  {
    ticker: "AMAT",
    company: "Applied Materials",
    category: "compute",
    categoryName: "算力",
    thesis: "先進製程、HBM、先進封裝與晶圓廠投資，推動半導體設備需求。",
    tags: ["設備", "先進封裝", "晶圓廠"],
  },
  {
    ticker: "LRCX",
    company: "Lam Research",
    category: "compute",
    categoryName: "算力",
    thesis: "記憶體與先進製程投資回升時，蝕刻與沉積設備需求通常受惠。",
    tags: ["設備", "蝕刻", "記憶體"],
  },
  {
    ticker: "KLAC",
    company: "KLA",
    category: "compute",
    categoryName: "算力",
    thesis: "先進晶片製程越複雜，量測與缺陷檢測的重要性越高。",
    tags: ["檢測", "量測", "製程"],
  },
  {
    ticker: "SNPS",
    company: "Synopsys",
    category: "compute",
    categoryName: "算力",
    thesis: "AI 晶片與客製 ASIC 增加設計複雜度，推升 EDA 與 IP 需求。",
    tags: ["EDA", "IP", "晶片設計"],
  },
  {
    ticker: "CDNS",
    company: "Cadence Design Systems",
    category: "compute",
    categoryName: "算力",
    thesis: "EDA、模擬與系統設計工具受惠於 AI accelerator 與高階晶片開發。",
    tags: ["EDA", "模擬", "ASIC"],
  },
  {
    ticker: "EQIX",
    company: "Equinix",
    category: "infrastructure",
    categoryName: "資料中心",
    thesis: "全球互連與資料中心平台，受惠於企業雲端、AI 與低延遲互連需求。",
    tags: ["Data Center", "REIT", "互連"],
  },
  {
    ticker: "DLR",
    company: "Digital Realty",
    category: "infrastructure",
    categoryName: "資料中心",
    thesis: "大型資料中心與 colocation 供應商，受惠於 AI cluster 對容量與電力的需求。",
    tags: ["Data Center", "REIT", "容量"],
  },
  {
    ticker: "VRT",
    company: "Vertiv",
    category: "infrastructure",
    categoryName: "資料中心",
    thesis: "資料中心電源、UPS、熱管理與液冷設備，是 AI 基建擴建的關鍵配套。",
    tags: ["電源", "散熱", "液冷"],
  },
  {
    ticker: "ETN",
    company: "Eaton",
    category: "infrastructure",
    categoryName: "資料中心",
    thesis: "配電、電力管理與資料中心電氣設備受惠於 AI 用電與電網升級。",
    tags: ["配電", "電力管理", "資料中心"],
  },
  {
    ticker: "PWR",
    company: "Quanta Services",
    category: "infrastructure",
    categoryName: "資料中心",
    thesis: "輸配電工程、變電站與資料中心電力施工，是 AI 落地的實體工程瓶頸。",
    tags: ["工程", "電網", "變電站"],
  },
  {
    ticker: "FIX",
    company: "Comfort Systems USA",
    category: "infrastructure",
    categoryName: "資料中心",
    thesis: "機電工程、HVAC 與資料中心建設需求，受益於高密度運算設施擴張。",
    tags: ["機電", "HVAC", "施工"],
  },
  {
    ticker: "MOD",
    company: "Modine",
    category: "infrastructure",
    categoryName: "資料中心",
    thesis: "熱管理、冷卻系統與資料中心 HVAC，切入 AI server 散熱壓力。",
    tags: ["熱管理", "冷卻", "HVAC"],
  },
  {
    ticker: "TT",
    company: "Trane Technologies",
    category: "infrastructure",
    categoryName: "資料中心",
    thesis: "商用 HVAC、熱管理與節能系統可能受惠於資料中心散熱升級。",
    tags: ["HVAC", "節能", "熱管理"],
  },
  {
    ticker: "CEG",
    company: "Constellation Energy",
    category: "power",
    categoryName: "電力",
    thesis: "核電與穩定低碳電力成為 AI 資料中心長約採購的核心選項。",
    tags: ["核電", "24/7 電力", "低碳"],
  },
  {
    ticker: "VST",
    company: "Vistra",
    category: "power",
    categoryName: "電力",
    thesis: "發電資產與電力零售受惠於資料中心集中區域的用電需求成長。",
    tags: ["發電", "電力需求", "零售"],
  },
  {
    ticker: "NRG",
    company: "NRG Energy",
    category: "power",
    categoryName: "電力",
    thesis: "電力零售與發電組合可能受資料中心用電與長期採購需求帶動。",
    tags: ["電力零售", "發電", "PPA"],
  },
  {
    ticker: "GEV",
    company: "GE Vernova",
    category: "power",
    categoryName: "電力",
    thesis: "燃氣渦輪、電網設備與電力系統升級，是資料中心用電成長的硬體受惠者。",
    tags: ["燃氣渦輪", "電網", "設備"],
  },
  {
    ticker: "NEE",
    company: "NextEra Energy",
    category: "power",
    categoryName: "電力",
    thesis: "再生能源、儲能與公用事業資產可承接大型企業低碳電力採購。",
    tags: ["再生能源", "儲能", "公用事業"],
  },
  {
    ticker: "SO",
    company: "Southern Company",
    category: "power",
    categoryName: "電力",
    thesis: "美東南部公用事業與發電資產，可能受資料中心與工業用電成長支持。",
    tags: ["公用事業", "發電", "區域用電"],
  },
  {
    ticker: "DUK",
    company: "Duke Energy",
    category: "power",
    categoryName: "電力",
    thesis: "受惠於美國東南部人口、工業與資料中心用電需求增長的公用事業。",
    tags: ["公用事業", "電網", "需求成長"],
  },
  {
    ticker: "KMI",
    company: "Kinder Morgan",
    category: "power",
    categoryName: "電力",
    thesis: "天然氣管線可受惠於燃氣發電與資料中心周邊電力需求上升。",
    tags: ["天然氣", "管線", "發電燃料"],
  },
  {
    ticker: "WMB",
    company: "Williams",
    category: "power",
    categoryName: "電力",
    thesis: "天然氣基礎設施連結發電與工業需求，是 AI 用電外溢到燃料端的代表。",
    tags: ["天然氣", "管線", "電力燃料"],
  },
  {
    ticker: "EQT",
    company: "EQT",
    category: "power",
    categoryName: "電力",
    thesis: "天然氣生產商，若燃氣發電需求因資料中心成長而提升，可能間接受惠。",
    tags: ["天然氣", "上游", "燃料"],
  },
  {
    ticker: "ECL",
    company: "Ecolab",
    category: "water",
    categoryName: "水與冷卻",
    thesis: "水處理、冷卻效率與數位監控方案可切入資料中心用水與節能需求。",
    tags: ["水處理", "冷卻", "效率"],
  },
  {
    ticker: "XYL",
    company: "Xylem",
    category: "water",
    categoryName: "水與冷卻",
    thesis: "智慧水務、泵浦、監測與水處理解決方案，適合追蹤缺水與工業用水壓力。",
    tags: ["智慧水務", "泵浦", "監測"],
  },
  {
    ticker: "WTS",
    company: "Watts Water Technologies",
    category: "water",
    categoryName: "水與冷卻",
    thesis: "水流控制、閥件與建築水系統可受益於資料中心與商用建築升級。",
    tags: ["水控制", "閥件", "建築"],
  },
  {
    ticker: "BMI",
    company: "Badger Meter",
    category: "water",
    categoryName: "水與冷卻",
    thesis: "智慧水表與流量監測可用於追蹤水資源效率與工業用水管理。",
    tags: ["智慧水表", "流量", "監測"],
  },
  {
    ticker: "ERII",
    company: "Energy Recovery",
    category: "water",
    categoryName: "水與冷卻",
    thesis: "能源回收與海水淡化相關技術，是缺水與節能同時存在時的旁支標的。",
    tags: ["海水淡化", "能源回收", "節能"],
  },
  {
    ticker: "CWCO",
    company: "Consolidated Water",
    category: "water",
    categoryName: "水與冷卻",
    thesis: "海水淡化與供水業務，是缺水主題下更直接但規模較小的標的。",
    tags: ["海水淡化", "供水", "小型股"],
  },
  {
    ticker: "CARR",
    company: "Carrier Global",
    category: "water",
    categoryName: "水與冷卻",
    thesis: "冷卻、HVAC 與建築系統可受資料中心散熱與節能改造需求帶動。",
    tags: ["HVAC", "冷卻", "建築系統"],
  },
];

const stockGrid = document.querySelector("#stockGrid");
const resultCount = document.querySelector("#resultCount");
const searchInput = document.querySelector("#searchInput");
const segmentButtons = [...document.querySelectorAll(".segment")];
const flowButtons = [...document.querySelectorAll(".flow-node")];
const chainDetail = document.querySelector("#chainDetail");
const resetView = document.querySelector("#resetView");

let activeFilter = "all";
let activeChain = "software";

function renderChain(chainKey) {
  const chain = chains[chainKey];

  chainDetail.innerHTML = `
    <div>
      <h3>${chain.title}</h3>
      <p>${chain.body}</p>
    </div>
    <ul class="logic-list">
      ${chain.logic.map((item, index) => `<li><span>${index + 1}</span>${item}</li>`).join("")}
    </ul>
  `;

  flowButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.chain === chainKey);
  });
}

function renderStocks() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = stocks.filter((stock) => {
    const matchesFilter = activeFilter === "all" || stock.category === activeFilter;
    const haystack = [
      stock.ticker,
      stock.company,
      stock.categoryName,
      stock.thesis,
      ...stock.tags,
    ]
      .join(" ")
      .toLowerCase();

    return matchesFilter && (!query || haystack.includes(query));
  });

  resultCount.textContent = visible.length;

  if (visible.length === 0) {
    stockGrid.innerHTML = `<div class="empty-state">沒有符合條件的標的，換個關鍵字或分類試試。</div>`;
    return;
  }

  stockGrid.innerHTML = visible
    .map(
      (stock) => `
      <article class="stock-card">
        <div class="stock-top">
          <div>
            <div class="ticker">${stock.ticker}</div>
            <span class="company">${stock.company}</span>
          </div>
          <span class="category-chip category-${stock.category}">${stock.categoryName}</span>
        </div>
        <p>${stock.thesis}</p>
        <div class="stock-meta">
          ${stock.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
      </article>
    `,
    )
    .join("");
}

segmentButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    segmentButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderStocks();
  });
});

flowButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeChain = button.dataset.chain;
    const chainStocks = chains[activeChain].focus.join(" ");
    searchInput.value = "";
    renderChain(activeChain);

    stockGrid.querySelectorAll(".stock-card").forEach((card) => {
      card.style.outline = "0";
    });

    const focusSet = new Set(chains[activeChain].focus);
    const focusCategory = activeChain === "software" ? "core" : activeChain === "datacenter" ? "infrastructure" : activeChain === "cooling" ? "water" : activeChain;

    activeFilter = focusCategory;
    segmentButtons.forEach((item) => {
      item.classList.toggle("active", item.dataset.filter === focusCategory);
    });
    renderStocks();

    stockGrid.querySelectorAll(".stock-card").forEach((card) => {
      const ticker = card.querySelector(".ticker").textContent;
      if (focusSet.has(ticker) || chainStocks.includes(ticker)) {
        card.style.outline = "2px solid rgba(15, 118, 110, 0.35)";
        card.style.outlineOffset = "2px";
      }
    });
  });
});

resetView.addEventListener("click", () => {
  activeFilter = "all";
  activeChain = "software";
  searchInput.value = "";
  segmentButtons.forEach((item) => item.classList.toggle("active", item.dataset.filter === "all"));
  renderChain(activeChain);
  renderStocks();
});

searchInput.addEventListener("input", renderStocks);

renderChain(activeChain);
renderStocks();
