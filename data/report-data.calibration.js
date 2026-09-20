/* 由 tools/build-calibration.mjs 生成；与 report-data.calibration.json 同源，供 file:// 直接打开。 */
window.__CALIBRATION__={
  "meta": {
    "title": "177.64 美元，要求 Palantir 做到什么",
    "dek": "从价格出发，沿着收入、利润和现金流往回推。先看一条能够匹配价格的经营路径，再试着改变其中的条件。",
    "company": "Palantir Technologies Inc.",
    "security": "NASDAQ: PLTR · Class A common stock",
    "valuationDate": "2026-09-18",
    "informationCutoff": "2026-09-18",
    "currency": "USD",
    "unit": "百万美元",
    "defaultScenarioId": "main",
    "calibrationHash": "a400819eb9e51d20c2931ff9bb7479cc5c45dbf3b125f7ee746753d86925ae8b",
    "generatedFrom": {
      "runs/model/result_core.json": "fbc5231f41b36de48efe55f02c3736d8b1ecfbd2e95d42a872939758f7d3db04",
      "runs/model/pltr_inputs.json": "3b9bb4a30171dee7951ca362964466ac0df789deb5b8d006c0bb09ab599253dc",
      "runs/model/linkage_check.json": "984b6c784818a0ca39136694053d2026c6f293a1bfec32e2d789c57477a7490b",
      "runs/研究报告_Palantir反向DCF_2026-09-18.md": "c8c4b3b6db988f540127a9a58f870808850f531c9156aa761471df6888e4b8a6"
    },
    "modelFamily": "nonfinancial_fcff_multistage"
  },
  "chartTheme": {
    "bg": "#faf7f0",
    "ink": "#0a1f33",
    "ink2": "#4a5b66",
    "hairline": "#d6d2c6",
    "accent": "#2251ff",
    "accentSoft": "rgba(34,81,255,.10)",
    "compare": "#5c7a8f",
    "compareSoft": "rgba(92,122,143,.10)",
    "mark": "#a4573f",
    "diff": "#c22f4e",
    "grid": "rgba(10,31,51,.10)"
  },
  "overview": "收入形成利润，扣除税与再投资后得到现金流，再折算为今天的价值。",
  "sources": {
    "10Q-2026Q2": {
      "id": "10Q-2026Q2",
      "title": "Palantir Form 10-Q, quarterly period ended 2026-06-30 (filed 2026-08-04)",
      "sourceClass": "公司披露",
      "publishedAt": "2026-08-04",
      "url": "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000041/pltr-20260630.htm"
    },
    "10K-FY2025": {
      "id": "10K-FY2025",
      "title": "Palantir Form 10-K, fiscal year ended 2025-12-31 (filed 2026-02-17)",
      "sourceClass": "公司披露",
      "publishedAt": "2026-02-17",
      "url": "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000011/pltr-20251231.htm"
    },
    "PR-2026Q2": {
      "id": "PR-2026Q2",
      "title": "Palantir Q2 2026 earnings press release, Exhibit 99.1 to Form 8-K (2026-08-03)",
      "sourceClass": "公司披露",
      "publishedAt": "2026-08-03",
      "url": "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000039/a2026q2ex991pressrelease.htm"
    },
    "PR-2026Q1": {
      "id": "PR-2026Q1",
      "title": "Palantir Q1 2026 earnings press release, Exhibit 99.1 to Form 8-K (2026-05-04)",
      "sourceClass": "公司披露",
      "publishedAt": "2026-05-04",
      "url": "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000026/a2026q1ex991pressrelease.htm"
    },
    "NASDAQ-PX": {
      "id": "NASDAQ-PX",
      "title": "Nasdaq official historical quotes API, PLTR daily OHLCV",
      "sourceClass": "行情服务",
      "publishedAt": "2026-09-18",
      "url": "https://api.nasdaq.com/api/quote/PLTR/historical?assetclass=stocks&fromdate=2026-09-11&todate=2026-09-18"
    },
    "YAHOO-PX": {
      "id": "YAHOO-PX",
      "title": "Yahoo Finance chart API, PLTR daily close",
      "sourceClass": "行情服务",
      "publishedAt": "2026-09-18",
      "url": "https://query1.finance.yahoo.com/v8/finance/chart/PLTR"
    },
    "UST-20260918": {
      "id": "UST-20260918",
      "title": "U.S. Treasury Daily Par Yield Curve Rates, 09/18/2026",
      "sourceClass": "二手参考",
      "publishedAt": "2026-09-18",
      "url": "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value=202609"
    },
    "DAMODARAN-ERP": {
      "id": "DAMODARAN-ERP",
      "title": "Damodaran, Historical Implied Equity Risk Premiums for the US (annual, latest 2025)",
      "sourceClass": "二手参考",
      "publishedAt": "2026-01-09",
      "url": "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histimpl.html"
    },
    "SA-BETA": {
      "id": "SA-BETA",
      "title": "StockAnalysis PLTR statistics (Beta 5Y = 1.62)",
      "sourceClass": "二手参考",
      "publishedAt": "2026-09-18",
      "url": "https://stockanalysis.com/stocks/pltr/statistics/"
    },
    "SA-MSFT": {
      "id": "SA-MSFT",
      "title": "StockAnalysis MSFT financials (FY2026 revenue $331,839M, +17.8%, GAAP op margin 46.8%)",
      "sourceClass": "二手参考",
      "publishedAt": "2026-09-18",
      "url": "https://stockanalysis.com/stocks/msft/financials/"
    },
    "SA-ORCL": {
      "id": "SA-ORCL",
      "title": "StockAnalysis ORCL financials (FY2026 revenue $67,357M, +17.4%, GAAP op margin 33.2%)",
      "sourceClass": "二手参考",
      "publishedAt": "2026-09-18",
      "url": "https://stockanalysis.com/stocks/orcl/financials/"
    },
    "SA-NOW": {
      "id": "SA-NOW",
      "title": "StockAnalysis ServiceNow financials (FY2025 revenue $13,278M, +20.9%, GAAP op margin 15.1%)",
      "sourceClass": "二手参考",
      "publishedAt": "2026-09-18",
      "url": "https://stockanalysis.com/stocks/now/financials/"
    },
    "RESEARCH": {
      "id": "RESEARCH",
      "title": "研究报告《Palantir 反向 DCF》（估值日 2026-09-18）的推导值",
      "sourceClass": "本报告测算",
      "publishedAt": "2026-09-18",
      "url": null
    },
    "MODEL": {
      "id": "MODEL",
      "title": "反向 DCF 模型计算结果（估值日 2026-09-18）",
      "sourceClass": "本报告测算",
      "publishedAt": "2026-09-18",
      "url": null
    }
  },
  "metrics": {
    "price.close": {
      "id": "price.close",
      "rawValue": 177.64,
      "displayText": "177.64 美元",
      "unit": "USD/share",
      "basis": "Class A 未复权收盘价，估值日 2026-09-18",
      "kind": "fact",
      "period": "2026-09-18",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/price",
        "report": "研究稿 §2"
      },
      "sourceClass": "行情服务（两个独立来源交叉核对）"
    },
    "bridge.sharesA": {
      "id": "bridge.sharesA",
      "rawValue": 2300.713329,
      "displayText": "2,300.713",
      "unit": "million shares",
      "basis": "Class A 实际在外股份",
      "kind": "fact",
      "period": "2026-07-27",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/shares_class_a",
        "report": "研究稿 §3"
      },
      "sourceClass": "公司披露"
    },
    "bridge.sharesB": {
      "id": "bridge.sharesB",
      "rawValue": 101.340151,
      "displayText": "101.340",
      "unit": "million shares",
      "basis": "Class B 实际在外股份，按 Class A 价格计价（研究口径）",
      "kind": "fact",
      "period": "2026-07-27",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/shares_class_b",
        "report": "研究稿 §3"
      },
      "sourceClass": "公司披露"
    },
    "bridge.sharesF": {
      "id": "bridge.sharesF",
      "rawValue": 1.005,
      "displayText": "1.005",
      "unit": "million shares",
      "basis": "Class F 实际在外股份，可 1:1 转 Class B",
      "kind": "fact",
      "period": "2026-07-27",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/shares_class_f",
        "report": "研究稿 §3"
      },
      "sourceClass": "公司披露"
    },
    "bridge.sharesBasic": {
      "id": "bridge.sharesBasic",
      "rawValue": 2403.05848,
      "displayText": "2,403.058",
      "unit": "million shares",
      "basis": "三类普通股合计实际在外股份",
      "kind": "calculation",
      "period": "2026-07-27",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/shares_basic",
        "report": "研究稿 §3"
      },
      "sourceClass": "本报告测算"
    },
    "bridge.optionsDilution": {
      "id": "bridge.optionsDilution",
      "rawValue": 141.2005835397433,
      "displayText": "141.201",
      "unit": "million shares",
      "basis": "options 库存股法（TSM）稀释",
      "kind": "calculation",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/tsm_options_dilution"
      },
      "sourceClass": "本报告测算"
    },
    "bridge.sarsDilution": {
      "id": "bridge.sarsDilution",
      "rawValue": 3.5424236095473973,
      "displayText": "3.542",
      "unit": "million shares",
      "basis": "SARs 库存股法稀释",
      "kind": "calculation",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/tsm_sars_dilution"
      },
      "sourceClass": "本报告测算"
    },
    "bridge.rsuDilution": {
      "id": "bridge.rsuDilution",
      "rawValue": 33.370000000000005,
      "displayText": "33.370",
      "unit": "million shares",
      "basis": "RSU / P-RSU 全额稀释",
      "kind": "calculation",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/tsm_rsu_prsu_dilution"
      },
      "sourceClass": "本报告测算"
    },
    "bridge.dilutionTotal": {
      "id": "bridge.dilutionTotal",
      "rawValue": 178.1130071492907,
      "displayText": "178.113",
      "unit": "million shares",
      "basis": "既有股份奖励合计稀释",
      "kind": "calculation",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/tsm_total_dilution"
      },
      "sourceClass": "本报告测算"
    },
    "bridge.shares": {
      "id": "bridge.shares",
      "rawValue": 2581.171487149291,
      "displayText": "2,581.171",
      "unit": "million shares",
      "basis": "全稀释股数 = 实际在外 + TSM 稀释（主口径）",
      "kind": "calculation",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/shares_diluted",
        "report": "研究稿 §3"
      },
      "sourceClass": "本报告测算"
    },
    "bridge.marketCapBasic": {
      "id": "bridge.marketCapBasic",
      "rawValue": 426879.3083872,
      "displayText": "426,879.3",
      "unit": "USD million",
      "basis": "市值（仅实际股份口径）",
      "kind": "calculation",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/market_cap_basic"
      },
      "sourceClass": "本报告测算"
    },
    "bridge.marketCap": {
      "id": "bridge.marketCap",
      "rawValue": 458519.3029772,
      "displayText": "458,519.3",
      "unit": "USD million",
      "basis": "市值（全稀释口径，主口径）",
      "kind": "calculation",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/market_cap_diluted",
        "report": "研究稿 §1.1"
      },
      "sourceClass": "本报告测算"
    },
    "bridge.debt": {
      "id": "bridge.debt",
      "rawValue": 0,
      "displayText": "0.0",
      "unit": "USD million",
      "basis": "有息债务（5 亿美元循环额度未提取）",
      "kind": "fact",
      "period": "2026-06-30",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/debt"
      },
      "sourceClass": "公司披露"
    },
    "bridge.nci": {
      "id": "bridge.nci",
      "rawValue": 110.69,
      "displayText": "110.7",
      "unit": "USD million",
      "basis": "少数股东权益（账面值）",
      "kind": "fact",
      "period": "2026-06-30",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/nci"
      },
      "sourceClass": "公司披露"
    },
    "bridge.financialAssets": {
      "id": "bridge.financialAssets",
      "rawValue": 9375.788,
      "displayText": "9,375.8",
      "unit": "USD million",
      "basis": "金融资产 = 现金 + 有价证券 − 受限现金",
      "kind": "calculation",
      "period": "2026-06-30",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/financial_assets"
      },
      "sourceClass": "本报告测算"
    },
    "bridge.operatingCashBuffer": {
      "id": "bridge.operatingCashBuffer",
      "rawValue": 407.70000000000005,
      "displayText": "−407.7",
      "unit": "USD million",
      "basis": "经营现金缓冲（FY2026E 收入指引中值的 5%）",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/operating_cash_buffer_pct_revenue"
      },
      "sourceClass": "研究假设"
    },
    "bridge.cash": {
      "id": "bridge.cash",
      "rawValue": 8968.088,
      "displayText": "8,968.1",
      "unit": "USD million",
      "basis": "超额现金 = 金融资产 − 经营现金缓冲",
      "kind": "calculation",
      "period": "2026-06-30",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/excess_cash",
        "report": "研究稿 §3"
      },
      "sourceClass": "本报告测算"
    },
    "bridge.target": {
      "id": "bridge.target",
      "rawValue": 449661.9049772,
      "displayText": "449,661.9",
      "unit": "USD million",
      "basis": "目标经营价值 = 全稀释市值 + 索取权 − 超额现金（主口径）",
      "kind": "calculation",
      "displayBig": "约 4,497 亿美元",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/target_ev_diluted",
        "report": "研究稿 §1.1"
      },
      "sourceClass": "本报告测算"
    },
    "bridge.basicTarget": {
      "id": "bridge.basicTarget",
      "rawValue": 418021.9103872,
      "displayText": "418,021.9",
      "unit": "USD million",
      "basis": "目标经营价值（仅实际股份口径）",
      "kind": "calculation",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/target_ev_basic",
        "report": "研究稿 §3"
      },
      "sourceClass": "本报告测算"
    },
    "ltm.revenue": {
      "id": "ltm.revenue",
      "rawValue": 6155.941000000001,
      "displayText": "6,155.9",
      "unit": "USD million",
      "basis": "滚动十二个月收入（至 2026-06-30）",
      "kind": "fact",
      "period": "LTM 至 2026-06-30",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/ltm/revenue",
        "report": "研究稿 §4.1"
      },
      "sourceClass": "公司披露"
    },
    "ltm.ebit": {
      "id": "ltm.ebit",
      "rawValue": 2634.652,
      "displayText": "2,634.7",
      "unit": "USD million",
      "basis": "LTM GAAP 经营利润（已扣 SBC）",
      "kind": "fact",
      "period": "LTM 至 2026-06-30",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/ltm/ebit"
      },
      "sourceClass": "公司披露"
    },
    "ltm.ebitMargin": {
      "id": "ltm.ebitMargin",
      "rawValue": 0.4279852584682016,
      "displayText": "42.8%",
      "unit": "ratio",
      "basis": "LTM GAAP 经营利润率",
      "kind": "fact",
      "period": "LTM 至 2026-06-30",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/ltm/ebit_margin",
        "report": "研究稿 §4.1"
      },
      "sourceClass": "公司披露"
    },
    "ltm.fcf": {
      "id": "ltm.fcf",
      "rawValue": 3358.272,
      "displayText": "3,358.3",
      "unit": "USD million",
      "basis": "LTM 自由现金流（OCF − 资本开支）",
      "kind": "fact",
      "period": "LTM 至 2026-06-30",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/ltm/fcf"
      },
      "sourceClass": "公司披露"
    },
    "ltm.fcfMargin": {
      "id": "ltm.fcfMargin",
      "rawValue": 0.5455334935796168,
      "displayText": "54.6%",
      "unit": "ratio",
      "basis": "LTM 自由现金流利润率",
      "kind": "fact",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/ltm/fcf_margin"
      },
      "sourceClass": "公司披露"
    },
    "ltm.sbc": {
      "id": "ltm.sbc",
      "rawValue": 835.524,
      "displayText": "835.5",
      "unit": "USD million",
      "basis": "LTM 股票薪酬（SBC）",
      "kind": "fact",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/ltm/sbc"
      },
      "sourceClass": "公司披露"
    },
    "ltm.sbcPctRevenue": {
      "id": "ltm.sbcPctRevenue",
      "rawValue": 0.13572644702085349,
      "displayText": "13.6%",
      "unit": "ratio",
      "basis": "LTM SBC / 收入",
      "kind": "fact",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/ltm/sbc_pct_revenue",
        "report": "研究稿 §9.1"
      },
      "sourceClass": "公司披露"
    },
    "start.revenue": {
      "id": "start.revenue",
      "rawValue": 8154,
      "displayText": "8,154.0",
      "unit": "USD million",
      "basis": "FY2026 收入指引中值（显式期起点）",
      "kind": "fact",
      "period": "FY2026",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/fy2026_derived/fy2026_revenue_mid",
        "report": "研究稿 §4.3"
      },
      "sourceClass": "公司披露（指引）"
    },
    "start.gaapEbit": {
      "id": "start.gaapEbit",
      "rawValue": 3722.9004161099897,
      "displayText": "3,722.9",
      "unit": "USD million",
      "basis": "FY2026E GAAP 经营利润（研究推导）",
      "kind": "assumption",
      "period": "FY2026E",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/fy2026_derived/fy2026_gaap_ebit_derived",
        "report": "研究稿 §4.3"
      },
      "sourceClass": "本报告测算"
    },
    "start.gaapMargin": {
      "id": "start.gaapMargin",
      "rawValue": 0.456573511909491,
      "displayText": "45.7%",
      "unit": "ratio",
      "basis": "FY2026E GAAP 经营利润率（研究推导）",
      "kind": "assumption",
      "period": "FY2026E",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/fy2026_derived/fy2026_gaap_margin_derived"
      },
      "sourceClass": "本报告测算"
    },
    "multiple.evRevenue": {
      "id": "multiple.evRevenue",
      "rawValue": 73.04519406167148,
      "displayText": "73.0x",
      "unit": "multiple",
      "basis": "目标经营价值 / LTM 收入",
      "kind": "calculation",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/bridge/target_ev_diluted",
        "report": "研究稿 §3"
      },
      "sourceClass": "本报告测算"
    },
    "multiple.evEbit": {
      "id": "multiple.evEbit",
      "rawValue": 170.67221970005906,
      "displayText": "170.7x",
      "unit": "multiple",
      "basis": "目标经营价值 / LTM GAAP 经营利润",
      "kind": "calculation",
      "sourceRefs": {
        "report": "研究稿 §3"
      },
      "sourceClass": "本报告测算"
    },
    "multiple.evFcf": {
      "id": "multiple.evFcf",
      "rawValue": 133.89680912600292,
      "displayText": "133.9x",
      "unit": "multiple",
      "basis": "目标经营价值 / LTM 自由现金流",
      "kind": "calculation",
      "sourceRefs": {
        "report": "研究稿 §3"
      },
      "sourceClass": "本报告测算"
    },
    "assumptions.wacc": {
      "id": "assumptions.wacc",
      "rawValue": 0.118626,
      "displayText": "11.86%",
      "unit": "ratio",
      "basis": "资本成本（WACC）",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/wacc"
      },
      "sourceClass": "研究假设",
      "note": "原始值 0.118626，显示值不回算"
    },
    "assumptions.tax": {
      "id": "assumptions.tax",
      "rawValue": 0.23,
      "displayText": "23%",
      "unit": "ratio",
      "basis": "现金税率",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/cash_tax_rate"
      },
      "sourceClass": "研究假设",
      "note": "研究设定"
    },
    "assumptions.terminalGrowth": {
      "id": "assumptions.terminalGrowth",
      "rawValue": 0.03,
      "displayText": "3%",
      "unit": "ratio",
      "basis": "终值长期增长",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/terminal_growth"
      },
      "sourceClass": "研究假设",
      "note": ""
    },
    "assumptions.terminalRoiic": {
      "id": "assumptions.terminalRoiic",
      "rawValue": 0.12,
      "displayText": "12%",
      "unit": "ratio",
      "basis": "终值投资资本回报率（ROIIC）",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/terminal_roiic"
      },
      "sourceClass": "研究假设",
      "note": "略高于 WACC 的研究假设"
    },
    "assumptions.riskFree": {
      "id": "assumptions.riskFree",
      "rawValue": 0.0501,
      "displayText": "5.01%",
      "unit": "ratio",
      "basis": "无风险利率（10 年期 CMT，2026-09-18）",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/risk_free_rate"
      },
      "sourceClass": "研究假设",
      "note": ""
    },
    "assumptions.erp": {
      "id": "assumptions.erp",
      "rawValue": 0.0423,
      "displayText": "4.23%",
      "unit": "ratio",
      "basis": "股权风险溢价（2025 年末）",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/equity_risk_premium"
      },
      "sourceClass": "研究假设",
      "note": ""
    },
    "assumptions.beta": {
      "id": "assumptions.beta",
      "rawValue": 1.62,
      "displayText": "1.62",
      "unit": "ratio",
      "basis": "Beta（5 年）",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/beta"
      },
      "sourceClass": "研究假设",
      "note": "二手数据"
    },
    "assumptions.capexPct": {
      "id": "assumptions.capexPct",
      "rawValue": 0.006,
      "displayText": "0.60%",
      "unit": "ratio",
      "basis": "资本开支 / 收入",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/capex_pct_revenue"
      },
      "sourceClass": "研究假设",
      "note": ""
    },
    "assumptions.depreciationPct": {
      "id": "assumptions.depreciationPct",
      "rawValue": 0.0045,
      "displayText": "0.45%",
      "unit": "ratio",
      "basis": "折旧 / 收入",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/depreciation_pct_revenue"
      },
      "sourceClass": "研究假设",
      "note": ""
    },
    "assumptions.nwcPct": {
      "id": "assumptions.nwcPct",
      "rawValue": 0.0175,
      "displayText": "1.75%",
      "unit": "ratio",
      "basis": "净经营营运资金 / 收入",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/nwc_pct_revenue"
      },
      "sourceClass": "研究假设",
      "note": "轻资产软件公司"
    },
    "assumptions.highGrowthYears": {
      "id": "assumptions.highGrowthYears",
      "rawValue": 3,
      "displayText": "3 年",
      "unit": "year",
      "basis": "高增长期年数（2027–2029）",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/high_growth_years"
      },
      "sourceClass": "研究假设",
      "note": ""
    },
    "assumptions.horizon": {
      "id": "assumptions.horizon",
      "rawValue": 10,
      "displayText": "10 年",
      "unit": "year",
      "basis": "显式预测期（2027–2036）",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/horizon"
      },
      "sourceClass": "研究假设",
      "note": "研究判断"
    },
    "assumptions.baseGrowthHigh": {
      "id": "assumptions.baseGrowthHigh",
      "rawValue": 0.45,
      "displayText": "45%",
      "unit": "ratio",
      "basis": "基准路径高增期增速",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/base_growth_high"
      },
      "sourceClass": "研究假设",
      "note": ""
    },
    "assumptions.marginStart": {
      "id": "assumptions.marginStart",
      "rawValue": 0.48,
      "displayText": "48%",
      "unit": "ratio",
      "basis": "GAAP 经营利润率起点",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/base_margin_start"
      },
      "sourceClass": "研究假设",
      "note": ""
    },
    "assumptions.marginTerminal": {
      "id": "assumptions.marginTerminal",
      "rawValue": 0.45,
      "displayText": "45%",
      "unit": "ratio",
      "basis": "GAAP 经营利润率终点",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/base_margin_terminal"
      },
      "sourceClass": "研究假设",
      "note": ""
    },
    "assumptions.terminalMethod": {
      "id": "assumptions.terminalMethod",
      "rawValue": "value_driver",
      "displayText": "value_driver",
      "unit": "text",
      "basis": "终值方法（base 情景）",
      "kind": "assumption",
      "sourceRefs": {
        "file": "runs/model/pltr_inputs.json",
        "pointer": "/assumptions/terminal_method"
      },
      "sourceClass": "研究假设"
    },
    "main.growth": {
      "id": "main.growth",
      "rawValue": 0.7079607143896283,
      "displayText": "70.80%",
      "unit": "ratio",
      "basis": "2027–2029 收入增速等值解",
      "kind": "calculation",
      "scenarioId": "main",
      "displayRule": "必须带 base 情景，不能单独作为唯一市场预期",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/0/growth_high",
        "report": "研究稿 §7.1"
      },
      "sourceClass": "本报告测算"
    },
    "main.growthHeadline": {
      "id": "main.growthHeadline",
      "rawValue": "70%",
      "displayText": "约 70%",
      "unit": "text",
      "basis": "对外统一主读数",
      "kind": "calculation",
      "scenarioId": "main",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/terminal_scope_range/headline"
      },
      "sourceClass": "本报告测算"
    },
    "main.growthBasisLow": {
      "id": "main.growthBasisLow",
      "rawValue": 0.6610458439172362,
      "displayText": "66.10%",
      "unit": "ratio",
      "basis": "终值口径区间下端",
      "kind": "calculation",
      "scenarioId": "mainAuthorInflation",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/1/growth_high",
        "report": "研究稿 §7.6"
      },
      "sourceClass": "本报告测算"
    },
    "main.growthBasisHigh": {
      "id": "main.growthBasisHigh",
      "rawValue": 0.7079607143896283,
      "displayText": "70.80%",
      "unit": "ratio",
      "basis": "终值口径区间上端",
      "kind": "calculation",
      "scenarioId": "main",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/0/growth_high"
      },
      "sourceClass": "本报告测算"
    },
    "main.growthBasisLowRevenue": {
      "id": "main.growthBasisLowRevenue",
      "rawValue": 219504.95169576284,
      "displayText": "219,504.95",
      "unit": "USD million",
      "basis": "不额外扣终值再投资口径的 2036E 收入",
      "kind": "calculation",
      "scenarioId": "mainAuthorInflation",
      "period": "2036E",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/1/final_revenue"
      },
      "sourceClass": "本报告测算"
    },
    "main.revenue": {
      "id": "main.revenue",
      "rawValue": 263487.32173283596,
      "displayText": "263,487",
      "unit": "USD million",
      "basis": "2036E 收入",
      "kind": "calculation",
      "scenarioId": "main",
      "period": "2036E",
      "displayBig": "约 2,635 亿美元 · base 情景",
      "displayRule": "必须带 base 情景",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/0/final_revenue",
        "report": "研究稿 §7.1"
      },
      "sourceClass": "本报告测算"
    },
    "main.perShare": {
      "id": "main.perShare",
      "rawValue": 177.63999998468427,
      "displayText": "177.64 美元",
      "unit": "USD/share",
      "basis": "主路径回代每股价值",
      "kind": "calculation",
      "scenarioId": "main",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/0/equity_per_share",
        "report": "研究稿 §10.1"
      },
      "sourceClass": "本报告测算"
    },
    "main.terminalShare": {
      "id": "main.terminalShare",
      "rawValue": 0.5587187521040302,
      "displayText": "55.9%",
      "unit": "ratio",
      "basis": "终值现值 / 经营价值",
      "kind": "calculation",
      "scenarioId": "main",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/0/terminal_share"
      },
      "sourceClass": "本报告测算"
    },
    "main.pvExplicit": {
      "id": "main.pvExplicit",
      "rawValue": 198427.36654217282,
      "displayText": "198,427.4",
      "unit": "USD million",
      "basis": "显式期现值",
      "kind": "calculation",
      "scenarioId": "main",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/0/pv_explicit"
      },
      "sourceClass": "本报告测算"
    },
    "main.pvTerminal": {
      "id": "main.pvTerminal",
      "rawValue": 251234.53839549466,
      "displayText": "251,234.5",
      "unit": "USD million",
      "basis": "终值现值",
      "kind": "calculation",
      "scenarioId": "main",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/0/pv_terminal"
      },
      "sourceClass": "本报告测算"
    },
    "main.residual": {
      "id": "main.residual",
      "rawValue": -0.00003953254781663418,
      "displayText": "−0.0000",
      "unit": "USD million",
      "basis": "主路径回代残差",
      "kind": "calculation",
      "scenarioId": "main",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/0/residual"
      },
      "sourceClass": "本报告测算"
    },
    "main.relativeError": {
      "id": "main.relativeError",
      "rawValue": 8.791615962806248e-11,
      "displayText": "8.8e-11",
      "unit": "ratio",
      "basis": "主路径回代相对误差",
      "kind": "calculation",
      "scenarioId": "main",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/0/relative_error"
      },
      "sourceClass": "本报告测算"
    },
    "base.opValue": {
      "id": "base.opValue",
      "rawValue": 171112.26495734372,
      "displayText": "171,112.3",
      "unit": "USD million",
      "basis": "基准经营路径经营价值",
      "kind": "calculation",
      "scenarioId": "base",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/base_case/operating_value",
        "report": "研究稿 §6.2"
      },
      "sourceClass": "本报告测算"
    },
    "base.perShare": {
      "id": "base.perShare",
      "rawValue": 69.72402409268307,
      "displayText": "69.72 美元",
      "unit": "USD/share",
      "basis": "基准经营路径回代每股价值",
      "kind": "calculation",
      "scenarioId": "base",
      "displayRule": "只能称基准经营路径的回代值，不是目标价或合理价值",
      "sourceRefs": {
        "file": "runs/model/linkage_check.json",
        "pointer": "/baseline/基准路径每股价值",
        "report": "研究稿 §6.2"
      },
      "sourceClass": "本报告测算"
    },
    "base.terminalShare": {
      "id": "base.terminalShare",
      "rawValue": 0.5080778828281981,
      "displayText": "50.8%",
      "unit": "ratio",
      "basis": "基准路径终值占比",
      "kind": "calculation",
      "scenarioId": "base",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/base_case/terminal_share"
      },
      "sourceClass": "本报告测算"
    },
    "base.revenue2036": {
      "id": "base.revenue2036",
      "rawValue": 91178.3669099219,
      "displayText": "91,178.4",
      "unit": "USD million",
      "basis": "基准路径 2036E 收入",
      "kind": "calculation",
      "scenarioId": "base",
      "period": "2036E",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/base_case/rows/9/revenue"
      },
      "sourceClass": "本报告测算"
    },
    "gap.value": {
      "id": "gap.value",
      "rawValue": -278549.6400198563,
      "displayText": "−278,549.6",
      "unit": "USD million",
      "basis": "基准路径相对目标经营价值的缺口",
      "kind": "calculation",
      "scenarioId": "base",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/base_case/operating_value",
        "report": "研究稿 §6.2"
      },
      "sourceClass": "本报告测算"
    },
    "gap.ratio": {
      "id": "gap.ratio",
      "rawValue": 0.380535382391399,
      "displayText": "38%",
      "unit": "ratio",
      "basis": "基准路径经营价值 / 目标经营价值",
      "kind": "calculation",
      "scenarioId": "base",
      "sourceRefs": {
        "report": "研究稿 §6.2"
      },
      "sourceClass": "本报告测算"
    },
    "constant10.growth": {
      "id": "constant10.growth",
      "rawValue": 0.4447658845310798,
      "displayText": "44.48%",
      "unit": "ratio",
      "basis": "10 年恒定增速（无收敛）",
      "kind": "calculation",
      "scenarioId": "constant10",
      "displayRule": "必须提示终值存在台阶",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/3/growth_high",
        "report": "研究稿 §7.1"
      },
      "sourceClass": "本报告测算"
    },
    "constant10.revenue": {
      "id": "constant10.revenue",
      "rawValue": 323106.3456469041,
      "displayText": "323,106.3",
      "unit": "USD million",
      "basis": "10 年恒定增速路径 2036E 收入",
      "kind": "calculation",
      "scenarioId": "constant10",
      "period": "2036E",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/3/final_revenue"
      },
      "sourceClass": "本报告测算"
    },
    "constant10.terminalShare": {
      "id": "constant10.terminalShare",
      "rawValue": 0.6851395090896492,
      "displayText": "68.5%",
      "unit": "ratio",
      "basis": "10 年恒定增速路径终值占比",
      "kind": "calculation",
      "scenarioId": "constant10",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/3/terminal_share"
      },
      "sourceClass": "本报告测算"
    },
    "long.horizon": {
      "id": "long.horizon",
      "rawValue": 17,
      "displayText": "17 年",
      "unit": "year",
      "basis": "条件化预测期最近整数档位",
      "kind": "calculation",
      "scenarioId": "long45",
      "displayRule": "只能称最近整数档位，不是精确等值根，也不是护城河寿命",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/4/horizon",
        "report": "研究稿 §7.3"
      },
      "sourceClass": "本报告测算"
    },
    "long.perShare": {
      "id": "long.perShare",
      "rawValue": 174.2473276445591,
      "displayText": "174.25 美元",
      "unit": "USD/share",
      "basis": "17 年路径回代每股价值",
      "kind": "calculation",
      "scenarioId": "long45",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/4/equity_per_share",
        "report": "研究稿 §10.1"
      },
      "sourceClass": "本报告测算"
    },
    "long.opValue": {
      "id": "long.opValue",
      "rawValue": 440904.8358280964,
      "displayText": "440,904.8",
      "unit": "USD million",
      "basis": "17 年路径经营价值",
      "kind": "calculation",
      "scenarioId": "long45",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/4/operating_value"
      },
      "sourceClass": "本报告测算"
    },
    "long.residual": {
      "id": "long.residual",
      "rawValue": -8757.069149103656,
      "displayText": "−8,757.1",
      "unit": "USD million",
      "basis": "17 年路径与目标偏差",
      "kind": "calculation",
      "scenarioId": "long45",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/4/residual",
        "report": "研究稿 §10.1"
      },
      "sourceClass": "本报告测算"
    },
    "long.relativeError": {
      "id": "long.relativeError",
      "rawValue": 0.019474785504784268,
      "displayText": "1.9%",
      "unit": "ratio",
      "basis": "17 年路径相对偏差",
      "kind": "calculation",
      "scenarioId": "long45",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/4/relative_error"
      },
      "sourceClass": "本报告测算"
    },
    "long.revenue": {
      "id": "long.revenue",
      "rawValue": 397639.9355894243,
      "displayText": "397,639.9",
      "unit": "USD million",
      "basis": "17 年路径末年（2043E）收入",
      "kind": "calculation",
      "scenarioId": "long45",
      "period": "2043E",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/4/final_revenue"
      },
      "sourceClass": "本报告测算"
    },
    "roiic30.growth": {
      "id": "roiic30.growth",
      "rawValue": 0.678624964239134,
      "displayText": "67.86%",
      "unit": "ratio",
      "basis": "终值 ROIIC 30% 时的等值增速",
      "kind": "calculation",
      "scenarioId": "roiic30",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/7/growth_high",
        "report": "研究稿 §7.4"
      },
      "sourceClass": "本报告测算"
    },
    "roiic30.revenue": {
      "id": "roiic30.revenue",
      "rawValue": 235168.60626590927,
      "displayText": "235,168.6",
      "unit": "USD million",
      "basis": "终值 ROIIC 30% 路径 2036E 收入",
      "kind": "calculation",
      "scenarioId": "roiic30",
      "period": "2036E",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/7/final_revenue"
      },
      "sourceClass": "本报告测算"
    },
    "flat90.margin": {
      "id": "flat90.margin",
      "rawValue": 0.2362198426635586,
      "displayText": "23.62%",
      "unit": "ratio",
      "basis": "高增期 90% 时所需全程恒定利润率",
      "kind": "calculation",
      "scenarioId": "flat90",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/8/margin_terminal",
        "report": "研究稿 §7.2"
      },
      "sourceClass": "本报告测算"
    },
    "flat90.revenue": {
      "id": "flat90.revenue",
      "rawValue": 534112.874351594,
      "displayText": "534,112.9",
      "unit": "USD million",
      "basis": "高增期 90% 路径 2036E 收入",
      "kind": "calculation",
      "scenarioId": "flat90",
      "period": "2036E",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/8/final_revenue"
      },
      "sourceClass": "本报告测算"
    },
    "noSolution.note": {
      "id": "noSolution.note",
      "rawValue": "数学上无解：任何不超过 95% 的 GAAP 经营利润率都无法让 45% 增速在 10 年内匹配当前价格。",
      "displayText": "解不存在",
      "unit": "text",
      "basis": "固定 45% 增速反解全程恒定利润率",
      "kind": "calculation",
      "scenarioId": "noSolution",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/6/note",
        "report": "研究稿 §7.2"
      },
      "sourceClass": "本报告测算"
    },
    "alt.opValue": {
      "id": "alt.opValue",
      "rawValue": 584852.2380961087,
      "displayText": "584,852.2",
      "unit": "USD million",
      "basis": "SBC 替代口径经营价值",
      "kind": "calculation",
      "scenarioId": "altB",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/alt_scope_b/operating_value",
        "report": "研究稿 §9.2"
      },
      "sourceClass": "本报告测算"
    },
    "alt.equity": {
      "id": "alt.equity",
      "rawValue": 593709.6360961087,
      "displayText": "593,709.6",
      "unit": "USD million",
      "basis": "SBC 替代口径权益价值",
      "kind": "calculation",
      "scenarioId": "altB",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/alt_scope_b/equity"
      },
      "sourceClass": "本报告测算"
    },
    "alt.shares": {
      "id": "alt.shares",
      "rawValue": 3586.0688288137217,
      "displayText": "3,586.1",
      "unit": "million shares",
      "basis": "SBC 替代口径现值稀释股数",
      "kind": "calculation",
      "scenarioId": "altB",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/alt_scope_b/shares"
      },
      "sourceClass": "本报告测算"
    },
    "alt.newShares": {
      "id": "alt.newShares",
      "rawValue": 1004.897341664431,
      "displayText": "1,004.9",
      "unit": "million shares",
      "basis": "十年累计按估值日价格折算的新增股份",
      "kind": "calculation",
      "scenarioId": "altB",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/alt_scope_b/new_shares",
        "report": "研究稿 §9.2"
      },
      "sourceClass": "本报告测算"
    },
    "alt.perShare": {
      "id": "alt.perShare",
      "rawValue": 165.56002253099783,
      "displayText": "165.56 美元",
      "unit": "USD/share",
      "basis": "SBC 替代口径同一经营路径的每股价值",
      "kind": "calculation",
      "scenarioId": "altB",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/alt_scope_b/per_share",
        "report": "研究稿 §9.2"
      },
      "sourceClass": "本报告测算"
    },
    "alt.isoGrowth": {
      "id": "alt.isoGrowth",
      "rawValue": 0.7359657251508906,
      "displayText": "73.60%",
      "unit": "ratio",
      "basis": "SBC 替代口径下匹配同一价格的增长要求",
      "kind": "calculation",
      "scenarioId": "altB",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/alt_scope_b/iso_growth_high",
        "report": "研究稿 §9.2"
      },
      "sourceClass": "本报告测算"
    },
    "sbc.diffPerShare": {
      "id": "sbc.diffPerShare",
      "rawValue": -12.079977453686439,
      "displayText": "−12.08 美元",
      "unit": "USD/share",
      "basis": "两口径每股价值差异",
      "kind": "calculation",
      "sourceRefs": {
        "report": "研究稿 §9.2"
      },
      "sourceClass": "本报告测算"
    },
    "sbc.diffIsoGrowth": {
      "id": "sbc.diffIsoGrowth",
      "rawValue": 0.028005010761262383,
      "displayText": "2.80%",
      "unit": "ratio",
      "basis": "两口径等值增速差异",
      "kind": "calculation",
      "sourceRefs": {
        "report": "研究稿 §9.2"
      },
      "sourceClass": "本报告测算"
    },
    "reference.microsoftRevenue": {
      "id": "reference.microsoftRevenue",
      "rawValue": 331839,
      "displayText": "331,839",
      "unit": "USD million",
      "basis": "Microsoft FY2026 收入",
      "kind": "fact",
      "period": "FY2026",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/reference/microsoft_fy2026_revenue",
        "report": "研究稿 §7.1"
      },
      "sourceClass": "二手财务汇编"
    },
    "reference.oracleRevenue": {
      "id": "reference.oracleRevenue",
      "rawValue": 67357,
      "displayText": "67,357",
      "unit": "USD million",
      "basis": "Oracle FY2026 收入",
      "kind": "fact",
      "period": "FY2026",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/reference/oracle_fy2026_revenue"
      },
      "sourceClass": "二手财务汇编"
    },
    "reference.servicenowRevenue": {
      "id": "reference.servicenowRevenue",
      "rawValue": 13278,
      "displayText": "13,278",
      "unit": "USD million",
      "basis": "ServiceNow FY2025 收入",
      "kind": "fact",
      "period": "FY2025",
      "sourceRefs": {
        "file": "runs/model/result_core.json",
        "pointer": "/reference/servicenow_fy2025_revenue"
      },
      "sourceClass": "二手财务汇编"
    }
  },
  "bridge": {
    "diluted": {
      "sharesId": "bridge.shares",
      "marketCapId": "bridge.marketCap",
      "cashId": "bridge.cash",
      "claimsId": "bridge.nci",
      "targetId": "bridge.target",
      "componentIds": [
        "bridge.sharesA",
        "bridge.sharesB",
        "bridge.sharesF",
        "bridge.dilutionTotal"
      ]
    },
    "basic": {
      "sharesId": "bridge.sharesBasic",
      "marketCapId": "bridge.marketCapBasic",
      "cashId": "bridge.cash",
      "claimsId": "bridge.nci",
      "targetId": "bridge.basicTarget",
      "componentIds": [
        "bridge.sharesA",
        "bridge.sharesB",
        "bridge.sharesF"
      ]
    }
  },
  "scenarios": {
    "main": {
      "id": "main",
      "label": "等值增长路径（value-driver base 情景）",
      "short": "主路径",
      "mode": "fixed_price",
      "matchKind": "exact",
      "fixedIds": [
        "assumptions.marginTerminal",
        "assumptions.tax",
        "assumptions.wacc",
        "assumptions.terminalGrowth",
        "assumptions.terminalRoiic",
        "assumptions.horizon",
        "assumptions.terminalMethod"
      ],
      "changedIds": [
        "main.growth"
      ],
      "solvedVariable": "2027–2029 收入增速",
      "resultIds": [
        "main.perShare",
        "main.revenue",
        "main.terminalShare",
        "main.pvExplicit",
        "main.pvTerminal"
      ],
      "growthHigh": 0.7079607143896283,
      "horizon": 10,
      "highGrowthYears": 3,
      "operatingValue": 449661.9049376675,
      "perShare": 177.63999998468427,
      "finalRevenue": 263487.32173283596,
      "terminalShare": 0.5587187521040302,
      "residual": -0.00003953254781663418,
      "relativeError": 8.791615962806248e-11,
      "phases": [
        {
          "name": "高增期",
          "from": 2027,
          "to": 2029
        },
        {
          "name": "收敛期",
          "from": 2030,
          "to": 2035
        },
        {
          "name": "稳态",
          "from": 2036,
          "to": 2036
        }
      ],
      "sourceRef": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/0"
      }
    },
    "mainAuthorInflation": {
      "id": "mainAuthorInflation",
      "label": "等值增长路径（不额外扣终值再投资对照口径）",
      "short": "对照口径",
      "mode": "fixed_price",
      "matchKind": "exact",
      "fixedIds": [
        "assumptions.marginTerminal",
        "assumptions.tax",
        "assumptions.wacc",
        "assumptions.terminalGrowth",
        "assumptions.terminalRoiic",
        "assumptions.horizon"
      ],
      "changedIds": [
        "main.growthBasisLow"
      ],
      "solvedVariable": "2027–2029 收入增速",
      "resultIds": [
        "main.growthBasisLow"
      ],
      "growthHigh": 0.6610458439172362,
      "horizon": 10,
      "highGrowthYears": 3,
      "operatingValue": 449661.904942503,
      "perShare": 177.63999998655765,
      "finalRevenue": 219504.95169576284,
      "terminalShare": 0.6206068759297956,
      "sourceRef": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/1"
      }
    },
    "mainExplicitConsistent": {
      "id": "mainExplicitConsistent",
      "label": "等值增长路径（与显式期一致的终值对照口径）",
      "short": "对照口径",
      "mode": "fixed_price",
      "matchKind": "exact",
      "fixedIds": [
        "assumptions.marginTerminal",
        "assumptions.tax",
        "assumptions.wacc",
        "assumptions.terminalGrowth",
        "assumptions.terminalRoiic",
        "assumptions.horizon"
      ],
      "changedIds": [],
      "solvedVariable": "2027–2029 收入增速",
      "resultIds": [],
      "growthHigh": 0.6620275690875133,
      "horizon": 10,
      "highGrowthYears": 3,
      "operatingValue": 449661.9049767,
      "perShare": 177.6399999998063,
      "finalRevenue": 220355.0411684013,
      "terminalShare": 0.6193968602265785,
      "sourceRef": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/2"
      }
    },
    "constant10": {
      "id": "constant10",
      "label": "10 年恒定增速路径（无收敛）",
      "short": "恒定增速",
      "mode": "fixed_price",
      "matchKind": "exact",
      "fixedIds": [
        "assumptions.marginTerminal",
        "assumptions.tax",
        "assumptions.wacc"
      ],
      "changedIds": [
        "constant10.growth"
      ],
      "solvedVariable": "10 年恒定收入增速",
      "resultIds": [],
      "growthHigh": 0.4447658845310798,
      "horizon": 10,
      "highGrowthYears": 10,
      "operatingValue": 449661.9048712864,
      "perShare": 177.63999995896683,
      "finalRevenue": 323106.3456469041,
      "terminalShare": 0.6851395090896492,
      "stepNote": "这条路径把同一增速维持十年，没有收敛段，显式期末到终值存在台阶。",
      "sourceRef": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/3"
      }
    },
    "long45": {
      "id": "long45",
      "label": "条件化预测期 17 年（高增期增速 45%）",
      "short": "17 年路径",
      "mode": "fixed_price",
      "matchKind": "nearest_integer",
      "fixedIds": [
        "assumptions.baseGrowthHigh",
        "assumptions.marginTerminal",
        "assumptions.tax",
        "assumptions.wacc"
      ],
      "changedIds": [
        "long.horizon"
      ],
      "solvedVariable": "显式预测期长度",
      "resultIds": [
        "long.perShare",
        "long.residual",
        "long.revenue"
      ],
      "growthHigh": 0.45,
      "horizon": 17,
      "highGrowthYears": 3,
      "operatingValue": 440904.8358280964,
      "perShare": 174.2473276445591,
      "finalRevenue": 397639.9355894243,
      "terminalShare": 0.39234704673559473,
      "residual": -8757.069149103656,
      "relativeError": 0.019474785504784268,
      "sourceRef": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/4"
      }
    },
    "horizon13": {
      "id": "horizon13",
      "label": "条件化预测期 13 年（高增期增速 55%）",
      "short": "13 年路径",
      "mode": "fixed_price",
      "matchKind": "nearest_integer",
      "fixedIds": [
        "assumptions.marginTerminal",
        "assumptions.tax",
        "assumptions.wacc"
      ],
      "changedIds": [],
      "solvedVariable": "显式预测期长度",
      "resultIds": [],
      "growthHigh": 0.55,
      "horizon": 13,
      "highGrowthYears": 3,
      "operatingValue": 421204.8272434923,
      "perShare": 166.61513091424374,
      "finalRevenue": 294532.8783430128,
      "terminalShare": 0.4763271478512666,
      "residual": -28457.07773370773,
      "relativeError": 0.06328549832379204,
      "sourceRef": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/5"
      }
    },
    "base": {
      "id": "base",
      "label": "基准经营路径（高增期 45%，2027–2036 线性收敛）",
      "short": "基准路径",
      "mode": "fixed_path",
      "matchKind": "forward_value",
      "fixedIds": [
        "assumptions.baseGrowthHigh",
        "assumptions.baseMarginStart",
        "assumptions.marginTerminal",
        "assumptions.tax",
        "assumptions.wacc"
      ],
      "changedIds": [],
      "solvedVariable": null,
      "resultIds": [
        "base.perShare",
        "base.opValue",
        "base.revenue2036"
      ],
      "growthHigh": 0.45,
      "horizon": 10,
      "highGrowthYears": 3,
      "operatingValue": 171112.26495734372,
      "perShare": 69.72402409268307,
      "finalRevenue": 91178.3669099219,
      "terminalShare": 0.5080778828281981,
      "sourceRef": {
        "file": "runs/model/result_core.json",
        "pointer": "/base_case"
      }
    },
    "roiic30": {
      "id": "roiic30",
      "label": "终值 ROIIC 30% 的等值增长路径",
      "short": "ROIIC 30%",
      "mode": "fixed_price",
      "matchKind": "exact",
      "fixedIds": [
        "assumptions.marginTerminal",
        "assumptions.tax",
        "assumptions.wacc",
        "assumptions.terminalGrowth"
      ],
      "changedIds": [
        "roiic30.growth"
      ],
      "solvedVariable": "2027–2029 收入增速",
      "resultIds": [],
      "growthHigh": 0.678624964239134,
      "horizon": 10,
      "highGrowthYears": 3,
      "operatingValue": 449661.904976734,
      "perShare": 177.63999999981945,
      "finalRevenue": 235168.60626590927,
      "terminalShare": 0.598403487582195,
      "sourceRef": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/7"
      }
    },
    "flat90": {
      "id": "flat90",
      "label": "高增期 90% 时所需全程恒定利润率路径",
      "short": "90% 增速",
      "mode": "fixed_price",
      "matchKind": "exact",
      "fixedIds": [
        "assumptions.baseGrowthHigh",
        "assumptions.tax",
        "assumptions.wacc"
      ],
      "changedIds": [
        "flat90.margin"
      ],
      "solvedVariable": "全程恒定 GAAP 经营利润率",
      "resultIds": [],
      "growthHigh": 0.9,
      "horizon": 10,
      "highGrowthYears": 3,
      "operatingValue": 449661.90502462885,
      "perShare": 177.6400000183749,
      "finalRevenue": 534112.874351594,
      "terminalShare": 0.594525426482222,
      "sourceRef": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/8"
      }
    },
    "noSolution": {
      "id": "noSolution",
      "label": "固定 45% 增速反解全程恒定利润率",
      "short": "无解",
      "mode": "fixed_price",
      "matchKind": "no_solution",
      "fixedIds": [
        "assumptions.baseGrowthHigh",
        "assumptions.tax",
        "assumptions.wacc"
      ],
      "changedIds": [
        "noSolution.note"
      ],
      "solvedVariable": "全程恒定 GAAP 经营利润率",
      "resultIds": [
        "noSolution.note"
      ],
      "growthHigh": 0.45,
      "horizon": 10,
      "highGrowthYears": 3,
      "operatingValue": null,
      "perShare": null,
      "finalRevenue": null,
      "terminalShare": null,
      "sourceRef": {
        "file": "runs/model/result_core.json",
        "pointer": "/backtests/6"
      }
    },
    "altB": {
      "id": "altB",
      "label": "SBC 替代口径（同一经营路径）",
      "short": "口径 B",
      "mode": "fixed_price",
      "matchKind": "exact",
      "fixedIds": [
        "main.growth",
        "assumptions.marginTerminal",
        "assumptions.tax",
        "assumptions.wacc"
      ],
      "changedIds": [],
      "solvedVariable": null,
      "resultIds": [
        "alt.perShare",
        "alt.opValue",
        "alt.shares",
        "alt.newShares"
      ],
      "growthHigh": 0.7079607143896283,
      "horizon": 10,
      "highGrowthYears": 3,
      "operatingValue": 584852.2380961087,
      "perShare": 165.56002253099783,
      "finalRevenue": 263487.32173283596,
      "terminalShare": null,
      "sourceRef": {
        "file": "runs/model/result_core.json",
        "pointer": "/alt_scope_b"
      }
    }
  },
  "annual": {
    "main": [
      {
        "year": 2027,
        "growth": 0.7079607143896283,
        "revenue": 13926.711665133029,
        "margin": 0.48,
        "ebit": 6684.821599263853,
        "cashTax": 1537.5089678306863,
        "nopat": 5147.312631433168,
        "capex": 83.56026999079818,
        "depreciation": 62.67020249309863,
        "netCapex": 20.890067497699548,
        "wcChange": 101.02245413982801,
        "reinvestment": 121.91252163752756,
        "fcff": 5025.40010979564,
        "pvFcff": 4351.24834396651,
        "t": 1.284931506849315,
        "i": 1
      },
      {
        "year": 2028,
        "growth": 0.7079607143896283,
        "revenue": 23786.276404678978,
        "margin": 0.4766666666666666,
        "ebit": 11338.125086230311,
        "cashTax": 2607.768769832972,
        "nopat": 8730.35631639734,
        "capex": 142.71765842807386,
        "depreciation": 107.03824382105539,
        "netCapex": 35.67941460701847,
        "wcChange": 172.54238294205413,
        "reinvestment": 208.22179754907262,
        "fcff": 8522.134518848266,
        "pvFcff": 6596.3957297398965,
        "t": 2.284931506849315,
        "i": 2
      },
      {
        "year": 2029,
        "growth": 0.7079607143896283,
        "revenue": 40626.02564080466,
        "margin": 0.47333333333333333,
        "ebit": 19229.65213664754,
        "cashTax": 4422.819991428934,
        "nopat": 14806.832145218605,
        "capex": 243.756153844828,
        "depreciation": 182.81711538362097,
        "netCapex": 60.93903846120702,
        "wcChange": 294.69561163219953,
        "reinvestment": 355.63465009340655,
        "fcff": 14451.197495125198,
        "pvFcff": 9999.47603128414,
        "t": 3.284931506849315,
        "i": 3
      },
      {
        "year": 2030,
        "growth": 0.6111091837625385,
        "revenue": 65452.963009672756,
        "margin": 0.47,
        "ebit": 30762.892614546192,
        "cashTax": 7075.4653013456245,
        "nopat": 23687.42731320057,
        "capex": 392.7177780580366,
        "depreciation": 294.53833354352736,
        "netCapex": 98.17944451450921,
        "wcChange": 434.4714039551917,
        "reinvestment": 532.6508484697009,
        "fcff": 23154.77646473087,
        "pvFcff": 14322.838362092205,
        "t": 4.284931506849315,
        "i": 4
      },
      {
        "year": 2031,
        "growth": 0.5142576531354488,
        "revenue": 99112.6501577884,
        "margin": 0.4666666666666667,
        "ebit": 46252.57007363459,
        "cashTax": 10638.091116935957,
        "nopat": 35614.47895669863,
        "capex": 594.6759009467304,
        "depreciation": 446.00692571004777,
        "netCapex": 148.66897523668263,
        "wcChange": 589.044525092024,
        "reinvestment": 737.7135003287066,
        "fcff": 34876.765456369925,
        "pvFcff": 19285.894625762394,
        "t": 5.284931506849315,
        "i": 5
      },
      {
        "year": 2032,
        "growth": 0.41740612250835896,
        "revenue": 140482.87715167835,
        "margin": 0.4633333333333333,
        "ebit": 65090.3997469443,
        "cashTax": 14970.79194179719,
        "nopat": 50119.60780514711,
        "capex": 842.8972629100701,
        "depreciation": 632.1729471825525,
        "netCapex": 210.7243157275176,
        "wcChange": 723.9789723930741,
        "reinvestment": 934.7032881205917,
        "fcff": 49184.90451702652,
        "pvFcff": 24313.66967445577,
        "t": 6.284931506849315,
        "i": 6
      },
      {
        "year": 2033,
        "growth": 0.3205545918812692,
        "revenue": 185515.3085033411,
        "margin": 0.46,
        "ebit": 85337.04191153691,
        "cashTax": 19627.519639653492,
        "nopat": 65709.52227188343,
        "capex": 1113.0918510200468,
        "depreciation": 834.818888265035,
        "netCapex": 278.2729627550118,
        "wcChange": 788.0675486540983,
        "reinvestment": 1066.3405114091101,
        "fcff": 64643.18176047432,
        "pvFcff": 28566.46455635576,
        "t": 7.284931506849315,
        "i": 7
      },
      {
        "year": 2034,
        "growth": 0.2237030612541795,
        "revenue": 227015.65092505203,
        "margin": 0.45666666666666667,
        "ebit": 103670.4805891071,
        "cashTax": 23844.210535494632,
        "nopat": 79826.27005361248,
        "capex": 1362.0939055503122,
        "depreciation": 1021.5704291627341,
        "netCapex": 340.52347638757817,
        "wcChange": 726.2559923799413,
        "reinvestment": 1066.7794687675196,
        "fcff": 78759.49058484496,
        "pvFcff": 31113.707117732687,
        "t": 8.284931506849315,
        "i": 8
      },
      {
        "year": 2035,
        "growth": 0.12685153062708976,
        "revenue": 255812.93372119995,
        "margin": 0.45333333333333337,
        "ebit": 115968.52995361065,
        "cashTax": 26672.76188933045,
        "nopat": 89295.7680642802,
        "capex": 1534.8776023271998,
        "depreciation": 1151.1582017453998,
        "netCapex": 383.7194005818001,
        "wcChange": 503.95244893258865,
        "reinvestment": 887.6718495143887,
        "fcff": 88408.09621476581,
        "pvFcff": 31221.660000344138,
        "t": 9.284931506849315,
        "i": 9
      },
      {
        "year": 2036,
        "growth": 0.03,
        "revenue": 263487.32173283596,
        "margin": 0.45,
        "ebit": 118569.29477977619,
        "cashTax": 27270.937799348525,
        "nopat": 91298.35698042766,
        "capex": 1580.9239303970157,
        "depreciation": 1185.6929477977617,
        "netCapex": 395.23098259925405,
        "wcChange": 134.30179020363016,
        "reinvestment": 529.5327728028842,
        "fcff": 90768.82420762478,
        "pvFcff": 28656.01210043933,
        "t": 10.284931506849315,
        "i": 10
      }
    ],
    "mainAuthorInflation": [
      {
        "year": 2027,
        "growth": 0.6610458439172362,
        "revenue": 13544.167811301144,
        "margin": 0.48,
        "ebit": 6501.200549424549,
        "cashTax": 1495.2761263676462,
        "nopat": 5005.924423056902,
        "capex": 81.26500686780686,
        "depreciation": 60.94875515085514,
        "netCapex": 20.31625171695172,
        "wcChange": 94.32793669777003,
        "reinvestment": 114.64418841472175,
        "fcff": 4891.28023464218,
        "pvFcff": 4235.120499037917,
        "t": 1.284931506849315,
        "i": 1
      },
      {
        "year": 2028,
        "growth": 0.6610458439172362,
        "revenue": 22497.483652279374,
        "margin": 0.4766666666666666,
        "ebit": 10723.800540919834,
        "cashTax": 2466.474124411562,
        "nopat": 8257.326416508273,
        "capex": 134.98490191367625,
        "depreciation": 101.23867643525718,
        "netCapex": 33.74622547841908,
        "wcChange": 156.68302721711905,
        "reinvestment": 190.42925269553814,
        "fcff": 8066.897163812735,
        "pvFcff": 6244.027935247455,
        "t": 2.284931506849315,
        "i": 2
      },
      {
        "year": 2029,
        "growth": 0.6610458439172362,
        "revenue": 37369.35171921462,
        "margin": 0.47333333333333333,
        "ebit": 17688.159813761584,
        "cashTax": 4068.2767571651643,
        "nopat": 13619.88305659642,
        "capex": 224.21611031528772,
        "depreciation": 168.16208273646578,
        "netCapex": 56.054027578821945,
        "wcChange": 260.2576911713668,
        "reinvestment": 316.31171875018873,
        "fcff": 13303.571337846231,
        "pvFcff": 9205.378500165572,
        "t": 3.284931506849315,
        "i": 3
      },
      {
        "year": 2030,
        "growth": 0.5708964376433453,
        "revenue": 58703.38149275547,
        "margin": 0.47,
        "ebit": 27590.589301595068,
        "cashTax": 6345.835539366866,
        "nopat": 21244.753762228203,
        "capex": 352.22028895653284,
        "depreciation": 264.1652167173996,
        "netCapex": 88.05507223913327,
        "wcChange": 373.34552103696495,
        "reinvestment": 461.4005932760982,
        "fcff": 20783.353168952104,
        "pvFcff": 12855.94825389897,
        "t": 4.284931506849315,
        "i": 4
      },
      {
        "year": 2031,
        "growth": 0.4807470313694544,
        "revenue": 86924.85787674623,
        "margin": 0.4666666666666667,
        "ebit": 40564.93367581491,
        "cashTax": 9329.93474543743,
        "nopat": 31234.99893037748,
        "capex": 521.5491472604774,
        "depreciation": 391.161860445358,
        "netCapex": 130.3872868151194,
        "wcChange": 493.8758367198384,
        "reinvestment": 624.2631235349578,
        "fcff": 30610.73580684252,
        "pvFcff": 16926.89724700355,
        "t": 5.284931506849315,
        "i": 5
      },
      {
        "year": 2032,
        "growth": 0.3905976250955635,
        "revenue": 120877.50092517269,
        "margin": 0.4633333333333333,
        "ebit": 56006.575428663346,
        "cashTax": 12881.51234859257,
        "nopat": 43125.06308007077,
        "capex": 725.2650055510361,
        "depreciation": 543.948754163277,
        "netCapex": 181.31625138775905,
        "wcChange": 594.171253347463,
        "reinvestment": 775.487504735222,
        "fcff": 42349.57557533555,
        "pvFcff": 20934.74820177119,
        "t": 6.284931506849315,
        "i": 6
      },
      {
        "year": 2033,
        "growth": 0.3004482188216726,
        "revenue": 157194.9307737559,
        "margin": 0.46,
        "ebit": 72309.66815592772,
        "cashTax": 16631.223675863377,
        "nopat": 55678.44448006434,
        "capex": 943.1695846425355,
        "depreciation": 707.3771884819016,
        "netCapex": 235.79239616063387,
        "wcChange": 635.5550223502065,
        "reinvestment": 871.3474185108404,
        "fcff": 54807.0970615535,
        "pvFcff": 24219.80095978076,
        "t": 7.284931506849315,
        "i": 7
      },
      {
        "year": 2034,
        "growth": 0.21029881254778174,
        "revenue": 190252.83805400756,
        "margin": 0.45666666666666667,
        "ebit": 86882.12937799678,
        "cashTax": 19982.88975693926,
        "nopat": 66899.23962105752,
        "capex": 1141.5170283240454,
        "depreciation": 856.137771243034,
        "netCapex": 285.3792570810115,
        "wcChange": 578.5133774044039,
        "reinvestment": 863.8926344854153,
        "fcff": 66035.34698657211,
        "pvFcff": 26087.071288820745,
        "t": 8.284931506849315,
        "i": 8
      },
      {
        "year": 2035,
        "growth": 0.12014940627389087,
        "revenue": 213111.60358811927,
        "margin": 0.45333333333333337,
        "ebit": 96610.59362661408,
        "cashTax": 22220.43653412124,
        "nopat": 74390.15709249284,
        "capex": 1278.6696215287157,
        "depreciation": 959.0022161465366,
        "netCapex": 319.667405382179,
        "wcChange": 400.0283968469549,
        "reinvestment": 719.695802229134,
        "fcff": 73670.4612902637,
        "pvFcff": 26017.007411691837,
        "t": 9.284931506849315,
        "i": 9
      },
      {
        "year": 2036,
        "growth": 0.03,
        "revenue": 219504.95169576284,
        "margin": 0.45,
        "ebit": 98777.22826309328,
        "cashTax": 22718.762500511453,
        "nopat": 76058.46576258182,
        "capex": 1317.029710174577,
        "depreciation": 987.7722826309326,
        "netCapex": 329.25742754364444,
        "wcChange": 111.8835918837625,
        "reinvestment": 441.14101942740695,
        "fcff": 75617.32474315442,
        "pvFcff": 23872.634594077506,
        "t": 10.284931506849315,
        "i": 10
      }
    ],
    "mainExplicitConsistent": [
      {
        "year": 2027,
        "growth": 0.6620275690875133,
        "revenue": 13552.172798339583,
        "margin": 0.48,
        "ebit": 6505.042943203,
        "cashTax": 1496.15987693669,
        "nopat": 5008.8830662663095,
        "capex": 81.3130367900375,
        "depreciation": 60.98477759252812,
        "netCapex": 20.328259197509382,
        "wcChange": 94.46802397094271,
        "reinvestment": 114.79628316845209,
        "fcff": 4894.086783097858,
        "pvFcff": 4237.550552178606,
        "t": 1.284931506849315,
        "i": 1
      },
      {
        "year": 2028,
        "growth": 0.6620275690875133,
        "revenue": 22524.08481187826,
        "margin": 0.4766666666666666,
        "ebit": 10736.480426995304,
        "cashTax": 2469.39049820892,
        "nopat": 8267.089928786383,
        "capex": 135.14450887126955,
        "depreciation": 101.35838165345216,
        "netCapex": 33.786127217817395,
        "wcChange": 157.00846023692685,
        "reinvestment": 190.79458745474426,
        "fcff": 8076.295341331639,
        "pvFcff": 6251.302415357565,
        "t": 2.284931506849315,
        "i": 2
      },
      {
        "year": 2029,
        "growth": 0.6620275690875133,
        "revenue": 37435.649925807,
        "margin": 0.47333333333333333,
        "ebit": 17719.54096488198,
        "cashTax": 4075.4944219228555,
        "nopat": 13644.046542959124,
        "capex": 224.61389955484202,
        "depreciation": 168.4604246661315,
        "netCapex": 56.15347488871052,
        "wcChange": 260.95238949375306,
        "reinvestment": 317.10586438246355,
        "fcff": 13326.94067857666,
        "pvFcff": 9221.54886684831,
        "t": 3.284931506849315,
        "i": 3
      },
      {
        "year": 2030,
        "growth": 0.5717379163607256,
        "revenue": 58839.03041199745,
        "margin": 0.47,
        "ebit": 27654.344293638802,
        "cashTax": 6360.499187536925,
        "nopat": 21293.84510610188,
        "capex": 353.0341824719847,
        "depreciation": 264.77563685398854,
        "netCapex": 88.25854561799616,
        "wcChange": 374.5591585083329,
        "reinvestment": 462.8177041263291,
        "fcff": 20831.02740197555,
        "pvFcff": 12885.438080098398,
        "t": 4.284931506849315,
        "i": 4
      },
      {
        "year": 2031,
        "growth": 0.481448263633938,
        "revenue": 87166.97943775811,
        "margin": 0.4666666666666667,
        "ebit": 40677.923737620455,
        "cashTax": 9355.922459652706,
        "nopat": 31322.00127796775,
        "capex": 523.0018766265487,
        "depreciation": 392.2514074699115,
        "netCapex": 130.75046915663717,
        "wcChange": 495.7391079508116,
        "reinvestment": 626.4895771074488,
        "fcff": 30695.5117008603,
        "pvFcff": 16973.77599098791,
        "t": 5.284931506849315,
        "i": 5
      },
      {
        "year": 2032,
        "growth": 0.39115861090715043,
        "revenue": 121263.09403160373,
        "margin": 0.4633333333333333,
        "ebit": 56185.23356797639,
        "cashTax": 12922.603720634572,
        "nopat": 43262.62984734182,
        "capex": 727.5785641896224,
        "depreciation": 545.6839231422167,
        "netCapex": 181.89464104740568,
        "wcChange": 596.6820053922984,
        "reinvestment": 778.5766464397041,
        "fcff": 42484.05320090212,
        "pvFcff": 21001.22478841372,
        "t": 6.284931506849315,
        "i": 6
      },
      {
        "year": 2033,
        "growth": 0.30086895818036274,
        "revenue": 157747.3947986197,
        "margin": 0.46,
        "ebit": 72563.80160736507,
        "cashTax": 16689.674369693967,
        "nopat": 55874.1272376711,
        "capex": 946.4843687917182,
        "depreciation": 709.8632765937886,
        "netCapex": 236.62109219792967,
        "wcChange": 638.4752634227796,
        "reinvestment": 875.0963556207092,
        "fcff": 54999.03088205039,
        "pvFcff": 24304.618422830557,
        "t": 7.284931506849315,
        "i": 7
      },
      {
        "year": 2034,
        "growth": 0.2105793054535752,
        "revenue": 190965.73163242397,
        "margin": 0.45666666666666667,
        "ebit": 87207.68411214028,
        "cashTax": 20057.767345792265,
        "nopat": 67149.91676634802,
        "capex": 1145.7943897945438,
        "depreciation": 859.3457923459077,
        "netCapex": 286.44859744863606,
        "wcChange": 581.3208945915746,
        "reinvestment": 867.7694920402107,
        "fcff": 66282.1472743078,
        "pvFcff": 26184.569022899006,
        "t": 8.284931506849315,
        "i": 8
      },
      {
        "year": 2035,
        "growth": 0.1202896527267876,
        "revenue": 213936.93317320515,
        "margin": 0.45333333333333337,
        "ebit": 96984.74303851968,
        "cashTax": 22306.490898859527,
        "nopat": 74678.25213966015,
        "capex": 1283.621599039231,
        "depreciation": 962.7161992794231,
        "netCapex": 320.9053997598078,
        "wcChange": 401.9960269636708,
        "reinvestment": 722.9014267234786,
        "fcff": 73955.35071293668,
        "pvFcff": 26117.617209586166,
        "t": 9.284931506849315,
        "i": 9
      },
      {
        "year": 2036,
        "growth": 0.03,
        "revenue": 220355.0411684013,
        "margin": 0.45,
        "ebit": 99159.76852578059,
        "cashTax": 22806.746760929535,
        "nopat": 76353.02176485106,
        "capex": 1322.1302470104079,
        "depreciation": 991.5976852578058,
        "netCapex": 330.5325617526021,
        "wcChange": 112.31688991593278,
        "reinvestment": 442.84945166853487,
        "fcff": 75910.17231318253,
        "pvFcff": 23965.08752142968,
        "t": 10.284931506849315,
        "i": 10
      }
    ],
    "constant10": [
      {
        "year": 2027,
        "growth": 0.4447658845310798,
        "revenue": 11780.621022466425,
        "margin": 0.45,
        "ebit": 5301.279460109891,
        "cashTax": 1219.294275825275,
        "nopat": 4081.9851842846165,
        "capex": 70.68372613479855,
        "depreciation": 53.0127946010989,
        "netCapex": 17.670931533699644,
        "wcChange": 63.46586789316244,
        "reinvestment": 81.13679942686208,
        "fcff": 4000.8483848577544,
        "pvFcff": 3464.1390792227535,
        "t": 1.284931506849315,
        "i": 1
      },
      {
        "year": 2028,
        "growth": 0.4447658845310798,
        "revenue": 17020.239351849137,
        "margin": 0.45,
        "ebit": 7659.1077083321115,
        "cashTax": 1761.5947729163856,
        "nopat": 5897.512935415726,
        "capex": 102.12143611109482,
        "depreciation": 76.59107708332111,
        "netCapex": 25.530359027773713,
        "wcChange": 91.69332076419748,
        "reinvestment": 117.2236797919712,
        "fcff": 5780.289255623755,
        "pvFcff": 4474.122683481291,
        "t": 2.284931506849315,
        "i": 2
      },
      {
        "year": 2029,
        "growth": 0.4447658845310798,
        "revenue": 24590.26116210501,
        "margin": 0.45,
        "ebit": 11065.617522947254,
        "cashTax": 2545.0920302778686,
        "nopat": 8520.525492669385,
        "capex": 147.54156697263005,
        "depreciation": 110.65617522947254,
        "netCapex": 36.88539174315751,
        "wcChange": 132.47538167947778,
        "reinvestment": 169.3607734226353,
        "fcff": 8351.16471924675,
        "pvFcff": 5778.5710472494075,
        "t": 3.284931506849315,
        "i": 3
      },
      {
        "year": 2030,
        "growth": 0.4447658845310798,
        "revenue": 35527.1704187189,
        "margin": 0.45,
        "ebit": 15987.226688423507,
        "cashTax": 3677.062138337407,
        "nopat": 12310.1645500861,
        "capex": 213.16302251231343,
        "depreciation": 159.87226688423505,
        "netCapex": 53.29075562807839,
        "wcChange": 191.39591199074314,
        "reinvestment": 244.68666761882153,
        "fcff": 12065.477882467278,
        "pvFcff": 7463.336548949317,
        "t": 4.284931506849315,
        "i": 4
      },
      {
        "year": 2031,
        "growth": 0.4447658845310798,
        "revenue": 51328.44379488683,
        "margin": 0.45,
        "ebit": 23097.799707699072,
        "cashTax": 5312.493932770787,
        "nopat": 17785.305774928285,
        "capex": 307.970662769321,
        "depreciation": 230.9779970769907,
        "netCapex": 76.99266569233029,
        "wcChange": 276.52228408293877,
        "reinvestment": 353.5149497752691,
        "fcff": 17431.790825153017,
        "pvFcff": 9639.302171320796,
        "t": 5.284931506849315,
        "i": 5
      },
      {
        "year": 2032,
        "growth": 0.4447658845310798,
        "revenue": 74157.58450092348,
        "margin": 0.45,
        "ebit": 33370.91302541557,
        "cashTax": 7675.309995845581,
        "nopat": 25695.603029569986,
        "capex": 444.9455070055409,
        "depreciation": 333.70913025415564,
        "netCapex": 111.23637675138525,
        "wcChange": 399.5099623556414,
        "reinvestment": 510.74633910702664,
        "fcff": 25184.85669046296,
        "pvFcff": 12449.679274226282,
        "t": 6.284931506849315,
        "i": 6
      },
      {
        "year": 2033,
        "growth": 0.4447658845310798,
        "revenue": 107140.348166165,
        "margin": 0.45,
        "ebit": 48213.156674774254,
        "cashTax": 11089.02603519808,
        "nopat": 37124.13063957618,
        "capex": 642.84208899699,
        "depreciation": 482.13156674774245,
        "netCapex": 160.71052224924756,
        "wcChange": 577.1983641417268,
        "reinvestment": 737.9088863909743,
        "fcff": 36386.22175318521,
        "pvFcff": 16079.433062306607,
        "t": 7.284931506849315,
        "i": 7
      },
      {
        "year": 2034,
        "growth": 0.4447658845310798,
        "revenue": 154792.71988725723,
        "margin": 0.45,
        "ebit": 69656.72394926575,
        "cashTax": 16021.046508331125,
        "nopat": 53635.677440934625,
        "capex": 928.7563193235434,
        "depreciation": 696.5672394926574,
        "netCapex": 232.18907983088593,
        "wcChange": 833.9165051191142,
        "reinvestment": 1066.10558495,
        "fcff": 52569.57185598463,
        "pvFcff": 20767.456085431317,
        "t": 8.284931506849315,
        "i": 8
      },
      {
        "year": 2035,
        "growth": 0.4447658845310798,
        "revenue": 223639.24086688485,
        "margin": 0.45,
        "ebit": 100637.65839009818,
        "cashTax": 23146.661429722582,
        "nopat": 77490.9969603756,
        "capex": 1341.835445201309,
        "depreciation": 1006.3765839009817,
        "netCapex": 335.4588613003274,
        "wcChange": 1204.8141171434834,
        "reinvestment": 1540.2729784438106,
        "fcff": 75950.72398193179,
        "pvFcff": 26822.29097189636,
        "t": 9.284931506849315,
        "i": 9
      },
      {
        "year": 2036,
        "growth": 0.4447658845310798,
        "revenue": 323106.3456469041,
        "margin": 0.45,
        "ebit": 145397.85554110684,
        "cashTax": 33441.506774454574,
        "nopat": 111956.34876665226,
        "capex": 1938.6380738814246,
        "depreciation": 1453.9785554110683,
        "netCapex": 484.65951847035626,
        "wcChange": 1740.6743336503366,
        "reinvestment": 2225.333852120693,
        "fcff": 109731.01491453157,
        "pvFcff": 34642.437187372576,
        "t": 10.284931506849315,
        "i": 10
      }
    ],
    "long45": [
      {
        "year": 2027,
        "growth": 0.45,
        "revenue": 11823.3,
        "margin": 0.48,
        "ebit": 5675.183999999999,
        "cashTax": 1305.2923199999998,
        "nopat": 4369.89168,
        "capex": 70.93979999999999,
        "depreciation": 53.20484999999999,
        "netCapex": 17.734949999999998,
        "wcChange": 64.21275,
        "reinvestment": 81.9477,
        "fcff": 4287.94398,
        "pvFcff": 3712.721123563413,
        "t": 1.284931506849315,
        "i": 1
      },
      {
        "year": 2028,
        "growth": 0.45,
        "revenue": 17143.785,
        "margin": 0.47812499999999997,
        "ebit": 8196.872203125,
        "cashTax": 1885.28060671875,
        "nopat": 6311.59159640625,
        "capex": 102.86271,
        "depreciation": 77.1470325,
        "netCapex": 25.715677500000012,
        "wcChange": 93.10848750000002,
        "reinvestment": 118.82416500000004,
        "fcff": 6192.76743140625,
        "pvFcff": 4793.393550577422,
        "t": 2.284931506849315,
        "i": 2
      },
      {
        "year": 2029,
        "growth": 0.45,
        "revenue": 24858.48825,
        "margin": 0.47625,
        "ebit": 11838.855029062499,
        "cashTax": 2722.936656684375,
        "nopat": 9115.918372378124,
        "capex": 149.1509295,
        "depreciation": 111.86319712499999,
        "netCapex": 37.287732375000004,
        "wcChange": 135.00730687499998,
        "reinvestment": 172.29503925,
        "fcff": 8943.623333128124,
        "pvFcff": 6188.521552114699,
        "t": 3.284931506849315,
        "i": 3
      },
      {
        "year": 2030,
        "growth": 0.42000000000000004,
        "revenue": 35299.053315,
        "margin": 0.474375,
        "ebit": 16744.988416303124,
        "cashTax": 3851.3473357497187,
        "nopat": 12893.641080553405,
        "capex": 211.79431989,
        "depreciation": 158.84573991749997,
        "netCapex": 52.94857997250003,
        "wcChange": 182.7098886375,
        "reinvestment": 235.65846861000003,
        "fcff": 12657.982611943406,
        "pvFcff": 7829.841899669851,
        "t": 4.284931506849315,
        "i": 4
      },
      {
        "year": 2031,
        "growth": 0.39,
        "revenue": 49065.68410785,
        "margin": 0.4725,
        "ebit": 23183.535740959123,
        "cashTax": 5332.213220420598,
        "nopat": 17851.322520538524,
        "capex": 294.3941046471,
        "depreciation": 220.795578485325,
        "netCapex": 73.598526161775,
        "wcChange": 240.91603887487508,
        "reinvestment": 314.5145650366501,
        "fcff": 17536.807955501874,
        "pvFcff": 9697.373763778007,
        "t": 5.284931506849315,
        "i": 5
      },
      {
        "year": 2032,
        "growth": 0.36,
        "revenue": 66729.330386676,
        "margin": 0.470625,
        "ebit": 31404.491113229393,
        "cashTax": 7223.032956042761,
        "nopat": 24181.458157186633,
        "capex": 400.375982320056,
        "depreciation": 300.281986740042,
        "netCapex": 100.093995580014,
        "wcChange": 309.11380987945495,
        "reinvestment": 409.20780545946894,
        "fcff": 23772.250351727165,
        "pvFcff": 11751.382830686885,
        "t": 6.284931506849315,
        "i": 6
      },
      {
        "year": 2033,
        "growth": 0.33000000000000007,
        "revenue": 88750.00941427908,
        "margin": 0.46875,
        "ebit": 41601.566912943315,
        "cashTax": 9568.360389976962,
        "nopat": 32033.206522966353,
        "capex": 532.5000564856745,
        "depreciation": 399.3750423642558,
        "netCapex": 133.12501412141864,
        "wcChange": 385.36188298305393,
        "reinvestment": 518.4868971044725,
        "fcff": 31514.71962586188,
        "pvFcff": 13926.667850779178,
        "t": 7.284931506849315,
        "i": 7
      },
      {
        "year": 2034,
        "growth": 0.30000000000000004,
        "revenue": 115375.0122385628,
        "margin": 0.466875,
        "ebit": 53865.70883887901,
        "cashTax": 12389.113032942172,
        "nopat": 41476.595805936835,
        "capex": 692.2500734313769,
        "depreciation": 519.1875550735326,
        "netCapex": 173.06251835784428,
        "wcChange": 465.9375494249653,
        "reinvestment": 639.0000677828095,
        "fcff": 40837.59573815403,
        "pvFcff": 16132.773126820934,
        "t": 8.284931506849315,
        "i": 8
      },
      {
        "year": 2035,
        "growth": 0.27,
        "revenue": 146526.26554297475,
        "margin": 0.46499999999999997,
        "ebit": 68134.71347748325,
        "cashTax": 15670.98409982115,
        "nopat": 52463.7293776621,
        "capex": 879.1575932578486,
        "depreciation": 659.3681949433864,
        "netCapex": 219.78939831446223,
        "wcChange": 545.1469328272092,
        "reinvestment": 764.9363311416714,
        "fcff": 51698.793046520426,
        "pvFcff": 18257.628068423757,
        "t": 9.284931506849315,
        "i": 9
      },
      {
        "year": 2036,
        "growth": 0.24000000000000002,
        "revenue": 181692.56927328868,
        "margin": 0.463125,
        "ebit": 84146.37114469182,
        "cashTax": 19353.66536327912,
        "nopat": 64792.7057814127,
        "capex": 1090.1554156397322,
        "depreciation": 817.6165617297991,
        "netCapex": 272.5388539099331,
        "wcChange": 615.4103152804938,
        "reinvestment": 887.9491691904269,
        "fcff": 63904.75661222227,
        "pvFcff": 20174.938859697624,
        "t": 10.284931506849315,
        "i": 10
      },
      {
        "year": 2037,
        "growth": 0.21,
        "revenue": 219848.0088206793,
        "margin": 0.46125,
        "ebit": 101404.89406853833,
        "cashTax": 23323.125635763816,
        "nopat": 78081.76843277451,
        "capex": 1319.0880529240758,
        "depreciation": 989.3160396930567,
        "netCapex": 329.77201323101906,
        "wcChange": 667.7201920793359,
        "reinvestment": 997.492205310355,
        "fcff": 77084.27622746416,
        "pvFcff": 21755.042287542,
        "t": 11.284931506849315,
        "i": 11
      },
      {
        "year": 2038,
        "growth": 0.18000000000000002,
        "revenue": 259420.65040840156,
        "margin": 0.459375,
        "ebit": 119171.36128135947,
        "cashTax": 27409.41309471268,
        "nopat": 91761.94818664678,
        "capex": 1556.5239024504094,
        "depreciation": 1167.392926837807,
        "netCapex": 389.13097561260247,
        "wcChange": 692.5212277851397,
        "reinvestment": 1081.6522033977421,
        "fcff": 90680.29598324905,
        "pvFcff": 22878.215815724587,
        "t": 12.284931506849315,
        "i": 12
      },
      {
        "year": 2039,
        "growth": 0.15000000000000002,
        "revenue": 298333.7479696618,
        "margin": 0.4575,
        "ebit": 136487.68969612027,
        "cashTax": 31392.168630107662,
        "nopat": 105095.52106601262,
        "capex": 1790.0024878179706,
        "depreciation": 1342.5018658634779,
        "netCapex": 447.5006219544928,
        "wcChange": 680.9792073220539,
        "reinvestment": 1128.4798292765468,
        "fcff": 103967.04123673607,
        "pvFcff": 23448.766329726535,
        "t": 13.284931506849315,
        "i": 13
      },
      {
        "year": 2040,
        "growth": 0.12,
        "revenue": 334133.7977260212,
        "margin": 0.455625,
        "ebit": 152239.7115889184,
        "cashTax": 35015.133665451234,
        "nopat": 117224.57792346718,
        "capex": 2004.8027863561272,
        "depreciation": 1503.6020897670953,
        "netCapex": 501.20069658903185,
        "wcChange": 626.50087073629,
        "reinvestment": 1127.7015673253218,
        "fcff": 116096.87635614186,
        "pvFcff": 23407.764518045205,
        "t": 14.284931506849315,
        "i": 14
      },
      {
        "year": 2041,
        "growth": 0.09,
        "revenue": 364205.83952136314,
        "margin": 0.45375,
        "ebit": 165258.39968281853,
        "cashTax": 38009.43192704827,
        "nopat": 127248.96775577027,
        "capex": 2185.235037128179,
        "depreciation": 1638.926277846134,
        "netCapex": 546.308759282045,
        "wcChange": 526.2607314184839,
        "reinvestment": 1072.569490700529,
        "fcff": 126176.39826506974,
        "pvFcff": 22742.207708209415,
        "t": 15.284931506849315,
        "i": 15
      },
      {
        "year": 2042,
        "growth": 0.06,
        "revenue": 386058.18989264494,
        "margin": 0.451875,
        "ebit": 174450.04455773893,
        "cashTax": 40123.510248279956,
        "nopat": 134326.53430945898,
        "capex": 2316.3491393558697,
        "depreciation": 1737.261854516902,
        "netCapex": 579.0872848389677,
        "wcChange": 382.41613149743137,
        "reinvestment": 961.503416336399,
        "fcff": 133365.03089312257,
        "pvFcff": 21488.769927052606,
        "t": 16.284931506849315,
        "i": 16
      },
      {
        "year": 2043,
        "growth": 0.03,
        "revenue": 397639.9355894243,
        "margin": 0.45,
        "ebit": 178937.97101524094,
        "cashTax": 41155.73333350542,
        "nopat": 137782.2376817355,
        "capex": 2385.8396135365456,
        "depreciation": 1789.3797101524092,
        "netCapex": 596.4599033841364,
        "wcChange": 202.68054969363848,
        "reinvestment": 799.1404530777749,
        "fcff": 136983.09722865775,
        "pvFcff": 19731.116387088397,
        "t": 17.284931506849315,
        "i": 17
      }
    ],
    "horizon13": [
      {
        "year": 2027,
        "growth": 0.55,
        "revenue": 12638.7,
        "margin": 0.48,
        "ebit": 6066.576,
        "cashTax": 1395.31248,
        "nopat": 4671.26352,
        "capex": 75.8322,
        "depreciation": 56.87415,
        "netCapex": 18.95805,
        "wcChange": 78.48225000000002,
        "reinvestment": 97.44030000000002,
        "fcff": 4573.82322,
        "pvFcff": 3960.2499854344715,
        "t": 1.284931506849315,
        "i": 1
      },
      {
        "year": 2028,
        "growth": 0.55,
        "revenue": 19589.985,
        "margin": 0.4775,
        "ebit": 9354.2178375,
        "cashTax": 2151.470102625,
        "nopat": 7202.747734875,
        "capex": 117.53991,
        "depreciation": 88.1549325,
        "netCapex": 29.384977500000005,
        "wcChange": 121.64748750000001,
        "reinvestment": 151.032465,
        "fcff": 7051.715269875,
        "pvFcff": 5458.245747079749,
        "t": 2.284931506849315,
        "i": 2
      },
      {
        "year": 2029,
        "growth": 0.55,
        "revenue": 30364.47675,
        "margin": 0.475,
        "ebit": 14423.12645625,
        "cashTax": 3317.3190849375,
        "nopat": 11105.8073713125,
        "capex": 182.18686050000002,
        "depreciation": 136.640145375,
        "netCapex": 45.54671512500002,
        "wcChange": 188.55360562500005,
        "reinvestment": 234.10032075000007,
        "fcff": 10871.7070505625,
        "pvFcff": 7522.655067714213,
        "t": 3.284931506849315,
        "i": 3
      },
      {
        "year": 2030,
        "growth": 0.498,
        "revenue": 45485.9861715,
        "margin": 0.4725,
        "ebit": 21492.128466033748,
        "cashTax": 4943.189547187762,
        "nopat": 16548.938918845986,
        "capex": 272.915917029,
        "depreciation": 204.68693777175,
        "netCapex": 68.22897925725002,
        "wcChange": 264.62641487625,
        "reinvestment": 332.8553941335,
        "fcff": 16216.083524712487,
        "pvFcff": 10030.774580977713,
        "t": 4.284931506849315,
        "i": 4
      },
      {
        "year": 2031,
        "growth": 0.44600000000000006,
        "revenue": 65772.736003989,
        "margin": 0.47,
        "ebit": 30913.18592187483,
        "cashTax": 7110.032762031211,
        "nopat": 23803.15315984362,
        "capex": 394.63641602393403,
        "depreciation": 295.9773120179505,
        "netCapex": 98.65910400598352,
        "wcChange": 355.0181220685576,
        "reinvestment": 453.6772260745411,
        "fcff": 23349.475933769078,
        "pvFcff": 12911.61971395485,
        "t": 5.284931506849315,
        "i": 5
      },
      {
        "year": 2032,
        "growth": 0.394,
        "revenue": 91687.19398956068,
        "margin": 0.46749999999999997,
        "ebit": 42863.763190119615,
        "cashTax": 9858.665533727512,
        "nopat": 33005.0976563921,
        "capex": 550.1231639373641,
        "depreciation": 412.592372953023,
        "netCapex": 137.53079098434108,
        "wcChange": 453.5030147475043,
        "reinvestment": 591.0338057318454,
        "fcff": 32414.063850660255,
        "pvFcff": 16023.307334038844,
        "t": 6.284931506849315,
        "i": 6
      },
      {
        "year": 2033,
        "growth": 0.34199999999999997,
        "revenue": 123044.21433399044,
        "margin": 0.46499999999999997,
        "ebit": 57215.559665305555,
        "cashTax": 13159.578723020279,
        "nopat": 44055.98094228528,
        "capex": 738.2652860039427,
        "depreciation": 553.698964502957,
        "netCapex": 184.56632150098574,
        "wcChange": 548.7478560275209,
        "reinvestment": 733.3141775285067,
        "fcff": 43322.666764756774,
        "pvFcff": 19144.717059378167,
        "t": 7.284931506849315,
        "i": 7
      },
      {
        "year": 2034,
        "growth": 0.29000000000000004,
        "revenue": 158727.03649084768,
        "margin": 0.4625,
        "ebit": 73411.25437701706,
        "cashTax": 16884.588506713924,
        "nopat": 56526.665870303135,
        "capex": 952.362218945086,
        "depreciation": 714.2716642088145,
        "netCapex": 238.09055473627154,
        "wcChange": 624.4493877450017,
        "reinvestment": 862.5399424812732,
        "fcff": 55664.125927821864,
        "pvFcff": 21989.95064876789,
        "t": 8.284931506849315,
        "i": 8
      },
      {
        "year": 2035,
        "growth": 0.23800000000000002,
        "revenue": 196504.07117566944,
        "margin": 0.46,
        "ebit": 90391.87274080794,
        "cashTax": 20790.130730385827,
        "nopat": 69601.74201042211,
        "capex": 1179.0244270540165,
        "depreciation": 884.2683202905124,
        "netCapex": 294.75610676350414,
        "wcChange": 661.0981069843808,
        "reinvestment": 955.854213747885,
        "fcff": 68645.88779667423,
        "pvFcff": 24242.55991219472,
        "t": 9.284931506849315,
        "i": 9
      },
      {
        "year": 2036,
        "growth": 0.186,
        "revenue": 233053.82841434394,
        "margin": 0.4575,
        "ebit": 106622.12649956235,
        "cashTax": 24523.08909489934,
        "nopat": 82099.03740466302,
        "capex": 1398.3229704860637,
        "depreciation": 1048.7422278645477,
        "netCapex": 349.58074262151604,
        "wcChange": 639.6207516768038,
        "reinvestment": 989.2014942983199,
        "fcff": 81109.8359103647,
        "pvFcff": 25606.638177833906,
        "t": 10.284931506849315,
        "i": 10
      },
      {
        "year": 2037,
        "growth": 0.134,
        "revenue": 264283.041421866,
        "margin": 0.455,
        "ebit": 120248.78384694902,
        "cashTax": 27657.220284798277,
        "nopat": 92591.56356215075,
        "capex": 1585.698248531196,
        "depreciation": 1189.2736863983969,
        "netCapex": 396.4245621327991,
        "wcChange": 546.5112276316358,
        "reinvestment": 942.935789764435,
        "fcff": 91648.62777238632,
        "pvFcff": 25865.45363544696,
        "t": 11.284931506849315,
        "i": 11
      },
      {
        "year": 2038,
        "growth": 0.082,
        "revenue": 285954.250818459,
        "margin": 0.4525,
        "ebit": 129394.29849535272,
        "cashTax": 29760.688653931127,
        "nopat": 99633.6098414216,
        "capex": 1715.7255049107541,
        "depreciation": 1286.7941286830655,
        "netCapex": 428.9313762276886,
        "wcChange": 379.2461644403782,
        "reinvestment": 808.1775406680667,
        "fcff": 98825.43230075353,
        "pvFcff": 24933.195726187016,
        "t": 12.284931506849315,
        "i": 12
      },
      {
        "year": 2039,
        "growth": 0.03,
        "revenue": 294532.8783430128,
        "margin": 0.45,
        "ebit": 132539.79525435576,
        "cashTax": 30484.152908501826,
        "nopat": 102055.64234585394,
        "capex": 1767.197270058077,
        "depreciation": 1325.3979525435577,
        "netCapex": 441.7993175145193,
        "wcChange": 150.12598167969148,
        "reinvestment": 591.9252991942108,
        "fcff": 101463.71704665973,
        "pvFcff": 22884.165632405635,
        "t": 13.284931506849315,
        "i": 13
      }
    ],
    "roiic30": [
      {
        "year": 2027,
        "growth": 0.678624964239134,
        "revenue": 13687.507958405899,
        "margin": 0.48,
        "ebit": 6570.003820034831,
        "cashTax": 1511.100878608011,
        "nopat": 5058.90294142682,
        "capex": 82.1250477504354,
        "depreciation": 61.59378581282654,
        "netCapex": 20.53126193760886,
        "wcChange": 96.83638927210323,
        "reinvestment": 117.3676512097121,
        "fcff": 4941.535290217108,
        "pvFcff": 4278.633895497655,
        "t": 1.284931506849315,
        "i": 1
      },
      {
        "year": 2028,
        "growth": 0.678624964239134,
        "revenue": 22976.192557201965,
        "margin": 0.4766666666666666,
        "ebit": 10951.985118932935,
        "cashTax": 2518.956577354575,
        "nopat": 8433.02854157836,
        "capex": 137.8571553432118,
        "depreciation": 103.39286650740883,
        "netCapex": 34.46428883580296,
        "wcChange": 162.55198047893117,
        "reinvestment": 197.01626931473413,
        "fcff": 8236.012272263626,
        "pvFcff": 6374.928260365853,
        "t": 2.284931506849315,
        "i": 2
      },
      {
        "year": 2029,
        "growth": 0.678624964239134,
        "revenue": 38568.410409684606,
        "margin": 0.47333333333333333,
        "ebit": 18255.714260584045,
        "cashTax": 4198.81427993433,
        "nopat": 14056.899980649716,
        "capex": 231.41046245810765,
        "depreciation": 173.5578468435807,
        "netCapex": 57.85261561452694,
        "wcChange": 272.86381241844623,
        "reinvestment": 330.71642803297317,
        "fcff": 13726.183552616743,
        "pvFcff": 9497.804142646146,
        "t": 3.284931506849315,
        "i": 3
      },
      {
        "year": 2030,
        "growth": 0.5859642550621148,
        "revenue": 61168.120284325356,
        "margin": 0.47,
        "ebit": 28749.016533632916,
        "cashTax": 6612.273802735571,
        "nopat": 22136.742730897346,
        "capex": 367.00872170595215,
        "depreciation": 275.2565412794641,
        "netCapex": 91.75218042648805,
        "wcChange": 395.49492280621314,
        "reinvestment": 487.2471032327012,
        "fcff": 21649.495627664644,
        "pvFcff": 13391.717556339914,
        "t": 4.284931506849315,
        "i": 4
      },
      {
        "year": 2031,
        "growth": 0.49330354588509573,
        "revenue": 91342.5709157091,
        "margin": 0.4666666666666667,
        "ebit": 42626.53309399758,
        "cashTax": 9804.102611619444,
        "nopat": 32822.43048237814,
        "capex": 548.0554254942547,
        "depreciation": 411.04156912069095,
        "netCapex": 137.01385637356373,
        "wcChange": 528.0528860492157,
        "reinvestment": 665.0667424227794,
        "fcff": 32157.363739955363,
        "pvFcff": 17782.140069924997,
        "t": 5.284931506849315,
        "i": 5
      },
      {
        "year": 2032,
        "growth": 0.40064283670807654,
        "revenue": 127938.31763958745,
        "margin": 0.4633333333333333,
        "ebit": 59278.08717300885,
        "cashTax": 13633.960049792035,
        "nopat": 45644.127123216815,
        "capex": 767.6299058375247,
        "depreciation": 575.7224293781435,
        "netCapex": 191.9074764593812,
        "wcChange": 640.4255676678711,
        "reinvestment": 832.3330441272523,
        "fcff": 44811.79407908956,
        "pvFcff": 22151.901471752306,
        "t": 6.284931506849315,
        "i": 6
      },
      {
        "year": 2033,
        "growth": 0.30798212753105736,
        "revenue": 167341.03289897178,
        "margin": 0.46,
        "ebit": 76976.87513352702,
        "cashTax": 17704.681280711215,
        "nopat": 59272.193852815806,
        "capex": 1004.0461973938308,
        "depreciation": 753.0346480453729,
        "netCapex": 251.01154934845783,
        "wcChange": 689.5475170392259,
        "reinvestment": 940.5590663876837,
        "fcff": 58331.63478642812,
        "pvFcff": 25777.329213390516,
        "t": 7.284931506849315,
        "i": 7
      },
      {
        "year": 2034,
        "growth": 0.21532141835403826,
        "revenue": 203373.14145160816,
        "margin": 0.45666666666666667,
        "ebit": 92873.7345962344,
        "cashTax": 21360.958957133913,
        "nopat": 71512.77563910048,
        "capex": 1220.238848709649,
        "depreciation": 915.1791365322366,
        "netCapex": 305.0597121774123,
        "wcChange": 630.5618996711366,
        "reinvestment": 935.6216118485489,
        "fcff": 70577.15402725193,
        "pvFcff": 27881.298917765816,
        "t": 8.284931506849315,
        "i": 8
      },
      {
        "year": 2035,
        "growth": 0.12266070917701913,
        "revenue": 228319.03520962063,
        "margin": 0.45333333333333337,
        "ebit": 103504.62929502803,
        "cashTax": 23806.06473785645,
        "nopat": 79698.56455717159,
        "capex": 1369.9142112577238,
        "depreciation": 1027.4356584432928,
        "netCapex": 342.47855281443094,
        "wcChange": 436.55314076521836,
        "reinvestment": 779.0316935796493,
        "fcff": 78919.53286359194,
        "pvFcff": 27870.73727351137,
        "t": 9.284931506849315,
        "i": 9
      },
      {
        "year": 2036,
        "growth": 0.03,
        "revenue": 235168.60626590927,
        "margin": 0.45,
        "ebit": 105825.87281965917,
        "cashTax": 24339.95074852161,
        "nopat": 81485.92207113755,
        "capex": 1411.0116375954556,
        "depreciation": 1058.2587281965916,
        "netCapex": 352.75290939886395,
        "wcChange": 119.86749348505117,
        "reinvestment": 472.6204028839151,
        "fcff": 81013.30166825364,
        "pvFcff": 25576.162004608243,
        "t": 10.284931506849315,
        "i": 10
      }
    ],
    "flat90": [
      {
        "year": 2027,
        "growth": 0.9,
        "revenue": 15492.599999999999,
        "margin": 0.2362198426635586,
        "ebit": 3659.6595344494476,
        "cashTax": 841.721692923373,
        "nopat": 2817.9378415260744,
        "capex": 92.95559999999999,
        "depreciation": 69.71669999999999,
        "netCapex": 23.2389,
        "wcChange": 128.4255,
        "reinvestment": 151.6644,
        "fcff": 2666.2734415260743,
        "pvFcff": 2308.595861728113,
        "t": 1.284931506849315,
        "i": 1
      },
      {
        "year": 2028,
        "growth": 0.9,
        "revenue": 29435.939999999995,
        "margin": 0.2362198426635586,
        "ebit": 6953.3531154539505,
        "cashTax": 1599.2712165544087,
        "nopat": 5354.081898899542,
        "capex": 176.61563999999998,
        "depreciation": 132.46172999999996,
        "netCapex": 44.153910000000025,
        "wcChange": 244.00844999999995,
        "reinvestment": 288.16236,
        "fcff": 5065.919538899541,
        "pvFcff": 3921.178425392773,
        "t": 2.284931506849315,
        "i": 2
      },
      {
        "year": 2029,
        "growth": 0.9,
        "revenue": 55928.285999999986,
        "margin": 0.2362198426635586,
        "ebit": 13211.370919362504,
        "cashTax": 3038.615311453376,
        "nopat": 10172.755607909128,
        "capex": 335.5697159999999,
        "depreciation": 251.67728699999992,
        "netCapex": 83.89242899999999,
        "wcChange": 463.6160549999999,
        "reinvestment": 547.508484,
        "fcff": 9625.247123909128,
        "pvFcff": 6660.169715567374,
        "t": 3.284931506849315,
        "i": 3
      },
      {
        "year": 2030,
        "growth": 0.7757142857142857,
        "revenue": 99312.65642571426,
        "margin": 0.2362198426635586,
        "ebit": 23459.620075382274,
        "cashTax": 5395.712617337923,
        "nopat": 18063.907458044352,
        "capex": 595.8759385542855,
        "depreciation": 446.90695391571415,
        "netCapex": 148.96898463857138,
        "wcChange": 759.2264824499998,
        "reinvestment": 908.1954670885711,
        "fcff": 17155.71199095578,
        "pvFcff": 10612.000085915004,
        "t": 4.284931506849315,
        "i": 4
      },
      {
        "year": 2031,
        "growth": 0.6514285714285715,
        "revenue": 164007.75832589384,
        "margin": 0.2362198426635586,
        "ebit": 38741.88686734559,
        "cashTax": 8910.633979489485,
        "nopat": 29831.252887856102,
        "capex": 984.046549955363,
        "depreciation": 738.0349124665222,
        "netCapex": 246.01163748884085,
        "wcChange": 1132.1642832531427,
        "reinvestment": 1378.1759207419836,
        "fcff": 28453.076967114117,
        "pvFcff": 15733.771093335346,
        "t": 5.284931506849315,
        "i": 5
      },
      {
        "year": 2032,
        "growth": 0.5271428571428571,
        "revenue": 250463.27664340072,
        "margin": 0.2362198426635586,
        "ebit": 59164.395801703475,
        "cashTax": 13607.8110343918,
        "nopat": 45556.58476731167,
        "capex": 1502.7796598604043,
        "depreciation": 1127.0847448953032,
        "netCapex": 375.69491496510113,
        "wcChange": 1512.9715705563706,
        "reinvestment": 1888.6664855214717,
        "fcff": 43667.918281790204,
        "pvFcff": 21586.44712031581,
        "t": 6.284931506849315,
        "i": 6
      },
      {
        "year": 2033,
        "growth": 0.4028571428571428,
        "revenue": 351364.1966625993,
        "margin": 0.2362198426635586,
        "ebit": 82999.19525324687,
        "cashTax": 19089.814908246783,
        "nopat": 63909.380345000085,
        "capex": 2108.185179975596,
        "depreciation": 1581.1388849816967,
        "netCapex": 527.0462949938992,
        "wcChange": 1765.766100335975,
        "reinvestment": 2292.812395329874,
        "fcff": 61616.567949670214,
        "pvFcff": 27228.97382960788,
        "t": 7.284931506849315,
        "i": 7
      },
      {
        "year": 2034,
        "growth": 0.2785714285714286,
        "revenue": 449244.2228757519,
        "margin": 0.2362198426635586,
        "ebit": 106120.39964522277,
        "cashTax": 24407.69191840124,
        "nopat": 81712.70772682154,
        "capex": 2695.4653372545113,
        "depreciation": 2021.5990029408833,
        "netCapex": 673.8663343136279,
        "wcChange": 1712.900458730171,
        "reinvestment": 2386.766793043799,
        "fcff": 79325.94093377773,
        "pvFcff": 31337.48167648819,
        "t": 8.284931506849315,
        "i": 8
      },
      {
        "year": 2035,
        "growth": 0.15428571428571428,
        "revenue": 518556.188690868,
        "margin": 0.2362198426635586,
        "ebit": 122493.26130477144,
        "cashTax": 28173.450100097434,
        "nopat": 94319.81120467401,
        "capex": 3111.3371321452078,
        "depreciation": 2333.5028491089056,
        "netCapex": 777.8342830363022,
        "wcChange": 1212.9594017645313,
        "reinvestment": 1990.7936848008335,
        "fcff": 92329.01751987317,
        "pvFcff": 32606.348474788647,
        "t": 9.284931506849315,
        "i": 9
      },
      {
        "year": 2036,
        "growth": 0.03,
        "revenue": 534112.874351594,
        "margin": 0.2362198426635586,
        "ebit": 126168.0591439146,
        "cashTax": 29018.653603100356,
        "nopat": 97149.40554081424,
        "capex": 3204.6772461095643,
        "depreciation": 2403.5079345821728,
        "netCapex": 801.1693115273915,
        "wcChange": 272.24199906270576,
        "reinvestment": 1073.4113105900974,
        "fcff": 96075.99423022415,
        "pvFcff": 30331.502883913872,
        "t": 10.284931506849315,
        "i": 10
      }
    ],
    "base": [
      {
        "year": 2027,
        "growth": 0.45,
        "revenue": 11823.3,
        "margin": 0.48,
        "ebit": 5675.183999999999,
        "cashTax": 1305.2923199999998,
        "nopat": 4369.89168,
        "capex": 70.93979999999999,
        "depreciation": 53.20484999999999,
        "netCapex": 17.734949999999998,
        "wcChange": 64.21275,
        "reinvestment": 81.9477,
        "fcff": 4287.94398,
        "pvFcff": 3712.721123563413,
        "t": 1.284931506849315,
        "i": 1
      },
      {
        "year": 2028,
        "growth": 0.45,
        "revenue": 17143.785,
        "margin": 0.4766666666666666,
        "ebit": 8171.870849999999,
        "cashTax": 1879.5302955,
        "nopat": 6292.3405545,
        "capex": 102.86271,
        "depreciation": 77.1470325,
        "netCapex": 25.715677500000012,
        "wcChange": 93.10848750000002,
        "reinvestment": 118.82416500000004,
        "fcff": 6173.5163895,
        "pvFcff": 4778.492648656362,
        "t": 2.284931506849315,
        "i": 2
      },
      {
        "year": 2029,
        "growth": 0.45,
        "revenue": 24858.48825,
        "margin": 0.47333333333333333,
        "ebit": 11766.351105,
        "cashTax": 2706.26075415,
        "nopat": 9060.09035085,
        "capex": 149.1509295,
        "depreciation": 111.86319712499999,
        "netCapex": 37.287732375000004,
        "wcChange": 135.00730687499998,
        "reinvestment": 172.29503925,
        "fcff": 8887.795311599999,
        "pvFcff": 6149.891468806184,
        "t": 3.284931506849315,
        "i": 3
      },
      {
        "year": 2030,
        "growth": 0.39,
        "revenue": 34553.2986675,
        "margin": 0.47,
        "ebit": 16240.050373724998,
        "cashTax": 3735.21158595675,
        "nopat": 12504.838787768249,
        "capex": 207.319792005,
        "depreciation": 155.48984400375,
        "netCapex": 51.82994800125002,
        "wcChange": 169.65918230625002,
        "reinvestment": 221.48913030750003,
        "fcff": 12283.349657460749,
        "pvFcff": 7598.105382569749,
        "t": 4.284931506849315,
        "i": 4
      },
      {
        "year": 2031,
        "growth": 0.33000000000000007,
        "revenue": 45955.887227775,
        "margin": 0.4666666666666667,
        "ebit": 21446.080706295,
        "cashTax": 4932.598562447851,
        "nopat": 16513.482143847148,
        "capex": 275.73532336665,
        "depreciation": 206.80149252498748,
        "netCapex": 68.93383084166251,
        "wcChange": 199.5452998048125,
        "reinvestment": 268.479130646475,
        "fcff": 16245.003013200672,
        "pvFcff": 8983.041064966632,
        "t": 5.284931506849315,
        "i": 5
      },
      {
        "year": 2032,
        "growth": 0.27,
        "revenue": 58363.97677927425,
        "margin": 0.4633333333333333,
        "ebit": 27041.9759077304,
        "cashTax": 6219.654458777993,
        "nopat": 20822.321448952407,
        "capex": 350.1838606756455,
        "depreciation": 262.6378955067341,
        "netCapex": 87.54596516891144,
        "wcChange": 217.14156715123693,
        "reinvestment": 304.68753232014836,
        "fcff": 20517.633916632258,
        "pvFcff": 10142.521947515726,
        "t": 6.284931506849315,
        "i": 6
      },
      {
        "year": 2033,
        "growth": 0.21,
        "revenue": 70620.41190292184,
        "margin": 0.46,
        "ebit": 32485.389475344047,
        "cashTax": 7471.639579329131,
        "nopat": 25013.749896014917,
        "capex": 423.72247141753104,
        "depreciation": 317.79185356314827,
        "netCapex": 105.93061785438277,
        "wcChange": 214.4876146638329,
        "reinvestment": 320.41823251821563,
        "fcff": 24693.3316634967,
        "pvFcff": 10912.228707389047,
        "t": 7.284931506849315,
        "i": 7
      },
      {
        "year": 2034,
        "growth": 0.15000000000000002,
        "revenue": 81213.47368836011,
        "margin": 0.45666666666666667,
        "ebit": 37087.48631768445,
        "cashTax": 8530.121853067425,
        "nopat": 28557.36446461703,
        "capex": 487.2808421301607,
        "depreciation": 365.4606315976205,
        "netCapex": 121.82021053254022,
        "wcChange": 185.37858124516978,
        "reinvestment": 307.19879177770997,
        "fcff": 28250.165672839317,
        "pvFcff": 11160.145580490598,
        "t": 8.284931506849315,
        "i": 8
      },
      {
        "year": 2035,
        "growth": 0.09,
        "revenue": 88522.68632031252,
        "margin": 0.45333333333333337,
        "ebit": 40130.284465208344,
        "cashTax": 9229.96542699792,
        "nopat": 30900.319038210422,
        "capex": 531.1361179218752,
        "depreciation": 398.35208844140635,
        "netCapex": 132.78402948046886,
        "wcChange": 127.91122105916719,
        "reinvestment": 260.69525053963605,
        "fcff": 30639.623787670786,
        "pvFcff": 10820.501259446193,
        "t": 9.284931506849315,
        "i": 9
      },
      {
        "year": 2036,
        "growth": 0.03,
        "revenue": 91178.3669099219,
        "margin": 0.45,
        "ebit": 41030.26510946485,
        "cashTax": 9436.960975176917,
        "nopat": 31593.304134287937,
        "capex": 547.0702014595314,
        "depreciation": 410.3026510946485,
        "netCapex": 136.76755036488288,
        "wcChange": 46.47441031816401,
        "reinvestment": 183.2419606830469,
        "fcff": 31410.06217360489,
        "pvFcff": 9916.25846847495,
        "t": 10.284931506849315,
        "i": 10
      }
    ]
  },
  "terminal": {
    "main": {
      "terminalYear": 2037,
      "nextEbit": 122126.37362316948,
      "nextNopat": 94037.3076898405,
      "terminalReinvestment": 23509.326922460124,
      "terminalFcf": 70527.98076738037,
      "terminalValue": 795793.3424433053,
      "pvTerminal": 251234.53839549466,
      "terminalReinvestmentRate": 0.25
    },
    "mainAuthorInflation": {
      "terminalYear": 2037,
      "nextEbit": 101740.54511098607,
      "nextNopat": 78340.21973545928,
      "terminalReinvestment": 0,
      "terminalFcf": 78340.21973545928,
      "terminalValue": 883941.7296894735,
      "pvTerminal": 279063.2700510075,
      "terminalReinvestmentRate": 0
    },
    "mainExplicitConsistent": {
      "terminalYear": 2037,
      "nextEbit": 102134.56158155401,
      "nextNopat": 78643.61241779658,
      "terminalReinvestment": 456.1349352185909,
      "terminalFcf": 78187.47748257799,
      "terminalValue": 882218.2822487531,
      "pvTerminal": 278519.1721060701,
      "terminalReinvestmentRate": 0.005800025217500948
    },
    "constant10": {
      "terminalYear": 2037,
      "nextEbit": 149759.79120734005,
      "nextNopat": 115315.03922965184,
      "terminalReinvestment": 28828.75980741296,
      "terminalFcf": 86486.27942223888,
      "terminalValue": 975856.73980817,
      "pvTerminal": 308081.1367598297,
      "terminalReinvestmentRate": 0.25
    },
    "long45": {
      "terminalYear": 2044,
      "nextEbit": 184306.11014569819,
      "nextNopat": 141915.7048121876,
      "terminalReinvestment": 35478.9262030469,
      "terminalFcf": 106436.77860914072,
      "terminalValue": 1200965.6151596678,
      "pvTerminal": 172987.71022859585,
      "terminalReinvestmentRate": 0.25
    },
    "horizon13": {
      "terminalYear": 2040,
      "nextEbit": 136515.98911198645,
      "nextNopat": 105117.31161622956,
      "terminalReinvestment": 26279.32790405739,
      "terminalFcf": 78837.98371217216,
      "terminalValue": 889558.1850943534,
      "pvTerminal": 200631.29402207816,
      "terminalReinvestmentRate": 0.25
    },
    "roiic30": {
      "terminalYear": 2037,
      "nextEbit": 109000.64900424895,
      "nextNopat": 83930.49973327169,
      "terminalReinvestment": 8393.049973327168,
      "terminalFcf": 75537.44975994452,
      "terminalValue": 852317.0374375975,
      "pvTerminal": 269079.2521709312,
      "terminalReinvestmentRate": 0.09999999999999999
    },
    "flat90": {
      "terminalYear": 2037,
      "nextEbit": 129953.10091823204,
      "nextNopat": 100063.88770703868,
      "terminalReinvestment": 25015.97192675967,
      "terminalFcf": 75047.91578027901,
      "terminalValue": 846793.4441391806,
      "pvTerminal": 267335.43585757585,
      "terminalReinvestmentRate": 0.25
    }
  },
  "frontiers": {
    "growthMargin": [
      {
        "id": "gm-30",
        "inputIds": [
          "assumptions.marginTerminal"
        ],
        "inputValue": 0.3,
        "marginTerminal": 0.3,
        "outputIds": [
          "main.growth",
          "main.revenue"
        ],
        "growthHigh": 0.8044666453861282,
        "revenue2036": 378772.7203292773,
        "hasAnnualRows": false
      },
      {
        "id": "gm-35",
        "inputIds": [
          "assumptions.marginTerminal"
        ],
        "inputValue": 0.35,
        "marginTerminal": 0.35,
        "outputIds": [
          "main.growth",
          "main.revenue"
        ],
        "growthHigh": 0.767763361109246,
        "revenue2036": 330581.98285466654,
        "hasAnnualRows": false
      },
      {
        "id": "gm-40",
        "inputIds": [
          "assumptions.marginTerminal"
        ],
        "inputValue": 0.4,
        "marginTerminal": 0.4,
        "outputIds": [
          "main.growth",
          "main.revenue"
        ],
        "growthHigh": 0.7359668660865282,
        "revenue2036": 293257.200964099,
        "hasAnnualRows": false
      },
      {
        "id": "gm-45",
        "inputIds": [
          "assumptions.marginTerminal"
        ],
        "inputValue": 0.45,
        "marginTerminal": 0.45,
        "outputIds": [
          "main.growth",
          "main.revenue"
        ],
        "growthHigh": 0.7079607143896283,
        "revenue2036": 263487.32173283596,
        "hasAnnualRows": false
      },
      {
        "id": "gm-50",
        "inputIds": [
          "assumptions.marginTerminal"
        ],
        "inputValue": 0.5,
        "marginTerminal": 0.5,
        "outputIds": [
          "main.growth",
          "main.revenue"
        ],
        "growthHigh": 0.6829673972606543,
        "revenue2036": 239184.95665609566,
        "hasAnnualRows": false
      },
      {
        "id": "gm-55",
        "inputIds": [
          "assumptions.marginTerminal"
        ],
        "inputValue": 0.55,
        "marginTerminal": 0.55,
        "outputIds": [
          "main.growth",
          "main.revenue"
        ],
        "growthHigh": 0.6604241932291188,
        "revenue2036": 218968.1376907328,
        "hasAnnualRows": false
      },
      {
        "id": "gm-60",
        "inputIds": [
          "assumptions.marginTerminal"
        ],
        "inputValue": 0.6,
        "marginTerminal": 0.6,
        "outputIds": [
          "main.growth",
          "main.revenue"
        ],
        "growthHigh": 0.6399110141865094,
        "revenue2036": 201885.15932715734,
        "hasAnnualRows": false
      }
    ],
    "marginGrowth": [
      {
        "id": "mg-30",
        "inputIds": [
          "main.growth"
        ],
        "inputValue": 0.3,
        "growthHigh": 0.3,
        "marginFlat": null,
        "revenue2036": null,
        "hasAnnualRows": false
      },
      {
        "id": "mg-45",
        "inputIds": [
          "main.growth"
        ],
        "inputValue": 0.45,
        "growthHigh": 0.45,
        "marginFlat": null,
        "revenue2036": null,
        "hasAnnualRows": false
      },
      {
        "id": "mg-60",
        "inputIds": [
          "main.growth"
        ],
        "inputValue": 0.6,
        "growthHigh": 0.6,
        "marginFlat": 0.6723913779263967,
        "revenue2036": 171952.31385350853,
        "hasAnnualRows": false
      },
      {
        "id": "mg-75",
        "inputIds": [
          "main.growth"
        ],
        "inputValue": 0.75,
        "growthHigh": 0.75,
        "marginFlat": 0.39209464825835305,
        "revenue2036": 309249.4179855146,
        "hasAnnualRows": false
      },
      {
        "id": "mg-90",
        "inputIds": [
          "main.growth"
        ],
        "inputValue": 0.9,
        "growthHigh": 0.9,
        "marginFlat": 0.2362198426635586,
        "revenue2036": 534112.874351594,
        "hasAnnualRows": true
      }
    ],
    "growthHorizon": [
      {
        "id": "gh-30",
        "inputIds": [
          "main.growth"
        ],
        "inputValue": 0.3,
        "growthHigh": 0.3,
        "horizon": 30,
        "value": 442402.312891098,
        "deviation": -0.01614455662298133,
        "hasAnnualRows": false
      },
      {
        "id": "gh-40",
        "inputIds": [
          "main.growth"
        ],
        "inputValue": 0.4,
        "growthHigh": 0.4,
        "horizon": 20,
        "value": 449512.7419834923,
        "deviation": -0.0003317225498907131,
        "hasAnnualRows": false
      },
      {
        "id": "gh-50",
        "inputIds": [
          "main.growth"
        ],
        "inputValue": 0.5,
        "growthHigh": 0.5,
        "horizon": 15,
        "value": 447660.5728085912,
        "deviation": -0.004450748765809553,
        "hasAnnualRows": false
      },
      {
        "id": "gh-60",
        "inputIds": [
          "main.growth"
        ],
        "inputValue": 0.6,
        "growthHigh": 0.6,
        "horizon": 12,
        "value": 442945.3264594317,
        "deviation": -0.01493695250459102,
        "hasAnnualRows": false
      },
      {
        "id": "gh-80",
        "inputIds": [
          "main.growth"
        ],
        "inputValue": 0.8,
        "growthHigh": 0.8,
        "horizon": 9,
        "value": 480786.01214816875,
        "deviation": 0.06921668664048128,
        "hasAnnualRows": false
      },
      {
        "id": "gh-100",
        "inputIds": [
          "main.growth"
        ],
        "inputValue": 1,
        "growthHigh": 1,
        "horizon": 7,
        "value": 464170.5664929802,
        "deviation": 0.032265711983130524,
        "hasAnnualRows": false
      }
    ],
    "growthRoiic": [
      {
        "id": "gr-13",
        "inputIds": [
          "assumptions.terminalRoiic"
        ],
        "inputValue": 0.13,
        "roiic": 0.13,
        "growthHigh": 0.7039740324034938,
        "hasAnnualRows": false,
        "terminalReinvestmentRate": 0.23
      },
      {
        "id": "gr-15",
        "inputIds": [
          "assumptions.terminalRoiic"
        ],
        "inputValue": 0.15,
        "roiic": 0.15,
        "growthHigh": 0.6977413964705192,
        "hasAnnualRows": false,
        "terminalReinvestmentRate": 0.2
      },
      {
        "id": "gr-20",
        "inputIds": [
          "assumptions.terminalRoiic"
        ],
        "inputValue": 0.2,
        "roiic": 0.2,
        "growthHigh": 0.6879751392625622,
        "hasAnnualRows": false,
        "terminalReinvestmentRate": 0.15
      },
      {
        "id": "gr-30",
        "inputIds": [
          "assumptions.terminalRoiic"
        ],
        "inputValue": 0.3,
        "roiic": 0.3,
        "growthHigh": 0.678624964239134,
        "hasAnnualRows": true,
        "terminalReinvestmentRate": 0.1
      },
      {
        "id": "gr-50",
        "inputIds": [
          "assumptions.terminalRoiic"
        ],
        "inputValue": 0.5,
        "roiic": 0.5,
        "growthHigh": 0.6714223209201009,
        "hasAnnualRows": false,
        "terminalReinvestmentRate": 0.06
      }
    ],
    "growthWacc": [
      {
        "id": "gw-90",
        "inputIds": [
          "assumptions.wacc"
        ],
        "inputValue": 0.09,
        "wacc": 0.09,
        "growthHigh": 0.5809397076882306,
        "hasAnnualRows": false
      },
      {
        "id": "gw-100",
        "inputIds": [
          "assumptions.wacc"
        ],
        "inputValue": 0.1,
        "wacc": 0.1,
        "growthHigh": 0.6286127498242422,
        "hasAnnualRows": false
      },
      {
        "id": "gw-119",
        "inputIds": [
          "assumptions.wacc"
        ],
        "inputValue": 0.118626,
        "wacc": 0.118626,
        "growthHigh": 0.7079607143896283,
        "hasAnnualRows": true
      },
      {
        "id": "gw-130",
        "inputIds": [
          "assumptions.wacc"
        ],
        "inputValue": 0.13,
        "wacc": 0.13,
        "growthHigh": 0.7521304065085133,
        "hasAnnualRows": false
      },
      {
        "id": "gw-140",
        "inputIds": [
          "assumptions.wacc"
        ],
        "inputValue": 0.14,
        "wacc": 0.14,
        "growthHigh": 0.7889883873940562,
        "hasAnnualRows": false
      }
    ],
    "growthTax": [
      {
        "id": "gt-10",
        "inputIds": [
          "assumptions.tax"
        ],
        "inputValue": 0.1,
        "tax": 0.1,
        "growthHigh": 0.6642481721428339,
        "hasAnnualRows": false
      },
      {
        "id": "gt-23",
        "inputIds": [
          "assumptions.tax"
        ],
        "inputValue": 0.23,
        "tax": 0.23,
        "growthHigh": 0.7079607143896283,
        "hasAnnualRows": true
      },
      {
        "id": "gt-35",
        "inputIds": [
          "assumptions.tax"
        ],
        "inputValue": 0.35,
        "tax": 0.35,
        "growthHigh": 0.7563391181975021,
        "hasAnnualRows": false
      }
    ]
  },
  "sensitivity": [
    {
      "id": "sens-WACC",
      "label": "WACC",
      "levels": [
        {
          "id": "sens-WACC-0.1",
          "inputValue": 0.1,
          "value": 224920.24459676206,
          "isBase": false
        },
        {
          "id": "sens-WACC-0.118626",
          "inputValue": 0.118626,
          "value": 171112.26495734372,
          "isBase": true
        },
        {
          "id": "sens-WACC-0.14",
          "inputValue": 0.14,
          "value": 132059.31007279822,
          "isBase": false
        }
      ]
    },
    {
      "id": "sens-现金税率",
      "label": "现金税率",
      "levels": [
        {
          "id": "sens-现金税率-0.15",
          "inputValue": 0.15,
          "value": 189007.67967287585,
          "isBase": false
        },
        {
          "id": "sens-现金税率-0.23",
          "inputValue": 0.23,
          "value": 171112.26495734372,
          "isBase": true
        },
        {
          "id": "sens-现金税率-0.28",
          "inputValue": 0.28,
          "value": 159927.63076013612,
          "isBase": false
        }
      ]
    },
    {
      "id": "sens-长期增长",
      "label": "长期增长",
      "levels": [
        {
          "id": "sens-长期增长-0.02",
          "inputValue": 0.02,
          "value": 166146.49612338332,
          "isBase": false
        },
        {
          "id": "sens-长期增长-0.03",
          "inputValue": 0.03,
          "value": 171112.26495734372,
          "isBase": true
        },
        {
          "id": "sens-长期增长-0.04",
          "inputValue": 0.04,
          "value": 176290.18698923246,
          "isBase": false
        }
      ]
    },
    {
      "id": "sens-终值 ROIIC",
      "label": "终值 ROIIC",
      "levels": [
        {
          "id": "sens-终值 ROIIC-0.1",
          "inputValue": 0.1,
          "value": 165316.37447031273,
          "isBase": false
        },
        {
          "id": "sens-终值 ROIIC-0.12",
          "inputValue": 0.12,
          "value": 171112.26495734372,
          "isBase": true
        },
        {
          "id": "sens-终值 ROIIC-0.16",
          "inputValue": 0.16,
          "value": 178357.12806613246,
          "isBase": false
        }
      ]
    },
    {
      "id": "sens-净经营营运资金/收入",
      "label": "净经营营运资金/收入",
      "levels": [
        {
          "id": "sens-净经营营运资金/收入-0",
          "inputValue": 0,
          "value": 171883.84153915418,
          "isBase": false
        },
        {
          "id": "sens-净经营营运资金/收入-0.0175",
          "inputValue": 0.0175,
          "value": 171112.26495734372,
          "isBase": true
        },
        {
          "id": "sens-净经营营运资金/收入-0.035",
          "inputValue": 0.035,
          "value": 170340.68837553327,
          "isBase": false
        }
      ]
    }
  ],
  "experiments": [
    {
      "id": "exp-04------B15",
      "label": "现金税率 23% → 25%",
      "cell": "04_经营假设!B15",
      "before": {
        "operatingValue": 449661.9049376672,
        "perShare": 177.63999998468415,
        "baseOpValue": 171112.26495734375,
        "basePerShare": 69.72402409268307,
        "revenue2036": 263487.3217328358
      },
      "after": {
        "operatingValue": 437902.229640725,
        "perShare": 173.08405499788674,
        "baseOpValue": 166638.4112784607,
        "basePerShare": 67.99075929367349,
        "revenue2036": 263487.3217328358
      }
    },
    {
      "id": "exp-05---DCF-B6",
      "label": "等值增速 70.80% → 60.00%",
      "cell": "05_反向DCF!B6",
      "before": {
        "operatingValue": 449661.9049376672,
        "perShare": 177.63999998468415,
        "baseOpValue": 171112.26495734375,
        "basePerShare": 69.72402409268307,
        "revenue2036": 263487.3217328358
      },
      "after": {
        "operatingValue": 303648.61432224547,
        "perShare": 121.07138711166563,
        "baseOpValue": 171112.26495734375,
        "basePerShare": 69.72402409268307,
        "revenue2036": 171952.31385350853
      }
    },
    {
      "id": "exp-03----------B5",
      "label": "收盘价 177.64 → 200.00",
      "cell": "03_权益到企业价值桥!B5",
      "before": {
        "operatingValue": 449661.9049376672,
        "perShare": 177.63999998468415,
        "baseOpValue": 171112.26495734375,
        "basePerShare": 69.72402409268307,
        "revenue2036": 263487.3217328358
      },
      "after": {
        "operatingValue": 449661.9049376672,
        "perShare": 177.49696397664692,
        "baseOpValue": 171112.26495734375,
        "basePerShare": 69.66788219856367,
        "revenue2036": 263487.3217328358
      }
    }
  ],
  "sbc": {
    "samePath": {
      "question": "同一经营路径下，两种口径的每股价值差多少",
      "scopeA": {
        "scenarioId": "main",
        "growthDisplay": "70.80%",
        "resultIds": [
          "main.perShare"
        ],
        "operatingValue": 449661.9049376675,
        "equity": 458519.3029772,
        "shares": 2581.171487149291,
        "perShare": 177.63999998468427
      },
      "scopeB": {
        "scenarioId": "altB",
        "growthDisplay": "70.80%",
        "resultIds": [
          "alt.perShare"
        ],
        "operatingValue": 584852.2380961087,
        "equity": 593709.6360961087,
        "shares": 3586.0688288137217,
        "perShare": 165.56002253099783
      }
    },
    "samePrice": {
      "question": "同一价格下，两种口径的增长要求差多少",
      "scopeA": {
        "scenarioId": "main",
        "growthDisplay": "70.80%",
        "resultIds": [
          "main.growth"
        ],
        "perShare": 177.63999998468427
      },
      "scopeB": {
        "scenarioId": "altB",
        "growthDisplay": "73.60%",
        "resultIds": [
          "alt.isoGrowth"
        ],
        "perShare": null
      }
    }
  },
  "evidence": [
    {
      "id": "e-g-cagr",
      "theme": "growth",
      "title": "过去三年已经很快，但等值要求更高",
      "metricIds": [],
      "period": "FY2023–FY2025",
      "claim": "Palantir FY2023–FY2025 收入复合增速为 41.8%（2,225 → 4,475 百万美元）；等值条件要求 2027–2029 年维持约 70%。",
      "counterpoint": "历史复合增速成立的前提是收入基数从 22 亿美元起步；等值条件的基数已是百亿美元量级。",
      "relatedParameterIds": [
        "main.growth"
      ],
      "facts": [
        {
          "label": "FY2023 收入",
          "value": "2,225.0",
          "unit": "百万美元",
          "sourceId": "10K-FY2025"
        },
        {
          "label": "FY2025 收入",
          "value": "4,475.4",
          "unit": "百万美元",
          "sourceId": "10K-FY2025"
        },
        {
          "label": "两年复合增速",
          "value": "41.8%",
          "unit": "ratio",
          "sourceId": "RESEARCH"
        }
      ],
      "sourceIds": [
        "10K-FY2025"
      ]
    },
    {
      "id": "e-g-current",
      "theme": "growth",
      "title": "2026 年的实际增速高于等值要求",
      "metricIds": [],
      "period": "2026H1 / FY2026 指引",
      "claim": "2026Q2 收入同比 +93%、H1 同比 +89%；FY2026 收入指引中值 8,154 百万美元，隐含同比 +82.1%。等值要求 70.80% 相对 2026 年是降档。",
      "counterpoint": "这条路径要求2027–2029年保持高增，随后逐年放缓到2036年；前期的增长会不断抬高后续经营的收入基数。",
      "relatedParameterIds": [
        "main.growth",
        "start.revenue"
      ],
      "facts": [
        {
          "label": "2026Q2 收入同比",
          "value": "+93%",
          "unit": "ratio",
          "sourceId": "PR-2026Q2"
        },
        {
          "label": "2026H1 收入同比",
          "value": "+89%",
          "unit": "ratio",
          "sourceId": "10Q-2026Q2"
        },
        {
          "label": "FY2026 收入指引隐含同比",
          "value": "+82.1%",
          "unit": "ratio",
          "sourceId": "PR-2026Q2"
        }
      ],
      "sourceIds": [
        "PR-2026Q2",
        "10Q-2026Q2"
      ]
    },
    {
      "id": "e-g-runway",
      "theme": "growth",
      "title": "2027 年的起点已经很高",
      "metricIds": [],
      "period": "2026Q4 隐含 → 2027E",
      "claim": "主路径要求 2027 年收入达到 13,926.7 百万美元，即在 2026Q4 隐含季度收入 2,424.0 的年化运行率（9,695.8）之上再增长 43.6%。",
      "counterpoint": "季度环比本身波动大；2026Q3 指引隐含 +11.7%、Q4 隐含 +12.1%，环比折算年化约 40%–50%，与 43.6% 同量级。",
      "relatedParameterIds": [
        "main.growth"
      ],
      "facts": [
        {
          "label": "2026Q4 隐含收入（研究推导）",
          "value": "2,424.0",
          "unit": "百万美元",
          "sourceId": "RESEARCH"
        },
        {
          "label": "2026E 年化运行率",
          "value": "9,695.8",
          "unit": "百万美元",
          "sourceId": "RESEARCH"
        },
        {
          "label": "主路径 2027E 收入",
          "value": "13,926.7",
          "unit": "百万美元",
          "sourceId": "MODEL"
        }
      ],
      "sourceIds": [
        "PR-2026Q2"
      ]
    },
    {
      "id": "e-g-mix",
      "theme": "growth",
      "title": "增长主要集中在少数细分",
      "metricIds": [],
      "period": "2026Q2",
      "claim": "美国商业是唯一三位数增长的细分（Q2 同比 +149%），政府分部 Q2 同比 +79%；美国占 H1 收入 80%。",
      "counterpoint": "公司口径下不进一步拆解未披露细项，因此无法把 70.80% 的要求分配到具体分部验证。",
      "relatedParameterIds": [
        "main.growth"
      ],
      "facts": [
        {
          "label": "美国商业收入（2026Q2）",
          "value": "764",
          "unit": "百万美元",
          "sourceId": "PR-2026Q2"
        },
        {
          "label": "美国商业 Q2 同比",
          "value": "+149%",
          "unit": "ratio",
          "sourceId": "PR-2026Q2"
        },
        {
          "label": "政府分部 Q2 同比",
          "value": "+79%",
          "unit": "ratio",
          "sourceId": "PR-2026Q2"
        }
      ],
      "sourceIds": [
        "PR-2026Q2"
      ]
    },
    {
      "id": "e-g-peers",
      "theme": "growth",
      "title": "同业当前增速在一个完全不同的量级",
      "metricIds": [],
      "period": "FY2026 / FY2025",
      "claim": "Microsoft FY2026 收入 +17.8%、Oracle +17.4%、ServiceNow FY2025 +20.9%。等值要求 70.80% 是这些公司的 3–4 倍。",
      "counterpoint": "规模不同不构成数学约束；这只是说明等值条件需要 Palantir 在多个互不相关的行业同时成为默认选择。",
      "relatedParameterIds": [
        "main.growth"
      ],
      "facts": [
        {
          "label": "Microsoft FY2026 收入增速",
          "value": "+17.8%",
          "unit": "ratio",
          "sourceId": "SA-MSFT"
        },
        {
          "label": "Oracle FY2026 收入增速",
          "value": "+17.4%",
          "unit": "ratio",
          "sourceId": "SA-ORCL"
        },
        {
          "label": "ServiceNow FY2025 收入增速",
          "value": "+20.9%",
          "unit": "ratio",
          "sourceId": "SA-NOW"
        }
      ],
      "sourceIds": [
        "SA-MSFT",
        "SA-ORCL",
        "SA-NOW"
      ]
    },
    {
      "id": "e-c-tcv",
      "theme": "contract",
      "title": "新签订单的量级低于已确认收入",
      "metricIds": [],
      "period": "2026Q2",
      "claim": "总合同价值 TCV 3,373 百万美元、同比 +49%，明显低于总收入同比 +93%。",
      "counterpoint": "这说明当前收入增长有相当部分来自存量合同更快确认，而不是同水平的新签加速；TCV 是同期新签，收入含存量确认。",
      "relatedParameterIds": [
        "main.growth"
      ],
      "facts": [
        {
          "label": "总 TCV",
          "value": "3,373",
          "unit": "百万美元",
          "sourceId": "PR-2026Q2"
        },
        {
          "label": "总 TCV 同比",
          "value": "+49%",
          "unit": "ratio",
          "sourceId": "PR-2026Q2"
        },
        {
          "label": "总收入同比（配对口径）",
          "value": "+93%",
          "unit": "ratio",
          "sourceId": "PR-2026Q2"
        }
      ],
      "sourceIds": [
        "PR-2026Q2"
      ]
    },
    {
      "id": "e-c-us-tcv",
      "theme": "contract",
      "title": "美国商业新签与收入增速基本同步",
      "metricIds": [],
      "period": "2026Q2",
      "claim": "美国商业 TCV 2,132 百万美元、同比 +153%，与美国商业收入同比 +149% 基本同步。",
      "counterpoint": "同步成立于该分部本身；这不支持把 +149% 外推到政府与国际分部。",
      "relatedParameterIds": [
        "main.growth"
      ],
      "facts": [
        {
          "label": "美国商业 TCV",
          "value": "2,132",
          "unit": "百万美元",
          "sourceId": "PR-2026Q2"
        },
        {
          "label": "美国商业 TCV 同比",
          "value": "+153%",
          "unit": "ratio",
          "sourceId": "PR-2026Q2"
        },
        {
          "label": "美国商业收入同比（配对口径）",
          "value": "+149%",
          "unit": "ratio",
          "sourceId": "PR-2026Q2"
        }
      ],
      "sourceIds": [
        "PR-2026Q2"
      ]
    },
    {
      "id": "e-c-rdv",
      "theme": "contract",
      "title": "最快分部的手持订单增速也在回落",
      "metricIds": [],
      "period": "2026Q2",
      "claim": "美国商业剩余可签合同价值 RDV 6,238 百万美元、同比 +124%，低于美国商业收入同比 +149%。",
      "counterpoint": "口径不能跨范围配对：RDV 只覆盖美国商业，不能拿它与全公司收入增速比较后声称\"更低\"。",
      "relatedParameterIds": [
        "main.growth"
      ],
      "facts": [
        {
          "label": "美国商业 RDV",
          "value": "6,238",
          "unit": "百万美元",
          "sourceId": "PR-2026Q2"
        },
        {
          "label": "美国商业 RDV 同比",
          "value": "+124%",
          "unit": "ratio",
          "sourceId": "PR-2026Q2"
        },
        {
          "label": "美国商业收入同比（配对口径）",
          "value": "+149%",
          "unit": "ratio",
          "sourceId": "PR-2026Q2"
        }
      ],
      "sourceIds": [
        "PR-2026Q2"
      ]
    },
    {
      "id": "e-c-rpo",
      "theme": "contract",
      "title": "手持订单对十年要求几乎没有约束力",
      "metricIds": [],
      "period": "2026Q2",
      "claim": "剩余履约义务 RPO 4,900 百万美元，约为 FY2026E 收入的 60%，仅 43% 在未来 12 个月确认。",
      "counterpoint": "RPO 覆盖不到等值路径的十年跨度，不能用来支持或否定等值条件，只能作为近期收入的参考。",
      "relatedParameterIds": [
        "assumptions.horizon"
      ],
      "facts": [
        {
          "label": "RPO",
          "value": "4,900",
          "unit": "百万美元",
          "sourceId": "PR-2026Q2"
        },
        {
          "label": "约 FY2026E 收入比重",
          "value": "60%",
          "unit": "ratio",
          "sourceId": "RESEARCH"
        },
        {
          "label": "≥100 万美元交易数",
          "value": "220",
          "unit": "count",
          "sourceId": "PR-2026Q2"
        }
      ],
      "sourceIds": [
        "PR-2026Q2"
      ]
    },
    {
      "id": "e-m-level",
      "theme": "margin",
      "title": "利润率的含义是\"维持高位\"，不是\"继续上行\"",
      "metricIds": [
        "ltm.ebitMargin"
      ],
      "period": "LTM 至 2026-06-30",
      "claim": "Palantir LTM GAAP 经营利润率 42.8%（已扣 SBC）；等值条件要求 45%–48%。",
      "counterpoint": "任何边际成本上升（第三方云托管、分包、国际扩张、为拿到更高增速追加的销售投入）都会直接抬高等值增速要求。",
      "relatedParameterIds": [
        "assumptions.baseMarginStart",
        "assumptions.marginTerminal"
      ],
      "facts": [
        {
          "label": "LTM GAAP 经营利润率",
          "value": "42.8%",
          "unit": "ratio",
          "sourceId": "10Q-2026Q2"
        },
        {
          "label": "2026Q2 GAAP 经营利润率",
          "value": "47%",
          "unit": "ratio",
          "sourceId": "PR-2026Q2"
        },
        {
          "label": "2026Q2 公司调整后经营利润率",
          "value": "62%",
          "unit": "ratio",
          "sourceId": "PR-2026Q2"
        }
      ],
      "sourceIds": [
        "10Q-2026Q2",
        "PR-2026Q2"
      ]
    },
    {
      "id": "e-m-adj",
      "theme": "margin",
      "title": "公司调整后口径剔除了 SBC",
      "metricIds": [],
      "period": "FY2026E",
      "claim": "公司 FY2026 调整后经营利润指引中值 4,893 百万美元；本报告推导的 GAAP 经营利润为 3,722.9 百万美元（利润率 45.7%）。",
      "counterpoint": "两者相差约 1,170 百万美元，主要是 SBC 与雇主工资税；把调整后口径当经济成本会低估增长所需投入。",
      "relatedParameterIds": [
        "start.gaapEbit"
      ],
      "facts": [
        {
          "label": "FY2026 调整后经营利润指引中值",
          "value": "4,893",
          "unit": "百万美元",
          "sourceId": "PR-2026Q2"
        },
        {
          "label": "FY2026E GAAP 经营利润（研究推导）",
          "value": "3,722.9",
          "unit": "百万美元",
          "sourceId": "RESEARCH"
        },
        {
          "label": "FY2026E GAAP 经营利润率（研究推导）",
          "value": "45.7%",
          "unit": "ratio",
          "sourceId": "RESEARCH"
        }
      ],
      "sourceIds": [
        "PR-2026Q2"
      ]
    },
    {
      "id": "e-m-peers",
      "theme": "margin",
      "title": "Palantir 已经在全球软件业最高利润率带",
      "metricIds": [],
      "period": "FY2026 / FY2025",
      "claim": "GAAP 经营利润率：Palantir LTM 42.8%、Microsoft FY2026 46.8%、Oracle FY2026 33.2%、ServiceNow FY2025 15.1%。",
      "counterpoint": "利润率比较不同口径（Palantir 为 LTM、同业为财年）时只看量级，不做精确排名。",
      "relatedParameterIds": [
        "assumptions.marginTerminal"
      ],
      "facts": [
        {
          "label": "Microsoft FY2026 GAAP 经营利润率",
          "value": "46.8%",
          "unit": "ratio",
          "sourceId": "SA-MSFT"
        },
        {
          "label": "Oracle FY2026 GAAP 经营利润率",
          "value": "33.2%",
          "unit": "ratio",
          "sourceId": "SA-ORCL"
        },
        {
          "label": "ServiceNow FY2025 GAAP 经营利润率",
          "value": "15.1%",
          "unit": "ratio",
          "sourceId": "SA-NOW"
        }
      ],
      "sourceIds": [
        "SA-MSFT",
        "SA-ORCL",
        "SA-NOW"
      ]
    },
    {
      "id": "e-m-cost",
      "theme": "margin",
      "title": "销售与研发是最可能随增长目标上调的杠杆",
      "metricIds": [],
      "period": "LTM 至 2026-06-30",
      "claim": "LTM 成本结构：收入成本占 13.6%、销售与营销 19.4%、研发 12.0%、管理 13.5%。",
      "counterpoint": "这些比例本身不是模型输入；它们说明利润率退化的可能来源。",
      "relatedParameterIds": [
        "assumptions.marginTerminal"
      ],
      "facts": [
        {
          "label": "收入成本 / 收入",
          "value": "13.6%",
          "unit": "ratio",
          "sourceId": "10Q-2026Q2"
        },
        {
          "label": "销售与营销 / 收入",
          "value": "19.4%",
          "unit": "ratio",
          "sourceId": "10Q-2026Q2"
        },
        {
          "label": "研发 / 收入",
          "value": "12.0%",
          "unit": "ratio",
          "sourceId": "10Q-2026Q2"
        }
      ],
      "sourceIds": [
        "10Q-2026Q2"
      ]
    },
    {
      "id": "e-o-sbc",
      "theme": "ownership",
      "title": "SBC 占比已经显著下降",
      "metricIds": [
        "ltm.sbcPctRevenue"
      ],
      "period": "FY2023–LTM",
      "claim": "SBC / 收入从 FY2023 的 21.4%、FY2024 的 24.1% 降到 FY2025 的 15.3%、LTM 的 13.6%（LTM 绝对额 835.5 百万美元）。",
      "counterpoint": "占比下降与收入快速扩张同时发生；若占比反弹，等值增速要求随之上升。",
      "relatedParameterIds": [
        "alt.perShare",
        "alt.isoGrowth"
      ],
      "facts": [
        {
          "label": "FY2023 SBC / 收入",
          "value": "21.4%",
          "unit": "ratio",
          "sourceId": "10K-FY2025"
        },
        {
          "label": "FY2024 SBC / 收入",
          "value": "24.1%",
          "unit": "ratio",
          "sourceId": "10K-FY2025"
        },
        {
          "label": "LTM SBC / 收入",
          "value": "13.6%",
          "unit": "ratio",
          "sourceId": "10Q-2026Q2"
        }
      ],
      "sourceIds": [
        "10K-FY2025",
        "10Q-2026Q2"
      ]
    },
    {
      "id": "e-o-dilution",
      "theme": "ownership",
      "title": "两种口径的差异不大，但不为零",
      "metricIds": [],
      "period": "估值日",
      "claim": "主口径每股 177.64 美元；替代口径（加回 SBC、同时按估值日价格折算未来股份）每股 165.56 美元，等值增速 73.60%。",
      "counterpoint": "差异约 2.8 个百分点的等值增速，不改变主要结论；但它排除了\"用调整后利润做估值却不调股数\"的做法。",
      "relatedParameterIds": [
        "alt.perShare",
        "alt.isoGrowth"
      ],
      "facts": [
        {
          "label": "主口径每股价值",
          "value": "177.64 美元",
          "unit": "USD/share",
          "sourceId": "MODEL"
        },
        {
          "label": "替代口径每股价值",
          "value": "165.56 美元",
          "unit": "USD/share",
          "sourceId": "MODEL"
        },
        {
          "label": "替代口径等值增速",
          "value": "73.60%",
          "unit": "ratio",
          "sourceId": "MODEL"
        }
      ],
      "sourceIds": []
    }
  ],
  "history": {
    "annual": [
      {
        "period": "FY2023",
        "revenue": 2225.012,
        "ebit": 119.966,
        "sbc": 475.903,
        "ocf": 712.183,
        "capex": 15.114
      },
      {
        "period": "FY2024",
        "revenue": 2865.507,
        "ebit": 310.403,
        "sbc": 691.638,
        "ocf": 1153.865,
        "capex": 12.634
      },
      {
        "period": "FY2025",
        "revenue": 4475.446,
        "ebit": 1414.015,
        "sbc": 684.033,
        "ocf": 2134.473,
        "capex": 33.882
      },
      {
        "period": "LTM 至 2026-06-30",
        "revenue": 6155.941000000001,
        "ebit": 2634.652,
        "sbc": 835.524,
        "ocf": 3400.2909999999997,
        "capex": 42.019
      }
    ],
    "quarterly": [
      {
        "period": "2026Q1",
        "revenue": 1632.583,
        "ebit": 753.998,
        "adjEbit": 983.545
      },
      {
        "period": "2026Q2",
        "revenue": 1935.464,
        "ebit": 912.004,
        "adjEbit": 1194.472
      }
    ],
    "guidance": {
      "revenueLow": 8150,
      "revenueHigh": 8158,
      "adjEbitLow": 4889,
      "adjEbitHigh": 4897,
      "adjFcfLow": 4500,
      "adjFcfHigh": 4700
    },
    "contract": {
      "tcv": 3373,
      "us_commercial_tcv": 2132,
      "us_commercial_rdv": 6238,
      "rpo": 4900,
      "deals_ge_1m": 220,
      "deals_ge_5m": 98,
      "deals_ge_10m": 73
    },
    "derived": {
      "fy2026RevenueMid": 8154,
      "q3RevenueMid": 2162,
      "q4Implied": 2423.9529999999995,
      "h2Revenue": 4585.9529999999995,
      "fy2026AdjEbitMid": 4893,
      "fy2026GaapEbit": 3722.9004161099897,
      "fy2026GaapMargin": 0.456573511909491,
      "guidanceImpliedGrowth": 0.821941321602361,
      "cagr2325": 0.41824735372802646,
      "h1Growth": 0.8903039492421931,
      "q3QoQ": 0.11704480165996367,
      "q4QoQ": 0.12116234967622552,
      "runwayStep": 0.4363636243290434,
      "runwayRunRate": 9695.811999999998
    }
  },
  "chapters": [
    {
      "id": "price",
      "nav": "价格起点",
      "title": "股价先变成一笔需要经营现金流支撑的价值",
      "dek": "从 177.64 美元出发，先算出公司整体需要撑起多大的一笔经营价值。",
      "claimKind": "条件化测算",
      "figureIds": [
        "chart-price-bridge"
      ],
      "interactionIds": [
        "price-scope"
      ]
    },
    {
      "id": "path",
      "nav": "增长路径",
      "title": "匹配价格的主路径，把高增长集中在前期，再逐年收敛",
      "dek": "同一条价格约束下，2027–2029 年需要多快，之后怎样收敛。",
      "claimKind": "条件化测算",
      "figureIds": [
        "chart-path-revenue",
        "chart-path-growth"
      ],
      "interactionIds": [
        "path-year"
      ]
    },
    {
      "id": "margin",
      "nav": "增长与利润",
      "title": "更低的终点利润率，需要更高的前期增长补足",
      "dek": "保持价格不变，只改终点利润率，看增长要求如何移动。",
      "claimKind": "条件化测算",
      "figureIds": [
        "chart-margin-frontier",
        "chart-margin-scale"
      ],
      "interactionIds": [
        "margin-level"
      ]
    },
    {
      "id": "time",
      "nav": "增长与时间",
      "title": "较低的前期增长，可以通过更长的经营路径积累价值",
      "dek": "增长速度与持续时间如何互换，以及\"更久\"在模型里到底指什么。",
      "claimKind": "条件化测算",
      "figureIds": [
        "chart-time-horizon",
        "chart-time-paths"
      ],
      "interactionIds": [
        "time-case"
      ]
    },
    {
      "id": "cashflow",
      "nav": "现金流",
      "title": "从收入到今天的价值，要经过税、再投资和折现",
      "dek": "用主路径的一个真实年份，把整条计算链走完。",
      "claimKind": "条件化测算",
      "figureIds": [
        "chart-cashflow-bridge",
        "chart-value-composition"
      ],
      "interactionIds": [
        "cashflow-year",
        "cashflow-step"
      ]
    },
    {
      "id": "cost",
      "nav": "资本成本",
      "title": "资本成本改变的，是同一价格需要的增长强度",
      "dek": "折现率、现金税率与终值回报率各自在改什么。",
      "claimKind": "条件化测算",
      "figureIds": [
        "chart-cost-curve"
      ],
      "interactionIds": [
        "cost-mode",
        "cost-variable",
        "cost-level"
      ]
    },
    {
      "id": "ownership",
      "nav": "股份分配",
      "title": "现金流的增加，还要经过股份分配才能成为每股价值",
      "dek": "股票薪酬计为成本还是加回，会同时改变现金流和股数。",
      "claimKind": "条件化测算",
      "figureIds": [
        "chart-sbc-flow"
      ],
      "interactionIds": [
        "sbc-scope",
        "sbc-mode"
      ]
    },
    {
      "id": "evidence",
      "nav": "经营证据",
      "title": "长期路径要由增长来源、利润保持能力和合同兑现来支撑",
      "dek": "把这些要求放回公司已经披露的经营数据里看。",
      "claimKind": "有证据有争议",
      "figureIds": [
        "chart-evidence-map"
      ],
      "interactionIds": [
        "evidence-theme"
      ]
    },
    {
      "id": "method",
      "nav": "方法与来源",
      "title": "每一个结果都可以沿着同一条计算链追溯",
      "dek": "方法、口径、来源与已知限制的集中陈列。",
      "claimKind": "条件化测算",
      "figureIds": [
        "chart-method-chain"
      ],
      "interactionIds": []
    }
  ]
};
