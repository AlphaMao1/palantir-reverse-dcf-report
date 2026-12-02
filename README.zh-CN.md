# Palantir 反向 DCF 交互报告

[English](README.md) | **简体中文**

**在线阅读**：<https://alphamao1.github.io/palantir-reverse-dcf-report/>

从2026-09-18收盘价177.64美元出发，解释增长、利润率、持续时间、资本成本与股份分配怎样共同影响估值。

面向有基本金融常识的中文读者，包含方法讲解、年度现金流、经营条件比较与来源下钻。

## 打开

直接打开 `index.html`，或在此目录运行：

```sh
python -m http.server 8000 --bind 127.0.0.1
```

随后访问 http://127.0.0.1:8000/ 。本项目是静态网站，无需构建。

## 结构

- `index.html`：报告正文与页面结构
- `css/`：布局与样式
- `js/`：数据映射、交互与图表
- `data/`：报告展示数据与来源定位
- `assets/`：封面插画

所有金额以页面标注单位为准。数据为报告所列时点的条件化分析，非实时行情。

---

配套反向估值模块见 [investment-ai-lab/modules/reverse-valuation](https://github.com/AlphaMao1/investment-ai-lab/tree/main/modules/reverse-valuation) · 更多项目见 [github.com/AlphaMao1](https://github.com/AlphaMao1) · [MIT License](LICENSE)。
