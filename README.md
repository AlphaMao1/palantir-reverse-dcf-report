# Palantir Reverse DCF Interactive Report

**English** | [简体中文](README.zh-CN.md)

**Live Interactive Site**: <https://alphamao1.github.io/palantir-reverse-dcf-report/>

An interactive Chinese-language Expectations Investing / Reverse DCF case study starting from Palantir's 2026-09-18 closing price (USD 177.64), unpacking how revenue growth, operating margins, forecast horizon, cost of capital, and stock-based compensation interact to justify market valuation.

## Run Locally

Zero build step required (pure static HTML/CSS/JS):

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000/` in your browser.

## Repository Structure

- `index.html` — Report narrative and layout
- `css/` — Editorial styling
- `js/` — Interactive sensitivity charts and data bindings
- `data/` — Structured cash-flow model data and source references
- `assets/` — Visual illustrations

---

Companion exhibit to [investment-ai-lab/modules/reverse-valuation](https://github.com/AlphaMao1/investment-ai-lab/tree/main/modules/reverse-valuation) · More projects at [github.com/AlphaMao1](https://github.com/AlphaMao1) · [MIT License](LICENSE). *For educational and analytical purposes only; not investment advice.*
